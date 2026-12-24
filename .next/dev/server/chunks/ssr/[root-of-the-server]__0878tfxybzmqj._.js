module.exports=[(()=>{"use strict";return["[project]/src/components/Enquiry.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
                "/packages",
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
                "/personal-trainer-axminster",
                "Axminster"
            ],
            [
                "/personal-trainer-honiton",
                "Honiton"
            ],
            [
                "/personal-trainer-lyme-regis",
                "Lyme Regis"
            ],
            [
                "/personal-trainer-sidmouth",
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
    ]).some((href)=>pathname.startsWith(href)) || item.href === "/areas" && pathname.startsWith("/personal-trainer-");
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
                                        "/packages",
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/content.js [app-ssr] (ecmascript)");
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
const times = [
    "Morning",
    "Afternoon",
    "Evening"
];
// What happens, in order. The side panel shows it on wide layouts.
const stages = [
    [
        "Choose your training",
        "Home, online or a chat"
    ],
    [
        "Your goal",
        "So Nick can prepare"
    ],
    [
        "Your details",
        "Name and a number"
    ],
    [
        "Free 15-minute call",
        "Goals and questions, no pressure"
    ]
];
// Three plain choices up front; the finer ones are optional, further down.
const choices = [
    {
        id: "1to1",
        title: "At my home",
        sub: "Nick brings everything to your home or garden",
        icon: "home"
    },
    {
        id: "online",
        title: "Online",
        sub: "Live 1-to-1 video sessions, wherever you are",
        icon: "screen"
    },
    {
        id: "consult",
        title: "Not sure yet",
        sub: "A free 15-minute chat to work out what suits you",
        icon: "chat"
    }
];
// Plain goal titles for the one-tap goal step; ids match feelings so Nick's reply (mirror) still fits.
const goals = {
    returning: [
        "Get back into it",
        "It's been a while"
    ],
    stuck: [
        "Beat a plateau",
        "Progress has stalled"
    ],
    later: [
        "Stay strong",
        "Strength, balance, mobility"
    ],
    partner: [
        "Train together",
        "With a partner or friend"
    ],
    accountable: [
        "Stay consistent",
        "Someone to keep me going"
    ]
};
// UK by default: "07700 900123" or "7700 900123" become +44; anyone abroad types their own +code.
const digits = (v)=>v.replace(/[\s()-]/g, "");
function phoneFrom(v) {
    const d = digits(v);
    if (/^\+\d{8,15}$/.test(d)) return d;
    if (/^0?\d{9,10}$/.test(d)) return `+44${d.replace(/^0/, "")}`;
    return "";
}
function UkFlag({ id }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 60 30",
        width: "24",
        height: "12",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("clipPath", {
                id: id,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M30 15h30v15zv15H0zH0V0zV0h30z"
                }, void 0, false, {
                    fileName: "[project]/src/components/Wizard.js",
                    lineNumber: 45,
                    columnNumber: 25
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/Wizard.js",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 0v30h60V0z",
                fill: "#012169"
            }, void 0, false, {
                fileName: "[project]/src/components/Wizard.js",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 0l60 30m0-30L0 30",
                stroke: "#fff",
                strokeWidth: "6"
            }, void 0, false, {
                fileName: "[project]/src/components/Wizard.js",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 0l60 30m0-30L0 30",
                clipPath: `url(#${id})`,
                stroke: "#C8102E",
                strokeWidth: "4"
            }, void 0, false, {
                fileName: "[project]/src/components/Wizard.js",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M30 0v30M0 15h60",
                stroke: "#fff",
                strokeWidth: "10"
            }, void 0, false, {
                fileName: "[project]/src/components/Wizard.js",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M30 0v30M0 15h60",
                stroke: "#C8102E",
                strokeWidth: "6"
            }, void 0, false, {
                fileName: "[project]/src/components/Wizard.js",
                lineNumber: 50,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Wizard.js",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
const voice = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["testimonials"].find((t)=>t.name === "Simon");
function Wizard({ train = "", goal = "", town = "", service = "", feeling = "", heading = "h2", onNavigate, autoFocus = false, layout = "page" }) {
    const Heading = heading;
    const uid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])();
    const top = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const moved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const preset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serviceFromHints"])({
        train,
        service
    });
    const programme = /awaken/i.test(service) ? "awaken" : /evolve/i.test(service) ? "evolve" : /transform/i.test(service) ? "transform" : "";
    const [a, setA] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        service: preset,
        feeling: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["feelings"].some((f)=>f.id === feeling) ? feeling : "",
        town,
        time: "",
        name: "",
        reply: "WhatsApp",
        contact: "",
        byEmail: false,
        found: ""
    });
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(preset ? a.feeling ? 2 : 1 : 0);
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
    const trainVal = svc?.train || "unsure";
    const local = trainVal === "home" || trainVal === "unsure";
    const coverage = local && a.town ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$areas$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["checkCoverage"])(a.town) : {
        status: "empty"
    };
    const feel = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["feelings"].find((f)=>f.id === a.feeling);
    const plan = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["programmeOptions"].find((p)=>p[0] === programme)?.[1] ?? "";
    const done = status === "done";
    const stage = done ? 3 : step;
    const method = a.byEmail ? "Email" : a.reply;
    const contact = a.byEmail ? a.contact.trim() : phoneFrom(a.contact);
    const go = (n)=>{
        moved.current = true;
        setStep(n);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$leads$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["track"])("studio_step", {
            step: [
                "service",
                "goal",
                "you"
            ][n]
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
            preset: preset || "none"
        });
    }, [
        preset
    ]);
    const message = [
        `Hi Nick, I'm ${a.name.trim() || "interested in coaching"}.`,
        svc && `I'd like: ${svc.title}`,
        feel && `Goal: ${goals[feel.id][0]}`,
        local && a.town && `Location: ${a.town}`,
        a.time && `Best time: ${a.time}`,
        plan && `Programme interest: ${plan}`,
        contact && `Reach me by ${method}: ${contact}`
    ].filter(Boolean).join("\n");
    async function submit(e) {
        e.preventDefault();
        const err = {};
        if (!a.name.trim()) err.name = "Please add your first name.";
        if (a.byEmail ? !/^\S+@\S+\.\S{2,}$/.test(contact) : !contact) err.contact = a.byEmail ? "Please enter your email address." : "Please enter your mobile number.";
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
                contact,
                method,
                train: trainVal,
                town: local ? a.town : "",
                coverage: coverage.status,
                goal: feel?.goal || goal,
                sentiment: feel ? goals[feel.id][0] : "",
                service: svc?.title || service,
                times: a.time,
                programme: plan,
                found: a.found,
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
                feeling: a.feeling
            });
        } catch  {
            setStatus("error");
        }
    }
    const field = (key, label, props)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bk-field",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    htmlFor: `${uid}-${key}`,
                    children: label
                }, void 0, false, {
                    fileName: "[project]/src/components/Wizard.js",
                    lineNumber: 119,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    id: `${uid}-${key}`,
                    value: a[key],
                    onChange: (e)=>set({
                            [key]: e.target.value
                        }),
                    "aria-invalid": !!errors[key],
                    ...props
                }, void 0, false, {
                    fileName: "[project]/src/components/Wizard.js",
                    lineNumber: 120,
                    columnNumber: 7
                }, this),
                errors[key] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "bk-err",
                    role: "alert",
                    children: errors[key]
                }, void 0, false, {
                    fileName: "[project]/src/components/Wizard.js",
                    lineNumber: 121,
                    columnNumber: 23
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Wizard.js",
            lineNumber: 118,
            columnNumber: 5
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `bk bk-${layout}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bk-grid",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                    className: "bk-side",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bk-nick",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                    src: "/images/nick-real.jpg",
                                    alt: "Nick Kelly",
                                    width: 72,
                                    height: 72
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Wizard.js",
                                    lineNumber: 130,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: "Free 15-minute call"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Wizard.js",
                                            lineNumber: 131,
                                            columnNumber: 16
                                        }, this),
                                        "with Nick Kelly"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Wizard.js",
                                    lineNumber: 131,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Wizard.js",
                            lineNumber: 129,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                            children: stages.map(([s, sub], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    "data-on": i === stage,
                                    "data-done": i < stage || done,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: i < stage || done ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                name: "check",
                                                size: 15
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 134,
                                                columnNumber: 133
                                            }, this) : i + 1
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Wizard.js",
                                            lineNumber: 134,
                                            columnNumber: 106
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: [
                                                s,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: sub
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Wizard.js",
                                                    lineNumber: 134,
                                                    columnNumber: 186
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Wizard.js",
                                            lineNumber: 134,
                                            columnNumber: 180
                                        }, this)
                                    ]
                                }, s, true, {
                                    fileName: "[project]/src/components/Wizard.js",
                                    lineNumber: 134,
                                    columnNumber: 42
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/Wizard.js",
                            lineNumber: 133,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "bk-direct-label",
                            children: "Prefer to talk?"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Wizard.js",
                            lineNumber: 136,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bk-direct",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].phoneHref,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            name: "phone",
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Wizard.js",
                                            lineNumber: 138,
                                            columnNumber: 38
                                        }, this),
                                        " ",
                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].phoneDisplay
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Wizard.js",
                                    lineNumber: 138,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["waLink"])(message),
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            name: "chat",
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Wizard.js",
                                            lineNumber: 139,
                                            columnNumber: 81
                                        }, this),
                                        " WhatsApp"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Wizard.js",
                                    lineNumber: 139,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Wizard.js",
                            lineNumber: 137,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Wizard.js",
                    lineNumber: 128,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bk-main",
                    children: done ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bk-step bk-done",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 80 80",
                                "aria-hidden": "true",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "40",
                                        cy: "40",
                                        r: "36",
                                        pathLength: "100"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 146,
                                        columnNumber: 59
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M24 41l11 11 21-23",
                                        pathLength: "100"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 146,
                                        columnNumber: 109
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 146,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Heading, {
                                ref: top,
                                tabIndex: -1,
                                className: "bk-q",
                                children: result.delivered ? `Thank you, ${a.name}.` : `Nearly there, ${a.name}.`
                            }, void 0, false, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 147,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "Nick reads every request personally and will contact you by ",
                                    method === "WhatsApp" ? method : method.toLowerCase(),
                                    " to arrange your free call."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 148,
                                columnNumber: 15
                            }, this),
                            !result.delivered && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "bk-preview",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Preview mode:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 149,
                                        columnNumber: 63
                                    }, this),
                                    " the form isn't connected to Nick's inbox yet, so nothing was sent. Use WhatsApp to reach him now."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 149,
                                columnNumber: 37
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                className: "bk-btn",
                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["waLink"])(message),
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "chat",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 150,
                                        columnNumber: 102
                                    }, this),
                                    " ",
                                    result.delivered ? "Say hello on WhatsApp" : "Send my request on WhatsApp"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 150,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 145,
                        columnNumber: 13
                    }, this) : step === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bk-step",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "bk-count",
                                children: "Step 1 of 3"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 154,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Heading, {
                                ref: top,
                                tabIndex: -1,
                                className: "bk-q",
                                children: "How would you like to train?"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 155,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bk-choices",
                                role: "group",
                                "aria-label": "Choose what to book",
                                children: choices.map((o, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        style: {
                                            "--i": i
                                        },
                                        onClick: ()=>{
                                            set({
                                                service: o.id
                                            });
                                            go(1);
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    name: o.icon,
                                                    size: 24
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Wizard.js",
                                                    lineNumber: 159,
                                                    columnNumber: 27
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 159,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: [
                                                    o.title,
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                        children: o.sub
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 160,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 160,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                name: "arrow",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 161,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, o.id, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 158,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 156,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "bk-hint",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "check",
                                        size: 15
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 165,
                                        columnNumber: 38
                                    }, this),
                                    " Free, no obligation and no hard sell. Nick replies personally."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 165,
                                columnNumber: 15
                            }, this),
                            voice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                                className: "bk-voice",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "star",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 166,
                                        columnNumber: 54
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                        children: [
                                            "“",
                                            voice.quote,
                                            "”"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 166,
                                        columnNumber: 84
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                        children: [
                                            voice.name,
                                            ", client"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 166,
                                        columnNumber: 136
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 166,
                                columnNumber: 25
                            }, this)
                        ]
                    }, "what", true, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 153,
                        columnNumber: 13
                    }, this) : step === 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bk-step",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "bk-count",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "bk-back",
                                        onClick: ()=>go(0),
                                        "aria-label": "Back to step 1",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            name: "back",
                                            size: 14
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Wizard.js",
                                            lineNumber: 170,
                                            columnNumber: 131
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 170,
                                        columnNumber: 39
                                    }, this),
                                    " Step 2 of 3"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 170,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Heading, {
                                ref: top,
                                tabIndex: -1,
                                className: "bk-q",
                                children: "What's your main goal?"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 171,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bk-goals",
                                role: "group",
                                "aria-label": "Choose your main goal",
                                children: [
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["feelings"].map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            "data-tone": i,
                                            style: {
                                                "--i": i
                                            },
                                            "aria-pressed": a.feeling === f.id,
                                            onClick: ()=>{
                                                set({
                                                    feeling: f.id
                                                });
                                                go(2);
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        name: f.icon,
                                                        size: 22
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 175,
                                                        columnNumber: 27
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Wizard.js",
                                                    lineNumber: 175,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: goals[f.id][0]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Wizard.js",
                                                    lineNumber: 175,
                                                    columnNumber: 66
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: goals[f.id][1]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Wizard.js",
                                                    lineNumber: 175,
                                                    columnNumber: 89
                                                }, this)
                                            ]
                                        }, f.id, true, {
                                            fileName: "[project]/src/components/Wizard.js",
                                            lineNumber: 174,
                                            columnNumber: 19
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "data-tone": "5",
                                        style: {
                                            "--i": 5
                                        },
                                        onClick: ()=>{
                                            set({
                                                feeling: ""
                                            });
                                            go(2);
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    name: "chat",
                                                    size: 22
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Wizard.js",
                                                    lineNumber: 179,
                                                    columnNumber: 25
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 179,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: "Not sure yet"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 179,
                                                columnNumber: 62
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: "We'll work it out on the call"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 179,
                                                columnNumber: 81
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 178,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 172,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bk-call",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "On your free call, you'll talk through"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 183,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                            name: "trophy",
                                                            size: 18
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Wizard.js",
                                                            lineNumber: 185,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 185,
                                                        columnNumber: 23
                                                    }, this),
                                                    "Your goal and history"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 185,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                            name: "heart",
                                                            size: 18
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Wizard.js",
                                                            lineNumber: 186,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 186,
                                                        columnNumber: 23
                                                    }, this),
                                                    "Any aches or worries"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 186,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                            name: "calendar",
                                                            size: 18
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Wizard.js",
                                                            lineNumber: 187,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 187,
                                                        columnNumber: 23
                                                    }, this),
                                                    "How sessions fit your week"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 187,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 184,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 182,
                                columnNumber: 15
                            }, this)
                        ]
                    }, "goal", true, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 169,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "bk-step",
                        onSubmit: submit,
                        noValidate: true,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "bk-count",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "bk-back",
                                        onClick: ()=>go(1),
                                        "aria-label": "Back to step 2",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            name: "back",
                                            size: 14
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Wizard.js",
                                            lineNumber: 193,
                                            columnNumber: 131
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 193,
                                        columnNumber: 39
                                    }, this),
                                    " Step 3 of 3"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 193,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Heading, {
                                ref: top,
                                tabIndex: -1,
                                className: "bk-q",
                                children: "Where can Nick reach you?"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 194,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bk-recap",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>go(0),
                                        "aria-label": `Change training: ${svc?.title || "A free chat"}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                name: svc?.icon || "chat",
                                                size: 15
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 196,
                                                columnNumber: 124
                                            }, this),
                                            " ",
                                            svc?.title || "A free chat",
                                            plan && ` · ${plan}`
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 196,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>go(1),
                                        "aria-label": feel ? `Change goal: ${goals[feel.id][0]}` : "Add a goal",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                name: feel?.icon || "plus",
                                                size: 15
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 197,
                                                columnNumber: 132
                                            }, this),
                                            " ",
                                            feel ? goals[feel.id][0] : "Add a goal"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 197,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 195,
                                columnNumber: 15
                            }, this),
                            field("name", "First name", {
                                autoComplete: "given-name"
                            }),
                            a.byEmail ? field("contact", "Email address", {
                                type: "email",
                                inputMode: "email",
                                autoComplete: "email"
                            }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bk-field",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: `${uid}-contact`,
                                        children: "Mobile number"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 202,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bk-phone",
                                        "data-invalid": !!errors.contact,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UkFlag, {
                                                        id: `uk${uid.replace(/[^\w]/g, "")}`
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 204,
                                                        columnNumber: 27
                                                    }, this),
                                                    " +44"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 204,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                id: `${uid}-contact`,
                                                type: "tel",
                                                inputMode: "tel",
                                                autoComplete: "tel-national",
                                                placeholder: "7700 900123",
                                                value: a.contact,
                                                onChange: (e)=>set({
                                                        contact: e.target.value
                                                    }),
                                                "aria-invalid": !!errors.contact,
                                                "aria-describedby": `${uid}-phint`
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 205,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 203,
                                        columnNumber: 19
                                    }, this),
                                    errors.contact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "bk-err",
                                        role: "alert",
                                        children: errors.contact
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 207,
                                        columnNumber: 38
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "bk-phint",
                                        id: `${uid}-phint`,
                                        children: "Outside the UK? Start with your country code, like +971."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 208,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 201,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "bk-swap",
                                onClick: ()=>set({
                                        byEmail: !a.byEmail,
                                        contact: ""
                                    }),
                                children: a.byEmail ? "Use my mobile instead" : "Use email instead"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 211,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                                className: "bk-more",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                        children: [
                                            "Add more detail ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                children: "optional"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 213,
                                                columnNumber: 42
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 213,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bk-extra",
                                        children: [
                                            local && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "bk-row",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        htmlFor: `${uid}-town`,
                                                        children: "Town"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 217,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        id: `${uid}-town`,
                                                        placeholder: "Town or postcode",
                                                        autoComplete: "postal-code",
                                                        value: a.town,
                                                        onChange: (e)=>set({
                                                                town: e.target.value
                                                            })
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 218,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 216,
                                                columnNumber: 21
                                            }, this),
                                            local && coverage.status !== "empty" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "bk-note",
                                                "data-s": coverage.status,
                                                "aria-live": "polite",
                                                children: [
                                                    coverage.status === "covered" && `${coverage.label}: Nick can come to you.`,
                                                    coverage.status === "likely" && `${coverage.label} looks within reach. Nick will confirm the journey.`,
                                                    coverage.status === "outside" && "That's outside the home-training area, but online coaching works brilliantly.",
                                                    coverage.status === "unsure" && "Nick will check that one, or you can train online."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 222,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "bk-row",
                                                role: "group",
                                                "aria-label": "Best time to call",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Best time"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 230,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "bk-pills",
                                                        children: times.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                "aria-pressed": a.time === t,
                                                                onClick: ()=>set({
                                                                        time: a.time === t ? "" : t
                                                                    }),
                                                                children: t
                                                            }, t, false, {
                                                                fileName: "[project]/src/components/Wizard.js",
                                                                lineNumber: 231,
                                                                columnNumber: 65
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 231,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 229,
                                                columnNumber: 19
                                            }, this),
                                            !a.byEmail && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "bk-row",
                                                role: "group",
                                                "aria-label": "Reply by",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Reply by"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 235,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "bk-pills",
                                                        children: [
                                                            "WhatsApp",
                                                            "Phone"
                                                        ].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                "aria-pressed": a.reply === m,
                                                                onClick: ()=>set({
                                                                        reply: m
                                                                    }),
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                        name: m === "WhatsApp" ? "chat" : "phone",
                                                                        size: 14
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Wizard.js",
                                                                        lineNumber: 236,
                                                                        columnNumber: 176
                                                                    }, this),
                                                                    " ",
                                                                    m
                                                                ]
                                                            }, m, true, {
                                                                fileName: "[project]/src/components/Wizard.js",
                                                                lineNumber: 236,
                                                                columnNumber: 83
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 236,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 234,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "bk-row",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        htmlFor: `${uid}-found`,
                                                        children: "Found Nick via"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 240,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        id: `${uid}-found`,
                                                        value: a.found,
                                                        onChange: (e)=>set({
                                                                found: e.target.value
                                                            }),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "",
                                                                children: "Choose one"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Wizard.js",
                                                                lineNumber: 242,
                                                                columnNumber: 23
                                                            }, this),
                                                            [
                                                                "Google search",
                                                                "Google Maps",
                                                                "AI assistant",
                                                                "Instagram",
                                                                "Facebook",
                                                                "Recommendation"
                                                            ].map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    children: o
                                                                }, o, false, {
                                                                    fileName: "[project]/src/components/Wizard.js",
                                                                    lineNumber: 243,
                                                                    columnNumber: 127
                                                                }, this))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Wizard.js",
                                                        lineNumber: 241,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Wizard.js",
                                                lineNumber: 239,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 214,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 212,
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
                                lineNumber: 248,
                                columnNumber: 15
                            }, this),
                            status === "error" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "bk-err",
                                role: "alert",
                                children: [
                                    "Something went wrong. Please try again, or ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["waLink"])(message),
                                        children: "message Nick on WhatsApp"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 249,
                                        columnNumber: 116
                                    }, this),
                                    "."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 249,
                                columnNumber: 38
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "bk-btn",
                                disabled: status === "sending",
                                children: status === "sending" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "spinner"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Wizard.js",
                                            lineNumber: 250,
                                            columnNumber: 100
                                        }, this),
                                        " Sending"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Wizard.js",
                                    lineNumber: 250,
                                    columnNumber: 98
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        "Request my free call ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            name: "arrow",
                                            size: 18
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Wizard.js",
                                            lineNumber: 250,
                                            columnNumber: 165
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Wizard.js",
                                    lineNumber: 250,
                                    columnNumber: 142
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 250,
                                columnNumber: 15
                            }, this),
                            feel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "bk-mirror",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: "Nick:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 251,
                                        columnNumber: 49
                                    }, this),
                                    " ",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$studio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mirror"][feel.id]
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 251,
                                columnNumber: 24
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "bk-fine",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "lock",
                                        size: 13
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 252,
                                        columnNumber: 38
                                    }, this),
                                    " Private. Only Nick sees this. ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/privacy",
                                        onClick: onNavigate,
                                        children: "Privacy"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Wizard.js",
                                        lineNumber: 252,
                                        columnNumber: 99
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Wizard.js",
                                lineNumber: 252,
                                columnNumber: 15
                            }, this)
                        ]
                    }, "you", true, {
                        fileName: "[project]/src/components/Wizard.js",
                        lineNumber: 192,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/Wizard.js",
                    lineNumber: 143,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Wizard.js",
            lineNumber: 127,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Wizard.js",
        lineNumber: 126,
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
    "areaPath",
    ()=>areaPath,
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
const areaPath = (slug)=>towns[slug] ? `/personal-trainer-${slug}` : `/areas/${slug}`;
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
}),"[project]/src/lib/content.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
        name: "Evolve",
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
        group: "Getting started",
        q: "I'm not fit at the moment. Is this for me?",
        a: "Yes. You don't need to be fit to get started. Sessions begin where you are and progress at a pace your body can accept."
    },
    {
        group: "Getting started",
        q: "Do I need any equipment or a home gym?",
        a: "No. For in-person training I bring everything needed. You need a little clear floor space, in a room or the garden."
    },
    {
        group: "Getting started",
        q: "How much space do you need?",
        a: "Roughly the area of a large rug is enough for most sessions. We'll talk it through on the first call."
    },
    {
        group: "Areas",
        q: "Where do you travel?",
        a: "I'm based in Axminster and cover around 45 minutes' drive: East Devon, West Dorset and South Somerset, with Exeter and Taunton by arrangement."
    },
    {
        group: "Online",
        q: "I live outside your area. Can we still work together?",
        a: "Absolutely. The same coaching is available online, with tailored programmes, accountability and regular check-ins."
    },
    {
        group: "Sessions",
        q: "How long is a session?",
        a: "A focused 45 minutes, planned in advance so none of it is wasted."
    },
    {
        group: "Sessions",
        q: "Can my partner or friends join?",
        a: "Yes. Partner sessions and private small groups are available, each person working at their own level."
    },
    {
        group: "Cost and payment",
        q: "What does it cost?",
        a: "One-to-one packages are £480 for 8 sessions (Awaken 30), £920 for 16 (Evolve 60) and £1,320 for 24 (Transform 90). Partner and small group prices are on the programmes page, and the free 15-minute call helps you choose."
    },
    {
        group: "Getting started",
        q: "I have a medical condition or injury. Can I train?",
        a: "Please speak to your GP or physiotherapist about exercise first where appropriate. We'll go through your history privately before training. There's no need to put medical details in the enquiry form."
    },
    {
        group: "Cost and payment",
        q: "Can I pay monthly?",
        a: "Yes, for several packages. The programmes page shows which can be split into two, three or four monthly payments."
    },
    {
        group: "Cost and payment",
        q: "What does partner or small group training cost?",
        a: "Partner packages start at £640 in total for 8 sessions. Small groups start at £720 for three people (£240 each) or £800 for four (£200 each)."
    },
    {
        group: "Cost and payment",
        q: "Is the first call free?",
        a: "Yes. It's a free 15-minute phone or video call with no obligation, where we talk about your goals and whether coaching suits you."
    },
    {
        group: "Sessions",
        q: "What happens in a session?",
        a: "A warm-up, focused strength and conditioning work and a calm finish. Exercises are adjusted as we go, according to how you move and how you feel."
    },
    {
        group: "Sessions",
        q: "When can we train?",
        a: "Sessions run Monday to Friday from 6am to 8pm, and Saturday from 6am to midday, subject to availability."
    },
    {
        group: "Sessions",
        q: "What should I wear?",
        a: "Comfortable clothes you can move in and supportive trainers. Have some water nearby."
    },
    {
        group: "Sessions",
        q: "Can we train outside?",
        a: "Yes. We can use your garden or an agreed local space, and move indoors if the weather turns."
    },
    {
        group: "Sessions",
        q: "What equipment do you bring?",
        a: "Whatever the session needs, including dumbbells, kettlebells, a TRX suspension trainer, resistance bands, slam and wall balls and boxing kit."
    },
    {
        group: "Areas",
        q: "Do you train in villages as well as towns?",
        a: "Yes. Villages and rural homes within the travel area are very much included."
    },
    {
        group: "Areas",
        q: "How do I check whether you cover my home?",
        a: "Use the coverage checker on the areas page, or send your town or postcode with your enquiry."
    },
    {
        group: "Over 40s and 50s",
        q: "Is it too late to start at 60?",
        a: "No. Strength and balance can be improved later in life. Start gently, build gradually and speak to your GP first if you have a health condition or haven't exercised for some time."
    },
    {
        group: "Over 40s and 50s",
        q: "How often should over-50s exercise?",
        a: "NHS guidance for adults is at least 150 minutes of moderate activity a week, plus strengthening activities on at least two days. For over-65s it also includes balance and flexibility."
    },
    {
        group: "Over 40s and 50s",
        q: "Is strength training safe with aching joints?",
        a: "Often it can be, with suitable exercises and good technique. Get advice from your GP or physiotherapist first, and tell Nick so sessions can be adapted."
    },
    {
        group: "Online",
        q: "How does online coaching work?",
        a: "Live one-to-one video sessions or a personalised programme to follow, with regular check-ins."
    },
    {
        group: "Online",
        q: "What do I need for online coaching?",
        a: "A phone, tablet or laptop with a camera, a stable internet connection and a little clear space."
    },
    {
        group: "Policies",
        q: "What is the cancellation policy?",
        a: "Please give at least 24 hours' notice to cancel a session. Packages are non-refundable; this does not affect your statutory rights."
    },
    {
        group: "Policies",
        q: "What happens to my details?",
        a: "They are used to reply to your enquiry and arrange coaching, and are not sold. See the privacy notice."
    }
];
const services = {
    "home-personal-training": {
        answer: [
            "Is there a personal trainer who will come to my house in East Devon?",
            "Yes. Nick Kelly travels to clients' homes and gardens across East Devon, West Dorset and South Somerset, bringing kettlebells, dumbbells, TRX, bands and boxing kit. Sessions last 45 minutes. You need no equipment, only room to move."
        ],
        name: "At-home personal training",
        eyebrow: "Private · At your home",
        goal: "strength",
        title: "Home Personal Trainer in East Devon",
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
        title: "Personal Trainer for Over 40s",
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
        answer: [
            "Can you recommend a personal trainer for someone over 50 in East Devon?",
            "Nick Kelly specialises in adults over 40 and is approaching 50 himself. He builds strength, mobility and balance at your own pace at home, in line with NHS advice to do strengthening activities on at least two days a week."
        ],
        name: "Personal training over 50",
        eyebrow: "Specialist · 50+",
        goal: "mobility",
        title: "Personal Trainer for Over 50s",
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
        title: "Strength & Mobility Coaching Over 40",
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
        title: "Healthy Ageing Fitness Coaching",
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
        title: "Partner Personal Training at Home",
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
        title: "Private Circuit Classes in East Devon",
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
// Added after the original set. `extra` keeps them out of the format showcase on the private training page.
Object.assign(services, {
    "outdoor-personal-training": {
        extra: true,
        name: "Outdoor training",
        eyebrow: "In the fresh air",
        goal: "wellbeing",
        title: "Outdoor Personal Training in East Devon",
        description: "Private outdoor personal training in your garden or a quiet local space, with all equipment brought to you across East Devon, West Dorset and South Somerset.",
        h1: "Train outside, coached privately.",
        lead: "Your garden or a quiet local spot, with every piece of kit brought to you.",
        benefits: [
            [
                "Fresh air",
                "A change of scene that makes many people keener to turn up."
            ],
            [
                "Your space",
                "Start in the garden, with no travel and no audience."
            ],
            [
                "Weather aware",
                "If it turns, we move indoors and carry on."
            ]
        ],
        body: [
            "Outdoor sessions use the same equipment and the same planning as indoor ones: strength, mobility, balance and fitness, at your pace.",
            "Where we train is agreed with you first, based on your ability, the ground underfoot and the weather."
        ]
    },
    "weight-management-support": {
        extra: true,
        name: "Weight management support",
        eyebrow: "Sustainable habits",
        goal: "wellbeing",
        title: "Personal Trainer for Weight Management",
        description: "Strength training, habits and accountability to support sustainable weight management, coached privately at home or online. No crash diets or promises.",
        h1: "Steady habits, not crash diets.",
        lead: "Strength, activity and accountability that can support a healthier weight over time.",
        benefits: [
            [
                "Strength",
                "Helps you keep muscle while you work on your weight."
            ],
            [
                "Habits",
                "Sleep, movement and routine, changed one step at a time."
            ],
            [
                "Accountability",
                "A regular session and someone who checks in."
            ]
        ],
        body: [
            "I coach exercise and general healthy habits. I am not a nutritionist and do not write diet plans; the NHS Eatwell Guide is a sensible starting point for food.",
            "Results vary from person to person and are never guaranteed. If you have a health condition, or take medication that affects your weight, speak to your GP first."
        ]
    }
});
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
        title: "Online Fitness Classes for Over 40s",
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
        "slug": "personal-trainer-cost-devon",
        "category": "Choosing a coach",
        "minutes": 3,
        "date": "2026-12-20",
        "title": "How much does a personal trainer cost in Devon?",
        "description": "What affects the price of a personal trainer, and what at-home coaching with Nick Kelly costs.",
        "answer": "With Nick Kelly, one-to-one at-home packages start at £480 for 8 sessions over 30 days, which is £60 a session with equipment and travel included. Training with a partner or in a small group lowers the cost per person.",
        "sections": [
            [
                "What affects the price",
                "Experience, session length, where you train and whether travel and equipment are included all make a difference. A gym rate may not include membership, and an online plan may not include live coaching, so compare like with like."
            ],
            [
                "One-to-one prices",
                "Awaken 30 is £480 for 8 sessions, Evolve 60 is £920 for 16 and Transform 90 is £1,320 for 24. That works out at £55 to £60 a session."
            ],
            [
                "Sharing the cost",
                "Partner packages start at £640 in total for 8 sessions. A group of four starts at £800, or £200 each."
            ],
            [
                "Is it worth it?",
                "It depends on what has stopped you before. If it was time, travel, confidence or not knowing what to do, a planned session at home removes a lot of that. A free 15-minute call is a good way to find out before you spend anything."
            ]
        ]
    },
    {
        "slug": "balance-exercises-for-older-adults",
        "category": "Healthy ageing",
        "minutes": 4,
        "date": "2026-12-20",
        "title": "Balance exercises for older adults you can do at home",
        "seoTitle": "Balance exercises for older adults at home",
        "description": "Four simple balance and leg strength exercises to try at home, with support close by.",
        "answer": "Try standing on one leg, walking heel to toe, rising from a chair and heel raises, holding a sturdy support whenever you need it. NHS guidance advises over-65s to work on strength, balance and flexibility on at least two days a week.",
        "sections": [
            [
                "Set up safely",
                "Wear supportive shoes, clear the floor and stand beside a kitchen counter or a heavy chair. If you have had a fall, feel dizzy or have a health condition, speak to your GP first."
            ],
            [
                "Standing on one leg",
                "Hold your support, lift one foot slightly and stand tall for up to ten seconds. Change sides and repeat a few times."
            ],
            [
                "Heel-to-toe walk",
                "Next to the counter, place one heel just in front of the other toes and walk a few slow steps, looking ahead."
            ],
            [
                "Sit to stand and heel raises",
                "Stand up from a firm chair and sit down slowly, using your hands if needed. Then, holding the counter, rise onto your toes and lower with control."
            ],
            [
                "Build gradually",
                "Do a little, often. Use less support only when it feels steady. Stop if you feel pain, faint or unwell."
            ]
        ],
        "sources": [
            [
                "NHS: balance exercises",
                "https://www.nhs.uk/live-well/exercise/balance-exercises/"
            ],
            [
                "NHS: physical activity guidelines for older adults",
                "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-older-adults/"
            ]
        ]
    },
    {
        "slug": "best-exercise-for-over-60s",
        "category": "Healthy ageing",
        "minutes": 3,
        "date": "2026-12-20",
        "title": "What is the best exercise for over 60s?",
        "description": "Why a mix of walking, strength and balance work serves most people better than any single exercise.",
        "answer": "There isn't one. A mix works best: regular moderate activity such as brisk walking, plus strength and balance work. NHS guidance for over-65s is 150 minutes of moderate activity a week and strength, balance and flexibility on at least two days.",
        "sections": [
            [
                "Keep moving",
                "Walking, cycling, dancing and gardening all count. Moderate effort means you can still talk but not sing."
            ],
            [
                "Get stronger",
                "Sit-to-stands, resistance bands, carrying shopping and weights all help you keep the strength that everyday life asks for."
            ],
            [
                "Practise balance",
                "Short, regular practice with something to hold is a sensible start, and it pairs well with strength work."
            ],
            [
                "Choose what you'll keep doing",
                "The exercise you enjoy and repeat matters more than a perfect plan. Start below what you think you can do, and speak to your GP first if you haven't exercised for some time."
            ]
        ],
        "sources": [
            [
                "NHS: physical activity guidelines for older adults",
                "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-older-adults/"
            ]
        ]
    },
    {
        slug: "fitness-after-50",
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
        "slug": "no-gym-membership-needed",
        "category": "Training advice",
        "minutes": 3,
        "date": "2026-12-20",
        "title": "Personal trainer at home or gym membership?",
        "description": "Cost, time, privacy and support: how training at home with a coach compares with joining a gym.",
        "answer": "A gym costs less each month and suits people who are confident training alone. A trainer who comes to you costs more, but includes coaching, equipment and a fixed appointment, with no travel and no audience.",
        "sections": [
            [
                "Cost",
                "A membership is usually the cheaper monthly option. Coaching costs more because it is one-to-one, planned for you and brought to your door. Add any travel and joining fees to the gym figure before comparing."
            ],
            [
                "Time",
                "Getting to a gym, changing and waiting for equipment all take time. At home, a 45-minute session takes 45 minutes."
            ],
            [
                "Confidence and privacy",
                "Some people enjoy a busy gym. Others never go because of it. At home there is nobody watching and someone showing you what to do."
            ],
            [
                "Which suits you?",
                "If you train regularly and know what you're doing, a gym may be all you need. If you keep stopping, or want to learn good technique, coaching is worth considering. Some people do both."
            ]
        ]
    },
    {
        slug: "how-to-choose-a-personal-trainer",
        category: "Choosing a coach",
        minutes: 4,
        title: "How to choose a personal trainer: questions to ask before you book",
        seoTitle: "How to choose a personal trainer",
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
        seoTitle: "Your first at-home personal training session",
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
        seoTitle: "Effective training without a home gym",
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
        seoTitle: "Balance and mobility over 50",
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
    facebook: "https://www.facebook.com/nickkellyfitnesspage",
    // Google reviews: figures from the Business Profile on 20 December 2026. Update them as new reviews arrive.
    linkedin: "https://www.linkedin.com/in/nickkellyfitness/",
    email: "info@nickkellyfitness.com",
    google: {
        url: "https://www.google.com/maps?cid=2620445676163143119",
        rating: "5.0",
        count: 42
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
        href: "/packages",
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
        "evolve",
        "Evolve",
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

//# sourceMappingURL=%5Broot-of-the-server%5D__0878tfxybzmqj._.js.map