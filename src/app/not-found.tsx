import NotFoundLazy from '@/components/NotFoundLazy';

// Next.js embeds this component's output in the data of every page (it is the root not-found
// boundary). Keep it to this one small reference: the real screen is in
// src/components/NotFoundView.tsx. Rendering the navbar and footer here directly added about
// 12 KB to all ~3,600 pages.
export default function NotFound() {
  return <NotFoundLazy />;
}
