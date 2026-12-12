import type { Home } from '@/payload-types'

import { SplitWords } from './SplitWords'

/* Careers: a wide band in the gold gradient, the headline rising in, a
   line about who we're looking for, and the button. Without a link set in
   the admin, the button starts an email to the contact address. */
export function Careers({ careers: c, email }: { careers: Home['careers']; email: string }) {
  const subject = c.eyebrow || c.heading
  const href = c.buttonHref || `mailto:${email}?subject=${encodeURIComponent(subject)}`
  return (
    <section className="careers rm-ivory" id="careers" aria-labelledby="careers-h">
      <div className="wrap">
        <div className="careers-card rm-aurum" data-reveal="">
          <div className="careers-copy">
            {c.eyebrow ? (
              <p className="eyebrow-serif" data-at-fade="">
                {c.eyebrow}
              </p>
            ) : null}
            <h2 id="careers-h" className="t-h2" data-at="">
              <SplitWords text={c.heading} />
            </h2>
            <p className="t-lead careers-text" data-at-fade="">
              {c.text}
            </p>
          </div>
          <div className="careers-cta" data-at-fade="">
            <a className="btn btn-solid btn-lg" href={href}>
              {c.buttonLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
