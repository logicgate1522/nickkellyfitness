"use client";
import { useEffect, useRef } from "react";

// Content is visible in the server HTML. Only elements still below the fold are
// hidden and then animated in, so nothing depends on JavaScript to be readable.
export default function Reveal({ as: Tag = "div", delay = 0, variant = "up", style, children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.shown) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.dataset.reveal = variant;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.shown = "true";
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [variant]);
  return (
    <Tag ref={ref} style={{ ...style, "--delay": `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}
