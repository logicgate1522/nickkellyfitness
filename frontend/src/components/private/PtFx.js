"use client";
import { useEffect, useRef } from "react";

// Marks each [data-a] element with .in when it scrolls into view. Nothing is hidden until this runs,
// so the page stays readable without JavaScript, and it does nothing for reduced motion.
// Elements that arrive later (a card an editor adds, a block shown again) are watched too, so none stays invisible.
export default function PtFx({ children }) {
  const root = useRef(null);
  useEffect(() => {
    const el = root.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    const watch = () => el.querySelectorAll("[data-a]:not(.in)").forEach((n) => io.observe(n));
    watch();
    const added = new MutationObserver(watch);
    added.observe(el, { childList: true, subtree: true });
    el.dataset.ready = "";
    return () => { io.disconnect(); added.disconnect(); delete el.dataset.ready; };
  }, []);
  return <div ref={root} className="pt">{children}</div>;
}
