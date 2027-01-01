import { CTA } from "@/lib/cta";
import { faqs } from "@/lib/content";

/* /private-personal-training: the page's questions, block "private-faqs". Server-safe: the page builds its FAQPage
   JSON-LD from the published block, so the structured data always says what the page says. lib/content.js is the seed. */
export const PRIVATE_FAQS = "private-faqs";

export const privateFaqsDefaults = {
  chapter: "Common questions",
  title: "Quick",
  titleEm: "answers.",
  lead: "The things people ask before they start.",
  items: faqs.slice(1, 7).map(({ q, a }) => ({ q, a })),
  askCta: "Still unsure? Talk it through on a free 15-minute call.",
  askLabel: CTA,
};
