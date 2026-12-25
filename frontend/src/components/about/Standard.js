"use client";
import Image from "next/image";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { site } from "@/lib/site";
import useAutoStep from "../private/useAutoStep";

// Four promises, each with its own photograph of Nick's coaching.
const promises = [
  { name: "Discretion", text: "Your goals and history stay between us.", img: "/photos/coast-look.jpg", pos: "50% 25%" },
  { name: "Preparation", text: "Every session is planned before I arrive.", img: "/photos/kit-coast.jpg", pos: "50% 45%" },
  { name: "Honesty", text: "If something isn't right for you, I'll say so.", img: "/images/nick-real.jpg", pos: "50% 30%" },
  { name: "Continuity", text: "You work with me, not whoever's on shift.", img: "/photos/coast-bands.jpg", pos: "50% 40%" },
];

const MS = 3000;

// A shorter close to the story: title and booking in one row, the four promises as picture cards below.
export default function Standard() {
  const { ref, step, play, still, go } = useAutoStep(promises.length, MS, 0.35);
  const at = still ? -1 : step;
  return (
    <section className="abx" ref={ref} aria-labelledby="expect-h" style={{ "--ms": `${MS}ms` }}>
      <div className="abx-head">
        <div>
          <p className="ab-kicker">04 · What you can expect</p>
          <h2 id="expect-h">Professional, private, <em>personal.</em></h2>
        </div>
        <div className="abx-book">
          <p>Meet me on a free 15-minute call.</p>
          <div className="ab-actions">
            <EnquireButton>Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
          </div>
        </div>
      </div>
      <ul>
        {promises.map(({ name, text, img, pos }, i) => (
          <li key={name} data-on={i === at} onMouseEnter={() => go(i)}>
            <div className="abx-pic">
              <Image src={img} alt="" fill sizes="(max-width: 900px) 50vw, 25vw" style={{ objectPosition: pos }} />
            </div>
            <h3>{name}</h3>
            <p>{text}</p>
            <i key={`bar-${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
          </li>
        ))}
      </ul>
    </section>
  );
}
