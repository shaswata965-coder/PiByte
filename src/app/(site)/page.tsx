import { About } from './_components/About'
import { Approach } from './_components/Approach'
import { Behaviours } from './_components/Behaviours'
import { Close } from './_components/Close'
import { Footer } from './_components/Footer'
import { Header } from './_components/Header'
import { Hero } from './_components/Hero'
import { Industries } from './_components/Industries'
import { Insights } from './_components/Insights'
import { Intro } from './_components/Intro'
import { ProductMenu, ProductSection } from './_components/Products'
import { Proof } from './_components/Proof'
import { Research } from './_components/Research'
import { Team } from './_components/Team'
import { Work } from './_components/Work'
import { getContent } from './_lib/content'

/* The home page: opener, design partners, capability menu, capability
   heroes either side of the statement, how we work, industries, selected
   work, applied research and its notes, team, close. The newer sections
   are read defensively: a database seeded before they existed may not have
   them until the seed's upgrade has run (src/cms/seed.ts). */
export default async function HomePage() {
  const { home, site, before, after, menu } = await getContent()
  return (
    <>
      <Intro tagline={home.about.heading} />
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <Header products={menu} site={site} />
      <main id="main">
        <Hero hero={home.hero} />
        <Proof proof={home.proof} />
        <ProductMenu products={menu} />
        {before.map((p) => (
          <ProductSection product={p} key={p.id} />
        ))}
        <About about={home.about} />
        {after.map((p) => (
          <ProductSection product={p} key={p.id} />
        ))}
        <Approach approach={home.approach} />
        <Industries industries={home.industries} />
        <Work work={home.work} />
        <Research research={home.research} />
        <Insights insights={home.insights} />
        <Team team={home.team} />
        <Close close={home.close} contact={site.contact} />
      </main>
      <Footer products={menu} site={site} />
      <Behaviours />
    </>
  )
}
