"use client";
import Image from "next/image";
import useAutoStep from "../private/useAutoStep";
import { PROGRAMMES, programmesDefaults } from "@/lib/blocks/programmes";
import { useSharedBlock } from "@/lib/sharedBlock";

// The three programmes as a staircase: each one stands taller because it runs longer.
// The names are the shared "programmes" block's (display-only here: Included edits them on this page); the photos
// are the calling block's (`data` = { ...data, E }, list `climbPhotos`, one per programme).
export default function Climb({ data }) {
  const { E } = data;
  const { programmes } = useSharedBlock(PROGRAMMES, programmesDefaults);
  const { ref, step, still, go } = useAutoStep(programmes.length, 2600);
  const at = still ? programmes.length - 1 : step;
  return (
    <ol className="pg-climb" ref={ref}>
      {programmes.map((p, i) => {
        const n = data.climbPhotos[i] ? i : 0;
        return (
          <li key={i} data-on={i === at} data-lit={i <= at} style={{ "--i": i }} onMouseEnter={() => go(i)}>
            <a href={`#${String(p.name).toLowerCase()}`}>
              <Image src={data.climbPhotos[n]} alt="" fill loading="eager" sizes="(max-width: 900px) 33vw, 18vw" />
              <E.Image path={`climbPhotos.${n}`} />
              <b>{p.num}</b>
              <span>{p.name} {p.num}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
