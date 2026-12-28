import type { Metadata } from 'next';
import Link from 'next/link';
import AskButton from '@/components/new-design/AskButton';
import { LENDER_LINKS, SERVICES_FAQ, SERVICE_WORRIES } from '@/components/new-design/content';
import { Worries } from '@/components/new-design/graphics';
import LeadForm from '@/components/new-design/LeadForm';
import ServicePicker from '@/components/new-design/ServicePicker';
import ViewMore from '@/components/new-design/ViewMore';
import { Ending, Fold, Questions, Section, WhatsAppButton } from '@/components/new-design/ui';

export const metadata: Metadata = {
  title: 'Loan & Card Settlement Services | CredSettle Preview',
  description:
    'Preview of the new CredSettle services page. See how we help with recovery harassment, personal loans, credit cards, business loans and app loans.',
  alternates: { canonical: 'https://www.credsettle.com/new-design/services' },
};

export default function NewServices() {
  // Phones show this in another order (see .services in the CSS): services first, the form near the end
  return (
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
  );
}
