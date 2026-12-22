import type { Metadata } from 'next'

import { getContent } from '../_lib/content'
import { Behaviours } from './Behaviours'
import { Footer } from './Footer'
import { Header } from './Header'
import { LegalMain, type Which } from './LegalMain'

export async function legalMetadata(which: Which): Promise<Metadata> {
  const { site } = await getContent()
  return { title: `${site.legal[which].title} · ${site.seo.siteName}`, alternates: { canonical: `/${which}` } }
}

/* /privacy and /terms: the header and footer of the home page around it. */
export async function LegalPage({ which }: { which: Which }) {
  const { site } = await getContent()
  return (
    <>
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <Header site={site} onHome={false} />
      <LegalMain site={site} which={which} />
      <Footer site={site} onHome={false} />
      <Behaviours />
    </>
  )
}
