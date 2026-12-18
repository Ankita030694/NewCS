/**
 * Microsoft Clarity helpers (heatmaps + session recordings).
 *
 * The loader lives in src/components/MicrosoftClarity.tsx. It installs a queue stub on
 * window.clarity before the real script arrives, so these calls are safe at any time:
 * they are queued until Clarity loads and are no-ops when Clarity is disabled.
 *
 * Never pass personal data (name, email, phone, debt amount typed by the user) to these
 * helpers: tags and events show up in the Clarity dashboard in plain text.
 */

type ClarityFn = (method: string, ...args: unknown[]) => void;

declare global {
  interface Window {
    clarity?: ClarityFn;
  }
}

/**
 * Clarity project "CredSettle Website" (www.credsettle.com), in the Tech AMA Clarity account.
 * NEXT_PUBLIC_CLARITY_PROJECT_ID overrides it. Sessions also carry the tag site=credsettle.
 */
export const CLARITY_PROJECT_ID = (process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || "zuv6im5dnu").trim();
export const CLARITY_SITE_TAG = "credsettle";

// Off in `next dev` so local testing does not pollute the dashboard.
// Set NEXT_PUBLIC_CLARITY_DEV=true to load it locally while debugging.
export const CLARITY_ENABLED =
  /^[a-z0-9]+$/i.test(CLARITY_PROJECT_ID) &&
  (process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_CLARITY_DEV === "true");

type ClarityStub = ClarityFn & { q?: unknown[] };

function call(method: string, ...args: unknown[]) {
  if (!CLARITY_ENABLED || typeof window === "undefined") return;
  try {
    // Same queue stub as the official snippet, so calls made before it runs are not lost.
    if (typeof window.clarity !== "function") {
      const stub: ClarityStub = function (...a: unknown[]) {
        (stub.q = stub.q || []).push(a);
      };
      window.clarity = stub;
    }
    window.clarity(method, ...args);
  } catch {
    // Analytics must never break the page.
  }
}

/** Custom event, filterable under "Smart events / Custom events" in Clarity. */
export function clarityEvent(name: string) {
  call("event", name);
}

/** Custom tag on the current session, filterable under "Custom tags". */
export function clarityTag(key: string, value: string | string[]) {
  call("set", key, value);
}

/** Prioritise this session's recording so Clarity keeps it when sampling. */
export function clarityUpgrade(reason: string) {
  call("upgrade", reason);
}

/**
 * Records a successful lead: event + source tag + recording priority.
 * `source` is the form that sent it, e.g. "popup", "funnel", "contact", "eligibility".
 */
export function clarityLead(source: string, extraTags: Record<string, string> = {}) {
  clarityEvent("lead_submit");
  clarityEvent(`lead_submit_${source}`);
  clarityTag("lead_source", source);
  clarityTag("lead_submitted", "yes");
  for (const [key, value] of Object.entries(extraTags)) clarityTag(key, value);
  clarityUpgrade("lead_submit");
}
