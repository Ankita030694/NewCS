import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InteractiveLeadFunnel from '@/components/InteractiveLeadFunnel';
import { serializeJsonLd } from '@/lib/json-ld';
import { ArrowRight, ExternalLink, Mail, Phone, ShieldAlert } from 'lucide-react';

const PAGE_URL = 'https://www.credsettle.com/hdfc-credit-card-settlement-email-id-and-number';
const TITLE = 'HDFC Credit Card Settlement Email & Number | CredSettle';
const H1 = 'HDFC Credit Card Settlement Email ID, Number and Letter';
const DESCRIPTION =
  'Official HDFC Bank credit card email, grievance number and postal address for settlement requests, plus how to get the settlement letter and NOC.';
const PUBLISHED = '2026-12-12T10:00:00+05:30';

const HDFC = {
  contact: 'https://www.hdfc.bank.in/contact-us',
  writeToUs: 'https://www.hdfc.bank.in/contact-us/write-to-us',
  grievance: 'https://www.hdfc.bank.in/need-help/grievance-redressal-officer',
  ombudsman: 'https://www.hdfc.bank.in/contact-us/banking-ombudsman-details',
};
const RBI_CMS = 'https://cms.rbi.org.in/cms/indexpage.html#eng';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'article', locale: 'en_IN', siteName: 'CredSettle', url: PAGE_URL },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

const CONTACTS = [
  { use: 'Credit card queries by email', contact: 'customerservices.cards@hdfc.bank.in', note: 'Write from your registered email address and quote the last four digits of your card.', source: HDFC.writeToUs },
  { use: 'Customer care (phone)', contact: '1800 1600 / 1800 2600', note: 'HDFC’s customer care numbers for banking and card issues.', source: HDFC.contact },
  { use: 'Credit card grievance cell', contact: '044-61084900', note: 'Monday to Saturday, 9:30 am to 5:30 pm. Closed on 2nd and 4th Saturdays, Sundays and bank holidays.', source: HDFC.grievance },
  { use: 'Write by post', contact: 'HDFC Bank Cards Division, P.O. Box 8654, Ambattur Industrial Estate P.O., Chennai 600058', note: 'Use registered post and keep the receipt.', source: HDFC.writeToUs },
  { use: 'Mis-selling or harassment by card staff', contact: 'cardsales.complaint@hdfc.bank.in', note: 'HDFC also lists 044-61084900 for these complaints.', source: HDFC.contact },
  { use: 'Fraud or unauthorised transactions', contact: '1930 (National Cyber Crime Helpline)', note: 'Also report to HDFC on 1800 1600 / 1800 2600 straight away.', source: HDFC.contact },
];

const EMAIL_TEMPLATE = `To: customerservices.cards@hdfc.bank.in
Subject: Request for one-time settlement, HDFC credit card ending [XXXX]

Dear Sir/Madam,

I hold the HDFC [card name] credit card ending [XXXX]. Because of [job loss / medical emergency / business loss] since [month and year], I have not been able to pay since [month and year]. My last statement shows Rs [amount] outstanding.

I request a one-time settlement and can pay Rs [amount] [in one payment / in [number] instalments ending by DD Month YYYY]. Proof is attached.

Please send the settlement offer in writing, with the reference number, settled amount, payment dates, payment account and how the account will be reported to credit bureaus. Please also share the service request number for this email.

Regards,
[Full name], [registered mobile number]`;

