"use client";
import Image from "next/image";
import { useState } from "react";
import { useCms } from "@/components/cms/useCms";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { PROGRAMMES, programmesDefaults } from "@/lib/blocks/programmes";

// The three programmes as plan cards: a real still of the coaching, a tier meter, what is included and who it suits.
// The OWNER of the shared "programmes" block (Nick's own prices, R26): on / (variant "home") and /packages. Everything
// else that shows a price reads the same published block display-only (useSharedBlock).
export default function Included({ variant = "page" }) {
  const { data, hidden, E, editButton, editMode } = useCms(PROGRAMMES, programmesDefaults, { label: "Coaching programmes and prices", shared: true });
  const [mode, setMode] = useState(0);
  if (hidden) return null;
  const at = data.modes[mode] ? mode : 0;
  const m = data.modes[at] || { plans: [] };
  return (
    <div className="inc" data-variant={variant}>
      {editButton}
      <div className="inc-mode" role="group" aria-label="Choose training type">
        {data.modes.map((x, k) => (
          // With editing on, clicking a label edits it; focusing it also switches to that mode's prices.
          <button key={k} type="button" aria-pressed={at === k} onClick={() => setMode(k)} onFocus={editMode ? () => setMode(k) : undefined}><b><E.Text path={`modes.${k}.label`} /></b><span><E.Text path={`modes.${k}.sub`} /></span><E.Item path="modes" index={k} /></button>
        ))}
        <E.Add path="modes" label="Add training type" />
      </div>
      <ul className="inc-grid">
        {data.programmes.map((p, i) => {
          const pl = m.plans?.[i] || {};
          const plan = `modes.${at}.plans.${i}`;
          return (
          <li key={i} className="inc-card" data-n={i}>
            <figure className="inc-photo">
              <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 900px) 84vw, 30vw" />
              <E.Image path={`programmes.${i}.image`} />
              <figcaption><b>{p.months}</b> <E.Text path={`programmes.${i}.monthsUnit`} /></figcaption>
            </figure>
            <div className="inc-body">
              <p className="inc-meter" aria-label={`${data.stepWord} ${i + 1} of 3`}>{[0, 1, 2].map((_, b) => <i key={b} data-on={b <= i} />)}<span><E.Text path="stepWord" /> {i + 1}</span></p>
              <h3><E.Text path={`programmes.${i}.name`} /> <em><E.Text path={`programmes.${i}.num`} /></em></h3>
              {p.badge ? <p className="inc-badge"><E.Text path={`programmes.${i}.badge`} /></p> : null}
              <div className="inc-price">
                <p className="inc-amount"><strong><E.Text path={`${plan}.monthly`} /></strong><span><E.Text path={`programmes.${i}.priceUnit`} /></span></p>
                <p className="inc-total">{pl.save ? <>{editMode ? <span><E.Text path={`${plan}.total`} /> <E.Text path="totalWord" /></span> : <><E.Text path={`${plan}.total`} /> <E.Text path="totalWord" /></>} <b><E.Text path="saveWord" /> <E.Text path={`${plan}.save`} /></b></> : <E.Text path="singleText" />}</p>
              </div>
              <p className="inc-label"><E.Text path={`programmes.${i}.label`} /></p>
              <p className="inc-line"><E.Text path={`programmes.${i}.line`} /></p>
              <ul className="inc-points">
                {p.points.map((_, k) => <li key={k}><E.Item path={`programmes.${i}.points`} index={k} /><Icon name="check" size={16} /><E.Text path={`programmes.${i}.points.${k}`} /></li>)}
                <E.Add path={`programmes.${i}.points`} label="Add point" />
              </ul>
              <p className="inc-for"><b><E.Text path="bestIf" /></b> <E.Text path={`programmes.${i}.for`} /></p>
              <EnquireButton className="inc-btn" service={`${p.name} ${p.num}${m.id === "partner" ? " (partner)" : ""}`} train="home"><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
            </div>
            <E.Item path="programmes" index={i} />
          </li>
          );
        })}
        <E.Add path="programmes" label="Add programme" />
      </ul>
      <div className="inc-all">
        <p><b><E.Text path="allTitle" /></b></p>
        <ul>
          {data.everyone.map((_, k) => <li key={k}><E.Item path="everyone" index={k} /><Icon name="check" size={16} /><E.Text path={`everyone.${k}`} /></li>)}
          <E.Add path="everyone" label="Add item" />
        </ul>
        <p className="inc-note"><E.Text path="note" /></p>
      </div>
    </div>
  );
}
