// Writes one blog draft with Claude: web research -> one writing call -> a cheap fact check.
// The same file is used on every site of the group; what differs per site is in blog-site.ts.
// No database in here, so it can be run on its own for testing. The API route adds the site's data.
import Anthropic from '@anthropic-ai/sdk';
import { BLOG_SITE } from './blog-site';
import { BLOG_WRITER } from './blog-writer';
import type { SitePage } from './blog-site-types';

const site = { ...BLOG_SITE, ...BLOG_WRITER };

export interface GeneratorModels {
    research: string;
    writer: string;
    checker: string;
}

export const DEFAULT_MODELS: GeneratorModels = {
    research: process.env.ANTHROPIC_MODEL_RESEARCH || 'claude-sonnet-5-6',
    writer: process.env.ANTHROPIC_MODEL_WRITER || 'claude-opus-5-6',
    checker: process.env.ANTHROPIC_MODEL_CHECKER || 'claude-haiku-5-5',
};

export interface GeneratorInput {
    topic: string;
    notes?: string; // angle, source links or raw notes typed by the editor
    styleProfile?: string; // the prompt profile chosen in the admin page
    servicePages: SitePage[];
    posts: SitePage[]; // every live post, for linking and for the duplicate check
    now?: Date;
}

// Google has no preferred word count, so length follows what the search needs.
// Ranges are for the article body, without the FAQs.
export const CONTENT_TYPES = {
    news_update: { label: 'News update', min: 600, max: 1000, use: 'a recent event, order, report or rule change' },
    quick_answer: { label: 'Quick answer', min: 700, max: 1200, use: 'one narrow question with a clear answer' },
    how_to: { label: 'How-to', min: 1200, max: 1900, use: 'a process, a reply to a notice, a complaint, a set of steps' },
    comparison: { label: 'Comparison', min: 1100, max: 1800, use: 'choosing between options' },
    guide: { label: 'Full guide', min: 1700, max: 2600, use: 'a broad main topic with several sub-questions' },
} as const;
type ContentType = keyof typeof CONTENT_TYPES;

// ---------------------------------------------------------------- Cost

// US dollars per 1M tokens. Cache writes cost 1.25x input.
const PRICES: Record<string, { input: number; output: number; cacheRead: number }> = {
    'claude-opus-5-6': { input: 4, output: 20, cacheRead: 0.2 },
    'claude-sonnet-5-6': { input: 2, output: 10, cacheRead: 0.1 },
    'claude-haiku-5-5': { input: 0.1, output: 0.5, cacheRead: 0.01 },
};
const SEARCH_PRICE = 0.01;

export interface StepUsage {
    step: string;
    model: string;
    seconds: number;
    inputTokens: number;
    cachedTokens: number;
    outputTokens: number;
    searches: number;
    costUsd: number;
}

function stepCost(model: string, usage: Anthropic.Beta.BetaUsage): number {
    const price = PRICES[model] ?? PRICES['claude-opus-5-6'];
    return (
        usage.input_tokens * price.input +
        (usage.cache_creation_input_tokens || 0) * price.input * 1.25 +
        (usage.cache_read_input_tokens || 0) * price.cacheRead +
        usage.output_tokens * price.output
    ) / 1_000_000 + (usage.server_tool_use?.web_search_requests || 0) * SEARCH_PRICE;
}

// ---------------------------------------------------------------- One Claude request

export class ClaudeRefusalError extends Error { }

const MAX_RESUMES = 5;

interface AskOptions {
    model: string;
    system: string;
    user: string;
    maxTokens: number; // includes the model's thinking, so keep well above the expected text length
    effort: 'low' | 'medium' | 'high';
    schema?: Record<string, unknown>;
    tools?: Anthropic.Beta.BetaToolUnion[];
}

interface AskResult {
    text: string;
    pages: Map<string, { url: string; title: string }>; // pages the search or fetch tools returned
}

