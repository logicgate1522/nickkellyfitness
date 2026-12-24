"use client";
import { useEffect, useRef } from "react";

// Plays a transparent frame sequence (a cut-out of Nick) as a looping animation, back and forth,
// only while it is on screen. With reduced motion it shows one still frame.
// `from` / `to` pick a run of frames (so frames cut by the camera edge are never shown).
export default function Sequence({ name, count, ratio, fps = 12, from = 0, to = count - 1, className = "", label }) {
  const cv = useRef(null);
  useEffect(() => {
    const canvas = cv.current;
    const ctx = canvas.getContext("2d");
    canvas.width = ratio >= 1 ? 620 : Math.round(620 * ratio);
    canvas.height = ratio >= 1 ? Math.round(620 / ratio) : 620;
    // Only the frames in [from, to] are ever fetched.
    const frames = [];
    for (let i = from; i <= to; i++) {
      const img = new Image();
      img.src = `/media/seq/${name}-${String(i).padStart(2, "0")}.webp`;
      frames[i] = img;
    }
    const draw = (i) => {
      const img = frames[i];
      if (!img?.complete || !img.naturalWidth) return false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return true;
    };
    const rest = Math.round((from + to) / 2);
    frames[rest].onload = () => draw(rest);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0, visible = false, i = from, dir = 1, last = 0;
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 1000 / fps) return;
      last = now;
      if (!draw(i)) return;
      if (i + dir > to || i + dir < from) dir = -dir;
      i += dir;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    }, { threshold: 0.1 });
    io.observe(canvas);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [name, count, ratio, fps, from, to]);
  return <canvas ref={cv} className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} />;
}
