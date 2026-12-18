"use client";
import Image from "next/image";
import Stage from "./Stage";

// A pinned timeline: as the page scrolls, each chapter of Nick's career comes into focus.
export default function Journey({ items }) {
  const n = items.length;
  return (
    <Stage height={90 * n + 60} className="jr">
      <div className="wrap jr-grid">
        <div className="jr-left">
          <p className="x-tag"><i /> The journey</p>
          <h2>From 2003 to your front door.</h2>
          <div className="jr-years" aria-hidden="true">
            {items.map(([when], i) => <span key={when} style={{ "--a": i / n - 0.02, "--b": (i + 1) / n }}>{when}</span>)}
          </div>
          <div className="jr-bar" aria-hidden="true"><span /></div>
        </div>
        <div className="jr-right">
          <Image className="jr-cut" src="/media/nick-cutout.webp" alt="" width={600} height={632} sizes="320px" />
          <ol className="jr-items">
            {items.map(([when, what, text], i) => (
              <li key={when} style={{ "--a": i === 0 ? -0.2 : i / n - 0.02, "--b": i === n - 1 ? 1.2 : (i + 1) / n }}>
                <strong>{when}</strong><h3>{what}</h3><p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Stage>
  );
}
