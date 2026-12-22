import type { ArrayField, Field, GlobalConfig, GroupField } from 'payload'

import { previewTabs, type PreviewView } from '../admin/preview'
import { signedIn } from '../access'
import { revalidateSite } from '../revalidate'
import { safeHref } from '../validate'

/* What every page shares: the name and search snippet, the header's links
   and button, the contact details, the footer, the two legal pages, and
   the page for an address that doesn't exist. */

const links = (name: string, label: string, maxRows: number, description: string): ArrayField => ({
  name,
  label,
  type: 'array',
  maxRows,
  labels: { singular: 'Link', plural: 'Links' },
  admin: { description },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', required: true, maxLength: 32 },
        {
          name: 'href',
          label: 'Link',
          type: 'text',
          required: true,
          validate: safeHref,
          admin: { description: '#section, /path, https://… or mailto:…' },
        },
      ],
    },
  ],
})

const legalPage = (name: string, label: string, path: string): GroupField => ({
  name,
  label,
  type: 'group',
  admin: { description: `The page at ${path}.` },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 60 },
    {
      name: 'body',
      type: 'textarea',
      required: true,
      maxLength: 40000,
      admin: {
        rows: 16,
        description:
          'Plain text. Leave a blank line between paragraphs. Start a line with "## " for a heading, or "- " for an item in a list.',
      },
    } as Field,
  ],
})

/* Which page each tab is about in the live preview, and what to bring into
   view there (admin/preview.ts). */
const SHOWS: Record<string, [PreviewView, string?]> = {
  seo: ['seo', '#seo'],
  'Header and contact': ['home', '#hdr'],
  footer: ['home', '.foot'],
  legal: ['legal', '#privacy'],
  notFound: ['notfound', '#notfound'],
}

export const Site: GlobalConfig = {
  slug: 'site',
  label: 'Site settings',
  admin: { group: 'Content' },
  access: { read: signedIn, update: signedIn },
  versions: { max: 25 },
  hooks: { afterChange: [({ context }) => revalidateSite(context)] },
  fields: [
    {
      type: 'tabs',
      tabs: previewTabs([
        {
          name: 'seo',
          label: 'Search and sharing',
          fields: [
            {
              name: 'siteName',
              type: 'text',
              required: true,
              maxLength: 40,
              admin: { description: 'Used when the page is shared, and after the title of the legal pages.' },
            },
            { name: 'title', type: 'text', required: true, maxLength: 70 },
            { name: 'description', type: 'textarea', required: true, maxLength: 200 },
          ],
        },
        {
          label: 'Header and contact',
          fields: [
            links(
              'nav',
              'Header links',
              9,
              'In the header on a wide screen and in the phone menu. "#about" leads to a section of the home page; from the legal pages it leads back to it.',
            ),
            {
              type: 'row',
              fields: [
                { name: 'headerCta', label: 'Header button', type: 'text', required: true, maxLength: 24 },
                { name: 'menuCta', label: 'Phone menu button', type: 'text', required: true, maxLength: 32 },
                {
                  name: 'ctaHref',
                  label: 'Where both buttons go',
                  type: 'text',
                  required: true,
                  validate: safeHref,
                },
              ],
            },
            {
              name: 'contact',
              type: 'group',
              admin: { description: 'Shown in the contact section of the home page.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'email', type: 'email', required: true },
                    { name: 'phone', type: 'text', maxLength: 40, admin: { description: 'Optional; hidden when empty.' } },
                  ],
                },
                {
                  name: 'location',
                  label: 'Address',
                  type: 'textarea',
                  maxLength: 200,
                  admin: { rows: 2, description: 'Optional; hidden when empty.' },
                },
              ],
            },
          ],
        },
        {
          name: 'footer',
          label: 'Footer',
          fields: [
            {
              name: 'tagline',
              type: 'text',
              required: true,
              maxLength: 80,
              admin: { description: 'Under the logo.' },
            },
            links('links', 'Links', 8, 'Beside the logo.'),
            { name: 'copyright', type: 'text', required: true, maxLength: 80 },
            links('legalLinks', 'Links after the copyright', 4, 'For example the privacy policy (/privacy) and terms of use (/terms).'),
          ],
        },
        {
          name: 'legal',
          label: 'Legal pages',
          description: 'The privacy policy and terms of use, each a page of its own that the footer links to.',
          fields: [legalPage('privacy', 'Privacy policy', '/privacy'), legalPage('terms', 'Terms of use', '/terms')],
        },
        {
          name: 'notFound',
          label: 'Page not found',
          description: 'The page a visitor sees at an address that doesn’t exist on the site.',
          fields: [
            {
              name: 'eyebrow',
              type: 'text',
              required: true,
              maxLength: 40,
              admin: { description: 'The small italic line above the headline. Also the browser tab’s title.' },
            },
            { name: 'heading', type: 'text', required: true, maxLength: 60 },
            { name: 'text', type: 'textarea', required: true, maxLength: 160, admin: { rows: 2 } },
            { name: 'button', type: 'text', required: true, maxLength: 32, admin: { description: 'Leads back to the home page.' } },
          ],
        },
      ], (tab) => SHOWS[('name' in tab && tab.name) || String(tab.label)] ?? ['home']),
    },
  ],
}
