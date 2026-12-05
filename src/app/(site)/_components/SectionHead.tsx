import { SplitWords } from './SplitWords'

/* The head of a content section: an eyebrow in the serif, a headline that
   rises word by word, and a line of introduction that fades in after it. */
export function SectionHead({ id, eyebrow, heading, intro }: { id: string; eyebrow?: string | null; heading: string; intro?: string | null }) {
  return (
    <div className="sec-head">
      {eyebrow ? (
        <p className="eyebrow-serif" data-at-fade="">
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className="t-h2" data-at="">
        <SplitWords text={heading} />
      </h2>
      {intro ? (
        <p className="t-lead sec-intro" data-at-fade="">
          {intro}
        </p>
      ) : null}
    </div>
  )
}
