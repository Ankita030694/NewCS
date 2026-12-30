import { requireAdmin } from '@/lib/admin-auth';
import { draftResponse } from '@/lib/blog-api';
import { getPublicSlug } from '@/lib/blogs';
import { adminDb } from '@/lib/firebaseAdmin';

// Research, writing and the fact check together take about two and a half minutes
export const maxDuration = 300;

async function getLivePosts() {
  const snapshot = await adminDb.collection('blogs').select('slug', 'title').get();
  return snapshot.docs
    .filter((doc) => doc.data().title)
    .map((doc) => ({ url: `/resources/${getPublicSlug(doc.data(), doc.id)}`, title: String(doc.data().title) }));
}

export async function POST(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const body = await request.json().catch(() => ({}));
  return draftResponse(body.primaryKeyword, { posts: getLivePosts });
}
