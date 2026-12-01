import type { Home } from '@/payload-types'

import { v } from '../_lib/v'
import { SplitWords } from './SplitWords'

/* "Why PiByte": a stack of data with the π growing out of it, the
   statement in huge serif rising out of a mask, and the thesis lighting up
   word by word as you read down it. */
export function About({ about }: { about: Home['about'] }) {
  return (
    <section className="about rm-lichen" id="about" aria-labelledby="about-h">
      <div className="wrap about-inner">
        <div className="about-icon" data-icon-fade="" aria-hidden="true">
          <svg viewBox="0 0 180 180">
            <g className="ab-c ab-c1"><path className="ab-coin-side" d="M46 132v14c0 8 20 14 44 14s44-6 44-14v-14" /><ellipse className="ab-coin" cx="90" cy="132" rx="44" ry="14" /></g>
            <g className="ab-c ab-c2"><path className="ab-coin-side" d="M46 112v14c0 8 20 14 44 14s44-6 44-14v-14" /><ellipse className="ab-coin" cx="90" cy="112" rx="44" ry="14" /></g>
            <g className="ab-c ab-c3"><path className="ab-coin-side" d="M46 92v14c0 8 20 14 44 14s44-6 44-14V92" /><ellipse className="ab-coin" cx="90" cy="92" rx="44" ry="14" /></g>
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
        <p className="t-small about-fine">{about.finePrint}</p>
      </div>
    </section>
  )
}
