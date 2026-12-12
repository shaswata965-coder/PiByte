import type { Home } from '@/payload-types'

import { v } from '../_lib/v'
import { SectionHead } from './SectionHead'

const pad = (n: number) => String(n).padStart(2, '0')

/* Industries we serve: a tile per industry, its name in serif, rising in
   one after another. */
export function Industries({ industries: d }: { industries: Home['industries'] }) {
  const items = d.items ?? []
  if (!items.length) return null
  return (
    <section className="industries rm-oxblood" id="industries" aria-labelledby="industries-h">
      <div className="wrap">
        <SectionHead id="industries-h" eyebrow={d.eyebrow} heading={d.heading} intro={d.intro} />
        <ul className="tiles" role="list">
          {items.map((it, i) => (
            <li className="tile" data-reveal="" style={v({ '--i': i })} key={it.id ?? i}>
              <span className="tile-num" aria-hidden="true">
                {pad(i + 1)}
              </span>
              <span className="tile-name">{it.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
