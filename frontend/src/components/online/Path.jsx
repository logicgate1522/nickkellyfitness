"use client";
import { getPath } from "@/lib/api";
import useAutoStep from "../private/useAutoStep";

// The service's steps on a line that fills by itself, one stop at a time.
// The steps are the calling block's: `data` = { ...data, E } and `path` names its list of strings; the block
// passes its list tools (`item={(n) => <E.Item …/>}`, `add={<E.Add …/>}`), like journey/Ask.
export default function Path({ data, path, item, add }) {
  const { E } = data;
  const steps = getPath(data, path) || [];
  const { ref, step, still } = useAutoStep(steps.length + 1, 1600);
  const at = still ? steps.length - 1 : Math.min(step, steps.length - 1);
  return (
    <ol className="on-path" ref={ref} style={{ "--p": at / Math.max(steps.length - 1, 1) }}>
      {steps.map((s, i) => <li key={i} data-on={i <= at}><b>{i + 1}</b><p><E.Text path={`${path}.${i}`} /></p>{item?.(i)}</li>)}
      {add}
    </ol>
  );
}
