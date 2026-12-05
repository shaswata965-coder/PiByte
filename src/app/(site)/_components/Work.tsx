import type { Home } from '@/payload-types'

import { v } from '../_lib/v'
import { Glyph } from './Glyph'
import { SectionHead } from './SectionHead'
import { SplitWords } from './SplitWords'

/* Selected work: a card per engagement, its figures counting up as it
   arrives, then a client's words in the large serif. The clients, people
   and figures are placeholders until real ones may be named. */
export function Work({ work: w }: { work?: Home['work'] | null }) {
  const cases = w?.cases ?? []
  if (!w?.heading || !cases.length) return null
  const q = w.quote
  return (
    <section className="work rm-petrol" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <SectionHead id="work-h" eyebrow={w.eyebrow} heading={w.heading} intro={w.intro} />
        <ul className="cases" role="list">
          {cases.map((c, i) => (
            <li className="cs" data-reveal="" style={v({ '--i': i })} key={c.id ?? i}>
              <p className="cs-top">
                <span className="cs-client">
                  <Glyph name={c.client} />
                  {c.client}
                </span>
                <span className="cs-ind">{c.industry}</span>
              </p>
              <h3 className="cs-title">{c.title}</h3>
              <p className="cs-sum">{c.summary}</p>
              <dl className="cs-figs">
                {(c.metrics ?? []).map((m, k) => (
                  <div key={m.id ?? k}>
                    <dt>{m.label}</dt>
                    <dd data-count={m.value}>{m.value}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        {q?.text ? (
          <figure className="wq">
            <blockquote className="t-quote wq-text" data-at="">
              <SplitWords text={`“${q.text}”`} />
            </blockquote>
            <figcaption className="wq-by" data-at-fade="">
              <b>{q.name}</b>
              <span>{q.role}</span>
            </figcaption>
          </figure>
        ) : null}
      </div>
    </section>
  )
}
