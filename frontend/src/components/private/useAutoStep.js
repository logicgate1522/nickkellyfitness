"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
const subscribe = (cb) => { const m = window.matchMedia(query); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };

// Plays `count` stages on a timer while the element is on screen, starting from the first each time it arrives.
// `still` is true for reduced motion: nothing runs and the finished picture is shown.
export default function useAutoStep(count, ms, visible = 0.25) {
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  const [play, setPlay] = useState(false);
  const [picked, setPicked] = useState(false);
  const go = useCallback((n) => { setPicked(true); setStep(n); }, []);
  const still = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);

  useEffect(() => {
    if (still) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= visible) setPlay(true);
      else if (e.intersectionRatio === 0) { setPlay(false); setStep(0); }
    }, { threshold: [0, visible] });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [still, visible]);

  useEffect(() => {
    if (!play) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % count), ms);
    return () => clearTimeout(id);
  }, [play, step, count, ms]);

  return { ref, step: still && !picked ? count - 1 : step, play, still, go };
}
