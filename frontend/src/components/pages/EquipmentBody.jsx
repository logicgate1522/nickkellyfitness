"use client";

import Image from "next/image";

import { useCms } from "@/components/cms/useCms";
import Reveal from "@/components/Reveal";
import SectionCta from "@/components/SectionCta";
import { heroDefaults, PageHero } from "@/components/sections";
import { equipment } from "@/lib/content";

// /equipment: the page's own copy (block "equipment-page"); the list starts from lib/content.js (the seed).
const photos = ["detail-kettlebell", "client-mobility", "coast-bands", "kit-garden", "coast-rack", "kit-coast"];
const defaults = {
  ...heroDefaults,
  // cms-fixed-list: the breadcrumb trail follows the page's address (its words are editable)
  crumbs: [{ label: "Equipment", href: "/equipment" }],
  eyebrow: "Everything provided",
  title: "Home training equipment: the kit comes with me.",
  lead: "I arrive for every session fully equipped. You need no equipment of your own, only a little clear space.",
  heading: "What I bring, and what it's for.",
  items: equipment.map(([name, text], i) => ({ name, text, image: `/photos/${photos[i]}.jpg`, imageAlt: "" })),
  ctaText: "All of it comes to your door. Book a free consultation.",
};

export default function EquipmentBody() {
  const { data, hidden, E, editButton, editMode } = useCms("equipment-page", defaults, { label: "Equipment page" });
  if (hidden) return null;
  return (
    <>
      {editButton}
      <PageHero data={{ ...data, E, editMode }} video="kettlebell" train="home" />
      <section className="section section-soft" aria-labelledby="eq-h">
        <div className="wrap">
          <h2 id="eq-h"><E.Text path="heading" /></h2>
          <ul className="eq-grid">
            {data.items.map((item, i) => (
              <Reveal as="li" key={i} delay={(i % 3) * 100}>
                <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 700px) 100vw, 33vw" />
                <E.Image path={`items.${i}.image`} />
                <div><E.Item path="items" index={i} /><h3><E.Text path={`items.${i}.name`} /></h3><p><E.Text path={`items.${i}.text`} multiline /></p></div>
              </Reveal>
            ))}
            <E.Add path="items" label="Add equipment" />
          </ul>
          <SectionCta text={<E.Text path="ctaText" />} label={<E.Text path="cta" />} train="home" />
        </div>
      </section>
    </>
  );
}
