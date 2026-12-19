"use client";
import Image from "next/image";
import Link from "next/link";
import Icon from "../Icon";
import useAutoStep from "./useAutoStep";

const MS = 2600;
// Where each of the four figures stands for one, two and four people.
const spots = [[210, 175, 120], [245, 245, 180], [175, 175, 240], [245, 245, 300]];
const shown = [1, 2, 4];

// A stick person doing jumping jacks: two poses swapped on a beat.
const Jack = () => (
  <>
    <g className="fm-a"><circle cx="0" cy="24" r="10" /><path d="M0 36v34M0 70l-8 34M0 70l8 34M0 44l-14 24M0 44l14 24" /></g>
    <g className="fm-b"><circle cx="0" cy="20" r="10" /><path d="M0 32v34M0 66l-24 34M0 66l24 34M0 40l-24-28M0 40l24-28" /></g>
  </>
);

// The training formats. The headline takes turns through one, two and a group: the figures regroup
// and the cards that belong to that format light up.
export default function Formats({ cards }) {
  const { ref, step, play, still } = useAutoStep(3, MS, 0.04);
  const on = (i) => !still && play && step === i;

  return (
    <div className="fm" ref={ref} data-play={play}>
      <div className="pt-head pt-mid" data-a="up">
        <p className="pt-kicker">Choose your format</p>
        <h2 id="pt-formats-h">
          <span className="fm-w" data-on={on(0)}>One-to-one,</span> <span className="fm-w" data-on={on(1)}>together,</span>{" "}
          <em>or a <span className="fm-w" data-on={on(2)}>private group.</span></em>
        </h2>
      </div>

      <svg className="fm-crew" viewBox="0 0 420 116" aria-hidden="true">
        <path className="fm-floor" d="M40 108h340" />
        {spots.map((x, i) => (
          <g key={i} className="fm-person" data-on={i < shown[step]} style={{ translate: `${x[step]}px 0`, "--i": i }}><Jack /></g>
        ))}
      </svg>

      <ul className="pt-cards">
        {cards.map((c, i) => (
          <li key={c.slug} data-a="deal" data-lit={on(c.group)} data-dim={!still && play && step !== c.group} style={{ "--i": i % 4, "--row": Math.floor(i / 4) }}>
            <Link href={`/${c.slug}`}>
              <Image src={c.img} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw" />
              <span className="pt-card-body"><small>{c.eyebrow}</small><h3>{c.name}</h3><span>{c.lead}</span></span>
              <span className="pt-card-go" aria-hidden="true"><Icon name="arrow" size={18} /></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
