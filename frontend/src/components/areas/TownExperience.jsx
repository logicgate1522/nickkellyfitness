"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCms } from "@/components/cms/useCms";

const MS = 2600;
// ONE shared block, "areas-experience" (the same tile on every town page). The owner's own published claim (R26):
// the numbers are the words as they stand; the dial and the Dubai bar are drawn from them.
const defaults = {
  tag: "Proven experience",
  years: "23",
  label: "Years coaching",
  sub: "Every one of them in front of real clients",
  dubai: "10 yrs in Dubai",
  aria: "23 years coaching, 10 of them in Dubai",
};

const count = (text, fallback) => Math.max(1, parseInt(String(text).replace(/[^\d]/g, ""), 10) || fallback);

// Twenty-three years: the marks light one by one as the number climbs, and the Dubai decade is called out on its own bar.
export default function TownExperience() {
  const { data, hidden, E, editButton, editMode } = useCms("areas-experience", defaults, { label: "Town pages: years of experience", shared: true });
  const YEARS = count(data.years, 23), DUBAI = Math.min(YEARS, count(data.dubai, 10));
  const root = useRef(null);
  const [n, setN] = useState(0);
  const [slam, setSlam] = useState(false);
  const ticks = useMemo(() => Array.from({ length: YEARS }, (_, k) => {
    const a = (k / YEARS) * Math.PI * 2;
    return { x1: 100 + Math.sin(a) * 74, y1: 100 - Math.cos(a) * 74, x2: 100 + Math.sin(a) * 90, y2: 100 - Math.cos(a) * 90 };
  }), [YEARS]);
  const notches = useMemo(() => Array.from({ length: 36 }, (_, k) => {
    const a = (k / 36) * Math.PI * 2;
    return { x: 100 + Math.sin(a) * 62, y: 100 - Math.cos(a) * 62 };
  }), []);

  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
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
  }, [YEARS]);

  if (hidden) return null;
  return (
    <div className="tx" ref={root} data-slam={slam} aria-label={data.aria} role="group">
      {editButton}
      <div className="tx-top"><span className="tx-tag"><i /><E.Text path="tag" /></span></div>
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
        <b className="tx-num"><span>{editMode ? <E.Text path="years" /> : n}</span></b>
      </div>
      {/* the second line sits in its own span, so the phone layout hides it outright (it was only shrunk to 0px) */}
      <p className="tx-cap"><strong><E.Text path="label" /></strong><span className="tx-cap-sub"><E.Text path="sub" /></span></p>
      <div className="tx-bar" aria-hidden="true">
        <span className="tx-all" style={{ "--w": "100%" }}><u /></span>
        <span className="tx-dub" style={{ "--w": `${(DUBAI / YEARS) * 100}%` }}><u /><em><E.Text path="dubai" /></em></span>
      </div>
    </div>
  );
}
