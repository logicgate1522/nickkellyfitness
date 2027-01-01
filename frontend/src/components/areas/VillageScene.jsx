"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import VideoLoop from "../motion/VideoLoop";

// "At a glance" as a cinematic scene. My footage plays full-bleed behind the section; three framed shots sit on
// separate depths and drift with the pointer; the three facts form a timeline that lights up in turn, and the shot
// that belongs to the lit fact steps forward. The villages around the town scroll slowly along the bottom.
// Every word is the village block's own: `data` = { ...data, E } of "village-<slug>"; `siblings` is the place list.
export default function VillageScene({ data, name, siblings, enquiry }) {
  const { E } = data;
  const root = useRef(null);
  const [seen, setSeen] = useState(false);
  const [at, setAt] = useState(0);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || hover || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setAt((a) => (a + 1) % 3), 4600);
    return () => clearTimeout(t);
  }, [at, seen, hover]);

  useEffect(() => {
    const el = root.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    const move = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const b = el.getBoundingClientRect();
        el.style.setProperty("--mx", (((e.clientX - b.left) / b.width) * 2 - 1).toFixed(3));
        el.style.setProperty("--my", (((e.clientY - b.top) / b.height) * 2 - 1).toFixed(3));
      });
    };
    el.addEventListener("pointermove", move);
    return () => { el.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="gx" ref={root} data-in={String(seen)} style={{ "--mx": 0, "--my": 0 }}>
      <div className="gx-bg" aria-hidden="true"><VideoLoop name="jetty" className="gx-bgvid" /></div>

      <div className="gx-main">
        <div className="gx-copy">
          <p className="gx-eyebrow"><E.Text path="glanceKicker" /></p>
          <h2 id="vl-glance-h" style={{ "--n": name.length + 9 }}><span><E.Text path="glanceTitle" /></span> <span><E.Text path="glanceTitle2" /><em><E.Text path="glanceTitleEm" /></em></span></h2>
          <ol className="gx-facts" data-at={at} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
            {data.glanceFacts.map((f, k) => (
              <li key={k} data-on={at === k} data-done={at > k} style={{ "--k": k }} onMouseEnter={() => setAt(k)}>
                <i aria-hidden="true"><b>0{k + 1}</b></i>
                <div><strong><E.Text path={`glanceFacts.${k}.t`} /></strong><small><E.Text path={`glanceFacts.${k}.s`} /></small><E.Item path="glanceFacts" index={k} /></div>
              </li>
            ))}
            <E.Add path="glanceFacts" label="Add fact" />
          </ol>
          <div className="gx-act">
            <EnquireButton className="x-btn x-btn-primary gx-cta" {...enquiry}><E.Text path="glanceCta" /> <Icon name="arrow" size={18} /></EnquireButton>
            <span><E.Text path="glanceNote" /></span>
          </div>
        </div>

        <div className="gx-collage" aria-hidden="true">
          <figure className="gx-card gx-a" data-on={at === 0}>
            <div className="gx-layer"><VideoLoop name="kettlebell" className="gx-media" /></div>
            <figcaption><Icon name="pin" size={14} /><E.Text path="shotHub" /></figcaption>
          </figure>
          <figure className="gx-card gx-b" data-on={at === 1}>
            <div className="gx-layer"><Image src="/photos/client-window.jpg" alt="" fill sizes="(max-width: 960px) 0px, 24vw" className="gx-media" style={{ objectPosition: "50% 30%" }} /></div>
            <figcaption><Icon name="home" size={14} /><E.Text path="shotHome" /></figcaption>
          </figure>
          <figure className="gx-card gx-c" data-on={at === 2}>
            <div className="gx-layer"><Image src="/photos/kit-coast.jpg" alt="" fill sizes="(max-width: 960px) 0px, 26vw" className="gx-media" /></div>
            <figcaption><E.Text path="shotKit" /></figcaption>
          </figure>
        </div>
      </div>

      {siblings.length > 0 && (
        <div className="gx-run">
          <p><E.Text path="alsoAround" /></p>
          <div className="gx-mask">
            <ul>
              {[0, 1].map((r) => siblings.map((s, k) => (
                <li key={`${r}-${k}`} aria-hidden={r === 1 ? true : undefined}><Link href={s.href} tabIndex={r === 1 ? -1 : undefined}>{s.label}</Link></li>
              )))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
