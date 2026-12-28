import type { Metadata } from 'next';
import { getPaginatedBlogs } from '@/lib/blogs';
import { ensureBlogSlug } from '@/lib/slug';
import { RESOURCES_FAQ } from '@/components/new-design/content';
import Guides from '@/components/new-design/Guides';
import { Ending, Questions, Section } from '@/components/new-design/ui';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Debt & Loan Settlement Guides | CredSettle Preview',
  description:
    'Preview of the new CredSettle resources page. Browse simple guides on loan settlement, credit cards, bank rules and your rights with recovery agents.',
  alternates: { canonical: 'https://www.credsettle.com/new-design/resources' },
};

export default async function NewResources() {
  const { blogs, pagination } = await getPaginatedBlogs(1, 9);
  const first = blogs.map((b) => ({ id: b.id, title: b.title, date: b.date, slug: ensureBlogSlug(b.slug, b.title, b.id), image: b.image }));
  return (
    <div className="centred">
      <Guides first={first} firstTotalPages={pagination.totalPages} />
      <Section>
        <Questions title="Resources FAQ: We’ve Got Answers." items={RESOURCES_FAQ} />
      </Section>
      <Ending
        title="Ready to End Your Debt Struggle?"
        text="Stop harassment and secure your RBI-compliant settlement for a debt-free future."
      />
    </div>
  );
}
