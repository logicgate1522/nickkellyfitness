module.exports=[(()=>{"use strict";return["[project]/src/components/CoverageMap.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CoverageMap,
    "regionCounts",
    ()=>regionCounts,
    "regionLabels",
    ()=>regionLabels
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/areas.js [app-ssr] (ecmascript)");
"use client";
;
;
;
// All 74 places drawn as one connected network: villages join their nearest town, towns join Axminster.
const hub = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].find((p)=>p.slug === "axminster");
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
const regionCounts = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].reduce((m, p)=>({
        ...m,
        [p.region]: (m[p.region] || 0) + 1
    }), {});
function CoverageMap({ active, onActive, selected, onSelect, region = "all", compact = false, className = "" }) {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const io = new IntersectionObserver(([e])=>e.isIntersecting && (setOn(true), io.disconnect()), {
            threshold: 0.25
        });
        io.observe(ref.current);
        return ()=>io.disconnect();
    }, []);
    const nodes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].map((p)=>({
                ...p,
                xy: proj(p),
                town: !!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["towns"][p.slug],
                main: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["towns"][p.slug]?.tier === 1 || p.slug === "axminster"
            })), []);
    const [hx, hy] = proj(hub);
    const edges = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>nodes.filter((n)=>n.slug !== "axminster").map((n)=>{
            const to = n.town ? hub : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hubFor"])(n);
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
        }), [
        nodes
    ]);
    const cur = nodes.find((n)=>n.slug === (active || selected));
    const dim = (n)=>region !== "all" && n.region !== region && n.slug !== "axminster";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: `mp${compact ? " mp-compact" : ""} ${className}`,
        "data-on": on,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: `0 0 1000 ${H}`,
                role: "group",
                "aria-label": "Map of the 74 towns and villages Nick covers, all connected to Axminster",
                preserveAspectRatio: "xMidYMid meet",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("radialGradient", {
                            id: "mp-glow",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                    offset: "0",
                                    stopColor: "#008cff",
                                    stopOpacity: ".55"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CoverageMap.js",
                                    lineNumber: 43,
                                    columnNumber: 44
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        className: "mp-ring",
                        cx: hx,
                        cy: hy,
                        r: "430"
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageMap.js",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        className: "mp-ring mp-ring-in",
                        cx: hx,
                        cy: hy,
                        r: "215"
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageMap.js",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                        className: "mp-ring-label",
                        x: hx,
                        y: hy - 436,
                        children: "about 45 minutes"
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageMap.js",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        className: "mp-edges",
                        children: edges.map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
                        ].includes(e.id)).map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            className: "mp-pulse",
                            r: "4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("animateMotion", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        className: "mp-nodes",
                        children: nodes.map((n)=>{
                            const isCur = cur?.slug === n.slug;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        className: "mp-hit",
                                        r: "16"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageMap.js",
                                        lineNumber: 62,
                                        columnNumber: 17
                                    }, this),
                                    n.slug === "axminster" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        className: "mp-home",
                                        r: "20"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageMap.js",
                                        lineNumber: 63,
                                        columnNumber: 44
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        className: "mp-dot",
                                        r: n.slug === "axminster" ? 11 : n.town ? 7 : 4.5
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageMap.js",
                                        lineNumber: 64,
                                        columnNumber: 17
                                    }, this),
                                    (n.main || isCur) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mp-readout",
                "aria-live": "polite",
                children: cur ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            children: cur.name
                        }, void 0, false, {
                            fileName: "[project]/src/components/CoverageMap.js",
                            lineNumber: 72,
                            columnNumber: 18
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
}),"[project]/src/components/Enquiry.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CloseOnNavigate",
    ()=>CloseOnNavigate,
    "EnquireButton",
    ()=>EnquireButton,
    "EnquiryProvider",
    ()=>EnquiryProvider,
    "useEnquire",
    ()=>useEnquire
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Wizard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Wizard.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
const EnquiryContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(()=>{});
const useEnquire = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(EnquiryContext);
function EnquiryProvider({ children }) {
    const dialog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [preset, setPreset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [session, setSession] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const open = (next)=>{
        // Answers are kept when the dialog is reopened from the same context.
        if (JSON.stringify(next) !== JSON.stringify(preset)) {
            setPreset(next);
            setSession((s)=>s + 1);
        }
        dialog.current.showModal();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(EnquiryContext.Provider, {
        value: open,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
                ref: dialog,
                className: "enquiry-dialog",
                "aria-label": "Enquiry",
                onClick: (e)=>e.target === dialog.current && dialog.current.close(),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "enquiry-dialog-inner",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "dialog-close",
                            onClick: ()=>dialog.current.close(),
                            "aria-label": "Close enquiry",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                name: "close"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Enquiry.js",
                                lineNumber: 36,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/Enquiry.js",
                            lineNumber: 35,
                            columnNumber: 11
                        }, this),
                        preset && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Wizard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            ...preset,
                            layout: "dialog",
                            autoFocus: true,
                            onNavigate: ()=>dialog.current.close()
                        }, session, false, {
                            fileName: "[project]/src/components/Enquiry.js",
                            lineNumber: 38,
                            columnNumber: 22
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Enquiry.js",
                    lineNumber: 34,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/Enquiry.js",
                lineNumber: 28,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Enquiry.js",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
function EnquireButton({ children, className = "btn btn-primary", train, goal, town, service, feeling, onClick, ...rest }) {
    const open = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(EnquiryContext);
    const query = new URLSearchParams(Object.entries({
        train,
        goal,
        town,
        service
    }).filter(([, v])=>v)).toString();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        href: query ? `/book?${query}` : "/book",
        className: className,
        ...rest,
        onClick: (e)=>{
            onClick?.();
            if (e.metaKey || e.ctrlKey || e.shiftKey || window.location.pathname === "/book") return;
            e.preventDefault();
            open({
                train,
                goal,
                town,
                service,
                feeling
            });
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/Enquiry.js",
        lineNumber: 50,
        columnNumber: 5
    }, this);
}
function CloseOnNavigate() {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        document.querySelectorAll("dialog[open]").forEach((d)=>d.close());
    }, [
        pathname
    ]);
    return null;
}
}),"[project]/src/components/FontSwitch.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FontSwitch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$accents$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/accents.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/site.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const fonts = [
    [
        "manrope",
        "Manrope",
        "Sharper, more premium"
    ],
    [
        "poppins",
        "Poppins",
        "Cleaner, more friendly"
    ]
];
function watch(attr) {
    return (cb)=>{
        const mo = new MutationObserver(cb);
        mo.observe(document.documentElement, {
            attributes: true,
            attributeFilter: [
                attr
            ]
        });
        return ()=>mo.disconnect();
    };
}
const subscribeFont = watch("data-font");
const subscribeAccent = watch("data-accent");
// Cross-fades between the two states where the browser supports it.
function change(attr, key, next) {
    const run = ()=>{
        document.documentElement.dataset[attr] = next;
    };
    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(run);
    else run();
    try {
        localStorage.setItem(key, next);
    } catch  {}
}
function FontToggle({ current, onPick, compact }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fs-toggle",
        role: "group",
        "aria-label": "Typeface",
        children: fonts.map(([id, name])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "data-f": id,
                "aria-pressed": current === id,
                onClick: ()=>onPick(id),
                children: compact ? name : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        name,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                            className: "fs-aa",
                            "aria-hidden": "true",
                            children: "Aa"
                        }, void 0, false, {
                            fileName: "[project]/src/components/FontSwitch.js",
                            lineNumber: 34,
                            columnNumber: 37
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/FontSwitch.js",
                    lineNumber: 34,
                    columnNumber: 29
                }, this)
            }, id, false, {
                fileName: "[project]/src/components/FontSwitch.js",
                lineNumber: 33,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/FontSwitch.js",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
function AccentToggle({ current, onPick }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "ac-toggle",
        role: "group",
        "aria-label": "Accent colour",
        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$accents$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["accents"].map((a)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "data-a": a.id,
                "aria-pressed": current === a.id,
                "aria-label": `${a.name}: ${a.note}`,
                title: `${a.name}: ${a.note}`,
                onClick: ()=>onPick(a.id),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        style: {
                            background: a.dot
                        },
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/FontSwitch.js",
                        lineNumber: 46,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: a.name
                    }, void 0, false, {
                        fileName: "[project]/src/components/FontSwitch.js",
                        lineNumber: 47,
                        columnNumber: 11
                    }, this)
                ]
            }, a.id, true, {
                fileName: "[project]/src/components/FontSwitch.js",
                lineNumber: 45,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/FontSwitch.js",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
function FontSwitch() {
    const font = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeFont, ()=>document.documentElement.dataset.font || "manrope", ()=>"manrope");
    const accent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeAccent, ()=>document.documentElement.dataset.accent || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$accents$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaultAccent"], ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$accents$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaultAccent"]);
    const [floating, setFloating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const root = document.documentElement;
        const barH = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].fontCompare && window.innerWidth >= 640 ? 44 : 0;
        const onScroll = ()=>{
            root.style.setProperty("--bar-top", `${Math.max(0, barH - window.scrollY)}px`);
            setFloating(window.scrollY > barH + 40);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, {
            passive: true
        });
        return ()=>window.removeEventListener("scroll", onScroll);
    }, []);
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].fontCompare) return null;
    const pickFont = (id)=>change("font", "nk-font", id);
    const pickAccent = (id)=>change("accent", "nk-accent", id);
    const otherFont = font === "manrope" ? "poppins" : "manrope";
    const idx = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$accents$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["accents"].findIndex((a)=>a.id === accent);
    const cur = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$accents$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["accents"][idx] ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$accents$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["accents"][0];
    const next = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$accents$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["accents"][(idx + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$accents$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["accents"].length];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "font-bar",
                "aria-label": "Design options",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "wrap font-bar-inner",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: "Compare"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/FontSwitch.js",
                                    lineNumber: 84,
                                    columnNumber: 14
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        " · ",
                                        fonts.find(([id])=>id === font)[2],
                                        " · ",
                                        cur.note.toLowerCase()
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/FontSwitch.js",
                                    lineNumber: 84,
                                    columnNumber: 38
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/FontSwitch.js",
                            lineNumber: 84,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "fb-groups",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "fb-g",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "fb-l",
                                            children: "Type"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/FontSwitch.js",
                                            lineNumber: 86,
                                            columnNumber: 35
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FontToggle, {
                                            current: font,
                                            onPick: pickFont
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/FontSwitch.js",
                                            lineNumber: 86,
                                            columnNumber: 69
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/FontSwitch.js",
                                    lineNumber: 86,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "fb-g",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "fb-l",
                                            children: "Accent"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/FontSwitch.js",
                                            lineNumber: 87,
                                            columnNumber: 35
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AccentToggle, {
                                            current: accent,
                                            onPick: pickAccent
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/FontSwitch.js",
                                            lineNumber: 87,
                                            columnNumber: 71
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/FontSwitch.js",
                                    lineNumber: 87,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/FontSwitch.js",
                            lineNumber: 85,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/FontSwitch.js",
                    lineNumber: 83,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/FontSwitch.js",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "font-float",
                "data-show": floating,
                tabIndex: floating ? 0 : -1,
                onClick: ()=>pickFont(otherFont),
                "aria-label": `Switch typeface to ${otherFont}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "fs-aa",
                        "aria-hidden": "true",
                        children: "Aa"
                    }, void 0, false, {
                        fileName: "[project]/src/components/FontSwitch.js",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            font === "manrope" ? "Manrope" : "Poppins",
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: [
                                    "→ try ",
                                    otherFont === "manrope" ? "Manrope" : "Poppins"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/FontSwitch.js",
                                lineNumber: 93,
                                columnNumber: 60
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/FontSwitch.js",
                        lineNumber: 93,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/FontSwitch.js",
                lineNumber: 91,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "font-float accent-float",
                "data-show": floating,
                tabIndex: floating ? 0 : -1,
                onClick: ()=>pickAccent(next.id),
                "aria-label": `Switch accent colour to ${next.name}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        className: "af-dot",
                        style: {
                            background: cur.dot
                        },
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/FontSwitch.js",
                        lineNumber: 96,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            cur.name,
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: [
                                    "→ try ",
                                    next.name
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/FontSwitch.js",
                                lineNumber: 97,
                                columnNumber: 26
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/FontSwitch.js",
                        lineNumber: 97,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/FontSwitch.js",
                lineNumber: 95,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/FontSwitch.js",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/Header.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/site.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Logo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Logo.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
const nav = [
    {
        href: "/",
        label: "Home"
    },
    {
        href: "/private-personal-training",
        label: "Coaching",
        items: [
            [
                "/private-personal-training",
                "Private personal training"
            ],
            [
                "/online-personal-training",
                "Online coaching"
            ],
            [
                "/coaching-programmes",
                "Coaching programmes"
            ]
        ]
    },
    {
        href: "/areas",
        label: "Areas Covered",
        items: [
            [
                "/areas",
                "All areas"
            ],
            [
                "/areas/axminster",
                "Axminster"
            ],
            [
                "/areas/honiton",
                "Honiton"
            ],
            [
                "/areas/lyme-regis",
                "Lyme Regis"
            ],
            [
                "/areas/sidmouth",
                "Sidmouth"
            ]
        ]
    },
    {
        href: "/about-nick",
        label: "About Nick"
    },
    {
        href: "/client-stories",
        label: "Stories"
    },
    {
        href: "/blog",
        label: "Resources"
    }
];
const isActive = (pathname, item)=>item.href === "/" ? pathname === "/" : (item.items?.map(([href])=>href) ?? [
        item.href
    ]).some((href)=>pathname.startsWith(href));
function DesktopLinks({ pathname = "" }) {
    const blur = ()=>document.activeElement?.blur();
    return nav.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "nav-item",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    href: item.href,
                    onClick: blur,
                    "aria-current": isActive(pathname, item) ? "page" : undefined,
                    children: [
                        item.label,
                        item.items && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            name: "chevron",
                            size: 14
                        }, void 0, false, {
                            fileName: "[project]/src/components/Header.js",
                            lineNumber: 28,
                            columnNumber: 24
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Header.js",
                    lineNumber: 26,
                    columnNumber: 7
                }, this),
                item.items && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "nav-drop",
                    children: item.items.map(([href, label])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: href,
                                onClick: blur,
                                children: label
                            }, void 0, false, {
                                fileName: "[project]/src/components/Header.js",
                                lineNumber: 32,
                                columnNumber: 61
                            }, this)
                        }, href, false, {
                            fileName: "[project]/src/components/Header.js",
                            lineNumber: 32,
                            columnNumber: 46
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/Header.js",
                    lineNumber: 31,
                    columnNumber: 9
                }, this)
            ]
        }, item.label, true, {
            fileName: "[project]/src/components/Header.js",
            lineNumber: 25,
            columnNumber: 5
        }, this));
}
function MobileLinks({ pathname = "", onClick }) {
    return nav.map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
            href: item.href,
            onClick: onClick,
            style: {
                "--i": i
            },
            "aria-current": isActive(pathname, item) ? "page" : undefined,
            children: item.label
        }, item.label, false, {
            fileName: "[project]/src/components/Header.js",
            lineNumber: 41,
            columnNumber: 5
        }, this));
}
function ActiveDesktop() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DesktopLinks, {
        pathname: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])()
    }, void 0, false, {
        fileName: "[project]/src/components/Header.js",
        lineNumber: 48,
        columnNumber: 10
    }, this);
}
function ActiveMobile(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MobileLinks, {
        pathname: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])(),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/Header.js",
        lineNumber: 52,
        columnNumber: 10
    }, this);
}
function Header() {
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [scrolled, setScrolled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const close = ()=>setOpen(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onScroll = ()=>setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll, {
            passive: true
        });
        return ()=>window.removeEventListener("scroll", onScroll);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!open) return;
        document.body.style.overflow = "hidden";
        const onKey = (e)=>e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return ()=>{
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [
        open
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "header",
        "data-scrolled": scrolled,
        "data-open": open,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "wrap header-inner",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        "aria-label": `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].name} home`,
                        onClick: close,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Logo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/src/components/Header.js",
                            lineNumber: 81,
                            columnNumber: 73
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/Header.js",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "nav-desktop",
                        "aria-label": "Main",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Suspense"], {
                            fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DesktopLinks, {}, void 0, false, {
                                fileName: "[project]/src/components/Header.js",
                                lineNumber: 83,
                                columnNumber: 31
                            }, this),
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ActiveDesktop, {}, void 0, false, {
                                fileName: "[project]/src/components/Header.js",
                                lineNumber: 83,
                                columnNumber: 49
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/Header.js",
                            lineNumber: 83,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/Header.js",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "header-actions",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                className: "header-wa",
                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["waLink"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["waMessages"].default),
                                target: "_blank",
                                rel: "noopener noreferrer",
                                "aria-label": "Chat with Nick on WhatsApp",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "chat",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.js",
                                        lineNumber: 86,
                                        columnNumber: 152
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "WhatsApp"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.js",
                                        lineNumber: 86,
                                        columnNumber: 182
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Header.js",
                                lineNumber: 86,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                className: "btn btn-primary btn-sm header-cta",
                                children: [
                                    "Book a Consultation ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.js",
                                        lineNumber: 87,
                                        columnNumber: 92
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Header.js",
                                lineNumber: 87,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "burger",
                                "aria-expanded": open,
                                "aria-controls": "mobile-menu",
                                "aria-label": open ? "Close menu" : "Open menu",
                                onClick: ()=>setOpen(!open),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                        fileName: "[project]/src/components/Header.js",
                                        lineNumber: 89,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                        fileName: "[project]/src/components/Header.js",
                                        lineNumber: 89,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Header.js",
                                lineNumber: 88,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Header.js",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Header.js",
                lineNumber: 80,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "mobile-menu",
                className: "mobile-menu",
                inert: !open,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Mobile",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Suspense"], {
                                fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MobileLinks, {
                                    onClick: close
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.js",
                                    lineNumber: 95,
                                    columnNumber: 31
                                }, this),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ActiveMobile, {
                                    onClick: close
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.js",
                                    lineNumber: 95,
                                    columnNumber: 64
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/Header.js",
                                lineNumber: 95,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mobile-minor",
                                children: [
                                    [
                                        "/private-personal-training",
                                        "Private training"
                                    ],
                                    [
                                        "/online-personal-training",
                                        "Online coaching"
                                    ],
                                    [
                                        "/coaching-programmes",
                                        "Programmes"
                                    ],
                                    [
                                        "/faqs",
                                        "FAQs"
                                    ],
                                    [
                                        "/contact",
                                        "Contact"
                                    ]
                                ].map(([href, label])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: href,
                                        onClick: close,
                                        children: label
                                    }, href, false, {
                                        fileName: "[project]/src/components/Header.js",
                                        lineNumber: 98,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/Header.js",
                                lineNumber: 96,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Header.js",
                        lineNumber: 94,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EnquireButton"], {
                        className: "btn btn-primary btn-block",
                        onClick: close,
                        children: "Book a free consultation"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Header.js",
                        lineNumber: 102,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Header.js",
                lineNumber: 93,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Header.js",
        lineNumber: 79,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/Icon.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Icon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
const paths = {
    arrow: "M5 12h14M13 6l6 6-6 6",
    back: "M19 12H5M11 6l-6 6 6 6",
    check: "M5 13l4 4L19 7",
    close: "M6 6l12 12M18 6L6 18",
    phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
    chat: "M7.9 20A9 9 0 1 0 4 16.1L2 22z",
    home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
    screen: "M3 4h18v12H3zM8 20h8M12 16v4",
    pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    people: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 3.5a4 4 0 0 1 0 7.5M18 14.5a6 6 0 0 1 4 5.5v1",
    lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
    calendar: "M4 5h16v16H4zM4 10h16M8 3v4M16 3v4",
    plus: "M12 5v14M5 12h14",
    chevron: "M6 9l6 6 6-6",
    trophy: "M8 4h8v6a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 14v4M8 21h8M10 18h4v3h-4z",
    globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18",
    dumbbell: "M2 10v4M5 7v10h3V7zM16 7v10h3V7zM22 10v4M8 12h8",
    leaf: "M5 19C4 9 11 4 20 4c0 10-6 16-15 15zM4 21l9-10",
    layers: "M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5",
    play: "M8 5v14l11-7z",
    star: "M12 3l2.7 5.6 6.1.8-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1L3.2 9.4l6.1-.8z",
    book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M9 7h6",
    bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
    heart: "M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z",
    mind: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
    volume: "M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13",
    "volume-off": "M11 5L6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6",
    pause: "M8 5v14M16 5v14",
    x: "M6 6l12 12M18 6L6 18",
    bars: "M4 20v-6h3v6zM10.5 20V9h3v11zM17 20V4h3v16z"
};
function Icon({ name, size = 20, className = "" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: `icon ${className}`,
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: paths[name]
        }, void 0, false, {
            fileName: "[project]/src/components/Icon.js",
            lineNumber: 37,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Icon.js",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/Logo.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Mark",
    ()=>Mark,
    "default",
    ()=>Logo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function Mark({ size = 44 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size * 1.3,
        height: size,
        viewBox: "0 0 130 100",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                fill: "#0b1b33",
                d: "M4 14h20l30 42V14h18v72H53L22 43v43H4z"
            }, void 0, false, {
                fileName: "[project]/src/components/Logo.js",
                lineNumber: 4,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                fill: "#008cff",
                d: "M78 14h18v30l19-30h22L111 52l27 34h-23L96 60v26H78z"
            }, void 0, false, {
                fileName: "[project]/src/components/Logo.js",
                lineNumber: 5,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Logo.js",
        lineNumber: 3,
        columnNumber: 5
    }, this);
}
function Logo() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "logo",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Mark, {}, void 0, false, {
                fileName: "[project]/src/components/Logo.js",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "logo-text",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: "NICK KELLY"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Logo.js",
                        lineNumber: 15,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        children: "FITNESS"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Logo.js",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Logo.js",
                lineNumber: 14,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Logo.js",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/MobileBar.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>MobileBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/site.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function MobileBar() {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    if (pathname === "/book") return null;
    const online = pathname.startsWith("/online");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "mobile-bar",
        "aria-label": "Contact Nick",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EnquireButton"], {
                className: "btn btn-call",
                train: online ? "online" : undefined,
                children: "Book free consultation"
            }, void 0, false, {
                fileName: "[project]/src/components/MobileBar.js",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                className: "btn btn-ghost",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].phoneHref,
                "aria-label": `Call ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].phoneDisplay}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        name: "phone",
                        size: 18
                    }, void 0, false, {
                        fileName: "[project]/src/components/MobileBar.js",
                        lineNumber: 14,
                        columnNumber: 99
                    }, this),
                    " Call"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/MobileBar.js",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                className: "btn btn-ghost",
                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["waLink"])(online ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["waMessages"].online : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["waMessages"].private),
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": "WhatsApp Nick",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    name: "chat",
                    size: 18
                }, void 0, false, {
                    fileName: "[project]/src/components/MobileBar.js",
                    lineNumber: 15,
                    columnNumber: 168
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/MobileBar.js",
                lineNumber: 15,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/MobileBar.js",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/Reveal.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Reveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function Reveal({ as: Tag = "div", delay = 0, variant = "up", style, children, ...rest }) {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = ref.current;
        if (!el || el.dataset.shown) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
        el.dataset.reveal = variant;
        const io = new IntersectionObserver(([entry])=>{
            if (!entry.isIntersecting) return;
            el.dataset.shown = "true";
            io.disconnect();
        }, {
            rootMargin: "0px 0px -8% 0px"
        });
        io.observe(el);
        return ()=>io.disconnect();
    }, [
        variant
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
        ref: ref,
        style: {
            ...style,
            "--delay": `${delay}ms`
        },
        ...rest,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/Reveal.js",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ScrollProgress.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ScrollProgress
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function ScrollProgress() {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let raf = 0;
        const update = ()=>{
            raf = 0;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            ref.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
        };
        const onScroll = ()=>{
            if (!raf) raf = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", onScroll, {
            passive: true
        });
        window.addEventListener("resize", onScroll);
        return ()=>{
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            cancelAnimationFrame(raf);
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "scroll-progress",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            ref: ref
        }, void 0, false, {
            fileName: "[project]/src/components/ScrollProgress.js",
            lineNumber: 20,
            columnNumber: 62
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ScrollProgress.js",
        lineNumber: 20,
        columnNumber: 10
    }, this);
}
}),"[project]/src/components/Wizard.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Wizard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/areas.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/leads.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/site.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/studio.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/CoverageMap.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
const label = (list, id, key = "label")=>list.find((x)=>(Array.isArray(x) ? x[0] : x.id) === id)?.[Array.isArray(list[0]) ? 1 : key] ?? "";
function Wizard({ train = "", goal = "", town = "", service = "", feeling = "", heading = "h2", onNavigate, autoFocus = false, layout = "page" }) {
    const Heading = heading;
    const uid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])();
    const top = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const moved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const presetService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serviceFromHints"])({
        train,
        service
    });
    const [a, setA] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        service: presetService,
        feeling,
        barriers: [],
        town,
        times: [],
        start: "",
        programme: /awaken/i.test(service) ? "awaken" : /build/i.test(service) ? "build" : /transform/i.test(service) ? "transform" : "",
        name: "",
        method: "WhatsApp",
        contact: "",
        callVia: "Phone call"
    });
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(presetService ? 1 : 0);
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("idle");
    const [result, setResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const set = (patch)=>{
        setA((x)=>({
                ...x,
                ...patch
            }));
        setErrors({});
    };
    const svc = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serviceOptions"].find((s)=>s.id === a.service);
    const local = svc?.train === "home" || svc?.train === "unsure" || !svc;
    const flow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>local ? [
            "service",
            "about",
            "where",
            "when",
            "you"
        ] : [
            "service",
            "about",
            "when",
            "you"
        ], [
        local
    ]);
    const cur = flow[Math.min(step, flow.length - 1)];
    const go = (n)=>{
        moved.current = true;
        setStep(Math.max(0, Math.min(flow.length - 1, n)));
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["track"])("studio_step", {
            step: flow[n]
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (moved.current || autoFocus) top.current?.focus({
            preventScroll: !moved.current
        });
    }, [
        step,
        status,
        autoFocus
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["track"])("studio_open", {
            preset: presetService || "none"
        });
    }, [
        presetService
    ]);
    const coverage = local && a.town ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["checkCoverage"])(a.town) : {
        status: "empty"
    };
    const trainVal = svc?.train || "unsure";
    const timesText = a.times.length ? a.times.map((t)=>t.replace("-", " ")).join(", ") : "";
    const toggleTime = (key)=>set({
            times: a.times.includes(key) ? a.times.filter((k)=>k !== key) : [
                ...a.times,
                key
            ]
        });
    const quick = (pick)=>set({
            times: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["days"].flatMap((d)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["slots"].map(([s])=>`${d}-${s}`)).filter(pick)
        });
    const message = [
        `Hi Nick, I'm ${a.name.trim() || "interested in coaching"}.`,
        svc && `I'd like: ${svc.title}`,
        a.feeling && `Where I am: ${label(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["feelings"], a.feeling)}`,
        a.barriers.length && `Held me back: ${a.barriers.map((b)=>label(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["barriers"], b)).join(", ")}`,
        local && a.town && `Location: ${a.town}`,
        timesText && `Times that suit: ${timesText}`,
        a.start && `Starting: ${label(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["starts"], a.start)}`,
        a.programme && `Programme interest: ${label(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["programmeOptions"], a.programme)}`,
        a.contact && `Reach me by ${a.method}: ${a.contact}`
    ].filter(Boolean).join("\n");
    async function submit(e) {
        e.preventDefault();
        const err = {};
        if (!a.name.trim()) err.name = "Please add your first name.";
        if (a.method === "Email" ? !/^\S+@\S+\.\S{2,}$/.test(a.contact.trim()) : !/^\+?[\d\s()-]{10,17}$/.test(a.contact.trim())) err.contact = a.method === "Email" ? "Please enter a valid email address." : "Please enter a phone number, for example 07700 123456.";
        setErrors(err);
        if (Object.keys(err).length) {
            document.getElementById(`${uid}-${err.name ? "name" : "contact"}`)?.focus();
            return;
        }
        if (new FormData(e.currentTarget).get("company")) return;
        setStatus("sending");
        const q = new URLSearchParams(window.location.search);
        try {
            const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["submitLead"])({
                name: a.name,
                contact: a.contact,
                method: a.method,
                train: trainVal,
                town: a.town,
                coverage: coverage.status,
                goal: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["feelings"].find((f)=>f.id === a.feeling)?.goal || goal,
                sentiment: label(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["feelings"], a.feeling),
                barrier: a.barriers.map((b)=>label(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["barriers"], b)).join(", "),
                service: svc?.title || service,
                times: timesText,
                start: label(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["starts"], a.start),
                programme: label(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["programmeOptions"], a.programme),
                callVia: a.callVia,
                sourcePage: window.location.pathname,
                referrer: document.referrer,
                campaign: Object.fromEntries([
                    ...q
                ].filter(([k])=>k.startsWith("utm_")))
            });
            moved.current = true;
            setResult(res);
            setStatus("done");
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["track"])("generate_lead", {
                service: a.service,
                train: trainVal,
                feeling: a.feeling,
                times: a.times.length
            });
        } catch  {
            setStatus("error");
        }
    }
    const summary = [
        [
            "Training",
            svc?.title
        ],
        [
            "Where",
            local ? a.town : "Online"
        ],
        [
            "Feeling",
            a.feeling && label(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["feelings"], a.feeling)
        ],
        [
            "Times",
            a.times.length ? `${a.times.length} slot${a.times.length > 1 ? "s" : ""} chosen` : ""
        ],
        [
            "Starting",
            a.start && label(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["starts"], a.start)
        ]
    ];
    if (status === "done") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `sd sd-${layout} sd-done`,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sd-main",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "done-badge",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            name: "check",
                            size: 32
                        }, void 0, false, {
                            fileName: "[project]/src/components/Wizard.js",
                            lineNumber: 87,
                            columnNumber: 40
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 87,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Heading, {
                        ref: top,
                        tabIndex: -1,
                        className: "sd-q",
                        children: result.delivered ? `Thank you, ${a.name}.` : `Nearly there, ${a.name}.`
                    }, void 0, false, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 88,
                        columnNumber: 11
                    }, this),
                    a.feeling && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sd-mirror",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mirror"][a.feeling]
                    }, void 0, false, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 89,
                        columnNumber: 25
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                        className: "sd-next",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "1"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 91,
                                        columnNumber: 17
                                    }, this),
                                    " Nick reads your request personally."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 91,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "2"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 92,
                                        columnNumber: 17
                                    }, this),
                                    " He gets in touch by ",
                                    a.method.toLowerCase(),
                                    " to arrange your free 15-minute ",
                                    a.callVia.toLowerCase(),
                                    "."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 92,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "3"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 93,
                                        columnNumber: 17
                                    }, this),
                                    " You decide, with no obligation."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 93,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 90,
                        columnNumber: 11
                    }, this),
                    !result.delivered && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "notice",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "Preview mode:"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 95,
                                columnNumber: 55
                            }, this),
                            " the form isn't connected to Nick's inbox yet, so nothing was sent. Use WhatsApp below to reach him now."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 95,
                        columnNumber: 33
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "x-btn x-btn-primary sd-wide",
                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["waLink"])(message),
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                name: "chat",
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 96,
                                columnNumber: 119
                            }, this),
                            " ",
                            result.delivered ? "Say hello on WhatsApp" : "Send my request on WhatsApp"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 96,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "sd-call",
                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].phoneHref,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                name: "phone",
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 97,
                                columnNumber: 56
                            }, this),
                            " Or call ",
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].phoneDisplay
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 97,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Wizard.js",
                lineNumber: 86,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/Wizard.js",
            lineNumber: 85,
            columnNumber: 7
        }, this);
    }
    const stepNo = flow.indexOf(cur) + 1;
    const canNext = cur === "service" ? !!a.service : cur === "about" ? !!a.feeling : cur === "where" ? !!a.town.trim() : true;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `sd sd-${layout}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sd-main",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sd-top",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sd-prog",
                                role: "progressbar",
                                "aria-valuemin": 1,
                                "aria-valuemax": flow.length,
                                "aria-valuenow": stepNo,
                                "aria-label": "Booking progress",
                                children: flow.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        "data-on": i < stepNo
                                    }, f, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 111,
                                        columnNumber: 33
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 110,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "Step ",
                                            stepNo,
                                            " of ",
                                            flow.length
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 113,
                                        columnNumber: 14
                                    }, this),
                                    " · free, no obligation · about a minute"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 113,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 109,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sd-step",
                        children: [
                            cur === "service" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Heading, {
                                        ref: top,
                                        tabIndex: -1,
                                        className: "sd-q",
                                        children: "What would you like to book?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 118,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "sd-express",
                                        onClick: ()=>{
                                            go(flow.length - 1);
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["track"])("studio_express");
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                name: "bolt",
                                                size: 16
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 119,
                                                columnNumber: 124
                                            }, this),
                                            " In a hurry? Just leave your number, we'll sort the rest on the call."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 119,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "sd-cards",
                                        role: "group",
                                        "aria-label": "Choose what to book",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serviceOptions"].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "sd-card",
                                                "aria-pressed": a.service === s.id,
                                                onClick: ()=>{
                                                    set({
                                                        service: s.id
                                                    });
                                                    go(1);
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "sd-art",
                                                        "data-k": s.id,
                                                        "aria-hidden": "true",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                            name: s.icon,
                                                            size: 44
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Wizard.js",
                                                            lineNumber: 123,
                                                            columnNumber: 77
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 123,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "sd-card-b",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                children: s.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Wizard.js",
                                                                lineNumber: 124,
                                                                columnNumber: 47
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                                children: s.sub
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Wizard.js",
                                                                lineNumber: 124,
                                                                columnNumber: 73
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 124,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "sd-tick",
                                                        "aria-hidden": "true",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                            name: "check",
                                                            size: 16
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Wizard.js",
                                                            lineNumber: 125,
                                                            columnNumber: 64
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 125,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, s.id, true, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 122,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 120,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 117,
                                columnNumber: 34
                            }, this),
                            cur === "about" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Heading, {
                                        ref: top,
                                        tabIndex: -1,
                                        className: "sd-q",
                                        children: "Where are you right now?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 132,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "sd-feel",
                                        role: "group",
                                        "aria-label": "How you feel about training",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["feelings"].map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "sd-opt",
                                                "aria-pressed": a.feeling === f.id,
                                                onClick: ()=>set({
                                                        feeling: f.id
                                                    }),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "sd-ico",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                            name: f.icon,
                                                            size: 20
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Wizard.js",
                                                            lineNumber: 135,
                                                            columnNumber: 167
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 135,
                                                        columnNumber: 142
                                                    }, this),
                                                    f.label
                                                ]
                                            }, f.id, true, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 135,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 133,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "sd-sub",
                                        children: [
                                            "What's got in the way before? ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                children: "Pick any"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 138,
                                                columnNumber: 70
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 138,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "sd-chips",
                                        role: "group",
                                        "aria-label": "What has got in the way",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["barriers"].map(([id, text])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "sd-chip",
                                                "aria-pressed": a.barriers.includes(id),
                                                onClick: ()=>set({
                                                        barriers: a.barriers.includes(id) ? a.barriers.filter((b)=>b !== id) : [
                                                            ...a.barriers,
                                                            id
                                                        ]
                                                    }),
                                                children: text
                                            }, id, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 140,
                                                columnNumber: 45
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 139,
                                        columnNumber: 13
                                    }, this),
                                    a.feeling && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "sd-mirror",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mirror"][a.feeling]
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 142,
                                        columnNumber: 27
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 131,
                                columnNumber: 32
                            }, this),
                            cur === "where" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Heading, {
                                        ref: top,
                                        tabIndex: -1,
                                        className: "sd-q",
                                        children: "Where will you train?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 146,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "sd-note",
                                        "data-s": coverage.status,
                                        "aria-live": "polite",
                                        children: [
                                            coverage.status === "covered" && `${coverage.label}: Nick can come to you.`,
                                            coverage.status === "likely" && `${coverage.label} looks within reach. Nick will confirm the journey.`,
                                            coverage.status === "outside" && "That's outside the home-training area, but online coaching works brilliantly.",
                                            coverage.status === "unsure" && "Not sure about that one. Nick will check, or you can train online.",
                                            coverage.status === "empty" && "Tap your town on the map, or type it below."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 147,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        compact: true,
                                        active: active,
                                        onActive: setActive,
                                        selected: a.town ? a.town.toLowerCase().replace(/'/g, "").replace(/\s+/g, "-") : "",
                                        onSelect: (p)=>set({
                                                town: p.name
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 154,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        className: "sd-input",
                                        "aria-label": "Town or postcode",
                                        placeholder: "Or type your town or postcode",
                                        autoComplete: "postal-code",
                                        value: a.town,
                                        onChange: (e)=>set({
                                                town: e.target.value
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 155,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 145,
                                columnNumber: 32
                            }, this),
                            cur === "when" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Heading, {
                                        ref: top,
                                        tabIndex: -1,
                                        className: "sd-q",
                                        children: "When suits you best?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 159,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "sd-quick",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>quick((k)=>!/Sat|Sun/.test(k)),
                                                children: "Weekdays"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 160,
                                                columnNumber: 39
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>quick((k)=>/Sat|Sun/.test(k)),
                                                children: "Weekends"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 160,
                                                columnNumber: 127
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>quick(()=>true),
                                                children: "Any time"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 160,
                                                columnNumber: 214
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>set({
                                                        times: []
                                                    }),
                                                children: "Clear"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 160,
                                                columnNumber: 287
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 160,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "sd-grid",
                                        role: "group",
                                        "aria-label": "Preferred times",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 162,
                                                columnNumber: 15
                                            }, this),
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["days"].map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: d
                                                }, d, false, {
                                                    fileName: "[project]/src/components/Wizard.js",
                                                    lineNumber: 162,
                                                    columnNumber: 40
                                                }, this)),
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["slots"].map(([s, name, hrs])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "sd-row",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                    children: name
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Wizard.js",
                                                                    lineNumber: 163,
                                                                    columnNumber: 85
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                                    children: hrs
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Wizard.js",
                                                                    lineNumber: 163,
                                                                    columnNumber: 108
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/Wizard.js",
                                                            lineNumber: 163,
                                                            columnNumber: 79
                                                        }, this),
                                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["days"].map((d)=>{
                                                            const k = `${d}-${s}`;
                                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                "aria-label": `${d} ${name}`,
                                                                "aria-pressed": a.times.includes(k),
                                                                onClick: ()=>toggleTime(k),
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                    name: "check",
                                                                    size: 14
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Wizard.js",
                                                                    lineNumber: 163,
                                                                    columnNumber: 307
                                                                }, this)
                                                            }, k, false, {
                                                                fileName: "[project]/src/components/Wizard.js",
                                                                lineNumber: 163,
                                                                columnNumber: 184
                                                            }, this);
                                                        })
                                                    ]
                                                }, s, true, {
                                                    fileName: "[project]/src/components/Wizard.js",
                                                    lineNumber: 163,
                                                    columnNumber: 47
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 161,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "sd-sub",
                                        children: "When would you like to start?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 165,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "sd-chips",
                                        role: "group",
                                        "aria-label": "When to start",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["starts"].map(([id, t])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "sd-chip",
                                                "aria-pressed": a.start === id,
                                                onClick: ()=>set({
                                                        start: id
                                                    }),
                                                children: t
                                            }, id, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 166,
                                                columnNumber: 104
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 166,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 158,
                                columnNumber: 31
                            }, this),
                            cur === "you" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: submit,
                                noValidate: true,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Heading, {
                                        ref: top,
                                        tabIndex: -1,
                                        className: "sd-q",
                                        children: "Last step: how should Nick reach you?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 171,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "sd-fields",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        id: `${uid}-name`,
                                                        className: "sd-input",
                                                        placeholder: "First name",
                                                        "aria-label": "First name",
                                                        autoComplete: "given-name",
                                                        value: a.name,
                                                        onChange: (e)=>set({
                                                                name: e.target.value
                                                            }),
                                                        "aria-invalid": !!errors.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 173,
                                                        columnNumber: 22
                                                    }, this),
                                                    errors.name && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "sd-err",
                                                        role: "alert",
                                                        children: errors.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 173,
                                                        columnNumber: 254
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 173,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        id: `${uid}-contact`,
                                                        className: "sd-input",
                                                        placeholder: a.method === "Email" ? "you@example.com" : "Mobile number",
                                                        "aria-label": a.method === "Email" ? "Email address" : "Phone number",
                                                        type: a.method === "Email" ? "email" : "tel",
                                                        autoComplete: a.method === "Email" ? "email" : "tel",
                                                        value: a.contact,
                                                        onChange: (e)=>set({
                                                                contact: e.target.value
                                                            }),
                                                        "aria-invalid": !!errors.contact
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 174,
                                                        columnNumber: 22
                                                    }, this),
                                                    errors.contact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "sd-err",
                                                        role: "alert",
                                                        children: errors.contact
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 174,
                                                        columnNumber: 436
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 174,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 172,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "sd-seg",
                                        role: "group",
                                        "aria-label": "Contact me by",
                                        children: [
                                            "WhatsApp",
                                            "Phone",
                                            "Email"
                                        ].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                "aria-pressed": a.method === m,
                                                onClick: ()=>set({
                                                        method: m,
                                                        contact: m === "Email" === (a.method === "Email") ? a.contact : ""
                                                    }),
                                                children: m
                                            }, m, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 176,
                                                columnNumber: 122
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 176,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "sd-sub",
                                        children: "Your free 15-minute call"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 177,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "sd-seg",
                                        role: "group",
                                        "aria-label": "Call type",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["callVia"].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                "aria-pressed": a.callVia === m,
                                                onClick: ()=>set({
                                                        callVia: m
                                                    }),
                                                children: m
                                            }, m, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 178,
                                                columnNumber: 95
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 178,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "sd-sub",
                                        children: [
                                            "Curious about a programme? ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                children: "Optional"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 179,
                                                columnNumber: 64
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 179,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "sd-chips",
                                        role: "group",
                                        "aria-label": "Programme interest",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["programmeOptions"].map(([id, t, d])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "sd-chip",
                                                "aria-pressed": a.programme === id,
                                                onClick: ()=>set({
                                                        programme: a.programme === id ? "" : id
                                                    }),
                                                children: [
                                                    t,
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                        children: d
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 180,
                                                        columnNumber: 278
                                                    }, this)
                                                ]
                                            }, id, true, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 180,
                                                columnNumber: 124
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 180,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        name: "company",
                                        tabIndex: -1,
                                        autoComplete: "off",
                                        className: "hp",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 181,
                                        columnNumber: 15
                                    }, this),
                                    status === "error" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "sd-err",
                                        role: "alert",
                                        children: [
                                            "Something went wrong. Please try again, or ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["waLink"])(message),
                                                children: "message Nick on WhatsApp"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 182,
                                                columnNumber: 116
                                            }, this),
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 182,
                                        columnNumber: 38
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "x-btn x-btn-primary sd-wide",
                                        disabled: status === "sending",
                                        children: status === "sending" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "spinner"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Wizard.js",
                                                    lineNumber: 183,
                                                    columnNumber: 121
                                                }, this),
                                                " Sending"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Wizard.js",
                                            lineNumber: 183,
                                            columnNumber: 119
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                "Request my free call ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    name: "arrow",
                                                    size: 18
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Wizard.js",
                                                    lineNumber: 183,
                                                    columnNumber: 186
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Wizard.js",
                                            lineNumber: 183,
                                            columnNumber: 163
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 183,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "sd-fine",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                name: "lock",
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 184,
                                                columnNumber: 38
                                            }, this),
                                            " Private. Used only to reply to you. ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/privacy",
                                                onClick: onNavigate,
                                                children: "Privacy"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 184,
                                                columnNumber: 105
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 184,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 170,
                                columnNumber: 13
                            }, this)
                        ]
                    }, cur, true, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    cur !== "you" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sd-foot",
                        children: [
                            step > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "sd-back",
                                onClick: ()=>go(step - 1),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "back",
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 191,
                                        columnNumber: 96
                                    }, this),
                                    " Back"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 191,
                                columnNumber: 25
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 191,
                                columnNumber: 143
                            }, this),
                            cur !== "service" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "x-btn x-btn-primary",
                                disabled: !canNext,
                                onClick: ()=>go(step + 1),
                                children: [
                                    "Continue ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 192,
                                        columnNumber: 147
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 192,
                                columnNumber: 35
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 190,
                        columnNumber: 11
                    }, this),
                    cur === "you" && step > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sd-foot",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "sd-back",
                                onClick: ()=>go(step - 1),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "back",
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 195,
                                        columnNumber: 135
                                    }, this),
                                    " Back"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 195,
                                columnNumber: 64
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 195,
                                columnNumber: 179
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 195,
                        columnNumber: 39
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Wizard.js",
                lineNumber: 108,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "sd-side",
                "aria-label": "Your request so far",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sd-side-t",
                        children: "Your request"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 199,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        children: summary.map(([k, v])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                "data-set": !!v,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: k
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 200,
                                        columnNumber: 65
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: v || "Not chosen yet"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 200,
                                        columnNumber: 81
                                    }, this)
                                ]
                            }, k, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 200,
                                columnNumber: 38
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 200,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sd-nick",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: "/media/nick-cutout.webp",
                                alt: "",
                                width: 300,
                                height: 316,
                                sizes: "150px"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 201,
                                columnNumber: 34
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "“I read every request myself and reply personally.”",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: "Nick Kelly"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 201,
                                        columnNumber: 185
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 201,
                                columnNumber: 119
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 201,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Wizard.js",
                lineNumber: 198,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Wizard.js",
        lineNumber: 107,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/motion/VideoLoop.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>VideoLoop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function VideoLoop({ name, className = "", label, eager = false }) {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const v = ref.current;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const io = new IntersectionObserver(([e])=>{
            if (e.isIntersecting) v.play().catch(()=>{});
            else v.pause();
        }, {
            threshold: 0.15
        });
        io.observe(v);
        return ()=>io.disconnect();
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
        ref: ref,
        className: className,
        muted: true,
        loop: true,
        playsInline: true,
        preload: eager ? "auto" : "metadata",
        poster: `/media/${name}.jpg`,
        "aria-label": label,
        "aria-hidden": label ? undefined : true,
        disablePictureInPicture: true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("source", {
            src: `/media/${name}.mp4`,
            type: "video/mp4"
        }, void 0, false, {
            fileName: "[project]/src/components/motion/VideoLoop.js",
            lineNumber: 20,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/motion/VideoLoop.js",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
}),"[project]/src/lib/accents.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


// Accent colours for the primary action. `cta` is the button fill (white labels reach AA on all but lime),
// `bright` is the lighter shade used for small details on dark backgrounds, `hover` darkens the fill.
// "none" keeps the original all-blue look.
__turbopack_context__.s([
    "accentIds",
    ()=>accentIds,
    "accents",
    ()=>accents,
    "defaultAccent",
    ()=>defaultAccent
]);
const accents = [
    {
        id: "none",
        name: "None",
        note: "Original blue",
        dot: "linear-gradient(135deg, #008cff 50%, #0058a8 50%)"
    },
    {
        id: "coral",
        name: "Coral",
        note: "Warm and friendly",
        dot: "#ff6374"
    },
    {
        id: "red",
        name: "Signal red",
        note: "Bold and urgent",
        dot: "#d90429"
    },
    {
        id: "orange",
        name: "Orange",
        note: "Energy without aggression",
        dot: "#ff9845"
    },
    {
        id: "raspberry",
        name: "Raspberry",
        note: "Distinctive, still warm",
        dot: "#d6246e"
    },
    {
        id: "lime",
        name: "Lime",
        note: "Sporty (dark label)",
        dot: "#c6f547"
    }
];
const accentIds = accents.map((a)=>a.id);
const defaultAccent = "coral";
}),"[project]/src/lib/areas.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "checkCoverage",
    ()=>checkCoverage,
    "hubFor",
    ()=>hubFor,
    "neighbourTowns",
    ()=>neighbourTowns,
    "places",
    ()=>places,
    "regions",
    ()=>regions,
    "slugify",
    ()=>slugify,
    "towns",
    ()=>towns,
    "villagesNear",
    ()=>villagesNear
]);
// Every community in the target list. Coordinates are approximate and only used
// for the illustrative map and "nearest town" grouping, never for travel times.
// Format: name,lat,lng
const raw = {
    "east-devon": `Axminster,50.782,-2.995|Honiton,50.800,-3.189|Seaton,50.706,-3.072|Sidmouth,50.679,-3.239|Colyton,50.738,-3.068|Colyford,50.723,-3.061|Beer,50.697,-3.092|Branscombe,50.694,-3.135|Exmouth,50.620,-3.413|Budleigh Salterton,50.630,-3.322|Ottery St Mary,50.750,-3.279|Newton Poppleford,50.698,-3.293|Sidford,50.701,-3.222|Otterton,50.658,-3.303|Kilmington,50.774,-3.030|Musbury,50.750,-3.027|Axmouth,50.713,-3.044|Whitford,50.754,-3.043|Shute,50.766,-3.053|Wilmington,50.800,-3.123|Dalwood,50.800,-3.068|Stockland,50.824,-3.077|Membury,50.824,-3.028|Hawkchurch,50.791,-2.933|Chardstock,50.838,-2.994|Smallridge,50.805,-2.990|Tytherleigh,50.828,-2.967|Upottery,50.869,-3.135|Yarcombe,50.866,-3.083|Dunkeswell,50.864,-3.224|Luppitt,50.840,-3.180|Offwell,50.786,-3.151|Northleigh,50.754,-3.155|Southleigh,50.738,-3.122|Farway,50.748,-3.152|Whimple,50.768,-3.355|Feniton,50.790,-3.303|Broadclyst,50.765,-3.441`,
    "west-dorset": `Bridport,50.734,-2.758|Dorchester,50.715,-2.437|Lyme Regis,50.725,-2.934|Charmouth,50.737,-2.903|Beaminster,50.809,-2.739|West Bay,50.711,-2.762|Chideock,50.732,-2.818|Morcombelake,50.741,-2.848|Marshwood,50.792,-2.875|Wootton Fitzpaine,50.763,-2.894|Uplyme,50.735,-2.950|Thorncombe,50.820,-2.887|Broadwindsor,50.821,-2.805|Mosterton,50.846,-2.775|Netherbury,50.787,-2.749|Powerstock,50.761,-2.665|Symondsbury,50.740,-2.791|Raymond's Hill,50.765,-2.955`,
    "south-somerset": `Chard,50.872,-2.966|Crewkerne,50.883,-2.796|Ilminster,50.928,-2.911|Yeovil,50.942,-2.633|South Petherton,50.949,-2.809|Ilton,50.938,-2.927|Merriott,50.904,-2.790|Misterton,50.868,-2.780|Hinton St George,50.911,-2.829|Haselbury Plucknett,50.894,-2.759|North Perrott,50.880,-2.755|Combe St Nicholas,50.894,-2.993|Tatworth,50.846,-2.957|Forton,50.857,-2.946|Wambrook,50.868,-3.012|Wellington,50.979,-3.226|Taunton,51.015,-3.103`,
    exeter: `Exeter,50.722,-3.530`
};
const regions = {
    "east-devon": {
        name: "East Devon",
        intro: "East Devon is home ground. From Axminster along the Axe, Otter and Sid valleys to the coast, I bring private, fully equipped coaching to your door.",
        detail: "Much of this area is villages and rural lanes, where the nearest gym can be a real round trip. Training at home removes that journey entirely, and lets us use your garden or a quiet local space when the weather suits."
    },
    "west-dorset": {
        name: "West Dorset",
        intro: "From Lyme Regis through the Marshwood Vale to Bridport, Beaminster and Dorchester, private coaching that arrives with everything it needs.",
        detail: "West Dorset's hills and coast are wonderful for staying active, and strength work is what keeps them comfortable to enjoy. Sessions are built around your home, your diary and the life you want to keep living."
    },
    "south-somerset": {
        name: "South Somerset",
        intro: "Private personal training for Chard, Crewkerne, Ilminster, Yeovil, the surrounding villages and on towards Taunton and Wellington.",
        detail: "Whether you're in a market town or a hamstone village, you get the same experienced one-to-one coaching, with no commute and no crowded gym floor."
    }
};
const towns = {
    axminster: {
        name: "Axminster",
        tier: 1,
        angle: "Axminster is where Nick Kelly Fitness is based, so sessions here and in the neighbouring villages are the easiest to fit into your week.",
        local: "With the Axe valley and quiet lanes close by, we can train indoors, in your garden or take a mobility session outside.",
        goal: "Early mornings, lunchtimes or later in the day: being on the doorstep gives the most flexibility with timing."
    },
    honiton: {
        name: "Honiton",
        tier: 1,
        angle: "Honiton's busy professionals and retirees often want experienced guidance without adding another drive up or down the A30 to the diary.",
        local: "I bring the session to you, whether you're near the High Street, out towards Gittisham or up on the edge of the Blackdown Hills.",
        goal: "A popular starting point is rebuilding strength and stamina for walking the hills around town without your knees or back objecting."
    },
    sidmouth: {
        name: "Sidmouth",
        tier: 1,
        angle: "Sidmouth has a wonderfully active retired community, and strength and balance work is one of the best investments in keeping it that way.",
        local: "Private sessions take place in your home or garden, from the seafront side of town up to Sidford and the Sid valley, with no trek to a studio.",
        goal: "If the coast path climbs up Salcombe Hill or Peak Hill have started to feel harder, that's a very practical goal to train for."
    },
    seaton: {
        name: "Seaton",
        tier: 1,
        angle: "Seaton is one of my closest towns, which makes regular weekly coaching easy to keep consistent.",
        local: "Train at home, or make use of the level seafront and the Axe estuary for mobility and fitness work when the weather is kind.",
        goal: "Great for anyone easing back into exercise gently, building confidence before building intensity."
    },
    "lyme-regis": {
        name: "Lyme Regis",
        tier: 1,
        angle: "Lyme's hills are famous. Stronger legs, better balance and more stamina make everyday life here noticeably easier.",
        local: "Sessions come to you in Lyme Regis and Uplyme, so there's no parking to hunt for and no kit to carry down Broad Street.",
        goal: "We can train specifically for stairs, slopes and carrying shopping back up the hill: unglamorous, and genuinely life changing."
    },
    bridport: {
        name: "Bridport",
        tier: 1,
        angle: "Bridport people tend to value independence and doing things properly, which suits patient, one-to-one coaching.",
        local: "Private training at your home in Bridport, West Bay, Symondsbury or the villages between, with all equipment supplied.",
        goal: "Ideal for business owners and makers whose days are full and whose backs and shoulders feel it."
    },
    chard: {
        name: "Chard",
        tier: 1,
        angle: "Chard is just up the road from the Axminster base, so it's an easy, reliable slot for weekly or twice-weekly coaching.",
        local: "I cover the town and villages such as Tatworth, Combe St Nicholas and Wambrook, bringing a complete training setup with me.",
        goal: "A good fit if you've tried gyms before and stopped because the journey or the atmosphere got in the way."
    },
    crewkerne: {
        name: "Crewkerne",
        tier: 1,
        angle: "For Crewkerne and its surrounding villages, at-home coaching means expert support without heading to Yeovil or Taunton for it.",
        local: "Sessions cover Misterton, Merriott, Haselbury Plucknett and North Perrott as well as the town itself.",
        goal: "Couples often like to train together: one visit, two personalised programmes and a shared habit."
    },
    exeter: {
        name: "Exeter",
        tier: 1,
        angle: "In a city full of gyms, the difference is privacy and experience: a coach with 23 years' practice, in your own space.",
        local: "Exeter sits towards the western edge of the travel area, so availability depends on the day and your postcode. Ask and I'll tell you honestly.",
        goal: "Well suited to professionals who want to train before or after work without the peak-hour crowd."
    },
    exmouth: {
        name: "Exmouth",
        tier: 2,
        angle: "Exmouth offers plenty of outdoor inspiration. A structured programme turns occasional activity into dependable strength and fitness.",
        local: "Private sessions at home, with travel to Exmouth confirmed against the diary as it's one of the longer journeys from Axminster.",
        goal: "Useful if you swim, walk or sail and want the strength to carry on doing it comfortably."
    },
    "budleigh-salterton": {
        name: "Budleigh Salterton",
        tier: 2,
        angle: "Budleigh suits a quiet, discreet style of training: no fuss, no audience, just consistent expert attention.",
        local: "We train in your home or garden, with balance, mobility and strength adapted to your starting point.",
        goal: "A frequent priority is staying steady and confident on the pebble beach and the climb towards the cliffs."
    },
    "ottery-st-mary": {
        name: "Ottery St Mary",
        tier: 2,
        angle: "Ottery families and homeworkers can get a proper coached session without the drive into Exeter.",
        local: "Covering the town plus nearby villages, with everything brought to you.",
        goal: "Sessions fit neatly around school runs and home-working days."
    },
    colyton: {
        name: "Colyton",
        tier: 2,
        angle: "Colyton and Colyford are only minutes from base, close enough for coaching to become an easy part of the week.",
        local: "Also covering the surrounding Coly valley.",
        goal: "Rural living asks a lot of the body; we train for gardening, lifting and long walks as much as for fitness."
    },
    charmouth: {
        name: "Charmouth",
        tier: 2,
        angle: "Charmouth is a short hop from Axminster, with sessions delivered privately at home.",
        local: "Also covering the western Marshwood Vale.",
        goal: "Build the leg strength and balance that make beach and cliff walks feel easy again."
    },
    beaminster: {
        name: "Beaminster",
        tier: 2,
        angle: "Around Beaminster, a coach who travels removes the biggest obstacle to regular training: distance.",
        local: "Covering the town, Broadwindsor, Mosterton, Netherbury and neighbouring villages.",
        goal: "Suits anyone who wants structure and accountability without joining anything."
    },
    ilminster: {
        name: "Ilminster",
        tier: 2,
        angle: "Ilminster clients get experienced one-to-one coaching at home, scheduled around work and family.",
        local: "Covering the town and Ilton, with neighbouring villages on request.",
        goal: "A sensible route back to fitness after years where everyone else came first."
    },
    yeovil: {
        name: "Yeovil",
        tier: 2,
        angle: "For Yeovil professionals who want privacy and expertise rather than another membership card.",
        local: "Yeovil is towards the eastern edge of the area; we'll agree times that work around the journey.",
        goal: "Ideal for desk-bound weeks: posture, strength and energy come first."
    },
    taunton: {
        name: "Taunton",
        tier: 2,
        angle: "Private coaching for Taunton residents who want a mature, experienced trainer who comes to them.",
        local: "Taunton is near the edge of the travel area, so please ask about current availability. Online coaching is a strong alternative.",
        goal: "We'll choose the format, in person, online or a blend, that you can genuinely sustain."
    },
    dorchester: {
        name: "Dorchester",
        tier: 2,
        angle: "Dorchester clients can ask about in-person sessions or combine occasional visits with online coaching.",
        local: "Dorchester is at the far eastern edge of the catchment, so travel is agreed case by case.",
        goal: "A blended plan keeps the accountability high while keeping travel realistic."
    },
    wellington: {
        name: "Wellington",
        tier: 3,
        angle: "Wellington sits at the northern edge of the area, with in-person availability confirmed individually.",
        local: "Where travel doesn't work, the same coaching is available live online from your living room.",
        goal: "Start with a conversation and we'll find the arrangement that fits."
    },
    "south-petherton": {
        name: "South Petherton",
        tier: 3,
        angle: "Village life and private, at-home training go together well.",
        local: "Covering South Petherton and nearby communities with a fully equipped visit.",
        goal: "Small private groups of friends can train together in one home."
    },
    "west-bay": {
        name: "West Bay",
        tier: 3,
        angle: "Private training by the harbour, without needing to drive anywhere to get it.",
        local: "Sessions at home in West Bay and neighbouring Bridport, outdoors along the front when conditions allow.",
        goal: "A simple, repeatable routine beats a burst of enthusiasm every time."
    }
};
const slugify = (s)=>s.toLowerCase().replace(/'/g, "").replace(/\s+/g, "-");
const places = Object.entries(raw).flatMap(([region, list])=>list.split("|").map((row)=>{
        const [name, lat, lng] = row.split(",");
        return {
            name,
            slug: slugify(name),
            region,
            lat: Number(lat),
            lng: Number(lng)
        };
    }));
function distance(a, b) {
    return Math.hypot(a.lat - b.lat, (a.lng - b.lng) * 0.633);
}
const townPlaces = places.filter((p)=>towns[p.slug]);
function hubFor(place) {
    if (towns[place.slug]) return place;
    return townPlaces.reduce((best, t)=>distance(place, t) < distance(place, best) ? t : best);
}
function villagesNear(slug) {
    return places.filter((p)=>!towns[p.slug] && hubFor(p).slug === slug);
}
function neighbourTowns(slug, n = 4) {
    const here = places.find((p)=>p.slug === slug);
    return townPlaces.filter((t)=>t.slug !== slug).sort((a, b)=>distance(here, a) - distance(here, b)).slice(0, n);
}
// Indicative only. Real postcode and drive-time validation belongs to the backend.
const nearPostcodes = /^(EX([1-5]|[89]|1[0-5]|24)|DT([12]|[6-8])|TA([1-4]|1\d|2[01])|BA2[0-2])(\s*\d[A-Z]{2})?$/i;
const anyPostcode = /^[A-Z]{1,2}\d[A-Z\d]?(\s*\d[A-Z]{2})?$/i;
const farPlaces = /^(london|bristol|bath|plymouth|torquay|bournemouth|poole|southampton|salisbury|birmingham|manchester|cardiff|leeds|barnstaple|dubai)$/i;
function checkCoverage(input = "") {
    const q = input.trim().replace(/’/g, "'");
    if (q.length < 2) return {
        status: "empty"
    };
    const place = places.find((p)=>p.slug === slugify(q));
    if (place) return {
        status: "covered",
        label: place.name,
        hub: hubFor(place)
    };
    if (nearPostcodes.test(q)) return {
        status: "likely",
        label: q.toUpperCase()
    };
    if (anyPostcode.test(q)) return {
        status: "outside",
        label: q.toUpperCase()
    };
    if (farPlaces.test(q)) return {
        status: "outside",
        label: q[0].toUpperCase() + q.slice(1)
    };
    return {
        status: "unsure",
        label: q
    };
}
}),"[project]/src/lib/leads.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


