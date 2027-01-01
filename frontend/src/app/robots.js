import { getSiteSettings } from "@/lib/cms";
import { site } from "@/lib/site";

// From Settings (settings/site/): the canonical origin for the Sitemap line, and a full block when the site is set
// to noindex (staging). The CMS, the admin and the revalidation webhook are never crawled.
export default async function robots() {
  const settings = await getSiteSettings();
  const base = String(settings.seoDefaults?.siteUrl || site.url).replace(/\/+$/, "");
  const blocked = settings.seoDefaults?.robots?.index === false;
  return {
    rules: blocked ? { userAgent: "*", disallow: "/" } : { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
    sitemap: `${base}/sitemap.xml`,
  };
}
