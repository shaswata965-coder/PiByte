import type { Payload } from 'payload'

import type { Home, Product, Site } from '../payload-types'

/* First start: fill an empty database with PiByte's page, written from the
   PiByte pitch deck, and create the first admin. Each part runs only until
   it has been done once, so a restart never overwrites an edit.

   Edition 2 added the detail under each capability and the Design partners,
   Figures, Approach, Industries, Selected work and Research notes content. A
   database seeded with edition 1 is given those once (upgradeContent), into
   empty places only.

   PLACEHOLDERS. The design partners, the figures under "Why PiByte", the
   industry figures, the case studies, their client names and figures, the
   quote and the research notes are realistic sample content, not facts. The
   README lists them: replace or remove each before launch. The contact
   details are placeholders too. */

const ctx = { skipRevalidate: true }
const CONTENT_VERSION = 2

type ProductSeed = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>

const PRODUCTS: ProductSeed[] = [
  {
    name: 'Models',
    slug: 'models',
    title: 'Small Language Models',
    navBlurb: 'Specialized models built on your own data',
    menuDescription: 'Small Language Models that know your terms, documents and workflows',
    headline: 'A small model that knows your documents, your terms and your workflows.',
    body: 'We start from your problem, not a favourite model. A compact open-weight base is adapted to your documents, terminology and tasks through fine-tuning, parameter-efficient training and retrieval, then distilled until it is as small as the job allows.',
    specs: [
      { label: 'Base model', value: '1–8B open-weight, chosen per task' },
      { label: 'Adaptation', value: 'LoRA or full fine-tune, RAG, distillation' },
      { label: 'You receive', value: 'Weights, evaluation report, serving image' },
    ],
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
    body: 'Before a model ships, it is tested on a benchmark built from your own data: domain accuracy, hallucination, privacy leakage, robustness, latency and cost, each with a threshold you sign off. The same suite runs again on every update.',
    specs: [
      { label: 'Suites', value: 'Accuracy, hallucination, PII, robustness' },
      { label: 'Release gates', value: 'Thresholds you approve, per release' },
      { label: 'Cadence', value: 'Re-run on every model update' },
    ],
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
    body: 'An enterprise is made of relationships: parts and suppliers, policies and clauses, assets and incidents. We extract them into a knowledge graph and pair it with a language model, so an answer can follow the connections, not only the text.',
    specs: [
      { label: 'Sources', value: 'PDFs, wikis, tickets, ERP and CMMS exports' },
      { label: 'Structure', value: 'Entities, relations and their provenance' },
      { label: 'Queries', value: 'Natural language over graph and text' },
    ],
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
    body: 'Products launch, policies change, new terms appear. Continual learning lets the model take in what changed without forgetting what it knew, in minutes rather than a retraining run, and every update is evaluated before it goes live.',
    specs: [
      { label: 'Updates', value: 'Weekly or on change, in minutes' },
      { label: 'Forgetting', value: 'Measured on a held-out retention set' },
      { label: 'Rollback', value: 'Every version kept and reversible' },
    ],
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
    body: 'Compressed, quantized and served inside your perimeter: your private cloud, your data centre or an air-gapped network. No prompt or document leaves it, and the model is yours to run.',
    specs: [
      { label: 'Targets', value: 'Private cloud, on-premise, air-gapped' },
      { label: 'Compression', value: '8- and 4-bit quantization, distillation' },
      { label: 'Operations', value: 'Monitoring, audit logs, versioned rollouts' },
    ],
    ctas: [{ label: 'Plan a deployment', href: '#contact', style: 'solid' }],
    picture: 'deployment',
    room: 'fog',
    menuOrder: 50,
  },
]

/* Two capabilities, the statement, three more. */
const BEFORE_ABOUT = ['models', 'evaluation']
const AFTER_ABOUT = ['knowledge', 'learning', 'deployment']

/* Placeholder: fictional names, to be replaced by real design partners or
   removed (empty the list in the admin to hide the strip). */
