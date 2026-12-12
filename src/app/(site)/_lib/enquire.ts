'use server'

import config from '@payload-config'
import { createHash } from 'crypto'
import { headers } from 'next/headers'
import { getPayload } from 'payload'

import { LIMITS } from './limits'

/* The contact form. Saves what a visitor sends under Enquiries in the
   admin.

   The only way a visitor writes to the database, so it takes care:
   - every field is checked and capped in length here, not only in the
     browser; a name, a valid email and a message are required;
   - a bot that fills the hidden "website" field, or submits faster than a
     person could (under 1.5 s after the form appeared), is answered as if
     it succeeded and nothing is saved;
   - one IP address may send at most PER_HOUR enquiries an hour (it is
     stored only as a salted hash), and the same message from the same
     address within a day is not saved twice;
   - Next.js accepts the call only from this site's own pages.
   On Vercel, add a firewall rate limit as well (README, "After the first
   deploy"). */

export type EnquiryResult = 'ok' | 'invalid' | 'error'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PER_HOUR = 5
const MIN_MS = 1500

export async function enquire(form: FormData): Promise<EnquiryResult> {
  const get = (k: keyof typeof LIMITS) => String(form.get(k) ?? '').trim()
  const data = {
    name: get('name').replace(/\s+/g, ' '),
    email: get('email').toLowerCase(),
    company: get('company').replace(/\s+/g, ' '),
    phone: get('phone').replace(/\s+/g, ' '),
    service: get('service'),
    message: get('message').replace(/\r\n?/g, '\n'),
  }
  const tooLong = (Object.keys(LIMITS) as (keyof typeof LIMITS)[]).some((k) => data[k].length > LIMITS[k])
  if (tooLong || !data.name || !data.message || !EMAIL.test(data.email)) return 'invalid'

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
      where: {
        and: [{ email: { equals: data.email } }, { message: { equals: data.message } }, { createdAt: { greater_than: dayAgo } }],
      },
    })
    if (again.totalDocs > 0) return 'ok'

    await payload.create({ collection: 'enquiries', data: { ...data, status: 'new', ipHash } })
    return 'ok'
  } catch (e) {
    console.error('Could not save an enquiry', e)
    return 'error'
  }
}
