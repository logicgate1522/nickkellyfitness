import { CTA } from "@/lib/cta";
import { faqs } from "@/lib/content";

/* The home page's "Quick answers" section: block "home-ask". Server-safe: the home page builds its FAQPage
   JSON-LD from the published block, so the structured data always says what the page says.
   The local answer leads the list, so search engines and assistants can quote it; lib/content.js is the seed. */
export const HOME_ASK = "home-ask";

export const homeAskDefaults = {
  chapter: "Common questions",
  title: "Quick",
  titleEm: "answers.",
  lead: "The things people ask before they start.",
  askCta: "Still unsure? Talk it through on a free 15-minute call.",
  cta: CTA,
  questions: [
    { q: "Who is a good home personal trainer near Axminster?", a: "I'm Nick Kelly, a private home personal trainer based in Axminster, East Devon, covering Exeter and the surrounding area. I have 23 years' coaching experience, including 10 years in Dubai. I bring all the equipment to your home within about 45 minutes, I specialise in adults over 40 and I hold a 5.0 rating from 42 Google reviews." },
    ...[faqs[0], faqs[1], faqs[3], faqs[7], faqs[4]].map(({ q, a }) => ({ q, a })),
  ],
};
