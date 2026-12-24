(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/motion/SectionStack.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SectionStack
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
// Scroll Stack (after reactbits.dev/components/scroll-stack), applied to whole page sections.
// Each section fills the screen, stays put and fully clear for a short "hold", and only then does the next
// one slide over it while it eases back. A section taller than the screen scrolls until its bottom is seen first.
const SHRINK = 0.06;
const FADE = 0.55; // how far a covered section sinks into the dark ground behind it
const HOLD = 0.35; // fully clear scrolling before the next section arrives, as a share of the screen height
const LAP = 40; // how far each section already overlaps the one above (its rounded corners)
// let a list or panel that scrolls on its own keep the wheel
const scrollsInside = (node, delta)=>{
    for(let el = node; el && el !== document.body; el = el.parentElement){
        if (el.scrollHeight <= el.clientHeight + 1 || !/auto|scroll/.test(getComputedStyle(el).overflowY)) continue;
        if (delta > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
    }
    return false;
};
function SectionStack({ root = ".home", smallOnly = false }) {
    _s();
    // bumped when a section is added or removed, so the stack never tracks one that has left the page
    const [version, setVersion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // phones and tablets (same query as app/fit.css): every section is exactly one screen
    const [small, setSmall] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SectionStack.useEffect": ()=>{
            const m = window.matchMedia("(max-width: 1023px), (pointer: coarse) and (max-width: 1366px)");
            const read = {
                "SectionStack.useEffect.read": ()=>setSmall(m.matches)
            }["SectionStack.useEffect.read"];
            read();
            m.addEventListener("change", read);
            return ({
                "SectionStack.useEffect": ()=>m.removeEventListener("change", read)
            })["SectionStack.useEffect"];
        }
    }["SectionStack.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SectionStack.useEffect": ()=>{
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const home = document.querySelector(root);
            if (!home || smallOnly && !small) return;
            const units = [
                ...home.children
            ].flatMap({
                "SectionStack.useEffect.units": (el)=>el.classList.contains("jn") ? [
                        ...el.children
                    ] : [
                        el
                    ]
            }["SectionStack.useEffect.units"]).filter({
                "SectionStack.useEffect.units": (el)=>el.offsetHeight > 0 && ![
                        "fixed",
                        "absolute"
                    ].includes(getComputedStyle(el).position)
            }["SectionStack.useEffect.units"]);
            const shown = units.map({
                "SectionStack.useEffect.shown": ()=>0
            }["SectionStack.useEffect.shown"]); // eased progress, so the movement glides instead of stepping
            let tops = [];
            let head = 0;
            let frame = 0;
            // one snap point per section, so a swipe always comes to rest on a whole one
            const marks = small ? units.map({
                "SectionStack.useEffect": ()=>home.appendChild(Object.assign(document.createElement("i"), {
                        className: "snap-mark"
                    }))
            }["SectionStack.useEffect"]) : [];
            // shrink whatever still will not fit, as a last resort for short screens
            const fit = {
                "SectionStack.useEffect.fit": (el, screen)=>{
                    const kids = [
                        ...el.children
                    ].filter({
                        "SectionStack.useEffect.fit.kids": (k)=>![
                                "absolute",
                                "fixed"
                            ].includes(getComputedStyle(k).position)
                    }["SectionStack.useEffect.fit.kids"]);
                    kids.forEach({
                        "SectionStack.useEffect.fit": (k)=>{
                            k.style.zoom = "";
                        }
                    }["SectionStack.useEffect.fit"]);
                    el.style.height = "";
                    el.style.minHeight = "0";
                    for(let n = 0, z = 1; n < 4 && el.scrollHeight > screen + 1; n++){
                        z *= Math.max(0.6, screen / el.scrollHeight);
                        kids.forEach({
                            "SectionStack.useEffect.fit": (k)=>{
                                k.style.zoom = z.toFixed(3);
                            }
                        }["SectionStack.useEffect.fit"]);
                    }
                    Object.assign(el.style, {
                        height: `${screen}px`,
                        minHeight: `${screen}px`
                    });
                }
            }["SectionStack.useEffect.fit"];
            const update = {
                "SectionStack.useEffect.update": ()=>{
                    frame = 0;
                    let moving = false;
                    const rects = units.map({
                        "SectionStack.useEffect.update.rects": (el)=>el.getBoundingClientRect().top
                    }["SectionStack.useEffect.update.rects"]);
                    units.forEach({
                        "SectionStack.useEffect.update": (el, i)=>{
                            if (i + 1 >= units.length) return;
                            const bottom = tops[i] + el.offsetHeight - (small ? 0 : LAP);
                            const goal = Math.min(1, Math.max(0, (bottom - rects[i + 1]) / Math.max(1, bottom - head)));
                            let p = shown[i] + (goal - shown[i]) * 0.2;
                            if (Math.abs(goal - p) < 0.002) p = goal;
                            else moving = true;
                            shown[i] = p;
                            el.style.transform = p ? `scale(${(1 - p * SHRINK).toFixed(4)})` : "";
                            // fully covered: gone, so it cannot show around the edges of the card shrinking above it
                            el.style.opacity = !p ? "" : p > 0.999 ? "0" : (1 - p * FADE).toFixed(3);
                            el.style.pointerEvents = p > 0.999 ? "none" : "";
                        }
                    }["SectionStack.useEffect.update"]);
                    if (moving) schedule();
                }
            }["SectionStack.useEffect.update"];
            const schedule = {
                "SectionStack.useEffect.schedule": ()=>{
                    frame ||= requestAnimationFrame(update);
                }
            }["SectionStack.useEffect.schedule"];
            const measure = {
                "SectionStack.useEffect.measure": ()=>{
                    head = document.querySelector("header")?.offsetHeight ?? 0; // its height once the bar above it has scrolled away
                    const bar = document.querySelector(".mobile-bar")?.offsetHeight;
                    const foot = small ? bar ?? 0 : window.innerWidth < 900 ? 70 : 0; // the phone bar along the bottom
                    const screen = window.innerHeight - head - foot;
                    if (small) {
                        units.forEach({
                            "SectionStack.useEffect.measure": (el, i)=>{
                                Object.assign(el.style, {
                                    position: "relative",
                                    top: "0px",
                                    marginTop: "0px",
                                    marginBottom: "0px",
                                    zIndex: i + 1,
                                    transform: ""
                                });
                                fit(el, screen);
                            }
                        }["SectionStack.useEffect.measure"]);
                        // measured while still in normal flow, so wrappers and offsets are all accounted for
                        const base = home.getBoundingClientRect().top;
                        units.forEach({
                            "SectionStack.useEffect.measure": (el, i)=>{
                                marks[i].style.top = `${el.getBoundingClientRect().top - base}px`;
                                marks[i].style.scrollMarginTop = `${head}px`;
                            }
                        }["SectionStack.useEffect.measure"]);
                        units.forEach({
                            "SectionStack.useEffect.measure": (el)=>Object.assign(el.style, {
                                    position: "sticky",
                                    top: `${head}px`,
                                    transformOrigin: "50% 0"
                                })
                        }["SectionStack.useEffect.measure"]);
                        tops = units.map({
                            "SectionStack.useEffect.measure": ()=>head
                        }["SectionStack.useEffect.measure"]);
                        return schedule();
                    }
                    units.forEach({
                        "SectionStack.useEffect.measure": (el, i)=>{
                            const last = i === units.length - 1;
                            Object.assign(el.style, {
                                position: "sticky",
                                zIndex: i + 1,
                                minHeight: last ? "" : `${screen}px`,
                                marginBottom: last ? "" : `${Math.round(window.innerHeight * HOLD)}px`
                            });
                        }
                    }["SectionStack.useEffect.measure"]);
                    tops = units.map({
                        "SectionStack.useEffect.measure": (el)=>Math.min(head, window.innerHeight - foot - el.offsetHeight)
                    }["SectionStack.useEffect.measure"]);
                    units.forEach({
                        "SectionStack.useEffect.measure": (el, i)=>Object.assign(el.style, {
                                top: `${tops[i]}px`,
                                transformOrigin: `50% ${head - tops[i]}px`
                            })
                    }["SectionStack.useEffect.measure"]);
                    schedule();
                }
            }["SectionStack.useEffect.measure"];
            // Mouse-wheel smoothing, as in the original component. Touch, keys and the scrollbar stay native.
            let goalY = 0;
            let nowY = 0;
            let glide = 0;
            let before = 0;
            const stop = {
                "SectionStack.useEffect.stop": ()=>{
                    cancelAnimationFrame(glide);
                    glide = 0;
                }
            }["SectionStack.useEffect.stop"];
            const step = {
                "SectionStack.useEffect.step": (time)=>{
                    if (Math.abs(window.scrollY - nowY) > 3) return stop(); // something else moved the page: let it
                    nowY += (goalY - nowY) * (1 - Math.pow(0.88, Math.min(3, (time - before) / 16.7)));
                    before = time;
                    if (Math.abs(goalY - nowY) < 0.6) nowY = goalY;
                    window.scrollTo({
                        top: nowY,
                        behavior: "instant"
                    });
                    nowY = window.scrollY;
                    glide = Math.abs(goalY - nowY) < 1 ? 0 : requestAnimationFrame(step);
                }
            }["SectionStack.useEffect.step"];
            const wheel = {
                "SectionStack.useEffect.wheel": (e)=>{
                    if (small || e.defaultPrevented || e.ctrlKey || e.metaKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
                    if (getComputedStyle(document.body).overflowY === "hidden" || getComputedStyle(document.documentElement).overflowY === "hidden") return;
                    const delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);
                    if (!delta || e.target.closest?.("dialog, [role='dialog']") || scrollsInside(e.target, delta)) return;
                    e.preventDefault();
                    const max = document.documentElement.scrollHeight - window.innerHeight;
                    goalY = Math.min(max, Math.max(0, (glide ? goalY : window.scrollY) + delta));
                    if (!glide) {
                        nowY = window.scrollY;
                        before = performance.now();
                        glide = requestAnimationFrame(step);
                    }
                }
            }["SectionStack.useEffect.wheel"];
            const changes = new MutationObserver({
                "SectionStack.useEffect": ()=>setVersion({
                        "SectionStack.useEffect": (v)=>v + 1
                    }["SectionStack.useEffect"])
            }["SectionStack.useEffect"]);
            [
                home,
                ...home.querySelectorAll(":scope > .jn")
            ].forEach({
                "SectionStack.useEffect": (el)=>changes.observe(el, {
                        childList: true
                    })
            }["SectionStack.useEffect"]);
            const sizes = new ResizeObserver(measure);
            if (!small) units.forEach({
                "SectionStack.useEffect": (el)=>sizes.observe(el)
            }["SectionStack.useEffect"]);
            else home.classList.add("is-fitted");
            window.addEventListener("resize", measure);
            window.addEventListener("scroll", schedule, {
                passive: true
            });
            window.addEventListener("wheel", wheel, {
                passive: false
            });
            window.addEventListener("pointerdown", stop, {
                passive: true
            });
            window.addEventListener("keydown", stop);
            home.classList.add("is-stacked");
            measure();
            return ({
                "SectionStack.useEffect": ()=>{
                    cancelAnimationFrame(frame);
                    stop();
                    sizes.disconnect();
                    changes.disconnect();
                    window.removeEventListener("resize", measure);
                    window.removeEventListener("scroll", schedule);
                    window.removeEventListener("wheel", wheel);
                    window.removeEventListener("pointerdown", stop);
                    window.removeEventListener("keydown", stop);
                    home.classList.remove("is-stacked", "is-fitted");
                    marks.forEach({
                        "SectionStack.useEffect": (m)=>m.remove()
                    }["SectionStack.useEffect"]);
                    units.forEach({
                        "SectionStack.useEffect": (el)=>[
                                ...el.children
                            ].forEach({
                                "SectionStack.useEffect": (k)=>{
                                    k.style.zoom = "";
                                }
                            }["SectionStack.useEffect"])
                    }["SectionStack.useEffect"]);
                    units.forEach({
                        "SectionStack.useEffect": (el)=>Object.assign(el.style, {
                                position: "",
                                top: "",
                                zIndex: "",
                                minHeight: "",
                                marginBottom: "",
                                transformOrigin: "",
                                transform: "",
                                opacity: "",
                                pointerEvents: "",
                                height: "",
                                marginTop: ""
                            })
                    }["SectionStack.useEffect"]);
                }
            })["SectionStack.useEffect"];
        }
    }["SectionStack.useEffect"], [
        version,
        small,
        root,
        smallOnly
    ]);
    return null;
}
_s(SectionStack, "QdXxHXcPk9pgk7AgppZh31wh/L4=");
_c = SectionStack;
var _c;
__turbopack_context__.k.register(_c, "SectionStack");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/private/useAutoStep.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>useAutoStep
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
const query = "(prefers-reduced-motion: reduce)";
const subscribe = (cb)=>{
    const m = window.matchMedia(query);
    m.addEventListener("change", cb);
    return ()=>m.removeEventListener("change", cb);
};
function useAutoStep(count, ms, visible = 0.25) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [play, setPlay] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [picked, setPicked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const go = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useAutoStep.useCallback[go]": (n)=>{
            setPicked(true);
            setStep(n);
        }
    }["useAutoStep.useCallback[go]"], []);
    const still = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, {
        "useAutoStep.useSyncExternalStore[still]": ()=>window.matchMedia(query).matches
    }["useAutoStep.useSyncExternalStore[still]"], {
        "useAutoStep.useSyncExternalStore[still]": ()=>false
    }["useAutoStep.useSyncExternalStore[still]"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useAutoStep.useEffect": ()=>{
            if (still) return;
            const io = new IntersectionObserver({
                "useAutoStep.useEffect": ([e])=>{
                    if (e.intersectionRatio >= visible) setPlay(true);
                    else if (e.intersectionRatio === 0) {
                        setPlay(false);
                        setStep(0);
                    }
                }
            }["useAutoStep.useEffect"], {
                threshold: [
                    0,
                    visible
                ]
            });
            io.observe(ref.current);
            return ({
                "useAutoStep.useEffect": ()=>io.disconnect()
            })["useAutoStep.useEffect"];
        }
    }["useAutoStep.useEffect"], [
        still,
        visible
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useAutoStep.useEffect": ()=>{
            if (!play) return;
            const id = setTimeout({
                "useAutoStep.useEffect.id": ()=>setStep({
                        "useAutoStep.useEffect.id": (s)=>(s + 1) % count
                    }["useAutoStep.useEffect.id"])
            }["useAutoStep.useEffect.id"], ms);
            return ({
                "useAutoStep.useEffect": ()=>clearTimeout(id)
            })["useAutoStep.useEffect"];
        }
    }["useAutoStep.useEffect"], [
        play,
        step,
        count,
        ms
    ]);
    return {
        ref,
        step: still && !picked ? count - 1 : step,
        play,
        still,
        go
    };
}
_s(useAutoStep, "0TWEZkrrS8DQnVPerxpNNcMxClY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/programmes/Ask.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Ask
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$VideoLoop$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/VideoLoop.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/site.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
const MS = 6500;
const face = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
    src: "/media/nick-cutout.webp",
    alt: "",
    width: 40,
    height: 42
}, void 0, false, {
    fileName: "[project]/src/components/programmes/Ask.js",
    lineNumber: 10,
    columnNumber: 14
}, ("TURBOPACK compile-time value", void 0));
function Ask({ items }) {
    _s();
    const { ref, step, play, still, go } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(items.length, MS, 0.3);
    const at = still ? 0 : step;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pg-ask",
        ref: ref,
        style: {
            "--ms": `${MS}ms`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pg-nick",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$VideoLoop$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        name: "talk",
                        label: "Nick talking about his coaching"
                    }, void 0, false, {
                        fileName: "[project]/src/components/programmes/Ask.js",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pg-offer",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "Not sure which programme? Let's talk.",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "A free 15-minute conversation about your goals. No obligation and no hard sell."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/programmes/Ask.js",
                                        lineNumber: 21,
                                        columnNumber: 56
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/programmes/Ask.js",
                                lineNumber: 21,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                        className: "pg-btn",
                                        children: [
                                            "Book my free call ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                name: "arrow",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/programmes/Ask.js",
                                                lineNumber: 23,
                                                columnNumber: 65
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/programmes/Ask.js",
                                        lineNumber: 23,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        className: "pg-ghost",
                                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].phoneHref,
                                        children: [
                                            "Call ",
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].phoneDisplay
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/programmes/Ask.js",
                                        lineNumber: 24,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/programmes/Ask.js",
                                lineNumber: 22,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/programmes/Ask.js",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/programmes/Ask.js",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pg-chat",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pg-who",
                        children: [
                            face,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "Nick Kelly",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Your coach"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/programmes/Ask.js",
                                        lineNumber: 30,
                                        columnNumber: 52
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/programmes/Ask.js",
                                lineNumber: 30,
                                columnNumber: 39
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/programmes/Ask.js",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pg-thread",
                        children: items.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-on": i === at,
                                "aria-hidden": i !== at,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "pg-you",
                                        children: f.q
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/programmes/Ask.js",
                                        lineNumber: 34,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pg-reply",
                                        children: [
                                            face,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "pg-typing",
                                                "aria-hidden": "true",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                        fileName: "[project]/src/components/programmes/Ask.js",
                                                        lineNumber: 37,
                                                        columnNumber: 64
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                        fileName: "[project]/src/components/programmes/Ask.js",
                                                        lineNumber: 37,
                                                        columnNumber: 69
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                        fileName: "[project]/src/components/programmes/Ask.js",
                                                        lineNumber: 37,
                                                        columnNumber: 74
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/programmes/Ask.js",
                                                lineNumber: 37,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: f.a
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/programmes/Ask.js",
                                                lineNumber: 38,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/programmes/Ask.js",
                                        lineNumber: 35,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, `${f.q}-${i === at ? play : "off"}`, true, {
                                fileName: "[project]/src/components/programmes/Ask.js",
                                lineNumber: 33,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/programmes/Ask.js",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        "aria-label": "Questions",
                        children: items.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    "aria-pressed": i === at,
                                    onClick: ()=>go(i),
                                    children: [
                                        f.q,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            "data-run": i === at && play,
                                            "aria-hidden": "true"
                                        }, `${i === at}-${play}`, false, {
                                            fileName: "[project]/src/components/programmes/Ask.js",
                                            lineNumber: 48,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/programmes/Ask.js",
                                    lineNumber: 46,
                                    columnNumber: 15
                                }, this)
                            }, f.q, false, {
                                fileName: "[project]/src/components/programmes/Ask.js",
                                lineNumber: 45,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/programmes/Ask.js",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/programmes/Ask.js",
                lineNumber: 29,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/programmes/Ask.js",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_s(Ask, "vc/vJ09et8sR+0Aad8Y9yE3hJek=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = Ask;
var _c;
__turbopack_context__.k.register(_c, "Ask");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/programmes/Climb.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Climb
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/content.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const photos = [
    "/photos/coast-bands.jpg",
    "/photos/coast-press.jpg",
    "/photos/coast-lift.jpg"
];
function Climb() {
    _s();
    const { ref, step, still, go } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(3, 2600);
    const at = still ? 2 : step;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
        className: "pg-climb",
        ref: ref,
        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["programmes"].map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                "data-on": i === at,
                "data-lit": i <= at,
                style: {
                    "--i": i
                },
                onMouseEnter: ()=>go(i),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: `#${p.name.toLowerCase()}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: photos[i],
                            alt: "",
                            fill: true,
                            loading: "eager",
                            sizes: "(max-width: 900px) 33vw, 18vw"
                        }, void 0, false, {
                            fileName: "[project]/src/components/programmes/Climb.js",
                            lineNumber: 17,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                            children: [
                                p.days,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                    children: "days"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/programmes/Climb.js",
                                    lineNumber: 18,
                                    columnNumber: 24
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/programmes/Climb.js",
                            lineNumber: 18,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: p.name
                        }, void 0, false, {
                            fileName: "[project]/src/components/programmes/Climb.js",
                            lineNumber: 19,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/programmes/Climb.js",
                    lineNumber: 16,
                    columnNumber: 11
                }, this)
            }, p.name, false, {
                fileName: "[project]/src/components/programmes/Climb.js",
                lineNumber: 15,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/programmes/Climb.js",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_s(Climb, "SIXi0JDNyfXdsjZBaZsVScbfWu8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = Climb;
var _c;
__turbopack_context__.k.register(_c, "Climb");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/programmes/Prices.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Prices
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
// Prices as published on nickkellyfitness.com/packages (December 2026).
const plans = [
    [
        "Awaken 30",
        30,
        8
    ],
    [
        "Evolve 60",
        60,
        16
    ],
    [
        "Transform 90",
        90,
        24
    ]
];
const groups = [
    {
        id: "one",
        label: "One to one",
        service: "Private 1-to-1",
        price: [
            "£480",
            "£920",
            "£1,320"
        ],
        note: [
            "One payment",
            "or 2 × £460 monthly",
            "or 3 × £440 monthly"
        ]
    },
    {
        id: "two",
        label: "Partner",
        service: "Partner training",
        price: [
            "£640",
            "£1,280",
            "£1,920"
        ],
        note: [
            "One payment",
            "or 2 × £640 monthly",
            "or 3 × £640 monthly"
        ]
    },
    {
        id: "three",
        label: "Group of 3",
        service: "Small private group",
        price: [
            "£720",
            "£1,360",
            "£1,920"
        ],
        note: [
            "£240 per person",
            "£453 per person",
            "£640 per person"
        ]
    },
    {
        id: "four",
        label: "Group of 4",
        service: "Small private group",
        price: [
            "£800",
            "£1,520",
            "£2,160"
        ],
        note: [
            "£200 per person",
            "£380 per person",
            "£540 per person"
        ]
    }
];
function Prices() {
    _s();
    const [id, setId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("one");
    const g = groups.find((x)=>x.id === id);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pr",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pr-tabs",
                role: "group",
                "aria-label": "Who is training",
                children: groups.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-pressed": x.id === id,
                        onClick: ()=>setId(x.id),
                        children: x.label
                    }, x.id, false, {
                        fileName: "[project]/src/components/programmes/Prices.js",
                        lineNumber: 21,
                        columnNumber: 28
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/programmes/Prices.js",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "pr-cards",
                "aria-live": "polite",
                children: plans.map(([name, days, sessions], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        "data-mid": i === 1,
                        style: {
                            "--i": i
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: name
                            }, void 0, false, {
                                fileName: "[project]/src/components/programmes/Prices.js",
                                lineNumber: 26,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "pr-meta",
                                children: [
                                    days,
                                    " days · ",
                                    sessions,
                                    " sessions"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/programmes/Prices.js",
                                lineNumber: 27,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "pr-price",
                                children: g.price[i]
                            }, void 0, false, {
                                fileName: "[project]/src/components/programmes/Prices.js",
                                lineNumber: 28,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "pr-note",
                                children: g.note[i]
                            }, void 0, false, {
                                fileName: "[project]/src/components/programmes/Prices.js",
                                lineNumber: 29,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                className: "pr-btn",
                                service: g.service,
                                children: [
                                    "Ask about this ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/programmes/Prices.js",
                                        lineNumber: 30,
                                        columnNumber: 82
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/programmes/Prices.js",
                                lineNumber: 30,
                                columnNumber: 13
                            }, this)
                        ]
                    }, name, true, {
                        fileName: "[project]/src/components/programmes/Prices.js",
                        lineNumber: 25,
                        columnNumber: 11
                    }, this))
            }, id, false, {
                fileName: "[project]/src/components/programmes/Prices.js",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "pr-fine",
                children: [
                    id === "three" || id === "four" ? "Prices are the total for the group." : id === "two" ? "Prices are the total for both of you." : "Prices are per person.",
                    " 24 hours' notice is needed to cancel a session, and packages are non-refundable."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/programmes/Prices.js",
                lineNumber: 34,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/programmes/Prices.js",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_s(Prices, "ZCJ3piT5B78i0UjJLLjpAbnQtEM=");
_c = Prices;
var _c;
__turbopack_context__.k.register(_c, "Prices");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/programmes/Route.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Route
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/content.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
// A drawing for each step, readable without the words.
const scenes = [
    // a phone call: two voices
    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "72",
                y: "12",
                width: "56",
                height: "106",
                rx: "12"
            }, void 0, false, {
                fileName: "[project]/src/components/programmes/Route.js",
                lineNumber: 8,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M90 22h20"
            }, void 0, false, {
                fileName: "[project]/src/components/programmes/Route.js",
                lineNumber: 8,
                columnNumber: 71
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                className: "pg-say",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    className: "pg-fill",
                    d: "M14 30h54v30H40l-12 12V60H14z"
                }, void 0, false, {
                    fileName: "[project]/src/components/programmes/Route.js",
                    lineNumber: 8,
                    columnNumber: 115
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/programmes/Route.js",
                lineNumber: 8,
                columnNumber: 93
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                className: "pg-say pg-late",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    className: "pg-hot",
                    d: "M132 62h54v30h-14v12l-12-12h-28z"
                }, void 0, false, {
                    fileName: "[project]/src/components/programmes/Route.js",
                    lineNumber: 8,
                    columnNumber: 211
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/programmes/Route.js",
                lineNumber: 8,
                columnNumber: 181
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, "talk", true, {
        fileName: "[project]/src/components/programmes/Route.js",
        lineNumber: 8,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)),
    // a plan being written
    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "52",
                y: "16",
                width: "96",
                height: "104",
                rx: "12"
            }, void 0, false, {
                fileName: "[project]/src/components/programmes/Route.js",
                lineNumber: 10,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                className: "pg-fill",
                x: "80",
                y: "8",
                width: "40",
                height: "16",
                rx: "8"
            }, void 0, false, {
                fileName: "[project]/src/components/programmes/Route.js",
                lineNumber: 10,
                columnNumber: 71
            }, ("TURBOPACK compile-time value", void 0)),
            [
                44,
                68,
                92
            ].map((y, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    style: {
                        "--d": `${i * 0.35}s`
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            className: "pg-write pg-tick",
                            pathLength: "100",
                            d: `M66 ${y}l7 7 12-13`
                        }, void 0, false, {
                            fileName: "[project]/src/components/programmes/Route.js",
                            lineNumber: 10,
                            columnNumber: 215
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            className: "pg-write",
                            pathLength: "100",
                            d: `M96 ${y}h${[
                                38,
                                28,
                                34
                            ][i]}`
                        }, void 0, false, {
                            fileName: "[project]/src/components/programmes/Route.js",
                            lineNumber: 10,
                            columnNumber: 294
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, y, true, {
                    fileName: "[project]/src/components/programmes/Route.js",
                    lineNumber: 10,
                    columnNumber: 170
                }, ("TURBOPACK compile-time value", void 0)))
        ]
    }, "plan", true, {
        fileName: "[project]/src/components/programmes/Route.js",
        lineNumber: 10,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)),
    // training: a kettlebell swinging
    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                className: "pg-floor",
                d: "M30 118h140"
            }, void 0, false, {
                fileName: "[project]/src/components/programmes/Route.js",
                lineNumber: 12,
                columnNumber: 18
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                className: "pg-swing",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M100 14v34"
                    }, void 0, false, {
                        fileName: "[project]/src/components/programmes/Route.js",
                        lineNumber: 12,
                        columnNumber: 87
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M84 64c-6-24 38-24 32 0"
                    }, void 0, false, {
                        fileName: "[project]/src/components/programmes/Route.js",
                        lineNumber: 12,
                        columnNumber: 110
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        className: "pg-fill",
                        cx: "100",
                        cy: "82",
                        r: "27"
                    }, void 0, false, {
                        fileName: "[project]/src/components/programmes/Route.js",
                        lineNumber: 12,
                        columnNumber: 146
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/programmes/Route.js",
                lineNumber: 12,
                columnNumber: 63
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                className: "pg-motion pg-tick",
                d: "M46 78q4 18 18 28M154 78q-4 18-18 28"
            }, void 0, false, {
                fileName: "[project]/src/components/programmes/Route.js",
                lineNumber: 12,
                columnNumber: 204
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, "train", true, {
        fileName: "[project]/src/components/programmes/Route.js",
        lineNumber: 12,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)),
    // results: it keeps rising
    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        children: [
            [
                [
                    36,
                    90
                ],
                [
                    74,
                    72
                ],
                [
                    112,
                    52
                ],
                [
                    150,
                    30
                ]
            ].map(([x, y], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    className: "pg-bar pg-fill",
                    style: {
                        "--d": `${i * 0.2}s`
                    },
                    x: x,
                    y: y,
                    width: "24",
                    height: 118 - y,
                    rx: "6"
                }, x, false, {
                    fileName: "[project]/src/components/programmes/Route.js",
                    lineNumber: 14,
                    columnNumber: 80
                }, ("TURBOPACK compile-time value", void 0))),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                className: "pg-write pg-tick",
                pathLength: "100",
                d: "M34 66L78 46l34 4 58-38M148 10l24 0 0 24"
            }, void 0, false, {
                fileName: "[project]/src/components/programmes/Route.js",
                lineNumber: 14,
                columnNumber: 205
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, "grow", true, {
        fileName: "[project]/src/components/programmes/Route.js",
        lineNumber: 14,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0))
];
// one heartbeat over the middle of each card
const beat = `M0 30${[
    150,
    450,
    750,
    1050
].map((x)=>`H${x - 45}l12-10 12 24 16-42 16 50 12-30 10 8`).join("")}H1200`;
const MS = 2600;
function Route() {
    _s();
    const { ref, step, still, go } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["steps"].length, MS, 0.3);
    const at = still ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["steps"].length - 1 : step;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pg-route",
        ref: ref,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "pg-pulse",
                viewBox: "0 0 1200 60",
                preserveAspectRatio: "none",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: beat
                    }, void 0, false, {
                        fileName: "[project]/src/components/programmes/Route.js",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        className: "pg-live",
                        d: beat,
                        style: {
                            clipPath: `inset(-20px ${100 - (at * 25 + 16)}% -20px 0)`
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/programmes/Route.js",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/programmes/Route.js",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["steps"].map(([title, text], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        "data-on": i === at,
                        "data-done": i <= at,
                        onMouseEnter: ()=>go(i),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "pg-num",
                                "aria-hidden": "true",
                                children: i + 1
                            }, void 0, false, {
                                fileName: "[project]/src/components/programmes/Route.js",
                                lineNumber: 32,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                className: "pg-scene",
                                viewBox: "0 0 200 130",
                                "aria-hidden": "true",
                                children: scenes[i]
                            }, void 0, false, {
                                fileName: "[project]/src/components/programmes/Route.js",
                                lineNumber: 33,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: title
                            }, void 0, false, {
                                fileName: "[project]/src/components/programmes/Route.js",
                                lineNumber: 34,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: text
                            }, void 0, false, {
                                fileName: "[project]/src/components/programmes/Route.js",
                                lineNumber: 35,
                                columnNumber: 13
                            }, this)
                        ]
                    }, title, true, {
                        fileName: "[project]/src/components/programmes/Route.js",
                        lineNumber: 31,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/programmes/Route.js",
                lineNumber: 29,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/programmes/Route.js",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_s(Route, "SIXi0JDNyfXdsjZBaZsVScbfWu8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = Route;
var _c;
__turbopack_context__.k.register(_c, "Route");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/programmes/Stage.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Stage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/content.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
const photos = [
    "/photos/client-window.jpg",
    "/photos/client-garden-floor.jpg",
    "/photos/client-overhead.jpg"
];
const MS = 5000;
function Stage() {
    _s();
    const { ref, step, play, still, go } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["programmes"].length, MS, 0.35);
    const at = still ? 0 : step;
    // a link such as #build opens that programme
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Stage.useEffect": ()=>{
            const open = {
                "Stage.useEffect.open": ()=>{
                    const i = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["programmes"].findIndex({
                        "Stage.useEffect.open.i": (p)=>`#${p.name.toLowerCase()}` === window.location.hash
                    }["Stage.useEffect.open.i"]);
                    if (i >= 0) go(i);
                }
            }["Stage.useEffect.open"];
            open();
            window.addEventListener("hashchange", open);
            return ({
                "Stage.useEffect": ()=>window.removeEventListener("hashchange", open)
            })["Stage.useEffect"];
        }
    }["Stage.useEffect"], [
        go
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pg-stage",
        ref: ref,
        style: {
            "--ms": `${MS}ms`
        },
        children: [
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["programmes"].map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    id: p.name.toLowerCase(),
                    className: "pg-anchor"
                }, p.name, false, {
                    fileName: "[project]/src/components/programmes/Stage.js",
                    lineNumber: 28,
                    columnNumber: 30
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pg-tabs",
                role: "tablist",
                "aria-label": "Programmes",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["programmes"].map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": i === at,
                        onClick: ()=>go(i),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: p.days
                            }, void 0, false, {
                                fileName: "[project]/src/components/programmes/Stage.js",
                                lineNumber: 32,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    p.name,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: p.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/programmes/Stage.js",
                                        lineNumber: 32,
                                        columnNumber: 42
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/programmes/Stage.js",
                                lineNumber: 32,
                                columnNumber: 28
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                "data-run": i === at && play,
                                "aria-hidden": "true"
                            }, `${i === at}-${play}`, false, {
                                fileName: "[project]/src/components/programmes/Stage.js",
                                lineNumber: 33,
                                columnNumber: 13
                            }, this)
                        ]
                    }, p.name, true, {
                        fileName: "[project]/src/components/programmes/Stage.js",
                        lineNumber: 31,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/programmes/Stage.js",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pg-panels",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["programmes"].map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        role: "tabpanel",
                        "data-on": i === at,
                        "aria-hidden": i !== at,
                        inert: i !== at,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pg-pic",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                        src: photos[i],
                                        alt: "",
                                        fill: true,
                                        sizes: "(max-width: 900px) 100vw, 45vw"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/programmes/Stage.js",
                                        lineNumber: 41,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        viewBox: "0 0 120 120",
                                        "aria-hidden": "true",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "60",
                                                cy: "60",
                                                r: "50"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/programmes/Stage.js",
                                                lineNumber: 43,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                className: "pg-arc",
                                                cx: "60",
                                                cy: "60",
                                                r: "50",
                                                pathLength: "90",
                                                style: {
                                                    "--d": p.days
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/programmes/Stage.js",
                                                lineNumber: 44,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                x: "60",
                                                y: "64",
                                                children: p.days
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/programmes/Stage.js",
                                                lineNumber: 45,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                className: "pg-unit",
                                                x: "60",
                                                y: "82",
                                                children: "DAYS"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/programmes/Stage.js",
                                                lineNumber: 45,
                                                columnNumber: 52
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/programmes/Stage.js",
                                        lineNumber: 42,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/programmes/Stage.js",
                                lineNumber: 40,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pg-info",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: p.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/programmes/Stage.js",
                                        lineNumber: 49,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "pg-line",
                                        children: p.line
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/programmes/Stage.js",
                                        lineNumber: 50,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        children: p.points.map((x, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                style: {
                                                    "--k": k
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        name: "check",
                                                        size: 18
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/programmes/Stage.js",
                                                        lineNumber: 51,
                                                        columnNumber: 76
                                                    }, this),
                                                    " ",
                                                    x
                                                ]
                                            }, x, true, {
                                                fileName: "[project]/src/components/programmes/Stage.js",
                                                lineNumber: 51,
                                                columnNumber: 43
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/programmes/Stage.js",
                                        lineNumber: 51,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "pg-for",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: "Right for you if"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/programmes/Stage.js",
                                                lineNumber: 52,
                                                columnNumber: 37
                                            }, this),
                                            p.for
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/programmes/Stage.js",
                                        lineNumber: 52,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                        className: "pg-btn",
                                        service: `${p.name} ${p.days}`,
                                        children: [
                                            "Discuss ",
                                            p.name,
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                name: "arrow",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/programmes/Stage.js",
                                                lineNumber: 53,
                                                columnNumber: 98
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/programmes/Stage.js",
                                        lineNumber: 53,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/programmes/Stage.js",
                                lineNumber: 48,
                                columnNumber: 13
                            }, this)
                        ]
                    }, p.name, true, {
                        fileName: "[project]/src/components/programmes/Stage.js",
                        lineNumber: 39,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/programmes/Stage.js",
                lineNumber: 37,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/programmes/Stage.js",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_s(Stage, "OkVwutDAiSg1YNzupkLdsnJBR4Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = Stage;
var _c;
__turbopack_context__.k.register(_c, "Stage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_components_0yl2fpmi8-ftg._.js.map