// Streams (so long answers don't time out) and resumes paused web searches.
// Throws on a refusal or a cut-off answer.
export async function askClaude(client: Anthropic, step: string, options: AskOptions, usageLog: StepUsage[]): Promise<AskResult> {
    const messages: Anthropic.Beta.BetaMessageParam[] = [{ role: 'user', content: options.user }];
    const pages: AskResult['pages'] = new Map();
    // Haiku has no server-side fallback
    const hasFallback = !options.model.includes('haiku');
    let container: string | undefined;

    for (let attempt = 0; attempt <= MAX_RESUMES; attempt++) {
        const startedAt = Date.now();
        const response = await client.beta.messages.stream({
            model: options.model,
            max_tokens: options.maxTokens,
            // If a safety check declines the request, the API retries it on another Claude model.
            ...(hasFallback ? { betas: ['server-side-fallback-2026-07-01' as const], fallbacks: 'default' as const } : {}),
            system: options.system,
            messages,
            output_config: {
                effort: options.effort,
                ...(options.schema ? { format: { type: 'json_schema' as const, schema: options.schema } } : {}),
            },
            // Search results are read again on every search round, so cache them.
            ...(options.tools ? { tools: options.tools, cache_control: { type: 'ephemeral' as const } } : {}),
            ...(container ? { container } : {}),
        }).finalMessage();

        const { usage } = response;
        const logged: StepUsage = {
            step,
            model: response.model,
            seconds: Math.round((Date.now() - startedAt) / 1000),
            inputTokens: usage.input_tokens + (usage.cache_creation_input_tokens || 0),
            cachedTokens: usage.cache_read_input_tokens || 0,
            outputTokens: usage.output_tokens,
            searches: usage.server_tool_use?.web_search_requests || 0,
            costUsd: stepCost(response.model, usage),
        };
        usageLog.push(logged);
        console.log(`[Blog generator] ${step}: ${JSON.stringify(logged)} stop=${response.stop_reason}`);

        for (const block of response.content) {
            if (block.type === 'web_search_tool_result' && Array.isArray(block.content)) {
                for (const result of block.content) pages.set(urlKey(result.url), { url: result.url, title: result.title });
            } else if (block.type === 'web_fetch_tool_result' && block.content.type === 'web_fetch_result') {
                const { url, content } = block.content;
                if (!pages.has(urlKey(url))) pages.set(urlKey(url), { url, title: content.title || '' });
            }
        }

        if (response.stop_reason === 'pause_turn') {
            messages.push({ role: 'assistant', content: response.content });
            container = response.container?.id ?? container;
            continue;
        }
        if (response.stop_reason === 'refusal') {
            const category = response.stop_details?.type === 'refusal' ? response.stop_details.category : null;
            throw new ClaudeRefusalError(`${step} was declined (${category || 'no category'})`);
        }
        if (response.stop_reason !== 'end_turn') {
            throw new Error(`${step} did not finish: ${response.stop_reason}`);
        }

        // Keep only the text written after the last tool result (the answer, not search notes)
        let text = '';
        for (const block of response.content) {
            if (block.type === 'text') text += block.text;
            else if (block.type.endsWith('_tool_result')) text = '';
        }
        return { text: text.trim(), pages };
    }
    throw new Error(`${step} was still paused after ${MAX_RESUMES} resumes`);
}

// ---------------------------------------------------------------- Step 1: research

