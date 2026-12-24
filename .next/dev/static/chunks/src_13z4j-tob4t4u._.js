(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/home/CoverageScene.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CoverageScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/CoverageMap.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/areas.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
    ...Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regionLabels"]).map(([id, name])=>[
            id,
            name,
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regionCounts"][id]
        ])
];
function CoverageScene() {
    _s();
    const [region, setRegion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [sel, setSel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [auto, setAuto] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // When nobody is hovering, the map walks through the main towns by itself.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CoverageScene.useEffect": ()=>{
            if (active || sel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const main = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].filter({
                "CoverageScene.useEffect.main": (p)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["towns"][p.slug]?.tier === 1
            }["CoverageScene.useEffect.main"]);
            let n = 0;
            const id = setInterval({
                "CoverageScene.useEffect.id": ()=>{
                    setAuto(main[n % main.length].slug);
                    n++;
                }
            }["CoverageScene.useEffect.id"], 1700);
            return ({
                "CoverageScene.useEffect": ()=>clearInterval(id)
            })["CoverageScene.useEffect"];
        }
    }["CoverageScene.useEffect"], [
        active,
        sel
    ]);
    const list = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CoverageScene.useMemo[list]": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["places"].filter({
                "CoverageScene.useMemo[list]": (p)=>(region === "all" || p.region === region) && p.name.toLowerCase().includes(q.trim().toLowerCase())
            }["CoverageScene.useMemo[list]"])
    }["CoverageScene.useMemo[list]"], [
        region,
        q
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "cv",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cv-side",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "cv-tabs",
                        role: "tablist",
                        "aria-label": "Region",
                        children: tabs.map(([id, name, n])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                role: "tab",
                                "aria-selected": region === id,
                                onClick: ()=>setRegion(id),
                                children: [
                                    name,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: n
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/CoverageScene.js",
                                        lineNumber: 31,
                                        columnNumber: 134
                                    }, this)
                                ]
                            }, id, true, {
                                fileName: "[project]/src/components/home/CoverageScene.js",
                                lineNumber: 31,
                                columnNumber: 40
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/CoverageScene.js",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "cv-search",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "pin",
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/CoverageScene.js",
                                lineNumber: 33,
                                columnNumber: 38
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: q,
                                onChange: (e)=>setQ(e.target.value),
                                placeholder: "Search your town or village",
                                "aria-label": "Search towns and villages",
                                autoComplete: "off"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/CoverageScene.js",
                                lineNumber: 33,
                                columnNumber: 67
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/CoverageScene.js",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "cv-list",
                        "aria-label": "Places covered",
                        children: [
                            list.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "data-town": !!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["towns"][p.slug],
                                        "aria-pressed": sel?.slug === p.slug,
                                        onMouseEnter: ()=>setActive(p.slug),
                                        onMouseLeave: ()=>setActive(null),
                                        onFocus: ()=>setActive(p.slug),
                                        onBlur: ()=>setActive(null),
                                        onClick: ()=>setSel(p),
                                        children: p.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/CoverageScene.js",
                                        lineNumber: 37,
                                        columnNumber: 15
                                    }, this)
                                }, p.slug, false, {
                                    fileName: "[project]/src/components/home/CoverageScene.js",
                                    lineNumber: 36,
                                    columnNumber: 13
                                }, this)),
                            !list.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "cv-none",
                                children: "Not listed? Online coaching reaches you anywhere."
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/CoverageScene.js",
                                lineNumber: 40,
                                columnNumber: 28
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/CoverageScene.js",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "cv-cta",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                className: "x-btn x-btn-primary",
                                train: sel ? "home" : undefined,
                                town: sel?.name,
                                children: [
                                    sel ? `Book in ${sel.name}` : "Check my area and book",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/CoverageScene.js",
                                        lineNumber: 43,
                                        columnNumber: 165
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/CoverageScene.js",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                className: "x-link x-link-light",
                                href: "/areas",
                                children: [
                                    "Area guides ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/CoverageScene.js",
                                        lineNumber: 44,
                                        columnNumber: 75
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/CoverageScene.js",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/CoverageScene.js",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/CoverageScene.js",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CoverageMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                className: "mp-dark",
                region: region,
                active: active ?? auto,
                onActive: setActive,
                selected: sel?.slug,
                onSelect: setSel
            }, void 0, false, {
                fileName: "[project]/src/components/home/CoverageScene.js",
                lineNumber: 47,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/CoverageScene.js",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
_s(CoverageScene, "lN7nJsa96vWXM7Kl7aVqcJaExo0=");
_c = CoverageScene;
var _c;
__turbopack_context__.k.register(_c, "CoverageScene");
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
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    className: "x-btn x-btn-outline",
                                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["waLink"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["waMessages"].private),
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            name: "chat",
                                            size: 18
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/NickComes.js",
                                            lineNumber: 43,
                                            columnNumber: 124
                                        }, this),
                                        " WhatsApp"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/NickComes.js",
                                    lineNumber: 43,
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
}),"[project]/src/components/home/ProgrammePicker.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ProgrammePicker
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
const items = [
    {
        id: "awaken",
        name: "Awaken",
        days: 30,
        text: "Establish momentum. A first routine, and the confidence to keep going."
    },
    {
        id: "build",
        name: "Build",
        days: 60,
        text: "Develop consistency. Strengthen the habits that make progress last."
    },
    {
        id: "transform",
        name: "Transform",
        days: 90,
        text: "Sustainable change, with longer and closer personal support."
    }
];
function ProgrammePicker() {
    _s();
    const [i, setI] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [hold, setHold] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProgrammePicker.useEffect": ()=>{
            if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const id = setInterval({
                "ProgrammePicker.useEffect.id": ()=>setI({
                        "ProgrammePicker.useEffect.id": (n)=>(n + 1) % items.length
                    }["ProgrammePicker.useEffect.id"])
            }["ProgrammePicker.useEffect.id"], 3600);
            return ({
                "ProgrammePicker.useEffect": ()=>clearInterval(id)
            })["ProgrammePicker.useEffect"];
        }
    }["ProgrammePicker.useEffect"], [
        hold
    ]);
    const p = items[i];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pk",
        onMouseEnter: ()=>setHold(true),
        onMouseLeave: ()=>setHold(false),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pk-rings",
                role: "radiogroup",
                "aria-label": "Programme length",
                children: items.map((o, n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        role: "radio",
                        "aria-checked": n === i,
                        onClick: ()=>setI(n),
                        style: {
                            "--f": o.days / 90
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 100 100",
                                "aria-hidden": "true",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        className: "t",
                                        cx: "50",
                                        cy: "50",
                                        r: "44"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/ProgrammePicker.js",
                                        lineNumber: 27,
                                        columnNumber: 59
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        className: "f",
                                        cx: "50",
                                        cy: "50",
                                        r: "44",
                                        pathLength: "100"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/ProgrammePicker.js",
                                        lineNumber: 27,
                                        columnNumber: 106
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/ProgrammePicker.js",
                                lineNumber: 27,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: o.days
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/ProgrammePicker.js",
                                lineNumber: 28,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "days"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/ProgrammePicker.js",
                                lineNumber: 28,
                                columnNumber: 38
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: o.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/ProgrammePicker.js",
                                lineNumber: 28,
                                columnNumber: 57
                            }, this)
                        ]
                    }, o.id, true, {
                        fileName: "[project]/src/components/home/ProgrammePicker.js",
                        lineNumber: 26,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/home/ProgrammePicker.js",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "pk-text",
                children: p.text
            }, p.id, false, {
                fileName: "[project]/src/components/home/ProgrammePicker.js",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                className: "x-btn x-btn-white",
                service: `${p.name} ${p.days}`,
                children: [
                    "Talk to Nick about ",
                    p.name,
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        name: "arrow",
                        size: 18
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/ProgrammePicker.js",
                        lineNumber: 33,
                        columnNumber: 112
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/ProgrammePicker.js",
                lineNumber: 33,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/ProgrammePicker.js",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
_s(ProgrammePicker, "DC8fvl5cVVbbj5KNdBm15+wcY8M=");
_c = ProgrammePicker;
var _c;
__turbopack_context__.k.register(_c, "ProgrammePicker");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/home/QuickAnswers.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>QuickAnswers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/site.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function QuickAnswers({ items }) {
    _s();
    const [i, setI] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [hold, setHold] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QuickAnswers.useEffect": ()=>{
            if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const id = setInterval({
                "QuickAnswers.useEffect.id": ()=>setI({
                        "QuickAnswers.useEffect.id": (n)=>(n + 1) % items.length
                    }["QuickAnswers.useEffect.id"])
            }["QuickAnswers.useEffect.id"], 7000);
            return ({
                "QuickAnswers.useEffect": ()=>clearInterval(id)
            })["QuickAnswers.useEffect"];
        }
    }["QuickAnswers.useEffect"], [
        hold,
        items.length
    ]);
    const f = items[i];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "qa",
        onMouseEnter: ()=>setHold(true),
        onMouseLeave: ()=>setHold(false),
        onFocus: ()=>setHold(true),
        onBlur: ()=>setHold(false),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "qa-card",
                "aria-live": "polite",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "qa-q",
                        children: f.q
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/QuickAnswers.js",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "qa-a",
                        children: f.a
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/QuickAnswers.js",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "x-btn x-btn-white",
                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["waLink"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["waMessages"].default),
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "chat",
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickAnswers.js",
                                lineNumber: 21,
                                columnNumber: 118
                            }, this),
                            " Ask Nick on WhatsApp"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/QuickAnswers.js",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        className: "qa-bar",
                        "data-hold": hold
                    }, `${i}-${hold}`, false, {
                        fileName: "[project]/src/components/home/QuickAnswers.js",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this)
                ]
            }, i, true, {
                fileName: "[project]/src/components/home/QuickAnswers.js",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "qa-list",
                role: "tablist",
                "aria-label": "Questions",
                children: items.map((x, n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        role: "presentation",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            role: "tab",
                            "aria-selected": n === i,
                            onClick: ()=>setI(n),
                            children: x.q
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/QuickAnswers.js",
                            lineNumber: 25,
                            columnNumber: 64
                        }, this)
                    }, x.q, false, {
                        fileName: "[project]/src/components/home/QuickAnswers.js",
                        lineNumber: 25,
                        columnNumber: 30
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/home/QuickAnswers.js",
                lineNumber: 24,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/QuickAnswers.js",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_s(QuickAnswers, "DC8fvl5cVVbbj5KNdBm15+wcY8M=");
_c = QuickAnswers;
var _c;
__turbopack_context__.k.register(_c, "QuickAnswers");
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-client] (ecmascript)");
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
const towns = [
    "Axminster",
    "Honiton",
    "Sidmouth",
    "Seaton",
    "Lyme Regis",
    "Bridport",
    "Chard",
    "Exeter"
];
const stepIcon = {
    kind: "dumbbell",
    where: "pin",
    when: "calendar",
    you: "phone"
};
const stepLabel = {
    kind: "Choose",
    where: "Where",
    when: "When",
    you: "You"
};
const whens = [
    "Mornings",
    "Afternoons",
    "Evenings",
    "Weekends",
    "Any time"
];
function QuickBook() {
    _s();
    const uid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const open = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnquire"])();
    const top = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const moved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const [a, setA] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        kind: "",
        town: "",
        when: [],
        name: "",
        contact: "",
        method: "WhatsApp"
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
    const flow = kind && kind.id !== "home" ? [
        "kind",
        "when",
        "you"
    ] : [
        "kind",
        "where",
        "when",
        "you"
    ];
    const cur = flow[step];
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
        if (!/^\+?[\d\s()-]{10,17}$/.test(a.contact.trim())) err.contact = "Please enter a phone number, e.g. 07700 123456.";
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
                method: a.method,
                train: kind.train,
                town: a.town,
                coverage: a.town ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["checkCoverage"])(a.town).status : "",
                service: kind.service,
                times: a.when.join(", "),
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
    const message = `Hi Nick, I'm ${a.name || "interested in coaching"}.\nI'd like: ${kind?.service ?? "a free chat"}${a.town ? `\nLocation: ${a.town}` : ""}${a.when.length ? `\nBest times: ${a.when.join(", ")}` : ""}`;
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
                        cur === "where" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "qb-q",
                                    ref: top,
                                    tabIndex: -1,
                                    children: "Where are you based?"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 89,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "qb-chips",
                                    children: [
                                        towns.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                "aria-pressed": a.town === t,
                                                onClick: ()=>{
                                                    set({
                                                        town: t
                                                    });
                                                    go(step + 1);
                                                },
                                                children: t
                                            }, t, false, {
                                                fileName: "[project]/src/components/home/QuickBook.js",
                                                lineNumber: 91,
                                                columnNumber: 33
                                            }, this)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            "aria-pressed": a.town === "Elsewhere",
                                            onClick: ()=>{
                                                set({
                                                    town: "Elsewhere"
                                                });
                                                go(step + 1);
                                            },
                                            children: "Somewhere else"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/QuickBook.js",
                                            lineNumber: 92,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 90,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    className: "qb-input",
                                    "aria-label": "Or type your town or postcode",
                                    placeholder: "Or type your town or postcode",
                                    autoComplete: "postal-code",
                                    value: towns.includes(a.town) || a.town === "Elsewhere" ? "" : a.town,
                                    onChange: (e)=>set({
                                            town: e.target.value
                                        })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 94,
                                    columnNumber: 13
                                }, this),
                                a.town && !towns.includes(a.town) && a.town !== "Elsewhere" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "x-btn x-btn-primary qb-go",
                                    onClick: ()=>go(step + 1),
                                    children: [
                                        "Continue ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            name: "arrow",
                                            size: 18
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/QuickBook.js",
                                            lineNumber: 95,
                                            columnNumber: 175
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 95,
                                    columnNumber: 77
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/QuickBook.js",
                            lineNumber: 88,
                            columnNumber: 32
                        }, this),
                        cur === "when" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "qb-q",
                                    ref: top,
                                    tabIndex: -1,
                                    children: "When suits you?"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 98,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "qb-chips",
                                    children: whens.map((w)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            "aria-pressed": a.when.includes(w),
                                            onClick: ()=>set({
                                                    when: a.when.includes(w) ? a.when.filter((x)=>x !== w) : [
                                                        ...a.when,
                                                        w
                                                    ]
                                                }),
                                            children: w
                                        }, w, false, {
                                            fileName: "[project]/src/components/home/QuickBook.js",
                                            lineNumber: 100,
                                            columnNumber: 33
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 99,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "x-btn x-btn-primary qb-go",
                                    onClick: ()=>go(step + 1),
                                    children: [
                                        a.when.length ? "Continue" : "Skip",
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            name: "arrow",
                                            size: 18
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/QuickBook.js",
                                            lineNumber: 102,
                                            columnNumber: 140
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 102,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/QuickBook.js",
                            lineNumber: 97,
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
                                    lineNumber: 106,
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
                                    lineNumber: 107,
                                    columnNumber: 15
                                }, this),
                                errors.name && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "qb-err",
                                    role: "alert",
                                    children: errors.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 108,
                                    columnNumber: 31
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    id: `${uid}-contact`,
                                    className: "qb-input",
                                    type: "tel",
                                    placeholder: "Mobile number",
                                    "aria-label": "Mobile number",
                                    autoComplete: "tel",
                                    value: a.contact,
                                    onChange: (e)=>set({
                                            contact: e.target.value
                                        }),
                                    "aria-invalid": !!errors.contact
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 109,
                                    columnNumber: 15
                                }, this),
                                errors.contact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "qb-err",
                                    role: "alert",
                                    children: errors.contact
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 110,
                                    columnNumber: 34
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "qb-seg",
                                    role: "group",
                                    "aria-label": "Contact me on",
                                    children: [
                                        "WhatsApp",
                                        "Phone"
                                    ].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            "aria-pressed": a.method === m,
                                            onClick: ()=>set({
                                                    method: m
                                                }),
                                            children: m
                                        }, m, false, {
                                            fileName: "[project]/src/components/home/QuickBook.js",
                                            lineNumber: 111,
                                            columnNumber: 113
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 111,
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
                                    lineNumber: 112,
                                    columnNumber: 15
                                }, this),
                                status === "error" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "qb-err",
                                    role: "alert",
                                    children: [
                                        "Something went wrong. Please try again or ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["waLink"])(message),
                                            children: "WhatsApp Nick"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/QuickBook.js",
                                            lineNumber: 113,
                                            columnNumber: 115
                                        }, this),
                                        "."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 113,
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
                                                lineNumber: 114,
                                                columnNumber: 119
                                            }, this),
                                            " Sending"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/QuickBook.js",
                                        lineNumber: 114,
                                        columnNumber: 117
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            "Book my free call ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                name: "arrow",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/QuickBook.js",
                                                lineNumber: 114,
                                                columnNumber: 181
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/QuickBook.js",
                                        lineNumber: 114,
                                        columnNumber: 161
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 114,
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
                                            lineNumber: 115,
                                            columnNumber: 38
                                        }, this),
                                        " Private. Used only to reply to you."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 115,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/QuickBook.js",
                            lineNumber: 105,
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
                    children: [
                        step > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>go(step - 1),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    name: "back",
                                    size: 14
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 121,
                                    columnNumber: 74
                                }, this),
                                " Back"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/QuickBook.js",
                            lineNumber: 121,
                            columnNumber: 23
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                            fileName: "[project]/src/components/home/QuickBook.js",
                            lineNumber: 121,
                            columnNumber: 121
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>open({
                                    train: kind?.train,
                                    town: a.town,
                                    service: kind?.service
                                }),
                            children: [
                                "More options: times, programmes ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    name: "arrow",
                                    size: 14
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/QuickBook.js",
                                    lineNumber: 122,
                                    columnNumber: 148
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/QuickBook.js",
                            lineNumber: 122,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/QuickBook.js",
                    lineNumber: 120,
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
                        lineNumber: 126,
                        columnNumber: 40
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/QuickBook.js",
                    lineNumber: 126,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "qb-q",
                    ref: top,
                    tabIndex: -1,
                    children: delivered ? `Thank you, ${a.name}.` : `Nearly there, ${a.name}.`
                }, void 0, false, {
                    fileName: "[project]/src/components/home/QuickBook.js",
                    lineNumber: 127,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: delivered ? "Nick will be in touch to arrange your free call." : "The form isn't connected to Nick's inbox yet, so nothing was sent. Use WhatsApp to reach him now."
                }, void 0, false, {
                    fileName: "[project]/src/components/home/QuickBook.js",
                    lineNumber: 128,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    className: "x-btn x-btn-primary",
                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["waLink"])(message),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            name: "chat",
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/QuickBook.js",
                            lineNumber: 129,
                            columnNumber: 111
                        }, this),
                        " ",
                        delivered ? "Say hello on WhatsApp" : "Send on WhatsApp"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/QuickBook.js",
                    lineNumber: 129,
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
                            lineNumber: 130,
                            columnNumber: 56
                        }, this),
                        " Or call ",
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].phoneDisplay
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/QuickBook.js",
                    lineNumber: 130,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/QuickBook.js",
            lineNumber: 125,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/QuickBook.js",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
