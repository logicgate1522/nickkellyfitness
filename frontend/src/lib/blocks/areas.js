import { CTA } from "@/lib/cta";
import { areaPath, hubFor, major, neighbourTowns, places, regions, towns, villagesNear } from "@/lib/areas";
import { HUB, miles } from "@/lib/geo";

/* The area pages' words, as CMS blocks. lib/areas.js is the seed (the owner's own list and local copy, R9).
   Server-safe (no "use client"): the routes build their FAQPage, Service and BreadcrumbList JSON-LD from the
   PUBLISHED block, so the structured data always says what the page says.

   - /areas                      → block "areas-page"       (areasPageDefaults)
   - /personal-trainer-<town>    → block "town-<slug>"      (townCopy(slug))
   - /areas/<region>             → block "region-<slug>"    (regionCopy(slug))
   - a village (301s to its town) → block "village-<slug>"  (villageCopy(slug))
   Words that are the same on every area page live in shared blocks owned by their components:
   "areas-how" (HowStory), "areas-book" (BookVisual), "areas-faq" (AreaFaq), "areas-experience" (TownExperience). */

export const AREAS_PAGE = "areas-page";
export const townBlock = (slug) => `town-${slug}`;
export const regionBlock = (slug) => `region-${slug}`;
export const villageBlock = (slug) => `village-${slug}`;

// The photo each town page shows beside its local copy (and behind the booking panel).
export const shots = { axminster: "/photos/client-window.jpg", honiton: "/photos/client-garden-floor.jpg", sidmouth: "/photos/coast-look.jpg", "lyme-regis": "/photos/coast-press.jpg", seaton: "/photos/coast-bands.jpg", colyton: "/photos/kit-garden.jpg", charmouth: "/photos/coast-rack.jpg", "ottery-st-mary": "/photos/partner-plank.jpg", "budleigh-salterton": "/photos/coast-lift.jpg" };
const photoFor = { "east-devon": "/photos/coast-lift.jpg", "west-dorset": "/photos/coast-press.jpg", "south-somerset": "/photos/kit-garden.jpg", exeter: "/photos/coast-lift.jpg" };
const county = { "east-devon": "Devon", "west-dorset": "Dorset", "south-somerset": "Somerset" };

const crumb = (label, href) => ({ label, href });
const mi = (d) => (d < 1 ? "<1" : String(Math.round(d)));

/* ------------------------------------------------------------ /areas */

const find = (slug) => places.find((p) => p.slug === slug);
const stage = [
  ["axminster", "Axminster", "/photos/client-window.jpg"],
  ["honiton", "Honiton", "/photos/client-garden-floor.jpg"],
  ["sidmouth", "Sidmouth", "/photos/coast-bands.jpg"],
  ["lyme-regis", "Lyme Regis", "/photos/coast-press.jpg"],
];
const counties = [
  ["east-devon", "Coast", "/photos/coast-bands.jpg"],
  ["west-dorset", "Vale", "/images/kettlebell-beach.jpg"],
  ["south-somerset", "Market town", "/photos/partner-medball.jpg"],
];

export const areasPageDefaults = {
  home: "Home",
  // cms-fixed-list: the breadcrumb trail follows the page's address (its words are editable)
  crumbs: [crumb("Areas", "/areas")],
  kicker: "Areas covered",
  title1: "Home personal trainer",
  title2: "across East Devon",
  title3: "and beyond.",
  lead: "I travel around 45 minutes' drive across East Devon, West Dorset and Somerset. Further away? I can coach you online.",
  cta: CTA,
  findTown: "Find my town",
  // The towns the hero dial turns through (each place's position comes from lib/areas.js by its slug).
  shows: stage.map(([slug, name, image], k) => {
    const d = Math.round(miles(HUB, find(slug)));
    return { slug, name, rail: k ? `About ${d} miles` : "Home base", cap: d ? `About ${d} miles from base` : "Home base", image, imageAlt: "" };
  }),
  mapKicker: "The map",
  mapTitle: "The main towns within ",
  mapTitleEm: "45 minutes",
  mapTitleEnd: " of Axminster.",
  mapSub: "Tell us where you live. You'll have your answer in seconds.",
  countiesKicker: "Three counties",
  countiesTitle: "Coast, vale and ",
  countiesTitleEm: "market town.",
  // cms-fixed-list: one panel per county page (its map is drawn from that county's places)
  counties: counties.map(([id, word, image]) => {
    const name = regions[id].name;
    const count = places.filter((p) => p.region === id && major.includes(p.slug)).length;
    return { id, word, name, intro: regions[id].intro, explore: `Explore ${name}`, count: String(count), countText: ` places in ${name}`, image, imageAlt: "" };
  }),
  countiesCta: "See your town on the list? Book a free consultation.",
  rulerKicker: "How far is it?",
  rulerTitle: "Measure it ",
  rulerTitleEm: "from base.",
  rulerAsk: "Pick your town",
  rulerMiles: " miles",
  rulerFrom: "from Axminster to ",
  rulerHome: "Axminster",
  rulerCovers: "Home training covers ",
  rulerSee: "See ",
  rulerFine: "Approximate straight-line distances.",
  rulerCta: "Within 45 minutes of Axminster? I come to you.",
  onlineKicker: "Beyond the map",
  onlineTitle: "Can't see where ",
  onlineTitleEm: "you live?",
  onlineText: "Ask anyway. If I can't travel to you, I can give you a personal plan online and check in with you regularly.",
  onlineLink: "How it works",
  onlineHref: "/online-personal-training",
};

