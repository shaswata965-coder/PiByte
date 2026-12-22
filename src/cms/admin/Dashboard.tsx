import { Link } from '@payloadcms/ui'
import type { WidgetServerProps } from 'payload'

/* The admin's dashboard (payload.config.ts, admin.dashboard): a welcome
   with the three places editors go, the latest enquiries, and how editing
   works here. Server components: each reads what it shows with the signed-
   in person's own access, every time the dashboard opens. */

const ago = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
function since(iso?: string | null): string {
  if (!iso) return 'Not saved yet'
  const s = (new Date(iso).getTime() - Date.now()) / 1000
  const steps: [Intl.RelativeTimeFormatUnit, number][] = [
    ['second', 60],
    ['minute', 60],
    ['hour', 24],
    ['day', 30],
    ['month', 12],
    ['year', Infinity],
  ]
  let v = s
  for (const [unit, size] of steps) {
    if (Math.abs(v) < size) return `Saved ${ago.format(Math.round(v), unit)}`
    v /= size
  }
  return 'Saved'
}
const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}
const PAGE = 'M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5zM4 9h16M8 13h8M8 16h5'
const SLIDERS = 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4'
const INBOX = 'M4 13.5 6.2 5.6A1.5 1.5 0 0 1 7.6 4.5h8.8a1.5 1.5 0 0 1 1.4 1.1L20 13.5V18a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18zM4 13.5h4.5l1.5 2.5h4l1.5-2.5H20'
const OUT = 'M14 4h6v6M20 4l-9 9M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10'

export async function Welcome({ req, user }: WidgetServerProps) {
  const admin = req.payload.config.routes.admin
  const [home, site, fresh] = await Promise.all([
    req.payload.findGlobal({ slug: 'home', depth: 0, req, overrideAccess: false }),
    req.payload.findGlobal({ slug: 'site', depth: 0, req, overrideAccess: false }),
    req.payload.count({ collection: 'enquiries', where: { status: { equals: 'new' } }, req, overrideAccess: false }),
  ])
  const name = (user && 'name' in user && typeof user.name === 'string' && user.name.trim()) || user?.email
  return (
    <section className="pb-card pb-welcome" aria-labelledby="pb-welcome-h">
      <div className="pb-welcome__head">
        <p className="pb-eyebrow">Pibyte CMS</p>
        <h2 id="pb-welcome-h">Welcome back{name ? `, ${String(name).split(' ')[0]}` : ''}</h2>
        <p className="pb-muted">
          Every word on the site is edited here. Open a page and the live preview shows your changes as you type; Save
          publishes them.
        </p>
      </div>
      <div className="pb-tiles">
        <Link className="pb-tile" href={`${admin}/globals/home`}>
          <span className="pb-tile__icon">
            <Icon d={PAGE} />
          </span>
          <span className="pb-tile__title">Home page</span>
          <span className="pb-tile__text">Twelve sections, from the opener to contact.</span>
          <span className="pb-tile__meta">{since(home.updatedAt)}</span>
        </Link>
        <Link className="pb-tile" href={`${admin}/globals/site`}>
          <span className="pb-tile__icon">
            <Icon d={SLIDERS} />
          </span>
          <span className="pb-tile__title">Site settings</span>
          <span className="pb-tile__text">Header, footer, contact details, legal pages and search.</span>
          <span className="pb-tile__meta">{since(site.updatedAt)}</span>
        </Link>
        <Link className="pb-tile" href={`${admin}/collections/enquiries`}>
          <span className="pb-tile__icon">
            <Icon d={INBOX} />
          </span>
          <span className="pb-tile__title">
            Enquiries {fresh.totalDocs ? <span className="pb-badge">{fresh.totalDocs} new</span> : null}
          </span>
          <span className="pb-tile__text">What visitors send with the contact form.</span>
          <span className="pb-tile__meta">{fresh.totalDocs ? 'Waiting for a reply' : 'All caught up'}</span>
        </Link>
        <a className="pb-tile pb-tile--quiet" href="/" target="_blank" rel="noopener">
          <span className="pb-tile__icon">
            <Icon d={OUT} />
          </span>
          <span className="pb-tile__title">View the site</span>
          <span className="pb-tile__text">The published site, in a new tab.</span>
          <span className="pb-tile__meta">Opens in a new tab</span>
        </a>
      </div>
    </section>
  )
}

const STATUS: Record<string, string> = { new: 'New', contacted: 'Contacted', closed: 'Closed' }

export async function LatestEnquiries({ req }: WidgetServerProps) {
  const admin = req.payload.config.routes.admin
  const { docs, totalDocs } = await req.payload.find({
    collection: 'enquiries',
    limit: 6,
    sort: '-createdAt',
    depth: 0,
    req,
    overrideAccess: false,
  })
  return (
    <section className="pb-card pb-latest" aria-labelledby="pb-latest-h">
      <header className="pb-card__head">
        <h2 id="pb-latest-h">Latest enquiries</h2>
        {totalDocs ? (
          <Link className="pb-link" href={`${admin}/collections/enquiries`}>
            See all {totalDocs}
          </Link>
        ) : null}
      </header>
      {docs.length ? (
        <ul className="pb-rows">
          {docs.map((e) => (
            <li key={e.id}>
              <Link className="pb-row" href={`${admin}/collections/enquiries/${e.id}`}>
                <span className="pb-row__avatar" aria-hidden="true">
                  {(e.name || e.email || '?').trim().charAt(0).toUpperCase()}
                </span>
                <span className="pb-row__who">
                  <span className="pb-row__name">{e.name || e.email}</span>
                  <span className="pb-row__sub">
                    {[e.name ? e.email : null, e.company, e.service].filter(Boolean).join(' · ')}
                  </span>
                </span>
                <span className={`pb-status pb-status--${e.status}`}>{STATUS[e.status] ?? e.status}</span>
                <time className="pb-row__when" dateTime={e.createdAt}>
                  {day.format(new Date(e.createdAt))}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="pb-empty">No enquiries yet. They arrive here from the contact form on the home page.</p>
      )}
    </section>
  )
}

export function Guide() {
  return (
    <section className="pb-card pb-guide" aria-labelledby="pb-guide-h">
      <header className="pb-card__head">
        <h2 id="pb-guide-h">How editing works</h2>
      </header>
      <ol className="pb-steps">
        <li>
          <strong>Pick a tab.</strong> Each tab of the Home page is one section; the preview beside it jumps there.
        </li>
        <li>
          <strong>Type.</strong> The preview changes as you go. Nothing is public yet.
        </li>
        <li>
          <strong>Save.</strong> The site updates within a few seconds. Versions keeps the last 25 saves to go back to.
        </li>
      </ol>
    </section>
  )
}
