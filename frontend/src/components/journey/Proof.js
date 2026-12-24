import Icon from "../Icon";

// One moving picture per person, drawn only from what their own quote says.
const n = (count) => Array.from({ length: count }, (_, i) => i);

const Angela = () => (
  <div className="pf pf-kg">
    <p className="pf-big"><span className="pf-count" /> <small>kg lost</small></p>
    <div className="pf-kilos">{n(12).map((i) => <span key={i} style={{ "--i": i }}><i>1kg</i></span>)}</div>
    <p className="pf-note">Twelve kilos, gone one at a time.</p>
  </div>
);

const Simon = () => (
  <div className="pf pf-road">
    <svg viewBox="0 0 320 210">
      <path className="pf-route" d="M30 170 C 90 170, 70 90, 150 100 S 230 170, 285 130" pathLength="100" />
      <g className="pf-house"><path d="M252 122v-42l33-28 33 28v42z" /><path className="pf-door" d="M276 122v-22h18v22" /></g>
      <g className="pf-van"><rect x="-30" y="-30" width="42" height="26" rx="4" /><path d="M12 -22h11l9 10v8H12z" /><circle cx="-18" cy="-2" r="7" /><circle cx="20" cy="-2" r="7" /></g>
      <g className="pf-kit">{[["dumbbell", 70, 30], ["dumbbell", 130, 18], ["dumbbell", 188, 40]].map(([k, x, y], i) => <g key={x} style={{ "--i": i }} transform={`translate(${x} ${y})`}><g><circle r="17" /><path d="M-9 0h18M-9 -6v12M9 -6v12" /></g></g>)}</g>
    </svg>
    <p className="pf-note">The gym drives to the front door.</p>
  </div>
);

const Laura = () => (
  <div className="pf pf-week">
    <div className="pf-breathe"><span>calm</span></div>
    <ul>{["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <li key={i} style={{ "--i": i }} data-on={i % 2 === 0}><small>{d}</small><i>{i % 2 === 0 && <Icon name="check" size={18} />}</i></li>)}</ul>
    <div className="pf-stamps">{["Strength", "Confidence", "Routine"].map((w, i) => <b key={w} style={{ "--i": i }}>{w}</b>)}</div>
  </div>
);

const Brittany = () => (
  <div className="pf pf-build">
    <svg viewBox="0 0 320 250">
      <g className="pf-block" style={{ "--i": 0 }}><rect x="60" y="190" width="200" height="46" rx="10" /><text x="160" y="219">STRUCTURE</text></g>
      <g className="pf-block pf-block-2" style={{ "--i": 1 }}><rect x="90" y="140" width="140" height="46" rx="10" /><text x="160" y="169">CONFIDENCE</text></g>
      <g className="pf-person"><circle cx="160" cy="52" r="14" /><path d="M160 68v38M160 106l-16 32M160 106l16 32M160 80l-30-26M160 80l30-26" /></g>
    </svg>
    <p className="pf-note">One built on top of the other.</p>
  </div>
);

export const proofs = { Angela, Simon, Laura, Brittany };
