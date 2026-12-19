"use client";
import { useEffect, useRef } from "react";

// Marks each [data-a] element with .in as it scrolls into view. Nothing is hidden until this runs,
// so the pages stay readable without JavaScript, and it does nothing for reduced motion.
export default function ArFx({ children }) {
  const root = useRef(null);
  useEffect(() => {
    const el = root.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    el.querySelectorAll("[data-a]").forEach((n) => io.observe(n));
    el.dataset.ready = "";
    return () => { io.disconnect(); delete el.dataset.ready; };
  }, []);
  return <div ref={root} className="ar">{children}</div>;
}
