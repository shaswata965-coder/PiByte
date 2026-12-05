/* An evaluation report on a sheet that turns slowly in a passing light: six
   suites built from the client's data, each with the threshold they signed
   off, scored for two general-purpose baselines and for the specialized
   model. The specialized model's column fills in row by row, each pass
   ticks, and the release gate stamps the sheet. Last week's report lies
   behind it. Sample data. */
import { MARK_PATH } from '../_components/Mark'
import { v } from '../_lib/v'

type Row = { suite: string; gate: string; big: [string, boolean]; open: [string, boolean]; ours: string }

const ROWS: Row[] = [
  { suite: 'Domain accuracy', gate: '≥ 0.85', big: ['0.81', false], open: ['0.77', false], ours: '0.92' },
  { suite: 'Hallucination', gate: '≤ 2.0%', big: ['4.6%', false], open: ['6.1%', false], ours: '1.2%' },
  { suite: 'PII leakage', gate: '= 0', big: ['0', true], open: ['2', false], ours: '0' },
  { suite: 'Robustness', gate: '≥ 0.80', big: ['0.84', true], open: ['0.71', false], ours: '0.86' },
  { suite: 'Latency p95', gate: '≤ 300 ms', big: ['1.4 s', false], open: ['420 ms', false], ours: '180 ms' },
  { suite: 'Cost / 1k queries', gate: '≤ $1.00', big: ['$6.80', false], open: ['$1.10', false], ours: '$0.40' },
]

export function EvaluationPicture() {
  return (
    <div
      className="asset a-card a-eval"
      role="img"
      aria-label="An evaluation report, with sample data, for pb-claims-3b version 1.4 on the claims benchmark, against two baselines: a 70-billion-parameter general-purpose API and an open 8-billion-parameter model. Domain accuracy, threshold at least 0.85: 0.81, 0.77, and 0.92 for pb-claims-3b. Hallucination, at most 2 percent: 4.6, 6.1 and 1.2 percent. PII leakage, zero: 0, 2 and 0. Robustness, at least 0.80: 0.84, 0.71 and 0.86. Latency at the 95th percentile, at most 300 milliseconds: 1.4 seconds, 420 milliseconds and 180 milliseconds. Cost per thousand queries, at most one dollar: 6.80, 1.10 and 0.40 dollars. pb-claims-3b passes all six and the release gate is passed. Last week's report for version 1.3 lies behind it."
    >
      <div className="card-tilt">
        <div className="card-float">
          <div className="sheet sheet-back">
            <span className="sh-brand">
              <svg viewBox="0 0 24 24">
                <path d={MARK_PATH} />
              </svg>
              Evaluation report
            </span>
            <span className="sh-id">pb-claims-3b v1.3 · 28 Nov</span>
          </div>
          <div className="sheet sheet-front">
            <div className="sh-head">
              <span className="sh-brand">
                <svg viewBox="0 0 24 24">
                  <path d={MARK_PATH} />
                </svg>
                Evaluation report
              </span>
              <span className="sh-id">claims-bench v3 · 2,400 items · 05 Dec</span>
            </div>
            <table className="sh-table">
              <thead>
                <tr>
                  <th>Suite</th>
                  <th>Gate</th>
                  <th>70B API</th>
                  <th>Open 8B</th>
                  <th className="sh-ours">pb-claims-3b</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r, i) => (
                  <tr style={v({ '--i': i })} key={r.suite}>
                    <td>{r.suite}</td>
                    <td className="sh-gate">{r.gate}</td>
                    <td className={r.big[1] ? 'sh-pass' : 'sh-fail'}>{r.big[0]}</td>
                    <td className={r.open[1] ? 'sh-pass' : 'sh-fail'}>{r.open[0]}</td>
                    <td className="sh-ours">
                      <span className="sh-v">{r.ours}</span>
                      <span className="sh-tick">
                        <svg viewBox="0 0 16 16">
                          <path d="M3.5 8.5l3 3 6-7" />
                        </svg>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="sh-foot">
              <span>6 of 6 gates passed</span>
              <span>signed off · risk &amp; claims</span>
            </div>
            <span className="sh-stamp">
              <svg viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="29" />
                <circle cx="32" cy="32" r="22" />
                <path d="M23 32.5l6.5 6.5 12.5-13.5" />
              </svg>
              <span>
                Release
                <br />
                gate passed
              </span>
            </span>
            <i className="mc-sheen"></i>
          </div>
        </div>
      </div>
      <div className="card-shadow"></div>
    </div>
  )
}
