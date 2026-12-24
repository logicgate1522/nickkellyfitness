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
})]);})()

//# sourceMappingURL=src_components_1xibn3shpqt19._.js.map