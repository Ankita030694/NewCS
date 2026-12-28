import { WHATSAPP_NUMBER } from '@/lib/whatsapp';

/** Where the new design lives while it is a preview. */
const PREVIEW = '/new-design';

/** With `npm run dev` the new pages also answer at the normal addresses (see next.config.ts), so links use those. */
export const BASE = process.env.NODE_ENV === 'development' ? '' : PREVIEW;

/** "/new-design/services" and "/services" are the same page: both give "/services". */
export const plainPath = (pathname: string) => pathname.replace(PREVIEW, '') || '/';

export const NAV = [
  { label: 'Home', href: BASE || '/' },
  { label: 'Services', href: `${BASE}/services` },
  { label: 'Resources', href: `${BASE}/resources` },
  { label: 'About Us', href: `${BASE}/about` },
  { label: 'Contact Us', href: `${BASE}/contact` },
];

export const HOME_HREF = NAV[0].href;
// Always the preview address: the site-wide popup catches clicks on exact "/contact" links
export const CONTACT_HREF = `${PREVIEW}/contact`;
// The number is used for WhatsApp only, never shown or dialled. On click WhatsAppLinkTagger adds the page tag that turns the chat into a lead.
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('I want to settle my loan')}`;
export const MAP_HREF = 'https://maps.app.goo.gl/JCgKrU6LZSb2BDpS8';

/** Sent by "Get legal help" style buttons; the lead form on the page picks the answer and moves on. */
export const ASK_EVENT = 'credsettle:new-design-ask';
export function askAbout(issueIndex: number) {
  window.dispatchEvent(new CustomEvent<number>(ASK_EVENT, { detail: issueIndex }));
}
/** For "View more" links: shows the form's first question. */
export const FIRST_QUESTION = -1;
