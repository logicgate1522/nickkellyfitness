(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/CoverageExplorer.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CoverageExplorer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$RegionRoad$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/RegionRoad.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/CoverageMap.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/areas.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/geo.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
const tabs = [
    [
        "all",
        "All",
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].length
    ],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regionIds"].map((id)=>[
            id,
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regionLabels"][id],
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regionCounts"][id]
        ])
];
const popular = [
    "axminster",
    "honiton",
    "seaton",
    "sidmouth",
    "colyton",
    "lyme-regis",
    "bridport",
    "chard"
].map((s)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].find((p)=>p.slug === s));
const alpha = [
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"]
].sort((a, b)=>a.name.localeCompare(b.name));
const MAX_K = 7;
const labelAt = {
    "east-devon": [
        -125,
        55
    ],
    "west-dorset": [
        60,
        -78
    ],
    "south-somerset": [
        10,
        -100
    ]
};
const nodes = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].map((p)=>({
        p,
        xy: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["proj"])(p),
        town: !!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["towns"][p.slug],
        main: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["towns"][p.slug]?.tier === 1 || p.slug === "axminster"
    }));
const draw = [
    ...nodes.filter((n)=>!n.town),
    ...nodes.filter((n)=>n.town)
];
const bySlug = Object.fromEntries(nodes.map((n)=>[
        n.p.slug,
        n
    ]));
// Each place connects to its town (towns to Axminster). Delays ripple outward from the centre: towns by distance,
// then each town's villages a beat after it, so the network seems to grow from Axminster.
const maxD = Math.max(...nodes.map((n)=>Math.hypot(n.xy[0] - __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HUB_XY"][0], n.xy[1] - __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HUB_XY"][1])));
const delayOf = {};
nodes.filter((n)=>n.town).forEach((n)=>{
    delayOf[n.p.slug] = 0.5 + Math.hypot(n.xy[0] - __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HUB_XY"][0], n.xy[1] - __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HUB_XY"][1]) / maxD * 1.5;
});
const edges = nodes.filter((n)=>n.p.slug !== "axminster").map((n, i)=>{
    const hub = n.town ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HUB"] : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hubFor"])(n.p);
    const d = n.town ? delayOf[n.p.slug] : (delayOf[hub.slug] ?? 1) + 0.45 + i % 7 * 0.05;
    delayOf[n.p.slug] = d;
    return {
        id: n.p.slug,
        a: bySlug[hub.slug].xy,
        b: n.xy,
        town: n.town,
        region: n.p.region,
        hub: hub.slug,
        d
    };
});
// A gentle curve from one point to another, bowed to one side.
const curve = ([x1, y1], [x2, y2], bow = 0.18)=>{
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1;
    return `M${x1} ${y1}Q${mx - dy * bow} ${my + dx * bow} ${x2} ${y2}`;
};
// Mostly 'contain' (the whole area is visible), a little 'cover' (less empty space on tall or narrow screens).
const baseScale = (z)=>{
    const a = z.w / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["W"], b = z.h / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["H"];
    return Math.pow(Math.min(a, b), 0.7) * Math.pow(Math.max(a, b), 0.3);
};
const reduced = ()=>("TURBOPACK compile-time value", "object") !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clampView = (v, size)=>{
    const s0 = baseScale(size), sc = s0 * v.k, w = size.w / sc, h = size.h / sc;
    return {
        k: v.k,
        cx: w >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["W"] ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["W"] / 2 : Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["W"] - w / 2, Math.max(w / 2, v.cx)),
        cy: h >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["H"] ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["H"] / 2 : Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["H"] - h / 2, Math.max(h / 2, v.cy))
    };
};
const Glyph = ({ d, size = 18 })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: "icon",
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: d
        }, void 0, false, {
            fileName: "[project]/src/components/CoverageExplorer.js",
            lineNumber: 42,
            columnNumber: 220
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/CoverageExplorer.js",
        lineNumber: 42,
        columnNumber: 37
    }, ("TURBOPACK compile-time value", void 0));
