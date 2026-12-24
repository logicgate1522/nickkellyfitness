"use client";
import { useEffect, useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";

// Prices as published on nickkellyfitness.com/packages (December 2026).
const plans = [["Awaken 30", 30, 8], ["Evolve 60", 60, 16], ["Transform 90", 90, 24]];
const groups = [
  { id: "one", label: "One to one", service: "Private 1-to-1", price: ["£480", "£920", "£1,320"], note: ["One payment", "or 2 × £460 monthly", "or 3 × £440 monthly"] },
  { id: "two", label: "Partner", service: "Partner training", price: ["£640", "£1,280", "£1,920"], note: ["One payment", "or 2 × £640 monthly", "or 3 × £640 monthly"] },
  { id: "three", label: "Group of 3", service: "Small private group", price: ["£720", "£1,360", "£1,920"], note: ["£240 per person", "£453 per person", "£640 per person"] },
  { id: "four", label: "Group of 4", service: "Small private group", price: ["£800", "£1,520", "£2,160"], note: ["£200 per person", "£380 per person", "£540 per person"] },
];

const sessionCost = (price, sessions) => {
  const each = Number(price.replace(/[^0-9]/g, "")) / sessions;
  return `£${Number.isInteger(each) ? each : each.toFixed(2)}`;
};

export default function Prices() {
  const [id, setId] = useState("one");
  const [on, setOn] = useState(0);
  // each package takes its turn at being the highlighted one, 2.5 seconds each, starting again on every tab
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setOn((n) => (n + 1) % plans.length), 2500);
    return () => clearInterval(t);
  }, [id]);
  const g = groups.find((x) => x.id === id);
  return (
    <div className="pr">
      <div className="pr-tabs" role="group" aria-label="Who is training">
        {groups.map((x) => <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => { setId(x.id); setOn(0); }}>{x.label}</button>)}
      </div>
      <ul className="pr-cards" key={id} aria-live="polite">
        {plans.map(([name, days, sessions], i) => (
          <li key={name} data-on={i === on} style={{ "--i": i }} onMouseEnter={() => setOn(i)}>
            <div className="pr-top"><h3>{name}</h3><p className="pr-meta"><span>{days} days</span><span>{sessions} sessions</span></p></div>
            <div className="pr-mid">
              <p className="pr-price"><b>{g.price[i]}</b></p>
              <p className="pr-note">{g.note[i]}</p>
              <p className="pr-each">{sessionCost(g.price[i], sessions)} a session</p>
            </div>
            <EnquireButton className="pr-btn" service={g.service}>Ask about this <Icon name="arrow" size={16} /></EnquireButton>
          </li>
        ))}
      </ul>
      <p className="pr-fine">{id === "three" || id === "four" ? "Prices are the total for the group." : id === "two" ? "Prices are the total for both of you." : "Prices are per person."} 24 hours&apos; notice is needed to cancel a session, and packages are non-refundable.</p>
    </div>
  );
}
