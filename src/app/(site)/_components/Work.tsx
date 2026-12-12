import type { Home } from '@/payload-types'

import { v } from '../_lib/v'
import { IconFor } from './icons'
import { SectionHead } from './SectionHead'

/* Our work: a card per piece of work, with its drawing, rising in one
   after another. */
export function Work({ work: w }: { work: Home['work'] }) {
  const items = w.items ?? []
  if (!items.length) return null
  return (
    <section className="work rm-olive" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <SectionHead id="work-h" eyebrow={w.eyebrow} heading={w.heading} intro={w.intro} />
        <ul className="cards cards-work" role="list">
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
