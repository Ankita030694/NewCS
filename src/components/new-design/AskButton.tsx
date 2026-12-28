'use client';

import { askAbout } from './site';

/** Jumps to the form with the first question already answered. */
export default function AskButton({ issue, children }: { issue: number; children: string }) {
  return (
    <a href="#assess" className="btn" onClick={() => askAbout(issue)}>
      {children}
    </a>
  );
}
