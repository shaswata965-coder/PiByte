import type { Metadata } from 'next'

import { Behaviours } from './_components/Behaviours'
import { Footer } from './_components/Footer'
import { Header } from './_components/Header'
import { HomeMain } from './_components/HomeMain'
import { Intro } from './_components/Intro'
import { getContent } from './_lib/content'

/* The address search engines should index the home page under, whatever
   query string it was reached with. The legal pages set their own. */
export const metadata: Metadata = { alternates: { canonical: '/' } }

/* The home page: the opening, the header, the sections (HomeMain) and the
   footer, all from the Home page global and Site settings. */
export default async function HomePage() {
  const { home, site } = await getContent()
  return (
    <>
      <Intro tagline={home.hero.introLine} />
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <Header site={site} />
      <HomeMain home={home} site={site} />
      <Footer site={site} />
      <Behaviours />
    </>
  )
}
