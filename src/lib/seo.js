import { site } from "./site";

export function pageMeta({ title, description, path, absolute }) {
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: "en_GB", type: "website", images: ["/opengraph-image"] },
  };
}

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: site.url,
  image: `${site.url}/images/nick-kelly.jpg`,
  telephone: site.phoneIntl,
  description: site.description,
  address: { "@type": "PostalAddress", addressLocality: "Axminster", addressRegion: "Devon", addressCountry: "GB" },
  areaServed: ["East Devon", "West Dorset", "South Somerset", "Exeter"].map((name) => ({ "@type": "AdministrativeArea", name })),
  sameAs: [site.instagram, site.facebook],
  founder: { "@type": "Person", name: "Nick Kelly", jobTitle: "Personal trainer" },
};

export function serviceSchema(name, description, path, area = "East Devon, West Dorset and South Somerset") {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    areaServed: area,
    provider: { "@id": `${site.url}/#business` },
  };
}

export function breadcrumbSchema(crumbs) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...crumbs].map(([name, path], i) => ({
      "@type": "ListItem", position: i + 1, name, item: `${site.url}${path}`,
    })),
  };
}

export function faqSchema(list) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}
