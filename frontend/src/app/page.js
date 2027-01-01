import CmsSection from "@/components/cms/CmsSection";
import CoverageExplorer from "@/components/CoverageExplorer";
import Hero from "@/components/home/Hero";
import { HomeAsk, HomeEnd, HomeOffer, HomePlans, HomeReading, HomeStories } from "@/components/home/HomeSections";
import NickComes from "@/components/home/NickComes";
import Play from "@/components/home/Play";
import StepsFilm from "@/components/home/StepsFilm";
import HomeFx from "@/components/motion/HomeFx";
import SectionStack from "@/components/motion/SectionStack";
import { JsonLd } from "@/components/sections";
import { mergeDefaults } from "@/lib/api";
import { HOME_ASK, homeAskDefaults } from "@/lib/blocks/home-ask";
import { getContent } from "@/lib/cms";
import { faqSchema, pageMeta } from "@/lib/schema";
import { stripHidden } from "@/lib/visibility";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";

const fallbackMeta = pageMeta({
  title: "Home Personal Trainer in Axminster & East Devon",
  absolute: true,
  description: "Private home personal trainer in Axminster, East Devon and Exeter. Nick Kelly comes to you with all equipment. 23 years' experience. Free consultation.",
  path: "/",
});
export const generateMetadata = () => pageMetadata("/", fallbackMeta);

// Every block the home page shows (its own and the shared ones), so visitors get them server-rendered.
const BLOCKS = ["home-hero", "home-offer", "home-how", "home-comes", "coverage-explorer", "home-plans", "programmes", "home-stories", "testimonials", HOME_ASK, "home-end", "home-reading"];

export default async function Home() {
  // The FAQ structured data says exactly what the published "Quick answers" block says.
  const ask = stripHidden(mergeDefaults(homeAskDefaults, await getContent(HOME_ASK)));
  return (
    <CmsSection names={BLOCKS}>
      <HomeFx className="home">
        <PageSeo path="/" />
        <JsonLd data={faqSchema(ask.questions || [])} />
        <Hero />

        <HomeOffer />

        <section className="sc sc-sf" aria-label="How it works"><StepsFilm /></section>

        <Play>
          <NickComes />
        </Play>

        <section className="sc sc-map" aria-label="Areas covered"><CoverageExplorer layout="band" theme="night" /></section>

        <div className="jn">
          <HomePlans />
          <HomeStories />
          <HomeAsk />
          <HomeEnd />
          <HomeReading />
        </div>
        <SectionStack settle />
      </HomeFx>
    </CmsSection>
  );
}
