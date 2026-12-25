"use client";
import Image from "next/image";
import { useEffect } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";
import { programmes } from "@/lib/content";

const photos = ["/photos/client-window.jpg", "/photos/client-garden-floor.jpg", "/photos/client-overhead.jpg"];
const MS = 5000;

// One programme at a time, large: its length on the dial, what is in it and who it suits.
export default function Stage() {
  const { ref, step, play, still, go } = useAutoStep(programmes.length, MS, 0.35);
  const at = still ? 0 : step;
  // a link such as #build opens that programme
  useEffect(() => {
    const open = () => {
      const i = programmes.findIndex((p) => `#${p.name.toLowerCase()}` === window.location.hash);
      if (i >= 0) go(i);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [go]);
  return (
    <div className="pg-stage" ref={ref} style={{ "--ms": `${MS}ms` }}>
      {programmes.map((p) => <span key={p.name} id={p.name.toLowerCase()} className="pg-anchor" />)}
      <div className="pg-tabs" role="tablist" aria-label="Programmes">
        {programmes.map((p, i) => (
          <button key={p.name} type="button" role="tab" aria-selected={i === at} onClick={() => go(i)}>
            <b>{p.days}</b><span>{p.name}<small>{p.label}</small></span>
            <i key={`${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="pg-panels">
        {programmes.map((p, i) => (
          <article key={p.name} role="tabpanel" data-on={i === at} aria-hidden={i !== at} inert={i !== at}>
            <div className="pg-pic">
              <Image src={photos[i]} alt="" fill sizes="(max-width: 900px) 100vw, 45vw" />
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="50" />
                <circle className="pg-arc" cx="60" cy="60" r="50" pathLength="90" style={{ "--d": p.days }} />
                <text x="60" y="64">{p.days}</text><text className="pg-unit" x="60" y="82">DAYS</text>
              </svg>
            </div>
            <div className="pg-info">
              <h3>{p.name}</h3>
              <p className="pg-line">{p.line}</p>
              <ul>{p.points.map((x, k) => <li key={x} style={{ "--k": k }}><Icon name="check" size={18} /> {x}</li>)}</ul>
              <p className="pg-for"><strong>Right for you if</strong>{p.for}</p>
              <EnquireButton className="pg-btn" service={`${p.name} ${p.days}`}>Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
