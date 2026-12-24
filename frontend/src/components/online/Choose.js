"use client";
import Image from "next/image";
import Link from "next/link";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";
import { onlineServices } from "@/lib/content";

// Shown as a tree: the free call is the starting point, and three ways of training branch from it.
const top = ["online-consultations", "You're not sure where to start", "Start here · free", "Book a free call", "/images/nick-real.jpg"];
const ways = [
  ["live-one-to-one", "You want me watching and correcting you", "Live on video", "Request sessions", "/photos/client-pushup-home.jpg", "50% 60%"],
  ["online-programmes", "You'd rather train in your own time", "At your pace", "Get my programme", "/photos/client-garden-floor.jpg", "40% 55%"],
  ["online-fitness-classes", "You'd enjoy training with others", "Coming soon", "Register interest", "/photos/group-mats.jpg", "40% 50%"],
];
// from the middle of the top card down to the middle of each of the three
const tabs = ["One-to-one", "Programmes", "Classes"];
const paths = ["M600 0C600 45 200 15 200 64", "M600 0V64", "M600 0C600 45 1000 15 1000 64"];
const MS = 3500;

function Actions({ slug, cta }) {
  const s = onlineServices[slug];
  return (
    <div className="pw-actions">
      <EnquireButton className="pw-cta" train={s.train} service={s.name}>{cta} <Icon name="arrow" size={18} /></EnquireButton>
      <Link href={`/online-personal-training/${slug}`}>See how it works</Link>
    </div>
  );
}

export default function Choose() {
  const { ref, step, play, still, go } = useAutoStep(ways.length + 1, MS, 0.3);
  const at = still ? 0 : step;
  const shown = at === 0 ? 0 : at - 1; // phones and tablets show one way at a time
  const [slug, need, tag, cta, img] = top;
  return (
    <div className="pw" ref={ref} style={{ "--ms": `${MS}ms` }}>
      <article className="pw-top" data-on={at === 0} onMouseEnter={() => go(0)}>
        <div className="pw-face">
          <Image src={img} alt="Nick Kelly" width={120} height={120} />
          <p aria-hidden="true"><b>15</b>min</p>
        </div>
        <div>
          <span className="pw-tag">{tag}</span>
          <h3>{need}?</h3>
          <p>{onlineServices[slug].name}: {onlineServices[slug].points.join(" · ")}</p>
        </div>
        <Actions slug={slug} cta={cta} />
      </article>

      <svg className="pw-tree" viewBox="0 0 1200 64" preserveAspectRatio="none" aria-hidden="true">
        {paths.map((d) => <path key={d} className="pw-wire" d={d} />)}
        {paths.map((d, i) => <path key={`lit-${d}`} className="pw-lit" data-on={at === i + 1} d={d} pathLength="100" />)}
      </svg>

      <div className="pw-tabs" role="tablist" aria-label="Ways to train online">
        {tabs.map((t, i) => (
          <button key={t} type="button" role="tab" aria-selected={shown === i} data-on={shown === i} onClick={() => go(i + 1)}>{t}<i key={`${shown === i}-${play}`} data-run={shown === i && play} aria-hidden="true" /></button>
        ))}
      </div>

      <ul>
        {ways.map(([slug, need, tag, cta, img, pos], i) => {
          const s = onlineServices[slug];
          const on = at === i + 1;
          return (
            <li key={slug} data-on={on} data-shown={shown === i} onMouseEnter={() => go(i + 1)} onClick={() => go(i + 1)}>
              <div className="pw-pic">
                <Image src={img} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectPosition: pos }} />
                <span className="pw-tag">{tag}</span>
                <h3>{need}</h3>
              </div>
              <div className="pw-body">
                <p className="pw-name">{s.name}</p>
                <ul>{s.points.map((p, k) => <li key={p} style={{ "--k": k }}><Icon name="check" size={16} />{p}</li>)}</ul>
                <Actions slug={slug} cta={cta} />
              </div>
              <i key={`${on}-${play}`} data-run={on && play} aria-hidden="true" />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
