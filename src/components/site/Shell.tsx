'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ADDRESS, DISCLAIMER, FOOTER_COMPANY, FOOTER_SERVICES } from './content';
import { Logo } from './Header';

const SOCIAL = [
  { label: 'LinkedIn', icon: faLinkedin, href: 'https://www.linkedin.com/company/credsettle/' },
  { label: 'Facebook', icon: faFacebook, href: 'https://www.facebook.com/people/CredSettle/61572589389799/' },
  { label: 'Instagram', icon: faInstagram, href: 'https://www.instagram.com/credsettle/' },
];

export function Footer() {
  const pathname = usePathname();
  const links = (list: { label: string; href: string }[]) => (
    <div className="link-grid">
      {list.map((l) => (
        <Link key={l.href} href={l.href}>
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
