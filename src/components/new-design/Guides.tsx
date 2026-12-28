'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { BlogDocument } from '@/lib/blogs';
import { ensureBlogSlug } from '@/lib/slug';
import Pic, { type PicName } from './Pic';
import { CONTACT_HREF } from './site';

export interface Guide {
  id: string;
  title: string;
  date: string;
  slug: string;
  image: string;
}

const PAGE_SIZE = 9;
const FIRST_LOOK = 5;

const TOPICS: { pic: PicName; label: string }[] = [
  { pic: 'card', label: 'Credit card' },
  { pic: 'wallet', label: 'Personal loan' },
  { pic: 'bank', label: 'Bank' },
  { pic: 'gold', label: 'Gold loan' },
];

/** "2026-12-12" -> "12 December 2026"; anything else is shown as stored. */
function niceDate(date: string): string {
  const m = date.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return date;
  return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** Page numbers around the current page, with the first and last always there. */
function pageList(page: number, total: number): number[] {
  const near = [1, page - 1, page, page + 1, total].filter((n) => n >= 1 && n <= total);
  return [...new Set(near)].sort((a, b) => a - b);
}

export default function Guides({ first, firstTotalPages }: { first: Guide[]; firstTotalPages: number }) {
  const [topic, setTopic] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ guides: first, totalPages: firstTotalPages });
  const [status, setStatus] = useState<'ready' | 'loading' | 'failed'>('ready');
  const [showAll, setShowAll] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!topic && page === 1) {
      setData({ guides: first, totalPages: firstTotalPages });
      setStatus('ready');
      return;
    }
    const abort = new AbortController();
    setStatus('loading');
    const query = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
    if (topic) query.set('search', topic);
    fetch(`/api/blogs?${query}`, { signal: abort.signal })
      .then(async (r) => {
        const result = await r.json();
        if (!r.ok || !result.success) throw new Error(result.error);
        setData({
          guides: result.blogs.map((b: BlogDocument) => ({ id: b.id, title: b.title, date: b.date, slug: ensureBlogSlug(b.slug, b.title, b.id), image: b.image })),
          totalPages: result.pagination.totalPages,
        });
        setStatus('ready');
      })
      .catch(() => {
        if (!abort.signal.aborted) setStatus('failed');
      });
    return () => abort.abort();
  }, [topic, page, first, firstTotalPages, attempt]);

  const short = !showAll && !topic && page === 1 && data.guides.length > FIRST_LOOK;
  const shown = short ? data.guides.slice(0, FIRST_LOOK) : data.guides;

  return (
    <>
      <section className="hero-plain">
        <div className="wrap">
          <div className="stack">
            <h1>The Debt-Free Knowledge Hub by CredSettle</h1>
            <p className="lead">Insights, strategies, and legal guidance to help you master your finances and secure your future.</p>
            <div className="topics" role="group" aria-label="Choose a topic">
              {TOPICS.map((t) => {
                const on = topic === t.label;
                return (
                  <button
                    key={t.label}
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setTopic(on ? '' : t.label);
                      setPage(1);
                    }}
                  >
                    <Pic name={t.pic} />
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap stack">
          <h2 ref={heading}>Financial &amp; Legal Resolution Guides</h2>
          <p className="sr-only" role="status">
            {status === 'loading' ? 'Loading guides' : `${shown.length} guides shown`}
          </p>
          <div className="guides" aria-busy={status === 'loading'}>
            {shown.map((g) => (
              <Link key={g.id} href={`/resources/${g.slug}`} prefetch={false}>
                <Image src={g.image} alt="" width={208} height={117} sizes="208px" />
                <span>{g.title}</span>
                <span>{niceDate(g.date)}</span>
              </Link>
            ))}
          </div>
          {status === 'failed' && (
            <p className="lead" role="alert">
              The guides did not load.{' '}
              <button type="button" className="text-btn" onClick={() => setAttempt(attempt + 1)}>
                Try again
              </button>
            </p>
          )}
          {status === 'ready' && !shown.length && (
            <p className="lead">
              No guide on this topic yet. You can <Link href={CONTACT_HREF}>ask us directly</Link>.
            </p>
          )}
          {short && (
            <button type="button" className="btn-line" onClick={() => setShowAll(true)}>
              Show more guides
            </button>
          )}
          {!short && data.totalPages > 1 && (
            <nav className="pages" aria-label="Guide pages">
              {pageList(page, data.totalPages).map((n, i, all) => (
                <span key={n}>
                  {i > 0 && n - all[i - 1] > 1 && <span aria-hidden="true">…</span>}
                  <button
                    type="button"
                    aria-label={`Page ${n}`}
                    aria-current={n === page ? 'page' : undefined}
                    onClick={() => {
                      setShowAll(true);
                      setPage(n);
                      heading.current?.scrollIntoView();
                    }}
                  >
                    {n}
                  </button>
                </span>
              ))}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
