"use client";
import Image from "next/image";
import Link from "next/link";

import { useCms } from "@/components/cms/useCms";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import SectionCta from "@/components/SectionCta";
import VideoLoop from "@/components/motion/VideoLoop";
import { TESTIMONIALS, testimonialsDefaults } from "@/lib/blocks/testimonials";
import { CTA } from "@/lib/cta";
import Reviews from "./Reviews";
import StoryHero from "./StoryHero";

/* /client-stories. Two blocks edited here:
   - "client-stories" (this page's words: hero, headings, each story's chapter title and highlighted phrases, the reel);
   - "testimonials" (shared, R26): the four quotes. This component is the ONE editor of it on this page; the hero
     player, the chapters and the phone screens all render from the same data (no second useCms, no useSharedBlock).
   A story's chapter is matched to its testimonial by the client's name. The clip beside each story stays in code. */
const FILMS = { Angela: "bandpull", Simon: "jetty", Laura: "bands", Brittany: "kettlebell" };
const FILM_LIST = ["bandpull", "jetty", "bands", "kettlebell"];
const photo = (s) => ({ src: `/photos/${s}.jpg`, alt: "" });

const defaults = {
  home: "Home",
  crumb: "Client stories",
  kicker: "Client stories",
  // R29: the H1 names the page (client stories); the original line follows it.
  title: "Client stories, in their",
  titleEm: "own words.",
  lead: "Four people, four starting points. Real experiences, told by the clients themselves.",
  readPrefix: "Read",
  readSuffix: "'s story",
  cta: CTA,
  note: "Footage of me coaching, not of the clients quoted.",
  // cms-fixed-list: one chapter per testimonial, matched by the client's name; the title is edited in place, the highlighted phrases (words taken from the quote) in All fields
  stories: [
    { name: "Angela", title: "From rock bottom.", marks: ["rock bottom", "lost 12kg", "healthier, stronger and more positive"] },
    { name: "Simon", title: "The training came to me.", marks: ["gym come to me", "focused, discreet"] },
    { name: "Laura", title: "Calm and private.", marks: ["calm, private atmosphere", "without stepping into a gym"] },
    { name: "Brittany", title: "Confidence I didn't think I had.", marks: ["second to none", "structure and confidence"] },
  ],
  listKicker: "Four stories",
  listTitle: "Where they started.",
  listTitleEm: "What changed.",
  listNote: "Individual results vary with circumstances and commitment.",
  listCta: "Want results like these? Start with a free call.",
  reelKicker: "Inside a session",
  reelTitle: "What the work",
  reelTitleEm: "looks like.",
  reelNote: "Photos from coaching sessions. They are not pictures of the clients quoted above.",
  // cms-fixed-list: two rows, one drifting each way (the photos in each row are editable)
  reel: [
    { shots: ["client-window", "client-pushup-home", "coast-press", "group-mats", "client-overhead", "partner-plank", "coast-bands"].map(photo) },
    { shots: ["client-garden-floor", "kit-coast", "client-mobility", "partner-medball", "coast-lift", "client-bosu", "group-lunges"].map(photo) },
  ],
};

// The highlighted phrases of a quote, as <mark>s (visitors). Editors get the plain quote as one editable field.
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const marked = (quote, phrases) => {
  const list = (phrases || []).filter(Boolean);
  if (!list.length) return quote;
  return String(quote || "").split(new RegExp(`(${list.map(escape).join("|")})`)).map((part, i) => (list.includes(part) ? <mark key={i}>{part}</mark> : part));
};

