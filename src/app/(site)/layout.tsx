import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import { siteURL } from '@/siteURL'

import { getContent } from './_lib/content'
import { fontVariables } from './_lib/fonts'
import './styles/tokens.css'
import './styles/main.css'
import './styles/sections.css'
import './styles/intro.css'

/* Before first paint: the saved theme and motion choices,
   whether headings may wait for their entrance, and whether the opening
   plays (on the home page only). Without it every heading is simply shown
   and there is no opening.
   A fixed string written here, never content from the CMS. */
const EARLY = `(function (d) {
  try { var t = localStorage.getItem('pibyte-theme'); if (t === 'light' || t === 'dark') d.setAttribute('data-theme', t); } catch (e) {}
  try { if (localStorage.getItem('pibyte-motion') === 'paused') d.setAttribute('data-motion', 'paused'); } catch (e) {}
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!still && 'IntersectionObserver' in window) d.classList.add('at-on');
  if (!still && d.getAttribute('data-motion') !== 'paused' && location.pathname === '/') d.classList.add('intro-on');
})(document.documentElement);`

/* The tab and home-screen icons are files beside the root of app/ (icon.svg,
   favicon.ico, apple-icon.png) and the share picture is opengraph-image.png
   here; Next.js writes their tags. The words come from Site settings. */
export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent()
  const { title, description } = site.seo
  return {
    metadataBase: new URL(siteURL),
    title,
    description,
    openGraph: { type: 'website', siteName: site.seo.siteName, url: '/', title, description },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

export default async function SiteLayout({ children }: { children: ReactNode }) {
  return (
    /* The early script adds classes and attributes to <html> before React
       hydrates, so its attributes are expected to differ. */
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: EARLY }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
