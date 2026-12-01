/* A PiByte model answering on a phone: an enterprise question, the
   grounding score counting up past its threshold, the sources it used
   arriving with their relevance (an unvetted one left out), then the
   answer. Sample data. A 9 s loop (styles/assets.css). */
import { MARK_PATH } from '../_components/Mark'
import { v } from '../_lib/v'

export function AssistantPicture() {
  return (
    <div className="asset a-assist" role="img" aria-label="A PiByte assistant on a phone, with sample data. The claims desk asks whether burst-pipe damage is covered. The answer is grounded at 94 percent against a threshold of 85. Its sources: policy wording section 4.2, relevance 0.91; the claims manual, chapter 7, 0.78; circular 2025/14, 0.64; an unvetted forum post is left out. Answered with three citations in 180 milliseconds.">
      <div className="phone">
        <div className="phone-screen">
          <div className="ps-status"><span>9:41</span><span className="ps-sig"><i></i><i></i><i></i></span></div>
          <div className="ps-bar"><span className="ps-mark"><svg viewBox="0 0 24 24"><path d={MARK_PATH} /></svg>assistant</span><span className="ps-id">Q-20931</span></div>
          <div className="ps-who">
            <span className="ps-avatar">CD</span>
            <span className="ps-name"><b>Claims desk</b><small>Is burst-pipe damage covered?</small></span>
          </div>
          <div className="ps-dial">
            <span className="ps-dial-arc"><svg viewBox="0 0 200 112"><path className="dial-track" d="M20 100a80 80 0 0 1 160 0" /><path className="dial-fill" pathLength="100" d="M20 100a80 80 0 0 1 160 0" /><path className="dial-cut" d="M180.2 59.1 162.4 68.2" /></svg>
            <span className="dial-num"></span></span>
            <span className="dial-cap">Grounded in your documents &middot; threshold 85%</span>
          </div>
          <ul className="ps-reasons" role="list">
            <li style={v({ '--i': '0', '--w': '.91' })}><span>Policy wording HX-200, &sect;4.2</span><b className="up">0.91</b><i></i></li>
            <li style={v({ '--i': '1', '--w': '.78' })}><span>Claims manual, chapter 7</span><b className="up">0.78</b><i></i></li>
            <li style={v({ '--i': '2', '--w': '.64' })}><span>Circular 2025/14</span><b className="up">0.64</b><i></i></li>
            <li style={v({ '--i': '3', '--w': '.22' })}><span>Unvetted forum post</span><b className="down">Left out</b><i className="neg"></i></li>
          </ul>
          <div className="ps-decision"><span className="tag tag-good">Answered</span><span>3 citations &middot; 180 ms</span></div>
          <div className="ps-actions"><span>Show sources</span><span>Send reply</span></div>
        </div>
      </div>
      <div className="chip chip-a"><span className="chip-dot"></span>Answer logged for audit</div>
      <div className="chip chip-b"><b>pb-claims-3b v1.4</b><span>Runs in your cloud</span></div>
    </div>
  )
}
