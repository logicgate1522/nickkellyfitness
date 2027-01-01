import CmsSection from "@/components/cms/CmsSection";
import PackagesHero from "@/components/programmes/PackagesHero";
import IncludedSection from "@/components/programmes/IncludedSection";
import PackagesQuestions from "@/components/programmes/PackagesQuestions";
import Route from "@/components/programmes/Route";
import SectionStack from "@/components/motion/SectionStack";
import { JsonLd } from "@/components/sections";
import { mergeDefaults } from "@/lib/api";
import { amount, PROGRAMMES, programmesDefaults } from "@/lib/blocks/programmes";
import { getContent } from "@/lib/cms";
import { breadcrumbSchema, pageMeta, serviceSchema } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { stripHidden } from "@/lib/visibility";


const description = "Private coaching programmes: Awaken 30, Build 60 and Transform 90. Home personal training for over-40s, where I come to you. Private 1-to-1 from £440 a month.";

const fallbackMeta = pageMeta({ title: "Private Coaching Programmes and Prices", description, path: "/packages" });
export const generateMetadata = () => pageMetadata("/packages", fallbackMeta);

// The offers say exactly what the published "programmes" block says (the prices the visitor reads on the cards).
function offerCatalog({ programmes, modes }) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Private coaching programmes",
    url: `${site.url}/packages`,
    itemListElement: modes.flatMap((m) => (m.plans || []).flatMap((pl, i) => {
      const p = programmes[i];
      if (!p) return [];
      const price = String(amount(pl.monthly));
      return [{
        "@type": "Offer",
        name: `${m.label}: ${p.name} ${p.num} (${p.term})`,
        url: `${site.url}/packages`,
        priceCurrency: "GBP",
        price,
        priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "GBP", unitText: "MONTH", ...(Number(p.months) > 1 && { billingDuration: Number(p.months), billingIncrement: 1 }) },
        description: pl.save ? `${pl.total} in total, saving ${pl.save}.` : "A single month.",
        seller: { "@id": `${site.url}/#business` },
      }];
    })),
  };
}

export default async function ProgrammesPage() {
  const programmes = stripHidden(mergeDefaults(programmesDefaults, await getContent(PROGRAMMES)));
  return (
    <CmsSection names={["packages-hero", "packages-included", PROGRAMMES, "packages-steps", "packages-faqs"]}>
      <div className="pg">
        <PageSeo path="/packages" />
        <JsonLd data={breadcrumbSchema([["Private Coaching Programmes", "/packages"]])} />
        <JsonLd data={serviceSchema("Private coaching programmes", description, "/packages")} />
        <JsonLd data={offerCatalog(programmes)} />

        <PackagesHero />
        <IncludedSection />
        <Route />
        <PackagesQuestions />
        <SectionStack root=".pg" settle round flow />
      </div>
    </CmsSection>
  );
}
