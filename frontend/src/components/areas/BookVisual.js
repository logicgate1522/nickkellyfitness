"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Icon from "../Icon";
import Link from "next/link";
import { feelings } from "@/lib/studio";

const IDLE = { key: "idle", title: "Your week, built around you", tag: "Pick a goal and watch it take shape", bars: [60, 16, 60, 16, 60, 28, 10], lines: [["Mon", "Strength", 60], ["Wed", "Balance and mobility", 60], ["Fri", "Full body", 60]] };
const PLANS = {
  returning: { key: "returning", photo: "/photos/client-mobility.jpg", title: "Get back into it", tag: "Easy start, steady build", bars: [48, 14, 58, 14, 72, 26, 10], lines: [["Mon", "Gentle re-start", 45], ["Wed", "Rebuild the basics", 60], ["Fri", "Add load, week by week", 75]] },
  stuck: { key: "stuck", photo: "/photos/client-overhead.jpg", title: "Beat a plateau", tag: "A new stimulus, measured", bars: [78, 20, 92, 18, 70, 40, 10], lines: [["Mon", "Heavier strength work", 80], ["Wed", "Tempo and power", 92], ["Fri", "Test and reset targets", 70]] },
  later: { key: "later", photo: "/photos/client-mobility.jpg", title: "Stay strong", tag: "Strength, balance, mobility", bars: [66, 18, 66, 18, 66, 30, 12], lines: [["Mon", "Strength", 66], ["Wed", "Balance", 58], ["Fri", "Mobility", 52]] },
  partner: { key: "partner", photo: "/photos/partner-plank.jpg", title: "Train together", tag: "Shared effort, shared wins", bars: [70, 14, 82, 14, 76, 34, 12], lines: [["Mon", "Partner strength", 72], ["Wed", "Paired conditioning", 84], ["Fri", "Full body together", 78]] },
  accountable: { key: "accountable", photo: "/photos/client-pushup-home.jpg", title: "Stay consistent", tag: "Same slots, every week", bars: [64, 14, 64, 14, 64, 14, 12], lines: [["Mon", "Locked-in session", 64], ["Wed", "Locked-in session", 64], ["Fri", "Locked-in session", 64]] },
};
const STEPS = ["Where", "Goal", "You"];

// The left side answers the form on the right: the photo, the week and the session list reshape as a goal is
// hovered or chosen, and the progress rail follows the step. Training load is drawn as bars that rise like weight on a bar.
export default function BookVisual({ head, photo, position, name, wizard }) {
  const root = useRef(null);
  const [on, setOn] = useState(false);
  const step = 0;
  const picked = "";
  const [peek, setPeek] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.2 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const plan = PLANS[peek] || PLANS[picked] || IDLE;
  const done = step === 3;
  const title = done ? "You're booked in" : plan.title;
  const tag = done ? "Nick will be in touch to arrange your first session" : plan.tag;
  const lines = done ? [["Next", "A call from Nick", 100], ["Then", "Your first session", 100], ["After", "Your week takes shape", 100]] : plan.lines;

  return (
    <div className="bs-wrap wrap" ref={root}>
      <div className="bs" data-on={String(on)} data-step={step}>
        <div className="bs-photos" aria-hidden="true">
          <Image src={photo} alt="" fill sizes="100vw" className="bs-img" data-show={!plan.photo} style={{ objectPosition: position }} />
          {Object.values(PLANS).map((p) => <Image key={p.key} src={p.photo} alt="" fill sizes="100vw" className="bs-img" data-show={plan.key === p.key} />)}
        </div>
        <div className="bs-shade" aria-hidden="true" />

        <div className="bs-head">{head}</div>
        <div className="bs-left" aria-live="polite">
          <div className="bs-plan">
            <p className="bs-label"><i />{done ? "Confirmed" : `Your plan in ${name}`}</p>
            <h3 key={title}>{title}</h3>
            <p className="bs-tag" key={tag}>{tag}</p>
            <ul className="bs-lines" key={plan.key + done}>
              {lines.map(([d, t], k) => (
                <li key={d} style={{ "--k": k }}>
                  <b>{d}</b><span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bs-form ar-wizard bs-goals" data-a="up">
          <h3>What&apos;s your main goal?</h3>
          <p>Choose one and Nick&apos;s booking page opens with it ready.</p>
          <ul>
            {feelings.map((f) => (
              <li key={f.id}>
                <Link
                  href={`/book?${new URLSearchParams({ train: wizard.train, service: wizard.service, feeling: f.id })}`}
                  onMouseEnter={() => setPeek(f.id)} onMouseLeave={() => setPeek("")} onFocus={() => setPeek(f.id)} onBlur={() => setPeek("")}
                >{f.label}<Icon name="arrow" size={16} /></Link>
              </li>
            ))}
          </ul>
          <Link className="x-btn x-btn-primary bs-go" href={`/book?${new URLSearchParams({ train: wizard.train, service: wizard.service })}`}>Book a free consultation <Icon name="arrow" size={18} /></Link>
        </div>
      </div>
    </div>
  );
}