function researchPrompt(input: GeneratorInput, today: string): string {
    return `Today is ${today}. Research this blog topic for ${site.about}.

<topic>${input.topic}</topic>
${input.notes ? `<notes_from_editor>\n${input.notes}\n</notes_from_editor>\nIf the notes contain a link, read that page first.\n` : ''}
A writer will build the article only from your notes, so anything you leave out or get wrong ends up missing or wrong on a website people rely on for legal and money decisions.

How to search:
- You have at most 4 searches and 2 page reads. Make each one count, and stop once every part of the topic has a good source.
- Use the page reads on the official text of the rule or scheme that matters most to the reader, to get its deadlines, limits and who it covers. A guess or "unconfirmed" on a deadline is not good enough if the official page is one read away.
- Prefer the primary source (rbi.org.in, indiacode.nic.in, court websites, pib.gov.in, incometax.gov.in), then major Indian newspapers and legal news sites. Do not rely on companies that sell something on this topic, or on law firms' blogs, for facts.
- Confirm the main figures of the topic in a second, independent source. If the two differ, list both under CONFLICTS and leave the figure out of FACTS.
- Check whether the law or rule has changed. Give the rule that applies today and any change that is already announced.${site.researchNotes.map(note => `\n- ${note}`).join('')}

Write the notes in this format, at most 900 words, with no introduction:

SEARCH INTENT: what a person typing this wants to know or do, in one or two sentences.
FACTS: numbered. One fact per line, with the exact figure, date, section or clause number, who said it, the date it refers to, and its source tag such as [S1]. For a court case give the full case name, court and date. Say who a rule covers and who it does not.
CONFLICTS: figures or rules that sources disagree on, or that you could not confirm.
GAPS: what the pages now ranking for this topic leave unanswered for the reader.
QUESTIONS: 5 to 8 questions people ask about this, in their words.
SOURCES: one per line as S1 | page title | publisher | date | full URL. Give the page's own title and add no notes to it. List only pages you actually opened or saw in the results, with the URL copied exactly.`;
}

// ---------------------------------------------------------------- Step 2: write

const stringList = { type: 'array', items: { type: 'string' } };

const ARTICLE_SCHEMA = {
    type: 'object',
    properties: {
        contentType: { type: 'string', enum: Object.keys(CONTENT_TYPES) },
        focusKeyword: { type: 'string', description: 'The phrase people type into Google for this, 2 to 6 words, lower case.' },
        relatedKeywords: { ...stringList, description: '4 to 8 other phrases the article genuinely answers.' },
        title: { type: 'string', description: `Page heading, at most ${site.title.max} characters.` },
        subtitle: { type: 'string', description: 'One plain sentence, at most 120 characters.' },
        metaTitle: { type: 'string', description: `${site.metaTitle.min} to ${site.metaTitle.max} characters. ${site.metaTitle.note}` },
        metaDescription: { type: 'string', description: `${site.metaDescription.min} to ${site.metaDescription.max} characters: what the reader will find out.` },
        slug: { type: 'string', description: '3 to 7 lower-case words joined by hyphens. No year unless the topic is about that year.' },
        quickAnswer: { type: 'string', description: 'The direct answer in 40 to 60 words, plain text. Shown in a box above the article.' },
        bodyHtml: { type: 'string', description: 'The article as HTML, starting with a <p>.' },
        faqs: {
            type: 'array',
            description: '4 to 6 questions the body does not already answer. Plain-text answers of 35 to 70 words, using only facts whose source is linked in the body.',
            items: {
                type: 'object',
                properties: { question: { type: 'string' }, answer: { type: 'string' } },
                required: ['question', 'answer'],
                additionalProperties: false,
            },
        },
        infographic: {
            type: 'object',
            description: 'A picture a reader would save: the steps to take, or the key figures or limits. Only facts that are in the article.',
            properties: {
                title: { type: 'string', description: 'At most 55 characters.' },
                kind: { type: 'string', enum: ['steps', 'figures'] },
                points: {
                    type: 'array',
                    description: '4 to 6 points.',
                    items: {
                        type: 'object',
                        properties: {
                            label: { type: 'string', description: 'For steps: the action, at most 30 characters. For figures: the number or limit only, at most 12 characters.' },
                            text: { type: 'string', description: 'At most 85 characters.' },
                        },
                        required: ['label', 'text'],
                        additionalProperties: false,
                    },
                },
                source: { type: 'string', description: 'Publisher and date of the main source, at most 70 characters.' },
                altText: { type: 'string', description: 'What the picture says, at most 160 characters.' },
            },
            required: ['title', 'kind', 'points', 'source', 'altText'],
            additionalProperties: false,
        },
        cover: {
            type: 'object',
            properties: {
                layout: { type: 'string', enum: Object.keys(site.cover.layouts) },
                headline: { type: 'string', description: 'The title in at most 8 words, 45 characters.' },
                accentWords: { type: 'string', description: `The 1 to 3 words of the headline to show in ${site.cover.accent}, copied exactly.` },
                subline: { type: 'string', description: 'At most 45 characters.' },
                scene: { type: 'string', description: 'The photo, in one or two sentences.' },
                captions: { type: 'array', description: 'Exactly 3 short captions, at most 24 characters each.', items: { type: 'string' } },
            },
            required: ['layout', 'headline', 'accentWords', 'subline', 'scene', 'captions'],
            additionalProperties: false,
        },
    },
    required: ['contentType', 'focusKeyword', 'relatedKeywords', 'title', 'subtitle', 'metaTitle', 'metaDescription', 'slug', 'quickAnswer', 'bodyHtml', 'faqs', 'infographic', 'cover'],
    additionalProperties: false,
};

