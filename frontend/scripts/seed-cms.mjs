#!/usr/bin/env node
/* =========================================================================
   Seeds the CMS with this site's own content (P7). Idempotent: without --force it fills only what is still
   missing (at any depth) and never overwrites an admin's edit; --force writes the seed values again.

     CMS_USER=<staff username or email> CMS_PASSWORD=… npm run cms:seed          (or: node scripts/seed-cms.mjs)
     … npm run cms:seed -- --force

   The API comes from NEXT_PUBLIC_API_URL (.env.local / .env, e.g. http://localhost:8040/cms). It writes:
     settings     organization, contact (ONLY the channels published today: the email), seoDefaults (siteUrl,
                  title template, locale, the default social image uploaded from public/brand/og.png), schema,
                  the AI voice (`ai`, R5), collections (§6.3, the blog's category list, R28), sitemap.extraPaths
     forms        the definitions the backend validates against (home/form-enquiry/, home/form-callback/)
     collections  the 3 online services (entries + their long-form section) and the 13 articles (legacy posts)
     seo          one record per page: title, a 120–160 character description and its own primary keyword (R21, R34)
     tracking     scripts/tracking-seed.mjs last (the approved plan, when scripts/tracking-seed.json exists)
   It never writes forms.notifyEmail, tracking IDs or any business detail the owner has not published (R22, R25).
   Data: scripts/seed-data/cms-seed-data.json (node scripts/seed-data/export-seed-data.mjs rebuilds it from src/lib)
   and scripts/seed-data/seo.json.
========================================================================= */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const force = process.argv.includes("--force");

for (const file of [".env.local", ".env"]) {
  const path = join(root, file);
  if (!existsSync(path)) continue;
  for (const line of readFileSync(path, "utf8").split("\n")) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
}

const ORIGIN = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8040/cms").replace(/\/+$/, "").replace(/\/api$/, "");
const API = `${ORIGIN}/api`;
const USER = process.env.CMS_USER || process.env.CMS_EMAIL;
const { CMS_PASSWORD } = process.env;
if (!USER || !CMS_PASSWORD) {
  console.error("Set CMS_USER (or CMS_EMAIL) and CMS_PASSWORD: a staff account of this CMS.");
  process.exit(1);
}

const data = JSON.parse(readFileSync(join(root, "scripts/seed-data/cms-seed-data.json"), "utf8"));
const seo = JSON.parse(readFileSync(join(root, "scripts/seed-data/seo.json"), "utf8"));

