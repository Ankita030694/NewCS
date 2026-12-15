import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { NOT_A_LENDER_TEXT } from '@/components/NotALenderDisclaimer';
import { serializeJsonLd } from '@/lib/json-ld';

const PAGE_URL = 'https://www.credsettle.com/support';
const EMAIL = 'info@credsettle.com';
const PHONE_DISPLAY = '+91 88002 26635';
const PHONE_TEL = '+918800226635';
const ADDRESS = '4th Floor, 2493AP, Block G, Sushant Lok 2, Sector 57, Gurugram, Haryana 122001';

export const metadata: Metadata = {
  title: 'CredSettle Support: App Help, Contact and Account Deletion',
  description:
    'Get help with the CredSettle app: email or call our support team, delete your account and data, raise a grievance, and see who runs CredSettle.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'CredSettle Support',
    description: 'Contact CredSettle support, delete your account, or raise a grievance.',
    url: PAGE_URL,
    type: 'website',
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  '@id': PAGE_URL,
  name: 'CredSettle Support',
  url: PAGE_URL,
  inLanguage: 'en-IN',
  publisher: {
    '@type': 'Organization',
    name: 'CredSettle',
    legalName: 'AMA Legal Solutions',
    url: 'https://www.credsettle.com',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: EMAIL,
      telephone: '+91-8800226635',
      areaServed: 'IN',
      availableLanguage: ['en', 'hi'],
    },
  },
};

const linkClass = 'text-[#007AFF] underline underline-offset-4 hover:opacity-80 transition-opacity';

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="rounded-3xl border border-[rgba(0,122,255,0.12)] bg-white/90 px-6 py-7 md:px-10 md:py-10 shadow-[0px_20px_45px_rgba(0,74,128,0.08)]">
      <h2 className="mb-4 text-xl font-semibold text-[#0C2756] md:text-2xl">{title}</h2>
      <div className="flex flex-col gap-3 text-sm leading-6 text-[rgba(12,39,86,0.78)] md:text-base md:leading-7">
        {children}
      </div>
    </article>
  );
}

export default function SupportPage() {
  return (
    <div className="relative min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      <Navbar />

      <main className="relative z-10">
        <section className="pt-28 pb-10 md:pb-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-[30px] leading-[40px] font-semibold text-[#0C2756] md:text-[40px] md:leading-[48px]">
              How Can We Help You With CredSettle?
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-[rgba(12,39,86,0.72)] md:text-lg md:leading-8">
              This page is for anyone using the CredSettle website or mobile app. Use it to reach our support
              team, delete your account, or raise a concern.
            </p>
          </div>
        </section>

        <section className="pb-24 md:pb-32">
          <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
            <Card title="Contact CredSettle Support">
              <ul className="flex flex-col gap-2">
                <li>
                  <strong className="text-[#0C2756]">Email:</strong>{' '}
                  <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a>
                </li>
                <li>
                  <strong className="text-[#0C2756]">Phone:</strong>{' '}
                  <a href={`tel:${PHONE_TEL}`} className={linkClass}>{PHONE_DISPLAY}</a>
                </li>
                <li>
                  <strong className="text-[#0C2756]">In the app:</strong> open the Account section and tap
                  Contact Support.
                </li>
                <li>
                  <strong className="text-[#0C2756]">Address:</strong> {ADDRESS}
                </li>
              </ul>
              <p>
                Please include the phone number or email you used to sign up, so we can find your account.
              </p>
            </Card>

            <Card title="Delete Your Account and Data">
              <p>
                You can delete your account inside the app settings. If you cannot open the app, email{' '}
                <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a> from your registered email
                address with the subject &quot;Delete my account&quot; and we will delete it for you.
              </p>
              <p>
                Some records may be kept for as long as the law requires, as explained in our{' '}
                <Link href="/privacy-policy" className={linkClass}>Privacy Policy</Link>.
              </p>
            </Card>

            <Card title="Who Runs CredSettle">
              <p>{NOT_A_LENDER_TEXT}</p>
            </Card>

            <Card title="Report a Concern or Grievance">
              <p>
                For a complaint about our service or about how we handle your personal data, write to our
                Grievance Officer (Legal &amp; Compliance Team) at{' '}
                <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a>.
              </p>
            </Card>

            <Card title="Policies and Legal Pages">
              <ul className="flex flex-col gap-2">
                <li><Link href="/privacy-policy" className={linkClass}>Privacy Policy</Link></li>
                <li><Link href="/terms-and-conditions" className={linkClass}>Terms &amp; Conditions</Link></li>
              </ul>
            </Card>
          </div>
        </section>
      </main>

      <Footer hideFunnel />
    </div>
  );
}
