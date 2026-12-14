import { regions, towns } from "@/lib/areas";
import { articles, onlineServices, services } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap() {
  const paths = [
    "/", "/about-nick", "/private-personal-training", "/online-personal-training", "/coaching-programmes",
    "/areas", "/client-stories", "/faqs", "/contact", "/book", "/blog", "/privacy",
    ...Object.keys(services).map((s) => `/${s}`),
    ...Object.keys(onlineServices).map((s) => `/online-personal-training/${s}`),
    ...[...Object.keys(regions), ...Object.keys(towns)].map((s) => `/areas/${s}`),
    ...articles.map((a) => `/blog/${a.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p === "/" ? "" : p}` }));
}
