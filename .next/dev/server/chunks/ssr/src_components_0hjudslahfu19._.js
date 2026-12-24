(()=>{"use strict";module.exports=["[project]/src/components/blog/Library.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Library
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function Library({ items }) {
    const [topic, setTopic] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("All");
    const list = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const topics = [
        "All",
        ...new Set(items.map((a)=>a.category))
    ];
    const shown = topic === "All" ? items : items.filter((a)=>a.category === topic);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const ul = list.current;
        if (!ul || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let lastShake = -1e6, queued = false;
        const root = document.querySelector(".kb");
        const shake = ()=>{
            if (!root) return;
            root.classList.remove("kl-shake");
            void root.offsetWidth;
            root.classList.add("kl-shake");
            setTimeout(()=>root.classList.remove("kl-shake"), 460);
        };
        const reveal = ()=>{
            queued = false;
            const cards = [
                ...ul.children
            ];
            const vh = window.innerHeight;
            const due = cards.filter((li)=>li.dataset.in !== "true" && li.getBoundingClientRect().top < vh * (window.innerWidth < 640 ? 0.7 : 0.82));
            if (!due.length) return;
            const cols = getComputedStyle(ul).gridTemplateColumns.split(" ").length;
            let seen = false;
            due.forEach((li)=>{
                const r = li.getBoundingClientRect();
                if (r.bottom > 0) seen = true;
                li.style.setProperty("--d", `${cards.indexOf(li) % cols * 90}ms`);
                li.dataset.in = "true";
            });
            const now = performance.now();
            if (seen && now - lastShake > 800) {
                lastShake = now;
                setTimeout(shake, 470 + (cols - 1) * 45);
            }
        };
        const ask = ()=>{
            if (!queued) {
                queued = true;
                requestAnimationFrame(reveal);
            }
        };
        ask();
        window.addEventListener("scroll", ask, {
            passive: true
        });
        window.addEventListener("resize", ask);
        return ()=>{
            window.removeEventListener("scroll", ask);
            window.removeEventListener("resize", ask);
        };
    }, [
        topic
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("noscript", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                    children: ".kl-grid > li{opacity:1!important;translate:none!important}"
                }, void 0, false, {
                    fileName: "[project]/src/components/blog/Library.js",
                    lineNumber: 57,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/blog/Library.js",
                lineNumber: 57,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "kb-topics",
                role: "group",
                "aria-label": "Topics",
                children: topics.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-pressed": t === topic,
                        onClick: ()=>setTopic(t),
                        children: [
                            t,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: t === "All" ? items.length : items.filter((a)=>a.category === t).length
                            }, void 0, false, {
                                fileName: "[project]/src/components/blog/Library.js",
                                lineNumber: 61,
                                columnNumber: 16
                            }, this)
                        ]
                    }, t, true, {
                        fileName: "[project]/src/components/blog/Library.js",
                        lineNumber: 60,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/blog/Library.js",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "kl-grid",
                ref: list,
                children: shown.map((a, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: `/blog/${a.slug}`,
                            className: "kl-card",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                    src: a.img,
                                    alt: "",
                                    fill: true,
                                    sizes: "(max-width: 640px) 50vw, (max-width: 1200px) 33vw, 25vw"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/blog/Library.js",
                                    lineNumber: 69,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "kl-no",
                                    "aria-hidden": "true",
                                    children: String(i + 1).padStart(2, "0")
                                }, void 0, false, {
                                    fileName: "[project]/src/components/blog/Library.js",
                                    lineNumber: 70,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "kl-chip",
                                    children: a.category
                                }, void 0, false, {
                                    fileName: "[project]/src/components/blog/Library.js",
                                    lineNumber: 71,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "kl-info",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    viewBox: "0 0 16 16",
                                                    "aria-hidden": "true",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                            cx: "8",
                                                            cy: "8",
                                                            r: "6.2"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/blog/Library.js",
                                                            lineNumber: 73,
                                                            columnNumber: 65
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M8 4.6V8l2.2 1.4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/blog/Library.js",
                                                            lineNumber: 73,
                                                            columnNumber: 97
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/blog/Library.js",
                                                    lineNumber: 73,
                                                    columnNumber: 21
                                                }, this),
                                                a.minutes,
                                                " min read"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/blog/Library.js",
                                            lineNumber: 73,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            children: a.title
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/blog/Library.js",
                                            lineNumber: 74,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "kl-desc",
                                            children: a.description
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/blog/Library.js",
                                            lineNumber: 75,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "kl-go",
                                            children: [
                                                "Read article ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        name: "arrow",
                                                        size: 15
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/blog/Library.js",
                                                        lineNumber: 76,
                                                        columnNumber: 57
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/blog/Library.js",
                                                    lineNumber: 76,
                                                    columnNumber: 54
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/blog/Library.js",
                                            lineNumber: 76,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/blog/Library.js",
                                    lineNumber: 72,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/blog/Library.js",
                            lineNumber: 68,
                            columnNumber: 13
                        }, this)
                    }, a.slug, false, {
                        fileName: "[project]/src/components/blog/Library.js",
                        lineNumber: 67,
                        columnNumber: 11
                    }, this))
            }, topic, false, {
                fileName: "[project]/src/components/blog/Library.js",
                lineNumber: 65,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/blog/Library.js",
        lineNumber: 56,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/motion/SectionStack.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SectionStack
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
// Scroll Stack (after reactbits.dev/components/scroll-stack), applied to whole page sections.
// Each section fills the screen, stays put and fully clear for a short "hold", and only then does the next
// one slide over it while it eases back. A section taller than the screen scrolls until its bottom is seen first.
const SHRINK = 0.06;
const FADE = 0.55; // how far a covered section sinks into the dark ground behind it
const HOLD = 0.35; // fully clear scrolling before the next section arrives, as a share of the screen height
const RADIUS = 40; // corner radius of an arriving section on phones and tablets
const LAP = 40; // how far each section already overlaps the one above (its rounded corners)
// let a list or panel that scrolls on its own keep the wheel
const scrollsInside = (node, delta)=>{
    for(let el = node; el && el !== document.body; el = el.parentElement){
        if (el.scrollHeight <= el.clientHeight + 1 || !/auto|scroll/.test(getComputedStyle(el).overflowY)) continue;
        if (delta > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
    }
    return false;
};
// Rounded top corners for every section after the first, with no stacking: each laps 40px over the one above.
const roundSections = (home)=>{
    const units = [
        ...home.children
    ].filter((el)=>![
            "SCRIPT",
            "STYLE"
        ].includes(el.tagName) && el.offsetHeight > 0 && ![
            "fixed",
            "absolute"
        ].includes(getComputedStyle(el).position));
    const touched = [];
    const keep = (el)=>touched.push([
            el,
            el.getAttribute("style")
        ]);
    const lapped = units.map((el, i)=>i > 0 && parseFloat(getComputedStyle(el).marginTop) < -1); // already laps in its own CSS
    const plan = units.map((el)=>{
        const cs = getComputedStyle(el);
        const bare = cs.backgroundColor === "rgba(0, 0, 0, 0)" && cs.backgroundImage === "none";
        return {
            pt: parseFloat(cs.paddingTop),
            pb: parseFloat(cs.paddingBottom),
            bare,
            pos: cs.position
        };
    });
    keep(home);
    home.style.background = "#07101b";
    units.forEach((el, i)=>{
        keep(el);
        if (i < units.length - 1 && !lapped[i + 1]) el.style.paddingBottom = `${plan[i].pb + LAP}px`;
        if (i === 0) return;
        el.style.borderRadius = `${RADIUS}px ${RADIUS}px 0 0`;
        if (plan[i].pos === "static") el.style.position = "relative";
        if (plan[i].bare) el.style.background = "#fff";
        if (!lapped[i]) {
            el.style.marginTop = `-${LAP}px`;
            el.style.paddingTop = `${plan[i].pt + LAP}px`;
        }
    });
    return ()=>touched.forEach(([el, st])=>st === null ? el.removeAttribute("style") : el.setAttribute("style", st));
};
function SectionStack({ root = ".home", smallOnly = false, settle = false, round = false, flow = false }) {
    // bumped when a section is added or removed, so the stack never tracks one that has left the page
    const [version, setVersion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    // phones and tablets (same query as app/fit.css): every section is exactly one screen
    const [phone, setSmall] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const small = phone && !flow;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const m = window.matchMedia("(max-width: 1279px), (pointer: coarse) and (max-width: 1366px)");
        const read = ()=>setSmall(m.matches);
        read();
        m.addEventListener("change", read);
        return ()=>m.removeEventListener("change", read);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const home = document.querySelector(root);
        if (!home) return;
        // wide screens of a `smallOnly` page keep ordinary scrolling, but with `round` every section after the first still opens with
        // rounded top corners lapping over the one above
        if (smallOnly && !small) return round ? roundSections(home) : undefined;
        const units = [
            ...home.children
        ].flatMap((el)=>el.classList.contains("jn") || el.classList.contains("unit-group") ? [
                ...el.children
            ] : [
                el
            ]).filter((el)=>el.offsetHeight > 0 && ![
                "fixed",
                "absolute"
            ].includes(getComputedStyle(el).position));
        // `round` pages: a dark ground behind the stack so the rounded corners show, and a solid colour on any section that had none
        const painted = [];
        if (round) {
            painted.push([
                home,
                home.style.background
            ]);
            home.style.background = "#07101b";
            units.forEach((el)=>{
                const cs = getComputedStyle(el);
                if (cs.backgroundColor === "rgba(0, 0, 0, 0)" && cs.backgroundImage === "none") {
                    painted.push([
                        el,
                        el.style.background
                    ]);
                    el.style.background = "#fff";
                }
            });
        }
        const shown = units.map(()=>0); // eased progress, so the movement glides instead of stepping
        let tops = [];
        let head = 0;
        let frame = 0;
        // one snap point per section, so a swipe always comes to rest on a whole one
        const marks = small ? units.map(()=>home.appendChild(Object.assign(document.createElement("i"), {
                className: "snap-mark",
                style: "top:0px"
            }))) : [];
        // shrink whatever still will not fit, as a last resort for short screens
        const fit = (el, screen)=>{
            const kids = [
                ...el.children
            ].filter((k)=>![
                    "absolute",
                    "fixed"
                ].includes(getComputedStyle(k).position));
            kids.forEach((k)=>{
                k.style.zoom = "";
            });
            el.style.height = "";
            el.style.minHeight = "0";
            for(let n = 0, z = 1; n < 4 && el.scrollHeight > screen + 1; n++){
                z *= Math.max(0.6, screen / el.scrollHeight);
                kids.forEach((k)=>{
                    k.style.zoom = z.toFixed(3);
                });
            }
            Object.assign(el.style, {
                height: `${screen}px`,
                minHeight: `${screen}px`
            });
        };
        const update = ()=>{
            frame = 0;
            let moving = false;
            const rects = units.map((el)=>el.getBoundingClientRect().top);
            units.forEach((el, i)=>{
                // phones and tablets: a section arrives with rounded top corners and squares off smoothly as it settles under the header
                if (settle && small && i > 0) {
                    // Time-based, not scroll-based: a swipe snaps a section into place in a fraction of a second, so the corners are
                    // given a target (rounded while it is still arriving, square once it is nearly there) and a transition eases them over about four seconds.
                    const r = rects[i] - head > (window.innerHeight - head) * 0.6 ? RADIUS : 0;
                    if (el.dataset.r !== String(r)) {
                        el.dataset.r = String(r);
                        el.style.borderRadius = `${r}px ${r}px 0 0`;
                    }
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
        const schedule = ()=>{
            frame ||= requestAnimationFrame(update);
        };
        const measure = ()=>{
            head = document.querySelector("header")?.offsetHeight ?? 0; // its height once the bar above it has scrolled away
            const bar = document.querySelector(".mobile-bar")?.offsetHeight;
            const foot = small ? bar ?? 0 : window.innerWidth < 900 ? 70 : 0; // the phone bar along the bottom
            const screen = window.innerHeight - head - foot;
            if (small) {
                units.forEach((el, i)=>{
                    if ("TURBOPACK compile-time truthy", 1) el.style.transition = "border-radius 4s cubic-bezier(.25, .1, .2, 1)";
                    Object.assign(el.style, {
                        position: "relative",
                        top: "0px",
                        marginTop: "0px",
                        marginBottom: "0px",
                        zIndex: i + 1,
                        transform: ""
                    });
                    fit(el, screen);
                });
                // measured while still in normal flow, so wrappers and offsets are all accounted for
                const base = home.getBoundingClientRect().top;
                units.forEach((el, i)=>{
                    marks[i].style.top = `${el.getBoundingClientRect().top - base}px`;
                    marks[i].style.scrollMarginTop = `${head}px`;
                });
                units.forEach((el)=>Object.assign(el.style, {
                        position: "sticky",
                        top: `${head}px`,
                        transformOrigin: "50% 0"
                    }));
                tops = units.map(()=>head);
                return schedule();
            }
            units.forEach((el, i)=>{
                const last = i === units.length - 1;
                Object.assign(el.style, {
                    position: "sticky",
                    zIndex: i + 1,
                    minHeight: last ? "" : `${screen}px`,
                    marginBottom: last ? "" : `${Math.round(window.innerHeight * HOLD)}px`
                });
            });
            tops = units.map((el)=>Math.min(head, window.innerHeight - foot - el.offsetHeight));
            units.forEach((el, i)=>Object.assign(el.style, {
                    top: `${tops[i]}px`,
                    transformOrigin: `50% ${head - tops[i]}px`
                }));
            schedule();
        };
        // Mouse-wheel smoothing, as in the original component. Touch, keys and the scrollbar stay native.
        let goalY = 0;
        let nowY = 0;
        let glide = 0;
        let before = 0;
        const stop = ()=>{
            cancelAnimationFrame(glide);
            glide = 0;
        };
        const step = (time)=>{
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
        };
        const wheel = (e)=>{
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
        };
        const changes = new MutationObserver(()=>setVersion((v)=>v + 1));
        [
            home,
            ...home.querySelectorAll(":scope > .jn")
        ].forEach((el)=>changes.observe(el, {
                childList: true
            }));
        const sizes = new ResizeObserver(measure);
        if (!small) units.forEach((el)=>sizes.observe(el));
        else home.classList.add("is-fitted");
        window.addEventListener("resize", measure);
        // real tablets and phones change their visible height as the browser bars slide away, and turn on rotation
        window.addEventListener("orientationchange", measure);
        window.visualViewport?.addEventListener("resize", measure);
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
        // Phones and tablets: one swipe moves one section. If a fling carries past a section (say the last one, straight on to the
        // footer), it is brought back to the section next to where it started.
        let rest = -1;
        let settleTimer = 0;
        const stops = ()=>[
                ...marks.map((m)=>Math.round(m.getBoundingClientRect().top + window.scrollY - head)),
                Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
            ];
        const nearest = (list, y)=>list.reduce((best, v, i)=>Math.abs(v - y) < Math.abs(list[best] - y) ? i : best, 0);
        const settle = ()=>{
            settleTimer = 0;
            const list = stops();
            const at = nearest(list, window.scrollY);
            if (rest < 0 || Math.abs(at - rest) <= 1) {
                rest = at;
                return;
            }
            rest += Math.sign(at - rest);
            window.scrollTo({
                top: list[rest],
                behavior: "smooth"
            });
        };
        const onSettle = ()=>{
            clearTimeout(settleTimer);
            settleTimer = setTimeout(settle, 160);
        };
        const startRest = small ? setTimeout(()=>{
            rest = nearest(stops(), window.scrollY);
        }, 400) : 0;
        if (small) window.addEventListener("scroll", onSettle, {
            passive: true
        });
        home.classList.add("is-stacked");
        measure();
        return ()=>{
            cancelAnimationFrame(frame);
            stop();
            sizes.disconnect();
            changes.disconnect();
            window.removeEventListener("resize", measure);
            window.removeEventListener("orientationchange", measure);
            window.visualViewport?.removeEventListener("resize", measure);
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("scroll", onSettle);
            clearTimeout(settleTimer);
            clearTimeout(startRest);
            window.removeEventListener("wheel", wheel);
            window.removeEventListener("pointerdown", stop);
            window.removeEventListener("keydown", stop);
            home.classList.remove("is-stacked", "is-fitted");
            painted.forEach(([el, bg])=>{
                el.style.background = bg;
            });
            marks.forEach((m)=>m.remove());
            units.forEach((el)=>[
                    ...el.children
                ].forEach((k)=>{
                    k.style.zoom = "";
                }));
            units.forEach((el)=>Object.assign(el.style, {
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
                    marginTop: "",
                    borderRadius: "",
                    transition: ""
                }));
            units.forEach((el)=>el.removeAttribute("data-r"));
        };
    }, [
        version,
        small,
        root,
        smallOnly,
        settle,
        round
    ]);
    return null;
}
})];})()

//# sourceMappingURL=src_components_0hjudslahfu19._.js.map