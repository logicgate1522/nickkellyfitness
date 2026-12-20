"use client";
import { useEffect, useState } from "react";

const TOTAL = 23;
const SINCE = 2003;
const tick = (i, n, r, from = 0, sweep = 360) => {
  const a = ((from + (i / n) * sweep - 90) * Math.PI) / 180;
  return [200 + r * Math.cos(a), 200 + r * Math.sin(a)].map((v) => Math.round(v * 10) / 10);
};
// one column of a rolling counter
const Reel = ({ digit }) => (
  <span className="yr-reel"><span style={{ translate: `0 ${-digit}em` }}>{Array.from({ length: 10 }, (_, d) => <i key={d}>{d}</i>)}</span></span>
);

// Nick's experience as a dial: one mark for each year, lighting while the calendar runs from 2003,
// with a gold arc inside it for the ten years in Dubai. It holds, then plays again.
export default function Years() {
  const [n, setN] = useState(TOTAL);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer;
    const run = (k) => {
      setN(k);
      timer = setTimeout(() => run(k >= TOTAL ? 0 : k + 1), k >= TOTAL ? 6000 : k === 0 ? 500 : 60 + (k / TOTAL) ** 3 * 190);
    };
    timer = setTimeout(() => run(0), 300);
    return () => clearTimeout(timer);
  }, []);
  const gold = Math.min(10, Math.round((n / TOTAL) * 10));
  return (
    <div className="yr" role="img" aria-label="23 years of coaching since 2003, including 10 years in Dubai" data-full={n === TOTAL}>
      <div className="yr-dial" aria-hidden="true">
        <svg viewBox="0 0 400 400">
          <defs><linearGradient id="yr-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0cf" /><stop offset=".5" stopColor="#f2b661" /><stop offset="1" stopColor="#c9822f" /></linearGradient></defs>
          <circle className="yr-glass" cx="200" cy="200" r="196" />
          <circle className="yr-sweep" cx="200" cy="200" r="196" pathLength="100" />
          {Array.from({ length: TOTAL }, (_, i) => { const [x1, y1] = tick(i, TOTAL, 160), [x2, y2] = tick(i, TOTAL, 182); return <path key={i} className="yr-tick" data-on={i < n} data-now={i === n - 1} d={`M${x1} ${y1}L${x2} ${y2}`} />; })}
          {Array.from({ length: 10 }, (_, i) => { const [x1, y1] = tick(i, 9, 138, -62, 124), [x2, y2] = tick(i, 9, 146, -62, 124); return <path key={i} className="yr-gold" data-on={i < gold} d={`M${x1} ${y1}L${x2} ${y2}`} />; })}
        </svg>
        <div className="yr-core">
          <b><Reel digit={Math.floor(n / 10)} /><Reel digit={n % 10} /></b>
          <span>years of coaching</span>
          <em>{SINCE + n}</em>
        </div>
      </div>
      <p aria-hidden="true"><i />10 of them in Dubai</p>
    </div>
  );
}
