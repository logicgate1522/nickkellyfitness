"use client";
import Image from "next/image";
import { useCms } from "@/components/cms/useCms";
import SectionCta from "../SectionCta";
import useAutoStep from "./useAutoStep";
import { CTA } from "@/lib/cta";
import { equipment } from "@/lib/content";

// One photograph for each line of kit, in the same order as the list. Where to hold each crop stays with the design.
const photos = ["/photos/client-overhead.jpg", "/photos/client-window.jpg", "/photos/kit-coast.jpg", "/photos/partner-medball.jpg", "/photos/coast-rack.jpg", "/images/card-private.jpg"];
const crops = ["50% 30%", "50% 45%", "35% 50%", "60% 40%", "55% 30%", "35% 50%"];

// The equipment (block "private-kit"; the list starts from lib/content.js, the seed).
const defaults = {
  kicker: "Equipment I bring to you",
  title: "Every piece of kit,",
  titleEm: "brought to your door.",
  lead: "This is a selection. Sessions are kept varied and adapted to your needs and goals.",
  items: equipment.map(([name, text], i) => ({ name, text, image: photos[i] })),
  ctaText: "Everything comes with me. All you need is a little clear space.",
  cta: CTA,
};

// The equipment as a quiet editorial list beside its photographs. The big picture follows the highlighted line.
export default function Kit() {
  const { data, hidden, E, editButton } = useCms("private-kit", defaults, { label: "Private training page: equipment" });
  const items = data.items;
  const { ref, step, still, go } = useAutoStep(items.length, 3200);
  if (hidden) return null;
  const at = still ? -1 : step;
  const shown = items.length ? step % items.length : 0;
  const crop = (i) => crops[i] || crops[0];
  return (
    <section className="pt-sec pt-kit" aria-labelledby="pt-kit-h">
      {editButton}
      <div className="wrap">
        <div className="kit" ref={ref}>
          <div className="kit-gallery" data-a="up">
            <figure className="kit-photo">
              {items.map((item, i) => <Image key={i} src={item.image} alt={i === shown ? item.name : ""} fill sizes="(max-width: 900px) 100vw, 45vw" style={{ objectPosition: crop(i) }} data-on={i === shown} />)}
              {items.length ? <E.Image path={`items.${shown}.image`} /> : null}
              {items.length ? <figcaption key={shown}><b>{String(shown + 1).padStart(2, "0")}</b><span><E.Text path={`items.${shown}.name`} /><small><E.Text path={`items.${shown}.text`} /></small></span></figcaption> : null}
            </figure>
            <div className="kit-thumbs">
              {items.map((item, i) => (
                <button key={i} type="button" aria-label={item.name} aria-pressed={i === shown} onClick={() => go(i)}>
                  <Image src={item.image} alt="" fill sizes="120px" style={{ objectPosition: crop(i) }} />
                  <E.Image path={`items.${i}.image`} />
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="pt-head" data-a="up">
              <p className="pt-kicker"><E.Text path="kicker" /></p>
              <h2 id="pt-kit-h"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2>
              <p><E.Text path="lead" /></p>
            </div>
            <ul className="kit-list">
              {items.map((_, i) => (
                <li key={i} data-on={i === at}>
                  <button type="button" onClick={() => go(i)}>
                    <small>{String(i + 1).padStart(2, "0")}</small>
                    <span><h3><E.Text path={`items.${i}.name`} /></h3><p><E.Text path={`items.${i}.text`} multiline /></p></span>
                  </button>
                  <E.Item path="items" index={i} />
                </li>
              ))}
              <E.Add path="items" label="Add equipment" />
            </ul>
          </div>
        </div>
        <SectionCta text={<E.Text path="ctaText" />} label={<E.Text path="cta" />} train="home" />
      </div>
    </section>
  );
}
