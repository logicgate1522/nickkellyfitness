import Image from "next/image";
import Link from "next/link";
import { CTA } from "@/lib/cta";

import { breadcrumbSchema } from "@/lib/schema";
import { EnquireButton } from "./Enquiry";
import Icon from "./Icon";
import Reveal from "./Reveal";
import VideoLoop from "./motion/VideoLoop";

// JSON-LD goes through the kit's one escaped renderer (R10).
import JsonLd from "@/components/seo/JsonLd";

export { JsonLd };

export function SectionHead({ eyebrow, title, children, center }) {
  return (
    <Reveal className={`section-head${center ? " center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p className="lead">{children}</p>}
    </Reveal>
  );
}

// Splits a plain-string title into words that rise into place.
function Words({ text }) {
  if (typeof text !== "string") return text;
  return text.split(" ").map((w, i) => <span key={i}><span className="x-w" style={{ "--i": i }}><span>{w}</span></span>{" "}</span>);
}

// Shared hero for inner pages, drawn from the calling block's data: `data = { ...data, E, editMode }` with
// crumbs [{label, href}], eyebrow, title, lead, cta, badgeNumber, badgeText (and optional chip, status, imageAlt).
// Every word is the block's own, edited in place (R2). Pass `video` (a clip in /public/media) for moving footage.
export function PageHero({ data, image = "/images/nick-coastal-training.jpg", position, video, train, goal, town, service }) {
  const { E } = data;
  const crumbs = data.crumbs || [];
  return (
    <section className="page-hero">
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => [c.label, c.href]))} />
      <div className="wrap page-hero-grid">
        <div className="page-hero-copy">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/"><E.Text path="home" /></Link></li>
              {crumbs.map((c, i) => (
                <li key={i}>{i === crumbs.length - 1 ? <span aria-current="page"><E.Text path={`crumbs.${i}.label`} /></span> : <Link href={c.href}><E.Text path={`crumbs.${i}.label`} /></Link>}</li>
              ))}
            </ol>
          </nav>
          {data.status && <span className="status-pill"><E.Text path="status" /></span>}
          <p className="x-tag"><i /> <E.Text path="eyebrow" /></p>
          <h1 className="x-split ph-title">{data.editMode ? <E.Text path="title" /> : <Words text={data.title} />}</h1>
          <p className="lead"><E.Text path="lead" /></p>
          <div className="actions">
            <EnquireButton className="x-btn x-btn-primary" train={train} goal={goal} town={town} service={service}><E.Text path="cta" /> <Icon name="arrow" /></EnquireButton>
          </div>
        </div>
        <div className="page-hero-media">
          {video
            ? <VideoLoop name={video} label={data.imageAlt} eager />
            : <><Image src={data.image || image} alt={data.imageAlt} fill sizes="(max-width: 900px) 100vw, 45vw" loading="eager" fetchPriority="high" style={{ objectPosition: position }} />{data.image ? <E.Image path="image" /> : null}</>}
          <span className="media-badge"><strong><E.Text path="badgeNumber" /></strong> <E.Text path="badgeText" /></span>
          {data.chip && <span className="ph-chip"><Icon name="pin" size={16} /> <E.Text path="chip" /></span>}
        </div>
      </div>
    </section>
  );
}

// The hero fields every PageHero block starts with (spread into the block's own defaults).
export const heroDefaults = {
  home: "Home",
  cta: CTA,
  badgeNumber: "23",
  badgeText: "years' coaching",
  imageAlt: "I training with a resistance cable beside the sea",
};

// Site-wide blocks, edited in place (client components): re-exported so pages keep one import.
export { default as Steps } from "./blocks/Steps";
export { default as FinalCta } from "./blocks/FinalCta";