let token = "";
async function api(path, { method = "GET", body, form } = {}) {
  const headers = { ...(token ? { Authorization: `Token ${token}` } : {}), ...(body !== undefined ? { "Content-Type": "application/json" } : {}) };
  const res = await fetch(`${API}/${path}`, { method, headers, body: form ?? (body === undefined ? undefined : JSON.stringify(body)) });
  const text = await res.text();
  let json;
  try {
    json = text ? JSON.parse(text) : {};
  } catch {
    json = { detail: text.slice(0, 300) };
  }
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status}: ${JSON.stringify(json).slice(0, 400)}`);
  return json;
}
const list = (value) => (Array.isArray(value) ? value : value?.results || []);

const changes = [];
const changed = (what) => changes.push(what);

// What the seed would add: every key of `desired` that `current` lacks (at any depth). Arrays and scalars are
// values: an existing one is the admin's and is kept. With --force the desired value wins.
function missing(current, desired) {
  if (force) return desired;
  if (desired && typeof desired === "object" && !Array.isArray(desired)) {
    const cur = current && typeof current === "object" && !Array.isArray(current) ? current : {};
    const out = {};
    for (const [key, value] of Object.entries(desired)) {
      const blank = (v) => v === "" || v === null || v === undefined;
      if (!(key in cur) || (blank(cur[key]) && !blank(value))) out[key] = value;
      else if (value && typeof value === "object" && !Array.isArray(value)) {
        const inner = missing(cur[key], value);
        if (inner !== undefined && Object.keys(inner).length) out[key] = inner;
      }
    }
    return out;
  }
  return (current === undefined || current === "" || current === null) && desired !== "" && desired !== null ? desired : undefined;
}
const isEmpty = (value) => !value || (typeof value === "object" && !Object.keys(value).length);

/* ---------------------------------------------------------------- sign in */
{
  const res = await api("auth/login/", { method: "POST", body: { username: USER, email: USER, password: CMS_PASSWORD } });
  token = res.key || res.token;
  if (!token) throw new Error("Login returned no token.");
}

/* ---------------------------------------------------------------- default social image */
async function defaultOgImage(current) {
  if (current && !force) return current;
  const file = readFileSync(join(root, "public/brand/og.png"));
  const form = new FormData();
  form.append("image", new Blob([file], { type: "image/png" }), "og.png");
  form.append("category", "brand");
  form.append("alt_text", data.settings.seoDefaults.defaultOgImageAlt);
  const image = await api("images/", { method: "POST", form });
  if (!image.duplicate) changed("image: default social card uploaded");
  return image.image_url;
}

/* ---------------------------------------------------------------- settings */
{
  const current = await api("settings/site/");
  const desired = structuredClone(data.settings);
  desired.seoDefaults.defaultOgImage = await defaultOgImage(current.seoDefaults?.defaultOgImage);
  const patch = missing(current, desired);
  if (!isEmpty(patch)) {
    await api("settings/site/", { method: "PATCH", body: patch });
    changed(`settings: ${Object.keys(patch).join(", ")}`);
  }
}

/* ---------------------------------------------------------------- form definitions */
for (const [name, definition] of Object.entries(data.blocks)) {
  const current = await api(`home/${name}/`);
  const patch = missing(current, definition);
  if (isEmpty(patch)) continue;
  await api(`home/${name}/`, { method: isEmpty(current) ? "PUT" : "PATCH", body: isEmpty(current) ? definition : patch });
  changed(`form definition: ${name}`);
}

/* ---------------------------------------------------------------- online services (collection "online") */
{
  const entries = list(await api("collections/online/entries/"));
  for (const entry of data.entries.online) {
    const existing = entries.find((e) => e.slug === entry.slug);
    if (!existing) {
      await api("collections/online/entries/", { method: "POST", body: { title: entry.title, slug: entry.slug, fields: entry.fields } });
      changed(`online entry: ${entry.slug}`);
    } else {
      const fields = missing(existing.fields || {}, entry.fields);
      if (!isEmpty(fields)) {
        await api(`collections/online/entries/${entry.slug}/`, { method: "PATCH", body: { fields: { ...(existing.fields || {}), ...fields } } });
        changed(`online entry fields: ${entry.slug}`);
      }
    }
    // Its long-form section: written for a new entry (the template's placeholder) or with --force, never over an edit.
    if (!existing || force) {
      const sections = list(await api(`content/${entry.path}/sections/`)).sort((a, b) => a.order - b.order);
      const section = sections.find((x) => x.section_type === entry.sections[0].type);
      if (section) {
        await api(`content/${entry.path}/sections/${section.id}/`, { method: "PATCH", body: { content: { ...entry.sections[0].content } } });
        changed(`online section: ${entry.slug}`);
      }
    }
    if (!existing || (force && existing.status !== "published")) {
      await api(`collections/online/entries/${entry.slug}/`, { method: "PATCH", body: { status: "published" } });
    }
  }
}

/* ---------------------------------------------------------------- articles (collection "articles") */
{
  const posts = list(await api("blog/?page_size=200"));
  for (const post of data.posts) {
    const existing = posts.find((p) => p.slug === post.slug);
    if (!existing) {
      await api("blog/", { method: "POST", body: post });
      changed(`article: ${post.slug}`);
      continue;
    }
    const content = missing(existing.content || {}, post.content);
    const top = missing({ excerpt: existing.excerpt, author: existing.author }, { excerpt: post.excerpt, author: post.author });
    if (!isEmpty(content) || !isEmpty(top)) {
      await api(`blog/${post.slug}/`, { method: "PATCH", body: { ...top, ...(isEmpty(content) ? {} : { content: { ...(existing.content || {}), ...content } }) } });
      changed(`article: ${post.slug} (filled)`);
    }
  }
}

/* ---------------------------------------------------------------- per-page SEO */
for (const [key, desired] of Object.entries(seo)) {
  let current = {};
  try {
    current = await api(`seo/${key}/`);
  } catch {
    current = {};
  }
  const patch = missing(current, desired);
  if (isEmpty(patch)) continue;
  await api(`seo/${key}/`, { method: "PATCH", body: patch }); // deep-merged by the backend
  changed(`seo: ${key}`);
}

/* ---------------------------------------------------------------- the tracking plan, last */
console.log(changes.length ? `seed-cms: ${changes.length} change(s)\n  ${changes.join("\n  ")}` : "seed-cms: 0 changes — the CMS already has everything (nothing was overwritten)");
if (existsSync(join(root, "scripts/tracking-seed.json"))) {
  const run = spawnSync(process.execPath, [join(root, "scripts/tracking-seed.mjs"), ...(force ? ["--force"] : [])], { stdio: "inherit", env: { ...process.env, CMS_EMAIL: USER } });
  if (run.status) process.exit(run.status);
} else {
  console.log("tracking-seed: scripts/tracking-seed.json not exported yet (manage.py tracking_export) — skipped");
}
