import type { Payload } from 'payload'

import type { Home, Site } from '../payload-types'

/* First start: fill an empty database with Pibyte's page and create the
   first admin. Each part runs only until it has been done once, so a
   restart never overwrites an edit.

   Edition 3 is the copy Pibyte wrote for the site (services, why us,
   industries, how we work, our work, research, careers, contact), with
   the team kept from edition 2. A database that holds an earlier edition is
   given it once, on its next start (upgradeContent): the page's copy is
   replaced, the previous copy stays in each global's version history, and
   the contact email, phone and address, the team, the accounts and the
   enquiries are kept.

   Edition 4 is Pibyte's own contact email and phone, in place of the
   placeholders. A database that holds an earlier edition is given them
   once (giveContact); after that they are the admin's to change.

   Edition 5 is the words of the page for an address that doesn't exist,
   which until then were written in its file (app/global-not-found.tsx).
   A database that holds an earlier edition is given them once
   (giveNotFound), and nothing else is touched.

   Edition 6 gives each reason under "Why us" its drawing (giveWhyIcons).
   A reason that already has one, or whose name an editor has changed, is
   left as it is.

   Edition 7 puts in the admin account (putAdmin), which until then came
   from the ADMIN_EMAIL and ADMIN_PASSWORD environment variables. Accounts
   made that way are kept.

   Each step runs only for a database that hasn't had it, so a database at
   edition 4 gets editions 5 and 6 alone: its contact details are never
   replaced a second time.

   PLACEHOLDERS. The holding notes on the two legal pages. The README lists
   them. */

const ctx = { skipRevalidate: true }
const CONTENT_VERSION = 7
/* The edition that replaced the page's copy (upgradeContent). */
const COPY_VERSION = 3
/* The edition that put in Pibyte's contact details (giveContact). */
const CONTACT_VERSION = 4
/* The edition that gave the reasons their drawings (giveWhyIcons). */
const WHY_ICONS_VERSION = 6
/* The edition that put in the admin account (putAdmin). */
const ADMIN_VERSION = 7

/* The admin account every database starts with. Its starting password is
   not written anywhere in this repository, which is public: only the form
   Payload keeps passwords in (PBKDF2-SHA256, 600,000 rounds, with a salt of
   its own), which signs in but can't be read back. Change it in the admin,
   under Account → Change Password; nothing here sets it again. */
const ADMIN = {
  email: 'admin@gmail.com',
  name: 'Admin',
  salt: '8764b6d13083ce0cddeae27554fc10693e9f5ad936722d568be75d82a5b2d466',
  hash: 'pbkdf2-sha256-v1:39ca08f885ccfbf7286765a6c2761c924d2d23f02a857fdf889173939a34e16b',
}

type HomeContent = Omit<Home, 'id' | 'createdAt' | 'updatedAt'>
type SiteContent = Omit<Site, 'id' | 'createdAt' | 'updatedAt'>

/* The section anchors the header and footer lead to. The page's sections
   carry these ids (src/app/(site)/page.tsx). */
const NAV: NonNullable<Site['nav']> = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Research', href: '#research' },
  { label: 'About', href: '#about' },
  { label: 'Careers', href: '#careers' },
  { label: 'Contact', href: '#contact' },
]

const TEAM: Home['team'] = {
  heading: 'A research team, built for enterprise problems',
  intro:
    'Researchers and faculty associated with IIT Delhi, whose work has appeared at internationally recognized AI and Machine Learning venues.',
  members: [
    {
      name: 'Prof. Sandeep Kumar',
      role: 'Research and technical leadership',
      focus:
        'Machine Learning, optimization, graphical models, signal processing, graph-based and large-scale learning, privacy-aware systems',
    },
    {
      name: 'Anuj Kumar Sirohi',
      focus:
        'Trustworthy AI, graph-based Machine Learning, privacy-aware and federated learning, fairness, generative modelling',
    },
    {
      name: 'Gourab Panda',
      focus: 'Machine Learning, optimization, signal processing, graph learning and scientific AI',
    },
    {
      name: 'Abhishek Gupta',
      focus: 'Scalable graph-based Machine Learning, efficient representations, optimization, learning from evolving data',
    },
    {
      name: 'Aditya Hemant Shahane',
      focus: 'Language models, diffusion-based generative systems, graph learning, continual and incremental learning',
    },
  ],
}

