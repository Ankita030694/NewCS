import type { Metadata } from 'next';
import Link from 'next/link';
import AskButton from '@/components/site/AskButton';
import { LENDER_LINKS, SERVICES_FAQ, SERVICE_WORRIES } from '@/components/site/content';
import { Worries } from '@/components/site/graphics';
import LeadForm from '@/components/site/LeadForm';
import ServicePicker from '@/components/site/ServicePicker';
import ViewMore from '@/components/site/ViewMore';
import { Ending, Fold, Questions, Section, WhatsAppButton } from '@/components/site/ui';
import SiteShell, { faqSchema } from '@/components/site/SiteShell';

export const metadata: Metadata = {
  title: 'Legal Debt Settlement & Loan Relief Services | CredSettle',
  description:
    'Explore CredSettle’s RBI-compliant debt settlement services for personal loans, credit cards, NBFC loans, and anti-harassment legal protection.',
  alternates: { canonical: 'https://www.credsettle.com/services' },
  openGraph: {
    title: 'Legal Debt Settlement & Loan Relief Services | CredSettle',
    description:
      'Explore CredSettle’s RBI-compliant debt settlement services for personal loans, credit cards, NBFC loans, and anti-harassment legal protection.',
    url: 'https://www.credsettle.com/services',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Legal Debt Settlement & Loan Relief Services | CredSettle',
    description:
      'Explore CredSettle’s RBI-compliant debt settlement services for personal loans, credit cards, NBFC loans, and anti-harassment legal protection.',
  },
};

const serviceListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'CredSettle Legal Debt Resolution Services',
  description: 'Comprehensive RBI-compliant debt resolution and legal protection services.',
  url: 'https://www.credsettle.com/services',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Personal Loan Settlement',
      url: 'https://www.credsettle.com/services/personal-loan-settlement',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Credit Card Settlement',
      url: 'https://www.credsettle.com/services/credit-card-settlement',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Anti-Harassment Legal Protection',
      url: 'https://www.credsettle.com/services/anti-harassment',
    },
    {
      '@type': 'ListItem',
      position: 4,
      name: 'Business Loan Settlement',
      url: 'https://www.credsettle.com/services/business-loan-settlement',
    },
    {
      '@type': 'ListItem',
      position: 5,
      name: 'NBFC Loan Settlement',
      url: 'https://www.credsettle.com/services/nbfc-loan-settlement',
    },
    {
      '@type': 'ListItem',
      position: 6,
      name: 'Credit Score Builder',
      url: 'https://www.credsettle.com/services/credit-score-builder',
    },
    {
      '@type': 'ListItem',
      position: 7,
      name: 'App Loan Settlement',
      url: 'https://www.credsettle.com/services/app-loan-settlement',
    },
    {
      '@type': 'ListItem',
      position: 8,
      name: 'Car Loan Settlement',
      url: 'https://www.credsettle.com/services/car-loan-settlement',
    },
    {
      '@type': 'ListItem',
      position: 9,
      name: 'Cheque Bounce Defense',
      url: 'https://www.credsettle.com/services/cheque-bounce-lawyer',
    },
  ],
};

export default function ServicesPage() {
  // Phones show this in another order (see .services in the CSS): services first, the form near the end
  return (
    <SiteShell schemas={[serviceListSchema, faqSchema(SERVICES_FAQ)]}>
      <div className="centred services">
        <section className="hero-form">
          <div className="wrap with-form">
            <div className="stack">
              <h1>Our High-Impact Loan Settlement Services</h1>
              <p className="lead">Professional legal help to stop recovery calls, defend your rights, and settle your debts for less.</p>
              <div className="wide-only">
                <WhatsAppButton />
              </div>
            </div>
            <LeadForm like="/services" />
          </div>
        </section>

        <Section id="stop">
          <div className="stack loose">
            <div className="stack">
              <h2>Stop Loan Recovery Agent Harassment - Protect Your Rights</h2>
              <p className="lead">
                Are you facing constant calls, threats, or home visits from loan recovery agents?{' '}
                <span className="wide-only">
                  At CredSettle, we provide India’s leading Anti-Harassment Services designed to legally stop recovery agent harassment and protect
                  your peace of mind.
                </span>
                <span className="phone-only">We legally stop it and protect your peace of mind.</span>
              </p>
              <p className="lead wide-only">
                Our legal experts ensure that lenders and agents follow RBI recovery guidelines while helping you settle your loan safely and
                ethically.
              </p>
            </div>
            <Worries items={SERVICE_WORRIES} />
            <div className="buttons">
              <AskButton issue={0}>Get legal help with harassment</AskButton>
              <span className="wide-only">
                <ViewMore about="anti-harassment help" className="more" />
              </span>
            </div>
          </div>
        </Section>

        <Section id="all-services">
          <div className="stack loose">
            <h2>Our Debt Settlement &amp; Relief Services</h2>
            <ServicePicker />
          </div>
        </Section>

        <Section id="questions">
          <Questions title="Services FAQs. We’ve Got Answers." items={SERVICES_FAQ}>
            <Fold title="Is my bank or loan company on your list?" pic="bank" group="faq">
              <strong className="reply">Tap its name to see how settlement works there.</strong>
              <div className="link-grid">
                {LENDER_LINKS.map((l) => (
                  <Link key={l.href} href={l.href} prefetch={false}>
                    {l.label}
                  </Link>
                ))}
              </div>
            </Fold>
          </Questions>
        </Section>

        <Ending
          title="Ready to Take Control of Your Debt?"
          text={
            <>
              <span className="wide-only">Don’t let debt control your life. </span>
              Our expert team is ready to help you settle your debts, stop harassment, and rebuild your financial future.
              <span className="wide-only"> Get started today with a free consultation.</span>
            </>
          }
        />
      </div>
    </SiteShell>
  );
}
