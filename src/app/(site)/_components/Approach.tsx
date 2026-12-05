import type { Home } from '@/payload-types'

import { v } from '../_lib/v'
import { MARK_PATH } from './Mark'
import { MotionButton } from './MotionButton'
import { SectionHead } from './SectionHead'

const pad = (n: number) => String(n).padStart(2, '0')
const r1 = (n: number) => Math.round(n * 10) / 10

/* The lifecycle as a ring: a node per step, a light going round it, and
   each step lighting as the light reaches it, here and in the list beside
   it (styles/sections.css). Two seconds a step. */
function Loop({ names }: { names: string[] }) {
  const n = names.length
  const C = 200
  const R = 150
  const at = (i: number, r: number) => {
    const a = ((-90 + (i * 360) / n) * Math.PI) / 180
    return [C + r * Math.cos(a), C + r * Math.sin(a)] as const
  }
  /* The light's tail: the last 34 degrees of ring behind it. */
  const tail = ((-90 - 34) * Math.PI) / 180
  return (
    <svg className="ap-ring" viewBox="-80 -10 560 420" aria-hidden="true">
      <circle className="ap-track" cx={C} cy={C} r={R} />
      <circle className="ap-inner" cx={C} cy={C} r={R - 34} />
      <g className="ap-orbit">
        <path className="ap-tail" d={`M${r1(C + R * Math.cos(tail))} ${r1(C + R * Math.sin(tail))}A${R} ${R} 0 0 1 ${C} ${C - R}`} />
        <circle className="ap-halo" cx={C} cy={C - R} r="15" />
        <circle className="ap-dot" cx={C} cy={C - R} r="6.5" />
      </g>
      {names.map((name, i) => {
        const [x, y] = at(i, R)
        const [lx, ly] = at(i, R + 26)
        const dx = lx - C
        const anchor = Math.abs(dx) < 8 ? 'middle' : dx > 0 ? 'start' : 'end'
        return (
          <g className="ap-node" style={v({ '--i': i })} key={i}>
            <circle cx={r1(x)} cy={r1(y)} r="9" />
            <text x={r1(lx)} y={r1(ly + 4)} textAnchor={anchor}>
              {pad(i + 1)} {name}
            </text>
          </g>
        )
      })}
      <g className="ap-core">
        <path transform={`translate(${C - 26} ${C - 44}) scale(2.2)`} d={MARK_PATH} />
        <text x={C} y={C + 30} textAnchor="middle">
          every release
        </text>
        <text x={C} y={C + 48} textAnchor="middle">
          re-evaluated
        </text>
      </g>
    </svg>
  )
}

/* How we work: the lifecycle loop and its steps, the toolkit, and the four
   ways an engagement starts. */
export function Approach({ approach: a }: { approach?: Home['approach'] | null }) {
  if (!a?.heading) return null
  const steps = a.steps ?? []
  const toolkit = a.toolkit ?? []
  const engagements = a.engagements ?? []
  return (
    <section className="approach rm-spruce" id="approach" aria-labelledby="approach-h" style={v({ '--n': steps.length || 1 })}>
      <div className="wrap">
        <SectionHead id="approach-h" eyebrow={a.eyebrow} heading={a.heading} intro={a.intro} />

        {steps.length ? (
          <div className="ap-loop">
            <div className="ap-ring-wrap" data-icon-fade="">
              <Loop names={steps.map((s) => s.name)} />
            </div>
            <ol className="ap-steps" role="list">
              {steps.map((s, i) => (
                <li className="ap-step" data-reveal="" style={v({ '--i': i })} key={s.id ?? i}>
                  <span className="ap-num">{pad(i + 1)}</span>
                  <b className="ap-name">{s.name}</b>
                  <span className="ap-text">{s.text}</span>
                </li>
              ))}
            </ol>
          </div>
        ) : null}

        {toolkit.length ? (
          <div className="ap-kit">
            <h3 className="sub-h">{a.toolkitHeading}</h3>
            <ul className="kit" role="list" data-reveal="">
              {toolkit.map((t, i) => (
                <li style={v({ '--i': i })} key={t.id ?? i}>
                  {t.name}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {engagements.length ? (
          <div className="ap-eng">
            <h3 className="sub-h">{a.engagementsHeading}</h3>
            <ol className="engs" role="list">
              {engagements.map((e, i) => (
                <li className="eng" data-reveal="" style={v({ '--i': i })} key={e.id ?? i}>
                  <span className="eng-top">
                    <span className="eng-num">{pad(i + 1)}</span>
                    <span className="eng-dur">{e.duration}</span>
                  </span>
                  <h4 className="eng-name">{e.name}</h4>
                  <p className="eng-text">{e.text}</p>
                  <p className="eng-del">{e.deliverables}</p>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </div>
      <MotionButton />
    </section>
  )
}
