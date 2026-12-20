"use client";
import Image from "next/image";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { site } from "@/lib/site";
import useAutoStep from "../private/useAutoStep";

// Four promises. Each has its own photograph of Nick's coaching, with a small drawing that acts it out.
const Discretion = () => (
  <svg viewBox="0 0 200 140">
    <circle className="abp-wave" cx="100" cy="82" r="34" /><circle className="abp-wave abp-late" cx="100" cy="82" r="34" />
    <path className="abp-shackle" d="M78 68V46a22 22 0 0 1 44 0v22" />
    <rect className="abp-solid" x="66" y="66" width="68" height="52" rx="12" />
    <path className="abp-cut" d="M100 85a7 7 0 1 0 .1 0M100 92v12" />
  </svg>
);
const Preparation = () => (
  <svg viewBox="0 0 200 140">
    <rect className="abp-line" x="44" y="14" width="112" height="116" rx="14" />
    <rect className="abp-solid" x="76" y="6" width="48" height="16" rx="8" />
    {[46, 74, 102].map((y, i) => (
      <g key={y} style={{ "--d": `${i * 0.45}s` }}>
        <path className="abp-draw abp-tick" pathLength="100" d={`M60 ${y}l8 8 14-15`} />
        <path className="abp-draw" pathLength="100" d={`M94 ${y}h${[46, 34, 42][i]}`} />
      </g>
    ))}
  </svg>
);
const Honesty = () => (
  <svg viewBox="0 0 200 140">
    <path className="abp-line" d="M38 22h124a12 12 0 0 1 12 12v62a12 12 0 0 1-12 12H92l-30 24v-24H38a12 12 0 0 1-12-12V34a12 12 0 0 1 12-12z" />
    {[76, 100, 124].map((x, i) => <circle key={x} className="abp-dot" cx={x} cy="65" r="7" style={{ "--d": `${i * 0.18}s` }} />)}
    <path className="abp-draw abp-tick abp-answer" pathLength="100" d="M70 66l20 20 42-44" />
  </svg>
);
const Continuity = () => (
  <svg viewBox="0 0 200 140">
    <path className="abp-draw abp-tick abp-thread" pathLength="100" d="M22 104C45 104 45 58 70 58S95 104 118 104 143 36 178 36" />
    {[[22, 104], [70, 58], [118, 104], [178, 36]].map(([x, y], i) => (
      <g key={x} className="abp-node" style={{ "--d": `${i * 0.4}s` }}><circle cx={x} cy={y} r="15" /><text x={x} y={y + 4}>NK</text></g>
    ))}
  </svg>
);

const promises = [
  { name: "Discretion", text: "Your goals and history stay between us.", img: "/photos/coast-look.jpg", pos: "50% 30%", Scene: Discretion },
  { name: "Preparation", text: "Every session is planned before I arrive.", img: "/photos/kit-coast.jpg", pos: "50% 50%", Scene: Preparation },
  { name: "Honesty", text: "If something isn't right for you, I'll say so.", img: "/images/nick-real.jpg", pos: "50% 38%", Scene: Honesty },
  { name: "Continuity", text: "You work with me, not whoever's on shift.", img: "/photos/coast-bands.jpg", pos: "50% 35%", Scene: Continuity },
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
            <EnquireButton>Book my free call <Icon name="arrow" size={18} /></EnquireButton>
            <a href={site.phoneHref}>Call {site.phoneDisplay}</a>
          </div>
        </div>
      </div>
      <ul>
        {promises.map(({ name, text, img, pos, Scene }, i) => (
          <li key={name} data-on={i === at} onMouseEnter={() => go(i)}>
            <div className="abx-pic">
              <Image src={img} alt="" fill sizes="(max-width: 900px) 50vw, 25vw" style={{ objectPosition: pos }} />
              <div className="abp-badge" key={`${i === at}-${play}`} aria-hidden="true"><Scene /></div>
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
