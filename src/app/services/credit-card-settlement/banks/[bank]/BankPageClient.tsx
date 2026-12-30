'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FAQWithSchema from '@/components/FAQWithSchema';
import TableOfContents from '@/components/TableOfContents';
import CTAButton from '@/components/CTAButton';
import AuthorBioBox from '@/components/AuthorBioBox';
import InteractiveLeadFunnel from '@/components/InteractiveLeadFunnel';
import { BankContent } from '../../banks-content';
import { getShortBankName, getBankH2Title } from '@/lib/seo-utils';

interface BankPageClientProps {
  content: BankContent;
  headings: Array<{ id: string; text: string; level: number }>;
}

export default function BankPageClient({ content, headings }: BankPageClientProps) {
  const shortName = getShortBankName(content.bankName);
  const [isFirefox, setIsFirefox] = useState(false);

  useEffect(() => {
    const userAgent = navigator.userAgent.toLowerCase();
    setIsFirefox(userAgent.includes('firefox'));
  }, []);

  return (
    <div className="relative min-h-screen bg-white mt-6">
      {/* Background Circle Effect */}
      {!isFirefox && (
        <div
          className="absolute top-0 left-0"
          style={{
            width: '757px',
            height: '757px',
            borderRadius: '757px',
            background: '#007AFF',
            filter: 'blur(400px)',
            WebkitFilter: 'blur(400px)',
            transform: 'translate(-50%, -50%)',
            zIndex: 0,
            opacity: 0.6,
            willChange: 'filter',
            backfaceVisibility: 'hidden'
          }}
        />
      )}

      {isFirefox && (
        <div
          className="absolute top-0 left-0"
          style={{
            width: '757px',
            height: '757px',
            borderRadius: '757px',
            background:
              'radial-gradient(circle, rgba(0, 122, 255, 0.4) 0%, rgba(0, 122, 255, 0.2) 30%, rgba(0, 122, 255, 0.1) 60%, transparent 100%)',
            transform: 'translate(-50%, -50%)',
            zIndex: 0,
            opacity: 0.9
          }}
        />
      )}

      <Navbar />

      <div className="relative z-10" style={{ paddingTop: '84px' }}>
        {/* Hero Section */}
        <section
          className="w-full mx-auto px-4 md:px-6 lg:px-4"
          style={{ maxWidth: '1280px', marginBottom: '48px' }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between" style={{ gap: '24px' }}>
            {/* Right visual - comes first on mobile */}
            <div className="flex-1 flex items-center justify-center w-full lg:w-auto order-1 lg:order-2" style={{ minWidth: '0', position: 'relative' }}>
              <img
                src="/credit_card_hero.png"
                alt={`${content.bankName} Credit Card Settlement`}
                className="w-full max-w-[280px] md:max-w-[400px] lg:max-w-[520px]"
                style={{
                  height: 'auto',
                  transform: 'rotate(335deg)',
                  transformOrigin: 'center'
                }}
               width={585} height={427} />
            </div>
            {/* Left copy - comes second on mobile */}
            <div className="flex-1 w-full lg:w-auto order-2 lg:order-1" style={{ maxWidth: '640px' }}>
              <h1
                className="text-2xl md:text-3xl lg:text-[40px] leading-tight lg:leading-[65px]"
                style={{
                  color: '#0C2756',
                  fontFamily: 'var(--font-figtree)',
                  fontStyle: 'normal',
                  fontWeight: '400',
                  marginBottom: '12px'
                }}
              >
                {content.heroTitle}
              </h1>
              <p
                className="text-xs md:text-sm lg:text-[14px] leading-relaxed"
                style={{
                  color: 'rgba(12, 39, 86, 0.70)',
                  fontFamily: 'var(--font-figtree)',
                  lineHeight: '28px',
                  marginBottom: '20px'
                }}
              >
                {content.heroDescription}
              </p>
              <button
                className="text-white text-sm md:text-base lg:text-[18.58px] px-6 md:px-8 lg:px-[39.44px] py-2 md:py-3 lg:py-[13.48px]"
                style={{
                  borderRadius: '32.4px',
                  background: '#007AFF',
                  boxShadow:
                    '0 0.9px 6.12px 0 rgba(0, 0, 0, 0.35), 0 -3.6px 3.6px 0 rgba(255, 255, 255, 0.25) inset, 0 3.6px 3.6px 0 rgba(255, 255, 255, 0.25) inset',
                  cursor: 'pointer'
                }}
                onClick={() => window.location.href = '/contact'}
              >
                Get Started Today
              </button>
            </div>
          </div>
        </section>

        {/* Interactive Assessment Funnel - Near Hero Placement */}
        <section
          className="w-full mx-auto px-4 md:px-6 lg:px-4"
          style={{ maxWidth: '1280px', marginBottom: '48px' }}
        >
          <InteractiveLeadFunnel />
        </section>

        {/* Table of Contents Section */}
        <section
          className="w-full mx-auto px-4 md:px-6 lg:px-4"
          style={{
            maxWidth: '1280px',
            marginBottom: '48px'
          }}
        >
          <TableOfContents headings={headings} />
        </section>

        {/* Main Content Section */}
        <section
          className="w-full mx-auto px-4 md:px-6 lg:px-5"
          style={{
            maxWidth: '1280px',
            marginBottom: '48px',
            position: 'relative'
          }}
        >
          <div style={{ minHeight: '100vh' }}>
              {/* H2: Why Choose [Bank Name] Settlement */}
              {content.whyChooseSettlement && (
                <section id="why-choose-settlement" style={{ marginBottom: '48px', scrollMarginTop: '100px' }}>
                  <h2
                    className="text-xl md:text-2xl lg:text-[32px] leading-tight"
                    style={{
                      color: '#0C2756',
                      fontFamily: 'var(--font-figtree)',
                      fontWeight: 700,
                      lineHeight: '36px',
                      marginBottom: '20px'
                    }}
                  >
                    {getBankH2Title(content.bankName, 'Credit Card Settlement')}
                  </h2>
                  <div
                    className="text-sm md:text-base lg:text-[16px] leading-relaxed"
                    style={{
                      color: 'rgba(12, 39, 86, 0.80)',
                      fontFamily: 'var(--font-figtree)',
                      lineHeight: '28px'
                    }}
                  >
                    <p style={{ marginBottom: '16px' }}>{content.whyChooseSettlement}</p>
                  </div>
                </section>
              )}

              {/* H2: [Bank Name] Settlement Process */}
              {content.understandingSettlement && (
                <section id="understanding-settlement" style={{ marginBottom: '48px', scrollMarginTop: '100px' }}>
                  <h3
                    className="text-xl md:text-2xl lg:text-[32px] leading-tight"
                    style={{
                      color: '#0C2756',
                      fontFamily: 'var(--font-figtree)',
                      fontWeight: 700,
                      lineHeight: '36px',
                      marginBottom: '20px'
                    }}
                  >
                    {shortName} Credit Card Settlement Process
                  </h3>
                  <div
                    className="text-sm md:text-base lg:text-[16px] leading-relaxed"
                    style={{
                      color: 'rgba(12, 39, 86, 0.80)',
                      fontFamily: 'var(--font-figtree)',
                      lineHeight: '28px'
                    }}
                  >
                    <p style={{ marginBottom: '16px' }}>{content.understandingSettlement}</p>
                  </div>
                </section>
              )}

              {/* H2: How CredSettle Settles [Bank Name] Debt */}
              {content.howCredSettleHelps && (
                <section id="how-credsettle-helps" style={{ marginBottom: '48px', scrollMarginTop: '100px' }}>
                  <h3
                    className="text-xl md:text-2xl lg:text-[32px] leading-tight"
                    style={{
                      color: '#0C2756',
                      fontFamily: 'var(--font-figtree)',
                      fontWeight: 700,
                      lineHeight: '36px',
                      marginBottom: '20px'
                    }}
                  >
                    How CredSettle Settles {shortName} Credit Card Debt
                  </h3>
                  <div
                    className="text-sm md:text-base lg:text-[16px] leading-relaxed"
                    style={{
                      color: 'rgba(12, 39, 86, 0.80)',
                      fontFamily: 'var(--font-figtree)',
                      lineHeight: '28px'
                    }}
                  >
                    <p style={{ marginBottom: '16px' }}>{content.howCredSettleHelps}</p>
                  </div>
                </section>
              )}

              {/* H2: Impact of Credit Card Settlement on Your CIBIL Score */}
              {content.cibilImpact && (
                <section id="cibil-impact" style={{ marginBottom: '48px', scrollMarginTop: '100px' }}>
                  <h3
                    className="text-xl md:text-2xl lg:text-[32px] leading-tight"
                    style={{
                      color: '#0C2756',
                      fontFamily: 'var(--font-figtree)',
                      fontWeight: 700,
                      lineHeight: '36px',
                      marginBottom: '20px'
                    }}
                  >
                    Impact of {shortName} Card Settlement on CIBIL Score
                  </h3>
                  <div
                    className="text-sm md:text-base lg:text-[16px] leading-relaxed"
                    style={{
                      color: 'rgba(12, 39, 86, 0.80)',
                      fontFamily: 'var(--font-figtree)',
                      lineHeight: '28px'
                    }}
                  >
                    <p style={{ marginBottom: '16px' }}>{content.cibilImpact}</p>
                  </div>
                </section>
              )}

              {/* H2: Why Choose CredSettle for [Bank Name] */}
              {content.whyChooseCredSettle && (
                <section id="why-choose-credsettle" style={{ marginBottom: '48px', scrollMarginTop: '100px' }}>
                  <h3
                    className="text-xl md:text-2xl lg:text-[32px] leading-tight"
                    style={{
                      color: '#0C2756',
                      fontFamily: 'var(--font-figtree)',
                      fontWeight: 700,
                      lineHeight: '36px',
                      marginBottom: '20px'
                    }}
                  >
                    Why Choose CredSettle for {shortName} Credit Card Relief</h3>
                  <div
                    className="text-sm md:text-base lg:text-[16px] leading-relaxed"
                    style={{
                      color: 'rgba(12, 39, 86, 0.80)',
                      fontFamily: 'var(--font-figtree)',
                      lineHeight: '28px'
                    }}
                  >
                    <p style={{ marginBottom: '16px' }}>{content.whyChooseCredSettle}</p>
                  </div>
                </section>
              )}

              {/* H2: Steps to Settle [Bank Name] Debt */}
              {content.stepByStepProcess && (
                <section id="step-by-step-process" style={{ marginBottom: '48px', scrollMarginTop: '100px' }}>
                  <h3
                    className="text-xl md:text-2xl lg:text-[32px] leading-tight"
                    style={{
                      color: '#0C2756',
                      fontFamily: 'var(--font-figtree)',
                      fontWeight: 700,
                      lineHeight: '36px',
                      marginBottom: '20px'
                    }}
                  >
                    Steps to Settle {shortName} Credit Card Debt
                  </h3>
                  <div
                    className="text-sm md:text-base lg:text-[16px] leading-relaxed"
                    style={{
                      color: 'rgba(12, 39, 86, 0.80)',
                      fontFamily: 'var(--font-figtree)',
                      lineHeight: '28px'
                    }}
                  >
                    <p style={{ marginBottom: '16px', whiteSpace: 'pre-line' }}>{content.stepByStepProcess}</p>
                  </div>
                </section>
              )}

              {/* H2: Documents for [Bank Name] Settlement */}
              {content.documentsRequired && (
                <section id="documents-required" style={{ marginBottom: '48px', scrollMarginTop: '100px' }}>
                  <h3
                    className="text-xl md:text-2xl lg:text-[32px] leading-tight"
                    style={{
                      color: '#0C2756',
                      fontFamily: 'var(--font-figtree)',
                      fontWeight: 700,
                      lineHeight: '36px',
                      marginBottom: '20px'
                    }}
                  >
                    Documents for {shortName} Credit Card Settlement
                  </h3>
                  <div
                    className="text-sm md:text-base lg:text-[16px] leading-relaxed"
                    style={{
                      color: 'rgba(12, 39, 86, 0.80)',
                      fontFamily: 'var(--font-figtree)',
                      lineHeight: '28px'
                    }}
                  >
                    <p style={{ marginBottom: '16px' }}>{content.documentsRequired}</p>
                  </div>
                </section>
              )}

          </div>
        </section>

        {/* FAQ + CTA Section - Full Width */}
        {content.faqs && content.faqs.length > 0 && (
          <section id="faqs" className="w-full py-12" style={{ scrollMarginTop: '100px' }}>
            <div className="w-full max-w-7xl mx-auto px-4">
              <div className="flex flex-col items-center gap-8 md:gap-14">
                {/* FAQ Section */}
                <div className="w-full">
                  <FAQWithSchema 
                    faqs={content.faqs}
                    headingTag="h3" 
                    title={`${content.bankName} Credit Card Settlement`}
                  />
                </div>

                {/* Author Bio Box */}
                <AuthorBioBox className="w-full" />

                {/* CTA Section */}
                <div
                  id="get-legal-help"
                  className="flex justify-center items-center w-full rounded-xl px-3 py-8 md:py-[63px]"
                  style={{
                    background: 'linear-gradient(180deg, rgba(191, 238, 255, 0.50) 27.61%, #007AFF 100%)',
                    boxShadow: '0 5px 16px 0 rgba(0, 0, 0, 0.15)',
                    scrollMarginTop: '100px'
                  }}
                >
                  <div className="flex flex-col items-center gap-[35px] w-full max-w-[644px]">
                    {/* Text Content */}
                    <div className="flex flex-col items-center gap-[28px] w-full">
                      <h3
                        className="text-center text-[21px] md:text-[28px] leading-[21px] md:leading-[28px] font-normal w-full"
                        style={{ color: '#0C2756' }}
                      >
                        Ready to Settle Your {shortName} Credit Card Dues Legally?
                      </h3>
                      <p
                        className="text-center text-[14px] md:text-[18px] leading-[14px] md:leading-[18px] font-normal w-full"
                        style={{ color: 'rgba(12, 39, 86, 0.70)' }}
                      >
                        Get expert legal help from CredSettle’s lawyer panel. Secure an RBI One-Time Settlement, stop recovery calls, and start your path to freedom today.
                      </p>
                    </div>

                    {/* CTA Button */}
                    <CTAButton>
                      Talk to a Legal Expert Today
                    </CTAButton>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      <div style={{ marginTop: '100px' }}>
        <Footer hideFunnel />
      </div>
    </div>
  );
}