// Sends an enquiry to /api/lead (or NEXT_PUBLIC_LEAD_ENDPOINT if set). Resolves with { delivered }.
// "delivered: false" means the server has no destination configured yet, and the UI says so honestly.
__turbopack_context__.s([
    "submitLead",
    ()=>submitLead,
    "track",
    ()=>track
]);
async function submitLead(lead) {
    const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT || "/api/lead";
    const res = await fetch(endpoint, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(lead)
    });
    if (!res.ok) throw new Error("Lead endpoint rejected the enquiry");
    const data = await res.json().catch(()=>({}));
    return {
        delivered: data.delivered !== false
    };
}
function track(event, params = {}) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
}),"[project]/src/lib/site.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "primaryNav",
    ()=>primaryNav,
    "site",
    ()=>site,
    "waLink",
    ()=>waLink,
    "waMessages",
    ()=>waMessages
]);
const site = {
    name: "Nick Kelly Fitness",
    url: "https://nickkellyfitness.com",
    tagline: "Fitness · Mindset · Wellbeing",
    // Shows the Manrope / Poppins comparison bar. Set to false once Nick has chosen.
    fontCompare: true,
    phoneDisplay: "07729 547724",
    phoneHref: "tel:+447729547724",
    phoneIntl: "+447729547724",
    whatsapp: "447729547724",
    instagram: "https://www.instagram.com/nickkellyfitness",
    facebook: "https://www.facebook.com/nickkellyfitness",
    // Google reviews. Fill in rating and count from the real Google Business profile and the badge shows them;
    // while they are null it shows only a link, so no number is ever invented.
    google: {
        url: "https://www.google.com/search?q=Nick+Kelly+Fitness+Axminster+reviews",
        rating: null,
        count: null
    },
    description: "Private at-home personal training for over-40s across East Devon, West Dorset and South Somerset, plus online coaching. 23 years' experience, including 10 in Dubai."
};
function waLink(message) {
    return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
const waMessages = {
    default: "Hi Nick, I found your website and I'd love to discuss my fitness goals.",
    private: "Hi Nick, I'm interested in your private personal training. I'd love to discuss my goals and find out how you could help.",
    online: "Hi Nick, I'm interested in online coaching. Could we have a chat about how it works?",
    classes: "Hi Nick, I'd like to register my interest in your online fitness classes.",
    consultation: "Hi Nick, I'd like to request an online consultation."
};
const primaryNav = [
    {
        href: "/private-personal-training",
        label: "Private training"
    },
    {
        href: "/online-personal-training",
        label: "Online coaching"
    },
    {
        href: "/coaching-programmes",
        label: "Programmes"
    },
    {
        href: "/about-nick",
        label: "About Nick"
    },
    {
        href: "/areas",
        label: "Areas"
    }
];
}),"[project]/src/lib/studio.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


