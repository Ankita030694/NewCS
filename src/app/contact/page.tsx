import type { Metadata } from 'next';
import ContactForm from '@/components/site/ContactForm';
import { ADDRESS, AFTER_FORM, CONTACT_FAQ, VISIT_TEXT } from '@/components/site/content';
import { Week } from '@/components/site/graphics';
import Pic, { type PicName } from '@/components/site/Pic';
import { MAP_HREF, WHATSAPP_HREF } from '@/components/site/site';
import { Ending, Fold, Questions, Ratings, Road, Section, WhatsAppButton, WhatsAppIcon } from '@/components/site/ui';
import SiteShell, { faqSchema } from '@/components/site/SiteShell';

// Title and description are in layout.tsx
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.credsettle.com/contact' },
};

const HOURS = [
  ['Monday - Saturday', '10:00 AM - 7:00 PM'],
  ['Sunday', 'Closed'],
];

const REASONS: { pic: PicName; text: string }[] = [
  { pic: 'talk', text: 'Face-to-face consultation with legal experts' },
  { pic: 'review', text: 'Document verification and analysis' },
  { pic: 'safe', text: 'Confidential and secure environment' },
];

const REACH = [
  { small: 'Email Us', title: 'General Inquiries', text: 'info@credsettle.com', href: 'mailto:info@credsettle.com', pic: '/images/site/contact-email.png' },
  { small: 'WhatsApp Us', title: 'Customer Support', text: 'Chat with us now', href: WHATSAPP_HREF, pic: '' },
  { small: 'Our Address', title: 'Visit Our Hub', text: ADDRESS, href: MAP_HREF, pic: '/images/site/contact-address.png' },
];

export default function ContactPage() {
  return (
    <SiteShell schemas={[faqSchema(CONTACT_FAQ)]}>
      <div className="centred">
        <section className="contact-top">
          <div className="wrap">
            <div className="contact-intro">
              <h1>Let&apos;s Get in Touch with CredSettle</h1>
              <p className="lead">
                Or just reach out manually at <a href="mailto:info@credsettle.com">info@credsettle.com</a>
              </p>
            </div>
            <ContactForm />
            <div className="reach">
              <h2>Reach Out to us</h2>
              {REACH.map((r) => (
                <a key={r.title} href={r.href} {...(r.href.startsWith('https') && { target: '_blank', rel: 'nofollow noopener noreferrer' })}>
                  <span>
                    {r.small}
                    <strong>{r.title}</strong>
                    {r.text}
                  </span>
                  {r.pic ? <img src={r.pic} alt="" width={52} height={52} /> : <WhatsAppIcon />}
                </a>
              ))}
              <Ratings />
            </div>
          </div>
        </section>

        <Section>
          <div className="stack loose">
            <h2>What happens after I submit the form?</h2>
            <Road steps={AFTER_FORM} />
          </div>
        </Section>

        <Section>
          <div className="halves">
            <div className="stack">
              <h2>Office Hours</h2>
              <Week />
              <dl className="hours">
                {HOURS.map(([day, time]) => (
                  <div key={day}>
                    <dt>{day}</dt>
                    <dd>{time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="stack">
              <h2>Why Visit Us?</h2>
              <ul className="reasons">
                {REASONS.map((r) => (
                  <li key={r.text}>
                    <Pic name={r.pic} />
                    {r.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section>
          <Questions title="Frequently Asked Questions" items={CONTACT_FAQ} ask={false}>
            <Fold title="Can I come and meet you?" pic="door" group="faq">
              <strong className="reply">Yes, visit our office in Gurugram.</strong>
              {VISIT_TEXT.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Fold>
          </Questions>
        </Section>

        <Ending title="Need Immediate Assistance?" text="Our legal team is ready to assist you with your loan settlement journey.">
          <WhatsAppButton className="btn" />
        </Ending>
      </div>
    </SiteShell>
  );
}
