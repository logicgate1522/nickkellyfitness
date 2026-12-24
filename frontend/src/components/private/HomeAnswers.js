"use client";
import useAutoStep from "./useAutoStep";

// One small moving picture for each question about training at home, in the order of the questions.
const scenes = [
  // I bring the kit: it climbs out of the bag.
  <g key="kit"><g className="ha-pop" style={{ "--i": 0 }}><path d="M62 52h36M56 40v24M104 40v24" /></g><g className="ha-pop" style={{ "--i": 1 }}><circle cx="136" cy="54" r="16" /><path d="M128 40q8-18 16 0" /></g><g className="ha-pop" style={{ "--i": 2 }}><ellipse className="ha-red" cx="180" cy="50" rx="18" ry="26" /></g><path className="ha-fill" d="M46 76h148l-12 36H58z" /></g>,
  // A large rug is enough: it rolls out and is measured.
  <g key="rug"><rect className="ha-rug" x="40" y="34" width="160" height="66" rx="8" /><g className="ha-measure"><path className="ha-red" d="M40 116h160M40 108v16M200 108v16" /></g><g className="ha-breathe"><circle cx="120" cy="50" r="9" /><path d="M120 60v20M120 66l-18-10M120 66l18-10M120 80l-12 16M120 80l12 16" /></g></g>,
  // Where I travel: the van on its way.
  <g key="van"><path className="ha-road" d="M0 104h240" /><g className="ha-drive"><path className="ha-fill" d="M70 52h62v44H70zM132 64h22l14 18v14h-36z" /><circle className="ha-wheel" cx="92" cy="98" r="10" /><circle className="ha-wheel" cx="146" cy="98" r="10" /></g><path className="ha-wind ha-red" d="M16 62h30M6 78h34" /></g>,
  // Outside the area: the same coaching on screen.
  <g key="screen"><rect x="70" y="30" width="100" height="66" rx="8" /><path d="M54 106h132" /><path className="ha-fill" d="M110 50l28 13-28 13z" />{[0, 1, 2].map((i) => <path key={i} className="ha-signal ha-red" style={{ "--i": i }} d={`M${182 + i * 12} ${50 - i * 6}q12 14 0 ${28 + i * 12}`} />)}</g>,
  // 45 minutes: the hand sweeps three quarters of the dial.
  <g key="clock"><circle cx="120" cy="65" r="46" /><circle className="ha-dial" cx="120" cy="65" r="38" pathLength="100" /><path className="ha-hand" d="M120 65V32" /><circle className="ha-fill" cx="120" cy="65" r="5" /></g>,
  // Partner or friends: more people join in.
  <g key="friends">{[50, 98, 146, 194].map((x, i) => <g key={x} className="ha-join" style={{ "--i": i }}><g className={i % 2 ? "ha-red" : undefined}><circle cx={x} cy="44" r="11" /><path d={`M${x} 56v30M${x} 86l-12 24M${x} 86l12 24M${x} 64l-18-18M${x} 64l18-18`} /></g></g>)}</g>,
];

const MS = 4000;

// Every question in view on one side; on the other, the answer and its moving picture, taken in turn.
export default function HomeAnswers({ items }) {
  const { ref, step, play, still, go } = useAutoStep(items.length, MS, 0.3);
  const at = still ? 0 : step;
  return (
    <div className="haq" ref={ref} style={{ "--ms": `${MS}ms` }}>
      <ol>
        {items.map((f, i) => (
          <li key={f.q} data-on={i === at}>
            <button type="button" aria-pressed={i === at} onClick={() => go(i)}><span aria-hidden="true">0{i + 1}</span>{f.q}</button>
            <i key={`${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
          </li>
        ))}
      </ol>
      <div className="haq-stage">
        <svg key={at} viewBox="0 0 240 130" aria-hidden="true">{scenes[at]}</svg>
        <div className="haq-words">
          {items.map((f, i) => (
            <div key={f.q} data-on={i === at} aria-hidden={i !== at}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
