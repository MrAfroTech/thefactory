import { useState } from 'react';
import { BUSINESS } from '../data/business';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/vip', label: 'VIP Sections' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/faq', label: 'FAQ' },
];

export default function SiteNav() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const [open, setOpen] = useState(false);

  return (
    <nav className="site-nav" aria-label="Primary">
      <div className="site-nav-inner">
        <a href="/" className="site-nav-brand" aria-label="Feature Fridays home">
          <span className="site-nav-brand-top">Feature</span>
          <span className="site-nav-brand-script">Fridays</span>
        </a>
        <button type="button" className="site-nav-toggle" aria-expanded={open} aria-controls="site-nav-actions" onClick={() => setOpen((v) => !v)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <div id="site-nav-actions" className={`site-nav-actions${open ? ' is-open' : ''}`}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className={`site-nav-btn${path === l.href ? ' is-active' : ''}`} aria-current={path === l.href ? 'page' : undefined}>
              {l.label}
            </a>
          ))}
          <a href={BUSINESS.smsHref} className="site-nav-btn">Text {BUSINESS.phoneDisplay}</a>
          <a href="/book" className={`site-nav-btn site-nav-btn-solid${path === '/book' ? ' is-active' : ''}`}>RSVP / Book VIP</a>
        </div>
      </div>
    </nav>
  );
}
