'use client';

// The post page layout shared by every site of the group. Colours come from blog-site.ts, and each
// site passes in its own header, footer, lead form and company block. Keep this file the same on
// every site: change the settings or the slots, not the layout.
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BLOG_SITE } from '@/lib/blog-site';

export interface BlogPostData {
  slug: string;
  title: string; // the page's h1
  subtitle?: string;
  date: string;
  updated?: string; // YYYY-MM-DD, shown only when later than the publishing date
  image?: string;
  imageAlt?: string;
  infographic?: string | null;
  infographicAlt?: string;
  references?: { title: string; url?: string }[];
  aiAssisted?: boolean; // drafted with the AI generator
}

export interface BlogAuthor {
  name: string;
  role?: string;
  bio: string;
  image: string;
  profileUrl?: string;
  linkedInUrl?: string;
}

interface BlogPostProps {
  post: BlogPostData;
  html: { first: string; second: string }; // the article, split where the infographic goes
  sections: { id: string; title: string }[]; // contents list
  author: BlogAuthor;
  faqs: { question: string; answer: string }[];
  faqHeading?: string;
  related: { slug: string; title: string; subtitle?: string; image?: string; date?: string }[];
  takeaways?: string[]; // key points kept from older posts
  steps?: string[]; // next steps kept from older posts
  searches?: { text: string; href?: string }[]; // popular searches kept from older posts
  blogLabel?: string; // name of the blog in the breadcrumb
  headingTag?: 'h2' | 'h3'; // h3 on sites that allow one h2 per page
  oneH2?: boolean; // the article body uses h3 for its main sections after the first h2
  optimizeImages?: boolean; // false for images the Next.js optimizer cannot read
  header?: ReactNode;
  footer?: ReactNode;
  notice?: ReactNode; // block between the title area and the article
  intro?: ReactNode; // first thing inside the article card
  leadForm?: ReactNode;
  company?: ReactNode;
  topClass?: string; // space under a fixed header
}

const { theme, cta, blogPath, name } = BLOG_SITE;
const COLORS = {
  '--b-page': theme.page,
  '--b-dark': theme.dark,
  '--b-accent': theme.accent,
  '--b-accent-dark': theme.accentDark,
  '--b-accent-text': theme.accentText,
  '--b-tint': theme.tint,
  '--b-line': theme.line,
} as CSSProperties;

function formatDate(value?: string) {
  if (!value) return '';
  const date = new Date(value);
  if (isNaN(date.getTime())) return value;
  return `${String(date.getUTCDate()).padStart(2, '0')}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${date.getUTCFullYear()}`;
}

