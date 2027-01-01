import CmsSection from "@/components/cms/CmsSection";
import FaqsBody from "@/components/pages/FaqsBody";
import { FinalCta, JsonLd } from "@/components/sections";
import { mergeDefaults } from "@/lib/api";
import { FAQS_PAGE, faqsDefaults } from "@/lib/blocks/faqs";
import { getContent } from "@/lib/cms";
import { stripHidden } from "@/lib/visibility";
import { faqSchema, pageMeta } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";
import SectionStack from "@/components/motion/SectionStack";

const fallbackMeta = pageMeta({
  title: "Home Personal Training FAQs: Your Questions Answered",
  description: "Answers about home personal training with Nick Kelly: he comes to you, fitness level, equipment, travel area, session length and online coaching.",
  path: "/faqs",
});
export const generateMetadata = () => pageMetadata("/faqs", fallbackMeta);

export default async function Faqs() {
  const content = stripHidden(mergeDefaults(faqsDefaults, await getContent(FAQS_PAGE)));
  return (
    <CmsSection names={[FAQS_PAGE, "final-cta"]}>
      <div className="stk">
        <PageSeo path="/faqs" />
        <JsonLd data={faqSchema(content.groups.flatMap((g) => g.items || []))} />
        <FaqsBody />
        <FinalCta />
        <SectionStack root=".stk" settle round flow />
      </div>
    </CmsSection>
  );
}
