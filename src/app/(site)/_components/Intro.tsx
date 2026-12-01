/* The opening, after clyde.us's loader. Its whole timeline is CSS (styles/intro.css):
   the letters close up, the π draws itself bar first, its four nodes light,
   gold needles burst outward and the line opens beside it. */
import { v } from '../_lib/v'

const LETTERS = ['p', 'i', 'b', 'y', 't', 'e']
/* Where each letter starts before closing up, in em from its resting place. */
const SPREAD = ['-1.18em', '-.71em', '-.24em', '.24em', '.71em', '1.18em']

export function Intro({ tagline }: { tagline: string }) {
  return (
    <div className="intro" id="intro" aria-hidden="true">
      <div className="intro-bg"></div>
      <div className="intro-lockup">
        <div className="intro-logo">
          <svg className="intro-mark" viewBox="0 0 120 120">
            <path className="im-line im-trunk" pathLength="1" d="M20 37.5h80" />
            <path className="im-line im-b1" pathLength="1" d="M47.5 37.5v60" />
            <path className="im-line im-b2" pathLength="1" d="M75 37.5v45c0 9 4.5 13 13 13" />
            <circle className="im-tip" style={v({ '--k': '0' })} cx="20" cy="37.5" r="5.2" />
            <circle className="im-tip" style={v({ '--k': '1' })} cx="100" cy="37.5" r="5.2" />
            <circle className="im-tip" style={v({ '--k': '2' })} cx="47.5" cy="97.5" r="5.2" />
            <circle className="im-tip" style={v({ '--k': '3' })} cx="88" cy="95.5" r="5.2" />
          </svg>
          <span className="intro-word">
            {LETTERS.map((l, i) => (
              <span style={v({ '--i': String(i), '--sx': SPREAD[i] })} key={i}>
                {l}
              </span>
            ))}
          </span>
          <span className="intro-burst"><i style={v({ '--x': '0.924', '--y': '0.383', '--a': '103.0deg', '--k': '0' })}></i><i style={v({ '--x': '0.383', '--y': '0.924', '--a': '143.3deg', '--k': '1' })}></i><i style={v({ '--x': '-0.383', '--y': '0.924', '--a': '-143.3deg', '--k': '2' })}></i><i style={v({ '--x': '-0.924', '--y': '0.383', '--a': '-103.0deg', '--k': '3' })}></i><i style={v({ '--x': '-0.924', '--y': '-0.383', '--a': '-77.0deg', '--k': '4' })}></i><i style={v({ '--x': '-0.383', '--y': '-0.924', '--a': '-36.7deg', '--k': '5' })}></i><i style={v({ '--x': '0.383', '--y': '-0.924', '--a': '36.7deg', '--k': '6' })}></i><i style={v({ '--x': '0.924', '--y': '-0.383', '--a': '77.0deg', '--k': '7' })}></i></span>
        </div>
        <span className="intro-tag"><span>{tagline}</span></span>
      </div>
      <div className="intro-paper"></div>
    </div>
  )
}