function writerSystemPrompt(today: string, styleProfile?: string): string {
    const lengths = Object.entries(CONTENT_TYPES)
        .map(([key, t]) => `- ${key}: ${t.use}. ${t.min} to ${t.max} words.`)
        .join('\n');

    return `You write the blog of ${site.about}. Today is ${today}.

${site.reader} An article succeeds when that reader can act on it without opening another page. Everything below serves that.

${styleProfile ? `<style_profile>
${styleProfile}
</style_profile>
The style profile was written by the company. Use it for tone, audience and the kinds of practical help to include. Where it disagrees with the rules below (length, number of FAQs, output format, client stories, keyword use), the rules below win.

` : ''}USEFULNESS
- Answer the search in the first two sentences, then give what the reader needs to decide and act: what to say or send (exact wording they can copy), which papers to collect, which deadline applies, what happens if the other side refuses, and when the advice does not apply to them.
- Cover the gaps listed in the research notes. That is what makes this page better than the ones already ranking.
- Say each thing once. Leave out background the reader does not need.

LENGTH
Pick the type that fits the search and aim for the middle of its range. The range counts every word of the body, including tables and message templates; the FAQs are extra. Finish early if the question is answered.
${lengths}

FACTS
- Take every figure, date, rule, section number, deadline and case from the research notes. If the notes do not support a point, leave it out. If the notes list a conflict, tell the reader about it or avoid the point.
- Link each such fact to its source the first time it appears, on words that describe the source, for example <a href="URL">RBI's 2026 Ombudsman report</a>. Use only URLs from the SOURCES list, copied exactly.
- When you tell the reader to file something, link the official site: ${Object.keys(site.officialSites).join(', ')}.${site.maxOutsidePages ? `
- Link to at most ${site.maxOutsidePages} different outside pages in all, official sites included, and link each one once. Choose the ones that carry the facts the reader depends on most.` : ''}
- Say who a rule covers, and give the date a figure refers to. Keep true years as they are.
- Use the current criminal laws (BNS, BNSS, BSA) and add the old section only when readers still search for it.
- Do not invent clients, cases, testimonials, success rates, fees or experience. An example must be clearly hypothetical, such as "Say you owe Rs 2 lakh".
- Attribute a figure to whoever reported it, but do not describe how the article was researched or checked.
- Do not promise an outcome, and do not call ${site.name} the best, top or leading company.${site.rules.map(rule => `\n- ${rule}`).join('')}

SEARCH
- Put the focus keyword in the title, the slug, the meta title, the meta description and the first paragraph, and use it or a close variation in one h2. After that use whatever words fit the sentence, including the related phrases. Never repeat it to reach a count, and never add a list of keywords.
- Headings are the questions or points a reader is scanning for, in sentence case. At most 65 characters each. No "Introduction" or "Conclusion".
- Start each section with its answer, so it makes sense when quoted on its own.
- Link to 3 to 6 of the site pages supplied, where they help the reader with that exact point, on descriptive words. Use only the paths supplied.

HTML
- Allowed tags: h2, h3, p, ul, ol, li, strong, em, a, br, blockquote, table, thead, tbody, tr, th, td. No classes or styles.
- Use steps as an ordered list. Use one table when it compares things. Put wording the reader can copy in a blockquote. Short paragraphs.
- The site already shows the title, quick answer, contents list, author, dates, FAQs, sources and legal disclaimer, so leave them out of bodyHtml.
- ${site.ending}

STYLE
Plain Indian English that a class 10 student can follow. Explain a legal term the first time. Short sentences, direct verbs, "you". Write "Rs" for rupees and Indian number format. No em dashes.

COVER IMAGE
The cover is a ${site.coverSize.width === site.coverSize.height ? 'square' : 'wide'} poster: a bold headline, a realistic photo and three small captions.
- Scene: ${site.cover.people}, in a situation the article is about (for example ${site.cover.examples}). At most four people. Describe no lawyer, judge, court, gavel, client meeting or official.
- Headline, subline and captions: only points the article makes. No promise of a result, and no figure unless the article gives its source.
- Vary the layout and scene to suit the topic.`;
}

