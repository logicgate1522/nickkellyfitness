"use client";
import { useEffect } from "react";

// Phones: the hero is laid out once, as designed, then scaled so its last row (the plans) ends exactly at the bottom of the first screen.
// Taller phone, larger hero. Shorter phone, smaller. Never gaps, never the next section peeking in.
const MARGIN = 22; // breathing room under the plans, inside the first screen

export default function HeroFit() {
  useEffect(() => {
    const nh = document.querySelector(".nh");
    const grid = nh?.querySelector(".nh-grid");
    const last = nh?.querySelector(".nh-plans");
    if (!nh || !grid || !last) return;
    const mq = window.matchMedia("(max-width: 899px)");
    const set = (k) => { grid.style.zoom = k; nh.style.setProperty("--fit", k); };
    const fit = () => {
      if (!mq.matches) { nh.style.removeProperty("--fit"); grid.style.removeProperty("zoom"); nh.dataset.fit = "off"; return; }
      const probe = document.createElement("div");
      probe.style.cssText = "position:fixed;top:0;height:100svh;width:1px;visibility:hidden;pointer-events:none";
      document.body.appendChild(probe);
      const screen = probe.offsetHeight; probe.remove();
      const target = screen - MARGIN; // where the last row should end, measured from the top of the page
      let lo = 0.5, hi = 1.7;
      for (let i = 0; i < 14; i++) {
        const mid = (lo + hi) / 2; set(mid);
        const bottom = last.getBoundingClientRect().bottom + window.scrollY;
        if (bottom > target) hi = mid; else lo = mid;
      }
      set(lo);
      nh.dataset.fit = "on";
    };
    let raf = 0;
    const later = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); };
    fit();
    document.fonts?.ready.then(later);
    // The stacking script adds its phone layout classes a moment after load, and the layout changes with them. Fit again each time.
    const home = nh.closest(".home") || document.body;
    const mo = new MutationObserver(later);
    mo.observe(home, { attributes: true, attributeFilter: ["class"] });
    const timers = [120, 400, 1000].map((t) => setTimeout(later, t));
    let w = window.innerWidth;
    const onResize = () => { if (window.innerWidth !== w) { w = window.innerWidth; later(); } };
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", later);
    window.addEventListener("load", later);
    return () => { cancelAnimationFrame(raf); mo.disconnect(); timers.forEach(clearTimeout); window.removeEventListener("resize", onResize); window.removeEventListener("orientationchange", later); window.removeEventListener("load", later); };
  }, []);
  return null;
}
