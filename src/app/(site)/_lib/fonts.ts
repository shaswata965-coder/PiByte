import { Jost, Newsreader } from 'next/font/google'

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

/* Classes for <html> that publish --font-jost and --font-newsreader. */
export const fontVariables = `${jost.variable} ${newsreader.variable}`
