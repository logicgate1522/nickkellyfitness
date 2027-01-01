"use client";
import { useEffect, useRef } from "react";
import VideoLoop from "../motion/VideoLoop";

// my band work on the jetty. The coral ring fills once for each run of the clip.
// `label` (the clip's accessible name) and `badge` (<E.Text …/>) are the calling block's words (private-hero).
export default function HeroStage({ label, badge }) {
  const root = useRef(null);
  useEffect(() => {
    const el = root.current;
    const video = el.querySelector("video");
    let raf = 0;
    const tick = () => {
      if (video.duration) el.style.setProperty("--t", (video.currentTime / video.duration).toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    const start = () => { cancelAnimationFrame(raf); tick(); };
    const stop = () => cancelAnimationFrame(raf);
    video.addEventListener("play", start);
    video.addEventListener("pause", stop);
    if (!video.paused) start();
    return () => { stop(); video.removeEventListener("play", start); video.removeEventListener("pause", stop); };
  }, []);

  return (
    <div className="pt-stage" ref={root}>
      <div className="pt-lifter">
        <VideoLoop name="jetty" label={label} eager />
      </div>
      <svg className="pt-ring" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="84.5" pathLength="100" /></svg>
      <div className="pt-badge" aria-hidden="true">
        <span>{badge}</span>
      </div>
    </div>
  );
}
