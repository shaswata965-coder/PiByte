import type { ArrayField, Field, GlobalConfig, GroupField, NamedTab } from 'payload'

import { signedIn } from '../access'
import { withPreview } from '../admin/preview'
import { ICONS } from '../icons'
import { revalidateSite } from '../revalidate'
import { safeHref } from '../validate'

/* Short helpers for the tabs' repeated shapes. Every word the home page
   shows is one of these fields. */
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
const optional = (field: Field): Field => {
  const f = field as Field & { required?: boolean; admin?: { description?: string } }
  return {
    ...f,
    required: false,
    admin: { ...f.admin, description: [f.admin?.description, 'Optional; hidden when empty.'].filter(Boolean).join(' ') },
  } as Field
}
const href = (name = 'href', required = true, description = '#section, /path, https://… or mailto:…'): Field => ({
  name,
  label: 'Link',
  type: 'text',
  required,
  validate: (v: unknown) => (required || v ? safeHref(v) : true),
  admin: { description },
})
const icon = (description: string): Field => ({
  name: 'icon',
  type: 'select',
  options: [...ICONS],
  admin: { description },
})

/* A section's head: an eyebrow in italic serif, the headline, and an
   optional line under it. */
const head = (heading: number, eyebrow = true, intro = 0): Field[] => [
  ...(eyebrow ? [optional(text('eyebrow', 40, { admin: { description: 'The small italic line above the headline.' } }))] : []),
  area('heading', heading, { admin: { description: 'Rises in word by word.' } }),
  ...(intro ? [optional(area('intro', intro, { admin: { description: 'A line under the headline.' } }))] : []),
]

const buttons: ArrayField = {
  name: 'buttons',
  type: 'array',
  maxRows: 2,
  labels: { singular: 'Button', plural: 'Buttons' },
  fields: [
    {
      type: 'row',
      fields: [
        text('label', 32),
        href(),
        {
          name: 'style',
          type: 'select',
          required: true,
          defaultValue: 'solid',
          options: [
            { label: 'Solid', value: 'solid' },
            { label: 'Outline', value: 'ghost' },
          ],
        },
      ],
    },
  ],
}

const HERO: NamedTab = {
  name: 'hero',
  label: 'Opener',
  description: 'The first screen, over the growing routing tree.',
  fields: [
    text('introLine', 48, {
      label: 'Opening line',
      admin: { description: 'Beside the logo in the opening animation, before the page appears.' },
    }),
    optional(text('eyebrow', 48, { admin: { description: 'A small italic line above the headline.' } })),
    area('headline', 90, { admin: { description: 'Beyond about 90 characters it wraps past four lines on a phone.' } }),
    area('text', 240, { admin: { description: 'The paragraph under the headline.' } }),
    { ...buttons, admin: { description: 'One or two, under the paragraph.' } },
  ],
}

const ABOUT: NamedTab = {
  name: 'about',
  label: 'About',
  description: 'Who you are: a heading set huge, and a paragraph that lights up as a visitor reads down it. The header’s "About" link leads here (#about).',
  fields: [
    optional(text('eyebrow', 40, { admin: { description: 'The small italic line above the heading.' } })),
    text('heading', 48, { admin: { description: 'Set in very large serif.' } }),
    area('text', 600, { admin: { description: 'Lights up word by word as a visitor reads down it.' } }),
  ],
}

const SERVICES: NamedTab = {
  name: 'services',
  label: 'Services',
  description: 'A card per service. Their names are also the choices under "Service of interest" in the contact form. The header’s "Services" link leads here (#services).',
  fields: [
    ...head(90, true, 240),
    {
      name: 'items',
      label: 'Services',
      type: 'array',
      /* Payload checks minRows only on a required list. */
      required: true,
      minRows: 1,
      maxRows: 9,
      labels: { singular: 'Service', plural: 'Services' },
      admin: { description: 'In this order: three to a row on a wide screen.' },
      fields: [
        { type: 'row', fields: [text('name', 48), icon('The drawing at the top of the card.')] },
        area('text', 160),
      ],
    },
  ],
}

const WHY: NamedTab = {
  name: 'why',
  label: 'Why us',
  description:
    'Reasons to choose you, numbered, each with its drawing and drawing its rule as it arrives. Under the headline, a radar chart has an axis per reason (three or more); pointing at a reason lights its axis.',
  fields: [
    ...head(90, true, 240),
    {
      name: 'items',
      label: 'Reasons',
      type: 'array',
      maxRows: 8,
      labels: { singular: 'Reason', plural: 'Reasons' },
      admin: { description: 'Leave empty to hide the section.' },
      fields: [
        { type: 'row', fields: [text('name', 40), icon('Optional: the drawing beside the reason.')] },
        area('text', 140),
      ],
    },
  ],
}

const INDUSTRIES: NamedTab = {
  name: 'industries',
  label: 'Industries',
  description: 'The industries you serve, one tile each. The header’s "Industries" link leads here (#industries).',
  fields: [
    ...head(90, true, 240),
    {
      name: 'items',
      label: 'Industries',
      type: 'array',
      maxRows: 12,
      labels: { singular: 'Industry', plural: 'Industries' },
      admin: { description: 'Leave empty to hide the section.' },
      fields: [text('name', 48)],
    },
  ],
}

const APPROACH: NamedTab = {
  name: 'approach',
  label: 'How we work',
  description: 'The steps of an engagement, drawn as a ring with a light going round it; each step lights as it passes.',
  fields: [
    ...head(90, true, 280),
    {
      name: 'steps',
      type: 'array',
      maxRows: 10,
      admin: { description: 'In order. Three or more draw the ring; leave empty to hide the section.' },
      fields: [{ type: 'row', fields: [text('name', 16), area('text', 130)] }],
    },
  ],
}

