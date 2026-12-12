import type { Home, Site } from '@/payload-types'

import { ContactForm } from './ContactForm'
import { MotionButton } from './MotionButton'
import { SplitWords } from './SplitWords'

/* Contact: the headline, a line, and the email, phone and address on one
   side; the form on the other. Behind it a loss surface: a point rolls
   downhill to the minimum, the way a model trains, then starts again
   somewhere else (_lib/scenes.js, "loss"). */
export function Contact({ contact: c, details, services }: { contact: Home['contact']; details: Site['contact']; services: string[] }) {
  const tel = details.phone ? details.phone.replace(/[^\d+]/g, '') : ''
  return (
    <section className="contact-sec rm-ebony" id="contact" aria-labelledby="contact-h">
      <div className="contact-media" aria-hidden="true">
        <canvas className="scene" data-scene="loss"></canvas>
      </div>
      <div className="wrap contact-inner">
        <div className="contact-copy">
          {c.eyebrow ? (
            <p className="eyebrow-serif" data-at-fade="">
              {c.eyebrow}
            </p>
          ) : null}
          <h2 id="contact-h" className="t-h1" data-at="">
            <SplitWords text={c.heading} />
          </h2>
          <p className="t-lead contact-text" data-at-fade="">
            {c.text}
          </p>
          <dl className="contact-list" data-at-fade="">
            <div>
              <dt>{c.emailLabel}</dt>
              <dd>
                <a href={`mailto:${details.email}`}>{details.email}</a>
              </dd>
            </div>
            {details.phone ? (
              <div>
                <dt>{c.phoneLabel}</dt>
                <dd>{tel ? <a href={`tel:${tel}`}>{details.phone}</a> : details.phone}</dd>
              </div>
            ) : null}
            {details.location ? (
              <div>
                <dt>{c.addressLabel}</dt>
                <dd className="contact-address">{details.location}</dd>
              </div>
            ) : null}
          </dl>
        </div>
        <div className="contact-card" data-reveal="">
          <ContactForm words={c.form} services={services} />
        </div>
      </div>
      <MotionButton />
    </section>
  )
}
