import AreaDirectory from "@/components/AreaDirectory";
import CoverageExplorer from "@/components/CoverageExplorer";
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
        video="jetty"
        crumbs={[["Areas", "/areas"]]}
        eyebrow="Areas covered"
        title="Local coaching, from Axminster outwards."
        lead="Around 45 minutes' drive across East Devon, West Dorset and South Somerset. Further away? We train online."
        train="home"
        cta="Request local training"
      />
      <section className="section">
        <div className="wrap"><CoverageExplorer layout="card" theme="day" title={false} guidesHref="#directory" guidesLabel="Browse the directory" /></div>
      </section>
      <section className="section section-soft" id="directory">
        <div className="wrap">
          <SectionHead eyebrow="Directory" title="Find your town or village." />
          <AreaDirectory />
        </div>
      </section>
      <FinalCta title="Can't see where you live?" text="Ask anyway. If I can't travel to you, I can coach you online." />
    </>
  );
}
