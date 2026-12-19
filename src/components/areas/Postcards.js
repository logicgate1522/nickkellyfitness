"use client";
import Image from "next/image";
import Link from "next/link";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";

const cards = [
  ["axminster", "Axminster", "Home base", "/photos/client-window.jpg"],
  ["honiton", "Honiton", "Under the Blackdown Hills", "/photos/client-garden-floor.jpg"],
  ["sidmouth", "Sidmouth", "Seafront and Sid valley", "/photos/coast-bands.jpg"],
  ["lyme-regis", "Lyme Regis", "Hills above the bay", "/photos/coast-press.jpg"],
];

// A small stack of postcards from the patch: the top one is dealt to the back every few seconds.
export default function Postcards() {
  const { ref, step, go } = useAutoStep(cards.length, 3200);
  const top = step % cards.length;
  return (
    <div className="pc" ref={ref}>
      <ul>
        {cards.map(([slug, name, line, photo], i) => {
          const d = (i - top + cards.length) % cards.length;
          return (
            <li key={slug} data-d={d} style={{ "--d": d }} inert={d !== 0 || undefined}>
              <Link href={`/areas/${slug}`}>
                <span className="pc-ph"><Image src={photo} alt="" fill sizes="(max-width: 900px) 80vw, 420px" loading="eager" /></span>
                <span className="pc-text"><small>{line}</small><b>{name}</b></span>
                <span className="pc-stamp" aria-hidden="true"><Icon name="pin" size={22} />NK</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="pc-dots">
        {cards.map(([slug, name], i) => <button key={slug} type="button" aria-label={`Show ${name}`} aria-pressed={i === top} onClick={() => go(i)} />)}
      </div>
    </div>
  );
}