const SHARE = {
  Facebook: {
    color: 'bg-[#1877F2] hover:bg-blue-700',
    icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
    url: (page: string) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(page)}`,
  },
  Twitter: {
    color: 'bg-black hover:bg-gray-800',
    icon: <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />,
    url: (page: string, title: string) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(page)}`,
  },
  LinkedIn: {
    color: 'bg-[#0A66C2] hover:bg-blue-800',
    icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
    url: (page: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(page)}`,
  },
};

function ShareButtons({ title, round }: { title: string; round?: boolean }) {
  return (
    <>
      {Object.entries(SHARE).map(([platform, { color, icon, url }]) => (
        <button
          key={platform}
          type="button"
          aria-label={`Share on ${platform}`}
          onClick={() => window.open(url(window.location.href, title), '_blank', 'noopener,width=600,height=400')}
          className={round
            ? `w-8 h-8 rounded-full text-white flex items-center justify-center transition shadow-sm cursor-pointer ${color}`
            : 'text-gray-500 hover:text-[color:var(--b-accent)] transition-colors cursor-pointer'}
        >
          <svg className={round ? 'w-4 h-4 fill-current' : 'w-6 h-6 fill-current'} viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
        </button>
      ))}
    </>
  );
}

function Contents({ sections, vertical }: { sections: BlogPostProps['sections']; vertical?: boolean }) {
  const [active, setActive] = useState('');
  const list = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      let current = '';
      for (const { id } of sections) {
        const heading = document.getElementById(id);
        if (heading && heading.getBoundingClientRect().top <= (vertical ? 170 : 210)) current = id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [sections, vertical]);

  // Keep the current section in view inside the list
  useEffect(() => {
    const box = list.current;
    const link = box?.querySelector<HTMLElement>('[aria-current]');
    if (!box || !link) return;
    box.scrollTo({
      top: vertical ? link.offsetTop - box.clientHeight / 2 : 0,
      left: vertical ? 0 : link.offsetLeft - box.clientWidth / 2 + link.offsetWidth / 2,
      behavior: 'smooth',
    });
  }, [active, vertical]);

  return (
    <nav
      ref={list}
      aria-label="In this article"
      className={vertical
        ? 'relative flex flex-col space-y-1 max-h-[calc(100vh-120px)] overflow-y-auto pr-2'
        : 'relative flex items-center gap-2 overflow-x-auto bg-white border-b border-gray-200 shadow-sm -mx-4 px-4 py-2 md:mx-0 md:rounded-xl'}
    >
      {sections.map(({ id, title }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? 'true' : undefined}
          className={vertical
            ? `block px-4 py-3 text-sm font-medium rounded-r-lg border-l-4 transition-colors ${active === id
              ? 'bg-gray-50 border-[color:var(--b-accent)] text-[color:var(--b-accent-dark)]'
              : 'border-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`
            : `px-3 py-1.5 text-xs md:text-sm font-medium rounded-full whitespace-nowrap shrink-0 transition-colors ${active === id
              ? 'bg-[var(--b-accent)] text-[color:var(--b-accent-text)] shadow-md'
              : 'text-gray-600 hover:bg-gray-50 hover:text-[color:var(--b-accent-dark)]'}`}
        >
          {title}
        </a>
      ))}
    </nav>
  );
}

function PointsBox({ title, points, numbered }: { title: string; points: string[]; numbered?: boolean }) {
  const List = numbered ? 'ol' : 'ul';
  return (
    <div className="p-4 sm:p-6 rounded-2xl border border-[color:var(--b-line)] bg-[var(--b-tint)]">
      <p className="text-lg font-bold text-gray-900 mb-3">{title}</p>
      <List className={`${numbered ? 'list-decimal' : 'list-disc'} pl-5 space-y-2 text-sm sm:text-base text-gray-700 leading-relaxed marker:text-[color:var(--b-accent-dark)] marker:font-bold`}>
        {points.map((point, i) => <li key={i} className="pl-1">{point}</li>)}
      </List>
    </div>
  );
}