_s(QuickBook, "55057d7EBCQI9icyDCGKNxD6A0I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEnquire"]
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
function Services() {
    _s();
    const [i, setI] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [hold, setHold] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Services.useEffect": ()=>{
            if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const id = setInterval({
                "Services.useEffect.id": ()=>setI({
                        "Services.useEffect.id": (n)=>(n + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serviceOptions"].length
                    }["Services.useEffect.id"])
            }["Services.useEffect.id"], 5500);
            return ({
                "Services.useEffect": ()=>clearInterval(id)
            })["Services.useEffect"];
        }
    }["Services.useEffect"], [
        hold
    ]);
    const s = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serviceOptions"][i];
    const [text, points] = detail[s.id];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "svx",
        onMouseEnter: ()=>setHold(true),
        onMouseLeave: ()=>setHold(false),
        onFocus: ()=>setHold(true),
        onBlur: ()=>setHold(false),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "svx-tabs",
                role: "tablist",
                "aria-label": "Ways to train",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serviceOptions"].map((o, n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        role: "tab",
                        "aria-selected": n === i,
                        "aria-controls": "svx-panel",
                        id: `svx-t-${n}`,
                        onClick: ()=>setI(n),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    name: o.icon,
                                    size: 18
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/Services.js",
                                    lineNumber: 34,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Services.js",
                                lineNumber: 34,
                                columnNumber: 13
                            }, this),
                            o.title
                        ]
                    }, o.id, true, {
                        fileName: "[project]/src/components/home/Services.js",
                        lineNumber: 33,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/home/Services.js",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                className: "svx-bar",
                "data-hold": hold
            }, `${i}-${hold}`, false, {
                fileName: "[project]/src/components/home/Services.js",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "svx-panel",
                id: "svx-panel",
                role: "tabpanel",
                "aria-labelledby": `svx-t-${i}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "svx-photo",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: s.img,
                                alt: "",
                                fill: true,
                                sizes: "(max-width: 900px) 100vw, 46vw"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Services.js",
                                lineNumber: 40,
                                columnNumber: 36
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: s.sub
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Services.js",
                                lineNumber: 40,
                                columnNumber: 108
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/Services.js",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "svx-body",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: s.title
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Services.js",
                                lineNumber: 42,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: text
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Services.js",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                children: points.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                name: "check",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/Services.js",
                                                lineNumber: 44,
                                                columnNumber: 46
                                            }, this),
                                            p
                                        ]
                                    }, p, true, {
                                        fileName: "[project]/src/components/home/Services.js",
                                        lineNumber: 44,
                                        columnNumber: 34
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Services.js",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                className: "x-btn x-btn-primary",
                                train: s.train,
                                service: s.title,
                                children: [
                                    "Book this ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/Services.js",
                                        lineNumber: 45,
                                        columnNumber: 102
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/Services.js",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/Services.js",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this)
                ]
            }, s.id, true, {
                fileName: "[project]/src/components/home/Services.js",
                lineNumber: 39,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/Services.js",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
_s(Services, "DC8fvl5cVVbbj5KNdBm15+wcY8M=");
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
const kit = [
    "Dumbbells",
    "Kettlebells",
    "TRX",
    "Bands",
    "Slam balls",
    "Boxing"
];
const clock = (s)=>`${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
function StepsFilm() {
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
                        lineNumber: 62,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sf-eyebrow sf-eyebrow-l",
                        children: "Getting started"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            "Book in ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                className: "sf-br"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 64,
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
                                        lineNumber: 64,
                                        columnNumber: 90
                                    }, this),
                                    "your door."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 64,
                                columnNumber: 55
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "sf-pills",
                        children: [
                            "Free",
                            "15 minutes",
                            "No pressure"
                        ].map((t, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                style: {
                                    "--k": k
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "check",
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                        lineNumber: 65,
                                        columnNumber: 120
                                    }, this),
                                    t
                                ]
                            }, t, true, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 65,
                                columnNumber: 87
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sf-kit",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Nick brings"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                children: kit.map((t, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        style: {
                                            "--k": k
                                        },
                                        children: t
                                    }, t, false, {
                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                        lineNumber: 68,
                                        columnNumber: 34
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 68,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/StepsFilm.js",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sf-vc",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                            lineNumber: 74,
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
                                        lineNumber: 77,
                                        columnNumber: 128
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/StepsFilm.js",
                                    lineNumber: 77,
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
                                    lineNumber: 78,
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
                                            lineNumber: 79,
                                            columnNumber: 113
                                        }, this),
                                        muted ? "Tap for sound" : "Sound on"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/StepsFilm.js",
                                    lineNumber: 79,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/StepsFilm.js",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/StepsFilm.js",
                    lineNumber: 73,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/home/StepsFilm.js",
                lineNumber: 72,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sf-r",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sf-eyebrow",
                        children: "How it works"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                        className: "sf-steps",
                        children: steps.map(([n, title, line], k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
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
                                        lineNumber: 89,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sf-t",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: title
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/StepsFilm.js",
                                                lineNumber: 90,
                                                columnNumber: 38
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: line
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/StepsFilm.js",
                                                lineNumber: 90,
                                                columnNumber: 62
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                        lineNumber: 90,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, n, true, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 88,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sf-act",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                className: "x-btn x-btn-primary sf-cta",
                                "data-magnetic": true,
                                children: [
                                    "Book my free consultation ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/StepsFilm.js",
                                        lineNumber: 95,
                                        columnNumber: 105
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 95,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Free · 15 minutes · no obligation"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/StepsFilm.js",
                                lineNumber: 96,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/StepsFilm.js",
                        lineNumber: 94,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/StepsFilm.js",
                lineNumber: 84,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/StepsFilm.js",
        lineNumber: 60,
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
                ...document.querySelectorAll(".hs, .fin")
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
}),"[project]/src/components/home/Voices.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Voices
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/content.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
// What changed for each person, led by the result. No photographs are tied to anyone's name.
const lead = {
    Angela: [
        "12kg",
        "lost, and far more confidence"
    ],
    Simon: [
        "Convenient",
        "training that comes to him"
    ],
    Laura: [
        "Calm",
        "private, with strength and routine"
    ],
    Brittany: [
        "Structured",
        "confidence she didn't think she had"
    ]
};
function Voices() {
    _s();
    const [i, setI] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [hold, setHold] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Voices.useEffect": ()=>{
            if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const t = setInterval({
                "Voices.useEffect.t": ()=>setI({
                        "Voices.useEffect.t": (n)=>(n + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].length
                    }["Voices.useEffect.t"])
            }["Voices.useEffect.t"], 8000);
            return ({
                "Voices.useEffect": ()=>clearInterval(t)
            })["Voices.useEffect"];
        }
    }["Voices.useEffect"], [
        hold
    ]);
    const t = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"][i];
    const [big, small] = lead[t.name] ?? [
        t.tag,
        ""
    ];
    const go = (d)=>setI((n)=>(n + d + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].length) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].length);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "vx",
        onMouseEnter: ()=>setHold(true),
        onMouseLeave: ()=>setHold(false),
        onFocus: ()=>setHold(true),
        onBlur: ()=>setHold(false),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                "aria-live": "polite",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "vx-big",
                        children: big
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/Voices.js",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "vx-small",
                        children: small
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/Voices.js",
                        lineNumber: 24,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                        children: [
                            "“",
                            t.quote,
                            "”"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/Voices.js",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                        children: [
                            t.name,
                            ", client"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/Voices.js",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "vx-timer",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            "data-hold": hold
                        }, `${i}-${hold}`, false, {
                            fileName: "[project]/src/components/home/Voices.js",
                            lineNumber: 27,
                            columnNumber: 54
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/Voices.js",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this)
                ]
            }, t.name, true, {
                fileName: "[project]/src/components/home/Voices.js",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "vx-tabs",
                role: "tablist",
                "aria-label": "Client stories",
                children: [
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].map((x, n)=>{
                        const [b] = lead[x.name] ?? [
                            x.tag
                        ];
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            role: "tab",
                            "aria-selected": n === i,
                            onClick: ()=>setI(n),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: b
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/Voices.js",
                                    lineNumber: 32,
                                    columnNumber: 98
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                    children: x.tag
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/Voices.js",
                                    lineNumber: 32,
                                    columnNumber: 118
                                }, this)
                            ]
                        }, x.name, true, {
                            fileName: "[project]/src/components/home/Voices.js",
                            lineNumber: 32,
                            columnNumber: 18
                        }, this);
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "vx-nav",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>go(-1),
                                "aria-label": "Previous story",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    name: "back"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/Voices.js",
                                    lineNumber: 34,
                                    columnNumber: 106
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Voices.js",
                                lineNumber: 34,
                                columnNumber: 33
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>go(1),
                                "aria-label": "Next story",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    name: "arrow"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/Voices.js",
                                    lineNumber: 34,
                                    columnNumber: 203
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Voices.js",
                                lineNumber: 34,
                                columnNumber: 135
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/Voices.js",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/Voices.js",
                lineNumber: 29,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/Voices.js",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