const PROOF: Home['proof'] = {
  label: 'Design partners and pilots across five industries',
  names: ['Vantora Insurance', 'Kelvar Engineering', 'Orvane Health', 'Tessaline Bank', 'Halvion Motors', 'Corvana Logistics', 'Mirevo Energy', 'Quellis Biotech'].map(
    (name) => ({ name }),
  ),
}

/* Placeholder figures. */
const STATS: NonNullable<Home['about']['stats']> = [
  { value: '3B', label: 'parameters in a typical production model, not 70B' },
  { value: '−90%', label: 'serving cost against a general-purpose model API' },
  { value: '180 ms', label: 'p95 latency on a single GPU in your data centre' },
  { value: '0', label: 'documents or prompts sent outside your network' },
]

const APPROACH: Home['approach'] = {
  eyebrow: 'How we work',
  heading: 'From your problem to a model in production, and back again.',
  intro:
    'Every engagement runs on one loop. It starts from your data and your requirements, and it doesn’t stop at deployment: models in production are monitored, measured and improved as your business changes.',
  steps: [
    { name: 'Understand', text: 'Map the workflow, the data and what success means: accuracy, privacy, latency and cost.' },
    { name: 'Build', text: 'Assemble training and evaluation data, and choose a base architecture for the task.' },
    { name: 'Adapt', text: 'Fine-tune, retrieve and structure until the model speaks your domain.' },
    { name: 'Evaluate', text: 'Test on a benchmark built from your data, against thresholds you sign off.' },
    { name: 'Optimize', text: 'Distil, prune and quantize to the smallest model that still passes.' },
    { name: 'Deploy', text: 'Serve it in your cloud or data centre, behind your own access controls.' },
    { name: 'Monitor', text: 'Track quality, drift, latency and cost in production.' },
    { name: 'Improve', text: 'Feed new knowledge back through continual learning, and go round again.' },
  ],
  toolkitHeading: 'The toolkit, chosen per problem',
  toolkit: [
    'Domain adaptation',
    'Full fine-tuning',
    'LoRA and PEFT',
    'Retrieval-augmented generation',
    'Knowledge graphs',
    'Graph neural networks',
    'Synthetic data',
    'Knowledge distillation',
    'Quantization',
    'Pruning',
    'Continual learning',
    'Privacy-aware training',
    'Federated learning',
    'Domain-specific evaluation',
    'Inference optimization',
    'Private deployment',
  ].map((name) => ({ name })),
  engagementsHeading: 'Four ways to start',
  engagements: [
    {
      name: 'Feasibility study',
      duration: '2–4 weeks',
      text: 'Is this problem worth a model? We audit your data, agree how success will be measured and build a first baseline to beat.',
      deliverables: 'Data audit · baseline model · go/no-go report',
    },
    {
      name: 'Proof of concept',
      duration: '6–8 weeks',
      text: 'A working model on your data, evaluated against your requirements and against a general-purpose model, with the cost of running each.',
      deliverables: 'Prototype model · benchmark · cost model',
    },
    {
      name: 'Pilot',
      duration: '3–4 months',
      text: 'The model connected to one real workflow and its users, deployed in your environment and measured in use.',
      deliverables: 'Deployed model · integration · runbook',
    },
    {
      name: 'Production and improvement',
      duration: 'Ongoing',
      text: 'Monitoring, continual updates and re-evaluation on every release, under an annual support agreement.',
      deliverables: 'SLA · monthly updates · audit trail',
    },
  ],
}

/* The use cases follow the deck's target markets; the figures are
   placeholders. */
