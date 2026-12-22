import config from '@payload-config'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'

import { getContent } from '../_lib/content'
import { LivePreview } from './LivePreview'
import '../styles/not-found.css'
import '../styles/preview.css'

/* The admin's live preview (payload.config.ts, admin.livePreview): the page
   as it is published, which then follows the admin's form as it is typed
   in, before anything is saved (LivePreview.tsx). Only for someone signed
   in to the admin; for anyone else this address doesn't exist. Reading the
   request's cookies makes it render on every request, never cached. */
export const metadata: Metadata = {
  title: 'Live preview',
  robots: { index: false, follow: false },
}

export default async function PreviewPage() {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) notFound()
  const { home, site } = await getContent()
  return <LivePreview home={home} site={site} />
}
