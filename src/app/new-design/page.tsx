import type { Metadata } from 'next';
import Link from 'next/link';
import { homeFaqItems } from '@/data/faq';
import { getPaginatedBlogs } from '@/lib/blogs';
import { ensureBlogSlug } from '@/lib/slug';
import { ABOUT_POINTS, CREDIT_SCORE, HOME_FAQ, OTHER_LOANS, STEPS, WHY } from '@/components/new-design/content';
import ViewMore from '@/components/new-design/ViewMore';
import { Days, QuietPhone, ScoreCurve } from '@/components/new-design/graphics';
import HelpChoices from '@/components/new-design/HelpChoices';
import LeadForm from '@/components/new-design/LeadForm';
import ProblemLinks from '@/components/new-design/ProblemLinks';
import { CONTACT_HREF } from '@/components/new-design/site';
import Stories from '@/components/new-design/Stories';
import { Fold, GoogleReviews, QuestionFold, Road, Section, ShieldIcon, Trust, WhatsAppButton } from '@/components/new-design/ui';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Loan Settlement & Harassment Help | CredSettle Preview',
  description:
    'Preview of the new CredSettle home page. Get legal help with recovery calls, personal loan settlement and credit card settlement under RBI rules.',
  alternates: { canonical: 'https://www.credsettle.com/new-design' },
};

const BANK_ROWS = [
  'SBI, HDFC Bank, ICICI Bank, Axis Bank',
  'Kotak, IndusInd Bank, RBL Bank, YES Bank',
  'IDFC FIRST Bank, Bank of Baroda, PNB, Canara Bank',
  'Union Bank, Bank of India, Indian Bank, Central Bank of India',
  'Indian Overseas Bank, IDBI Bank, Federal Bank, Bandhan Bank',
  'Citibank, American Express, Paytm Payments Bank, AU Small Finance Bank',
  'Bank of Maharashtra, India Post Payments Bank, Punjab and Sind Bank, Airtel Payments Bank',
];

const [, howWeNegotiate, , creditScore, howLong] = homeFaqItems;

async function latestGuides() {
  try {
    const { blogs } = await getPaginatedBlogs(1, 3);
    return blogs.map((b) => ({ id: b.id, title: b.title, slug: ensureBlogSlug(b.slug, b.title, b.id) }));
  } catch (err) {
    console.error('New design home: guides did not load', err);
    return [];
  }
}

export default async function NewHome() {
  const guides = await latestGuides();
  return (
    <div className="centred">
      <section className="hero">
        <div className="wrap">
          <div className="stack">
            <h1>India&apos;s Most Trusted Loan Settlement Company</h1>
            <p className="hero-line">Loan Recovery calls? Get peace of mind with CredSettle.</p>
            <div className="ask-phone phone-only">
              <p>What is troubling you?</p>
              <ProblemLinks />
            </div>
            <div className="buttons">
              <a href="#assess" className="btn">
                Check your eligibility
              </a>
              <WhatsAppButton />
            </div>
          </div>
          <QuietPhone>
            <ShieldIcon />
            <p>
              <strong>Recovery calls</strong>
              <br />
              Sent to our legal helpline
            </p>
          </QuietPhone>
        </div>
      </section>
      <Trust />

      <Section id="help">
        <div className="stack">
          <h2>Our Debt Settlement &amp; Relief Services</h2>
          <p className="lead">Professional legal help to stop recovery calls, defend your rights, and settle your debts for less.</p>
          <HelpChoices />
        </div>
      </Section>

      <Section>
        <div className="stack loose">
          <h2>{howWeNegotiate.question}</h2>
          <Road steps={STEPS} />
        </div>
      </Section>

      {/* phones get these two inside the questions below */}
      <div className="wide-only">
        <Section>
          <div className="facts">
            <div className="stack">
              <h2>{howLong.question}</h2>
              <div className="fact-pic">
                <Days />
              </div>
              <p>{howLong.answer}</p>
            </div>
            <div className="stack">
              <h2>{creditScore.question}</h2>
              <div className="fact-pic">
                <ScoreCurve />
              </div>
              <p>{creditScore.answer}</p>
            </div>
          </div>
        </Section>
      </div>

      <Section>
        <div className="with-form">
          <div className="stack">
            <h2>Ready to End Your Debt Struggle?</h2>
            <p className="lead">Stop harassment and secure your RBI-compliant settlement for a debt-free future.</p>
          </div>
          <LeadForm like="/" />
        </div>
      </Section>

      <Section>
        <div className="stack">
          <h2>What Our Clients Say</h2>
          <p className="lead wide-only">Real stories. Real settlements. Real relief from debt harassment.</p>
          <GoogleReviews />
          <Stories />
        </div>
      </Section>

      <Section>
        <div className="halves">
          <div className="stack">
            <h2>Have Question? We&apos;ve Got Answers.</h2>
            <p className="lead">
              Still have questions? <Link href={CONTACT_HREF}>Contact us anytime.</Link>
            </p>
            <div className="folds">
              {HOME_FAQ.map((f, i) => (
                <QuestionFold key={f.question} item={f} phoneOnly={i !== 0 && i !== 2}>
                  {i === 3 && <div className="fact-pic"><ScoreCurve /></div>}
                  {i === 4 && <div className="fact-pic"><Days /></div>}
                </QuestionFold>
              ))}
            </div>
          </div>
          <div className="stack wide-only">
            <h2>More about CredSettle</h2>
            <div className="folds">
              <Fold title="Other loans we settle" pic="wallet">
                {OTHER_LOANS.map((l) => (
                  <div key={l.title} className="mini">
                    <h3>
                      <Link href={l.href}>{l.title}</Link>
                    </h3>
                    <p>{l.text}</p>
                  </div>
                ))}
              </Fold>
              <Fold title={WHY.title} pic="shield">
                <p>
                  <strong>{WHY.lead}</strong> {WHY.text}
                </p>
                {WHY.points.map((w) => (
                  <div key={w.title} className="mini">
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                ))}
              </Fold>
              <Fold title="Settlements Achieved With Banks" pic="bank">
                <div className="banks">
                  {BANK_ROWS.map((names, i) => (
                    <img key={names} src={`/images/new-design/banks-${i + 1}.png`} alt={names} width={960} height={110} loading="lazy" />
                  ))}
                </div>
              </Fold>
              <Fold title="See How CredSettle Turns Debt into a Done Deal." pic="noc">
                {ABOUT_POINTS.map((p) => (
                  <div key={p.title} className="mini">
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                ))}
                <p>
                  <strong>We work with the guidelines of</strong>
                </p>
                <img
                  className="guidelines"
                  src="/images/new-design/guidelines.png"
                  alt="RBI, BCSBI, Ministry of Law and Justice, MSME, NHRC and TRAI"
                  width={1320}
                  height={160}
                  loading="lazy"
                />
              </Fold>
              <Fold title={CREDIT_SCORE.title} pic="rise">
                <strong>{CREDIT_SCORE.lead}</strong>
                <br />
                {CREDIT_SCORE.text}{' '}
                <ViewMore about="credit score improvement" />
              </Fold>
              <Fold title="CredSettle Blog: Your Resource" pic="file">
                <p>Read our latest articles on debt settlement, anti-harassment, and securing your financial future.</p>
                {guides.map((g) => (
                  <p key={g.id}>
                    <Link href={`/resources/${g.slug}`}>{g.title}</Link>
                  </p>
                ))}
              </Fold>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
