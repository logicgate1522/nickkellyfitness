"use client";
import { useEffect, useRef } from "react";

// A silent looping clip that only plays while it is on screen. With reduced motion, or before it
// has loaded, the poster frame is what people see.
// Only Nick talking to camera moves. The silent training loops show their still frame instead: calmer, lighter and less busy.
const moving = new Set(["talk", "meet-nick"]);

export default function VideoLoop({ name, className = "", label, eager = false }) {
  const ref = useRef(null);
  const still = !moving.has(name);
  useEffect(() => {
    const v = ref.current;
    if (still) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, [still]);
  return (
    <video ref={ref} className={className} muted loop playsInline preload={eager ? "auto" : "metadata"} poster={`/media/${name}.jpg`} aria-label={label} aria-hidden={label ? undefined : true} disablePictureInPicture>
      {!still && <source src={`/media/${name}.mp4`} type="video/mp4" />}
    </video>
  );
}
