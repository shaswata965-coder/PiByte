import type { Home } from '@/payload-types'

import { v } from '../_lib/v'
import { SectionHead } from './SectionHead'

const pad = (n: number) => String(n).padStart(2, '0')

/* Why choose us: the headline on the left, staying in view while the
   numbered reasons pass on the right, each drawing its rule across as it
   arrives. */
export function Why({ why: w }: { why: Home['why'] }) {
  const items = w.items ?? []
  if (!items.length) return null
  return (
    <section className="why rm-lichen" id="why" aria-labelledby="why-h">
      <div className="wrap why-inner">
        <SectionHead id="why-h" eyebrow={w.eyebrow} heading={w.heading} intro={w.intro} />
        <ol className="reasons" role="list">
          {items.map((r, i) => (
            <li className="reason" data-reveal="" style={v({ '--i': i })} key={r.id ?? i}>
              <span className="reason-num">{pad(i + 1)}</span>
              <h3 className="reason-name">{r.name}</h3>
              <p className="reason-text">{r.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
