"use client";
import { useRef, useState } from "react";

import { useCms } from "@/components/cms/useCms";
import { CTA } from "@/lib/cta";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";

// /about-nick, "Meet me" (block "about-intro"): the video is the focus of the second section. Nothing loads until
// it is pressed, and it plays with sound.
const defaults = {
  kicker: "01 · Meet me",
  title: "Hear it from",
  titleEm: "me.",
  play: "Watch I introduce myself",
  playMeta: "1 minute · with sound",
  text: "Twenty-three years of coaching, ten of them in Dubai, now at your door in East Devon.",
  cta: CTA,
};

export default function Intro() {
  const { hidden, E, editButton } = useCms("about-intro", defaults, { label: "About: meet me" });
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  if (hidden) return null;
  return (
    <section className="ab-meet" aria-labelledby="ab-meet-h">
      {editButton}
      <div className="ab-meet-in">
        <p className="ab-kicker"><E.Text path="kicker" /></p>
        <h2 id="ab-meet-h"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2>
        <div className="ab-meet-player" data-on={on}>
          <video ref={ref} controls={on} playsInline preload="none" poster="/media/meet-nick.jpg" aria-label="Nick Kelly introducing his coaching on the beach">
            <source src="/media/meet-nick.mp4" type="video/mp4" />
          </video>
          {!on && (
            <button type="button" className="ab-meet-play" onClick={() => { setOn(true); requestAnimationFrame(() => ref.current.play()); }}>
              <span aria-hidden="true"><Icon name="play" size={34} /></span>
              <b><E.Text path="play" /></b>
              <small><E.Text path="playMeta" /></small>
            </button>
          )}
        </div>
        <div className="ab-meet-foot">
          <p><E.Text path="text" /></p>
          <EnquireButton className="x-btn x-btn-primary"><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
        </div>
      </div>
    </section>
  );
}
