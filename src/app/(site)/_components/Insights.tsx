import type { Home } from '@/payload-types'

import { v } from '../_lib/v'
import { SplitWords } from './SplitWords'

const pad = (n: number) => String(n).padStart(2, '0')

/* After the applied-research card: the areas the research goes deep in,
   numbered, each drawing its rule as it arrives; then notes from the lab,
   linked only when a note has an address. */
export function Insights({ insights: d }: { insights?: Home['insights'] | null }) {
  const areas = d?.areas ?? []
  const notes = d?.notes ?? []
  if (!d || (!areas.length && !notes.length)) return null
  return (
    <>
      {areas.length ? (
        <section className="areas-sec rm-lichen" id="areas" aria-labelledby="areas-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="areas-h" className="t-h2" data-at="">
                <SplitWords text={d.areasHeading} />
              </h2>
            </div>
            <ol className="areas" role="list">
              {areas.map((a, i) => (
                <li className="area" data-reveal="" style={v({ '--i': i })} key={a.id ?? i}>
                  <span className="area-num">{pad(i + 1)}</span>
                  <h3 className="area-name">{a.name}</h3>
                  <p className="area-text">{a.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}
      {notes.length ? (
        <section className="notes-sec rm-lichen" id="notes" aria-labelledby="notes-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="notes-h" className="t-h2" data-at="">
                <SplitWords text={d.notesHeading} />
              </h2>
            </div>
            <ul className="notes" role="list">
              {notes.map((n, i) => {
                const body = (
                  <>
                    <span className="note-tag">{n.tag}</span>
                    <h3 className="note-title">{n.title}</h3>
                    <p className="note-sum">{n.summary}</p>
                    <p className="note-meta">
                      {n.date} · {n.readTime} read
                      {n.href ? (
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M5 12h13M13 7l5 5-5 5" />
                        </svg>
                      ) : null}
                    </p>
                  </>
                )
                return (
                  <li data-reveal="" style={v({ '--i': i })} key={n.id ?? i}>
                    {n.href ? (
                      <a className="note note-link" href={n.href}>
                        {body}
                      </a>
                    ) : (
                      <article className="note">{body}</article>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  )
}