_s(Voices, "DC8fvl5cVVbbj5KNdBm15+wcY8M=");
_c = Voices;
var _c;
__turbopack_context__.k.register(_c, "Voices");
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
        name: "Build",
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
        q: "I'm not fit at the moment. Is this for me?",
        a: "Yes. You don't need to be fit to get started. Sessions begin where you are and progress at a pace your body can accept."
    },
    {
        q: "Do I need any equipment or a home gym?",
        a: "No. For in-person training I bring everything needed. You need a little clear floor space, in a room or the garden."
    },
    {
        q: "How much space do you need?",
        a: "Roughly the area of a large rug is enough for most sessions. We'll talk it through on the first call."
    },
    {
        q: "Where do you travel?",
        a: "I'm based in Axminster and cover around 45 minutes' drive: East Devon, West Dorset and South Somerset, with Exeter and Taunton by arrangement."
    },
    {
        q: "I live outside your area. Can we still work together?",
        a: "Absolutely. The same coaching is available online, with tailored programmes, accountability and regular check-ins."
    },
    {
        q: "How long is a session?",
        a: "A focused 45 minutes, planned in advance so none of it is wasted."
    },
    {
        q: "Can my partner or friends join?",
        a: "Yes. Partner sessions and private small groups are available, each person working at their own level."
    },
    {
        q: "What does it cost?",
        a: "Coaching is shaped around what you need, so prices are discussed on your free call, clearly and before you commit to anything."
    },
    {
        q: "I have a medical condition or injury. Can I train?",
        a: "Please speak to your GP or physiotherapist about exercise first where appropriate. We'll go through your history privately before training. There's no need to put medical details in the enquiry form."
    }
];
const services = {
    "home-personal-training": {
        name: "At-home personal training",
        eyebrow: "Private · At your home",
        goal: "strength",
        title: "Home Personal Trainer in Devon, Dorset & Somerset",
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
        title: "Personal Trainer for Over 40s | Private Coaching",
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
        name: "Personal training over 50",
        eyebrow: "Specialist · 50+",
        goal: "mobility",
        title: "Fitness Coaching for Over 50s | Personal Trainer",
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
        title: "Strength and Mobility Coaching for Over 40s",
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
        title: "Fitness for Older Adults & Healthy Ageing Coaching",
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
        title: "Couples & Partner Personal Training at Home",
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
        title: "Private Circuit Training Classes in East Devon",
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
        title: "Online Fitness Classes for Over 40s | Register Interest",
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
        slug: "Fitness-and-aging",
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
        slug: "no-gym-membership-needed",
        category: "Training advice",
        minutes: 3,
        title: "Can you get fit without joining a gym?",
        description: "Yes. What you need for effective training at home, and where a coach makes the difference.",
        sections: [
            [
                "The short answer",
                "Yes. Muscles respond to effort, not to the building it happens in. A few pieces of well-chosen equipment and a plan will take most people a very long way."
            ],
            [
                "Why gyms don't suit everyone",
                "Travel time, busy floors and feeling watched are common reasons people stop. Removing them makes consistency far easier, and consistency is what produces results."
            ],
            [
                "What an at-home session looks like",
                "I arrive, set up in a clear space, and coach a focused 45 minutes: warm-up, strength work, conditioning suited to you, and a calm finish. Then I pack it all away."
            ],
            [
                "Where coaching matters",
                "Knowing what to do, how to do it well and when to progress is the difficult part. That's what a coach is for."
            ]
        ]
    },
    {
        slug: "how-to-choose-a-personal-fitness-coach-near-me-key-questions-to-ask-before-you-book",
        category: "Choosing a coach",
        minutes: 4,
        title: "How to choose a personal trainer: questions to ask before you book",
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

//# sourceMappingURL=src_13z4j-tob4t4u._.js.map