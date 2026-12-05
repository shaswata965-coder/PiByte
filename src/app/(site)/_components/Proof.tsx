import type { Home } from '@/payload-types'

import { Glyph } from './Glyph'

/* The names under the opener: design partners and pilots, drifting past in
   a slow line that stops under the pointer (and for reduced motion, where
   they sit in rows instead). The list is written twice so the line can loop
   without a seam; the second copy is hidden from screen readers. */
export function Proof({ proof }: { proof?: Home['proof'] | null }) {
  const names = proof?.names ?? []
  if (!proof || !names.length) return null
  const list = (copy: boolean) => (
    <ul className="proof-list" role="list" aria-hidden={copy || undefined}>
      {names.map((n, i) => (
        <li key={n.id ?? i}>
          <Glyph name={n.name} />
          {n.name}
        </li>
      ))}
    </ul>
  )
  return (
    <section className="proof rm-lichen" aria-labelledby="proof-h">
      <div className="wrap proof-inner">
        <h2 className="proof-label" id="proof-h" data-at-fade="">
          {proof.label}
        </h2>
        <div className="proof-track" data-at-fade="">
          {list(false)}
          {list(true)}
        </div>
      </div>
    </section>
  )
}
