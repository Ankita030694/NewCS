import { createHash } from 'crypto';

/**
 * Server-side Meta Conversions API sender for the CredSettle pixel / dataset.
 * Does nothing until META_CAPI_ACCESS_TOKEN is set, so it is safe to deploy before the token exists.
 * Only contact identifiers are sent (hashed). No debt, income or loan details ever go to Meta.
 */

const PIXEL_ID = process.env.META_PIXEL_ID || '477133588597367';
const GRAPH_VERSION = process.env.META_GRAPH_VERSION || 'v23.0';

const sha256 = (value: string) => createHash('sha256').update(value).digest('hex');

export type CapiEvent = {
  eventName: 'Lead' | 'Contact';
  eventId: string;
  eventSourceUrl: string;
  phone10: string;
  email?: string;
  state?: string;
  fbc?: string;
  fbp?: string;
  clientIp?: string;
  userAgent?: string;
};

export async function sendCapiEvent(e: CapiEvent): Promise<{ sent: boolean; error?: string }> {
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  if (!token) return { sent: false, error: 'no_token' };

  const userData: Record<string, unknown> = {
    ph: [sha256(`91${e.phone10}`)],
    external_id: [sha256(e.phone10)],
    country: [sha256('in')],
  };
  if (e.email) userData.em = [sha256(e.email.trim().toLowerCase())];
  if (e.state) userData.st = [sha256(e.state.trim().toLowerCase().replace(/[^a-z]/g, ''))];
  if (e.fbc) userData.fbc = e.fbc;
  if (e.fbp) userData.fbp = e.fbp;
  if (e.clientIp) userData.client_ip_address = e.clientIp;
  if (e.userAgent) userData.client_user_agent = e.userAgent;

  const body: Record<string, unknown> = {
    data: [
      {
        event_name: e.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: e.eventId,
        action_source: 'website',
        event_source_url: e.eventSourceUrl,
        user_data: userData,
      },
    ],
  };
  if (process.env.META_CAPI_TEST_EVENT_CODE) body.test_event_code = process.env.META_CAPI_TEST_EVENT_CODE;

  try {
    const res = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
    );
    if (!res.ok) return { sent: false, error: `http_${res.status}: ${(await res.text()).slice(0, 300)}` };
    return { sent: true };
  } catch (err) {
    return { sent: false, error: err instanceof Error ? err.message : 'fetch_failed' };
  }
}
