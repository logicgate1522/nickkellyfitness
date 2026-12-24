(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/CountUp.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CountUp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function CountUp({ to }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CountUp.useEffect": ()=>{
            const el = ref.current;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            let frame;
            const io = new IntersectionObserver({
                "CountUp.useEffect": ([entry])=>{
                    if (!entry.isIntersecting) return;
                    io.disconnect();
                    const start = performance.now();
                    const tick = {
                        "CountUp.useEffect.tick": (now)=>{
                            const p = Math.min(Math.max((now - start) / 1400, 0), 1);
                            el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
                            if (p < 1) frame = requestAnimationFrame(tick);
                        }
                    }["CountUp.useEffect.tick"];
                    frame = requestAnimationFrame(tick);
                }
            }["CountUp.useEffect"], {
                threshold: 0.6
            });
            io.observe(el);
            return ({
                "CountUp.useEffect": ()=>{
                    io.disconnect();
                    cancelAnimationFrame(frame);
                    el.textContent = to;
                }
            })["CountUp.useEffect"];
        }
    }["CountUp.useEffect"], [
        to
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        ref: ref,
        children: to
    }, void 0, false, {
        fileName: "[project]/src/components/CountUp.js",
        lineNumber: 31,
        columnNumber: 10
    }, this);
}
_s(CountUp, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = CountUp;
var _c;
__turbopack_context__.k.register(_c, "CountUp");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/CoverageChecker.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CoverageChecker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/areas.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function CoverageChecker() {
    _s();
    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [result, setResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const near = result?.status === "covered" || result?.status === "likely";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "checker",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: (e)=>{
                    e.preventDefault();
                    setResult((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["checkCoverage"])(value));
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: id,
                        children: "Do I come to you? Enter your town or postcode"
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageChecker.js",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "checker-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "pin"
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageChecker.js",
                                lineNumber: 24,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: id,
                                value: value,
                                onChange: (e)=>{
                                    setValue(e.target.value);
                                    setResult(null);
                                },
                                placeholder: "e.g. Kilmington or DT7",
                                autoComplete: "postal-code"
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageChecker.js",
                                lineNumber: 25,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn btn-dark btn-sm",
                                children: "Check"
                            }, void 0, false, {
                                fileName: "[project]/src/components/CoverageChecker.js",
                                lineNumber: 26,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CoverageChecker.js",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/CoverageChecker.js",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-live": "polite",
                children: [
                    result && result.status !== "empty" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "checker-result",
                        "data-near": near,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    result.status === "covered" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: [
                                                    "Yes, I cover ",
                                                    result.label,
                                                    "."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CoverageChecker.js",
                                                lineNumber: 33,
                                                columnNumber: 49
                                            }, this),
                                            " Let's arrange your free call."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CoverageChecker.js",
                                        lineNumber: 33,
                                        columnNumber: 47
                                    }, this),
                                    result.status === "likely" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: [
                                                    result.label,
                                                    " looks within reach."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CoverageChecker.js",
                                                lineNumber: 34,
                                                columnNumber: 48
                                            }, this),
                                            " I'll confirm the journey with you."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CoverageChecker.js",
                                        lineNumber: 34,
                                        columnNumber: 46
                                    }, this),
                                    result.status === "outside" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: [
                                                    result.label,
                                                    " is outside my regular home-training area,"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CoverageChecker.js",
                                                lineNumber: 35,
                                                columnNumber: 49
                                            }, this),
                                            " but I'd still love to help you through personalised online coaching."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CoverageChecker.js",
                                        lineNumber: 35,
                                        columnNumber: 47
                                    }, this),
                                    result.status === "unsure" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: [
                                                    "I'm not sure about ",
                                                    result.label,
                                                    "."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CoverageChecker.js",
                                                lineNumber: 36,
                                                columnNumber: 48
                                            }, this),
                                            " Ask me and I'll check, or we can train online."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CoverageChecker.js",
                                        lineNumber: 36,
                                        columnNumber: 46
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CoverageChecker.js",
                                lineNumber: 32,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "checker-actions",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                        className: "btn btn-primary btn-sm",
                                        train: result.status === "outside" ? "online" : "home",
                                        town: result.label,
                                        children: result.status === "outside" ? "Request online consultation" : "Request local training"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageChecker.js",
                                        lineNumber: 39,
                                        columnNumber: 15
                                    }, this),
                                    result.status === "covered" && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["towns"][result.hub.slug] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        className: "text-link",
                                        href: `/areas/${result.hub.slug}`,
                                        children: [
                                            "See ",
                                            result.hub.name,
                                            " coaching"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CoverageChecker.js",
                                        lineNumber: 43,
                                        columnNumber: 17
                                    }, this),
                                    result.status === "unsure" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                        className: "text-link",
                                        train: "online",
                                        children: "Ask about online instead"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CoverageChecker.js",
                                        lineNumber: 45,
                                        columnNumber: 46
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CoverageChecker.js",
                                lineNumber: 38,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CoverageChecker.js",
                        lineNumber: 31,
                        columnNumber: 11
                    }, this),
                    result?.status === "empty" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "field-error",
                        children: "Please enter a town or postcode."
                    }, void 0, false, {
                        fileName: "[project]/src/components/CoverageChecker.js",
                        lineNumber: 49,
                        columnNumber: 40
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/CoverageChecker.js",
                lineNumber: 29,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/CoverageChecker.js",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_s(CoverageChecker, "jr1ID7DBYdr/7NssKg++wDN0z9w=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = CoverageChecker;
var _c;
__turbopack_context__.k.register(_c, "CoverageChecker");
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
}),"[project]/src/components/home/QuickStart.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>QuickStart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/areas.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/leads.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/site.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
// Every tap is a small commitment, and every answer is sentiment Nick can use on the first call.
const feelings = [
    [
        "returning",
        "I haven't trained for years",
        "leaf",
        "confidence"
    ],
    [
        "stuck",
        "I train, but I've stalled",
        "bars",
        "strength"
    ],
    [
        "later",
        "I want strength for the years ahead",
        "bolt",
        "mobility"
    ],
    [
        "partner",
        "I'd like to train with my partner",
        "people",
        "strength"
    ],
    [
        "accountable",
        "I need someone to keep me going",
        "calendar",
        "confidence"
    ]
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
const quickTowns = [
    "Axminster",
    "Honiton",
    "Sidmouth",
    "Seaton",
    "Lyme Regis",
    "Bridport",
    "Chard",
    "Exeter"
];
const mirror = {
    returning: "Most of the people I coach start exactly here. You don't need to be fit to begin. We start from where you are.",
    stuck: "Stalling is usually a planning problem, not an effort problem. A fresh, personal plan changes that.",
    later: "Strength, balance and mobility are what keep you doing the things you love. We build them steadily.",
    partner: "Training together is one of the best ways to make it stick, with each of you coached at your own level.",
    accountable: "A fixed appointment with someone who expects you there is the most reliable motivation there is."
};
const tips = {
    time: "Sessions come to you: 45 focused minutes with no travel.",
    selfconscious: "It's private, in your own space, with nobody watching.",
    unknown: "I plan every session. You just turn up.",
    motivation: "Regular appointments and check-ins do the motivating for you.",
    aches: "We'll start gently and talk it through privately. Do check with your GP or physio first if you're unsure.",
    ready: "Brilliant. Let's get you started."
};
const label = (list, id)=>list.find((x)=>x[0] === id)?.[1] ?? "";
function QuickStart({ variant = "hero", dark = false }) {
    _s();
    const uid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [a, setA] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        feeling: "",
        barrier: "",
        town: "",
        name: "",
        method: "WhatsApp",
        contact: ""
    });
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("idle");
    const [delivered, setDelivered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const started = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const set = (patch)=>setA((x)=>({
                ...x,
                ...patch
            }));
    const begin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "QuickStart.useCallback[begin]": ()=>{
            if (!started.current) {
                started.current = true;
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["track"])("quiz_start", {
                    variant
                });
            }
        }
    }["QuickStart.useCallback[begin]"], [
        variant
    ]);
    const moved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const go = (n)=>{
        moved.current = true;
        setStep(n);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["track"])("quiz_step", {
            step: n,
            variant
        });
    };
    // After a tap, move focus to the new question so keyboard and screen-reader users follow along.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QuickStart.useEffect": ()=>{
            if (moved.current) root.current?.querySelector(".qs-q")?.focus({
                preventScroll: true
            });
        }
    }["QuickStart.useEffect"], [
        step,
        status
    ]);
    // Empathy cards elsewhere on the page can pre-answer the first question.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QuickStart.useEffect": ()=>{
            if (variant !== "hero") return;
            const on = {
                "QuickStart.useEffect.on": (e)=>{
                    const id = e.detail?.feeling;
                    if (id) {
                        begin();
                        set({
                            feeling: id
                        });
                        setStep(1);
                        root.current?.scrollIntoView({
                            behavior: "smooth",
                            block: "center"
                        });
                    }
                }
            }["QuickStart.useEffect.on"];
            window.addEventListener("nk-quiz", on);
            return ({
                "QuickStart.useEffect": ()=>window.removeEventListener("nk-quiz", on)
            })["QuickStart.useEffect"];
        }
    }["QuickStart.useEffect"], [
        variant,
        begin
    ]);
    const coverage = a.town ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["checkCoverage"])(a.town) : {
        status: "empty"
    };
    const local = [
        "covered",
        "likely"
    ].includes(coverage.status);
    const train = !a.town ? "unsure" : local ? "home" : "online";
    async function submit(e) {
        e.preventDefault();
        const err = {};
        if (!a.name.trim()) err.name = "Please add your first name.";
        if (a.method === "Email" ? !/^\S+@\S+\.\S{2,}$/.test(a.contact.trim()) : !/^\+?[\d\s()-]{10,17}$/.test(a.contact.trim())) err.contact = a.method === "Email" ? "Please enter a valid email." : "Please enter a phone number, e.g. 07700 123456.";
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
                town: a.town,
                train,
                coverage: coverage.status,
                goal: feelings.find((f)=>f[0] === a.feeling)?.[3] ?? "",
                sentiment: label(feelings, a.feeling),
                barrier: label(barriers, a.barrier),
                service: a.feeling === "partner" ? "Partner training" : "",
                sourcePage: window.location.pathname,
                quiz: variant,
                referrer: document.referrer,
                campaign: Object.fromEntries([
                    ...q
                ].filter(([k])=>k.startsWith("utm_")))
            });
            setDelivered(res.delivered);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["track"])("generate_lead", {
                variant,
                train,
                feeling: a.feeling,
                barrier: a.barrier
            });
            setStatus("done");
        } catch  {
            setStatus("error");
        }
    }
    const message = [
        `Hi Nick, I'm ${a.name || "interested in coaching"}.`,
        a.feeling && `Where I am: ${label(feelings, a.feeling)}`,
        a.barrier && `What's held me back: ${label(barriers, a.barrier)}`,
        a.town && `Location: ${a.town}`,
        a.contact && `Best way to reach me: ${a.method} (${a.contact})`
    ].filter(Boolean).join("\n");
    const total = 4;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: root,
        id: variant === "hero" ? "start" : undefined,
        className: `qs qs-${variant}${dark ? " qs-dark" : ""}`,
        onPointerDown: begin,
        children: [
            status !== "done" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "qs-top",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "qs-live",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 116,
                                columnNumber: 37
                            }, this),
                            " Free · 30 seconds · no obligation"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/QuickStart.js",
                        lineNumber: 116,
                        columnNumber: 11
                    }, this),
                    step > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "qs-back",
                        onClick: ()=>go(step - 1),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "back",
                                size: 14
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 117,
                                columnNumber: 95
                            }, this),
                            " Back"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/QuickStart.js",
                        lineNumber: 117,
                        columnNumber: 24
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/QuickStart.js",
                lineNumber: 115,
                columnNumber: 9
            }, this),
            status !== "done" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "qs-bar",
                role: "progressbar",
                "aria-valuemin": 1,
                "aria-valuemax": total,
                "aria-valuenow": step + 1,
                "aria-label": "Progress",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    style: {
                        transform: `scaleX(${(step + 1) / total})`
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/home/QuickStart.js",
                    lineNumber: 120,
                    columnNumber: 159
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/home/QuickStart.js",
                lineNumber: 120,
                columnNumber: 29
            }, this),
            status !== "done" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "qs-step",
                children: [
                    step === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "qs-q",
                                tabIndex: -1,
                                children: "Where are you right now?"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 125,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "qs-opts qs-opts-5",
                                children: feelings.map(([id, text, icon])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "qs-opt",
                                        "aria-pressed": a.feeling === id,
                                        onClick: ()=>{
                                            set({
                                                feeling: id
                                            });
                                            go(1);
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "qs-ico",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    name: icon,
                                                    size: 22
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/QuickStart.js",
                                                    lineNumber: 129,
                                                    columnNumber: 44
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/QuickStart.js",
                                                lineNumber: 129,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: text
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/QuickStart.js",
                                                lineNumber: 129,
                                                columnNumber: 81
                                            }, this)
                                        ]
                                    }, id, true, {
                                        fileName: "[project]/src/components/home/QuickStart.js",
                                        lineNumber: 128,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 126,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/QuickStart.js",
                        lineNumber: 124,
                        columnNumber: 27
                    }, this),
                    step === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "qs-q",
                                tabIndex: -1,
                                children: "What's got in the way before?"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 135,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "qs-opts qs-opts-6",
                                children: barriers.map(([id, text])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "qs-opt qs-opt-sm",
                                        "aria-pressed": a.barrier === id,
                                        onClick: ()=>{
                                            set({
                                                barrier: id
                                            });
                                            go(2);
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: text
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/QuickStart.js",
                                            lineNumber: 138,
                                            columnNumber: 158
                                        }, this)
                                    }, id, false, {
                                        fileName: "[project]/src/components/home/QuickStart.js",
                                        lineNumber: 138,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 136,
                                columnNumber: 13
                            }, this),
                            a.feeling && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "qs-mirror",
                                children: mirror[a.feeling]
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 141,
                                columnNumber: 27
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/QuickStart.js",
                        lineNumber: 134,
                        columnNumber: 27
                    }, this),
                    step === 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "qs-q",
                                tabIndex: -1,
                                children: "Where are you based?"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 144,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "qs-chips",
                                children: [
                                    quickTowns.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "qs-chip",
                                            "aria-pressed": a.town === t,
                                            onClick: ()=>{
                                                set({
                                                    town: t
                                                });
                                                go(3);
                                            },
                                            children: t
                                        }, t, false, {
                                            fileName: "[project]/src/components/home/QuickStart.js",
                                            lineNumber: 146,
                                            columnNumber: 38
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "qs-chip",
                                        "aria-pressed": a.town === "Elsewhere",
                                        onClick: ()=>{
                                            set({
                                                town: "Elsewhere"
                                            });
                                            go(3);
                                        },
                                        children: "Somewhere else"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/QuickStart.js",
                                        lineNumber: 147,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 145,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                className: "qs-inline",
                                onSubmit: (e)=>{
                                    e.preventDefault();
                                    if (a.town.trim() && a.town !== "Elsewhere") go(3);
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        "aria-label": "Town or postcode",
                                        placeholder: "Or type your town or postcode",
                                        autoComplete: "postal-code",
                                        value: quickTowns.includes(a.town) || a.town === "Elsewhere" ? "" : a.town,
                                        onChange: (e)=>set({
                                                town: e.target.value
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/QuickStart.js",
                                        lineNumber: 150,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "qs-go",
                                        "aria-label": "Continue",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            name: "arrow",
                                            size: 18
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/QuickStart.js",
                                            lineNumber: 151,
                                            columnNumber: 63
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/QuickStart.js",
                                        lineNumber: 151,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 149,
                                columnNumber: 13
                            }, this),
                            a.barrier && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "qs-mirror",
                                children: tips[a.barrier]
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 153,
                                columnNumber: 27
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/QuickStart.js",
                        lineNumber: 143,
                        columnNumber: 27
                    }, this),
                    step === 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        onSubmit: submit,
                        noValidate: true,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "qs-q",
                                tabIndex: -1,
                                children: "Where should Nick reach you?"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 157,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "qs-note",
                                "data-s": coverage.status,
                                children: local ? `${coverage.label || a.town}: Nick can come to you.` : a.town === "Elsewhere" || coverage.status === "outside" ? "Online coaching works brilliantly from anywhere." : "Nick will confirm the journey, or you can train online."
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 158,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "qs-fields",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "qs-field",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                id: `${uid}-name`,
                                                placeholder: "First name",
                                                "aria-label": "First name",
                                                autoComplete: "given-name",
                                                value: a.name,
                                                onChange: (e)=>{
                                                    set({
                                                        name: e.target.value
                                                    });
                                                    setErrors({});
                                                },
                                                "aria-invalid": !!errors.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/QuickStart.js",
                                                lineNumber: 163,
                                                columnNumber: 19
                                            }, this),
                                            errors.name && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "qs-err",
                                                role: "alert",
                                                children: errors.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/QuickStart.js",
                                                lineNumber: 164,
                                                columnNumber: 35
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/QuickStart.js",
                                        lineNumber: 162,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "qs-field",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                id: `${uid}-contact`,
                                                placeholder: a.method === "Email" ? "you@example.com" : "Mobile number",
                                                "aria-label": a.method === "Email" ? "Email address" : "Phone number",
                                                type: a.method === "Email" ? "email" : "tel",
                                                autoComplete: a.method === "Email" ? "email" : "tel",
                                                value: a.contact,
                                                onChange: (e)=>{
                                                    set({
                                                        contact: e.target.value
                                                    });
                                                    setErrors({});
                                                },
                                                "aria-invalid": !!errors.contact
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/QuickStart.js",
                                                lineNumber: 167,
                                                columnNumber: 19
                                            }, this),
                                            errors.contact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "qs-err",
                                                role: "alert",
                                                children: errors.contact
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/QuickStart.js",
                                                lineNumber: 168,
                                                columnNumber: 38
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/QuickStart.js",
                                        lineNumber: 166,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 161,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "qs-method",
                                role: "group",
                                "aria-label": "Contact me by",
                                children: [
                                    "WhatsApp",
                                    "Phone",
                                    "Email"
                                ].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-pressed": a.method === m,
                                        onClick: ()=>{
                                            set({
                                                method: m,
                                                contact: m === "Email" === (a.method === "Email") ? a.contact : ""
                                            });
                                            setErrors({});
                                        },
                                        children: m
                                    }, m, false, {
                                        fileName: "[project]/src/components/home/QuickStart.js",
                                        lineNumber: 172,
                                        columnNumber: 60
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 171,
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
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 174,
                                columnNumber: 15
                            }, this),
                            status === "error" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "qs-err",
                                role: "alert",
                                children: [
                                    "Something went wrong. Please try again, or ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["waLink"])(message),
                                        children: "message Nick on WhatsApp"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/QuickStart.js",
                                        lineNumber: 175,
                                        columnNumber: 116
                                    }, this),
                                    "."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 175,
                                columnNumber: 38
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "x-btn x-btn-primary x-btn-pulse qs-submit",
                                disabled: status === "sending",
                                children: status === "sending" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "spinner"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/QuickStart.js",
                                            lineNumber: 176,
                                            columnNumber: 135
                                        }, this),
                                        " Sending"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/QuickStart.js",
                                    lineNumber: 176,
                                    columnNumber: 133
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        "Send to Nick, free ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            name: "arrow",
                                            size: 18
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/QuickStart.js",
                                            lineNumber: 176,
                                            columnNumber: 198
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/QuickStart.js",
                                    lineNumber: 176,
                                    columnNumber: 177
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 176,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "qs-fine",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "lock",
                                        size: 13
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/QuickStart.js",
                                        lineNumber: 177,
                                        columnNumber: 38
                                    }, this),
                                    " Private. Used only to reply to you. ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/privacy",
                                        children: "Privacy"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/QuickStart.js",
                                        lineNumber: 177,
                                        columnNumber: 105
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 177,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/QuickStart.js",
                        lineNumber: 156,
                        columnNumber: 13
                    }, this)
                ]
            }, step, true, {
                fileName: "[project]/src/components/home/QuickStart.js",
                lineNumber: 123,
                columnNumber: 9
            }, this),
            status === "done" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "qs-done",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "done-badge",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            name: "check",
                            size: 30
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/QuickStart.js",
                            lineNumber: 185,
                            columnNumber: 40
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/QuickStart.js",
                        lineNumber: 185,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "qs-q",
                        tabIndex: -1,
                        children: delivered ? `Thank you, ${a.name}.` : `Nearly there, ${a.name}.`
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/QuickStart.js",
                        lineNumber: 186,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "qs-mirror qs-mirror-done",
                        children: [
                            mirror[a.feeling],
                            " ",
                            tips[a.barrier]
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/QuickStart.js",
                        lineNumber: 187,
                        columnNumber: 11
                    }, this),
                    delivered ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "qs-fine",
                        children: [
                            "Nick has your answers and will be in touch by ",
                            a.method.toLowerCase(),
                            "."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/QuickStart.js",
                        lineNumber: 189,
                        columnNumber: 15
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "notice",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "Preview mode:"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 190,
                                columnNumber: 37
                            }, this),
                            " the form isn't connected to Nick's inbox yet, so nothing was sent. Use WhatsApp below to reach him now."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/QuickStart.js",
                        lineNumber: 190,
                        columnNumber: 15
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "x-btn x-btn-primary qs-submit",
                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["waLink"])(message),
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "chat",
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 191,
                                columnNumber: 121
                            }, this),
                            " ",
                            delivered ? "Say hello on WhatsApp" : "Send my answers on WhatsApp"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/QuickStart.js",
                        lineNumber: 191,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "qs-call",
                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].phoneHref,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "phone",
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/QuickStart.js",
                                lineNumber: 192,
                                columnNumber: 56
                            }, this),
                            " Or call ",
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].phoneDisplay
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/QuickStart.js",
                        lineNumber: 192,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/QuickStart.js",
                lineNumber: 184,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/QuickStart.js",
        lineNumber: 113,
        columnNumber: 5
    }, this);
}
_s(QuickStart, "Ow0+lG5tpzGa9Z31JhqsCkIWuxU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = QuickStart;
var _c;
__turbopack_context__.k.register(_c, "QuickStart");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/home/QuizTap.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>QuizTap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/leads.js [app-client] (ecmascript)");
"use client";
;
;
function QuizTap({ feeling, className, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: className,
        onClick: ()=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["track"])("quiz_preselect", {
                feeling
            });
            window.dispatchEvent(new CustomEvent("nk-quiz", {
                detail: {
                    feeling
                }
            }));
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/home/QuizTap.js",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = QuizTap;
var _c;
__turbopack_context__.k.register(_c, "QuizTap");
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function StickyStart() {
    _s();
    const [show, setShow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StickyStart.useEffect": ()=>{
            const targets = [
                ...document.querySelectorAll(".qs")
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: "#start",
        className: "sticky-start",
        "data-show": show,
        tabIndex: show ? 0 : -1,
        "aria-hidden": !show,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/src/components/home/StickyStart.js",
                        lineNumber: 26,
                        columnNumber: 13
                    }, this),
                    " Free 15-minute consultation"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/StickyStart.js",
                lineNumber: 26,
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
                        lineNumber: 27,
                        columnNumber: 35
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/StickyStart.js",
                lineNumber: 27,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/StickyStart.js",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_s(StickyStart, "bXBd/WbmO9A8Q7bxaOKZvuJyGc0=");
_c = StickyStart;
var _c;
__turbopack_context__.k.register(_c, "StickyStart");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/home/Stories.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Stories
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/content.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
// Each story leads with what changed for that person. Photos are illustrative training scenes, not the clients.
const big = {
    Angela: "12kg",
    Simon: "Convenient",
    Laura: "Calm & private",
    Brittany: "Confident"
};
const small = {
    Angela: "lost, and so much more confidence",
    Simon: "Training that comes to him",
    Laura: "Strength, routine, no gym",
    Brittany: "Structure she didn't think she had"
};
const photos = {
    Angela: "/photos/partner-plank.jpg",
    Simon: "/photos/client-window.jpg",
    Laura: "/photos/client-mobility.jpg",
    Brittany: "/photos/group-mats.jpg"
};
function Stories() {
    _s();
    const [i, setI] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const t = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"][i];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "st",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "st-tabs",
                role: "tablist",
                "aria-label": "Client stories",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].map((x, n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        role: "tab",
                        "aria-selected": n === i,
                        "aria-controls": "st-panel",
                        id: `st-tab-${n}`,
                        onClick: ()=>setI(n),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "st-av",
                                "aria-hidden": "true",
                                children: x.name[0]
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Stories.js",
                                lineNumber: 20,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: x.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/Stories.js",
                                        lineNumber: 21,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: x.tag
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/Stories.js",
                                        lineNumber: 21,
                                        columnNumber: 44
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/Stories.js",
                                lineNumber: 21,
                                columnNumber: 13
                            }, this)
                        ]
                    }, x.name, true, {
                        fileName: "[project]/src/components/home/Stories.js",
                        lineNumber: 19,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/home/Stories.js",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "st-panel",
                id: "st-panel",
                role: "tabpanel",
                "aria-labelledby": `st-tab-${i}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "st-photo",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: photos[t.name],
                                alt: "",
                                fill: true,
                                sizes: "(max-width: 900px) 100vw, 40vw"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Stories.js",
                                lineNumber: 27,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Illustrative training photo"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Stories.js",
                                lineNumber: 28,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/Stories.js",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "st-body",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "st-big",
                                children: big[t.name]
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Stories.js",
                                lineNumber: 31,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "st-small",
                                children: small[t.name]
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Stories.js",
                                lineNumber: 32,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                children: [
                                    "“",
                                    t.quote,
                                    "”"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/Stories.js",
                                lineNumber: 33,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "st-by",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "st-av",
                                        "aria-hidden": "true",
                                        children: t.name[0]
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/Stories.js",
                                        lineNumber: 34,
                                        columnNumber: 32
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: t.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/Stories.js",
                                        lineNumber: 34,
                                        columnNumber: 93
                                    }, this),
                                    ", client"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/Stories.js",
                                lineNumber: 34,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/Stories.js",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this)
                ]
            }, t.name, true, {
                fileName: "[project]/src/components/home/Stories.js",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "st-themes",
                children: [
                    [
                        "lock",
                        "Private"
                    ],
                    [
                        "home",
                        "Convenient"
                    ],
                    [
                        "calendar",
                        "Structured"
                    ],
                    [
                        "bolt",
                        "Confidence-building"
                    ]
                ].map(([icon, label])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: icon,
                                size: 20
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Stories.js",
                                lineNumber: 39,
                                columnNumber: 27
                            }, this),
                            label
                        ]
                    }, label, true, {
                        fileName: "[project]/src/components/home/Stories.js",
                        lineNumber: 39,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/home/Stories.js",
                lineNumber: 37,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/Stories.js",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_s(Stories, "dZ1hZj/RWe+7Q/SoaXuKacRY+8w=");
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
                    const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
                        __turbopack_context__.A("[project]/node_modules/gsap/index.js [app-client] (ecmascript, async loader)"),
                        __turbopack_context__.A("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript, async loader)")
                    ]);
                    if (cancelled) return;
                    gsap.registerPlugin(ScrollTrigger);
                    ctx = gsap.context({
                        "HomeFx.useEffect.start": ()=>{
                            const below = {
                                "HomeFx.useEffect.start.below": (el)=>el.getBoundingClientRect().top > window.innerHeight * 0.92
                            }["HomeFx.useEffect.start.below"];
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
                            // The hero eases back as the page is scrolled away from it.
                            gsap.to(".hx-copy", {
                                y: -50,
                                ease: "none",
                                scrollTrigger: {
                                    trigger: ".hx",
                                    start: "top top",
                                    end: "bottom top",
                                    scrub: true
                                }
                            });
                            gsap.to(".hx-visual", {
                                y: -80,
                                scale: 1.04,
                                ease: "none",
                                scrollTrigger: {
                                    trigger: ".hx",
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
        lineNumber: 63,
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
}),"[project]/src/components/motion/MeetVideo.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>MeetVideo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function MeetVideo({ className = "" }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `meet-video ${className}`,
        "data-on": on,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                ref: ref,
                controls: on,
                playsInline: true,
                preload: "none",
                poster: "/media/meet-nick.jpg",
                "aria-label": "Nick Kelly introducing his coaching on the beach",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("source", {
                    src: "/media/meet-nick.mp4",
                    type: "video/mp4"
                }, void 0, false, {
                    fileName: "[project]/src/components/motion/MeetVideo.js",
                    lineNumber: 12,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/motion/MeetVideo.js",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            !on && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "meet-play",
                onClick: ()=>{
                    setOn(true);
                    requestAnimationFrame(()=>ref.current.play());
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "meet-play-btn",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            name: "play",
                            size: 26
                        }, void 0, false, {
                            fileName: "[project]/src/components/motion/MeetVideo.js",
                            lineNumber: 16,
                            columnNumber: 43
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/motion/MeetVideo.js",
                        lineNumber: 16,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "Watch Nick introduce himself ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "1 min · with sound"
                            }, void 0, false, {
                                fileName: "[project]/src/components/motion/MeetVideo.js",
                                lineNumber: 17,
                                columnNumber: 46
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/motion/MeetVideo.js",
                        lineNumber: 17,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/motion/MeetVideo.js",
                lineNumber: 15,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/motion/MeetVideo.js",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_s(MeetVideo, "cPi/4k4ukxNrX4dFyl5opzvYxIs=");
_c = MeetVideo;
var _c;
__turbopack_context__.k.register(_c, "MeetVideo");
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

//# sourceMappingURL=src_08byvw6fmrm6l._.js.map