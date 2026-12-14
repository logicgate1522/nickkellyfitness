"use client";
import Image from "next/image";
import { useState } from "react";
import { testimonials } from "@/lib/content";
import Icon from "../Icon";

// Changes only when the visitor presses an arrow.
export default function Quote() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];
  const go = (step) => setIndex((index + step + testimonials.length) % testimonials.length);
  return (
    <div className="h-quote">
      <div className="h-quote-photo">
        <Image src="/images/nick-coastal-training.jpg" alt="Nick Kelly training beside the sea" fill sizes="(max-width: 760px) 100vw, 30vw" />
      </div>
      <figure key={t.name} aria-live="polite">
        <span className="h-marks" aria-hidden="true">“</span>
        <blockquote>{t.quote}</blockquote>
        <figcaption><strong>{t.name}</strong><span>{t.tag}</span></figcaption>
      </figure>
      <div className="h-arrows">
        <button type="button" onClick={() => go(-1)} aria-label="Previous client story"><Icon name="back" /></button>
        <button type="button" onClick={() => go(1)} aria-label="Next client story"><Icon name="arrow" /></button>
      </div>
    </div>
  );
}
