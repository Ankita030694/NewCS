'use client';

import { useEffect, useRef, useState } from 'react';

/** Our YouTube Shorts (youtube.com/@CredSettle/shorts). `id` is the last part of the video link. */
const SHORTS: { id: string; title: string }[] = [
  { id: 'J0bVN2eOjkU', title: 'Recovery agent came to the office. Is it allowed?' },
  { id: '1dB0HovbfHY', title: 'Agent crossed the limit. Know your rights' },
  { id: 'Kf_NhEDS6vU', title: 'Loan settlement kaise karein?' },
  { id: 'NSEK5HBcQgI', title: 'How the loan settlement process works' },
  { id: '19qyba2ckGw', title: 'Settle your loan and stop harassment' },
];

/** Only the picture loads with the page; YouTube's player loads on tap. One video plays at a time. */
export default function Shorts() {
  const [playing, setPlaying] = useState<string | null>(null);
  const player = useRef<HTMLIFrameElement>(null);

  // The tapped button is gone, so keyboard users continue in the player
  useEffect(() => {
    if (playing) player.current?.focus({ preventScroll: true });
  }, [playing]);

  return (
    <ul className="shorts">
      {SHORTS.map(({ id, title }) => {
        const picture = <img src={`https://i.ytimg.com/vi_webp/${id}/oardefault.webp`} alt="" width={720} height={1280} loading="lazy" />;
        return (
          <li key={id}>
            {playing === id ? (
              <>
                <span className="short-pic">
                  {picture}
                  <iframe
                    ref={player}
                    src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
                    title={title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </span>
                <span className="short-title">{title}</span>
              </>
            ) : (
              <button type="button" aria-label={`Play video: ${title}`} onClick={() => setPlaying(id)}>
                <span className="short-pic">
                  {picture}
                  <svg className="short-play" viewBox="0 0 56 56" aria-hidden="true">
                    <circle cx="28" cy="28" r="28" />
                    <path d="M22 17l18 11-18 11z" />
                  </svg>
                </span>
                <span className="short-title">{title}</span>
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
