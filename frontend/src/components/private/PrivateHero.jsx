"use client";
import Link from "next/link";
import { useCms } from "@/components/cms/useCms";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { CTA } from "@/lib/cta";
import HeroStage from "./HeroStage";

// /private-personal-training: the opening screen (block "private-hero").
const defaults = {
  crumbHome: "Home",
  crumbHere: "Private training",
  kicker: "Home personal training",
  // cms-fixed-list: one word per animated piece of the headline (the design lights the last three); each word is editable
  headline: ["Private", "personal", "training", "at", "your", "home."],
  lead: "Experienced, personalised coaching for the over-40s, delivered in the privacy of your own home with all equipment provided.",
  cta: CTA,
  stats: [
    { big: "23", text: "years coaching" },
    { big: "45", text: "minute sessions" },
    { big: "~45", text: "minutes from Axminster" },
  ],
  videoLabel: "Nick Kelly training with resistance bands on a jetty by the sea",
  badge: "Band work",
};

export default function PrivateHero() {
  const { data, hidden, E, editButton } = useCms("private-hero", defaults, { label: "Private training page: opening" });
  if (hidden) return null;
  return (
    <div className="pt-first">
      {editButton}
      <section className="pt-hero">
        {/* cms-static: decorative outlined backdrop word, hidden from screen readers */}
        <span className="pt-ghost" aria-hidden="true">TRAIN</span>
        <div className="wrap pt-hero-grid">
          <div>
            <nav className="pt-crumbs" aria-label="Breadcrumb"><ol><li><Link href="/"><E.Text path="crumbHome" /></Link></li><li><span aria-current="page"><E.Text path="crumbHere" /></span></li></ol></nav>
            <p className="pt-kicker"><E.Text path="kicker" /></p>
            <h1>{data.headline.map((_, i) => <span key={i} style={{ "--i": i }}><E.Text path={`headline.${i}`} /> </span>)}</h1>
            <p className="pt-lead"><E.Text path="lead" /></p>
            <div className="pt-actions">
              <EnquireButton className="x-btn x-btn-primary" train="home"><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
            </div>
            <ul className="pt-stats">
              {data.stats.map((_, i) => <li key={i}><strong><E.Text path={`stats.${i}.big`} /></strong> <E.Text path={`stats.${i}.text`} /><E.Item path="stats" index={i} /></li>)}
              <E.Add path="stats" label="Add figure" />
            </ul>
          </div>
          <HeroStage label={data.videoLabel} badge={<E.Text path="badge" />} />
        </div>
      </section>
    </div>
  );
}
