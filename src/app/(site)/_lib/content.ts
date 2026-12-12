import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

/* Everything the site's pages show, read on the server through Payload's
   Local API (no HTTP, no public API access needed). Each page is rendered
   once and cached; saving in the admin rebuilds them (src/cms/revalidate.ts). */
export const getContent = cache(async () => {
  const payload = await getPayload({ config })
  const [home, site] = await Promise.all([
    payload.findGlobal({ slug: 'home', depth: 0 }),
    payload.findGlobal({ slug: 'site', depth: 0 }),
  ])
  return { home, site }
})
