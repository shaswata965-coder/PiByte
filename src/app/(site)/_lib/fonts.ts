import { JetBrains_Mono, Jost, Newsreader } from 'next/font/google'

/* The reference's type pairing, self-hosted: downloaded once at build time
   and served from this origin, so a visitor never contacts Google. Shared
   by the page (layout.tsx) and the 404 (app/global-not-found.tsx). */
const jost = Jost({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-jost', display: 'swap' })
const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-newsreader',
  display: 'swap',
})

/* The pictures' code, logs and figures: a monospace for the consoles. Not
   preloaded, since nothing above the fold uses it. */
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap', preload: false })

/* Classes for <html> that publish --font-jost, --font-newsreader and
   --font-mono. */
export const fontVariables = `${jost.variable} ${newsreader.variable} ${mono.variable}`
