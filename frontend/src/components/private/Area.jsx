"use client";
import { useCms } from "@/components/cms/useCms";
import CoverageChecker from "../CoverageChecker";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import Reach from "./Reach";
import { CTA } from "@/lib/cta";

const icons = ["pin", "home", "home"];

// "Am I in reach?" (block "private-area"): the facts, the coverage checker and the map of the patch.
const defaults = {
  kicker: "Where I train",
  title: "Am I",
  titleEm: "in reach?",
  text: "I'm based in Axminster and cover about 45 minutes' drive. Check your town in seconds.",
  facts: [
    { big: "45 min", small: "drive from Axminster" },
    { big: "3", small: "counties covered" },
    { big: "All kit", small: "brought to you" },
  ],
  // cms-fixed-list: the towns the checker offers as one-tap answers (their words are editable in place)
  quick: ["Honiton", "Sidmouth", "Seaton", "Lyme Regis", "Bridport", "Chard"],
  cta: CTA,
  mapLabel: "Map of towns around Axminster where Nick trains people at home",
  baseLabel: "AXMINSTER",
  // cms-fixed-list: each town is drawn at its real position on the map (the coordinates are in Reach.jsx, same order)
  towns: ["Honiton", "Sidmouth", "Seaton", "Lyme Regis", "Bridport", "Crewkerne", "Chard", "Taunton", "Exeter"],
  from: "Axminster",
  near: "Within my regular area",
  far: "By arrangement",
};

export default function Area() {
  const { data, hidden, E, editButton, editMode } = useCms("private-area", defaults, { label: "Private training page: am I in reach?" });
  if (hidden) return null;
  return (
    <section className="pt-sec pt-area" aria-labelledby="pt-area-h">
      {editButton}
      <div className="wrap pt-area-grid">
        <div data-a="up">
          <p className="pt-kicker"><E.Text path="kicker" /></p>
          <h2 id="pt-area-h"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2>
          <p className="pt-area-text"><E.Text path="text" /></p>
          <ul className="pt-facts">
            {data.facts.map((_, i) => (
              <li key={i}><Icon name={icons[i] || icons[1]} size={20} /><b><E.Text path={`facts.${i}.big`} /></b><span><E.Text path={`facts.${i}.small`} /></span><E.Item path="facts" index={i} /></li>
            ))}
            <E.Add path="facts" label="Add fact" />
          </ul>
          <CoverageChecker quick={data.quick} />
          <div className="pt-area-cta">
            <EnquireButton className="x-btn x-btn-primary" train="home"><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
          </div>
        </div>
        <div data-a="up"><Reach data={{ ...data, E, editMode }} /></div>
      </div>
    </section>
  );
}
