"use client";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";

import { useCms } from "@/components/cms/useCms";
import { CTA } from "@/lib/cta";
import { onlineServices } from "@/lib/content";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";

// /online-personal-training, "What's available" (block "online-choose"). Shown as a tree: the free call is the
// starting point, and the ways of training branch from it. Every word and picture is the block's (lib/content.js
// was the seed); the booking preset and picture crop of each card stay in code, by position.
const TOP_SLUG = "online-consultations";
const WAY_KIT = [
  { slug: "online-programmes", pos: "40% 55%" },
  { slug: "online-fitness-classes", pos: "40% 50%" },
];
const way = (slug) => onlineServices[slug];

const defaults = {
  kicker: "What's available",
  title: "Choose the support that",
  titleEm: "suits you.",
  text: "Find the line that sounds like you. Not sure? Start with the free call.",
  topImage: "/images/nick-real.jpg",
  topImageAlt: "Nick Kelly",
  topMinutes: "15",
  topMinutesUnit: "min",
  topTag: "Start here · free",
  topNeed: "You're not sure where to start?",
  topName: way(TOP_SLUG).name,
  topPoints: [...way(TOP_SLUG).points],
  topCta: CTA, // R29: the one primary call to action (was "Book a free call")
  topMore: "See how it works",
  topHref: `/online-personal-training/${TOP_SLUG}`,
  ways: [
    { tab: "Programmes", tag: "At your pace", need: "You'd rather train in your own time", name: way("online-programmes").name, points: [...way("online-programmes").points], cta: "Get my programme", more: "See how it works", href: "/online-personal-training/online-programmes", image: "/photos/client-garden-floor.jpg", imageAlt: "" },
    { tab: "Classes", tag: "Coming soon", need: "You'd enjoy training with others", name: way("online-fitness-classes").name, points: [...way("online-fitness-classes").points], cta: "Register interest", more: "See how it works", href: "/online-personal-training/online-fitness-classes", image: "/photos/group-mats.jpg", imageAlt: "" },
  ],
};
// from the middle of the top card down to the middle of each way
const paths = ["M600 0C600 45 300 15 300 64", "M600 0C600 45 900 15 900 64"];
const MS = 3500;

export default function Choose() {
  const { data, hidden, E, editButton } = useCms("online-choose", defaults, { label: "Online coaching: choose the support" });
  const ways = data.ways;
  const { ref, step, play, still, go } = useAutoStep(ways.length + 1, MS, 0.3);
  if (hidden) return null;
  const at = still ? 0 : step;
  const shown = at === 0 ? 0 : at - 1; // phones and tablets show one way at a time
  const top = way(TOP_SLUG);
  return (
    <section className="on-sec on-soft pw-choose" aria-labelledby="on-services-h">
      {editButton}
      <div className="wrap">
        <div className="on-head"><p className="on-kicker"><E.Text path="kicker" /></p><h2 id="on-services-h"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2>
          <p><E.Text path="text" /></p>
        </div>
        <div className="pw" ref={ref} style={{ "--ms": `${MS}ms` }}>
          <article className="pw-top" data-on={at === 0} onMouseEnter={() => go(0)}>
            <div className="pw-face">
              <Image src={data.topImage} alt={data.topImageAlt} width={120} height={120} />
              <E.Image path="topImage" />
              <p aria-hidden="true"><b><E.Text path="topMinutes" /></b><E.Text path="topMinutesUnit" /></p>
            </div>
            <div>
              <span className="pw-tag"><E.Text path="topTag" /></span>
              <h3><E.Text path="topNeed" /></h3>
              <p>
                <E.Text path="topName" />{": "}
                {data.topPoints.map((p, k) => <Fragment key={k}>{k ? " · " : null}<E.Text path={`topPoints.${k}`} /><E.Item path="topPoints" index={k} /></Fragment>)}
                <E.Add path="topPoints" label="Add point" />
              </p>
            </div>
            <div className="pw-actions">
              <EnquireButton className="pw-cta" train={top.train} service={top.name}><E.Text path="topCta" /> <Icon name="arrow" size={18} /></EnquireButton>
              <Link href={data.topHref} aria-label={`${data.topName}: ${data.topMore}`}><E.Text path="topMore" /><E.Link path="topHref" /></Link>
            </div>
          </article>

          <svg className="pw-tree" viewBox="0 0 1200 64" preserveAspectRatio="none" aria-hidden="true">
            {paths.map((d, i) => <path key={i} className="pw-wire" d={d} />)}
            {paths.map((d, i) => <path key={`lit-${i}`} className="pw-lit" data-on={at === i + 1} d={d} pathLength="100" />)}
          </svg>

          <div className="pw-tabs" role="tablist" aria-label="Ways to train online">
            {ways.map((w, i) => (
              <button key={i} type="button" role="tab" aria-selected={shown === i} data-on={shown === i} onClick={() => go(i + 1)}><E.Text path={`ways.${i}.tab`} /><i key={`${shown === i}-${play}`} data-run={shown === i && play} aria-hidden="true" /></button>
            ))}
          </div>

          <ul>
            {ways.map((w, i) => {
              const kit = WAY_KIT[i] || WAY_KIT[0];
              const s = way(kit.slug);
              const on = at === i + 1;
              return (
                <li key={i} data-on={on} data-shown={shown === i} onMouseEnter={() => go(i + 1)} onClick={() => go(i + 1)}>
                  <div className="pw-pic">
                    <Image src={w.image} alt={w.imageAlt} fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectPosition: kit.pos }} />
                    <E.Image path={`ways.${i}.image`} />
                    <span className="pw-tag"><E.Text path={`ways.${i}.tag`} /></span>
                    <h3><E.Text path={`ways.${i}.need`} /></h3>
                  </div>
                  <div className="pw-body">
                    <p className="pw-name"><E.Text path={`ways.${i}.name`} /></p>
                    <ul>
                      {w.points.map((p, k) => <li key={k} style={{ "--k": k }}><Icon name="check" size={16} /><E.Text path={`ways.${i}.points.${k}`} /><E.Item path={`ways.${i}.points`} index={k} /></li>)}
                      <E.Add path={`ways.${i}.points`} label="Add point" />
                    </ul>
                    <div className="pw-actions">
                      <EnquireButton className="pw-cta" train={s.train} service={s.name}><E.Text path={`ways.${i}.cta`} /> <Icon name="arrow" size={18} /></EnquireButton>
                      <Link href={w.href} aria-label={`${w.name}: ${w.more}`}><E.Text path={`ways.${i}.more`} /><E.Link path={`ways.${i}.href`} /></Link>
                    </div>
                  </div>
                  <i key={`${on}-${play}`} data-run={on && play} aria-hidden="true" />
                  <E.Item path="ways" index={i} />
                </li>
              );
            })}
          </ul>
          <E.Add path="ways" label="Add way to train" />
        </div>
      </div>
    </section>
  );
}
