"use client";
import { useEffect, useState } from "react";
import { useEnquire } from "../Enquiry";
import Icon from "../Icon";

// Desktop only: once the quiz has scrolled out of view, a slim prompt keeps the next step one click away.
export default function StickyStart() {
  const open = useEnquire();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const targets = [...document.querySelectorAll(".hs, .jn-end")];
    const seen = new Set();
    let last = window.scrollY;
    let up = false;
    const update = () => setShow(seen.size === 0 && up && window.scrollY > 700);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      update();
    });
    targets.forEach((t) => io.observe(t));
    // Only offered while scrolling back up, so it never covers what is being read.
    const onScroll = () => { const y = window.scrollY; if (Math.abs(y - last) > 8) { up = y < last; last = y; update(); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);
  return (
    <button type="button" onClick={() => open({})} className="sticky-start" data-show={show} tabIndex={show ? 0 : -1} aria-hidden={!show}>
      <span><i /> Free 15-minute consultation</span>
      <strong>Start in 30 seconds <Icon name="arrow" size={16} /></strong>
    </button>
  );
}
