'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Pic, { type PicName } from './Pic';
import { ASK_EVENT, BASE, askAbout, plainPath } from './site';

/** `home` and `services` say which answer each problem picks in the form on that page. */
const PROBLEMS: { label: string; pic: PicName; home: number; services: number }[] = [
  { label: 'I cannot pay my loan', pic: 'wallet', home: 1, services: 1 },
  { label: 'My card bill is too high', pic: 'card', home: 1, services: 2 },
  { label: 'Agents are troubling me', pic: 'ring', home: 0, services: 0 },
];

/** The visitor taps their problem and lands on the form with it already answered. */
export default function ProblemLinks() {
  const page = plainPath(usePathname() || '/');
  const hasForm = page === '/' || page === '/services';
  return PROBLEMS.map((p) => {
    const inside = (
      <>
        <Pic name={p.pic} />
        {p.label}
      </>
    );
    return hasForm ? (
      <a key={p.label} href="#assess" onClick={() => askAbout(page === '/' ? p.home : p.services)}>
        {inside}
      </a>
    ) : (
      // no such form on this page, so leave the answer for the one on Services
      <Link key={p.label} href={`${BASE}/services#assess`} onClick={() => sessionStorage.setItem(ASK_EVENT, String(p.services))}>
        {inside}
      </Link>
    );
  });
}