// Everything the booking studio and the homepage offer a visitor to choose from, in one place.
__turbopack_context__.s([
    "barriers",
    ()=>barriers,
    "callVia",
    ()=>callVia,
    "days",
    ()=>days,
    "feelings",
    ()=>feelings,
    "mirror",
    ()=>mirror,
    "programmeOptions",
    ()=>programmeOptions,
    "serviceFromHints",
    ()=>serviceFromHints,
    "serviceOptions",
    ()=>serviceOptions,
    "slots",
    ()=>slots,
    "starts",
    ()=>starts
]);
const serviceOptions = [
    {
        id: "1to1",
        title: "Private 1-to-1",
        sub: "At your home or garden",
        img: "/photos/nick-courtyard.jpg",
        train: "home",
        icon: "home"
    },
    {
        id: "partner",
        title: "Partner training",
        sub: "You and a partner or friend",
        img: "/photos/partner-medball.jpg",
        train: "home",
        icon: "people"
    },
    {
        id: "group",
        title: "Small private group",
        sub: "Three or four of you",
        img: "/photos/group-lunges.jpg",
        train: "home",
        icon: "people"
    },
    {
        id: "circuit",
        title: "Private circuit class",
        sub: "Stations built for your group",
        img: "/photos/group-mats.jpg",
        train: "home",
        icon: "bolt"
    },
    {
        id: "online",
        title: "Online 1-to-1",
        sub: "Live on video, from anywhere",
        img: "/media/talk.jpg",
        train: "online",
        icon: "screen"
    },
    {
        id: "classes",
        title: "Online classes",
        sub: "Register your interest",
        img: "/media/bands.jpg",
        train: "classes",
        icon: "calendar"
    },
    {
        id: "consult",
        title: "Just a free chat",
        sub: "15 minutes, no obligation",
        img: "/images/nick-real.jpg",
        train: "unsure",
        icon: "chat"
    }
];
const feelings = [
    {
        id: "returning",
        label: "I haven't trained for years",
        icon: "leaf",
        goal: "confidence"
    },
    {
        id: "stuck",
        label: "I train, but I've stalled",
        icon: "bars",
        goal: "strength"
    },
    {
        id: "later",
        label: "I want strength for the years ahead",
        icon: "bolt",
        goal: "mobility"
    },
    {
        id: "partner",
        label: "I'd like to train with someone",
        icon: "people",
        goal: "strength"
    },
    {
        id: "accountable",
        label: "I need someone to keep me going",
        icon: "calendar",
        goal: "confidence"
    }
];
const barriers = [
    [
        "time",
        "Not enough time"
    ],
    [
        "selfconscious",
        "Feeling self-conscious"
    ],
    [
        "unknown",
        "Not knowing what to do"
    ],
    [
        "motivation",
        "Staying motivated"
    ],
    [
        "aches",
        "Aches and pains"
    ],
    [
        "ready",
        "Nothing, I'm ready"
    ]
];
const mirror = {
    returning: "Most of the people I coach start exactly here. You don't need to be fit to begin.",
    stuck: "Stalling is usually a planning problem, not an effort problem. A fresh, personal plan changes that.",
    later: "Strength, balance and mobility are what keep you doing the things you love.",
    partner: "Training together is one of the best ways to make it stick, each coached at your own level.",
    accountable: "A fixed appointment with someone who expects you there is the most reliable motivation there is."
};
const days = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun"
];
const slots = [
    [
        "AM",
        "Morning",
        "6 – 12"
    ],
    [
        "PM",
        "Afternoon",
        "12 – 5"
    ],
    [
        "EVE",
        "Evening",
        "5 – 8"
    ]
];
const starts = [
    [
        "week",
        "This week"
    ],
    [
        "month",
        "Within a month"
    ],
    [
        "explore",
        "Just exploring"
    ]
];
const programmeOptions = [
    [
        "awaken",
        "Awaken",
        "30 days"
    ],
    [
        "build",
        "Build",
        "60 days"
    ],
    [
        "transform",
        "Transform",
        "90 days"
    ],
    [
        "unsure",
        "Not sure yet",
        "We'll choose together"
    ]
];
const callVia = [
    "WhatsApp",
    "Phone call",
    "Video call"
];
function serviceFromHints({ train, service } = {}) {
    const s = (service || "").toLowerCase();
    const exact = serviceOptions.find((o)=>o.title.toLowerCase() === s);
    if (exact) return exact.id;
    if (s.includes("partner")) return "partner";
    if (s.includes("small group")) return "group";
    if (s.includes("circuit")) return "circuit";
    if (s.includes("class")) return "classes";
    if (train === "online") return "online";
    if (train === "classes") return "classes";
    if (train === "unsure") return "consult";
    if (train === "home") return "1to1";
    return "";
}
})]})(),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0zyn6k0cu67sl._.js.map