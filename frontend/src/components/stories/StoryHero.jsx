"use client";
import { useEffect, useRef } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";

const HOLD = 7000;

// The hero as a story player: one client at a time, their words arriving as they might be spoken,
// over footage of I coaching. Presentational: `stories` is [{ name, tag, quote, title, marks, film, ti, si }]
// (ti = the testimonial's index in the "testimonials" block, si = its chapter's index in the page block);
// `P` / `Q` are the page block's and the testimonials block's editors, `editMode` says whether editing is on.
export default function StoryHero({ stories, children, P, Q, editMode }) {
  const { ref, step, play, still, go } = useAutoStep(Math.max(stories.length, 1), HOLD);
  const films = useRef([]);
  const i = step % Math.max(stories.length, 1);
  const now = stories[i];

  useEffect(() => {
    films.current.forEach((v, k) => {
      if (!v) return;
      if (k === i && play && !still) v.play().catch(() => {});
      else v.pause();
    });
  }, [i, play, still]);

  // Split the quote into words, remembering which belong to a highlighted phrase.
  const quote = now?.quote || "";
  const marks = (now?.marks || []).filter(Boolean).map((p) => [quote.indexOf(p), quote.indexOf(p) + p.length]);
  const words = [...quote.matchAll(/\S+/g)].map((m) => ({ text: m[0], hi: marks.some(([a, b]) => a >= 0 && m.index >= a && m.index < b) }));
  const key = String(now?.name || "").toLowerCase();

  return (
    <section className="sh" ref={ref} data-play={play || undefined} aria-label="Client stories">
      <div className="sh-films" aria-hidden="true">
        {stories.map((s, k) => (
          <video key={k} ref={(v) => { films.current[k] = v; }} data-on={k === i || undefined} muted loop playsInline preload={k ? "metadata" : "auto"} poster={`/media/${s.film}.jpg`} disablePictureInPicture>
            <source src={`/media/${s.film}.mp4`} type="video/mp4" />
          </video>
        ))}
      </div>

      <div className="wrap sh-body">
        <div className="sh-main">
          <div>{children}
            <div className="ar-actions">
              {now ? (
                <a className="x-btn x-btn-primary" href={`#story-${key}`} onClick={(e) => {
                  // on phones and tablets each story is its own screen, with its own copy of the anchor
                  const target = document.getElementById(`story-${key}`);
                  if (target && target.offsetParent !== null) return;
                  const small = document.getElementById(`story-${key}-m`);
                  if (small) { e.preventDefault(); small.scrollIntoView({ behavior: "smooth" }); }
                }}>{editMode
                  // one flex item while editing, like the plain text visitors get (the button spaces its children)
                  ? <span><P.Text path="readPrefix" /> <Q.Text path={`items.${now.ti}.name`} /><P.Text path="readSuffix" /></span>
                  : <><P.Text path="readPrefix" /> <Q.Text path={`items.${now.ti}.name`} /><P.Text path="readSuffix" /></>} <Icon name="arrow" size={18} /></a>
              ) : null}
              <EnquireButton className="x-btn x-btn-outline"><P.Text path="cta" /></EnquireButton>
            </div>
          </div>

          {now ? (
            <figure className="sh-say">
              <div key={i}>
                <blockquote aria-label={quote}>
                  {editMode
                    ? <p aria-hidden="true">&ldquo;<Q.Text path={`items.${now.ti}.quote`} />&rdquo;</p>
                    : <p aria-hidden="true">&ldquo;{words.map((w, k) => <span key={k} data-hi={w.hi || undefined} style={{ "--w": k }}>{w.text}{k < words.length - 1 ? " " : ""}</span>)}&rdquo;</p>}
                </blockquote>
                <figcaption><i aria-hidden="true">{String(now.name || " ")[0]}</i><span><b><Q.Text path={`items.${now.ti}.name`} /></b><small><Q.Text path={`items.${now.ti}.tag`} /></small></span></figcaption>
              </div>
            </figure>
          ) : null}
        </div>

        <div className="sh-list" role="group" aria-label="Choose a story">
          {stories.map((s, k) => (
            <button key={k} type="button" aria-pressed={k === i} onClick={() => go(k)}>
              <u aria-hidden="true"><s key={k === i ? `on${i}` : "off"} /></u>
              <b><Q.Text path={`items.${s.ti}.name`} /></b>
              <small>{s.si >= 0 ? <P.Text path={`stories.${s.si}.title`} /> : null}</small>
            </button>
          ))}
        </div>
        <p className="sh-note"><P.Text path="note" /></p>
      </div>
    </section>
  );
}
