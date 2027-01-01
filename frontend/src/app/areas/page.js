import CmsSection from "@/components/cms/CmsSection";
import ArFx from "@/components/areas/ArFx";
import AreasBody from "@/components/areas/AreasBody";
import SectionStack from "@/components/motion/SectionStack";
import { JsonLd } from "@/components/sections";
import { mergeDefaults } from "@/lib/api";
import { AREAS_PAGE, areasPageDefaults, crumbPairs } from "@/lib/blocks/areas";
import { getContent } from "@/lib/cms";
import { breadcrumbSchema, pageMeta } from "@/lib/schema";
import { stripHidden } from "@/lib/visibility";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";

const fallbackMeta = pageMeta({
  title: "Home Personal Trainer Areas: Devon, Dorset & Somerset",
  description: "Home personal training across East Devon from Axminster to Exeter, plus West Dorset and Somerset. Nick Kelly comes to you; online coaching elsewhere.",
  path: "/areas",
});
export const generateMetadata = () => pageMetadata("/areas", fallbackMeta);

export default async function Areas() {
  // The breadcrumb structured data says what the published page says.
  const content = stripHidden(mergeDefaults(areasPageDefaults, await getContent(AREAS_PAGE)));
  return (
    <CmsSection names={[AREAS_PAGE, "form-callback"]}>
      <ArFx>
        <PageSeo path="/areas" />
        <JsonLd data={breadcrumbSchema(crumbPairs(content))} />
        <AreasBody />
        <SectionStack root=".ar" settle round />
      </ArFx>
    </CmsSection>
  );
}
