import type { Home } from '@/payload-types'

import { v } from '../_lib/v'
import { SplitWords } from './SplitWords'

/* The applied-research card: its name beside a small network whose nodes
   light in turn, the way a signal passes through the layers of a model. */
function Bubble() {
  const nodes = [
    [48, 60, 0],
    [48, 100, 0],
    [80, 44, 1],
    [80, 80, 1],
    [80, 116, 1],
    [112, 62, 2],
    [112, 98, 2],
  ] as const
  const edges: string[] = []
  for (const [x1, y1, l1] of nodes)
    for (const [x2, y2, l2] of nodes) if (l2 === l1 + 1) edges.push(`M${x1} ${y1}L${x2} ${y2}`)
  return (
    <span className="bubble" aria-hidden="true">
      <svg viewBox="0 0 160 160">
        <circle className="bub-bg" cx="80" cy="80" r="80" />
        <path className="bub-edge" d={edges.join('')} />
        {nodes.map(([x, y, l], i) => (
          <circle
            className={i === 3 ? 'bub-node bub-gold' : 'bub-node'}
            style={{ animationDelay: `${l * 0.45 + (i % 2) * 0.12}s` }}
            cx={x}
            cy={y}
            r="8"
            key={i}
          />
        ))}
      </svg>
    </span>
  )
}

/* Research: the word in large italic serif beside a small network whose
   nodes light in turn, the headline, and the research areas as tags. */
export function Research({ research: r }: { research: Home['research'] }) {
  const areas = r.areas ?? []
  return (
    <section className="research rm-ivory" id="research" aria-labelledby="research-h">
      <div className="wrap">
        <div className="research-card rm-parchment" data-reveal="">
          <div className="research-head" data-at-fade="">
            <p className="research-wm">{r.label}</p>
            <Bubble />
          </div>
          <h2 className="t-quote research-sub" id="research-h" data-at="">
            <SplitWords text={r.heading} />
          </h2>
          {areas.length ? (
            <ul className="research-areas" role="list" data-reveal="">
              {areas.map((a, i) => (
                <li style={v({ '--i': i })} key={a.id ?? i}>
                  {a.name}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  )
}
