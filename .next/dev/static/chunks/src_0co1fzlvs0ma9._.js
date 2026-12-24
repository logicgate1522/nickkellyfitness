(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/areas/ArFx.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ArFx
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function ArFx({ children }) {
    _s();
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ArFx.useEffect": ()=>{
            const el = root.current;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const io = new IntersectionObserver({
                "ArFx.useEffect": (entries)=>entries.forEach({
                        "ArFx.useEffect": (e)=>{
                            if (e.isIntersecting) {
                                e.target.classList.add("in");
                                io.unobserve(e.target);
                            }
                        }
                    }["ArFx.useEffect"])
            }["ArFx.useEffect"], {
                rootMargin: "0px 0px -10% 0px"
            });
            el.querySelectorAll("[data-a]").forEach({
                "ArFx.useEffect": (n)=>io.observe(n)
            }["ArFx.useEffect"]);
            el.dataset.ready = "";
            return ({
                "ArFx.useEffect": ()=>{
                    io.disconnect();
                    delete el.dataset.ready;
                }
            })["ArFx.useEffect"];
        }
    }["ArFx.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: root,
        className: "ar",
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/areas/ArFx.js",
        lineNumber: 19,
        columnNumber: 10
    }, this);
}
_s(ArFx, "/rr7G8WhLICCHRj4HQ5x5ovssB4=");
_c = ArFx;
var _c;
__turbopack_context__.k.register(_c, "ArFx");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/areas/BookVisual.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>BookVisual
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Wizard$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Wizard.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const IDLE = {
    key: "idle",
    title: "Your week, built around you",
    tag: "Pick a goal and watch it take shape",
    bars: [
        60,
        16,
        60,
        16,
        60,
        28,
        10
    ],
    lines: [
        [
            "Mon",
            "Strength",
            60
        ],
        [
            "Wed",
            "Balance and mobility",
            60
        ],
        [
            "Fri",
            "Full body",
            60
        ]
    ]
};
const PLANS = {
    returning: {
        key: "returning",
        photo: "/photos/client-mobility.jpg",
        title: "Get back into it",
        tag: "Easy start, steady build",
        bars: [
            48,
            14,
            58,
            14,
            72,
            26,
            10
        ],
        lines: [
            [
                "Mon",
                "Gentle re-start",
                45
            ],
            [
                "Wed",
                "Rebuild the basics",
                60
            ],
            [
                "Fri",
                "Add load, week by week",
                75
            ]
        ]
    },
    stuck: {
        key: "stuck",
        photo: "/photos/client-overhead.jpg",
        title: "Beat a plateau",
        tag: "A new stimulus, measured",
        bars: [
            78,
            20,
            92,
            18,
            70,
            40,
            10
        ],
        lines: [
            [
                "Mon",
                "Heavier strength work",
                80
            ],
            [
                "Wed",
                "Tempo and power",
                92
            ],
            [
                "Fri",
                "Test and reset targets",
                70
            ]
        ]
    },
    later: {
        key: "later",
        photo: "/photos/nick-older-client.jpg",
        title: "Stay strong",
        tag: "Strength, balance, mobility",
        bars: [
            66,
            18,
            66,
            18,
            66,
            30,
            12
        ],
        lines: [
            [
                "Mon",
                "Strength",
                66
            ],
            [
                "Wed",
                "Balance",
                58
            ],
            [
                "Fri",
                "Mobility",
                52
            ]
        ]
    },
    partner: {
        key: "partner",
        photo: "/photos/partner-plank.jpg",
        title: "Train together",
        tag: "Shared effort, shared wins",
        bars: [
            70,
            14,
            82,
            14,
            76,
            34,
            12
        ],
        lines: [
            [
                "Mon",
                "Partner strength",
                72
            ],
            [
                "Wed",
                "Paired conditioning",
                84
            ],
            [
                "Fri",
                "Full body together",
                78
            ]
        ]
    },
    accountable: {
        key: "accountable",
        photo: "/photos/client-pushup-home.jpg",
        title: "Stay consistent",
        tag: "Same slots, every week",
        bars: [
            64,
            14,
            64,
            14,
            64,
            14,
            12
        ],
        lines: [
            [
                "Mon",
                "Locked-in session",
                64
            ],
            [
                "Wed",
                "Locked-in session",
                64
            ],
            [
                "Fri",
                "Locked-in session",
                64
            ]
        ]
    }
};
const STEPS = [
    "Where",
    "Goal",
    "You"
];
function BookVisual({ head, photo, position, name, wizard }) {
    _s();
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [picked, setPicked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [peek, setPeek] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BookVisual.useEffect": ()=>{
            const io = new IntersectionObserver({
                "BookVisual.useEffect": ([e])=>setOn(e.isIntersecting)
            }["BookVisual.useEffect"], {
                threshold: 0.2
            });
            io.observe(root.current);
            return ({
                "BookVisual.useEffect": ()=>io.disconnect()
            })["BookVisual.useEffect"];
        }
    }["BookVisual.useEffect"], []);
    const progress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "BookVisual.useCallback[progress]": ({ step: s, feeling })=>{
            setStep(s);
            setPicked(feeling);
        }
    }["BookVisual.useCallback[progress]"], []);
    const preview = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "BookVisual.useCallback[preview]": (id)=>setPeek(id)
    }["BookVisual.useCallback[preview]"], []);
    const plan = PLANS[peek] || PLANS[picked] || IDLE;
    const done = step === 3;
    const title = done ? "You're booked in" : plan.title;
    const tag = done ? "Nick will be in touch to arrange your first session" : plan.tag;
    const lines = done ? [
        [
            "Next",
            "A call from Nick",
            100
        ],
        [
            "Then",
            "Your first session",
            100
        ],
        [
            "After",
            "Your week takes shape",
            100
        ]
    ] : plan.lines;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bs-wrap wrap",
        ref: root,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bs",
            "data-on": String(on),
            "data-step": step,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bs-photos",
                    "aria-hidden": "true",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: photo,
                            alt: "",
                            fill: true,
                            sizes: "100vw",
                            className: "bs-img",
                            "data-show": !plan.photo,
                            style: {
                                objectPosition: position
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/components/areas/BookVisual.js",
                            lineNumber: 44,
                            columnNumber: 11
                        }, this),
                        Object.values(PLANS).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: p.photo,
                                alt: "",
                                fill: true,
                                sizes: "100vw",
                                className: "bs-img",
                                "data-show": plan.key === p.key
                            }, p.key, false, {
                                fileName: "[project]/src/components/areas/BookVisual.js",
                                lineNumber: 45,
                                columnNumber: 44
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/areas/BookVisual.js",
                    lineNumber: 43,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bs-shade",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/areas/BookVisual.js",
                    lineNumber: 47,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bs-head",
                    children: head
                }, void 0, false, {
                    fileName: "[project]/src/components/areas/BookVisual.js",
                    lineNumber: 49,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bs-left",
                    "aria-live": "polite",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bs-plan",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "bs-label",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                        fileName: "[project]/src/components/areas/BookVisual.js",
                                        lineNumber: 52,
                                        columnNumber: 37
                                    }, this),
                                    done ? "Confirmed" : `Your plan in ${name}`
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/BookVisual.js",
                                lineNumber: 52,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: title
                            }, title, false, {
                                fileName: "[project]/src/components/areas/BookVisual.js",
                                lineNumber: 53,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "bs-tag",
                                children: tag
                            }, tag, false, {
                                fileName: "[project]/src/components/areas/BookVisual.js",
                                lineNumber: 54,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "bs-lines",
                                children: lines.map(([d, t], k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        style: {
                                            "--k": k
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: d
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/BookVisual.js",
                                                lineNumber: 58,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: t
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/BookVisual.js",
                                                lineNumber: 58,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, d, true, {
                                        fileName: "[project]/src/components/areas/BookVisual.js",
                                        lineNumber: 57,
                                        columnNumber: 17
                                    }, this))
                            }, plan.key + done, false, {
                                fileName: "[project]/src/components/areas/BookVisual.js",
                                lineNumber: 55,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/BookVisual.js",
                        lineNumber: 51,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/areas/BookVisual.js",
                    lineNumber: 50,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bs-form ar-wizard",
                    "data-a": "up",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Wizard$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        ...wizard,
                        onProgress: progress,
                        onPreview: preview
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/BookVisual.js",
                        lineNumber: 66,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/areas/BookVisual.js",
                    lineNumber: 65,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/areas/BookVisual.js",
            lineNumber: 42,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/areas/BookVisual.js",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
_s(BookVisual, "a8y9EG3SZGr6XFIqC6TSKM79fZo=");
_c = BookVisual;
var _c;
__turbopack_context__.k.register(_c, "BookVisual");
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
function SectionStack({ root = ".home", smallOnly = false, settle = false, round = false, flow = false }) {
    _s();
    // bumped when a section is added or removed, so the stack never tracks one that has left the page
    const [version, setVersion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // phones and tablets (same query as app/fit.css): every section is exactly one screen
    const [phone, setSmall] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const small = phone && !flow;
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
_s(SectionStack, "Wp9gyve/j+y9husNdOoLvjvf+IE=");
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
}),"[project]/src/components/stories/Reviews.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Reviews
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$reviews$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/reviews.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/site.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
// Topics are matched on the reviewers' own words.
const topics = [
    [
        "All reviews",
        /./
    ],
    [
        "Confidence",
        /confiden|nervous|comfortable|believe|doubt/i
    ],
    [
        "Results",
        /result|strength|stronger|weight|progress|difference|fitter/i
    ],
    [
        "Knowledge",
        /knowledg|experience|professional|knows/i
    ],
    [
        "Home & kit",
        /home|house|barn|equipment/i
    ]
];
const MS = 7000;
// offers "Read the full review" only when the card has actually cut the text off
const fit = (p)=>{
    if (!p) return;
    const check = ()=>{
        p.closest("figure").dataset.cut = p.scrollHeight > p.clientHeight + 2;
    };
    const watch = new ResizeObserver(check);
    watch.observe(p);
    return ()=>watch.disconnect();
};
const Stars = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "rv-stars",
        role: "img",
        "aria-label": "5 out of 5 stars",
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
                fileName: "[project]/src/components/stories/Reviews.js",
                lineNumber: 25,
                columnNumber: 117
            }, ("TURBOPACK compile-time value", void 0)))
    }, void 0, false, {
        fileName: "[project]/src/components/stories/Reviews.js",
        lineNumber: 25,
        columnNumber: 21
    }, ("TURBOPACK compile-time value", void 0));
