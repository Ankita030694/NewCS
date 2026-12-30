// Where CredSettle keeps its posts: Firestore for the text, Firebase Storage for the pictures.
import { onAuthStateChanged } from 'firebase/auth';
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, query, updateDoc, where, type DocumentData } from 'firebase/firestore';
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import type { AdminBlog, BlogStore } from '@/components/blog/BlogAdmin';
import { auth, db, storage } from '@/lib/firebase';

const blogs = () => collection(db, 'blogs');
const text = (value: unknown) => (typeof value === 'string' ? value : '');
const list = (value: unknown): string[] => (Array.isArray(value) ? value.map(String) : []);

function toAdminBlog(id: string, data: DocumentData): AdminBlog {
  return {
    id,
    title: text(data.title),
    subtitle: text(data.subtitle),
    description: text(data.description),
    date: text(data.date),
    image: text(data.image),
    infographic: text(data.infographic),
    created: typeof data.created === 'number' ? data.created : data.created?.toMillis?.() || Date.now(),
    metaTitle: text(data.metaTitle),
    metaDescription: text(data.metaDescription),
    slug: text(data.slug),
    faqs: Array.isArray(data.faqs) ? data.faqs : [],
    author: text(data.author) || 'CredSettle Team',
    references: Array.isArray(data.references) ? data.references : [],
    keywords: list(data.keywords),
    imageAlt: text(data.imageAlt),
    infographicAlt: text(data.infographicAlt),
    aiAssisted: data.aiAssisted === true,
    lists: { keyTakeaways: list(data.keyTakeaways), popularSearches: list(data.popularSearches) },
  };
}

// Ask the site to refresh its cached pages after a post changes. If the call fails, they still
// refresh on their hourly timer.
const refreshPages = (slug: string) =>
  fetch('/api/revalidate-blogs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ slug }),
    keepalive: true,
  }).catch(() => {});

export const blogStore: BlogStore = {
  guard: () => onAuthStateChanged(auth, (user) => {
    if (!user) window.location.assign('/nullify');
  }),

  async list() {
    const snapshot = await getDocs(blogs());
    const time = (blog: AdminBlog) => new Date(blog.date).getTime() || 0;
    return snapshot.docs
      .map((found) => toAdminBlog(found.id, found.data()))
      .sort((a, b) => time(b) - time(a) || b.created - a.created);
  },

  // Older posts have their FAQs in a subcollection only
  async load(blog) {
    if (!blog.id || blog.faqs.length > 0) return blog;
    const snapshot = await getDocs(collection(db, 'blogs', blog.id, 'faqs'));
    return { ...blog, faqs: snapshot.docs.map((found) => ({ question: text(found.data().question), answer: text(found.data().answer) })) };
  },

  async save({ id, lists, ...blog }) {
    // Firestore refuses undefined values
    const data = Object.fromEntries(Object.entries({ ...blog, ...lists }).filter(([, value]) => value !== undefined));
    let previousSlug = '';
    let blogId = id;
    if (blogId) {
      previousSlug = text((await getDoc(doc(db, 'blogs', blogId))).data()?.slug);
      await updateDoc(doc(db, 'blogs', blogId), { ...data, updatedAt: Date.now() });
    } else {
      blogId = (await addDoc(blogs(), data)).id;
    }

    // Posts also have their FAQs in a subcollection, so keep the two equal
    const faqs = collection(db, 'blogs', blogId, 'faqs');
    if (id) await Promise.all((await getDocs(faqs)).docs.map((found) => deleteDoc(found.ref)));
    for (const { question, answer } of blog.faqs) await addDoc(faqs, { question, answer });

    refreshPages(blog.slug);
    if (previousSlug && previousSlug !== blog.slug) refreshPages(previousSlug);
  },

  async remove(blog) {
    if (!blog.id) return;
    // Pictures placed inside the article by the editor are listed in blog_images
    for (const [, src] of blog.description.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/gi)) {
      const images = await getDocs(query(collection(db, 'blog_images'), where('url', '==', src.replace(/&amp;/g, '&'))));
      for (const image of images.docs) {
        try {
          await deleteObject(ref(storage, image.data().path));
          await deleteDoc(image.ref);
        } catch (error) {
          console.error('Article picture not deleted:', error);
        }
      }
    }
    await deleteDoc(doc(db, 'blogs', blog.id));
    refreshPages(blog.slug);
  },

  async upload(file) {
    const { ref: saved } = await uploadBytes(ref(storage, `blog-images/${Date.now()}_${file.name}`), file);
    return getDownloadURL(saved);
  },

  prompts: async () => [], // this site has no prompt profiles

  async headers() {
    return { Authorization: `Bearer ${await auth.currentUser?.getIdToken()}` };
  },
};
