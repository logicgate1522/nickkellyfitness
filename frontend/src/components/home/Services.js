"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { serviceOptions } from "@/lib/studio";

const detail = {
  "1to1": ["Nick's complete attention, a personalised programme and ongoing support.", ["All equipment supplied", "45-minute sessions planned for you", "Home, garden or agreed space"]],
  partner: ["Two people train together, such as couples, friends or family, each with individual guidance.", ["Shared motivation", "Your own level and technique", "A healthier shared routine"]],
  group: ["Typically three to four people, with personal attention and none of the crowded gym atmosphere.", ["You choose the people", "Still personal", "At a venue that suits you"]],
  circuit: ["Structured training across different stations, scaled to everyone taking part. Subject to Nick's availability.", ["Full-body sessions", "Every station scalable", "Private to your group"]],
  online: ["A free consultation, then a personal plan from Nick, and regular check-ins to see how you are getting on.", ["A free consultation", "A plan built for you", "Regular check-ins"]],
  classes: ["Small live online classes are planned. Register your interest and hear first, with no commitment.", ["Strength and mobility", "Gentle fitness to start", "Dates to be confirmed"]],
  consult: ["A relaxed 15-minute conversation about your goals, your routine and what would help.", ["Free", "No obligation", "Phone or video"]],
};
// Online classes are not offered yet, so they are left out of the picker.
const opts = serviceOptions.filter((o) => o.id !== "classes");
const groups = [["In person", ["1to1", "partner", "group", "circuit"]], ["Online & chat", ["online", "consult"]]];

// Choose how to train: a list, a photo and the detail that glide from one option to the next on their own.
// Hover or focus pauses it; tapping an option jumps there.
export default function Services() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const list = useRef(null);
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % opts.length), 4800);
    return () => clearInterval(id);
  }, [hold]);
  // The highlight is one pill that slides to whichever option is active.
  useEffect(() => {
    const el = list.current;
    const place = () => {
      const b = el.querySelector(`[data-n="${i}"]`);
      if (!b) return;
      el.style.setProperty("--y", `${b.offsetTop}px`); el.style.setProperty("--h", `${b.offsetHeight}px`);
      el.style.setProperty("--x", `${b.offsetLeft}px`); el.style.setProperty("--w", `${b.offsetWidth}px`);
      if (!hold && el.scrollWidth > el.clientWidth) el.scrollTo({ left: b.offsetLeft - 16, behavior: "smooth" });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [i, hold]);
  const s = opts[i];
  const [text, points] = detail[s.id];

  return (
    <div className="sv" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="sv-list" ref={list} role="tablist" aria-label="Ways to train">
        <i className="sv-pill" aria-hidden="true" />
        {groups.map(([label, ids]) => (
          <div className="sv-g" key={label || "chat"} role="presentation">
            {label && <p className="sv-gl">{label}</p>}
            {ids.map((id) => {
              const n = opts.findIndex((x) => x.id === id);
              const o = opts[n];
              return (
                <button key={o.id} type="button" role="tab" data-n={n} aria-selected={n === i} onClick={() => setI(n)}>
                  <Icon name={o.icon} size={22} /><span>{o.title}</span><Icon name="check" size={20} className="sv-tick" />
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="sv-photo" aria-hidden="true">
        {opts.map((o, n) => (
          <div key={o.id} className="sv-ph" data-on={n === i} data-past={n < i}><Image src={o.img} alt="" fill sizes="(max-width: 900px) 100vw, 44vw" priority={n === 0} /></div>
        ))}
        <em key={s.id}>{s.sub}</em>
      </div>

      <div className="sv-body" role="tabpanel" aria-live="polite" key={s.id}>
        <h3>{s.title}</h3>
        <p>{text}</p>
        <ul>{points.map((p, k) => <li key={p} style={{ "--k": k }}><Icon name="check" size={20} />{p}</li>)}</ul>
        <EnquireButton className="x-btn x-btn-primary" train={s.train} service={s.title} data-magnetic>Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
      </div>
    </div>
  );
}
