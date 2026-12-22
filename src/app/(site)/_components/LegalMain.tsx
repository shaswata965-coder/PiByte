import type { ReactNode } from 'react'

import type { Site } from '@/payload-types'

export type Which = 'privacy' | 'terms'

/* The legal pages' text is plain text from the admin: a blank line between
   paragraphs, "## " for a heading and "- " for an item in a list. It is
   only ever written as text, never as HTML. */
function blocks(body: string): ReactNode[] {
  const out: ReactNode[] = []
  body
    .replace(/\r\n?/g, '\n')
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .forEach((b, i) => {
      const lines = b.split('\n').map((l) => l.trim())
      /* A heading may open a block, with its text or list on the next line. */
      if (lines[0].startsWith('## ')) out.push(<h2 key={`${i}h`}>{lines.shift()!.slice(3)}</h2>)
      if (!lines.length) return
      if (lines.every((l) => l.startsWith('- '))) {
        out.push(
          <ul key={i}>
            {lines.map((l, k) => (
              <li key={k}>{l.slice(2)}</li>
            ))}
          </ul>,
        )
      } else {
        out.push(<p key={i}>{lines.join(' ')}</p>)
      }
    })
  return out
}

/* One legal page's column of text, in the page's ivory room. Plain props,
   so the admin's live preview renders it too (preview/LivePreview.tsx). */
export function LegalMain({ site, which, id = 'main' }: { site: Site; which: Which; id?: string }) {
  const page = site.legal?.[which]
  return (
    <main id={id} className="legal rm-ivory">
      <article className="wrap legal-inner">
        <h1 className="t-h1">{page?.title}</h1>
        <div className="legal-body">{blocks(page?.body ?? '')}</div>
      </article>
    </main>
  )
}
