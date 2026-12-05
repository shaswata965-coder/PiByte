import type { ArrayField, Field, GlobalConfig, NamedTab } from 'payload'

import { signedIn } from '../access'
import { revalidateHome } from '../revalidate'
import { safeHref } from '../validate'

/* Short helpers for the new tabs' repeated shapes. */
type Extra = { label?: string; admin?: { description?: string } }
const text = (name: string, maxLength: number, extra: Extra = {}): Field => ({
  name,
  type: 'text',
  required: true,
  maxLength,
  ...extra,
})
const area = (name: string, maxLength: number, extra: Extra = {}): Field => ({
  name,
  type: 'textarea',
  required: true,
  maxLength,
  ...extra,
})
const metrics = (maxRows: number): ArrayField => ({
  name: 'metrics',
  type: 'array',
  maxRows,
  fields: [{ type: 'row', fields: [text('value', 12), text('label', 60)] }],
})

/* How an engagement runs: the lifecycle loop, the toolkit, and the four
   ways to start. A dark room after the capability sections. */
const APPROACH: NamedTab = {
  name: 'approach',
  label: 'Approach',
  description: 'After the capability sections: the lifecycle loop, the toolkit and the kinds of engagement.',
  fields: [
    text('eyebrow', 40),
    area('heading', 90, { admin: { description: 'Rises in word by word.' } }),
    area('intro', 280),
    {
      name: 'steps',
      type: 'array',
      minRows: 3,
      maxRows: 10,
      admin: { description: 'The lifecycle, in order. A light travels round them and each lights as it passes.' },
      fields: [{ type: 'row', fields: [text('name', 16), area('text', 130)] }],
    },
    text('toolkitHeading', 48),
    {
      name: 'toolkit',
      type: 'array',
      maxRows: 24,
      admin: { description: 'Techniques, set as small tags.' },
      fields: [text('name', 40)],
    },
    text('engagementsHeading', 60),
    {
      name: 'engagements',
      type: 'array',
      maxRows: 4,
      fields: [
        { type: 'row', fields: [text('name', 32), text('duration', 20, { admin: { description: '"6–8 weeks".' } })] },
        area('text', 180),
        text('deliverables', 90, { admin: { description: 'What the client receives, separated by " · ".' } }),
      ],
    },
  ],
}

/* Industries as tabs: a short name on the tab, the full name, a line, and
   example use cases. */
const INDUSTRIES: NamedTab = {
  name: 'industries',
  label: 'Industries',
  fields: [
    text('eyebrow', 40),
    area('heading', 90),
    area('intro', 240),
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      fields: [
        { type: 'row', fields: [text('tab', 22, { admin: { description: 'On the tab.' } }), text('name', 60)] },
        area('summary', 180),
        {
          name: 'useCases',
          label: 'Use cases',
          type: 'array',
          minRows: 1,
          maxRows: 5,
          fields: [text('text', 110)],
        },
        { ...metrics(1), label: 'Figure', admin: { description: 'Optional: one figure beside the use cases.' } },
      ],
    },
  ],
}

/* Case studies and a quote. */
const WORK: NamedTab = {
  name: 'work',
  label: 'Selected work',
  description: 'Case studies with their figures, and one quote.',
  fields: [
    text('eyebrow', 40),
    area('heading', 90),
    area('intro', 240),
    {
      name: 'cases',
      type: 'array',
      minRows: 1,
      maxRows: 4,
      fields: [
        { type: 'row', fields: [text('client', 40), text('industry', 40)] },
        area('title', 90),
        area('summary', 280),
        { ...metrics(3), minRows: 1 },
      ],
    },
    {
      name: 'quote',
      type: 'group',
      fields: [
        area('text', 280),
        { type: 'row', fields: [text('name', 48), text('role', 90)] },
      ],
    },
  ],
}

/* After the applied-research card: research areas and notes. */
const INSIGHTS: NamedTab = {
  name: 'insights',
  label: 'Research notes',
  description: 'After the applied-research card: the research areas, then notes.',
  fields: [
    area('areasHeading', 90),
    {
      name: 'areas',
      type: 'array',
      maxRows: 8,
      fields: [{ type: 'row', fields: [text('name', 32), area('text', 160)] }],
    },
    text('notesHeading', 60),
    {
      name: 'notes',
      type: 'array',
      maxRows: 4,
      fields: [
        area('title', 100),
        {
          type: 'row',
          fields: [
            text('tag', 32),
            text('date', 20, { admin: { description: '"Nov 2026".' } }),
            text('readTime', 12, { label: 'Read time', admin: { description: '"8 min".' } }),
          ],
        },
        area('summary', 220),
        {
          name: 'href',
          label: 'Link',
          type: 'text',
          validate: (v: unknown) => (v ? safeHref(v) : true),
          admin: { description: 'Optional. Without one the note is shown but not linked.' },
        },
      ],
    },
  ],
}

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
          name: 'proof',
          label: 'Design partners',
          description: 'The strip of names under the opener. Leave the list empty to hide it.',
          fields: [
            { name: 'label', type: 'text', required: true, maxLength: 80 },
            {
              name: 'names',
              type: 'array',
              maxRows: 12,
              admin: { description: 'Set as wordmarks that drift slowly across the strip.' },
              fields: [{ name: 'name', type: 'text', required: true, maxLength: 28 }],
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
            {
              name: 'stats',
              label: 'Figures',
              type: 'array',
              maxRows: 4,
              admin: { description: 'A row of figures under the statement. Each counts up as it comes into view.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'value',
                      type: 'text',
                      required: true,
                      maxLength: 10,
                      admin: { description: 'For example "−90%", "3B", "<200 ms".' },
                    },
                    { name: 'label', type: 'text', required: true, maxLength: 70 },
                  ],
                },
              ],
            },
          ],
        },
        APPROACH,
        INDUSTRIES,
        WORK,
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
        INSIGHTS,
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
    {
      name: 'contentVersion',
      type: 'number',
      admin: { hidden: true },
      /* Which edition of the starter content this database has been given
         (src/cms/seed.ts). Never shown or edited. */
    },
  ],
}
