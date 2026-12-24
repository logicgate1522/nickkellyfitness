"use client";
import Image from "next/image";
import useAutoStep from "../private/useAutoStep";
import { programmes } from "@/lib/content";

const photos = ["/photos/coast-bands.jpg", "/photos/coast-press.jpg", "/photos/coast-lift.jpg"];

// The three programmes as a staircase: each one stands taller because it runs longer.
export default function Climb() {
  const { ref, step, still, go } = useAutoStep(3, 2600);
  const at = still ? 2 : step;
  return (
    <ol className="pg-climb" ref={ref}>
      {programmes.map((p, i) => (
        <li key={p.name} data-on={i === at} data-lit={i <= at} style={{ "--i": i }} onMouseEnter={() => go(i)}>
          <a href={`#${p.name.toLowerCase()}`}>
            <Image src={photos[i]} alt="" fill loading="eager" sizes="(max-width: 900px) 33vw, 18vw" />
            <b>{p.days}<small>days</small></b>
            <span>{p.name}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
