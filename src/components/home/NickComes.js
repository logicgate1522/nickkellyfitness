"use client";
import Image from "next/image";
import { useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import HeroFx from "../motion/HeroFx";
import { waLink, waMessages } from "@/lib/site";

// Each thing people put up with, and what replaces it. Hover, focus or tap one to see the answer.
const reasons = [
  ["Gym membership", "Your living room is the gym."],
  ["The commute", "Nick travels to you."],
  ["Crowded floors", "Just you and Nick."],
  ["Being watched", "Private, in your own space."],
];

// The "no gym" scene: a full-bleed photo, the old excuses struck out one by one, then the answer.
// Played by the surrounding <Play>; HeroFx supplies pointer parallax.
export default function NickComes() {
  const [open, setOpen] = useState(-1);
  return (
    <HeroFx className="sc sc-dark nc">
      <div className="nc-bg">
        <div className="nc-ph"><Image src="/images/nick-bands.jpg" alt="Nick Kelly coaching a resistance band pull beside the sea" fill sizes="100vw" quality={80} /></div>
      </div>
      <div className="wrap nc-grid">
        <div className="nc-copy">
          <ul className="nc-list">
            {reasons.map(([was, now], i) => (
              <li key={was} style={{ "--i": i }}>
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} onBlur={() => open === i && setOpen(-1)}>
                  <span className="nc-was">{was}</span>
                  <span className="nc-now"><Icon name="arrow" size={16} />{now}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="nc-hint" aria-hidden="true">Hover or tap a reason</p>
          <h2>Nick comes <em>to you.</em></h2>
          <p className="nc-loc"><Icon name="pin" size={20} /> Within about 45 minutes of Axminster</p>
          <div className="sc-actions">
            <EnquireButton className="x-btn x-btn-primary" train="home" data-magnetic>Book at my home <Icon name="arrow" size={18} /></EnquireButton>
            <a className="x-btn x-btn-outline" href={waLink(waMessages.private)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> WhatsApp</a>
          </div>
        </div>
      </div>
    </HeroFx>
  );
}
