"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Icon from "../Icon";
import SectionCta from "../SectionCta";
import useAutoStep from "../private/useAutoStep";


// A question is asked, I type, the answer arrives. Then the next one.
export default function Ask({ items, cta = true }) {
  const [pick, setPick] = useState(null);
  const { ref, step, still } = useAutoStep(items.length * 6, 1100);
  const i = pick ?? (still ? 0 : Math.floor(step / 6));
  const typing = pick === null && !still && step % 6 === 0;
  const f = items[i];
  const list = useRef(null);
  // On phones the questions are a swipe row; keep the current one in view.
  useEffect(() => {
    const el = list.current?.children[i]?.firstElementChild;
    if (el && list.current.scrollWidth > list.current.clientWidth) list.current.scrollTo({ left: el.offsetLeft - 18, behavior: "smooth" });
  }, [i]);
  return (
    <div className="ask" ref={ref}>
      <ul className="ask-list" ref={list}>
        {items.map((x, n) => <li key={x.q}><button type="button" aria-pressed={n === i} onClick={() => setPick(n)}><Icon name="chat" size={18} />{x.q}</button></li>)}
      </ul>
      <div className="ask-chat" aria-live="polite">
        <p className="ask-q" key={`q${i}`}>{f.q}</p>
        <div className="ask-row">
          <Image src="/media/nick-cutout.webp" alt="Nick Kelly" width={56} height={56} />
          {typing
            ? <p className="ask-a ask-typing" role="status" aria-label="Nick is typing"><i /><i /><i /></p>
            : <p className="ask-a" key={`a${i}`}>{f.a}</p>}
        </div>
      </div>
      {cta && <SectionCta text="Still unsure? Talk it through on a free 15-minute call." />}
    </div>
  );
}
