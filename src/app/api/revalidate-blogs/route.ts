import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

/**
 * Refreshes the cached blog pages straight after a post is published, edited or deleted,
 * so the pages can stay cached for a long time between changes (see the `revalidate`
 * values on /resources, /resources/[slug] and the sitemaps).
 *
 * Call it after every write to the `blogs` collection:
 *   POST /api/revalidate-blogs            body: { "slug": "<post-slug>" }
 *   GET  /api/revalidate-blogs?slug=<post-slug>   (for callers on another origin, e.g. the CRM)
 *
 * It only marks pages stale; each one is rebuilt on its next visit. It reads and writes no data.
 *
 * Only the changed post, the listing, the home page and the blog sitemap are refreshed. Do not
 * refresh every post here (revalidateTag('blogs') or revalidatePath('/resources/[slug]', 'page')):
 * that rebuilds hundreds of pages after each publish, which is what the bill is made of.
 */
export const dynamic = 'force-dynamic';

const SLUG_PATTERN = /^[a-z0-9][a-z0-9-]{0,199}$/;

function refresh(rawSlug: string | null) {
  const slug = (rawSlug || '').trim().toLowerCase();

  const validSlug = SLUG_PATTERN.test(slug) ? slug : null;

  revalidatePath('/resources');
  if (validSlug) revalidatePath(`/resources/${validSlug}`);
  revalidatePath('/api/blogs');
  revalidatePath('/');
  revalidatePath('/sitemap.xml');
  revalidatePath('/sitemaps/resources.xml');

  return NextResponse.json({
    revalidated: true,
    slug: validSlug,
    timestamp: new Date().toISOString(),
  });
}

export async function GET(request: NextRequest) {
  try {
    return refresh(request.nextUrl.searchParams.get('slug'));
  } catch (error) {
    console.error('revalidate-blogs failed:', error);
    return NextResponse.json({ revalidated: false }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const slug = typeof body?.slug === 'string' ? body.slug : request.nextUrl.searchParams.get('slug');
    return refresh(slug);
  } catch (error) {
    console.error('revalidate-blogs failed:', error);
    return NextResponse.json({ revalidated: false }, { status: 500 });
  }
}
