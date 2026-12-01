import type { Payload } from 'payload'

import type { Product } from '../payload-types'

/* First start: fill an empty database with PiByte's page, written from the
   PiByte pitch deck, and create the first admin. Each part runs only until
   it has been done once, so a restart never overwrites an edit.

   Nothing here claims a customer, a result or a figure the deck doesn't.
   The contact details are placeholders to replace in Site settings. */

const ctx = { skipRevalidate: true }

const PRODUCTS = [
  {
    name: 'Models',
    slug: 'models',
    title: 'Small Language Models',
    navBlurb: 'Specialized models built on your own data',
    menuDescription: 'Small Language Models that know your terms, documents and workflows',
    headline: 'A small model that knows your documents, your terms and your workflows.',
    ctas: [
      { label: 'Scope a model', href: '#contact', style: 'solid' },
      { label: 'See how we evaluate', href: '#evaluation', style: 'ghost' },
    ],
    picture: 'assistant',
    room: 'petrol',
    menuOrder: 10,
  },
  {
    name: 'Evaluation',
    slug: 'evaluation',
    title: 'Evaluation and trust',
    navBlurb: 'Accuracy, privacy and cost, measured your way',
    menuDescription: 'Benchmarks built on your data: accuracy, hallucination, privacy, latency and cost',
    headline: 'Measured against your requirements, not a public leaderboard.',
    ctas: [{ label: 'Plan an evaluation', href: '#contact', style: 'solid' }],
    picture: 'evaluation',
    room: 'olive',
    menuOrder: 20,
  },
  {
    name: 'Knowledge',
    slug: 'knowledge',
    title: 'Knowledge and graph intelligence',
    navBlurb: 'Documents and the relationships between them',
    menuDescription: 'Models that reason over your documents and how your business connects',
    headline: 'AI that reasons over how your business connects, not only what its documents say.',
    ctas: [{ label: 'Talk about your data', href: '#contact', style: 'solid' }],
    picture: 'knowledge',
    room: 'oxblood',
    menuOrder: 30,
  },
  {
    name: 'Learning',
    slug: 'learning',
    title: 'Continual learning',
    navBlurb: 'Models that keep up as your business changes',
    menuDescription: 'New products, policies and terms, learned without retraining from scratch',
    headline: 'New knowledge every week, without retraining from scratch.',
    ctas: [{ label: 'Keep a model current', href: '#contact', style: 'solid' }],
    picture: 'learning',
    room: 'dawn',
    menuOrder: 40,
  },
  {
    name: 'Deployment',
    slug: 'deployment',
    title: 'Private deployment',
    navBlurb: 'Your private cloud or your own data centre',
    menuDescription: 'Compressed, quantized models that run in your private cloud or on-premise',
    headline: 'Your data stays in your cloud. So does the model.',
    ctas: [{ label: 'Plan a deployment', href: '#contact', style: 'solid' }],
    picture: 'deployment',
    room: 'fog',
    menuOrder: 50,
  },
] as const

/* Two capabilities, the statement, three more. */
const BEFORE_ABOUT = ['models', 'evaluation']
const AFTER_ABOUT = ['knowledge', 'learning', 'deployment']

const HOME = {
  hero: {
    eyebrow: 'Research-grade AI for the enterprise',
    headline: 'Not the largest model. The right model for your business.',
    emailPlaceholder: 'Work email',
    buttonLabel: 'Talk to us',
    finePrint:
      'Small Language Models and specialized AI, built around your data and workflows and deployed in your own cloud. From researchers and faculty associated with IIT Delhi.',
    thanksMessage: 'Thanks. We have your address and will write to you shortly.',
    invalidMessage: 'Enter a work email, like name@company.com.',
    errorMessage: 'That didn’t go through. Please try again in a minute.',
  },
  about: {
    heading: 'Enterprise-specific intelligence',
    thesis:
      'Why are we here? Because general-purpose AI is not the same as enterprise-ready AI. A large model can know a little about everything and still miss your procedures, your products and your risk policies, while your data leaves your control and every answer costs more than the task needs. So we build models around each enterprise: specialized, efficient, private, and measured against your own requirements. Not the largest model. The right model for your problem.',
    finePrint:
      'PiByte is a deep-technology AI company. Our team of researchers and faculty associated with IIT Delhi works across Machine Learning, optimization, graph learning, generative models, privacy-aware AI, continual learning and scientific AI.',
  },
  research: {
    name: 'Applied research',
    description:
      'Some problems can’t be solved with an API call. We work below the application layer: on architectures, training, optimization and evaluation.',
    ctaLabel: 'Bring us a hard problem',
    ctaHref: '#contact',
    note: 'Research consulting, feasibility studies, proofs of concept, algorithm design and model evaluation.',
  },
  team: {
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
  },
  close: {
    lead: 'The right model for your',
    endings: [{ word: 'data.' }, { word: 'domain.' }, { word: 'workflows.' }, { word: 'infrastructure.' }],
    sub: 'Small Language Models, applied research and private deployment, from a team associated with IIT Delhi.',
    ctaLabel: 'Talk to us',
  },
}

