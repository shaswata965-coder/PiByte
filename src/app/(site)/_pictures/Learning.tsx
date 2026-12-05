/* Continual learning on a floating slab: a model's accuracy on each week's
   new questions as four changes land in the business. Frozen at v1.0 it loses
   ground at each one; with continual updates it dips and recovers after each.
   Beside it the model registry, where the latest update arrives as a canary
   and goes live. Sample data; the chart is computed by
   tools/draw-learning.mjs and this is its output. */
import { v } from '../_lib/v'

const VERSIONS = [
  ['v1.3', '+280 docs', '12 min'],
  ['v1.2', '+190 docs', '11 min'],
  ['v1.1', '+405 docs', '16 min'],
]

export function LearningPicture() {
  return (
    <div className="asset a-learn" role="img" aria-label="Continual learning, shown as a chart on a floating slab with sample data. Accuracy on each week's new questions from August to November, against a target of 85 percent. Four changes land in the business, marked v1.1 to v1.4. A model frozen at version 1.0 falls with each one, from 92 to 79 percent. With continual updates the model dips briefly at each change and recovers, ending near 93 percent; in late October it is 11 points ahead. Beside it the model registry for pb-claims-3b: version 1.4 arrives with 312 new documents, trained in 14 minutes, goes from canary to live; versions 1.3, 1.2 and 1.1 are archived. Forgetting on the retention set is minus 0.3 points, with no full retrain.">
      <span className="mist m1"></span><span className="mist m2"></span>
      <div className="slab-bob">
        <div className="slab">
          <div className="slab-face">
            <svg viewBox="0 0 400 300"><line className="f-grid" x1="16" x2="384" y1="53" y2="53" /><text className="f-ax" x="18" y="47">95%</text><line className="f-grid" x1="16" x2="384" y1="110.5" y2="110.5" /><text className="f-ax" x="18" y="104.5">90%</text><line className="f-grid" x1="16" x2="384" y1="225.5" y2="225.5" /><text className="f-ax" x="18" y="219.5">80%</text><line className="f-floor" x1="16" x2="384" y1="168" y2="168" /><text className="f-ax f-floor-t" x="18" y="162">Target 85%</text><line className="f-tick" x1="134.5" x2="134.5" y1="266" y2="274" /><text className="f-ax" x="138.5" y="286">Sep</text><line className="f-tick" x1="235.7" x2="235.7" y1="266" y2="274" /><text className="f-ax" x="239.7" y="286">Oct</text><line className="f-tick" x1="340.2" x2="340.2" y1="266" y2="274" /><text className="f-ax" x="344.2" y="286">Nov</text><line className="f-today" x1="83.9" x2="83.9" y1="22" y2="264" /><text className="f-ax f-today-t" x="83.9" y="18" textAnchor="middle">v1.1</text><line className="f-today" x1="158.1" x2="158.1" y1="22" y2="264" /><text className="f-ax f-today-t" x="158.1" y="18" textAnchor="middle">v1.2</text><line className="f-today" x1="232.3" x2="232.3" y1="22" y2="264" /><text className="f-ax f-today-t" x="232.3" y="18" textAnchor="middle">v1.3</text><line className="f-today" x1="306.5" x2="306.5" y1="22" y2="264" /><text className="f-ax f-today-t" x="306.5" y="18" textAnchor="middle">v1.4</text><path className="f-old" d="M30 86.6L33.4 85.6L36.7 83.2L40.1 83.3L43.5 85.1L46.9 85.7L50.2 84.1L53.6 85.1L57 84.1L60.3 84L63.7 81.9L67.1 83.4L70.5 84.2L73.8 84L77.2 85.2L80.6 85.9L83.9 86.1L87.3 104.6L90.7 122.3L94.1 122L97.4 120.2L100.8 121.4L104.2 120.3L107.5 121.6L110.9 123.2L114.3 126.5L117.7 125.6L121 123.5L124.4 122.2L127.8 121.9L131.1 120.6L134.5 121.3L137.9 123L141.3 124.7L144.6 122.9L148 123.2L151.4 124.1L154.7 124.6L158.1 124.3L161.5 142.3L164.9 162.6L168.2 163.2L171.6 163.1L175 164L178.3 162.4L181.7 163.5L185.1 161.5L188.5 163.1L191.8 163.7L195.2 162.3L198.6 161.7L201.9 159.3L205.3 159.4L208.7 158.6L212.1 160.1L215.4 162.7L218.8 161.8L222.2 160.2L225.5 158.7L228.9 160.7L232.3 159.9L235.7 179L239 195.6L242.4 198.6L245.8 199.6L249.1 200.8L252.5 199.2L255.9 196.8L259.3 196.1L262.6 196L266 197.7L269.4 199.7L272.7 201.3L276.1 199.6L279.5 198.2L282.9 198L286.2 201L289.6 201.1L293 201.5L296.3 199.6L299.7 199.1L303.1 198.5L306.5 198.3L309.8 217.9L313.2 237L316.6 238.4L319.9 236.9L323.3 235.5L326.7 235.9L330.1 237.3L333.4 236.4L336.8 237.2L340.2 237.4L343.5 238L346.9 237.3L350.3 236.8L353.7 237.6L357 235.3L360.4 235.9L363.8 236.2L367.1 238.5L370.5 239.6L373.9 238L377.3 238.2L380.6 236.8L384 237.7" /><text className="f-ax f-old-t" x="384" y="257.7" textAnchor="end">Frozen at v1.0</text><g className="f-fc"><path className="f-band" d="M30 78.6L33.4 77.5L36.7 75.2L40.1 75.3L43.5 77L46.9 77.7L50.2 76.1L53.6 77.1L57 76L60.3 76L63.7 73.8L67.1 75.4L70.5 76.1L73.8 76L77.2 77.1L80.6 77.9L83.9 67.7L87.3 88.5L90.7 107.7L94.1 90.7L97.4 79.9L100.8 76.2L104.2 72.4L107.5 73.6L110.9 74.5L114.3 77.3L117.7 76.2L121 74L124.4 72.5L127.8 72.2L131.1 71L134.5 71.6L137.9 73.3L141.3 75L144.6 73.2L148 73.5L151.4 74.4L154.7 74.9L158.1 64.3L161.5 84.6L164.9 106.4L168.2 90.2L171.6 81.2L175 77.2L178.3 72.8L181.7 73.8L185.1 71.1L188.5 72.2L191.8 72.7L195.2 71.1L198.6 70.5L201.9 68L205.3 68.1L208.7 67.3L212.1 68.8L215.4 71.4L218.8 70.5L222.2 68.9L225.5 67.4L228.9 69.4L232.3 58.3L235.7 79.7L239 97.8L242.4 84L245.8 76.1L249.1 72.3L252.5 67.9L255.9 65.5L259.3 64.1L262.6 63.6L266 65L269.4 66.9L272.7 68.4L276.1 66.7L279.5 65.3L282.9 65.1L286.2 68L289.6 68.1L293 68.5L296.3 66.7L299.7 66.1L303.1 65.6L306.5 55L309.8 76.9L313.2 97.5L316.6 82.2L319.9 71.7L323.3 65.4L326.7 63L330.1 64.4L333.4 62.7L336.8 63.1L340.2 63L343.5 63.6L346.9 62.8L350.3 62.2L353.7 63.1L357 60.8L360.4 61.4L363.8 61.7L367.1 63.9L370.5 65L373.9 63.5L377.3 63.7L380.6 62.3L384 63.2L384 79.3L380.6 78.4L377.3 79.8L373.9 79.6L370.5 81.1L367.1 80L363.8 77.8L360.4 77.5L357 76.9L353.7 79.2L350.3 78.3L346.9 78.9L343.5 79.7L340.2 79.1L336.8 79.2L333.4 78.8L330.1 80.5L326.7 81.9L323.3 85.5L319.9 93.2L316.6 105.9L313.2 124.3L309.8 107.9L306.5 91.8L303.1 81.7L299.7 82.2L296.3 82.8L293 84.6L289.6 84.2L286.2 84.1L282.9 81.2L279.5 81.4L276.1 82.8L272.7 84.5L269.4 83L266 81.1L262.6 79.7L259.3 80.2L255.9 81.6L252.5 86.8L249.1 92.3L245.8 97.6L242.4 107.7L239 124.5L235.7 110.6L232.3 95.1L228.9 85.5L225.5 83.5L222.2 85L218.8 86.6L215.4 87.5L212.1 84.9L208.7 83.4L205.3 84.2L201.9 84.1L198.6 86.6L195.2 87.2L191.8 88.8L188.5 88.3L185.1 87.2L181.7 89.9L178.3 91.7L175 97.2L171.6 102.7L168.2 113.9L164.9 133.1L161.5 115.5L158.1 101.1L154.7 91L151.4 90.5L148 89.6L144.6 89.3L141.3 91.1L137.9 89.4L134.5 87.7L131.1 87.1L127.8 88.3L124.4 88.6L121 90.1L117.7 92.3L114.3 93.4L110.9 90.6L107.5 89.7L104.2 91.3L100.8 96.2L97.4 101.5L94.1 114.4L90.7 134.4L87.3 119.5L83.9 104.5L80.6 94L77.2 93.2L73.8 92.1L70.5 92.2L67.1 91.5L63.7 89.9L60.3 92.1L57 92.1L53.6 93.2L50.2 92.2L46.9 93.8L43.5 93.1L40.1 91.4L36.7 91.3L33.4 93.6L30 94.7Z" /><path className="f-p50" pathLength="100" d="M30 86.6L33.4 85.6L36.7 83.2L40.1 83.3L43.5 85.1L46.9 85.7L50.2 84.1L53.6 85.1L57 84.1L60.3 84L63.7 81.9L67.1 83.4L70.5 84.2L73.8 84L77.2 85.2L80.6 85.9L83.9 86.1L87.3 104L90.7 121L94.1 102.5L97.4 90.7L100.8 86.2L104.2 81.8L107.5 81.6L110.9 82.5L114.3 85.3L117.7 84.2L121 82L124.4 80.6L127.8 80.3L131.1 79L134.5 79.7L137.9 81.4L141.3 83.1L144.6 81.3L148 81.6L151.4 82.5L154.7 82.9L158.1 82.7L161.5 100.1L164.9 119.7L168.2 102.1L171.6 91.9L175 87.2L178.3 82.2L181.7 81.9L185.1 79.2L188.5 80.3L191.8 80.7L195.2 79.2L198.6 78.5L201.9 76.1L205.3 76.1L208.7 75.3L212.1 76.9L215.4 79.4L218.8 78.6L222.2 76.9L225.5 75.4L228.9 77.4L232.3 76.7L235.7 95.1L239 111.1L242.4 95.8L245.8 86.9L249.1 82.3L252.5 77.4L255.9 73.6L259.3 72.1L262.6 71.6L266 73.1L269.4 75L272.7 76.5L276.1 74.7L279.5 73.3L282.9 73.1L286.2 76.1L289.6 76.2L293 76.6L296.3 74.7L299.7 74.2L303.1 73.7L306.5 73.4L309.8 92.4L313.2 110.9L316.6 94L319.9 82.4L323.3 75.4L326.7 72.5L330.1 72.5L333.4 70.8L336.8 71.2L340.2 71.1L343.5 71.6L346.9 70.9L350.3 70.3L353.7 71.1L357 68.8L360.4 69.4L363.8 69.7L367.1 72L370.5 73.1L373.9 71.5L377.3 71.7L380.6 70.3L384 71.2" /></g><text className="f-ax f-p50-t" x="384" y="55.2" textAnchor="end">Continual updates</text><circle className="f-ring" cx="293" cy="76.6" r="6" /><circle className="f-low" cx="293" cy="76.6" r="6" /></svg>
            <span className="pin" style={{ left: '73.2%', top: '25.5%' }}><span className="pin-in"><span className="pin-card"><b>+11 pts</b><small>vs frozen &middot; wk 43</small></span><i className="pin-stem"></i></span></span>
          </div>
          <div className="slab-edge e-front"></div>
          <div className="slab-edge e-side"></div>
        </div>
      </div>
      <div className="slab-shadow"></div>
      <span className="mist m3"></span>
      <div className="chip reg">
        <div className="reg-head">
          <b>registry</b>
          <span>pb-claims-3b</span>
        </div>
        <ul className="reg-list" role="list">
          <li className="reg-new">
            <b>v1.4</b>
            <span className="swap reg-state">
              <span className="v-a tag tag-warn">canary</span>
              <span className="v-b tag tag-good">live</span>
            </span>
            <span>+312 docs</span>
            <span>14 min</span>
          </li>
          {VERSIONS.map(([ver, docs, time], i) => (
            <li style={v({ '--i': i })} key={ver}>
              <b>{ver}</b>
              <span className="reg-old">archived</span>
              <span>{docs}</span>
              <span>{time}</span>
            </li>
          ))}
        </ul>
        <div className="reg-foot">
          forgetting <b>−0.3 pts</b> · no full retrain
        </div>
      </div>
    </div>
  )
}
