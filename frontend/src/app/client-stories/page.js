import CmsSection from "@/components/cms/CmsSection";
import ArFx from "@/components/areas/ArFx";
import StoriesBody from "@/components/stories/StoriesBody";
import SectionStack from "@/components/motion/SectionStack";
import { JsonLd } from "@/components/sections";
import { GOOGLE_REVIEWS } from "@/lib/blocks/googleReviews";
import { TESTIMONIALS } from "@/lib/blocks/testimonials";
import { breadcrumbSchema, pageMeta } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";

const fallbackMeta = pageMeta({
  title: "Home Personal Training Client Stories and Reviews",
  description: "What clients say about home personal training with Nick Kelly: strength, confidence, structure and a calm, private experience.",
  path: "/client-stories",
});
export const generateMetadata = () => pageMetadata("/client-stories", fallbackMeta);

export default function Stories() {
  return (
    <CmsSection names={["client-stories", TESTIMONIALS, GOOGLE_REVIEWS]}>
      <ArFx>
        <PageSeo path="/client-stories" />
        <JsonLd data={breadcrumbSchema([["Client stories", "/client-stories"]])} />
        <StoriesBody />
        <SectionStack root=".ar" settle round />
      </ArFx>
    </CmsSection>
  );
}
