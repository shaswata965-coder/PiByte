import type { GlobalConfig } from 'payload'

import { signedIn } from '../access'
import { revalidateHome } from '../revalidate'

/* What every page shares: search snippet, header buttons, contact details
   and footer. */
export const Site: GlobalConfig = {
  slug: 'site',
  label: 'Site settings',
  admin: { group: 'Settings' },
  access: { read: signedIn, update: signedIn },
  versions: { max: 25 },
  hooks: { afterChange: [({ context }) => revalidateHome(context)] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'seo',
          label: 'Search and sharing',
          fields: [
            { name: 'title', type: 'text', required: true, maxLength: 70 },
            { name: 'description', type: 'textarea', required: true, maxLength: 200 },
          ],
        },
        {
          label: 'Header and contact',
          fields: [
            { name: 'headerCta', label: 'Header button', type: 'text', required: true, maxLength: 24 },
            { name: 'menuCta', label: 'Phone menu button', type: 'text', required: true, maxLength: 32 },
            {
              name: 'contact',
              type: 'group',
              admin: { description: 'Shown in the close and the footer.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'email', type: 'email', required: true },
                    { name: 'phone', type: 'text', admin: { description: 'Optional; hidden when empty.' } },
                  ],
                },
                { name: 'location', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          name: 'footer',
          label: 'Footer',
          fields: [
            { name: 'legal', type: 'textarea', required: true },
            { name: 'copyright', type: 'text', required: true },
          ],
        },
      ],
    },
  ],
}
