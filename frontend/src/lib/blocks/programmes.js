import { CTA } from "@/lib/cta";
import { money, pricing, programmes } from "@/lib/content";

/* The coaching programmes and their prices: ONE CMS block, "programmes" (R26: the owner's own prices, one source).
   Edited in place by the programme cards (components/programmes/Included.jsx, on / and /packages); the home hero's
   price cards and the packages page read the same published block with useSharedBlock().
   lib/content.js stays as the seed (the defaults below). Prices are display strings ("£1,320"): what the visitor
   reads is exactly what the owner typed. `months` stays a number (the structured data's billing duration).
   Server-safe: app/packages/page.js builds its OfferCatalog JSON-LD from the published block. */
export const PROGRAMMES = "programmes";

// The plan cards' photographs, one per programme, in order.
const photos = [
  ["/media/bands.jpg", "Nick setting up for a coaching session by the sea"],
  ["/media/bandpull.jpg", "Nick coaching strength training by the sea"],
  ["/media/kettlebell.jpg", "Pressing a kettlebell overhead on the beach"],
];
const badges = ["", "Most popular", "Best value"];

export const programmesDefaults = {
  programmes: programmes.map((p, i) => ({
    name: p.name,
    num: String(p.num),
    term: p.term,
    months: p.months,
    label: p.label,
    line: p.line,
    points: [...p.points],
    // Read after "Best if", so it is stored as shown: starting in lower case.
    for: p.for.charAt(0).toLowerCase() + p.for.slice(1),
    image: photos[i][0],
    imageAlt: photos[i][1],
    monthsUnit: p.months === 1 ? "month" : "months",
    priceUnit: p.months === 1 ? "for 1 month" : "per month",
    badge: badges[i],
  })),
  modes: Object.entries(pricing).map(([id, m]) => ({
    id,
    label: m.label,
    sub: m.sub,
    // cms-fixed-list: one price per programme, in the programmes' order
    plans: m.plans.map((pl) => ({ monthly: money(pl.monthly), total: money(pl.total), save: pl.save ? money(pl.save) : "" })),
  })),
  stepWord: "Step",
  totalWord: "total",
  saveWord: "save",
  singleText: "A single month, to see how it feels",
  bestIf: "Best if",
  cta: CTA,
  allTitle: "Every programme includes",
  everyone: ["45-minute private sessions at your home", "All equipment supplied", "A plan built around you"],
  note: "Get in touch and I'll talk you through the right plan, with no obligation.",
};

// "£1,320" -> 1320 (structured data needs numbers).
export const amount = (text) => Number(String(text || "").replace(/[^\d.]/g, "")) || 0;
