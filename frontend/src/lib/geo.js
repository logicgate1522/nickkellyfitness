// Geometry for the coverage explorer. Everything is drawn from the approximate coordinates in areas.js,
// so the map is illustrative: coverage is decided by driving time, never by what is drawn here.
import { places, towns, villagesNear } from "./areas";

const LNG0 = -3.68, LNG1 = -2.4, LAT0 = 51.06, LAT1 = 50.5, KX = 0.633;
const SCALE = 1000 / ((LNG1 - LNG0) * KX);
export const W = 1000;
export const H = Math.round((LAT0 - LAT1) * SCALE);
export const proj = (p) => [(p.lng - LNG0) * KX * SCALE, (LAT0 - p.lat) * SCALE];

export const miles = (a, b) => {
  const R = 3958.8, rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

export const HUB = places.find((p) => p.slug === "axminster");
export const HUB_XY = proj(HUB);

// A hand-drawn approximation of the English Channel coast, [lng, lat].
export const COAST = [[-3.68, 50.47], [-3.56, 50.52], [-3.47, 50.57], [-3.43, 50.605], [-3.41, 50.615], [-3.32, 50.628], [-3.24, 50.675], [-3.14, 50.688], [-3.07, 50.702], [-2.99, 50.71], [-2.93, 50.722], [-2.84, 50.722], [-2.76, 50.71], [-2.64, 50.68], [-2.52, 50.635], [-2.45, 50.61], [-2.4, 50.6]];
const fmt = (pts) => pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
const inner = COAST.map(([lng, lat]) => proj({ lng, lat }));
const coastPts = [[-700, inner[0][1] + 150], ...inner, [W + 700, inner[inner.length - 1][1] - 10]];
export const coastLine = `M${fmt(coastPts)}`;
export const seaPath = `${coastLine}L${W + 700} ${H + 700}L-700 ${H + 700}Z`;

function hull(input) {
  const pts = [...input].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const build = (list) => {
    const out = [];
    for (const p of list) {
      while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  };
  return build(pts).concat(build([...pts].reverse()));
}

export const regionIds = ["east-devon", "west-dorset", "south-somerset", "exeter"];

// Closed Catmull-Rom curve through the points: a smooth, rounded outline instead of a jagged polygon.
function smooth(pts) {
  const n = pts.length; let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + "Z";
}
// A soft outline around each region's places, thinned out so the curve stays gentle.
export const zones = Object.fromEntries(regionIds.map((id) => {
  const pts = places.filter((p) => p.region === id).map(proj);
  const pad = id === "exeter" ? 34 : 58;
  const padded = pts.flatMap(([x, y]) => Array.from({ length: 10 }, (_, i) => [x + Math.cos((i * Math.PI) / 5) * pad, y + Math.sin((i * Math.PI) / 5) * pad]));
  let h = hull(padded);
  // Chaikin corner-cutting: each pass rounds every corner, so the outline ends up smooth and organic.
  for (let k = 0; k < 4; k++) h = h.flatMap((pt, i) => { const q = h[(i + 1) % h.length]; return [[pt[0] * 0.75 + q[0] * 0.25, pt[1] * 0.75 + q[1] * 0.25], [pt[0] * 0.25 + q[0] * 0.75, pt[1] * 0.25 + q[1] * 0.75]]; });
  const step = Math.max(1, Math.floor(h.length / 40)); h = h.filter((_, i) => i % step === 0);
  const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
  return [id, { d: smooth(h), cx, cy }];
}));

export function boundsOf(list) {
  const pts = list.map(proj);
  return { x0: Math.min(...pts.map((p) => p[0])), x1: Math.max(...pts.map((p) => p[0])), y0: Math.min(...pts.map((p) => p[1])), y1: Math.max(...pts.map((p) => p[1])) };
}

// Villages gathered around their nearest town, drawn as one numbered bubble until you zoom in.
export const clusters = Object.keys(towns).map((slug) => {
  const villages = villagesNear(slug);
  if (villages.length < 3) return null;
  const hub = places.find((p) => p.slug === slug);
  const pts = villages.map(proj);
  return { hub, villages, cx: pts.reduce((s, p) => s + p[0], 0) / pts.length, cy: pts.reduce((s, p) => s + p[1], 0) / pts.length };
}).filter(Boolean);
export const clusteredSlugs = new Set(clusters.flatMap((c) => c.villages.map((v) => v.slug)));
