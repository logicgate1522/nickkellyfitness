"use client";
import useAutoStep from "../private/useAutoStep";
import { steps } from "@/lib/content";

const MS = 2600;

export default function Route() {
  const { ref, step, still, go } = useAutoStep(steps.length, MS, 0.3);
  const at = still ? steps.length - 1 : step;
  return (
    <div className="pg-route" ref={ref}>
      <ol>
        {steps.map(([title, text], i) => (
          <li key={title} data-on={i === at} data-done={i <= at} onMouseEnter={() => go(i)}>
            <span className="pg-num" aria-hidden="true">{i + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
