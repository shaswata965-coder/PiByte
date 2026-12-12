import type { Site } from '@/payload-types'

import { to } from '../_lib/links'
import { Mark } from './Mark'

/* The footer: the logo and its line, the links, then the copyright and the
   legal links. All of it from Site settings → Footer. */
export function Footer({ site, onHome = true }: { site: Site; onHome?: boolean }) {
  const { tagline, links, copyright, legalLinks } = site.footer
  return (
    <footer className="foot rm-lichen">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <a className="brand" href={onHome ? '#top' : '/'} aria-label={`${site.seo.siteName}, ${onHome ? 'back to top' : 'home'}`}>
              <Mark />
              <span className="wordmark">pibyte</span>
            </a>
            <p className="foot-tagline">{tagline}</p>
          </div>
          {links?.length ? (
            <nav aria-label="Footer">
              <ul className="foot-links" role="list">
                {links.map((l) => (
                  <li key={l.id ?? l.href}>
                    <a href={to(l.href, onHome)}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
        <div className="foot-legal">
          <p>{copyright}</p>
          {legalLinks?.length ? (
            <ul className="foot-legal-links" role="list">
              {legalLinks.map((l) => (
                <li key={l.id ?? l.href}>
                  <a href={to(l.href, onHome)}>{l.label}</a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
