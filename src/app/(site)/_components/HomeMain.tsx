import type { Home, Site } from '@/payload-types'

import { About } from './About'
import { Approach } from './Approach'
import { Careers } from './Careers'
import { Contact } from './Contact'
import { Engagements } from './Engagements'
import { Hero } from './Hero'
import { Industries } from './Industries'
import { Research } from './Research'
import { Services } from './Services'
import { Team } from './Team'
import { Why } from './Why'
import { Work } from './Work'

/* The home page's sections, in the order of the Home page global's tabs:
   opener, about, services, why us, industries, how we work, engagement
   models, our work, research, team, careers, contact. Each section's id is
   the anchor the header and footer link to (#services, #about, …). A
   section whose list is empty in the admin stays off the page.

   Plain props in, markup out, so the same sections render on the server
   for the page (page.tsx) and in the browser for the admin's live preview
   (preview/LivePreview.tsx). */
export function HomeMain({ home, site }: { home: Home; site: Site }) {
  /* The form's choices: each service's name, once. */
  const services = [...new Set((home.services?.items ?? []).map((s) => s.name))]
  return (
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
  )
}