const INDUSTRIES: Home['industries'] = {
  eyebrow: 'Industries',
  heading: 'Built for industries where generic AI falls short.',
  intro:
    'We work where proprietary knowledge, strict privacy and narrow, repetitive tasks make a specialized model the better choice than a general one.',
  items: [
    {
      tab: 'Financial services',
      name: 'Banking, financial services and insurance',
      summary: 'Regulated, document-heavy work where every answer must be traceable and the data must stay in your control.',
      useCases: [
        'Claims and underwriting assistants grounded in policy wordings',
        'Compliance review against regulator circulars and internal policy',
        'Research summaries over filings, analyst notes and call transcripts',
        'Risk analysis that joins structured data with documents',
      ].map((text) => ({ text })),
      metrics: [{ value: '−87%', label: 'cost per query against a general-purpose API' }],
    },
    {
      tab: 'Manufacturing',
      name: 'Engineering and manufacturing',
      summary: 'Manuals, drawings, maintenance records and equipment knowledge that no public model has ever seen.',
      useCases: [
        'Maintenance copilots over manuals, logs and work orders',
        'Spec and drawing reconciliation across revisions',
        'Root-cause search across incidents and field reports',
        'Part and supplier graphs for recall impact',
      ].map((text) => ({ text })),
      metrics: [{ value: '41%', label: 'faster fault diagnosis on the shop floor' }],
    },
    {
      tab: 'Life sciences',
      name: 'Healthcare and life sciences',
      summary: 'Scientific literature and biomedical knowledge, with the validation and safety these fields demand.',
      useCases: [
        'Literature and trial-document search for research teams',
        'Biomedical entity extraction into knowledge graphs',
        'Drafting support for protocols and regulatory documents',
        'Research automation, checked against expert review',
      ].map((text) => ({ text })),
      metrics: [{ value: '3,000', label: 'new papers absorbed each week' }],
    },
    {
      tab: 'Technology',
      name: 'Technology companies',
      summary: 'Strong engineering teams that need research depth without building a research group of their own.',
      useCases: [
        'Compressing models for on-device and edge features',
        'Custom architectures, benchmarks and ablation studies',
        'Evaluation suites for LLM products',
        'Research support on hard machine learning problems',
      ].map((text) => ({ text })),
      metrics: [{ value: '4×', label: 'smaller model at equal task accuracy' }],
    },
    {
      tab: 'Public sector',
      name: 'Government and public sector',
      summary: 'Sovereign data, private infrastructure and local languages, with every decision auditable.',
      useCases: [
        'Air-gapped assistants over policy and case files',
        'Local-language models for citizen services',
        'Classifying and routing documents at scale',
        'Decision support with a complete audit trail',
      ].map((text) => ({ text })),
      metrics: [{ value: '100%', label: 'of processing on government infrastructure' }],
    },
  ],
}

/* Placeholder case studies: fictional clients, people and figures. */
const WORK: Home['work'] = {
  eyebrow: 'Selected work',
  heading: 'Smaller models, measured results.',
  intro:
    'A few recent engagements, from proof of concept to production. Every figure comes from the client’s own benchmark, agreed before the work began.',
  cases: [
    {
      client: 'Vantora Insurance',
      industry: 'Insurance',
      title: 'A 3B claims model that answers from the policy wording',
      summary:
        'Replaced a general-purpose API for first-line claims questions. Fine-tuned on 40,000 resolved claims, grounded in 1,200 policy documents, and served from the insurer’s private cloud.',
      metrics: [
        { value: '94%', label: 'answers grounded in a cited source' },
        { value: '−87%', label: 'cost per query' },
        { value: '180 ms', label: 'p95 latency' },
      ],
    },
    {
      client: 'Kelvar Engineering',
      industry: 'Manufacturing',
      title: 'A maintenance copilot over thirty years of manuals',
      summary:
        'A graph of 210,000 parts, assets and incidents, linked to manuals and work orders. Technicians query it on the shop floor; it runs on two GPUs inside the plant.',
      metrics: [
        { value: '41%', label: 'faster fault diagnosis' },
        { value: '210k', label: 'linked entities' },
        { value: '0', label: 'documents leave the plant' },
      ],
    },
    {
      client: 'Orvane Health',
      industry: 'Life sciences',
      title: 'Biomedical search that keeps up with the literature',
      summary:
        'Continual updates take in about 3,000 new papers a week without a full retrain. Each update is tested against an expert-labelled set before it replaces the last.',
      metrics: [
        { value: '14 min', label: 'per weekly update' },
        { value: '−0.3 pts', label: 'forgetting on held-out topics' },
        { value: '+11 pts', label: 'against a model left unchanged' },
      ],
    },
  ],
  quote: {
    text: 'PiByte didn’t sell us a bigger model. They built a smaller one that knows our policies, runs where our data already lives, and came with the numbers to prove it.',
    name: 'Meera Iyer',
    role: 'Head of Claims Transformation, Vantora Insurance',
  },
}

