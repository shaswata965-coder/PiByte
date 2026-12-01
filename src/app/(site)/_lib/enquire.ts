'use server'

import config from '@payload-config'
import { createHash } from 'crypto'
import { headers } from 'next/headers'
import { getPayload } from 'payload'

/* The opener's form. Saves a work email under Enquiries in the admin.

   The only way a visitor writes to the database, so it takes care:
   - the address is checked and capped in length here, not only in the
     browser;
   - a bot that fills the hidden "website" field, or submits faster than a
     person could (under 1.5 s after the form appeared), is answered as if
     it succeeded and nothing is saved;
   - one IP address may leave at most PER_HOUR enquiries an hour (it is
     stored only as a salted hash), and the same address within a day is
     not saved twice;
   - Next.js accepts the call only from this site's own pages.
   On Vercel, add a firewall rate limit as well (README, "After the first
   deploy"). */

export type EnquiryResult = 'ok' | 'invalid' | 'error'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PER_HOUR = 5
const MIN_MS = 1500

export async function enquire(form: FormData): Promise<EnquiryResult> {
  const email = String(form.get('email') ?? '')
    .trim()
    .toLowerCase()
  if (email.length > 254 || !EMAIL.test(email)) return 'invalid'

  const trap = String(form.get('website') ?? '')
  const ms = Number(form.get('ms'))
  if (trap || !Number.isFinite(ms) || ms < MIN_MS) return 'ok'

  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown'
  const ipHash = createHash('sha256').update(`${process.env.PAYLOAD_SECRET}:${ip}`).digest('hex').slice(0, 32)

  try {
    const payload = await getPayload({ config })
    const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString()
    const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()

    const fromHere = await payload.count({
      collection: 'enquiries',
      where: { and: [{ ipHash: { equals: ipHash } }, { createdAt: { greater_than: hourAgo } }] },
    })
    if (fromHere.totalDocs >= PER_HOUR) return 'error'

    const again = await payload.count({
      collection: 'enquiries',
      where: { and: [{ email: { equals: email } }, { createdAt: { greater_than: dayAgo } }] },
    })
    if (again.totalDocs > 0) return 'ok'

    await payload.create({ collection: 'enquiries', data: { email, status: 'new', ipHash } })
    return 'ok'
  } catch (e) {
    console.error('Could not save an enquiry', e)
    return 'error'
  }
}
