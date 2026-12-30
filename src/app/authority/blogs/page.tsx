'use client';

import dynamic from 'next/dynamic';
import BlogAdmin from '@/components/blog/BlogAdmin';
import { blogStore } from './blog-store';

const TiptapEditor = dynamic(() => import('./TiptapEditor'), { ssr: false, loading: () => <p>Loading the editor...</p> });

export default function BlogsPage() {
  return (
    <BlogAdmin
      store={blogStore}
      Editor={TiptapEditor}
      listLabels={{ keyTakeaways: 'Key takeaways', popularSearches: 'Popular searches' }}
    />
  );
}
