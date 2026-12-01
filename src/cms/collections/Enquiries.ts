import type { CollectionConfig } from 'payload'

import { admins, signedIn } from '../access'

/* Work emails left in the opener's form. Visitors never reach this
   collection over the API: the form's server action saves each one with
   the Local API (src/app/(site)/_lib/enquire.ts), and nobody may create one
   over /api. Editors read and update them; only admins delete. */
export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'status', 'createdAt'],
    description: 'Work emails left in the form on the home page, newest first.',
  },
  defaultSort: '-createdAt',
  access: {
    read: signedIn,
    update: signedIn,
    create: () => false,
    delete: admins,
  },
  fields: [
    { name: 'email', type: 'email', required: true, index: true, admin: { readOnly: true } },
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
    { name: 'notes', type: 'textarea' },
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