/* The research areas follow the deck. The notes are placeholders, credited
   to no one in particular: replace them with real writing. */
const INSIGHTS: Home['insights'] = {
  areasHeading: 'Where our research goes deep',
  areas: [
    {
      name: 'Efficient adaptation',
      text: 'Strong domain performance from smaller models, less data and less memory: parameter-efficient training, distillation and compression.',
    },
    { name: 'Continual learning', text: 'Models that take in new knowledge without forgetting the old, and without retraining from scratch.' },
    { name: 'Trustworthy AI', text: 'Privacy-aware and federated learning, fairness, and controls for sensitive deployments.' },
    {
      name: 'Structured intelligence',
      text: 'Language models combined with graphs and structured representations of how an enterprise connects.',
    },
    { name: 'Evaluation science', text: 'Domain benchmarks for accuracy, hallucination, robustness, privacy, latency and cost.' },
    { name: 'Scientific AI', text: 'Turning engineering and scientific problems into formulations a model can learn.' },
  ],
  notesHeading: 'Notes from the lab',
  notes: [
    {
      title: 'Why a 3B model beat a 70B one on a claims benchmark',
      tag: 'Evaluation',
      date: 'Nov 2026',
      readTime: '8 min',
      summary: 'What a domain benchmark measures that a public leaderboard doesn’t, and the two places the small model still loses.',
    },
    {
      title: 'Continual learning without forgetting: a working recipe',
      tag: 'Continual learning',
      date: 'Oct 2026',
      readTime: '12 min',
      summary: 'Replay, regularization and a retention set: how weekly updates keep what the model already knew.',
    },
    {
      title: '4-bit and still accurate: quantizing domain models for one GPU',
      tag: 'Efficiency',
      date: 'Sep 2026',
      readTime: '10 min',
      summary: 'Calibration data matters more than the method. Results across five quantization schemes on three domain tasks.',
    },
    {
      title: 'Graphs and language models for parts, suppliers and recalls',
      tag: 'Structured intelligence',
      date: 'Aug 2026',
      readTime: '9 min',
      summary: 'When the answer is a path through your business, not a paragraph in a document.',
    },
  ],
}

const HOME: Omit<Home, 'id' | 'productsBeforeAbout' | 'productsAfterAbout' | 'createdAt' | 'updatedAt'> = {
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
  proof: PROOF,
  about: {
    heading: 'Enterprise-specific intelligence',
    thesis:
      'Why are we here? Because general-purpose AI is not the same as enterprise-ready AI. A large model can know a little about everything and still miss your procedures, your products and your risk policies, while your data leaves your control and every answer costs more than the task needs. So we build models around each enterprise: specialized, efficient, private, and measured against your own requirements. Not the largest model. The right model for your problem.',
    finePrint:
      'PiByte is a deep-technology AI company. Our team of researchers and faculty associated with IIT Delhi works across Machine Learning, optimization, graph learning, generative models, privacy-aware AI, continual learning and scientific AI.',
    stats: STATS,
  },
  approach: APPROACH,
  industries: INDUSTRIES,
  work: WORK,
  research: {
    name: 'Applied research',
    description:
      'Some problems can’t be solved with an API call. We work below the application layer: on architectures, training, optimization and evaluation.',
    ctaLabel: 'Bring us a hard problem',
    ctaHref: '#contact',
    note: 'Research consulting, feasibility studies, proofs of concept, algorithm design and model evaluation.',
  },
  insights: INSIGHTS,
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
  contentVersion: CONTENT_VERSION,
}

