"use client";
import { useEffect, useState } from "react";

// Scroll Stack (after reactbits.dev/components/scroll-stack), applied to whole page sections.
// Each section fills the screen, stays put and fully clear for a short "hold", and only then does the next
// one slide over it while it eases back. A section taller than the screen scrolls until its bottom is seen first.
const SHRINK = 0.06;
const FADE = 0.55; // how far a covered section sinks into the dark ground behind it
const HOLD = 0.35; // fully clear scrolling before the next section arrives, as a share of the screen height
const RADIUS = 40; // corner radius of a section that is still arriving
const LAP = 40; // how far each section already overlaps the one above (its rounded corners)

// let a list or panel that scrolls on its own keep the wheel
const scrollsInside = (node, delta) => {
  for (let el = node; el && el !== document.body; el = el.parentElement) {
    if (el.scrollHeight <= el.clientHeight + 1 || !/auto|scroll/.test(getComputedStyle(el).overflowY)) continue;
    if (delta > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
  }
  return false;
};


// Rounded top corners for every section after the first, with no stacking: each laps 40px over the one above.
const roundSections = (home) => {
  const units = [...home.children].filter((el) => !["SCRIPT", "STYLE"].includes(el.tagName) && el.offsetHeight > 0 && !["fixed", "absolute"].includes(getComputedStyle(el).position));
  const touched = [];
  const keep = (el) => touched.push([el, el.getAttribute("style")]);
  const lapped = units.map((el, i) => i > 0 && parseFloat(getComputedStyle(el).marginTop) < -1); // already laps in its own CSS
  const plan = units.map((el) => {
    const cs = getComputedStyle(el);
    const bare = cs.backgroundColor === "rgba(0, 0, 0, 0)" && cs.backgroundImage === "none";
    return { pt: parseFloat(cs.paddingTop), pb: parseFloat(cs.paddingBottom), bare, pos: cs.position };
  });
  keep(home);
  home.style.background = "#07101b";
  units.forEach((el, i) => {
    keep(el);
    if (i < units.length - 1 && !lapped[i + 1]) el.style.paddingBottom = `${plan[i].pb + LAP}px`;
    if (i === 0) return;
    el.style.borderRadius = `${RADIUS}px ${RADIUS}px 0 0`;
    if (plan[i].pos === "static") el.style.position = "relative";
    if (plan[i].bare) el.style.background = "#fff";
    if (!lapped[i]) { el.style.marginTop = `-${LAP}px`; el.style.paddingTop = `${plan[i].pt + LAP}px`; }
  });
  return () => touched.forEach(([el, st]) => (st === null ? el.removeAttribute("style") : el.setAttribute("style", st)));
};

// `smallOnly` pages keep their ordinary scrolling on desktop
// `flow` pages hold long text, so on phones they stack the way desktop does (sections keep their own height) instead of being squeezed into one screen each
export default function SectionStack({ root = ".home", smallOnly = false, settle = false, round = false, flow = false }) {
  // bumped when a section is added or removed, so the stack never tracks one that has left the page
  const [version, setVersion] = useState(0);
  // phones and tablets (same query as app/fit.css): every section is exactly one screen
  const [phone, setSmall] = useState(false);
  const small = phone && !flow;
  useEffect(() => {
    const m = window.matchMedia("(max-width: 1279px), (pointer: coarse) and (max-width: 1366px)");
    const read = () => setSmall(m.matches);
    read();
    m.addEventListener("change", read);
    return () => m.removeEventListener("change", read);
  }, []);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const home = document.querySelector(root);
    if (!home) return;
    // wide screens of a `smallOnly` page keep ordinary scrolling, but with `round` every section after the first still opens with
    // rounded top corners lapping over the one above
    if (smallOnly && !small) return round ? roundSections(home) : undefined;
    const units = [...home.children]
      .flatMap((el) => (el.classList.contains("jn") || el.classList.contains("unit-group") ? [...el.children] : [el]))
      .filter((el) => el.offsetHeight > 0 && !["fixed", "absolute"].includes(getComputedStyle(el).position));
    // `round` pages: a dark ground behind the stack so the rounded corners show, and a solid colour on any section that had none
    const painted = [];
    if (round) {
      painted.push([home, home.style.background]);
      home.style.background = "#07101b";
      units.forEach((el) => {
        const cs = getComputedStyle(el);
        if (cs.backgroundColor === "rgba(0, 0, 0, 0)" && cs.backgroundImage === "none") { painted.push([el, el.style.background]); el.style.background = "#fff"; }
      });
    }
    const shown = units.map(() => 0); // eased progress, so the movement glides instead of stepping
    let tops = [];
    let head = 0;
    let frame = 0;

    // one snap point per section, so a swipe always comes to rest on a whole one
    const marks = small ? units.map(() => home.appendChild(Object.assign(document.createElement("i"), { className: "snap-mark", style: "top:0px" }))) : [];
    // shrink whatever still will not fit, as a last resort for short screens
    const fit = (el, screen) => {
      const kids = [...el.children].filter((k) => !["absolute", "fixed"].includes(getComputedStyle(k).position));
      kids.forEach((k) => { k.style.zoom = ""; });
      el.style.height = "";
      el.style.minHeight = "0";
      for (let n = 0, z = 1; n < 4 && el.scrollHeight > screen + 1; n++) {
        z *= Math.max(0.6, screen / el.scrollHeight);
        kids.forEach((k) => { k.style.zoom = z.toFixed(3); });
      }
      Object.assign(el.style, { height: `${screen}px`, minHeight: `${screen}px` });
    };

    const update = () => {
      frame = 0;
      let moving = false;
      const rects = units.map((el) => el.getBoundingClientRect().top);
      units.forEach((el, i) => {
        // Every section after the first arrives with rounded top corners, which square off smoothly, in step with the scroll,
        // as its top edge meets the header (or the top of the screen) and it settles in place.
        if (i > 0) {
          const span = Math.max(1, (window.innerHeight - head) * 0.4);
          const k = Math.min(1, Math.max(0, (rects[i] - tops[i]) / span));
          const r = Math.round(RADIUS * k * k * (3 - 2 * k) * 10) / 10;
          if (el.dataset.r !== String(r)) { el.dataset.r = String(r); el.style.borderRadius = `${r}px ${r}px 0 0`; }
        }
        if (i + 1 >= units.length) return;
        const bottom = tops[i] + el.offsetHeight - (small ? 0 : LAP);
        const goal = Math.min(1, Math.max(0, (bottom - rects[i + 1]) / Math.max(1, bottom - head)));
        let p = shown[i] + (goal - shown[i]) * 0.2;
        if (Math.abs(goal - p) < 0.002) p = goal;
        else moving = true;
        shown[i] = p;
        el.style.transform = p ? `scale(${(1 - p * SHRINK).toFixed(4)})` : "";
        // fully covered: gone, so it cannot show around the edges of the card shrinking above it
        // the covered section sinks into the dark ground and then fades out over the last stretch, so the corners of the arriving
        // section never show it vanish in a single frame
        el.style.opacity = !p ? "" : p > 0.999 ? "0" : ((1 - p * FADE) * (p > 0.8 ? (1 - p) / 0.2 : 1)).toFixed(3);
        el.style.pointerEvents = p > 0.999 ? "none" : "";
      });
      if (moving) schedule();
    };
    const schedule = () => { frame ||= requestAnimationFrame(update); };

    const measure = () => {
      head = document.querySelector("header")?.offsetHeight ?? 0; // its height once the bar above it has scrolled away
      const bar = document.querySelector(".mobile-bar")?.offsetHeight;
      const foot = small ? bar ?? 0 : window.innerWidth < 900 ? 70 : 0; // the phone bar along the bottom
      const screen = window.innerHeight - head - foot;
      if (small) {
        units.forEach((el, i) => {
          Object.assign(el.style, { position: "relative", top: "0px", marginTop: "0px", marginBottom: "0px", zIndex: i + 1, transform: "" });
          fit(el, screen);
        });
        // measured while still in normal flow, so wrappers and offsets are all accounted for
        const base = home.getBoundingClientRect().top;
        units.forEach((el, i) => {
          marks[i].style.top = `${el.getBoundingClientRect().top - base}px`;
          marks[i].style.scrollMarginTop = `${head}px`;
        });
        units.forEach((el) => Object.assign(el.style, { position: "sticky", top: `${head}px`, transformOrigin: "50% 0" }));
        tops = units.map(() => head);
        return schedule();
      }
      units.forEach((el, i) => {
        const last = i === units.length - 1;
        Object.assign(el.style, { position: "sticky", zIndex: i + 1, minHeight: last ? "" : `${screen}px`, marginBottom: last ? "" : `${Math.round(window.innerHeight * HOLD)}px` });
      });
      tops = units.map((el) => Math.min(head, window.innerHeight - foot - el.offsetHeight));
      units.forEach((el, i) => Object.assign(el.style, { top: `${tops[i]}px`, transformOrigin: `50% ${head - tops[i]}px` }));
      schedule();
    };

    // Paging: one wheel flick or swipe moves exactly one section, eases up and settles. A section taller than the screen scrolls to
    // its end first. A marker before each section records where it sits in the normal flow.
    let glide = 0;
    let busy = false;
    const pmarks = small ? [] : units.map((el) => el.parentNode.insertBefore(Object.assign(document.createElement("i"), { className: "pg-mark", style: "display:block;height:0;pointer-events:none" }), el));
    const geo = () => units.map((el, i) => {
      const top = pmarks[i].getBoundingClientRect().top + window.scrollY;
      const h = el.offsetHeight, vh = window.innerHeight - head;
      return { a: Math.round(top - head), end: Math.round(top - head + Math.max(0, h - vh)) };
    });
    const stop = () => { cancelAnimationFrame(glide); glide = 0; busy = false; };
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const goTo = (y) => {
      stop(); busy = true;
      const from = window.scrollY, dist = y - from, t0 = performance.now(), dur = Math.min(1500, 950 + Math.abs(dist) * 0.2);
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        window.scrollTo({ top: from + dist * ease(t), behavior: "instant" });
        if (t < 1) glide = requestAnimationFrame(tick); else { glide = 0; setTimeout(() => { busy = false; }, 90); }
      };
      glide = requestAnimationFrame(tick);
    };
    // the section whose top we have passed, and where the next / previous stop is
    const target = (dir, y = window.scrollY) => {
      const g = geo();
      let i = 0;
      g.forEach((v, k) => { if (v.a <= y + 4) i = k; });
      if (dir > 0) {
        if (y < g[i].end - 4) return null; // still reading the tall section: native scroll
        if (i + 1 < g.length) return g[i + 1].a;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        return y < max - 4 ? max : null; // past the last section: on to the footer
      }
      if (y > g[i].a + 4 && y <= g[i].end + 4 && g[i].end > g[i].a) return null;
      if (y > g[i].end + 4) return g[i].end;
      return i > 0 ? g[i - 1].a : null;
    };
    const wheel = (e) => {
      if (small || e.defaultPrevented || e.ctrlKey || e.metaKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (getComputedStyle(document.body).overflowY === "hidden" || getComputedStyle(document.documentElement).overflowY === "hidden") return;
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);
      if (!delta || e.target.closest?.("dialog, [role='dialog']") || scrollsInside(e.target, delta)) return;
      if (busy) { e.preventDefault(); return; }
      if (Math.abs(delta) < 4) return;
      const to = target(Math.sign(delta));
      if (to === null) return;
      e.preventDefault();
      goTo(to);
    };
    let touchY = 0, touchFrom = 0, touchOn = false;
    const tstart = (e) => { touchY = e.touches[0].clientY; touchFrom = window.scrollY; touchOn = !small && !scrollsInside(e.target, 1) && !scrollsInside(e.target, -1); };
    const tend = (e) => {
      if (!touchOn) return;
      const dy = touchY - e.changedTouches[0].clientY;
      if (Math.abs(dy) < 40) return;
      const to = target(Math.sign(dy), touchFrom);
      if (to === null) return;
      goTo(to);
    };

    const changes = new MutationObserver(() => setVersion((v) => v + 1));
    [home, ...home.querySelectorAll(":scope > .jn")].forEach((el) => changes.observe(el, { childList: true }));
    const sizes = new ResizeObserver(measure);
    if (!small) units.forEach((el) => sizes.observe(el));
    else home.classList.add("is-fitted");
    window.addEventListener("resize", measure);
    // real tablets and phones change their visible height as the browser bars slide away, and turn on rotation
    window.addEventListener("orientationchange", measure);
    window.visualViewport?.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", stop);
    window.addEventListener("touchstart", tstart, { passive: true });
    window.addEventListener("touchend", tend, { passive: true });
    // Phones and tablets: one swipe moves one section. If a fling carries past a section (say the last one, straight on to the
    // footer), it is brought back to the section next to where it started.
    let rest = -1;
    let settleTimer = 0;
    const stops = () => [...marks.map((m) => Math.round(m.getBoundingClientRect().top + window.scrollY - head)), Math.max(0, document.documentElement.scrollHeight - window.innerHeight)];
    const nearest = (list, y) => list.reduce((best, v, i) => (Math.abs(v - y) < Math.abs(list[best] - y) ? i : best), 0);
    const settle = () => {
      settleTimer = 0;
      const list = stops();
      const at = nearest(list, window.scrollY);
      if (rest < 0 || Math.abs(at - rest) <= 1) { rest = at; return; }
      rest += Math.sign(at - rest);
      window.scrollTo({ top: list[rest], behavior: "smooth" });
    };
    const onSettle = () => { clearTimeout(settleTimer); settleTimer = setTimeout(settle, 160); };
    const startRest = small ? setTimeout(() => { rest = nearest(stops(), window.scrollY); }, 400) : 0;
    // (CSS scroll-snap with stop:always already rests on one section per swipe; the old JS pull-back fought it and yanked people down.)
    home.classList.add("is-stacked");
    measure();
    return () => {
      cancelAnimationFrame(frame);
      stop();
      sizes.disconnect();
      changes.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
      window.visualViewport?.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      clearTimeout(settleTimer);
      clearTimeout(startRest);
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("touchstart", tstart);
      window.removeEventListener("touchend", tend);
      pmarks.forEach((m) => m.remove());
      home.classList.remove("is-stacked", "is-fitted");
      painted.forEach(([el, bg]) => { el.style.background = bg; });
      marks.forEach((m) => m.remove());
      units.forEach((el) => [...el.children].forEach((k) => { k.style.zoom = ""; }));
      units.forEach((el) => Object.assign(el.style, { position: "", top: "", zIndex: "", minHeight: "", marginBottom: "", transformOrigin: "", transform: "", opacity: "", pointerEvents: "", height: "", marginTop: "", borderRadius: "", transition: "" }));
      units.forEach((el) => el.removeAttribute("data-r"));
    };
  }, [version, small, root, smallOnly, settle, round]);
  return null;
}
