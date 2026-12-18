"use client";
import { useEffect, useRef } from "react";

// A tall section with a sticky inner frame. While it scrolls past, `--p` (0 to 1) is set on it,
// and a "stage" event carries the same number to anything that needs to scrub (see Scrub).
// With reduced motion the pin is released and `--p` rests at 1, so the finished state is shown.
export default function Stage({ height = 300, className = "", children, as: Tag = "section", ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.style.setProperty("--p", 1); return; }
    let raf = 0;
    let last = -1;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(Math.max(-r.top / span, 0), 1) : 0;
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      el.style.setProperty("--p", p.toFixed(4));
      el.dispatchEvent(new CustomEvent("stage", { detail: p }));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <Tag ref={ref} className={`stage ${className}`} style={{ "--h": `${height}vh`, "--p": 0 }} {...rest}>
      <div className="stage-pin">{children}</div>
    </Tag>
  );
}
