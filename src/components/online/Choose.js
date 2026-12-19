"use client";
import Link from "next/link";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";
import { onlineServices } from "@/lib/content";

// Each option is introduced by the visitor's own situation, so it can be picked at a glance.
// The free consultation comes first because it is the answer for anyone who is unsure.
const options = [
  ["online-consultations", "You're not sure where to start", "Start free", "Book a free call"],
  ["live-one-to-one", "You want me watching and correcting you", "Live on video", "Request sessions"],
  ["online-programmes", "You'd rather train in your own time", "At your pace", "Get my programme"],
  ["online-fitness-classes", "You'd enjoy training with others", "Coming soon", "Register interest"],
];

const n = (count) => Array.from({ length: count }, (_, i) => i);
const art = {
  "online-consultations": <g><circle className="ch-track" cx="80" cy="60" r="40" /><circle className="ch-dial" cx="80" cy="60" r="40" pathLength="100" /><text x="80" y="68">15</text></g>,
  "live-one-to-one": <g><rect x="28" y="24" width="104" height="72" rx="12" /><g className="ch-squat"><circle cx="80" cy="44" r="7" /><path d="M80 52v18M80 70l-12 8 4 10M80 70l12 8-4 10M80 56l-16 8M80 56l16 8" /></g><circle className="ch-rec" cx="118" cy="38" r="5" /></g>,
  "online-programmes": <g>{n(3).map((i) => <g key={i} transform={`translate(0 ${i * 28})`}><rect x="34" y="24" width="18" height="18" rx="5" /><path className="ch-tick" style={{ "--i": i }} d="M38 33l4 4 7-8" pathLength="100" /><path className="ch-line" d={`M66 33h${[62, 46, 54][i]}`} /></g>)}</g>,
  "online-fitness-classes": <g>{n(6).map((i) => <g key={i} className="ch-mate" style={{ "--i": i }} transform={`translate(${44 + (i % 3) * 36} ${40 + Math.floor(i / 3) * 42})`}><circle cy="-9" r="7" /><path d="M-12 13c0-18 24-18 24 0" /></g>)}</g>,
};

export default function Choose() {
  const { ref, step, still, go } = useAutoStep(options.length, 3600);
  const at = still ? 0 : step;
  return (
    <ul className="ch-grid" ref={ref}>
      {options.map(([slug, need, tag, cta], i) => {
        const s = onlineServices[slug];
        return (
          <li key={slug} data-on={i === at} onMouseEnter={() => go(i)}>
            <span className="ch-tag">{tag}</span>
            <svg className="ch-art" viewBox="0 0 160 120" aria-hidden="true">{art[slug]}</svg>
            <p className="ch-if">Choose this if…</p>
            <h3>{need}</h3>
            <p className="ch-name">{s.name}</p>
            <ul>{s.points.map((p) => <li key={p}><Icon name="check" size={16} />{p}</li>)}</ul>
            <EnquireButton className="ch-cta" train={s.train} service={s.name}>{cta} <Icon name="arrow" size={18} /></EnquireButton>
            <Link className="ch-more" href={`/online-personal-training/${slug}`}>See how it works</Link>
          </li>
        );
      })}
    </ul>
  );
}
