import "server-only";

import { getBlogPosts, getContentPages } from "@/lib/cms";
import { articleFromPost, onlineFromEntry } from "@/lib/collections";
import { articles as seedArticles, onlineServices } from "@/lib/content";
import { blogPhoto } from "@/lib/blogPhotos";

export { articleFromPost, articleToPost, onlineFromEntry, onlineToFields } from "@/lib/collections";

/* =========================================
   The site's collections as the pages read them (R13 cascade).
   - Online services: CMS collection "online" (ContentPage rows under
     online-personal-training/<slug>, their facts in `content`).
   - Articles: CMS collection "articles" (BlogPost rows).
   Every list derived from a set (index cards, related links, sitemap,
   generateStaticParams, JSON-LD) reads these, so creating, publishing,
   editing or deleting an entry refreshes all of them (tags cms:pages /
   cms:blog). While the CMS has no entries (first deploy, API down during a
   build) the seed data in lib/content.js is used, so no page goes empty.
========================================= */

export { ONLINE_PREFIX } from "@/lib/collections";
import { ONLINE_PREFIX } from "@/lib/collections";

export { STATIC_PATHS } from "@/lib/collections";

const SEED_ONLINE = Object.keys(onlineServices);

export async function getOnlineServices() {
  let pages = [];
  try {
    pages = await getContentPages();
  } catch {
    pages = [];
  }
  const entries = (pages || []).filter((p) => new RegExp(`^${ONLINE_PREFIX}/[^/]+$`).test(p.path || "") && p.status !== "draft");
  if (!entries.length) return SEED_ONLINE.map((slug) => onlineFromEntry(slug, onlineServices[slug].name, {}));
  return entries
    .map((p) => ({ ...onlineFromEntry(p.path.split("/")[1], p.title, p.content), cms: true, path: p.path }))
    .sort((a, b) => ((SEED_ONLINE.indexOf(a.slug) + 1 || 1e6) - (SEED_ONLINE.indexOf(b.slug) + 1 || 1e6)) || a.name.localeCompare(b.name));
}

export async function getOnlineService(slug) {
  return (await getOnlineServices()).find((s) => s.slug === slug) || null;
}

/* ---------------------------------------------------------------- articles */

export async function getArticles() {
  let posts = null;
  try {
    posts = await getBlogPosts();
  } catch {
    posts = null;
  }
  const published = (posts || []).filter((p) => p.status !== "draft");
  if (!published.length) return seedArticles.map((a) => ({ ...a, image: blogPhoto(a.slug), bodyMode: "legacy" }));
  // The seeded articles keep their original order; articles written later follow, newest first.
  const order = seedArticles.map((x) => x.slug);
  const rank = (slug) => (order.indexOf(slug) + 1) || 1e6;
  return published.map(articleFromPost).sort((x, y) => rank(x.slug) - rank(y.slug) || String(y.date || "").localeCompare(String(x.date || "")));
}

export async function getArticle(slug) {
  return (await getArticles()).find((a) => a.slug === slug) || null;
}
