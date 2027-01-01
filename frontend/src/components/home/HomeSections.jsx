"use client";
import Link from "next/link";
import { useCms } from "@/components/cms/useCms";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import SectionCta from "@/components/SectionCta";
import Ahead from "@/components/journey/Ahead";
import Ask from "@/components/journey/Ask";
import Chapter from "@/components/journey/Chapter";
import Reading from "@/components/journey/Reading";
import Stories from "@/components/journey/Stories";
import Included from "@/components/programmes/Included";
import { CTA } from "@/lib/cta";
import { HOME_ASK, homeAskDefaults } from "@/lib/blocks/home-ask";
import { articles } from "@/lib/content";
import QuizTap from "./QuizTap";
import ServicesGrid from "./ServicesGrid";
import useFreshHeading from "./useFreshHeading";

/* The home page's sections below the hero, one CMS block each (R2): every kicker, heading, lead, list and button
   label is edited in place. The markup and classNames are the original ones (HomeFx, SectionStack and the CSS
   rely on them); each block's marker sits first inside its own <section>. */

// ---- "What I offer": block "home-offer" ----
const offerDefaults = {
  kicker: "What I offer",
  title: "Five ways to train",
  titleEm: "with me.",
  services: [
    { title: "Private 1-to-1 Personal Training", text: "Just you and me, at your home or garden, with every piece of equipment.", href: "/home-personal-training" },
    { title: "Partner Training", text: "Train alongside a partner or friend, with coaching built around you both.", href: "/partner-training" },
    { title: "Small Group PT", text: "Maximum 4. Coached together at home, with the energy of a group.", href: "/small-group-training" },
    { title: "Private Circuit Classes", text: "Maximum 10. Stations built for your group, in your own space.", href: "/private-circuit-classes" },
    { title: "Online Coaching", text: "A personal plan from me and a weekly check-in, wherever you are.", href: "/online-personal-training" },
  ],
  cta: CTA,
};

export function HomeOffer() {
  const { data, hidden, E, editButton, editMode } = useCms("home-offer", offerDefaults, { label: "Home: what I offer" });
  const [headRef, headKey] = useFreshHeading(editMode);
  if (hidden) return null;
  return (
    <section className="sc sc-five" aria-labelledby="five-h">
      {editButton}
      <div className="wrap">
        <p className="sc-kicker"><E.Text path="kicker" /></p>
        <h2 ref={headRef} key={headKey} id="five-h"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2>
        <ServicesGrid data={{ ...data, E }} item={(i) => <E.Item path="services" index={i} />} add={<E.Add path="services" label="Add service" />} />
        <div className="sc-actions"><EnquireButton className="x-btn x-btn-primary"><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton></div>
      </div>
    </section>
  );
}

// ---- "Coaching programmes": block "home-plans" (the plan cards are the shared "programmes" block) ----
const plansDefaults = {
  chapter: "Coaching programmes",
  title: "Choose your",
  titleEm: "coaching plan.",
  lead: "Train one to one or with a partner. Every plan starts with a free consultation.",
};

export function HomePlans() {
  const { hidden, E, editButton, editMode } = useCms("home-plans", plansDefaults, { label: "Home: coaching programmes" });
  const [headRef, headKey] = useFreshHeading(editMode);
  if (hidden) return null;
  return (
    <section className="jn-sec jn-plan">
      {editButton}
      <Chapter icon={<Icon name="calendar" size={16} />}><E.Text path="chapter" /></Chapter>
      <div className="wrap">
      <div className="jn-head"><h2 ref={headRef} key={headKey}><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2><p><E.Text path="lead" /></p></div>
      <Included variant="home" />
      </div>
    </section>
  );
}

// ---- "Client stories": block "home-stories" (the quotes are the shared "testimonials" block, edited by <Stories>) ----
const storiesDefaults = {
  chapter: "Client stories",
  title: "Real people. Real",
  titleEm: "progress.",
  lead: "What changed for people who train with me, in their own words.",
  ownWords: "in their own words",
  illus: "I coaching",
  cta: CTA,
  reviewsFallback: "Read our Google reviews",
  more: "More stories",
  moreHref: "/client-stories",
  fine: "Individual experiences, shared with permission. Results vary and are never guaranteed.",
};

export function HomeStories() {
  const { data, hidden, E, editButton, editMode } = useCms("home-stories", storiesDefaults, { label: "Home: client stories" });
  const [headRef, headKey] = useFreshHeading(editMode);
  if (hidden) return null;
  return (
    <section className="jn-sec jn-stories" aria-label="Client reviews">
      {editButton}
      <Chapter icon={<Icon name="star" size={16} />}><E.Text path="chapter" /></Chapter>
      <div className="wrap">
      <div className="jn-head"><h2 ref={headRef} key={headKey}><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2><p><E.Text path="lead" /></p></div>
      <Stories copy={{ ...data, E }} />
      </div>
    </section>
  );
}

