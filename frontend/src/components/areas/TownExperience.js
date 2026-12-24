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

// Twenty-three years: the marks light one by one as the number climbs, and the Dubai decade is called out on its own bar.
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
    </div>
  );
}
