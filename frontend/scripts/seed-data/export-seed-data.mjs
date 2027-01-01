#!/usr/bin/env node
/* =========================================================================
   Writes scripts/seed-data/cms-seed-data.json: everything the CMS seed (P7, scripts/seed-cms.mjs) needs to fill
   a fresh CMS with this site's content, taken from the site's own code (the original wording, R9):
     settings   organization, contact (ONLY the channels published today), seoDefaults, collections (§6.3),
                sitemap.extraPaths, schema type — values marked "owner" in `confirm` must be confirmed (R22)
     entries    the "online" collection: one ContentPage per online service (fields + its long-form section,
                stored hidden until the owner writes it)
     posts      the "articles" collection: the 13 articles as legacy BlogPosts (category from the site's own list)
     blocks     form definitions (home/form-enquiry/, home/form-callback/) — the backend validates submissions
                against them (R24)
   Every other block's defaults live in the components (useCms defaults): the seed does not need to write them.
   Re-run after the content in src/lib changes:   node scripts/seed-data/export-seed-data.mjs
========================================================================= */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { CALLBACK_BLOCK, callbackDefaults } from "../../src/lib/blocks/callback.js";
import { ENQUIRY_BLOCK, enquiryDefaults } from "../../src/lib/blocks/enquiry.js";
import { ARTICLE_CATEGORY_OPTIONS, articleToPost, COLLECTIONS, ONLINE_PREFIX, onlineToFields, STATIC_PATHS } from "../../src/lib/collections.js";
import { articles, onlineServices } from "../../src/lib/content.js";
import { site } from "../../src/lib/site.js";

const here = dirname(fileURLToPath(import.meta.url));
// The online services' long-form section (R28): written from what the site already says about each service.
const longform = JSON.parse(readFileSync(join(here, "online-longform.json"), "utf8"));

const online = Object.entries(onlineServices).map(([slug, s]) => ({
  slug,
  path: `${ONLINE_PREFIX}/${slug}`,
  title: s.name,
  fields: onlineToFields({ ...s, slug }),
  // The collection's one section: the long-form part under "How it works" (R28: ≥ 600 words per offering page),
  // with an inline link to the guide it relates to (R34).
  sections: [{ type: "rich_text", content: longform[slug] }],
}));

const data = {
  generatedBy: "scripts/seed-data/export-seed-data.mjs",
  confirm: {
    "settings.contact": "owner: which channels are public (today the site shows the email only; no phone)",
    "settings.seoDefaults.siteUrl": "owner: the canonical domain (.com and .co.uk are both built)",
    "settings.forms.notifyEmail": "owner: the lead-notification address (not written here: never invented, R22/R24)",
    "posts[].content.category": "P7: confirm the category list against what the articles and offerings cover (R28)",
  },
  settings: {
    organization: {
      name: site.name,
      description: site.description,
      logo: "/brand/logo-icon-light.png",
      sameAs: [site.instagram, site.facebook, site.linkedin],
    },
    contact: { email: site.email, ...(site.phone ? { phone: site.phone } : {}) },
    seoDefaults: {
      siteUrl: site.url,
      titleTemplate: `%s | ${site.name}`,
      defaultTitle: "Home Personal Trainer in Axminster & East Devon",
      defaultDescription: site.description,
      defaultOgImage: "/brand/og.png",
      defaultOgImageAlt: `${site.name}: Fitness, Mindset, Wellbeing`,
      twitterCard: "summary_large_image",
      themeColor: "#ffffff",
      locale: "en_GB",
      robots: { index: true, follow: true },
    },
    schema: { organizationType: "ProfessionalService", enabled: true },
    // Injected into every AI prompt (R5): the site's own voice, taken from its copy.
    ai: {
      brandVoice: "Warm, calm and encouraging plain British English, written by Nick in the first person (\"I come to you\"). Honest and practical, never pushy: no hype, no guarantees.",
      audience: "Adults over 40 around Axminster, East Devon, West Dorset and Somerset who want private coaching at home, including people returning to exercise; anyone elsewhere online.",
      location: "Axminster, East Devon, UK, covering about 45 minutes' drive: East Devon (including Exeter), West Dorset and Somerset",
      pageKinds: { blog: "Blog article", "online-personal-training": "Online coaching service page", areas: "Area page" },
      extraRules: [
        "Write as Nick, in the first person, in British English.",
        "The primary call to action is exactly \"Book a free consultation\" (a free 15-minute call, no obligation).",
        "Never add prices, ratings, review counts, years of experience, credentials or results that the site does not already state; results vary and are never guaranteed.",
        "For health conditions, advise speaking to a GP or physiotherapist first.",
      ],
    },
    collections: COLLECTIONS,
    sitemap: { extraPaths: STATIC_PATHS.map((p) => (p === "/" ? "/" : p.replace(/^\//, ""))) },
  },
  categories: ARTICLE_CATEGORY_OPTIONS,
  entries: { online },
  posts: articles.map(articleToPost),
  blocks: { [ENQUIRY_BLOCK]: enquiryDefaults, [CALLBACK_BLOCK]: callbackDefaults },
};

writeFileSync(join(here, "cms-seed-data.json"), `${JSON.stringify(data, null, 2)}\n`);
console.log(`cms-seed-data.json: ${online.length} online services, ${data.posts.length} articles, ${Object.keys(data.blocks).length} form definitions`);
