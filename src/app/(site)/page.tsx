import { About } from './_components/About'
import { Behaviours } from './_components/Behaviours'
import { Close } from './_components/Close'
import { Footer } from './_components/Footer'
import { Header } from './_components/Header'
import { Hero } from './_components/Hero'
import { Intro } from './_components/Intro'
import { ProductMenu, ProductSection } from './_components/Products'
import { Research } from './_components/Research'
import { Team } from './_components/Team'
import { getContent } from './_lib/content'

/* The home page: opener, capability menu, capability heroes either side of
   the statement, applied research, team, close. */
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
        <ProductMenu products={menu} />
        {before.map((p) => (
          <ProductSection product={p} key={p.id} />
        ))}
        <About about={home.about} />
        {after.map((p) => (
          <ProductSection product={p} key={p.id} />
        ))}
        <Research research={home.research} />
        <Team team={home.team} />
        <Close close={home.close} contact={site.contact} />
      </main>
      <Footer products={menu} site={site} />
      <Behaviours />
    </>
  )
}
