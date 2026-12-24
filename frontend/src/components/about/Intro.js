"use client";
import { useRef, useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";

// Nick, in his own words: the video is the focus of the second section. Nothing loads until it is pressed, and it plays with sound.
export default function Intro() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  return (
    <section className="ab-meet" aria-labelledby="ab-meet-h">
      <div className="ab-meet-in">
        <p className="ab-kicker">01 · Meet Nick</p>
        <h2 id="ab-meet-h">Hear it from <em>Nick himself.</em></h2>
        <div className="ab-meet-player" data-on={on}>
          <video ref={ref} controls={on} playsInline preload="none" poster="/media/meet-nick.jpg" aria-label="Nick Kelly introducing his coaching on the beach">
            <source src="/media/meet-nick.mp4" type="video/mp4" />
          </video>
          {!on && (
            <button type="button" className="ab-meet-play" onClick={() => { setOn(true); requestAnimationFrame(() => ref.current.play()); }}>
              <span aria-hidden="true"><Icon name="play" size={34} /></span>
              <b>Watch Nick introduce himself</b>
              <small>1 minute · with sound</small>
            </button>
          )}
        </div>
        <div className="ab-meet-foot">
          <p>Twenty-three years of coaching, ten of them in Dubai, now at your door in East Devon.</p>
          <EnquireButton className="x-btn x-btn-primary">Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
        </div>
      </div>
    </section>
  );
}
