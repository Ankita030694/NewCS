import type { Metadata } from 'next';
import Link from 'next/link';
import { homeFaqItems } from '@/data/faq';
import { getPaginatedBlogs } from '@/lib/blogs';
import { ensureBlogSlug } from '@/lib/slug';
import { ABOUT_POINTS, CREDIT_SCORE, HOME_FAQ, OTHER_LOANS, STEPS, WHY } from '@/components/site/content';
import ViewMore from '@/components/site/ViewMore';
import { Days, QuietPhone, ScoreCurve } from '@/components/site/graphics';
import HelpChoices from '@/components/site/HelpChoices';
import LeadForm from '@/components/site/LeadForm';
import ProblemLinks from '@/components/site/ProblemLinks';
import Shorts from '@/components/site/Shorts';
import Stories from '@/components/site/Stories';
import { Fold, GoogleReviews, QuestionFold, Road, Section, ShieldIcon, Trust, WhatsAppButton } from '@/components/site/ui';
import SiteShell, { faqSchema } from '@/components/site/SiteShell';

// Cached for an hour; a post saved in the admin panel refreshes it through /api/revalidate-blogs
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "CredSettle - India’s Trusted Loan Settlement Company",
  description: "Get legal loan settlement services in India with CredSettle. Settle credit cards, personal loans, and business loans safely. Stop recovery harassment.",
  alternates: {
    canonical: "https://www.credsettle.com",
  },
};

// Structured data for search engines
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "CredSettle",
  "url": "https://www.credsettle.com",
  "logo": "https://www.credsettle.com/credsettle-logo.svg",
  "image": "https://www.credsettle.com/credsettle-logo-black.png",
  "description": "India’s leading legal loan settlement company specializing in RBI-compliant debt resolution",
  "telephone": "+91-8800226635",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-8800226635",
    "contactType": "customer service",
    "email": "info@credsettle.com",
    "areaServed": "IN",
    "availableLanguage": ["en", "hi"]
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "4th Floor, 2493AP, Block G, Sushant Lok 2, Sector 57",
    "addressLocality": "Gurugram",
    "addressRegion": "Haryana",
    "postalCode": "122001",
    "addressCountry": "IN"
  },
  "sameAs": [
    // Add social media links when available
  ]
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "CredSettle",
  "url": "https://www.credsettle.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://www.credsettle.com/resources?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
};

const financialServiceSchema = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  "name": "Loan Settlement Services",
  "provider": {
    "@type": "Organization",
    "name": "CredSettle",
    "url": "https://www.credsettle.com"
  },
  "description": "RBI-compliant loan settlement services for credit cards, personal loans, business loans, car loans, app loans, and NBFC loans",
  "serviceType": "Debt Settlement",
  "priceRange": "INR1500-INR25000",
  "telephone": "+91-8800226635",
  "image": "https://www.credsettle.com/hero-bg.png",
  "areaServed": {
    "@type": "Country",
    "name": "India"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "4th Floor, 2493AP, Block G, Sushant Lok 2, Sector 57",
    "addressLocality": "Gurugram",
    "addressRegion": "Haryana",
    "postalCode": "122001",
    "addressCountry": "IN"
  }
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
    console.error('Home: guides did not load', err);
    return [];
  }
}

export default async function Home() {
  const guides = await latestGuides();
  return (
    <SiteShell schemas={[organizationSchema, websiteSchema, financialServiceSchema, faqSchema(HOME_FAQ)]}>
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

        <Section id="videos">
          <div className="stack">
            <h2>Watch and Know Your Rights</h2>
            <p className="lead">Short videos on loan settlement and recovery calls.</p>
            <Shorts />
          </div>
        </Section>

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
                Still have questions? <Link href="/contact">Contact us anytime.</Link>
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
                      <img key={names} src={`/images/site/banks-${i + 1}.png`} alt={names} width={960} height={110} loading="lazy" />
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
                    src="/images/site/guidelines.png"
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
    </SiteShell>
  );
}
