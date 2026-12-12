import type { ComponentType } from 'react'

import type { Icon } from '@/cms/icons'

/* The drawings an editor can put on a service or a piece of work
   (src/cms/icons.ts). Line drawings in the screen's ink with one gold
   accent, on a 140-unit square; their styles are in styles/main.css
   ("ic-"). Decorative: the name beside them says what they are. */

/* A console with its loss curve falling to a gold point. */
const Models = () => (
  <svg viewBox="0 0 140 140"><rect className="ic-soft" x="16" y="26" width="108" height="88" rx="10" /><rect className="ic-line" x="16" y="26" width="108" height="88" rx="10" /><path className="ic-line" d="M16 44h108" /><circle className="ic-dot" cx="27" cy="35" r="3" /><circle className="ic-dot" cx="37" cy="35" r="3" /><path className="ic-gold" d="M30 58c10 26 20 36 36 38s30 1 44 1" /><circle className="ic-goldfill" cx="110" cy="97" r="6" /><path className="ic-line" d="M30 104h20" /></svg>
)

/* A person, and of three items the one picked for them. */
const Recommendation = () => (
  <svg viewBox="0 0 140 140"><circle className="ic-soft" cx="40" cy="70" r="30" /><circle className="ic-line" cx="40" cy="58" r="11" /><path className="ic-line" d="M20 94c0-12 9-20 20-20s20 8 20 20" /><path className="ic-gold" d="M62 70h12" /><rect className="ic-line" x="80" y="22" width="40" height="26" rx="6" /><rect className="ic-goldfill" x="80" y="57" width="40" height="26" rx="6" /><path className="ic-onfill" d="M92 70l6 6 11-12" /><rect className="ic-line" x="80" y="92" width="40" height="26" rx="6" /></svg>
)

/* Scenarios branching from today; the one chosen in gold. */
const Simulation = () => (
  <svg viewBox="0 0 140 140"><path className="ic-soft" d="M52 72 122 30v84z" /><path className="ic-line" d="M18 22v96h104" /><path className="ic-line" d="M18 92c14-2 22-12 34-20" /><path className="ic-line ic-dash" d="M52 72c22-16 44-30 70-38" /><path className="ic-line ic-dash" d="M52 72c24 10 46 22 70 30" /><path className="ic-gold" d="M52 72c24-6 46-8 70-12" /><circle className="ic-dot" cx="52" cy="72" r="6" /><circle className="ic-goldfill" cx="122" cy="60" r="7" /></svg>
)

/* A curve, its tangent at one point and its optimum in gold. */
const Mathematics = () => (
  <svg viewBox="0 0 140 140"><path className="ic-soft" d="M22 28c14 50 30 74 48 74s34-24 48-74z" /><path className="ic-line" d="M14 118h112" /><path className="ic-line" d="M22 28c14 50 30 74 48 74s34-24 48-74" /><path className="ic-line ic-dash" d="M24.5 53.2 64.5 114.4" /><circle className="ic-dot" cx="44.5" cy="83.8" r="5" /><path className="ic-gate" d="M70 102v16" /><circle className="ic-goldfill" cx="70" cy="102" r="7" /></svg>
)

/* Documents connected as a graph, the answer at its centre. */
const Knowledge = () => (
  <svg viewBox="0 0 140 140"><circle className="ic-soft" cx="70" cy="70" r="46" /><path className="ic-line" d="M70 30 104 50v40l-34 20-34-20V50z" /><path className="ic-line" d="M70 30v80M36 50l68 40M104 50 36 90" /><circle className="ic-dot" cx="70" cy="30" r="7" /><circle className="ic-dot" cx="104" cy="50" r="7" /><circle className="ic-dot" cx="104" cy="90" r="7" /><circle className="ic-dot" cx="70" cy="110" r="7" /><circle className="ic-dot" cx="36" cy="90" r="7" /><circle className="ic-dot" cx="36" cy="50" r="7" /><rect className="ic-goldfill" x="61" y="61" width="18" height="18" rx="4" /></svg>
)

/* A chip: most of it released, one gold quarter in use. */
const Deployment = () => (
  <svg viewBox="0 0 140 140"><rect className="ic-soft" x="34" y="34" width="72" height="72" rx="10" /><path className="ic-line" d="M52 22v12M70 22v12M88 22v12M52 106v12M70 106v12M88 106v12M22 52h12M22 70h12M22 88h12M106 52h12M106 70h12M106 88h12" /><rect className="ic-line" x="34" y="34" width="72" height="72" rx="10" /><rect className="ic-goldfill" x="46" y="46" width="22" height="22" rx="4" /><rect className="ic-line" x="72" y="46" width="22" height="22" rx="4" /><rect className="ic-line" x="46" y="72" width="22" height="22" rx="4" /><rect className="ic-line" x="72" y="72" width="22" height="22" rx="4" /></svg>
)

/* Three scores against a dashed gate, the last clearing it with a tick. */
const Evaluation = () => (
  <svg viewBox="0 0 140 140"><path className="ic-soft" d="M20 118V22h100v96z" /><path className="ic-line" d="M20 118h100" /><rect className="ic-line" x="30" y="70" width="18" height="48" rx="3" /><rect className="ic-line" x="58" y="82" width="18" height="36" rx="3" /><rect className="ic-goldfill" x="86" y="44" width="18" height="74" rx="3" /><path className="ic-gate" d="M22 60h96" /><circle className="ic-goldfill" cx="95" cy="28" r="13" /><path className="ic-onfill" d="M89 28l4.5 4.5 8-9" /></svg>
)

/* Accuracy kept up as things change. */
const Learning = () => (
  <svg viewBox="0 0 140 140"><path className="ic-soft" d="M70 70 122 38v64z" /><path className="ic-line" d="M18 84c10-4 14-22 26-20s12 18 26 6" /><path className="ic-gold" d="M70 70c14-6 30 2 52 0" /><path className="ic-line" d="M18 112h104" /><circle className="ic-dot" cx="70" cy="70" r="6" /></svg>
)

const ICONS: Record<Icon, ComponentType> = {
  models: Models,
  recommendation: Recommendation,
  simulation: Simulation,
  mathematics: Mathematics,
  knowledge: Knowledge,
  deployment: Deployment,
  evaluation: Evaluation,
  learning: Learning,
}

/* The chosen drawing, or nothing for none (or a name no longer drawn). */
export function IconFor({ name, className }: { name?: Icon | null; className?: string }) {
  const Drawing = name ? ICONS[name] : undefined
  if (!Drawing) return null
  return (
    <span className={className} aria-hidden="true">
      <Drawing />
    </span>
  )
}
