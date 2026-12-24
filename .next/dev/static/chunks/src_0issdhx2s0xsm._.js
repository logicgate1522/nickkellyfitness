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
}),"[project]/src/components/online/Choose.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Choose
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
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
// Shown as a tree: the free call is the starting point, and three ways of training branch from it.
const top = [
    "online-consultations",
    "You're not sure where to start",
    "Start here · free",
    "Book a free call",
    "/images/nick-real.jpg"
];
const ways = [
    [
        "live-one-to-one",
        "You want me watching and correcting you",
        "Live on video",
        "Request sessions",
        "/photos/client-pushup-home.jpg",
        "50% 60%"
    ],
    [
        "online-programmes",
        "You'd rather train in your own time",
        "At your pace",
        "Get my programme",
        "/photos/client-garden-floor.jpg",
        "40% 55%"
    ],
    [
        "online-fitness-classes",
        "You'd enjoy training with others",
        "Coming soon",
        "Register interest",
        "/photos/group-mats.jpg",
        "40% 50%"
    ]
];
// from the middle of the top card down to the middle of each of the three
const paths = [
    "M600 0C600 45 200 15 200 64",
    "M600 0V64",
    "M600 0C600 45 1000 15 1000 64"
];
const MS = 3500;
function Actions({ slug, cta }) {
    const s = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onlineServices"][slug];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pw-actions",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                className: "pw-cta",
                train: s.train,
                service: s.name,
                children: [
                    cta,
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        name: "arrow",
                        size: 18
                    }, void 0, false, {
                        fileName: "[project]/src/components/online/Choose.js",
                        lineNumber: 24,
                        columnNumber: 80
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/online/Choose.js",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: `/online-personal-training/${slug}`,
                children: "See how it works"
            }, void 0, false, {
                fileName: "[project]/src/components/online/Choose.js",
                lineNumber: 25,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/online/Choose.js",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
_c = Actions;
function Choose() {
    _s();
    const { ref, step, play, still, go } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(ways.length + 1, MS, 0.3);
    const at = still ? 0 : step;
    const [slug, need, tag, cta, img] = top;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pw",
        ref: ref,
        style: {
            "--ms": `${MS}ms`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                className: "pw-top",
                "data-on": at === 0,
                onMouseEnter: ()=>go(0),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pw-face",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: img,
                                alt: "Nick Kelly",
                                width: 120,
                                height: 120
                            }, void 0, false, {
                                fileName: "[project]/src/components/online/Choose.js",
                                lineNumber: 38,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                "aria-hidden": "true",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: "15"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Choose.js",
                                        lineNumber: 39,
                                        columnNumber: 33
                                    }, this),
                                    "min"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/online/Choose.js",
                                lineNumber: 39,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/online/Choose.js",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "pw-tag",
                                children: tag
                            }, void 0, false, {
                                fileName: "[project]/src/components/online/Choose.js",
                                lineNumber: 42,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: [
                                    need,
                                    "?"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/online/Choose.js",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onlineServices"][slug].name,
                                    ": ",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onlineServices"][slug].points.join(" · ")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/online/Choose.js",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/online/Choose.js",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Actions, {
                        slug: slug,
                        cta: cta
                    }, void 0, false, {
                        fileName: "[project]/src/components/online/Choose.js",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/online/Choose.js",
                lineNumber: 36,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "pw-tree",
                viewBox: "0 0 1200 64",
                preserveAspectRatio: "none",
                "aria-hidden": "true",
                children: [
                    paths.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            className: "pw-wire",
                            d: d
                        }, d, false, {
                            fileName: "[project]/src/components/online/Choose.js",
                            lineNumber: 50,
                            columnNumber: 27
                        }, this)),
                    paths.map((d, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            className: "pw-lit",
                            "data-on": at === i + 1,
                            d: d,
                            pathLength: "100"
                        }, `lit-${d}`, false, {
                            fileName: "[project]/src/components/online/Choose.js",
                            lineNumber: 51,
                            columnNumber: 30
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/online/Choose.js",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                children: ways.map(([slug, need, tag, cta, img, pos], i)=>{
                    const s = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onlineServices"][slug];
                    const on = at === i + 1;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        "data-on": on,
                        onMouseEnter: ()=>go(i + 1),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pw-pic",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                        src: img,
                                        alt: "",
                                        fill: true,
                                        sizes: "(max-width: 900px) 100vw, 33vw",
                                        style: {
                                            objectPosition: pos
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Choose.js",
                                        lineNumber: 61,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "pw-tag",
                                        children: tag
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Choose.js",
                                        lineNumber: 62,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: need
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Choose.js",
                                        lineNumber: 63,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/online/Choose.js",
                                lineNumber: 60,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pw-body",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "pw-name",
                                        children: s.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Choose.js",
                                        lineNumber: 66,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        children: s.points.map((p, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                style: {
                                                    "--k": k
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        name: "check",
                                                        size: 16
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/online/Choose.js",
                                                        lineNumber: 67,
                                                        columnNumber: 78
                                                    }, this),
                                                    p
                                                ]
                                            }, p, true, {
                                                fileName: "[project]/src/components/online/Choose.js",
                                                lineNumber: 67,
                                                columnNumber: 45
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Choose.js",
                                        lineNumber: 67,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Actions, {
                                        slug: slug,
                                        cta: cta
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Choose.js",
                                        lineNumber: 68,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/online/Choose.js",
                                lineNumber: 65,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                "data-run": on && play,
                                "aria-hidden": "true"
                            }, `${on}-${play}`, false, {
                                fileName: "[project]/src/components/online/Choose.js",
                                lineNumber: 70,
                                columnNumber: 15
                            }, this)
                        ]
                    }, slug, true, {
                        fileName: "[project]/src/components/online/Choose.js",
                        lineNumber: 59,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/online/Choose.js",
                lineNumber: 54,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/online/Choose.js",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
_s(Choose, "vc/vJ09et8sR+0Aad8Y9yE3hJek=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c1 = Choose;
var _c, _c1;
__turbopack_context__.k.register(_c, "Actions");
__turbopack_context__.k.register(_c1, "Choose");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/online/Deck.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Deck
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
const icons = [
    "screen",
    "chat",
    "calendar",
    "check"
];
// One picture for each question, in the order of the questions.
const media = [
    {
        img: "/photos/kit-garden.jpg",
        alt: "Kettlebells and resistance bands on a lawn"
    },
    {
        img: "/images/card-online.jpg",
        alt: "A coaching session over video on a laptop"
    },
    {
        video: "bandpull",
        alt: "Nick training with resistance bands by the sea"
    },
    {
        img: "/photos/group-mats.jpg",
        alt: "An outdoor fitness class on mats"
    }
];
function Deck({ items }) {
    _s();
    const n = items.length;
    const { ref, step, play, still, go } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(n, 4800);
    const at = still ? 0 : step;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "dk",
        ref: ref,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "dk-side",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "on-kicker",
                        children: "Questions"
                    }, void 0, false, {
                        fileName: "[project]/src/components/online/Deck.js",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "on-faq-h",
                        children: [
                            "Training ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: "online."
                            }, void 0, false, {
                                fileName: "[project]/src/components/online/Deck.js",
                                lineNumber: 28,
                                columnNumber: 36
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/online/Deck.js",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        children: items.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    "aria-pressed": i === at,
                                    onClick: ()=>go(i),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                "0",
                                                i + 1
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/online/Deck.js",
                                            lineNumber: 32,
                                            columnNumber: 83
                                        }, this),
                                        f.q
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/online/Deck.js",
                                    lineNumber: 32,
                                    columnNumber: 15
                                }, this)
                            }, f.q, false, {
                                fileName: "[project]/src/components/online/Deck.js",
                                lineNumber: 31,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/online/Deck.js",
                        lineNumber: 29,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/online/Deck.js",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "dk-media",
                children: media.slice(0, n).map((m, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                        "data-on": i === at,
                        "aria-hidden": i !== at,
                        children: m.video ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$VideoLoop$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            name: m.video,
                            label: m.alt
                        }, void 0, false, {
                            fileName: "[project]/src/components/online/Deck.js",
                            lineNumber: 42,
                            columnNumber: 17
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: m.img,
                            alt: m.alt,
                            fill: true,
                            sizes: "(max-width: 900px) 100vw, 30vw"
                        }, void 0, false, {
                            fileName: "[project]/src/components/online/Deck.js",
                            lineNumber: 43,
                            columnNumber: 17
                        }, this)
                    }, m.alt, false, {
                        fileName: "[project]/src/components/online/Deck.js",
                        lineNumber: 40,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/online/Deck.js",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "dk-stage",
                children: items.map((f, i)=>{
                    const depth = (i - at + n) % n;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: "dk-card",
                        "data-depth": depth,
                        "data-turn": depth === 0 && (play || still),
                        "aria-hidden": depth !== 0,
                        style: {
                            "--d": depth
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "dk-face dk-front",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "Question 0",
                                            i + 1
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/online/Deck.js",
                                        lineNumber: 54,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        "aria-hidden": "true",
                                        children: "?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Deck.js",
                                        lineNumber: 55,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: f.q
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Deck.js",
                                        lineNumber: 56,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/online/Deck.js",
                                lineNumber: 53,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "dk-face dk-back",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "dk-ico",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            name: icons[i % icons.length],
                                            size: 26
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/online/Deck.js",
                                            lineNumber: 59,
                                            columnNumber: 42
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Deck.js",
                                        lineNumber: 59,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "dk-q",
                                        children: f.q
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Deck.js",
                                        lineNumber: 60,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "dk-a",
                                        children: f.a.split(" ").map((w, j)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    "--w": j
                                                },
                                                children: [
                                                    w,
                                                    " "
                                                ]
                                            }, j, true, {
                                                fileName: "[project]/src/components/online/Deck.js",
                                                lineNumber: 61,
                                                columnNumber: 67
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Deck.js",
                                        lineNumber: 61,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "dk-sign",
                                        children: "Nick"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Deck.js",
                                        lineNumber: 62,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/online/Deck.js",
                                lineNumber: 58,
                                columnNumber: 15
                            }, this)
                        ]
                    }, f.q, true, {
                        fileName: "[project]/src/components/online/Deck.js",
                        lineNumber: 52,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/online/Deck.js",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "dk-cta",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "Still have a question?"
                            }, void 0, false, {
                                fileName: "[project]/src/components/online/Deck.js",
                                lineNumber: 71,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Start with a free 15-minute call. No obligation to continue."
                            }, void 0, false, {
                                fileName: "[project]/src/components/online/Deck.js",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/online/Deck.js",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "dk-btns",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                train: "online",
                                children: [
                                    "Request a consultation ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Deck.js",
                                        lineNumber: 75,
                                        columnNumber: 64
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/online/Deck.js",
                                lineNumber: 75,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["waLink"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["waMessages"].online),
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "chat",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Deck.js",
                                        lineNumber: 76,
                                        columnNumber: 89
                                    }, this),
                                    " WhatsApp Nick"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/online/Deck.js",
                                lineNumber: 76,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].phoneHref,
                                children: [
                                    "Call ",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].phoneDisplay
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/online/Deck.js",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/online/Deck.js",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/online/Deck.js",
                lineNumber: 69,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/online/Deck.js",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_s(Deck, "vc/vJ09et8sR+0Aad8Y9yE3hJek=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = Deck;
