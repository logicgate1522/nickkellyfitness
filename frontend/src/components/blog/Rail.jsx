"use client";
import { useEffect, useState } from "react";
import { EnquireButton } from "../Enquiry";

// The contents, beside the article. It marks the part being read and fills as the reader goes down.
// Presentational: the words are the calling block's (`heading(i)`, `title`, `ask` and `cta` are its <E.Text> nodes,
// or plain strings in the draft preview). `ids` (the chapters' anchors) keeps its identity while they are unchanged.
export default function Rail({ ids, heading, title, ask, cta }) {
  const [at, setAt] = useState(0);
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      let i = 0;
      ids.forEach((id, n) => { if (document.getElementById(id)?.getBoundingClientRect().top < line) i = n; });
      setAt(i);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(read); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [ids]);
  return (
    <aside className="kba-rail">
      <nav aria-label="In this article">
        <p>{title}</p>
        <ol>
          {ids.map((id, i) => <li key={i} data-on={i === at} data-done={i < at}><a href={`#${id}`} aria-current={i === at ? "location" : undefined}>{heading(i)}</a></li>)}
        </ol>
      </nav>
      <div className="kba-ask">
        <p>{ask}</p>
        <EnquireButton className="kb-btn">{cta}</EnquireButton>
      </div>
    </aside>
  );
}
