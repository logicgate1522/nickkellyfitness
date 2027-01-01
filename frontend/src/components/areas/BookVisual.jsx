"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCms } from "@/components/cms/useCms";
import { CTA } from "@/lib/cta";
import Icon from "../Icon";
import { Head } from "./Shared";

// The booking panel on every area page: ONE shared block, "areas-book". The words that name the place come from the
// page's own block as ready nodes: `kicker`, `lead`, `plan` ("Your plan in …") and `come` ("I come to you in …");
// `photo` is that block's photo (`photoTool` its <E.Image>, when no other part of the page edits it).
const defaults = {
  title: "Coaching that fits ",
  titleEm: "your week.",
  planTitle: "Your week, built around you",
  planTag: "Shaped around your goals, your pace and your week",
  lines: [{ day: "Mon", text: "Strength" }, { day: "Wed", text: "Balance and mobility" }, { day: "Fri", text: "Full body" }],
  formTitle: "Book your free consultation",
  formText: "A free 15-minute call to talk through your goals. No obligation, and I reply personally.",
  points: ["All equipment supplied", "Free, no obligation"],
  cta: CTA,
};

// The left side answers the form on the right: the photo, the week and the session list, with the progress rail
// following the step. Training load is drawn as bars that rise like weight on a bar.
export default function Book({ kicker, lead, plan, come, photo, photoTool, position, service }) {
  const { data, hidden, E, editButton } = useCms("areas-book", defaults, { label: "Area pages: booking panel", shared: true });
  const root = useRef(null);
  const [on, setOn] = useState(false);
  const step = 0;

  useEffect(() => {
    if (!root.current) return undefined;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.2 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  if (hidden) return null;
  return (
    <section className="ar-sec ar-book" id="enquire" aria-labelledby="ar-book-h">
      {editButton}
      <div className="bs-wrap wrap" ref={root}>
        <div className="bs" data-on={String(on)} data-step={step}>
          <div className="bs-photos" aria-hidden="true">
            <Image src={photo} alt="" fill sizes="100vw" className="bs-img" data-show="true" style={{ objectPosition: position }} />
            {photoTool}
          </div>
          <div className="bs-shade" aria-hidden="true" />

          <div className="bs-head"><Head mid id="ar-book-h" kicker={kicker} title={<><E.Text path="title" /><em><E.Text path="titleEm" /></em></>}>{lead}</Head></div>
          <div className="bs-left" aria-live="polite">
            <div className="bs-plan">
              <p className="bs-label"><i />{plan}</p>
              <h3><E.Text path="planTitle" /></h3>
              <p className="bs-tag"><E.Text path="planTag" /></p>
              <ul className="bs-lines">
                {data.lines.map((l, k) => (
                  <li key={k} style={{ "--k": k }}>
                    <b><E.Text path={`lines.${k}.day`} /></b><span><E.Text path={`lines.${k}.text`} /></span><E.Item path="lines" index={k} />
                  </li>
                ))}
              </ul>
              <E.Add path="lines" label="Add day" />
            </div>
          </div>

          <div className="bs-form ar-wizard bs-cta" data-a="up">
            <h3><E.Text path="formTitle" /></h3>
            <p><E.Text path="formText" /></p>
            <ul>
              <li>{come}</li>
              {data.points.map((p, k) => <li key={k}><E.Text path={`points.${k}`} /><E.Item path="points" index={k} /></li>)}
            </ul>
            <E.Add path="points" label="Add point" />
            <Link className="x-btn x-btn-primary bs-go" href={`/book?${new URLSearchParams({ train: "home", service })}`}><E.Text path="cta" /> <Icon name="arrow" size={18} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
