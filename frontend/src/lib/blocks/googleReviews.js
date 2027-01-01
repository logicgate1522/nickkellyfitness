import { CTA } from "@/lib/cta";
import { reviews } from "@/lib/reviews";
import { site } from "@/lib/site";

/* Every written Google review, word for word: ONE CMS block, "google-reviews" (shared: true; R26 — quoted as
   published, one source). Edited in place where the reviews are shown (/client-stories, components/stories/Reviews);
   anything else that quotes them reads the published block with useSharedBlock(GOOGLE_REVIEWS, googleReviewsDefaults).
   lib/reviews.js and the rating/count in lib/site.js are the seed. Server-safe (no "use client"). */
export const GOOGLE_REVIEWS = "google-reviews";

export const googleReviewsDefaults = {
  rating: site.google.rating,
  count: String(site.google.count),
  countWord: "five-star",
  title: "reviews on",
  titleEm: "Google.",
  // cms-fixed-list: each filter matches a fixed set of words in the reviews (components/stories/Reviews.jsx); the labels are editable
  topics: ["All reviews", "Confidence", "Results", "Knowledge", "Home & kit"],
  link: "See them on Google",
  href: site.google.url,
  readFull: "Read the full review",
  source: "Google review",
  countOf: "of",
  countTail: "written reviews",
  ctaText: "Want results like these? Book a free consultation.",
  cta: CTA,
  reviews: reviews.map(([name, when, text]) => ({ name, when, text })),
};
