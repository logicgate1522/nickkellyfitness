"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { accents, defaultAccent } from "@/lib/accents";
import { site } from "@/lib/site";

const fonts = [
  ["manrope", "Manrope", "Sharper, more premium"],
  ["poppins", "Poppins", "Cleaner, more friendly"],
];

function watch(attr) {
  return (cb) => {
    const mo = new MutationObserver(cb);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: [attr] });
    return () => mo.disconnect();
  };
}
const subscribeFont = watch("data-font");
const subscribeAccent = watch("data-accent");

// Cross-fades between the two states where the browser supports it.
function change(attr, key, next) {
  const run = () => { document.documentElement.dataset[attr] = next; };
  if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(run);
  else run();
  try { localStorage.setItem(key, next); } catch {}
}

function FontToggle({ current, onPick, compact }) {
  return (
    <div className="fs-toggle" role="group" aria-label="Typeface">
      {fonts.map(([id, name]) => (
        <button key={id} type="button" data-f={id} aria-pressed={current === id} onClick={() => onPick(id)}>
          {compact ? name : <>{name}<small className="fs-aa" aria-hidden="true">Aa</small></>}
        </button>
      ))}
    </div>
  );
}

function AccentToggle({ current, onPick }) {
  return (
    <div className="ac-toggle" role="group" aria-label="Accent colour">
      {accents.map((a) => (
        <button key={a.id} type="button" data-a={a.id} aria-pressed={current === a.id} aria-label={`${a.name}: ${a.note}`} title={`${a.name}: ${a.note}`} onClick={() => onPick(a.id)}>
          <i style={{ background: a.dot }} aria-hidden="true" />
          <span>{a.name}</span>
        </button>
      ))}
    </div>
  );
}

// A comparison bar for choosing the site typeface and accent colour, plus floating switches that follow the visitor.
export default function FontSwitch() {
  const font = useSyncExternalStore(subscribeFont, () => document.documentElement.dataset.font || "manrope", () => "manrope");
  const accent = useSyncExternalStore(subscribeAccent, () => document.documentElement.dataset.accent || defaultAccent, () => defaultAccent);
  const [floating, setFloating] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const barH = site.fontCompare && window.innerWidth >= 640 ? 44 : 0;
    const onScroll = () => {
      root.style.setProperty("--bar-top", `${Math.max(0, barH - window.scrollY)}px`);
      setFloating(window.scrollY > barH + 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!site.fontCompare) return null;
  const pickFont = (id) => change("font", "nk-font", id);
  const pickAccent = (id) => change("accent", "nk-accent", id);
  const otherFont = font === "manrope" ? "poppins" : "manrope";
  const idx = accents.findIndex((a) => a.id === accent);
  const cur = accents[idx] ?? accents[0];
  const next = accents[(idx + 1) % accents.length];

  return (
    <>
      <aside className="font-bar" aria-label="Design options">
        <div className="wrap font-bar-inner">
          <p><strong>Compare</strong><span> · {fonts.find(([id]) => id === font)[2]} · {cur.note.toLowerCase()}</span></p>
          <div className="fb-groups">
            <div className="fb-g"><span className="fb-l">Type</span><FontToggle current={font} onPick={pickFont} /></div>
            <div className="fb-g"><span className="fb-l">Accent</span><AccentToggle current={accent} onPick={pickAccent} /></div>
          </div>
        </div>
      </aside>
      <button type="button" className="font-float" data-show={floating} tabIndex={floating ? 0 : -1} onClick={() => pickFont(otherFont)} aria-label={`Switch typeface to ${otherFont}`}>
        <span className="fs-aa" aria-hidden="true">Aa</span>
        <span>{font === "manrope" ? "Manrope" : "Poppins"} <em>→ try {otherFont === "manrope" ? "Manrope" : "Poppins"}</em></span>
      </button>
      <button type="button" className="font-float accent-float" data-show={floating} tabIndex={floating ? 0 : -1} onClick={() => pickAccent(next.id)} aria-label={`Switch accent colour to ${next.name}`}>
        <i className="af-dot" style={{ background: cur.dot }} aria-hidden="true" />
        <span>{cur.name} <em>→ try {next.name}</em></span>
      </button>
    </>
  );
}
