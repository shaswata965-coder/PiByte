import type { Home } from '@/payload-types'

import { v } from '../_lib/v'
import { IconFor } from './icons'
import { SectionHead } from './SectionHead'

/* What we do: a card per service, its drawing on top, rising in one after
   another. The names are also the choices in the contact form. */
export function Services({ services: s }: { services: Home['services'] }) {
  const items = s.items ?? []
  if (!items.length) return null
  return (
    <section className="services rm-graphite" id="services" aria-labelledby="services-h">
      <div className="wrap">
        <SectionHead id="services-h" eyebrow={s.eyebrow} heading={s.heading} intro={s.intro} />
        <ul className="cards" role="list">
          {items.map((it, i) => (
            <li className="card" data-reveal="" style={v({ '--i': i })} key={it.id ?? i}>
              <IconFor name={it.icon} className="card-icon" />
              <h3 className="card-name">{it.name}</h3>
              <p className="card-text">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
