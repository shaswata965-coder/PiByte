import type { Home } from '@/payload-types'

import { v } from '../_lib/v'
import { IconFor } from './icons'
import { SectionHead } from './SectionHead'

const pad = (n: number) => String(n).padStart(2, '0')
const r1 = (n: number) => Math.round(n * 10) / 10

/* How far out each reason sits on the chart: all of them strong, none the
   same, so the shape reads as a profile rather than a plain polygon. */
const REACH = [0.93, 0.84, 0.97, 0.87, 0.91, 0.82, 0.95, 0.88]

/* A radar chart with an axis per reason, numbered as in the list, and the
   gold shape reaching far along every one of them. It draws itself in as it
   arrives; pointing at a reason lights its axis (styles/sections.css).
   Decorative: the list says the same in words. */
function Radar({ n }: { n: number }) {
  const C = 200
  const R = 150
  const at = (i: number, r: number) => {
    const a = ((-90 + (i * 360) / n) * Math.PI) / 180
    return [r1(C + r * Math.cos(a)), r1(C + r * Math.sin(a))] as const
  }
  const ring = (k: number) =>
    Array.from({ length: n }, (_, i) => at(i, R * k).join(' ')).join(' ')
  const shape = Array.from({ length: n }, (_, i) => at(i, R * REACH[i % REACH.length]))
  return (
    <svg className="wr" viewBox="-40 -30 480 460" aria-hidden="true">
      {[0.25, 0.5, 0.75, 1].map((k) => (
        <polygon className={k === 1 ? 'wr-ring wr-rim' : 'wr-ring'} points={ring(k)} key={k} />
      ))}
      {Array.from({ length: n }, (_, i) => {
        const [x, y] = at(i, R)
        const [lx, ly] = at(i, R + 28)
        const dx = lx - C
        const anchor = Math.abs(dx) < 8 ? 'middle' : dx > 0 ? 'start' : 'end'
        return (
          <g className={`wr-ax wr-ax-${i + 1}`} style={v({ '--i': i })} key={i}>
            <line x1={C} y1={C} x2={x} y2={y} />
            <text x={lx} y={r1(ly + 6)} textAnchor={anchor}>
              {pad(i + 1)}
            </text>
          </g>
        )
      })}
      <g className="wr-shape">
        <polygon points={shape.map((p) => p.join(' ')).join(' ')} />
        {shape.map(([x, y], i) => (
          <circle className={`wr-pt wr-pt-${i + 1}`} style={v({ '--i': i })} cx={x} cy={y} r="7" key={i} />
        ))}
      </g>
      <circle className="wr-hub" cx={C} cy={C} r="5" />
    </svg>
  )
}

/* Why choose us: the headline on the left, staying in view with the chart
   under it, while the numbered reasons pass on the right, each with its
   drawing and drawing its rule across as it arrives. */
export function Why({ why: w }: { why: Home['why'] }) {
  const items = w.items ?? []
  if (!items.length) return null
  return (
    <section className="why rm-ivory" id="why" aria-labelledby="why-h">
      <div className="wrap why-inner">
        <div className="why-aside">
          <SectionHead id="why-h" eyebrow={w.eyebrow} heading={w.heading} intro={w.intro} />
          {items.length >= 3 ? (
            <div className="why-radar" data-icon-fade="">
              <Radar n={items.length} />
            </div>
          ) : null}
        </div>
        <ol className="reasons" role="list">
          {items.map((r, i) => (
            <li className={r.icon ? 'reason has-icon' : 'reason'} data-reveal="" style={v({ '--i': i })} key={r.id ?? i}>
              <span className="reason-num">{pad(i + 1)}</span>
              <IconFor name={r.icon} className="reason-icon" />
              <h3 className="reason-name">{r.name}</h3>
              <p className="reason-text">{r.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
