"use client";
import Image from "next/image";
import Link from "next/link";
import Icon from "../Icon";
import useAutoStep from "./useAutoStep";

const MS = 2600;
// The training formats. The headline takes turns through one, two and a group: the cards that belong to that format light up.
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
