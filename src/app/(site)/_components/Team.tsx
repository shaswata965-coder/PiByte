import type { Home } from '@/payload-types'

import { v } from '../_lib/v'
import { SplitWords } from './SplitWords'

/* Initials for the monogram: the first letter of each name, titles left
   out, at most three. */
function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((w) => w && !/^(prof|dr|mr|ms|mrs)\.?$/i.test(w))
    .map((w) => w[0]!.toUpperCase())
    .slice(0, 3)
    .join('')
}

/* The team: a headline that rises word by word, then one card per person,
   rising in one after another. Monograms rather than portraits. */
export function Team({ team }: { team?: Home['team'] | null }) {
  const members = team?.members ?? []
  if (!team?.heading || !members.length) return null
  return (
    <section className="team rm-lichen" id="team" aria-labelledby="team-h">
      <div className="wrap">
        <div className="team-head">
          <h2 id="team-h" className="t-h2" data-at="">
            <SplitWords text={team.heading} />
          </h2>
          <p className="t-lead team-intro" data-at-fade="">
            {team.intro}
          </p>
        </div>
        <ul className="team-grid" role="list">
          {members.map((m, i) => (
            <li className="member" data-reveal="" style={v({ '--i': i })} key={m.id ?? m.name}>
              <span className="member-mono" aria-hidden="true">
                {initials(m.name)}
              </span>
              <h3 className="member-name">{m.name}</h3>
              {m.role ? <p className="member-role">{m.role}</p> : null}
              <p className="member-focus">{m.focus}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
