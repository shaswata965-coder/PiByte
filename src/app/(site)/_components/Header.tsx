import type { Product, Site } from '@/payload-types'

import { Mark } from './Mark'

/* The page's own sections, after the Capabilities menu. The header has
   room for the ones marked `nav`; the drawer and the footer list them all. */
export const SECTIONS = [
  { href: '#about', label: 'Why PiByte', nav: false },
  { href: '#approach', label: 'Approach', nav: true },
  { href: '#industries', label: 'Industries', nav: true },
  { href: '#work', label: 'Work', nav: true },
  { href: '#research', label: 'Research', nav: true },
  { href: '#team', label: 'Team', nav: true },
  { href: '#contact', label: 'Contact', nav: true },
]

export function Header({ products, site }: { products: Product[]; site: Site }) {
  return (
    <div className="hdr-wrap" id="hdr">
      <header className="hdr">
        <div className="hdr-left">
          <a className="brand" href="#top" aria-label="PiByte, back to top">
            <Mark />
            <span className="wordmark">pibyte</span>
          </a>
          <a className="btn btn-solid btn-sm hdr-cta-m" href="#contact">
            {site.headerCta}
          </a>
        </div>

        <nav className="hdr-nav" aria-label="Main">
          <button className="nav-btn" type="button" popoverTarget="pop-products">
            Capabilities
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M3 4.5 6 7.5 9 4.5" />
            </svg>
          </button>
          <div className="pop" id="pop-products" popover="auto">
            <ul className="pop-list" role="list">
              {products.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.slug}`}>
                    <b>{p.title}</b>
                    <span>{p.navBlurb}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {SECTIONS.filter((s) => s.nav).map((s) => (
            <a className="nav-link" href={s.href} key={s.href}>
              {s.label}
            </a>
          ))}
        </nav>

        <div className="hdr-right">
          <button className="icon-btn" id="themeBtn" type="button" aria-label="Dark theme" aria-pressed="false">
            <svg className="i-moon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1z" />
            </svg>
            <svg className="i-sun" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
            </svg>
          </button>
          <a className="btn btn-solid btn-sm hdr-cta" href="#contact">
            {site.headerCta}
          </a>
          <button className="icon-btn hdr-menu" type="button" popoverTarget="drawer" aria-label="Menu">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </header>

      <div className="drawer" id="drawer" popover="auto">
        <nav aria-label="Menu">
          <p className="drawer-h">Capabilities</p>
          <ul role="list">
            {products.map((p) => (
              <li key={p.id}>
                <a href={`#${p.slug}`}>{p.title}</a>
              </li>
            ))}
          </ul>
          <p className="drawer-h">PiByte</p>
          <ul role="list">
            {SECTIONS.map((s) => (
              <li key={s.href}>
                <a href={s.href}>{s.label}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn-solid" href="#contact">
            {site.menuCta}
          </a>
        </nav>
      </div>
    </div>
  )
}
