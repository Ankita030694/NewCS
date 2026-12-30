import { adminAuth } from './firebaseAdmin';

// Firebase user IDs allowed to use the admin-only endpoints: the site's two sign-ins on /nullify.
// A valid sign-in alone proves nothing, because anyone can register an account in a Firebase project.
const ADMIN_UIDS = new Set(['B8cdxqVLWfMUKXshupv0qP6JyIa2', 'p42EzZ0oaWSHLTlbweoqTnkpd4F3']);

/** Returns the 401 response to send back, or null when the request comes from a signed-in admin. */
export async function requireAdmin(request: Request): Promise<Response | null> {
  const token = request.headers.get('authorization')?.match(/^Bearer (.+)$/)?.[1];
  if (token) {
    try {
      const { uid } = await adminAuth.verifyIdToken(token);
      if (ADMIN_UIDS.has(uid)) return null;
    } catch (error) {
      console.warn('[Admin check] Sign-in token rejected:', error instanceof Error ? error.message : error);
    }
  }
  return Response.json({ error: 'Please sign in as an admin and try again.' }, { status: 401 });
}
