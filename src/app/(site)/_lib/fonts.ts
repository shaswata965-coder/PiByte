import { JetBrains_Mono, Jost, Newsreader } from 'next/font/google'

/* The reference's type pairing, self-hosted: downloaded once at build time
   and served from this origin, so a visitor never contacts Google. Shared
   by the page (layout.tsx), the 404 (app/global-not-found.tsx) and the
   admin (app/(payload)/layout.tsx). */
const jost = Jost({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-jost', display: 'swap' })
const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-newsreader',
  display: 'swap',
})

/* A monospace for the small technical labels: step numbers, tags, the
   drawn backgrounds' annotations. Not preloaded, since nothing above the
   fold uses it. */
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap', preload: false })

/* Classes for <html> that publish --font-jost, --font-newsreader and
   --font-mono. */
export const fontVariables = `${jost.variable} ${newsreader.variable} ${mono.variable}`

/* The admin's headings, tabs and buttons use the site's sans: --font-jost
   only (app/(payload)/layout.tsx). */
export const adminFontVariables = jost.variable
