"use client";
import { useEffect, useRef, useState } from "react";

const YEARS = 23, DUBAI = 10, MS = 2600;
const ticks = Array.from({ length: YEARS }, (_, k) => {
  const a = (k / YEARS) * Math.PI * 2;
  return { x1: 100 + Math.sin(a) * 74, y1: 100 - Math.cos(a) * 74, x2: 100 + Math.sin(a) * 90, y2: 100 - Math.cos(a) * 90 };
});
const notches = Array.from({ length: 36 }, (_, k) => {
  const a = (k / 36) * Math.PI * 2;
  return { x: 100 + Math.sin(a) * 62, y: 100 - Math.cos(a) * 62 };
});

// Twenty-three years as twenty-three reps: the ticks light one by one as the number climbs, the last rep slams,
// and the Dubai decade is called out on its own bar.
export default function TownExperience() {
  const root = useRef(null);
  const [n, setN] = useState(0);
  const [slam, setSlam] = useState(false);

  useEffect(() => {
    const el = root.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, t0 = 0, done = false;
    const tick = (t) => {
      t0 ||= t;
      const p = Math.min(1, (t - t0) / MS);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * YEARS));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setSlam(true);
    };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || done) return;
      done = true;
      el.dataset.live = "true";
      raf = requestAnimationFrame(reduce ? () => { setN(YEARS); } : tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="tx" ref={root} data-slam={slam} aria-label="23 years coaching, 10 of them in Dubai" role="group">
      <svg className="tx-sky" viewBox="0 0 300 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M0 90V70h14V58h10v12h10V48h8v22h12V64h8v6h10V40l4-14 4 14v30h10V56h12v14h8V50h10v20h14V60h8v10h10V8l3-8 3 8v62h8V44h12v26h10V58h12v12h12V52h10v18h14V62h12v8h20V90z" />
      </svg>
      <div className="tx-top"><span className="tx-tag"><i />Proven experience</span></div>
      <div className="tx-dial">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <g className="tx-plate">
            <circle cx="100" cy="100" r="68" className="tx-r1" />
            <circle cx="100" cy="100" r="54" className="tx-r2" />
            {notches.map((p, k) => <circle key={k} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r="1.6" className="tx-n" />)}
          </g>
          {ticks.map((t, k) => <line key={k} x1={t.x1.toFixed(1)} y1={t.y1.toFixed(1)} x2={t.x2.toFixed(1)} y2={t.y2.toFixed(1)} className={`tx-t${k < n ? " is-on" : ""}`} />)}
          <circle cx="100" cy="100" r="96" className="tx-shock" />
        </svg>
        <b className="tx-num"><span>{n}</span></b>
      </div>
      <p className="tx-cap"><strong>Years coaching</strong>Every one of them in front of real clients</p>
      <div className="tx-bar" aria-hidden="true">
        <span className="tx-all" style={{ "--w": "100%" }}><u /></span>
        <span className="tx-dub" style={{ "--w": `${(DUBAI / YEARS) * 100}%` }}><u /><em>{DUBAI} yrs in Dubai</em></span>
      </div>
      <svg className="tx-tread" viewBox="0 0 260 110" aria-hidden="true">
        <defs><clipPath id="tx-belt"><rect x="22" y="84" width="196" height="12" rx="6" /></clipPath></defs>
        <rect x="18" y="82" width="204" height="18" rx="9" className="tx-deck" />
        <g clipPath="url(#tx-belt)"><g className="tx-slats">{Array.from({ length: 20 }, (_, k) => <line key={k} x1={16 + k * 14} x2={16 + k * 14} y1="84" y2="96" />)}</g></g>
        <circle cx="26" cy="91" r="3" className="tx-roller" /><circle cx="214" cy="91" r="3" className="tx-roller" />
        <line x1="236" y1="82" x2="236" y2="56" className="tx-post" />
        <rect x="214" y="34" width="46" height="24" rx="5" className="tx-console" />
        <text x="237" y="51" textAnchor="middle" className="tx-yr">YR {String(n).padStart(2, "0")}</text>
        <g className="tx-runner">
          <g className="tx-limb tx-arm b" style={{ transformOrigin: "116px 32px" }}><line x1="116" y1="32" x2="116" y2="44" /><g className="tx-fore" style={{ transformOrigin: "116px 44px" }}><line x1="116" y1="44" x2="116" y2="55" /></g></g>
          <g className="tx-limb tx-leg b" style={{ transformOrigin: "110px 52px" }}><line x1="110" y1="52" x2="110" y2="68" /><g className="tx-shank" style={{ transformOrigin: "110px 68px" }}><line x1="110" y1="68" x2="110" y2="83" /></g></g>
          <line x1="110" y1="52" x2="117" y2="31" className="tx-torso" />
          <circle cx="120" cy="22" r="6.5" className="tx-head" />
          <g className="tx-limb tx-leg a" style={{ transformOrigin: "110px 52px" }}><line x1="110" y1="52" x2="110" y2="68" /><g className="tx-shank" style={{ transformOrigin: "110px 68px" }}><line x1="110" y1="68" x2="110" y2="83" /></g></g>
          <g className="tx-limb tx-arm a" style={{ transformOrigin: "116px 32px" }}><line x1="116" y1="32" x2="116" y2="44" /><g className="tx-fore" style={{ transformOrigin: "116px 44px" }}><line x1="116" y1="44" x2="116" y2="55" /></g></g>
        </g>
      </svg>
    </div>
  );
}
