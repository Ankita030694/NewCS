import type { ReactNode } from 'react';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';
import type { Question } from './content';
import Pic, { type PicName } from './Pic';
import { MAP_HREF, WHATSAPP_HREF } from './site';

export function ShieldIcon() {
  return (
    <svg className="ico ico-blue" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4" />
    </svg>
  );
}

export function Plus() {
  return (
    <svg className="plus" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

const NEW_TAB = { target: '_blank', rel: 'nofollow noopener noreferrer' };

export function WhatsAppIcon() {
  return <FontAwesomeIcon icon={faWhatsapp} className="wa-icon" />;
}

/** Opens a WhatsApp chat with the message already written. */
export function WhatsAppButton({ className = 'btn-line' }: { className?: string }) {
  return (
    <a href={WHATSAPP_HREF} className={className} {...NEW_TAB}>
      <WhatsAppIcon />
      Chat on WhatsApp
    </a>
  );
}

/** The round button that stays on the screen. */
export function WhatsAppFloat() {
  return (
    <a href={WHATSAPP_HREF} className="wa-float" aria-label="Chat with CredSettle on WhatsApp" {...NEW_TAB}>
      <WhatsAppIcon />
    </a>
  );
}

/** Our own Google score, linked to the reviews. The client stories beside it are not from Google, so they carry no Google mark. */
export function GoogleReviews() {
  return (
    <a href={MAP_HREF} className="google-reviews" {...NEW_TAB}>
      <svg viewBox="0 0 48 48" role="img" aria-label="Google">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      </svg>
      <span>
        <span className="google-score">
          <strong>4.6</strong> <Stars />
        </span>
        Read our Google reviews
      </span>
    </a>
  );
}

export function Section({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section id={id} className="sec">
      <div className="wrap">{children}</div>
    </section>
  );
}

/** A box that opens on tap. Boxes in one `group` close each other. */
export function Fold({ title, pic, group, phoneOnly, children }: { title: ReactNode; pic: PicName; group?: string; phoneOnly?: boolean; children: ReactNode }) {
  return (
    <details className={phoneOnly ? 'fold phone-only' : 'fold'} name={group}>
      <summary>
        <Pic name={pic} />
        <span>{title}</span>
        <Plus />
      </summary>
      <div className="fold-body">{children}</div>
    </details>
  );
}

/** One question: the short reply in bold, then the detail. */
export function QuestionFold({ item, phoneOnly, children }: { item: Question; phoneOnly?: boolean; children?: ReactNode }) {
  return (
    <Fold title={item.question} pic={item.pic} group="faq" phoneOnly={phoneOnly}>
      <strong className="reply">{item.short}</strong>
      {item.answer}
      {children}
    </Fold>
  );
}

export function Questions({ title, items, ask = true, children }: { title: string; items: Question[]; ask?: boolean; children?: ReactNode }) {
  return (
    <div className="stack narrow">
      <h2>{title}</h2>
      {ask && (
        <p className="lead">
          Still have questions? <Link href="/contact">Contact us anytime.</Link>
        </p>
      )}
      <div className="folds">
        {items.map((f) => (
          <QuestionFold key={f.question} item={f} />
        ))}
        {children}
      </div>
    </div>
  );
}

export function Ending({ title, text, children }: { title: string; text: ReactNode; children?: ReactNode }) {
  return (
    <Section>
      <div className="ending">
        <h2>{title}</h2>
        <p className="lead">{text}</p>
        {children || (
          <Link href="/contact" className="btn">
            Get Your Free Consultation
          </Link>
        )}
      </div>
    </Section>
  );
}

function Stars() {
  return (
    <svg className="stars" viewBox="0 0 100 18" role="img" aria-label="4.6 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} transform={`translate(${i * 20} 0)`} d="M9 0l2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L9 14.1l-5.6 3.1 1.2-6.3L0 6.6l6.3-.8z" />
      ))}
    </svg>
  );
}

/** Media logos: each is a button that opens the page about us. */
const MEDIA: { file: string; name: string; width: number; height: number; href: string; label: string }[] = [
  {
    file: 'bar-and-bench', name: 'Bar & Bench', width: 170, height: 28, label: 'Read article',
    href: 'https://www.barandbench.com/news/ama-legal-solutions-launches-indias-first-law-firm-backed-pro-bono-driven-mobile-app',
  },
  {
    file: 'superlawyer', name: 'SuperLawyer', width: 162, height: 40, label: 'Read interview',
    href: 'https://superlawyer.in/building-an-ethical-tech-driven-legal-practice-a-journey-of-purpose-and-responsibility-anuj-anand-malik',
  },
  { file: 'yourstory', name: 'YourStory', width: 126, height: 49, label: 'View profile', href: 'https://yourstory.com/companies/ama-legal-solutions' },
  { file: 'medium', name: 'Medium', width: 152, height: 24, label: 'Read our blog', href: 'https://medium.com/@credsettle' },
];

/** Google and Trustpilot scores. */
export function Ratings() {
  return [
    { file: 'google', name: 'Google', width: 80 },
    { file: 'trustpilot', name: 'Trustpilot', width: 100 },
  ].map((r) => (
    <div key={r.file} className="rating">
      <img src={`/images/site/${r.file}.png`} alt={r.name} width={r.width} height={30} />
      <Stars />
      <span>
        4.6/5 Excellent,
        <br />
        2000+ reviews
      </span>
    </div>
  ));
}

export function Trust() {
  return (
    <section className="trust" aria-label="Reviews and media coverage">
      <div className="wrap">
        <Ratings />
        <div className="media">
          <span>Our media coverages</span>
          <div>
            {MEDIA.map(({ file, name, width, height, href, label }) => (
              <a key={file} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${name} (opens in a new tab)`}>
                <img src={`/images/site/media-${file}.png`} alt={name} width={width} height={height} />
                <span>
                  {label}
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3 9l6-6M4 3h5v5" />
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Numbered steps with a picture each: a line across on computers, a line down on phones. */
export function Road({ steps }: { steps: { title: string; text: string; pic: PicName }[] }) {
  return (
    <ol className="road" style={{ '--steps': steps.length } as React.CSSProperties}>
      {steps.map((s, i) => (
        <li key={s.title}>
          <div className="road-pic" aria-hidden="true">
            <Pic name={s.pic} disc={i === steps.length - 1 ? '#FBE8A6' : undefined} />
            <span>{i + 1}</span>
          </div>
          <div className="road-text">
            <h3>{s.title}</h3>
            {s.text && <p>{s.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
