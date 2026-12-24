"use client";
import { useEffect, useRef } from "react";
import Lifter from "./Lifter";
import VideoLoop from "../motion/VideoLoop";

// Nick's band work on the jetty, in a weight-plate frame. The coral ring fills once for each run of the clip.
export default function HeroStage() {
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
      <Lifter />
      <svg className="pt-plate" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="96" /><circle cx="100" cy="100" r="85" />
        <path id="pt-circle" d="M100 12a88 88 0 1 1-.1 0" fill="none" stroke="none" />
        <text><textPath href="#pt-circle" textLength="548">STRENGTH · MOBILITY · CONDITIONING · CONFIDENCE ·</textPath></text>
      </svg>
      <div className="pt-lifter">
        <VideoLoop name="jetty" label="Nick Kelly training with resistance bands on a jetty by the sea" eager />
      </div>
      <svg className="pt-ring" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="84.5" pathLength="100" /></svg>
      <div className="pt-badge" aria-hidden="true">
        <b>{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ "--i": i }} />)}</b>
        <span>Band work</span>
      </div>
    </div>
  );
}
