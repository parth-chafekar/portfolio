import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { href: '#story', label: 'Story' },
  { href: '#artstation', label: 'ArtStation' },
  { href: '#awards', label: 'Competitions' },
  { href: '#pipeline', label: 'Pipeline' },
  { href: '#work', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          <span className="brand-name">{PROFILE.shortName}</span>
          <span className="brand-tag">/{PROFILE.handle}</span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={PROFILE.artstation}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-cta"
        >
          ArtStation <ArrowUpRight size={14} />
        </a>
      </div>

      <nav className="mobile-nav-strip" aria-label="Mobile Navigation">
        {NAV_ITEMS.map((item) => (
          <a key={item.href} href={item.href} className="nav-link">
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
