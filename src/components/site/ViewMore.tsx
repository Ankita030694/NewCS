'use client';

import { askAbout, FIRST_QUESTION } from './site';

/** "View more" that takes the visitor to the first question of the form on this page. */
export default function ViewMore({ about, className }: { about: string; className?: string }) {
  return (
    <a href="#assess" className={className} aria-label={`View more: check your eligibility for ${about}`} onClick={() => askAbout(FIRST_QUESTION)}>
      View more
    </a>
  );
}