interface Cover { layout: string; headline: string; accentWords: string; subline: string; scene: string; captions: string[] }

// One fixed design, so new covers match the ones on the posts already live
function coverPrompt(cover: Cover): string {
    const [headline, accentWords, subline, scene, ...captions] = [cover.headline, cover.accentWords, cover.subline, cover.scene, ...cover.captions.slice(0, 3)].map(cleanLine);
    const { look, layouts, accent, strip, avoid } = site.cover;
    const { width, height } = site.coverSize;
    return `${width === height ? 'Square 1:1' : 'Wide 16:9 landscape'} premium editorial poster for the blog of an Indian company, edge to edge. ${look} ${layouts[cover.layout] ?? Object.values(layouts)[0]} `
        + `Headline in very large bold type: "${headline}", with "${accentWords}" in ${accent}. Smaller line under it: "${subline}". `
        + `Photo: photorealistic, natural light, sharp faces, authentic Indian people and setting. ${scene} `
        + `${strip}, captioned "${captions.join('", "')}". `
        + 'Spell every word exactly as given and add no other words anywhere: papers, screens, books and signs in the photo have no readable text. '
        + `${avoid} Keep all text well inside the edges.`;
}

function writerUserPrompt(input: GeneratorInput, notes: string, pages: SitePage[]): string {
    return `<topic>${input.topic}</topic>
${input.notes ? `<notes_from_editor>\n${input.notes}\n</notes_from_editor>\n` : ''}
<research_notes>
${notes}
</research_notes>

<site_pages>
${pages.map(p => `${p.url} | ${p.title}`).join('\n')}
</site_pages>
The ${site.blogPath}/ pages above are already live. Give this article its own angle instead of repeating them, and link to them for the parts they cover.

Write the article.`;
}

// ---------------------------------------------------------------- Step 3: fact check

const CHECK_SCHEMA = {
    type: 'object',
    properties: {
        issues: {
            type: 'array',
            items: {
                type: 'object',
                properties: { quote: { type: 'string' }, problem: { type: 'string' } },
                required: ['quote', 'problem'],
                additionalProperties: false,
            },
        },
    },
    required: ['issues'],
    additionalProperties: false,
};

const CHECK_PROMPT = `Compare a company's draft article with the research notes it was written from. List only real problems:
- a figure, date, deadline, section number, rule or case in the article that the notes do not contain, or that differs from the notes
- a rule applied to people or lenders the notes do not say it covers
- a promise about the outcome, or a claim about the company's clients or results

Quote the article's exact words (at most 25 words) and say in one sentence what is wrong. Ignore general advice, hypothetical examples, common knowledge, facts about the company, and sentences that point to other pages on its site or to official government portals. Return an empty list if there is nothing. At most 8 issues, most serious first.`;

// ---------------------------------------------------------------- Text and link helpers

export function plainText(html: string): string {
    return html
        .replace(/<\/(p|li|h[1-6]|td|th|tr|blockquote)>/gi, ' ')
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ')
        .trim();
}

const countWords = (text: string) => (text.match(/\S+/g) || []).length;
const noEmDash = (text: string) => text.replace(/\s*(?:—|&mdash;)\s*/g, ' - ');
const cleanLine = (text: string) => noEmDash(plainText(text));

