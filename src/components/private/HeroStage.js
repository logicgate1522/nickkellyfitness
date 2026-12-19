"use client";
import { useEffect, useRef } from "react";
import Icon from "../Icon";
import VideoLoop from "../motion/VideoLoop";

// Small facts that sit in the space between the headline and the video, following the curve of the circle.
const notes = [["home", "Home or garden"], ["dumbbell", "All kit supplied"], ["chat", "Free first call"]];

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
      <div className="pt-orbit">
        <svg viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true"><path d="M92 8C-6 80 -6 220 92 292" /></svg>
        <span className="pt-orbit-dot" aria-hidden="true" />
        <ul>
          {notes.map(([icon, text], i) => <li key={text} style={{ "--i": i }}><span><Icon name={icon} size={22} /></span><b>{text}</b></li>)}
        </ul>
        {[0, 1, 2, 3].map((i) => <i key={i} style={{ "--i": i }} aria-hidden="true" />)}
      </div>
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
