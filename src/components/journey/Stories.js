"use client";
import Link from "next/link";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";
import { proofs } from "./Proof";
import Avatar from "./Avatar";
import { testimonials } from "@/lib/content";
import { site } from "@/lib/site";

// The phrases in each quote that the highlighter runs over. They must match the quote exactly.
const marks = {
  Angela: ["hit rock bottom", "lost 12kg", "healthier, stronger and more positive"],
  Simon: ["gym come to me", "focused, discreet", "real progress"],
  Laura: ["calm, private atmosphere", "strength, confidence and a clear routine"],
  Brittany: ["second to none", "structure and confidence"],
};
const highlight = (quote, phrases = []) => quote.split(new RegExp(`(${phrases.join("|")})`)).map((part, k) => (k % 2 ? <mark key={k} style={{ "--i": (k - 1) / 2 }}>{part}</mark> : part));
const MS = 4000;

export default function Stories() {
  const { ref, step, play, go } = useAutoStep(testimonials.length, MS);
  // With reduced motion the hook rests on the last person until a name is chosen.
  const i = step % testimonials.length;
  const t = testimonials[i];
  const Scene = proofs[t.name];
  const g = site.google;
  return (
    <div className="stories" ref={ref} data-play={play}>
      <div className="stories-tabs" role="tablist" aria-label="Client stories">
        {testimonials.map((x, k) => (
          <button key={x.name} type="button" role="tab" aria-selected={k === i} onClick={() => go(k)}>
            <Avatar name={x.name} /><span><b>{x.name}</b><small>{x.tag}</small></span>
          </button>
        ))}
      </div>

      {/* Remounted when it comes into view, so the picture plays in front of the reader. */}
      <div className="journal" key={`${t.name}-${play}`}>
        <span className="journal-tape" aria-hidden="true" />
        <figure className="journal-page journal-words">
          <span className="stories-stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((n) => <Icon key={n} name="star" size={18} />)}</span>
          <blockquote>“{highlight(t.quote, marks[t.name])}”</blockquote>
          <figcaption><b>{t.name}</b>, in their own words</figcaption>
        </figure>
        <div className="journal-page journal-proof" aria-hidden="true">
          {Scene && <Scene />}
          <small className="journal-illus">Illustration</small>
        </div>
      </div>

      <div className="stories-foot">
        <EnquireButton className="x-btn x-btn-primary">Start your own story <Icon name="arrow" size={18} /></EnquireButton>
        <a className="jn-link" href={g.url} target="_blank" rel="noopener noreferrer">{g.rating && g.count ? `${g.rating} from ${g.count} Google reviews` : "Read our Google reviews"} <Icon name="arrow" size={16} /></a>
        <Link className="jn-link" href="/client-stories">More stories <Icon name="arrow" size={16} /></Link>
      </div>
      <p className="jn-fine">Individual experiences, shared with permission. Results vary and are never guaranteed.</p>
    </div>
  );
}