_c = Glyph;
const glyph = {
    minus: "M5 12h14",
    plus: "M12 5v14M5 12h14",
    expand: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
    shrink: "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5",
    moon: "M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z",
    sun: "M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4M12 8a4 4 0 100 8 4 4 0 000-8z",
    reset: "M4 12a8 8 0 108-8H7M7 4L4 7l3 3"
};
function CoverageExplorer({ layout = "card", theme: startTheme = "day", title = true, guidesHref = "/areas", guidesLabel = "Area guides" }) {
    _s();
    const box = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const view0 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        cx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["W"] / 2,
        cy: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["H"] / 2,
        k: 1
    });
    const raf = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const drag = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const dragged = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const [size, setSize] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        w: 900,
        h: 640
    });
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        cx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["W"] / 2,
        cy: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["H"] / 2,
        k: 1
    });
    const [region, setRegion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [sel, setSel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [hover, setHover] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(startTheme);
    const [full, setFull] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [list, setList] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const s0 = baseScale(size);
    const scale = s0 * view.k, u = 1 / scale, vw = size.w / scale, vh = size.h / scale;
    const x0 = view.cx - vw / 2, y0 = view.cy - vh / 2;
    const sizeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(size);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CoverageExplorer.useEffect": ()=>{
            view0.current = view;
            sizeRef.current = size;
        }
    }["CoverageExplorer.useEffect"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CoverageExplorer.useEffect": ()=>{
            const el = box.current;
            const ro = new ResizeObserver({
                "CoverageExplorer.useEffect": ([e])=>setSize({
                        w: Math.max(260, e.contentRect.width),
                        h: Math.max(260, e.contentRect.height)
                    })
            }["CoverageExplorer.useEffect"]);
            ro.observe(el);
            const io = new IntersectionObserver({
                "CoverageExplorer.useEffect": ([e])=>{
                    if (e.intersectionRatio >= 0.25) setOn(true);
                    else if (e.intersectionRatio === 0) setOn(false);
                }
            }["CoverageExplorer.useEffect"], {
                threshold: [
                    0,
                    0.25
                ]
            });
            io.observe(el.parentElement); // the container, not the map: the map starts clipped away
            return ({
                "CoverageExplorer.useEffect": ()=>{
                    ro.disconnect();
                    io.disconnect();
                    cancelAnimationFrame(raf.current);
                }
            })["CoverageExplorer.useEffect"];
        }
    }["CoverageExplorer.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CoverageExplorer.useEffect": ()=>{
            const onFs = {
                "CoverageExplorer.useEffect.onFs": ()=>setFull(document.fullscreenElement === box.current)
            }["CoverageExplorer.useEffect.onFs"];
            document.addEventListener("fullscreenchange", onFs);
            return ({
                "CoverageExplorer.useEffect": ()=>document.removeEventListener("fullscreenchange", onFs)
            })["CoverageExplorer.useEffect"];
        }
    }["CoverageExplorer.useEffect"], []);
    const flyTo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CoverageExplorer.useCallback[flyTo]": (t)=>{
            cancelAnimationFrame(raf.current);
            const from = view0.current, sz = sizeRef.current;
            const to = clampView({
                cx: t.cx,
                cy: t.cy,
                k: Math.min(MAX_K, Math.max(1, t.k))
            }, sz);
            if (reduced()) {
                setView(to);
                return;
            }
            const t0 = performance.now(), D = 850;
            const step = {
                "CoverageExplorer.useCallback[flyTo].step": (now)=>{
                    const p = Math.min(1, (now - t0) / D), e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
                    setView(clampView({
                        cx: from.cx + (to.cx - from.cx) * e,
                        cy: from.cy + (to.cy - from.cy) * e,
                        k: from.k * Math.pow(to.k / from.k, e)
                    }, sz));
                    if (p < 1) raf.current = requestAnimationFrame(step);
                }
            }["CoverageExplorer.useCallback[flyTo].step"];
            raf.current = requestAnimationFrame(step);
        }
    }["CoverageExplorer.useCallback[flyTo]"], []);
    const fit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CoverageExplorer.useCallback[fit]": (b, pad = 80)=>{
            const sz = sizeRef.current, sc = Math.min(sz.w / (b.x1 - b.x0 + pad * 2), sz.h / (b.y1 - b.y0 + pad * 2));
            flyTo({
                cx: (b.x0 + b.x1) / 2,
                cy: (b.y0 + b.y1) / 2,
                k: sc / baseScale(sz)
            });
        }
    }["CoverageExplorer.useCallback[fit]"], [
        flyTo
    ]);
    const zoomAt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CoverageExplorer.useCallback[zoomAt]": (px, py, f, animate = true)=>{
            const v = view0.current, sz = sizeRef.current, s = baseScale(sz);
            const k = Math.min(MAX_K, Math.max(1, v.k * f)), sx = v.cx - sz.w / (2 * s * v.k) + px / (s * v.k);
            const sy = v.cy - sz.h / (2 * s * v.k) + py / (s * v.k);
            const t = {
                k,
                cx: sx - (px - sz.w / 2) / (s * k),
                cy: sy - (py - sz.h / 2) / (s * k)
            };
            if (animate) flyTo(t);
            else {
                cancelAnimationFrame(raf.current);
                setView(clampView(t, sz));
            }
        }
    }["CoverageExplorer.useCallback[zoomAt]"], [
        flyTo
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CoverageExplorer.useEffect": ()=>{
            const el = box.current;
            const wheel = {
                "CoverageExplorer.useEffect.wheel": (e)=>{
                    if (!e.ctrlKey && !e.metaKey) return;
                    e.preventDefault();
                    const r = el.getBoundingClientRect();
                    zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * 0.01), false);
                }
            }["CoverageExplorer.useEffect.wheel"];
            el.addEventListener("wheel", wheel, {
                passive: false
            });
            return ({
                "CoverageExplorer.useEffect": ()=>el.removeEventListener("wheel", wheel)
            })["CoverageExplorer.useEffect"];
        }
    }["CoverageExplorer.useEffect"], [
        zoomAt
    ]);
    const choose = (p)=>{
        setSel(p);
        setQ("");
        setHover(null);
        if (region !== "all" && p.region !== region) setRegion("all");
        const [x, y] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["proj"])(p), k = Math.max(view0.current.k, 2.6);
        flyTo({
            cx: x,
            cy: y - 48 / (baseScale(sizeRef.current) * k),
            k
        });
    };
    const pickRegion = (id)=>{
        setRegion(id);
        if (sel && id !== "all" && sel.region !== id) setSel(null);
        if (id === "all") flyTo({
            cx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["W"] / 2,
            cy: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["H"] / 2,
            k: 1
        });
        else fit((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["boundsOf"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].filter((p)=>p.region === id)), 70);
    };
    const reset = ()=>{
        setSel(null);
        setRegion("all");
        setQ("");
        flyTo({
            cx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["W"] / 2,
            cy: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["H"] / 2,
            k: 1
        });
    };
    const fullscreen = ()=>{
        const el = box.current;
        if (document.fullscreenElement) document.exitFullscreen?.();
        else if (el.requestFullscreen) el.requestFullscreen().catch(()=>setFull((f)=>!f));
        else setFull((f)=>!f);
    };
    const onDown = (e)=>{
        if (e.button > 0) return;
        drag.current = {
            x: e.clientX,
            y: e.clientY,
            cx: view.cx,
            cy: view.cy,
            on: false,
            id: e.pointerId
        };
    };
    const onMove = (e)=>{
        const d = drag.current;
        if (!d) return;
        const dx = e.clientX - d.x, dy = e.clientY - d.y;
        if (!d.on && Math.hypot(dx, dy) < 5) return;
        if (!d.on) {
            d.on = true;
            dragged.current = true;
            cancelAnimationFrame(raf.current);
            e.currentTarget.setPointerCapture?.(d.id);
        }
        setView(clampView({
            k: view0.current.k,
            cx: d.cx - dx / scale,
            cy: d.cy - dy / scale
        }, sizeRef.current));
    };
    const onUp = ()=>{
        drag.current = null;
        setTimeout(()=>{
            dragged.current = false;
        }, 0);
    };
    const ql = q.trim().toLowerCase();
    const matches = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CoverageExplorer.useMemo[matches]": ()=>ql.length < 1 ? [] : [
                ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].filter({
                    "CoverageExplorer.useMemo[matches]": (p)=>p.name.toLowerCase().startsWith(ql)
                }["CoverageExplorer.useMemo[matches]"]),
                ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].filter({
                    "CoverageExplorer.useMemo[matches]": (p)=>!p.name.toLowerCase().startsWith(ql) && p.name.toLowerCase().includes(ql)
                }["CoverageExplorer.useMemo[matches]"])
            ].slice(0, 6)
    }["CoverageExplorer.useMemo[matches]"], [
        ql
    ]);
    const cover = ql.length >= 2 && !matches.length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["checkCoverage"])(q) : null;
    const shown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CoverageExplorer.useMemo[shown]": ()=>alpha.filter({
                "CoverageExplorer.useMemo[shown]": (p)=>region === "all" || p.region === region
            }["CoverageExplorer.useMemo[shown]"])
    }["CoverageExplorer.useMemo[shown]"], [
        region
    ]);
    const cur = hover && bySlug[hover]?.p || sel; // hover holds a slug; resolve it to the place
    const live = hover ?? sel?.slug;
    const dim = (p)=>region !== "all" && p.region !== region && p.slug !== "axminster";
    const at = (p)=>{
        const [x, y] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["proj"])(p);
        return [
            (x - x0) * scale,
            (y - y0) * scale
        ];
    };
    const labelled = (n)=>n.main || view.k >= 2.2 && n.town || view.k >= 3.6 || n.p.slug === live;
    const link = cur && cur.slug !== "axminster" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["towns"][cur.slug] ? [
        [
            cur.slug,
            "axminster"
        ]
    ] : [
        [
            cur.slug,
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hubFor"])(cur).slug
        ],
        [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hubFor"])(cur).slug,
            "axminster"
        ]
    ] : [];
    const hubOf = sel ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["towns"][sel.slug] ? sel : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hubFor"])(sel) : null;
    const popLeft = cur ? Math.min(size.w - 120, Math.max(120, at(cur)[0])) : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `ex${full ? " ex-full" : ""}`,
        "data-layout": layout,
        "data-theme": theme,
        "data-on": on,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ex-a",
                children: [
                    layout === "band" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "ex-kicker",
                        children: "Areas covered"
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageExplorer.js",
                        lineNumber: 161,
                        columnNumber: 31
                    }, this),
                    title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            "Nick comes to ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].length
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 162,
                                columnNumber: 37
                            }, this),
                            " towns and villages."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CoverageExplorer.js",
                        lineNumber: 162,
                        columnNumber: 19
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ex-search",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "ex-field",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "pin",
                                        size: 20
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 164,
                                        columnNumber: 39
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        value: q,
                                        onChange: (e)=>setQ(e.target.value),
                                        onKeyDown: (e)=>{
                                            if (e.key === "Enter" && matches[0]) {
                                                e.preventDefault();
                                                choose(matches[0]);
                                            }
                                            if (e.key === "Escape") setQ("");
                                        },
                                        placeholder: "Search your town, village or postcode",
                                        "aria-label": "Search your town, village or postcode",
                                        autoComplete: "off",
                                        role: "combobox",
                                        "aria-expanded": matches.length > 0,
                                        "aria-controls": "ex-suggest"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 165,
                                        columnNumber: 13
                                    }, this),
                                    q && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "ex-clear",
                                        onClick: ()=>setQ(""),
                                        "aria-label": "Clear search",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            name: "x",
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CoverageExplorer.js",
                                            lineNumber: 166,
                                            columnNumber: 113
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 166,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 164,
                                columnNumber: 11
                            }, this),
                            matches.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                id: "ex-suggest",
                                className: "ex-suggest",
                                role: "listbox",
                                children: matches.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            role: "option",
                                            "aria-selected": "false",
                                            onClick: ()=>choose(p),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    name: "pin",
                                                    size: 16
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                                    lineNumber: 168,
                                                    columnNumber: 213
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: p.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                                    lineNumber: 168,
                                                    columnNumber: 242
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regionLabels"][p.region]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                                    lineNumber: 168,
                                                    columnNumber: 257
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/CoverageExplorer.js",
                                            lineNumber: 168,
                                            columnNumber: 129
                                        }, this)
                                    }, p.slug, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 168,
                                        columnNumber: 112
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 168,
                                columnNumber: 34
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CoverageExplorer.js",
                        lineNumber: 163,
                        columnNumber: 9
                    }, this),
                    cover && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ex-cover",
                        "data-s": cover.status,
                        "aria-live": "polite",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    cover.status === "likely" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: [
                                                    cover.label,
                                                    " looks within reach."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CoverageExplorer.js",
                                                lineNumber: 173,
                                                columnNumber: 47
                                            }, this),
                                            " Nick will confirm the journey with you."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 173,
                                        columnNumber: 45
                                    }, this),
                                    cover.status === "outside" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: [
                                                    cover.label,
                                                    " is outside the regular home-training area."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CoverageExplorer.js",
                                                lineNumber: 174,
                                                columnNumber: 48
                                            }, this),
                                            " Online coaching reaches you anywhere."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 174,
                                        columnNumber: 46
                                    }, this),
                                    cover.status === "unsure" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: [
                                                    "Not sure about ",
                                                    cover.label,
                                                    "."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CoverageExplorer.js",
                                                lineNumber: 175,
                                                columnNumber: 47
                                            }, this),
                                            " Ask Nick, or train online."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 175,
                                        columnNumber: 45
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 172,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                className: "x-btn x-btn-ghost",
                                train: cover.status === "outside" ? "online" : "home",
                                town: cover.label,
                                children: [
                                    cover.status === "outside" ? "Ask about online" : "Ask Nick",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 177,
                                        columnNumber: 195
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 177,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CoverageExplorer.js",
                        lineNumber: 171,
                        columnNumber: 11
                    }, this),
                    layout === "band" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$RegionRoad$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        tabs: tabs,
                        region: region,
                        onPick: pickRegion
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageExplorer.js",
                        lineNumber: 180,
                        columnNumber: 30
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ex-tabs",
                        role: "tablist",
                        "aria-label": "Region",
                        children: tabs.map(([id, name, n])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                role: "tab",
                                "aria-selected": region === id,
                                onClick: ()=>pickRegion(id),
                                children: [
                                    name,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: n
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 182,
                                        columnNumber: 151
                                    }, this)
                                ]
                            }, id, true, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 182,
                                columnNumber: 42
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageExplorer.js",
                        lineNumber: 181,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/CoverageExplorer.js",
                lineNumber: 160,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ex-b",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "ex-all",
                        "aria-expanded": list,
                        onClick: ()=>setList((v)=>!v),
                        children: [
                            list ? "Hide the list" : `View all ${region === "all" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].length : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regionCounts"][region]} towns`,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "arrow",
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 188,
                                columnNumber: 208
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CoverageExplorer.js",
                        lineNumber: 188,
                        columnNumber: 9
                    }, this),
                    list && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "ex-list",
                        "aria-label": "All places covered",
                        children: shown.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    "data-town": !!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["towns"][p.slug],
                                    "aria-pressed": sel?.slug === p.slug,
                                    onMouseEnter: ()=>setHover(p.slug),
                                    onMouseLeave: ()=>setHover(null),
                                    onClick: ()=>choose(p),
                                    children: p.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 189,
                                    columnNumber: 109
                                }, this)
                            }, p.slug, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 189,
                                columnNumber: 92
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageExplorer.js",
                        lineNumber: 189,
                        columnNumber: 18
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ex-card",
                        "aria-live": "polite",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "pin",
                                size: 26
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 191,
                                columnNumber: 11
                            }, this),
                            sel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: sel.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 193,
                                        columnNumber: 18
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regionLabels"][sel.region],
                                            sel.slug === "axminster" ? " · Nick's home base" : ` · about ${Math.max(1, Math.round((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["miles"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HUB"], sel)))} miles from Axminster`
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 193,
                                        columnNumber: 45
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 193,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Pick a place"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 194,
                                        columnNumber: 20
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Tap the map, a town above, or search."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 194,
                                        columnNumber: 49
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 194,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CoverageExplorer.js",
                        lineNumber: 190,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ex-cta",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                className: "x-btn x-btn-primary",
                                train: sel ? "home" : undefined,
                                town: sel?.name,
                                "data-magnetic": true,
                                children: [
                                    sel ? `Book in ${sel.name}` : "Check my area and book",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 197,
                                        columnNumber: 179
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 197,
                                columnNumber: 11
                            }, this),
                            hubOf && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["towns"][hubOf.slug] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                className: "x-link",
                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["areaPath"])(hubOf.slug),
                                children: [
                                    hubOf.name,
                                    " guide ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 198,
                                        columnNumber: 113
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 198,
                                columnNumber: 41
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                className: "x-link",
                                href: guidesHref,
                                children: [
                                    guidesLabel,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 198,
                                        columnNumber: 211
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 198,
                                columnNumber: 154
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CoverageExplorer.js",
                        lineNumber: 196,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/CoverageExplorer.js",
                lineNumber: 187,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ex-map",
                ref: box,
                "data-zoomed": view.k > 1.05,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: `${x0} ${y0} ${vw} ${vh}`,
                        preserveAspectRatio: "none",
                        role: "group",
                        "aria-label": `Map of the ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].length} towns and villages Nick covers, all connected to Axminster`,
                        onPointerDown: onDown,
                        onPointerMove: onMove,
                        onPointerUp: onUp,
                        onPointerCancel: onUp,
                        onDoubleClick: (e)=>{
                            const r = box.current.getBoundingClientRect();
                            zoomAt(e.clientX - r.left, e.clientY - r.top, 1.8);
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                                        id: "ex-sea",
                                        x1: "0",
                                        y1: "0",
                                        x2: "0",
                                        y2: "1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                offset: "0",
                                                style: {
                                                    stopColor: "var(--ex-sea1)"
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CoverageExplorer.js",
                                                lineNumber: 206,
                                                columnNumber: 69
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                offset: "1",
                                                style: {
                                                    stopColor: "var(--ex-sea2)"
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CoverageExplorer.js",
                                                lineNumber: 206,
                                                columnNumber: 128
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 206,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("radialGradient", {
                                        id: "ex-glow",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                offset: "0",
                                                stopColor: "#008cff",
                                                stopOpacity: ".5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CoverageExplorer.js",
                                                lineNumber: 207,
                                                columnNumber: 42
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                offset: "1",
                                                stopColor: "#008cff",
                                                stopOpacity: "0"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CoverageExplorer.js",
                                                lineNumber: 207,
                                                columnNumber: 98
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 207,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 205,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: "-700",
                                y: "-700",
                                width: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["W"] + 1400,
                                height: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["H"] + 1400,
                                style: {
                                    fill: "var(--ex-land)"
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 209,
                                columnNumber: 11
                            }, this),
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regionIds"].map((id)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    className: "ex-zone",
                                    d: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zones"][id].d,
                                    "data-on": region === id,
                                    "data-dim": region !== "all" && region !== id
                                }, id, false, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 210,
                                    columnNumber: 34
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "ex-sea",
                                d: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["seaPath"],
                                fill: "url(#ex-sea)"
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 211,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "ex-shore-glow",
                                d: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["coastLine"]
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 212,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "ex-shore",
                                d: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["coastLine"]
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 213,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HUB_XY"][0],
                                cy: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HUB_XY"][1],
                                r: "330",
                                fill: "url(#ex-glow)",
                                className: "ex-halo"
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 214,
                                columnNumber: 11
                            }, this),
                            [
                                [
                                    430,
                                    "about 45 min"
                                ]
                            ].map(([r, t], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                    className: "ex-rg",
                                    style: {
                                        "--i": i
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            className: "ex-ring",
                                            "data-out": true,
                                            cx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HUB_XY"][0],
                                            cy: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HUB_XY"][1],
                                            r: r
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CoverageExplorer.js",
                                            lineNumber: 217,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            x: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HUB_XY"][0] + Math.cos(1.05) * r,
                                            y: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HUB_XY"][1] + Math.sin(1.05) * r + 4 * u,
                                            style: {
                                                fontSize: `${11 * u}px`,
                                                letterSpacing: `${0.14 * 11 * u}px`
                                            },
                                            children: t.toUpperCase()
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CoverageExplorer.js",
                                            lineNumber: 218,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, r, true, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 216,
                                    columnNumber: 13
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "ex-ripples",
                                children: [
                                    0,
                                    1,
                                    2
                                ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        className: "ex-rip",
                                        cx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HUB_XY"][0],
                                        cy: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HUB_XY"][1],
                                        r: "430",
                                        style: {
                                            "--i": i
                                        }
                                    }, i, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 221,
                                        columnNumber: 59
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 221,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "ex-edges",
                                children: edges.map((e)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        className: "ex-edge",
                                        d: curve(e.a, e.b, 0.13),
                                        pathLength: "100",
                                        "data-town": e.town,
                                        "data-dim": region !== "all" && e.region !== region,
                                        style: {
                                            "--d": `${e.d}s`
                                        }
                                    }, e.id, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 222,
                                        columnNumber: 53
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 222,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "ex-links",
                                children: link.map(([f, t], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        className: "ex-link",
                                        d: curve(bySlug[f].xy, bySlug[t].xy, i ? -0.14 : 0.16),
                                        pathLength: "100",
                                        style: {
                                            "--d": `${i * 260}ms`
                                        }
                                    }, `${cur.slug}-${f}`, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 223,
                                        columnNumber: 60
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 223,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "ex-labels",
                                style: {
                                    opacity: view.k > 2.4 ? 0 : 1
                                },
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regionIds"].filter((id)=>id !== "exeter").map((id)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                        x: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zones"][id].cx + labelAt[id][0],
                                        y: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zones"][id].cy + labelAt[id][1],
                                        style: {
                                            fontSize: `${12 * u}px`,
                                            letterSpacing: `${0.4 * 12 * u}px`
                                        },
                                        "data-dim": region !== "all" && region !== id,
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regionLabels"][id].toUpperCase()
                                    }, id, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 224,
                                        columnNumber: 133
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 224,
                                columnNumber: 11
                            }, this),
                            draw.map((n)=>{
                                const { p } = n;
                                const isCur = cur?.slug === p.slug, isSel = sel?.slug === p.slug, isHub = p.slug === "axminster";
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                    className: "ex-node",
                                    transform: `translate(${n.xy[0]} ${n.xy[1]}) scale(${u})`,
                                    "data-town": n.town,
                                    "data-main": n.main,
                                    "data-dim": dim(p),
                                    "data-cur": isCur,
                                    "data-sel": isSel,
                                    style: {
                                        "--d": `${(delayOf[p.slug] ?? 0) + 0.15}s`
                                    },
                                    onMouseEnter: ()=>setHover(p.slug),
                                    onMouseLeave: ()=>setHover(null),
                                    onClick: ()=>!dragged.current && choose(p),
                                    tabIndex: n.town ? 0 : -1,
                                    role: "button",
                                    "aria-label": `${p.name}, ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regionLabels"][p.region]}`,
                                    "aria-pressed": isSel,
                                    onFocus: ()=>n.town && setHover(p.slug),
                                    onBlur: ()=>setHover(null),
                                    onKeyDown: (e)=>(e.key === "Enter" || e.key === " ") && (e.preventDefault(), choose(p)),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            className: "ex-hit",
                                            r: "18"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CoverageExplorer.js",
                                            lineNumber: 234,
                                            columnNumber: 17
                                        }, this),
                                        (isHub || isCur) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            className: "ex-pulse",
                                            r: isHub ? 16 : 11
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CoverageExplorer.js",
                                            lineNumber: 235,
                                            columnNumber: 38
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            className: "ex-dot",
                                            r: isHub ? 10 : n.town ? 6.5 : 4.2
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CoverageExplorer.js",
                                            lineNumber: 236,
                                            columnNumber: 17
                                        }, this),
                                        isHub && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            className: "ex-core",
                                            r: "4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CoverageExplorer.js",
                                            lineNumber: 237,
                                            columnNumber: 27
                                        }, this),
                                        labelled(n) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            className: "ex-lab",
                                            y: isHub ? 30 : -12,
                                            textAnchor: "middle",
                                            children: p.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CoverageExplorer.js",
                                            lineNumber: 238,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, p.slug, true, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 230,
                                    columnNumber: 15
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CoverageExplorer.js",
                        lineNumber: 203,
                        columnNumber: 9
                    }, this),
                    cur && (()=>{
                        const [px, py] = at(cur);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "ex-pop",
                            style: {
                                left: popLeft,
                                top: Math.max(78, py)
                            },
                            "data-sel": sel?.slug === cur.slug,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: cur.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 246,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regionLabels"][cur.region],
                                        cur.slug === "axminster" ? " · Nick's home base" : ` · about ${Math.max(1, Math.round((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["miles"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HUB"], cur)))} miles from Axminster`
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 247,
                                    columnNumber: 13
                                }, this),
                                sel?.slug === cur.slug && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                    className: "ex-pop-go",
                                    train: "home",
                                    town: cur.name,
                                    children: [
                                        "Book here ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            name: "arrow",
                                            size: 14
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CoverageExplorer.js",
                                            lineNumber: 248,
                                            columnNumber: 116
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 248,
                                    columnNumber: 40
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    style: {
                                        left: `calc(50% + ${px - popLeft}px)`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 249,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, cur.slug, true, {
                            fileName: "[project]/src/components/CoverageExplorer.js",
                            lineNumber: 245,
                            columnNumber: 11
                        }, this);
                    })(),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ex-tools",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setTheme((t)=>t === "night" ? "day" : "night"),
                                "aria-label": theme === "night" ? "Switch to the day map" : "Switch to the night map",
                                title: theme === "night" ? "Day map" : "Night map",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Glyph, {
                                    d: theme === "night" ? glyph.sun : glyph.moon
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 254,
                                    columnNumber: 237
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 254,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: fullscreen,
                                "aria-label": full ? "Exit full screen" : "Full screen map",
                                title: "Full screen",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Glyph, {
                                    d: full ? glyph.shrink : glyph.expand
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 255,
                                    columnNumber: 133
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 255,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CoverageExplorer.js",
                        lineNumber: 253,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ex-zoom",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>zoomAt(size.w / 2, size.h / 2, 1.7),
                                "aria-label": "Zoom in",
                                title: "Zoom in (or Ctrl + scroll)",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Glyph, {
                                    d: glyph.plus
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 258,
                                    columnNumber: 141
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 258,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>zoomAt(size.w / 2, size.h / 2, 1 / 1.7),
                                "aria-label": "Zoom out",
                                title: "Zoom out",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Glyph, {
                                    d: glyph.minus
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 259,
                                    columnNumber: 128
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 259,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: reset,
                                "aria-label": "Reset the map",
                                title: "Reset",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Glyph, {
                                    d: glyph.reset
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 260,
                                    columnNumber: 90
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 260,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CoverageExplorer.js",
                        lineNumber: 257,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/CoverageExplorer.js",
                lineNumber: 202,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/CoverageExplorer.js",
        lineNumber: 159,
        columnNumber: 5
    }, this);
}
_s(CoverageExplorer, "pdd66DXwn5OwwHPgjBBjIGmy7tc=");
_c1 = CoverageExplorer;
var _c, _c1;
__turbopack_context__.k.register(_c, "Glyph");
__turbopack_context__.k.register(_c1, "CoverageExplorer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/CoverageMap.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CoverageMap,
    "regionCounts",
    ()=>regionCounts,
    "regionLabels",
    ()=>regionLabels
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/areas.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
// All 74 places drawn as one connected network: villages join their nearest town, towns join Axminster.
const hub = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].find((p)=>p.slug === "axminster");
const LNG0 = -3.68, LNG1 = -2.4, LAT0 = 51.06, LAT1 = 50.62, KX = 0.633;
const SCALE = 1000 / ((LNG1 - LNG0) * KX);
const H = Math.round((LAT0 - LAT1) * SCALE);
const proj = (p)=>[
        Math.round((p.lng - LNG0) * KX * SCALE),
        Math.round((LAT0 - p.lat) * SCALE)
    ];
const miles = (a, b)=>{
    const R = 3958.8, rad = (d)=>d * Math.PI / 180;
    const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
};
const regionLabels = {
    "east-devon": "East Devon",
    "west-dorset": "West Dorset",
    "south-somerset": "South Somerset",
    exeter: "Exeter"
};
const regionCounts = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].reduce((m, p)=>({
        ...m,
        [p.region]: (m[p.region] || 0) + 1
    }), {});
function CoverageMap({ active, onActive, selected, onSelect, region = "all", compact = false, className = "" }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CoverageMap.useEffect": ()=>{
            const io = new IntersectionObserver({
                "CoverageMap.useEffect": ([e])=>e.isIntersecting && (setOn(true), io.disconnect())
            }["CoverageMap.useEffect"], {
                threshold: 0.25
            });
            io.observe(ref.current);
            return ({
                "CoverageMap.useEffect": ()=>io.disconnect()
            })["CoverageMap.useEffect"];
        }
    }["CoverageMap.useEffect"], []);
    const nodes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CoverageMap.useMemo[nodes]": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].map({
                "CoverageMap.useMemo[nodes]": (p)=>({
                        ...p,
                        xy: proj(p),
                        town: !!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["towns"][p.slug],
                        main: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["towns"][p.slug]?.tier === 1 || p.slug === "axminster"
                    })
            }["CoverageMap.useMemo[nodes]"])
    }["CoverageMap.useMemo[nodes]"], []);
    const [hx, hy] = proj(hub);
    const edges = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CoverageMap.useMemo[edges]": ()=>nodes.filter({
                "CoverageMap.useMemo[edges]": (n)=>n.slug !== "axminster"
            }["CoverageMap.useMemo[edges]"]).map({
                "CoverageMap.useMemo[edges]": (n)=>{
                    const to = n.town ? hub : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hubFor"])(n);
                    const [x2, y2] = proj(to);
                    return {
                        id: n.slug,
                        from: n.xy,
                        to: [
                            x2,
                            y2
                        ],
                        town: n.town,
                        region: n.region,
                        hubSlug: to.slug
                    };
                }
            }["CoverageMap.useMemo[edges]"])
    }["CoverageMap.useMemo[edges]"], [
        nodes
    ]);
    const cur = nodes.find((n)=>n.slug === (active || selected));
    const dim = (n)=>region !== "all" && n.region !== region && n.slug !== "axminster";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: `mp${compact ? " mp-compact" : ""} ${className}`,
        "data-on": on,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: `0 0 1000 ${H}`,
                role: "group",
                "aria-label": "Map of the 74 towns and villages Nick covers, all connected to Axminster",
                preserveAspectRatio: "xMidYMid meet",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("radialGradient", {
                            id: "mp-glow",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                    offset: "0",
                                    stopColor: "#008cff",
                                    stopOpacity: ".55"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CoverageMap.js",
                                    lineNumber: 43,
                                    columnNumber: 44
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                    offset: "1",
                                    stopColor: "#008cff",
                                    stopOpacity: "0"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CoverageMap.js",
                                    lineNumber: 43,
                                    columnNumber: 101
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/CoverageMap.js",
                            lineNumber: 43,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageMap.js",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        className: "mp-glow",
                        cx: hx,
                        cy: hy,
                        r: "360",
                        fill: "url(#mp-glow)"
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageMap.js",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        className: "mp-ring",
                        cx: hx,
                        cy: hy,
                        r: "430"
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageMap.js",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        className: "mp-ring mp-ring-in",
                        cx: hx,
                        cy: hy,
                        r: "215"
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageMap.js",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                        className: "mp-ring-label",
                        x: hx,
                        y: hy - 436,
                        children: "about 45 minutes"
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageMap.js",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        className: "mp-edges",
                        children: edges.map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "mp-edge",
                                "data-town": e.town,
                                "data-dim": region !== "all" && e.region !== region,
                                d: `M${e.from[0]} ${e.from[1]}L${e.to[0]} ${e.to[1]}`,
                                pathLength: "100",
                                style: {
                                    "--d": `${i % 14 * 55}ms`
                                },
                                "data-hot": cur && (e.id === cur.slug || e.hubSlug === cur.slug)
                            }, e.id, false, {
                                fileName: "[project]/src/components/CoverageMap.js",
                                lineNumber: 50,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageMap.js",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    on && edges.filter((e)=>e.town && [
                            "exeter",
                            "taunton",
                            "dorchester",
                            "yeovil",
                            "bridport",
                            "honiton"
                        ].includes(e.id)).map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            className: "mp-pulse",
                            r: "4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("animateMotion", {
                                dur: `${3.4 + i * 0.5}s`,
                                begin: `${i * 0.6}s`,
                                repeatCount: "indefinite",
                                path: `M${e.to[0]} ${e.to[1]}L${e.from[0]} ${e.from[1]}`
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageMap.js",
                                lineNumber: 54,
                                columnNumber: 57
                            }, this)
                        }, e.id, false, {
                            fileName: "[project]/src/components/CoverageMap.js",
                            lineNumber: 54,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        className: "mp-nodes",
                        children: nodes.map((n)=>{
                            const isCur = cur?.slug === n.slug;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "mp-node",
                                "data-region": n.region,
                                "data-town": n.town,
                                "data-main": n.main,
                                "data-dim": dim(n),
                                "data-active": isCur,
                                "data-sel": selected === n.slug,
                                transform: `translate(${n.xy[0]} ${n.xy[1]})`,
                                tabIndex: 0,
                                role: "button",
                                "aria-label": `${n.name}, ${regionLabels[n.region]}`,
                                "aria-pressed": selected === n.slug,
                                onMouseEnter: ()=>onActive?.(n.slug),
                                onMouseLeave: ()=>onActive?.(null),
                                onFocus: ()=>onActive?.(n.slug),
                                onBlur: ()=>onActive?.(null),
                                onClick: ()=>onSelect?.(n),
                                onKeyDown: (e)=>(e.key === "Enter" || e.key === " ") && (e.preventDefault(), onSelect?.(n)),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        className: "mp-hit",
                                        r: "16"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageMap.js",
                                        lineNumber: 62,
                                        columnNumber: 17
                                    }, this),
                                    n.slug === "axminster" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        className: "mp-home",
                                        r: "20"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageMap.js",
                                        lineNumber: 63,
                                        columnNumber: 44
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        className: "mp-dot",
                                        r: n.slug === "axminster" ? 11 : n.town ? 7 : 4.5
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageMap.js",
                                        lineNumber: 64,
                                        columnNumber: 17
                                    }, this),
                                    (n.main || isCur) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                        className: "mp-label",
                                        y: n.slug === "axminster" ? 34 : -13,
                                        children: n.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageMap.js",
                                        lineNumber: 65,
                                        columnNumber: 39
                                    }, this)
                                ]
                            }, n.slug, true, {
                                fileName: "[project]/src/components/CoverageMap.js",
                                lineNumber: 60,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageMap.js",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/CoverageMap.js",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mp-readout",
                "aria-live": "polite",
                children: cur ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            children: cur.name
                        }, void 0, false, {
                            fileName: "[project]/src/components/CoverageMap.js",
                            lineNumber: 72,
                            columnNumber: 18
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                regionLabels[cur.region],
                                cur.slug === "axminster" ? " · Nick's home base" : ` · about ${Math.max(1, Math.round(miles(hub, cur)))} miles from Axminster`
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/CoverageMap.js",
                            lineNumber: 72,
                            columnNumber: 45
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/CoverageMap.js",
                    lineNumber: 72,
                    columnNumber: 16
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "Hover or tap any place"
                }, void 0, false, {
                    fileName: "[project]/src/components/CoverageMap.js",
                    lineNumber: 72,
                    columnNumber: 218
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/CoverageMap.js",
                lineNumber: 71,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/CoverageMap.js",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
_s(CoverageMap, "+jUOXNOFjhRCf6XGij3VqKaPUF4=");
_c = CoverageMap;
var _c;
__turbopack_context__.k.register(_c, "CoverageMap");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/RegionRoad.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>RegionRoad
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
// A winding road running left to right, with the county filters as milestones along it.
// Nick's van drives from one to the next until the visitor picks one.
const ROAD = "M0 170H50C100 170 100 100 150 100S200 170 250 170S300 100 350 100S400 170 450 170H500";
// [x, y on the road, how far along the road that is (%)], in the order of the filters
const stops = [
    [
        50,
        170,
        8.18
    ],
    [
        150,
        100,
        29.09
    ],
    [
        250,
        170,
        50.0
    ],
    [
        350,
        100,
        70.91
    ],
    [
        450,
        170,
        91.82
    ]
];
function RegionRoad({ tabs, region, onPick }) {
    _s();
    const [picked, setPicked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const { ref, step } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(tabs.length, 2400);
    const chosen = tabs.findIndex(([id])=>id === region);
    const at = picked || chosen > 0 ? chosen : step;
    const gone = stops[at][2];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rr",
        ref: ref,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 500 270",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        className: "rr-verge",
                        d: ROAD
                    }, void 0, false, {
                        fileName: "[project]/src/components/RegionRoad.js",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        className: "rr-tar",
                        d: ROAD
                    }, void 0, false, {
                        fileName: "[project]/src/components/RegionRoad.js",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        className: "rr-gone",
                        d: ROAD,
                        pathLength: "100",
                        style: {
                            strokeDashoffset: 100 - gone
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/RegionRoad.js",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        className: "rr-lane",
                        d: ROAD
                    }, void 0, false, {
                        fileName: "[project]/src/components/RegionRoad.js",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    stops.map(([x, y], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            className: "rr-post",
                            "data-at": i === at,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: `M${x} ${y}V${y === 170 ? 196 : 74}`
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RegionRoad.js",
                                    lineNumber: 26,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    cx: x,
                                    cy: y,
                                    r: "7"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RegionRoad.js",
                                    lineNumber: 27,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, x, true, {
                            fileName: "[project]/src/components/RegionRoad.js",
                            lineNumber: 25,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        className: "rr-van",
                        style: {
                            offsetPath: `path("${ROAD}")`,
                            offsetDistance: `${gone}%`
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            transform: "translate(-30 -34)",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    className: "rr-body",
                                    d: "M2 4h36v26H2zM40 11h10l11 11v8H40z"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RegionRoad.js",
                                    lineNumber: 32,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    className: "rr-glass",
                                    d: "M44 15h5l7 7H44z"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RegionRoad.js",
                                    lineNumber: 33,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    className: "rr-stripe",
                                    d: "M2 23h36"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RegionRoad.js",
                                    lineNumber: 34,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    x: "20",
                                    y: "19",
                                    children: "NK"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RegionRoad.js",
                                    lineNumber: 35,
                                    columnNumber: 13
                                }, this),
                                [
                                    15,
                                    49
                                ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                        transform: `translate(${x} 30)`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                r: "6"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/RegionRoad.js",
                                                lineNumber: 36,
                                                columnNumber: 78
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M-3 0h6M0 -3v6"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/RegionRoad.js",
                                                lineNumber: 36,
                                                columnNumber: 94
                                            }, this)
                                        ]
                                    }, x, true, {
                                        fileName: "[project]/src/components/RegionRoad.js",
                                        lineNumber: 36,
                                        columnNumber: 34
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/RegionRoad.js",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/RegionRoad.js",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/RegionRoad.js",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rr-stops",
                role: "tablist",
                "aria-label": "Region",
                children: tabs.map(([id, name, count], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": region === id,
                        "data-at": i === at,
                        "data-side": stops[i][1] === 170 ? "below" : "above",
                        style: {
                            left: `${stops[i][0] / 5}%`
                        },
                        onClick: ()=>{
                            setPicked(true);
                            onPick(id);
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: count
                            }, void 0, false, {
                                fileName: "[project]/src/components/RegionRoad.js",
                                lineNumber: 44,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: id === "all" ? "All towns" : name
                            }, void 0, false, {
                                fileName: "[project]/src/components/RegionRoad.js",
                                lineNumber: 45,
                                columnNumber: 13
                            }, this)
                        ]
                    }, id, true, {
                        fileName: "[project]/src/components/RegionRoad.js",
                        lineNumber: 42,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/RegionRoad.js",
                lineNumber: 40,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/RegionRoad.js",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
_s(RegionRoad, "42JsvJoxc6ck2se8RkfSH0Y38JA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = RegionRoad;
var _c;
__turbopack_context__.k.register(_c, "RegionRoad");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/home/NickComes.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>NickComes
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$HeroFx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/HeroFx.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
// Each thing people put up with, and what replaces it. Hover, focus or tap one to see the answer.
const reasons = [
    [
        "Gym membership",
        "Your living room is the gym."
    ],
    [
        "The commute",
        "Nick travels to you."
    ],
    [
        "Crowded floors",
        "Just you and Nick."
    ],
    [
        "Being watched",
        "Private, in your own space."
    ]
];
function NickComes() {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(-1);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$HeroFx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        className: "sc sc-dark nc",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "nc-bg",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "nc-ph",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                        src: "/images/nick-bands.jpg",
                        alt: "Nick Kelly coaching a resistance band pull beside the sea",
                        fill: true,
                        sizes: "100vw",
                        quality: 80
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/NickComes.js",
                        lineNumber: 24,
                        columnNumber: 32
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/NickComes.js",
                    lineNumber: 24,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/home/NickComes.js",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "wrap nc-grid",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "nc-copy",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "nc-list",
                            children: reasons.map(([was, now], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    style: {
                                        "--i": i
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-expanded": open === i,
                                        onClick: ()=>setOpen(open === i ? -1 : i),
                                        onBlur: ()=>open === i && setOpen(-1),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "nc-was",
                                                children: was
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/NickComes.js",
                                                lineNumber: 32,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "nc-now",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        name: "arrow",
                                                        size: 16
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/NickComes.js",
                                                        lineNumber: 33,
                                                        columnNumber: 44
                                                    }, this),
                                                    now
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/NickComes.js",
                                                lineNumber: 33,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/NickComes.js",
                                        lineNumber: 31,
                                        columnNumber: 17
                                    }, this)
                                }, was, false, {
                                    fileName: "[project]/src/components/home/NickComes.js",
                                    lineNumber: 30,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/NickComes.js",
                            lineNumber: 28,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "nc-hint",
                            "aria-hidden": "true",
                            children: "Hover or tap a reason"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/NickComes.js",
                            lineNumber: 38,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: [
                                "Nick comes ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                    children: "to you."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/NickComes.js",
                                    lineNumber: 39,
                                    columnNumber: 26
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/NickComes.js",
                            lineNumber: 39,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "nc-loc",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    name: "pin",
                                    size: 20
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/NickComes.js",
                                    lineNumber: 40,
                                    columnNumber: 33
                                }, this),
                                " Within about 45 minutes of Axminster"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/NickComes.js",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "sc-actions",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                    className: "x-btn x-btn-primary",
                                    train: "home",
                                    "data-magnetic": true,
                                    children: [
                                        "Book at my home ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            name: "arrow",
                                            size: 18
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/NickComes.js",
                                            lineNumber: 42,
                                            columnNumber: 103
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/NickComes.js",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                    className: "x-btn nc-alt",
                                    children: [
                                        "Start in 30 seconds ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            name: "arrow",
                                            size: 18
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/NickComes.js",
                                            lineNumber: 43,
                                            columnNumber: 73
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/NickComes.js",
                                    lineNumber: 43,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "nc-note",
                                    children: "Free 15-minute consultation"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/NickComes.js",
                                    lineNumber: 44,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/NickComes.js",
                            lineNumber: 41,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/NickComes.js",
                    lineNumber: 27,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/home/NickComes.js",
                lineNumber: 26,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/NickComes.js",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_s(NickComes, "eTyK6sRPBC1c3dCyyWlJn3RwQWY=");
_c = NickComes;
var _c;
__turbopack_context__.k.register(_c, "NickComes");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/home/Play.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Play
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function Play({ children }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Play.useEffect": ()=>{
            const el = ref.current;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            el.dataset.play = "wait";
            const io = new IntersectionObserver({
                "Play.useEffect": ([entry])=>{
                    if (!entry.isIntersecting) return;
                    el.dataset.play = "go";
                    io.disconnect();
                }
            }["Play.useEffect"], {
                rootMargin: "0px 0px -18% 0px"
            });
            io.observe(el);
            return ({
                "Play.useEffect": ()=>io.disconnect()
            })["Play.useEffect"];
        }
    }["Play.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: "play",
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/home/Play.js",
        lineNumber: 23,
        columnNumber: 10
    }, this);
}
_s(Play, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = Play;
var _c;
__turbopack_context__.k.register(_c, "Play");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/home/QuickBook.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>QuickBook
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/areas.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/leads.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/site.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const kinds = [
    {
        id: "home",
        title: "At my home",
        sub: "Nick comes to you",
        icon: "home",
        train: "home",
        service: "Private 1-to-1"
    },
    {
        id: "online",
        title: "Online",
        sub: "Live, from anywhere",
        icon: "screen",
        train: "online",
        service: "Online 1-to-1"
    },
    {
        id: "chat",
        title: "Just a chat",
        sub: "15 minutes, free",
        icon: "chat",
        train: "unsure",
        service: "Free chat"
    }
];
const whens = [
    "Mornings",
    "Afternoons",
    "Evenings",
    "Weekends",
    "Any time"
];
const stepIcon = {
    kind: "dumbbell",
    you: "phone"
};
const stepLabel = {
    kind: "Choose",
    you: "Your details"
};
const flow = [
    "kind",
    "you"
];
const isEmail = (v)=>v.includes("@");
function QuickBook() {
    _s();
    const uid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const top = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const moved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const [a, setA] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        kind: "",
        town: "",
        when: "",
        name: "",
        contact: "",
        reply: "Phone"
    });
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("idle");
    const [delivered, setDelivered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const set = (p)=>{
        setA((x)=>({
                ...x,
                ...p
            }));
        setErrors({});
    };
    const kind = kinds.find((k)=>k.id === a.kind);
    const cur = flow[step];
    const method = isEmail(a.contact) ? "Email" : a.reply;
    const go = (n)=>{
        moved.current = true;
        setStep(n);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["track"])("quickbook_step", {
            step: flow[n]
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QuickBook.useEffect": ()=>{
            if (moved.current) top.current?.focus({
                preventScroll: true
            });
        }
    }["QuickBook.useEffect"], [
        step,
        status
    ]);
    async function submit(e) {
        e.preventDefault();
        const err = {};
        if (!a.name.trim()) err.name = "Please add your first name.";
        const v = a.contact.trim();
        if (isEmail(v) ? !/^\S+@\S+\.\S{2,}$/.test(v) : !/^\+?[\d\s()-]{10,17}$/.test(v)) err.contact = "Please enter a mobile number or email address.";
        setErrors(err);
        if (Object.keys(err).length) {
            document.getElementById(`${uid}-${err.name ? "name" : "contact"}`)?.focus();
            return;
        }
        if (new FormData(e.currentTarget).get("company")) return;
        setStatus("sending");
        const q = new URLSearchParams(window.location.search);
        try {
            const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["submitLead"])({
                name: a.name,
                contact: a.contact,
                method,
                train: kind.train,
                town: a.town,
                coverage: a.town ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["checkCoverage"])(a.town).status : "",
                service: kind.service,
                times: a.when,
                sourcePage: window.location.pathname,
                referrer: document.referrer,
                quick: "hero",
                campaign: Object.fromEntries([
                    ...q
                ].filter(([k])=>k.startsWith("utm_")))
            });
            setDelivered(res.delivered);
            setStatus("done");
            moved.current = true;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["track"])("generate_lead", {
                variant: "quickbook",
                train: kind.train
            });
        } catch  {
            setStatus("error");
        }
    }
    const message = `Hi Nick, I'm ${a.name || "interested in coaching"}.\nI'd like: ${kind?.service ?? "a free chat"}${a.town ? `\nLocation: ${a.town}` : ""}${a.when ? `\nBest time: ${a.when}` : ""}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "qb",
        id: "book",
        tabIndex: -1,
        children: status !== "done" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "qb-head",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                    children: "Start here"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 65,
                                    columnNumber: 16
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: "Book your free consultation"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 65,
                                    columnNumber: 35
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Free · 15 minutes · no obligation"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 65,
                                    columnNumber: 79
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/QuickBook.js",
                            lineNumber: 65,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "qb-deco",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "dumbbell",
                                size: 72
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickBook.js",
                                lineNumber: 66,
                                columnNumber: 56
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/QuickBook.js",
                            lineNumber: 66,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                            className: "qb-stepper",
                            "aria-label": `Step ${step + 1} of ${flow.length}`,
                            children: flow.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    "data-on": i === step,
                                    "data-done": i < step,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                name: i < step ? "check" : stepIcon[f],
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/QuickBook.js",
                                                lineNumber: 69,
                                                columnNumber: 73
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/QuickBook.js",
                                            lineNumber: 69,
                                            columnNumber: 67
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                            children: stepLabel[f]
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/QuickBook.js",
                                            lineNumber: 69,
                                            columnNumber: 138
                                        }, this)
                                    ]
                                }, f, true, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 69,
                                    columnNumber: 13
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/QuickBook.js",
                            lineNumber: 67,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/QuickBook.js",
                    lineNumber: 64,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "qb-step",
                    children: [
                        cur === "kind" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "qb-q",
                                    ref: top,
                                    tabIndex: -1,
                                    children: "1. What would you like?"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 77,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "qb-tiles",
                                    children: kinds.map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "qb-tile",
                                            "aria-pressed": a.kind === k.id,
                                            onClick: ()=>{
                                                set({
                                                    kind: k.id
                                                });
                                                go(1);
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "qb-ico",
                                                    "data-k": k.id,
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        name: k.icon,
                                                        size: 26
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/QuickBook.js",
                                                        lineNumber: 81,
                                                        columnNumber: 58
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/QuickBook.js",
                                                    lineNumber: 81,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "qb-tx",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                            children: k.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/QuickBook.js",
                                                            lineNumber: 82,
                                                            columnNumber: 43
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                            children: k.sub
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/QuickBook.js",
                                                            lineNumber: 82,
                                                            columnNumber: 69
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/home/QuickBook.js",
                                                    lineNumber: 82,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    name: "arrow",
                                                    size: 16,
                                                    className: "qb-arr"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/QuickBook.js",
                                                    lineNumber: 83,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, k.id, true, {
                                            fileName: "[project]/src/components/home/QuickBook.js",
                                            lineNumber: 80,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 78,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/QuickBook.js",
                            lineNumber: 76,
                            columnNumber: 31
                        }, this),
                        cur === "you" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            onSubmit: submit,
                            noValidate: true,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "qb-q",
                                    ref: top,
                                    tabIndex: -1,
                                    children: "Where should Nick reach you?"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 90,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    id: `${uid}-name`,
                                    className: "qb-input",
                                    placeholder: "First name",
                                    "aria-label": "First name",
                                    autoComplete: "given-name",
                                    value: a.name,
                                    onChange: (e)=>set({
                                            name: e.target.value
                                        }),
                                    "aria-invalid": !!errors.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 91,
                                    columnNumber: 15
                                }, this),
                                errors.name && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "qb-err",
                                    role: "alert",
                                    children: errors.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 92,
                                    columnNumber: 31
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    id: `${uid}-contact`,
                                    className: "qb-input",
                                    inputMode: "email",
                                    placeholder: "Mobile number or email",
                                    "aria-label": "Mobile number or email",
                                    autoComplete: "on",
                                    value: a.contact,
                                    onChange: (e)=>set({
                                            contact: e.target.value
                                        }),
                                    "aria-invalid": !!errors.contact
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 93,
                                    columnNumber: 15
                                }, this),
                                errors.contact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "qb-err",
                                    role: "alert",
                                    children: errors.contact
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 94,
                                    columnNumber: 34
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                                    className: "qb-more",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                            children: [
                                                "Add more detail ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                    children: "optional"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/QuickBook.js",
                                                    lineNumber: 96,
                                                    columnNumber: 42
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/QuickBook.js",
                                            lineNumber: 96,
                                            columnNumber: 17
                                        }, this),
                                        kind.id !== "online" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            className: "qb-input",
                                            "aria-label": "Town or postcode",
                                            placeholder: "Town or postcode",
                                            autoComplete: "postal-code",
                                            value: a.town,
                                            onChange: (e)=>set({
                                                    town: e.target.value
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/QuickBook.js",
                                            lineNumber: 97,
                                            columnNumber: 42
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "qb-chips",
                                            role: "group",
                                            "aria-label": "Best time to call",
                                            children: whens.map((w)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    "aria-pressed": a.when === w,
                                                    onClick: ()=>set({
                                                            when: a.when === w ? "" : w
                                                        }),
                                                    children: w
                                                }, w, false, {
                                                    fileName: "[project]/src/components/home/QuickBook.js",
                                                    lineNumber: 98,
                                                    columnNumber: 105
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/QuickBook.js",
                                            lineNumber: 98,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 95,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "text",
                                    name: "company",
                                    tabIndex: -1,
                                    autoComplete: "off",
                                    className: "hp",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 100,
                                    columnNumber: 15
                                }, this),
                                status === "error" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "qb-err",
                                    role: "alert",
                                    children: [
                                        "Something went wrong. Please try again or ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].phoneHref,
                                            children: [
                                                "call Nick on ",
                                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].phoneDisplay
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/QuickBook.js",
                                            lineNumber: 101,
                                            columnNumber: 115
                                        }, this),
                                        "."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 101,
                                    columnNumber: 38
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "x-btn x-btn-primary qb-go",
                                    disabled: status === "sending",
                                    children: status === "sending" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "spinner"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/QuickBook.js",
                                                lineNumber: 102,
                                                columnNumber: 119
                                            }, this),
                                            " Sending"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/QuickBook.js",
                                        lineNumber: 102,
                                        columnNumber: 117
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            "Book my free call ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                name: "arrow",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/QuickBook.js",
                                                lineNumber: 102,
                                                columnNumber: 181
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/QuickBook.js",
                                        lineNumber: 102,
                                        columnNumber: 161
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 102,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "qb-fine",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            name: "lock",
                                            size: 13
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/QuickBook.js",
                                            lineNumber: 103,
                                            columnNumber: 38
                                        }, this),
                                        " Private. Used only to reply to you."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 103,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/QuickBook.js",
                            lineNumber: 89,
                            columnNumber: 13
                        }, this)
                    ]
                }, cur, true, {
                    fileName: "[project]/src/components/home/QuickBook.js",
                    lineNumber: 75,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "qb-foot",
                    children: step > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>go(step - 1),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "back",
                                size: 14
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickBook.js",
                                lineNumber: 109,
                                columnNumber: 74
                            }, this),
                            " Back"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/QuickBook.js",
                        lineNumber: 109,
                        columnNumber: 23
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                        fileName: "[project]/src/components/home/QuickBook.js",
                        lineNumber: 109,
                        columnNumber: 121
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/QuickBook.js",
                    lineNumber: 108,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/QuickBook.js",
            lineNumber: 63,
            columnNumber: 29
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "qb-done",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "done-badge",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        name: "check",
                        size: 30
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/QuickBook.js",
                        lineNumber: 113,
                        columnNumber: 40
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/QuickBook.js",
                    lineNumber: 113,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "qb-q",
                    ref: top,
                    tabIndex: -1,
                    children: delivered ? `Thank you, ${a.name}.` : `Nearly there, ${a.name}.`
                }, void 0, false, {
                    fileName: "[project]/src/components/home/QuickBook.js",
                    lineNumber: 114,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: delivered ? "Nick will be in touch to arrange your free call." : "The form isn't connected to Nick's inbox yet, so nothing was sent. Please call Nick to reach him now."
                }, void 0, false, {
                    fileName: "[project]/src/components/home/QuickBook.js",
                    lineNumber: 115,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    className: "qb-call",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].phoneHref,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            name: "phone",
                            size: 16
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/QuickBook.js",
                            lineNumber: 116,
                            columnNumber: 56
                        }, this),
                        " Or call ",
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].phoneDisplay
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/QuickBook.js",
                    lineNumber: 116,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/QuickBook.js",
            lineNumber: 112,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/QuickBook.js",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
_s(QuickBook, "e1wIcx0RH2P9bnYCddVR1RcFxk4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = QuickBook;
var _c;
__turbopack_context__.k.register(_c, "QuickBook");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/home/QuizTap.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>QuizTap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/leads.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function QuizTap({ preset = {}, className, children, label }) {
    _s();
    const open = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnquire"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: className,
        "aria-label": label,
        onClick: ()=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["track"])("studio_tap", preset);
            open(preset);
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/home/QuizTap.js",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_s(QuizTap, "0emCNo2y6IB/nxi0oD/DnbDq9wA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnquire"]
    ];
});
_c = QuizTap;
var _c;
__turbopack_context__.k.register(_c, "QuizTap");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/home/ReelScroll.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ReelScroll
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
// The picture reel drifts on its own, and can also be scrolled by hand: swipe on a phone or tablet, drag with a mouse, or use a
// trackpad. It carries on drifting a moment after the last touch. Three copies of the cards make the loop endless in both directions.
const SECONDS = 55; // one full set of cards per this long, the same pace as before
const IDLE = 2600; // ms of calm after the last touch before it drifts again
function ReelScroll({ children }) {
    _s();
    const view = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ReelScroll.useEffect": ()=>{
            const el = view.current;
            if (!el) return;
            const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            let period = 0;
            let pos = 0;
            let last = performance.now();
            let touched = -Infinity;
            let hover = false;
            let visible = true;
            let frame = 0;
            let drag = null;
            const measure = {
                "ReelScroll.useEffect.measure": ()=>{
                    const next = el.scrollWidth / 3;
                    if (!next) return;
                    const keep = period ? el.scrollLeft % period / period : 0;
                    period = next;
                    pos = period * (1 + keep);
                    el.scrollLeft = pos;
                }
            }["ReelScroll.useEffect.measure"];
            const touch = {
                "ReelScroll.useEffect.touch": ()=>{
                    touched = performance.now();
                }
            }["ReelScroll.useEffect.touch"];
            // jump a whole set (invisible, the cards repeat) when either end is reached
            const wrap = {
                "ReelScroll.useEffect.wrap": ()=>{
                    if (!period) return;
                    if (el.scrollLeft >= period * 2) el.scrollLeft -= period;
                    else if (el.scrollLeft <= 1) el.scrollLeft += period;
                }
            }["ReelScroll.useEffect.wrap"];
            const tick = {
                "ReelScroll.useEffect.tick": (now)=>{
                    frame = requestAnimationFrame(tick);
                    const dt = Math.min(64, now - last);
                    last = now;
                    if (!visible || !period) return;
                    if (still || hover || drag || now - touched < IDLE) {
                        pos = el.scrollLeft;
                        return;
                    }
                    pos += period / SECONDS * (dt / 1000);
                    if (pos >= period * 2) pos -= period;
                    el.scrollLeft = pos;
                }
            }["ReelScroll.useEffect.tick"];
            const down = {
                "ReelScroll.useEffect.down": (e)=>{
                    touch();
                    if (e.pointerType !== "mouse" || e.button) return;
                    drag = {
                        x: e.clientX,
                        left: el.scrollLeft,
                        moved: false
                    };
                }
            }["ReelScroll.useEffect.down"];
            const move = {
                "ReelScroll.useEffect.move": (e)=>{
                    if (!drag) return;
                    const dx = e.clientX - drag.x;
                    if (Math.abs(dx) > 5 && !drag.moved) {
                        drag.moved = true;
                        el.setPointerCapture?.(e.pointerId);
                        el.dataset.drag = "true";
                    }
                    if (drag.moved) {
                        el.scrollLeft = drag.left - dx;
                        touch();
                    }
                }
            }["ReelScroll.useEffect.move"];
            const up = {
                "ReelScroll.useEffect.up": ()=>{
                    if (drag?.moved) setTimeout({
                        "ReelScroll.useEffect.up": ()=>{
                            delete el.dataset.drag;
                        }
                    }["ReelScroll.useEffect.up"], 0);
                    drag = null;
                    touch();
                }
            }["ReelScroll.useEffect.up"];
            // a drag must not open the card it ended on
            const click = {
                "ReelScroll.useEffect.click": (e)=>{
                    if (el.dataset.drag) {
                        e.preventDefault();
                        e.stopPropagation();
                    }
                }
            }["ReelScroll.useEffect.click"];
            const enter = {
                "ReelScroll.useEffect.enter": (e)=>{
                    if (e.pointerType === "mouse") hover = true;
                }
            }["ReelScroll.useEffect.enter"];
            const leave = {
                "ReelScroll.useEffect.leave": ()=>{
                    hover = false;
                    touch();
                }
            }["ReelScroll.useEffect.leave"];
            const io = new IntersectionObserver({
                "ReelScroll.useEffect": ([en])=>{
                    visible = en.isIntersecting;
                }
            }["ReelScroll.useEffect"], {
                threshold: 0
            });
            const ro = new ResizeObserver(measure);
            io.observe(el);
            ro.observe(el.firstElementChild);
            measure();
            frame = requestAnimationFrame(tick);
            el.addEventListener("scroll", wrap, {
                passive: true
            });
            el.addEventListener("pointerdown", down, {
                passive: true
            });
            el.addEventListener("pointermove", move);
            el.addEventListener("pointerup", up);
            el.addEventListener("pointercancel", up);
            el.addEventListener("pointerenter", enter);
            el.addEventListener("pointerleave", leave);
            el.addEventListener("touchstart", touch, {
                passive: true
            });
            el.addEventListener("touchmove", touch, {
                passive: true
            });
            el.addEventListener("touchend", touch, {
                passive: true
            });
            el.addEventListener("wheel", touch, {
                passive: true
            });
            el.addEventListener("focusin", touch);
            el.addEventListener("click", click, true);
            return ({
                "ReelScroll.useEffect": ()=>{
                    cancelAnimationFrame(frame);
                    io.disconnect();
                    ro.disconnect();
                    el.removeEventListener("scroll", wrap);
                    el.removeEventListener("pointerdown", down);
                    el.removeEventListener("pointermove", move);
                    el.removeEventListener("pointerup", up);
                    el.removeEventListener("pointercancel", up);
                    el.removeEventListener("pointerenter", enter);
                    el.removeEventListener("pointerleave", leave);
                    el.removeEventListener("touchstart", touch);
                    el.removeEventListener("touchmove", touch);
                    el.removeEventListener("touchend", touch);
                    el.removeEventListener("wheel", touch);
                    el.removeEventListener("focusin", touch);
                    el.removeEventListener("click", click, true);
                }
            })["ReelScroll.useEffect"];
        }
    }["ReelScroll.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "reel-view",
        ref: view,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/home/ReelScroll.js",
        lineNumber: 106,
        columnNumber: 10
    }, this);
}
_s(ReelScroll, "mfe86lX03Hz+J8VACvux7bonAvw=");
_c = ReelScroll;
var _c;
__turbopack_context__.k.register(_c, "ReelScroll");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/home/Services.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Services
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/studio.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const detail = {
    "1to1": [
        "Nick's complete attention, a personalised programme and ongoing support.",
        [
            "All equipment supplied",
            "45-minute sessions planned for you",
            "Home, garden or agreed space"
        ]
    ],
    partner: [
        "Two people train together, such as couples, friends or family, each with individual guidance.",
        [
            "Shared motivation",
            "Your own level and technique",
            "A healthier shared routine"
        ]
    ],
    group: [
        "Typically three to four people, with personal attention and none of the crowded gym atmosphere.",
        [
            "You choose the people",
            "Still personal",
            "At a venue that suits you"
        ]
    ],
    circuit: [
        "Structured training across different stations, scaled to everyone taking part. Subject to Nick's availability.",
        [
            "Full-body sessions",
            "Every station scalable",
            "Private to your group"
        ]
    ],
    online: [
        "Personalised coaching for people who can't access Nick's in-person service.",
        [
            "Live video sessions",
            "A programme built for you",
            "Weekly check-ins"
        ]
    ],
    classes: [
        "Small live online classes are planned. Register your interest and hear first, with no commitment.",
        [
            "Strength and mobility",
            "Gentle fitness to start",
            "Dates to be confirmed"
        ]
    ],
    consult: [
        "A relaxed 15-minute conversation about your goals, your routine and what would help.",
        [
            "Free",
            "No obligation",
            "Phone or video"
        ]
    ]
};
const groups = [
    [
        "In person",
        [
            0,
            1,
            2,
            3
        ]
    ],
    [
        "Online",
        [
            4,
            5
        ]
    ],
    [
        "",
        [
            6
        ]
    ]
];
function Services() {
    _s();
    const [i, setI] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [hold, setHold] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const list = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Services.useEffect": ()=>{
            if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const id = setInterval({
                "Services.useEffect.id": ()=>setI({
                        "Services.useEffect.id": (n)=>(n + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serviceOptions"].length
                    }["Services.useEffect.id"])
            }["Services.useEffect.id"], 4800);
            return ({
                "Services.useEffect": ()=>clearInterval(id)
            })["Services.useEffect"];
        }
    }["Services.useEffect"], [
        hold
    ]);
    // The highlight is one pill that slides to whichever option is active.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Services.useEffect": ()=>{
            const el = list.current;
            const place = {
                "Services.useEffect.place": ()=>{
                    const b = el.querySelector(`[data-n="${i}"]`);
                    if (!b) return;
                    el.style.setProperty("--y", `${b.offsetTop}px`);
                    el.style.setProperty("--h", `${b.offsetHeight}px`);
                    el.style.setProperty("--x", `${b.offsetLeft}px`);
                    el.style.setProperty("--w", `${b.offsetWidth}px`);
                    if (!hold && el.scrollWidth > el.clientWidth) el.scrollTo({
                        left: b.offsetLeft - 16,
                        behavior: "smooth"
                    });
                }
            }["Services.useEffect.place"];
            place();
            window.addEventListener("resize", place);
            return ({
                "Services.useEffect": ()=>window.removeEventListener("resize", place)
            })["Services.useEffect"];
        }
    }["Services.useEffect"], [
        i,
        hold
    ]);
    const s = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serviceOptions"][i];
    const [text, points] = detail[s.id];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "sv",
        onMouseEnter: ()=>setHold(true),
        onMouseLeave: ()=>setHold(false),
        onFocus: ()=>setHold(true),
        onBlur: ()=>setHold(false),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sv-list",
                ref: list,
                role: "tablist",
                "aria-label": "Ways to train",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        className: "sv-pill",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/Services.js",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this),
                    groups.map(([label, ids])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "sv-g",
                            role: "presentation",
                            children: [
                                label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "sv-gl",
                                    children: label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/Services.js",
                                    lineNumber: 53,
                                    columnNumber: 23
                                }, this),
                                ids.map((n)=>{
                                    const o = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serviceOptions"][n];
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        role: "tab",
                                        "data-n": n,
                                        "aria-selected": n === i,
                                        onClick: ()=>setI(n),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                name: o.icon,
                                                size: 22
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/Services.js",
                                                lineNumber: 58,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: o.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/Services.js",
                                                lineNumber: 58,
                                                columnNumber: 51
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                name: "check",
                                                size: 20,
                                                className: "sv-tick"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/Services.js",
                                                lineNumber: 58,
                                                columnNumber: 73
                                            }, this)
                                        ]
                                    }, o.id, true, {
                                        fileName: "[project]/src/components/home/Services.js",
                                        lineNumber: 57,
                                        columnNumber: 17
                                    }, this);
                                })
                            ]
                        }, label || "chat", true, {
                            fileName: "[project]/src/components/home/Services.js",
                            lineNumber: 52,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/Services.js",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sv-photo",
                "aria-hidden": "true",
                children: [
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serviceOptions"].map((o, n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "sv-ph",
                            "data-on": n === i,
                            "data-past": n < i,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: o.img,
                                alt: "",
                                fill: true,
                                sizes: "(max-width: 900px) 100vw, 44vw",
                                priority: n === 0
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Services.js",
                                lineNumber: 68,
                                columnNumber: 81
                            }, this)
                        }, o.id, false, {
                            fileName: "[project]/src/components/home/Services.js",
                            lineNumber: 68,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        children: s.sub
                    }, s.id, false, {
                        fileName: "[project]/src/components/home/Services.js",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/Services.js",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sv-body",
                role: "tabpanel",
                "aria-live": "polite",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: s.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/Services.js",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: text
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/Services.js",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        children: points.map((p, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                style: {
                                    "--k": k
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "check",
                                        size: 20
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/Services.js",
                                        lineNumber: 76,
                                        columnNumber: 68
                                    }, this),
                                    p
                                ]
                            }, p, true, {
                                fileName: "[project]/src/components/home/Services.js",
                                lineNumber: 76,
                                columnNumber: 35
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/Services.js",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                        className: "x-btn x-btn-primary",
                        train: s.train,
                        service: s.title,
                        "data-magnetic": true,
                        children: [
                            "Book this ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "arrow",
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Services.js",
                                lineNumber: 77,
                                columnNumber: 114
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/Services.js",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this)
                ]
            }, s.id, true, {
                fileName: "[project]/src/components/home/Services.js",
                lineNumber: 73,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/Services.js",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
_s(Services, "GT+eTJCpqnrjKQEIGFRrWFLw/p0=");
_c = Services;
var _c;
__turbopack_context__.k.register(_c, "Services");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/home/StepsFilm.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>StepsFilm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const steps = [
    [
        "01",
        "Tell me what you want",
        "One minute of taps."
    ],
    [
        "02",
        "Have a free chat",
        "15 minutes. No pressure."
    ],
    [
        "03",
        "I turn up with everything",
        "Your plan, at your door."
    ]
];
const book = [
    [
        "Free 15-min call",
        "Phone or video"
    ],
    [
        "Your plan",
        "Built around your goals"
    ],
    [
        "Nick comes to you",
        "All equipment included"
    ]
];
const kit = [
    "Dumbbells",
    "Kettlebells",
    "TRX",
    "Bands",
    "Slam balls",
    "Boxing"
];
const clock = (s)=>`${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
function StepsFilm({ eyebrowL = "Getting started", title = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
    children: [
        "Book in ",
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
            className: "sf-br"
        }, void 0, false, {
            fileName: "[project]/src/components/home/StepsFilm.js",
            lineNumber: 25,
            columnNumber: 21
        }, this),
        "a minute. ",
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "sf-blue",
            children: [
                "Train at ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                    className: "sf-br"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/StepsFilm.js",
                    lineNumber: 25,
                    columnNumber: 90
                }, this),
                "your door."
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/StepsFilm.js",
            lineNumber: 25,
            columnNumber: 55
        }, this)
    ]
}, void 0, true, {
    fileName: "[project]/src/components/home/StepsFilm.js",
    lineNumber: 25,
    columnNumber: 11
}, this), pills = [
    "Free",
    "15 minutes",
    "No pressure"
], kitLabel = "Nick brings", items = kit, eyebrowR = "How it works", list = steps, cta = "Book my free consultation", note = "Free · 15 minutes · no obligation", enquiry = {} }) {
    _s();
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const v = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [shown, setShown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null); // null before mount: everything stays visible if scripts never run
    const [muted, setMuted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [playing, setPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [len, setLen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [cur, setCur] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // The entrance plays (and replays) each time the band scrolls into view; the film only runs while it is visible.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StepsFilm.useEffect": ()=>{
            const el = root.current, video = v.current;
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            setShown(reduce || el.getBoundingClientRect().top < window.innerHeight * 0.9);
            const io = new IntersectionObserver({
                "StepsFilm.useEffect": ([e])=>{
                    if (reduce) return;
                    if (e.intersectionRatio >= 0.3) {
                        setShown(true);
                        video.play().catch({
                            "StepsFilm.useEffect": ()=>{}
                        }["StepsFilm.useEffect"]);
                    } else if (e.intersectionRatio === 0) {
                        setShown(false);
                        video.pause();
                    }
                }
            }["StepsFilm.useEffect"], {
                threshold: [
                    0,
                    0.3
                ]
            });
            io.observe(el);
            let raf = 0;
            const onScroll = {
                "StepsFilm.useEffect.onScroll": ()=>{
                    if (raf || reduce) return;
                    raf = requestAnimationFrame({
                        "StepsFilm.useEffect.onScroll": ()=>{
                            raf = 0;
                            const b = el.getBoundingClientRect();
                            el.style.setProperty("--sp", Math.min(1, Math.max(0, 1 - b.bottom / (window.innerHeight + b.height))).toFixed(3));
                        }
                    }["StepsFilm.useEffect.onScroll"]);
                }
            }["StepsFilm.useEffect.onScroll"];
            window.addEventListener("scroll", onScroll, {
                passive: true
            });
            onScroll();
            return ({
                "StepsFilm.useEffect": ()=>{
                    io.disconnect();
                    window.removeEventListener("scroll", onScroll);
                    cancelAnimationFrame(raf);
                }
            })["StepsFilm.useEffect"];
        }
    }["StepsFilm.useEffect"], []);
    const tick = (e)=>{
        const el = e.currentTarget;
        if (!el.duration) return;
        setLen(el.duration);
        setCur(el.currentTime);
    };
    const toggle = ()=>{
        const el = v.current;
        if (el.paused) el.play().catch(()=>{});
        else el.pause();
    };
    const sound = ()=>{
        const el = v.current;
        el.muted = !el.muted;
        setMuted(el.muted);
        el.play().catch(()=>{});
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "sf",
        ref: root,
        "data-in": shown === null ? "init" : String(shown),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sf-l",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        name: "dumbbell",
                        size: 460,
                        className: "sf-deco"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sf-eyebrow sf-eyebrow-l",
                        children: eyebrowL
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 80,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "sf-pills",
                        children: pills.map((t, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                style: {
                                    "--k": k
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "check",
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                        lineNumber: 82,
                                        columnNumber: 88
                                    }, this),
                                    t
                                ]
                            }, t, true, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 82,
                                columnNumber: 55
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sf-kit",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: kitLabel
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 84,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                children: items.map((t, k)=>typeof t === "string" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        style: {
                                            "--k": k
                                        },
                                        children: t
                                    }, t, false, {
                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                        lineNumber: 85,
                                        columnNumber: 61
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        style: {
                                            "--k": k
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: t.href,
                                            children: t.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/StepsFilm.js",
                                            lineNumber: 85,
                                            columnNumber: 143
                                        }, this)
                                    }, t.href, false, {
                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                        lineNumber: 85,
                                        columnNumber: 105
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 85,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/StepsFilm.js",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sf-vc",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sf-watch",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "Watch: how it works"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 90,
                                columnNumber: 35
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "See how Nick brings personal training to your home"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 90,
                                columnNumber: 71
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 90,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sf-v",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                                ref: v,
                                src: "/media/ad.mp4",
                                poster: "/media/ad-poster.jpg",
                                muted: true,
                                loop: true,
                                playsInline: true,
                                preload: "metadata",
                                "aria-label": "Nick Kelly Fitness: how it works",
                                onTimeUpdate: tick,
                                onLoadedMetadata: tick,
                                onPlay: ()=>setPlaying(true),
                                onPause: ()=>setPlaying(false)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 92,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sf-ctl",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "sf-pp",
                                        onClick: toggle,
                                        "aria-label": playing ? "Pause the film" : "Play the film",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            name: playing ? "pause" : "play",
                                            size: 20
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/StepsFilm.js",
                                            lineNumber: 95,
                                            columnNumber: 128
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                        lineNumber: 95,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sf-time",
                                        "aria-hidden": "true",
                                        children: [
                                            clock(cur),
                                            " / ",
                                            clock(len || 81)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                        lineNumber: 96,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "sf-sound",
                                        "data-muted": muted,
                                        onClick: sound,
                                        "aria-pressed": !muted,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                name: muted ? "volume-off" : "volume",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/StepsFilm.js",
                                                lineNumber: 97,
                                                columnNumber: 113
                                            }, this),
                                            muted ? "Tap for sound" : "Sound on"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                        lineNumber: 97,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 94,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/StepsFilm.js",
                lineNumber: 89,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sf-r",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sf-eyebrow",
                        children: eyebrowR
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 103,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                        className: "sf-steps",
                        children: list.map(([n, head, line], k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                style: {
                                    "--k": k
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sf-num",
                                        "aria-hidden": "true",
                                        children: n
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                        lineNumber: 107,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sf-t",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: head
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/StepsFilm.js",
                                                lineNumber: 108,
                                                columnNumber: 38
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: line
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/StepsFilm.js",
                                                lineNumber: 108,
                                                columnNumber: 61
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                        lineNumber: 108,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, n, true, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 106,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 104,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sf-bkw",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "sf-bk-h",
                                children: "How to book"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 113,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                className: "sf-book",
                                children: book.map(([h, l], k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                "aria-hidden": "true",
                                                children: k + 1
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/StepsFilm.js",
                                                lineNumber: 114,
                                                columnNumber: 72
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: h
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                                        lineNumber: 114,
                                                        columnNumber: 111
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                        children: l
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                                        lineNumber: 114,
                                                        columnNumber: 131
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/StepsFilm.js",
                                                lineNumber: 114,
                                                columnNumber: 105
                                            }, this)
                                        ]
                                    }, h, true, {
                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                        lineNumber: 114,
                                        columnNumber: 60
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 114,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sf-act",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                className: "x-btn x-btn-primary sf-cta",
                                "data-magnetic": true,
                                ...enquiry,
                                children: [
                                    cta,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                        lineNumber: 117,
                                        columnNumber: 98
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 117,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: note
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 118,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/StepsFilm.js",
                lineNumber: 102,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/StepsFilm.js",
        lineNumber: 77,
        columnNumber: 5
    }, this);
}
_s(StepsFilm, "jqmPGhLY32Y1taGj9tfynMucwac=");
_c = StepsFilm;
var _c;
__turbopack_context__.k.register(_c, "StepsFilm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/home/StickyStart.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>StickyStart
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
function StickyStart() {
    _s();
    const open = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnquire"])();
    const [show, setShow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StickyStart.useEffect": ()=>{
            const targets = [
                ...document.querySelectorAll(".hs, .jn-end")
            ];
            const seen = new Set();
            let last = window.scrollY;
            let up = false;
            const update = {
                "StickyStart.useEffect.update": ()=>setShow(seen.size === 0 && up && window.scrollY > 700)
            }["StickyStart.useEffect.update"];
            const io = new IntersectionObserver({
                "StickyStart.useEffect": (entries)=>{
                    entries.forEach({
                        "StickyStart.useEffect": (e)=>e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)
                    }["StickyStart.useEffect"]);
                    update();
                }
            }["StickyStart.useEffect"]);
            targets.forEach({
                "StickyStart.useEffect": (t)=>io.observe(t)
            }["StickyStart.useEffect"]);
            // Only offered while scrolling back up, so it never covers what is being read.
            const onScroll = {
                "StickyStart.useEffect.onScroll": ()=>{
                    const y = window.scrollY;
                    if (Math.abs(y - last) > 8) {
                        up = y < last;
                        last = y;
                        update();
                    }
                }
            }["StickyStart.useEffect.onScroll"];
            window.addEventListener("scroll", onScroll, {
                passive: true
            });
            return ({
                "StickyStart.useEffect": ()=>{
                    io.disconnect();
                    window.removeEventListener("scroll", onScroll);
                }
            })["StickyStart.useEffect"];
        }
    }["StickyStart.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: ()=>open({}),
        className: "sticky-start",
        "data-show": show,
        tabIndex: show ? 0 : -1,
        "aria-hidden": !show,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/src/components/home/StickyStart.js",
                        lineNumber: 28,
                        columnNumber: 13
                    }, this),
                    " Free 15-minute consultation"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/StickyStart.js",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                children: [
                    "Start in 30 seconds ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        name: "arrow",
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/StickyStart.js",
                        lineNumber: 29,
                        columnNumber: 35
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/StickyStart.js",
                lineNumber: 29,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/StickyStart.js",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_s(StickyStart, "0fCcoSKUnKeEkbTMc/ra3wryBPo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnquire"]
    ];
});
_c = StickyStart;
var _c;
__turbopack_context__.k.register(_c, "StickyStart");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/journey/Ahead.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Ahead
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
// A sunrise for "still ahead": the sun climbs through the ages, and at every one of them there is more to come.
const ages = [
    40,
    50,
    60,
    70
];
const at = (f, r = 170)=>[
        200 - r * Math.cos(Math.PI * f),
        205 - r * Math.sin(Math.PI * f)
    ].map((n)=>Math.round(n * 10) / 10);
