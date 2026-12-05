import type { Home } from '@/payload-types'

import { v } from '../_lib/v'
import { SplitWords } from './SplitWords'

/* One layer of the stack: a slab seen from above at an angle, with a grid
   on its face, the way a tensor's layers are drawn. */
function Layer({ y, k }: { y: number; k: number }) {
  const g = (t: number) => {
    const a = 44 * t
    const b = 14 * t
    return `M${46 + a} ${y - b}l44 14M${46 + a} ${y + b}l44 -14`
  }
  return (
    <g className={`ab-c ab-c${k}`}>
      <path className="ab-side" d={`M46 ${y}v12l44 14l44 -14v-12`} />
      <path className="ab-top" d={`M46 ${y}l44 -14l44 14l-44 14z`} />
      <path className="ab-grid" d={g(1 / 3) + g(2 / 3)} />
    </g>
  )
}

/* "Why PiByte": a stack of model layers with the π growing out of it, the
   statement in huge serif rising out of a mask, the thesis lighting up
   word by word as you read down it, and four figures counting up. */
export function About({ about }: { about: Home['about'] }) {
  const stats = about.stats ?? []
  return (
    <section className="about rm-lichen" id="about" aria-labelledby="about-h">
      <div className="wrap about-inner">
        <div className="about-icon" data-icon-fade="" aria-hidden="true">
          <svg viewBox="0 0 180 180">
            <Layer y={134} k={1} />
            <Layer y={113} k={2} />
            <Layer y={92} k={3} />
            <path className="ab-tree" d="M62 42h56M80 42v42M100 42v34c0 6 3 8.5 8.5 8.5" />
            <g className="ab-leaves"><circle className="ab-leaf" style={v({ '--k': '0' })} cx="62" cy="42" r="4.4" /><circle className="ab-leaf" style={v({ '--k': '1' })} cx="118" cy="42" r="4.4" /><circle className="ab-leaf" style={v({ '--k': '2' })} cx="80" cy="84" r="4.4" /><circle className="ab-leaf" style={v({ '--k': '3' })} cx="108.5" cy="84.5" r="4.4" /></g>
          </svg>
        </div>
        <h2 id="about-h" className="t-giant" data-at="crop">
          <SplitWords text={about.heading} crop />
        </h2>
        <p className="t-lead about-text" data-at="" data-lit="">
          <SplitWords text={about.thesis} />
        </p>
        {stats.length ? (
          <dl className="stats">
            {stats.map((s, i) => (
              <div className="stat" data-reveal="" style={v({ '--i': i })} key={s.id ?? i}>
                <dt>{s.label}</dt>
                <dd data-count={s.value}>{s.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <p className="t-small about-fine">{about.finePrint}</p>
      </div>
    </section>
  )
}
