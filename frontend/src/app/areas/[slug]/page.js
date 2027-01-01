import { notFound } from "next/navigation";
import CmsSection from "@/components/cms/CmsSection";
import ArFx from "@/components/areas/ArFx";
import RegionPage from "@/components/areas/RegionPage";
import TownPage from "@/components/areas/TownPage";
import Village from "@/components/areas/Village";
import SectionStack from "@/components/motion/SectionStack";
import { JsonLd } from "@/components/sections";
import { mergeDefaults } from "@/lib/api";
import { hubFor, places, regions, towns, villagesNear, areaPath } from "@/lib/areas";
import { crumbPairs, regionBlock, regionCopy, townBlock, townCopy, villageBlock, villageCopy } from "@/lib/blocks/areas";
import { getContent } from "@/lib/cms";
import { breadcrumbSchema, faqSchema, pageMeta, serviceSchema } from "@/lib/schema";
import { stripHidden } from "@/lib/visibility";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";

// Every area page is pre-built, so it is allowed to block on its params like the other dynamic pages.

export function generateStaticParams() {
  return [...Object.keys(towns), ...Object.keys(regions), ...places.filter((p) => !towns[p.slug]).map((p) => p.slug)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const fallback = areaMetadata(slug);
  return Object.keys(fallback).length ? pageMetadata(areaPath(slug), fallback) : {};
}

const cut158 = (text) => (text.length <= 158 ? text : `${text.slice(0, 157).replace(/\s+\S*$/, "")}…`);

function areaMetadata(slug) {
  const path = areaPath(slug);
  if (towns[slug]) {
    const { name, angle, local } = towns[slug];
    // Each town gets its own description, built from its own local copy, so no two pages read the same in search results.
    const full = `Home personal trainer in ${name}. ${angle} ${local}`.replace(/\s+/g, " ");
    const cut = full.length <= 158 ? full : `${full.slice(0, 157).replace(/\s+\S*$/, "")}…`;
    return pageMeta({
      title: `Home Personal Trainer in ${name}`,
      description: cut,
      path,
    });
  }
  const vp = places.find((p) => p.slug === slug);
  if (vp && !regions[slug]) {
    return pageMeta({
      title: `Home Personal Trainer in ${vp.name}`,
      description: `Home personal training in ${vp.name} for over-40s, at your home with all equipment supplied. Covered from ${hubFor(vp).name}. 23 years' experience. Free consultation.`,
      path,
    });
  }
  const r = regions[slug];
  // Region pages: their own title (the East Devon service page already uses "Home Personal Trainer in East Devon") and a full-length description.
  return r ? pageMeta({ title: `Home Personal Trainer in ${r.name}: Towns & Villages`, description: cut158(`${r.intro} ${r.detail}`.replace(/\s+/g, " ")), path }) : {};
}

export default async function AreaPage({ params }) {
  const { slug } = await params;
  if (towns[slug]) return <Town slug={slug} />;
  if (regions[slug]) return <Region slug={slug} />;
  const vp = places.find((p) => p.slug === slug);
  if (vp) return <VillagePage place={vp} />;
  notFound();
}

// The blocks every area page renders besides its own (shared: the same words on each page).
const SHARED = ["areas-how", "areas-book", "areas-faq"];

// The page's own block as visitors see it (published words over the lib/areas.js seed), so the structured data
// says exactly what the page says.
async function published(name, defaults) {
  return stripHidden(mergeDefaults(defaults, await getContent(name)));
}

async function VillagePage({ place }) {
  const { name, slug } = place;
  const hub = hubFor(place);
  const path = areaPath(slug);
  const content = await published(villageBlock(slug), villageCopy(slug));
  return (
    <CmsSection names={[villageBlock(slug), ...SHARED]}>
      <ArFx>
        <PageSeo path={path} />
        <JsonLd data={breadcrumbSchema(crumbPairs(content))} />
        <JsonLd data={serviceSchema(`Home personal training in ${name}`, `Personal training at your home in ${name}, covered from ${hub.name}.`, path, name)} />
        <JsonLd data={faqSchema(content.faqs || [])} />
        <Village slug={slug} />
        <SectionStack key={slug} root=".ar" settle />
      </ArFx>
    </CmsSection>
  );
}

async function Town({ slug }) {
  const { name } = towns[slug];
  const path = areaPath(slug);
  const content = await published(townBlock(slug), townCopy(slug));
  return (
    <CmsSection names={[townBlock(slug), "areas-experience", ...SHARED]}>
      <ArFx>
        <PageSeo path={path} />
        <JsonLd data={breadcrumbSchema(crumbPairs(content))} />
        <JsonLd data={serviceSchema(`Home personal training in ${name}`, content.lead, path, [name, ...villagesNear(slug).map((v) => v.name)])} />
        <JsonLd data={faqSchema(content.faqs || [])} />
        <TownPage slug={slug} />
        <SectionStack key={slug} root=".ar" settle />
      </ArFx>
    </CmsSection>
  );
}

async function Region({ slug }) {
  const region = regions[slug];
  const path = areaPath(slug);
  const content = await published(regionBlock(slug), regionCopy(slug));
  return (
    <CmsSection names={[regionBlock(slug), ...SHARED]}>
      <ArFx>
        <PageSeo path={path} />
        <JsonLd data={breadcrumbSchema(crumbPairs(content))} />
        <JsonLd data={serviceSchema(`Home personal training in ${region.name}`, content.lead, path, region.name)} />
        <JsonLd data={faqSchema(content.faqs || [])} />
        <RegionPage slug={slug} />
        <SectionStack key={slug} root=".ar" settle />
      </ArFx>
    </CmsSection>
  );
}
