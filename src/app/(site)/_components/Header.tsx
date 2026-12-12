import type { Site } from '@/payload-types'

import { to } from '../_lib/links'
import { Mark } from './Mark'

/* The floating header: the logo, the links from Site settings, the theme
   switch and the call to action. On a phone the links move into a menu.
   `onHome` is false on the legal pages, where the links lead back to the
   home page's sections. */
export function Header({ site, onHome = true }: { site: Site; onHome?: boolean }) {
  const nav = site.nav ?? []
  const cta = to(site.ctaHref, onHome)
  return (
    <div className="hdr-wrap" id="hdr">
      <header className="hdr">
        <div className="hdr-left">
          <a className="brand" href={onHome ? '#top' : '/'} aria-label={`${site.seo.siteName}, ${onHome ? 'back to top' : 'home'}`}>
            <Mark />
            <span className="wordmark">pibyte</span>
          </a>
          <a className="btn btn-solid btn-sm hdr-cta-m" href={cta}>
            {site.headerCta}
          </a>
        </div>

        <nav className="hdr-nav" aria-label="Main">
          {nav.map((l) => (
            <a className="nav-link" href={to(l.href, onHome)} key={l.id ?? l.href}>
              {l.label}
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
          <a className="btn btn-solid btn-sm hdr-cta" href={cta}>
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
          <ul role="list">
            {nav.map((l) => (
              <li key={l.id ?? l.href}>
                <a href={to(l.href, onHome)}>{l.label}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn-solid" href={cta}>
            {site.menuCta}
          </a>
        </nav>
      </div>
    </div>
  )
}
