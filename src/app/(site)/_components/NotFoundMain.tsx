import type { Site } from '@/payload-types'

import { Mark, Wordmark } from './Logo'

/* The 404's content (app/global-not-found.tsx): the wordmark, one line and
   the way home, in the opener's room (styles/not-found.css). Plain props,
   so the admin's live preview renders it too (preview/LivePreview.tsx). */
export function NotFoundMain({ site, id }: { site: Site; id?: string }) {
  const nf = site.notFound
  return (
    <main className="nf wrap" id={id}>
      <a className="brand" href="/" aria-label={`${site.seo?.siteName}, home`}>
        <Mark weight={2.2} />
        <Wordmark />
      </a>
      <p className="eyebrow-serif">{nf?.eyebrow}</p>
      <h1 className="t-h1">{nf?.heading}</h1>
      <p className="nf-sub">{nf?.text}</p>
      <a className="btn btn-solid" href="/">
        {nf?.button}
      </a>
    </main>
  )
}
