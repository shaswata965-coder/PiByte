'use client'

import { Component, useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

import type { Home, Site } from '@/payload-types'

import { Behaviours } from '../_components/Behaviours'
import { Footer } from '../_components/Footer'
import { Header } from '../_components/Header'
import { HomeMain } from '../_components/HomeMain'
import { LegalMain } from '../_components/LegalMain'
import { NotFoundMain } from '../_components/NotFoundMain'

/* The admin's live preview, inside its iframe (preview/page.tsx).

   It starts as the published page, tells the admin it is ready, and from
   then on the admin posts the whole form on every change (Payload's live
   preview, "payload-live-preview"), saved or not, which replaces the Home
   page or the Site settings shown here. The admin also says which tab is
   open (src/cms/admin/PreviewFocus.tsx, "pibyte-preview"): the preview
   switches to the page that tab is about and brings its section into view.

   Only messages from this origin, sent by the window that opened the
   preview, are read. Nothing here saves anything: the contact form doesn't
   send, and links don't leave the preview. */

type View = 'home' | 'legal' | 'notfound' | 'seo'
type Focus = { view: View; target?: string; label?: string; n: number }
type Data = { home: Home; site: Site }
type Ring = { top: number; left: number; width: number; height: number; n: number }

const FOCUS = 'pibyte-preview'
const LIVE = 'payload-live-preview'

export function LivePreview({ home, site }: Data) {
  const [data, setData] = useState<Data>({ home, site })
  const [focus, setFocus] = useState<Focus>({ view: 'home', n: 0 })
  const [note, setNote] = useState<{ text: string; n: number } | null>(null)
  const [ring, setRing] = useState<Ring | null>(null)
  const good = useRef<Data>({ home, site })
  const say = useCallback((text: string) => setNote((p) => ({ text, n: (p?.n ?? 0) + 1 })), [])

  /* No entrances in the preview: words typed into a headline would wait
     for one. Runs before Behaviours starts the page's scripts. */
  useLayoutEffect(() => {
    document.documentElement.classList.remove('at-on')
  }, [])

  /* Listen to the admin, then say we're ready for its form. */
  useEffect(() => {
    const host = window.opener ?? (window.parent !== window ? window.parent : null)
    if (!host) return
    const origin = window.location.origin
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== origin || e.source !== host || !e.data || typeof e.data !== 'object') return
      const m = e.data as { type?: string; data?: object; globalSlug?: string; view?: View; target?: string; label?: string }
      if (m.type === LIVE && m.data && (m.globalSlug === 'home' || m.globalSlug === 'site')) {
        const slug = m.globalSlug
        setData((d) => ({ ...d, [slug]: { ...d[slug], ...m.data } }))
      } else if (m.type === FOCUS && m.view) {
        setFocus((f) => ({ view: m.view!, target: m.target, label: m.label, n: f.n + 1 }))
      }
    }
    window.addEventListener('message', onMessage)
    host.postMessage({ type: LIVE, ready: true }, origin)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  /* Keep the visitor's actions inside the preview. */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a) return
      e.preventDefault()
      const url = new URL(a.href, window.location.href)
      const here = url.origin === window.location.origin
      if (here && url.hash && (url.pathname === '/' || url.pathname === window.location.pathname)) {
        setFocus((f) => ({ view: 'home', target: url.hash, n: f.n + 1 }))
      } else if (here && (url.pathname === '/privacy' || url.pathname === '/terms')) {
        setFocus((f) => ({ view: 'legal', target: `#${url.pathname.slice(1)}`, n: f.n + 1 }))
      } else {
        say('Links open on the live site, not in the preview.')
      }
    }
    const onSubmit = (e: Event) => {
      e.preventDefault()
      e.stopPropagation()
      say('The form doesn’t send from the preview.')
    }
    document.addEventListener('click', onClick, true)
    window.addEventListener('submit', onSubmit, true)
    return () => {
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('submit', onSubmit, true)
    }
  }, [say])

  /* Bring the section being edited into view, and ring it in gold for a
     moment. The ring is its own layer over the page, so the section's own
     styles (the header is fixed) are never touched. */
  useEffect(() => {
    if (!focus.n) return
    const frame = requestAnimationFrame(() => {
      const el = focus.target ? document.querySelector<HTMLElement>(focus.target) : null
      if (focus.target && !el) {
        setRing(null)
        say(`${focus.label ?? 'This section'} is off the page while it has nothing to show.`)
        return
      }
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches
      const pinned = !!el && getComputedStyle(el).position === 'fixed'
      const hdr = document.getElementById('hdr')
      const r = el?.getBoundingClientRect()
      const top = !r || pinned ? 0 : r.top + window.scrollY - (hdr && !el?.contains(hdr) ? hdr.offsetHeight + 12 : 0)
      window.scrollTo({ top: Math.max(0, top), behavior: still ? 'auto' : 'smooth' })
      setRing(r ? { top: r.top + (pinned ? 0 : window.scrollY), left: r.left, width: r.width, height: r.height, n: focus.n } : null)
    })
    return () => cancelAnimationFrame(frame)
  }, [focus, say])

  const view = (d: Data) => <Page data={d} view={focus.view} />
  return (
    <>
      <Guard
        resetKey={data}
        fallback={view(good.current)}
        onRendered={() => (good.current = data)}
        onFail={() => say('Finish the field you’re in to see it here.')}
      >
        {view(data)}
      </Guard>
      <Behaviours key={focus.view} />
      {ring ? (
        <div
          className="pv-ring"
          key={ring.n}
          aria-hidden="true"
          style={{ top: ring.top, left: ring.left, width: ring.width, height: ring.height }}
        />
      ) : null}
      {note ? (
        <p className="pv-note" role="status" key={note.n}>
          {note.text}
        </p>
      ) : null}
    </>
  )
}

