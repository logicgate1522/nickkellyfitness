"use client";

import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import VideoLoop from "@/components/motion/VideoLoop";
import { useCms } from "@/components/cms/useCms";
import { CTA } from "@/lib/cta";
import { useStable } from "@/lib/useStable";

// The closing call to action at the foot of inner pages. One shared block ("final-cta"); a page whose closing
// line differs passes its own `block` name with `overrides` (e.g. block="final-cta-online" overrides={{ title }}).
const FINAL = {
  tag: "Free 15-minute consultation",
  title: "Your strongest years are still ahead.",
  text: "A free 15-minute conversation about your goals. No obligation and no hard sell.",
  cta: CTA,
  tilesIntro: "Tap to start. It takes under a minute.",
  tiles: [
    { name: "Private training", hint: "At your home" },
    { name: "Online coaching", hint: "From anywhere" },
    { name: "Not sure yet", hint: "Let's talk it through" },
  ],
};
// Icon and booking preset per tile, by position (the words are the block's).
const TILE_KIT = [["home", "home"], ["screen", "online"], ["chat", "unsure"]];

export default function FinalCta({ block = "final-cta", overrides, train, town, service, video = "talk" }) {
  const defaults = useStable(overrides ? { ...FINAL, ...overrides } : FINAL);
  const { data, hidden, E, editButton } = useCms(block, defaults, { label: "Closing call to action (site-wide)", shared: true });
  if (hidden) return null;
  return (
    <section className="final-cta">
      {editButton}
      <VideoLoop name={video} className="final-video" />
      <div className="wrap final-grid">
        <Reveal>
          <p className="x-tag x-tag-dark"><i /> <E.Text path="tag" /></p>
          <h2><E.Text path="title" /></h2>
          <p className="lead"><E.Text path="text" /></p>
          <div className="actions">
            <EnquireButton className="x-btn x-btn-primary x-btn-pulse" train={train} town={town} service={service}><E.Text path="cta" /> <Icon name="arrow" /></EnquireButton>
          </div>
        </Reveal>
        <Reveal className="lead-tiles" delay={140}>
          <p><E.Text path="tilesIntro" /></p>
          {data.tiles.map((tile, i) => {
            const [icon, t] = TILE_KIT[i] || TILE_KIT[2];
            return (
              <EnquireButton key={i} className="lead-tile" train={t} town={t === "home" ? town : undefined} service={service}>
                <span className="lead-ico"><Icon name={icon} size={22} /></span>
                <span><strong><E.Text path={`tiles.${i}.name`} /></strong><small><E.Text path={`tiles.${i}.hint`} /></small></span>
                <E.Item path="tiles" index={i} />
                <Icon name="arrow" size={18} />
              </EnquireButton>
            );
          })}
          <E.Add path="tiles" label="Add tile" />
        </Reveal>
      </div>
    </section>
  );
}
