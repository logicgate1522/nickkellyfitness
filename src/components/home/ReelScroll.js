"use client";
import { useEffect, useRef } from "react";

// The picture reel drifts on its own, and can also be scrolled by hand: swipe on a phone or tablet, drag with a mouse, or use a
// trackpad. It carries on drifting a moment after the last touch. Three copies of the cards make the loop endless in both directions.
const SECONDS = 55; // one full set of cards per this long, the same pace as before
const IDLE = 2600; // ms of calm after the last touch before it drifts again

export default function ReelScroll({ children }) {
  const view = useRef(null);
  useEffect(() => {
    const el = view.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let period = 0;
    let pos = 0;
    let last = performance.now();
    let touched = -Infinity;
    let hover = false;
    let visible = true;
    let frame = 0;
    let drag = null;
    const measure = () => {
      const next = el.scrollWidth / 3;
      if (!next) return;
      const keep = period ? (el.scrollLeft % period) / period : 0;
      period = next;
      pos = period * (1 + keep);
      el.scrollLeft = pos;
    };
    const touch = () => { touched = performance.now(); };
    // jump a whole set (invisible, the cards repeat) when either end is reached
    const wrap = () => {
      if (!period) return;
      if (el.scrollLeft >= period * 2) el.scrollLeft -= period;
      else if (el.scrollLeft <= 1) el.scrollLeft += period;
    };
    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(64, now - last);
      last = now;
      if (!visible || !period) return;
      if (still || hover || drag || now - touched < IDLE) { pos = el.scrollLeft; return; }
      pos += (period / SECONDS) * (dt / 1000);
      if (pos >= period * 2) pos -= period;
      el.scrollLeft = pos;
    };
    const down = (e) => {
      touch();
      if (e.pointerType !== "mouse" || e.button) return;
      drag = { x: e.clientX, left: el.scrollLeft, moved: false };
    };
    const move = (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 5 && !drag.moved) { drag.moved = true; el.setPointerCapture?.(e.pointerId); el.dataset.drag = "true"; }
      if (drag.moved) { el.scrollLeft = drag.left - dx; touch(); }
    };
    const up = () => {
      if (drag?.moved) setTimeout(() => { delete el.dataset.drag; }, 0);
      drag = null;
      touch();
    };
    // a drag must not open the card it ended on
    const click = (e) => { if (el.dataset.drag) { e.preventDefault(); e.stopPropagation(); } };
    const enter = (e) => { if (e.pointerType === "mouse") hover = true; };
    const leave = () => { hover = false; touch(); };
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0 });
    const ro = new ResizeObserver(measure);
    io.observe(el);
    ro.observe(el.firstElementChild);
    measure();
    frame = requestAnimationFrame(tick);
    el.addEventListener("scroll", wrap, { passive: true });
    el.addEventListener("pointerdown", down, { passive: true });
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("touchstart", touch, { passive: true });
    el.addEventListener("touchmove", touch, { passive: true });
    el.addEventListener("touchend", touch, { passive: true });
    el.addEventListener("wheel", touch, { passive: true });
    el.addEventListener("focusin", touch);
    el.addEventListener("click", click, true);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("scroll", wrap);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("touchstart", touch);
      el.removeEventListener("touchmove", touch);
      el.removeEventListener("touchend", touch);
      el.removeEventListener("wheel", touch);
      el.removeEventListener("focusin", touch);
      el.removeEventListener("click", click, true);
    };
  }, []);
  return <div className="reel-view" ref={view}>{children}</div>;
}
