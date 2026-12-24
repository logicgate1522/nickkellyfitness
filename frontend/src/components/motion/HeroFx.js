"use client";
import { useEffect, useRef } from "react";

// Pointer and scroll parallax for a hero. Sets --mx / --my (-1 to 1) and --sy (px scrolled) on the wrapper.
export default function HeroFx({ className = "", children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        el.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      });
    };
    const onScroll = () => el.style.setProperty("--sy", Math.min(window.scrollY, 900));
    if (window.matchMedia("(hover: hover)").matches) el.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { el.removeEventListener("pointermove", onMove); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className={className} style={{ "--mx": 0, "--my": 0, "--sy": 0 }}>{children}</div>;
}
