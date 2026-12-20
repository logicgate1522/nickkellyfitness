"use client";
import { useState } from "react";
import { reviews } from "@/lib/reviews";
import { site } from "@/lib/site";
import Icon from "../Icon";

const STEP = 9;
// Each batch is its own set of columns, so showing more never reshuffles what is already being read.
const batches = Array.from({ length: Math.ceil(reviews.length / STEP) }, (_, i) => reviews.slice(i * STEP, (i + 1) * STEP));

export default function Reviews() {
  const g = site.google;
  const [open, setOpen] = useState(1);
  const left = reviews.length - open * STEP;
  return (
    <section className="ar-sec gr" aria-labelledby="gr-h">
      <div className="wrap">
        <header className="gr-head">
          <p className="gr-score">{g.rating}</p>
          <div>
            <span className="gr-stars" role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((n) => <Icon key={n} name="star" size={22} />)}</span>
            <h2 id="gr-h">{g.count} reviews on <em>Google.</em></h2>
          </div>
          <a href={g.url} target="_blank" rel="noopener noreferrer">See them on Google <Icon name="arrow" size={16} /></a>
        </header>
        {batches.map((batch, b) => (
          <ul className="gr-wall" key={b} hidden={b >= open}>
            {batch.map(([name, when, text]) => (
              <li key={name + when}>
                <blockquote><p>{text}</p></blockquote>
                <p><i aria-hidden="true">{name[0].toUpperCase()}</i><span><b>{name}</b><small>Google review · {when}</small></span></p>
              </li>
            ))}
          </ul>
        ))}
        <div className="gr-more">
          <p aria-live="polite">Showing {Math.min(open * STEP, reviews.length)} of {reviews.length} written reviews</p>
          {left > 0
            ? <button type="button" onClick={() => setOpen(open + 1)}>Show {Math.min(STEP, left)} more reviews</button>
            : <button type="button" onClick={() => { setOpen(1); document.getElementById("gr-h").scrollIntoView({ block: "center" }); }}>Show fewer</button>}
        </div>
      </div>
    </section>
  );
}
