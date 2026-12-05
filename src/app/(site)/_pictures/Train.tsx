/* A fine-tuning run in a console: the training and validation loss drawing
   themselves down, the log printing a line at each checkpoint, the epoch
   bar filling; then the evaluation at the last checkpoint arrives beside it
   and the model card it produced floats below. Sample data. A 9 s loop
   (styles/assets.css). */
import { MARK_PATH } from '../_components/Mark'
import { v } from '../_lib/v'

/* The chart is 360 × 130 in its own units: loss 0.3 at the floor, 2.7 at
   the top, steps 0 to 2,400 across. Drawn once, on the server, from a
   seeded random, so every visit sees the same run. */
const X0 = 34
const X1 = 352
const STEPS = 2400
const x = (s: number) => X0 + (s / STEPS) * (X1 - X0)
const y = (loss: number) => 118 - ((loss - 0.3) / 2.4) * 106
const r1 = (n: number) => Math.round(n * 10) / 10

function rand(seed: number) {
  let s = seed >>> 0
  return () => {
    s ^= s << 13
    s >>>= 0
    s ^= s >> 17
    s ^= s << 5
    s >>>= 0
    return s / 4294967296
  }
}

function curve(every: number, floor: number, height: number, tau: number, jitter: number, seed: number) {
  const r = rand(seed)
  const pts: string[] = []
  for (let s = 0; s <= STEPS; s += every) {
    const loss = floor + height * Math.exp(-s / tau) + (r() - 0.5) * jitter * (0.35 + Math.exp(-s / 900))
    pts.push(`${pts.length ? 'L' : 'M'}${r1(x(s))} ${r1(y(loss))}`)
  }
  return pts.join('')
}

const TRAIN = curve(40, 0.5, 2.05, 520, 0.22, 20261205)
const VAL = curve(200, 0.6, 1.95, 560, 0.05, 7)

const LOG = [
  ['600', '1.214', '1.302', '2.0e-4'],
  ['1200', '0.781', '0.844', '1.6e-4'],
  ['1800', '0.596', '0.671', '9.0e-5'],
  ['2400', '0.512', '0.603', '2.0e-5'],
]

export function TrainPicture() {
  return (
    <div
      className="asset a-train"
      role="img"
      aria-label="A fine-tuning run in a console, with sample data. Run 0412 adapts an open 3-billion-parameter model to insurance claims with LoRA, on 40,212 examples across two GPUs. Training and validation loss fall from about 2.5 to 0.5 and 0.6 over 2,400 steps, the log prints a line every 600 steps, and a checkpoint is saved. At the last checkpoint, exact match on the domain benchmark is 0.91, up 0.38 on the base model. The result is pb-claims-3b version 1.4: 3.1 billion parameters, 4-bit, 1.9 gigabytes."
    >
      <div className="win tr-win">
        <div className="win-bar">
          <i></i>
          <i></i>
          <i></i>
          <span>pb-train · claims-3b · run 0412</span>
          <span className="win-live tr-live">Training</span>
        </div>
        <dl className="tr-cfg">
          <div><dt>base</dt><dd>open-3b-instruct</dd></div>
          <div><dt>method</dt><dd>LoRA r=16 α=32</dd></div>
          <div><dt>data</dt><dd>40,212 examples</dd></div>
          <div><dt>gpus</dt><dd>2× L40S</dd></div>
        </dl>
        <div className="tr-chart">
          <svg viewBox="0 0 360 140">
            {[0.5, 1.5, 2.5].map((l) => (
              <g key={l}>
                <line className="tr-grid" x1={X0} x2={X1} y1={r1(y(l))} y2={r1(y(l))} />
                <text className="tr-ax" x={X0 - 6} y={r1(y(l)) + 3} textAnchor="end">
                  {l.toFixed(1)}
                </text>
              </g>
            ))}
            {[0, 600, 1200, 1800, 2400].map((s) => (
              <text className="tr-ax" x={r1(x(s))} y="134" textAnchor="middle" key={s}>
                {s ? `${s / 1000}k` : '0'}
              </text>
            ))}
            <path className="tr-val" pathLength="100" d={VAL} />
            <path className="tr-train" pathLength="100" d={TRAIN} />
          </svg>
          <span className="tr-key">
            <i className="k-train"></i>train <i className="k-val"></i>val
          </span>
        </div>
        <ol className="tr-log" role="list">
          {LOG.map(([step, loss, val, lr], i) => (
            <li style={v({ '--i': i })} key={step}>
              <span className="lg-k">step</span> {step.padStart(4, ' ')} <span className="lg-k">loss</span> {loss}{' '}
              <span className="lg-k">val</span> {val} <span className="lg-k">lr</span> {lr}
            </li>
          ))}
          <li className="tr-ok" style={v({ '--i': 4 })}>
            ✓ checkpoint saved <span className="lg-k">ckpt-2400 · 6.1 GB</span>
          </li>
        </ol>
        <div className="tr-prog">
          <span>epoch 3/3</span>
          <i></i>
          <b>100%</b>
        </div>
      </div>
      <div className="chip tr-eval">
        <span className="tr-eval-k">eval @ step 2400</span>
        <b>0.91</b>
        <span>exact match · claims-bench</span>
        <span className="tr-up">▲ 0.38 vs base</span>
      </div>
      <div className="chip tr-card">
        <span className="tr-mark">
          <svg viewBox="0 0 24 24">
            <path d={MARK_PATH} />
          </svg>
        </span>
        <span className="tr-card-t">
          <b>pb-claims-3b v1.4</b>
          <small>3.1B params · 4-bit · 1.9 GB</small>
        </span>
      </div>
    </div>
  )
}
