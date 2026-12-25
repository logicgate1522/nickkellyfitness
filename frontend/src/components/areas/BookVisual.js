"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Icon from "../Icon";
import Link from "next/link";

const IDLE = { key: "idle", title: "Your week, built around you", tag: "Shaped around your goals, your pace and your week", bars: [60, 16, 60, 16, 60, 28, 10], lines: [["Mon", "Strength", 60], ["Wed", "Balance and mobility", 60], ["Fri", "Full body", 60]] };

// The left side answers the form on the right: the photo, the week and the session list reshape as a goal is
// hovered or chosen, and the progress rail follows the step. Training load is drawn as bars that rise like weight on a bar.
export default function BookVisual({ head, photo, position, name, wizard }) {
  const root = useRef(null);
  const [on, setOn] = useState(false);
  const step = 0;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.2 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const plan = IDLE;
  const done = step === 3;
  const title = done ? "You're booked in" : plan.title;
  const tag = done ? "I will be in touch to arrange your first session" : plan.tag;
  const lines = done ? [["Next", "A call from me", 100], ["Then", "Your first session", 100], ["After", "Your week takes shape", 100]] : plan.lines;

  return (
    <div className="bs-wrap wrap" ref={root}>
      <div className="bs" data-on={String(on)} data-step={step}>
        <div className="bs-photos" aria-hidden="true">
          <Image src={photo} alt="" fill sizes="100vw" className="bs-img" data-show="true" style={{ objectPosition: position }} />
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

        <div className="bs-form ar-wizard bs-cta" data-a="up">
          <h3>Book your free consultation</h3>
          <p>A free 15-minute call to talk through your goals. No obligation, and I reply personally.</p>
          <ul>
            <li>I come to you in {name}</li>
            <li>All equipment supplied</li>
            <li>Free, no obligation</li>
          </ul>
          <Link className="x-btn x-btn-primary bs-go" href={`/book?${new URLSearchParams({ train: wizard.train, service: wizard.service })}`}>Book a free consultation <Icon name="arrow" size={18} /></Link>
        </div>
      </div>
    </div>
  );
}
