import { db } from '@/lib/firebase';
import {
  collection,
  getCountFromServer,
  getDocs,
  orderBy,
  query,
  limit as firestoreLimit,
  type DocumentData,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';
import type { Timestamp } from 'firebase/firestore';
import { addDoc, serverTimestamp } from 'firebase/firestore';
import { unstable_cache } from 'next/cache';
import { canonicaliseSlug, ensureBlogSlug, generateSlugFromTitle } from '@/lib/slug';
import type { BlogFaq } from '@/data/blogDefaults';

export interface BlogDocument {
  id: string;
  created: number | null;
  date: string;
  description: string;
  faqs: BlogFaq[];
  image: string;
  infographic?: string;
  metaDescription: string;
  metaTitle: string;
  slug: string;
  subtitle: string;
  title: string;
  keyTakeaways?: string[];
  popularSearches?: string[];
}

/**
 * The fields a listing card shows. Listings (the /resources page and /api/blogs) send these
 * instead of whole posts: a post's `description` is its full article body (about 30 KB each),
 * and every byte sent is billed.
 */
export type BlogCard = Pick<BlogDocument, 'id' | 'title' | 'date' | 'slug' | 'image' | 'subtitle' | 'created'>;

export function toBlogCard(blog: BlogDocument): BlogCard {
  return {
    id: blog.id,
    title: blog.title,
    date: blog.date,
    slug: blog.slug,
    image: blog.image,
    subtitle: blog.subtitle,
    created: blog.created,
  };
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface RelatedBlogSummary {
  id: string;
  title: string;
  slug: string;
  date: string;
  image: string;
}

export interface PaginatedBlogs {
  blogs: BlogDocument[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

function parseCreatedField(created: unknown): number | null {
  if (!created) {
    return null;
  }

  if (typeof created === 'number') {
    return created;
  }

  if (typeof created === 'object' && created !== null) {
    const maybeTimestamp = created as Timestamp;
    if (typeof maybeTimestamp.toMillis === 'function') {
      return maybeTimestamp.toMillis();
    }
  }

  return null;
}

function mapDocToBlogDocument(
  doc: QueryDocumentSnapshot<DocumentData>
): BlogDocument {
  const data = doc.data() ?? {};
  const rawTitle = typeof data.title === 'string' ? data.title : '';
  let slug = ensureBlogSlug(
    typeof data.slug === 'string' ? data.slug : '',
    rawTitle,
    doc.id
  );

  const reverseMapping: Record<string, string> = {
    'best-ways-to-settle-your-loan-in-india-without-hurting-your-credit-score': 'settle-loan-india-without-hurting-credit-score',
    'how-to-settle-your-loans-with-major-banks-like-icici-hdfc-axis-sbi': 'settle-loans-major-banks-icici-hdfc-axis-sbi',
    'loan-settlement-in-india-how-to-settle-loans-smartly-with-the-right-loan-settlement-company': 'loan-settlement-company-india',
    // URL > 115 chars fixes — 301 redirect to shorter canonical slugs
    'the-ultimate-guide-to-loan-settlement-how-to-settle-credit-card-and-personal-loan-debt': 'loan-settlement-guide-credit-card-personal-loan-debt',
    'recovery-agents-gone-rogue-unveiling-the-limits-they-break-and-your-rbi-backed-defences': 'recovery-agents-rogue-rbi-backed-defences',
    'personal-loan-credit-card-debt-settlement-how-credsettle-rescued-a-client-from-harassment': 'personal-loan-credit-card-settlement-credsettle-case-study',
    'how-loan-settlement-and-anti-harassment-services-transformed-a-client-s-life-a-real-life-success-story': 'loan-settlement-anti-harassment-success-story',
    'how-loan-settlement-and-anti-harassment-services-transformed-a-clients-life-a-real-life-success-story': 'loan-settlement-anti-harassment-success-story',
    'clear-loans-solutions-expert-settlement-advice-from-a-trusted-loan-repayment-company': 'clear-loans-solutions-trusted-loan-repayment-guide',
  };

  const canonicalSlug = canonicaliseSlug(slug);
  if (reverseMapping[canonicalSlug]) {
    slug = reverseMapping[canonicalSlug];
  }

  const rawImage = typeof data.image === 'string' && data.image.trim() !== '' ? data.image : '/sample.png';
  const rawInfographic = typeof data.infographic === 'string' && data.infographic.trim() !== '' ? data.infographic : undefined;

  return {
    id: doc.id,
    created: parseCreatedField(data.created),
    date: typeof data.date === 'string' ? data.date : '',
    description: typeof data.description === 'string' ? data.description : '',
    faqs: Array.isArray(data.faqs) ? (data.faqs as BlogFaq[]) : [],
    image: getOptimizedImageUrl(rawImage),
    infographic: rawInfographic ? getOptimizedImageUrl(rawInfographic) : undefined,
    metaDescription: typeof data.metaDescription === 'string' ? data.metaDescription : '',
    metaTitle: typeof data.metaTitle === 'string' ? data.metaTitle : '',
    slug,
    subtitle: typeof data.subtitle === 'string' ? data.subtitle : '',
    title: rawTitle,
    keyTakeaways: Array.isArray(data.keyTakeaways) ? (data.keyTakeaways as string[]) : [],
    popularSearches: Array.isArray(data.popularSearches) ? (data.popularSearches as string[]) : [],
  };
}

export const OPTIMIZED_IMAGE_MAP: Record<string, string> = {
  'ai_generated_1787035160503': '/images/blog/ai_generated_1787035160503.webp',
  'ai_generated_1787029675842': '/images/blog/ai_generated_1787029675842.webp',
  'ai_generated_1787031453623': '/images/blog/ai_generated_1787031453623.webp',
  'ai_infographic_1787029742246': '/images/blog/ai_infographic_1787029742246.webp',
  'ai_infographic_1787035145827': '/images/blog/ai_infographic_1787035145827.webp',
};

export function getOptimizedImageUrl(url?: string | null): string {
  if (!url || typeof url !== 'string' || !url.trim()) {
    return '/sample.png';
  }
  for (const [key, localPath] of Object.entries(OPTIMIZED_IMAGE_MAP)) {
    if (url.includes(key)) {
      return localPath;
    }
  }
  return url;
}

function sortBlogsByDateDesc(blogs: BlogDocument[]): BlogDocument[] {
  return [...blogs].sort((a, b) => {
    const dateA = a.date ? new Date(a.date).getTime() : 0;
    const dateB = b.date ? new Date(b.date).getTime() : 0;
    if (dateB !== dateA && !isNaN(dateB) && !isNaN(dateA)) {
      return dateB - dateA;
    }
    const createdA = a.created || 0;
    const createdB = b.created || 0;
    return createdB - createdA;
  });
}

async function fetchBlogsPage(page: number, limit: number, searchQuery?: string): Promise<PaginatedBlogs> {
  const validPage = Math.max(1, page);
  const validLimit = Math.min(100, Math.max(1, limit));

  if (searchQuery) {
    const allBlogs = await getAllBlogs();
    const queryLower = searchQuery.toLowerCase();

    const filteredBlogs = allBlogs.filter((blog) =>
      blog.title.toLowerCase().includes(queryLower) ||
      blog.subtitle.toLowerCase().includes(queryLower) ||
      blog.description.toLowerCase().includes(queryLower)
    );

    const totalBlogsSearch = filteredBlogs.length;
    const startIndexSearch = (validPage - 1) * validLimit;
    const endIndexSearch = startIndexSearch + validLimit;
    const paginatedBlogsSearch = filteredBlogs.slice(startIndexSearch, endIndexSearch);
    const totalPagesSearch = Math.ceil(totalBlogsSearch / validLimit);

    return {
      blogs: paginatedBlogsSearch,
      pagination: {
        page: validPage,
        limit: validLimit,
        total: totalBlogsSearch,
        totalPages: totalPagesSearch,
        hasNextPage: validPage < totalPagesSearch,
        hasPreviousPage: validPage > 1,
      },
    };
  }

  const blogsRef = collection(db, 'blogs');
  const effectiveLimit = validLimit * validPage;

  let querySnapshot;
  try {
    const orderedQuery = query(
      blogsRef,
      orderBy('date', 'desc'),
      firestoreLimit(effectiveLimit)
    );
    querySnapshot = await getDocs(orderedQuery);
  } catch (indexError) {
    const fallbackQuery = query(blogsRef, firestoreLimit(effectiveLimit));
    querySnapshot = await getDocs(fallbackQuery);
  }

  const totalSnapshot = await getCountFromServer(blogsRef);
  const totalBlogs = totalSnapshot.data().count;

  const blogs = sortBlogsByDateDesc(querySnapshot.docs.map(mapDocToBlogDocument));

  const startIndex = (validPage - 1) * validLimit;
  const endIndex = startIndex + validLimit;
  const paginatedBlogs = blogs.slice(startIndex, endIndex);

  const totalPages = Math.ceil(totalBlogs / validLimit);

  return {
    blogs: paginatedBlogs,
    pagination: {
      page: validPage,
      limit: validLimit,
      total: totalBlogs,
      totalPages,
      hasNextPage: validPage < totalPages,
      hasPreviousPage: validPage > 1,
    },
  };
}

export const getPaginatedBlogs = (page: number, limit: number, searchQuery?: string) => 
  unstable_cache(
    async () => fetchBlogsPage(page, limit, searchQuery),
    ['blogs-paginated', page.toString(), limit.toString(), searchQuery || 'none'],
    {
      revalidate: 3600,
      tags: ['blogs'],
    }
  )();

async function fetchAllBlogs(): Promise<BlogDocument[]> {
  const blogsRef = collection(db, 'blogs');
  const snapshot = await getDocs(blogsRef);
  const blogs = snapshot.docs.map(mapDocToBlogDocument);
  return sortBlogsByDateDesc(blogs);
}

export const getAllBlogs = unstable_cache(
  async () => fetchAllBlogs(),
  ['blogs-all'],
  {
    revalidate: 3600,
    tags: ['blogs'],
  }
);

export async function getBlogBySlug(slug: string): Promise<BlogDocument | null> {
  if (!slug) return null;

  const slugMapping: Record<string, string> = {
    'settle-loan-india-without-hurting-credit-score': 'best-ways-to-settle-your-loan-in-india-without-hurting-your-credit-score',
    'settle-loans-major-banks-icici-hdfc-axis-sbi': 'how-to-settle-your-loans-with-major-banks-like-icici-hdfc-axis-sbi',
    'loan-settlement-company-india': 'loan-settlement-in-india-how-to-settle-loans-smartly-with-the-right-loan-settlement-company',
    'loan-settlement-guide-credit-card-personal-loan-debt': 'the-ultimate-guide-to-loan-settlement-how-to-settle-credit-card-and-personal-loan-debt',
    'recovery-agents-rogue-rbi-backed-defences': 'recovery-agents-gone-rogue-unveiling-the-limits-they-break-and-your-rbi-backed-defences',
    'personal-loan-credit-card-settlement-credsettle-case-study': 'personal-loan-credit-card-debt-settlement-how-credsettle-rescued-a-client-from-harassment',
    'loan-settlement-anti-harassment-success-story': 'how-loan-settlement-and-anti-harassment-services-transformed-a-client-s-life-a-real-life-success-story',
    'clear-loans-solutions-trusted-loan-repayment-guide': 'clear-loans-solutions-expert-settlement-advice-from-a-trusted-loan-repayment-company',
  };

  const lookupSlug = slugMapping[slug] || slug;

  const canonical = canonicaliseSlug(lookupSlug);
  if (!canonical) {
    return null;
  }

  // Try to get blogs from cache
  const blogs = await getAllBlogs();
  
  const findBlog = (list: BlogDocument[]) => {
    return (
      list.find((blog) => canonicaliseSlug(blog.slug) === canonical) ??
      list.find((blog) => canonicaliseSlug(blog.slug) === canonicaliseSlug(slug)) ??
      list.find((blog) => canonicaliseSlug(generateSlugFromTitle(blog.title)) === canonical) ??
      list.find((blog) => canonicaliseSlug(generateSlugFromTitle(blog.title)) === canonicaliseSlug(slug)) ??
      list.find((blog) => canonicaliseSlug(blog.id) === canonical) ??
      list.find((blog) => canonicaliseSlug(blog.id) === canonicaliseSlug(slug))
    );
  };

  let blog = findBlog(blogs);

  // Fallback: If not found in cache, query Firestore directly for instant real-time access
  if (!blog) {
    try {
      const { collection: getCol, getDocs: fetchDocs, query: buildQ, where: whereFilter, limit: limitDocs, doc: getDocRef, getDoc: fetchSingleDoc } = await import('firebase/firestore');
      
      // 1. Try querying by slug directly
      const q = buildQ(getCol(db, 'blogs'), whereFilter('slug', '==', slug), limitDocs(1));
      const querySnap = await fetchDocs(q);
      if (!querySnap.empty) {
        blog = mapDocToBlogDocument(querySnap.docs[0]);
      } else {
        // 2. Try querying by canonical slug
        const qCanonical = buildQ(getCol(db, 'blogs'), whereFilter('slug', '==', canonical), limitDocs(1));
        const canonicalSnap = await fetchDocs(qCanonical);
        if (!canonicalSnap.empty) {
          blog = mapDocToBlogDocument(canonicalSnap.docs[0]);
        } else {
          // 3. Try direct ID fetch
          const docRef = getDocRef(db, 'blogs', slug);
          const docSnap = await fetchSingleDoc(docRef);
          if (docSnap.exists()) {
            blog = mapDocToBlogDocument(docSnap as any);
          }
        }
      }
    } catch (e) {
      console.error('Direct fetch fallback failed:', e);
      // Throw rather than report "not found": a cached 404 would hide a real article.
      throw e;
    }
  }

  return blog || null;
}

export async function getRelatedBlogs(
  slug: string,
  limit = 3
): Promise<RelatedBlogSummary[]> {
  const canonical = canonicaliseSlug(slug);
  const blogs = await getAllBlogs();

  const filtered = blogs.filter((blog) => {
    if (!canonical) {
      return true;
    }
    const candidate =
      canonicaliseSlug(blog.slug) ||
      canonicaliseSlug(generateSlugFromTitle(blog.title)) ||
      canonicaliseSlug(blog.id);
    return candidate !== canonical;
  });

  return filtered.slice(0, limit).map((blog) => ({
    id: blog.id,
    title: blog.title,
    slug: blog.slug || generateSlugFromTitle(blog.title),
    date: blog.date,
    image:
      typeof blog.image === 'string' && blog.image.trim() !== ''
        ? blog.image
        : '/sample.png',
  }));
}

export async function getBlogReviews(blogId: string): Promise<Review[]> {
  const reviewsRef = collection(db, 'blogs', blogId, 'reviews');
  const q = query(reviewsRef, orderBy('date', 'desc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map(doc => {
    const data = doc.data();
    // Reviews are visitor-submitted: coerce types and clamp the rating so stored
    // values can never inject markup or out-of-range ratings into the page/JSON-LD.
    const rating = Number(data.rating);
    return {
      id: doc.id,
      author: typeof data.author === 'string' && data.author.trim() ? data.author : 'Anonymous',
      rating: Number.isFinite(rating) && rating > 0 ? Math.min(5, Math.max(1, rating)) : 5,
      comment: typeof data.comment === 'string' ? data.comment : '',
      date: data.date ? (data.date.toDate ? data.date.toDate().toISOString() : new Date(data.date).toISOString()) : new Date().toISOString()
    };
  });
}

export async function addBlogReview(blogId: string, review: { author: string; rating: number; comment: string }) {
  const reviewsRef = collection(db, 'blogs', blogId, 'reviews');
  await addDoc(reviewsRef, {
    ...review,
    date: serverTimestamp()
  });
}


