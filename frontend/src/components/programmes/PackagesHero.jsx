"use client";
import Link from "next/link";
import { useCms } from "@/components/cms/useCms";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { CTA } from "@/lib/cta";
import Climb from "./Climb";

// /packages: the opening screen (block "packages-hero"). The staircase beside it shows the shared programmes.
const defaults = {
  crumbHome: "Home",
  crumbHere: "Private coaching programmes",
  kicker: "Private coaching programmes · 1 · 2 · 3 months",
  title: "Private coaching",
  titleEm: "programmes.",
  lead: "Three programmes, one principle: a clear plan, honest accountability and progress that lasts.",
  cta: CTA,
  // cms-fixed-list: one photo per programme step, in the programmes' order (the programmes are added in their own block)
  climbPhotos: ["/photos/coast-bands.jpg", "/photos/coast-press.jpg", "/photos/coast-lift.jpg"],
};

export default function PackagesHero() {
  const { data, hidden, E, editButton, editMode } = useCms("packages-hero", defaults, { label: "Programmes page: opening" });
  if (hidden) return null;
  return (
    <section className="pg-hero">
      {editButton}
      <div className="wrap pg-two">
        <div>
          <nav className="pg-crumbs" aria-label="Breadcrumb"><Link href="/"><E.Text path="crumbHome" /></Link> / <span aria-current="page"><E.Text path="crumbHere" /></span></nav>
          <p className="pg-kicker"><E.Text path="kicker" /></p>
          <h1><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h1>
          <p className="pg-lead"><E.Text path="lead" /></p>
          <div className="pg-actions">
            <EnquireButton className="pg-btn"><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
          </div>
        </div>
        <Climb data={{ ...data, E, editMode }} />
      </div>
    </section>
  );
}
