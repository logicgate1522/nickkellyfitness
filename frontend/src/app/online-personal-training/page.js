import CmsSection from "@/components/cms/CmsSection";
import Choose from "@/components/online/Choose";
import Journey from "@/components/online/Journey";
import OnlineFaqs from "@/components/online/OnlineFaqs";
import OnlineHero from "@/components/online/OnlineHero";
import Room from "@/components/online/Room";
import SectionStack from "@/components/motion/SectionStack";
import { JsonLd } from "@/components/sections";
import { mergeDefaults } from "@/lib/api";
import { ONLINE_FAQS, onlineFaqsDefaults } from "@/lib/blocks/online";
import { getContent } from "@/lib/cms";
import { stripHidden } from "@/lib/visibility";
import { breadcrumbSchema, faqSchema, pageMeta, serviceSchema } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";


const description = "Online personal training for over-40s with me: a free consultation, a personalised plan and a weekly check-in, wherever you are.";

const fallbackMeta = pageMeta({ title: "Online Personal Trainer for Over 40s", description, path: "/online-personal-training" });
export const generateMetadata = () => pageMetadata("/online-personal-training", fallbackMeta);

export default async function Online() {
  // the FAQPage structured data says what the page says: the published "online-faqs" block
  const faqs = stripHidden(mergeDefaults(onlineFaqsDefaults, await getContent(ONLINE_FAQS)));
  return (
    <CmsSection names={["online-hero", "online-choose", "online-room", "online-journey", ONLINE_FAQS]}>
      <div className="on">
        <PageSeo path="/online-personal-training" />
        <JsonLd data={breadcrumbSchema([["Online coaching", "/online-personal-training"]])} />
        <JsonLd data={serviceSchema("Online personal training", description, "/online-personal-training", "Worldwide")} />
        <JsonLd data={faqSchema(faqs.items || [])} />

        <OnlineHero />
        <Choose />
        <Room />
        <Journey />
        <OnlineFaqs />
        <SectionStack root=".on" settle round />
      </div>
    </CmsSection>
  );
}