export default function BlogPost({
  post, html, sections, author, faqs, faqHeading = 'Frequently Asked Questions', related, takeaways = [], steps = [], searches = [],
  blogLabel = 'Blog', headingTag: Section = 'h2', oneH2 = false, optimizeImages = true,
  header, footer, notice, intro, leadForm, company, topClass = 'pt-20 md:pt-28',
}: BlogPostProps) {
  const [openFaqs, setOpenFaqs] = useState<number[]>([]);
  const Item = Section === 'h2' ? 'h3' : 'h4';
  const alt = (text: string) => text.slice(0, 100).trim();

  // Average adult reading speed is about 220 words a minute
  const words = `${html.first} ${html.second}`.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length;
  const readMinutes = Math.max(1, Math.round(words / 220));
  const wasUpdated = Boolean(post.updated && post.updated > post.date.slice(0, 10));
  const references = post.references || [];
  const authorName = author.profileUrl
    ? <Link href={author.profileUrl} className="text-[color:var(--b-accent-dark)] hover:underline font-semibold">{author.name}</Link>
    : <span className="font-semibold text-gray-700">{author.name}</span>;

  return (
    <div style={COLORS} className="min-h-screen bg-[var(--b-page)] text-gray-800">
      <Fragment>{header}</Fragment>
      <main className={`blog-page ${topClass} pb-16`}>
        <div className="mx-auto w-full px-4 max-w-[1600px]">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
              <li><Link href="/" className="hover:text-[color:var(--b-accent-dark)] transition-colors">Home</Link></li>
              <li className="flex items-center gap-2">
                <span className="text-gray-400" aria-hidden="true">/</span>
                <Link href={blogPath} className="hover:text-[color:var(--b-accent-dark)] transition-colors">{blogLabel}</Link>
              </li>
              <li className="flex items-center gap-2 min-w-0">
                <span className="text-gray-400" aria-hidden="true">/</span>
                <span className="text-gray-900 font-medium" aria-current="page">{post.title}</span>
              </li>
            </ol>
          </nav>

          {/* Title area: text on the left, cover on the right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-8 mb-12 items-center">
            <div className="flex flex-col lg:col-span-7">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 leading-tight text-[#1a202c] max-w-4xl">{post.title}</h1>
              {post.subtitle && <p className="text-lg md:text-xl text-gray-600 leading-relaxed">{post.subtitle}</p>}
              <div className="flex flex-wrap items-center gap-4 md:gap-6 mt-8">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={author.image} alt={author.name} width={48} height={48} className="w-12 h-12 rounded-full object-cover bg-white border-2 border-[color:var(--b-accent)]" />
                  <div>
                    <p className="font-bold text-[#1a202c] text-base">{author.name}</p>
                    <p className="text-xs text-gray-500">Reviewed by {name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 md:gap-3">
                  <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs font-semibold text-gray-600 shadow-sm"><span aria-hidden="true">📅</span> {formatDate(post.date)}</span>
                  <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs font-semibold text-gray-600 shadow-sm"><span aria-hidden="true">⏱️</span> {readMinutes} Min Read</span>
                </div>
              </div>
            </div>
            {post.image && (
              <div className="lg:col-span-5 w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-100 bg-white">
                <Image
                  src={post.image}
                  alt={alt(post.imageAlt || post.title)}
                  width={1200}
                  height={675}
                  priority
                  unoptimized={!optimizeImages}
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="w-full h-auto block"
                />
              </div>
            )}
          </div>
        </div>

        <Fragment>{notice}</Fragment>

        <div className="mx-auto w-full px-4 max-w-[1600px] mt-8">
          <div className={`grid grid-cols-1 gap-8 items-start ${sections.length > 0 ? 'lg:grid-cols-[220px_1fr_280px]' : 'lg:grid-cols-[1fr_280px]'}`}>
            {sections.length > 0 && <div className="hidden lg:block sticky top-24"><Contents sections={sections} vertical /></div>}

            <div className="min-w-0 max-w-full">
              {sections.length > 0 && <div className="lg:hidden mb-8"><Contents sections={sections} /></div>}

              <article className="bg-white p-4 sm:p-6 md:p-12 rounded-2xl shadow-sm space-y-8 sm:space-y-12 max-w-full">
                <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center border-b border-gray-100 pb-6 gap-4">
                  <p className="text-xs md:text-sm text-gray-500 font-medium">
                    Written by {authorName} &bull; Reviewed by <span className="font-semibold text-gray-700">Team {name}</span> &bull; Published: {formatDate(post.date)}
                    {wasUpdated && <> &bull; Updated: {formatDate(post.updated)}</>}
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-xs md:text-sm font-bold text-gray-700">Share:</span>
                    <ShareButtons title={post.title} round />
                  </div>
                </div>

                <Fragment>{intro}</Fragment>
                {takeaways.length > 0 && <PointsBox title="Key takeaways" points={takeaways} />}

                <div className={`blog-body${oneH2 ? ' one-h2' : ''}`} dangerouslySetInnerHTML={{ __html: html.first }} />

                {post.infographic && (
                  <figure className="-mx-3 sm:mx-0 p-2 sm:p-6 bg-[var(--b-tint)] border-2 border-[color:var(--b-line)] rounded-2xl shadow-sm">
                    <figcaption className="flex items-center gap-3 mb-3 sm:mb-4 p-2 sm:p-0 sm:pb-3 border-b border-[color:var(--b-line)]">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[var(--b-accent)] text-base shadow-sm" aria-hidden="true">📊</span>
                      <span>
                        <span className="block text-base sm:text-lg font-extrabold text-[#1a202c]">Key Insights &amp; Data Infographic</span>
                        <span className="block text-xs text-gray-500 font-medium">The main points of this article in one picture</span>
                      </span>
                    </figcaption>
                    {/* Opens the picture full size, so it can be read on a phone */}
                    <a href={post.infographic} target="_blank" rel="noopener noreferrer nofollow" aria-label="Open the infographic full size" className="rounded-xl overflow-hidden bg-white border border-[color:var(--b-line)] shadow-sm flex justify-center items-center sm:p-4 min-h-[180px] sm:min-h-[320px]">
                      <Image
                        src={post.infographic}
                        alt={alt(post.infographicAlt || `Infographic: ${post.title}`)}
                        width={1080}
                        height={1200}
                        loading="lazy"
                        unoptimized={!optimizeImages}
                        sizes="(min-width: 1024px) 700px, 100vw"
                        className="w-auto max-w-full h-auto max-h-[900px] object-contain rounded-lg"
                      />
                    </a>
                    <p className="text-[11px] text-gray-500 text-center mt-3 font-medium">Prepared by {name}</p>
                  </figure>
                )}

                <Fragment>{leadForm}</Fragment>

                {html.second && <div className={`blog-body${oneH2 ? ' one-h2' : ''}`} dangerouslySetInnerHTML={{ __html: html.second }} />}

                {steps.length > 0 && <PointsBox title="What to do next" points={steps} numbered />}

                <div className="p-4 sm:p-6 rounded-2xl bg-[var(--b-dark)] text-white border border-[color:var(--b-accent)]/40 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white/70">{cta.label}</p>
                    <p className="text-sm sm:text-base font-bold text-white">{cta.title}</p>
                    <p className="text-xs text-gray-300 max-w-lg leading-relaxed">{cta.text}</p>
                  </div>
                  <Link href={cta.href} className="w-full sm:w-auto px-5 py-3 bg-[var(--b-accent)] hover:brightness-110 text-[color:var(--b-accent-text)] font-bold rounded-xl text-xs sm:text-sm transition shadow-md text-center shrink-0">
                    {cta.button} →
                  </Link>
                </div>

                {searches.length > 0 && (
                  <div className="p-4 sm:p-6 rounded-2xl border border-[color:var(--b-line)] bg-[var(--b-tint)]">
                    <p className="text-base font-bold text-gray-900 mb-3">Popular searches and topics</p>
                    <ul className="flex flex-wrap gap-2.5">
                      {searches.map(({ text, href }) => {
                        const pill = 'inline-flex px-4 py-2 bg-white border border-[color:var(--b-line)] rounded-xl text-xs sm:text-sm font-semibold text-[#1a202c]';
                        return <li key={text}>{href ? <Link href={href} className={`${pill} hover:border-[color:var(--b-accent)]`}>{text}</Link> : <span className={pill}>{text}</span>}</li>;
                      })}
                    </ul>
                  </div>
                )}

                {references.length > 0 && (
                  <section id="sources" className="scroll-mt-32 p-4 sm:p-6 rounded-2xl border border-[color:var(--b-line)] bg-[var(--b-tint)]">
                    <Section className="text-xl sm:text-2xl font-bold text-gray-900">Sources and official links</Section>
                    <p className="text-sm text-gray-600 mt-1 mb-4">Outside pages this article refers to. Each opens in a new tab.</p>
                    <ol className="list-decimal pl-5 space-y-3 text-sm sm:text-base text-gray-800 marker:text-[color:var(--b-accent-dark)] marker:font-bold">
                      {references.map((ref, i) => (
                        <li key={i} className="pl-1">
                          {ref.url ? (
                            <>
                              <a href={ref.url} target="_blank" rel={BLOG_SITE.outsideRel} className="font-medium underline decoration-[color:var(--b-accent)] underline-offset-4 hover:text-[color:var(--b-accent-dark)] break-words">{ref.title}</a>
                              <span className="block text-xs text-gray-500 mt-0.5 break-all">{ref.url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]}</span>
                            </>
                          ) : ref.title}
                        </li>
                      ))}
                    </ol>
                  </section>
                )}

                <p className="border-t border-gray-200 pt-6 text-xs text-gray-500 leading-relaxed">
                  {BLOG_SITE.disclaimer}
                  {post.aiAssisted && ` We used AI tools to research and draft this article${post.imageAlt?.startsWith('Illustration:') ? ' and to create its cover image' : ''}.`}
                </p>

                <div className="border-t border-gray-200 pt-8 flex items-center justify-between">
                  <span className="font-bold text-gray-900">Share this article:</span>
                  <div className="flex gap-4"><ShareButtons title={post.title} /></div>
                </div>

                <Fragment>{company}</Fragment>

                {faqs.length > 0 && (
                  <section id="faqs" className="scroll-mt-32 border-t border-gray-200 pt-12">
                    <Section className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">{faqHeading}</Section>
                    <div className="space-y-4">
                      {faqs.map((faq, i) => {
                        const open = openFaqs.includes(i);
                        return (
                          <div key={i} className="border border-gray-200 rounded-lg overflow-hidden">
                            <button
                              type="button"
                              aria-expanded={open}
                              aria-controls={`faq-${i}`}
                              onClick={() => setOpenFaqs(open ? openFaqs.filter(n => n !== i) : [...openFaqs, i])}
                              className="flex justify-between items-center gap-4 w-full text-left p-4 font-medium text-gray-900 hover:bg-gray-50 transition-colors cursor-pointer"
                            >
                              <span className="flex items-start"><span className="text-[color:var(--b-accent-dark)] mr-3 font-bold">Q.</span>{faq.question}</span>
                              <svg className={`w-5 h-5 shrink-0 text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                            </button>
                            {/* Always in the HTML, so search engines and the FAQ markup see the same answer */}
                            <div id={`faq-${i}`} hidden={!open} className="px-4 pb-4 pl-10 text-gray-700 leading-relaxed whitespace-pre-line">{faq.answer}</div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {related.length > 0 && (
                  <section className="border-t border-gray-200 pt-12">
                    <Section className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Related Articles</Section>
                    <div className="grid md:grid-cols-2 gap-6">
                      {related.map(item => (
                        <Link key={item.slug} href={`${blogPath}/${item.slug}`} className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
                          <span className="relative block aspect-video overflow-hidden bg-gray-100">
                            {item.image && <Image src={item.image} alt={alt(item.title)} width={640} height={360} unoptimized={!optimizeImages} sizes="(min-width: 768px) 400px, 100vw" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />}
                            {item.date && <span className="absolute bottom-2 right-2 bg-white/90 rounded px-2 py-1 text-xs font-bold text-gray-700">{formatDate(item.date)}</span>}
                          </span>
                          <span className="p-5 flex-1 flex flex-col">
                            <Item className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[color:var(--b-accent-dark)] transition-colors line-clamp-2">{item.title}</Item>
                            {item.subtitle && <span className="text-sm text-gray-600 mb-4 line-clamp-2">{item.subtitle}</span>}
                            <span className="text-[color:var(--b-accent-dark)] font-medium text-sm mt-auto">Read Article →</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </section>
                )}
              </article>
            </div>

            {/* Author and contact */}
            <aside className="space-y-8 lg:sticky lg:top-24">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">About Author</p>
                <div className="flex items-center mb-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={author.image} alt={author.name} width={64} height={64} loading="lazy" className="w-16 h-16 rounded-full object-cover mr-4 border border-gray-100" />
                  <div>
                    <p className="font-bold text-gray-900">{author.name}</p>
                    {author.role && <p className="text-xs text-gray-500">{author.role}</p>}
                    {author.profileUrl && <Link href={author.profileUrl} className="text-xs text-[color:var(--b-accent-dark)] hover:underline">View Profile</Link>}
                  </div>
                </div>
                <p className="text-sm text-gray-600 line-clamp-4">{author.bio}</p>
                {author.linkedInUrl && (
                  <a href={author.linkedInUrl} target="_blank" rel="noopener noreferrer" className="mt-4 block w-full border border-[#0077b5] text-[#0077b5] text-center py-2 rounded-lg text-sm font-semibold hover:bg-[#0077b5] hover:text-white transition-colors">Connect on LinkedIn</a>
                )}
              </div>

              <div className="bg-[var(--b-dark)] p-6 rounded-xl shadow-md text-white border border-[color:var(--b-accent)]/30">
                <p className="text-lg font-bold mb-2 text-white">{cta.sideTitle}</p>
                <p className="text-gray-300 mb-5 text-xs sm:text-sm leading-relaxed">{cta.text}</p>
                <Link href={cta.href} className="block w-full bg-[var(--b-accent)] text-[color:var(--b-accent-text)] text-center py-3 rounded-lg font-bold hover:brightness-110 transition mb-3 shadow-md text-sm">{cta.button} →</Link>
                <Link href={cta.second.href} className="block w-full border border-white/40 text-white text-center py-2.5 rounded-lg text-xs font-semibold hover:bg-white hover:text-[color:var(--b-dark)] transition-colors">{cta.second.label}</Link>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Fragment>{footer}</Fragment>
      <style dangerouslySetInnerHTML={{ __html: BODY_CSS }} />
    </div>
  );
}

// The first rule keeps a site's own base styles for paragraphs from changing the spacing here
const BODY_CSS = `
.blog-page p { margin-bottom: revert-layer; }
.blog-body { max-width: 100%; color: #374151; font-size: 1.0625rem; overflow-wrap: break-word; }
.blog-body > :first-child { margin-top: 0; }
.blog-body h2, .blog-body.one-h2 h3 { font-size: 1.75em; font-weight: 700; line-height: 1.3; margin: 1.5em 0 .7em; color: #1a202c; scroll-margin-top: 110px; }
.blog-body h3, .blog-body.one-h2 h4, .blog-body.one-h2 h3[data-sub] { font-size: 1.4em; font-weight: 700; line-height: 1.35; margin: 1.3em 0 .6em; color: #2d3748; scroll-margin-top: 110px; }
.blog-body h4, .blog-body h5, .blog-body h6 { font-size: 1.15em; font-weight: 700; margin: 1.2em 0 .5em; color: #2d3748; scroll-margin-top: 110px; }
.blog-body p { margin: 0 0 1.2em; line-height: 1.8; }
.blog-body ul { list-style: disc; padding-left: 1.5em; margin: 0 0 1.2em; }
.blog-body ol { list-style: decimal; padding-left: 1.5em; margin: 0 0 1.2em; }
.blog-body li { display: list-item; margin-bottom: .5em; line-height: 1.7; }
.blog-body li > p { margin-bottom: .25em; }
.blog-body blockquote { margin: 0 0 1.5em; border-left: 4px solid var(--b-accent); color: #4a5568; background: var(--b-tint); padding: 1rem 1.25rem; border-radius: .5rem; font-style: italic; }
.blog-body blockquote > :last-child { margin-bottom: 0; }
.blog-body hr { border: 0; border-top: 1px solid #e5e7eb; margin: 2rem 0; }
.blog-body img { max-width: 100%; height: auto; border-radius: .5rem; margin: 2rem 0; }
.blog-body pre { white-space: pre-wrap; background: var(--b-tint); border: 1px solid var(--b-line); border-radius: .5rem; padding: 1rem 1.25rem; margin: 0 0 1.5em; font-size: .9em; }
.blog-page .blog-body a { color: var(--b-accent-dark); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
.blog-page .blog-body a:hover { text-decoration-thickness: 2px; }
.blog-body .blog-table { overflow-x: auto; margin: 1.75rem 0; border: 1px solid #e2e8f0; border-radius: .75rem; }
.blog-body table { width: 100%; min-width: 500px; margin: 0 !important; border-collapse: separate; border-spacing: 0; }
.blog-body th { background: var(--b-tint); color: #1a202c; padding: .8rem 1rem; text-align: left; font-weight: 700; font-size: .9rem; border-bottom: 2px solid var(--b-accent); border-right: 1px solid #e2e8f0; }
.blog-body td { padding: .75rem 1rem; border-bottom: 1px solid #edf2f7; border-right: 1px solid #edf2f7; font-size: .9rem; vertical-align: top; }
.blog-body th > p, .blog-body td > p { margin: 0; }
.blog-body th:last-child, .blog-body td:last-child { border-right: 0; }
.blog-body tr:last-child td { border-bottom: 0; }
.blog-body tbody tr:nth-child(even) { background: #fafafa; }
`;
