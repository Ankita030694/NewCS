'use client';

// The blog dashboard and form shared by every site of the group. Each site passes in its own store
// (where posts and pictures are kept) and editor. Keep this file the same on every site.
import { useEffect, useRef, useState, type ChangeEvent, type ComponentType, type CSSProperties, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, ClipboardList, FileText, Pencil, Plus, Search, Trash2, Upload, X } from 'lucide-react';
import { BLOG_SITE } from '@/lib/blog-site';
import { drawInfographic } from '@/lib/infographic';

export interface AdminBlog {
  id?: string;
  title: string;
  subtitle: string;
  description: string;
  date: string; // YYYY-MM-DD
  image: string;
  infographic?: string;
  created: number;
  metaTitle?: string;
  metaDescription?: string;
  slug: string;
  faqs: { question: string; answer: string }[];
  author: string;
  // Filled in by the AI generator
  references?: { title: string; url: string }[];
  keywords?: string[];
  imageAlt?: string;
  infographicAlt?: string;
  aiAssisted?: boolean;
  // Lists only older posts have, by field name
  lists?: Record<string, string[]>;
}

export interface BlogStore {
  /** Watches the sign-in and sends signed-out visitors to the login page. Returns the clean-up function. */
  guard(): () => void;
  list(): Promise<AdminBlog[]>; // newest first
  load(blog: AdminBlog): Promise<AdminBlog>; // the full post, for editing
  save(blog: AdminBlog): Promise<void>; // new when it has no id
  remove(blog: AdminBlog): Promise<void>;
  upload(file: File, kind: 'cover' | 'infographic', slug: string): Promise<string>; // returns the address
  prompts(): Promise<{ id: string; name: string; isDefault: boolean }[]>;
  headers(): Promise<Record<string, string>>; // sign-in proof for the AI routes
}

interface BlogAdminProps {
  store: BlogStore;
  Editor: ComponentType<{ content: string; onChange: (html: string) => void }>;
  listLabels?: Record<string, string>; // names of the lists older posts have
}

// What the generator found out about its own draft
interface GenerationReport {
  contentType: string;
  words: number;
  keyword: string;
  keywordUses: number;
  internalLinks: number;
  sources: number;
  closestPosts: { url: string; title: string }[];
  warnings: string[];
  factIssues: { quote: string; problem: string }[];
  seconds: number;
  costUsd: number;
}

type Kind = 'cover' | 'infographic';
type Source = { title: string; url: string };

const PAGE_SIZE = 10;
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_IMAGE_BYTES = 90_000; // a light page loads faster on a phone

const COLORS = {
  '--b-dark': BLOG_SITE.theme.dark,
  '--b-accent': BLOG_SITE.theme.accent,
  '--b-accent-dark': BLOG_SITE.theme.accentDark,
  '--b-accent-text': BLOG_SITE.theme.accentText,
  '--b-tint': BLOG_SITE.theme.tint,
  '--b-line': BLOG_SITE.theme.line,
} as CSSProperties;

const LABEL = 'text-xs font-extrabold uppercase text-slate-400 tracking-wider';
const FIELD = 'p-3.5 border border-slate-200 rounded-xl focus:border-[color:var(--b-accent)] focus:outline-none text-xs sm:text-sm font-semibold text-slate-700 bg-white';
const IMAGE_FIELD = 'p-3 border border-slate-200 rounded-xl focus:border-[color:var(--b-accent)] focus:outline-none text-xs sm:text-sm font-medium text-slate-700 bg-white flex-1 min-w-0';
const MAIN_BUTTON = 'bg-[var(--b-accent)] hover:brightness-95 text-[color:var(--b-accent-text)] font-bold transition-all cursor-pointer disabled:opacity-50';
const SOFT_BUTTON = 'px-4 py-2.5 bg-[var(--b-tint)] hover:brightness-95 border border-[color:var(--b-line)] text-[color:var(--b-accent-dark)] rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 shrink-0';
const GREY_BUTTON = 'px-4 py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0';

const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local time
const validDate = (value: string) => {
  const date = new Date(value);
  return !value || isNaN(date.getTime()) ? today() : date.toLocaleDateString('en-CA');
};
const slugify = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const emptyBlog = (): AdminBlog => ({
  title: '', subtitle: '', description: '', date: today(), image: '', infographic: '', created: Date.now(),
  metaTitle: '', metaDescription: '', slug: '', faqs: [], references: [], author: BLOG_SITE.authors[0],
});
const draftKey = (id?: string) => (id ? `autosave_blog_${id}` : 'autosave_blog_new');
const errorText = (error: unknown) => (error instanceof Error ? error.message : 'Please try again.');

