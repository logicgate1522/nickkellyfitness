import { blogPhoto } from "./blogPhotos.js";
import { articles as seedArticles, onlineServices } from "./content.js";

/* =========================================
   The site's CMS collections (R13): their configuration (seeded into
   SiteSettings.collections, §6.3) and the pure mapping between an entry's
   stored fields and what the pages render. No server or browser APIs and
   relative imports only, so the seed script (Node) can import it too.
========================================= */

export const ONLINE_PREFIX = "online-personal-training";

// The static routes the CMS doesn't own (the sitemap's first part; also SiteSettings.sitemap.extraPaths in the seed,
// so the backend's sitemap report covers them).
export const STATIC_PATHS = [
  "/", "/about-nick", "/private-personal-training", "/online-personal-training", "/packages",
  "/areas", "/client-stories", "/faqs", "/contact", "/book", "/blog", "/privacy", "/equipment", "/terms", "/cookies",
];

// The blog's category list (R28): the topics the 13 existing articles are filed under, and the one list the
// article editor offers. P7 confirms it against what the articles and offerings cover.
export const ARTICLE_CATEGORY_OPTIONS = ["Healthy ageing", "Training advice", "Choosing a coach", "Mindset & wellbeing", "Private training", "My story"];

export const COLLECTIONS = {
  // First content collection: the acceptance test creates, publishes, rewrites and deletes one entry in it.
  online: {
    label: "Online service",
    plural: "Online services",
    hostKind: "content",
    indexPath: ONLINE_PREFIX,
    pathPrefix: ONLINE_PREFIX,
    pageType: "service",
    // The entry page is the site's own template, drawn from the entry's fields below and its own copy block
    // (online-<slug>); the one CMS section is the long-form part under "How it works".
    sections: ["rich_text"],
    allowAdd: [],
    fields: {
      train: { label: "Booking type", options: ["online", "classes"] },
      upcoming: { label: "Coming soon (visitors register their interest)", options: ["no", "yes"] },
      h1: { label: "Headline (H1, names the service)" },
      lead: { label: "Intro", type: "textarea" },
      points: { label: "What's included (one per line)", type: "textarea" },
      how: { label: "How it works (one step per line)", type: "textarea" },
      seoTitle: { label: "Search title" },
      description: { label: "Search description (120–160 characters)", type: "textarea" },
    },
    listingNote: "Link a new online service from the \"What's available\" tree on /online-personal-training (its ways list: + Add). Its page, the other entries' \"More online coaching\" links and the sitemap pick it up automatically.",
  },
  articles: {
    label: "Article",
    plural: "Articles",
    hostKind: "blog",
    indexPath: "blog",
    pathPrefix: "blog",
    pageType: "article",
    sections: ["rich_text", "rich_text", "faq"],
    allowAdd: ["rich_text", "image_text", "faq", "cta"],
    fields: {
      excerpt: { label: "Excerpt", type: "textarea" },
      category: { label: "Category", options: ARTICLE_CATEGORY_OPTIONS },
      coverImage: { label: "Cover image", type: "image", category: "blog" },
    },
    listingNote: "New articles appear on /blog, in \"Read next\" and in the sitemap automatically.",
  },
};

// R29: an online service's H1 names it; the original line follows (lib/content.js keeps the line).
export const ONLINE_KEYWORD_H1 = { "online-consultations": "Online fitness consultations: a clear next step, by video." };

const lines = (value) => (Array.isArray(value) ? value : String(value || "").split("\n")).map((x) => String(x).trim()).filter(Boolean);
// A published entry (or a seed item) -> the facts the online-service template renders (lib/content.js shape).
export function onlineFromEntry(slug, title, fields = {}) {
  const seed = onlineServices[slug] || {};
  const f = fields || {};
  const upcoming = f.upcoming ? String(f.upcoming).toLowerCase() === "yes" : Boolean(seed.upcoming);
  return {
    ...seed,
    slug,
    name: String(title || seed.name || slug).trim(),
    train: f.train || seed.train || "online",
    ...(upcoming ? { upcoming: true } : { upcoming: undefined }),
    title: f.seoTitle || seed.title || title,
    description: f.description || seed.description || "",
    h1: f.h1 || ONLINE_KEYWORD_H1[slug] || seed.h1 || title,
    lead: f.lead || seed.lead || "",
    points: f.points ? lines(f.points) : seed.points || [],
    how: f.how ? lines(f.how) : seed.how || [],
  };
}

// The seed: facts -> entry fields (the inverse of onlineFromEntry). Used by the seed script (P7).
export function onlineToFields(s) {
  return {
    train: s.train || "online",
    upcoming: s.upcoming ? "yes" : "no",
    h1: ONLINE_KEYWORD_H1[s.slug] || s.h1,
    lead: s.lead,
    points: (s.points || []).join("\n"),
    how: (s.how || []).join("\n"),
    seoTitle: s.title,
    description: s.description,
  };
}

// The kit's BlogPost content -> the site's article shape (lib/content.js articles[i]).
export function articleFromPost(post) {
  const seed = seedArticles.find((a) => a.slug === post.slug) || {};
  const c = post.content || {};
  const kitSections = Array.isArray(c.sections) ? c.sections.map((s) => [s.heading || "", (Array.isArray(s.text) ? s.text : [s.text]).filter(Boolean).join("\n\n")]) : [];
  return {
    ...seed,
    slug: post.slug,
    title: post.title || seed.title,
    seoTitle: post.seo_title || seed.seoTitle,
    description: post.excerpt || seed.description || "",
    category: c.category || seed.category || "",
    minutes: Number(c.minutes || seed.minutes || String(c.readTime || "").match(/\d+/)?.[0] || 3),
    // A seeded article keeps exactly the date it had (some have none); an article written in the CMS shows its publish date.
    date: c.date || (seed.slug ? seed.date : (post.published_at || "").slice(0, 10) || undefined),
    answer: c.answer ?? seed.answer,
    sections: seed.sections || kitSections,
    sources: c.sources || seed.sources,
    image: c.coverImage || blogPhoto(post.slug),
    imageAlt: c.coverImageAlt || "",
    bodyMode: post.body_mode || "legacy",
    cms: true,
  };
}

// The seed: an article -> a legacy BlogPost (kit shape in content, plus this site's own facts). Used by P7.
export function articleToPost(a) {
  return {
    slug: a.slug,
    title: a.title,
    excerpt: a.description,
    author: "Nick Kelly",
    seo_title: a.seoTitle || "",
    status: "published",
    body_mode: "legacy",
    content: {
      category: a.category,
      minutes: a.minutes,
      readTime: `${a.minutes} min read`,
      date: a.date || "",
      answer: a.answer || "",
      coverImage: blogPhoto(a.slug),
      coverImageAlt: "",
      sources: a.sources || [],
      sections: (a.sections || []).map(([heading, text], i) => ({ id: `section-${i + 1}`, eyebrow: "", heading, text: [text] })),
    },
  };
}

