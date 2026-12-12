/* The opening, after clyde.us's loader. Its whole timeline is CSS (styles/intro.css):
   the logo builds itself as it stands in the brand file, gold on black. The
   three triangles draw, outer to inner; the letters arrive spread apart and
   close up; the dot lands; gold needles burst from it; and the line opens
   underneath. */
import { v } from '../_lib/v'
import { LOCKUP_BOX, MarkShapes, WordShapes } from './Logo'

/* Eight needles round the dot, each pointing the way it travels. */
const NEEDLES = Array.from({ length: 8 }, (_, k) => {
  const a = ((k * 45 + 22.5) * Math.PI) / 180
  return { x: Math.cos(a).toFixed(3), y: Math.sin(a).toFixed(3), r: `${(k * 45 + 22.5 + 90).toFixed(1)}deg` }
})

export function Intro({ tagline }: { tagline: string }) {
  return (
    <div className="intro" id="intro" aria-hidden="true">
      <div className="intro-bg"></div>
      <div className="intro-lockup">
        <div className="intro-logo">
          <svg className="intro-svg" viewBox={LOCKUP_BOX}>
            <MarkShapes />
            <WordShapes tm />
          </svg>
          <span className="intro-burst">
            {NEEDLES.map((n, k) => (
              <i style={v({ '--x': n.x, '--y': n.y, '--a': n.r, '--k': String(k) })} key={k}></i>
            ))}
          </span>
        </div>
        <span className="intro-tag">
          <span>{tagline}</span>
        </span>
      </div>
      <div className="intro-paper"></div>
    </div>
  )
}
