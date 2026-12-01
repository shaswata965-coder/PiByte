/* The evaluation card made like a metal payment card, turning slowly in a
   passing light. Sample data. */
import { MARK_PATH } from '../_components/Mark'

export function EvaluationPicture() {
  return (
    <div className="asset a-card" role="img" aria-label="An evaluation card made like a metal payment card, with sample data. PiByte evaluation card for the model pb-claims-3b version 1.4, card number PB 0042 CLM 1.4, domain insurance claims, tier 1, evaluated, re-test due September 2027. A second card for doc-extract version 2.0 sits behind it.">
      <div className="card-tilt"><div className="card-float">
        <div className="mcard mcard-back">
          <span className="mc-brand"><svg viewBox="0 0 24 24"><path d={MARK_PATH} /></svg>pibyte</span>
          <span className="mc-num">PB 0117 DOC 2.0</span>
          <span className="mc-meta"><span><small>Model</small>doc-extract v2.0</span></span>
        </div>
        <div className="mcard mcard-front">
          <span className="mc-brand"><svg viewBox="0 0 24 24"><path d={MARK_PATH} /></svg>pibyte</span>
          <span className="mc-kind">Evaluation card</span>
          <span className="mc-seal"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" /><circle cx="32" cy="32" r="21" /><path d="M23 32.5l6.5 6.5 12.5-13.5" /></svg><span>Evaluated</span></span>
          <span className="mc-num">PB 0042 CLM 1.4</span>
          <span className="mc-meta"><span><small>Domain</small>Insurance claims</span><span><small>Re-test by</small>09/27</span></span>
          <span className="mc-tier">Tier 1</span>
          <i className="mc-sheen"></i>
        </div>
      </div></div>
      <div className="card-shadow"></div>
    </div>
  )
}
