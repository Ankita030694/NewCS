import type { Metadata } from 'next';
import { Figtree } from 'next/font/google';
import { Footer, Header } from '@/components/new-design/Shell';
import { WhatsAppFloat } from '@/components/new-design/ui';
import './new-design.css';

const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' });

// Preview of the redesign. Kept out of search so it never competes with the live pages.
export const metadata: Metadata = {
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function NewDesignLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`nd ${figtree.variable}`}>
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
