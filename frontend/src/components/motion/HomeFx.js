"use client";
import { useEffect, useRef } from "react";
import { useAdmin } from "@/components/cms/AdminProvider";

// One place for the page's scroll choreography. The markup carries data attributes and this reads them:
//   data-parallax="0.12"   drifts the element at a fraction of the scroll speed
//   data-clip              photo reveals with a clip-path wipe
//   data-stagger           children rise in one after another
//   data-reel              a horizontal strip that travels sideways as the page scrolls (desktop)
//   data-magnetic          a button that leans towards the pointer
// GSAP is imported after first paint so it never delays the hero. Everything is transform/opacity only,
// is reverted on unmount, and is skipped for reduced motion.
// Signed-in staff get every effect except the headline split: SplitText rewrites a heading's text nodes, which would
// cut the editable fields inside it into pieces. So the effects start once the session is known.
export default function HomeFx({ className, children }) {
  const root = useRef(null);
  const { checked, isAdmin } = useAdmin();
  useEffect(() => {
    if (!checked) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx;
    let cancelled = false;
    const start = async () => {
      const [{ default: gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);
      ctx = gsap.context(() => {
        const below = (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

        // The signature move: every headline drops in word by word like a dumbbell hitting the floor, then the line shudders.
        gsap.utils.toArray(".home h2").forEach((h) => {
          if (isAdmin || !below(h)) return;
          SplitText.create(h, {
            type: "words",
            autoSplit: true,
            onSplit(self) {
              gsap.set(self.words, { yPercent: -170, autoAlpha: 0, rotation: () => gsap.utils.random(-9, 9) });
              return gsap.timeline({ scrollTrigger: { trigger: h, start: "top 86%", once: true } })
                .to(self.words, { yPercent: 0, autoAlpha: 1, rotation: 0, duration: 0.95, ease: "bounce.out", stagger: 0.09 })
                .fromTo(h, { y: 0 }, { y: 5, duration: 0.06, repeat: 3, yoyo: true, ease: "power1.inOut", clearProps: "y" }, "-=0.5");
            },
          });
        });

        gsap.utils.toArray(".ch").forEach((el) => {
          gsap.fromTo(el, { "--ln": 0 }, { "--ln": 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
        });

        gsap.utils.toArray("[data-parallax]").forEach((el) => {
          const speed = parseFloat(el.dataset.parallax) || 0.1;
          gsap.fromTo(el, { yPercent: speed * 60 }, { yPercent: speed * -60, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });

        gsap.utils.toArray("[data-clip]").forEach((el) => {
          if (!below(el)) return;
          gsap.fromTo(el, { clipPath: "inset(0% 0% 100% 0% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.2, ease: "power3.inOut", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
          const img = el.querySelector("img, video");
          if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        });

        gsap.utils.toArray("[data-stagger]").forEach((group) => {
          if (!below(group)) return;
          gsap.from(group.children, { y: 44, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: group, start: "top 86%", once: true } });
        });

        const wide = window.matchMedia("(min-width: 900px)").matches;
        if (wide) {
          gsap.utils.toArray("[data-reel]").forEach((track) => {
            gsap.to(track, { x: () => -Math.max(0, track.scrollWidth - track.parentElement.clientWidth), ease: "none", scrollTrigger: { trigger: track.parentElement, start: "top 80%", end: "bottom 20%", scrub: 0.8, invalidateOnRefresh: true } });
          });
          gsap.utils.toArray("[data-magnetic]").forEach((el) => {
            const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
            const y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
            el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); x((e.clientX - (r.left + r.width / 2)) * 0.18); y((e.clientY - (r.top + r.height / 2)) * 0.28); });
            el.addEventListener("pointerleave", () => { x(0); y(0); });
          });
        }

        // Cards lean towards the pointer with a little depth.
        if (wide) {
          gsap.utils.toArray(".reel-card, .fin-tile, .hub-row a, .hs-chip").forEach((el) => {
            const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3" });
            const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3" });
            gsap.set(el, { transformPerspective: 800 });
            el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 8); rx(-((e.clientY - r.top) / r.height - 0.5) * 8); });
            el.addEventListener("pointerleave", () => { rx(0); ry(0); });
          });
        }

        // The hero eases back as the page is scrolled away from it.
        gsap.to(".nh-copy", { y: -50, ease: "none", scrollTrigger: { trigger: ".nh", start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".nh-media", { y: -40, ease: "none", scrollTrigger: { trigger: ".nh", start: "top top", end: "bottom top", scrub: true } });
      }, root);
    };
    const idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 300);
    return () => { cancelled = true; (window.cancelIdleCallback || clearTimeout)(idle); ctx?.revert(); };
  }, [checked, isAdmin]);
  return <div ref={root} className={className}>{children}</div>;
}