// Same page, whatever the protocol, www, tracking tags or trailing slash
function urlKey(url: string): string {
    try {
        const u = new URL(url);
        for (const name of [...u.searchParams.keys()]) if (name.startsWith('utm_')) u.searchParams.delete(name);
        return (u.hostname.replace(/^www\./, '') + u.pathname.replace(/\/$/, '') + u.search).toLowerCase();
    } catch {
        return url.toLowerCase();
    }
}

const STOP_WORDS = new Set('a an and are as at be by can do does for from how i if in is it my of on or the to what when which who why will with you your india indian after before guide complete'.split(' '));
const keyTerms = (text: string) =>
    [...new Set(text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !STOP_WORDS.has(w)))];

// Pages closest to the topic. Rare words count for more than words most titles share.
// score is the share of the topic's wording that the page title covers (0 to 1).
export function closestPages(topic: string, pages: SitePage[], limit: number): (SitePage & { score: number })[] {
    const titles = pages.map(p => new Set(keyTerms(p.title)));
    const weights = keyTerms(topic).map(term => {
        const found = titles.filter(t => t.has(term)).length;
        return { term, weight: Math.log((pages.length + 1) / (found + 1)) + 0.1 };
    });
    const total = weights.reduce((sum, w) => sum + w.weight, 0) || 1;
    return pages
        .map((page, i) => ({ ...page, score: weights.reduce((sum, w) => sum + (titles[i].has(w.term) ? w.weight : 0), 0) / total }))
        .filter(p => p.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
}

// Drops the researcher's own remarks, such as "(opened)" or "(copy)". Brackets that belong to a name start with a capital: "(RBI)".
const withoutRemarks = (text: string) => text.replace(/\s*\([a-z][^)]*\)/g, '').trim();

// Source titles as the researcher wrote them ("S1 | title | publisher | date | URL"); page titles are often useless
function sourceTitles(notes: string): Map<string, string> {
    const titles = new Map<string, string>();
    for (const [, title, publisher, url] of notes.matchAll(/^\W*S\d+\s*\|\s*([^|\n]+?)\s*\|\s*([^|\n]+?)\s*\|[^|\n]*\|\s*(https?:\S+)/gm)) {
        titles.set(urlKey(url), `${withoutRemarks(title)} (${withoutRemarks(publisher).split(';')[0]})`);
    }
    return titles;
}

// Keep only links to pages we know exist: site pages we supplied, pages the search returned, and official portals.
function checkLinks(html: string, internal: SitePage[], sources: AskResult['pages'], titles: Map<string, string>) {
    const official = new Map(Object.entries(site.officialSites).map(([url, title]) => [urlKey(url), { url, title }]));
    const paths = new Set(internal.map(p => p.url));
    const used = new Map<string, { title: string; url: string }>();
    const portals = new Map<string, { title: string; url: string }>();
    const linkedPages = new Set<string>();
    const ownAddress = new RegExp(`^https?:\\/\\/(www\\.)?${site.domain.replace(/\./g, '\\.')}`, 'i');
    const isFull = () => site.maxOutsidePages !== undefined && used.size + portals.size >= site.maxOutsidePages;
    let internalLinks = 0;
    let removed = 0;
    let overLimit = 0;

    const checked = html.replace(/<a\s[^>]*?href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_match, href: string, text: string) => {
        const path = href.replace(ownAddress, '') || '/';
        if (path.startsWith('/')) {
            if (paths.has(path)) {
                internalLinks++;
                linkedPages.add(path);
                return `<a href="${path}">${text}</a>`;
            }
        } else {
            const key = urlKey(href.replace(/&amp;/g, '&'));
            const portal = official.get(key);
            const source = sources.get(key);
            if (portal || source) {
                // With a limit, each outside page is linked once and later pages stay as plain text
                if (site.maxOutsidePages && (used.has(key) || portals.has(key))) return text;
                if (isFull()) {
                    overLimit++;
                    return text;
                }
            }
            if (portal) {
                portals.set(key, portal);
                return `<a href="${href}" target="_blank" rel="${site.outsideRel}">${text}</a>`;
            }
            if (source) {
                const url = source.url.replace(/&amp[;=]&?/g, '&'); // some results carry a broken "&amp;" in the address
                used.set(key, { url, title: cleanLine(titles.get(key) || source.title) || new URL(url).hostname });
                return `<a href="${url.replace(/&/g, '&amp;')}" target="_blank" rel="${site.outsideRel}">${text}</a>`;
            }
        }
        removed++;
        return text;
    });
    // Everything outside our site is listed at the bottom: sources first, then the official portals
    return { html: checked, references: [...used.values(), ...portals.values()], sourceCount: used.size, internalLinks, linkedPages, removed, overLimit };
}

