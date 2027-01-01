import { heroDefaults } from "@/components/sections";
import { CTA } from "@/lib/cta";
import { faqs } from "@/lib/content";

/* /faqs: block "faqs-page". Server-safe (the page builds its FAQPage JSON-LD from the published block, so the
   structured data always says what the page says). lib/content.js is the seed. */
export const FAQS_PAGE = "faqs-page";

const groupNames = [...new Set(faqs.map((f) => f.group))];

export const faqsDefaults = {
  ...heroDefaults,
  cta: "Ask a question",
  // cms-fixed-list: the breadcrumb trail follows the page's address (its words are editable)
  crumbs: [{ label: "FAQs", href: "/faqs" }],
  eyebrow: "Questions",
  title: "Good questions, straight answers.",
  lead: "If yours isn't here, just ask me. A message is enough.",
  chapter: "Common questions",
  askCta: "Still unsure? Talk it through on a free 15-minute call.",
  askLabel: CTA,
  groups: groupNames.map((name) => ({ name, items: faqs.filter((f) => f.group === name).map(({ q, a }) => ({ q, a })) })),
};
