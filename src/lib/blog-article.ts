// Turns the article HTML saved in the editor into what the post page shows: clean links and
// headings, one h2 per page, light images, and a split point for the infographic.
import { getFaqHeading, getRewrittenH2Text } from '@/data/blogH2Rewrites';

export const getSolutionUrlForSearch = (term: string): string => {
  const lower = term.toLowerCase();

  if (lower.includes('credit card') || lower.includes('card')) {
    return '/services/credit-card-settlement';
  }
  if (lower.includes('personal')) {
    return '/services/personal-loan-settlement';
  }
  if (lower.includes('business') || lower.includes('msme') || lower.includes('commercial')) {
    return '/services/business-loan-settlement';
  }
  if (lower.includes('car') || lower.includes('vehicle') || lower.includes('auto')) {
    return '/services/car-loan-settlement';
  }
  if (lower.includes('cheque') || lower.includes('check') || lower.includes('138') || lower.includes('lawyer')) {
    return '/services/cheque-bounce-lawyer';
  }
  if (lower.includes('app') || lower.includes('instant') || lower.includes('7 day') || lower.includes('fintech')) {
    return '/services/app-loan-settlement';
  }
  if (lower.includes('nbfc') || lower.includes('bajaj')) {
    return '/services/nbfc-loan-settlement';
  }
  if (lower.includes('harass') || lower.includes('recovery agent') || lower.includes('threat') || lower.includes('calls')) {
    return '/services/anti-harassment';
  }
  if (lower.includes('score') || lower.includes('cibil') || lower.includes('builder') || lower.includes('repair') || lower.includes('credit')) {
    return '/services/credit-score-builder';
  }
  if (lower.includes('consolidation')) {
    return '/debt-settlement-vs-debt-consolidation';
  }
  if (lower.includes('management') || lower.includes('planning') || lower.includes('resolution')) {
    return '/debt-management-services';
  }
  if (lower.includes('contact') || lower.includes('consultation') || lower.includes('help') || lower.includes('call')) {
    return '/contact';
  }

  return '/loan-settlement';
};

type Heading = {
  id: string;
  text: string;
  level: number;
  main: boolean; // a main section in the editor, whatever level it is shown at
};

type ProcessedDescriptionResult = {
  processedHtml: string;
  headings: Heading[];
};

const normalizeForComparison = (str?: string): string => {
  if (!str) return '';
  return str
    .replace(/<[^>]*>/g, '')
    .replace(/[\s\u200B-\u200D\uFEFF]+/g, ' ')
    .replace(/[—–:-]/g, '')
    .trim()
    .toLowerCase();
};

const formatH2Text = (rawText: string, maxLength: number = 65): string => {
  let cleaned = rawText
    .replace(/<[^>]*>/g, '')
    .replace(/[\s\u200B-\u200D\uFEFF]+/g, ' ')
    .replace(/[—–]/g, '-')
    .replace(/&mdash;|&ndash;/g, '-')
    .trim();

  if (cleaned.length <= maxLength) {
    return cleaned;
  }

  // If heading contains a colon, check if the first part is informative (30 to maxLength chars)
  if (cleaned.includes(':')) {
    const [prefix] = cleaned.split(':');
    const trimmedPrefix = prefix.trim();
    if (trimmedPrefix.length >= 30 && trimmedPrefix.length <= maxLength) {
      return trimmedPrefix;
    }
  }

  // If heading contains a dash separator, check if first part works
  if (cleaned.includes(' - ')) {
    const [prefix] = cleaned.split(' - ');
    const trimmedPrefix = prefix.trim();
    if (trimmedPrefix.length >= 30 && trimmedPrefix.length <= maxLength) {
      return trimmedPrefix;
    }
  }

  // Truncate cleanly at word boundary
  const slice = cleaned.slice(0, maxLength);
  const lastSpace = slice.lastIndexOf(' ');
  let result = (lastSpace > 35 ? slice.slice(0, lastSpace) : slice).trim();

  // Strip trailing punctuation like comma, colon, dash, semicolon
  result = result.replace(/[,;:\-\s]+$/, '');

  return result;
};

const OPTIMIZABLE_IMAGE_HOST = /^https:\/\/(firebasestorage\.googleapis\.com|storage\.googleapis\.com|[a-z0-9-]+\.firebasestorage\.app)\//i;

