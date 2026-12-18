"use client";
import { useEffect, useState } from "react";
import Icon from "../Icon";
import { waLink, waMessages } from "@/lib/site";

// The questions people ask, one answer at a time, rotating on its own.
export default function QuickAnswers({ items }) {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % items.length), 7000);
    return () => clearInterval(id);
  }, [hold, items.length]);
  const f = items[i];
  return (
    <div className="qa" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="qa-card" key={i} aria-live="polite">
        <p className="qa-q">{f.q}</p>
        <p className="qa-a">{f.a}</p>
        <a className="x-btn x-btn-white" href={waLink(waMessages.default)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> Ask Nick on WhatsApp</a>
        <i className="qa-bar" key={`${i}-${hold}`} data-hold={hold} />
      </div>
      <ul className="qa-list" role="tablist" aria-label="Questions">
        {items.map((x, n) => <li key={x.q} role="presentation"><button role="tab" aria-selected={n === i} onClick={() => setI(n)}>{x.q}</button></li>)}
      </ul>
    </div>
  );
}
