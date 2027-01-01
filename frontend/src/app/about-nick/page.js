import CmsSection from "@/components/cms/CmsSection";
import Film from "@/components/about/Film";
import Intro from "@/components/about/Intro";
import Path from "@/components/about/Path";
import Standard from "@/components/about/Standard";
import Why from "@/components/about/Why";
import SectionStack from "@/components/motion/SectionStack";
import { JsonLd } from "@/components/sections";
import { pageMeta, personSchema } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";

const fallbackMeta = pageMeta({
  title: "About Nick Kelly, Home Personal Trainer",
  description: "Meet Nick Kelly, a home personal trainer since 2003 who comes to your door. Ten years in Dubai, now coaching over-40s at home around Axminster and online.",
  path: "/about-nick",
});
export const generateMetadata = () => pageMetadata("/about-nick", fallbackMeta);

export default function About() {
  return (
    <CmsSection names={["about-hero", "about-intro", "about-path", "about-why", "about-standard"]}>
      <div className="ab">
        <PageSeo path="/about-nick" />
        <JsonLd data={{ "@context": "https://schema.org", ...personSchema }} />

        <Film />

        <Intro />

        <Path />

        <Why />

        <Standard />
        <SectionStack root=".ab" settle round />
      </div>
    </CmsSection>
  );
}
