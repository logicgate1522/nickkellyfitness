import CmsSection from "@/components/cms/CmsSection";
import SectionStack from "@/components/motion/SectionStack";
import Area from "@/components/private/Area";
import Formats from "@/components/private/Formats";
import PrivateHero from "@/components/private/PrivateHero";
import Kit from "@/components/private/Kit";
import LoadBar from "@/components/private/LoadBar";
import PtFx from "@/components/private/PtFx";
import PrivateQuestions from "@/components/private/PrivateQuestions";
import SessionClock from "@/components/private/SessionClock";
import { JsonLd } from "@/components/sections";
import { mergeDefaults } from "@/lib/api";
import { PRIVATE_FAQS, privateFaqsDefaults } from "@/lib/blocks/private";
import { getContent } from "@/lib/cms";
import { breadcrumbSchema, faqSchema, pageMeta, serviceSchema } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";
import { stripHidden } from "@/lib/visibility";

const description = "Home personal training at your home across East Devon, West Dorset and Somerset. All equipment supplied by a coach with 23 years' experience.";

const fallbackMeta = pageMeta({ title: "Home Personal Training in East Devon", description, path: "/private-personal-training" });
export const generateMetadata = () => pageMetadata("/private-personal-training", fallbackMeta);

export default async function PrivateTraining() {
  // The FAQPage structured data says what the published questions say.
  const questions = stripHidden(mergeDefaults(privateFaqsDefaults, await getContent(PRIVATE_FAQS)));
  return (
    <CmsSection names={["private-hero", "private-session", "private-formats", "private-kit", "private-steps", "private-area", PRIVATE_FAQS, "coverage-checker"]}>
      <PtFx>
        <PageSeo path="/private-personal-training" />
        <JsonLd data={breadcrumbSchema([["Private training", "/private-personal-training"]])} />
        <JsonLd data={serviceSchema("Home personal training", description, "/private-personal-training")} />
        <JsonLd data={faqSchema(questions.items || [])} />

        <PrivateHero />
        <SessionClock />
        <Formats />
        <Kit />
        <LoadBar />
        <Area />
        <PrivateQuestions />
        <SectionStack root=".pt" settle />
      </PtFx>
    </CmsSection>
  );
}
