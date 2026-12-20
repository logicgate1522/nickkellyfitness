"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Icon from "../Icon";

// Every article, as a magazine spread. Choosing a topic deals the matching ones out again.
export default function Library({ items }) {
  const [topic, setTopic] = useState("All");
  const topics = ["All", ...new Set(items.map((a) => a.category))];
  const shown = topic === "All" ? items : items.filter((a) => a.category === topic);
  return (
    <>
      <div className="kb-topics" role="group" aria-label="Topics">
        {topics.map((t) => (
          <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)}>
            {t}<small>{t === "All" ? items.length : items.filter((a) => a.category === t).length}</small>
          </button>
        ))}
      </div>
      <ul className="kb-grid" key={topic} data-all={topic === "All"}>
        {shown.map((a, i) => (
          <li key={a.slug} style={{ "--i": i % 4 }}>
            <Link href={`/blog/${a.slug}`}>
              <span className="kb-img"><Image src={a.img} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" /></span>
              <span className="kb-text">
                <small><b>{a.category}</b>{a.minutes} min read</small>
                <h3>{a.title}</h3>
                <span className="kb-desc">{a.description}</span>
                <em>Read the article <Icon name="arrow" size={16} /></em>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
