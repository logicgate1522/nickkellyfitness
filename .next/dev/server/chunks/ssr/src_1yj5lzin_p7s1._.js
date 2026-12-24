(()=>{"use strict";module.exports=["[project]/src/components/areas/ArFx.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/components/areas/BookVisual.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>BookVisual
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Wizard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Wizard.js [app-ssr] (ecmascript)");
"use client";
;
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
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [picked, setPicked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [peek, setPeek] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const io = new IntersectionObserver(([e])=>setOn(e.isIntersecting), {
            threshold: 0.2
        });
        io.observe(root.current);
        return ()=>io.disconnect();
    }, []);
    const progress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(({ step: s, feeling })=>{
        setStep(s);
        setPicked(feeling);
    }, []);
    const preview = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>setPeek(id), []);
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bs-wrap wrap",
        ref: root,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bs",
            "data-on": String(on),
            "data-step": step,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bs-photos",
                    "aria-hidden": "true",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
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
                        Object.values(PLANS).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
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
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bs-shade",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/areas/BookVisual.js",
                    lineNumber: 47,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bs-head",
                    children: head
                }, void 0, false, {
                    fileName: "[project]/src/components/areas/BookVisual.js",
                    lineNumber: 49,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bs-left",
                    "aria-live": "polite",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bs-plan",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "bs-label",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: title
                            }, title, false, {
                                fileName: "[project]/src/components/areas/BookVisual.js",
                                lineNumber: 53,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "bs-tag",
                                children: tag
                            }, tag, false, {
                                fileName: "[project]/src/components/areas/BookVisual.js",
                                lineNumber: 54,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "bs-lines",
                                children: lines.map(([d, t], k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        style: {
                                            "--k": k
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: d
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/BookVisual.js",
                                                lineNumber: 58,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bs-form ar-wizard",
                    "data-a": "up",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Wizard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
}),"[project]/src/components/areas/HowStory.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>HowStory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$VideoLoop$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/VideoLoop.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const HOLD = 5500;
function HowStory({ name, hub }) {
    const [at, setAt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [seen, setSeen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const io = new IntersectionObserver(([e])=>setSeen(e.isIntersecting), {
            threshold: 0.35
        });
        io.observe(root.current);
        return ()=>io.disconnect();
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const t = setTimeout(()=>setAt((a)=>(a + 1) % 3), HOLD);
        return ()=>clearTimeout(t);
    }, [
        at,
        seen
    ]);
    const run = seen;
    const cards = [
        {
            title: "A free 15-minute chat",
            text: "Tell Nick your goals and what a good week looks like. No obligation.",
            label: "Chat",
            media: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$VideoLoop$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                name: "talk",
                className: "vh-media"
            }, void 0, false, {
                fileName: "[project]/src/components/areas/HowStory.js",
                lineNumber: 33,
                columnNumber: 14
            }, this),
            ui: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "vh-ui vh-call",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "vs",
                        style: {
                            "--d": 0.15
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: "/images/nick-portrait.jpg",
                                alt: "",
                                width: 46,
                                height: 46,
                                className: "vh-av"
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 37,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: "Nick Kelly"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/HowStory.js",
                                        lineNumber: 38,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: "Free consultation"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/HowStory.js",
                                        lineNumber: 38,
                                        columnNumber: 36
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 38,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: "15:00"
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 39,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/HowStory.js",
                        lineNumber: 36,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "vh-clock vs",
                        style: {
                            "--d": 0.35
                        },
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                            fileName: "[project]/src/components/areas/HowStory.js",
                            lineNumber: 41,
                            columnNumber: 83
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/HowStory.js",
                        lineNumber: 41,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "vh-goals",
                        children: [
                            [
                                "Strength",
                                1
                            ],
                            [
                                "Balance",
                                1
                            ],
                            [
                                "Mobility",
                                0
                            ],
                            [
                                "Confidence",
                                0
                            ]
                        ].map(([g, on], k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "vs",
                                "data-on": on,
                                style: {
                                    "--d": 0.8 + k * 0.3
                                },
                                children: [
                                    on ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "check",
                                        size: 13
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/HowStory.js",
                                        lineNumber: 44,
                                        columnNumber: 94
                                    }, this) : null,
                                    g
                                ]
                            }, g, true, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 44,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/HowStory.js",
                        lineNumber: 42,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/areas/HowStory.js",
                lineNumber: 35,
                columnNumber: 9
            }, this)
        },
        {
            title: "A plan around your home",
            text: "Strength, balance and mobility, shaped to your space and your pace.",
            label: "Plan",
            media: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                src: "/photos/client-garden-floor.jpg",
                alt: "",
                fill: true,
                sizes: "(max-width: 960px) 100vw, 60vw",
                className: "vh-media",
                style: {
                    objectPosition: "50% 40%"
                }
            }, void 0, false, {
                fileName: "[project]/src/components/areas/HowStory.js",
                lineNumber: 52,
                columnNumber: 14
            }, this),
            ui: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "vh-ui vh-week",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "vh-wtop vs",
                        style: {
                            "--d": 0.15
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Your week"
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 55,
                                columnNumber: 63
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Living room"
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 55,
                                columnNumber: 79
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Garden"
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 55,
                                columnNumber: 103
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/HowStory.js",
                        lineNumber: 55,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        children: [
                            [
                                "Mon",
                                "Strength",
                                78
                            ],
                            [
                                "Wed",
                                "Balance and mobility",
                                62
                            ],
                            [
                                "Fri",
                                "Full body",
                                90
                            ]
                        ].map(([d, t, w], k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "vs",
                                style: {
                                    "--d": 0.45 + k * 0.45,
                                    "--w": `${w}%`
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: d
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/HowStory.js",
                                        lineNumber: 59,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: t
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/HowStory.js",
                                                lineNumber: 59,
                                                columnNumber: 43
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: "45 min"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/HowStory.js",
                                                lineNumber: 59,
                                                columnNumber: 53
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/areas/HowStory.js",
                                        lineNumber: 59,
                                        columnNumber: 37
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        "aria-hidden": "true",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("u", {}, void 0, false, {
                                            fileName: "[project]/src/components/areas/HowStory.js",
                                            lineNumber: 59,
                                            columnNumber: 103
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/HowStory.js",
                                        lineNumber: 59,
                                        columnNumber: 81
                                    }, this)
                                ]
                            }, d, true, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 58,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/HowStory.js",
                        lineNumber: 56,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/areas/HowStory.js",
                lineNumber: 54,
                columnNumber: 9
            }, this)
        },
        {
            title: "Nick arrives with the kit",
            text: `Sessions come to you in ${name}. You just need a little clear floor.`,
            label: "Arrive",
            media: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                src: "/photos/kit-garden.jpg",
                alt: "",
                fill: true,
                sizes: "(max-width: 960px) 100vw, 60vw",
                className: "vh-media"
            }, void 0, false, {
                fileName: "[project]/src/components/areas/HowStory.js",
                lineNumber: 68,
                columnNumber: 14
            }, this),
            ui: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "vh-ui vh-arrive",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                    children: [
                        [
                            `Leaves ${hub}`,
                            "Everything loaded"
                        ],
                        [
                            "Kettlebells · bands · TRX",
                            "Ready to set up"
                        ],
                        [
                            `At your door in ${name}`,
                            "First rep, on time"
                        ]
                    ].map(([t, s], k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: "vs",
                            style: {
                                "--d": 0.25 + k * 0.75
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    "aria-hidden": "true",
                                    children: k === 2 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "check",
                                        size: 13
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/HowStory.js",
                                        lineNumber: 74,
                                        columnNumber: 50
                                    }, this) : null
                                }, void 0, false, {
                                    fileName: "[project]/src/components/areas/HowStory.js",
                                    lineNumber: 74,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: t
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/HowStory.js",
                                            lineNumber: 75,
                                            columnNumber: 23
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                            children: s
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/HowStory.js",
                                            lineNumber: 75,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/areas/HowStory.js",
                                    lineNumber: 75,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, t, true, {
                            fileName: "[project]/src/components/areas/HowStory.js",
                            lineNumber: 73,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/areas/HowStory.js",
                    lineNumber: 71,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/areas/HowStory.js",
                lineNumber: 70,
                columnNumber: 9
            }, this)
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "vh",
        ref: root,
        style: {
            "--hold": `${HOLD}ms`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                className: "vh-rail",
                "aria-hidden": "true",
                children: cards.map((c, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        "data-on": at === k,
                        "data-done": at > k,
                        onClick: ()=>setAt(k),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "0",
                                    k + 1
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 89,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: c.label
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 89,
                                columnNumber: 34
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("u", {
                                    "data-run": at === k && run
                                }, `${k}-${at === k && run}`, false, {
                                    fileName: "[project]/src/components/areas/HowStory.js",
                                    lineNumber: 89,
                                    columnNumber: 53
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 89,
                                columnNumber: 50
                            }, this)
                        ]
                    }, c.label, true, {
                        fileName: "[project]/src/components/areas/HowStory.js",
                        lineNumber: 88,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/areas/HowStory.js",
                lineNumber: 86,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "vh-cards",
                role: "tablist",
                "aria-label": "How it works",
                children: cards.map((c, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: "vh-card",
                        "data-on": at === k,
                        onClick: ()=>setAt(k),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "vh-bg",
                                children: c.media
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 96,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                role: "tab",
                                "aria-selected": at === k,
                                className: "vh-head",
                                onClick: ()=>setAt(k),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "vh-num",
                                        children: [
                                            "0",
                                            k + 1
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/areas/HowStory.js",
                                        lineNumber: 98,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "vh-title",
                                        children: c.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/HowStory.js",
                                        lineNumber: 99,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 97,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "vh-text",
                                children: c.text
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 101,
                                columnNumber: 13
                            }, this),
                            at === k && c.ui
                        ]
                    }, c.title, true, {
                        fileName: "[project]/src/components/areas/HowStory.js",
                        lineNumber: 95,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/areas/HowStory.js",
                lineNumber: 93,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "vh-stage",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "vh-st-copy",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "vh-st-title",
                                children: cards[at].title
                            }, `h${at}`, false, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 109,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "vh-st-text",
                                children: cards[at].text
                            }, `t${at}`, false, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 110,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/HowStory.js",
                        lineNumber: 108,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "vh-st-panel",
                        children: cards[at].ui
                    }, `p${at}`, false, {
                        fileName: "[project]/src/components/areas/HowStory.js",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                        className: "vh-tabs",
                        role: "tablist",
                        "aria-label": "Choose a step",
                        children: cards.map((c, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": at === k,
                                    "data-on": at === k,
                                    "data-done": at > k,
                                    onClick: ()=>setAt(k),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                "0",
                                                k + 1
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/areas/HowStory.js",
                                            lineNumber: 117,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: c.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/HowStory.js",
                                            lineNumber: 117,
                                            columnNumber: 38
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("u", {
                                                "data-run": at === k && run
                                            }, `${k}-${at === k && run}`, false, {
                                                fileName: "[project]/src/components/areas/HowStory.js",
                                                lineNumber: 117,
                                                columnNumber: 57
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/HowStory.js",
                                            lineNumber: 117,
                                            columnNumber: 54
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/areas/HowStory.js",
                                    lineNumber: 116,
                                    columnNumber: 15
                                }, this)
                            }, c.label, false, {
                                fileName: "[project]/src/components/areas/HowStory.js",
                                lineNumber: 115,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/HowStory.js",
                        lineNumber: 113,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/areas/HowStory.js",
                lineNumber: 107,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/areas/HowStory.js",
        lineNumber: 85,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/areas/RegionHero.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>RegionHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/areas.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/geo.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const VW = 760, VH = 620, KX = 0.633, TOUR = 2600;
const hullOf = (pts)=>{
    const p = [
        ...pts
    ].sort((a, b)=>a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b)=>(a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const build = (list)=>list.reduce((h, q)=>{
            while(h.length > 1 && cross(h[h.length - 2], h[h.length - 1], q) <= 0)h.pop();
            h.push(q);
            return h;
        }, []);
    const lo = build(p), up = build([
        ...p
    ].reverse());
    return [
        ...lo.slice(0, -1),
        ...up.slice(0, -1)
    ];
};
// The region drawn from the real positions of its places: the coast, a glowing outline round everywhere Nick covers, the towns as
// big links and the villages as small dots. A route from the Axminster base lights up to each town in turn.
function build(towns, villages, base) {
    const all = [
        ...towns,
        ...villages,
        base
    ];
    const lng = all.map((p)=>p.lng), lat = all.map((p)=>p.lat);
    const minLng = Math.min(...lng), maxLat = Math.max(...lat);
    const xs = (Math.max(...lng) - minLng) * KX, ys = maxLat - Math.min(...lat);
    const k = Math.min((VW - 250) / Math.max(xs, 0.01), (VH - 190) / Math.max(ys, 0.01));
    const sy = Math.min(1.9, Math.max(1, (VH - 190) / Math.max(ys * k, 1)));
    const ox = (VW - xs * k) / 2, oy = (VH - ys * k * sy) / 2;
    const at = (p)=>[
            ox + (p.lng - minLng) * KX * k,
            oy + (maxLat - p.lat) * k * sy
        ];
    const nodes = towns.map((t)=>{
        const [x, y] = at(t);
        return {
            ...t,
            x,
            y
        };
    });
    const coast = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COAST"].map(([lg, lt])=>at({
            lng: lg,
            lat: lt
        }));
    const coastPts = (x)=>{
        for(let i = 1; i < coast.length; i++)if (x <= coast[i][0]) {
            const [x0, y0] = coast[i - 1], [x1, y1] = coast[i];
            return y0 + (y1 - y0) * (x - x0) / Math.max(1, x1 - x0);
        }
        return coast[coast.length - 1][1];
    };
    // each label sits beside its town, on the side with more room, then is moved up or down until it touches no other label or town
    const box = (n)=>{
        const w = n.name.length * 9.6 + 8;
        return n.right ? [
            n.x + 26,
            n.x + 26 + w
        ] : [
            n.x - 26 - w,
            n.x - 26
        ];
    };
    nodes.forEach((n)=>{
        n.right = n.x < VW * 0.58;
        n.ly = n.y;
    });
    // the region itself sits on the clearest spot of land near the middle of its towns, so every route can leave it without crossing a town
    const mid = {
        x: nodes.reduce((m, n)=>m + n.x, 0) / nodes.length,
        y: nodes.reduce((m, n)=>m + n.y, 0) / nodes.length
    };
    const seaY = (x)=>coastPts(x);
    let hub = mid, best = -1e9;
    for(let x = 120; x <= VW - 120; x += 15)for(let y = 90; y <= VH - 130; y += 15){
        if (y > seaY(x) - 40) continue;
        const near = Math.min(...nodes.map((n)=>Math.hypot(n.x - x, n.y - y)));
        const score = Math.min(near, 130) - 0.12 * Math.hypot(mid.x - x, mid.y - y);
        if (score > best) {
            best = score;
            hub = {
                x,
                y
            };
        }
    }
    const placed = [];
    [
        ...nodes
    ].sort((a, c)=>a.y - c.y).forEach((n)=>{
        const [x0, x1] = box(n);
        const clash = (y)=>placed.some((q)=>{
                const [a0, a1] = box(q);
                return x0 < a1 + 6 && x1 > a0 - 6 && Math.abs(q.ly - y) < 26;
            }) || nodes.some((o)=>o !== n && o.x > x0 - 14 && o.x < x1 + 14 && Math.abs(o.y - y) < 20) || hub.x > x0 - 50 && hub.x < x1 + 50 && Math.abs(hub.y - y) < 50;
        let y = n.y, step = 0;
        while(clash(y) && step < 12){
            step++;
            y = n.y + (step % 2 ? 1 : -1) * Math.ceil(step / 2) * 24;
        }
        n.ly = y;
        placed.push(n);
    });
    const b = at(base);
    return {
        nodes,
        hub,
        base: {
            x: b[0],
            y: b[1]
        },
        dots: villages.map((v)=>{
            const [x, y] = at(v);
            return {
                slug: v.slug,
                name: v.name,
                x,
                y
            };
        }),
        hull: hullOf([
            ...nodes.map((n)=>[
                    n.x,
                    n.y
                ]),
            ...villages.map((v)=>at(v)),
            b
        ]),
        coast: `M${coast.map(([x, y])=>`${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`,
        coastEnd: coast
    };
}
function RegionHero({ region, towns, villages, base, baseIsTown }) {
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [tour, setTour] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [hover, setHover] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const f = requestAnimationFrame(()=>setOn(true));
        return ()=>cancelAnimationFrame(f);
    }, []);
    const geo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>build(towns, villages, base), [
        towns,
        villages,
        base
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!on || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const id = setInterval(()=>setTour((t)=>t + 1), TOUR);
        return ()=>clearInterval(id);
    }, [
        on
    ]);
    const { nodes, dots, hull, coast, coastEnd } = geo;
    const lit = hover || nodes[tour % nodes.length]?.slug;
    const route = (n)=>`M${geo.hub.x.toFixed(1)} ${geo.hub.y.toFixed(1)} Q${((geo.hub.x + n.x) / 2 - (n.y - geo.hub.y) * 0.12).toFixed(1)} ${((geo.hub.y + n.y) / 2 + (n.x - geo.hub.x) * 0.12).toFixed(1)} ${n.x.toFixed(1)} ${n.y.toFixed(1)}`;
    const land = `${coast}L${coastEnd[coastEnd.length - 1][0] + 900} ${coastEnd[coastEnd.length - 1][1]}L${coastEnd[coastEnd.length - 1][0] + 900} -900L-900 -900L-900 ${coastEnd[0][1]}Z`;
    const sea = `${coast}L${coastEnd[coastEnd.length - 1][0] + 900} ${coastEnd[coastEnd.length - 1][1]}L${coastEnd[coastEnd.length - 1][0] + 900} 1500L-900 1500L-900 ${coastEnd[0][1]}Z`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
        className: "rgh",
        "data-in": String(on),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rgh-stage",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        className: "rgh-svg",
                        viewBox: `0 0 ${VW} ${VH}`,
                        role: "group",
                        "aria-label": `${region.name}: the towns Nick covers, and the villages around them`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("clipPath", {
                                        id: "rgh-clip",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                            width: VW,
                                            height: VH,
                                            rx: "30"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/RegionHero.js",
                                            lineNumber: 89,
                                            columnNumber: 37
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                        lineNumber: 89,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("radialGradient", {
                                        id: "rgh-glow",
                                        cx: "50%",
                                        cy: "50%",
                                        r: "50%",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                offset: "0",
                                                stopColor: "#c6f547",
                                                stopOpacity: ".55"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 90,
                                                columnNumber: 69
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                offset: "1",
                                                stopColor: "#c6f547",
                                                stopOpacity: "0"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 90,
                                                columnNumber: 126
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                        lineNumber: 90,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                                        id: "rgh-land",
                                        x1: "0",
                                        y1: "0",
                                        x2: "0",
                                        y2: "1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                offset: "0",
                                                stopColor: "#0f2c52"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 91,
                                                columnNumber: 71
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                offset: "1",
                                                stopColor: "#0a2140"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 91,
                                                columnNumber: 110
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                        lineNumber: 91,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/RegionHero.js",
                                lineNumber: 88,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                clipPath: "url(#rgh-clip)",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: sea,
                                        className: "rgh-sea"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                        lineNumber: 94,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: land,
                                        fill: "url(#rgh-land)"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                        lineNumber: 95,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                        className: "rgh-waves",
                                        "aria-hidden": "true",
                                        children: [
                                            0,
                                            1,
                                            2
                                        ].map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: coast,
                                                style: {
                                                    "--k": k
                                                },
                                                transform: `translate(0 ${14 + k * 16})`
                                            }, k, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 96,
                                                columnNumber: 79
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                        lineNumber: 96,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: coast,
                                        className: "rgh-coast",
                                        pathLength: "1"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                        lineNumber: 97,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                        className: "rgh-grid",
                                        "aria-hidden": "true",
                                        children: [
                                            Array.from({
                                                length: 12
                                            }, (_, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                    x1: k * 70,
                                                    x2: k * 70,
                                                    y1: "0",
                                                    y2: VH
                                                }, `v${k}`, false, {
                                                    fileName: "[project]/src/components/areas/RegionHero.js",
                                                    lineNumber: 99,
                                                    columnNumber: 53
                                                }, this)),
                                            Array.from({
                                                length: 10
                                            }, (_, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                    y1: k * 70,
                                                    y2: k * 70,
                                                    x1: "0",
                                                    x2: VW
                                                }, `h${k}`, false, {
                                                    fileName: "[project]/src/components/areas/RegionHero.js",
                                                    lineNumber: 100,
                                                    columnNumber: 53
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                        lineNumber: 98,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        className: "rgh-hull",
                                        d: `M${hull.map(([x, y])=>`${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`,
                                        style: {
                                            transformBox: "fill-box"
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                        lineNumber: 102,
                                        columnNumber: 13
                                    }, this),
                                    dots.map((d, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            cx: d.x,
                                            cy: d.y,
                                            r: "2.8",
                                            className: "rgh-vil",
                                            style: {
                                                "--k": k
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("title", {
                                                children: d.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 103,
                                                columnNumber: 121
                                            }, this)
                                        }, d.slug, false, {
                                            fileName: "[project]/src/components/areas/RegionHero.js",
                                            lineNumber: 103,
                                            columnNumber: 33
                                        }, this)),
                                    nodes.map((n, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                            className: "rgh-route",
                                            "data-lit": lit === n.slug,
                                            style: {
                                                "--k": k
                                            },
                                            "aria-hidden": "true",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: route(n),
                                                    className: "rgh-route-bed"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/areas/RegionHero.js",
                                                    lineNumber: 106,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: route(n),
                                                    className: "rgh-route-line",
                                                    pathLength: "1"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/areas/RegionHero.js",
                                                    lineNumber: 107,
                                                    columnNumber: 17
                                                }, this),
                                                lit === n.slug && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                    r: "5",
                                                    className: "rgh-car",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("animateMotion", {
                                                        dur: "1.9s",
                                                        repeatCount: "indefinite",
                                                        path: route(n)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                                        lineNumber: 108,
                                                        columnNumber: 70
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/areas/RegionHero.js",
                                                    lineNumber: 108,
                                                    columnNumber: 36
                                                }, this)
                                            ]
                                        }, n.slug, true, {
                                            fileName: "[project]/src/components/areas/RegionHero.js",
                                            lineNumber: 105,
                                            columnNumber: 15
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                        transform: `translate(${geo.hub.x.toFixed(1)} ${geo.hub.y.toFixed(1)})`,
                                        className: "rgh-hub",
                                        "aria-hidden": "true",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                r: "46",
                                                fill: "url(#rgh-glow)"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 112,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                r: "15",
                                                className: "rgh-hub-pulse"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 112,
                                                columnNumber: 54
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                r: "15",
                                                className: "rgh-hub-pulse rgh-hub-pulse2"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 112,
                                                columnNumber: 97
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                r: "13",
                                                className: "rgh-hub-ring"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 113,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                r: "4.5",
                                                className: "rgh-hub-dot"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 113,
                                                columnNumber: 57
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                y: "36",
                                                textAnchor: "middle",
                                                className: "rgh-hub-lab",
                                                children: region.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 114,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                        lineNumber: 111,
                                        columnNumber: 13
                                    }, this),
                                    !baseIsTown && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                        transform: `translate(${geo.base.x} ${geo.base.y})`,
                                        className: "rgh-base",
                                        "aria-hidden": "true",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                r: "34",
                                                fill: "url(#rgh-glow)"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 118,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                r: "9",
                                                className: "rgh-base-ring"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 118,
                                                columnNumber: 56
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                r: "3.5",
                                                className: "rgh-base-dot"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 118,
                                                columnNumber: 98
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                y: "26",
                                                textAnchor: "middle",
                                                className: "rgh-base-lab",
                                                children: "Axminster base"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 119,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                        lineNumber: 117,
                                        columnNumber: 15
                                    }, this),
                                    nodes.map((n, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["areaPath"])(n.slug),
                                            className: "rgh-node",
                                            "data-lit": lit === n.slug,
                                            "aria-label": `Personal trainer ${n.name}`,
                                            onMouseEnter: ()=>setHover(n.slug),
                                            onMouseLeave: ()=>setHover(""),
                                            onFocus: ()=>setHover(n.slug),
                                            onBlur: ()=>setHover(""),
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                transform: `translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})`,
                                                style: {
                                                    "--k": k
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                        r: "30",
                                                        className: "rgh-hit"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                                        lineNumber: 126,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                        r: "11",
                                                        className: "rgh-halo"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                                        lineNumber: 127,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                        r: "9",
                                                        className: "rgh-dot"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                                        lineNumber: 128,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: `M0 0L${n.right ? 22 : -22} ${(n.ly - n.y).toFixed(1)}`,
                                                        className: "rgh-lead"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                                        lineNumber: 129,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                        x: n.right ? 26 : -26,
                                                        y: (n.ly - n.y + 5).toFixed(1),
                                                        textAnchor: n.right ? "start" : "end",
                                                        className: "rgh-lab",
                                                        children: n.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/areas/RegionHero.js",
                                                        lineNumber: 130,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/areas/RegionHero.js",
                                                lineNumber: 125,
                                                columnNumber: 17
                                            }, this)
                                        }, n.slug, false, {
                                            fileName: "[project]/src/components/areas/RegionHero.js",
                                            lineNumber: 123,
                                            columnNumber: 15
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/RegionHero.js",
                                lineNumber: 93,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/RegionHero.js",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "rgh-key",
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                fileName: "[project]/src/components/areas/RegionHero.js",
                                lineNumber: 136,
                                columnNumber: 51
                            }, this),
                            " Towns ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                className: "is-v"
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/RegionHero.js",
                                lineNumber: 136,
                                columnNumber: 63
                            }, this),
                            " Villages"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/RegionHero.js",
                        lineNumber: 136,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/areas/RegionHero.js",
                lineNumber: 86,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "th-chips",
                    "aria-label": `Towns in ${region.name}`,
                    children: nodes.map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["areaPath"])(n.slug),
                                "data-active": lit === n.slug,
                                onMouseEnter: ()=>setHover(n.slug),
                                onMouseLeave: ()=>setHover(""),
                                onFocus: ()=>setHover(n.slug),
                                onBlur: ()=>setHover(""),
                                children: n.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/RegionHero.js",
                                lineNumber: 141,
                                columnNumber: 30
                            }, this)
                        }, n.slug, false, {
                            fileName: "[project]/src/components/areas/RegionHero.js",
                            lineNumber: 141,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/areas/RegionHero.js",
                    lineNumber: 139,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/areas/RegionHero.js",
                lineNumber: 138,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/areas/RegionHero.js",
        lineNumber: 85,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/areas/TownExperience.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>TownExperience
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const YEARS = 23, DUBAI = 10, MS = 2600;
const ticks = Array.from({
    length: YEARS
}, (_, k)=>{
    const a = k / YEARS * Math.PI * 2;
    return {
        x1: 100 + Math.sin(a) * 74,
        y1: 100 - Math.cos(a) * 74,
        x2: 100 + Math.sin(a) * 90,
        y2: 100 - Math.cos(a) * 90
    };
});
const notches = Array.from({
    length: 36
}, (_, k)=>{
    const a = k / 36 * Math.PI * 2;
    return {
        x: 100 + Math.sin(a) * 62,
        y: 100 - Math.cos(a) * 62
    };
});
function TownExperience() {
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [n, setN] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [slam, setSlam] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = root.current;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let raf = 0, t0 = 0, done = false;
        const tick = (t)=>{
            t0 ||= t;
            const p = Math.min(1, (t - t0) / MS);
            setN(Math.round((1 - Math.pow(1 - p, 3)) * YEARS));
            if (p < 1) raf = requestAnimationFrame(tick);
            else setSlam(true);
        };
        const io = new IntersectionObserver(([e])=>{
            if (!e.isIntersecting || done) return;
            done = true;
            el.dataset.live = "true";
            raf = requestAnimationFrame(reduce ? ()=>{
                setN(YEARS);
            } : tick);
        }, {
            threshold: 0.4
        });
        io.observe(el);
        return ()=>{
            io.disconnect();
            cancelAnimationFrame(raf);
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "tx",
        ref: root,
        "data-slam": slam,
        "aria-label": "23 years coaching, 10 of them in Dubai",
        role: "group",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "tx-sky",
                viewBox: "0 0 300 90",
                preserveAspectRatio: "xMidYMax slice",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M0 90V70h14V58h10v12h10V48h8v22h12V64h8v6h10V40l4-14 4 14v30h10V56h12v14h8V50h10v20h14V60h8v10h10V8l3-8 3 8v62h8V44h12v26h10V58h12v12h12V52h10v18h14V62h12v8h20V90z"
                }, void 0, false, {
                    fileName: "[project]/src/components/areas/TownExperience.js",
                    lineNumber: 45,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/areas/TownExperience.js",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "tx-top",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "tx-tag",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                            fileName: "[project]/src/components/areas/TownExperience.js",
                            lineNumber: 47,
                            columnNumber: 56
                        }, this),
                        "Proven experience"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/areas/TownExperience.js",
                    lineNumber: 47,
                    columnNumber: 31
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/areas/TownExperience.js",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "tx-dial",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "0 0 200 200",
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "tx-plate",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "100",
                                        cy: "100",
                                        r: "68",
                                        className: "tx-r1"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/TownExperience.js",
                                        lineNumber: 51,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "100",
                                        cy: "100",
                                        r: "54",
                                        className: "tx-r2"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/TownExperience.js",
                                        lineNumber: 52,
                                        columnNumber: 13
                                    }, this),
                                    notches.map((p, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            cx: p.x.toFixed(1),
                                            cy: p.y.toFixed(1),
                                            r: "1.6",
                                            className: "tx-n"
                                        }, k, false, {
                                            fileName: "[project]/src/components/areas/TownExperience.js",
                                            lineNumber: 53,
                                            columnNumber: 36
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/TownExperience.js",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this),
                            ticks.map((t, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                    x1: t.x1.toFixed(1),
                                    y1: t.y1.toFixed(1),
                                    x2: t.x2.toFixed(1),
                                    y2: t.y2.toFixed(1),
                                    className: `tx-t${k < n ? " is-on" : ""}`
                                }, k, false, {
                                    fileName: "[project]/src/components/areas/TownExperience.js",
                                    lineNumber: 55,
                                    columnNumber: 32
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: "100",
                                cy: "100",
                                r: "96",
                                className: "tx-shock"
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/TownExperience.js",
                                lineNumber: 56,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/TownExperience.js",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: "tx-num",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: n
                        }, void 0, false, {
                            fileName: "[project]/src/components/areas/TownExperience.js",
                            lineNumber: 58,
                            columnNumber: 31
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/TownExperience.js",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/areas/TownExperience.js",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "tx-cap",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: "Years coaching"
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/TownExperience.js",
                        lineNumber: 60,
                        columnNumber: 29
                    }, this),
                    "Every one of them in front of real clients"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/areas/TownExperience.js",
                lineNumber: 60,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "tx-bar",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "tx-all",
                        style: {
                            "--w": "100%"
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("u", {}, void 0, false, {
                            fileName: "[project]/src/components/areas/TownExperience.js",
                            lineNumber: 62,
                            columnNumber: 60
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/TownExperience.js",
                        lineNumber: 62,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "tx-dub",
                        style: {
                            "--w": `${DUBAI / YEARS * 100}%`
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("u", {}, void 0, false, {
                                fileName: "[project]/src/components/areas/TownExperience.js",
                                lineNumber: 63,
                                columnNumber: 81
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: [
                                    DUBAI,
                                    " yrs in Dubai"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/TownExperience.js",
                                lineNumber: 63,
                                columnNumber: 86
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/TownExperience.js",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/areas/TownExperience.js",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "tx-tread",
                viewBox: "0 0 260 110",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("clipPath", {
                            id: "tx-belt",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: "22",
                                y: "84",
                                width: "196",
                                height: "12",
                                rx: "6"
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/TownExperience.js",
                                lineNumber: 66,
                                columnNumber: 38
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/areas/TownExperience.js",
                            lineNumber: 66,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/TownExperience.js",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "18",
                        y: "82",
                        width: "204",
                        height: "18",
                        rx: "9",
                        className: "tx-deck"
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/TownExperience.js",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        clipPath: "url(#tx-belt)",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            className: "tx-slats",
                            children: Array.from({
                                length: 20
                            }, (_, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                    x1: 16 + k * 14,
                                    x2: 16 + k * 14,
                                    y1: "84",
                                    y2: "96"
                                }, k, false, {
                                    fileName: "[project]/src/components/areas/TownExperience.js",
                                    lineNumber: 68,
                                    columnNumber: 99
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/areas/TownExperience.js",
                            lineNumber: 68,
                            columnNumber: 37
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/TownExperience.js",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "26",
                        cy: "91",
                        r: "3",
                        className: "tx-roller"
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/TownExperience.js",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "214",
                        cy: "91",
                        r: "3",
                        className: "tx-roller"
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/TownExperience.js",
                        lineNumber: 69,
                        columnNumber: 63
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "236",
                        y1: "82",
                        x2: "236",
                        y2: "56",
                        className: "tx-post"
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/TownExperience.js",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "214",
                        y: "34",
                        width: "46",
                        height: "24",
                        rx: "5",
                        className: "tx-console"
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/TownExperience.js",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                        x: "237",
                        y: "51",
                        textAnchor: "middle",
                        className: "tx-yr",
                        children: [
                            "YR ",
                            String(n).padStart(2, "0")
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/TownExperience.js",
                        lineNumber: 72,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        className: "tx-runner",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "tx-limb tx-arm b",
                                style: {
                                    transformOrigin: "116px 32px"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: "116",
                                        y1: "32",
                                        x2: "116",
                                        y2: "44"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/TownExperience.js",
                                        lineNumber: 74,
                                        columnNumber: 85
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                        className: "tx-fore",
                                        style: {
                                            transformOrigin: "116px 44px"
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                            x1: "116",
                                            y1: "44",
                                            x2: "116",
                                            y2: "55"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/TownExperience.js",
                                            lineNumber: 74,
                                            columnNumber: 192
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/TownExperience.js",
                                        lineNumber: 74,
                                        columnNumber: 127
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/TownExperience.js",
                                lineNumber: 74,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "tx-limb tx-leg b",
                                style: {
                                    transformOrigin: "110px 52px"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: "110",
                                        y1: "52",
                                        x2: "110",
                                        y2: "68"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/TownExperience.js",
                                        lineNumber: 75,
                                        columnNumber: 85
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                        className: "tx-shank",
                                        style: {
                                            transformOrigin: "110px 68px"
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                            x1: "110",
                                            y1: "68",
                                            x2: "110",
                                            y2: "83"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/TownExperience.js",
                                            lineNumber: 75,
                                            columnNumber: 193
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/TownExperience.js",
                                        lineNumber: 75,
                                        columnNumber: 127
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/TownExperience.js",
                                lineNumber: 75,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: "110",
                                y1: "52",
                                x2: "117",
                                y2: "31",
                                className: "tx-torso"
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/TownExperience.js",
                                lineNumber: 76,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: "120",
                                cy: "22",
                                r: "6.5",
                                className: "tx-head"
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/TownExperience.js",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "tx-limb tx-leg a",
                                style: {
                                    transformOrigin: "110px 52px"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: "110",
                                        y1: "52",
                                        x2: "110",
                                        y2: "68"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/TownExperience.js",
                                        lineNumber: 78,
                                        columnNumber: 85
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                        className: "tx-shank",
                                        style: {
                                            transformOrigin: "110px 68px"
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                            x1: "110",
                                            y1: "68",
                                            x2: "110",
                                            y2: "83"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/TownExperience.js",
                                            lineNumber: 78,
                                            columnNumber: 193
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/TownExperience.js",
                                        lineNumber: 78,
                                        columnNumber: 127
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/TownExperience.js",
                                lineNumber: 78,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "tx-limb tx-arm a",
                                style: {
                                    transformOrigin: "116px 32px"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: "116",
                                        y1: "32",
                                        x2: "116",
                                        y2: "44"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/TownExperience.js",
                                        lineNumber: 79,
                                        columnNumber: 85
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                        className: "tx-fore",
                                        style: {
                                            transformOrigin: "116px 44px"
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                            x1: "116",
                                            y1: "44",
                                            x2: "116",
                                            y2: "55"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/TownExperience.js",
                                            lineNumber: 79,
                                            columnNumber: 192
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/TownExperience.js",
                                        lineNumber: 79,
                                        columnNumber: 127
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/TownExperience.js",
                                lineNumber: 79,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/TownExperience.js",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/areas/TownExperience.js",
                lineNumber: 65,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/areas/TownExperience.js",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/areas/TownHero.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>TownHero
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
const CX = 380, CY = 350, R = 330, R0 = 92, PERIOD = 10; // viewBox centre; seconds for one sweep
// Lay the places out like blips on a radar: true compass bearing, true distance, with just enough spreading
// so no two labels sit on top of each other.
function place(items) {
    const maxM = Math.max(...items.map((i)=>i.miles), 1);
    const step = Math.max(1, Math.ceil(maxM / 3));
    const scale = step * 3;
    const sep = Math.min(46, 350 / Math.max(items.length, 1));
    const sorted = [
        ...items
    ].sort((a, b)=>a.bearing - b.bearing).map((i)=>({
            ...i,
            b: i.bearing
        }));
    for(let k = 1; k < sorted.length; k++)if (sorted[k].b - sorted[k - 1].b < sep) sorted[k].b = sorted[k - 1].b + sep;
    if (sorted.length > 1) {
        const drift = (sorted.reduce((m, p)=>m + p.b, 0) - sorted.reduce((m, p)=>m + p.bearing, 0)) / sorted.length;
        sorted.forEach((p)=>{
            p.b -= drift * 0.9;
        });
    }
    const nodes = sorted.map((p, k)=>{
        const r = R0 + (R - 70 - R0) * Math.min(1, p.miles / scale) + (k % 2 ? 16 : 0);
        const a = p.b * Math.PI / 180;
        return {
            ...p,
            x: +(CX + Math.sin(a) * r).toFixed(2),
            y: +(CY - Math.cos(a) * r).toFixed(2),
            r,
            t: +((p.b % 360 + 360) % 360 / 360 * PERIOD).toFixed(3)
        };
    });
    return {
        nodes,
        step,
        rings: [
            1,
            2,
            3
        ].map((k)=>({
                r: R0 + (R - 70 - R0) * (k / 3),
                label: `${step * k} mi`
            }))
    };
}
function TownHero({ town, items, kind }) {
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const f = requestAnimationFrame(()=>setOn(true));
        return ()=>cancelAnimationFrame(f);
    }, []);
    const { nodes, rings } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>place(items), [
        items
    ]);
    const word = kind === "villages" ? "villages" : "nearby towns";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
        className: "thr",
        "data-in": String(on),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "th-stage",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "th-sweep",
                        "aria-hidden": "true",
                        style: {
                            "--p": `${PERIOD}s`
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/TownHero.js",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        className: "th-svg",
                        viewBox: "0 0 760 700",
                        role: "group",
                        "aria-label": `${town.name} and the ${word} Nick covers around it`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("radialGradient", {
                                    id: "thc-glow",
                                    cx: "50%",
                                    cy: "50%",
                                    r: "50%",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                            offset: "0",
                                            stopColor: "#c6f547",
                                            stopOpacity: ".5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/TownHero.js",
                                            lineNumber: 42,
                                            columnNumber: 69
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                            offset: "1",
                                            stopColor: "#c6f547",
                                            stopOpacity: "0"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/TownHero.js",
                                            lineNumber: 42,
                                            columnNumber: 125
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/areas/TownHero.js",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/TownHero.js",
                                lineNumber: 41,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("clipPath", {
                                id: "thc-clip",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    cx: CX,
                                    cy: CY,
                                    r: R
                                }, void 0, false, {
                                    fileName: "[project]/src/components/areas/TownHero.js",
                                    lineNumber: 44,
                                    columnNumber: 35
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/TownHero.js",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: CX,
                                cy: CY,
                                r: R,
                                className: "th-outer",
                                pathLength: "1"
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/TownHero.js",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                clipPath: "url(#thc-clip)",
                                className: "th-streets",
                                "aria-hidden": "true",
                                children: [
                                    Array.from({
                                        length: 13
                                    }, (_, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                            x1: CX - R,
                                            x2: CX + R,
                                            y1: CY - R + k * 55,
                                            y2: CY - R + k * 55 + 90
                                        }, `a${k}`, false, {
                                            fileName: "[project]/src/components/areas/TownHero.js",
                                            lineNumber: 47,
                                            columnNumber: 51
                                        }, this)),
                                    Array.from({
                                        length: 13
                                    }, (_, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                            y1: CY - R,
                                            y2: CY + R,
                                            x1: CX - R + k * 55,
                                            x2: CX - R + k * 55 - 60
                                        }, `b${k}`, false, {
                                            fileName: "[project]/src/components/areas/TownHero.js",
                                            lineNumber: 48,
                                            columnNumber: 51
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/TownHero.js",
                                lineNumber: 46,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                "aria-hidden": "true",
                                children: nodes.map((n, k)=>{
                                    const d = `M${CX} ${CY} Q${((CX + n.x) / 2 - (n.y - CY) * 0.14).toFixed(1)} ${((CY + n.y) / 2 + (n.x - CX) * 0.14).toFixed(1)} ${n.x} ${n.y}`;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                        className: "th-road",
                                        style: {
                                            "--k": k
                                        },
                                        "data-active": active === n.slug,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: d,
                                                className: "th-road-bed"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/TownHero.js",
                                                lineNumber: 55,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: d,
                                                className: "th-road-line",
                                                pathLength: "1"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/TownHero.js",
                                                lineNumber: 56,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                r: "4.5",
                                                className: "th-car",
                                                opacity: "0",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("set", {
                                                        attributeName: "opacity",
                                                        to: "1",
                                                        begin: `${1.6 + k * 0.45}s`,
                                                        fill: "freeze"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/areas/TownHero.js",
                                                        lineNumber: 57,
                                                        columnNumber: 66
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("animateMotion", {
                                                        dur: `${5 + k % 3}s`,
                                                        begin: `${1.6 + k * 0.45}s`,
                                                        repeatCount: "indefinite",
                                                        path: d
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/areas/TownHero.js",
                                                        lineNumber: 57,
                                                        columnNumber: 147
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/areas/TownHero.js",
                                                lineNumber: 57,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, n.slug, true, {
                                        fileName: "[project]/src/components/areas/TownHero.js",
                                        lineNumber: 54,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/TownHero.js",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this),
                            Array.from({
                                length: 72
                            }, (_, k)=>{
                                const a = k * 5 * Math.PI / 180, big = k % 6 === 0, r1 = big ? R - 14 : R - 7;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                    x1: (CX + Math.sin(a) * r1).toFixed(2),
                                    y1: (CY - Math.cos(a) * r1).toFixed(2),
                                    x2: (CX + Math.sin(a) * R).toFixed(2),
                                    y2: (CY - Math.cos(a) * R).toFixed(2),
                                    className: `th-tick${big ? " is-big" : ""}`
                                }, k, false, {
                                    fileName: "[project]/src/components/areas/TownHero.js",
                                    lineNumber: 64,
                                    columnNumber: 20
                                }, this);
                            }),
                            [
                                [
                                    "N",
                                    0,
                                    -R - 14
                                ],
                                [
                                    "E",
                                    R + 16,
                                    6
                                ],
                                [
                                    "S",
                                    0,
                                    R + 26
                                ],
                                [
                                    "W",
                                    -R - 16,
                                    6
                                ]
                            ].map(([l, dx, dy])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    x: CX + dx,
                                    y: CY + dy,
                                    textAnchor: "middle",
                                    className: "th-cardinal",
                                    children: l
                                }, l, false, {
                                    fileName: "[project]/src/components/areas/TownHero.js",
                                    lineNumber: 66,
                                    columnNumber: 108
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: CX,
                                y1: CY - R,
                                x2: CX,
                                y2: CY + R,
                                className: "th-axis"
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/TownHero.js",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: CX - R,
                                y1: CY,
                                x2: CX + R,
                                y2: CY,
                                className: "th-axis"
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/TownHero.js",
                                lineNumber: 68,
                                columnNumber: 11
                            }, this),
                            rings.map((g, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                    style: {
                                        "--k": k
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            cx: CX,
                                            cy: CY,
                                            r: g.r,
                                            className: "th-ring",
                                            pathLength: "1"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/TownHero.js",
                                            lineNumber: 71,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            x: CX + 6,
                                            y: CY - g.r - 6,
                                            className: "th-mi",
                                            children: g.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/TownHero.js",
                                            lineNumber: 72,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, g.label, true, {
                                    fileName: "[project]/src/components/areas/TownHero.js",
                                    lineNumber: 70,
                                    columnNumber: 13
                                }, this)),
                            nodes.map((n, k)=>{
                                const right = n.x >= CX;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["areaPath"])(n.slug),
                                    className: "th-node",
                                    "data-active": active === n.slug,
                                    "aria-label": `${n.name}, ${n.miles.toFixed(1)} miles from ${town.name}`,
                                    onMouseEnter: ()=>setActive(n.slug),
                                    onMouseLeave: ()=>setActive(""),
                                    onFocus: ()=>setActive(n.slug),
                                    onBlur: ()=>setActive(""),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                        transform: `translate(${n.x} ${n.y})`,
                                        style: {
                                            "--k": k,
                                            "--t": `${n.t}s`
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                r: "26",
                                                className: "th-hit"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/TownHero.js",
                                                lineNumber: 81,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                r: "9",
                                                className: "th-ping"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/TownHero.js",
                                                lineNumber: 82,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                r: "8",
                                                className: "th-dot"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/TownHero.js",
                                                lineNumber: 83,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                x: right ? 18 : -18,
                                                y: "-1",
                                                textAnchor: right ? "start" : "end",
                                                className: "th-lab",
                                                children: n.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/TownHero.js",
                                                lineNumber: 84,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                x: right ? 18 : -18,
                                                y: "15",
                                                textAnchor: right ? "start" : "end",
                                                className: "th-sub",
                                                children: n.miles < 1 ? "under 1 mi" : `${n.miles.toFixed(1)} mi`
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/TownHero.js",
                                                lineNumber: 85,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/areas/TownHero.js",
                                        lineNumber: 80,
                                        columnNumber: 17
                                    }, this)
                                }, n.slug, false, {
                                    fileName: "[project]/src/components/areas/TownHero.js",
                                    lineNumber: 78,
                                    columnNumber: 15
                                }, this);
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: CX,
                                cy: CY,
                                r: "70",
                                fill: "url(#thc-glow)"
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/TownHero.js",
                                lineNumber: 90,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "thc-g",
                                transform: `translate(${CX} ${CY})`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        r: "16",
                                        className: "th-pulse"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/TownHero.js",
                                        lineNumber: 92,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        r: "16",
                                        className: "th-pulse th-pulse2"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/TownHero.js",
                                        lineNumber: 92,
                                        columnNumber: 51
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        r: "15",
                                        className: "thc-ring"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/TownHero.js",
                                        lineNumber: 93,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        r: "5",
                                        className: "thc-dot"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/TownHero.js",
                                        lineNumber: 93,
                                        columnNumber: 51
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                        y: "40",
                                        textAnchor: "middle",
                                        className: "th-town",
                                        children: town.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/TownHero.js",
                                        lineNumber: 94,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/TownHero.js",
                                lineNumber: 91,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/TownHero.js",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/areas/TownHero.js",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "th-chips",
                    "aria-label": `${kind === "villages" ? "Villages" : "Nearby towns"} around ${town.name}`,
                    children: nodes.map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["areaPath"])(n.slug),
                                "data-active": active === n.slug,
                                onMouseEnter: ()=>setActive(n.slug),
                                onMouseLeave: ()=>setActive(""),
                                onFocus: ()=>setActive(n.slug),
                                onBlur: ()=>setActive(""),
                                children: n.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/TownHero.js",
                                lineNumber: 102,
                                columnNumber: 15
                            }, this)
                        }, n.slug, false, {
                            fileName: "[project]/src/components/areas/TownHero.js",
                            lineNumber: 101,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/areas/TownHero.js",
                    lineNumber: 99,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/areas/TownHero.js",
                lineNumber: 98,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/areas/TownHero.js",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/areas/VillageScene.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>VillageScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$VideoLoop$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/VideoLoop.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
function VillageScene({ name, hub, count, siblings, enquiry }) {
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [seen, setSeen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [at, setAt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [hover, setHover] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const facts = [
        [
            "Covered from " + hub,
            `${count} villages on this round.`
        ],
        [
            "Sessions at your home",
            "Indoors, in the garden or on the drive."
        ],
        [
            "I bring everything",
            "All equipment supplied. 45 focused minutes."
        ]
    ];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const io = new IntersectionObserver(([e])=>setSeen(e.isIntersecting), {
            threshold: 0.3
        });
        io.observe(root.current);
        return ()=>io.disconnect();
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!seen || hover || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const t = setTimeout(()=>setAt((a)=>(a + 1) % 3), 4600);
        return ()=>clearTimeout(t);
    }, [
        at,
        seen,
        hover
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = root.current;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(pointer: fine)").matches) return;
        let raf = 0;
        const move = (e)=>{
            if (raf) return;
            raf = requestAnimationFrame(()=>{
                raf = 0;
                const b = el.getBoundingClientRect();
                el.style.setProperty("--mx", ((e.clientX - b.left) / b.width * 2 - 1).toFixed(3));
                el.style.setProperty("--my", ((e.clientY - b.top) / b.height * 2 - 1).toFixed(3));
            });
        };
        el.addEventListener("pointermove", move);
        return ()=>{
            el.removeEventListener("pointermove", move);
            cancelAnimationFrame(raf);
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "gx",
        ref: root,
        "data-in": String(seen),
        style: {
            "--mx": 0,
            "--my": 0
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "gx-bg",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$VideoLoop$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    name: "jetty",
                    className: "gx-bgvid"
                }, void 0, false, {
                    fileName: "[project]/src/components/areas/VillageScene.js",
                    lineNumber: 55,
                    columnNumber: 49
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/areas/VillageScene.js",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "gx-main",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "gx-copy",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "gx-eyebrow",
                                children: "At a glance"
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/VillageScene.js",
                                lineNumber: 59,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "vl-glance-h",
                                style: {
                                    "--n": name.length + 9
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Coaching that"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/VillageScene.js",
                                        lineNumber: 60,
                                        columnNumber: 67
                                    }, this),
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "comes ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                children: [
                                                    "to ",
                                                    name,
                                                    "."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/areas/VillageScene.js",
                                                lineNumber: 60,
                                                columnNumber: 106
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/areas/VillageScene.js",
                                        lineNumber: 60,
                                        columnNumber: 94
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/VillageScene.js",
                                lineNumber: 60,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                className: "gx-facts",
                                "data-at": at,
                                onMouseEnter: ()=>setHover(true),
                                onMouseLeave: ()=>setHover(false),
                                children: facts.map(([t, s], k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        "data-on": at === k,
                                        "data-done": at > k,
                                        style: {
                                            "--k": k
                                        },
                                        onMouseEnter: ()=>setAt(k),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                "aria-hidden": "true",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: [
                                                        "0",
                                                        k + 1
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/areas/VillageScene.js",
                                                    lineNumber: 64,
                                                    columnNumber: 39
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/VillageScene.js",
                                                lineNumber: 64,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: t
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/areas/VillageScene.js",
                                                        lineNumber: 65,
                                                        columnNumber: 22
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                        children: s
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/areas/VillageScene.js",
                                                        lineNumber: 65,
                                                        columnNumber: 42
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/areas/VillageScene.js",
                                                lineNumber: 65,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, t, true, {
                                        fileName: "[project]/src/components/areas/VillageScene.js",
                                        lineNumber: 63,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/areas/VillageScene.js",
                                lineNumber: 61,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "gx-act",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                        className: "x-btn x-btn-primary gx-cta",
                                        ...enquiry,
                                        children: [
                                            "Book in ",
                                            name,
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                name: "arrow",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/VillageScene.js",
                                                lineNumber: 70,
                                                columnNumber: 95
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/areas/VillageScene.js",
                                        lineNumber: 70,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Free · 15 minutes · no obligation"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/VillageScene.js",
                                        lineNumber: 71,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/VillageScene.js",
                                lineNumber: 69,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/VillageScene.js",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "gx-collage",
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                                className: "gx-card gx-a",
                                "data-on": at === 0,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "gx-layer",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$VideoLoop$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            name: "kettlebell",
                                            className: "gx-media"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/VillageScene.js",
                                            lineNumber: 77,
                                            columnNumber: 39
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/VillageScene.js",
                                        lineNumber: 77,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                name: "pin",
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/VillageScene.js",
                                                lineNumber: 78,
                                                columnNumber: 25
                                            }, this),
                                            hub
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/areas/VillageScene.js",
                                        lineNumber: 78,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/VillageScene.js",
                                lineNumber: 76,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                                className: "gx-card gx-b",
                                "data-on": at === 1,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "gx-layer",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                            src: "/photos/client-window.jpg",
                                            alt: "",
                                            fill: true,
                                            sizes: "(max-width: 960px) 0px, 24vw",
                                            className: "gx-media",
                                            style: {
                                                objectPosition: "50% 30%"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/VillageScene.js",
                                            lineNumber: 81,
                                            columnNumber: 39
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/VillageScene.js",
                                        lineNumber: 81,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                name: "home",
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/areas/VillageScene.js",
                                                lineNumber: 82,
                                                columnNumber: 25
                                            }, this),
                                            "At home"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/areas/VillageScene.js",
                                        lineNumber: 82,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/VillageScene.js",
                                lineNumber: 80,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                                className: "gx-card gx-c",
                                "data-on": at === 2,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "gx-layer",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                            src: "/photos/kit-coast.jpg",
                                            alt: "",
                                            fill: true,
                                            sizes: "(max-width: 960px) 0px, 26vw",
                                            className: "gx-media"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/VillageScene.js",
                                            lineNumber: 85,
                                            columnNumber: 39
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/VillageScene.js",
                                        lineNumber: 85,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                        children: "All the kit"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/areas/VillageScene.js",
                                        lineNumber: 86,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/areas/VillageScene.js",
                                lineNumber: 84,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/VillageScene.js",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/areas/VillageScene.js",
                lineNumber: 57,
                columnNumber: 7
            }, this),
            siblings.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "gx-run",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Also around ",
                            hub
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/areas/VillageScene.js",
                        lineNumber: 93,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "gx-mask",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            children: [
                                0,
                                1
                            ].map((r)=>siblings.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        "aria-hidden": r === 1 ? true : undefined,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: s.href,
                                            tabIndex: r === 1 ? -1 : undefined,
                                            children: s.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/areas/VillageScene.js",
                                            lineNumber: 97,
                                            columnNumber: 79
                                        }, this)
                                    }, r + s.href, false, {
                                        fileName: "[project]/src/components/areas/VillageScene.js",
                                        lineNumber: 97,
                                        columnNumber: 17
                                    }, this)))
                        }, void 0, false, {
                            fileName: "[project]/src/components/areas/VillageScene.js",
                            lineNumber: 95,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/areas/VillageScene.js",
                        lineNumber: 94,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/areas/VillageScene.js",
                lineNumber: 92,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/areas/VillageScene.js",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/journey/Ask.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Ask
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/private/useAutoStep.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function Ask({ items }) {
    const [pick, setPick] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const { ref, step, still } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$private$2f$useAutoStep$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(items.length * 6, 1100);
    const i = pick ?? (still ? 0 : Math.floor(step / 6));
    const typing = pick === null && !still && step % 6 === 0;
    const f = items[i];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "ask",
        ref: ref,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "ask-list",
                children: items.map((x, n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            "aria-pressed": n === i,
                            onClick: ()=>setPick(n),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ask-chat",
                "aria-live": "polite",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "ask-q",
                        children: f.q
                    }, `q${i}`, false, {
                        fileName: "[project]/src/components/journey/Ask.js",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ask-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: "/media/nick-cutout.webp",
                                alt: "Nick Kelly",
                                width: 56,
                                height: 56
                            }, void 0, false, {
                                fileName: "[project]/src/components/journey/Ask.js",
                                lineNumber: 23,
                                columnNumber: 11
                            }, this),
                            typing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "ask-a ask-typing",
                                "aria-label": "Nick is typing",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                        fileName: "[project]/src/components/journey/Ask.js",
                                        lineNumber: 25,
                                        columnNumber: 75
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                        fileName: "[project]/src/components/journey/Ask.js",
                                        lineNumber: 25,
                                        columnNumber: 80
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                        fileName: "[project]/src/components/journey/Ask.js",
                                        lineNumber: 25,
                                        columnNumber: 85
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/journey/Ask.js",
                                lineNumber: 25,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
    const [picked, setPicked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const go = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((n)=>{
        setPicked(true);
        setStep(n);
    }, []);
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
        step: still && !picked ? count - 1 : step,
        play,
        still,
        go
    };
}
}),"[project]/src/lib/geo.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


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

//# sourceMappingURL=src_1yj5lzin_p7s1._.js.map