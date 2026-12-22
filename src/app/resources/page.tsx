import { Metadata } from 'next';
import ResourcesClient from './ResourcesClient';
import { getPaginatedBlogs, toBlogCard } from '@/lib/blogs';

// Cached for an hour as a safety net. Posts saved in the admin panel refresh this page
// straight away through /api/revalidate-blogs.
export const revalidate = 3600;


export const metadata: Metadata = {
  alternates: { canonical: 'https://www.credsettle.com/resources' },
};
export default async function ResourcesPage() {
  const { blogs, pagination } = await getPaginatedBlogs(1, 9);

  return (
    <ResourcesClient
      initialBlogs={blogs.map(toBlogCard)}
      initialPagination={pagination}
    />
  );
}


