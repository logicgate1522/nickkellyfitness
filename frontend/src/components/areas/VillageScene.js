"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import VideoLoop from "../motion/VideoLoop";

// "At a glance" as a cinematic scene. Nick's footage plays full-bleed behind the section; three framed shots sit on
// separate depths and drift with the pointer; the three facts form a timeline that lights up in turn, and the shot
// that belongs to the lit fact steps forward. The villages around the town scroll slowly along the bottom.
export default function VillageScene({ name, hub, count, siblings, enquiry }) {
  const root = useRef(null);
  const [seen, setSeen] = useState(false);
  const [at, setAt] = useState(0);
  const [hover, setHover] = useState(false);

  const facts = [
    ["Covered from " + hub, `${count} villages on this round.`],
    ["Sessions at your home", "Indoors, in the garden or on the drive."],
    ["I bring everything", "All equipment supplied. 45 focused minutes."],
  ];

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
          <p className="gx-eyebrow">At a glance</p>
          <h2 id="vl-glance-h" style={{ "--n": name.length + 9 }}><span>Coaching that</span> <span>comes <em>to {name}.</em></span></h2>
          <ol className="gx-facts" data-at={at} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
            {facts.map(([t, s], k) => (
              <li key={t} data-on={at === k} data-done={at > k} style={{ "--k": k }} onMouseEnter={() => setAt(k)}>
                <i aria-hidden="true"><b>0{k + 1}</b></i>
                <div><strong>{t}</strong><small>{s}</small></div>
              </li>
            ))}
          </ol>
          <div className="gx-act">
            <EnquireButton className="x-btn x-btn-primary gx-cta" {...enquiry}>Book in {name} <Icon name="arrow" size={18} /></EnquireButton>
            <span>Free · 15 minutes · no obligation</span>
          </div>
        </div>

        <div className="gx-collage" aria-hidden="true">
          <figure className="gx-card gx-a" data-on={at === 0}>
            <div className="gx-layer"><VideoLoop name="kettlebell" className="gx-media" /></div>
            <figcaption><Icon name="pin" size={14} />{hub}</figcaption>
          </figure>
          <figure className="gx-card gx-b" data-on={at === 1}>
            <div className="gx-layer"><Image src="/photos/client-window.jpg" alt="" fill sizes="(max-width: 960px) 0px, 24vw" className="gx-media" style={{ objectPosition: "50% 30%" }} /></div>
            <figcaption><Icon name="home" size={14} />At home</figcaption>
          </figure>
          <figure className="gx-card gx-c" data-on={at === 2}>
            <div className="gx-layer"><Image src="/photos/kit-coast.jpg" alt="" fill sizes="(max-width: 960px) 0px, 26vw" className="gx-media" /></div>
            <figcaption><Icon name="dumbbell" size={14} />All the kit</figcaption>
          </figure>
        </div>
      </div>

      {siblings.length > 0 && (
        <div className="gx-run">
          <p>Also around {hub}</p>
          <div className="gx-mask">
            <ul>
              {[0, 1].map((r) => siblings.map((s) => (
                <li key={r + s.href} aria-hidden={r === 1 ? true : undefined}><Link href={s.href} tabIndex={r === 1 ? -1 : undefined}>{s.label}</Link></li>
              )))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