/* Everything on the home page but the team. */
const PAGE: Omit<HomeContent, 'team' | 'contentVersion'> = {
  hero: {
    introLine: 'Enterprise-specific intelligence',
    eyebrow: null,
    headline: 'Enterprise AI, built for your business',
    text: 'Pibyte designs, builds and deploys specialised AI models trained on your data and run in your own environment.',
    buttons: [
      { label: 'Get started', href: '#contact', style: 'solid' },
      { label: 'Explore services', href: '#services', style: 'ghost' },
    ],
  },
  about: {
    eyebrow: 'About Us',
    heading: 'Who we are',
    text: 'Pibyte is a research-led AI company. We turn advanced machine learning, optimisation and mathematics into practical systems that help businesses decide faster and better.',
  },
  services: {
    eyebrow: 'Our Services',
    heading: 'What we do',
    intro: null,
    items: [
      {
        name: 'AI model development',
        icon: 'models',
        text: 'Compact, specialised models trained on your documents, data and workflows.',
      },
      {
        name: 'Recommendation systems',
        icon: 'recommendation',
        text: 'Personalisation engines that show each user the right product or content.',
      },
      { name: 'Market simulation', icon: 'simulation', text: 'Test pricing, launches and strategy before you commit.' },
      { name: 'Applied mathematics', icon: 'mathematics', text: 'Business problems turned into precise, explainable models.' },
      {
        name: 'Knowledge intelligence',
        icon: 'knowledge',
        text: 'Connect your documents and data, then ask questions in plain language.',
      },
      {
        name: 'Deployment and MLOps',
        icon: 'deployment',
        text: 'Secure deployment on your cloud or premises, with ongoing monitoring.',
      },
    ],
  },
  why: {
    eyebrow: null,
    heading: 'Why Choose Pibyte',
    intro: null,
    items: [
      { name: 'Research-driven', icon: 'research', text: 'Built by AI researchers.' },
      { name: 'Your data stays private', icon: 'privacy', text: 'Nothing leaves your network.' },
      { name: 'Cost-efficient', icon: 'efficiency', text: 'Right-sized models that cost less to run.' },
      { name: 'Measurable results', icon: 'evaluation', text: 'Tested against your own goals.' },
      { name: 'End-to-end support', icon: 'support', text: 'From idea to production and beyond.' },
    ],
  },
  industries: {
    eyebrow: null,
    heading: 'Industries We Serve',
    intro: null,
    items: [
      'Banking and insurance',
      'Retail and e-commerce',
      'Manufacturing',
      'Healthcare and life sciences',
      'Technology',
      'Public sector',
    ].map((name) => ({ name })),
  },
  approach: {
    eyebrow: null,
    heading: 'How We Work',
    intro: null,
    steps: [
      { name: 'Discover', text: 'Understand your goals and data.' },
      { name: 'Design', text: 'Plan the right AI approach.' },
      { name: 'Develop', text: 'Build and test the model.' },
      { name: 'Deploy', text: 'Launch it in your environment.' },
      { name: 'Improve', text: 'Monitor and keep it up to date.' },
    ],
  },
  /* No models yet, so the section stays off the page until some are added
     in the admin. */
  engagements: { eyebrow: null, heading: 'Engagement Models', intro: null, items: [] },
  work: {
    eyebrow: null,
    heading: 'Our Work',
    intro: null,
    items: [
      {
        name: 'Recommendation intelligence',
        icon: 'recommendation',
        text: 'Smarter, personalised suggestions for every user.',
      },
      { name: 'Market simulation', icon: 'simulation', text: 'Data-driven testing of business strategy.' },
      {
        name: 'Content to mathematics',
        icon: 'mathematics',
        text: 'Turning content into models that power better recommendations.',
      },
    ],
  },
  research: {
    label: 'Research',
    heading: 'Innovation at our core',
    areas: ['Efficient AI models', 'Continual learning', 'Trustworthy AI', 'Graph intelligence', 'Simulation science'].map(
      (name) => ({ name }),
    ),
  },
  careers: {
    eyebrow: 'Careers',
    heading: 'Build the future of AI with us',
    text: 'We’re looking for ML engineers, researchers and data engineers who want their work to reach real businesses.',
    buttonLabel: 'View openings',
    buttonHref: null,
  },
  contact: {
    eyebrow: 'Contact Us',
    heading: 'Let’s talk about your project',
    text: 'Tell us about your challenge, and our team will get back to you within two working days.',
    form: {
      name: 'Name',
      email: 'Work email',
      company: 'Company',
      phone: 'Phone',
      service: 'Service of interest',
      servicePrompt: 'Choose a service',
      message: 'Message',
      submit: 'Submit',
      thanks: 'Thank you. Your message is with our team, and we’ll get back to you within two working days.',
      invalid: 'Please add your name, a valid work email and a message.',
      error: 'That didn’t go through. Please try again in a minute, or email us directly.',
    },
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    addressLabel: 'Address',
  },
}

