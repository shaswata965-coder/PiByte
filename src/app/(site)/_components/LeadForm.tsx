'use client'

import { useEffect, useRef, useState, useTransition, type FormEvent } from 'react'

import { enquire, type EnquiryResult } from '../_lib/enquire'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/* The opener's form. A valid work email is saved under Enquiries in the
   admin by a server action (_lib/enquire.ts); the page says so, or says
   what went wrong. */
export function LeadForm(props: { placeholder: string; button: string; thanks: string; invalid: string; error: string }) {
  const form = useRef<HTMLFormElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const msg = useRef<HTMLParagraphElement>(null)
  const shown = useRef(0)
  const [state, setState] = useState<{ result: EnquiryResult; n: number } | null>(null)
  const [pending, start] = useTransition()

  /* When the form became usable, so the server can tell a person from a
     script that posts the instant the page loads. */
  useEffect(() => {
    shown.current = performance.now()
  }, [])

  function show(result: EnquiryResult) {
    setState((s) => ({ result, n: (s?.n ?? 0) + 1 }))
    if (result === 'invalid') input.current?.focus()
  }

  function submit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault()
    if (pending || !form.current) return
    const data = new FormData(form.current)
    if (!EMAIL.test(String(data.get('email') ?? '').trim())) return show('invalid')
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

  const text = state ? { ok: props.thanks, invalid: props.invalid, error: props.error }[state.result] : null
  return (
    <form className="lead" id="leadForm" noValidate data-at-fade="" onSubmit={submit} ref={form} aria-busy={pending}>
      <label className="sr-only" htmlFor="leadEmail">
        {props.placeholder}
      </label>
      <input
        ref={input}
        id="leadEmail"
        name="email"
        type="email"
        placeholder={props.placeholder}
        autoComplete="email"
        maxLength={254}
        required
        aria-invalid={state ? state.result === 'invalid' : undefined}
      />
      {/* Left empty by people, who never see it; filled by some bots. */}
      <input className="lead-trap" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-solid" type="submit" disabled={pending}>
        {props.button}
      </button>
      <p className="lead-msg" id="leadMsg" role="status" hidden={!state} ref={msg}>
        {text}
      </p>
    </form>
  )
}
