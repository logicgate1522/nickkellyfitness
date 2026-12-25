"use client";
import { useEffect, useRef } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";

const HOLD = 7000;

// The hero as a story player: one client at a time, their words arriving as they might be spoken,
// over footage of Nick coaching. `stories` is [{ name, tag, quote, title, mark, film }].
export default function StoryHero({ stories, children }) {
  const { ref, step, play, still, go } = useAutoStep(stories.length, HOLD);
  const films = useRef([]);
  const i = step % stories.length;
  const now = stories[i];

  useEffect(() => {
    films.current.forEach((v, k) => {
      if (k === i && play && !still) v.play().catch(() => {});
      else v.pause();
    });
  }, [i, play, still]);

  // Split the quote into words, remembering which belong to a highlighted phrase.
  const marks = now.mark.map((p) => [now.quote.indexOf(p), now.quote.indexOf(p) + p.length]);
  const words = [...now.quote.matchAll(/\S+/g)].map((m) => ({ text: m[0], hi: marks.some(([a, b]) => m.index >= a && m.index < b) }));

  return (
    <section className="sh" ref={ref} data-play={play || undefined} aria-label="Client stories">
      <div className="sh-films" aria-hidden="true">
        {stories.map((s, k) => (
          <video key={s.name} ref={(v) => { films.current[k] = v; }} data-on={k === i || undefined} muted loop playsInline preload={k ? "metadata" : "auto"} poster={`/media/${s.film}.jpg`} disablePictureInPicture>
            <source src={`/media/${s.film}.mp4`} type="video/mp4" />
          </video>
        ))}
      </div>

      <div className="wrap sh-body">
        <div className="sh-main">
          <div>{children}
            <div className="ar-actions">
              <a className="x-btn x-btn-primary" href={`#story-${now.name.toLowerCase()}`} onClick={(e) => {
                // on phones and tablets each story is its own screen, with its own copy of the anchor
                const key = now.name.toLowerCase();
                const target = document.getElementById(`story-${key}`);
                if (target && target.offsetParent !== null) return;
                const small = document.getElementById(`story-${key}-m`);
                if (small) { e.preventDefault(); small.scrollIntoView({ behavior: "smooth" }); }
              }}>Read {now.name}&apos;s story <Icon name="arrow" size={18} /></a>
              <EnquireButton className="x-btn x-btn-outline">Book a free consultation</EnquireButton>
            </div>
          </div>

          <figure className="sh-say">
            <div key={now.name}>
              <blockquote aria-label={now.quote}>
                <p aria-hidden="true">&ldquo;{words.map((w, k) => <span key={k} data-hi={w.hi || undefined} style={{ "--w": k }}>{w.text}{k < words.length - 1 ? " " : ""}</span>)}&rdquo;</p>
              </blockquote>
              <figcaption><i aria-hidden="true">{now.name[0]}</i><span><b>{now.name}</b><small>{now.tag}</small></span></figcaption>
            </div>
          </figure>
        </div>

        <div className="sh-list" role="group" aria-label="Choose a story">
          {stories.map((s, k) => (
            <button key={s.name} type="button" aria-pressed={k === i} onClick={() => go(k)}>
              <u aria-hidden="true"><s key={k === i ? `on${i}` : "off"} /></u>
              <b>{s.name}</b>
              <small>{s.title}</small>
            </button>
          ))}
        </div>
        <p className="sh-note">Footage of Nick coaching, not of the clients quoted.</p>
      </div>
    </section>
  );
}