/* Holding notes until Pibyte publishes its own: deliberately not legal
   text written on its behalf. */
const LEGAL: Site['legal'] = {
  privacy: {
    title: 'Privacy policy',
    body: 'We are preparing our privacy policy and will publish it here.\n\nUntil then, if you have a question about how we handle the information you send us, please write to us using the contact details on our home page.',
  },
  terms: {
    title: 'Terms of use',
    body: 'We are preparing our terms of use and will publish them here.\n\nUntil then, if you have a question about using this website, please write to us using the contact details on our home page.',
  },
}

/* The page for an address that doesn't exist (app/global-not-found.tsx). */
const NOT_FOUND: Site['notFound'] = {
  eyebrow: 'Page not found',
  heading: 'There’s nothing at this address.',
  text: 'The link may be mistyped, or the page may have moved.',
  button: 'Back to the home page',
}

/* Everything in Site settings but the contact details and legal pages. */
const SITE_COPY: Omit<SiteContent, 'contact' | 'legal'> = {
  seo: {
    siteName: 'Pibyte',
    title: 'Pibyte | Enterprise AI, built for your business',
    description:
      'Pibyte designs, builds and deploys specialised AI models trained on your data and run in your own environment.',
  },
  nav: NAV,
  headerCta: 'Talk to us',
  menuCta: 'Talk to us',
  ctaHref: '#contact',
  footer: {
    tagline: 'Pibyte. Enterprise-specific intelligence.',
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Industries', href: '#industries' },
      { label: 'About', href: '#about' },
      { label: 'Careers', href: '#careers' },
      { label: 'Contact', href: '#contact' },
    ],
    copyright: '© 2026 Pibyte. All rights reserved.',
    legalLinks: [
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Terms of use', href: '/terms' },
    ],
  },
  notFound: NOT_FOUND,
}

/* Pibyte's contact details, shown in the contact section and used by the
   careers button until it has a link of its own. */
const CONTACT: Site['contact'] = { email: 'pibyteai@gmail.com', phone: '+91 99717 62502', location: 'New Delhi, India' }

/* Fields an earlier edition stored that this one no longer has. Payload
   replaces each tab it writes, but leaves keys outside its schema alone, so
   they are removed here to keep the stored documents clean. */
const OBSOLETE_HOME = ['proof', 'productsBeforeAbout', 'productsAfterAbout', 'insights', 'close']

/* Runs on every start (Payload's onInit), so it reads first and writes only
   when the database is new, a first run stopped part-way, or the database
   holds an older edition of the content. */
export async function seed(payload: Payload): Promise<void> {
  const needsAdmin = (await payload.count({ collection: 'users' })).totalDocs === 0
  const home = await payload.findGlobal({ slug: 'home', depth: 0 })
  const needsContent = !home?.hero?.headline
  const edition = home?.contentVersion ?? 1
  const needsUpgrade = !needsContent && edition < CONTENT_VERSION
  if (!needsAdmin && !needsContent && !needsUpgrade) return

  await settleIndexes(payload)
  if (needsAdmin) await putAdmin(payload)
  if (needsContent) await seedContent(payload)
  else if (needsUpgrade) {
    if (edition < COPY_VERSION) await upgradeContent(payload, home)
    /* Site settings can't be saved while a required field is empty, so the
       not-found page's words go in before anything else writes there. */
    await giveNotFound(payload)
    if (edition < CONTACT_VERSION) await giveContact(payload)
    if (edition < WHY_ICONS_VERSION) await giveWhyIcons(payload)
    if (edition < ADMIN_VERSION && !needsAdmin) await putAdmin(payload)
    await retry(() => payload.updateGlobal({ slug: 'home', data: { contentVersion: CONTENT_VERSION }, context: ctx }))
  }
}

/* MongoDB builds each collection and its indexes in the background as
   Payload connects. On an empty database the first writes below would have
   to create collections inside a transaction while those builds hold locks,
   and MongoDB gives a transaction only 5 ms to get a lock (LockTimeout,
   code 24). So wait for the builds first: Mongoose's Model.init() returns
   the one already under way. Adapters without Mongoose models skip this. */