// ---- "Common questions": block "home-ask" (defaults in lib/blocks/home-ask.js: the page's FAQ JSON-LD is built from it) ----
export function HomeAsk() {
  const { data, hidden, E, editButton, editMode } = useCms(HOME_ASK, homeAskDefaults, { label: "Home: quick answers" });
  const [headRef, headKey] = useFreshHeading(editMode);
  if (hidden) return null;
  return (
    <section className="jn-sec jn-ask">
      {editButton}
      <Chapter icon={<Icon name="chat" size={16} />}><E.Text path="chapter" /></Chapter>
      <div className="wrap">
      <div className="jn-head"><h2 ref={headRef} key={headKey}><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2><p><E.Text path="lead" /></p></div>
      <Ask data={{ ...data, E, editMode }} path="questions" item={(n) => <E.Item path="questions" index={n} />} add={<E.Add path="questions" label="Add question" />} ctaText={<E.Text path="askCta" />} ctaLabel={<E.Text path="cta" />} />
      </div>
    </section>
  );
}

// ---- "Start today": block "home-end" ----
const endDefaults = {
  chapter: "Start today",
  title: "Your strongest years are",
  titleEm: "still ahead.",
  text: "It starts with a free 15-minute consultation. No obligation.",
  cta: CTA,
  ways: [{ label: "Train at my home" }, { label: "Train online" }],
  aheadImage: "/images/kettlebell-beach.jpg",
  aheadAlt: "Nick Kelly lifting a kettlebell on the beach at sunrise",
};
// Icon and booking preset per way, by position (the words are the block's).
const WAYS = [["home", { train: "home" }], ["screen", { train: "online" }]];

export function HomeEnd() {
  const { data, hidden, E, editButton, editMode } = useCms("home-end", endDefaults, { label: "Home: start today" });
  const [headRef, headKey] = useFreshHeading(editMode);
  if (hidden) return null;
  return (
    <section className="jn-sec jn-end">
      {editButton}
      <Chapter><E.Text path="chapter" /></Chapter>
      <div className="wrap ahead-grid">
        <div className="ahead-copy">
          <h2 ref={headRef} key={headKey}><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2>
          <p><E.Text path="text" /></p>
          <div className="ahead-btns">
            <EnquireButton className="x-btn x-btn-primary"><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
          </div>
          <ul className="ahead-ways">
            {data.ways.map((w, i) => {
              const [icon, preset] = WAYS[i] || WAYS[0];
              return (
                <li key={i}><QuizTap preset={preset} className="ahead-way"><Icon name={icon} size={18} /> <E.Text path={`ways.${i}.label`} /> <Icon name="arrow" size={16} /></QuizTap><E.Item path="ways" index={i} /></li>
              );
            })}
            <E.Add path="ways" label="Add way to train" />
          </ul>
        </div>
        <Ahead data={{ ...data, E }} />
      </div>
    </section>
  );
}

// ---- "Helpful reading": block "home-reading" (six articles, each with its own photo, all different) ----
const photos = ["/photos/coast-lift.jpg", "/photos/kit-garden.jpg", "/photos/coast-look.jpg", "/photos/coast-rack.jpg", "/photos/coast-look.jpg", "/photos/coast-press.jpg"];
const readingDefaults = {
  chapter: "Helpful reading",
  title: "Advice for fitness after 40.",
  allLabel: "All articles",
  allHref: "/blog",
  readWord: "min read",
  minWord: "min",
  goLabel: "Read the article",
  cards: articles.slice(0, 6).map(({ slug, category, title, description, minutes }, i) => ({
    href: `/blog/${slug}`, category, minutes: String(minutes), title, description, image: photos[i], imageAlt: "",
  })),
  ctaText: "Want advice for your own situation? Book a free consultation.",
  cta: CTA,
};

export function HomeReading() {
  const { data, hidden, E, editButton, editMode } = useCms("home-reading", readingDefaults, { label: "Home: helpful reading" });
  const [headRef, headKey] = useFreshHeading(editMode);
  if (hidden) return null;
  return (
    <section className="jn-sec jn-band">
      {editButton}
    <Chapter icon={<Icon name="calendar" size={16} />}><E.Text path="chapter" /></Chapter>
      <div className="wrap sc-band-head"><h2 ref={headRef} key={headKey}><E.Text path="title" /></h2><Link className="jn-link" href={data.allHref}><E.Text path="allLabel" /> <Icon name="arrow" size={16} /><E.Link path="allHref" /></Link></div>
    <div className="wrap"><Reading data={{ ...data, E, editMode }} /><SectionCta text={<E.Text path="ctaText" />} label={<E.Text path="cta" />} /></div>
    </section>
  );
}