/* ------------------------------------------------------------ a town */

export function townCopy(slug) {
  const town = towns[slug];
  if (!town) return {};
  const { name } = town;
  const place = find(slug);
  const region = regions[place.region];
  const path = areaPath(slug);
  return {
    home: "Home",
    // cms-fixed-list: the breadcrumb trail follows the page's address (its words are editable)
    crumbs: [crumb("Areas", "/areas"), ...(region ? [crumb(region.name, areaPath(place.region))] : []), crumb(name, path)],
    kicker: `${region?.name ?? "Devon"} · Mobile personal training`,
    title: "Home personal trainer in ",
    titleEm: `${name}.`,
    lead: town.angle,
    cta: CTA,
    facts: [
      { num: String(neighbourTowns(slug, 4).length), unit: " nearby towns", text: "also covered close by" },
      { num: mi(miles(HUB, place)), unit: " mi", text: "from the Axminster base" },
      { num: "23", unit: " yrs", text: "coaching experience" },
    ],
    filmCap: `At home in ${name}`,
    localKicker: "Local coaching",
    localTitle: "Coaching that comes ",
    localTitleEm: `to ${name}.`,
    local: town.local,
    photo: shots[slug] ?? photoFor[place.region] ?? "/photos/coast-lift.jpg",
    photoAlt: "",
    photoCap: "Your own space",
    localCta: `Train at home in ${name}. Book a free consultation.`,
    howSub: `From first hello to the first rep in ${name}.`,
    howArrive: `Sessions come to you in ${name}. You just need a little clear floor.`,
    howDoor: `At your door in ${name}`,
    bookKicker: `Training in and around ${name}`,
    bookPlan: `Your plan in ${name}`,
    bookCome: `I come to you in ${name}`,
    faqs: [
      { q: `Who is a home personal trainer near ${name}?`, a: `I am a mobile personal trainer based in Axminster with 23 years' coaching experience, including 10 in Dubai. I bring all equipment to homes in ${name} and nearby, for one-to-one, partner and small group sessions. A free 15-minute call is the first step.` },
      { q: `Do you offer home personal training in ${name}?`, a: `Yes. I travel from Axminster and bring the equipment. ${town.local}` },
      { q: `Do I need any equipment in ${name}?`, a: "No. Everything needed for the session comes with me. You just need a little clear space." },
      { q: "What if the times or travel don't work?", a: "The same coaching is available online, or as a mix of the two where practical." },
    ],
  };
}

/* ------------------------------------------------------------ a county */

export function regionCopy(slug) {
  const region = regions[slug];
  if (!region) return {};
  const { name } = region;
  const townCount = places.filter((p) => p.region === slug && towns[p.slug]).length;
  return {
    home: "Home",
    // cms-fixed-list: the breadcrumb trail follows the page's address (its words are editable)
    crumbs: [crumb("Areas", "/areas"), crumb(name, areaPath(slug))],
    kicker: `${county[slug] ?? "Devon"} · Mobile personal training`,
    title: "Home personal trainer in ",
    titleEm: `${name}.`,
    lead: region.intro,
    cta: CTA,
    facts: [
      { num: String(townCount), unit: " towns", text: "each with its own page" },
      { num: "45", unit: " min", text: "drive from Axminster" },
      { num: "23", unit: " yrs", text: "coaching experience" },
    ],
    mapTowns: "Towns",
    mapVillages: "Villages",
    mapBase: "Axminster base",
    howSub: `From first hello to the first rep in ${name}.`,
    howArrive: `Sessions come to you in ${name}. You just need a little clear floor.`,
    howDoor: `At your door in ${name}`,
    bookKicker: `Training in and around ${name}`,
    bookPlan: `Your plan in ${name}`,
    bookCome: `I come to you in ${name}`,
    photo: photoFor[slug] ?? "/photos/coast-lift.jpg",
    photoAlt: "",
    faqs: [
      { q: `Is there a home personal trainer who comes to me in ${name}?`, a: `Yes. I am a mobile personal trainer based in Axminster with 23 years' coaching experience, including 10 in Dubai. I bring all equipment to homes across ${name}, so there is no gym to travel to.` },
      { q: `Which towns and villages in ${name} do you cover?`, a: "Every town and village listed on this page has its own page, and the list is a guide rather than a limit. If you are nearby, just ask." },
      { q: "Do I need any equipment at home?", a: "No. Everything needed for the session comes with me. You just need a little clear space, indoors or in the garden." },
      { q: "What if the times or travel don't work?", a: "The same coaching is available online, or as a mix of the two where practical." },
    ],
  };
}

