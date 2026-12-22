import type { Field, Tab } from 'payload'

/* The live preview's side of each tab (PreviewFocus.tsx). Every tab of the
   Home page and the Site settings starts with a "ui" field that stores
   nothing; the admin shows it only while its tab is open, and it tells the
   preview which page to show and which part of it to bring into view
   (app/(site)/preview/LivePreview.tsx).

   view: the page the tab is about. target: a CSS selector on that page,
   usually a section's id. */

export type PreviewView = 'home' | 'legal' | 'notfound' | 'seo'

export function withPreview<T extends Tab>(tab: T, view: PreviewView, target?: string): T {
  const label = typeof tab.label === 'string' ? tab.label : 'This section'
  const field: Field = {
    name: 'livePreview',
    type: 'ui',
    admin: {
      components: {
        Field: { path: '/cms/admin/PreviewFocus#PreviewFocus', clientProps: { view, target, label } },
      },
    },
  }
  return { ...tab, fields: [field, ...tab.fields] }
}

/* The same for a whole list of tabs written in place; `where` gives each
   tab's view and target. */
export function previewTabs(tabs: Tab[], where: (tab: Tab) => [PreviewView, string?]): Tab[] {
  return tabs.map((tab) => withPreview(tab, ...where(tab)))
}
