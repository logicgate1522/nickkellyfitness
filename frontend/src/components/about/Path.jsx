"use client";
import { useCms } from "@/components/cms/useCms";
import { CTA } from "@/lib/cta";
import VideoLoop from "../motion/VideoLoop";
import Chapter from "./Chapter";

// /about-nick, "How I got here" (block "about-path"). The footage of each stop stays in code, by position.
const FILMS = ["kettlebell", "bands", "jetty", "bandpull"];
const defaults = {
  num: "02",
  kicker: "How I got here",
  title: "From Scotland to",
  titleEm: "your front door.",
  stops: [
    { name: "Scotland", meta: "2003", text: "Coaching begins. The start of more than two decades of hands-on coaching: learning how different people train, and what each of them needs." },
    { name: "Dubai", meta: "10 years", text: "A decade with private clients, in an environment where high standards, discretion and personal attention were expected." },
    { name: "Devon", meta: "Today", text: "Bringing that international experience into clients' homes and gardens in Axminster and the South West, with every piece of equipment brought along." },
    { name: "Online", meta: "Next", text: "A personal plan from me, built around you, with a weekly check-in, wherever you happen to live." },
  ],
  ctaText: "Want to train with me? Start with a free call.",
  cta: CTA,
};

export default function Path() {
  const { data, hidden, E, editButton } = useCms("about-path", defaults, { label: "About: how I got here" });
  if (hidden) return null;
  return (
    <Chapter
      id="journey" editButton={editButton}
      num={<E.Text path="num" />} kicker={<E.Text path="kicker" />} title={<><E.Text path="title" /> <em><E.Text path="titleEm" /></em></>}
      items={data.stops.map((s, i) => ({
        name: <E.Text path={`stops.${i}.name`} />,
        meta: s.meta ? <E.Text path={`stops.${i}.meta`} /> : null,
        text: <E.Text path={`stops.${i}.text`} multiline />,
        media: <VideoLoop name={FILMS[i] || FILMS[0]} label={`${s.name}: ${s.meta}`} eager />,
        over: <p className="ab-big" aria-hidden="true">{s.meta}<span>{s.name}</span></p>,
      }))}
      item={(i) => <E.Item path="stops" index={i} />}
      add={<E.Add path="stops" label="Add stop" />}
      ctaText={<E.Text path="ctaText" />} ctaLabel={<E.Text path="cta" />}
    />
  );
}
