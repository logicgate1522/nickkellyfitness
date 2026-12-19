"use client";
import useAutoStep from "./useAutoStep";
import Icon from "../Icon";

// name, latitude, longitude, label side. Real positions, so distances and directions read true.
const home = [50.782, -2.996];
const towns = [["Honiton", 50.8, -3.189, -1], ["Sidmouth", 50.68, -3.239, -1], ["Seaton", 50.708, -3.071, -1], ["Lyme Regis", 50.725, -2.937, 0], ["Bridport", 50.734, -2.758, 1], ["Crewkerne", 50.884, -2.795, 1], ["Chard", 50.873, -2.963, 1], ["Taunton", 51.015, -3.103, -1, true], ["Exeter", 50.722, -3.53, 1, true]];
const xy = (lat, lon) => [Math.round(300 + (lon - home[1]) * 440), Math.round(245 - (lat - home[0]) * 690)];
const [hx, hy] = xy(...home);
const road = (x, y) => `M${hx} ${hy} Q${(hx + x) / 2 + (y - hy) * 0.18} ${(hy + y) / 2 - (x - hx) * 0.18} ${x} ${y}`;

// A tour of the patch: the car sets off from Axminster to one town after another. Any town can be tapped.
export default function Reach() {
  const { ref, step, go } = useAutoStep(towns.length, 2600);
  const at = step % towns.length;
  const [name, lat, lon, , far] = towns[at];
  return (
    <div className="reach" ref={ref}>
      <svg viewBox="0 0 600 450" role="img" aria-label="Map of towns around Axminster where Nick trains people at home">
        <path className="reach-sea" d="M0 340 C70 318 110 322 160 326 S240 300 290 296 S370 306 420 292 S520 316 600 330 V450 H0Z" />
        <g className="reach-rings">{[80, 160, 240].map((r) => <circle key={r} cx={hx} cy={hy} r={r} />)}</g>
        <g className="reach-sweep" style={{ transformOrigin: `${hx}px ${hy}px` }}><path d={`M${hx} ${hy} L${hx + 240} ${hy} A240 240 0 0 0 ${hx + 208} ${hy - 120}Z`} /></g>
        {towns.map(([n, a, o], i) => { const [x, y] = xy(a, o); return <path key={n} className="reach-road" data-on={i === at} d={road(x, y)} pathLength="100" />; })}
        {towns.map(([n, a, o, side, by], i) => {
          const [x, y] = xy(a, o);
          return (
            <g key={n} className="reach-town" data-on={i === at} data-far={!!by} onClick={() => go(i)}>
              <circle className="hit" cx={x} cy={y} r="22" />
              <circle className="dot" cx={x} cy={y} r="6" />
              <text x={x + side * 13} y={y + (side ? 5 : 27)} textAnchor={side < 0 ? "end" : side ? "start" : "middle"}>{n}</text>
            </g>
          );
        })}
        <circle className="reach-home" cx={hx} cy={hy} r="12" />
        <text className="reach-base" x={hx} y={hy - 24} textAnchor="middle">AXMINSTER</text>
        <circle className="reach-car" key={at} r="9" style={{ offsetPath: `path("${road(...xy(lat, lon))}")` }} />
      </svg>
      <p className="reach-card" key={name}><Icon name="pin" size={20} /><span><b>Axminster → {name}</b>{far ? "By arrangement" : "Within my regular area"}</span></p>
    </div>
  );
}
