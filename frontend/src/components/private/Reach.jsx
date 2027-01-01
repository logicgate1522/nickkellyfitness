"use client";
import useAutoStep from "./useAutoStep";
import Icon from "../Icon";

// latitude, longitude, label side, beyond the regular area. Real positions, so distances and directions read true.
// The town NAMES are the calling block's words (`data.towns`, same order); the map geometry stays here.
const home = [50.782, -2.996];
const places = [[50.8, -3.189, -1], [50.68, -3.239, -1], [50.708, -3.071, -1], [50.725, -2.937, 0], [50.734, -2.758, 1], [50.884, -2.795, 1], [50.873, -2.963, 1], [51.015, -3.103, -1, true], [50.722, -3.53, 1, true]];
const xy = (lat, lon) => [Math.round(300 + (lon - home[1]) * 440), Math.round(245 - (lat - home[0]) * 690)];
const [hx, hy] = xy(...home);
const road = (x, y) => `M${hx} ${hy} Q${(hx + x) / 2 + (y - hy) * 0.18} ${(hy + y) / 2 - (x - hx) * 0.18} ${x} ${y}`;
const rings = [80, 160, 240];

// A tour of the patch: the car sets off from Axminster to one town after another. Any town can be tapped.
// `data` = { ...data, E } of the calling block (private-area). SVG text cannot hold an editor, so the map's labels
// print the block's strings (the kit's binder edits them in place); the card below uses <E.Text>.
export default function Reach({ data }) {
  const { E } = data;
  const { ref, step, go } = useAutoStep(places.length, 2600);
  const at = step % places.length;
  const [lat, lon, , far] = places[at];
  return (
    <div className="reach" ref={ref}>
      <svg viewBox="0 0 600 450" role="img" aria-label={data.mapLabel}>
        <path className="reach-sea" d="M0 340 C70 318 110 322 160 326 S240 300 290 296 S370 306 420 292 S520 316 600 330 V450 H0Z" />
        <g className="reach-rings">{rings.map((r, i) => <circle key={i} cx={hx} cy={hy} r={r} />)}</g>
        <g className="reach-sweep" style={{ transformOrigin: `${hx}px ${hy}px` }}><path d={`M${hx} ${hy} L${hx + 240} ${hy} A240 240 0 0 0 ${hx + 208} ${hy - 120}Z`} /></g>
        {places.map(([a, o], i) => { const [x, y] = xy(a, o); return <path key={i} className="reach-road" data-on={i === at} d={road(x, y)} pathLength="100" />; })}
        {places.map(([a, o, side, by], i) => {
          const [x, y] = xy(a, o);
          return (
            <g key={i} className="reach-town" data-on={i === at} data-far={!!by} onClick={() => go(i)}>
              <circle className="hit" cx={x} cy={y} r="22" />
              <circle className="dot" cx={x} cy={y} r="6" />
              <text x={x + side * 13} y={y + (side ? 5 : 27)} textAnchor={side < 0 ? "end" : side ? "start" : "middle"}>{data.towns[i]}</text>
            </g>
          );
        })}
        <circle className="reach-home" cx={hx} cy={hy} r="12" />
        <text className="reach-base" x={hx} y={hy - 24} textAnchor="middle">{data.baseLabel}</text>
        <circle className="reach-car" key={at} r="9" style={{ offsetPath: `path("${road(...xy(lat, lon))}")` }} />
      </svg>
      <p className="reach-card" key={at}><Icon name="pin" size={20} /><span><b><E.Text path="from" /> → <E.Text path={`towns.${at}`} /></b><E.Text path={far ? "far" : "near"} /></span></p>
    </div>
  );
}
