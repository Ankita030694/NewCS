// What the two AI routes of the blog form do. The routes themselves only check the sign-in and
// load the site's own posts. The same file is used on every site of the group.
import Anthropic from '@anthropic-ai/sdk';
import { BLOG_WRITER } from './blog-writer';
import { ClaudeRefusalError, closestPages, generateBlog } from './blog-generator';
import type { SitePage } from './blog-site-types';

const fail = (error: string, status: number) => Response.json({ error }, { status });

interface SiteData {
    posts: () => Promise<SitePage[]>; // every live post
    styleProfile?: () => Promise<string | undefined>; // the prompt profile chosen in the form
}

/** Writes a draft from the topic box: the first line is the topic, anything below it is notes. */
export async function draftResponse(topicBox: unknown, site: SiteData): Promise<Response> {
    if (!process.env.ANTHROPIC_API_KEY) return fail('ANTHROPIC_API_KEY is not set on this server', 500);
    const [topic, ...rest] = (typeof topicBox === 'string' ? topicBox : '').trim().split('\n');
    if (!topic) return fail('Write a topic first', 400);
    const { alwaysLink, servicePages, topicGuard } = BLOG_WRITER;
    if (topicGuard?.block && topicGuard.pattern.test(topic)) return fail(topicGuard.message, 400);

    try {
        const [posts, styleProfile] = await Promise.all([
            site.posts(),
            site.styleProfile?.().catch(error => {
                console.warn('[Blog generator] Prompt profile not loaded:', error);
                return undefined;
            }),
        ]);
        const always = servicePages.filter(page => alwaysLink.includes(page.url));
        const related = closestPages(topic, servicePages, 6).filter(page => !alwaysLink.includes(page.url));

        return Response.json(await generateBlog(new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY }), {
            topic: topic.trim(),
            notes: rest.join('\n').trim() || undefined,
            styleProfile,
            servicePages: [...always, ...related],
            posts,
        }));
    } catch (error) {
        console.error('[Blog generator] Failed:', error);
        if (error instanceof ClaudeRefusalError) return fail('The AI model declined this topic. Try rewording it.', 422);
        return fail(error instanceof Error ? error.message : 'The draft could not be written', 500);
    }
}

/** Makes one picture and returns it as a data address. Nothing is stored until the editor saves it. */
export async function imageResponse(prompt: unknown, kind: unknown): Promise<Response> {
    if (typeof prompt !== 'string' || !prompt.trim()) return fail('Write an image prompt first', 400);
    if (!process.env.HELLO_DROP_CHOO) return fail('The image key (HELLO_DROP_CHOO) is not set on this server', 500);

    try {
        const response = await fetch('https://api.openai.com/v1/images/generations', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.HELLO_DROP_CHOO}` },
            body: JSON.stringify({
                model: 'gpt-image-2',
                prompt: prompt.trim(),
                size: kind === 'infographic' ? '1024x1536' : '1536x1024',
            }),
            signal: AbortSignal.timeout(280_000), // just under Vercel's 300-second limit
        });
        const data = await response.json();
        const image = data.data?.[0]?.b64_json;
        if (!response.ok || !image) throw new Error(data.error?.message || 'No picture came back');
        return Response.json({ imageUrl: `data:image/png;base64,${image}` });
    } catch (error) {
        console.error('[Blog image] Failed:', error);
        return fail('The picture could not be made. Please try again.', 502);
    }
}
