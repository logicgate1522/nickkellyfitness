"use client";
import { useEffect, useRef } from "react";

// Marks its box when it comes on screen, which starts the CSS animations inside it.
// Without JavaScript, or with reduced motion, everything is simply shown finished.
export default function Play({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.play = "wait";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.play = "go";
        io.disconnect();
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className="play">{children}</div>;
}
