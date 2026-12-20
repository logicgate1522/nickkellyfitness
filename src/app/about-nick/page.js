import Image from "next/image";
import Link from "next/link";
import Film from "@/components/about/Film";
import Path from "@/components/about/Path";
import Standard from "@/components/about/Standard";
import Why from "@/components/about/Why";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import SectionStack from "@/components/motion/SectionStack";
import { JsonLd } from "@/components/sections";
import { pageMeta, personSchema } from "@/lib/seo";
import { site, waLink, waMessages } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Nick Kelly, Personal Trainer",
  description: "Meet Nick Kelly: private personal trainer since 2003, ten years in Dubai, now coaching over-40s from Axminster and online.",
  path: "/about-nick",
});

export default function About() {
  return (
    <div className="ab">
      <JsonLd data={{ "@context": "https://schema.org", ...personSchema }} />

      <Film>
        <nav className="ab-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">About Nick</span></nav>
        <p className="ab-kicker">About Nick · 23 years coaching</p>
        <h1><span>Nick Kelly: 23 years</span> <em>of personal training.</em></h1>
        <div className="ab-actions">
          <EnquireButton>Talk to Nick <Icon name="arrow" size={18} /></EnquireButton>
          <a href={waLink(waMessages.default)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> WhatsApp</a>
        </div>
      </Film>

      <Path />

      <Why />

      <Standard />
      <SectionStack root=".ab" smallOnly />
    </div>
  );
}
