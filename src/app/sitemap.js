import { places, regions, towns, areaPath } from "@/lib/areas";
import { articles, onlineServices, services } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap() {
  const paths = [
    "/", "/about-nick", "/private-personal-training", "/online-personal-training", "/packages",
    "/areas", "/client-stories", "/faqs", "/contact", "/book", "/blog", "/privacy", "/equipment", "/terms", "/cookies",
    ...Object.keys(services).map((s) => `/${s}`),
    ...Object.keys(onlineServices).map((s) => `/online-personal-training/${s}`),
    ...[...Object.keys(regions), ...Object.keys(towns), ...places.filter((p) => !towns[p.slug]).map((p) => p.slug)].map((s) => areaPath(s)),
    ...articles.map((a) => `/blog/${a.slug}`),
  ];
  // Only articles carry a real date; inventing one for other pages would mislead search engines.
  const dates = new Map(articles.filter((a) => a.date).map((a) => [`/blog/${a.slug}`, a.date]));
  return paths.map((p) => ({ url: `${site.url}${p === "/" ? "" : p}`, ...(dates.has(p) && { lastModified: dates.get(p) }) }));
}