const FAQS = [
  {
    q: 'Does HDFC have a separate credit card settlement department number?',
    a: 'HDFC does not publish a separate settlement department number. Settlement offers usually come from HDFC’s collections team. To check one, use the channels HDFC lists on hdfc.bank.in: customerservices.cards@hdfc.bank.in, customer care on 1800 1600 or 1800 2600, or the credit card grievance cell on 044-61084900.',
  },
  {
    q: 'What is the HDFC credit card email ID?',
    a: 'HDFC lists customerservices.cards@hdfc.bank.in for credit cards on its Write to Us page (checked 12 Dec 2026). HDFC’s website has moved to hdfc.bank.in, and the old hdfcbank.com addresses now redirect there.',
  },
  {
    q: 'Is an HDFC settlement offer sent on WhatsApp valid?',
    a: 'Do not rely on it. Ask for the offer in writing from HDFC’s official channel, with a reference number, the settled amount and payment dates, and confirm it with customer care before paying. Pay only to your card account or HDFC’s official payment channels.',
  },
  {
    q: 'Where do I escalate if HDFC does not reply to my settlement request?',
    a: 'Call the credit card grievance cell on 044-61084900, then write to HDFC’s Principal Nodal Officer. If the complaint is not resolved within 30 days, or you are unhappy with the reply, you can complain to the RBI Ombudsman through the RBI CMS portal.',
  },
  {
    q: 'When should I ask HDFC for the NOC?',
    a: 'Ask for the closure or No Dues letter as soon as your last settlement payment is credited, and ask for the timeline in writing. The letter should quote your settlement reference. If it is delayed, follow up through the grievance cell.',
  },
  {
    q: 'Can CredSettle deal with HDFC for me?',
    a: 'If your total unsecured debt across credit cards, personal loans and loan apps is ₹3,00,000 or more, CredSettle can plan and negotiate settlements across all of them. For a single smaller HDFC card, the contacts and email template on this page let you write to HDFC yourself.',
  },
];

