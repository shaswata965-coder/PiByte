import type { Metadata } from 'next'

import { Mark } from './(site)/_components/Mark'
import { fontVariables } from './(site)/_lib/fonts'
import './(site)/styles/tokens.css'
import './(site)/styles/main.css'
import './(site)/styles/not-found.css'

/* Any address that matches nothing, in the opener's room. The site and the
   admin each have their own root layout, so there is no shared layout for
   Next.js to wrap a 404 in; this page brings its own <html>, type and
   colours instead (experimental.globalNotFound in next.config.ts). The
   admin and the API answer their own unknown paths. */

export const metadata: Metadata = { title: 'Page not found · PiByte' }

/* The visitor's saved theme, before first paint, as on the page. */
const THEME = `try { var t = localStorage.getItem('pibyte-theme'); if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t); } catch (e) {}`

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
      </head>
      <body className="rm-spruce">
        <main className="nf wrap">
          <a className="brand" href="/" aria-label="PiByte, home">
            <Mark />
            <span className="wordmark">pibyte</span>
          </a>
          <p className="eyebrow-serif">Page not found</p>
          <h1 className="t-h1">There’s nothing at this address.</h1>
          <p className="nf-sub">The link may be mistyped, or the page may have moved.</p>
          <a className="btn btn-solid" href="/">
            Back to the home page
          </a>
        </main>
      </body>
    </html>
  )
}
