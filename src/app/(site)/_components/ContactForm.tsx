'use client'

import { useEffect, useRef, useState, useTransition, type FormEvent } from 'react'

import type { Home } from '@/payload-types'

import { enquire, type EnquiryResult } from '../_lib/enquire'
import { LIMITS } from '../_lib/limits'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
type Words = Home['contact']['form']
type Required = 'name' | 'email' | 'message'

/* The contact form. What a visitor sends is saved under Enquiries in the
   admin by a server action (_lib/enquire.ts); the form says so, or says
   what went wrong. A name, a valid email and a message are needed. */
export function ContactForm({ words: w, services }: { words: Words; services: string[] }) {
  const form = useRef<HTMLFormElement>(null)
  const msg = useRef<HTMLParagraphElement>(null)
  const shown = useRef(0)
  const [state, setState] = useState<{ result: EnquiryResult; n: number } | null>(null)
  const [bad, setBad] = useState<Set<Required>>(new Set())
  const [pending, start] = useTransition()

  /* When the form became usable, so the server can tell a person from a
     script that posts the instant the page loads. */
  useEffect(() => {
    shown.current = performance.now()
  }, [])

  function show(result: EnquiryResult) {
    setState((s) => ({ result, n: (s?.n ?? 0) + 1 }))
  }

  function check(data: FormData) {
    const s = (k: string) => String(data.get(k) ?? '').trim()
    const missing = new Set<Required>()
    if (!s('name')) missing.add('name')
    if (!EMAIL.test(s('email'))) missing.add('email')
    if (!s('message')) missing.add('message')
    return missing
  }

  function submit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault()
    if (pending || !form.current) return
    const data = new FormData(form.current)
    const missing = check(data)
    setBad(missing)
    if (missing.size) {
      show('invalid')
      const first = (['name', 'email', 'message'] as const).find((k) => missing.has(k))
      form.current.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    data.set('ms', String(Math.round(performance.now() - shown.current)))
    start(async () => {
      let result: EnquiryResult
      try {
        result = await enquire(data)
      } catch {
        result = 'error'
      }
      show(result)
      if (result === 'ok') form.current?.reset()
    })
  }

  /* The message slides in again on every submit. The same live region is
     kept so screen readers announce each change. */
  useEffect(() => {
    const el = msg.current
    if (!el || !state) return
    el.classList.remove('shown')
    void el.offsetWidth
    el.classList.add('shown')
  }, [state])

  /* A field marked wrong is cleared as soon as it is changed. */
  const fix = (k: Required) => () => {
    if (bad.has(k)) setBad((b) => new Set([...b].filter((x) => x !== k)))
  }
  const invalid = (k: Required) => (bad.has(k) ? true : undefined)
  const text = state ? { ok: w.thanks, invalid: w.invalid, error: w.error }[state.result] : null

  return (
    <form className="cform" method="post" noValidate onSubmit={submit} ref={form} aria-busy={pending}>
      <div className="cf-row">
        <label className="cf-field">
          <span className="cf-label">{w.name}</span>
          <input name="name" type="text" autoComplete="name" maxLength={LIMITS.name} required aria-invalid={invalid('name')} onInput={fix('name')} />
        </label>
        <label className="cf-field">
          <span className="cf-label">{w.email}</span>
          <input name="email" type="email" autoComplete="email" maxLength={LIMITS.email} required aria-invalid={invalid('email')} onInput={fix('email')} />
        </label>
      </div>
      <div className="cf-row">
        <label className="cf-field">
          <span className="cf-label">{w.company}</span>
          <input name="company" type="text" autoComplete="organization" maxLength={LIMITS.company} />
        </label>
        <label className="cf-field">
          <span className="cf-label">{w.phone}</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={LIMITS.phone} />
        </label>
      </div>
      {services.length ? (
        <label className="cf-field">
          <span className="cf-label">{w.service}</span>
          <span className="cf-select">
            <select name="service" defaultValue="">
              <option value="">{w.servicePrompt}</option>
              {services.map((s) => (
                <option value={s} key={s}>
                  {s}
                </option>
              ))}
            </select>
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M3 4.5 6 7.5 9 4.5" />
            </svg>
          </span>
        </label>
      ) : null}
      <label className="cf-field">
        <span className="cf-label">{w.message}</span>
        <textarea name="message" rows={5} maxLength={LIMITS.message} required aria-invalid={invalid('message')} onInput={fix('message')} />
      </label>
      {/* Left empty by people, who never see it; filled by some bots. */}
      <input className="lead-trap" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="cf-foot">
        <button className="btn btn-solid btn-lg" type="submit" disabled={pending}>
          {w.submit}
        </button>
        <p className={`cf-msg${state?.result === 'ok' ? ' cf-ok' : ''}`} role="status" hidden={!state} ref={msg}>
          {text}
        </p>
      </div>
    </form>
  )
}
