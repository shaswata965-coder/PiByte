/* Draws the continual-learning chart in src/app/(site)/_pictures/Learning.tsx.

   Sample data, not a measurement: a model's accuracy on each week's new
   questions over 105 days, while four changes land in the business (a new
   product, a new rule, ...). A model left unchanged loses ground at each
   one; a model kept current dips and recovers after each update. The band
   is the spread across test sets.

   Run:  node tools/draw-learning.mjs
   and paste the printed SVG children into Learning.tsx. */

const W = 400
const X0 = 30
const X1 = 384
const DAYS = 105
const x = (d) => X0 + (d * (X1 - X0)) / DAYS
const y = (v) => 110.5 - (v - 90) * 11.5 /* 95% at 53, 90% at 110.5, 85% at 168, 80% at 225.5 */
const r1 = (n) => Math.round(n * 10) / 10

/* xorshift, seeded, so the chart is the same every run */
let seed = 20261201
const rand = () => {
  seed ^= seed << 13
  seed >>>= 0
  seed ^= seed >> 17
  seed ^= seed << 5
  seed >>>= 0
  return seed / 4294967296
}

const EVENTS = [16, 38, 60, 82]
const DROP = 3.3
const BASE = 92.2

const days = Array.from({ length: DAYS + 1 }, (_, d) => d)
const noise = days.map(() => (rand() - 0.5) * 0.9)
const smooth = days.map((d) => (noise[d] + (noise[d - 1] ?? 0) + (noise[d + 1] ?? 0)) / 3)

const ramp = (d, e) => Math.min(1, Math.max(0, (d - e) / 2))
const unchanged = days.map((d) => BASE - EVENTS.reduce((s, e) => s + DROP * ramp(d, e), 0) + smooth[d])
const kept = days.map((d) => {
  let v = BASE + smooth[d]
  EVENTS.forEach((e) => {
    if (d < e) return
    const since = d - e
    const dip = since < 2 ? DROP * ramp(d, e) : DROP * Math.exp(-(since - 2) / 1.6)
    v += -dip + 0.32 * Math.min(1, since / 6)
  })
  return v
})
const spread = days.map((d) => 0.7 + EVENTS.reduce((s, e) => s + (d >= e && d < e + 7 ? 0.9 * Math.exp(-(d - e) / 3) : 0), 0))

const line = (vals) => vals.map((v, d) => `${d ? 'L' : 'M'}${r1(x(d))} ${r1(y(v))}`).join('')
const band =
  days.map((d) => `${d ? 'L' : 'M'}${r1(x(d))} ${r1(y(kept[d] + spread[d]))}`).join('') +
  [...days].reverse().map((d) => `L${r1(x(d))} ${r1(y(kept[d] - spread[d]))}`).join('') +
  'Z'

const PIN = 78
const gap = kept[PIN] - unchanged[PIN]
const out = []
out.push(`<line className="f-grid" x1="16" x2="384" y1="53" y2="53" /><text className="f-ax" x="18" y="47">95%</text>`)
out.push(`<line className="f-grid" x1="16" x2="384" y1="110.5" y2="110.5" /><text className="f-ax" x="18" y="104.5">90%</text>`)
out.push(`<line className="f-grid" x1="16" x2="384" y1="225.5" y2="225.5" /><text className="f-ax" x="18" y="219.5">80%</text>`)
out.push(`<line className="f-floor" x1="16" x2="384" y1="168" y2="168" /><text className="f-ax f-floor-t" x="18" y="162">Target 85%</text>`)
for (const [d, m] of [[31, 'Sep'], [61, 'Oct'], [92, 'Nov']])
  out.push(`<line className="f-tick" x1="${r1(x(d))}" x2="${r1(x(d))}" y1="266" y2="274" /><text className="f-ax" x="${r1(x(d) + 4)}" y="286">${m}</text>`)
EVENTS.forEach((e, k) =>
  out.push(`<line className="f-today" x1="${r1(x(e))}" x2="${r1(x(e))}" y1="22" y2="264" /><text className="f-ax f-today-t" x="${r1(x(e))}" y="18" textAnchor="middle">v1.${k + 1}</text>`),
)
out.push(`<path className="f-old" d="${line(unchanged)}" />`)
out.push(`<text className="f-ax f-old-t" x="384" y="${r1(y(unchanged[DAYS]) + 20)}" textAnchor="end">Frozen at v1.0</text>`)
out.push(`<g className="f-fc"><path className="f-band" d="${band}" /><path className="f-p50" pathLength="100" d="${line(kept)}" /></g>`)
out.push(`<text className="f-ax f-p50-t" x="384" y="${r1(y(kept[DAYS] + spread[DAYS]) - 8)}" textAnchor="end">Continual updates</text>`)
out.push(`<circle className="f-ring" cx="${r1(x(PIN))}" cy="${r1(y(kept[PIN]))}" r="6" /><circle className="f-low" cx="${r1(x(PIN))}" cy="${r1(y(kept[PIN]))}" r="6" />`)

console.log(out.join(''))
console.log()
console.log(`pin: left ${r1((x(PIN) / W) * 100)}%  top ${r1((y(kept[PIN]) / 300) * 100)}%  kept ${kept[PIN].toFixed(1)}%  unchanged ${unchanged[PIN].toFixed(1)}%  gap +${gap.toFixed(1)} pts`)
console.log(`end: kept ${kept[DAYS].toFixed(1)}%  unchanged ${unchanged[DAYS].toFixed(1)}%`)
