"use client";
import Image from "next/image";

import { useCms } from "@/components/cms/useCms";
import { CTA } from "@/lib/cta";
import SectionCta from "../SectionCta";
import useAutoStep from "../private/useAutoStep";

// /about-nick, "Why over-40s" (block "about-why"): the three things none of us want to lose, each as a picture.
// They open one after another. The picture crops stay in code, by position.
const POS = ["12% 50%", "50% 0%", "78% 0%"];
const defaults = {
  kicker: "03 · Why over-40s",
  title: "I'm in it",
  titleEm: "with you.",
  image: "/images/nick-real.jpg",
  imageAlt: "Nick Kelly",
  quote: "As I'm approaching 50 myself, I know that staying fit and active becomes more important as we get older.",
  body: [
    "We all get the odd ache and pain, and none of us want to lose our strength, mobility or independence as the years go by.",
    "Home personal training isn't just for younger people or those who are already in great shape. It's about looking after yourself, keeping your body moving and making sure you're able to enjoy life to the fullest.",
  ],
  ctaText: "Let's talk about what you want to get back.",
  cta: CTA,
  panels: [
    { name: "Strength", line: "To lift, carry and get up with ease.", image: "/photos/client-bosu.jpg", imageAlt: "" },
    { name: "Mobility", line: "To reach, bend and turn comfortably.", image: "/photos/client-mobility.jpg", imageAlt: "" },
    { name: "Independence", line: "To keep doing life your own way.", image: "/photos/partner-medball.jpg", imageAlt: "" },
  ],
};
const MS = 3000;

export default function Why() {
  const { data, hidden, E, editButton } = useCms("about-why", defaults, { label: "About: why over-40s" });
  const { ref, step, play, still, go } = useAutoStep(data.panels.length, MS, 0.35);
  if (hidden) return null;
  const at = still ? 0 : step;
  return (
    <section className="ab-ch ab-why" ref={ref} aria-labelledby="ab-why-h" style={{ "--ms": `${MS}ms` }}>
      {editButton}
      <div className="ab-col">
        <p className="ab-kicker"><E.Text path="kicker" /></p>
        <h2 id="ab-why-h"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2>
        <div className="ab-me">
          <Image src={data.image} alt={data.imageAlt} width={92} height={92} />
          <E.Image path="image" />
          <blockquote><E.Text path="quote" multiline /></blockquote>
        </div>
        {data.body.map((p, i) => <p key={i}><E.Text path={`body.${i}`} multiline /><E.Item path="body" index={i} /></p>)}
        <E.Add path="body" label="Add paragraph" />
        <SectionCta text={<E.Text path="ctaText" />} label={<E.Text path="cta" />} />
      </div>
      <ul className="ab-panels">
        {data.panels.map((p, i) => (
          <li key={i} data-on={i === at} onMouseEnter={() => go(i)}>
            <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 900px) 100vw, 45vw" style={{ objectPosition: POS[i] || POS[0] }} />
            <E.Image path={`panels.${i}.image`} />
            <div>
              <h3><E.Text path={`panels.${i}.name`} /></h3>
              <p><E.Text path={`panels.${i}.line`} /></p>
            </div>
            <i key={`${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
            <E.Item path="panels" index={i} />
          </li>
        ))}
      </ul>
      <E.Add path="panels" label="Add panel" />
    </section>
  );
}
