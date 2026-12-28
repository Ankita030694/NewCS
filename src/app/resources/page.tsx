import type { Metadata } from 'next';
import { getPaginatedBlogs } from '@/lib/blogs';
import { ensureBlogSlug } from '@/lib/slug';
import { RESOURCES_FAQ } from '@/components/site/content';
import Guides from '@/components/site/Guides';
import { Ending, Questions, Section } from '@/components/site/ui';
import SiteShell, { faqSchema } from '@/components/site/SiteShell';

// Cached for an hour as a safety net. Posts saved in the admin panel refresh this page
// straight away through /api/revalidate-blogs.
export const revalidate = 3600;

// Title and description are in layout.tsx
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.credsettle.com/resources' },
};

export default async function ResourcesPage() {
  const { blogs, pagination } = await getPaginatedBlogs(1, 9);
  const first = blogs.map((b) => ({ id: b.id, title: b.title, date: b.date, slug: ensureBlogSlug(b.slug, b.title, b.id), image: b.image }));
  return (
    <SiteShell schemas={[faqSchema(RESOURCES_FAQ)]}>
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
    </SiteShell>
  );
}
