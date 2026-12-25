import Image from "next/image";
import Link from "next/link";
import Film from "@/components/about/Film";
import Intro from "@/components/about/Intro";
import Path from "@/components/about/Path";
import Standard from "@/components/about/Standard";
import Why from "@/components/about/Why";
import SectionStack from "@/components/motion/SectionStack";
import { JsonLd } from "@/components/sections";
import { pageMeta, personSchema } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Nick Kelly, Home Personal Trainer",
  description: "Meet Nick Kelly, a home personal trainer since 2003 who comes to your door. Ten years in Dubai, now coaching over-40s at home in Axminster and East Devon, and online.",
  path: "/about-nick",
});

export default function About() {
  return (
    <div className="ab">
      <JsonLd data={{ "@context": "https://schema.org", ...personSchema }} />

      <Film>
        <nav className="ab-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">About Nick</span></nav>
        <p className="ab-kicker">About me · 23 years coaching</p>
        <h1><span>I&apos;m Nick Kelly. 23 years</span> <em>of home personal training.</em></h1>
      </Film>

      <Intro />

      <Path />

      <Why />

      <Standard />
      <SectionStack root=".ab" settle round />
    </div>
  );
}
