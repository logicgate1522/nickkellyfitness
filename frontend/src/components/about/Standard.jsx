"use client";
import Image from "next/image";

import { useCms } from "@/components/cms/useCms";
import { CTA } from "@/lib/cta";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";

// /about-nick, "What you can expect" (block "about-standard"): four promises, each with its own photograph of my
// coaching. The picture crops stay in code, by position.
const POS = ["50% 25%", "50% 45%", "50% 30%", "50% 40%"];
const defaults = {
  kicker: "04 · What you can expect",
  title: "Professional, private,",
  titleEm: "personal.",
  bookText: "Meet me on a free 15-minute call.",
  cta: CTA,
  promises: [
    { name: "Discretion", text: "Your goals and history stay between us.", image: "/photos/coast-look.jpg", imageAlt: "" },
    { name: "Preparation", text: "Every session is planned before I arrive.", image: "/photos/kit-coast.jpg", imageAlt: "" },
    { name: "Honesty", text: "If something isn't right for you, I'll say so.", image: "/images/nick-real.jpg", imageAlt: "" },
    { name: "Continuity", text: "You work with me, not whoever's on shift.", image: "/photos/coast-bands.jpg", imageAlt: "" },
  ],
};
const MS = 3000;

// A shorter close to the story: title and booking in one row, the four promises as picture cards below.
export default function Standard() {
  const { data, hidden, E, editButton } = useCms("about-standard", defaults, { label: "About: what you can expect" });
  const { ref, step, play, still, go } = useAutoStep(data.promises.length, MS, 0.35);
  if (hidden) return null;
  const at = still ? -1 : step;
  return (
    <section className="abx" ref={ref} aria-labelledby="expect-h" style={{ "--ms": `${MS}ms` }}>
      {editButton}
      <div className="abx-head">
        <div>
          <p className="ab-kicker"><E.Text path="kicker" /></p>
          <h2 id="expect-h"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2>
        </div>
        <div className="abx-book">
          <p><E.Text path="bookText" /></p>
          <div className="ab-actions">
            <EnquireButton><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
          </div>
        </div>
      </div>
      <ul>
        {data.promises.map((p, i) => (
          <li key={i} data-on={i === at} onMouseEnter={() => go(i)}>
            <div className="abx-pic">
              <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 900px) 50vw, 25vw" style={{ objectPosition: POS[i] || POS[0] }} />
              <E.Image path={`promises.${i}.image`} />
            </div>
            <h3><E.Text path={`promises.${i}.name`} /></h3>
            <p><E.Text path={`promises.${i}.text`} /></p>
            <i key={`bar-${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
            <E.Item path="promises" index={i} />
          </li>
        ))}
      </ul>
      <E.Add path="promises" label="Add promise" />
    </section>
  );
}
