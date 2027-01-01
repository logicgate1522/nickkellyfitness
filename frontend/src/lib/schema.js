import { towns } from "./areas";
import { site } from "./site";

export function pageMeta({ title, description, path, absolute }) {
  // Search results cut titles at about 60 characters, so long ones go without the brand name.
  const bare = absolute || `${title} | ${site.name}`.length > 60;
  // Always the finished title: pageMetadata() (lib/seo.js) uses the fallback as an absolute title, so the layout's
  // "%s | Nick Kelly Fitness" template would not be applied to it.
  return {
    title: { absolute: bare ? title : `${title} | ${site.name}` },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: "en_GB", type: "website", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

const nick = { "@id": `${site.url}/#nick` };
const business = { "@id": `${site.url}/#business` };

export const personSchema = {
  "@type": "Person",
  ...nick,
  name: "Nick Kelly",
  jobTitle: "Home personal trainer",
  url: `${site.url}/about-nick`,
  image: `${site.url}/images/nick-kelly.jpg`,
  worksFor: business,
  knowsAbout: ["Home personal training", "Strength training for over 50s", "Mobility", "Home fitness", "Online coaching"],
  // As listed on the previous website's About page.
  hasCredential: ["YMCA Level 3 Personal Trainer", "YMCA Advanced Fitness Instructing", "Advanced Exercise & Fitness", "Movement Analysis & Functional Biomechanics", "TRX", "Kettlebell Instructor", "Power Plate Levels 1 and 2", "Boxercise"],
  sameAs: [site.instagram, site.facebook, site.linkedin],
};

// A service-area business: no street address is published. Contact channels come only from Settings → Your business
// (SiteSettings.contact, R21/R27): an empty field is a channel that appears nowhere.
export const businessSchema = (settings = {}) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      ...business,
      name: site.name,
      url: site.url,
      logo: `${site.url}/brand/logo-icon-light.png`,
      image: [`${site.url}/brand/og.png`, `${site.url}/images/nick-kelly.jpg`],
      ...(settings.contact?.email && { email: settings.contact.email }),
      ...(settings.contact?.phone && { telephone: settings.contact.phone }),
      priceRange: "£440-£640 per month",
      description: site.description,
      areaServed: Object.values(towns).map((t) => ({ "@type": "City", name: t.name })),
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "06:00", closes: "20:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "06:00", closes: "12:00" },
      ],
      hasMap: site.google.url,
      sameAs: [site.instagram, site.facebook, site.linkedin],
      founder: nick,
    },
    personSchema,
  ],
});

export function serviceSchema(name, description, path, area = "East Devon, West Dorset and Somerset") {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    areaServed: Array.isArray(area) ? area.map((n) => ({ "@type": "Place", name: n })) : area,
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
