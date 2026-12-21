"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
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

// A comparison bar for choosing the site typeface, plus a floating switch that follows the visitor.
export default function FontSwitch() {
  const font = useSyncExternalStore(subscribeFont, () => document.documentElement.dataset.font || "manrope", () => "manrope");
  const [floating, setFloating] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    // the bar's real height right now (0 when it is hidden), so a resized window never leaves a gap above the header
    const bar = document.querySelector(".font-bar");
    const onScroll = () => {
      const barH = bar ? bar.offsetHeight : 0;
      root.style.setProperty("--bar-h", `${barH}px`);
      root.style.setProperty("--bar-top", `${Math.max(0, barH - window.scrollY)}px`);
      setFloating(window.scrollY > barH + 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  if (!site.fontCompare) return null;
  const pickFont = (id) => change("font", "nk-font", id);
  const otherFont = font === "manrope" ? "poppins" : "manrope";

  return (
    <>
      <aside className="font-bar" aria-label="Design options">
        <div className="wrap font-bar-inner">
          <p><strong>Compare</strong><span> · {fonts.find(([id]) => id === font)[2]}</span></p>
          <div className="fb-groups">
            <div className="fb-g"><span className="fb-l">Type</span><FontToggle current={font} onPick={pickFont} /></div>
          </div>
        </div>
      </aside>
      <button type="button" className="font-float" data-show={floating} tabIndex={floating ? 0 : -1} onClick={() => pickFont(otherFont)} aria-label={`Switch typeface to ${otherFont}`}>
        <span className="fs-aa" aria-hidden="true">Aa</span>
        <span>{font === "manrope" ? "Manrope" : "Poppins"} <em>→ try {otherFont === "manrope" ? "Manrope" : "Poppins"}</em></span>
      </button>
    </>
  );
}
