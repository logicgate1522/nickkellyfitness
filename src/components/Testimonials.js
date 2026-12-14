"use client";
import { useRef } from "react";
import { testimonials } from "@/lib/content";
import Icon from "./Icon";

export default function Testimonials() {
  const track = useRef(null);
  const move = (dir) => {
    const el = track.current;
    el.scrollBy({ left: dir * (el.firstElementChild.offsetWidth + 24), behavior: "smooth" });
  };
  return (
    <div>
      <ul className="quotes" ref={track} tabIndex={0} aria-label="Client stories">
        {testimonials.map((t) => (
          <li key={t.name}>
            <figure>
              <span className="quote-tag">{t.tag}</span>
              <blockquote><p>{t.quote}</p></blockquote>
              <figcaption><span aria-hidden="true">{t.name[0]}</span>{t.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="quote-nav">
        <button type="button" className="icon-btn" onClick={() => move(-1)} aria-label="Previous story"><Icon name="back" /></button>
        <button type="button" className="icon-btn" onClick={() => move(1)} aria-label="Next story"><Icon name="arrow" /></button>
      </div>
    </div>
  );
}
