import type { Metadata } from 'next';

// Paid-ad landing page: kept out of search results and the sitemap on purpose.
export const metadata: Metadata = {
  title: 'Loan Settlement Eligibility Check | CredSettle India',
  description:
    'Answer three quick questions to see if your credit card or personal loan dues of ₹3 lakh or more qualify for a lawyer-led settlement plan with CredSettle.',
  alternates: { canonical: 'https://www.credsettle.com/check-eligibility' },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function CheckEligibilityLayout({ children }: { children: React.ReactNode }) {
  return children;
}
