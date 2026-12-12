import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InteractiveLeadFunnel from '@/components/InteractiveLeadFunnel';
import { serializeJsonLd } from '@/lib/json-ld';
import { ArrowRight, CreditCard, ExternalLink, Phone } from 'lucide-react';

const PAGE_URL = 'https://www.credsettle.com/icici-credit-card-settlement-percentage';
const TITLE = 'ICICI Credit Card Settlement Percentage | CredSettle';
const H1 = 'ICICI Credit Card Settlement %: Bands, Charges and Offers';
const DESCRIPTION =
  'See indicative ICICI Bank credit card settlement % ranges by overdue stage, what shifts the offer, and how to check it before paying ₹3L+ debt.';
const PUBLISHED = '2026-12-12T10:00:00+05:30';
const MITC_URL = 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/revamp-page-images/docs/pdf/mitc_cc.pdf';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'article', locale: 'en_IN', siteName: 'CredSettle', url: PAGE_URL },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

const BANDS = [
  { stage: 'Up to 89 days past due', pay: 'Usually the full amount', note: 'ICICI rarely settles a card that is not yet a non-performing asset. Ask about reversing late fees or converting dues to EMI.' },
  { stage: '90 to 180 days past due', pay: 'About 50% to 65% of the total', note: 'Interest, late fees and GST are usually where the reduction comes from, with documented hardship.' },
  { stage: 'More than 180 days past due', pay: 'About 40% to 55% of the total', note: 'The lowest figures usually need one payment, made by the date in the letter.' },
];

const OPTIONS = [
  { option: 'One payment', how: 'A single payment by the date in the settlement letter.', watch: 'Usually the deepest reduction. Have the money ready before you accept.' },
  { option: 'Two or three instalments', how: 'Each instalment has a fixed date, all within about three months.', watch: 'Often a slightly higher total. Missing one date can cancel the whole offer.' },
  { option: 'Instalments beyond three months', how: 'A longer payment plan agreed with the bank.', watch: 'Under RBI’s compromise settlement framework this is treated as a restructuring. Ask how it will be reported.' },
];

const FAQS = [
  {
    q: 'What settlement percentage does ICICI Bank accept on credit cards?',
    a: 'ICICI Bank does not publish settlement percentages. On unsecured ICICI cards more than 90 days past due, offers commonly fall between about 40% and 65% of the total outstanding, depending on how long the card has been unpaid, proof of hardship and whether you pay in one go. None of this is guaranteed.',
  },
  {
    q: 'Is the percentage worked out on what I spent or on the total due?',
    a: 'On the total outstanding on the date of the offer. That figure already includes interest at up to 3.75% a month, late payment charges and GST, so it is usually well above what you actually spent on the card.',
  },
  {
    q: 'Can I settle an Amazon Pay ICICI credit card with Amazon?',
    a: 'No. The Amazon Pay ICICI Bank credit card is issued by ICICI Bank, so the dues are owed to ICICI Bank and any settlement is agreed with ICICI, not with Amazon. The same applies to other co-branded ICICI cards.',
  },
  {
    q: 'Will ICICI settle a card that is less than 90 days overdue?',
    a: 'Rarely. Before 90 days the card is not yet a non-performing asset, so the bank normally asks for the full dues. You can still ask for late fees to be reversed or for the balance to be converted to EMIs.',
  },
  {
    q: 'Can ICICI recover dues from my ICICI savings or salary account?',
    a: 'Bank card terms usually include a right of set-off over other accounts with the same bank, and banks have a general lien under Section 171 of the Indian Contract Act, 1872. Check your card terms if your income is credited to an ICICI account.',
  },
  {
    q: 'Does CredSettle handle a small ICICI card bill?',
    a: 'CredSettle takes cases where total unsecured debt across credit cards, personal loans and loan apps is ₹3,00,000 or more. For a single smaller ICICI card, the ranges and checks on this page help you negotiate directly.',
  },
];

