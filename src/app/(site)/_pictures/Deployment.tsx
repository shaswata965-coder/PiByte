/* A donut of the memory it takes to serve a model, switching between a
   large general model and a compressed, specialized one that fits on a
   single GPU in your own data centre. Sample figures. */

export function DeploymentPicture() {
  return (
    <div className="asset a-deploy" role="img" aria-label="A donut of the memory needed to serve a model, with sample figures, switching between before and after. Before, a 70-billion-parameter general model at 16-bit needs 148 gigabytes: weights 72 percent, KV cache 14, retrieval index 6, activations 5, runtime 3. After, a 3-billion-parameter specialized model, distilled and quantized to 4-bit, needs 6.2 gigabytes: weights 31 percent, KV cache 26, retrieval index 22, activations 12, runtime 9.">
      <div className="donut-wrap">
        <svg className="donut" viewBox="0 0 200 200">
          <circle className="d-track" cx="100" cy="100" r="74" />
          <circle className="d-seg ds1" cx="100" cy="100" r="74" pathLength="100" />
          <circle className="d-seg ds2" cx="100" cy="100" r="74" pathLength="100" />
          <circle className="d-seg ds3" cx="100" cy="100" r="74" pathLength="100" />
          <circle className="d-seg ds4" cx="100" cy="100" r="74" pathLength="100" />
          <circle className="d-seg ds5" cx="100" cy="100" r="74" pathLength="100" />
        </svg>
        <div className="donut-mid">
          <span className="dm-cap">Memory to serve</span>
          <span className="dm-val swap"><span className="v-a">148 GB</span><span className="v-b">6.2 GB</span></span>
          <span className="dm-state swap"><span className="v-a">70B general, 16-bit</span><span className="v-b">3B specialized, 4-bit</span></span>
        </div>
      </div>
      <ul className="legend" role="list">
        <li className="lg1"><i></i>Weights<b className="swap"><span className="v-a">72%</span><span className="v-b">31%</span></b></li>
        <li className="lg2"><i></i>KV cache<b className="swap"><span className="v-a">14%</span><span className="v-b">26%</span></b></li>
        <li className="lg3"><i></i>Retrieval index<b className="swap"><span className="v-a">6%</span><span className="v-b">22%</span></b></li>
        <li className="lg4"><i></i>Activations<b className="swap"><span className="v-a">5%</span><span className="v-b">12%</span></b></li>
        <li className="lg5"><i></i>Runtime<b className="swap"><span className="v-a">3%</span><span className="v-b">9%</span></b></li>
      </ul>
    </div>
  )
}