var _c;
__turbopack_context__.k.register(_c, "Deck");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/online/Globe.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Globe
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const rad = Math.PI / 180;
const at = (lat, lon)=>{
    const a = lat * rad, o = lon * rad;
    return [
        Math.cos(a) * Math.sin(o),
        Math.sin(a),
        Math.cos(a) * Math.cos(o)
    ];
};
const home = at(50.78, -3);
// Spread-out points the signal reaches. They illustrate reach, not a list of clients.
const far = [
    [
        25,
        55
    ],
    [
        41,
        -74
    ],
    [
        6,
        3
    ],
    [
        64,
        -22
    ],
    [
        19,
        73
    ],
    [
        -12,
        -40
    ],
    [
        60,
        40
    ],
    [
        35,
        20
    ]
].map(([a, o])=>at(a, o));
const sphere = Array.from({
    length: 900
}, (_, i)=>{
    const y = 1 - (2 * i + 1) / 900, r = Math.sqrt(1 - y * y), t = i * 2.39996;
    return [
        Math.cos(t) * r,
        y,
        Math.sin(t) * r
    ];
});
function Globe() {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Globe.useEffect": ()=>{
            const c = ref.current, x = c.getContext("2d");
            const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            let raf = 0;
            const draw = {
                "Globe.useEffect.draw": (now)=>{
                    const size = Math.round(c.clientWidth * Math.min(2, window.devicePixelRatio));
                    if (c.width !== size) c.width = c.height = size;
                    const R = size * 0.38, m = size / 2, spin = Math.sin(now / 5000) * 0.8 + 0.05, tilt = 0.45;
                    const project = {
                        "Globe.useEffect.draw.project": ([px, py, pz], h = 1)=>{
                            const xr = px * Math.cos(spin) - pz * Math.sin(spin), zr = px * Math.sin(spin) + pz * Math.cos(spin);
                            const yr = py * Math.cos(tilt) - zr * Math.sin(tilt), z = py * Math.sin(tilt) + zr * Math.cos(tilt);
                            return [
                                m + xr * R * h,
                                m - yr * R * h,
                                z
                            ];
                        }
                    }["Globe.useEffect.draw.project"];
                    x.clearRect(0, 0, size, size);
                    for (const p of sphere){
                        const [a, b, z] = project(p);
                        x.fillStyle = `rgba(124,198,255,${z > 0 ? 0.2 + z * 0.6 : 0.07})`;
                        x.beginPath();
                        x.arc(a, b, size * 0.0033, 0, 7);
                        x.fill();
                    }
                    far.forEach({
                        "Globe.useEffect.draw": (end, n)=>{
                            const t = still ? 1 : (now / 2600 + n / far.length) % 1;
                            const point = {
                                "Globe.useEffect.draw.point": (k)=>{
                                    const v = home.map({
                                        "Globe.useEffect.draw.point.v": (s, i)=>s * (1 - k) + end[i] * k
                                    }["Globe.useEffect.draw.point.v"]), len = Math.hypot(...v);
                                    return project(v.map({
                                        "Globe.useEffect.draw.point": (q)=>q / len
                                    }["Globe.useEffect.draw.point"]), 1 + Math.sin(k * Math.PI) * 0.28);
                                }
                            }["Globe.useEffect.draw.point"];
                            const head = Math.min(1, t * 1.5), tail = Math.max(0, t * 1.5 - 0.6);
                            x.strokeStyle = "#ff6b6b";
                            x.lineWidth = size * 0.004;
                            x.lineCap = "round";
                            x.beginPath();
                            for(let k = still ? 0 : tail; k <= head; k += 0.02){
                                const [a, b] = point(k);
                                x.lineTo(a, b);
                            }
                            x.stroke();
                            const [a, b, z] = project(end);
                            if (z > 0 && head === 1) {
                                x.fillStyle = "#fff";
                                x.beginPath();
                                x.arc(a, b, size * 0.008, 0, 7);
                                x.fill();
                                x.strokeStyle = `rgba(255,255,255,${1 - t})`;
                                x.beginPath();
                                x.arc(a, b, size * (0.008 + (t - 0.66) * 0.09 + 0.001), 0, 7);
                                x.stroke();
                            }
                        }
                    }["Globe.useEffect.draw"]);
                    const [a, b] = project(home);
                    x.fillStyle = "#008cff";
                    x.beginPath();
                    x.arc(a, b, size * 0.018, 0, 7);
                    x.fill();
                    x.fillStyle = "#fff";
                    x.font = `700 ${size * 0.028}px sans-serif`;
                    x.textAlign = "center";
                    x.fillText("NICK", a, b - size * 0.032);
                    if (!still) raf = requestAnimationFrame(draw);
                }
            }["Globe.useEffect.draw"];
            const io = new IntersectionObserver({
                "Globe.useEffect": ([e])=>{
                    cancelAnimationFrame(raf);
                    if (e.isIntersecting) raf = requestAnimationFrame(draw);
                }
            }["Globe.useEffect"]);
            io.observe(c);
            return ({
                "Globe.useEffect": ()=>{
                    io.disconnect();
                    cancelAnimationFrame(raf);
                }
            })["Globe.useEffect"];
        }
    }["Globe.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        className: "on-globe",
        role: "img",
        "aria-label": "A globe with video calls reaching out from East Devon"
    }, void 0, false, {
        fileName: "[project]/src/components/online/Globe.js",
        lineNumber: 62,
        columnNumber: 10
    }, this);
}
_s(Globe, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = Globe;
var _c;
__turbopack_context__.k.register(_c, "Globe");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/online/Journey.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Journey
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
const steps = [
    {
        title: "We talk",
        you: "Tell me your goals, your routine, your space and your equipment.",
        me: "I listen, and we decide on the free call whether it suits you.",
        video: "talk"
    },
    {
        title: "You get a plan",
        you: "Train around your own week, live with me if you want to.",
        me: "I write a programme that is yours, not a template.",
        img: "/photos/client-window.jpg",
        pos: "50% 40%"
    },
    {
        title: "We check in",
        you: "Tell me honestly how it went.",
        me: "I review it and adjust what comes next.",
        img: "/photos/nick-courtyard.jpg",
        pos: "62% 50%"
    }
];
const MS = 5000;
function Journey() {
    _s();
    const { ref, step, play, still, go } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(steps.length, MS);
    const at = still ? 0 : step;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "hiw",
        ref: ref,
        style: {
            "--ms": `${MS}ms`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hiw-head",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "on-kicker",
                                children: "How it works"
                            }, void 0, false, {
                                fileName: "[project]/src/components/online/Journey.js",
                                lineNumber: 24,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "on-how-h",
                                children: [
                                    "The same standard, ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        children: "on screen."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Journey.js",
                                        lineNumber: 25,
                                        columnNumber: 48
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/online/Journey.js",
                                lineNumber: 25,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/online/Journey.js",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hiw-cta",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                train: "online",
                                children: [
                                    "Start with a free consultation ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Journey.js",
                                        lineNumber: 28,
                                        columnNumber: 72
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/online/Journey.js",
                                lineNumber: 28,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].phoneHref,
                                children: [
                                    "or call ",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].phoneDisplay
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/online/Journey.js",
                                lineNumber: 29,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/online/Journey.js",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/online/Journey.js",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                className: "hiw-row",
                children: steps.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        "data-on": i === at,
                        onMouseEnter: ()=>go(i),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hiw-media",
                                children: s.video ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$VideoLoop$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    name: s.video,
                                    label: "Nick Kelly talking to camera"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/online/Journey.js",
                                    lineNumber: 38,
                                    columnNumber: 19
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                    src: s.img,
                                    alt: "",
                                    fill: true,
                                    sizes: "(max-width: 900px) 100vw, 60vw",
                                    style: {
                                        objectPosition: s.pos
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/online/Journey.js",
                                    lineNumber: 39,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/online/Journey.js",
                                lineNumber: 36,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "hiw-hit",
                                onClick: ()=>go(i),
                                "aria-label": `Step ${i + 1}: ${s.title}`,
                                "aria-pressed": i === at
                            }, void 0, false, {
                                fileName: "[project]/src/components/online/Journey.js",
                                lineNumber: 41,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "hiw-num",
                                "aria-hidden": "true",
                                children: [
                                    "0",
                                    i + 1
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/online/Journey.js",
                                lineNumber: 42,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hiw-body",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: s.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/online/Journey.js",
                                        lineNumber: 44,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: "You"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/online/Journey.js",
                                                        lineNumber: 46,
                                                        columnNumber: 22
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        children: s.you
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/online/Journey.js",
                                                        lineNumber: 46,
                                                        columnNumber: 34
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/online/Journey.js",
                                                lineNumber: 46,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: "Me"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/online/Journey.js",
                                                        lineNumber: 47,
                                                        columnNumber: 22
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        children: s.me
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/online/Journey.js",
                                                        lineNumber: 47,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/online/Journey.js",
                                                lineNumber: 47,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/online/Journey.js",
                                        lineNumber: 45,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/online/Journey.js",
                                lineNumber: 43,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                className: "hiw-bar",
                                "data-run": i === at && play,
                                "aria-hidden": "true"
                            }, `${i === at}-${play}`, false, {
                                fileName: "[project]/src/components/online/Journey.js",
                                lineNumber: 50,
                                columnNumber: 13
                            }, this)
                        ]
                    }, s.title, true, {
                        fileName: "[project]/src/components/online/Journey.js",
                        lineNumber: 35,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/online/Journey.js",
                lineNumber: 33,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/online/Journey.js",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
_s(Journey, "vc/vJ09et8sR+0Aad8Y9yE3hJek=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = Journey;
var _c;
__turbopack_context__.k.register(_c, "Journey");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/online/LiveNick.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>LiveNick
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
// Places the signal reaches: [label, icon, x %, y %].
const reach = [
    [
        "At home",
        "home",
        25,
        18
    ],
    [
        "In your garden",
        "dumbbell",
        23,
        54
    ],
    [
        "On your schedule",
        "calendar",
        27,
        80
    ]
];
function LiveNick() {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [sound, setSound] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LiveNick.useEffect": ()=>{
            const v = ref.current;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const io = new IntersectionObserver({
                "LiveNick.useEffect": ([e])=>{
                    if (e.isIntersecting) v.play().catch({
                        "LiveNick.useEffect": ()=>{}
                    }["LiveNick.useEffect"]);
                    else v.pause();
                }
            }["LiveNick.useEffect"], {
                threshold: 0.15
            });
            io.observe(v);
            return ({
                "LiveNick.useEffect": ()=>io.disconnect()
            })["LiveNick.useEffect"];
        }
    }["LiveNick.useEffect"], []);
    const toggle = ()=>{
        const v = ref.current;
        v.muted = sound;
        if (!sound) {
            v.currentTime = 0;
            v.play().catch(()=>{});
        }
        setSound(!sound);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "ln",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                ref: ref,
                muted: true,
                loop: true,
                playsInline: true,
                preload: "auto",
                poster: "/media/meet-nick.jpg",
                "aria-label": "Nick Kelly talking to camera",
                disablePictureInPicture: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("source", {
                    src: "/media/meet-nick.mp4",
                    type: "video/mp4"
                }, void 0, false, {
                    fileName: "[project]/src/components/online/LiveNick.js",
                    lineNumber: 28,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/online/LiveNick.js",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ln-rings",
                "aria-hidden": "true",
                children: [
                    0,
                    1,
                    2,
                    3
                ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        style: {
                            "--i": i
                        }
                    }, i, false, {
                        fileName: "[project]/src/components/online/LiveNick.js",
                        lineNumber: 30,
                        columnNumber: 77
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/online/LiveNick.js",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "ln-reach",
                "aria-label": "Train wherever you are",
                children: reach.map(([label, icon, x, y], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        style: {
                            left: `${x}%`,
                            top: `${y}%`,
                            "--i": i
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    name: icon,
                                    size: 18
                                }, void 0, false, {
                                    fileName: "[project]/src/components/online/LiveNick.js",
                                    lineNumber: 32,
                                    columnNumber: 120
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/online/LiveNick.js",
                                lineNumber: 32,
                                columnNumber: 114
                            }, this),
                            label
                        ]
                    }, label, true, {
                        fileName: "[project]/src/components/online/LiveNick.js",
                        lineNumber: 32,
                        columnNumber: 48
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/online/LiveNick.js",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "ln-sound",
                onClick: toggle,
                "aria-pressed": sound,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        children: Array.from({
                            length: 14
                        }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                style: {
                                    "--i": i
                                }
                            }, i, false, {
                                fileName: "[project]/src/components/online/LiveNick.js",
                                lineNumber: 35,
                                columnNumber: 72
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/online/LiveNick.js",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this),
                    sound ? "Mute" : "Hear from Nick"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/online/LiveNick.js",
                lineNumber: 34,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/online/LiveNick.js",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
_s(LiveNick, "oo07zKx9gYokrETJWAFV9Jh9FcU=");
_c = LiveNick;
var _c;
__turbopack_context__.k.register(_c, "LiveNick");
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
}),"[project]/src/lib/content.js [app-client] (ecmascript)",((__turbopack_context__) => {


// Testimonials are quoted as published on nickkellyfitness.com.
__turbopack_context__.s([
    "articles",
    ()=>articles,
    "equipment",
    ()=>equipment,
    "faqs",
    ()=>faqs,
    "onlineServices",
    ()=>onlineServices,
    "programmes",
    ()=>programmes,
    "services",
    ()=>services,
    "steps",
    ()=>steps,
    "testimonials",
    ()=>testimonials
]);
const testimonials = [
    {
        name: "Angela",
        tag: "12kg lost",
        quote: "A few months ago I hit rock bottom and knew something had to change. I have lost 12kg, improved my fitness, and gained so much more confidence. I feel healthier, stronger and more positive than I have in years."
    },
    {
        name: "Simon",
        tag: "Real progress",
        quote: "Having the gym come to me made all the difference. Every session is focused, discreet and designed for real progress."
    },
    {
        name: "Laura",
        tag: "Strength & routine",
        quote: "I love the calm, private atmosphere. I have gained strength, confidence and a clear routine, all without stepping into a gym."
    },
    {
        name: "Brittany",
        tag: "Structure & confidence",
        quote: "Nick's professionalism is second to none. He has helped me build structure and confidence I didn't think I had."
    }
];
const equipment = [
    [
        "Dumbbells & kettlebells",
        "For building strength, muscle and fitness."
    ],
    [
        "TRX suspension trainer",
        "Bodyweight training for strength, balance and stability."
    ],
    [
        "Resistance bands",
        "For strength, mobility and flexibility."
    ],
    [
        "Slam balls & wall balls",
        "Full-body strength, power and conditioning."
    ],
    [
        "Boxing",
        "A great way to improve fitness, coordination and stamina."
    ],
    [
        "Inertia Wave",
        "Flexible ropes that challenge cardiovascular fitness and endurance."
    ]
];
const programmes = [
    {
        name: "Awaken",
        days: 30,
        label: "30-day reset",
        line: "Kickstart your progress, build momentum and feel the difference.",
        points: [
            "A clear starting assessment",
            "A simple routine that fits your week",
            "Confidence with the fundamentals"
        ],
        for: "You're returning after time away, or want to try coaching before committing to longer."
    },
    {
        name: "Evolve",
        days: 60,
        label: "60-day progress",
        line: "Build strength, improve fitness and create lasting habits.",
        points: [
            "Progressive strength programming",
            "Regular check-ins and adjustments",
            "Habits for energy, sleep and movement"
        ],
        for: "You've made a start and want visible, measurable progress."
    },
    {
        name: "Transform",
        days: 90,
        label: "90-day transformation",
        line: "A complete, fully supported reset of your fitness, health and wellbeing.",
        points: [
            "Fitness, mindset and wellbeing together",
            "The closest accountability",
            "A plan for life after the 90 days"
        ],
        for: "You want lasting change and someone alongside you for all of it."
    }
];
const steps = [
    [
        "We talk about your goals",
        "A free 15-minute phone or video call. No obligation, no hard sell. We decide together whether working together makes sense."
    ],
    [
        "I create your personalised plan",
        "Built around your goals, your history, your schedule and your starting point, however far from the finish that feels."
    ],
    [
        "We train, at home or online",
        "I arrive with every piece of equipment for a focused 45-minute session, or coach you live on screen."
    ],
    [
        "You build lasting results",
        "Regular check-ins and honest adjustments, so strength and confidence keep growing."
    ]
];
const faqs = [
    {
        group: "Getting started",
        q: "I'm not fit at the moment. Is this for me?",
        a: "Yes. You don't need to be fit to get started. Sessions begin where you are and progress at a pace your body can accept."
    },
    {
        group: "Getting started",
        q: "Do I need any equipment or a home gym?",
        a: "No. For in-person training I bring everything needed. You need a little clear floor space, in a room or the garden."
    },
    {
        group: "Getting started",
        q: "How much space do you need?",
        a: "Roughly the area of a large rug is enough for most sessions. We'll talk it through on the first call."
    },
    {
        group: "Areas",
        q: "Where do you travel?",
        a: "I'm based in Axminster and cover around 45 minutes' drive: East Devon, West Dorset and South Somerset, with Exeter and Taunton by arrangement."
    },
    {
        group: "Online",
        q: "I live outside your area. Can we still work together?",
        a: "Absolutely. The same coaching is available online, with tailored programmes, accountability and regular check-ins."
    },
    {
        group: "Sessions",
        q: "How long is a session?",
        a: "A focused 45 minutes, planned in advance so none of it is wasted."
    },
    {
        group: "Sessions",
        q: "Can my partner or friends join?",
        a: "Yes. Partner sessions and private small groups are available, each person working at their own level."
    },
    {
        group: "Cost and payment",
        q: "What does it cost?",
        a: "One-to-one packages are £480 for 8 sessions (Awaken 30), £920 for 16 (Evolve 60) and £1,320 for 24 (Transform 90). Partner and small group prices are on the programmes page, and the free 15-minute call helps you choose."
    },
    {
        group: "Getting started",
        q: "I have a medical condition or injury. Can I train?",
        a: "Please speak to your GP or physiotherapist about exercise first where appropriate. We'll go through your history privately before training. There's no need to put medical details in the enquiry form."
    },
    {
        group: "Cost and payment",
        q: "Can I pay monthly?",
        a: "Yes, for several packages. The programmes page shows which can be split into two, three or four monthly payments."
    },
    {
        group: "Cost and payment",
        q: "What does partner or small group training cost?",
        a: "Partner packages start at £640 in total for 8 sessions. Small groups start at £720 for three people (£240 each) or £800 for four (£200 each)."
    },
    {
        group: "Cost and payment",
        q: "Is the first call free?",
        a: "Yes. It's a free 15-minute phone or video call with no obligation, where we talk about your goals and whether coaching suits you."
    },
    {
        group: "Sessions",
        q: "What happens in a session?",
        a: "A warm-up, focused strength and conditioning work and a calm finish. Exercises are adjusted as we go, according to how you move and how you feel."
    },
    {
        group: "Sessions",
        q: "When can we train?",
        a: "Sessions run Monday to Friday from 6am to 8pm, and Saturday from 6am to midday, subject to availability."
    },
    {
        group: "Sessions",
        q: "What should I wear?",
        a: "Comfortable clothes you can move in and supportive trainers. Have some water nearby."
    },
    {
        group: "Sessions",
        q: "Can we train outside?",
        a: "Yes. We can use your garden or an agreed local space, and move indoors if the weather turns."
    },
    {
        group: "Sessions",
        q: "What equipment do you bring?",
        a: "Whatever the session needs, including dumbbells, kettlebells, a TRX suspension trainer, resistance bands, slam and wall balls and boxing kit."
    },
    {
        group: "Areas",
        q: "Do you train in villages as well as towns?",
        a: "Yes. Villages and rural homes within the travel area are very much included."
    },
    {
        group: "Areas",
        q: "How do I check whether you cover my home?",
        a: "Use the coverage checker on the areas page, or send your town or postcode with your enquiry."
    },
    {
        group: "Over 40s and 50s",
        q: "Is it too late to start at 60?",
        a: "No. Strength and balance can be improved later in life. Start gently, build gradually and speak to your GP first if you have a health condition or haven't exercised for some time."
    },
    {
        group: "Over 40s and 50s",
        q: "How often should over-50s exercise?",
        a: "NHS guidance for adults is at least 150 minutes of moderate activity a week, plus strengthening activities on at least two days. For over-65s it also includes balance and flexibility."
    },
    {
        group: "Over 40s and 50s",
        q: "Is strength training safe with aching joints?",
        a: "Often it can be, with suitable exercises and good technique. Get advice from your GP or physiotherapist first, and tell Nick so sessions can be adapted."
    },
    {
        group: "Online",
        q: "How does online coaching work?",
        a: "Live one-to-one video sessions or a personalised programme to follow, with regular check-ins."
    },
    {
        group: "Online",
        q: "What do I need for online coaching?",
        a: "A phone, tablet or laptop with a camera, a stable internet connection and a little clear space."
    },
    {
        group: "Policies",
        q: "What is the cancellation policy?",
        a: "Please give at least 24 hours' notice to cancel a session. Packages are non-refundable; this does not affect your statutory rights."
    },
    {
        group: "Policies",
        q: "What happens to my details?",
        a: "They are used to reply to your enquiry and arrange coaching, and are not sold. See the privacy notice."
    }
];
const services = {
    "home-personal-training": {
        answer: [
            "Is there a personal trainer who will come to my house in East Devon?",
            "Yes. Nick Kelly travels to clients' homes and gardens across East Devon, West Dorset and South Somerset, bringing kettlebells, dumbbells, TRX, bands and boxing kit. Sessions last 45 minutes. You need no equipment, only room to move."
        ],
        name: "At-home personal training",
        eyebrow: "Private · At your home",
        goal: "strength",
        title: "Home Personal Trainer in East Devon",
        description: "A personal trainer who comes to your home with all equipment supplied. Private 45-minute sessions from an Axminster-based coach with 23 years' experience.",
        h1: "The gym comes to you.",
        lead: "Private coaching in your home, garden or chosen space, with every piece of equipment brought to your door.",
        benefits: [
            [
                "No commute",
                "No journey, no parking, no waiting for a squat rack. The hour you save is yours."
            ],
            [
                "No audience",
                "Discreet one-to-one sessions in your own space, built around you and your pace."
            ],
            [
                "No kit to buy",
                "Dumbbells, kettlebells, TRX, bands, boxing and more arrive with me."
            ]
        ],
        body: [
            "Time, equipment and confidence are the reasons most people never start. Training at home removes all three.",
            "I arrive at a time that works for you, set up, coach a focused 45-minute session built around your body and goals, then pack down and leave. Your day carries on."
        ]
    },
    "personal-training-over-40": {
        name: "Personal training over 40",
        eyebrow: "Specialist · 40+",
        goal: "wellbeing",
        title: "Personal Trainer for Over 40s",
        description: "Strength, energy and confidence for men and women over 40. Private coaching at home in the South West or online, from a coach who understands this stage of life.",
        h1: "Training that respects where you are now.",
        lead: "For men and women over 40 who want to feel stronger, leaner and more like themselves again.",
        benefits: [
            [
                "Recovery matters",
                "Programmes allow for sleep, stress and joints that have opinions."
            ],
            [
                "Strength first",
                "Strength training supports muscle, bone health and everyday capability."
            ],
            [
                "Real life included",
                "Work, family and travel are planned for, not treated as failures."
            ]
        ],
        body: [
            "After 40, the answer is rarely to train like you're 25. It's to train consistently, with good technique, and progress at the right rate.",
            "With 23 years of coaching behind me, I know when to push, when to adapt, and when you're capable of more than you believe."
        ]
    },
    "personal-training-over-50": {
        answer: [
            "Can you recommend a personal trainer for someone over 50 in East Devon?",
            "Nick Kelly specialises in adults over 40 and is approaching 50 himself. He builds strength, mobility and balance at your own pace at home, in line with NHS advice to do strengthening activities on at least two days a week."
        ],
        name: "Personal training over 50",
        eyebrow: "Specialist · 50+",
        goal: "mobility",
        title: "Personal Trainer for Over 50s",
        description: "Personal training for over-50s: strength, mobility and independence, coached privately by someone approaching 50 himself. Home sessions or online.",
        h1: "Stay strong. Keep moving. Enjoy life.",
        lead: "Approaching 50 myself, I know why staying active matters more with every year, and how to do it sensibly.",
        benefits: [
            [
                "Independence",
                "Get up, climb, carry and travel with ease."
            ],
            [
                "Balance",
                "Steadiness is trainable, and worth training early."
            ],
            [
                "Confidence",
                "Start gently, understand each movement, and build from there."
            ]
        ],
        body: [
            "We all get the odd ache and pain, and none of us want to lose strength, mobility or independence as the years go by.",
            "Whether you're working, approaching retirement or already retired, training is tailored to you and your ability."
        ]
    },
    "strength-and-mobility": {
        name: "Strength & mobility",
        eyebrow: "Move well",
        goal: "mobility",
        title: "Strength & Mobility Coaching Over 40",
        description: "Coaching to build strength, improve mobility and move with more ease. In person around Axminster or live online.",
        h1: "Move freely. Lift confidently.",
        lead: "Strength and mobility coached together, so everyday movement feels easier.",
        benefits: [
            [
                "Better range",
                "Hips, shoulders and spine that move the way you need them to."
            ],
            [
                "Usable strength",
                "Train the patterns you use: sit, stand, push, pull, carry."
            ],
            [
                "Careful progress",
                "Technique before load, every time."
            ]
        ],
        body: [
            "Stiffness and weakness tend to arrive quietly. Regular, well-coached work is how you push back.",
            "Each programme starts with how you move today and builds from there."
        ]
    },
    "healthy-ageing": {
        name: "Healthy ageing",
        eyebrow: "Long-term wellbeing",
        goal: "wellbeing",
        title: "Healthy Ageing Fitness Coaching",
        description: "Gentle, purposeful coaching for older adults and retirees: strength, balance and confidence, delivered privately at home.",
        h1: "Your later years deserve your strength.",
        lead: "Purposeful, private coaching for retirees and older adults who want to stay capable and independent.",
        benefits: [
            [
                "At your pace",
                "No rushing, no comparison, no crowd."
            ],
            [
                "Practical goals",
                "Stairs, gardening, grandchildren, holidays."
            ],
            [
                "Accountability",
                "A regular, friendly appointment that keeps you going."
            ]
        ],
        body: [
            "It's never only about exercise. It's about keeping the life you enjoy available to you.",
            "If you have a health condition, we'll work within the advice of your GP or physiotherapist."
        ]
    },
    "partner-training": {
        name: "Partner training",
        eyebrow: "Train together",
        goal: "strength",
        title: "Partner Personal Training at Home",
        description: "Private personal training for couples or two friends, at home with all equipment supplied, across East Devon, West Dorset and South Somerset.",
        h1: "Two people. One habit that sticks.",
        lead: "Train with your partner or a friend: shared motivation, individual coaching.",
        benefits: [
            [
                "Accountability",
                "It's harder to skip when someone's waiting."
            ],
            [
                "Individual levels",
                "Same session, different weights and progressions."
            ],
            [
                "Time together",
                "A healthier date in the diary."
            ]
        ],
        body: [
            "Partner sessions suit couples, neighbours and friends who'd rather not start alone.",
            "Each of you gets coached on your own technique and goals."
        ]
    },
    "small-group-training": {
        name: "Small group training",
        eyebrow: "Private groups of 3–4",
        goal: "wellbeing",
        title: "Private Small Group Personal Training",
        description: "Private small group personal training for three or four friends, family or colleagues, at your home or chosen space.",
        h1: "Your own private training group.",
        lead: "Three or four people you choose, coached properly, somewhere comfortable.",
        benefits: [
            [
                "Sociable",
                "Encouragement built in."
            ],
            [
                "Still personal",
                "Small enough to watch every rep."
            ],
            [
                "Your venue",
                "A garden, a barn, a living room or a local space."
            ]
        ],
        body: [
            "A small private group gives you the energy of a class without the anonymity of one.",
            "Gather the people, agree a time, and I'll bring the rest."
        ]
    },
    "private-circuit-classes": {
        name: "Private circuit classes",
        eyebrow: "Structured sessions",
        goal: "weight",
        title: "Private Circuit Classes in East Devon",
        description: "Structured, results-focused private circuit classes for your group, with equipment supplied and every station scaled to ability.",
        h1: "Circuits, without the shouting.",
        lead: "Structured, results-focused sessions for a private group, scaled to everyone taking part.",
        benefits: [
            [
                "Full body",
                "Strength and fitness in one session."
            ],
            [
                "Scalable",
                "Every station has easier and harder options."
            ],
            [
                "Private",
                "Your people only."
            ]
        ],
        body: [
            "Circuits are an efficient way to train a group. Good coaching keeps them safe and worthwhile.",
            "Ideal for clubs, friendship groups, families and workplaces."
        ]
    }
};
// Added after the original set. `extra` keeps them out of the format showcase on the private training page.
Object.assign(services, {
    "outdoor-personal-training": {
        extra: true,
        name: "Outdoor training",
        eyebrow: "In the fresh air",
        goal: "wellbeing",
        title: "Outdoor Personal Training in East Devon",
        description: "Private outdoor personal training in your garden or a quiet local space, with all equipment brought to you across East Devon, West Dorset and South Somerset.",
        h1: "Train outside, coached privately.",
        lead: "Your garden or a quiet local spot, with every piece of kit brought to you.",
        benefits: [
            [
                "Fresh air",
                "A change of scene that makes many people keener to turn up."
            ],
            [
                "Your space",
                "Start in the garden, with no travel and no audience."
            ],
            [
                "Weather aware",
                "If it turns, we move indoors and carry on."
            ]
        ],
        body: [
            "Outdoor sessions use the same equipment and the same planning as indoor ones: strength, mobility, balance and fitness, at your pace.",
            "Where we train is agreed with you first, based on your ability, the ground underfoot and the weather."
        ]
    },
    "weight-management-support": {
        extra: true,
        name: "Weight management support",
        eyebrow: "Sustainable habits",
        goal: "wellbeing",
        title: "Personal Trainer for Weight Management",
        description: "Strength training, habits and accountability to support sustainable weight management, coached privately at home or online. No crash diets or promises.",
        h1: "Steady habits, not crash diets.",
        lead: "Strength, activity and accountability that can support a healthier weight over time.",
        benefits: [
            [
                "Strength",
                "Helps you keep muscle while you work on your weight."
            ],
            [
                "Habits",
                "Sleep, movement and routine, changed one step at a time."
            ],
            [
                "Accountability",
                "A regular session and someone who checks in."
            ]
        ],
        body: [
            "I coach exercise and general healthy habits. I am not a nutritionist and do not write diet plans; the NHS Eatwell Guide is a sensible starting point for food.",
            "Results vary from person to person and are never guaranteed. If you have a health condition, or take medication that affects your weight, speak to your GP first."
        ]
    }
});
const onlineServices = {
    "live-one-to-one": {
        name: "Live one-to-one sessions",
        train: "online",
        wa: "online",
        title: "Live Online Personal Training Sessions",
        description: "One-to-one live video personal training with Nick Kelly for over-40s, wherever you are.",
        h1: "Coached live, in your own room.",
        lead: "A private video session where I watch, correct and encourage in real time.",
        points: [
            "Real-time technique coaching",
            "Built around the space and kit you have",
            "Times agreed around your diary and time zone"
        ],
        how: [
            "We set up your space and camera so I can see you clearly.",
            "Each session is planned in advance and coached live.",
            "Between sessions you follow a simple plan and check in."
        ]
    },
    "online-fitness-classes": {
        name: "Online fitness classes",
        train: "classes",
        wa: "classes",
        upcoming: true,
        title: "Online Fitness Classes for Over 40s",
        description: "Register your interest in live online fitness classes and wellbeing workshops for over-40s. Dates to be announced.",
        h1: "Online classes are on the way.",
        lead: "Small, friendly live classes and wellbeing workshops for over-40s. Register your interest and you'll hear first.",
        points: [
            "Strength and mobility classes",
            "Gentle fitness for getting started",
            "Fitness and wellbeing workshops"
        ],
        how: [
            "Tell me what you'd like to join.",
            "Classes are scheduled around real interest.",
            "You'll get the details before anything opens. No commitment."
        ]
    },
    "online-consultations": {
        name: "Online consultations",
        train: "online",
        wa: "consultation",
        title: "Online Fitness Consultation | Request a Call",
        description: "Request an online fitness consultation with an experienced over-40s coach: your goals, routine and next steps.",
        h1: "A clear next step, by video.",
        lead: "Talk through your goals, routine and obstacles with a coach of 23 years.",
        points: [
            "A free 15-minute introductory call",
            "Honest advice about what would help",
            "No obligation to continue"
        ],
        how: [
            "Send a short request.",
            "We agree a time that works.",
            "You leave knowing what a sensible plan looks like."
        ]
    },
    "online-programmes": {
        name: "Personalised programmes",
        train: "online",
        wa: "online",
        title: "Personalised Online Fitness Programmes",
        description: "A personalised online training programme with weekly check-ins and accountability, for over-40s wherever they live.",
        h1: "Your programme, not a template.",
        lead: "Built around your goals and time, with regular weekly check-ins and ongoing support.",
        points: [
            "Your own programme",
            "Weekly check-ins and progress reviews",
            "Adjustments as life changes"
        ],
        how: [
            "We talk about your goals and what equipment you have.",
            "You receive a programme you can actually follow.",
            "We review progress and adapt it together."
        ]
    }
};
const articles = [
    {
        "slug": "personal-trainer-cost-devon",
        "category": "Choosing a coach",
        "minutes": 3,
        "date": "2026-12-20",
        "title": "How much does a personal trainer cost in Devon?",
        "description": "What affects the price of a personal trainer, and what at-home coaching with Nick Kelly costs.",
        "answer": "With Nick Kelly, one-to-one at-home packages start at £480 for 8 sessions over 30 days, which is £60 a session with equipment and travel included. Training with a partner or in a small group lowers the cost per person.",
        "sections": [
            [
                "What affects the price",
                "Experience, session length, where you train and whether travel and equipment are included all make a difference. A gym rate may not include membership, and an online plan may not include live coaching, so compare like with like."
            ],
            [
                "One-to-one prices",
                "Awaken 30 is £480 for 8 sessions, Evolve 60 is £920 for 16 and Transform 90 is £1,320 for 24. That works out at £55 to £60 a session."
            ],
            [
                "Sharing the cost",
                "Partner packages start at £640 in total for 8 sessions. A group of four starts at £800, or £200 each."
            ],
            [
                "Is it worth it?",
                "It depends on what has stopped you before. If it was time, travel, confidence or not knowing what to do, a planned session at home removes a lot of that. A free 15-minute call is a good way to find out before you spend anything."
            ]
        ]
    },
    {
        "slug": "balance-exercises-for-older-adults",
        "category": "Healthy ageing",
        "minutes": 4,
        "date": "2026-12-20",
        "title": "Balance exercises for older adults you can do at home",
        "seoTitle": "Balance exercises for older adults at home",
        "description": "Four simple balance and leg strength exercises to try at home, with support close by.",
        "answer": "Try standing on one leg, walking heel to toe, rising from a chair and heel raises, holding a sturdy support whenever you need it. NHS guidance advises over-65s to work on strength, balance and flexibility on at least two days a week.",
        "sections": [
            [
                "Set up safely",
                "Wear supportive shoes, clear the floor and stand beside a kitchen counter or a heavy chair. If you have had a fall, feel dizzy or have a health condition, speak to your GP first."
            ],
            [
                "Standing on one leg",
                "Hold your support, lift one foot slightly and stand tall for up to ten seconds. Change sides and repeat a few times."
            ],
            [
                "Heel-to-toe walk",
                "Next to the counter, place one heel just in front of the other toes and walk a few slow steps, looking ahead."
            ],
            [
                "Sit to stand and heel raises",
                "Stand up from a firm chair and sit down slowly, using your hands if needed. Then, holding the counter, rise onto your toes and lower with control."
            ],
            [
                "Build gradually",
                "Do a little, often. Use less support only when it feels steady. Stop if you feel pain, faint or unwell."
            ]
        ],
        "sources": [
            [
                "NHS: balance exercises",
                "https://www.nhs.uk/live-well/exercise/balance-exercises/"
            ],
            [
                "NHS: physical activity guidelines for older adults",
                "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-older-adults/"
            ]
        ]
    },
    {
        "slug": "best-exercise-for-over-60s",
        "category": "Healthy ageing",
        "minutes": 3,
        "date": "2026-12-20",
        "title": "What is the best exercise for over 60s?",
        "description": "Why a mix of walking, strength and balance work serves most people better than any single exercise.",
        "answer": "There isn't one. A mix works best: regular moderate activity such as brisk walking, plus strength and balance work. NHS guidance for over-65s is 150 minutes of moderate activity a week and strength, balance and flexibility on at least two days.",
        "sections": [
            [
                "Keep moving",
                "Walking, cycling, dancing and gardening all count. Moderate effort means you can still talk but not sing."
            ],
            [
                "Get stronger",
                "Sit-to-stands, resistance bands, carrying shopping and weights all help you keep the strength that everyday life asks for."
            ],
            [
                "Practise balance",
                "Short, regular practice with something to hold is a sensible start, and it pairs well with strength work."
            ],
            [
                "Choose what you'll keep doing",
                "The exercise you enjoy and repeat matters more than a perfect plan. Start below what you think you can do, and speak to your GP first if you haven't exercised for some time."
            ]
        ],
        "sources": [
            [
                "NHS: physical activity guidelines for older adults",
                "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-older-adults/"
            ]
        ]
    },
    {
        slug: "fitness-after-50",
        category: "Healthy ageing",
        minutes: 4,
        title: "Why strength training matters more as we get older",
        description: "Muscle, balance and independence: why strength work deserves a place in your week after 40, and how to begin sensibly.",
        sections: [
            [
                "What changes",
                "From midlife, muscle and strength tend to decline gradually if nothing challenges them. You notice it in small things first: getting up from a low chair, carrying shopping, a flight of stairs that feels longer than it did."
            ],
            [
                "What helps",
                "The encouraging part is that the body keeps responding to training well into later life. UK Chief Medical Officers' guidance advises adults to do muscle-strengthening activity on at least two days a week, alongside regular aerobic activity, with balance work added for older adults."
            ],
            [
                "How to start",
                "Start with movements you already use: sitting and standing, pushing, pulling, carrying. Learn them well with light resistance. Add a little over weeks, not days. If you have a health condition, check with your GP first."
            ],
            [
                "The real goal",
                "It isn't about looking like anyone else. It's about keeping your choices: the walk you enjoy, the garden you look after, the holiday you want to take."
            ]
        ]
    },
    {
        "slug": "no-gym-membership-needed",
        "category": "Training advice",
        "minutes": 3,
        "date": "2026-12-20",
        "title": "Personal trainer at home or gym membership?",
        "description": "Cost, time, privacy and support: how training at home with a coach compares with joining a gym.",
        "answer": "A gym costs less each month and suits people who are confident training alone. A trainer who comes to you costs more, but includes coaching, equipment and a fixed appointment, with no travel and no audience.",
        "sections": [
            [
                "Cost",
                "A membership is usually the cheaper monthly option. Coaching costs more because it is one-to-one, planned for you and brought to your door. Add any travel and joining fees to the gym figure before comparing."
            ],
            [
                "Time",
                "Getting to a gym, changing and waiting for equipment all take time. At home, a 45-minute session takes 45 minutes."
            ],
            [
                "Confidence and privacy",
                "Some people enjoy a busy gym. Others never go because of it. At home there is nobody watching and someone showing you what to do."
            ],
            [
                "Which suits you?",
                "If you train regularly and know what you're doing, a gym may be all you need. If you keep stopping, or want to learn good technique, coaching is worth considering. Some people do both."
            ]
        ]
    },
    {
        slug: "how-to-choose-a-personal-trainer",
        category: "Choosing a coach",
        minutes: 4,
        title: "How to choose a personal trainer: questions to ask before you book",
        seoTitle: "How to choose a personal trainer",
        description: "Experience, fit, safety and clarity: what to ask any personal trainer before you commit.",
        sections: [
            [
                "Who do they usually coach?",
                "A trainer who mostly prepares 25-year-olds for physique goals may not be the right fit for a 55-year-old who wants to move well. Ask."
            ],
            [
                "How do they adapt?",
                "Good coaching changes with your sleep, stress, joints and history. Ask what happens when something hurts or a week goes wrong."
            ],
            [
                "Are they qualified and insured?",
                "Ask to see current qualifications, insurance and first aid. A professional will be glad you asked."
            ],
            [
                "Is everything clear?",
                "You should understand what you're buying, what it costs and how to stop, before you start. No pressure, no surprises."
            ]
        ]
    },
    {
        slug: "getting-back-into-exercise-after-years-away",
        category: "Mindset & wellbeing",
        minutes: 3,
        title: "Getting back into exercise after years away",
        description: "How to restart without overdoing it, losing heart or comparing yourself with who you were.",
        sections: [
            [
                "Start smaller than you think",
                "Enthusiasm in week one often causes the soreness that ends week two. Leave something in the tank and come back."
            ],
            [
                "Compare forwards",
                "Measure this month against last month, not against your thirties."
            ],
            [
                "Make it an appointment",
                "A fixed time with someone else is far harder to cancel than a vague intention."
            ],
            [
                "Notice the other wins",
                "Sleep, mood and energy often improve before the mirror changes. They count."
            ]
        ]
    },
    {
        slug: "personal-trainer-east-devon-what-to-expect",
        category: "Private training",
        minutes: 4,
        date: "2026-11-02",
        title: "What to expect from your first at-home personal training session",
        seoTitle: "Your first at-home personal training session",
        description: "From the moment I arrive to the moment I leave: what a 45-minute private session in your home or garden actually involves.",
        sections: [
            [
                "Before I arrive",
                "Every session is planned in advance around you: your goals, your ability and how you've been feeling. I pack only the equipment that session needs, so nothing is wasted and nothing is missing."
            ],
            [
                "When I arrive",
                "I come to your home, garden or agreed space, on time and ready to set up. All you need is a little clear floor space. A room or a patch of lawn is plenty, and you don't need to buy a thing."
            ],
            [
                "The 45 minutes",
                "A warm-up, focused strength and conditioning work, and a calm finish. Exercises are adjusted as we go, because a good coach watches how you move and responds. Beginners are very welcome: you don't need to be fit to start."
            ],
            [
                "Afterwards",
                "I pack everything away and leave, and your day carries on without any travelling. Between sessions we keep in touch, so the next one builds on this one."
            ]
        ]
    },
    {
        slug: "building-consistency-when-motivation-disappears",
        category: "Mindset & wellbeing",
        minutes: 4,
        date: "2026-11-09",
        title: "Building consistency when motivation disappears",
        description: "Motivation comes and goes. Habits, appointments and small wins are what keep you training through the weeks when you don't feel like it.",
        sections: [
            [
                "Motivation is unreliable",
                "Almost everyone starts with enthusiasm and loses it by week three. That isn't a character flaw. It's normal, and it's why sustainable habits matter more than temporary motivation."
            ],
            [
                "Make it an appointment",
                "A fixed time with another person is much harder to skip than a vague plan. Accountability is one of the biggest things a coach provides."
            ],
            [
                "Lower the bar on bad days",
                "A shorter, gentler session still counts. The aim is to keep the habit alive, not to prove anything every time."
            ],
            [
                "Count more than the mirror",
                "Sleep, mood, energy and how easily you move often improve first. Notice them. They're the reason the habit lasts."
            ]
        ]
    },
    {
        slug: "effective-training-without-a-home-gym",
        category: "Training advice",
        minutes: 3,
        date: "2026-11-16",
        title: "Effective training without a home gym: what you actually need",
        seoTitle: "Effective training without a home gym",
        description: "Kettlebells, bands, a suspension trainer and a mat go a very long way. Here is how a well-planned session works without a gym.",
        sections: [
            [
                "Less equipment than you think",
                "A handful of well-chosen tools covers strength, mobility and conditioning: kettlebells, dumbbells, resistance bands, a TRX suspension trainer, slam balls and a mat."
            ],
            [
                "Why variety helps",
                "Different tools let a session change from week to week. That keeps training interesting and lets us match the exercise to the person, rather than the person to the machine."
            ],
            [
                "Space is not a barrier",
                "Roughly the area of a large rug is enough for most sessions. We can use a living room, a spare room, a garage or the garden."
            ],
            [
                "What you don't need",
                "A membership, a car journey, or a garage full of kit. In-person sessions arrive with everything needed, and online sessions are planned around whatever you have."
            ]
        ]
    },
    {
        slug: "online-personal-training-how-it-works",
        category: "Online coaching",
        minutes: 4,
        date: "2026-11-23",
        title: "How online personal training works (and who it suits)",
        description: "Live video sessions, a personalised programme and weekly check-ins: how remote coaching works, and why it can feel as personal as training in person.",
        sections: [
            [
                "Live, not pre-recorded",
                "In a live session I can see you, watch your technique, correct it and encourage you in real time. It's one-to-one coaching, not a generic video."
            ],
            [
                "A programme built for you",
                "Your plan reflects your goals, your schedule and the equipment you have, including none. It is reviewed and adjusted as life changes."
            ],
            [
                "Who it suits",
                "People who live outside my local area, who travel, or who simply prefer to train in their own space at times that suit them. If you're not confident with technology, we set everything up together first."
            ],
            [
                "Getting started",
                "It begins with a free 15-minute conversation about your goals and routine, with no obligation to continue."
            ]
        ]
    },
    {
        slug: "couples-and-partner-personal-training-at-home",
        category: "Private training",
        minutes: 3,
        date: "2026-11-30",
        title: "Partner training: why couples get fitter together",
        description: "Shared motivation, individual coaching: how training with a partner or friend at home can make healthy habits stick.",
        sections: [
            [
                "Built-in accountability",
                "It's much harder to skip a session when someone else is waiting. For many couples, that shared commitment is what makes the habit stick."
            ],
            [
                "Different levels, same session",
                "Each of you works at your own level, with your own weights and progressions, and gets coaching on your own technique."
            ],
            [
                "A healthier shared routine",
                "Training together at home turns fitness into time spent with each other, without a crowded gym or anyone watching."
            ],
            [
                "Friends and small groups too",
                "Two friends, or a private group of three or four, can work together in the same way, at a home or venue you choose."
            ]
        ]
    },
    {
        slug: "balance-and-mobility-for-over-50s",
        category: "Healthy ageing",
        minutes: 4,
        date: "2026-12-07",
        title: "Balance and mobility: staying capable and independent over 50",
        seoTitle: "Balance and mobility over 50",
        description: "Why balance and mobility deserve attention as we age, and how to begin safely and gradually.",
        sections: [
            [
                "Why they matter",
                "Moving freely and staying steady underpin everyday independence: getting up from the floor, climbing stairs, walking uneven ground and enjoying holidays, golf or the garden."
            ],
            [
                "Both can be trained",
                "Balance and mobility respond to regular, well-coached practice, much like strength. Starting early and building gradually works best."
            ],
            [
                "Start gently",
                "Begin with simple, controlled movements and learn them well. Progress is about doing a little more over weeks, not pushing hard in a single session."
            ],
            [
                "Talk to a professional",
                "If you have a medical condition or injury, speak to your GP or physiotherapist about exercise first. We'll go through your history privately before any training."
            ]
        ]
    },
    {
        slug: "from-scotland-to-dubai-to-devon",
        category: "Nick's story",
        minutes: 3,
        date: "2026-12-14",
        title: "From Scotland to Dubai to Devon: Nick Kelly's coaching story",
        description: "Twenty-three years of coaching, a decade with private clients in Dubai, and why Nick now brings personal training to people's homes in East Devon.",
        sections: [
            [
                "It began in 2003",
                "Nick started coaching in Scotland, learning how different people train and what each of them needs."
            ],
            [
                "Ten years in Dubai",
                "A decade with private clients, where discretion, high standards and personal attention were expected, shaped how he coaches today."
            ],
            [
                "Why East Devon",
                "Now based in Axminster, Nick brings that experience to clients' homes and gardens across East Devon, West Dorset and South Somerset, with every piece of equipment brought along."
            ],
            [
                "Experience is judgement",
                "The value of 23 years isn't the number. It's knowing when to push, when to adapt, and when someone is capable of more than they believe."
            ]
        ]
    },
    {
        slug: "what-happens-on-a-free-fitness-consultation",
        category: "Choosing a coach",
        minutes: 3,
        date: "2026-12-16",
        title: "What happens on a free fitness consultation?",
        description: "A relaxed 15-minute conversation, no obligation and no hard sell. Here is what to expect and how to get the most from it.",
        sections: [
            [
                "A conversation, not a sales pitch",
                "The free 15-minute call is a chance to talk about your goals and for us both to decide whether working together makes sense. There is no pressure to continue."
            ],
            [
                "What we'll cover",
                "Your goals, your routine, any past attempts that didn't stick, where you live and whether in-person or online coaching suits you better."
            ],
            [
                "What you'll leave with",
                "A clear idea of what a sensible plan looks like, which option fits you, and what the next step would be if you want one."
            ],
            [
                "How to prepare",
                "There is nothing to prepare. If it helps, think about what you'd like to be able to do in six months that feels difficult today."
            ]
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_0issdhx2s0xsm._.js.map