export default function IciciCreditCardSettlementPercentagePage() {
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
          { '@type': 'ListItem', position: 3, name: 'ICICI Credit Card Settlement %', item: PAGE_URL },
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
  const tableHead = 'bg-slate-100 text-slate-800 border-b border-slate-200';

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
              <CreditCard className="w-4 h-4 text-blue-200" aria-hidden="true" />
              <span>ICICI Bank and co-branded ICICI cards</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 tracking-tight leading-tight">{H1}</h1>
            <p className="text-base sm:text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
              ICICI Bank does not publish credit card settlement percentages. For unsecured ICICI cards more than 90 days past due, offers commonly land between about 40% and 65% of the total outstanding. The figure moves with how long the card has been unpaid, your proof of hardship, and whether you pay in one go or in instalments.
            </p>
          </div>
        </section>

        <nav aria-label="Breadcrumb" className="bg-white border-b border-slate-200">
          <ol className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-600">
            <li><Link href="/" className="hover:text-blue-700">Home</Link></li>
            <li className="text-slate-400">/</li>
            <li><Link href="/credit-card-settlement-by-bank" className="hover:text-blue-700">Credit Card Settlement by Bank</Link></li>
            <li className="text-slate-400">/</li>
            <li className="font-semibold text-slate-900">ICICI Credit Card Settlement %</li>
          </ol>
        </nav>

        <div className="bg-slate-50 pt-6">
          <p className="max-w-2xl mx-auto px-4 text-center text-xs sm:text-sm text-slate-700 leading-relaxed">
            ICICI card plus other cards, a personal loan or app loans adding up to <strong>₹3 lakh or more</strong>? Get one plan that covers every lender.
          </p>
          <InteractiveLeadFunnel className="!pt-4 !pb-8" />
        </div>

        <div className="max-w-5xl mx-auto px-4 py-10 space-y-12">
          <section id="icici-bands" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Indicative ICICI Credit Card Settlement % by Days Past Due</h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className={tableHead}>
                    <th className="p-3.5 font-bold">Days past due</th>
                    <th className="p-3.5 font-bold">What you may pay</th>
                    <th className="p-3.5 font-bold">What it depends on</th>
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
              Broad ranges seen on unsecured private-bank card settlements, including ICICI. ICICI does not publish them, they are not a promise, and every case is decided by the bank.
            </p>
          </section>

          <section id="icici-charges" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">ICICI Card Charges That Grow Your Settlement Base</h2>
            <p className="text-sm md:text-base text-slate-700 leading-relaxed">
              ICICI&apos;s Most Important Terms and Conditions (last updated 11 Dec 2026) set finance charges of 3.75% a month, or 45% a year, from 15 November 2024. The same rate applies to retail spends, cash advances, missed minimum payments and late payments. The 1838 Reserve ICICI Bank card is the exception, at 1.67% a month. GST is charged on top.
            </p>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-700 leading-relaxed space-y-2">
              <p className="font-semibold text-slate-900">Worked example</p>
              <p>An unpaid ICICI card balance of ₹1,50,000 grows to roughly ₹1.94 lakh in six months at 3.75% a month plus 18% GST on the interest, before any late payment charges.</p>
              <p>That is why the percentage in an offer can look generous while the rupee amount is close to what you originally spent. Compare the offer with your actual spends.</p>
            </div>
          </section>

          <section id="icici-payment-options" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">One Payment or Instalments: Choosing an ICICI Offer</h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className={tableHead}>
                    <th className="p-3.5 font-bold">Option</th>
                    <th className="p-3.5 font-bold">How it works</th>
                    <th className="p-3.5 font-bold">What to watch</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {OPTIONS.map((o) => (
                    <tr key={o.option}>
                      <td className="p-3.5 font-semibold text-slate-900">{o.option}</td>
                      <td className="p-3.5 leading-relaxed">{o.how}</td>
                      <td className="p-3.5 leading-relaxed">{o.watch}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              Settling more than one card? The{' '}
              <Link href="/tools/multiple-credit-card-payoff-vs-settlement-calculator" className={linkClass}>multiple card payoff vs settlement planner</Link>{' '}
              helps you decide which card to settle first.
            </p>
          </section>

          <section id="icici-co-brand" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Co-Branded ICICI Cards: Amazon Pay and Others</h2>
            <p className="text-sm md:text-base text-slate-700 leading-relaxed">
              Many people hold an ICICI card through a partner brand, such as the Amazon Pay ICICI Bank credit card. The card is issued by ICICI Bank, so the debt is owed to ICICI and the settlement is agreed with ICICI. The partner cannot settle it, and rewards or wallet balances with the partner do not reduce the card dues. Your card statement names the issuing bank.
            </p>
            <p className="text-sm md:text-base text-slate-700 leading-relaxed">
              If your ICICI card has already been blocked, read{' '}
              <Link href="/icici-credit-card-blocked-due-to-non-payment" className={linkClass}>what an ICICI card block for non-payment means</Link>.
            </p>
          </section>

          <section id="icici-verify" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Verifying an ICICI Settlement Offer on icici.bank.in</h2>
            <ul className="space-y-3 text-sm md:text-base text-slate-700 leading-relaxed list-disc pl-5">
              <li><strong>Official domain.</strong> ICICI Bank&apos;s website is now icici.bank.in, and icicibank.com redirects there. Offers from any other domain, or only on WhatsApp, should be checked before you do anything.</li>
              <li><strong>Call back.</strong> Confirm the offer and its reference number on the customer care number printed on your ICICI statement or listed on icici.bank.in.</li>
              <li><strong>Read the letter.</strong> It should give your masked card number, total outstanding, settled amount, payment dates and a reference number. Use the{' '}
                <Link href="/credit-card-settlement-letter-format" className={linkClass}>settlement letter checklist</Link>{' '}
                before paying.</li>
              <li><strong>Pay ICICI only.</strong> Pay to your ICICI card account or ICICI&apos;s official payment channels, never to an individual.</li>
            </ul>
          </section>

          <section id="icici-after" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">ICICI Card Settlement and Your Credit Report</h2>
            <p className="text-sm md:text-base text-slate-700 leading-relaxed">
              After the last payment, ask ICICI for a closure or No Dues letter that quotes the settlement reference. The card will be reported as &quot;Settled&quot;, which lowers your credit score. Under RBI&apos;s compromise settlement framework, first issued on 8 June 2023, ICICI must wait at least 12 months before giving you fresh credit on non-farm loans.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <li><Link href="/icici-credit-card-settlement" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">ICICI credit card settlement guide</Link></li>
              <li><Link href="/credit-card-settlement/icici" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">ICICI card settlement process</Link></li>
              <li><Link href="/credit-card-settlement-by-bank" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">Settlement help for every card issuer</Link></li>
              <li><Link href="/hdfc-credit-card-settlement-percentage" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">Compare: HDFC card settlement percentage</Link></li>
            </ul>
          </section>

          <section id="faqs" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">ICICI Credit Card Settlement Percentage: Common Questions</h2>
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
                  <span>ICICI Bank credit card MITC</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{' '}
                (3.75% a month from 15 Nov 2024; 1.67% a month on 1838 Reserve).
              </p>
              <p>
                <a href="https://www.rbi.org.in/commonman/english/Scripts/FAQs.aspx?Id=3459" target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1 text-blue-700 hover:underline">
                  <span>RBI FAQs on compromise settlements</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{' '}
                (12-month minimum cooling period; settlements over three months treated as restructuring).
              </p>
            </div>
          </aside>
        </div>
      </main>
      <Footer hideFunnel />
    </div>
  );
}
