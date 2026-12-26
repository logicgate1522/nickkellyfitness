"use client";
import Image from "next/image";
import { useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { money, pricing, programmes } from "@/lib/content";

// The three programmes as plan cards: a real still of the coaching, a tier meter, what is included and who it suits.
// Prices are Nick's own (see pricing in lib/content.js).
const photos = [
  ["/media/bands.jpg", "Nick setting up for a coaching session by the sea"],
  ["/media/bandpull.jpg", "Nick coaching strength training by the sea"],
  ["/media/kettlebell.jpg", "Pressing a kettlebell overhead on the beach"],
];
const everyone = ["45-minute private sessions at your home", "All equipment supplied", "A plan built around you"];

export default function Included({ variant = "page" }) {
  const [mode, setMode] = useState("one");
  const price = pricing[mode];
  return (
    <div className="inc" data-variant={variant}>
      <div className="inc-mode" role="group" aria-label="Choose training type">
        {Object.entries(pricing).map(([id, m]) => (
          <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}><b>{m.label}</b><span>{m.sub}</span></button>
        ))}
      </div>
      <ul className="inc-grid">
        {programmes.map((p, i) => {
          const pl = price.plans[i];
          return (
          <li key={p.name} className="inc-card" data-n={i}>
            <figure className="inc-photo">
              <Image src={photos[i][0]} alt={photos[i][1]} fill sizes="(max-width: 900px) 84vw, 30vw" />
              <figcaption><b>{p.months}</b> {p.months === 1 ? "month" : "months"}</figcaption>
            </figure>
            <div className="inc-body">
              <p className="inc-meter" aria-label={`Step ${i + 1} of 3`}>{[0, 1, 2].map((b) => <i key={b} data-on={b <= i} />)}<span>Step {i + 1}</span></p>
              <h3>{p.name} <em>{p.num}</em></h3>
              {i === 1 && <p className="inc-badge">Most popular</p>}
              {i === 2 && <p className="inc-badge">Best value</p>}
              <div className="inc-price">
                <p className="inc-amount"><strong>{money(pl.monthly)}</strong><span>{p.months === 1 ? "for 1 month" : "per month"}</span></p>
                <p className="inc-total">{pl.save ? <>{money(pl.total)} total <b>save {money(pl.save)}</b></> : "A single month, to see how it feels"}</p>
              </div>
              <p className="inc-label">{p.label}</p>
              <p className="inc-line">{p.line}</p>
              <ul className="inc-points">
                {p.points.map((t) => <li key={t}><Icon name="check" size={16} />{t}</li>)}
              </ul>
              <p className="inc-for"><b>Best if</b> {p.for.charAt(0).toLowerCase() + p.for.slice(1)}</p>
              <EnquireButton className="inc-btn" service={`${p.name} ${p.num}${mode === "partner" ? " (partner)" : ""}`} train="home">Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
            </div>
          </li>
          );
        })}
      </ul>
      <div className="inc-all">
        <p><b>Every programme includes</b></p>
        <ul>{everyone.map((t) => <li key={t}><Icon name="check" size={16} />{t}</li>)}</ul>
        <p className="inc-note">Get in touch and I&apos;ll talk you through the right plan, with no obligation.</p>
      </div>
    </div>
  );
}
