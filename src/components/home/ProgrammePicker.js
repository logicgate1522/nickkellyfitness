"use client";
import { useEffect, useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";

const items = [
  { id: "awaken", name: "Awaken", days: 30, text: "Establish momentum. A first routine, and the confidence to keep going." },
  { id: "build", name: "Build", days: 60, text: "Develop consistency. Strengthen the habits that make progress last." },
  { id: "transform", name: "Transform", days: 90, text: "Sustainable change, with longer and closer personal support." },
];

// Pick a length and watch the ring fill. Choosing one carries into the booking studio.
export default function ProgrammePicker() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % items.length), 3600);
    return () => clearInterval(id);
  }, [hold]);
  const p = items[i];
  return (
    <div className="pk" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="pk-rings" role="radiogroup" aria-label="Programme length">
        {items.map((o, n) => (
          <button key={o.id} type="button" role="radio" aria-checked={n === i} onClick={() => setI(n)} style={{ "--f": o.days / 90 }}>
            <svg viewBox="0 0 100 100" aria-hidden="true"><circle className="t" cx="50" cy="50" r="44" /><circle className="f" cx="50" cy="50" r="44" pathLength="100" /></svg>
            <strong>{o.days}</strong><small>days</small><em>{o.name}</em>
          </button>
        ))}
      </div>
      <p className="pk-text" key={p.id}>{p.text}</p>
      <EnquireButton className="x-btn x-btn-white" service={`${p.name} ${p.days}`}>Talk to Nick about {p.name} <Icon name="arrow" size={18} /></EnquireButton>
    </div>
  );
}