const SITE: Omit<Site, 'id' | 'createdAt' | 'updatedAt'> = {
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
   when the database is new, a first run stopped part-way, or the database
   holds an older edition of the content. */
export async function seed(payload: Payload): Promise<void> {
  const needsAdmin = (await payload.count({ collection: 'users' })).totalDocs === 0
  const home = await payload.findGlobal({ slug: 'home', depth: 0 })
  const needsContent = !home?.hero?.headline
  const needsUpgrade = !needsContent && (home.contentVersion ?? 1) < CONTENT_VERSION
  if (!needsAdmin && !needsContent && !needsUpgrade) return

  await settleIndexes(payload)
  if (needsAdmin) await seedAdmin(payload)
  if (needsContent) await seedContent(payload)
  else if (needsUpgrade) await upgradeContent(payload, home)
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

const bySlug = async (payload: Payload, slug: string) =>
  (await payload.find({ collection: 'products', where: { slug: { equals: slug } }, limit: 1, depth: 0, pagination: false }))
    .docs[0]

/* Each capability is created only if its slug is missing, and the home page
   is written last, so a first run that stopped part-way is finished on the
   next start, and a finished one is never touched again. */
async function seedContent(payload: Payload) {
  payload.logger.info('Seeding the PiByte content.')
  const ids: Record<string, Product['id']> = {}
  for (const p of PRODUCTS) {
    let doc = await bySlug(payload, p.slug)
    if (!doc) {
      try {
        doc = await retry(() => payload.create({ collection: 'products', data: structuredClone(p), context: ctx }))
      } catch (e) {
        if (!duplicate(e)) throw e
        doc = await bySlug(payload, p.slug)
        if (!doc) throw e
      }
    }
    ids[p.slug] = doc.id
  }
  await retry(() => payload.updateGlobal({ slug: 'site', data: structuredClone(SITE), context: ctx }))
  await retry(() =>
    payload.updateGlobal({
      slug: 'home',
      data: {
        ...structuredClone(HOME),
        productsBeforeAbout: BEFORE_ABOUT.map((s) => ids[s]),
        productsAfterAbout: AFTER_ABOUT.map((s) => ids[s]),
      },
      context: ctx,
    }),
  )
}

/* A database seeded with an earlier edition: add what this edition brought,
   only where the place is still empty, then record the edition so it never
   runs again (an editor who later empties a list keeps it empty). */
async function upgradeContent(payload: Payload, home: Home) {
  payload.logger.info(`Adding edition ${CONTENT_VERSION} of the PiByte content where it is missing.`)
  for (const p of PRODUCTS) {
    const doc = await bySlug(payload, p.slug)
    if (!doc || doc.body || doc.specs?.length) continue
    await retry(() =>
      payload.update({
        collection: 'products',
        id: doc.id,
        data: { body: p.body, specs: structuredClone(p.specs) },
        context: ctx,
      }),
    )
  }
  const data: Partial<Home> = { contentVersion: CONTENT_VERSION }
  if (!home.proof?.label) data.proof = structuredClone(PROOF)
  if (!home.about?.stats?.length) data.about = { ...home.about, stats: structuredClone(STATS) }
  if (!home.approach?.heading) data.approach = structuredClone(APPROACH)
  if (!home.industries?.heading) data.industries = structuredClone(INDUSTRIES)
  if (!home.work?.heading) data.work = structuredClone(WORK)
  if (!home.insights?.areasHeading) data.insights = structuredClone(INSIGHTS)
  await retry(() => payload.updateGlobal({ slug: 'home', data, context: ctx }))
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
