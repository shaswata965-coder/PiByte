'use client'

import { useNav } from '@payloadcms/ui'
import { useEffect, useRef } from 'react'

/* Keeps the side nav open on laptop-sized screens (1025 to 1440 pixels
   wide), where Payload starts it closed on every page. Wider screens keep
   Payload's own remembered choice; on tablets and phones the nav opens over
   the page, so it stays closed until asked for. Closing it with its button
   is remembered in this browser. Renders nothing. */
const KEY = 'pibyte-admin-nav'
const LAPTOP = '(min-width: 1025px) and (max-width: 1440px)'

export function NavOpen() {
  const { hydrated, navOpen, setNavOpen } = useNav()
  const open = useRef(navOpen)
  useEffect(() => {
    open.current = navOpen
  }, [navOpen])

  useEffect(() => {
    if (!hydrated) return
    const laptop = matchMedia(LAPTOP)
    let timer: ReturnType<typeof setTimeout> | undefined
    const apply = () => {
      if (!laptop.matches) return
      let wanted: string | null = null
      try {
        wanted = localStorage.getItem(KEY)
      } catch {
        /* not remembered */
      }
      /* After Payload's own close for this screen size has run. */
      if (wanted !== 'closed') timer = setTimeout(() => setNavOpen(true), 0)
    }
    const onClick = (e: MouseEvent) => {
      if (!laptop.matches || !(e.target as Element | null)?.closest?.('.nav-toggler')) return
      try {
        localStorage.setItem(KEY, open.current ? 'closed' : 'open')
      } catch {
        /* not remembered */
      }
    }
    apply()
    laptop.addEventListener('change', apply)
    document.addEventListener('click', onClick, true)
    return () => {
      clearTimeout(timer)
      laptop.removeEventListener('change', apply)
      document.removeEventListener('click', onClick, true)
    }
  }, [hydrated, setNavOpen])
  return null
}

/* At the foot of the nav's links: the published site, in a new tab. */
export function ViewSite() {
  return (
    <a className="pb-viewsite" href="/" target="_blank" rel="noopener">
      <span>View site</span>
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 4h6v6M20 4l-9 9M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" />
      </svg>
      <span className="pb-sr">(opens in a new tab)</span>
    </a>
  )
}
