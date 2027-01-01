import { blogPhoto } from "@/lib/blogPhotos";
import { CTA } from "@/lib/cta";

/* One article page (/blog/<slug>): ONE block per article, "article-<slug>", whose defaults are built here from the
   plain article (lib/content.js articles[i]) and its long-form entry (lib/longform), the seed (R9). Server-safe:
   the route builds its Article JSON-LD from the published block, and a CMS blog post can be passed through the
   same function (same shape) to render in this design. */
export const articleBlock = (slug) => `article-${slug}`;

// Which coaching each article supports (R34: every article links the offering it supports, with its name as the
// anchor; one anchor text per page).
const HOME = ["Home personal training", "/home-personal-training"];
const CONSULT = ["Online consultations", "/online-personal-training/online-consultations"];
const PROGRAMMES = ["Personalised online programmes", "/online-personal-training/online-programmes"];
const SUPPORTS = {
  "balance-exercises-for-older-adults": [["Healthy ageing coaching", "/healthy-ageing"], PROGRAMMES],
  "best-exercise-for-over-60s": [["Personal training over 50", "/personal-training-over-50"], PROGRAMMES],
  "fitness-after-50": [["Strength and mobility coaching", "/strength-and-mobility"], PROGRAMMES],
  "no-gym-membership-needed": [HOME, CONSULT],
  "how-to-choose-a-personal-trainer": [HOME, CONSULT],
  "getting-back-into-exercise-after-years-away": [["Personal training over 40", "/personal-training-over-40"], PROGRAMMES],
  "personal-trainer-east-devon-what-to-expect": [HOME, CONSULT],
  "building-consistency-when-motivation-disappears": [["Weight management support", "/weight-management-support"], PROGRAMMES],
  "effective-training-without-a-home-gym": [["Outdoor personal training", "/outdoor-personal-training"], PROGRAMMES],
  "couples-and-partner-personal-training-at-home": [["Partner training", "/partner-training"], CONSULT],
  "balance-and-mobility-for-over-50s": [["Healthy ageing coaching", "/healthy-ageing"], PROGRAMMES],
  "from-scotland-to-dubai-to-devon": [["Private personal training at home", "/private-personal-training"], CONSULT],
  "what-happens-on-a-free-fitness-consultation": [CONSULT, HOME],
  default: [HOME, CONSULT],
};

