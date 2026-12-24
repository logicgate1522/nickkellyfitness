"use client";
import { useEffect, useRef, useState } from "react";
import LiveSession from "./LiveSession";

// Nick talking to camera, blended straight into the hero. Signal rings leave him and arrive wherever you are.
export default function LiveNick() {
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
      <div className="ln-rings" aria-hidden="true">{[0, 1, 2, 3].map((i) => <i key={i} style={{ "--i": i }} />)}</div>
      <LiveSession />

      <button type="button" className="ln-sound" onClick={toggle} aria-pressed={sound}>
        <span aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ "--i": i }} />)}</span>
        {sound ? "Mute" : "Hear from Nick"}
      </button>
    </div>
  );
}
