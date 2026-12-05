/* A deploy plan that switches between two models: a 70B general model at
   16-bit, spread over four GPUs, and the 3B specialized model quantized to
   4-bit, which fits on one and frees the other three. Its precision bits go
   dark, the GPU bars empty, and the serving figures turn over. The resting
   frame is the specialized model. Sample figures. A 9 s loop. */
import { v } from '../_lib/v'

const GPUS = [
  ['37 GB', '6.2 GB'],
  ['37 GB', 'free'],
  ['37 GB', 'free'],
  ['37 GB', 'free'],
]

const FIGURES = [
  ['Memory', '148 GB', '6.2 GB'],
  ['Throughput', '410 tok/s', '2,900 tok/s'],
  ['Latency p95', '1.4 s', '180 ms'],
  ['Cost / 1k queries', '$6.80', '$0.40'],
]

export function DeploymentPicture() {
  return (
    <div
      className="asset a-deploy"
      role="img"
      aria-label="A deploy plan inside your own network, with sample figures, switching between two models. Before: a 70-billion-parameter general model at 16-bit precision uses 148 gigabytes across four GPUs, 37 on each; 410 tokens a second, 1.4 seconds at the 95th percentile, 6.80 dollars per thousand queries. After: the 3-billion-parameter specialized model, quantized to 4-bit, fits in 6.2 gigabytes on one GPU and frees the other three; 2,900 tokens a second, 180 milliseconds, 40 cents per thousand queries. Quantized in 11 minutes for a loss of 0.4 points of accuracy. No outbound calls; ready for an air-gapped network."
    >
      <div className="win dp-win">
        <div className="win-bar">
          <i></i>
          <i></i>
          <i></i>
          <span>pb-serve · deploy plan</span>
          <span className="dp-where">on-prem · your VPC</span>
        </div>
        <div className="dp-model">
          <span className="dp-k">model</span>
          <span className="swap">
            <span className="v-a">llm-70b-general</span>
            <span className="v-b">pb-claims-3b v1.4</span>
          </span>
        </div>
        <div className="dp-bits">
          <span className="dp-k">precision</span>
          <span className="bits" aria-hidden="true">
            {Array.from({ length: 16 }, (_, b) => (
              <i style={v({ '--b': b })} key={b}></i>
            ))}
          </span>
          <b className="swap">
            <span className="v-a">FP16</span>
            <span className="v-b">INT4</span>
          </b>
        </div>
        <ul className="gpus" role="list">
          {GPUS.map(([before, after], i) => (
            <li className={`gpu gpu-${i}`} key={i}>
              <span className="gpu-name">GPU {i}</span>
              <span className="gpu-bar">
                <i></i>
              </span>
              <span className="gpu-cap swap">
                <span className="v-a">{before}</span>
                <span className="v-b">{after}</span>
              </span>
              <span className="gpu-size">80 GB</span>
            </li>
          ))}
        </ul>
        <dl className="dp-figs">
          {FIGURES.map(([k, before, after]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd className="swap">
                <span className="v-a">{before}</span>
                <span className="v-b">{after}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="chip dp-quant">
        <b>Quantized in 11 min</b>
        <span>accuracy −0.4 pts · within gate</span>
      </div>
      <div className="chip dp-air">
        <span className="chip-dot"></span>No outbound calls · air-gap ready
      </div>
    </div>
  )
}
