import { WHATSAPP_NUMBER } from '@/lib/whatsapp';

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Resources', href: '/resources' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
];

// The number is used for WhatsApp only, never shown or dialled. On click WhatsAppLinkTagger adds the page tag that turns the chat into a lead.
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('I want to settle my loan')}`;
export const MAP_HREF = 'https://maps.app.goo.gl/JCgKrU6LZSb2BDpS8';

/** Sent by "Get legal help" style buttons; the lead form on the page picks the answer and moves on. */
export const ASK_EVENT = 'credsettle:ask';
export function askAbout(issueIndex: number) {
  window.dispatchEvent(new CustomEvent<number>(ASK_EVENT, { detail: issueIndex }));
}
/** For "View more" links: shows the form's first question. */
export const FIRST_QUESTION = -1;