/** Rewrites inline <img> tags from Firebase/Cloud Storage to /_next/image (WebP, 1200px) and adds lazy loading. */
const optimizeInlineImages = (html: string): string =>
  html.replace(/<img\b([^>]*?)\s*\/?>/gi, (_tag: string, attrs: string) => {
    let next = attrs.replace(/\bsrc=(["'])(.*?)\1/i, (match: string, quote: string, url: string) => {
      const decoded = url.replace(/&amp;/g, '&');
      if (!OPTIMIZABLE_IMAGE_HOST.test(decoded)) return match;
      return `src=${quote}/_next/image?url=${encodeURIComponent(decoded)}&amp;w=1200&amp;q=75${quote}`;
    });
    if (!/\bloading=/i.test(next)) next += ' loading="lazy"';
    if (!/\bdecoding=/i.test(next)) next += ' decoding="async"';
    return `<img${next}>`;
  });

const processDescription = (
  html: string,
  blogTitle: string = '',
  rawTitle: string = '',
  canonicalSlug: string = ''
): ProcessedDescriptionResult => {
  const normTitle = normalizeForComparison(blogTitle);
  const normRawTitle = normalizeForComparison(rawTitle);

  const isDuplicateOfTitle = (text: string) => {
    const normText = normalizeForComparison(text);
    if (!normText) return false;
    return Boolean(
      (normTitle && normText === normTitle) ||
      (normRawTitle && normText === normRawTitle)
    );
  };

  // 0. Promote standalone <p><strong> headings if article has <= 2 existing headings BEFORE readability replaces vocabulary
  let initialHtml = html;
  const existingHCount = (initialHtml.match(/<h[2-6]/gi) || []).length;
  if (existingHCount <= 2) {
    initialHtml = initialHtml.replace(
      /<p(?:\s[^>]*)?>\s*(?:<span[^>]*>)?\s*(?:<strong>|<b>)\s*([\s\S]*?)\s*(?:<\/strong>|<\/b>)\s*(?:<\/span>)?\s*(?:<br\s*\/?>)?\s*<\/p>/gi,
      (match, inner) => {
        const text = inner.replace(/<[^>]+>/g, '').trim();
        if (text.length < 3 || text.length > 70) return match;
        if (text.includes('. ')) return match;
        if (text.split(/\s+/).length > 10) return match;
        if (/^(note|disclaimer|tip|warning|source|important|please note|factor\t|definition\t):?/i.test(text)) return match;
        if (/^(credsettle|call to action|cta):?$/i.test(text)) return match;
        return `<h2>${inner}</h2>`;
      }
    );
  }

  // Article HTML is used as written in the CMS. The old improveTextReadability() pass swapped
  // words ("principal" -> "main sum", "personal" -> "own") and split sentences at commas,
  // which garbled legal/financial copy (mistakes.md #54), so it was removed on 2026-11-26.
  let cleanedHtml = initialHtml;
  // Route CMS-embedded Firebase/Cloud Storage images (some are raw 1-2.6 MB PNGs) through the Next.js
  // image optimizer and lazy-load them.
  cleanedHtml = optimizeInlineImages(cleanedHtml);

  // 1. Strictly enforce single H1 on page & remove duplicate titles:
  // If an <h1> in html duplicates the blog title, remove it.
  // Otherwise, demote it to <h2>.
  cleanedHtml = cleanedHtml.replace(/<h1(\s[^>]*)?>([\s\S]*?)<\/h1>/gi, (match, attrs = '', content) => {
    const text = content.replace(/<[^>]*>/g, '').replace(/[\s\u200B-\u200D\uFEFF]+/g, ' ').trim();
    if (isDuplicateOfTitle(text)) {
      return '';
    }
    return `<h2${attrs}>${content}</h2>`;
  });

  // Also remove any heading in html that duplicates the post title across h2-h6 (Mistake 4, 1, 11)
  cleanedHtml = cleanedHtml.replace(/<h([2-6])(\s[^>]*)?>([\s\S]*?)<\/h\1>/gi, (match, _lvl, attrs = '', content) => {
    const text = content.replace(/<[^>]*>/g, '').replace(/[\s\u200B-\u200D\uFEFF]+/g, ' ').trim();
    if (isDuplicateOfTitle(text) || !text) {
      return '';
    }
    return match;
  });

  // 2. Remove forbidden em-dashes (—) and en-dashes (–) from headings (Mistake 2)
  cleanedHtml = cleanedHtml.replace(/(<h[2-6][^>]*>)([\s\S]*?)(<\/h[2-6]>)/gi, (m, openTag, inner, closeTag) => {
    const cleanInner = inner.replace(/[—–]/g, '-').replace(/&mdash;|&ndash;/g, '-');
    return `${openTag}${cleanInner}${closeTag}`;
  });

  // 3. Fix internal outlinks: strip forbidden nofollow, lowercase URLs, resolve 301s, and fix non-descriptive anchor text
  const NON_DESCRIPTIVE_ANCHOR_REGEX =
    /^(click\s*here|click\s*this|click|here|read\s*more|learn\s*more|more|link|this\s*link|view\s*more|check\s*here|read\s*here|find\s*out\s*more|details|info|continue\s*reading|continue|website|page|source|url|go\s*here|go)$/i;

  const isInternalUrl = (href: string): boolean => {
    if (!href) return false;
    const clean = href.trim().toLowerCase();
    if (clean.startsWith('/') || clean.startsWith('#')) return true;
    if (/^https?:\/\/(www\.)?credsettle\.com(\/|$)/i.test(clean)) return true;
    if (/^\/\/(www\.)?credsettle\.com(\/|$)/i.test(clean)) return true;
    if (
      clean.includes('://') ||
      clean.startsWith('//') ||
      clean.startsWith('mailto:') ||
      clean.startsWith('tel:') ||
      clean.startsWith('javascript:') ||
      clean.startsWith('data:') ||
      clean.startsWith('whatsapp:') ||
      clean.startsWith('www.')
    ) {
      return false;
    }
    return true;
  };

  const sanitizeInternalLinkAttrs = (attrs: string): string => {
    // Remove 'nofollow' token from rel attribute on internal outlinks (Fix Screaming Frog: Links: Internal Nofollow Outlinks)
    let updated = attrs.replace(/\s*rel=(?:["']([^"']*)["']|([^\s>]+))/gi, (_match, quotedVal, unquotedVal) => {
      const rawVal = quotedVal !== undefined ? quotedVal : unquotedVal;
      const tokens = rawVal
        .split(/[\s,]+/)
        .filter((t: string) => t.trim().toLowerCase() !== 'nofollow' && t.trim() !== '');

      if (tokens.length > 0) {
        return ` rel="${tokens.join(' ')}"`;
      }
      if (/target=["']?_blank["']?/i.test(attrs)) {
        return ' rel="noopener noreferrer"';
      }
      return '';
    });

    // Ensure internal hrefs are lowercase (Mistake 5)
    updated = updated.replace(/href=(["'])(.*?)\1/gi, (_match, quote, rawHref) => {
      return `href=${quote}${rawHref.toLowerCase()}${quote}`;
    });

    // Resolve legacy internal paths that issue 301/308 redirects to canonical services
    updated = updated.replace(/href=(["'])(https?:\/\/(?:www\.)?credsettle\.com)?\/(?:credit-card-settlement|nbfc-loan-settlement|personal-loan-settlement|credit-score-repair)(["'])/gi, (m, q1, domain, q2) => {
      const prefix = domain || '';
      const lower = m.toLowerCase();
      if (lower.includes('credit-card-settlement')) return `href=${q1}${prefix}/services/credit-card-settlement${q2}`;
      if (lower.includes('nbfc-loan-settlement')) return `href=${q1}${prefix}/services/nbfc-loan-settlement${q2}`;
      if (lower.includes('personal-loan-settlement')) return `href=${q1}${prefix}/services/personal-loan-settlement${q2}`;
      if (lower.includes('credit-score-repair')) return `href=${q1}${prefix}/services/credit-score-builder${q2}`;
      return m;
    });

    return updated;
  };

  const getDescriptiveAnchorText = (href: string): string => {
    const cleanHref = href.toLowerCase().trim();
    if (
      cleanHref === '/' ||
      cleanHref === 'https://www.credsettle.com' ||
      cleanHref === 'https://www.credsettle.com/' ||
      cleanHref === 'http://www.credsettle.com' ||
      cleanHref === 'http://www.credsettle.com/'
    ) {
      return 'Explore CredSettle loan settlement solutions';
    }
    if (cleanHref.includes('/contact') || cleanHref.includes('/form')) {
      return 'Schedule a free consultation with CredSettle advisors';
    }
    if (cleanHref.includes('/services/personal-loan-settlement')) {
      return 'Explore personal loan settlement services';
    }
    if (cleanHref.includes('/services/credit-card-settlement')) {
      return 'Explore credit card settlement services';
    }
    if (cleanHref.includes('/services/business-loan-settlement')) {
      return 'Explore business loan settlement services';
    }
    if (cleanHref.includes('/services/car-loan-settlement')) {
      return 'Explore car loan settlement services';
    }
    if (cleanHref.includes('/services/anti-harassment')) {
      return 'Get legal protection against recovery harassment';
    }
    if (cleanHref.includes('/services/credit-score-builder')) {
      return 'Improve credit score with CredSettle';
    }
    if (cleanHref.includes('/services')) {
      return 'Explore CredSettle debt relief services';
    }
    if (cleanHref.includes('/resources')) {
      return 'Read comprehensive loan settlement resources';
    }
    if (cleanHref.includes('/about')) {
      return 'Learn more about CredSettle legal advisory';
    }
    return 'Explore CredSettle debt resolution solutions';
  };

  cleanedHtml = cleanedHtml.replace(/<a(\s[^>]*)?>([\s\S]*?)<\/a>/gi, (match, attrs = '', content) => {
    const rawText = content.replace(/<[^>]*>/g, '').replace(/[\s\u200B-\u200D\uFEFF]+/g, ' ').trim();
    const hrefMatch = attrs.match(/href=["']([^"']*)["']/i);
    const href = hrefMatch ? hrefMatch[1] : '';
    const isInternal = isInternalUrl(href);

    let finalAttrs = attrs;
    let finalContent = content;

    if (isInternal) {
      finalAttrs = sanitizeInternalLinkAttrs(attrs);
      if (NON_DESCRIPTIVE_ANCHOR_REGEX.test(rawText.replace(/[^a-zA-Z0-9\s]/g, '').trim())) {
        finalContent = getDescriptiveAnchorText(href);
      }
    }

    return `<a${finalAttrs}>${finalContent}</a>`;
  });

  // Fallback pass: ensure no internal <a> tag anywhere retains rel="nofollow"
  cleanedHtml = cleanedHtml.replace(/<a(\s[^>]*)>/gi, (match, attrs = '') => {
    const hrefMatch = attrs.match(/href=["']([^"']*)["']/i);
    const href = hrefMatch ? hrefMatch[1] : '';
    if (isInternalUrl(href) && /rel=.*?\bnofollow\b/i.test(attrs)) {
      const sanitizedAttrs = sanitizeInternalLinkAttrs(attrs);
      return `<a${sanitizedAttrs}>`;
    }
    return match;
  });

  const headingsList: Heading[] = [];
  const headingRegex = /<h([2-6])([^>]*)>([\s\S]*?)<\/h[2-6]>/gi;
  const rawMatches: Array<{
    match: RegExpExecArray;
    origLevel: number;
    attrs: string;
    content: string;
    text: string;
  }> = [];

  let execMatch: RegExpExecArray | null = null;

  while ((execMatch = headingRegex.exec(cleanedHtml)) !== null) {
    const origLevel = parseInt(execMatch[1], 10);
    const attrs = execMatch[2] || '';
    const content = execMatch[3];
    let text = content.replace(/<[^>]*>/g, '').replace(/[\s\u200B-\u200D\uFEFF]+/g, ' ').trim();
    text = text.replace(/[—–]/g, '-').replace(/&mdash;|&ndash;/g, '-');

    if (text) {
      rawMatches.push({ match: execMatch, origLevel, attrs, content, text });
    }
  }

  const seenH2Texts = new Set<string>();

  let prevLevel = 2; // matches[0] is always Level 2 (H2)

  const matches = rawMatches.map((item, index) => {
    // Single Primary H2 Architecture for Resource Pages (Mistake 50):
    // 1. The very first section heading in the article body (index === 0) is mapped to <h2> (primary section heading directly under <h1>).
    // 2. All subsequent sub-sections (index > 0) are mapped to <h3> or <h4> without skipping levels.
    let level: number;
    if (index === 0) {
      level = 2;
      prevLevel = 2;
    } else {
      let lvl = item.origLevel <= 2 ? 3 : item.origLevel;
      if (lvl > prevLevel + 1) {
        lvl = prevLevel + 1;
      }
      level = Math.max(3, Math.min(6, lvl));
      prevLevel = level;
    }

    // Rewrite generic headings using slug-specific rewrites or dynamic contextual fallback
    let displayText = getRewrittenH2Text(canonicalSlug, item.text, blogTitle);

    // Ensure all H2 display texts do not exceed 70 characters (target 45-65 chars) & are 100% unique (Mistake 1 & 3)
    if (level === 2) {
      if (displayText.length > 70) {
        displayText = formatH2Text(displayText, 65);
      }
      let uniqueText = displayText;
      let dupCounter = 1;
      while (seenH2Texts.has(uniqueText.toLowerCase())) {
        dupCounter += 1;
        const suffix = ` (${dupCounter})`;
        const base = formatH2Text(displayText, 65 - suffix.length);
        uniqueText = `${base}${suffix}`;
      }
      seenH2Texts.add(uniqueText.toLowerCase());
      displayText = uniqueText;
    } else {
      displayText = displayText.replace(/[—–]/g, '-').replace(/&mdash;|&ndash;/g, '-').trim();
    }

    let id = displayText
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    if (!id) {
      id = `heading-${index}`;
    }

    let uniqueId = id;
    let counter = 1;
    while (headingsList.some((heading) => heading.id === uniqueId)) {
      uniqueId = `${id}-${counter}`;
      counter += 1;
    }

    headingsList.push({ id: uniqueId, text: displayText, level, main: index === 0 || item.origLevel <= 2 });

    return {
      ...item,
      level,
      id: uniqueId,
      displayText
    };
  });

  let processedHtml = cleanedHtml;

  for (let i = matches.length - 1; i >= 0; i -= 1) {
    const item = matches[i];
    const originalMatch = item.match[0];
    const matchIndex = (item.match as RegExpExecArray & { index: number }).index;

    if (matchIndex === undefined || !item.id) continue;

    const attrsWithoutId = item.attrs.replace(/\sid=["'][^"']*["']/gi, '').trim();
    const attrsStr = attrsWithoutId ? ` ${attrsWithoutId}` : '';
    const finalContent = item.displayText || formatH2Text(item.text, 65);

    const sub = i > 0 && item.origLevel > 2 ? ' data-sub' : '';
    const replacement = `<h${item.level} id="${item.id}"${sub}${attrsStr}>${finalContent}</h${item.level}>`;

    processedHtml =
      processedHtml.substring(0, matchIndex) +
      replacement +
      processedHtml.substring(matchIndex + originalMatch.length);
  }

  return {
    processedHtml,
    headings: headingsList.filter((heading) => heading.id && heading.id.trim() !== '')
  };
};

const plainText = (value: string) =>
  value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');

/** Prepares one post for the shared post page. */
export function prepareArticle(html: string, title: string, rawTitle: string, slug: string, infographic = '') {
  // Most older posts also have the infographic inside the text. The page shows it once, in its own box.
  let infographicAlt = '';
  const text = !infographic ? html : html.replace(/<figure\b[\s\S]*?<\/figure>|<img\b[^>]*>/gi, (block) => {
    if (!block.replace(/&amp;/g, '&').includes(infographic)) return block;
    infographicAlt = plainText(block.match(/\balt="([^"]*)"/i)?.[1] || '');
    return '';
  });

  const { processedHtml, headings } = processDescription(text, title, rawTitle, slug);
  const body = processedHtml.replace(/<table\b/gi, '<div class="blog-table"><table').replace(/<\/table>/gi, '</table></div>');

  // The infographic and the lead form go before the middle section
  const main = headings.filter((heading) => heading.main);
  const sections = main.length > 2 ? main : headings;
  let split = body.length;
  if (sections.length > 1) {
    const middle = body.indexOf(`id="${sections[Math.floor(sections.length / 2)].id}"`);
    if (middle !== -1) split = body.lastIndexOf('<h', middle);
  }

  let faqHeading = getFaqHeading(title);
  if (headings.some((heading) => heading.text.toLowerCase() === faqHeading.toLowerCase())) {
    const topic = title.replace(/^(How to|The Ultimate Guide to|Complete Guide to|A Complete Guide to)\s+/i, '').slice(0, 35).trim();
    faqHeading = `Common Questions on ${topic}`;
  }

  return {
    html: { first: body.slice(0, split), second: body.slice(split) },
    sections: sections.map((heading) => ({ id: heading.id, title: plainText(heading.text) })),
    faqHeading: formatH2Text(faqHeading, 65),
    hasH2: headings.length > 0,
    infographicAlt,
  };
}
