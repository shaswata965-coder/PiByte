import { v } from '../_lib/v'

/* A question asked of the knowledge graph: it is typed into the console,
   turned into a graph query, and answered with the suppliers it reached.
   Beside it the graph itself, where the path lights hop by hop: the recall,
   the parts it affects, the suppliers who ship them. Sample data. A 10 s
   loop (styles/assets.css). */

const QUESTION = 'Which suppliers ship parts hit by recall RC-118?'

const RESULTS = [
  ['Acme Forge', '2', '2', '0.97'],
  ['Ravel Seals', '2', '3', '0.93'],
  ['Northline Castings', '1', '1', '0.91'],
]

/* The graph, 240 × 180. */
const RECALL = [30, 34] as const
const PARTS = [
  [92, 40, 'P-7731'],
  [80, 104, 'P-2210'],
  [134, 84, 'P-5582'],
] as const
const SUPPLIERS = [
  [204, 30, 'Acme Forge'],
  [212, 112, 'Northline'],
  [158, 152, 'Ravel Seals'],
] as const
/* The rest of the neighbourhood, never on the path. */
const OTHERS = [
  [38, 152],
  [132, 14],
  [228, 166],
  [20, 96],
  [176, 64],
] as const
const DIM = ['M38 152L80 104', 'M132 14L92 40', 'M228 166L158 152', 'M20 96L80 104', 'M20 96L30 34', 'M176 64L204 30', 'M176 64L134 84']
/* recall → part, then supplier → part, in the order they light. */
const HOPS = [
  'M30 34L92 40',
  'M30 34L80 104',
  'M30 34L134 84',
  'M204 30L92 40',
  'M204 30L134 84',
  'M158 152L134 84',
  'M158 152L80 104',
  'M212 112L80 104',
]

export function KnowledgePicture() {
  return (
    <div
      className="asset a-graph"
      role="img"
      aria-label={`A knowledge-graph console, with sample data. The question "${QUESTION}" is typed in and turned into a graph query matching the recall, the parts it affects and the suppliers who ship them. Three suppliers come back: Acme Forge, 2 parts at 2 sites, score 0.97; Ravel Seals, 2 parts at 3 sites, 0.93; Northline Castings, 1 part at 1 site, 0.91. 1,284 nodes visited in 38 milliseconds. Beside it the graph lights the path: recall RC-118 to parts P-7731, P-2210 and P-5582, and from them to the three suppliers. Two hops, 14 source documents, confidence 0.94.`}
    >
      <div className="win kq-win">
        <div className="win-bar">
          <i></i>
          <i></i>
          <i></i>
          <span>knowledge-graph · query</span>
          <span className="kq-size">412k nodes · 1.9M edges</span>
        </div>
        <div className="kq-input">
          <span className="kq-prompt">›</span>
          <span className="kq-type" style={v({ '--n': QUESTION.length })}>
            {QUESTION}
          </span>
          <i className="kq-caret"></i>
        </div>
        <pre className="kq-plan">
          <span className="kw">MATCH</span> (r:<b>Recall</b> {'{'}id:<em>&quot;RC-118&quot;</em>{'}'})-[:<b>AFFECTS</b>]-&gt;(p:<b>Part</b>)
          {'\n'}
          {'      '}&lt;-[:<b>SUPPLIES</b>]-(s:<b>Supplier</b>) <span className="kw">RETURN</span> s, count(p)
        </pre>
        <div className="kq-head">
          <span>Supplier</span>
          <span>Parts</span>
          <span>Sites</span>
          <span>Score</span>
        </div>
        <ul className="kq-rows" role="list">
          {RESULTS.map(([name, parts, sites, score], i) => (
            <li style={v({ '--i': i })} key={name}>
              <span>{name}</span>
              <span>{parts}</span>
              <span>{sites}</span>
              <span className="kq-score">
                <i style={v({ '--r': score })}></i>
                {score}
              </span>
            </li>
          ))}
        </ul>
        <div className="kq-foot">3 suppliers · 3 parts · 1,284 nodes visited in 38 ms</div>
      </div>
      <div className="case kq-case">
        <div className="case-head">
          <b className="tag tag-warn">Path</b>
          <span>RC-118 → 3 parts → 3 suppliers</span>
        </div>
        <svg className="net kg" viewBox="0 0 240 180">
          <path className="kg-dim" d={DIM.join('')} />
          {HOPS.map((d, i) => (
            <path className="kg-hop" pathLength="1" d={d} style={v({ '--i': i })} key={d} />
          ))}
          {OTHERS.map(([cx, cy]) => (
            <circle className="kg-other" cx={cx} cy={cy} r="4" key={`${cx}-${cy}`} />
          ))}
          <rect className="kg-recall" x={RECALL[0] - 7} y={RECALL[1] - 7} width="14" height="14" rx="2" transform={`rotate(45 ${RECALL[0]} ${RECALL[1]})`} />
          {PARTS.map(([cx, cy, label], i) => (
            <g className="kg-part" style={v({ '--i': i })} key={label}>
              <rect x={cx - 6} y={cy - 6} width="12" height="12" rx="2.5" />
              <text className="net-t" x={cx} y={cy + 18} textAnchor="middle">
                {label}
              </text>
            </g>
          ))}
          {SUPPLIERS.map(([cx, cy, label], i) => (
            <g className="kg-sup" style={v({ '--i': i })} key={label}>
              <circle className="kg-ring" cx={cx} cy={cy} r="7" />
              <circle cx={cx} cy={cy} r="7" />
              <text className="net-t" x={cx} y={cy - 12} textAnchor="middle">
                {label}
              </text>
            </g>
          ))}
          <text className="net-t kg-recall-t" x={RECALL[0] + 12} y={RECALL[1] - 10}>
            Recall RC-118
          </text>
        </svg>
        <div className="case-foot">
          <span>
            <small>Hops</small>2
          </span>
          <span>
            <small>Sources</small>14 docs
          </span>
          <span>
            <small>Conf.</small>0.94
          </span>
        </div>
      </div>
    </div>
  )
}
