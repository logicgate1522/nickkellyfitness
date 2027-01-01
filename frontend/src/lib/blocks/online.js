import { CTA } from "@/lib/cta";
import { onlineServices } from "@/lib/content";

/* Online coaching: server-safe defaults (no "use client"), so the routes can build their JSON-LD from the
   published blocks and P5 can seed collection entries from the same functions. lib/content.js is the seed (R9). */

// /online-personal-training: the "Common questions" section, block "online-faqs" (the page's FAQPage JSON-LD
// is built from this block's published items).
export const ONLINE_FAQS = "online-faqs";

export const onlineFaqsDefaults = {
  chapter: "Common questions",
  title: "Quick",
  titleEm: "answers.",
  text: "The things people ask before they start.",
  items: [
    { q: "What do I need to train online?", a: "A phone or laptop for your weekly check-in, a little space and whatever equipment you have. I'll plan around it, including none." },
    { q: "I'm not confident with technology.", a: "That's common. I'll talk you through it on the free call." },
    { q: "I live abroad or in a different time zone.", a: "Get in touch with your location and preferred times, and we'll see what works." },
    { q: "Are online classes running now?", a: "Not yet announced. Register your interest and you'll be told when dates are confirmed." },
  ],
  askCta: "Still unsure? Talk it through on a free 15-minute call.",
  askLabel: CTA,
};

// One online entry (/online-personal-training/<slug>): ONE block, "online-<slug>".
export const onlineBlock = (slug) => `online-${slug}`;

// The other online entries (and in-person training) for the "More online coaching" list.
export const otherOnline = (slug) => [
  ...Object.entries(onlineServices).filter(([k]) => k !== slug).map(([k, o]) => ({ name: o.name, href: `/online-personal-training/${k}` })),
  { name: "In-person private training", href: "/private-personal-training" },
];

// The entry's copy. `facts` is the entry's own data (lib/content.js onlineServices[slug] today, the collection
// entry's fields later); `others` is the "More online coaching" list.
export function onlineCopy(slug, facts = onlineServices[slug], others = otherOnline(slug)) {
  const s = facts || {};
  return {
    home: "Home",
    parent: "Online coaching",
    name: s.name || "",
    status: s.upcoming ? "Coming soon · dates to be announced" : "",
    kicker: "Online coaching",
    title: s.h1 || "",
    lead: s.lead || "",
    // R29: the one primary call to action (was "Request a consultation"); classes, not yet running, register interest
    heroCta: s.upcoming ? "Register my interest" : CTA,
    cta: CTA,
    includedKicker: s.upcoming ? "What's planned" : "What's included",
    points: [...(s.points || [])],
    ctaInterested: "Interested? Start with a free 15-minute call.",
    howKicker: "How it works",
    howTitle: "Simple",
    howTitleEm: "from the start.",
    how: [...(s.how || [])],
    ctaSimple: "Simple from the start. Book your free call.",
    moreKicker: "More online coaching",
    moreTitle: "Other ways to",
    moreTitleEm: "train with me.",
    more: others.map((o) => ({ ...o })),
    ctaNotSure: "Not sure which suits you? Ask me, it's free.",
  };
}

// The closing call to action under an entry: its own block per wording (FinalCta overrides).
export const onlineFinalCta = (facts) => (facts?.upcoming
  ? { block: "final-cta-online-upcoming", overrides: { title: "Be the first to hear." } }
  : { block: "final-cta-online", overrides: { title: "Ready when you are." } });
