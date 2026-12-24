"use client";
import Image from "next/image";
import useAutoStep from "./useAutoStep";

// One photograph for each line of kit, in the same order as the list, with where to hold the crop.
const photos = [
  ["/photos/client-overhead.jpg", "50% 30%"],
  ["/photos/client-window.jpg", "50% 45%"],
  ["/photos/kit-coast.jpg", "35% 50%"],
  ["/photos/partner-medball.jpg", "60% 40%"],
  ["/photos/nick-boxing.jpg", "55% 30%"],
  ["/images/card-private.jpg", "35% 50%"],
];

// The equipment as a quiet editorial list beside its photographs. The big picture follows the highlighted line.
export default function Kit({ items }) {
  const { ref, step, still, go } = useAutoStep(items.length, 3200);
  const at = still ? -1 : step;
  const shown = step % items.length;
  return (
    <div className="kit" ref={ref}>
      <div className="kit-gallery" data-a="up">
        <figure className="kit-photo">
          {photos.map(([src, pos], i) => <Image key={src} src={src} alt={i === shown ? items[i][0] : ""} fill sizes="(max-width: 900px) 100vw, 45vw" style={{ objectPosition: pos }} data-on={i === shown} />)}
          <figcaption key={shown}><b>{String(shown + 1).padStart(2, "0")}</b><span>{items[shown][0]}<small>{items[shown][1]}</small></span></figcaption>
        </figure>
        <div className="kit-thumbs">
          {photos.map(([src, pos], i) => (
            <button key={src} type="button" aria-label={items[i][0]} aria-pressed={i === shown} onClick={() => go(i)}>
              <Image src={src} alt="" fill sizes="120px" style={{ objectPosition: pos }} />
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className="pt-head" data-a="up">
          <p className="pt-kicker">Equipment I bring to you</p>
          <h2 id="pt-kit-h">A complete gym, <em>dropped at your door.</em></h2>
          <p>This is a selection. Sessions are kept varied and adapted to your needs and goals.</p>
        </div>
        <ul className="kit-list">
          {items.map(([name, text], i) => (
            <li key={name} data-on={i === at}>
              <button type="button" onClick={() => go(i)}>
                <small>{String(i + 1).padStart(2, "0")}</small>
                <span><h3>{name}</h3><p>{text}</p></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