// ---------------------------------------------------------------- The whole run

export async function generateBlog(client: Anthropic, input: GeneratorInput, models: GeneratorModels = DEFAULT_MODELS) {
    const startedAt = Date.now();
    const now = input.now ?? new Date();
    const today = now.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
    const usage: StepUsage[] = [];

    const research = await researchTopic(client, input, models.research, usage, today);
    const draft = await writeDraft(client, input, research, models, usage, today);

    return {
        ...draft,
        date: now.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }), // YYYY-MM-DD
        report: {
            ...draft.report,
            seconds: Math.round((Date.now() - startedAt) / 1000),
            costUsd: Number(usage.reduce((sum, u) => sum + u.costUsd, 0).toFixed(3)),
            steps: usage,
        },
    };
}

export async function researchTopic(client: Anthropic, input: GeneratorInput, model: string, usage: StepUsage[], today: string): Promise<AskResult> {
    const tools: Anthropic.Beta.BetaToolUnion[] = [
        {
            type: 'web_search_20260318',
            name: 'web_search',
            max_uses: 4,
            user_location: { type: 'approximate', country: 'IN', timezone: 'Asia/Kolkata' },
        },
        { type: 'web_fetch_20260318', name: 'web_fetch', max_uses: 2, max_content_tokens: 15000 },
    ];
    const result = await askClaude(client, 'Research', {
        model,
        maxTokens: 24000,
        effort: 'low',
        tools,
        system: 'You are a careful legal researcher in India. You report only what your sources say.',
        user: researchPrompt(input, today),
    }, usage);
    // Without sources the writer would be working from memory, which is how wrong law gets published.
    if (!result.text || result.pages.size === 0) throw new Error('Research returned no sources');
    return result;
}

