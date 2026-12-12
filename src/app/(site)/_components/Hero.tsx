import type { Home } from '@/payload-types'

import { MotionButton } from './MotionButton'
import { SplitWords } from './SplitWords'

/* The opener. Behind it a routing tree grows: enterprise questions stream
   in from the left, split at each rule and settle as an answer, a
   retrieval or a hand-off to a person (_lib/scenes.js, "tree"). */
export function Hero({ hero }: { hero: Home['hero'] }) {
  const buttons = hero.buttons ?? []
  return (
    <section className="ph ph-first rm-spruce" id="top" aria-labelledby="hero-h">
      <div className="ph-media">
        <canvas className="scene" data-scene="tree" aria-hidden="true"></canvas>
        <div className="ph-overlay ov-hero" aria-hidden="true"></div>
      </div>
      <div className="ph-inner wrap">
        <div className="ph-copy">
          {hero.eyebrow ? (
            <p className="eyebrow-serif" data-at-fade="">
              {hero.eyebrow}
            </p>
          ) : null}
          <h1 id="hero-h" className="t-h1" data-at="">
            <SplitWords text={hero.headline} />
          </h1>
          <p className="hero-text" data-at-fade="">
            {hero.text}
          </p>
          {buttons.length ? (
            <div className="ctas" data-at-fade="">
              {buttons.map((b) => (
                <a className={`btn btn-${b.style} btn-lg`} href={b.href} key={b.id ?? b.label}>
                  {b.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      <MotionButton />
    </section>
  )
}
