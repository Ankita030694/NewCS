import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InteractiveLeadFunnel from '@/components/InteractiveLeadFunnel';
import { serializeJsonLd } from '@/lib/json-ld';
import { ArrowRight, ExternalLink, Percent, Phone } from 'lucide-react';

const PAGE_URL = 'https://www.credsettle.com/hdfc-credit-card-settlement-percentage';
const TITLE = 'HDFC Credit Card Settlement Percentage | CredSettle';
const H1 = 'HDFC Credit Card Settlement %: Ranges, Rules and Checks';
const DESCRIPTION =
  'See indicative HDFC credit card settlement % ranges by overdue stage, what moves the offer, and how to check it before paying ₹3L+ total debt.';
const PUBLISHED = '2026-12-12T10:00:00+05:30';
const MITC_URL =
  'https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/credit-cards/personal-mitc/mitc-in-english.pdf';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'article', locale: 'en_IN', siteName: 'CredSettle', url: PAGE_URL },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

const BANDS = [
  { stage: '30 to 89 days overdue', pay: 'Usually 100% of dues', note: 'Settlement is rarely offered this early. Ask for late-fee and interest reversal or an EMI plan instead.' },
  { stage: '90 to 180 days overdue (NPA)', pay: 'About 50% to 65% of total dues', note: 'Interest and fees are the first to be cut, and only with proof of hardship.' },
  { stage: '180+ days overdue', pay: 'About 40% to 55% of total dues', note: 'Deeper cuts usually need a single lump sum close to your original spends.' },
];

const FAQS = [
  {
    q: 'What percentage does HDFC Bank accept to settle a credit card?',
    a: 'HDFC does not publish settlement percentages. On unsecured HDFC cards more than 90 days overdue, offers commonly fall between about 40% and 65% of the total outstanding, depending on how long the card has been unpaid, your proof of hardship and whether you can pay in one go. None of this is guaranteed.',
  },
  {
    q: 'Does HDFC offer a better settlement after 180 days?',
    a: 'Cards that have been unpaid for longer are often offered deeper reductions, but waiting has a cost: interest at up to 3.75% a month keeps adding to the bill, the account is reported as overdue every month, and recovery calls continue. A lower percentage of a bigger bill can still mean paying more.',
  },
  {
    q: 'Can I settle an HDFC credit card issued against a fixed deposit?',
    a: 'Settlement waivers are unlikely. A card issued against a fixed deposit is secured by that deposit, and under the card terms the bank can recover the overdue amount from it.',
  },
  {
    q: 'Can HDFC take money from my HDFC savings or salary account?',
    a: 'Bank card terms usually include a right of set-off over other accounts you hold with the same bank, and banks have a general lien under Section 171 of the Indian Contract Act, 1872. If your salary is credited to an HDFC account, read your card terms carefully before you default or negotiate.',
  },
  {
    q: 'Can I pay an HDFC credit card settlement in instalments?',
    a: 'HDFC may allow two or three instalments. Under RBI’s compromise settlement framework, a settlement paid over more than three months is treated as a restructuring, so get the full schedule and the reporting status in writing before you pay the first instalment.',
  },
  {
    q: 'Does CredSettle handle a small HDFC card bill?',
    a: 'CredSettle takes cases where total unsecured debt across credit cards, personal loans and loan apps is ₹3,00,000 or more. For a single smaller HDFC card, this page and the HDFC settlement letter checks help you negotiate directly.',
  },
];

export default function HdfcCreditCardSettlementPercentagePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${PAGE_URL}#article`,
        headline: H1,
        description: DESCRIPTION,
        inLanguage: 'en-IN',
        mainEntityOfPage: PAGE_URL,
        datePublished: PUBLISHED,
        dateModified: PUBLISHED,
        author: { '@type': 'Person', '@id': 'https://www.credsettle.com/author/ashish-jhangra#author', name: 'Ashish Jhangra', url: 'https://www.credsettle.com/author/ashish-jhangra' },
        publisher: { '@type': 'Organization', name: 'CredSettle', url: 'https://www.credsettle.com', logo: { '@type': 'ImageObject', url: 'https://www.credsettle.com/credsettle-logo-black.png' } },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.credsettle.com/' },
          { '@type': 'ListItem', position: 2, name: 'Credit Card Settlement by Bank', item: 'https://www.credsettle.com/credit-card-settlement-by-bank' },
          { '@type': 'ListItem', position: 3, name: 'HDFC Credit Card Settlement %', item: PAGE_URL },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

  const linkClass = 'text-blue-700 font-semibold hover:underline';

  return (
    <div className="relative min-h-screen bg-white">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />

      <main className="min-h-screen bg-slate-50 text-slate-900">
        <section
          className="relative text-white pt-28 pb-14 md:pt-32 md:pb-16 px-4 md:px-8"
          style={{ background: 'radial-gradient(136.19% 254.89% at -1.53% 10.35%, #2F6CE2 0%, #001235 100%)' }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs sm:text-sm font-bold uppercase tracking-wide mb-5">
              <Percent className="w-4 h-4 text-blue-200" aria-hidden="true" />
              <span>HDFC Bank credit cards</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 tracking-tight leading-tight">{H1}</h1>
            <p className="text-base sm:text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
              HDFC Bank does not publish credit card settlement percentages. On unsecured HDFC cards more than 90 days overdue, offers commonly land between about 40% and 65% of the total outstanding. Where you fall depends on how long the card has been unpaid, your proof of hardship, and whether you can pay in one go.
            </p>
          </div>
        </section>

        <nav aria-label="Breadcrumb" className="bg-white border-b border-slate-200">
          <ol className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-600">
            <li><Link href="/" className="hover:text-blue-700">Home</Link></li>
            <li className="text-slate-400">/</li>
            <li><Link href="/credit-card-settlement-by-bank" className="hover:text-blue-700">Credit Card Settlement by Bank</Link></li>
            <li className="text-slate-400">/</li>
            <li className="font-semibold text-slate-900">HDFC Credit Card Settlement %</li>
          </ol>
        </nav>

        <div className="bg-slate-50 pt-6">
          <p className="max-w-2xl mx-auto px-4 text-center text-xs sm:text-sm text-slate-700 leading-relaxed">
            HDFC card plus other cards, a personal loan or app loans adding up to <strong>₹3 lakh or more</strong>? Get one settlement plan for all of them.
          </p>
          <InteractiveLeadFunnel className="!pt-4 !pb-8" />
        </div>

        <div className="max-w-5xl mx-auto px-4 py-10 space-y-12">
          <section id="hdfc-bands" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Indicative HDFC Credit Card Settlement % by Overdue Stage</h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-800 border-b border-slate-200">
                    <th className="p-3.5 font-bold">How overdue the card is</th>
                    <th className="p-3.5 font-bold">What you may pay</th>
                    <th className="p-3.5 font-bold">What drives it</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {BANDS.map((b) => (
                    <tr key={b.stage}>
                      <td className="p-3.5 font-semibold text-slate-900">{b.stage}</td>
                      <td className="p-3.5">{b.pay}</td>
                      <td className="p-3.5 leading-relaxed">{b.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              These are broad ranges seen on unsecured private-bank card settlements, including HDFC. They are not published by HDFC, they are not a promise, and HDFC decides each case on its own. The percentage applies to the total outstanding on the date of the offer, which already includes interest, fees and GST.
            </p>
          </section>

          <section id="hdfc-offer-drivers" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">What Moves an HDFC Card Settlement Offer Up or Down</h2>
            <ul className="space-y-3 text-sm md:text-base text-slate-700 leading-relaxed list-disc pl-5">
              <li><strong>Days past due.</strong> Below 90 days the card is not yet a non-performing asset, so HDFC usually pushes for full payment or an EMI plan. Offers tend to improve once the card crosses 90 and then 180 days.</li>
              <li><strong>One payment or instalments.</strong> A single lump sum gets the deepest cut. Two or three instalments are common. Under RBI&apos;s compromise settlement framework, anything paid over more than three months is treated as a restructuring.</li>
              <li><strong>Proof of hardship.</strong> A termination letter, medical bills or business loss records carry more weight than a phone call.</li>
              <li><strong>Recent spending.</strong> Large purchases or cash withdrawals just before the default make the bank less willing to waive anything.</li>
              <li><strong>Card type.</strong> HDFC charges a lower 1.99% a month on Infinia and Diners Black cards. Cards issued against a fixed deposit are secured, so the bank can recover from the deposit instead of settling.</li>
            </ul>
          </section>

          <section id="hdfc-finance-charges" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">How HDFC&apos;s 3.75% Monthly Finance Charge Inflates the Bill</h2>
            <p className="text-sm md:text-base text-slate-700 leading-relaxed">
              HDFC&apos;s Most Important Terms and Conditions (version 4.22, updated 11 Dec 2026) set finance charges of 3.75% a month, or 45% a year, on most credit cards, with GST added on top. That is why the total on an unpaid card grows quickly.
            </p>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-700 leading-relaxed space-y-2">
              <p className="font-semibold text-slate-900">Worked example</p>
              <p>A revolving balance of ₹2,00,000 attracts about ₹7,500 of interest in a month (3.75%), plus 18% GST on that interest. Left unpaid for six months, the balance reaches roughly ₹2.59 lakh before any late payment charges.</p>
              <p>A 50% settlement on ₹2.59 lakh is about ₹1.30 lakh. Always compare an offer with what you actually spent on the card, not only with the inflated total.</p>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              Paying several cards? The{' '}
              <Link href="/tools/multiple-credit-card-payoff-vs-settlement-calculator" className={linkClass}>payoff vs settlement planner for multiple cards</Link>{' '}
              shows what each route costs.
            </p>
          </section>

          <section id="hdfc-set-off" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">HDFC Salary Account and Set-Off Risk During Default</h2>
            <p className="text-sm md:text-base text-slate-700 leading-relaxed">
              Many cardholders also have their salary credited to an HDFC account. Bank card terms usually give the bank a right of set-off over other accounts you hold with it, and banks have a general lien under Section 171 of the Indian Contract Act, 1872. In practice this means money in your HDFC savings or salary account can be used towards overdue card dues.
            </p>
            <p className="text-sm md:text-base text-slate-700 leading-relaxed">
              Read your card terms before you default or start negotiating, and plan where your income will be credited. If your HDFC card is already blocked, see{' '}
              <Link href="/hdfc-credit-card-blocked-due-to-non-payment" className={linkClass}>what happens when an HDFC card is blocked for non-payment</Link>.
            </p>
          </section>

          <section id="hdfc-check-offer" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Checking an HDFC Settlement Offer Before You Pay</h2>
            <ul className="space-y-3 text-sm md:text-base text-slate-700 leading-relaxed list-disc pl-5">
              <li><strong>Official sender only.</strong> HDFC&apos;s website is now hdfc.bank.in, and the old hdfcbank.com addresses redirect there. Treat any offer from another domain, or only on WhatsApp, as suspect.</li>
              <li><strong>Everything in writing.</strong> The letter should show your masked card number, the total outstanding, the settled amount, the payment dates and a reference number. See the full{' '}
                <Link href="/credit-card-settlement-letter-format" className={linkClass}>credit card settlement letter checklist</Link>.</li>
              <li><strong>Pay the card account.</strong> Pay only to your HDFC card account or HDFC&apos;s official payment channels, never to an agent&apos;s personal account or UPI ID.</li>
              <li><strong>Confirm with HDFC directly.</strong> Use the{' '}
                <Link href="/hdfc-credit-card-settlement-email-id-and-number" className={linkClass}>official HDFC credit card email and grievance numbers</Link>{' '}
                to check the reference number before paying.</li>
            </ul>
          </section>

          <section id="hdfc-after-settlement" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">After an HDFC Card Settlement: Reporting and Cooling Period</h2>
            <p className="text-sm md:text-base text-slate-700 leading-relaxed">
              Once the last instalment is paid, ask HDFC for a closure or No Dues letter that quotes the settlement reference. The card will appear on your credit report as &quot;Settled&quot;, which lowers your score. Under RBI&apos;s framework, HDFC must also wait at least 12 months before giving you fresh credit on non-farm loans.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <li><Link href="/credit-card-settlement/hdfc" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">HDFC credit card settlement process</Link></li>
              <li><Link href="/credit-card-settlement-hdfc" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">HDFC card settlement guide</Link></li>
              <li><Link href="/credit-card-settlement-by-bank" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">Settlement help for every card issuer</Link></li>
              <li><Link href="/settle-multiple-credit-cards" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">Settling several credit cards together</Link></li>
              <li><Link href="/icici-credit-card-settlement-percentage" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">Compare: ICICI card settlement percentage</Link></li>
            </ul>
          </section>

          <section id="faqs" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">HDFC Credit Card Settlement Percentage: Common Questions</h2>
            <div className="space-y-3">
              {FAQS.map((faq) => (
                <details key={faq.q} className="group rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                  <summary className="cursor-pointer font-bold text-slate-900 group-open:text-blue-700">{faq.q}</summary>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>

          <aside className="rounded-3xl bg-white border border-slate-200 p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Link href="/author/ashish-jhangra" className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-extrabold text-sm shrink-0">AJ</Link>
                <div>
                  <Link href="/author/ashish-jhangra" className="text-sm font-bold text-slate-900 hover:text-blue-700 block">Ashish Jhangra</Link>
                  <p className="text-xs text-slate-500">Legal and debt resolution. Published 12 Dec 2026.</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <a href="#lead-funnel" className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:underline">
                  <span>Check my ₹3L+ debt plan</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a href="tel:+918800226635" className="inline-flex items-center gap-1.5 text-blue-700 hover:underline">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>+91-8800226635</span>
                </a>
              </div>
            </div>
            <div className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-3 space-y-1">
              <p>Sources, checked 12 Dec 2026:</p>
              <p>
                <a href={MITC_URL} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1 text-blue-700 hover:underline">
                  <span>HDFC Bank credit card MITC, version 4.22</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{' '}
                (finance charges 3.75% a month on most cards; 1.99% on Infinia and Diners Black).
              </p>
              <p>
                <a href="https://www.rbi.org.in/commonman/english/Scripts/FAQs.aspx?Id=3459" target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1 text-blue-700 hover:underline">
                  <span>RBI FAQs on compromise settlements</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{' '}
                (framework first issued 8 June 2023: 12-month minimum cooling period; settlements over three months treated as restructuring).
              </p>
            </div>
          </aside>
        </div>
      </main>
      <Footer hideFunnel />
    </div>
  );
}
