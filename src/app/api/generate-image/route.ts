import { requireAdmin } from '@/lib/admin-auth';
import { imageResponse } from '@/lib/blog-api';

export const maxDuration = 300;

export async function POST(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const body = await request.json().catch(() => ({}));
  return imageResponse(body.prompt, body.kind);
}