export default function StoriesBody() {
  const { data, hidden, E, editButton, editMode } = useCms("client-stories", defaults, { label: "Client stories page" });
  const { data: quotes, hidden: quotesHidden, E: Q, editButton: quotesEditButton } = useCms(TESTIMONIALS, testimonialsDefaults, { label: "Client testimonials (site-wide)", shared: true });
  if (hidden) return null;
  const stories = quotesHidden ? [] : quotes.items.map((t, ti) => {
    const si = data.stories.findIndex((c) => c.name === t.name);
    const c = data.stories[si] || {};
    return { ...t, ti, si, title: c.title || "", marks: c.marks || [], film: FILMS[t.name] || FILM_LIST[ti % FILM_LIST.length] };
  });
  const words = (t) => (
    <div className="cs-words">
      <p className="cs-tag"><span>0{t.n + 1}</span><Q.Text path={`items.${t.ti}.tag`} /></p>
      <h3>{t.si >= 0 ? <E.Text path={`stories.${t.si}.title`} /> : null}</h3>
      <blockquote><p>&ldquo;{editMode ? <Q.Text path={`items.${t.ti}.quote`} /> : marked(t.quote, t.marks)}&rdquo;</p></blockquote>
      <p className="cs-who"><i aria-hidden="true">{String(t.name || " ")[0]}</i><Q.Text path={`items.${t.ti}.name`} /></p>
    </div>
  );
  const listHead = <><E.Text path="listTitle" /> <em><E.Text path="listTitleEm" /></em></>;

  return (
    <>
      {editButton}
      <StoryHero stories={stories} P={E} Q={Q} editMode={editMode}>
        <nav className="ar-crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/"><E.Text path="home" /></Link></li>
            <li><span aria-current="page"><E.Text path="crumb" /></span></li>
          </ol>
        </nav>
        <p className="ar-kicker"><E.Text path="kicker" /></p>
        <h1 className="cs-h1"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h1>
        <p className="ar-lead"><E.Text path="lead" /></p>
      </StoryHero>

      <Reviews />

      {!quotesHidden ? (
        <section className="ar-sec cs-list cs-desk" id="stories" aria-labelledby="cs-list-h">
          {quotesEditButton}
          <div className="wrap">
            <div className="ar-head ar-mid" data-a="up">
              <p className="ar-kicker"><E.Text path="listKicker" /></p>
              <h2 id="cs-list-h">{listHead}</h2>
              <p className="ar-sub"><E.Text path="listNote" /></p>
            </div>
            <ol className="cs-chapters">
              {stories.map((t, i) => (
                <li key={i} id={`story-${String(t.name || "").toLowerCase()}`} style={{ "--i": i }}>
                  <article data-a="rise" data-tone={i % 2 ? "dark" : "light"}>
                    {words({ ...t, n: i })}
                    <div className="cs-scene" data-k={String(t.name || "").toLowerCase()}><VideoLoop name={t.film} className="cs-film" label="Nick Kelly coaching a session" /></div>
                  </article>
                  <Q.Item path="items" index={t.ti} />
                </li>
              ))}
            </ol>
            <Q.Add path="items" label="Add testimonial" />
            <SectionCta text={<E.Text path="listCta" />} label={<E.Text path="cta" />} />
          </div>
        </section>
      ) : null}


      {/* Phones and tablets: each story is its own full screen, words above and the footage below, stacking one over the next */}
      {!quotesHidden ? (
        <div className="unit-group cs-sm-group">
          {stories.map((t, i) => (
            <section key={i} className="ar-sec cs-sm" id={`story-${String(t.name || "").toLowerCase()}-m`} data-tone={i % 2 ? "dark" : "light"} aria-label={`${t.name}: ${t.title}`}>
              {i === 0 && <p className="cs-sm-head"><b><E.Text path="listKicker" /></b>{listHead}</p>}
              <article>
                {words({ ...t, n: i })}
                <div className="cs-scene" data-k={String(t.name || "").toLowerCase()}><VideoLoop name={t.film} className="cs-film" label="Nick Kelly coaching a session" /></div>
                <Q.Item path="items" index={t.ti} />
              </article>
            </section>
          ))}
        </div>
      ) : null}

      <section className="cs-reel" aria-labelledby="cs-reel-h">
        <div className="wrap">
          <div className="ar-head ar-mid" data-a="up">
            <p className="ar-kicker"><E.Text path="reelKicker" /></p>
            <h2 id="cs-reel-h"><E.Text path="reelTitle" /> <em><E.Text path="reelTitleEm" /></em></h2>
            <p className="ar-sub"><E.Text path="reelNote" /></p>
          </div>
        </div>
        {data.reel.map((row, r) => (
          <div className="cs-strip" data-dir={r ? "back" : "on"} key={r} aria-hidden="true">
            {[0, 1].map((_, k) => (
              <ul key={k}>
                {row.shots.map((s, j) => (
                  <li key={j}>
                    <Image src={s.src} alt={s.alt} fill sizes="340px" />
                    {k ? null : <><E.Image path={`reel.${r}.shots.${j}.src`} /><E.Item path={`reel.${r}.shots`} index={j} /></>}
                  </li>
                ))}
                {k ? null : <E.Add path={`reel.${r}.shots`} label="Add photo" />}
              </ul>
            ))}
          </div>
        ))}
        <p className="cs-end"><EnquireButton className="x-btn x-btn-primary"><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton></p>
      </section>
    </>
  );
}
