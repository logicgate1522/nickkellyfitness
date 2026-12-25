"use client";
import { useEffect, useState } from "react";
import { EnquireButton } from "../Enquiry";

// The contents, beside the article. It marks the part being read and fills as the reader goes down.
export default function Rail({ items }) {
  const [at, setAt] = useState(0);
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      let i = 0;
      items.forEach(({ id }, n) => { if (document.getElementById(id)?.getBoundingClientRect().top < line) i = n; });
      setAt(i);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(read); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [items]);
  return (
    <aside className="kba-rail">
      <nav aria-label="In this article">
        <p>In this article</p>
        <ol>
          {items.map(({ h, id }, i) => <li key={id} data-on={i === at} data-done={i < at}><a href={`#${id}`} aria-current={i === at ? "location" : undefined}>{h}</a></li>)}
        </ol>
      </nav>
      <div className="kba-ask">
        <p>Questions about your own training?</p>
        <EnquireButton className="kb-btn">Book a free consultation</EnquireButton>
      </div>
    </aside>
  );
}
