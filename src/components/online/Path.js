"use client";
import useAutoStep from "../private/useAutoStep";

// The service's steps on a line that fills by itself, one stop at a time.
export default function Path({ steps }) {
  const { ref, step, still } = useAutoStep(steps.length + 1, 1600);
  const at = still ? steps.length - 1 : Math.min(step, steps.length - 1);
  return (
    <ol className="on-path" ref={ref} style={{ "--p": at / (steps.length - 1) }}>
      {steps.map((s, i) => <li key={s} data-on={i <= at}><b>{i + 1}</b><p>{s}</p></li>)}
    </ol>
  );
}
