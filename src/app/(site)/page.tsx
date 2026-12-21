import type { Metadata } from 'next'

import { About } from './_components/About'
import { Approach } from './_components/Approach'
import { Behaviours } from './_components/Behaviours'
import { Careers } from './_components/Careers'
import { Contact } from './_components/Contact'
import { Engagements } from './_components/Engagements'
import { Footer } from './_components/Footer'
import { Header } from './_components/Header'
import { Hero } from './_components/Hero'
import { Industries } from './_components/Industries'
import { Intro } from './_components/Intro'
import { Research } from './_components/Research'
import { Services } from './_components/Services'
import { Team } from './_components/Team'
import { Why } from './_components/Why'
import { Work } from './_components/Work'
import { getContent } from './_lib/content'

/* The address search engines should index the home page under, whatever
   query string it was reached with. The legal pages set their own. */
export const metadata: Metadata = { alternates: { canonical: '/' } }

/* The home page, in the order of the Home page global's tabs: opener,
   about, services, why us, industries, how we work, engagement models,
   our work, research, team, careers, contact. Each section's id is the
   anchor the header and footer link to (#services, #about, …). A section
   whose list is empty in the admin stays off the page. */
export default async function HomePage() {
  const { home, site } = await getContent()
  /* The form's choices: each service's name, once. */
  const services = [...new Set((home.services.items ?? []).map((s) => s.name))]
  return (
    <>
      <Intro tagline={home.hero.introLine} />
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <Header site={site} />
      <main id="main">
        <Hero hero={home.hero} />
        <About about={home.about} />
        <Services services={home.services} />
        <Why why={home.why} />
        <Industries industries={home.industries} />
        <Approach approach={home.approach} />
        <Engagements engagements={home.engagements} />
        <Work work={home.work} />
        <Research research={home.research} />
        <Team team={home.team} />
        <Careers careers={home.careers} email={site.contact.email} />
        <Contact contact={home.contact} details={site.contact} services={services} />
      </main>
      <Footer site={site} />
      <Behaviours />
    </>
  )
}
