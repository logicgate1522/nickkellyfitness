(()=>{"use strict";module.exports=["[project]/src/components/AreaDirectory.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>AreaDirectory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/areas.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function AreaDirectory() {
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [region, setRegion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("all");
    const match = (p)=>p.name.toLowerCase().includes(q.trim().toLowerCase()) && (region === "all" || p.region === region);
    const count = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].filter(match).length;
    const groups = [
        ...Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["regions"]),
        [
            "exeter",
            {
                name: "Exeter"
            }
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "directory",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "directory-tools",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "search",
                        "aria-label": "Search towns and villages",
                        placeholder: "Search your town or village",
                        value: q,
                        onChange: (e)=>setQ(e.target.value)
                    }, void 0, false, {
                        fileName: "[project]/src/components/AreaDirectory.js",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "chips",
                        children: [
                            [
                                "all",
                                "All areas"
                            ],
                            ...groups.map(([k, v])=>[
                                    k,
                                    v.name
                                ])
                        ].map(([k, label])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "chip",
                                "aria-pressed": region === k,
                                onClick: ()=>setRegion(k),
                                children: label
                            }, k, false, {
                                fileName: "[project]/src/components/AreaDirectory.js",
                                lineNumber: 19,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/AreaDirectory.js",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "aria-live": "polite",
                        children: [
                            count,
                            " ",
                            count === 1 ? "community" : "communities"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/AreaDirectory.js",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/AreaDirectory.js",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            groups.map(([key, r])=>{
                const list = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].filter((p)=>p.region === key);
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    hidden: !list.some(match),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["regions"][key] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: `/areas/${key}`,
                                children: r.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/AreaDirectory.js",
                                lineNumber: 28,
                                columnNumber: 33
                            }, this) : r.name
                        }, void 0, false, {
                            fileName: "[project]/src/components/AreaDirectory.js",
                            lineNumber: 28,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            children: list.map((p)=>{
                                const hub = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hubFor"])(p);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    hidden: !match(p),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: `/areas/${hub.slug}`,
                                        "data-town": !!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["towns"][p.slug],
                                        children: [
                                            p.name,
                                            !__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["towns"][p.slug] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: [
                                                    "via ",
                                                    hub.name
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/AreaDirectory.js",
                                                lineNumber: 36,
                                                columnNumber: 42
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/AreaDirectory.js",
                                        lineNumber: 34,
                                        columnNumber: 21
                                    }, this)
                                }, p.slug, false, {
                                    fileName: "[project]/src/components/AreaDirectory.js",
                                    lineNumber: 33,
                                    columnNumber: 19
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/AreaDirectory.js",
                            lineNumber: 29,
                            columnNumber: 13
                        }, this)
                    ]
                }, key, true, {
                    fileName: "[project]/src/components/AreaDirectory.js",
                    lineNumber: 27,
                    columnNumber: 11
                }, this);
            }),
            count === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "notice",
                children: "Not listed? You may still be within reach. Ask, or train with me online."
            }, void 0, false, {
                fileName: "[project]/src/components/AreaDirectory.js",
                lineNumber: 45,
                columnNumber: 23
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/AreaDirectory.js",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/CoverageExplorer.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CoverageExplorer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$RegionRoad$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/RegionRoad.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/CoverageMap.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/areas.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/geo.js [app-ssr] (ecmascript)");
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
const tabs = [
    [
        "all",
        "All",
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].length
    ],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["regionIds"].map((id)=>[
            id,
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["regionLabels"][id],
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["regionCounts"][id]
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
].map((s)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].find((p)=>p.slug === s));
const alpha = [
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"]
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
const nodes = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].map((p)=>({
        p,
        xy: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["proj"])(p),
        town: !!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["towns"][p.slug],
        main: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["towns"][p.slug]?.tier === 1 || p.slug === "axminster"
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
const maxD = Math.max(...nodes.map((n)=>Math.hypot(n.xy[0] - __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB_XY"][0], n.xy[1] - __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB_XY"][1])));
const delayOf = {};
nodes.filter((n)=>n.town).forEach((n)=>{
    delayOf[n.p.slug] = 0.5 + Math.hypot(n.xy[0] - __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB_XY"][0], n.xy[1] - __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB_XY"][1]) / maxD * 1.5;
});
const edges = nodes.filter((n)=>n.p.slug !== "axminster").map((n, i)=>{
    const hub = n.town ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB"] : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hubFor"])(n.p);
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
    const a = z.w / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["W"], b = z.h / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["H"];
    return Math.pow(Math.min(a, b), 0.7) * Math.pow(Math.max(a, b), 0.3);
};
const reduced = ()=>("TURBOPACK compile-time value", "undefined") !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clampView = (v, size)=>{
    const s0 = baseScale(size), sc = s0 * v.k, w = size.w / sc, h = size.h / sc;
    return {
        k: v.k,
        cx: w >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["W"] ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["W"] / 2 : Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["W"] - w / 2, Math.max(w / 2, v.cx)),
        cy: h >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["H"] ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["H"] / 2 : Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["H"] - h / 2, Math.max(h / 2, v.cy))
    };
};
const Glyph = ({ d, size = 18 })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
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
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
    const box = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const view0 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        cx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["W"] / 2,
        cy: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["H"] / 2,
        k: 1
    });
    const raf = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const drag = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const dragged = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const [size, setSize] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        w: 900,
        h: 640
    });
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        cx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["W"] / 2,
        cy: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["H"] / 2,
        k: 1
    });
    const [region, setRegion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("all");
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [sel, setSel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [hover, setHover] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(startTheme);
    const [full, setFull] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [list, setList] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const s0 = baseScale(size);
    const scale = s0 * view.k, u = 1 / scale, vw = size.w / scale, vh = size.h / scale;
    const x0 = view.cx - vw / 2, y0 = view.cy - vh / 2;
    const sizeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(size);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        view0.current = view;
        sizeRef.current = size;
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = box.current;
        const ro = new ResizeObserver(([e])=>setSize({
                w: Math.max(260, e.contentRect.width),
                h: Math.max(260, e.contentRect.height)
            }));
        ro.observe(el);
        const io = new IntersectionObserver(([e])=>{
            if (e.intersectionRatio >= 0.25) setOn(true);
            else if (e.intersectionRatio === 0) setOn(false);
        }, {
            threshold: [
                0,
                0.25
            ]
        });
        io.observe(el.parentElement); // the container, not the map: the map starts clipped away
        return ()=>{
            ro.disconnect();
            io.disconnect();
            cancelAnimationFrame(raf.current);
        };
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onFs = ()=>setFull(document.fullscreenElement === box.current);
        document.addEventListener("fullscreenchange", onFs);
        return ()=>document.removeEventListener("fullscreenchange", onFs);
    }, []);
    const flyTo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((t)=>{
        cancelAnimationFrame(raf.current);
        const from = view0.current, sz = sizeRef.current;
        const to = clampView({
            cx: t.cx,
            cy: t.cy,
            k: Math.min(MAX_K, Math.max(1, t.k))
        }, sz);
        if (reduced()) //TURBOPACK unreachable
        ;
        const t0 = performance.now(), D = 850;
        const step = (now)=>{
            const p = Math.min(1, (now - t0) / D), e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
            setView(clampView({
                cx: from.cx + (to.cx - from.cx) * e,
                cy: from.cy + (to.cy - from.cy) * e,
                k: from.k * Math.pow(to.k / from.k, e)
            }, sz));
            if (p < 1) raf.current = requestAnimationFrame(step);
        };
        raf.current = requestAnimationFrame(step);
    }, []);
    const fit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((b, pad = 80)=>{
        const sz = sizeRef.current, sc = Math.min(sz.w / (b.x1 - b.x0 + pad * 2), sz.h / (b.y1 - b.y0 + pad * 2));
        flyTo({
            cx: (b.x0 + b.x1) / 2,
            cy: (b.y0 + b.y1) / 2,
            k: sc / baseScale(sz)
        });
    }, [
        flyTo
    ]);
    const zoomAt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((px, py, f, animate = true)=>{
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
    }, [
        flyTo
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = box.current;
        const wheel = (e)=>{
            if (!e.ctrlKey && !e.metaKey) return;
            e.preventDefault();
            const r = el.getBoundingClientRect();
            zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * 0.01), false);
        };
        el.addEventListener("wheel", wheel, {
            passive: false
        });
        return ()=>el.removeEventListener("wheel", wheel);
    }, [
        zoomAt
    ]);
    const choose = (p)=>{
        setSel(p);
        setQ("");
        setHover(null);
        if (region !== "all" && p.region !== region) setRegion("all");
        const [x, y] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["proj"])(p), k = Math.max(view0.current.k, 2.6);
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
            cx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["W"] / 2,
            cy: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["H"] / 2,
            k: 1
        });
        else fit((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["boundsOf"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].filter((p)=>p.region === id)), 70);
    };
    const reset = ()=>{
        setSel(null);
        setRegion("all");
        setQ("");
        flyTo({
            cx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["W"] / 2,
            cy: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["H"] / 2,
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
    const matches = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>ql.length < 1 ? [] : [
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].filter((p)=>p.name.toLowerCase().startsWith(ql)),
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].filter((p)=>!p.name.toLowerCase().startsWith(ql) && p.name.toLowerCase().includes(ql))
        ].slice(0, 6), [
        ql
    ]);
    const cover = ql.length >= 2 && !matches.length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["checkCoverage"])(q) : null;
    const shown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>alpha.filter((p)=>region === "all" || p.region === region), [
        region
    ]);
    const cur = hover && bySlug[hover]?.p || sel; // hover holds a slug; resolve it to the place
    const live = hover ?? sel?.slug;
    const dim = (p)=>region !== "all" && p.region !== region && p.slug !== "axminster";
    const at = (p)=>{
        const [x, y] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["proj"])(p);
        return [
            (x - x0) * scale,
            (y - y0) * scale
        ];
    };
    const labelled = (n)=>n.main || view.k >= 2.2 && n.town || view.k >= 3.6 || n.p.slug === live;
    const link = cur && cur.slug !== "axminster" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["towns"][cur.slug] ? [
        [
            cur.slug,
            "axminster"
        ]
    ] : [
        [
            cur.slug,
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hubFor"])(cur).slug
        ],
        [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hubFor"])(cur).slug,
            "axminster"
        ]
    ] : [];
    const hubOf = sel ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["towns"][sel.slug] ? sel : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hubFor"])(sel) : null;
    const popLeft = cur ? Math.min(size.w - 120, Math.max(120, at(cur)[0])) : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `ex${full ? " ex-full" : ""}`,
        "data-layout": layout,
        "data-theme": theme,
        "data-on": on,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ex-a",
                children: [
                    layout === "band" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "ex-kicker",
                        children: "Areas covered"
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageExplorer.js",
                        lineNumber: 161,
                        columnNumber: 31
                    }, this),
                    title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            "Nick comes to ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].length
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ex-search",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "ex-field",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "pin",
                                        size: 20
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 164,
                                        columnNumber: 39
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
                                    q && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "ex-clear",
                                        onClick: ()=>setQ(""),
                                        "aria-label": "Clear search",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                            matches.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                id: "ex-suggest",
                                className: "ex-suggest",
                                role: "listbox",
                                children: matches.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            role: "option",
                                            "aria-selected": "false",
                                            onClick: ()=>choose(p),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    name: "pin",
                                                    size: 16
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                                    lineNumber: 168,
                                                    columnNumber: 213
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: p.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                                    lineNumber: 168,
                                                    columnNumber: 242
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["regionLabels"][p.region]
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
                    cover && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ex-cover",
                        "data-s": cover.status,
                        "aria-live": "polite",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    cover.status === "likely" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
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
                                    cover.status === "outside" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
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
                                    cover.status === "unsure" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                className: "x-btn x-btn-ghost",
                                train: cover.status === "outside" ? "online" : "home",
                                town: cover.label,
                                children: [
                                    cover.status === "outside" ? "Ask about online" : "Ask Nick",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                    layout === "band" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$RegionRoad$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        tabs: tabs,
                        region: region,
                        onPick: pickRegion
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageExplorer.js",
                        lineNumber: 180,
                        columnNumber: 30
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ex-tabs",
                        role: "tablist",
                        "aria-label": "Region",
                        children: tabs.map(([id, name, n])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                role: "tab",
                                "aria-selected": region === id,
                                onClick: ()=>pickRegion(id),
                                children: [
                                    name,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ex-b",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "ex-all",
                        "aria-expanded": list,
                        onClick: ()=>setList((v)=>!v),
                        children: [
                            list ? "Hide the list" : `View all ${region === "all" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].length : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["regionCounts"][region]} towns`,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                    list && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "ex-list",
                        "aria-label": "All places covered",
                        children: shown.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    "data-town": !!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["towns"][p.slug],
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ex-card",
                        "aria-live": "polite",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                name: "pin",
                                size: 26
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 191,
                                columnNumber: 11
                            }, this),
                            sel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: sel.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 193,
                                        columnNumber: 18
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["regionLabels"][sel.region],
                                            sel.slug === "axminster" ? " · Nick's home base" : ` · about ${Math.max(1, Math.round((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["miles"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB"], sel)))} miles from Axminster`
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
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Pick a place"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 194,
                                        columnNumber: 20
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ex-cta",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                className: "x-btn x-btn-primary",
                                train: sel ? "home" : undefined,
                                town: sel?.name,
                                "data-magnetic": true,
                                children: [
                                    sel ? `Book in ${sel.name}` : "Check my area and book",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                            hubOf && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["towns"][hubOf.slug] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                className: "x-link",
                                href: `/areas/${hubOf.slug}`,
                                children: [
                                    hubOf.name,
                                    " guide ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 198,
                                        columnNumber: 115
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 198,
                                columnNumber: 41
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                className: "x-link",
                                href: guidesHref,
                                children: [
                                    guidesLabel,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageExplorer.js",
                                        lineNumber: 198,
                                        columnNumber: 213
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 198,
                                columnNumber: 156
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ex-map",
                ref: box,
                "data-zoomed": view.k > 1.05,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: `${x0} ${y0} ${vw} ${vh}`,
                        preserveAspectRatio: "none",
                        role: "group",
                        "aria-label": `Map of the ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].length} towns and villages Nick covers, all connected to Axminster`,
                        onPointerDown: onDown,
                        onPointerMove: onMove,
                        onPointerUp: onUp,
                        onPointerCancel: onUp,
                        onDoubleClick: (e)=>{
                            const r = box.current.getBoundingClientRect();
                            zoomAt(e.clientX - r.left, e.clientY - r.top, 1.8);
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                                        id: "ex-sea",
                                        x1: "0",
                                        y1: "0",
                                        x2: "0",
                                        y2: "1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                offset: "0",
                                                style: {
                                                    stopColor: "var(--ex-sea1)"
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CoverageExplorer.js",
                                                lineNumber: 206,
                                                columnNumber: 69
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("radialGradient", {
                                        id: "ex-glow",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                offset: "0",
                                                stopColor: "#008cff",
                                                stopOpacity: ".5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CoverageExplorer.js",
                                                lineNumber: 207,
                                                columnNumber: 42
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: "-700",
                                y: "-700",
                                width: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["W"] + 1400,
                                height: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["H"] + 1400,
                                style: {
                                    fill: "var(--ex-land)"
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 209,
                                columnNumber: 11
                            }, this),
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["regionIds"].map((id)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    className: "ex-zone",
                                    d: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["zones"][id].d,
                                    "data-on": region === id,
                                    "data-dim": region !== "all" && region !== id
                                }, id, false, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 210,
                                    columnNumber: 34
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "ex-sea",
                                d: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["seaPath"],
                                fill: "url(#ex-sea)"
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 211,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "ex-shore-glow",
                                d: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["coastLine"]
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 212,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "ex-shore",
                                d: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["coastLine"]
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageExplorer.js",
                                lineNumber: 213,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB_XY"][0],
                                cy: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB_XY"][1],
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
                            ].map(([r, t], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                    className: "ex-rg",
                                    style: {
                                        "--i": i
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            className: "ex-ring",
                                            "data-out": true,
                                            cx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB_XY"][0],
                                            cy: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB_XY"][1],
                                            r: r
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CoverageExplorer.js",
                                            lineNumber: 217,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            x: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB_XY"][0] + Math.cos(1.05) * r,
                                            y: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB_XY"][1] + Math.sin(1.05) * r + 4 * u,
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "ex-ripples",
                                children: [
                                    0,
                                    1,
                                    2
                                ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        className: "ex-rip",
                                        cx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB_XY"][0],
                                        cy: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB_XY"][1],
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "ex-edges",
                                children: edges.map((e)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "ex-links",
                                children: link.map(([f, t], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "ex-labels",
                                style: {
                                    opacity: view.k > 2.4 ? 0 : 1
                                },
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["regionIds"].filter((id)=>id !== "exeter").map((id)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                        x: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["zones"][id].cx + labelAt[id][0],
                                        y: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["zones"][id].cy + labelAt[id][1],
                                        style: {
                                            fontSize: `${12 * u}px`,
                                            letterSpacing: `${0.4 * 12 * u}px`
                                        },
                                        "data-dim": region !== "all" && region !== id,
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["regionLabels"][id].toUpperCase()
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
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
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
                                    "aria-label": `${p.name}, ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["regionLabels"][p.region]}`,
                                    "aria-pressed": isSel,
                                    onFocus: ()=>n.town && setHover(p.slug),
                                    onBlur: ()=>setHover(null),
                                    onKeyDown: (e)=>(e.key === "Enter" || e.key === " ") && (e.preventDefault(), choose(p)),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            className: "ex-hit",
                                            r: "18"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CoverageExplorer.js",
                                            lineNumber: 234,
                                            columnNumber: 17
                                        }, this),
                                        (isHub || isCur) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            className: "ex-pulse",
                                            r: isHub ? 16 : 11
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CoverageExplorer.js",
                                            lineNumber: 235,
                                            columnNumber: 38
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            className: "ex-dot",
                                            r: isHub ? 10 : n.town ? 6.5 : 4.2
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CoverageExplorer.js",
                                            lineNumber: 236,
                                            columnNumber: 17
                                        }, this),
                                        isHub && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            className: "ex-core",
                                            r: "4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CoverageExplorer.js",
                                            lineNumber: 237,
                                            columnNumber: 27
                                        }, this),
                                        labelled(n) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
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
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "ex-pop",
                            style: {
                                left: popLeft,
                                top: Math.max(78, py)
                            },
                            "data-sel": sel?.slug === cur.slug,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: cur.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 246,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["regionLabels"][cur.region],
                                        cur.slug === "axminster" ? " · Nick's home base" : ` · about ${Math.max(1, Math.round((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["miles"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB"], cur)))} miles from Axminster`
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CoverageExplorer.js",
                                    lineNumber: 247,
                                    columnNumber: 13
                                }, this),
                                sel?.slug === cur.slug && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                    className: "ex-pop-go",
                                    train: "home",
                                    town: cur.name,
                                    children: [
                                        "Book here ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ex-tools",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setTheme((t)=>t === "night" ? "day" : "night"),
                                "aria-label": theme === "night" ? "Switch to the day map" : "Switch to the night map",
                                title: theme === "night" ? "Day map" : "Night map",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Glyph, {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: fullscreen,
                                "aria-label": full ? "Exit full screen" : "Full screen map",
                                title: "Full screen",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Glyph, {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ex-zoom",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>zoomAt(size.w / 2, size.h / 2, 1.7),
                                "aria-label": "Zoom in",
                                title: "Zoom in (or Ctrl + scroll)",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Glyph, {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>zoomAt(size.w / 2, size.h / 2, 1 / 1.7),
                                "aria-label": "Zoom out",
                                title: "Zoom out",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Glyph, {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: reset,
                                "aria-label": "Reset the map",
                                title: "Reset",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Glyph, {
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
}),"[project]/src/components/RegionRoad.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>RegionRoad
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-ssr] (ecmascript)");
"use client";
;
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
    const [picked, setPicked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const { ref, step } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(tabs.length, 2400);
    const chosen = tabs.findIndex(([id])=>id === region);
    const at = picked || chosen > 0 ? chosen : step;
    const gone = stops[at][2];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rr",
        ref: ref,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 500 270",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        className: "rr-verge",
                        d: ROAD
                    }, void 0, false, {
                        fileName: "[project]/src/components/RegionRoad.js",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        className: "rr-tar",
                        d: ROAD
                    }, void 0, false, {
                        fileName: "[project]/src/components/RegionRoad.js",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        className: "rr-lane",
                        d: ROAD
                    }, void 0, false, {
                        fileName: "[project]/src/components/RegionRoad.js",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    stops.map(([x, y], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            className: "rr-post",
                            "data-at": i === at,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: `M${x} ${y}V${y === 170 ? 196 : 74}`
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RegionRoad.js",
                                    lineNumber: 26,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        className: "rr-van",
                        style: {
                            offsetPath: `path("${ROAD}")`,
                            offsetDistance: `${gone}%`
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            transform: "translate(-30 -34)",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    className: "rr-body",
                                    d: "M2 4h36v26H2zM40 11h10l11 11v8H40z"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RegionRoad.js",
                                    lineNumber: 32,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    className: "rr-glass",
                                    d: "M44 15h5l7 7H44z"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RegionRoad.js",
                                    lineNumber: 33,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    className: "rr-stripe",
                                    d: "M2 23h36"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RegionRoad.js",
                                    lineNumber: 34,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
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
                                ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                        transform: `translate(${x} 30)`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                r: "6"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/RegionRoad.js",
                                                lineNumber: 36,
                                                columnNumber: 78
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rr-stops",
                role: "tablist",
                "aria-label": "Region",
                children: tabs.map(([id, name, count], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: count
                            }, void 0, false, {
                                fileName: "[project]/src/components/RegionRoad.js",
                                lineNumber: 44,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
}),"[project]/src/components/areas/ArFx.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ArFx
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function ArFx({ children }) {
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = root.current;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const io = new IntersectionObserver((entries)=>entries.forEach((e)=>{
                if (e.isIntersecting) {
                    e.target.classList.add("in");
                    io.unobserve(e.target);
                }
            }), {
            rootMargin: "0px 0px -10% 0px"
        });
        el.querySelectorAll("[data-a]").forEach((n)=>io.observe(n));
        el.dataset.ready = "";
        return ()=>{
            io.disconnect();
            delete el.dataset.ready;
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: root,
        className: "ar",
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/areas/ArFx.js",
        lineNumber: 19,
        columnNumber: 10
    }, this);
}
}),"[project]/src/components/areas/Postcards.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Postcards
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const cards = [
    [
        "axminster",
        "Axminster",
        "Home base",
        "/photos/client-window.jpg"
    ],
    [
        "honiton",
        "Honiton",
        "Under the Blackdown Hills",
        "/photos/client-garden-floor.jpg"
    ],
    [
        "sidmouth",
        "Sidmouth",
        "Seafront and Sid valley",
        "/photos/coast-bands.jpg"
    ],
    [
        "lyme-regis",
        "Lyme Regis",
        "Hills above the bay",
        "/photos/coast-press.jpg"
    ]
];
function Postcards() {
    const { ref, step, go } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(cards.length, 3200);
    const top = step % cards.length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pc",
        ref: ref,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                children: cards.map(([slug, name, line, photo], i)=>{
                    const d = (i - top + cards.length) % cards.length;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        "data-d": d,
                        style: {
                            "--d": d
                        },
                        inert: d !== 0 || undefined,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: `/areas/${slug}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "pc-ph",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                        src: photo,
                                        alt: "",
                                        fill: true,
                                        sizes: "(max-width: 900px) 80vw, 420px",
                                        loading: "eager"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/Postcards.js",
                                        lineNumber: 26,
                                        columnNumber: 41
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/areas/Postcards.js",
                                    lineNumber: 26,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "pc-text",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                            children: line
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/Postcards.js",
                                            lineNumber: 27,
                                            columnNumber: 43
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/Postcards.js",
                                            lineNumber: 27,
                                            columnNumber: 64
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/areas/Postcards.js",
                                    lineNumber: 27,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "pc-stamp",
                                    "aria-hidden": "true",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            name: "pin",
                                            size: 22
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/Postcards.js",
                                            lineNumber: 28,
                                            columnNumber: 63
                                        }, this),
                                        "NK"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/areas/Postcards.js",
                                    lineNumber: 28,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/areas/Postcards.js",
                            lineNumber: 25,
                            columnNumber: 15
                        }, this)
                    }, slug, false, {
                        fileName: "[project]/src/components/areas/Postcards.js",
                        lineNumber: 24,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/areas/Postcards.js",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pc-dots",
                children: cards.map(([slug, name], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-label": `Show ${name}`,
                        "aria-pressed": i === top,
                        onClick: ()=>go(i)
                    }, slug, false, {
                        fileName: "[project]/src/components/areas/Postcards.js",
                        lineNumber: 35,
                        columnNumber: 41
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/areas/Postcards.js",
                lineNumber: 34,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/areas/Postcards.js",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/areas/Ruler.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Ruler
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/areas.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/geo.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
const list = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].filter((p)=>p.slug !== "axminster").map((p)=>({
        ...p,
        mi: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["miles"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HUB"], p)
    })).sort((a, b)=>a.mi - b.mi);
const MAX = Math.ceil(list.at(-1).mi);
const stops = [
    3,
    8,
    14,
    MAX
];
const SHOW = 18; // the newest arrivals are the interesting ones
function Ruler() {
    const [pick, setPick] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const { ref, step } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(stops.length, 2600);
    const reach = pick ?? stops[step];
    const inside = list.filter((p)=>p.mi <= reach);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "ru",
        ref: ref,
        style: {
            "--f": (reach - 1) / (MAX - 1)
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "ru-read",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: reach
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/Ruler.js",
                        lineNumber: 21,
                        columnNumber: 30
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "miles from Axminster",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/src/components/areas/Ruler.js",
                                lineNumber: 21,
                                columnNumber: 80
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: [
                                    inside.length,
                                    " places"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/Ruler.js",
                                lineNumber: 21,
                                columnNumber: 86
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/Ruler.js",
                        lineNumber: 21,
                        columnNumber: 54
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/areas/Ruler.js",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ru-track",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "range",
                        min: "1",
                        max: MAX,
                        value: reach,
                        "aria-label": "Distance from Axminster in miles",
                        onChange: (e)=>setPick(Number(e.target.value))
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/Ruler.js",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ru-ticks",
                        "aria-hidden": "true",
                        children: Array.from({
                            length: MAX
                        }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                "data-on": i < reach,
                                "data-big": (i + 1) % 5 === 0
                            }, i, false, {
                                fileName: "[project]/src/components/areas/Ruler.js",
                                lineNumber: 24,
                                columnNumber: 93
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/Ruler.js",
                        lineNumber: 24,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/areas/Ruler.js",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "ru-towns",
                children: [
                    inside.slice(-SHOW).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: `/areas/${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hubFor"])(p).slug}`,
                                children: [
                                    p.name,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: [
                                            Math.round(p.mi),
                                            " mi"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/areas/Ruler.js",
                                        lineNumber: 27,
                                        columnNumber: 106
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/Ruler.js",
                                lineNumber: 27,
                                columnNumber: 58
                            }, this)
                        }, p.slug, false, {
                            fileName: "[project]/src/components/areas/Ruler.js",
                            lineNumber: 27,
                            columnNumber: 41
                        }, this)),
                    inside.length > SHOW && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "ru-more",
                        children: [
                            "and ",
                            inside.length - SHOW,
                            " closer to base"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/Ruler.js",
                        lineNumber: 28,
                        columnNumber: 34
                    }, this),
                    inside.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "ru-more",
                        children: "Just Axminster itself."
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/Ruler.js",
                        lineNumber: 29,
                        columnNumber: 33
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/areas/Ruler.js",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "ar-fine",
                children: "Approximate straight-line distances. What counts is about 45 minutes' drive, so ask if you are near the edge."
            }, void 0, false, {
                fileName: "[project]/src/components/areas/Ruler.js",
                lineNumber: 31,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/areas/Ruler.js",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/private/useAutoStep.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>useAutoStep
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
const query = "(prefers-reduced-motion: reduce)";
const subscribe = (cb)=>{
    const m = window.matchMedia(query);
    m.addEventListener("change", cb);
    return ()=>m.removeEventListener("change", cb);
};
function useAutoStep(count, ms, visible = 0.25) {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [play, setPlay] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const still = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, ()=>window.matchMedia(query).matches, ()=>false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (still) return;
        const io = new IntersectionObserver(([e])=>{
            if (e.intersectionRatio >= visible) setPlay(true);
            else if (e.intersectionRatio === 0) {
                setPlay(false);
                setStep(0);
            }
        }, {
            threshold: [
                0,
                visible
            ]
        });
        io.observe(ref.current);
        return ()=>io.disconnect();
    }, [
        still,
        visible
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!play) return;
        const id = setTimeout(()=>setStep((s)=>(s + 1) % count), ms);
        return ()=>clearTimeout(id);
    }, [
        play,
        step,
        count,
        ms
    ]);
    return {
        ref,
        step: still ? count - 1 : step,
        play,
        still,
        go: setStep
    };
}
}),"[project]/src/lib/geo.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/areas.js [app-ssr] (ecmascript)");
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
const HUB = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].find((p)=>p.slug === "axminster");
const HUB_XY = proj(HUB);
// A hand-drawn approximation of the English Channel coast, [lng, lat].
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
    const pts = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].filter((p)=>p.region === id).map(proj);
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
const clusters = Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["towns"]).map((slug)=>{
    const villages = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["villagesNear"])(slug);
    if (villages.length < 3) return null;
    const hub = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["places"].find((p)=>p.slug === slug);
    const pts = villages.map(proj);
    return {
        hub,
        villages,
        cx: pts.reduce((s, p)=>s + p[0], 0) / pts.length,
        cy: pts.reduce((s, p)=>s + p[1], 0) / pts.length
    };
}).filter(Boolean);
const clusteredSlugs = new Set(clusters.flatMap((c)=>c.villages.map((v)=>v.slug)));
})];})()

//# sourceMappingURL=src_1myaxgrau0g0a._.js.map