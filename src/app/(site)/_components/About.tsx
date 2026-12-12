import type { Home } from '@/payload-types'

import { MarkShapes } from './Logo'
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

/* About: a stack of model layers with the mark settling over it, the heading
   in huge serif rising out of a mask, and the paragraph lighting up word by
   word as you read down it. */
export function About({ about }: { about: Home['about'] }) {
  return (
    <section className="about rm-ivory" id="about" aria-labelledby="about-h">
      <div className="wrap about-inner">
        <div className="about-icon" data-icon-fade="" aria-hidden="true">
          <svg viewBox="0 0 180 180">
            <Layer y={134} k={1} />
            <Layer y={113} k={2} />
            <Layer y={92} k={3} />
            <g className="ab-mark">
              <g transform="translate(48.7 12.4) scale(0.067)">
                <MarkShapes weight={2.4} />
              </g>
            </g>
          </svg>
        </div>
        {about.eyebrow ? (
          <p className="eyebrow-serif about-eyebrow" data-at-fade="">
            {about.eyebrow}
          </p>
        ) : null}
        <h2 id="about-h" className="t-giant" data-at="crop">
          <SplitWords text={about.heading} crop />
        </h2>
        <p className="t-lead about-text" data-at="" data-lit="">
          <SplitWords text={about.text} />
        </p>
      </div>
    </section>
  )
}
