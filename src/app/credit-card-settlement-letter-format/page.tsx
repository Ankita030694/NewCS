import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InteractiveLeadFunnel from '@/components/InteractiveLeadFunnel';
import { serializeJsonLd } from '@/lib/json-ld';
import { AlertTriangle, ArrowRight, CheckCircle2, ExternalLink, FileText, Phone } from 'lucide-react';

const PAGE_URL = 'https://www.credsettle.com/credit-card-settlement-letter-format';
const TITLE = 'Credit Card Settlement Letter Format Guide | CredSettle';
const H1 = 'Credit Card Settlement Letter: Format, Sample and Checks';
const DESCRIPTION =
  'See what a valid credit card settlement letter must say, copy a sample request letter, and check the offer before you pay any of your card dues.';
const PUBLISHED = '2026-12-12T10:00:00+05:30';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'article', locale: 'en_IN', siteName: 'CredSettle', url: PAGE_URL },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

const MUST_CONTAIN = [
  { item: 'Who it is from', check: "The card issuer's letterhead, or an email from the domain listed on the issuer's own website. Many banks now use .bank.in addresses (for example hdfc.bank.in and icici.bank.in)." },
  { item: 'Your account', check: 'Your full name and the card number masked to the last four digits, so the offer cannot be applied to a different card.' },
  { item: 'Total outstanding', check: 'The full amount the issuer says you owe on a stated date. This is the figure being reduced.' },
  { item: 'Settlement amount', check: 'The reduced amount you will pay, in figures and words, and that it is accepted as full and final settlement of the card account.' },
  { item: 'Payment schedule', check: 'One payment or a few instalments, each with an exact date. Missing a date usually cancels the whole offer.' },
  { item: 'How to pay', check: "Payment to your card account or the issuer's official payment link only. Never a personal bank account or a UPI ID belonging to an agent." },
  { item: 'Credit bureau reporting', check: 'How the account will be reported once paid. Expect "Settled", not "Closed".' },
  { item: 'Reference and validity', check: 'A reference number, the date of the letter, the last date the offer is valid, and the issuing department or signatory.' },
];

const RED_FLAGS = [
  'You are asked to pay into a personal bank account, a UPI ID or a wallet instead of your card account.',
  'The "letter" only exists as a WhatsApp image or a message with no reference number.',
  "It comes from a Gmail, Yahoo or look-alike domain rather than the domain on the issuer's website.",
  'The caller pushes you to pay today and refuses to send the offer in writing first.',
  'The amount or the dates change between the call and the document.',
];

const FAQS = [
  {
    q: 'Is a credit card settlement letter the same as an NOC?',
    a: 'No. The settlement letter is the offer you receive before paying: it sets the reduced amount and the payment dates. The No Dues or closure letter comes after your last payment and confirms the account is settled and closed. Keep both.',
  },
  {
    q: 'Can I write to the bank and ask for a settlement myself?',
    a: 'Yes. Send a short request letter by the official email address or postal address on the issuer’s website, explain your hardship, attach proof and propose what you can pay. The bank is not obliged to accept, but a written request creates a record.',
  },
  {
    q: 'Should I pay before I get the settlement letter?',
    a: 'No. Wait for the written offer with a reference number, settled amount, payment dates and payment account. Pay only to your card account or the issuer’s official payment link, and keep the receipts.',
  },
  {
    q: 'How does a settled credit card show on my credit report?',
    a: 'It is reported as "Settled", which lowers your credit score and is visible to every lender. Under RBI’s compromise settlement framework, the same lender must also wait at least 12 months before giving you fresh credit (for non-farm loans).',
  },
  {
    q: 'What if the bank offers instalments over six months?',
    a: 'Under RBI’s framework, a compromise settlement paid over more than three months is treated as a restructuring. Ask the bank in writing how the account will be reported before you agree, and keep every instalment date.',
  },
  {
    q: 'Does CredSettle help with a single small card bill?',
    a: 'CredSettle takes cases where total unsecured debt across credit cards, personal loans and loan apps is ₹3,00,000 or more. For a smaller single card, the sample letter on this page lets you write to your issuer directly.',
  },
];

