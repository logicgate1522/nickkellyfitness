"use client";
import Image from "next/image";
import { useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { useCms } from "@/components/cms/useCms";
import useFreshHeading from "./useFreshHeading";
import { CTA } from "@/lib/cta";
import HeroFx from "../motion/HeroFx";


// Each thing people put up with, and what replaces it. Hover, focus or tap one to see the answer.
// Block "home-comes": every word and the photo.
const defaults = {
  image: "/images/nick-bands.jpg",
  imageAlt: "Nick Kelly coaching beside the sea",
  reasons: [
    { was: "Not enough time", now: "I arrive when you need me." },
    { was: "The commute", now: "I travel to you." },
    { was: "Crowds and waiting", now: "Just you and me." },
    { was: "Being watched", now: "Private, in your own space." },
  ],
  hint: "Hover or tap a reason",
  title: "I come",
  titleEm: "to you.",
  loc: "Within about 45 minutes of Axminster",
  cta: CTA,
  note: "Free 15-minute consultation",
};

// The "your time" scene: a full-bleed photo, the old excuses struck out one by one, then the answer.
// Played by the surrounding <Play>; HeroFx supplies pointer parallax.
export default function NickComes() {
  const { data, hidden, E, editButton, editMode } = useCms("home-comes", defaults, { label: "Home: I come to you" });
  const [headRef, headKey] = useFreshHeading(editMode);
  const [open, setOpen] = useState(-1);
  if (hidden) return null;
  return (
    <HeroFx className="sc sc-dark nc">
      {editButton}
      <div className="nc-bg">
        <div className="nc-ph"><Image src={data.image} alt={data.imageAlt} fill sizes="100vw" quality={80} /><E.Image path="image" /></div>
      </div>
      <div className="wrap nc-grid">
        <div className="nc-copy">
          <ul className="nc-list">
            {data.reasons.map((r, i) => (
              <li key={i} style={{ "--i": i }}>
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} onBlur={() => open === i && setOpen(-1)}>
                  <span className="nc-was"><E.Text path={`reasons.${i}.was`} /></span>
                  <span className="nc-now"><Icon name="arrow" size={16} /><E.Text path={`reasons.${i}.now`} /></span>
                </button>
                <E.Item path="reasons" index={i} />
              </li>
            ))}
            <E.Add path="reasons" label="Add reason" />
          </ul>
          <p className="nc-hint" aria-hidden="true"><E.Text path="hint" /></p>
          <h2 ref={headRef} key={headKey}><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2>
          <p className="nc-loc"><Icon name="pin" size={20} /> <E.Text path="loc" /></p>
          <div className="sc-actions">
            <EnquireButton className="x-btn x-btn-primary" train="home" data-magnetic><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
            <EnquireButton className="x-btn nc-alt"><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
            <p className="nc-note"><E.Text path="note" /></p>
          </div>
        </div>
      </div>
    </HeroFx>
  );
}
