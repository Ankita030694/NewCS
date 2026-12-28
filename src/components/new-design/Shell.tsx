'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, type CSSProperties } from 'react';
import { ADDRESS, DISCLAIMER, FOOTER_COMPANY, FOOTER_SERVICES } from './content';
import Pic, { type PicName } from './Pic';
import ProblemLinks from './ProblemLinks';
import { BASE, HOME_HREF, NAV, plainPath } from './site';
import { WhatsAppButton } from './ui';

const SOCIAL = [
  { label: 'LinkedIn', icon: faLinkedin, href: 'https://www.linkedin.com/company/credsettle/' },
  { label: 'Facebook', icon: faFacebook, href: 'https://www.facebook.com/people/CredSettle/61572589389799/' },
  { label: 'Instagram', icon: faInstagram, href: 'https://www.instagram.com/credsettle/' },
];

/** The page being shown, such as "/" or "/services". */
const usePagePath = () => plainPath(usePathname() || '/');

const PREVIEWED = ['/services', '/resources', '/about', '/contact'];
const inPreview = (href: string) => (PREVIEWED.includes(href) ? `${BASE}${href}` : href);

function Logo() {
  return <img src="/images/new-design/credsettle-logo.png" alt="CredSettle" width={124} height={38} />;
}

function NavLinks({ pathname }: { pathname: string }) {
  return NAV.map((n) => (
    <Link key={n.href} href={n.href} aria-current={pathname === plainPath(n.href) ? 'page' : undefined}>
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
          <Link href={HOME_HREF} aria-label="CredSettle home">
            <Logo />
          </Link>
          <MenuButton label="Close menu" onClick={close} />
        </div>
        <nav aria-label="Mobile">
          {NAV.map((n, i) => (
            <Link key={n.href} href={n.href} aria-current={pathname === plainPath(n.href) ? 'page' : undefined} style={{ '--n': i } as CSSProperties}>
              <Pic name={MENU_PICS[i]} />
              {n.label}
              <svg className="menu-arrow" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </nav>
        <div className="menu-end">
          <Link href={`${HOME_HREF}#assess`} className="btn">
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

export function Header() {
  const pathname = usePagePath();
  return (
    <header className="head">
      <div className="wrap">
        <Link href={HOME_HREF} aria-label="CredSettle home" className="logo">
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

export function Footer() {
  const pathname = usePagePath();
  const links = (list: { label: string; href: string }[]) => (
    <div className="link-grid">
      {list.map((l) => (
        <Link key={l.href} href={inPreview(l.href)}>
          {l.label}
        </Link>
      ))}
    </div>
  );
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div>
            <Logo />
            <p>
              Settle your loans and credit card debt easily with CredSettle. Get debt relief, loan waivers &amp; protection from harassment by
              recovery agents in India.
            </p>
          </div>
          <div>
            <p>{ADDRESS}</p>
            <Link href="/terms-and-conditions" className="legal">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy-policy" className="legal">Privacy Policy</Link>
          </div>
        </div>
        <div className="foot-lists">
          <div>
            <h3>All pages and tools</h3>
            {links(FOOTER_COMPANY)}
          </div>
          <div>
            <h3>All services</h3>
            {links(FOOTER_SERVICES)}
          </div>
          <div>
            <h3>Follow CredSettle</h3>
            <div className="social">
              {SOCIAL.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="nofollow noopener noreferrer">
                  <FontAwesomeIcon icon={s.icon} />
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        {(pathname === '/' || pathname === '/about') && (
          <p className="disclaimer">
            <strong>Disclaimer:</strong> {DISCLAIMER}
          </p>
        )}
        <p className="copyright">© 2020 CredSettle</p>
      </div>
    </footer>
  );
}
