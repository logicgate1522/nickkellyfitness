import SectionCta from "@/components/SectionCta";
import Image from "next/image";
import { FinalCta, PageHero } from "@/components/sections";
import Reveal from "@/components/Reveal";
import { equipment } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const description = "The equipment I bring to every at-home session: dumbbells, kettlebells, TRX, resistance bands, slam balls, boxing kit and more. No gym needed.";
import SectionStack from "@/components/motion/SectionStack";

export const metadata = pageMeta({ title: "Home Personal Training Equipment Brought to You", description, path: "/equipment" });

const photos = ["detail-kettlebell", "client-mobility", "coast-bands", "kit-garden", "coast-rack", "kit-coast"];

export default function Equipment() {
  return (
    <div className="stk">
      <PageHero crumbs={[["Equipment", "/equipment"]]} eyebrow="No gym needed" title="The kit comes with me." lead="I arrive for every session fully equipped. You need no equipment of your own, only a little clear space." video="kettlebell" train="home" />
      <section className="section section-soft" aria-labelledby="eq-h">
        <div className="wrap">
          <h2 id="eq-h">What I bring, and what it&apos;s for.</h2>
          <ul className="eq-grid">
            {equipment.map(([name, text], i) => (
              <Reveal as="li" key={name} delay={(i % 3) * 100}>
                <Image src={`/photos/${photos[i]}.jpg`} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" />
                <div><h3>{name}</h3><p>{text}</p></div>
              </Reveal>
            ))}
          </ul>
          <SectionCta text="All of it comes to your door. Book a free consultation." train="home" />
        </div>
      </section>
      <FinalCta train="home" />
      <SectionStack root=".stk" settle round flow />
    </div>
  );
}
