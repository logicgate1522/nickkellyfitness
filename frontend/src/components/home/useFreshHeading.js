"use client";
import { useEffect, useRef, useState } from "react";

// Editing only. HomeFx splits the home page's headings into words for its entrance (gsap SplitText), which would
// cut an editable field into pieces (typing lands in the wrong word; React loses the nodes it owns). While editing,
// a heading that has been split is simply rebuilt, unsplit; switching editing on or off rebuilds it too.
// Visitors are untouched: their headings keep the animation.
// Use: const [headRef, headKey] = useFreshHeading(editMode); <h2 ref={headRef} key={headKey}>…</h2>
export default function useFreshHeading(editMode) {
  const ref = useRef(null);
  const [round, setRound] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!editMode || !el) return undefined;
    const split = () => [...el.querySelectorAll(".cms-editable")].some((f) => f.querySelector("div"));
    const check = () => { if (split()) setRound((n) => n + 1); };
    const watch = new MutationObserver(check);
    watch.observe(el, { childList: true, subtree: true });
    check();
    return () => watch.disconnect();
  }, [editMode, round]);
  return [ref, `${editMode ? "edit" : "view"}-${round}`];
}