const ENGAGEMENTS: NamedTab = {
  name: 'engagements',
  label: 'Engagement models',
  description: 'Ways to work with you, as cards. The section stays off the page until there is at least one.',
  fields: [
    ...head(90, true, 240),
    {
      name: 'items',
      label: 'Engagement models',
      type: 'array',
      maxRows: 4,
      labels: { singular: 'Engagement model', plural: 'Engagement models' },
      fields: [
        { type: 'row', fields: [text('name', 40), optional(text('duration', 20, { admin: { description: 'For example "6–8 weeks".' } }))] },
        area('text', 220),
        optional(text('deliverables', 90, { admin: { description: 'What the client receives, separated by " · ".' } })),
      ],
    },
  ],
}

const WORK: NamedTab = {
  name: 'work',
  label: 'Our work',
  description: 'A card per piece of work.',
  fields: [
    ...head(90, true, 240),
    {
      name: 'items',
      label: 'Work',
      type: 'array',
      maxRows: 6,
      labels: { singular: 'Piece of work', plural: 'Work' },
      admin: { description: 'Leave empty to hide the section.' },
      fields: [
        { type: 'row', fields: [text('name', 48), icon('Optional: a drawing on the card.')] },
        area('text', 180),
      ],
    },
  ],
}

const RESEARCH: NamedTab = {
  name: 'research',
  label: 'Research',
  description: 'The research card: a word in large italic serif beside a small network, a headline, and the research areas. The header’s "Research" link leads here (#research).',
  fields: [
    text('label', 24, { admin: { description: 'In large italic serif beside the network: "Research".' } }),
    area('heading', 120, { admin: { description: 'Rises in word by word.' } }),
    {
      name: 'areas',
      type: 'array',
      maxRows: 10,
      admin: { description: 'Set as tags under the headline.' },
      fields: [text('name', 40)],
    },
  ],
}

const TEAM: NamedTab = {
  name: 'team',
  label: 'Team',
  description: 'After Research. Leave the list of people empty to hide the section.',
  fields: [
    text('heading', 64),
    area('intro', 220),
    {
      name: 'members',
      type: 'array',
      maxRows: 12,
      admin: { description: 'Shown with their initials, in this order.' },
      fields: [
        {
          type: 'row',
          fields: [
            text('name', 48),
            { name: 'role', type: 'text', maxLength: 48, admin: { description: 'Optional.' } },
          ],
        },
        area('focus', 160, { label: 'Research areas' }),
      ],
    },
  ],
}

const CAREERS: NamedTab = {
  name: 'careers',
  label: 'Careers',
  description: 'The header’s "Careers" link leads here (#careers).',
  fields: [
    ...head(90),
    area('text', 280),
    {
      type: 'row',
      fields: [
        text('buttonLabel', 32, { label: 'Button' }),
        href(
          'buttonHref',
          false,
          'Where the button goes: a jobs page, a document… (#section, /path, https://… or mailto:…). Leave empty to start an email to the contact address.',
        ),
      ],
    },
  ],
}

const FORM: GroupField = {
  name: 'form',
  type: 'group',
  admin: { description: 'The form’s words. Each enquiry is saved under Enquiries in this admin.' },
  fields: [
    {
      type: 'row',
      fields: [text('name', 40, { label: 'Name label' }), text('email', 40, { label: 'Email label' }), text('company', 40, { label: 'Company label' })],
    },
    {
      type: 'row',
      fields: [
        text('phone', 40, { label: 'Phone label' }),
        text('service', 40, { label: 'Service label', admin: { description: 'Its choices are the names under Services.' } }),
        text('servicePrompt', 40, { label: 'Before a service is chosen' }),
      ],
    },
    { type: 'row', fields: [text('message', 40, { label: 'Message label' }), text('submit', 24, { label: 'Button' })] },
    area('thanks', 200, { label: 'After it is sent' }),
    area('invalid', 200, {
      label: 'If something is missing',
      admin: { description: 'Name, a valid work email and a message are needed; the rest is optional.' },
    }),
    area('error', 200, {
      label: 'If it could not be sent',
      admin: { description: 'When the server can’t be reached, or one visitor sends too many in an hour.' },
    }),
  ],
}

const CONTACT: NamedTab = {
  name: 'contact',
  label: 'Contact',
  description: 'The contact section and its form. The email, phone and address themselves are in Site settings. The header’s "Contact" link and "Talk to us" lead here (#contact).',
  fields: [
    ...head(90),
    area('text', 240),
    FORM,
    {
      type: 'row',
      fields: [
        text('emailLabel', 24, { label: 'Label for the email' }),
        text('phoneLabel', 24, { label: 'Label for the phone' }),
        text('addressLabel', 24, { label: 'Label for the address' }),
      ],
    },
  ],
}

/* The home page, section by section, in the order a visitor meets them. */
export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Home page',
  admin: { group: 'Content' },
  access: { read: signedIn, update: signedIn },
  versions: { max: 25 },
  hooks: { afterChange: [({ context }) => revalidateSite(context)] },
  fields: [
    {
      type: 'tabs',
      /* Each tab opens its section in the live preview: the opener is #top,
         every other section's id is its tab's name. */
      tabs: [HERO, ABOUT, SERVICES, WHY, INDUSTRIES, APPROACH, ENGAGEMENTS, WORK, RESEARCH, TEAM, CAREERS, CONTACT].map((tab) =>
        withPreview(tab, 'home', tab.name === 'hero' ? '#top' : `#${tab.name}`),
      ),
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
