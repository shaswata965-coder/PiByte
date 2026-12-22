import type { Metadata } from 'next'

import { NotFoundMain } from './(site)/_components/NotFoundMain'
import { getContent } from './(site)/_lib/content'
import { fontVariables } from './(site)/_lib/fonts'
import './(site)/styles/tokens.css'
import './(site)/styles/main.css'
import './(site)/styles/not-found.css'

/* Any address that matches nothing, in the opener's room. The site and the
   admin each have their own root layout, so there is no shared layout for
   Next.js to wrap a 404 in; this page brings its own <html>, type and
   colours instead (experimental.globalNotFound in next.config.ts). The
   admin and the API answer their own unknown paths. Its words are in
   Site settings → Page not found, and saving there rebuilds it with the
   site's other pages (src/cms/revalidate.ts). */

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent()
  return { title: `${site.notFound.eyebrow} · ${site.seo.siteName}` }
}

/* The visitor's saved theme, before first paint, as on the page. */
const THEME = `try { var t = localStorage.getItem('pibyte-theme'); if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t); } catch (e) {}`

export default async function GlobalNotFound() {
  const { site } = await getContent()
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
      </head>
      <body className="rm-onyx">
        <NotFoundMain site={site} />
      </body>
    </html>
  )
}
