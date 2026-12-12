import type { Home } from '@/payload-types'

import { v } from '../_lib/v'
import { SectionHead } from './SectionHead'

const pad = (n: number) => String(n).padStart(2, '0')

/* Engagement models: a card for each way to work together. Off the page
   until the admin has at least one. */
export function Engagements({ engagements: e }: { engagements?: Home['engagements'] | null }) {
  const items = e?.items ?? []
  if (!e?.heading || !items.length) return null
  return (
    <section className="engagements rm-spruce" id="engagements" aria-labelledby="engagements-h">
      <div className="wrap">
        <SectionHead id="engagements-h" eyebrow={e.eyebrow} heading={e.heading} intro={e.intro} />
        <ol className="engs" role="list">
          {items.map((m, i) => (
            <li className="eng" data-reveal="" style={v({ '--i': i })} key={m.id ?? i}>
              <span className="eng-top">
                <span className="eng-num">{pad(i + 1)}</span>
                {m.duration ? <span className="eng-dur">{m.duration}</span> : null}
              </span>
              <h3 className="eng-name">{m.name}</h3>
              <p className="eng-text">{m.text}</p>
              {m.deliverables ? <p className="eng-del">{m.deliverables}</p> : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