const marks = ages.map((age, i)=>({
        age,
        f: 0.14 + i * 0.24
    }));
const ARC = "M30 205A170 170 0 0 1 370 205";
function Ahead() {
    _s();
    const { ref, step, still } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(ages.length, 2600);
    const i = still ? 1 : step;
    const gone = marks[i].f * 100;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "ahead",
        ref: ref,
        "aria-label": "At 40, 50, 60 or 70, your strongest years can still be ahead of you",
        role: "img",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 400 235",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("radialGradient", {
                                id: "ah-glow",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "0",
                                        stopColor: "#ffd9a0",
                                        stopOpacity: ".95"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/journey/Ahead.js",
                                        lineNumber: 18,
                                        columnNumber: 40
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: ".35",
                                        stopColor: "#ff7a6b",
                                        stopOpacity: ".55"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/journey/Ahead.js",
                                        lineNumber: 18,
                                        columnNumber: 97
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "1",
                                        stopColor: "#ff7a6b",
                                        stopOpacity: "0"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/journey/Ahead.js",
                                        lineNumber: 18,
                                        columnNumber: 156
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/journey/Ahead.js",
                                lineNumber: 18,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                                id: "ah-line",
                                x1: "0",
                                x2: "1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "0",
                                        stopColor: "#008cff"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/journey/Ahead.js",
                                        lineNumber: 19,
                                        columnNumber: 54
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "1",
                                        stopColor: "#ffb26b"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/journey/Ahead.js",
                                        lineNumber: 19,
                                        columnNumber: 93
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/journey/Ahead.js",
                                lineNumber: 19,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Ahead.js",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this),
                    Array.from({
                        length: 25
                    }, (_, k)=>{
                        const [x1, y1] = at(k / 24, 182), [x2, y2] = at(k / 24, 192);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            className: "ah-tick",
                            "data-on": k / 24 <= marks[i].f,
                            d: `M${x1} ${y1}L${x2} ${y2}`
                        }, k, false, {
                            fileName: "[project]/src/components/journey/Ahead.js",
                            lineNumber: 21,
                            columnNumber: 118
                        }, this);
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        className: "ah-arc",
                        d: ARC
                    }, void 0, false, {
                        fileName: "[project]/src/components/journey/Ahead.js",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        className: "ah-gone",
                        d: ARC,
                        pathLength: "100",
                        style: {
                            strokeDashoffset: 100 - gone
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/journey/Ahead.js",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    marks.map((m, k)=>{
                        const [x, y] = at(m.f);
                        const [tx, ty] = at(m.f, 208);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            className: "ah-mark",
                            "data-on": k <= i,
                            "data-now": k === i,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    cx: x,
                                    cy: y,
                                    r: "5"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/journey/Ahead.js",
                                    lineNumber: 25,
                                    columnNumber: 82
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    x: tx,
                                    y: ty + 4,
                                    children: m.age
                                }, void 0, false, {
                                    fileName: "[project]/src/components/journey/Ahead.js",
                                    lineNumber: 25,
                                    columnNumber: 112
                                }, this)
                            ]
                        }, m.age, true, {
                            fileName: "[project]/src/components/journey/Ahead.js",
                            lineNumber: 25,
                            columnNumber: 11
                        }, this);
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        className: "ah-sun",
                        style: {
                            offsetPath: `path("${ARC}")`,
                            offsetDistance: `${gone}%`
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                r: "42",
                                fill: "url(#ah-glow)"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Ahead.js",
                                lineNumber: 28,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                className: "ah-core",
                                r: "11"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Ahead.js",
                                lineNumber: 29,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Ahead.js",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        className: "ah-horizon",
                        d: "M0 205H400"
                    }, void 0, false, {
                        fileName: "[project]/src/components/journey/Ahead.js",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/journey/Ahead.js",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "At"
                    }, void 0, false, {
                        fileName: "[project]/src/components/journey/Ahead.js",
                        lineNumber: 33,
                        columnNumber: 29
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: ages[i]
                    }, i, false, {
                        fileName: "[project]/src/components/journey/Ahead.js",
                        lineNumber: 33,
                        columnNumber: 46
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        children: "still ahead."
                    }, void 0, false, {
                        fileName: "[project]/src/components/journey/Ahead.js",
                        lineNumber: 33,
                        columnNumber: 70
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/journey/Ahead.js",
                lineNumber: 33,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/journey/Ahead.js",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_s(Ahead, "vNSkCPtmkfMsAvkboj0TD6EQrf0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = Ahead;
var _c;
__turbopack_context__.k.register(_c, "Ahead");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/journey/Ask.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Ask
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function Ask({ items }) {
    _s();
    const [pick, setPick] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const { ref, step, still } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(items.length * 6, 1100);
    const i = pick ?? (still ? 0 : Math.floor(step / 6));
    const typing = pick === null && !still && step % 6 === 0;
    const f = items[i];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "ask",
        ref: ref,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "ask-list",
                children: items.map((x, n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            "aria-pressed": n === i,
                            onClick: ()=>setPick(n),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    name: "chat",
                                    size: 18
                                }, void 0, false, {
                                    fileName: "[project]/src/components/journey/Ask.js",
                                    lineNumber: 18,
                                    columnNumber: 116
                                }, this),
                                x.q
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/journey/Ask.js",
                            lineNumber: 18,
                            columnNumber: 44
                        }, this)
                    }, x.q, false, {
                        fileName: "[project]/src/components/journey/Ask.js",
                        lineNumber: 18,
                        columnNumber: 30
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/journey/Ask.js",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ask-chat",
                "aria-live": "polite",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "ask-q",
                        children: f.q
                    }, `q${i}`, false, {
                        fileName: "[project]/src/components/journey/Ask.js",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ask-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: "/media/nick-cutout.webp",
                                alt: "Nick Kelly",
                                width: 56,
                                height: 56
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Ask.js",
                                lineNumber: 23,
                                columnNumber: 11
                            }, this),
                            typing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "ask-a ask-typing",
                                "aria-label": "Nick is typing",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                        fileName: "[project]/src/components/journey/Ask.js",
                                        lineNumber: 25,
                                        columnNumber: 75
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                        fileName: "[project]/src/components/journey/Ask.js",
                                        lineNumber: 25,
                                        columnNumber: 80
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                        fileName: "[project]/src/components/journey/Ask.js",
                                        lineNumber: 25,
                                        columnNumber: 85
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/journey/Ask.js",
                                lineNumber: 25,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "ask-a",
                                children: f.a
                            }, `a${i}`, false, {
                                fileName: "[project]/src/components/journey/Ask.js",
                                lineNumber: 26,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Ask.js",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/journey/Ask.js",
                lineNumber: 20,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/journey/Ask.js",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_s(Ask, "NLuuEE8JJAd2MBSZ2hV1kMFeQKw=", false, function() {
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
}),"[project]/src/components/journey/Avatar.js [app-client] (ecmascript)",((__turbopack_context__) => {


// The first letter of the client's name. A drawn face or stock photo could pass for that client.
__turbopack_context__.s([
    "default",
    ()=>Avatar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function Avatar({ name }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
        className: "avatar",
        "aria-hidden": "true",
        children: name.trim()[0].toUpperCase()
    }, void 0, false, {
        fileName: "[project]/src/components/journey/Avatar.js",
        lineNumber: 3,
        columnNumber: 10
    }, this);
}
_c = Avatar;
var _c;
__turbopack_context__.k.register(_c, "Avatar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/journey/Plan.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Plan
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$VideoLoop$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/VideoLoop.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
// Each programme has its own clip of Nick: setting up, then pulling, then pressing overhead.
const plans = [
    {
        name: "Awaken",
        gains: [
            "A first routine",
            "Momentum",
            "Confidence"
        ],
        video: "bands",
        shows: "Nick setting up resistance bands by the sea",
        days: 30,
        text: "Establish momentum. A first routine, and the confidence to keep going."
    },
    {
        name: "Evolve",
        gains: [
            "Consistency",
            "Stronger habits",
            "Progress that lasts"
        ],
        video: "bandpull",
        shows: "Nick pulling resistance bands by the sea",
        days: 60,
        text: "Develop consistency. Strengthen the habits that make progress last."
    },
    {
        name: "Transform",
        gains: [
            "Sustainable change",
            "Closer personal support"
        ],
        video: "kettlebell",
        shows: "Nick pressing kettlebells overhead on the beach",
        days: 90,
        text: "Sustainable change, with longer and closer personal support."
    }
];
function Plan() {
    _s();
    const [pick, setPick] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const { ref, step } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(3, 3600);
    const i = pick ?? step;
    const p = plans[i];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "plan",
        ref: ref,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "plan-film",
                children: [
                    plans.map((o, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                            "data-on": k === i,
                            "aria-hidden": k !== i,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$VideoLoop$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: o.video,
                                label: o.shows
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Plan.js",
                                lineNumber: 26,
                                columnNumber: 13
                            }, this)
                        }, o.name, false, {
                            fileName: "[project]/src/components/journey/Plan.js",
                            lineNumber: 25,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                fileName: "[project]/src/components/journey/Plan.js",
                                lineNumber: 29,
                                columnNumber: 31
                            }, this),
                            p.name,
                            " · ",
                            p.days,
                            " days"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Plan.js",
                        lineNumber: 29,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/journey/Plan.js",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "plan-board",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "plan-count",
                        "aria-live": "polite",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: p.days
                            }, p.days, false, {
                                fileName: "[project]/src/components/journey/Plan.js",
                                lineNumber: 32,
                                columnNumber: 54
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "days of coaching",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/src/components/journey/Plan.js",
                                        lineNumber: 32,
                                        columnNumber: 114
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: p.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/journey/Plan.js",
                                        lineNumber: 32,
                                        columnNumber: 120
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/journey/Plan.js",
                                lineNumber: 32,
                                columnNumber: 92
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Plan.js",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                        className: "plan-road",
                        children: plans.map((o, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                "data-on": k <= i,
                                "data-now": k === i,
                                style: {
                                    "--k": k
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "plan-node",
                                        "aria-hidden": "true",
                                        children: k < i ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            name: "check",
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/journey/Plan.js",
                                            lineNumber: 36,
                                            columnNumber: 71
                                        }, this) : o.days
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/journey/Plan.js",
                                        lineNumber: 36,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: [
                                                    "Day ",
                                                    o.days
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/journey/Plan.js",
                                                lineNumber: 37,
                                                columnNumber: 18
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: k <= i ? "Included" : `With ${o.name}`
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/journey/Plan.js",
                                                lineNumber: 37,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/journey/Plan.js",
                                        lineNumber: 37,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        children: o.gains.map((g, j)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                style: {
                                                    "--j": j
                                                },
                                                children: g
                                            }, g, false, {
                                                fileName: "[project]/src/components/journey/Plan.js",
                                                lineNumber: 38,
                                                columnNumber: 42
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/journey/Plan.js",
                                        lineNumber: 38,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, o.name, true, {
                                fileName: "[project]/src/components/journey/Plan.js",
                                lineNumber: 35,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/journey/Plan.js",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/journey/Plan.js",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "plan-cards",
                children: [
                    plans.map((o, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            "aria-pressed": k === i,
                            onClick: ()=>setPick(k),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "plan-bars",
                                    "aria-hidden": "true",
                                    children: [
                                        0,
                                        1,
                                        2
                                    ].map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            "data-on": b <= k
                                        }, b, false, {
                                            fileName: "[project]/src/components/journey/Plan.js",
                                            lineNumber: 46,
                                            columnNumber: 82
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/journey/Plan.js",
                                    lineNumber: 46,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: [
                                        o.name,
                                        " · ",
                                        o.days,
                                        " days"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/journey/Plan.js",
                                    lineNumber: 47,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                    children: o.text
                                }, void 0, false, {
                                    fileName: "[project]/src/components/journey/Plan.js",
                                    lineNumber: 48,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, o.name, true, {
                            fileName: "[project]/src/components/journey/Plan.js",
                            lineNumber: 45,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                        className: "x-btn x-btn-primary",
                        service: `${p.name} ${p.days}`,
                        children: [
                            "Talk to Nick about ",
                            p.name,
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "arrow",
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Plan.js",
                                lineNumber: 51,
                                columnNumber: 116
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Plan.js",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/journey/Plan.js",
                lineNumber: 43,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/journey/Plan.js",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_s(Plan, "qOTZ06Q91+7n9bTo3BYOxYvTlwk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = Plan;
var _c;
__turbopack_context__.k.register(_c, "Plan");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/journey/Proof.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "proofs",
    ()=>proofs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
;
;
// One moving picture per person, drawn only from what their own quote says.
const n = (count)=>Array.from({
        length: count
    }, (_, i)=>i);
const Angela = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pf pf-kg",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "pf-big",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "pf-count"
                    }, void 0, false, {
                        fileName: "[project]/src/components/journey/Proof.js",
                        lineNumber: 8,
                        columnNumber: 27
                    }, ("TURBOPACK compile-time value", void 0)),
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "kg lost"
                    }, void 0, false, {
                        fileName: "[project]/src/components/journey/Proof.js",
                        lineNumber: 8,
                        columnNumber: 57
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/journey/Proof.js",
                lineNumber: 8,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pf-kilos",
                children: n(12).map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: {
                            "--i": i
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            children: "1kg"
                        }, void 0, false, {
                            fileName: "[project]/src/components/journey/Proof.js",
                            lineNumber: 9,
                            columnNumber: 84
                        }, ("TURBOPACK compile-time value", void 0))
                    }, i, false, {
                        fileName: "[project]/src/components/journey/Proof.js",
                        lineNumber: 9,
                        columnNumber: 49
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/src/components/journey/Proof.js",
                lineNumber: 9,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "pf-note",
                children: "Twelve kilos, gone one at a time."
            }, void 0, false, {
                fileName: "[project]/src/components/journey/Proof.js",
                lineNumber: 10,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/journey/Proof.js",
        lineNumber: 7,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = Angela;
const Simon = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pf pf-road",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 320 210",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        className: "pf-route",
                        d: "M30 170 C 90 170, 70 90, 150 100 S 230 170, 285 130",
                        pathLength: "100"
                    }, void 0, false, {
                        fileName: "[project]/src/components/journey/Proof.js",
                        lineNumber: 17,
                        columnNumber: 7
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        className: "pf-house",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M252 122v-42l33-28 33 28v42z"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Proof.js",
                                lineNumber: 18,
                                columnNumber: 31
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "pf-door",
                                d: "M276 122v-22h18v22"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Proof.js",
                                lineNumber: 18,
                                columnNumber: 72
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Proof.js",
                        lineNumber: 18,
                        columnNumber: 7
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        className: "pf-van",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: "-30",
                                y: "-30",
                                width: "42",
                                height: "26",
                                rx: "4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Proof.js",
                                lineNumber: 19,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M12 -22h11l9 10v8H12z"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Proof.js",
                                lineNumber: 19,
                                columnNumber: 83
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: "-18",
                                cy: "-2",
                                r: "7"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Proof.js",
                                lineNumber: 19,
                                columnNumber: 117
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: "20",
                                cy: "-2",
                                r: "7"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Proof.js",
                                lineNumber: 19,
                                columnNumber: 150
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Proof.js",
                        lineNumber: 19,
                        columnNumber: 7
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        className: "pf-kit",
                        children: [
                            [
                                "dumbbell",
                                70,
                                30
                            ],
                            [
                                "dumbbell",
                                130,
                                18
                            ],
                            [
                                "dumbbell",
                                188,
                                40
                            ]
                        ].map(([k, x, y], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                style: {
                                    "--i": i
                                },
                                transform: `translate(${x} ${y})`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            r: "17"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/journey/Proof.js",
                                            lineNumber: 20,
                                            columnNumber: 191
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M-9 0h18M-9 -6v12M9 -6v12"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/journey/Proof.js",
                                            lineNumber: 20,
                                            columnNumber: 208
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/journey/Proof.js",
                                    lineNumber: 20,
                                    columnNumber: 188
                                }, ("TURBOPACK compile-time value", void 0))
                            }, x, false, {
                                fileName: "[project]/src/components/journey/Proof.js",
                                lineNumber: 20,
                                columnNumber: 121
                            }, ("TURBOPACK compile-time value", void 0)))
                    }, void 0, false, {
                        fileName: "[project]/src/components/journey/Proof.js",
                        lineNumber: 20,
                        columnNumber: 7
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/journey/Proof.js",
                lineNumber: 16,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "pf-note",
                children: "The gym drives to the front door."
            }, void 0, false, {
                fileName: "[project]/src/components/journey/Proof.js",
                lineNumber: 22,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/journey/Proof.js",
        lineNumber: 15,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c1 = Simon;
const Laura = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pf pf-week",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pf-breathe",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "calm"
                }, void 0, false, {
                    fileName: "[project]/src/components/journey/Proof.js",
                    lineNumber: 28,
                    columnNumber: 33
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/journey/Proof.js",
                lineNumber: 28,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                children: [
                    "M",
                    "T",
                    "W",
                    "T",
                    "F",
                    "S",
                    "S"
                ].map((d, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        style: {
                            "--i": i
                        },
                        "data-on": i % 2 === 0,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: d
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Proof.js",
                                lineNumber: 29,
                                columnNumber: 115
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: i % 2 === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    name: "check",
                                    size: 18
                                }, void 0, false, {
                                    fileName: "[project]/src/components/journey/Proof.js",
                                    lineNumber: 29,
                                    columnNumber: 152
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Proof.js",
                                lineNumber: 29,
                                columnNumber: 133
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, i, true, {
                        fileName: "[project]/src/components/journey/Proof.js",
                        lineNumber: 29,
                        columnNumber: 60
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/src/components/journey/Proof.js",
                lineNumber: 29,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pf-stamps",
                children: [
                    "Strength",
                    "Confidence",
                    "Routine"
                ].map((w, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        style: {
                            "--i": i
                        },
                        children: w
                    }, w, false, {
                        fileName: "[project]/src/components/journey/Proof.js",
                        lineNumber: 30,
                        columnNumber: 85
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/src/components/journey/Proof.js",
                lineNumber: 30,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/journey/Proof.js",
        lineNumber: 27,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c2 = Laura;
const Brittany = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pf pf-build",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 320 250",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        className: "pf-block",
                        style: {
                            "--i": 0
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: "60",
                                y: "190",
                                width: "200",
                                height: "46",
                                rx: "10"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Proof.js",
                                lineNumber: 37,
                                columnNumber: 52
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: "160",
                                y: "219",
                                children: "STRUCTURE"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Proof.js",
                                lineNumber: 37,
                                columnNumber: 107
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Proof.js",
                        lineNumber: 37,
                        columnNumber: 7
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        className: "pf-block pf-block-2",
                        style: {
                            "--i": 1
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: "90",
                                y: "140",
                                width: "140",
                                height: "46",
                                rx: "10"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Proof.js",
                                lineNumber: 38,
                                columnNumber: 63
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: "160",
                                y: "169",
                                children: "CONFIDENCE"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Proof.js",
                                lineNumber: 38,
                                columnNumber: 118
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Proof.js",
                        lineNumber: 38,
                        columnNumber: 7
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        className: "pf-person",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: "160",
                                cy: "52",
                                r: "14"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Proof.js",
                                lineNumber: 39,
                                columnNumber: 32
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M160 68v38M160 106l-16 32M160 106l16 32M160 80l-30-26M160 80l30-26"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Proof.js",
                                lineNumber: 39,
                                columnNumber: 66
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Proof.js",
                        lineNumber: 39,
                        columnNumber: 7
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/journey/Proof.js",
                lineNumber: 36,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "pf-note",
                children: "One built on top of the other."
            }, void 0, false, {
                fileName: "[project]/src/components/journey/Proof.js",
                lineNumber: 41,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/journey/Proof.js",
        lineNumber: 35,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c3 = Brittany;
const proofs = {
    Angela,
    Simon,
    Laura,
    Brittany
};
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "Angela");
__turbopack_context__.k.register(_c1, "Simon");
__turbopack_context__.k.register(_c2, "Laura");
__turbopack_context__.k.register(_c3, "Brittany");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/journey/Reading.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Reading
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const MS = 4500;
function Reading({ items }) {
    _s();
    const { ref, step, play, still, go } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(items.length, MS);
    const at = still ? 0 : step;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rd",
        ref: ref,
        style: {
            "--ms": `${MS}ms`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rd-feature",
                children: items.map((a, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: `/blog/${a.slug}`,
                        "data-on": i === at,
                        tabIndex: i === at ? 0 : -1,
                        "aria-hidden": i !== at,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: a.img,
                                alt: "",
                                fill: true,
                                sizes: "(max-width: 900px) 100vw, 55vw"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Reading.js",
                                lineNumber: 18,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "rd-text",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rd-meta",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: a.category
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/journey/Reading.js",
                                                lineNumber: 20,
                                                columnNumber: 41
                                            }, this),
                                            a.minutes,
                                            " min read"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/journey/Reading.js",
                                        lineNumber: 20,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: a.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/journey/Reading.js",
                                        lineNumber: 21,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rd-desc",
                                        children: a.description
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/journey/Reading.js",
                                        lineNumber: 22,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rd-go",
                                        children: [
                                            "Read the article ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                name: "arrow",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/journey/Reading.js",
                                                lineNumber: 23,
                                                columnNumber: 56
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/journey/Reading.js",
                                        lineNumber: 23,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/journey/Reading.js",
                                lineNumber: 19,
                                columnNumber: 13
                            }, this)
                        ]
                    }, a.slug, true, {
                        fileName: "[project]/src/components/journey/Reading.js",
                        lineNumber: 17,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/journey/Reading.js",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                className: "rd-list",
                children: items.map((a, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        "data-on": i === at,
                        onMouseEnter: ()=>go(i),
                        onFocus: ()=>go(i),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: `/blog/${a.slug}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rd-thumb",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                            src: a.img,
                                            alt: "",
                                            fill: true,
                                            sizes: "64px"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/journey/Reading.js",
                                            lineNumber: 32,
                                            columnNumber: 42
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/journey/Reading.js",
                                        lineNumber: 32,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                children: a.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/journey/Reading.js",
                                                lineNumber: 33,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: [
                                                    a.category,
                                                    " · ",
                                                    a.minutes,
                                                    " min"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/journey/Reading.js",
                                                lineNumber: 33,
                                                columnNumber: 39
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/journey/Reading.js",
                                        lineNumber: 33,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/journey/Reading.js",
                                        lineNumber: 34,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/journey/Reading.js",
                                lineNumber: 31,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                "data-run": i === at && play,
                                "aria-hidden": "true"
                            }, `${i === at}-${play}`, false, {
                                fileName: "[project]/src/components/journey/Reading.js",
                                lineNumber: 36,
                                columnNumber: 13
                            }, this)
                        ]
                    }, a.slug, true, {
                        fileName: "[project]/src/components/journey/Reading.js",
                        lineNumber: 30,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/journey/Reading.js",
                lineNumber: 28,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/journey/Reading.js",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
_s(Reading, "vc/vJ09et8sR+0Aad8Y9yE3hJek=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = Reading;
var _c;
__turbopack_context__.k.register(_c, "Reading");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/journey/Stories.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Stories
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$journey$2f$Proof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/journey/Proof.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$journey$2f$Avatar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/journey/Avatar.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/content.js [app-client] (ecmascript)");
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
;
;
// The phrases in each quote that the highlighter runs over. They must match the quote exactly.
const marks = {
    Angela: [
        "hit rock bottom",
        "lost 12kg",
        "healthier, stronger and more positive"
    ],
    Simon: [
        "gym come to me",
        "focused, discreet",
        "real progress"
    ],
    Laura: [
        "calm, private atmosphere",
        "strength, confidence and a clear routine"
    ],
    Brittany: [
        "second to none",
        "structure and confidence"
    ]
};
const highlight = (quote, phrases = [])=>quote.split(new RegExp(`(${phrases.join("|")})`)).map((part, k)=>k % 2 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mark", {
            style: {
                "--i": (k - 1) / 2
            },
            children: part
        }, k, false, {
            fileName: "[project]/src/components/journey/Stories.js",
            lineNumber: 18,
            columnNumber: 120
        }, ("TURBOPACK compile-time value", void 0)) : part);
const MS = 4000;
function Stories() {
    _s();
    const { ref, step, play, go } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].length, MS);
    // With reduced motion the hook rests on the last person until a name is chosen.
    const i = step % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].length;
    const t = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"][i];
    const Scene = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$journey$2f$Proof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["proofs"][t.name];
    const g = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].google;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "stories",
        ref: ref,
        "data-play": play,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "stories-tabs",
                role: "tablist",
                "aria-label": "Client stories",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].map((x, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": k === i,
                        onClick: ()=>go(k),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$journey$2f$Avatar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: x.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Stories.js",
                                lineNumber: 33,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: x.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/journey/Stories.js",
                                        lineNumber: 33,
                                        columnNumber: 43
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: x.tag
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/journey/Stories.js",
                                        lineNumber: 33,
                                        columnNumber: 58
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/journey/Stories.js",
                                lineNumber: 33,
                                columnNumber: 37
                            }, this)
                        ]
                    }, x.name, true, {
                        fileName: "[project]/src/components/journey/Stories.js",
                        lineNumber: 32,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/journey/Stories.js",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "journal",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "journal-tape",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/journey/Stories.js",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                        className: "journal-page journal-words",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "stories-stars",
                                "aria-hidden": "true",
                                children: [
                                    0,
                                    1,
                                    2,
                                    3,
                                    4
                                ].map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "star",
                                        size: 18
                                    }, n, false, {
                                        fileName: "[project]/src/components/journey/Stories.js",
                                        lineNumber: 42,
                                        columnNumber: 90
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Stories.js",
                                lineNumber: 42,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                children: [
                                    "“",
                                    highlight(t.quote, marks[t.name]),
                                    "”"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/journey/Stories.js",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: t.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/journey/Stories.js",
                                        lineNumber: 44,
                                        columnNumber: 23
                                    }, this),
                                    ", in their own words"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/journey/Stories.js",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Stories.js",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "journal-page journal-proof",
                        "aria-hidden": "true",
                        children: [
                            Scene && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Scene, {}, void 0, false, {
                                fileName: "[project]/src/components/journey/Stories.js",
                                lineNumber: 47,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                className: "journal-illus",
                                children: "Illustration"
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Stories.js",
                                lineNumber: 48,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Stories.js",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this)
                ]
            }, `${t.name}-${play}`, true, {
                fileName: "[project]/src/components/journey/Stories.js",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "stories-foot",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                        className: "x-btn x-btn-primary",
                        children: [
                            "Start your own story ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "arrow",
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Stories.js",
                                lineNumber: 53,
                                columnNumber: 77
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Stories.js",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "jn-link",
                        href: g.url,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: [
                            g.rating && g.count ? `${g.rating} from ${g.count} Google reviews` : "Read our Google reviews",
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "arrow",
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Stories.js",
                                lineNumber: 54,
                                columnNumber: 184
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Stories.js",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        className: "jn-link",
                        href: "/client-stories",
                        children: [
                            "More stories ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "arrow",
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Stories.js",
                                lineNumber: 55,
                                columnNumber: 71
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/journey/Stories.js",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/journey/Stories.js",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "jn-fine",
                children: "Individual experiences, shared with permission. Results vary and are never guaranteed."
            }, void 0, false, {
                fileName: "[project]/src/components/journey/Stories.js",
                lineNumber: 57,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/journey/Stories.js",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_s(Stories, "AJ9lXZDQb8qbuZnduyQ5JnpEcl4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = Stories;
var _c;
__turbopack_context__.k.register(_c, "Stories");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/motion/HeroFx.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>HeroFx
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function HeroFx({ className = "", children }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroFx.useEffect": ()=>{
            const el = ref.current;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            let raf = 0;
            const onMove = {
                "HeroFx.useEffect.onMove": (e)=>{
                    if (raf) return;
                    raf = requestAnimationFrame({
                        "HeroFx.useEffect.onMove": ()=>{
                            raf = 0;
                            const r = el.getBoundingClientRect();
                            el.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
                            el.style.setProperty("--my", ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
                        }
                    }["HeroFx.useEffect.onMove"]);
                }
            }["HeroFx.useEffect.onMove"];
            const onScroll = {
                "HeroFx.useEffect.onScroll": ()=>el.style.setProperty("--sy", Math.min(window.scrollY, 900))
            }["HeroFx.useEffect.onScroll"];
            if (window.matchMedia("(hover: hover)").matches) el.addEventListener("pointermove", onMove);
            window.addEventListener("scroll", onScroll, {
                passive: true
            });
            onScroll();
            return ({
                "HeroFx.useEffect": ()=>{
                    el.removeEventListener("pointermove", onMove);
                    window.removeEventListener("scroll", onScroll);
                    cancelAnimationFrame(raf);
                }
            })["HeroFx.useEffect"];
        }
    }["HeroFx.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: className,
        style: {
            "--mx": 0,
            "--my": 0,
            "--sy": 0
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/motion/HeroFx.js",
        lineNumber: 26,
        columnNumber: 10
    }, this);
}
_s(HeroFx, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = HeroFx;
var _c;
__turbopack_context__.k.register(_c, "HeroFx");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/motion/HomeFx.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>HomeFx
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function HomeFx({ className, children }) {
    _s();
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HomeFx.useEffect": ()=>{
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            let ctx;
            let cancelled = false;
            const start = {
                "HomeFx.useEffect.start": async ()=>{
                    const [{ default: gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
                        __turbopack_context__.A("[project]/node_modules/gsap/index.js [app-client] (ecmascript, async loader)"),
                        __turbopack_context__.A("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript, async loader)"),
                        __turbopack_context__.A("[project]/node_modules/gsap/SplitText.js [app-client] (ecmascript, async loader)")
                    ]);
                    if (cancelled) return;
                    gsap.registerPlugin(ScrollTrigger, SplitText);
                    ctx = gsap.context({
                        "HomeFx.useEffect.start": ()=>{
                            const below = {
                                "HomeFx.useEffect.start.below": (el)=>el.getBoundingClientRect().top > window.innerHeight * 0.92
                            }["HomeFx.useEffect.start.below"];
                            // The signature move: every headline drops in word by word like a dumbbell hitting the floor, then the line shudders.
                            gsap.utils.toArray(".home h2").forEach({
                                "HomeFx.useEffect.start": (h)=>{
                                    if (!below(h)) return;
                                    SplitText.create(h, {
                                        type: "words",
                                        autoSplit: true,
                                        onSplit (self) {
                                            gsap.set(self.words, {
                                                yPercent: -170,
                                                autoAlpha: 0,
                                                rotation: {
                                                    "HomeFx.useEffect.start": ()=>gsap.utils.random(-9, 9)
                                                }["HomeFx.useEffect.start"]
                                            });
                                            return gsap.timeline({
                                                scrollTrigger: {
                                                    trigger: h,
                                                    start: "top 86%",
                                                    once: true
                                                }
                                            }).to(self.words, {
                                                yPercent: 0,
                                                autoAlpha: 1,
                                                rotation: 0,
                                                duration: 0.95,
                                                ease: "bounce.out",
                                                stagger: 0.09
                                            }).fromTo(h, {
                                                y: 0
                                            }, {
                                                y: 5,
                                                duration: 0.06,
                                                repeat: 3,
                                                yoyo: true,
                                                ease: "power1.inOut",
                                                clearProps: "y"
                                            }, "-=0.5");
                                        }
                                    });
                                }
                            }["HomeFx.useEffect.start"]);
                            gsap.utils.toArray(".ch").forEach({
                                "HomeFx.useEffect.start": (el)=>{
                                    gsap.fromTo(el, {
                                        "--ln": 0
                                    }, {
                                        "--ln": 1,
                                        duration: 1,
                                        ease: "power3.out",
                                        scrollTrigger: {
                                            trigger: el,
                                            start: "top 90%",
                                            once: true
                                        }
                                    });
                                }
                            }["HomeFx.useEffect.start"]);
                            gsap.utils.toArray("[data-parallax]").forEach({
                                "HomeFx.useEffect.start": (el)=>{
                                    const speed = parseFloat(el.dataset.parallax) || 0.1;
                                    gsap.fromTo(el, {
                                        yPercent: speed * 60
                                    }, {
                                        yPercent: speed * -60,
                                        ease: "none",
                                        scrollTrigger: {
                                            trigger: el.parentElement,
                                            start: "top bottom",
                                            end: "bottom top",
                                            scrub: true
                                        }
                                    });
                                }
                            }["HomeFx.useEffect.start"]);
                            gsap.utils.toArray("[data-clip]").forEach({
                                "HomeFx.useEffect.start": (el)=>{
                                    if (!below(el)) return;
                                    gsap.fromTo(el, {
                                        clipPath: "inset(0% 0% 100% 0% round 28px)"
                                    }, {
                                        clipPath: "inset(0% 0% 0% 0% round 28px)",
                                        duration: 1.2,
                                        ease: "power3.inOut",
                                        scrollTrigger: {
                                            trigger: el,
                                            start: "top 88%",
                                            once: true
                                        }
                                    });
                                    const img = el.querySelector("img, video");
                                    if (img) gsap.fromTo(img, {
                                        scale: 1.25
                                    }, {
                                        scale: 1,
                                        duration: 1.6,
                                        ease: "power3.out",
                                        scrollTrigger: {
                                            trigger: el,
                                            start: "top 88%",
                                            once: true
                                        }
                                    });
                                }
                            }["HomeFx.useEffect.start"]);
                            gsap.utils.toArray("[data-stagger]").forEach({
                                "HomeFx.useEffect.start": (group)=>{
                                    if (!below(group)) return;
                                    gsap.from(group.children, {
                                        y: 44,
                                        autoAlpha: 0,
                                        duration: 0.9,
                                        ease: "power3.out",
                                        stagger: 0.12,
                                        scrollTrigger: {
                                            trigger: group,
                                            start: "top 86%",
                                            once: true
                                        }
                                    });
                                }
                            }["HomeFx.useEffect.start"]);
                            const wide = window.matchMedia("(min-width: 900px)").matches;
                            if (wide) {
                                gsap.utils.toArray("[data-reel]").forEach({
                                    "HomeFx.useEffect.start": (track)=>{
                                        gsap.to(track, {
                                            x: {
                                                "HomeFx.useEffect.start": ()=>-Math.max(0, track.scrollWidth - track.parentElement.clientWidth)
                                            }["HomeFx.useEffect.start"],
                                            ease: "none",
                                            scrollTrigger: {
                                                trigger: track.parentElement,
                                                start: "top 80%",
                                                end: "bottom 20%",
                                                scrub: 0.8,
                                                invalidateOnRefresh: true
                                            }
                                        });
                                    }
                                }["HomeFx.useEffect.start"]);
                                gsap.utils.toArray("[data-magnetic]").forEach({
                                    "HomeFx.useEffect.start": (el)=>{
                                        const x = gsap.quickTo(el, "x", {
                                            duration: 0.4,
                                            ease: "power3"
                                        });
                                        const y = gsap.quickTo(el, "y", {
                                            duration: 0.4,
                                            ease: "power3"
                                        });
                                        el.addEventListener("pointermove", {
                                            "HomeFx.useEffect.start": (e)=>{
                                                const r = el.getBoundingClientRect();
                                                x((e.clientX - (r.left + r.width / 2)) * 0.18);
                                                y((e.clientY - (r.top + r.height / 2)) * 0.28);
                                            }
                                        }["HomeFx.useEffect.start"]);
                                        el.addEventListener("pointerleave", {
                                            "HomeFx.useEffect.start": ()=>{
                                                x(0);
                                                y(0);
                                            }
                                        }["HomeFx.useEffect.start"]);
                                    }
                                }["HomeFx.useEffect.start"]);
                            }
                            // Cards lean towards the pointer with a little depth.
                            if (wide) {
                                gsap.utils.toArray(".reel-card, .fin-tile, .hub-row a, .hs-chip").forEach({
                                    "HomeFx.useEffect.start": (el)=>{
                                        const rx = gsap.quickTo(el, "rotationX", {
                                            duration: 0.5,
                                            ease: "power3"
                                        });
                                        const ry = gsap.quickTo(el, "rotationY", {
                                            duration: 0.5,
                                            ease: "power3"
                                        });
                                        gsap.set(el, {
                                            transformPerspective: 800
                                        });
                                        el.addEventListener("pointermove", {
                                            "HomeFx.useEffect.start": (e)=>{
                                                const r = el.getBoundingClientRect();
                                                ry(((e.clientX - r.left) / r.width - 0.5) * 8);
                                                rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
                                            }
                                        }["HomeFx.useEffect.start"]);
                                        el.addEventListener("pointerleave", {
                                            "HomeFx.useEffect.start": ()=>{
                                                rx(0);
                                                ry(0);
                                            }
                                        }["HomeFx.useEffect.start"]);
                                    }
                                }["HomeFx.useEffect.start"]);
                            }
                            // The hero eases back as the page is scrolled away from it.
                            gsap.to(".nh-copy", {
                                y: -50,
                                ease: "none",
                                scrollTrigger: {
                                    trigger: ".nh",
                                    start: "top top",
                                    end: "bottom top",
                                    scrub: true
                                }
                            });
                            gsap.to(".nh-media", {
                                y: -40,
                                ease: "none",
                                scrollTrigger: {
                                    trigger: ".nh",
                                    start: "top top",
                                    end: "bottom top",
                                    scrub: true
                                }
                            });
                        }
                    }["HomeFx.useEffect.start"], root);
                }
            }["HomeFx.useEffect.start"];
            const idle = window.requestIdleCallback ? window.requestIdleCallback(start, {
                timeout: 1500
            }) : setTimeout(start, 300);
            return ({
                "HomeFx.useEffect": ()=>{
                    cancelled = true;
                    (window.cancelIdleCallback || clearTimeout)(idle);
                    ctx?.revert();
                }
            })["HomeFx.useEffect"];
        }
    }["HomeFx.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: root,
        className: className,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/motion/HomeFx.js",
        lineNumber: 93,
        columnNumber: 10
    }, this);
}
_s(HomeFx, "/rr7G8WhLICCHRj4HQ5x5ovssB4=");
_c = HomeFx;
var _c;
__turbopack_context__.k.register(_c, "HomeFx");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/motion/SectionStack.js [app-client] (ecmascript)",((__turbopack_context__) => {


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
function SectionStack({ root = ".home", smallOnly = false, settle = false, round = false }) {
    _s();
    // bumped when a section is added or removed, so the stack never tracks one that has left the page
    const [version, setVersion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // phones and tablets (same query as app/fit.css): every section is exactly one screen
    const [small, setSmall] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SectionStack.useEffect": ()=>{
            const m = window.matchMedia("(max-width: 1279px), (pointer: coarse) and (max-width: 1366px)");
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
            if (!home) return;
            // wide screens of a `smallOnly` page keep ordinary scrolling, but with `round` every section after the first still opens with
            // rounded top corners lapping over the one above
            if (smallOnly && !small) return round ? roundSections(home) : undefined;
            const units = [
                ...home.children
            ].flatMap({
                "SectionStack.useEffect.units": (el)=>el.classList.contains("jn") || el.classList.contains("unit-group") ? [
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
            // `round` pages: a dark ground behind the stack so the rounded corners show, and a solid colour on any section that had none
            const painted = [];
            if (round) {
                painted.push([
                    home,
                    home.style.background
                ]);
                home.style.background = "#07101b";
                units.forEach({
                    "SectionStack.useEffect": (el)=>{
                        const cs = getComputedStyle(el);
                        if (cs.backgroundColor === "rgba(0, 0, 0, 0)" && cs.backgroundImage === "none") {
                            painted.push([
                                el,
                                el.style.background
                            ]);
                            el.style.background = "#fff";
                        }
                    }
                }["SectionStack.useEffect"]);
            }
            const shown = units.map({
                "SectionStack.useEffect.shown": ()=>0
            }["SectionStack.useEffect.shown"]); // eased progress, so the movement glides instead of stepping
            let tops = [];
            let head = 0;
            let frame = 0;
            // one snap point per section, so a swipe always comes to rest on a whole one
            const marks = small ? units.map({
                "SectionStack.useEffect": ()=>home.appendChild(Object.assign(document.createElement("i"), {
                        className: "snap-mark",
                        style: "top:0px"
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
                                if (settle) el.style.transition = "border-radius 4s cubic-bezier(.25, .1, .2, 1)";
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
            const stops = {
                "SectionStack.useEffect.stops": ()=>[
                        ...marks.map({
                            "SectionStack.useEffect.stops": (m)=>Math.round(m.getBoundingClientRect().top + window.scrollY - head)
                        }["SectionStack.useEffect.stops"]),
                        Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
                    ]
            }["SectionStack.useEffect.stops"];
            const nearest = {
                "SectionStack.useEffect.nearest": (list, y)=>list.reduce({
                        "SectionStack.useEffect.nearest": (best, v, i)=>Math.abs(v - y) < Math.abs(list[best] - y) ? i : best
                    }["SectionStack.useEffect.nearest"], 0)
            }["SectionStack.useEffect.nearest"];
            const settle = {
                "SectionStack.useEffect.settle": ()=>{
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
                }
            }["SectionStack.useEffect.settle"];
            const onSettle = {
                "SectionStack.useEffect.onSettle": ()=>{
                    clearTimeout(settleTimer);
                    settleTimer = setTimeout(settle, 160);
                }
            }["SectionStack.useEffect.onSettle"];
            const startRest = small ? setTimeout({
                "SectionStack.useEffect": ()=>{
                    rest = nearest(stops(), window.scrollY);
                }
            }["SectionStack.useEffect"], 400) : 0;
            if (small) window.addEventListener("scroll", onSettle, {
                passive: true
            });
            home.classList.add("is-stacked");
            measure();
            return ({
                "SectionStack.useEffect": ()=>{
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
                    painted.forEach({
                        "SectionStack.useEffect": ([el, bg])=>{
                            el.style.background = bg;
                        }
                    }["SectionStack.useEffect"]);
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
                                marginTop: "",
                                borderRadius: "",
                                transition: ""
                            })
                    }["SectionStack.useEffect"]);
                    units.forEach({
                        "SectionStack.useEffect": (el)=>el.removeAttribute("data-r")
                    }["SectionStack.useEffect"]);
                }
            })["SectionStack.useEffect"];
        }
    }["SectionStack.useEffect"], [
        version,
        small,
        root,
        smallOnly,
        settle,
        round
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
}),"[project]/src/components/motion/Sequence.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Sequence
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function Sequence({ name, count, ratio, fps = 12, from = 0, to = count - 1, className = "", label }) {
    _s();
    const cv = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Sequence.useEffect": ()=>{
            const canvas = cv.current;
            const ctx = canvas.getContext("2d");
            canvas.width = ratio >= 1 ? 620 : Math.round(620 * ratio);
            canvas.height = ratio >= 1 ? Math.round(620 / ratio) : 620;
            // Only the frames in [from, to] are ever fetched.
            const frames = [];
            for(let i = from; i <= to; i++){
                const img = new Image();
                img.src = `/media/seq/${name}-${String(i).padStart(2, "0")}.webp`;
                frames[i] = img;
            }
            const draw = {
                "Sequence.useEffect.draw": (i)=>{
                    const img = frames[i];
                    if (!img?.complete || !img.naturalWidth) return false;
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    return true;
                }
            }["Sequence.useEffect.draw"];
            const rest = Math.round((from + to) / 2);
            frames[rest].onload = ({
                "Sequence.useEffect": ()=>draw(rest)
            })["Sequence.useEffect"];
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            let raf = 0, visible = false, i = from, dir = 1, last = 0;
            const tick = {
                "Sequence.useEffect.tick": (now)=>{
                    raf = requestAnimationFrame(tick);
                    if (now - last < 1000 / fps) return;
                    last = now;
                    if (!draw(i)) return;
                    if (i + dir > to || i + dir < from) dir = -dir;
                    i += dir;
                }
            }["Sequence.useEffect.tick"];
            const io = new IntersectionObserver({
                "Sequence.useEffect": ([e])=>{
                    visible = e.isIntersecting;
                    cancelAnimationFrame(raf);
                    if (visible) raf = requestAnimationFrame(tick);
                }
            }["Sequence.useEffect"], {
                threshold: 0.1
            });
            io.observe(canvas);
            return ({
                "Sequence.useEffect": ()=>{
                    io.disconnect();
                    cancelAnimationFrame(raf);
                }
            })["Sequence.useEffect"];
        }
    }["Sequence.useEffect"], [
        name,
        count,
        ratio,
        fps,
        from,
        to
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: cv,
        className: className,
        role: label ? "img" : undefined,
        "aria-label": label,
        "aria-hidden": label ? undefined : true
    }, void 0, false, {
        fileName: "[project]/src/components/motion/Sequence.js",
        lineNumber: 49,
        columnNumber: 10
    }, this);
}
_s(Sequence, "BIDvNrV25HUTKhdLl1vGb+CNX+o=");
_c = Sequence;
var _c;
__turbopack_context__.k.register(_c, "Sequence");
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
}),"[project]/src/lib/geo.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "COAST",
    ()=>COAST,
    "H",
    ()=>H,
    "HUB",
    ()=>HUB,
    "HUB_XY",
    ()=>HUB_XY,
    "W",
    ()=>W,
    "boundsOf",
    ()=>boundsOf,
    "clusteredSlugs",
    ()=>clusteredSlugs,
    "clusters",
    ()=>clusters,
    "coastLine",
    ()=>coastLine,
    "miles",
    ()=>miles,
    "proj",
    ()=>proj,
    "regionIds",
    ()=>regionIds,
    "seaPath",
    ()=>seaPath,
    "zones",
    ()=>zones
]);
// Geometry for the coverage explorer. Everything is drawn from the approximate coordinates in areas.js,
// so the map is illustrative: coverage is decided by driving time, never by what is drawn here.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/areas.js [app-client] (ecmascript)");
;
const LNG0 = -3.68, LNG1 = -2.4, LAT0 = 51.06, LAT1 = 50.5, KX = 0.633;
const SCALE = 1000 / ((LNG1 - LNG0) * KX);
const W = 1000;
const H = Math.round((LAT0 - LAT1) * SCALE);
const proj = (p)=>[
        (p.lng - LNG0) * KX * SCALE,
        (LAT0 - p.lat) * SCALE
    ];
const miles = (a, b)=>{
    const R = 3958.8, rad = (d)=>d * Math.PI / 180;
    const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
};
const HUB = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].find(_c = (p)=>p.slug === "axminster");
_c1 = HUB;
const HUB_XY = proj(HUB);
_c2 = HUB_XY;
const COAST = [
    [
        -3.68,
        50.47
    ],
    [
        -3.56,
        50.52
    ],
    [
        -3.47,
        50.57
    ],
    [
        -3.43,
        50.605
    ],
    [
        -3.41,
        50.615
    ],
    [
        -3.32,
        50.628
    ],
    [
        -3.24,
        50.675
    ],
    [
        -3.14,
        50.688
    ],
    [
        -3.07,
        50.702
    ],
    [
        -2.99,
        50.71
    ],
    [
        -2.93,
        50.722
    ],
    [
        -2.84,
        50.722
    ],
    [
        -2.76,
        50.71
    ],
    [
        -2.64,
        50.68
    ],
    [
        -2.52,
        50.635
    ],
    [
        -2.45,
        50.61
    ],
    [
        -2.4,
        50.6
    ]
];
const fmt = (pts)=>pts.map(([x, y])=>`${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
const inner = COAST.map(([lng, lat])=>proj({
        lng,
        lat
    }));
const coastPts = [
    [
        -700,
        inner[0][1] + 150
    ],
    ...inner,
    [
        W + 700,
        inner[inner.length - 1][1] - 10
    ]
];
const coastLine = `M${fmt(coastPts)}`;
const seaPath = `${coastLine}L${W + 700} ${H + 700}L-700 ${H + 700}Z`;
function hull(input) {
    const pts = [
        ...input
    ].sort((a, b)=>a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b)=>(a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const build = (list)=>{
        const out = [];
        for (const p of list){
            while(out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= 0)out.pop();
            out.push(p);
        }
        out.pop();
        return out;
    };
    return build(pts).concat(build([
        ...pts
    ].reverse()));
}
const regionIds = [
    "east-devon",
    "west-dorset",
    "south-somerset",
    "exeter"
];
// Closed Catmull-Rom curve through the points: a smooth, rounded outline instead of a jagged polygon.
function smooth(pts) {
    const n = pts.length;
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for(let i = 0; i < n; i++){
        const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
        const c1 = [
            p1[0] + (p2[0] - p0[0]) / 6,
            p1[1] + (p2[1] - p0[1]) / 6
        ], c2 = [
            p2[0] - (p3[0] - p1[0]) / 6,
            p2[1] - (p3[1] - p1[1]) / 6
        ];
        d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d + "Z";
}
const zones = Object.fromEntries(regionIds.map((id)=>{
    const pts = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].filter((p)=>p.region === id).map(proj);
    const pad = id === "exeter" ? 34 : 58;
    const padded = pts.flatMap(([x, y])=>Array.from({
            length: 10
        }, (_, i)=>[
                x + Math.cos(i * Math.PI / 5) * pad,
                y + Math.sin(i * Math.PI / 5) * pad
            ]));
    let h = hull(padded);
    // Chaikin corner-cutting: each pass rounds every corner, so the outline ends up smooth and organic.
    for(let k = 0; k < 4; k++)h = h.flatMap((pt, i)=>{
        const q = h[(i + 1) % h.length];
        return [
            [
                pt[0] * 0.75 + q[0] * 0.25,
                pt[1] * 0.75 + q[1] * 0.25
            ],
            [
                pt[0] * 0.25 + q[0] * 0.75,
                pt[1] * 0.25 + q[1] * 0.75
            ]
        ];
    });
    const step = Math.max(1, Math.floor(h.length / 40));
    h = h.filter((_, i)=>i % step === 0);
    const cx = pts.reduce((a, p)=>a + p[0], 0) / pts.length, cy = pts.reduce((a, p)=>a + p[1], 0) / pts.length;
    return [
        id,
        {
            d: smooth(h),
            cx,
            cy
        }
    ];
}));
function boundsOf(list) {
    const pts = list.map(proj);
    return {
        x0: Math.min(...pts.map((p)=>p[0])),
        x1: Math.max(...pts.map((p)=>p[0])),
        y0: Math.min(...pts.map((p)=>p[1])),
        y1: Math.max(...pts.map((p)=>p[1]))
    };
}
const clusters = Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["towns"]).map((slug)=>{
    const villages = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["villagesNear"])(slug);
    if (villages.length < 3) return null;
    const hub = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].find((p)=>p.slug === slug);
    const pts = villages.map(proj);
    return {
        hub,
        villages,
        cx: pts.reduce((s, p)=>s + p[0], 0) / pts.length,
        cy: pts.reduce((s, p)=>s + p[1], 0) / pts.length
    };
}).filter(Boolean);
const clusteredSlugs = new Set(clusters.flatMap((c)=>c.villages.map((v)=>v.slug)));
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "HUB$places.find");
__turbopack_context__.k.register(_c1, "HUB");
__turbopack_context__.k.register(_c2, "HUB_XY");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_037cuw0yz8nk5._.js.map