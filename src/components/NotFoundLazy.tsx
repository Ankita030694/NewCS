'use client';

import dynamic from 'next/dynamic';

// Loaded only when a 404 is actually shown. Still rendered on the server for that response.
const NotFoundView = dynamic(() => import('./NotFoundView'));

export default function NotFoundLazy() {
  return <NotFoundView />;
}
