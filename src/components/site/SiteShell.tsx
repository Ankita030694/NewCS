import { Figtree } from 'next/font/google';
import { serializeJsonLd } from '@/lib/json-ld';
import type { Question } from './content';
import { Footer, Header } from './Shell';
import { WhatsAppFloat } from './ui';
import './site.css';

const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' });

/** Header, footer, font and styles shared by Home, Services, Resources, About and Contact. */
export default function SiteShell({ schemas = [], children }: { schemas?: object[]; children: React.ReactNode }) {
  return (
    <div className={`nd ${figtree.variable}`}>
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      ))}
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

/** FAQ data for search engines, made from the same words the visitor sees. */
export const faqSchema = (items: Question[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((q) => ({
    '@type': 'Question',
    name: q.question,
    acceptedAnswer: { '@type': 'Answer', text: `${q.short} ${q.answer}` },
  })),
});