export default function HdfcCreditCardSettlementContactPage() {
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
          { '@type': 'ListItem', position: 3, name: 'HDFC Settlement Email and Number', item: PAGE_URL },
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
  const ext = (href: string, label: string) => (
    <a href={href} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1 text-blue-700 hover:underline">
      <span>{label}</span>
      <ExternalLink className="w-3 h-3" aria-hidden="true" />
    </a>
  );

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
              <Mail className="w-4 h-4 text-blue-200" aria-hidden="true" />
              <span>Official HDFC channels only</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 tracking-tight leading-tight">{H1}</h1>
            <p className="text-base sm:text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
              HDFC Bank does not publish a separate credit card settlement department number. Use the channels HDFC lists on hdfc.bank.in: the credit card email customerservices.cards@hdfc.bank.in, customer care on 1800 1600 or 1800 2600, and the credit card grievance cell on 044-61084900. Ask for any settlement offer in writing.
            </p>
          </div>
        </section>

        <nav aria-label="Breadcrumb" className="bg-white border-b border-slate-200">
          <ol className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-600">
            <li><Link href="/" className="hover:text-blue-700">Home</Link></li>
            <li className="text-slate-400">/</li>
            <li><Link href="/credit-card-settlement-by-bank" className="hover:text-blue-700">Credit Card Settlement by Bank</Link></li>
            <li className="text-slate-400">/</li>
            <li className="font-semibold text-slate-900">HDFC Settlement Email and Number</li>
          </ol>
        </nav>

        <div className="bg-slate-50 pt-6">
          <p className="max-w-2xl mx-auto px-4 text-center text-xs sm:text-sm text-slate-700 leading-relaxed">
            HDFC card plus other cards, a personal loan or app loans adding up to <strong>₹3 lakh or more</strong>? Get one settlement plan before you reply to HDFC.
          </p>
          <InteractiveLeadFunnel className="!pt-4 !pb-8" />
        </div>

        <div className="max-w-5xl mx-auto px-4 py-10 space-y-12">
          <section id="hdfc-contacts" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Official HDFC Credit Card Contacts for Settlement Requests</h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-800 border-b border-slate-200">
                    <th className="p-3.5 font-bold">What for</th>
                    <th className="p-3.5 font-bold">Official contact</th>
                    <th className="p-3.5 font-bold">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {CONTACTS.map((c) => (
                    <tr key={c.use}>
                      <td className="p-3.5 font-semibold text-slate-900 align-top">{c.use}</td>
                      <td className="p-3.5 align-top break-words">{c.contact}</td>
                      <td className="p-3.5 leading-relaxed">{c.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              As listed on HDFC Bank&apos;s {ext(HDFC.contact, 'Contact Us')}, {ext(HDFC.writeToUs, 'Write to Us')} and {ext(HDFC.grievance, 'Grievance Redressal')} pages, checked on 12 Dec 2026. Banks change contact details, so check these pages before you write. CredSettle is not part of HDFC Bank.
            </p>
          </section>

          <section id="hdfc-write" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">How to Ask HDFC for a Settlement in Writing</h2>
            <ol className="space-y-2 text-sm md:text-base text-slate-700 leading-relaxed list-decimal pl-5">
              <li>Email customerservices.cards@hdfc.bank.in from the email address registered on your card, or write to the Cards Division by registered post.</li>
              <li>Quote the last four digits of the card, the outstanding amount on your last statement and the reason you cannot pay.</li>
              <li>Propose an amount and dates you can actually meet, attach proof of hardship, and ask for the offer in writing.</li>
              <li>Note the service request number HDFC gives you, and the date. You will need both if you escalate.</li>
            </ol>
            <pre className="whitespace-pre-wrap rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-800 leading-relaxed font-mono">{EMAIL_TEMPLATE}</pre>
            <p className="text-sm text-slate-700 leading-relaxed">
              For a full letter version and the checks to run on HDFC&apos;s reply, see the{' '}
              <Link href="/credit-card-settlement-letter-format" className={linkClass}>credit card settlement letter format guide</Link>.
            </p>
          </section>

          <section id="hdfc-escalate" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Escalating When HDFC Does Not Respond</h2>
            <ol className="space-y-3 text-sm md:text-base text-slate-700 leading-relaxed list-decimal pl-5">
              <li><strong>Credit card grievance cell:</strong> call 044-61084900 with your service request number.</li>
              <li><strong>Principal Nodal Officer:</strong> HDFC lists Mr. Ripal Kiritkumar Sheth, HDFC Bank Ltd., 5th Floor, Tower B, Peninsula Business Park, Lower Parel West, Mumbai 400013 (as on 12 Dec 2026, {ext(HDFC.ombudsman, 'HDFC Ombudsman details')}).</li>
              <li><strong>RBI Ombudsman:</strong> if HDFC has not resolved the complaint within 30 days, or you are unhappy with its reply, complain on the {ext(RBI_CMS, 'RBI CMS portal')}.</li>
            </ol>
          </section>

          <section id="hdfc-verify-caller" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Checking Who Is Really Contacting You From HDFC</h2>
            <ul className="space-y-2.5">
              {[
                'Emails should come from hdfc.bank.in. The old hdfcbank.com domain now redirects there. Any other domain is a warning sign.',
                'Never pay a settlement amount into a personal bank account, UPI ID or wallet. Pay only to your HDFC card account or HDFC’s official payment channels.',
                'If someone calls about a settlement, hang up and call HDFC back on 1800 1600 or 1800 2600 to confirm the offer and its reference number.',
                'Under RBI’s circular of 12 August 2022, recovery agents must not call before 8:00 am or after 7:00 pm, or threaten or humiliate you.',
              ].map((t) => (
                <li key={t} className="flex gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-slate-800">
                  <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="hdfc-letter-noc" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Getting the HDFC Settlement Letter and NOC</h2>
            <p className="text-sm md:text-base text-slate-700 leading-relaxed">
              Before paying, the settlement letter should show your masked card number, the total outstanding, the settled amount, the payment dates and a reference number. After your last payment, ask for the closure or No Dues letter quoting that reference. The card will then show as &quot;Settled&quot; on your credit report.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <li><Link href="/hdfc-credit-card-settlement-percentage" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">HDFC credit card settlement percentage</Link></li>
              <li><Link href="/hdfc-credit-card-blocked-due-to-non-payment" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">HDFC card blocked for non-payment</Link></li>
              <li><Link href="/sbi-credit-card-settlement-email-id-and-number" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">SBI Card settlement email ID and number</Link></li>
              <li><Link href="/verify-loan-settlement-letter" className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-blue-300 hover:text-blue-700">How to verify a settlement letter</Link></li>
            </ul>
          </section>

          <section id="faqs" className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">HDFC Credit Card Settlement Contacts: Common Questions</h2>
            <div className="space-y-3">
              {FAQS.map((faq) => (
                <details key={faq.q} className="group rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                  <summary className="cursor-pointer font-bold text-slate-900 group-open:text-blue-700">{faq.q}</summary>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>

          <aside className="rounded-3xl bg-white border border-slate-200 p-5">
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
                  <span>CredSettle: +91-8800226635</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <Footer hideFunnel />
    </div>
  );
}
