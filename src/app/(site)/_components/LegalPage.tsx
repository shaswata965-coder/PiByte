import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { getContent } from '../_lib/content'
import { Behaviours } from './Behaviours'
import { Footer } from './Footer'
import { Header } from './Header'

type Which = 'privacy' | 'terms'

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

export async function legalMetadata(which: Which): Promise<Metadata> {
  const { site } = await getContent()
  return { title: `${site.legal[which].title} · ${site.seo.siteName}`, alternates: { canonical: `/${which}` } }
}

/* /privacy and /terms: the header and footer of the home page around a
   column of text, in the page's lichen room. */
export async function LegalPage({ which }: { which: Which }) {
  const { site } = await getContent()
  const page = site.legal[which]
  return (
    <>
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <Header site={site} onHome={false} />
      <main id="main" className="legal rm-lichen">
        <article className="wrap legal-inner">
          <h1 className="t-h1">{page.title}</h1>
          <div className="legal-body">{blocks(page.body)}</div>
        </article>
      </main>
      <Footer site={site} onHome={false} />
      <Behaviours />
    </>
  )
}
