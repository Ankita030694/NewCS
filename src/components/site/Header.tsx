'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, type CSSProperties } from 'react';
import Pic, { type PicName } from './Pic';
import ProblemLinks from './ProblemLinks';
import { NAV } from './site';
import { WhatsAppButton } from './ui';
import './header.css';

export function Logo() {
  return <img src="/images/site/credsettle-logo.png" alt="CredSettle" width={124} height={38} />;
}

function NavLinks({ pathname }: { pathname: string }) {
  return NAV.map((n) => (
    <Link prefetch={false} key={n.href} href={n.href} aria-current={pathname === n.href ? 'page' : undefined}>
      {n.label}
    </Link>
  ));
}

const MENU_PICS: PicName[] = ['home', 'wallet', 'file', 'shield', 'talk']; // same order as NAV

function MenuButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className="menu-btn" aria-label={label} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 6h18" />
        <path d="M9 12h12" />
        <path d="M3 18h18" />
      </svg>
    </button>
  );
}

/**
 * Phone menu: a light screen that grows out of the round button while its lines turn into a cross.
 * A dialog, so it sits above everything and Escape or Back closes it.
 */
function PhoneMenu({ pathname }: { pathname: string }) {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  useEffect(close, [pathname]);
  useEffect(() => {
    // the wide header has its own links, so do not leave the menu open behind it
    const wide = window.matchMedia('(min-width: 1061px)');
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);

  return (
    <>
      <MenuButton label="Open menu" onClick={() => menu.current?.showModal()} />
      <dialog ref={menu} className="menu-screen" aria-label="Menu" onClick={(e) => (e.target as Element).closest('a') && close()}>
        <div className="menu-top">
          <Link prefetch={false} href="/" aria-label="CredSettle home">
            <Logo />
          </Link>
          <MenuButton label="Close menu" onClick={close} />
        </div>
        <nav aria-label="Mobile">
          {NAV.map((n, i) => (
            <Link prefetch={false} key={n.href} href={n.href} aria-current={pathname === n.href ? 'page' : undefined} style={{ '--n': i } as CSSProperties}>
              <Pic name={MENU_PICS[i]} />
              {n.label}
              <svg className="menu-arrow" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </nav>
        <div className="menu-end">
          <Link prefetch={false} href="/#assess" className="btn">
            Check your eligibility
          </Link>
          <WhatsAppButton />
        </div>
      </dialog>
    </>
  );
}

/** Computers only; on phones the same question is at the top of Home. */
function ProblemBar() {
  return (
    <div className="ask-bar">
      <div className="wrap">
        <p>What is troubling you?</p>
        <nav aria-label="Choose your problem">
          <ProblemLinks />
        </nav>
      </div>
    </div>
  );
}

/** The header of every page. */
export default function Header() {
  const pathname = usePathname();
  return (
    <header className="head">
      <div className="wrap">
        <Link prefetch={false} href="/" aria-label="CredSettle home" className="logo">
          <Logo />
        </Link>
        <nav className="nav-wide" aria-label="Main">
          <NavLinks pathname={pathname} />
        </nav>
        <WhatsAppButton className="head-wa" />
        <PhoneMenu pathname={pathname} />
      </div>
      <ProblemBar />
    </header>
  );
}
