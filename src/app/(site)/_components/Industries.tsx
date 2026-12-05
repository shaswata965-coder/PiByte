'use client'

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'

import type { Home } from '@/payload-types'

import { v } from '../_lib/v'
import { SectionHead } from './SectionHead'

/* Runs before paint in the browser, and quietly not at all on the server. */
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/* Industries: one tab per industry, its use cases and a figure. The tabs
   follow the ARIA pattern (arrow keys, Home and End move between them); a
   pill slides behind the one that is selected. */
export function Industries({ industries: d }: { industries?: Home['industries'] | null }) {
  const items = d?.items ?? []
  const [cur, setCur] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const list = useRef<HTMLDivElement>(null)
  const pill = useRef<HTMLSpanElement>(null)
  const id = useId()

  const place = useCallback(() => {
    const t = tabs.current[cur]
    const p = pill.current
    if (!t || !p) return
    p.style.setProperty('--x', `${t.offsetLeft}px`)
    p.style.setProperty('--w', `${t.offsetWidth}px`)
    p.setAttribute('data-placed', '')
  }, [cur])

  useBrowserLayoutEffect(() => {
    place()
    const t = tabs.current[cur]
    const l = list.current
    if (t && l && l.scrollWidth > l.clientWidth) {
      l.scrollTo({ left: t.offsetLeft - (l.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' })
    }
  }, [place, cur])

  useEffect(() => {
    if (!list.current || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(place)
    ro.observe(list.current)
    return () => ro.disconnect()
  }, [place])

  if (!d?.heading || !items.length) return null

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = items.length
    const next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const j = (next + n) % n
    setCur(j)
    tabs.current[j]?.focus()
  }

  return (
    <section className="industries rm-lichen" id="industries" aria-labelledby="industries-h">
      <div className="wrap">
        <SectionHead id="industries-h" eyebrow={d.eyebrow} heading={d.heading} intro={d.intro} />
        <div className="ind-tabs" role="tablist" aria-label="Industries" ref={list} data-at-fade="">
          <span className="ind-pill" ref={pill} aria-hidden="true"></span>
          {items.map((it, i) => (
            <button
              className="ind-tab"
              type="button"
              role="tab"
              id={`${id}-t${i}`}
              aria-controls={`${id}-p${i}`}
              aria-selected={i === cur}
              tabIndex={i === cur ? 0 : -1}
              onClick={() => setCur(i)}
              onKeyDown={(e) => onKey(e, i)}
              ref={(el) => {
                tabs.current[i] = el
              }}
              key={it.id ?? i}
            >
              {it.tab}
            </button>
          ))}
        </div>
        {items.map((it, i) => {
          const fig = it.metrics?.[0]
          return (
            <div
              className="ind-panel"
              role="tabpanel"
              id={`${id}-p${i}`}
              aria-labelledby={`${id}-t${i}`}
              tabIndex={0}
              hidden={i !== cur}
              key={it.id ?? i}
            >
              <div className="ind-main">
                <h3 className="ind-name">{it.name}</h3>
                <p className="ind-sum">{it.summary}</p>
                <ul className="ind-uses" role="list">
                  {(it.useCases ?? []).map((u, k) => (
                    <li style={v({ '--i': k })} key={u.id ?? k}>
                      <span className="ind-k" aria-hidden="true">
                        {String(k + 1).padStart(2, '0')}
                      </span>
                      {u.text}
                    </li>
                  ))}
                </ul>
              </div>
              {fig ? (
                <p className="ind-fig">
                  <b>{fig.value}</b>
                  <span>{fig.label}</span>
                </p>
              ) : null}
            </div>
          )
        })}
      </div>
    </section>
  )
}
