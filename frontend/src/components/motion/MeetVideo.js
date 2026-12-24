"use client";
import { useRef, useState } from "react";
import Icon from "../Icon";

// Nick's own video. Nothing loads until it is pressed, and it plays with sound.
export default function MeetVideo({ className = "" }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  return (
    <div className={`meet-video ${className}`} data-on={on}>
      <video ref={ref} controls={on} playsInline preload="none" poster="/media/meet-nick.jpg" aria-label="Nick Kelly introducing his coaching on the beach">
        <source src="/media/meet-nick.mp4" type="video/mp4" />
      </video>
      {!on && (
        <button type="button" className="meet-play" onClick={() => { setOn(true); requestAnimationFrame(() => ref.current.play()); }}>
          <span className="meet-play-btn"><Icon name="play" size={26} /></span>
          <span>Watch Nick introduce himself <small>1 min · with sound</small></span>
        </button>
      )}
    </div>
  );
}
