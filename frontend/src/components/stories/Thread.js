"use client";
import { useState } from "react";
import useAutoStep from "../private/useAutoStep";

// Words that come up across the quotes, and who said them. Every match is in the client's own sentence.
const threads = [
  ["Confidence", ["Angela", "Laura", "Brittany"]],
  ["Strength", ["Angela", "Laura"]],
  ["Privacy", ["Simon", "Laura"]],
  ["Routine & structure", ["Laura", "Brittany"]],
];
const people = [["Angela", 15, 18], ["Simon", 85, 18], ["Laura", 15, 82], ["Brittany", 85, 82]];

export default function Thread() {
  const [picked, setPicked] = useState(null);
  const { ref, step } = useAutoStep(threads.length, 2500);
  const i = picked ?? step % threads.length;
  const [word, names] = threads[i];
  return (
    <div className="th" ref={ref}>
      <div className="th-words" role="group" aria-label="Choose a word">
        {threads.map(([w, who], k) => <button key={w} type="button" aria-pressed={k === i} onClick={() => setPicked(k)}>{w}<small>{who.length} of 4</small></button>)}
      </div>
      <div className="th-map">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {people.map(([name, x, y]) => <path key={name + i} data-on={names.includes(name) || undefined} d={`M50 50Q${x} 50 ${x} ${y}`} pathLength="100" />)}
        </svg>
        <p className="th-core" key={word}>{word}</p>
        {people.map(([name, x, y]) => <span key={name} data-on={names.includes(name) || undefined} style={{ left: `${x}%`, top: `${y}%` }}><i aria-hidden="true">{name[0]}</i>{name}</span>)}
        <p className="sr-only" aria-live={picked === null ? "off" : "polite"}>{word}: mentioned by {names.join(", ")}.</p>
      </div>
    </div>
  );
}