const SITE = {
  seo: {
    title: 'PiByte — enterprise-specific AI',
    description:
      'PiByte builds Small Language Models and specialized AI around each enterprise’s data, workflows and infrastructure. A research team associated with IIT Delhi.',
  },
  headerCta: 'Talk to us',
  menuCta: 'Talk to us',
  /* Placeholders: replace in Site settings before launch. */
  contact: { email: 'hello@pibyte.example', phone: '+91 00000 00000', location: 'New Delhi, India' },
  footer: {
    legal:
      'The product pictures on this page are illustrations. The names, documents and figures in them are sample data, not results from a customer deployment.',
    copyright: '© 2026 PiByte',
  },
}

/* Runs on every start (Payload's onInit), so it reads first and writes only
   when the database is new or a first run stopped part-way. */
export async function seed(payload: Payload): Promise<void> {
  const needsAdmin = (await payload.count({ collection: 'users' })).totalDocs === 0
  const home = await payload.findGlobal({ slug: 'home', depth: 0 })
  const needsContent = !home?.hero?.headline
  if (!needsAdmin && !needsContent) return

  await settleIndexes(payload)
  if (needsAdmin) await seedAdmin(payload)
  if (needsContent) await seedContent(payload)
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
   unique slug or email first; the other's document is then used. */
function duplicate(e: unknown): boolean {
  const err = e as { code?: number; cause?: unknown; message?: string }
  if (!err || typeof err !== 'object') return false
  if (err.code === 11000 || /duplicate key|unique/i.test(err.message ?? '')) return true
  return err.cause ? duplicate(err.cause) : false
}

/* Each capability is created only if its slug is missing, and the home page
   is written last, so a first run that stopped part-way is finished on the
   next start, and a finished one is never touched again. */
async function seedContent(payload: Payload) {
  payload.logger.info('Seeding the PiByte content.')
  const ids: Record<string, Product['id']> = {}
  const bySlug = async (slug: string) =>
    (await payload.find({ collection: 'products', where: { slug: { equals: slug } }, limit: 1, depth: 0, pagination: false }))
      .docs[0]
  for (const p of PRODUCTS) {
    let doc = await bySlug(p.slug)
    if (!doc) {
      try {
        doc = await retry(() =>
          payload.create({ collection: 'products', data: { ...p, ctas: p.ctas.map((c) => ({ ...c })) }, context: ctx }),
        )
      } catch (e) {
        if (!duplicate(e)) throw e
        doc = await bySlug(p.slug)
        if (!doc) throw e
      }
    }
    ids[p.slug] = doc.id
  }
  await retry(() => payload.updateGlobal({ slug: 'site', data: SITE, context: ctx }))
  await retry(() =>
    payload.updateGlobal({
      slug: 'home',
      data: {
        ...HOME,
        productsBeforeAbout: BEFORE_ABOUT.map((s) => ids[s]),
        productsAfterAbout: AFTER_ABOUT.map((s) => ids[s]),
      },
      context: ctx,
    }),
  )
}

async function seedAdmin(payload: Payload) {
  const email = process.env.ADMIN_EMAIL
  const password = process.env.ADMIN_PASSWORD
  if (email && password) {
    try {
      await retry(() =>
        payload.create({
          collection: 'users',
          data: { email, password, name: 'Admin', role: 'admin' },
          context: ctx,
        }),
      )
      payload.logger.info(`Created the first admin, ${email}.`)
    } catch (e) {
      if (!duplicate(e)) throw e
    }
    return
  }
  /* With no account, /admin offers "create first user" to whoever arrives
     first. Fine on a laptop; never on a server. */
  if (process.env.NODE_ENV === 'production') {
    throw new Error(
      'No admin account exists and ADMIN_EMAIL / ADMIN_PASSWORD are not set. Refusing to start with first-user sign-up open to anyone.',
    )
  }
  payload.logger.warn('No admin yet: create one at /admin (development only), or set ADMIN_EMAIL and ADMIN_PASSWORD.')
}