async function settleIndexes(payload: Payload) {
  type Model = { init?: () => Promise<unknown> }
  const db = payload.db as unknown as {
    collections?: Record<string, Model>
    versions?: Record<string, Model>
    globals?: Model
  }
  const models = [...Object.values(db.collections ?? {}), ...Object.values(db.versions ?? {}), db.globals]
  await Promise.all(
    models.map(async (m) => {
      if (typeof m?.init === 'function') await m.init()
    }),
  )
}

/* MongoDB marks lock timeouts and write conflicts in a transaction as
   transient: the whole transaction may simply be tried again. */
function transient(e: unknown): boolean {
  const err = e as { code?: number; errorLabels?: string[]; hasErrorLabel?: (l: string) => boolean; cause?: unknown }
  if (!err || typeof err !== 'object') return false
  if (err.code === 24 || err.code === 112 || err.code === 251) return true
  if (err.hasErrorLabel?.('TransientTransactionError') || err.errorLabels?.includes('TransientTransactionError')) return true
  return err.cause ? transient(err.cause) : false
}

async function retry<T>(write: () => Promise<T>): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await write()
    } catch (e) {
      if (attempt >= 6 || !transient(e)) throw e
      await new Promise((r) => setTimeout(r, 150 * 2 ** attempt))
    }
  }
}

/* A second process seeding at the same moment (two cold starts) hits the
   unique email first; the other's account is then used. MongoDB says so
   with code 11000; Payload's adapter turns that into a ValidationError whose
   field errors say "Value must be unique", and its own create into "already
   registered". */
function duplicate(e: unknown): boolean {
  const err = e as { code?: number; cause?: unknown; message?: string; data?: { errors?: { message?: string }[] } }
  if (!err || typeof err !== 'object') return false
  if (err.code === 11000 || /duplicate key|unique/i.test(err.message ?? '')) return true
  if (err.data?.errors?.some((x) => /unique|already registered/i.test(x.message ?? ''))) return true
  return err.cause ? duplicate(err.cause) : false
}

/* Site settings first and the home page last: the home page's headline is
   what marks the content as done, so a first run that stopped part-way is
   finished on the next start, and a finished one is never touched again. */
async function seedContent(payload: Payload) {
  payload.logger.info('Seeding the Pibyte content.')
  const site: SiteContent = { ...structuredClone(SITE_COPY), contact: { ...CONTACT }, legal: structuredClone(LEGAL) }
  await retry(() => payload.updateGlobal({ slug: 'site', data: site, context: ctx }))
  const home: HomeContent = { ...structuredClone(PAGE), team: structuredClone(TEAM), contentVersion: CONTENT_VERSION }
  await retry(() => payload.updateGlobal({ slug: 'home', data: home, context: ctx }))
}

/* A database seeded with an earlier edition. The page's copy is replaced
   with this edition's (the earlier copy stays in each global's version
   history, so it can be compared and restored); what the site's owner
   entered themselves is kept: the contact details and the team. The
   edition is recorded last, so this runs once. */
async function upgradeContent(payload: Payload, home: Home) {
  payload.logger.info(`Replacing the page copy with edition ${COPY_VERSION} of the Pibyte content.`)
  const site = await payload.findGlobal({ slug: 'site', depth: 0 })
  const contact: Site['contact'] = {
    email: site.contact?.email || CONTACT.email,
    phone: site.contact?.phone ?? CONTACT.phone,
    location: site.contact?.location || CONTACT.location,
  }
  const legal: Site['legal'] = {
    privacy: site.legal?.privacy?.body ? site.legal.privacy : LEGAL.privacy,
    terms: site.legal?.terms?.body ? site.legal.terms : LEGAL.terms,
  }
  await retry(() =>
    payload.updateGlobal({ slug: 'site', data: { ...structuredClone(SITE_COPY), contact, legal }, context: ctx }),
  )
  await unset(payload, 'site', ['footer.legal'])

  const team = home.team?.heading && home.team.members?.length ? home.team : TEAM
  await unset(payload, 'home', OBSOLETE_HOME)
  await retry(() =>
    payload.updateGlobal({
      slug: 'home',
      data: { ...structuredClone(PAGE), team: structuredClone(team), contentVersion: COPY_VERSION },
      context: ctx,
    }),
  )
}

