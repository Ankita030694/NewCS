import type { Metadata } from 'next';
import Link from 'next/link';
import { ABOUT_FAQ } from '@/components/new-design/content';
import { Between, Sunrise } from '@/components/new-design/graphics';
import { CONTACT_HREF } from '@/components/new-design/site';
import { Ending, Questions, Section, Trust } from '@/components/new-design/ui';
import Values from '@/components/new-design/Values';

export const metadata: Metadata = {
  title: 'About Our Debt Resolution Team | CredSettle Preview',
  description:
    'Preview of the new CredSettle about page. Learn who we are, what we stand for and how we stand between you and your lender in a loan settlement.',
  alternates: { canonical: 'https://www.credsettle.com/new-design/about' },
};

export default function NewAbout() {
  return (
    <div className="centred">
      <section className="hero-plain">
        <div className="wrap about-top">
          <div className="stack">
            <h1>India’s Leader in Dignified Debt Resolution</h1>
            <p className="lead">
              CredSettle is India’s leading loan settlement company. We help individuals and businesses resolve their debts. Our goal is to help you
              live a secure, debt-free life.
            </p>
            <p className="lead">
              We do more than negotiate. We secure RBI-compliant settlements that stop harassment immediately and provide a clear, structured path to
              financial freedom.
            </p>
            <Link href={CONTACT_HREF} className="btn">
              Get Started Today
            </Link>
          </div>
          <Between />
        </div>
      </section>
      <Trust />

      <Section>
        <div className="stack loose">
          <h2>Our Foundational Values</h2>
          <Values />
        </div>
      </Section>

      <Section>
        <div className="stack">
          <h2>The CredSettle Story: Why We Fight</h2>
          <Sunrise />
        </div>
      </Section>

      <Section>
        <Questions title="Have Question? We&apos;ve Got Answers." items={ABOUT_FAQ} />
      </Section>

      <Ending
        title="Ready to Start Your Journey to Financial Freedom?"
        text="CredSettle helps you resolve your debt through legal, RBI-compliant settlements. Our experienced team protects your rights and negotiates fair waivers. Contact us today for a free consultation."
      />
    </div>
  );
}
