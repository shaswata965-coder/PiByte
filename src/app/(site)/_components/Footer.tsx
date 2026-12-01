import type { Product, Site } from '@/payload-types'

import { SECTIONS } from './Header'
import { Mark } from './Mark'

export function Footer({ products, site }: { products: Product[]; site: Site }) {
  const { email, phone, location } = site.contact
  return (
    <footer className="foot rm-lichen">
      <div className="wrap">
        <div className="foot-top">
          <a className="brand" href="#top" aria-label="PiByte, back to top">
            <Mark />
            <span className="wordmark">pibyte</span>
          </a>
          <nav className="foot-cols" aria-label="Footer">
            <div>
              <h3>Capabilities</h3>
              <ul role="list">
                {products.map((p) => (
                  <li key={p.id}>
                    <a href={`#${p.slug}`}>{p.title}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Company</h3>
              <ul role="list">
                {SECTIONS.map((s) => (
                  <li key={s.href}>
                    <a href={s.href}>{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Reach us</h3>
              <ul role="list">
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
                {phone ? <li>{phone}</li> : null}
                <li>{location}</li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="foot-legal">
          <p>{site.footer.legal}</p>
          <p>{site.footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
