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
})]);})()

//# sourceMappingURL=src_components_0ttkgt2_10u86._.js.map