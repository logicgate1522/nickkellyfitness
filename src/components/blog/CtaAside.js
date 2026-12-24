"use client";
import { useEffect, useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { site } from "@/lib/site";

const SWING = 2400, REPS = 12;
const ECG = "M0 40 L30 40 L38 40 L44 22 L52 58 L60 8 L68 66 L74 40 L110 40 L118 40 L124 28 L132 52 L138 40 L190 40 L198 40 L204 22 L212 58 L220 8 L228 66 L234 40 L270 40 L278 40 L284 28 L292 52 L298 40 L360 40";

// Sticky call to action beside the article, with a kettlebell swing, a rep ring and a heart trace.
export default function CtaAside({ service }) {
  const [reps, setReps] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setReps((r) => (r + 1) % (REPS + 1)), SWING);
    return () => clearInterval(id);
  }, []);
  const C = 2 * Math.PI * 28;
  return (
    <aside className="kbc" aria-label="Book a free consultation">
      <div className="kbc-card">
        <div className="kbc-stage" aria-hidden="true">
          <svg viewBox="0 0 300 230" className="kbc-svg">
            <defs>
              <radialGradient id="kbc-g" cx="50%" cy="45%" r="55%"><stop offset="0" stopColor="#1d6bd1" stopOpacity=".55" /><stop offset="1" stopColor="#07172b" stopOpacity="0" /></radialGradient>
              <linearGradient id="kbc-bell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3aa0ff" /><stop offset="1" stopColor="#0a4fa8" /></linearGradient>
              <clipPath id="kbc-ecg"><rect x="0" y="176" width="300" height="46" /></clipPath>
            </defs>
            <rect width="300" height="230" fill="url(#kbc-g)" />
            <path className="kbc-arc" d="M62 150 A128 128 0 0 0 238 150" />
            <ellipse className="kbc-shadow" cx="150" cy="170" rx="46" ry="6" />
            {[0.22, 0.1, 0].map((o, k) => (
              <g key={k} className="kbc-swing" style={{ "--d": `${-k * 0.09}s`, opacity: k ? 0.18 + k * -0.06 : 1 }}>
                <line x1="150" y1="18" x2="150" y2="116" className="kbc-rope" />
                <g transform="translate(150 140)">
                  <path d="M-13 -22 C-13 -42 13 -42 13 -22" className="kbc-handle" />
                  <circle r="27" fill={k ? "#4aa8ff" : "url(#kbc-bell)"} className="kbc-bellbody" />
                  {!k && <ellipse cx="-9" cy="-9" rx="8" ry="5" className="kbc-shine" />}
                </g>
              </g>
            ))}
            <circle cx="150" cy="18" r="5" className="kbc-pivot" />
            <g clipPath="url(#kbc-ecg)"><g className="kbc-trace"><path d={ECG} transform="translate(0 176)" className="kbc-ecgline" /><path d={ECG} transform="translate(360 176)" className="kbc-ecgline" /></g></g>
            <g transform="translate(256 46)">
              <circle r="28" className="kbc-ringbed" />
              <circle r="28" className="kbc-ring" style={{ strokeDasharray: C, strokeDashoffset: C * (1 - reps / REPS) }} transform="rotate(-90)" />
              <text y="3" textAnchor="middle" className="kbc-num">{reps}</text>
              <text y="19" textAnchor="middle" className="kbc-cap">REPS</text>
            </g>
          </svg>
        </div>
        <p className="kbc-kicker">Free 15-minute call</p>
        <h2>Train at home, with <em>Nick.</em></h2>
        <ul>
          <li><Icon name="check" size={16} />One-to-one, at your door</li>
          <li><Icon name="check" size={16} />All equipment supplied</li>
          <li><Icon name="check" size={16} />23 years&apos; coaching experience</li>
        </ul>
        <EnquireButton className="kb-btn" service={service}>Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
        <a className="kbc-call" href={site.phoneHref}>or call {site.phoneDisplay}</a>
      </div>
    </aside>
  );
}
