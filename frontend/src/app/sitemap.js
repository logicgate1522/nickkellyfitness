import { regions, towns, areaPath } from "@/lib/areas";
import { getContentPages, getPageSeoList, getSiteSettings } from "@/lib/cms";
import { services } from "@/lib/content";
import { site } from "@/lib/site";
import { getArticles, getOnlineServices, ONLINE_PREFIX, STATIC_PATHS } from "@/lib/siteIndex";


// Built from the static routes, the services and areas lists, the CMS's published online services and articles,
// and any one-off CMS page; a page whose SEO says noindex or sitemap.include: false is left out (P6, R21).
export default async function sitemap() {
  const [settings, seoList, online, articles, pages] = await Promise.all([getSiteSettings(), getPageSeoList(), getOnlineServices(), getArticles(), getContentPages()]);
  const base = String(settings.seoDefaults?.siteUrl || site.url).replace(/\/+$/, "");
  const excluded = new Set(
    (seoList || [])
      .filter((row) => row?.data?.robots?.index === false || row?.data?.sitemap?.include === false)
      .map((row) => `/${String(row.path || "").replace(/^\/+|\/+$/g, "")}`.replace(/^\/home$/, "/")),
  );
  const collectionPrefixes = [`${ONLINE_PREFIX}/`, "blog/"];
  const oneOff = (pages || [])
    .filter((p) => p.status !== "draft" && p.body_mode === "dynamic" && !collectionPrefixes.some((prefix) => String(p.path).startsWith(prefix)))
    .map((p) => `/${p.path}`);
  const paths = [
    ...STATIC_PATHS,
    ...Object.keys(services).map((s) => `/${s}`),
    ...online.map((s) => `/${ONLINE_PREFIX}/${s.slug}`),
    ...[...Object.keys(regions), ...Object.keys(towns)].map((s) => areaPath(s)),
    ...articles.map((a) => `/blog/${a.slug}`),
    ...oneOff,
  ];
  // Only articles carry a real date; inventing one for other pages would mislead search engines.
  const dates = new Map(articles.filter((a) => a.date).map((a) => [`/blog/${a.slug}`, a.date]));
  return [...new Set(paths)]
    .filter((p) => !excluded.has(p))
    .map((p) => ({ url: `${base}${p === "/" ? "" : p}`, ...(dates.has(p) && { lastModified: dates.get(p) }) }));
}
