"use client";
import Link from "next/link";

import { useCms } from "@/components/cms/useCms";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import { CTA } from "@/lib/cta";
import LiveNick from "./LiveNick";

// /online-personal-training: the hero (block "online-hero"), over the clip of me talking to camera.
const defaults = {
  home: "Home",
  crumb: "Online coaching",
  kicker: "Online personal coaching",
  title: "Online personal training,",
  titleEm: "wherever you are.",
  lead: "Personalised fitness, strength and wellbeing support with me, from the comfort of your own home. No geographical restrictions on enquiries.",
  cta: CTA,
  hear: "Hear from me",
  mute: "Mute",
};

export default function OnlineHero() {
  const { data, hidden, E, editButton, editMode } = useCms("online-hero", defaults, { label: "Online coaching: hero" });
  if (hidden) return null;
  // visitors: every word rises on its own; editors: the line is one editable field
  const words = String(data.title || "").split(" ");
  return (
    <section className="on-hero on-hero-live">
      {editButton}
      <LiveNick hear={<E.Text path="hear" />} mute={<E.Text path="mute" />} />
      <div className="wrap on-hero-grid">
        <div>
          <nav className="on-crumbs" aria-label="Breadcrumb"><Link href="/"><E.Text path="home" /></Link> / <span aria-current="page"><E.Text path="crumb" /></span></nav>
          <p className="on-kicker"><E.Text path="kicker" /></p>
          <h1>
            {editMode ? <><E.Text path="title" />{" "}</> : words.map((w, i) => <span key={i} className="on-word" style={{ "--i": i }}>{w} </span>)}
            <em className="on-word" style={{ "--i": words.length }}><E.Text path="titleEm" /></em>
          </h1>
          <p className="on-lead"><E.Text path="lead" /></p>
          <div className="on-actions">
            <EnquireButton train="online"><E.Text path="cta" /> <Icon name="arrow" /></EnquireButton>
          </div>
        </div>
      </div>
    </section>
  );
}