/* One of the pages a tab is about, from the data as it stands. */
function Page({ data: { home, site }, view }: { data: Data; view: View }) {
  if (view === 'notfound') {
    return (
      <div className="rm-onyx pv-nf">
        <NotFoundMain site={site} id="notfound" />
      </div>
    )
  }
  if (view === 'seo') return <Seo site={site} />
  const onHome = view === 'home'
  return (
    <>
      <Header site={site} onHome={onHome} />
      {onHome ? (
        <HomeMain home={home} site={site} />
      ) : (
        <>
          <LegalMain site={site} which="privacy" id="privacy" />
          <LegalMain site={site} which="terms" id="terms" />
        </>
      )}
      <Footer site={site} onHome={onHome} />
    </>
  )
}

/* Search and sharing: how a search result and a shared link read. The
   share picture is the one this page's own og:image names (its address
   carries a build hash), taken as a path so it loads from this origin. */
function Seo({ site }: { site: Site }) {
  const seo = site.seo ?? ({} as Site['seo'])
  const [where, setWhere] = useState<{ host: string; img?: string }>({ host: '' })
  useEffect(() => {
    const og = document.querySelector<HTMLMetaElement>('meta[property="og:image"]')?.content
    const url = og ? new URL(og, window.location.href) : null
    setWhere({ host: window.location.host, img: url ? url.pathname + url.search : undefined })
  }, [])
  const { host, img } = where
  return (
    <main className="pv-seo rm-ivory" id="seo">
      <div className="wrap pv-seo-inner">
        <section aria-labelledby="pv-search">
          <h2 className="pv-seo-h" id="pv-search">
            In search results
          </h2>
          <div className="pv-serp">
            <p className="pv-serp-site">
              <span className="pv-serp-name">{seo.siteName}</span>
              <span className="pv-serp-url">https://{host}</span>
            </p>
            <p className="pv-serp-title">{seo.title}</p>
            <p className="pv-serp-desc">{seo.description}</p>
          </div>
        </section>
        <section aria-labelledby="pv-share">
          <h2 className="pv-seo-h" id="pv-share">
            When the link is shared
          </h2>
          <div className="pv-card">
            {img ? (
              <img src={img} alt="" width={1200} height={630} />
            ) : (
              <span className="pv-card-img" />
            )}
            <div className="pv-card-text">
              <p className="pv-card-host">{host}</p>
              <p className="pv-card-title">{seo.title}</p>
              <p className="pv-card-desc">{seo.description}</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

/* Shows the last version that rendered when this one throws (a list row
   still being filled in, say), and tries again with the next change. Only
   a version that rendered is remembered as the one to fall back on. */
type GuardProps = { resetKey: unknown; fallback: ReactNode; onRendered: () => void; onFail: () => void; children: ReactNode }
class Guard extends Component<GuardProps, { failed: boolean; key: unknown }> {
  state = { failed: false, key: this.props.resetKey }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  static getDerivedStateFromProps(props: { resetKey: unknown }, state: { key: unknown }) {
    return props.resetKey !== state.key ? { failed: false, key: props.resetKey } : null
  }
  componentDidCatch() {
    this.props.onFail()
  }
  componentDidMount() {
    if (!this.state.failed) this.props.onRendered()
  }
  componentDidUpdate() {
    if (!this.state.failed) this.props.onRendered()
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
