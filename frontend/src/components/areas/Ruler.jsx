"use client";
import Link from "next/link";
import { useState } from "react";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";
import { places, areaPath } from "@/lib/areas";
import { HUB, miles } from "@/lib/geo";

const list = ["lyme-regis", "seaton", "honiton", "chard", "bridport", "crewkerne", "sidmouth", "exmouth"]
  .map((slug) => { const p = places.find((q) => q.slug === slug); return { ...p, mi: Math.round(miles(HUB, p)) }; })
  .sort((a, b) => a.mi - b.mi);
const MAX = list.at(-1).mi;

// How far is it? Pick a town and watch the drive from Axminster: one question, one answer.
// The towns and distances are the place list (lib/areas.js); the words are the /areas block's (`data` = { ...data, E }).
export default function Ruler({ data }) {
  const { E } = data;
  const [picked, setPicked] = useState(null);
  const { ref, step } = useAutoStep(list.length, 3000);
  const town = list.find((p) => p.slug === picked) ?? list[step % list.length];

  return (
    <div className="dist" ref={ref} style={{ "--f": town.mi / MAX }}>
      <p className="dist-ask"><E.Text path="rulerAsk" /></p>
      <div className="dist-pick" role="group" aria-label={data.rulerAsk}>
        {list.map((p) => <button key={p.slug} type="button" aria-pressed={p.slug === town.slug} onClick={() => setPicked(p.slug)}>{p.name}</button>)}
      </div>

      <p className="dist-read" aria-live={picked ? "polite" : "off"}>
        <span key={town.slug}><strong>{town.mi}</strong><E.Text path="rulerMiles" /></span>
        <small><E.Text path="rulerFrom" />{town.name}</small>
      </p>

      <div className="dist-road" aria-hidden="true">
        <div className="dist-lane">
          <span className="dist-home"><Icon name="home" size={16} /> <E.Text path="rulerHome" /></span>
          <i className="dist-done" />
          {list.map((p) => <i key={p.slug} className="dist-stop" style={{ left: `${(p.mi / MAX) * 100}%` }} />)}
          <span className="dist-car"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /></svg></span>
          <span className="dist-flag"><Icon name="pin" size={22} />{town.name}</span>
        </div>
      </div>

      <div className="dist-end">
        <p><Icon name="check" size={18} /> <E.Text path="rulerCovers" />{town.name}</p>
        <Link className="x-btn x-btn-white" href={areaPath(town.slug)}><E.Text path="rulerSee" />{town.name} <Icon name="arrow" size={18} /></Link>
      </div>
      <p className="dist-fine"><E.Text path="rulerFine" /></p>
    </div>
  );
}
