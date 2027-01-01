"use client";
import Image from "next/image";
import Link from "next/link";
import { useCms } from "@/components/cms/useCms";
import Icon from "../Icon";
import SectionCta from "../SectionCta";
import useAutoStep from "./useAutoStep";
import { CTA } from "@/lib/cta";
import { services } from "@/lib/content";

const MS = 2600;

const photos = {
  "home-personal-training": "/photos/client-window.jpg",
  "personal-training-over-40": "/photos/client-overhead.jpg",
  "personal-training-over-50": "/photos/client-bosu.jpg",
  "strength-and-mobility": "/photos/client-mobility.jpg",
  "healthy-ageing": "/photos/client-garden-floor.jpg",
  "partner-training": "/photos/partner-medball.jpg",
  "small-group-training": "/photos/group-lunges.jpg",
  "private-circuit-classes": "/photos/group-mats.jpg",
};
// Which turn of the headline lights each card (by the page it links to): 0 one-to-one, 1 together, 2 group.
const groups = { "/partner-training": 1, "/small-group-training": 2, "/private-circuit-classes": 2 };
// The first row shows every format, so whichever turn is playing has a lit card in view.
const lead = ["home-personal-training", "partner-training", "small-group-training", "private-circuit-classes"];
const order = (slug) => lead.indexOf(slug) + 1 || 9;

// The training formats (block "private-formats"; the cards start from lib/content.js services, the seed).
const defaults = {
  kicker: "Choose your format",
  title1: "One-to-one,",
  title2: "together,",
  titleOr: "or a",
  title3: "private group.",
  cards: Object.entries(services)
    .filter(([, s]) => !s.extra)
    .sort(([a], [b]) => order(a) - order(b))
    .map(([slug, s]) => ({ href: `/${slug}`, eyebrow: s.eyebrow, name: s.name, lead: s.lead, image: photos[slug] ?? "/photos/kit-garden.jpg", imageAlt: "" })),
  ctaText: "Not sure which format suits you? Ask me on a free call.",
  cta: CTA,
};

// The headline takes turns through one, two and a group: the cards that belong to that format light up.
export default function Formats() {
  const { data, hidden, E, editButton } = useCms("private-formats", defaults, { label: "Private training page: formats" });
  const { ref, step, play, still } = useAutoStep(3, MS, 0.04);
  if (hidden) return null;
  const on = (i) => !still && play && step === i;

  return (
    <section className="pt-sec" aria-labelledby="pt-formats-h">
      {editButton}
      <div className="wrap">
        <div className="fm" ref={ref} data-play={play}>
          <div className="pt-head pt-mid" data-a="up">
            <p className="pt-kicker"><E.Text path="kicker" /></p>
            <h2 id="pt-formats-h">
              <span className="fm-w" data-on={on(0)}><E.Text path="title1" /></span> <span className="fm-w" data-on={on(1)}><E.Text path="title2" /></span>{" "}
              <em><E.Text path="titleOr" /> <span className="fm-w" data-on={on(2)}><E.Text path="title3" /></span></em>
            </h2>
          </div>

          <ul className="pt-cards">
            {data.cards.map((c, i) => {
              const group = groups[c.href] ?? 0;
              return (
                <li key={i} data-a="deal" data-lit={on(group)} data-dim={!still && play && step !== group} style={{ "--i": i % 4, "--row": Math.floor(i / 4) }}>
                  <Link href={c.href}>
                    <Image src={c.image} alt={c.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                    <E.Image path={`cards.${i}.image`} />
                    <span className="pt-card-body"><small><E.Text path={`cards.${i}.eyebrow`} /></small><h3><E.Text path={`cards.${i}.name`} /></h3><span><E.Text path={`cards.${i}.lead`} /></span></span>
                    <span className="pt-card-go" aria-hidden="true"><Icon name="arrow" size={18} /></span>
                    <E.Link path={`cards.${i}.href`} />
                  </Link>
                  <E.Item path="cards" index={i} />
                </li>
              );
            })}
            <E.Add path="cards" label="Add format" />
          </ul>
        </div>
        <SectionCta text={<E.Text path="ctaText" />} label={<E.Text path="cta" />} train="home" />
      </div>
    </section>
  );
}
