import { v } from '../_lib/v'

/* A live knowledge monitor whose feed never stops: contracts, logs, specs
   and emails read as they arrive, their entities linked into one graph, a
   few flagged for review or for conflicting with what is already known.
   Beside it an open conflict: seven records around one part, two of them
   disagreeing about its torque spec. Sample data. The feed is rendered
   twice so its scroll loops seamlessly (styles/assets.css). */

type Row = { time: string; what: string; entities: string; conf: number; status: 'Linked' | 'Conflict' | 'Review' }

const FEED: Row[] = [
  { time: '10:42:07', what: 'Supplier contract · Acme Forge', entities: '14', conf: 0.97, status: 'Linked' },
  { time: '10:42:09', what: 'Maintenance log · Pump P-104', entities: '6', conf: 0.95, status: 'Linked' },
  { time: '10:42:11', what: 'Spec sheet · Part 7731 rev C', entities: '9', conf: 0.91, status: 'Conflict' },
  { time: '10:42:12', what: 'Email · Line 3 shift lead', entities: '4', conf: 0.62, status: 'Review' },
  { time: '10:42:15', what: 'SOP · Valve inspection', entities: '11', conf: 0.98, status: 'Linked' },
  { time: '10:42:16', what: 'Invoice · Northline Freight', entities: '7', conf: 0.99, status: 'Linked' },
  { time: '10:42:18', what: 'Field report · Site 12', entities: '8', conf: 0.88, status: 'Conflict' },
  { time: '10:42:21', what: 'Purchase order · PO-5582', entities: '5', conf: 0.96, status: 'Linked' },
  { time: '10:42:23', what: 'Drawing notes · Bracket B-2', entities: '3', conf: 0.93, status: 'Linked' },
  { time: '10:42:24', what: 'Recall notice · Seal kit', entities: '6', conf: 0.9, status: 'Conflict' },
  { time: '10:42:27', what: 'Audit checklist · Q3', entities: '12', conf: 0.97, status: 'Linked' },
  { time: '10:42:29', what: 'Email · Procurement', entities: '2', conf: 0.58, status: 'Review' },
]

const ROW_CLASS = { Linked: 'row', Conflict: 'row hot', Review: 'row warm' } as const
const TAG_CLASS = { Linked: 'tag tag-good', Conflict: 'tag tag-bad', Review: 'tag tag-warn' } as const

function FeedSet({ hidden }: { hidden?: boolean }) {
  return (
    <div className="feed-set" aria-hidden={hidden || undefined}>
      {FEED.map((r) => (
        <div className={ROW_CLASS[r.status]} key={r.time}>
          <span className="c-time">{r.time}</span>
          <span>{r.what}</span>
          <span className="c-amt">{r.entities}</span>
          <span className="c-risk">
            <i style={v({ '--r': r.conf })}></i>
            {r.conf.toFixed(2)}
          </span>
          <span className="c-st">
            <b className={TAG_CLASS[r.status]}>{r.status}</b>
          </span>
        </div>
      ))}
    </div>
  )
}

export function KnowledgePicture() {
  return (
    <div
      className="asset a-graph"
      role="img"
      aria-label="A PiByte knowledge monitor, with sample data. A live feed of supplier contracts, maintenance logs, spec sheets, emails and invoices scrolls by, each with the number of entities found and a confidence; most are linked into the knowledge graph, a few are flagged for review or for conflicting with what is already known. Beside it an open conflict: seven records linked around part 7731, from a spec sheet to a field report, two of which disagree about its torque spec. Traced in 0.4 seconds."
    >
      <div className="win">
        <div className="win-bar">
          <i></i>
          <i></i>
          <i></i>
          <span>Knowledge monitor</span>
          <span className="win-live">Live</span>
        </div>
        <div className="feed-head">
          <span className="c-time">Time</span>
          <span>Document</span>
          <span className="c-amt">Entities</span>
          <span className="c-risk">Conf.</span>
          <span className="c-st">Status</span>
        </div>
        <div className="feed">
          <div className="feed-track">
            <FeedSet />
            <FeedSet hidden />
          </div>
        </div>
      </div>
      <div className="case">
        <div className="case-head">
          <b className="tag tag-bad">Conflict</b>
          <span>Part 7731 · 7 linked records</span>
        </div>
        <svg className="net" viewBox="0 0 240 172">
          <path className="net-in" d="M24 26C48 30 62 40 77 50.7" />
          <path className="net-out" d="M173.6 97.2C196 110 206 126 216 148" />
          <path className="net-ring" d="M120 30 163 50.7 173.6 97.2 143.9 134.6 96.1 134.6 66.4 97.2 77 50.7Z" />
          <path
            className="net-spoke"
            d="M120 85 120 30M120 85 163 50.7M120 85 173.6 97.2M120 85 143.9 134.6M120 85 96.1 134.6M120 85 66.4 97.2M120 85 77 50.7"
          />
          <circle className="net-pulse" cx="120" cy="85" r="12" />
          <rect className="net-dev" x="111" y="76" width="18" height="18" rx="4" />
          <g className="net-acc">
            <circle cx="120" cy="30" r="6.5" />
            <circle cx="163" cy="50.7" r="6.5" />
            <circle cx="173.6" cy="97.2" r="6.5" />
            <circle cx="143.9" cy="134.6" r="6.5" />
            <circle cx="96.1" cy="134.6" r="6.5" />
            <circle cx="66.4" cy="97.2" r="6.5" />
            <circle cx="77" cy="50.7" r="6.5" />
          </g>
          <circle className="net-ext" cx="24" cy="26" r="5" />
          <rect className="net-ext" x="211" y="143" width="10" height="10" rx="2" transform="rotate(45 216 148)" />
          <text className="net-t" x="32" y="17">
            Spec sheet rev C
          </text>
          <text className="net-t" x="204" y="166" textAnchor="end">
            Field report
          </text>
          <text className="net-t" x="120" y="112" textAnchor="middle">
            1 part
          </text>
        </svg>
        <div className="case-foot">
          <span>
            <small>Records</small>7
          </span>
          <span>
            <small>Conf.</small>0.94
          </span>
          <span>
            <small>Traced in</small>0.4 s
          </span>
        </div>
      </div>
    </div>
  )
}