export async function writeDraft(client: Anthropic, input: GeneratorInput, research: AskResult, models: GeneratorModels, usage: StepUsage[], today: string) {
    const relatedPosts = closestPages(input.topic, input.posts, 8);
    const pages = [...input.servicePages, ...relatedPosts];

    const written = await askClaude(client, 'Article', {
        model: models.writer,
        maxTokens: 24000,
        effort: 'low',
        schema: ARTICLE_SCHEMA,
        system: writerSystemPrompt(today, input.styleProfile),
        user: writerUserPrompt(input, research.text, pages),
    }, usage);
    const article = JSON.parse(written.text);

    const body = noEmDash(article.bodyHtml)
        .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '<h2>$1</h2>')
        .replace(/<(script|style)[\s\S]*?<\/\1>/gi, '')
        .trim();
    const links = checkLinks(body, pages, research.pages, sourceTitles(research.text));
    const quickAnswer = cleanLine(article.quickAnswer);

    // The fact check is a safety net: a failure must not lose the draft.
    let factIssues: { quote: string; problem: string }[] = [];
    let factCheckRan = true;
    try {
        const checked = await askClaude(client, 'Fact check', {
            model: models.checker,
            maxTokens: 12000,
            effort: 'medium',
            schema: CHECK_SCHEMA,
            system: CHECK_PROMPT,
            user: `<research_notes>\n${research.text}\n</research_notes>\n\n<article>\n${quickAnswer}\n\n${plainText(links.html)}\n\n${article.faqs.map((f: { question: string; answer: string }) => `${f.question} ${f.answer}`).join('\n')}\n</article>`,
        }, usage);
        factIssues = JSON.parse(checked.text).issues;
    } catch (error) {
        factCheckRan = false;
        console.warn('[Blog generator] Fact check failed:', error);
    }

    // Things an editor should look at before publishing
    const type: ContentType = article.contentType;
    const range = CONTENT_TYPES[type];
    const text = plainText(links.html);
    const words = countWords(text);
    const keyword: string = article.focusKeyword.trim();
    const title = cleanLine(article.title);
    const slug = article.slug.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const uses = (text.match(new RegExp(`\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi')) || []).length;
    const density = words ? (uses * countWords(keyword) * 100) / words : 0;
    const closest = closestPages(`${title} ${keyword}`, input.posts, 3);
    // Posts the writer chose to link are often closer in subject than posts with similar titles
    const linkedPosts = input.posts.filter(p => links.linkedPages.has(p.url));
    const closestPosts = [...linkedPosts, ...closest.filter(c => !links.linkedPages.has(c.url))].slice(0, 5);

    const warnings: string[] = [];
    if (words < range.min * 0.9 || words > range.max * 1.15) warnings.push(`Length is ${words} words; a ${range.label.toLowerCase()} usually needs ${range.min} to ${range.max}.`);
    if (title.length > site.title.max) warnings.push(`Title is ${title.length} characters. Google may cut it after about ${site.title.max}.`);
    const metaTitle = cleanLine(article.metaTitle);
    const metaDescription = cleanLine(article.metaDescription);
    for (const [label, value, limit] of [['Meta title', metaTitle, site.metaTitle], ['Meta description', metaDescription, site.metaDescription]] as const) {
        if (value.length < limit.min || value.length > limit.max) warnings.push(`${label} is ${value.length} characters; this site uses ${limit.min} to ${limit.max}.`);
    }
    if (site.topicGuard?.pattern.test(`${input.topic} ${title}`)) warnings.push(site.topicGuard.message);
    if (density > 2.5) warnings.push(`"${keyword}" is used ${uses} times (${density.toFixed(1)}%). Replace some with other words.`);
    if (links.sourceCount < 2) warnings.push('Fewer than two outside sources are linked.');
    if (links.internalLinks < 2) warnings.push(`Fewer than two ${site.name} pages are linked.`);
    if (links.removed) warnings.push(`${links.removed} link(s) were removed because the page could not be confirmed.`);
    if (links.overLimit) warnings.push(`${links.overLimit} more outside link(s) were left out: this site allows ${site.maxOutsidePages} outside pages per article. Check that the facts beside them are still covered by a source.`);
    if (input.posts.some(p => p.url === `${site.blogPath}/${slug}`)) warnings.push(`A post with the address ${site.blogPath}/${slug} already exists. Change the slug or update that post.`);
    if (closest[0]?.score >= 0.6) warnings.push(`A live post covers much the same ground: "${closest[0].title}". Updating it may work better than a second post.`);
    if (!factCheckRan) warnings.push('The automatic fact check did not run. Check every figure and date by hand.');

    return {
        title,
        subtitle: cleanLine(article.subtitle),
        metaTitle,
        metaDescription,
        slug,
        description: `<blockquote><p><strong>Quick answer:</strong> ${quickAnswer}</p></blockquote>\n${links.html}`,
        faqs: article.faqs.map((f: { question: string; answer: string }) => ({ question: cleanLine(f.question), answer: cleanLine(f.answer) })),
        references: links.references,
        keywords: [keyword, ...article.relatedKeywords].map(cleanLine),
        infographic: {
            ...article.infographic,
            title: cleanLine(article.infographic.title),
            points: article.infographic.points.map((p: { label: string; text: string }) => ({ label: cleanLine(p.label), text: cleanLine(p.text) })),
        },
        suggestedImagePrompt: coverPrompt(article.cover),
        imageAlt: `Illustration: ${cleanLine(article.cover.scene).split(/(?<=\.)\s/)[0]}`, // first sentence of the scene
        report: {
            contentType: range.label,
            words,
            targetWords: [range.min, range.max],
            keyword,
            keywordUses: uses,
            keywordDensity: Number(density.toFixed(2)),
            internalLinks: links.internalLinks,
            sources: links.sourceCount,
            closestPosts: closestPosts.map(({ url, title: postTitle }) => ({ url, title: postTitle })),
            warnings,
            factIssues,
        },
    };
}