const SAMPLE_LETTER = `To,
The Manager, Credit Card Collections / Customer Service
[Card issuer name]
[Postal address or official email from the issuer's website]

Date: [DD Month YYYY]

Subject: Request for one-time settlement of credit card account ending [XXXX]

Dear Sir/Madam,

I hold the [card name] credit card ending [XXXX] in the name of [full name]. Because of [job loss / medical emergency / business loss] since [month and year], I have not been able to pay my dues since [month and year]. My last statement shows an outstanding amount of Rs [amount].

I am not able to repay the full amount. I request a one-time settlement and can pay Rs [amount] [in one payment by DD Month YYYY / in [number] instalments ending by DD Month YYYY]. I have attached [termination letter / medical bills / bank statements] as proof.

Please send the settlement offer in writing on your letterhead or from your official email, with the reference number, settled amount, payment dates, payment account and how the account will be reported to credit bureaus. I will pay only after I receive it.

Yours faithfully,
[Full name]
[Registered mobile number]
[Registered email address]`;

export default function CreditCardSettlementLetterFormatPage() {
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
          { '@type': 'ListItem', position: 2, name: 'Credit Card Settlement', item: 'https://www.credsettle.com/credit-card-settlement' },
          { '@type': 'ListItem', position: 3, name: 'Settlement Letter Format', item: PAGE_URL },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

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
              <FileText className="w-4 h-4 text-blue-200" aria-hidden="true" />
              <span>Format, sample request and checks</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 tracking-tight leading-tight">{H1}</h1>
            <p className="text-base sm:text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
              A credit card settlement letter is your card issuer&apos;s written offer to close the card for less than you owe. Before you pay, it must come from the issuer&apos;s official channel and state your masked card number, the settled amount, exact payment dates, the account to pay into, and that the card will be closed as settled.
            </p>
          </div>
        </section>

        <nav aria-label="Breadcrumb" className="bg-white border-b border-slate-200">
          <ol className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-600">
            <li><Link href="/" className="hover:text-blue-700">Home</Link></li>
            <li className="text-slate-400">/</li>
            <li><Link href="/credit-card-settlement" className="hover:text-blue-700">Credit Card Settlement</Link></li>
            <li className="text-slate-400">/</li>
            <li className="font-semibold text-slate-900">Settlement Letter Format</li>
          </ol>
        </nav>

        <div className="bg-slate-50 pt-6">
          <p className="max-w-2xl mx-auto px-4 text-center text-xs sm:text-sm text-slate-700 leading-relaxed">
            Several cards, a personal loan or app loans adding up to <strong>₹3 lakh or more</strong>? Get one plan for all of them before you answer any single settlement offer.
          </p>
          <InteractiveLeadFunnel className="!pt-4 !pb-8" />
        </div>

        <div className="max-w-5xl mx-auto px-4 py-10 space-y-12">
          <section id="must-contain" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">What a Valid Credit Card Settlement Letter Must Contain</h2>
            <p className="text-sm md:text-base text-slate-700 leading-relaxed">
              Read the letter line by line before paying anything. If any item below is missing or vague, ask the issuer to correct the letter first. A settlement agreed only on a phone call is very hard to prove later.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-800 border-b border-slate-200">
                    <th className="p-3.5 font-bold w-1/4">Item</th>
                    <th className="p-3.5 font-bold">What to check</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {MUST_CONTAIN.map((row) => (
                    <tr key={row.item}>
                      <td className="p-3.5 font-semibold text-slate-900 align-top">{row.item}</td>
                      <td className="p-3.5 leading-relaxed">{row.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              Settling more than one card? Each issuer sends its own letter, and each one needs the same checks. Our guide to{' '}
              <Link href="/settle-multiple-credit-cards" className="text-blue-700 font-semibold hover:underline">settling several credit cards together</Link>{' '}
              explains how to order the offers.
            </p>
          </section>

          <section id="sample-request" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Sample Request Letter to Your Credit Card Issuer</h2>
            <p className="text-sm md:text-base text-slate-700 leading-relaxed">
              Use this when you want to ask for a settlement in writing. Replace everything in square brackets, attach your proof of hardship, and send it to the email or postal address published on your issuer&apos;s website. Keep a copy and the date you sent it. Settling a personal loan instead? Use the{' '}
              <Link href="/loan-settlement-letter-format-noc-format" className="text-blue-700 font-semibold hover:underline">loan settlement letter and NOC format</Link>.
            </p>
            <pre className="whitespace-pre-wrap rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-800 leading-relaxed font-mono">{SAMPLE_LETTER}</pre>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" /><span>Offer only an amount and dates you can actually meet. A missed instalment usually cancels the settlement and the waiver.</span></li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" /><span>Keep instalments within three months if you can. Under RBI&apos;s framework, a settlement paid over a longer period is treated as a restructuring.</span></li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" /><span>State facts only. Do not sign any statement prepared by an agent that you have not read.</span></li>
            </ul>
          </section>

          <section id="red-flags" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Red Flags Before You Pay a Card Settlement Offer</h2>
            <ul className="space-y-2.5">
              {RED_FLAGS.map((flag) => (
                <li key={flag} className="flex gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-slate-800">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{flag}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-700 leading-relaxed">
              Call the issuer back on the number printed on its website or your statement and quote the reference number before paying. See{' '}
              <Link href="/verify-loan-settlement-letter" className="text-blue-700 font-semibold hover:underline">how to verify a settlement letter</Link>{' '}
              and the{' '}
              <Link href="/how-to-verify-bank-ots-sanction-letter-avoid-settlement-scams" className="text-blue-700 font-semibold hover:underline">checks for spotting a fake OTS sanction letter</Link>.
            </p>
          </section>

          <section id="after-paying" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">After Paying: NOC, Closure Letter and Credit Report</h2>
            <ol className="space-y-3 text-sm md:text-base text-slate-700 leading-relaxed list-decimal pl-5">
              <li><strong>Ask for the No Dues or closure letter.</strong> It should quote the settlement letter&apos;s reference number and confirm that nothing more is payable on the card.</li>
              <li><strong>Check your credit report.</strong> The card should show as &quot;Settled&quot; with a zero balance. If the issuer has not updated the bureau, raise it with the issuer and then the bureau. Read about the <Link href="/rbi-100-per-day-compensation-for-delayed-cibil-report-update" className="text-blue-700 font-semibold hover:underline">compensation for a delayed credit report update</Link>.</li>
              <li><strong>Plan for the cooling period.</strong> Under RBI&apos;s compromise settlement framework (first issued on 8 June 2023), the same lender must wait at least 12 months before giving you fresh credit on non-farm loans.</li>
              <li><strong>Store everything.</strong> Keep the offer, every payment receipt and the closure letter. You may need them if a recovery agent or another lender asks years later.</li>
            </ol>
          </section>

          <section id="issuer-guides" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Issuer Guides for Card Settlement Letters and Contacts</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <li><Link href="/rbl-credit-card-settlement-letter-format" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">RBL credit card settlement letter format</Link></li>
              <li><Link href="/sbi-credit-card-settlement-email-id-and-number" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">SBI Card settlement email ID and number</Link></li>
              <li><Link href="/credit-card-settlement-by-bank" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">Settlement help for every card issuer</Link></li>
              <li><Link href="/credit-card-blocked-due-to-non-payment" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">Credit card blocked due to non-payment</Link></li>
              <li><Link href="/hdfc-credit-card-settlement-percentage" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">HDFC credit card settlement percentage</Link></li>
              <li><Link href="/hdfc-credit-card-settlement-email-id-and-number" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">HDFC card settlement email and number</Link></li>
            </ul>
          </section>

          <section id="faqs" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Credit Card Settlement Letter: Common Questions</h2>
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
            <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
              Source: RBI framework for compromise settlements and technical write-offs (first issued 8 June 2023, now part of RBI&apos;s consolidated directions): 12-month minimum cooling period for fresh credit on non-farm loans; settlements paid over more than three months treated as restructuring. Checked 12 Dec 2026.{' '}
              <a href="https://www.rbi.org.in/commonman/english/Scripts/FAQs.aspx?Id=3459" target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1 text-blue-700 hover:underline">
                <span>RBI FAQs on the framework</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </p>
          </aside>
        </div>
      </main>
      <Footer hideFunnel />
    </div>
  );
}
