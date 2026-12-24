"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "../Icon";
import "@/app/blog-list.css";

// Every article as an equal-size poster card. Cards drop in from above as they reach the lower part of the screen,
// and each landing gives the page a short shake. Choosing a topic deals the matching ones out again.
export default function Library({ items }) {
  const [topic, setTopic] = useState("All");
  const list = useRef(null);
  const topics = ["All", ...new Set(items.map((a) => a.category))];
  const shown = topic === "All" ? items : items.filter((a) => a.category === topic);

  useEffect(() => {
    const ul = list.current;
    if (!ul || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lastShake = -1e6, queued = false;
    const root = document.querySelector(".kb");
    const shake = () => {
      if (!root) return;
      root.classList.remove("kl-shake");
      void root.offsetWidth;
      root.classList.add("kl-shake");
      setTimeout(() => root.classList.remove("kl-shake"), 460);
    };
    const reveal = () => {
      queued = false;
      const cards = [...ul.children];
      const vh = window.innerHeight;
      const due = cards.filter((li) => li.dataset.in !== "true" && li.getBoundingClientRect().top < vh * (window.innerWidth < 640 ? 0.7 : 0.82));
      if (!due.length) return;
      const cols = getComputedStyle(ul).gridTemplateColumns.split(" ").length;
      let seen = false;
      due.forEach((li) => {
        const r = li.getBoundingClientRect();
        if (r.bottom > 0) seen = true;
        li.style.setProperty("--d", `${(cards.indexOf(li) % cols) * 90}ms`);
        li.dataset.in = "true";
      });
      const now = performance.now();
      if (seen && now - lastShake > 800) {
        lastShake = now;
        setTimeout(shake, 470 + (cols - 1) * 45);
      }
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(reveal); } };
    ask();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => { window.removeEventListener("scroll", ask); window.removeEventListener("resize", ask); };
  }, [topic]);

  return (
    <>
      <noscript><style>{".kl-grid > li{opacity:1!important;translate:none!important}"}</style></noscript>
      <div className="kb-topics" role="group" aria-label="Topics">
        {topics.map((t) => (
          <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)}>
            {t}<small>{t === "All" ? items.length : items.filter((a) => a.category === t).length}</small>
          </button>
        ))}
      </div>
      <ul className="kl-grid" key={topic} ref={list}>
        {shown.map((a, i) => (
          <li key={a.slug}>
            <Link href={`/blog/${a.slug}`} className="kl-card">
              <Image src={a.img} alt="" fill sizes="(max-width: 640px) 50vw, (max-width: 1200px) 33vw, 25vw" />
              <i className="kl-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</i>
              <span className="kl-chip">{a.category}</span>
              <span className="kl-info">
                <em><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" /><path d="M8 4.6V8l2.2 1.4" /></svg>{a.minutes} min read</em>
                <h3>{a.title}</h3>
                <span className="kl-desc">{a.description}</span>
                <span className="kl-go">Read article <b><Icon name="arrow" size={15} /></b></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