_c = Stars;
const Who = ({ name, when })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "rv-who",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                "aria-hidden": "true",
                children: name[0].toUpperCase()
            }, void 0, false, {
                fileName: "[project]/src/components/stories/Reviews.js",
                lineNumber: 27,
                columnNumber: 25
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: name
                    }, void 0, false, {
                        fileName: "[project]/src/components/stories/Reviews.js",
                        lineNumber: 27,
                        columnNumber: 80
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: [
                            "Google review · ",
                            when
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/stories/Reviews.js",
                        lineNumber: 27,
                        columnNumber: 93
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/stories/Reviews.js",
                lineNumber: 27,
                columnNumber: 74
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/stories/Reviews.js",
        lineNumber: 27,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c1 = Who;
function Reviews() {
    _s();
    const g = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].google;
    const dialog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const strip = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [topic, setTopic] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [full, setFull] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [held, setHeld] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [chosen, setChosen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const list = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$reviews$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reviews"].filter(([, , text])=>topics[topic][1].test(text));
    // reading (pointer or keyboard on the stage, or the pop-up) holds the current review
    const { ref, step, play, still, go } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(list.length, held || full ? 1e9 : MS);
    const i = still && !chosen ? 0 : step % list.length;
    const [name, when, text] = list[i];
    const running = play && !held && !full;
    const show = (n)=>{
        setChosen(true);
        go((n + list.length) % list.length);
    };
    const pick = (t)=>{
        setTopic(t);
        setChosen(true);
        go(0);
    };
    // keep the current face in view within its own strip, without moving the page
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Reviews.useEffect": ()=>{
            const el = strip.current;
            const face = el.children[i];
            el.scrollTo({
                left: face.offsetLeft - el.clientWidth / 2 + face.offsetWidth / 2,
                behavior: "smooth"
            });
        }
    }["Reviews.useEffect"], [
        i,
        topic
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "rv",
        "aria-labelledby": "rv-h",
        ref: ref,
        "data-play": play,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "wrap rv-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "rv-side",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rv-seal",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        viewBox: "0 0 200 200",
                                        "aria-hidden": "true",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "100",
                                                cy: "100",
                                                r: "88"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stories/Reviews.js",
                                                lineNumber: 60,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "100",
                                                cy: "100",
                                                r: "88",
                                                className: "rv-arc",
                                                pathLength: "100"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stories/Reviews.js",
                                                lineNumber: 61,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "100",
                                                cy: "100",
                                                r: "74",
                                                className: "rv-ticks"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stories/Reviews.js",
                                                lineNumber: 62,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stories/Reviews.js",
                                        lineNumber: 59,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: g.rating
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stories/Reviews.js",
                                                lineNumber: 64,
                                                columnNumber: 16
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Stars, {}, void 0, false, {
                                                fileName: "[project]/src/components/stories/Reviews.js",
                                                lineNumber: 64,
                                                columnNumber: 33
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stories/Reviews.js",
                                        lineNumber: 64,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stories/Reviews.js",
                                lineNumber: 58,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "rv-h",
                                children: [
                                    g.count,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "five-star"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stories/Reviews.js",
                                        lineNumber: 66,
                                        columnNumber: 35
                                    }, this),
                                    " reviews on ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        children: "Google."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stories/Reviews.js",
                                        lineNumber: 66,
                                        columnNumber: 69
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stories/Reviews.js",
                                lineNumber: 66,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rv-topics",
                                role: "group",
                                "aria-label": "Show reviews that mention",
                                children: topics.map(([t], k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-pressed": k === topic,
                                        onClick: ()=>pick(k),
                                        children: t
                                    }, t, false, {
                                        fileName: "[project]/src/components/stories/Reviews.js",
                                        lineNumber: 68,
                                        columnNumber: 37
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/stories/Reviews.js",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: g.url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: [
                                    "See them on Google ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow",
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stories/Reviews.js",
                                        lineNumber: 70,
                                        columnNumber: 88
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stories/Reviews.js",
                                lineNumber: 70,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/stories/Reviews.js",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rv-main",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rv-deck",
                                onPointerEnter: (e)=>e.pointerType === "mouse" && setHeld(true),
                                onPointerLeave: ()=>setHeld(false),
                                onFocus: ()=>setHeld(true),
                                onBlur: ()=>setHeld(false),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                                    className: "rv-card",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "rv-mark",
                                            "aria-hidden": "true",
                                            children: "”"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stories/Reviews.js",
                                            lineNumber: 76,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Stars, {}, void 0, false, {
                                            fileName: "[project]/src/components/stories/Reviews.js",
                                            lineNumber: 77,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                            "data-size": text.length < 90 ? "xl" : text.length < 200 ? "l" : "m",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                ref: fit,
                                                children: text
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stories/Reviews.js",
                                                lineNumber: 78,
                                                columnNumber: 95
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stories/Reviews.js",
                                            lineNumber: 78,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "rv-read",
                                            onClick: ()=>{
                                                setFull([
                                                    name,
                                                    when,
                                                    text
                                                ]);
                                                dialog.current.showModal();
                                            },
                                            children: "Read the full review"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stories/Reviews.js",
                                            lineNumber: 79,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Who, {
                                                name: name,
                                                when: when
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stories/Reviews.js",
                                                lineNumber: 80,
                                                columnNumber: 27
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stories/Reviews.js",
                                            lineNumber: 80,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "rv-time",
                                            "data-on": running,
                                            style: {
                                                "--ms": `${MS}ms`
                                            },
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stories/Reviews.js",
                                            lineNumber: 81,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, `${topic}-${i}`, true, {
                                    fileName: "[project]/src/components/stories/Reviews.js",
                                    lineNumber: 75,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/stories/Reviews.js",
                                lineNumber: 74,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rv-nav",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>show(i - 1),
                                        "aria-label": "Previous review",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            name: "back"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stories/Reviews.js",
                                            lineNumber: 86,
                                            columnNumber: 92
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stories/Reviews.js",
                                        lineNumber: 86,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        ref: strip,
                                        children: list.map(([n, w], k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    "aria-current": k === i,
                                                    "aria-label": `Review by ${n}`,
                                                    onClick: ()=>show(k),
                                                    children: n[0].toUpperCase()
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stories/Reviews.js",
                                                    lineNumber: 89,
                                                    columnNumber: 33
                                                }, this)
                                            }, n + w, false, {
                                                fileName: "[project]/src/components/stories/Reviews.js",
                                                lineNumber: 89,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stories/Reviews.js",
                                        lineNumber: 87,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>show(i + 1),
                                        "aria-label": "Next review",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            name: "arrow"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stories/Reviews.js",
                                            lineNumber: 92,
                                            columnNumber: 88
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stories/Reviews.js",
                                        lineNumber: 92,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stories/Reviews.js",
                                lineNumber: 85,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "rv-count",
                                children: [
                                    i + 1,
                                    " of ",
                                    list.length,
                                    " written reviews"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stories/Reviews.js",
                                lineNumber: 94,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/stories/Reviews.js",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/stories/Reviews.js",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
                ref: dialog,
                className: "rv-full",
                "aria-label": "Full review",
                onClose: ()=>setFull(null),
                onClick: (e)=>e.target === dialog.current && dialog.current.close(),
                children: full && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "rv-x",
                            onClick: ()=>dialog.current.close(),
                            "aria-label": "Close review",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                name: "close"
                            }, void 0, false, {
                                fileName: "[project]/src/components/stories/Reviews.js",
                                lineNumber: 101,
                                columnNumber: 117
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/stories/Reviews.js",
                            lineNumber: 101,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Stars, {}, void 0, false, {
                            fileName: "[project]/src/components/stories/Reviews.js",
                            lineNumber: 102,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "rv-text",
                            children: full[2]
                        }, void 0, false, {
                            fileName: "[project]/src/components/stories/Reviews.js",
                            lineNumber: 103,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Who, {
                            name: full[0],
                            when: full[1]
                        }, void 0, false, {
                            fileName: "[project]/src/components/stories/Reviews.js",
                            lineNumber: 104,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/stories/Reviews.js",
                    lineNumber: 100,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/stories/Reviews.js",
                lineNumber: 98,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/stories/Reviews.js",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
_s(Reviews, "5+waDhaGzGoKbZqOBJ8DLmggff4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c2 = Reviews;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Stars");
__turbopack_context__.k.register(_c1, "Who");
__turbopack_context__.k.register(_c2, "Reviews");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/stories/StoryHero.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>StoryHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const HOLD = 7000;
function StoryHero({ stories, children }) {
    _s();
    const { ref, step, play, still, go } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(stories.length, HOLD);
    const films = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const i = step % stories.length;
    const now = stories[i];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StoryHero.useEffect": ()=>{
            films.current.forEach({
                "StoryHero.useEffect": (v, k)=>{
                    if (k === i && play && !still) v.play().catch({
                        "StoryHero.useEffect": ()=>{}
                    }["StoryHero.useEffect"]);
                    else v.pause();
                }
            }["StoryHero.useEffect"]);
        }
    }["StoryHero.useEffect"], [
        i,
        play,
        still
    ]);
    // Split the quote into words, remembering which belong to a highlighted phrase.
    const marks = now.mark.map((p)=>[
            now.quote.indexOf(p),
            now.quote.indexOf(p) + p.length
        ]);
    const words = [
        ...now.quote.matchAll(/\S+/g)
    ].map((m)=>({
            text: m[0],
            hi: marks.some(([a, b])=>m.index >= a && m.index < b)
        }));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "sh",
        ref: ref,
        "data-play": play || undefined,
        "aria-label": "Client stories",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sh-films",
                "aria-hidden": "true",
                children: stories.map((s, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                        ref: (v)=>{
                            films.current[k] = v;
                        },
                        "data-on": k === i || undefined,
                        muted: true,
                        loop: true,
                        playsInline: true,
                        preload: k ? "metadata" : "auto",
                        poster: `/media/${s.film}.jpg`,
                        disablePictureInPicture: true,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("source", {
                            src: `/media/${s.film}.mp4`,
                            type: "video/mp4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/stories/StoryHero.js",
                            lineNumber: 33,
                            columnNumber: 13
                        }, this)
                    }, s.name, false, {
                        fileName: "[project]/src/components/stories/StoryHero.js",
                        lineNumber: 32,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/stories/StoryHero.js",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "wrap sh-body",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sh-main",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    children,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "ar-actions",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                className: "x-btn x-btn-primary",
                                                href: `#story-${now.name.toLowerCase()}`,
                                                onClick: (e)=>{
                                                    // on phones and tablets each story is its own screen, with its own copy of the anchor
                                                    const key = now.name.toLowerCase();
                                                    const target = document.getElementById(`story-${key}`);
                                                    if (target && target.offsetParent !== null) return;
                                                    const small = document.getElementById(`story-${key}-m`);
                                                    if (small) {
                                                        e.preventDefault();
                                                        small.scrollIntoView({
                                                            behavior: "smooth"
                                                        });
                                                    }
                                                },
                                                children: [
                                                    "Read ",
                                                    now.name,
                                                    "'s story ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        name: "arrow",
                                                        size: 18
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/stories/StoryHero.js",
                                                        lineNumber: 49,
                                                        columnNumber: 47
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/stories/StoryHero.js",
                                                lineNumber: 42,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                                className: "x-btn x-btn-outline",
                                                children: "Start your own"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stories/StoryHero.js",
                                                lineNumber: 50,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stories/StoryHero.js",
                                        lineNumber: 41,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stories/StoryHero.js",
                                lineNumber: 40,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                                className: "sh-say",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                            "aria-label": now.quote,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                "aria-hidden": "true",
                                                children: [
                                                    "“",
                                                    words.map((w, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            "data-hi": w.hi || undefined,
                                                            style: {
                                                                "--w": k
                                                            },
                                                            children: [
                                                                w.text,
                                                                k < words.length - 1 ? " " : ""
                                                            ]
                                                        }, k, true, {
                                                            fileName: "[project]/src/components/stories/StoryHero.js",
                                                            lineNumber: 57,
                                                            columnNumber: 67
                                                        }, this)),
                                                    "”"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/stories/StoryHero.js",
                                                lineNumber: 57,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stories/StoryHero.js",
                                            lineNumber: 56,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                    "aria-hidden": "true",
                                                    children: now.name[0]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stories/StoryHero.js",
                                                    lineNumber: 59,
                                                    columnNumber: 27
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                            children: now.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/stories/StoryHero.js",
                                                            lineNumber: 59,
                                                            columnNumber: 72
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                            children: now.tag
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/stories/StoryHero.js",
                                                            lineNumber: 59,
                                                            columnNumber: 89
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/stories/StoryHero.js",
                                                    lineNumber: 59,
                                                    columnNumber: 66
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/stories/StoryHero.js",
                                            lineNumber: 59,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, now.name, true, {
                                    fileName: "[project]/src/components/stories/StoryHero.js",
                                    lineNumber: 55,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/stories/StoryHero.js",
                                lineNumber: 54,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/stories/StoryHero.js",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sh-list",
                        role: "group",
                        "aria-label": "Choose a story",
                        children: stories.map((s, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-pressed": k === i,
                                onClick: ()=>go(k),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("u", {
                                        "aria-hidden": "true",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("s", {}, k === i ? `on${i}` : "off", false, {
                                            fileName: "[project]/src/components/stories/StoryHero.js",
                                            lineNumber: 67,
                                            columnNumber: 37
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stories/StoryHero.js",
                                        lineNumber: 67,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: s.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stories/StoryHero.js",
                                        lineNumber: 68,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: s.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stories/StoryHero.js",
                                        lineNumber: 69,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, s.name, true, {
                                fileName: "[project]/src/components/stories/StoryHero.js",
                                lineNumber: 66,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/stories/StoryHero.js",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sh-note",
                        children: "Footage of Nick coaching, not of the clients quoted."
                    }, void 0, false, {
                        fileName: "[project]/src/components/stories/StoryHero.js",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/stories/StoryHero.js",
                lineNumber: 38,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/stories/StoryHero.js",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_s(StoryHero, "htfBJLKEmzxwgQz1SrvBnQ7WzmQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = StoryHero;
var _c;
__turbopack_context__.k.register(_c, "StoryHero");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/reviews.js [app-client] (ecmascript)",((__turbopack_context__) => {


// Every written review on the Google Business Profile, word for word, newest first.
// Collected 20 December 2026. Reviews that are a star rating with no text are not listed.
__turbopack_context__.s([
    "reviews",
    ()=>reviews
]);
const reviews = [
    [
        "Kelly Wilson",
        "September 2026",
        "Nick is a great personal trainer.\nHe took the time to learn my health history, my goals and personal limitations before getting started. He is patient with my lack of co-ordination, perfects my form and explains why I am doing an exercise. He switches up my workouts all the time so it remains engaging and continues to be challenging. If something is too uncomfortable for me, Nick adapts to something else. He checks up on how I am and I feel I can reach out. I haven't been working with Nick for very long, but I am seeing results - weight loss, muscle gain and improved flexibility. I am really looking forward to seeing the difference in my health and wellbeing a few more months down the line."
    ],
    [
        "Scott Edwards",
        "July 2026",
        "Had my first lesson with Nick the other day, he has great knowledge, works at your pace, has infectious positivity which makes you feel immediately comfortable, and he is super supportive. I can doubt myself but Nick makes me believe in myself and that I will achieve the result I am looking for.\n\nI highly recommend him."
    ],
    [
        "Natalie",
        "December 2025",
        "Nick has been helping me to build strength and general fitness over the last 6 weeks.  He gives a lot of varied exercises which keeps you interested and can start to feel results. Look forward to see how I am at the 12 week point 😊 thanks Nick!"
    ],
    [
        "Eric Briar",
        "December 2025",
        "5 weeks in and really noticing a difference. Thanks Nick."
    ],
    [
        "Mónika Dobor",
        "September 2025",
        "Nick is very professional and motivating personal trainer who always listen to my goals. I appriciate how he focuses on proper form and long term progress not quick fixes.  Highly recommend him."
    ],
    [
        "Julian Raby",
        "September 2025",
        "Nick has made a huge difference to my strength and general health. We work out twice a week and the improvements have been marked in a little over two months. .\nThe fact that he comes to our house is a huge bonus.\nRecommend Nick highly. He changes the exercises regularly to work different parts of the body. And it makes sure the sessions are not boringly repetitive.\nHe’s v good"
    ],
    [
        "France Dutertre",
        "September 2025",
        "I absolutely recommend! Friendly, motivating, and always supportive. Training with Nick is fun and effective. Highly recommend to anyone looking to reach their fitness goals."
    ],
    [
        "Chloe Murray",
        "July 2025",
        "Nick is SUPER lovely, very personable and knows his stuff when it comes to fitness. My Mum and I have completed PT sessions with Nick where we've worked through our fitness goals, understood exercise adjustments due to injury and the really dug deep on the importance of consistency when working out. Nick has a natural warm, welcoming and encouraging aura about him. If you're thinking about working on your fitness journey then I can't recommend Nick enough."
    ],
    [
        "Hilary Charman",
        "July 2025",
        "I have recommended Nik to my friends and family as he was so helpful in showing me the correct way to use weights and creating a personalised workout for me to use. He's also very kind and knowledgeable and has given me ongoing advice when I've needed it."
    ],
    [
        "Somer Setcomms",
        "July 2025",
        "Nick is a great personal trainer and adapts workouts according to need and ability. We have changed mine several times to reflect my (lack of) fitness and I’m delighted with the results. So much fitter and starting to look it too! Happy to recommend Nick!"
    ],
    [
        "Nourish, Flourish And Fly",
        "July 2025",
        "I can’t recommend Nick highly enough.  I would refer my health coaching or massage clients to him without hesitation. His professionalism, genuine care and approachable nature make him a reliable and committed partner in supporting his clients’ physical wellness needs.\n\nHe has a rare ability to tailor each session to the individual - no cookie-cutter plans, just thoughtful, well-structured training that truly meets people where they are at.   On a personal level, he’s trustworthy, grounded and passionate about what he does.\n\nIf you want to feel stronger, more motivated and genuinely cared for, he will be a real asset to your health and fitness journey."
    ],
    [
        "Phil Jarman",
        "July 2025",
        "Fantastic personal trainer.. years of experience  knowledge and Nick makes the workouts fun with amazing results .. thank you nick ... 🙏"
    ],
    [
        "Louise Def",
        "April 2025",
        "Nick has been a really supportive and motivating trainer for me. I was in poor shape due to health issues before I started training and his adaptive approach and experience has really helped me to get back on my feet and improve my all round health and strength. Would highly recommend"
    ],
    [
        "Pip Kalsi",
        "March 2025",
        "Nick was great at tailoring my sessions to support my goal. With the right mix of strength and cardio, each session was different and engaging. Would highly recommend"
    ],
    [
        "Amy Bolt",
        "February 2025",
        "Ive had two personal training sessions with nick to help get back on track with my fitness & to try and shift some weight to help with my work. Nick is punctual, carry’s all equipment needed for you’re session, is very informative i knew no exercise’s and within a week had picked up on what i needed to be doing and am looking forward to seeing my progress going forward. Would highly recommend if you’re not a fan of going to the gym & enjoy doing exercise from the comfort of you’re home."
    ],
    [
        "Jacqueline Murray",
        "February 2025",
        "I’ve been training with Nick for the last 4 weeks and I  can confidently he’s pushed me to be my best.I was nervous to get back into exercise but Nick has been thoroughly supportive.I have really enjoyed training with Nick and we have a good laugh."
    ],
    [
        "Chris Kelly",
        "February 2025",
        "Can't recommend Nick highly enough. There are plenty of trainers out there who claim to know what they are doing and quite often you find that they don't. Nick not only knows what he is doing but he's a really decent guy to boot. One of the best out there."
    ],
    [
        "Hugh Courtenay",
        "February 2025",
        "Nick is a fantastic personal trainer, if you have not used him, do so. You won't regret it, he's great."
    ],
    [
        "Diane Ward",
        "January 2025",
        "I took HIIT classes with Nick some years ago and he made the classes so enjoyable. He helped everyone to work within their own abilities as well as encouraging us to push ourselves that bit further every time. An absolute professional and a genuinely good guy."
    ],
    [
        "Louise Graham",
        "January 2025",
        "Nick is an exceptional personal trainer! His expertise, motivation, and personalised approach make every session both enjoyable and highly effective. He takes the time to understand your goals and creates tailored workouts to help you achieve them, while pushing you just the right amount. His positivity and energy are contagious, making even the toughest sessions feel rewarding. If you’re looking for someone who genuinely cares about your progress and overall wellbeing, Nick is the trainer for you. Highly recommend!"
    ],
    [
        "Paul Mason",
        "December 2024",
        "Nick is a highly motivating instructor who has kick started my fitness journey. He focuses on the mind/body connection, designing a personalised program that is mentally and physically motivating every time we meet. I look forward to the sessions and can see real improvement after just 6 weeks."
    ],
    [
        "Huw Gilbert",
        "December 2024",
        "As I’m getting ready to ring in a new year, and doing so with family as we revisit Dubai after eight years away, I’m reminded both of the importance of New Year’s resolution, and also the best one I ever made, 10 years ago when I signed up as a client of Nick Kelly, a world class personal trainer. I can’t recommend Nick more highly as a trainer, a motivator and an all around great person. I moved away from Dubai in 2016, and while I’ve never been able to regain the full strength or physique that Nick helped me achieve a decade ago, the lessons he taught me about fitness, nutrition and the mind-body-spirit connection have stayed with me and helped me live a healthy lifestyle ever since. Nick’s dedication, commitment, humor and care for each one of his clients is an absolute difference-maker when it comes to achieving the results his clients seek. Thanks Nick for all you’ve done for me and others! Happy New Year!"
    ],
    [
        "Glitter Girl",
        "December 2024",
        "My son is an Elite Athlete and has been working with Nick since May 2024, and I can confidently say that Nick is one of the most skilled and dedicated personal trainers he has worked with. From the very first session, it was clear that  Nick is deeply passionate about helping clients achieve their fitness goals in a safe, effective, and sustainable way.\n\nNick took the time to get to know my son and understand him and what he needed to achieve through the sessions.  He designed a program that was not only tailored to my son’s needs but was also adaptable as he progressed. Nick also made sure that my son’s form was correct at every stage. Whether it was strength training, mobility work, or cardio, every session felt purposeful and aligned with my son’s objectives.\n\nNick is very good at motivating without being overbearing. He strikes a perfect balance between pushing you to do your best and respecting your limits. He was encouraging and positive and my son throughly enjoys his sessions with Nick.\n\nThanks to Nick my son has been able to build on his fitness and has seen good progress in both his strength and overall fitness.\n\nNick is always punctual, prepared, and professional."
    ],
    [
        "sonalikanwar",
        "November 2024",
        "Nick is an exceptional trainer, who goes above and beyond to make sure you achieve results and keep them!"
    ],
    [
        "Samer Jannoun",
        "November 2024",
        "Head the pleasure of working with Nick some time ago for PT, and I can recommend him.\n\nHe keeps workouts fresh and exciting and is knowledgeable and supportive."
    ],
    [
        "Amanda Lockyer",
        "November 2024",
        "Nick is an excellent trainer very knowledgeable and patient.\nHe gives clear and easy advice to follow that has helped me transform my health and fitness. Highly recommended."
    ],
    [
        "SARAH MILLS",
        "November 2024",
        "Nick brings five star personal training to all his clients. Tailor made to support everyone get fit and feel amazing"
    ],
    [
        "Paul Rutherford",
        "November 2024",
        "As a fellow professional in the industry I can confirm that Nick Kelly is incredibly knowledgeable about exercise science and always tailors workouts to each client's individual needs, ensuring maximum results while minimizing risk.\n\nHis motivational skills are top-notch, consistently pushing clients to reach their full potential while maintaining a supportive and positive atmosphere.\n\nI have passed many clients on to him in the past and would not hesitate to do so in the future.\n\nIf you are looking for a PT in the area .... Nick Kelly should be your first choice! *****"
    ],
    [
        "Jonathan Holley",
        "November 2024",
        "Nick really knows his stuff. We clicked immediately and he has helped me regain my fitness (and waistline!) He makes my sessions fun but keeps me working.  Different exercises and equipment mean it's never boring & always effective"
    ],
    [
        "Guy Langston",
        "November 2024",
        "Great trainer! Flexible options - trained both my wife and I in our barn. Lots of experience and a varied, fun training programme."
    ],
    [
        "Beverley Tourle",
        "November 2024",
        "My husband and I had the joy of working with Nick, through joint personal training sessions, at home.  Nick is good at motivating one to put in maximum effort for the session. His work-outs are varied, which kept me engaged. Overall good experience and can recommend"
    ],
    [
        "Rosemary Puddepha",
        "November 2024",
        "My husband has been using Nick as a personal trainer for nearly a year and has found him to be very knowledgeable, encouraging and  helpful in achieving goals."
    ],
    [
        "Darryl King",
        "November 2024",
        "Id just like to leave a review on my journey so far with Nick @NKPersonalTrainer. I could not be happier with all of the knowleadge and expertise this guy has and how far i have come in a short space of time. Im cannot  recommend Nick enough. Thanks Nick ⭐️⭐️⭐️⭐️⭐️"
    ],
    [
        "Paul Hansen",
        "November 2024",
        "Despite being nervous about getting a personal trainer, I found Nick to be an absolute professional, with empathy and understanding in regard to my own personal situation. Nick helped me get back on track with both my physical health and with rebuilding my own confidence too. Would highly recommend to anyone looking for a 121 personal trainer."
    ],
    [
        "Hugh",
        "November 2024",
        "Nick is an amazing personal trainer, I've worked with him for a while now and can't recommend him enough. If you want to see results then Nick is your man!"
    ],
    [
        "Raman Berent",
        "November 2024",
        "Nick Kelly was one of the best personal trainers I had. Knowledgeable and intense, mixing cardio and strength optimally, all of it with a great sense of humour that made the sessions enjoyable. I still regularly practice some of the warm up exercises he taught me back then."
    ],
    [
        "Frog DXB",
        "November 2024",
        "Nick helped me lose weight and motivated me to become fitter"
    ]
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_0co1fzlvs0ma9._.js.map