import type { BlogSite } from './blog-site-types';

// CredSettle's settings for the shared blog system (post page, admin form, infographic).
export const BLOG_SITE: BlogSite = {
  name: 'CredSettle',
  domain: 'credsettle.com',
  blogPath: '/resources',
  outsideRel: 'nofollow noopener noreferrer',
  disclaimer: 'This article is general information on Indian law, not legal or financial advice for your case. Rules and dates can change, so check the current position before you act.',
  cta: {
    label: 'Speak to our team',
    title: 'Behind on a loan or credit card?',
    sideTitle: 'Need help with a loan?',
    text: 'Tell us what you owe and who is calling. Our team looks at your papers and explains the options open to you.',
    button: 'Talk to CredSettle',
    href: '/contact',
    second: { label: 'Call +91 88002 26635', href: 'tel:+918800226635' },
  },
  theme: { page: '#EEF5FB', dark: '#0C2756', accent: '#007AFF', accentDark: '#0059BF', accentText: '#FFFFFF', tint: '#F0F7FF', line: '#BFE0FF' },
  infographic: { page: '#F0F7FF', header: '#0C2756', headerText: '#FFFFFF', accent: '#007AFF', accentText: '#FFFFFF', accentDark: '#0059BF', ink: '#0C2756', body: '#334155', card: '#FFFFFF', line: '#BFE0FF' },
  coverSize: { width: 1536, height: 864 },
  authors: ['Ashish Jhangra'],
  topicHint: "Optional: CredSettle's view, notes, or a link to the news story",
};