// Heading ids and anchors follow the heading text.
export const anchor = (h) => String(h || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// The words every article shares (the draft preview of a CMS post uses the same ones).
export const ARTICLE_TEXT = {
  crumbHome: "Home",
  crumbBlog: "Blog",
  startLabel: "Start reading",
  cta: CTA,
  byline: "By Nick Kelly, YMCA Level 3 Personal Trainer",
  updatedLabel: "Updated",
  answerTitle: "The short answer",
  takeLabel: "Key takeaway",
  asideTitle: "Want this built around you?",
  asideText: "Book a free, no-obligation 15-minute conversation with I about your goals.",
  chapterCta: "Want help applying this? Book a free consultation with me.",
  lastChapterCta: "Ready to put this into practice? Book a free consultation.",
  note: "General information, not medical advice. Check with your GP before starting if you have a health condition.",
  railTitle: "In this article",
  railAsk: "Questions about your own training?",
  sideImage: "/images/kettlebell-beach.jpg",
  sideImageAlt: "Nick Kelly lifting a kettlebell on the beach",
  sideKicker: "Free 15-minute call",
  sideTitle: "Train at home, with",
  sideTitleEm: "me.",
  sidePoints: ["One-to-one, at your door", "All equipment supplied", "23 years' coaching experience"],
  nextKicker: "Keep going",
  nextTitle: "Read",
  nextTitleEm: "next.",
  nextRead: "Read the article",
  nextCta: "Ready to get started? Book a free consultation.",
};

const POOL = ["/photos/coast-bands.jpg", "/photos/kit-garden.jpg", "/photos/client-mobility.jpg", "/photos/kit-coast.jpg", "/photos/partner-plank.jpg", "/photos/client-garden-floor.jpg", "/photos/client-overhead.jpg", "/photos/coast-press.jpg", "/photos/kit-garden.jpg", "/photos/client-window.jpg", "/photos/group-lunges.jpg", "/photos/client-bosu.jpg", "/photos/coast-rack.jpg", "/photos/client-pushup-home.jpg"];

// What an article's card shows (the /blog library, "Read next"): the article block's own title, summary, topic,
// reading time and picture, so a card always says what the article says.
export const articleCard = (a) => ({
  heroImage: blogPhoto(a.slug),
  heroImageAlt: "",
  category: a.category,
  readTime: `${a.minutes} min read`,
  title: a.title,
  lead: a.description,
});

const longDate = (iso) => (iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "");

export function articleCopy(a, long) {
  const off = [...a.slug].reduce((n, ch) => n + ch.charCodeAt(0), 0) % POOL.length;
  const pick = (k) => POOL[(off + k) % POOL.length];
  // the pictures the page used to pick from the pool are now each chapter's own (replaceable) images
  const chapters = long
    ? long.chapters.map((c, i) => ({
        h: c.h,
        image: c.img ?? pick(i * 3),
        imageAlt: c.alt ?? c.h ?? "",
        caption: c.caption || "",
        stand: c.stand || "",
        paras: [...c.paras],
        quote: c.quote || "",
        points: (c.points || []).map(([lead, text]) => ({ lead, text })),
        pair: (c.pair ?? [[pick(i * 3 + 1), null], [pick(i * 3 + 2), null]]).map(([image, caption]) => ({ image, imageAlt: "", caption: caption || "" })),
        take: c.take || "",
      }))
    : a.sections.map(([h, p], i) => ({ h, image: POOL[i % POOL.length], imageAlt: "", caption: "", stand: "", paras: [p], quote: "", points: [], pair: [], take: "" }));
  const words = chapters.reduce((n, c) => n + c.paras.join(" ").split(/\s+/).length, 0);
  const minutes = long ? Math.max(a.minutes, Math.round(words / 220)) : a.minutes;
  const date = a.date || "";
  return {
    ...ARTICLE_TEXT,
    sidePoints: [...ARTICLE_TEXT.sidePoints],
    ...articleCard(a),
    authorPhoto: "/images/nick-real.jpg",
    date: longDate(date),
    dateIso: date,
    answer: a.answer || "",
    standfirst: long?.standfirst || "",
    facts: [
      { value: String(chapters.length), label: "chapters" },
      { value: String(minutes), label: "minute read" },
      { value: words.toLocaleString("en-GB"), label: "words" },
      { value: a.category, label: "topic" },
    ],
    chapters,
    compareTitle: "Gym membership or",
    compareTitleEm: "coaching at home?",
    compareColA: "Gym membership",
    compareColB: "At home with me",
    compare: (long?.compare || []).map(([label, gym, home]) => ({ label, gym, home })),
    compareCta: "Want to see which suits you? Book a free consultation.",
    summary: Boolean(long),
    sumTitle: "The short",
    sumTitleEm: "version.",
    sumCta: "Want this tailored to you? Book a free consultation.",
    faqTitle: "Questions people",
    faqTitleEm: "ask.",
    faq: (long?.faq || []).map(([q, answer]) => ({ q, a: answer })),
    faqCta: "Still have a question? Ask me on a free call.",
    sourcesLabel: "Sources:",
    sources: (a.sources || []).map(([name, href]) => ({ name, href })),
    // R34: the coaching this article supports (in person, then online), linked in the article with its own name.
    coachingLabel: "Coaching for this:",
    coaching: (SUPPORTS[a.slug] || SUPPORTS.default).map(([label, href]) => ({ label, href })),
    authorImage: "/images/nick-real.jpg",
    authorImageAlt: "Nick Kelly",
    authorName: "Nick Kelly",
    authorBio: "I'm a YMCA Level 3 personal trainer, coaching over-40s at home. 23 years' coaching, 10 of them in Dubai.",
    authorLink: "More about me",
    authorHref: "/about-nick",
  };
}

// "Read next": the same topic first, then the rest (the cards show each article's own title and summary).
export function relatedTo(slug, list) {
  const self = list.find((x) => x.slug === slug);
  const others = list.filter((x) => x.slug !== slug);
  return [...others.filter((x) => x.category === self?.category), ...others.filter((x) => x.category !== self?.category)].slice(0, 3);
}
