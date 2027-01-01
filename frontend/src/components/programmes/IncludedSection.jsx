"use client";
import { useCms } from "@/components/cms/useCms";
import Included from "./Included";

// /packages: "What's included" (block "packages-included"). The plan cards below it are the shared "programmes" block.
const defaults = {
  kicker: "What's included",
  title1: "Awaken 30,",
  title2: "Build 60",
  titleAnd: "and",
  title3: "Transform 90.",
  lead: "Three plans, with the price shown on each. The longer you commit, the more you save.",
};

export default function IncludedSection() {
  const { hidden, E, editButton } = useCms("packages-included", defaults, { label: "Programmes page: what's included" });
  if (hidden) return null;
  return (
    <section className="pg-sec pg-first pg-inc" id="included" aria-labelledby="pg-inc-h">
      {editButton}
      <div className="wrap">
        <div className="pg-head"><p className="pg-kicker"><E.Text path="kicker" /></p><h2 id="pg-inc-h"><span className="nw"><E.Text path="title1" /></span> <span className="nw"><E.Text path="title2" /></span> <E.Text path="titleAnd" /> <em className="nw"><E.Text path="title3" /></em></h2><p><E.Text path="lead" /></p></div>
        <Included />
      </div>
    </section>
  );
}
