"use client";
import Link from "next/link";
import { useCms } from "@/components/cms/useCms";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";
import VideoLoop from "../motion/VideoLoop";
import Avatar from "./Avatar";
import { HOME_HERO, homeHeroDefaults } from "@/components/home/Hero";
import { TESTIMONIALS, testimonialsDefaults } from "@/lib/blocks/testimonials";
import { useSharedBlock } from "@/lib/sharedBlock";

// The phrases in each quote that the highlighter runs over. They must match the quote exactly (a phrase the
// owner edits away is simply not highlighted).
const marks = {
  Angela: ["hit rock bottom", "lost 12kg", "healthier, stronger and more positive"],
  Simon: ["gym come to me", "focused, discreet", "real progress"],
  Laura: ["calm, private atmosphere", "strength, confidence and a clear routine"],
  Brittany: ["second to none", "structure and confidence"],
};
const escape = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const highlight = (quote, phrases = []) => (phrases.length ? quote.split(new RegExp(`(${phrases.map(escape).join("|")})`)).map((part, k) => (k % 2 ? <mark key={k} style={{ "--i": (k - 1) / 2 }}>{part}</mark> : part)) : quote);
const MS = 4000;
// A clip of my own coaching beside each story (not footage of the client), by position.
const CLIPS = ["bandpull", "jetty", "bands", "kettlebell"];

// The client stories on the home page. This component edits the site-wide "testimonials" block (the quotes, R26:
// as published); its own words (button, links, fine print) are the calling block's: `copy` = { ...data, E } of
// "home-stories". The Google rating is the home hero's (read display-only, one source).
export default function Stories({ copy }) {
  const { data, hidden, E, editButton, editMode } = useCms(TESTIMONIALS, testimonialsDefaults, { label: "Client testimonials (site-wide)", shared: true });
  const google = useSharedBlock(HOME_HERO, homeHeroDefaults);
  const items = data.items || [];
  const { ref, step, play, go } = useAutoStep(Math.max(items.length, 1), MS);
  if (hidden) return null;
  const C = copy.E;
  // With reduced motion the hook rests on the last person until a name is chosen.
  const i = items.length ? step % items.length : 0;
  const t = items[i];
  return (
    <div className="stories" ref={ref} data-play={play}>
      {editButton}
      <div className="stories-tabs" role="tablist" aria-label="Client stories">
        {items.map((x, k) => (
          <button key={k} type="button" role="tab" aria-selected={k === i} onClick={() => go(k)}>
            <Avatar name={x.name} /><span><b><E.Text path={`items.${k}.name`} /></b><small><E.Text path={`items.${k}.tag`} /></small></span>
            <E.Item path="items" index={k} />
          </button>
        ))}
        <E.Add path="items" label="Add testimonial" />
      </div>

      {/* Remounted when it comes into view, so the picture plays in front of the reader. */}
      {t ? (
        <div className="journal" key={`${i}-${play}`}>
          <figure className="journal-page journal-words">
            <span className="stories-stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((_, k) => <Icon key={k} name="star" size={18} />)}</span>
            <blockquote>“{editMode ? <E.Text path={`items.${i}.quote`} /> : highlight(t.quote, marks[t.name])}”</blockquote>
            <figcaption><b><E.Text path={`items.${i}.name`} /></b>, <C.Text path="ownWords" /></figcaption>
          </figure>
          <div className="journal-page journal-proof" aria-hidden="true">
            <VideoLoop name={CLIPS[i % CLIPS.length]} className="journal-film" />
            <small className="journal-illus"><C.Text path="illus" /></small>
          </div>
        </div>
      ) : null}

      <div className="stories-foot">
        <EnquireButton className="x-btn x-btn-primary"><C.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
        <a className="jn-link" href={google.googleHref} target="_blank" rel="noopener noreferrer">{google.rating && google.reviews ? `${google.rating} ${google.reviews}` : <C.Text path="reviewsFallback" />} <Icon name="arrow" size={16} /></a>
        <Link className="jn-link" href={copy.moreHref}><C.Text path="more" /> <Icon name="arrow" size={16} /><C.Link path="moreHref" /></Link>
      </div>
      <p className="jn-fine"><C.Text path="fine" /></p>
    </div>
  );
}
