import type { GlobalConfig } from 'payload'

import { signedIn } from '../access'
import { revalidateHome } from '../revalidate'
import { safeHref } from '../validate'

/* The home page, section by section, in the order a visitor meets them. */
export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Home page',
  access: { read: signedIn, update: signedIn },
  versions: { max: 25 },
  hooks: { afterChange: [({ context }) => revalidateHome(context)] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'hero',
          label: 'Opener',
          description: 'The first screen, over the growing routing tree.',
          fields: [
            { name: 'eyebrow', type: 'text', required: true, maxLength: 48 },
            {
              name: 'headline',
              type: 'textarea',
              required: true,
              maxLength: 90,
              admin: { description: 'Beyond about 90 characters it wraps past four lines on a phone.' },
            },
            {
              type: 'row',
              fields: [
                { name: 'emailPlaceholder', label: 'Email field hint', type: 'text', required: true },
                { name: 'buttonLabel', label: 'Button', type: 'text', required: true, maxLength: 24 },
              ],
            },
            { name: 'finePrint', type: 'textarea', required: true, maxLength: 220 },
            {
              name: 'thanksMessage',
              label: 'After a valid email',
              type: 'textarea',
              required: true,
              admin: { description: 'The address is saved under Enquiries in this admin.' },
            },
            { name: 'invalidMessage', label: 'After an invalid email', type: 'text', required: true },
            {
              name: 'errorMessage',
              label: 'If it could not be saved',
              type: 'text',
              required: true,
              admin: { description: 'Shown when the server is unreachable, or one visitor sends too many in an hour.' },
            },
          ],
        },
        {
          label: 'Layout',
          description: 'Which capability sections sit above the "Why PiByte" statement and which below it, in order. Drag to reorder.',
          fields: [
            {
              name: 'productsBeforeAbout',
              label: 'Before "Why PiByte"',
              type: 'relationship',
              relationTo: 'products',
              hasMany: true,
            },
            {
              name: 'productsAfterAbout',
              label: 'After "Why PiByte"',
              type: 'relationship',
              relationTo: 'products',
              hasMany: true,
            },
          ],
        },
        {
          name: 'about',
          label: 'Why PiByte',
          fields: [
            {
              name: 'heading',
              type: 'text',
              required: true,
              maxLength: 48,
              admin: { description: 'Set huge, and also the line beside the logo in the opening.' },
            },
            {
              name: 'thesis',
              type: 'textarea',
              required: true,
              maxLength: 600,
              admin: { description: 'Lights up word by word as a visitor reads down it.' },
            },
            { name: 'finePrint', type: 'textarea', required: true },
          ],
        },
        {
          name: 'research',
          label: 'Applied research',
          description: 'The card after the capability sections.',
          fields: [
            { name: 'name', type: 'text', required: true, maxLength: 24 },
            { name: 'description', type: 'textarea', required: true, maxLength: 200 },
            {
              type: 'row',
              fields: [
                { name: 'ctaLabel', label: 'Button', type: 'text', required: true, maxLength: 32 },
                { name: 'ctaHref', label: 'Link', type: 'text', required: true, validate: safeHref },
              ],
            },
            { name: 'note', type: 'text', required: true },
          ],
        },
        {
          name: 'team',
          label: 'Team',
          fields: [
            { name: 'heading', type: 'text', required: true, maxLength: 64 },
            { name: 'intro', type: 'textarea', required: true, maxLength: 220 },
            {
              name: 'members',
              type: 'array',
              minRows: 1,
              maxRows: 12,
              admin: { description: 'Shown with their initials, in this order.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', type: 'text', required: true, maxLength: 48 },
                    { name: 'role', type: 'text', maxLength: 48, admin: { description: 'Optional.' } },
                  ],
                },
                { name: 'focus', label: 'Research areas', type: 'textarea', required: true, maxLength: 160 },
              ],
            },
          ],
        },
        {
          name: 'close',
          label: 'Close',
          description: 'The full-height close, over the loss surface.',
          fields: [
            {
              name: 'lead',
              type: 'text',
              required: true,
              maxLength: 48,
              admin: { description: 'The fixed part of the headline: "The right model for your".' },
            },
            {
              name: 'endings',
              type: 'array',
              minRows: 1,
              maxRows: 8,
              admin: { description: 'The last word turns over like a drum, through these in order.' },
              fields: [{ name: 'word', type: 'text', required: true, maxLength: 16 }],
            },
            { name: 'sub', type: 'text', required: true, maxLength: 120 },
            { name: 'ctaLabel', label: 'Button', type: 'text', required: true, maxLength: 32 },
          ],
        },
      ],
    },
  ],
}
