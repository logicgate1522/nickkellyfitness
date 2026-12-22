"use client";
import { useSyncExternalStore } from "react";

// A barbell squat-and-press, front on: squat, drive up, press overhead, lower. Drawn as moving lines so it stays crisp.
// Every limb's path is generated from a few poses, then eased between them with SMIL.
const T = [0, 0.22, 0.44, 0.66, 0.78, 0.92, 1];
const DROP = [0, 47, 0, 0, 0, 0, 0]; // how far the body sinks, in units
const PRESS = [0, 0, 0, 1, 1, 0, 0]; // 0 bar racked on the shoulders, 1 locked out overhead
const f = (n) => Math.round(n * 10) / 10;
const lerp = (a, b, t) => a + (b - a) * t;

const pose = (k) => {
  const d = DROP[k], e = PRESS[k], g = d / 47;
  const sy = 148 + d, hy = 215 + d;
  const barY = e ? 62 : 150 + d;
  const hand = [46, barY + 2];
  const elbow = [lerp(37, 47, e), lerp(sy + 30, (sy + hand[1]) / 2, e)];
  const knee = [54 - 26 * g, 272 + 26 * g];
  const mirror = ([x, y]) => [140 - x, y];
  const P = ([x, y]) => `${f(x)} ${f(y)}`;
  return {
    head: f(128 + d),
    bar: f(barY - 150),
    torso: `M44 ${sy}H96M70 ${sy}V${hy}M58 ${hy}H82`,
    armL: `M44 ${sy}L${P(elbow)}L${P(hand)}`,
    armR: `M96 ${sy}L${P(mirror(elbow))}L${P(mirror(hand))}`,
    legL: `M60 ${hy}L${P(knee)}L48 330H36`,
    legR: `M80 ${hy}L${P(mirror(knee))}L92 330H104`,
  };
};
const poses = T.map((_, k) => pose(k));
const splines = T.slice(1).map(() => "0.45 0 0.55 1").join(";");
const keyTimes = T.join(";");
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const watch = (cb) => { const m = window.matchMedia("(prefers-reduced-motion: reduce)"); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };

function Move({ name, dur = "3.2s", values, still }) {
  if (still) return null;
  return <animate attributeName={name} dur={dur} repeatCount="indefinite" calcMode="spline" keyTimes={keyTimes} keySplines={splines} values={values.join(";")} />;
}

export default function Lifter() {
  const still = useSyncExternalStore(watch, reduced, () => false);
  const at = (key) => poses.map((p) => p[key]);
  return (
    <div className="pt-lift" aria-hidden="true">
      <svg viewBox="0 0 140 420">
        <defs>
          <linearGradient id="pt-floor" x1="0" x2="1"><stop offset="0" stopColor="#c6f547" stopOpacity="0" /><stop offset=".5" stopColor="#c6f547" /><stop offset="1" stopColor="#c6f547" stopOpacity="0" /></linearGradient>
        </defs>

        <ellipse className="pt-lift-shock" cx="70" cy="331" rx="30" ry="5" />
        <ellipse className="pt-lift-shock" style={{ animationDelay: ".12s" }} cx="70" cy="331" rx="30" ry="5" />
        <path d="M6 331h128" stroke="url(#pt-floor)" strokeWidth="2.5" />

        <g>
          <g className="pt-lift-bar">
            <path d="M4 150H136" className="pt-lift-bar-line" />
            <rect x="9" y="122" width="11" height="56" rx="3" className="pt-lift-plate" />
            <rect x="21" y="130" width="8" height="40" rx="2.5" className="pt-lift-plate2" />
            <rect x="120" y="122" width="11" height="56" rx="3" className="pt-lift-plate" />
            <rect x="111" y="130" width="8" height="40" rx="2.5" className="pt-lift-plate2" />
            <animateTransform attributeName="transform" type="translate" dur="3.2s" repeatCount={still ? undefined : "indefinite"} calcMode="spline" keyTimes={keyTimes} keySplines={splines} values={still ? "0 0" : at("bar").map((b) => `0 ${b}`).join(";")} />
          </g>
        </g>

        <g className="pt-lift-body">
          <circle cx="70" cy="128" r="11" className="pt-lift-head"><Move name="cy" values={at("head")} still={still} /></circle>
          <path d={poses[0].torso}><Move name="d" values={at("torso")} still={still} /></path>
          <path d={poses[0].armL}><Move name="d" values={at("armL")} still={still} /></path>
          <path d={poses[0].armR}><Move name="d" values={at("armR")} still={still} /></path>
          <path d={poses[0].legL}><Move name="d" values={at("legL")} still={still} /></path>
          <path d={poses[0].legR}><Move name="d" values={at("legR")} still={still} /></path>
        </g>

        <g className="pt-lift-strain">
          <path d="M52 112l-8-7M88 112l8-7M70 105v-10" />
        </g>
        {[[84, 116], [56, 112], [78, 122]].map(([x, y], i) => <path key={i} className="pt-lift-sweat" style={{ "--i": i }} d={`M${x} ${y}q-3 4-3 6a3 3 0 006 0q0-2-3-6z`} />)}

        <g className="pt-lift-meter">
          <rect x="20" y="372" width="100" height="8" rx="4" className="pt-lift-track" />
          <rect x="20" y="372" width="6" height="8" rx="4" className="pt-lift-fill">
            {!still && <animate attributeName="width" dur="16s" repeatCount="indefinite" values="6;100;100;6" keyTimes="0;.9;.97;1" />}
          </rect>
          <text x="70" y="404">EFFORT</text>
        </g>
      </svg>
    </div>
  );
}