/* Edition 4: Pibyte's contact email and phone replace whatever is stored
   (until now, the placeholders), once; the address is kept. The previous
   details stay in Site settings' version history. The edition is recorded
   last, so a run that stops part-way is finished on the next start, and a
   finished one never touches the contact details again. */
async function giveContact(payload: Payload) {
  payload.logger.info("Putting Pibyte's contact email and phone in Site settings.")
  const site = await payload.findGlobal({ slug: 'site', depth: 0 })
  const contact: Site['contact'] = {
    email: CONTACT.email,
    phone: CONTACT.phone,
    location: site.contact?.location || CONTACT.location,
  }
  await retry(() => payload.updateGlobal({ slug: 'site', data: { contact }, context: ctx }))
  await retry(() => payload.updateGlobal({ slug: 'home', data: { contentVersion: CONTACT_VERSION }, context: ctx }))
}

/* Edition 5: the not-found page's words, which used to be written in its
   file, go into Site settings, unless the database already has some. The
   edition is recorded by seed() once every step has run, so a run that
   stops part-way is finished on the next start. */
async function giveNotFound(payload: Payload) {
  const site = await payload.findGlobal({ slug: 'site', depth: 0 })
  if (site.notFound?.heading) return
  payload.logger.info('Putting the not-found page’s words in Site settings.')
  await retry(() => payload.updateGlobal({ slug: 'site', data: { notFound: { ...NOT_FOUND } }, context: ctx }))
}

/* Edition 6: each reason to choose Pibyte gets the drawing this edition
   gives a reason of that name. Reasons with a drawing already, and any an
   editor has renamed or added, are left as they are. The edition is
   recorded by seed(). */
async function giveWhyIcons(payload: Payload) {
  const home = await payload.findGlobal({ slug: 'home', depth: 0 })
  const byName = new Map((PAGE.why.items ?? []).map((r) => [r.name.toLowerCase(), r.icon]))
  const items = home.why?.items ?? []
  let given = 0
  const next = items.map((r) => {
    const icon = byName.get(r.name.trim().toLowerCase())
    if (r.icon || !icon) return r
    given++
    return { ...r, icon }
  })
  if (!given) return
  payload.logger.info(`Giving ${given} of the reasons under "Why us" their drawings.`)
  await retry(() => payload.updateGlobal({ slug: 'home', data: { why: { ...home.why, items: next } }, context: ctx }))
}

/* Removes stored keys the schema no longer has, straight on the MongoDB
   collection that holds the globals. Adapters without one skip this. */
async function unset(payload: Payload, globalType: string, paths: string[]) {
  type Raw = { updateOne: (filter: object, update: object) => Promise<unknown> }
  const model = (payload.db as unknown as { globals?: { collection?: Raw } }).globals
  if (!model?.collection || !paths.length) return
  await model.collection.updateOne({ globalType }, { $unset: Object.fromEntries(paths.map((p) => [p, ''])) })
}

/* Puts in the admin account: creates it, or, if an account with its email
   is already there, makes that one an admin with the starting password and
   signs it out everywhere. Runs on a database with no accounts, and once on
   a database seeded before edition 7. Other accounts are left as they are.

   The account is written straight to the database, in one write, because
   Payload's own create only takes a password as typed. */
async function putAdmin(payload: Payload) {
  const login = { hash: ADMIN.hash, salt: ADMIN.salt, loginAttempts: 0, lockUntil: null }
  const { docs } = await payload.find({
    collection: 'users',
    where: { email: { equals: ADMIN.email } },
    limit: 1,
    depth: 0,
    pagination: false,
    overrideAccess: true,
  })
  if (docs[0]) {
    const id = docs[0].id
    await retry(() =>
      payload.db.updateOne({ collection: 'users', id, data: { ...login, role: 'admin', sessions: [] }, returning: false }),
    )
    payload.logger.info(`Made ${ADMIN.email} an admin with the starting password.`)
  } else {
    try {
      await retry(() =>
        payload.db.create({
          collection: 'users',
          data: { email: ADMIN.email, name: ADMIN.name, role: 'admin', ...login },
          returning: false,
        }),
      )
      payload.logger.info(`Created the admin account, ${ADMIN.email}.`)
    } catch (e) {
      if (!duplicate(e)) throw e
      return
    }
  }
  payload.logger.warn(`Sign in at /admin as ${ADMIN.email} and change its password: Account → Change Password.`)
}
