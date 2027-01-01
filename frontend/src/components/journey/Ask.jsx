"use client";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { getPath } from "@/lib/api";
import Icon from "../Icon";
import SectionCta from "../SectionCta";
import useAutoStep from "../private/useAutoStep";


// A question is asked, I type, the answer arrives. Then the next one.
// The questions are the calling block's: `data` = { ...data, E } and `path` names its list of { q, a }; every
// question and answer is edited in place. The block passes its list tools: `item={(n) => <E.Item path=… index={n} />}`
// and `add={<E.Add path=… />}` (R30). `ctaText` / `ctaLabel` are the block's own words for the closing call to
// action (no CTA when they are left out).
export default function Ask({ data, path, item, add, ctaText, ctaLabel }) {
  const { E } = data;
  const items = getPath(data, path) || [];
  const [pick, setPick] = useState(null);
  const { ref, step, still } = useAutoStep(items.length * 6, 1100);
  const i = Math.min(pick ?? (still ? 0 : Math.floor(step / 6)), Math.max(items.length - 1, 0));
  const typing = pick === null && !still && step % 6 === 0;
  const f = items[i] || { q: "", a: "" };
  const list = useRef(null);
  const answerId = useId();
  // On phones the questions are a swipe row; keep the current one in view.
  useEffect(() => {
    const el = list.current?.children[i]?.firstElementChild;
    if (el && list.current.scrollWidth > list.current.clientWidth) list.current.scrollTo({ left: el.offsetLeft - 18, behavior: "smooth" });
  }, [i]);
  return (
    <div className="ask" ref={ref}>
      <ul className="ask-list" ref={list}>
        {items.map((x, n) => <li key={n}><button type="button" aria-pressed={n === i} aria-expanded={n === i} aria-controls={answerId} onClick={() => setPick(n)}><Icon name="chat" size={18} /><E.Text path={`${path}.${n}.q`} /></button>{item?.(n)}</li>)}
        {add}
      </ul>
      <div className="ask-chat" aria-live="polite" id={answerId}>
        <p className="ask-q" key={`q${i}`}><E.Text path={`${path}.${i}.q`} /></p>
        <div className="ask-row">
          <Image src="/media/nick-cutout.webp" alt="Nick Kelly" width={56} height={56} />
          {typing
            ? <p className="ask-a ask-typing" role="status" aria-label="Nick is typing"><i /><i /><i /></p>
            : <p className="ask-a" key={`a${i}`}><E.Text path={`${path}.${i}.a`} multiline /></p>}
        </div>
      </div>
      {ctaText ? <SectionCta text={ctaText} label={ctaLabel} /> : null}
    </div>
  );
}
