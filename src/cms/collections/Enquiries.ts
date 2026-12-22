import type { CollectionConfig } from 'payload'

import { admins, signedIn } from '../access'

/* What visitors send with the contact form. Visitors never reach this
   collection over the API: the form's server action checks and saves each
   one with the Local API (src/app/(site)/_lib/enquire.ts), and nobody may
   create one over /api. Editors read them and keep their status and notes;
   only admins delete. What the visitor wrote can't be changed, in the
   admin or over the API.

   The visitor's fields are not required in the schema: enquiries saved
   before the form asked for more than an email have only that, and must
   stay editable. The server action is what insists on a name, an email
   and a message. */
const sent = { admin: { readOnly: true }, access: { update: () => false } }

export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'company', 'service', 'status', 'createdAt'],
    description: 'What visitors send with the contact form on the home page.',
    group: 'Inbox',
  },
  defaultSort: '-createdAt',
  access: {
    read: signedIn,
    update: signedIn,
    create: () => false,
    delete: admins,
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', ...sent },
        { name: 'email', type: 'email', required: true, index: true, ...sent },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'company', type: 'text', ...sent },
        { name: 'phone', type: 'text', ...sent },
      ],
    },
    { name: 'service', label: 'Service of interest', type: 'text', ...sent },
    { name: 'message', type: 'textarea', ...sent },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'notes', type: 'textarea', admin: { description: 'Your own notes; the visitor never sees them.' } },
    /* A salted hash of the sender's IP address, used only to limit how many
       one address can send in an hour. Never shown or returned. */
    {
      name: 'ipHash',
      type: 'text',
      index: true,
      access: { read: () => false, update: () => false },
      admin: { hidden: true },
    },
  ],
}
