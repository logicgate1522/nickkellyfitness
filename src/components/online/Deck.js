"use client";
import Image from "next/image";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import VideoLoop from "../motion/VideoLoop";
import useAutoStep from "../private/useAutoStep";
import { site, waLink, waMessages } from "@/lib/site";

const icons = ["screen", "chat", "calendar", "check"];

// One picture for each question, in the order of the questions.
const media = [
  { img: "/photos/kit-garden.jpg", alt: "Kettlebells and resistance bands on a lawn" },
  { img: "/images/card-online.jpg", alt: "A coaching session over video on a laptop" },
  { video: "bandpull", alt: "Nick training with resistance bands by the sea" },
  { img: "/photos/group-mats.jpg", alt: "An outdoor fitness class on mats" },
];

// Questions as a deck of cards: the top one turns over to show its answer, then goes to the back.
export default function Deck({ items }) {
  const n = items.length;
  const { ref, step, play, still, go } = useAutoStep(n, 4800);
  const at = still ? 0 : step;
  return (
    <div className="dk" ref={ref}>
      <div className="dk-side">
        <p className="on-kicker">Questions</p>
        <h2 id="on-faq-h">Training <em>online.</em></h2>
        <ul>
          {items.map((f, i) => (
            <li key={f.q}>
              <button type="button" aria-pressed={i === at} onClick={() => go(i)}><span>0{i + 1}</span>{f.q}</button>
            </li>
          ))}
        </ul>
      </div>

      <div className="dk-media">
        {media.slice(0, n).map((m, i) => (
          <figure key={m.alt} data-on={i === at} aria-hidden={i !== at}>
            {m.video
              ? <VideoLoop name={m.video} label={m.alt} />
              : <Image src={m.img} alt={m.alt} fill sizes="(max-width: 900px) 100vw, 30vw" />}
          </figure>
        ))}
      </div>

      <div className="dk-stage">
        {items.map((f, i) => {
          const depth = (i - at + n) % n;
          return (
            <article key={f.q} className="dk-card" data-depth={depth} data-turn={depth === 0 && (play || still)} aria-hidden={depth !== 0} style={{ "--d": depth }}>
              <div className="dk-face dk-front">
                <span>Question 0{i + 1}</span>
                <b aria-hidden="true">?</b>
                <h3>{f.q}</h3>
              </div>
              <div className="dk-face dk-back">
                <span className="dk-ico"><Icon name={icons[i % icons.length]} size={26} /></span>
                <p className="dk-q">{f.q}</p>
                <p className="dk-a">{f.a.split(" ").map((w, j) => <span key={j} style={{ "--w": j }}>{w} </span>)}</p>
                <p className="dk-sign">Nick</p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="dk-cta">
        <div>
          <h3>Still have a question?</h3>
          <p>Start with a free 15-minute call. No obligation to continue.</p>
        </div>
        <div className="dk-btns">
          <EnquireButton train="online">Request a consultation <Icon name="arrow" size={18} /></EnquireButton>
          <a href={waLink(waMessages.online)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> WhatsApp Nick</a>
          <a href={site.phoneHref}>Call {site.phoneDisplay}</a>
        </div>
      </div>
    </div>
  );
}