/* ------------------------------------------------------------ a village (its address 301s to its town) */

export function villageCopy(slug) {
  const place = find(slug);
  if (!place || towns[slug] || regions[slug]) return {};
  const { name } = place;
  const hub = hubFor(place);
  const region = regions[place.region];
  const siblings = villagesNear(hub.slug).filter((v) => v.slug !== slug);
  const fromHub = miles(hub, place);
  return {
    home: "Home",
    // cms-fixed-list: the breadcrumb trail follows the page's address (its words are editable)
    crumbs: [crumb("Areas", "/areas"), ...(region ? [crumb(region.name, areaPath(place.region))] : []), crumb(hub.name, areaPath(hub.slug)), crumb(name, areaPath(slug))],
    kicker: `${region?.name ?? "Devon"} · Covered from ${hub.name}`,
    title: "Home personal trainer in ",
    titleEm: `${name}.`,
    lead: "Private, one-to-one coaching for the over-40s, brought to your door. No travelling, just steady progress.",
    cta: CTA,
    facts: [
      { num: fromHub < 1 ? "<1" : fromHub.toFixed(1), unit: " mi", text: `from ${hub.name}` },
      { num: mi(miles(HUB, place)), unit: " mi", text: "from Axminster base" },
      { num: "23", unit: " yrs", text: "coaching experience" },
    ],
    mapCap: "Tap a village to open its page. Positions are approximate.",
    glanceKicker: "At a glance",
    glanceTitle: "Coaching that",
    glanceTitle2: "comes ",
    glanceTitleEm: `to ${name}.`,
    glanceFacts: [
      { t: `Covered from ${hub.name}`, s: `${siblings.length + 1} villages on this round.` },
      { t: "Sessions at your home", s: "Indoors, in the garden or on the drive." },
      { t: "I bring everything", s: "All equipment supplied. 45 focused minutes." },
    ],
    glanceCta: `Book a free consultation in ${name}`,
    glanceNote: "Free · 15 minutes · no obligation",
    shotHub: hub.name,
    shotHome: "At home",
    shotKit: "All the kit",
    alsoAround: `Also around ${hub.name}`,
    howSub: `From first hello to the first rep in ${name}.`,
    howArrive: `Sessions come to you in ${name}. You just need a little clear floor.`,
    howLeaves: `Leaves ${hub.name}`,
    howDoor: `At your door in ${name}`,
    bookKicker: `Training in and around ${name}`,
    bookLead: `${name} sits close to ${hub.name}, so I can bring a fully equipped session to your home or garden. Strength, balance, mobility or confidence: everything is planned around you, in your own space.`,
    bookPlan: `Your plan in ${name}`,
    bookCome: `I come to you in ${name}`,
    photo: photoFor[place.region] ?? "/photos/coast-lift.jpg",
    photoAlt: "",
    faqs: [
      { q: `Is there a home personal trainer who comes to ${name}?`, a: `Yes. I am a mobile personal trainer with 23 years' coaching experience, including 10 in Dubai. I cover ${name} from ${hub.name} and bring all the equipment to your home.` },
      { q: `Do I need any equipment at home in ${name}?`, a: "No. Everything needed for the session comes with me. You just need a little clear space, indoors or in the garden." },
      { q: "How long is a session and what does it cost?", a: "Sessions are focused 45-minute one-to-one visits, with partner and small-group options. Prices are on the private coaching programmes page, and the first conversation is free." },
      { q: "What if the travel or times don't work?", a: "The same coaching is available online, or as a mix of the two where practical. Just ask." },
    ],
  };
}

// The breadcrumb trail as lib/schema.js breadcrumbSchema() wants it.
export const crumbPairs = (content) => (content.crumbs || []).map((c) => [c.label, c.href]);
