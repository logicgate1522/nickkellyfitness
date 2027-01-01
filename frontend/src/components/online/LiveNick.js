"use client";
import { useEffect, useRef, useState } from "react";

// I talking to camera, blended straight into the hero. Signal rings leave me and arrive wherever you are.
// `hear` / `mute` are the calling block's words for the sound button (<E.Text path="…" />).
export default function LiveNick({ hear, mute }) {
  const ref = useRef(null);
  const [sound, setSound] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const toggle = () => {
    const v = ref.current;
    v.muted = sound;
    if (!sound) { v.currentTime = 0; v.play().catch(() => {}); }
    setSound(!sound);
  };
  return (
    <div className="ln">
      <video ref={ref} muted loop playsInline preload="auto" poster="/media/meet-nick.jpg" aria-label="Nick Kelly talking to camera" disablePictureInPicture>
        <source src="/media/meet-nick.mp4" type="video/mp4" />
      </video>
      <button type="button" className="ln-sound" onClick={toggle} aria-pressed={sound}>
        {sound ? mute : hear}
      </button>
    </div>
  );
}
