import AreaDirectory from "@/components/AreaDirectory";
import CoverageChecker from "@/components/CoverageChecker";
import Reveal from "@/components/Reveal";
import ServiceMap from "@/components/ServiceMap";
import { FinalCta, PageHero, SectionHead } from "@/components/sections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Areas Covered: East Devon, West Dorset & South Somerset",
  description: "Towns and villages within about 45 minutes of Axminster where Nick Kelly offers at-home personal training, with online coaching everywhere else.",
  path: "/areas",
});

export default function Areas() {
  return (
    <>
      <PageHero
        crumbs={[["Areas", "/areas"]]}
        eyebrow="Areas covered"
        title="Local coaching, from Axminster outwards."
        lead="Around 45 minutes' drive across East Devon, West Dorset and South Somerset. Further away? We train online."
        train="home"
        cta="Request local training"
      />
      <section className="section">
        <div className="wrap split split-map">
          <Reveal><ServiceMap /></Reveal>
          <Reveal delay={100}><CoverageChecker /></Reveal>
        </div>
      </section>
      <section className="section section-soft">
        <div className="wrap">
          <SectionHead eyebrow="Directory" title="Find your town or village." />
          <AreaDirectory />
        </div>
      </section>
      <FinalCta title="Can't see where you live?" text="Ask anyway. If I can't travel to you, I can coach you online." />
    </>
  );
}