// New pictures are data addresses. Decoded here, because the sites' security rules block fetching them.
const pictureFrom = (dataUrl: string) =>
  new Blob([Uint8Array.from(atob(dataUrl.split(',')[1]), char => char.charCodeAt(0))], { type: dataUrl.slice(5, dataUrl.indexOf(';')) });

// Saves a picture as a light JPEG. Covers are cut to the site's cover shape, at least 1200 px wide for Google Discover.
async function prepareImage(blob: Blob, name: string, kind: Kind): Promise<File> {
  const bitmap = await createImageBitmap(blob);
  const width = Math.min(1200, kind === 'cover' ? 1200 : bitmap.width);
  const shape = kind === 'cover' ? BLOG_SITE.coverSize : bitmap;
  const height = Math.round(width * shape.height / shape.width);
  const scale = Math.max(width / bitmap.width, height / bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('This browser cannot prepare the picture');
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, width, height);
  context.drawImage(bitmap, (width - bitmap.width * scale) / 2, (height - bitmap.height * scale) / 2, bitmap.width * scale, bitmap.height * scale);
  let file: Blob | null = null;
  for (const quality of [0.88, 0.8, 0.72, 0.64, 0.56]) {
    file = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', quality));
    if (file && file.size <= MAX_IMAGE_BYTES) break;
  }
  if (!file) throw new Error('The picture could not be prepared');
  return new File([file], name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' });
}

export default function BlogAdmin({ store, Editor, listLabels = {} }: BlogAdminProps) {
  const [blogs, setBlogs] = useState<AdminBlog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);

  const [showForm, setShowForm] = useState(false);
  const [blog, setBlog] = useState<AdminBlog>(emptyBlog);
  const [submitting, setSubmitting] = useState(false);
  const formSession = useRef(0); // goes up when the form is reset, so a late AI result is dropped
  const isNew = !blog.id;

  const [topic, setTopic] = useState('');
  const [prompts, setPrompts] = useState<{ id: string; name: string; isDefault: boolean }[]>([]);
  const [promptId, setPromptId] = useState('');
  const [generating, setGenerating] = useState(false);
  const [report, setReport] = useState<GenerationReport | null>(null);

  // One set of values per picture: the prompt, the new picture waiting to be saved, and its description
  const [imagePrompt, setImagePrompt] = useState<Record<Kind, string>>({ cover: '', infographic: '' });
  const [newImage, setNewImage] = useState<Record<Kind, string>>({ cover: '', infographic: '' });
  const [newAlt, setNewAlt] = useState<Record<Kind, string>>({ cover: '', infographic: '' });
  const [making, setMaking] = useState<Record<Kind, boolean>>({ cover: false, infographic: false });
  const [uploading, setUploading] = useState<Record<Kind, boolean>>({ cover: false, infographic: false });
  const uploadingAny = uploading.cover || uploading.infographic; // a post saved now would miss the picture

  const change = (fields: Partial<AdminBlog>) => setBlog(prev => ({ ...prev, ...fields }));

  useEffect(() => store.guard(), [store]);

  const refresh = () => store.list().then(setBlogs);
  useEffect(() => {
    store.list().then(setBlogs).catch(error => console.error('Blogs not loaded:', error)).finally(() => setLoading(false));
    store.prompts().then(found => {
      setPrompts(found);
      setPromptId((found.find(p => p.isDefault) || found[0])?.id || '');
    }).catch(error => console.error('Prompt profiles not loaded:', error));
  }, [store]);

  // Autosave, one second after the last change
  useEffect(() => {
    if (!showForm || (!blog.title && !blog.description)) return;
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(draftKey(blog.id), JSON.stringify(blog));
      } catch (error) {
        console.warn('Draft not autosaved:', error);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [blog, showForm]);

  const readDraft = (id?: string): AdminBlog | null => {
    try {
      const saved = JSON.parse(localStorage.getItem(draftKey(id)) || 'null');
      return saved && { ...emptyBlog(), ...saved, id };
    } catch {
      return null;
    }
  };

  // ---------------------------------------------------------------- Form open and close

  const closeForm = () => {
    formSession.current++;
    localStorage.removeItem(draftKey(blog.id));
    setBlog(emptyBlog());
    setShowForm(false);
    setTopic('');
    setReport(null);
    setImagePrompt({ cover: '', infographic: '' });
    setNewImage({ cover: '', infographic: '' });
    setNewAlt({ cover: '', infographic: '' });
  };

  const cancel = () => {
    if ((blog.title || blog.description) && !window.confirm('Leave this form? Changes that are not published are lost.')) return;
    closeForm();
  };

  const openForm = (start: AdminBlog) => {
    const draft = readDraft(start.id);
    if (draft && window.confirm(`Found an unsaved draft${start.id ? ' for this blog' : ''}. Do you want to restore it?`)) {
      setBlog(draft);
    } else {
      localStorage.removeItem(draftKey(start.id));
      setBlog(start);
    }
    setShowForm(true);
    window.scrollTo({ top: 0 });
  };

  const edit = async (chosen: AdminBlog) => {
    try {
      openForm(await store.load(chosen));
    } catch (error) {
      alert(`The post could not be opened: ${errorText(error)}`);
    }
  };

  const remove = async (chosen: AdminBlog) => {
    if (!window.confirm(`Are you sure you want to delete "${chosen.title}"?`)) return;
    try {
      await store.remove(chosen);
      setBlogs(prev => prev.filter(b => b.id !== chosen.id));
    } catch (error) {
      alert(`The post was not deleted: ${errorText(error)}`);
    }
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting || uploadingAny) return;
    const unsaved = (['cover', 'infographic'] as const).filter(kind => newImage[kind]);
    if (unsaved.length && !window.confirm(`The new ${unsaved.join(' and ')} ${unsaved.length > 1 ? 'are' : 'is'} not saved to this post yet. Publish without saving?`)) return;
    setSubmitting(true);
    try {
      await store.save({
        ...blog,
        slug: slugify(blog.slug),
        date: validDate(blog.date),
        created: isNew ? Date.now() : blog.created,
        faqs: blog.faqs.filter(f => f.question.trim() && f.answer.trim()),
        references: (blog.references || []).filter(s => s.title.trim() && s.url.trim()),
      });
      closeForm();
      await refresh();
    } catch (error) {
      alert(`The post was not saved: ${errorText(error)}`);
    } finally {
      setSubmitting(false);
    }
  };

  // ---------------------------------------------------------------- AI draft and pictures

  const callApi = async (path: string, body: object) => {
    const response = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(await store.headers()) },
      body: JSON.stringify(body),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data) throw new Error(data?.error || `The server answered with error ${response.status}`);
    return data;
  };

  // Makes a picture and shows it for checking. Returns false when it could not be made.
  const makeImage = async (kind: Kind, prompt: string): Promise<boolean> => {
    const session = formSession.current;
    setMaking(prev => ({ ...prev, [kind]: true }));
    try {
      const { imageUrl } = await callApi('/api/generate-image', { prompt, kind });
      if (session === formSession.current) setNewImage(prev => ({ ...prev, [kind]: imageUrl }));
      return true;
    } catch (error) {
      console.error(`The ${kind} could not be made:`, error);
      return false;
    } finally {
      setMaking(prev => ({ ...prev, [kind]: false }));
    }
  };

  const makeImageFromPrompt = async (kind: Kind) => {
    if (kind === 'infographic') setNewAlt(prev => ({ ...prev, infographic: '' })); // the drawn picture's description does not fit this one
    if (!(await makeImage(kind, imagePrompt[kind]))) alert(`The ${kind} could not be made. Please try again.`);
  };

  const generate = async () => {
    const session = formSession.current;
    setGenerating(true);
    setReport(null);
    setNewImage({ cover: '', infographic: '' });
    try {
      const draft = await callApi('/api/generate-article', { primaryKeyword: topic, promptId });
      if (session !== formSession.current) return;

      change({
        title: draft.title,
        subtitle: draft.subtitle,
        description: draft.description,
        metaTitle: draft.metaTitle,
        metaDescription: draft.metaDescription,
        slug: draft.slug || slugify(draft.title),
        faqs: draft.faqs || [],
        date: draft.date || today(),
        references: draft.references || [],
        keywords: draft.keywords || [],
        aiAssisted: true, // the post page then says AI was used
      });
      setReport(draft.report || null);
      setNewAlt({ cover: draft.imageAlt || '', infographic: draft.infographic?.altText || '' });
      if (draft.infographic) {
        try {
          const drawn = drawInfographic(draft.infographic);
          setNewImage(prev => ({ ...prev, infographic: drawn }));
        } catch (error) {
          console.warn('Infographic could not be drawn:', error);
        }
      }

      // The cover is made with the draft too. The draft can already be read while it runs.
      setImagePrompt(prev => ({ ...prev, cover: draft.suggestedImagePrompt }));
      const coverReady = await makeImage('cover', draft.suggestedImagePrompt);
      if (session !== formSession.current) return;
      alert(coverReady
        ? 'Draft, infographic and cover are ready. Read the notes above the form, then save the infographic and the cover.'
        : 'The draft is ready, but the cover image could not be made. Press "Generate Cover AI" to try again.');
    } catch (error) {
      alert(`The blog could not be written: ${errorText(error)}`);
    } finally {
      setGenerating(false);
    }
  };

  const uploadImage = async (kind: Kind, blob: Blob, name: string, alt: string) => {
    const session = formSession.current;
    setUploading(prev => ({ ...prev, [kind]: true }));
    try {
      const address = await store.upload(await prepareImage(blob, name, kind), kind, blog.slug);
      if (session !== formSession.current) return;
      change(kind === 'cover' ? { image: address, imageAlt: alt } : { infographic: address, infographicAlt: alt });
      setNewImage(prev => ({ ...prev, [kind]: '' }));
    } catch (error) {
      alert(`The ${kind} was not saved: ${errorText(error)}`);
    } finally {
      setUploading(prev => ({ ...prev, [kind]: false }));
    }
  };

  const saveNewImage = async (kind: Kind) => {
    await uploadImage(kind, pictureFrom(newImage[kind]), `${blog.slug || 'blog'}-${kind}`, newAlt[kind]);
  };

  const uploadLocal = async (event: ChangeEvent<HTMLInputElement>, kind: Kind) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (file.size > MAX_FILE_SIZE) {
      alert('Image is too large. Maximum size is 10MB.');
      return;
    }
    await uploadImage(kind, file, file.name, '');
  };

  // ---------------------------------------------------------------- Dashboard

  if (!showForm) {
    const term = searchTerm.toLowerCase();
    const found = blogs.filter(b => [b.title, b.subtitle, b.slug, b.author].some(text => text?.toLowerCase().includes(term)));
    const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
    const current = Math.min(page, pages);
    const metrics = [
      { label: 'Total Published Blogs', value: blogs.length, color: 'text-[color:var(--b-accent-dark)]' },
      { label: 'TOC & SEO Enriched', value: blogs.filter(b => /<h[23]/i.test(b.description)).length, color: 'text-green-700' },
      { label: 'FAQs Embedded', value: blogs.filter(b => b.faqs.length > 0).length, color: 'text-blue-700' },
    ];

    return (
      <div style={COLORS} className="p-6 max-w-7xl mx-auto bg-slate-50 min-h-screen text-slate-800 font-sans space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 bg-white p-6 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2"><span aria-hidden="true">📝</span> Curated Blog Dashboard</h1>
            <p className="text-slate-400 text-xs mt-1 font-semibold">Publish high-quality articles, SEO schemas, infographics, and detailed Q&amp;A guides.</p>
          </div>
          <button type="button" onClick={() => openForm(emptyBlog())} className={`${MAIN_BUTTON} px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm`}>
            <Plus className="w-4 h-4" /> Write Blog Post
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {metrics.map(metric => (
            <div key={metric.label} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">{metric.label}</span>
              <p className={`text-3xl font-black mt-1 ${metric.color}`}>{metric.value}</p>
            </div>
          ))}
        </div>

        <div className="flex bg-white p-4 rounded-2xl border border-slate-100 shadow-sm items-center gap-3">
          <Search className="w-4 h-4 text-slate-400 ml-2" />
          <input
            type="text"
            aria-label="Search blogs"
            placeholder="Search blogs by title, subtitle, or slug..."
            value={searchTerm}
            onChange={e => { setSearchTerm(e.target.value); setPage(1); }}
            className="w-full bg-transparent border-none text-xs sm:text-sm focus:outline-none placeholder-slate-400 text-slate-700"
          />
        </div>

        {found.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200 shadow-sm">
            <ClipboardList className="w-10 h-10 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-400 text-sm italic">{loading ? 'Loading posts...' : 'No blog posts found matching search query.'}</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    {['Banner', 'Title & Details', 'Slug / Link', 'FAQs'].map(name => <th key={name} className="p-4 text-xs font-bold text-slate-400 uppercase">{name}</th>)}
                    <th className="p-4 text-xs font-bold text-slate-400 uppercase text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {found.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE).map(item => (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        {item.image ? <img src={item.image} alt="" loading="lazy" className="w-16 h-10 object-cover rounded-lg bg-slate-100 border border-slate-200" /> : <span className="block w-16 h-10 rounded-lg bg-slate-100 border border-slate-200" />}
                      </td>
                      <td className="p-4 max-w-xs">
                        <span className="font-extrabold text-slate-900 text-xs sm:text-sm line-clamp-1">{item.title}</span>
                        <div className="flex gap-2 items-center text-[10px] text-slate-400 font-semibold mt-1">
                          <span>{item.date}</span><span>•</span><span>By: {item.author}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <a href={`${BLOG_SITE.blogPath}/${item.slug}`} target="_blank" rel="noopener noreferrer" className="text-[11px] font-mono bg-slate-100 border border-slate-200 text-slate-600 px-2 py-0.5 rounded-md break-all hover:text-[color:var(--b-accent-dark)]">{item.slug}</a>
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 bg-blue-50 border border-blue-200 rounded-md text-[10px] font-extrabold text-blue-700 whitespace-nowrap">{item.faqs.length} FAQs</span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button type="button" onClick={() => edit(item)} title="Edit post" className="w-8 h-8 rounded-lg hover:bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[color:var(--b-accent-dark)] transition-colors cursor-pointer"><Pencil className="w-3.5 h-3.5" /></button>
                          <button type="button" onClick={() => remove(item)} title="Delete post" className="w-8 h-8 rounded-lg hover:bg-red-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-red-600 transition-colors cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {pages > 1 && (
              <div className="flex items-center justify-between p-4 border-t border-slate-100 bg-slate-50/50">
                <span className="text-xs text-slate-400 font-semibold">Page {current} of {pages}</span>
                <div className="flex items-center gap-1.5">
                  <button type="button" aria-label="Previous page" onClick={() => setPage(current - 1)} disabled={current === 1} className="p-2 border border-slate-200 rounded-lg hover:bg-white text-slate-500 disabled:opacity-40 cursor-pointer"><ChevronLeft className="w-3.5 h-3.5" /></button>
                  <button type="button" aria-label="Next page" onClick={() => setPage(current + 1)} disabled={current === pages} className="p-2 border border-slate-200 rounded-lg hover:bg-white text-slate-500 disabled:opacity-40 cursor-pointer"><ChevronRight className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // ---------------------------------------------------------------- Form

  const setSources = (update: (sources: Source[]) => Source[]) => setBlog(prev => ({ ...prev, references: update(prev.references || []) }));
  const setFaq = (index: number, fields: Partial<AdminBlog['faqs'][number]>) =>
    setBlog(prev => ({ ...prev, faqs: prev.faqs.map((faq, i) => (i === index ? { ...faq, ...fields } : faq)) }));
  const setTitle = (title: string) =>
    setBlog(prev => ({ ...prev, title, slug: !prev.slug || prev.slug === slugify(prev.title) ? slugify(title) : prev.slug }));

  // The cover and infographic boxes have the same parts
  const imageBox = (kind: Kind) => {
    const isCover = kind === 'cover';
    const saved = isCover ? blog.image : blog.infographic || '';
    const setAddress = (address: string) => change(isCover ? { image: address, imageAlt: '' } : { infographic: address, infographicAlt: '' });
    return (
      <div className={`flex flex-col gap-2 md:col-span-2 p-4 rounded-2xl border ${isCover ? 'bg-slate-50/60 border-slate-200' : 'bg-[var(--b-tint)] border-[color:var(--b-line)]'}`}>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase text-slate-600 tracking-wider">{isCover ? '1. Featured Cover Image *' : '2. Topic Infographic (Charts, Data & Graphs) - Optional'}</span>
          <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 whitespace-nowrap">{isCover ? 'Main Header Image' : 'Data Visualization'}</span>
        </div>
        {!isCover && <p className="text-xs text-slate-500">This second image shows in the middle of the article. The generator draws it from the facts in the draft.</p>}

        <div className="flex flex-col sm:flex-row gap-2">
          <input type="text" aria-label={`Prompt for the ${kind}`} value={imagePrompt[kind]} onChange={e => setImagePrompt(prev => ({ ...prev, [kind]: e.target.value }))} placeholder={isCover ? 'Prompt for featured cover image...' : 'Prompt for topic infographic data & charts...'} className={IMAGE_FIELD} />
          <button type="button" onClick={() => makeImageFromPrompt(kind)} disabled={making[kind] || !imagePrompt[kind].trim()} className={SOFT_BUTTON}>
            {making[kind] ? '💫 Generating...' : isCover ? '✨ Generate Cover AI' : '📊 Generate Infographic AI'}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input type="text" aria-label={`Address of the ${kind}`} required={isCover} value={saved} onChange={e => setAddress(e.target.value)} placeholder={isCover ? 'Cover image URL...' : 'Infographic image URL (optional)...'} className={IMAGE_FIELD} />
          <label className={GREY_BUTTON}>
            <Upload className="w-3.5 h-3.5" /> {uploading[kind] ? 'Uploading...' : 'Upload Local'}
            <input type="file" accept="image/*" onChange={e => uploadLocal(e, kind)} className="hidden" />
          </label>
          {!isCover && saved && (
            <button type="button" title="Remove Infographic" onClick={() => setAddress('')} className="px-3 py-2.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 rounded-xl flex items-center justify-center cursor-pointer shrink-0"><Trash2 className="w-3.5 h-3.5" /></button>
          )}
        </div>

        {newImage[kind] ? (
          <div className="mt-1 p-3 bg-[var(--b-tint)] rounded-xl border border-[color:var(--b-line)] flex flex-col sm:flex-row items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={newImage[kind]} alt={`New ${kind}`} className="w-full sm:w-72 h-auto rounded-lg border border-[color:var(--b-line)] shadow-sm shrink-0" />
            <div className="flex flex-col gap-2 w-full">
              <span className="text-[11px] font-bold text-slate-700">{isCover ? 'Cover ready. Check the spelling on it, then save it.' : 'Infographic ready. Save it to place it in the middle of the article.'}</span>
              <button type="button" onClick={() => saveNewImage(kind)} disabled={uploading[kind]} className={`${MAIN_BUTTON} px-3 py-1.5 rounded-lg text-xs w-fit`}>
                {uploading[kind] ? 'Uploading...' : isCover ? 'Save & Use as Cover' : 'Save & Set as Infographic'}
              </button>
            </div>
          </div>
        ) : saved && (
          <div className="mt-1 flex items-center gap-3 p-2 bg-white rounded-xl border border-slate-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={saved} alt={`Current ${kind}`} className="w-24 h-16 object-cover rounded-lg border border-slate-200" />
            <span className="text-xs text-slate-500 font-medium">{isCover ? 'Cover Image Active' : 'Infographic Active'}</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <form onSubmit={submit} style={COLORS} className="p-6 sm:p-10 max-w-7xl mx-auto space-y-8 bg-white rounded-3xl border border-slate-100 shadow-sm text-slate-800 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-6 gap-4">
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Back to the dashboard" onClick={cancel} className="w-10 h-10 shrink-0 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"><ArrowLeft className="w-4 h-4" /></button>
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight">{isNew ? 'Publish a New Blog Post' : 'Modify Blog Post Details'}</h1>
            <p className="text-slate-400 text-xs mt-0.5 font-semibold">Set up titles, subtitle blocks, canonical slug, Rich Tiptap body content, and FAQs.</p>
          </div>
        </div>
        <button
          type="button"
          title="Check autosaved version"
          onClick={() => {
            const draft = readDraft(blog.id);
            if (draft) setBlog(draft);
            alert(draft ? 'Draft recovered successfully!' : 'No draft found in storage.');
          }}
          className={GREY_BUTTON}
        >
          <ClipboardList className="w-3.5 h-3.5" /> Restore Draft
        </button>
      </div>

      {isNew && (
        <div className="p-6 border border-[color:var(--b-line)] bg-[var(--b-tint)] rounded-2xl flex flex-col gap-3">
          <div className="flex items-start gap-2">
            <span className="flex items-center justify-center w-7 h-7 shrink-0 rounded-lg bg-white border border-[color:var(--b-line)] text-xs" aria-hidden="true">✨</span>
            <div>
              <h2 className="text-slate-800 text-sm font-bold uppercase tracking-wider">AI Writeup Auto-Generator (Claude)</h2>
              <p className="text-slate-500 text-[11px] mt-0.5 leading-relaxed">
                Put the topic or keyword on the first line. Below it, add your angle, notes or a news link if you have one. Claude researches the topic, picks a length that suits it, links its sources, and draws the infographic. The cover is made too. Read the draft before you publish it.
              </p>
            </div>
          </div>
          <textarea
            aria-label="Topic and notes"
            value={topic}
            onChange={e => setTopic(e.target.value)}
            rows={5}
            disabled={generating}
            placeholder={`Topic or keyword on this line\n${BLOG_SITE.topicHint}`}
            className="w-full p-4 bg-white border border-slate-200 focus:border-[color:var(--b-accent)] rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none resize-y"
          />
          <label className="flex flex-col gap-1.5">
            <span className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider">Select AI Prompt Profile</span>
            <select value={promptId} onChange={e => setPromptId(e.target.value)} disabled={generating || prompts.length === 0} className="w-full p-3 bg-white border border-slate-200 focus:border-[color:var(--b-accent)] rounded-xl text-xs text-slate-800 focus:outline-none">
              {prompts.length === 0 && <option value="">Standard style</option>}
              {prompts.map(prompt => <option key={prompt.id} value={prompt.id}>{prompt.name} {prompt.isDefault ? '(Default)' : ''}</option>)}
            </select>
          </label>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span aria-live="polite" className="text-[11px] font-bold text-slate-600">
              {generating && `💫 ${making.cover ? 'Draft ready to read below. Making the cover image (about 40 seconds)...' : 'Researching and writing (about 2 to 3 minutes)...'}`}
            </span>
            <button type="button" onClick={generate} disabled={generating || !topic.trim()} className={`${MAIN_BUTTON} px-5 py-2.5 rounded-xl text-xs shadow-sm shrink-0`}>
              {generating ? '💫 Generating Content...' : '✨ Generate Blog with AI'}
            </button>
          </div>
        </div>
      )}

      {report && (
        <div className="p-5 border border-slate-200 bg-white rounded-2xl text-xs text-slate-700 flex flex-col gap-3">
          <h2 className="text-sm font-bold text-slate-800">Check before publishing</h2>
          <p>
            {report.contentType}, {report.words} words. Main keyword &ldquo;{report.keyword}&rdquo; used {report.keywordUses} time(s) in the body. {report.internalLinks} {BLOG_SITE.name} links, {report.sources} outside sources. Took {report.seconds} seconds and cost about ${report.costUsd.toFixed(2)}.
          </p>
          {report.factIssues.length > 0 && (
            <div>
              <p className="font-bold text-red-700">Statements the research does not clearly support</p>
              <ul className="list-disc pl-5 mt-1 space-y-1">{report.factIssues.map((issue, i) => <li key={i}>&ldquo;{issue.quote}&rdquo;: {issue.problem}</li>)}</ul>
            </div>
          )}
          {report.warnings.length > 0 && (
            <div>
              <p className="font-bold text-amber-800">To fix</p>
              <ul className="list-disc pl-5 mt-1 space-y-1">{report.warnings.map((warning, i) => <li key={i}>{warning}</li>)}</ul>
            </div>
          )}
          {report.closestPosts.length > 0 && (
            <div>
              <p className="font-bold">Closest live posts (update one of these instead if it already answers the topic)</p>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                {report.closestPosts.map(post => <li key={post.url}><a href={post.url} target="_blank" rel="noopener noreferrer" className="text-[color:var(--b-accent-dark)] underline">{post.title}</a></li>)}
              </ul>
            </div>
          )}
          <p>A person should check every figure, date and section number against the linked source. The automatic check can miss mistakes.</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <label className="flex flex-col gap-1.5">
          <span className={LABEL}>Blog Title *</span>
          <input type="text" required value={blog.title} onChange={e => setTitle(e.target.value)} className={FIELD} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={LABEL}>Subtitle Block</span>
          <input type="text" value={blog.subtitle} onChange={e => change({ subtitle: e.target.value })} className={FIELD} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={LABEL}>URL Slug * <span className="text-[10px] italic lowercase font-normal">(only letters, numbers, hyphens)</span></span>
          <input type="text" required value={blog.slug} onChange={e => change({ slug: e.target.value })} className={`${FIELD} font-mono`} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={LABEL}>Custom Meta Title</span>
          <input type="text" value={blog.metaTitle || ''} onChange={e => change({ metaTitle: e.target.value })} placeholder="Defaults to post title if left blank" className={FIELD} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={LABEL}>Custom Meta Description</span>
          <input type="text" value={blog.metaDescription || ''} onChange={e => change({ metaDescription: e.target.value })} placeholder="Short description for Google snippet" className={FIELD} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={LABEL}>Publication Date *</span>
          <input type="date" required value={blog.date} onChange={e => change({ date: e.target.value })} className={FIELD} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={LABEL}>Featured Author Profile</span>
          <select value={blog.author} onChange={e => change({ author: e.target.value })} className={FIELD}>
            {[...new Set([...BLOG_SITE.authors, blog.author])].map(name => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
        {imageBox('cover')}
        {imageBox('infographic')}
      </div>

      <div className="flex flex-col gap-2">
        <span className={LABEL}>Detailed Blog Content Body</span>
        <Editor content={blog.description} onChange={description => change({ description })} />
      </div>

      {Object.entries(blog.lists || {}).filter(([field]) => listLabels[field]).map(([field, items]) => (
        <label key={field} className="p-6 border border-slate-200 rounded-3xl bg-slate-50/30 flex flex-col gap-2">
          <span className="text-xs font-black text-slate-900 uppercase tracking-widest">{listLabels[field]}</span>
          <span className="text-slate-400 text-xs">One per line. This older post has them; new posts do not need them.</span>
          <textarea rows={Math.min(8, items.length + 1)} value={items.join('\n')} onChange={e => change({ lists: { ...blog.lists, [field]: e.target.value.split('\n') } })} className="p-3 border border-slate-200 rounded-lg focus:border-[color:var(--b-accent)] focus:outline-none text-xs text-slate-600 bg-white" />
        </label>
      ))}

      <div className="p-6 border border-slate-200 rounded-3xl bg-slate-50/30 flex flex-col gap-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <h2 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5"><FileText className="w-4 h-4 text-blue-700" /> Crawlable Q&amp;A (FAQ Schema)</h2>
          <button type="button" onClick={() => change({ faqs: [...blog.faqs, { question: '', answer: '' }] })} className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 cursor-pointer"><Plus className="w-3.5 h-3.5" /> Add FAQ Item</button>
        </div>
        {blog.faqs.length === 0 && <p className="text-slate-400 text-xs italic">No FAQs yet. Add questions the article does not already answer.</p>}
        {blog.faqs.map((faq, i) => (
          <div key={i} className="bg-white p-4 pr-12 rounded-xl border border-slate-200 grid gap-2.5 relative shadow-sm">
            <button type="button" title="Remove FAQ" onClick={() => change({ faqs: blog.faqs.filter((_, n) => n !== i) })} className="absolute top-2 right-2 w-6 h-6 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:text-red-500 cursor-pointer"><X className="w-3 h-3" /></button>
            <input type="text" aria-label={`Question ${i + 1}`} required placeholder="Question" value={faq.question} onChange={e => setFaq(i, { question: e.target.value })} className="p-3 border border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none text-xs font-bold text-slate-800 bg-slate-50/50" />
            <textarea aria-label={`Answer ${i + 1}`} required rows={2} placeholder="Detailed Answer..." value={faq.answer} onChange={e => setFaq(i, { answer: e.target.value })} className="p-3 border border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none text-xs text-slate-600 bg-slate-50/50" />
          </div>
        ))}
      </div>

      <div className="p-6 border border-slate-200 rounded-3xl bg-slate-50/30 flex flex-col gap-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <h2 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5"><FileText className="w-4 h-4 text-[color:var(--b-accent-dark)]" /> Sources (shown at the bottom of the post)</h2>
          <button type="button" onClick={() => setSources(sources => [...sources, { title: '', url: '' }])} className="text-xs font-bold text-[color:var(--b-accent-dark)] flex items-center gap-1 cursor-pointer"><Plus className="w-3.5 h-3.5" /> Add Source</button>
        </div>
        {!blog.references?.length && <p className="text-slate-400 text-xs italic">No sources yet. The generator adds the outside pages the article links to.</p>}
        {blog.references?.map((source, i) => (
          <div key={i} className="flex flex-col md:flex-row gap-2 md:items-center">
            <input type="text" aria-label={`Source ${i + 1} name`} placeholder="Name of the page and publisher" value={source.title} onChange={e => setSources(sources => sources.map((s, n) => (n === i ? { ...s, title: e.target.value } : s)))} className="p-3 border border-slate-200 rounded-lg focus:border-[color:var(--b-accent)] focus:outline-none text-xs font-bold text-slate-800 bg-white md:flex-1" />
            <input type="url" aria-label={`Source ${i + 1} address`} placeholder="https://..." value={source.url} onChange={e => setSources(sources => sources.map((s, n) => (n === i ? { ...s, url: e.target.value } : s)))} className="p-3 border border-slate-200 rounded-lg focus:border-[color:var(--b-accent)] focus:outline-none text-xs text-slate-600 bg-white md:flex-1" />
            <button type="button" title="Remove source" onClick={() => setSources(sources => sources.filter((_, n) => n !== i))} className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-red-500 cursor-pointer shrink-0"><X className="w-3.5 h-3.5" /></button>
          </div>
        ))}
      </div>

      <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-3">
        <button type="button" onClick={cancel} className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-bold transition-colors cursor-pointer">Cancel</button>
        <button type="submit" disabled={submitting || uploadingAny} className={`${MAIN_BUTTON} px-8 py-3 rounded-xl text-sm shadow-sm flex items-center gap-2`}>
          {submitting ? '💫 Saving...' : uploadingAny ? 'Uploading the picture...' : <><CheckCircle2 className="w-4 h-4" /> {isNew ? 'Publish Blog Post' : 'Update Blog Post'}</>}
        </button>
      </div>
    </form>
  );
}
