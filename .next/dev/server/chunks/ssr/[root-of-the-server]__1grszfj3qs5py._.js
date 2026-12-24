module.exports=[(()=>{"use strict";return["[project]/src/app/blog/[slug]/page.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "__debugCreateInstantConfigStack",
    ()=>__debugCreateInstantConfigStack,
    "__next_create_empty_gsp_error",
    ()=>__next_create_empty_gsp_error,
    "default",
    ()=>Article,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams,
    "instant",
    ()=>instant
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-rsc] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/sections.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$blog$2f$Rail$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/blog/Rail.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$blog$2f$CtaAside$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/blog/CtaAside.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$blogPhotos$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/blogPhotos.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/content.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$articleLong$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/articleLong.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/seo.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/site.js [app-rsc] (ecmascript)");
// Every article is built in advance. This route reads its address without a loading fallback on purpose:
// a fallback would answer a mistyped address with "200 OK" before it could say "404 Not Found".
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$SectionStack$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/SectionStack.js [app-rsc] (ecmascript)");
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
;
;
;
;
;
const instant = false;
function generateStaticParams() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["articles"].map(({ slug })=>({
            slug
        }));
}
async function generateMetadata({ params }) {
    const { slug } = await params;
    const a = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["articles"].find((x)=>x.slug === slug);
    return a ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pageMeta"])({
        title: a.seoTitle ?? a.title,
        description: a.description,
        path: `/blog/${slug}`
    }) : {};
}
const anchor = (h)=>h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
async function Article({ params }) {
    const { slug } = await params;
    const a = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["articles"].find((x)=>x.slug === slug);
    if (!a) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const others = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["articles"].filter((x)=>x.slug !== slug);
    const related = [
        ...others.filter((x)=>x.category === a.category),
        ...others.filter((x)=>x.category !== a.category)
    ].slice(0, 3);
    const long = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$articleLong$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["longform"][slug];
    const pool = [
        "/photos/coast-bands.jpg",
        "/photos/kit-garden.jpg",
        "/photos/client-mobility.jpg",
        "/photos/kit-coast.jpg",
        "/photos/partner-plank.jpg",
        "/photos/client-garden-floor.jpg",
        "/photos/nick-courtyard.jpg",
        "/photos/client-overhead.jpg",
        "/photos/coast-press.jpg",
        "/photos/nick-medball.jpg",
        "/photos/client-window.jpg",
        "/photos/group-lunges.jpg",
        "/photos/client-bosu.jpg",
        "/photos/coast-rack.jpg",
        "/photos/nick-suspension-client.jpg",
        "/photos/client-pushup-home.jpg"
    ];
    const off = [
        ...slug
    ].reduce((n, ch)=>n + ch.charCodeAt(0), 0) % pool.length;
    const pick = (k)=>pool[(off + k) % pool.length];
    const parts = long ? long.chapters.map((c, i)=>({
            ...c,
            img: c.img ?? pick(i * 3),
            pair: c.pair ?? [
                [
                    pick(i * 3 + 1),
                    null
                ],
                [
                    pick(i * 3 + 2),
                    null
                ]
            ],
            id: anchor(c.h)
        })) : a.sections.map(([h, p], i)=>({
            h,
            paras: [
                p
            ],
            img: pool[i % pool.length],
            alt: "",
            id: anchor(h)
        }));
    const words = parts.reduce((n, c)=>n + c.paras.join(" ").split(/\s+/).length, 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "kb",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["JsonLd"], {
                data: {
                    "@context": "https://schema.org",
                    "@type": "Article",
                    headline: a.title,
                    description: a.description,
                    url: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["site"].url}/blog/${slug}`,
                    mainEntityOfPage: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["site"].url}/blog/${slug}`,
                    image: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["site"].url}/images/nick-real.jpg`,
                    datePublished: a.date,
                    dateModified: a.date,
                    articleSection: a.category,
                    author: {
                        "@type": "Person",
                        name: "Nick Kelly",
                        url: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["site"].url}/about-nick`
                    },
                    publisher: {
                        "@id": `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["site"].url}/#business`
                    }
                }
            }, void 0, false, {
                fileName: "[project]/src/app/blog/[slug]/page.js",
                lineNumber: 51,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["JsonLd"], {
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["breadcrumbSchema"])([
                    [
                        "Knowledge hub",
                        "/blog"
                    ],
                    [
                        a.title,
                        `/blog/${slug}`
                    ]
                ])
            }, void 0, false, {
                fileName: "[project]/src/app/blog/[slug]/page.js",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "kba-hero",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "kba-photo",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$blogPhotos$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["blogPhoto"])(slug),
                            alt: "",
                            fill: true,
                            loading: "eager",
                            fetchPriority: "high",
                            sizes: "100vw"
                        }, void 0, false, {
                            fileName: "[project]/src/app/blog/[slug]/page.js",
                            lineNumber: 55,
                            columnNumber: 36
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/blog/[slug]/page.js",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wrap",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                className: "kb-crumbs",
                                "aria-label": "Breadcrumb",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/",
                                        children: "Home"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                        lineNumber: 57,
                                        columnNumber: 62
                                    }, this),
                                    " / ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/blog",
                                        children: "Knowledge hub"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                        lineNumber: 57,
                                        columnNumber: 91
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                lineNumber: 57,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "kba-meta",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: a.category
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                        lineNumber: 58,
                                        columnNumber: 35
                                    }, this),
                                    a.minutes,
                                    " min read"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                lineNumber: 58,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                children: a.title
                            }, void 0, false, {
                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                lineNumber: 59,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "kb-lead",
                                children: a.description
                            }, void 0, false, {
                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                lineNumber: 60,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "kb-actions",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        className: "kb-btn",
                                        href: `#${parts[0].id}`,
                                        children: [
                                            "Start reading ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                name: "arrow",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                lineNumber: 62,
                                                columnNumber: 74
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                        lineNumber: 62,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                        className: "kb-ghost",
                                        children: "Get personal advice"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                        lineNumber: 63,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                lineNumber: 61,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "kba-by",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                        src: "/images/nick-real.jpg",
                                        alt: "",
                                        width: 44,
                                        height: 44
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                        lineNumber: 65,
                                        columnNumber: 33
                                    }, this),
                                    "By Nick Kelly, YMCA Level 3 Personal Trainer",
                                    a.date && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            " · Updated ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                                dateTime: a.date,
                                                children: new Date(a.date).toLocaleDateString("en-GB", {
                                                    day: "numeric",
                                                    month: "long",
                                                    year: "numeric",
                                                    timeZone: "UTC"
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                lineNumber: 65,
                                                columnNumber: 168
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                        lineNumber: 65,
                                        columnNumber: 155
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                lineNumber: 65,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/blog/[slug]/page.js",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/blog/[slug]/page.js",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                className: "kba-body",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "wrap kba-grid",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$blog$2f$Rail$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            items: parts.map(({ h, id })=>({
                                    h,
                                    id
                                }))
                        }, void 0, false, {
                            fileName: "[project]/src/app/blog/[slug]/page.js",
                            lineNumber: 71,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "kba-text",
                            children: [
                                a.answer && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "kba-quick",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            children: "The short answer"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                            lineNumber: 73,
                                            columnNumber: 53
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: a.answer
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                            lineNumber: 73,
                                            columnNumber: 78
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                    lineNumber: 73,
                                    columnNumber: 26
                                }, this),
                                long && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "kbl-stand",
                                    children: long.standfirst
                                }, void 0, false, {
                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                    lineNumber: 74,
                                    columnNumber: 22
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "kbl-facts",
                                    "aria-label": "Article details",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: parts.length
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 76,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "chapters"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 76,
                                                    columnNumber: 40
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                            lineNumber: 76,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: long ? Math.max(a.minutes, Math.round(words / 220)) : a.minutes
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 77,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "minute read"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 77,
                                                    columnNumber: 91
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                            lineNumber: 77,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: words.toLocaleString("en-GB")
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 78,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "words"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 78,
                                                    columnNumber: 57
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                            lineNumber: 78,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: a.category
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 79,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "topic"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 79,
                                                    columnNumber: 38
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                            lineNumber: 79,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                    lineNumber: 75,
                                    columnNumber: 13
                                }, this),
                                parts.map(({ h, id, paras, img, alt, caption, stand, quote, take, points, pair }, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        id: id,
                                        className: "kba-part kbl-ch",
                                        "data-flip": i % 2 ? "" : undefined,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                                                className: "kbl-fig",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                        src: img,
                                                        alt: alt,
                                                        fill: true,
                                                        sizes: "(max-width: 1100px) 100vw, 46rem"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                                        lineNumber: 84,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "kbl-no",
                                                        "aria-hidden": "true",
                                                        children: String(i + 1).padStart(2, "0")
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                                        lineNumber: 85,
                                                        columnNumber: 19
                                                    }, this),
                                                    caption && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                                        children: caption
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                                        lineNumber: 86,
                                                        columnNumber: 31
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                lineNumber: 83,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                children: h
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                lineNumber: 88,
                                                columnNumber: 17
                                            }, this),
                                            stand && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "kbl-lead",
                                                children: stand
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                lineNumber: 89,
                                                columnNumber: 27
                                            }, this),
                                            paras.map((t, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "kbl-pg",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: k === 0 ? "kbl-first" : undefined,
                                                            children: t
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                                            lineNumber: 92,
                                                            columnNumber: 21
                                                        }, this),
                                                        quote && k === Math.floor(paras.length / 2) - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                                            className: "kbl-quote",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: quote
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                lineNumber: 93,
                                                                columnNumber: 107
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                                            lineNumber: 93,
                                                            columnNumber: 73
                                                        }, this),
                                                        points && k === 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                            className: "kbl-points",
                                                            children: points.map(([lead, text], n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                            "aria-hidden": "true",
                                                                            children: n + 1
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                            lineNumber: 96,
                                                                            columnNumber: 73
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                                            children: lead
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                            lineNumber: 96,
                                                                            columnNumber: 106
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            children: text
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                            lineNumber: 96,
                                                                            columnNumber: 119
                                                                        }, this)
                                                                    ]
                                                                }, lead, true, {
                                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                    lineNumber: 96,
                                                                    columnNumber: 58
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                                            lineNumber: 95,
                                                            columnNumber: 23
                                                        }, this),
                                                        pair && k === paras.length - 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "kbl-pair",
                                                            children: pair.map(([src, cap])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                                            src: src,
                                                                            alt: "",
                                                                            fill: true,
                                                                            sizes: "(max-width: 700px) 50vw, 24rem"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                            lineNumber: 101,
                                                                            columnNumber: 69
                                                                        }, this),
                                                                        cap && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                                                            children: cap
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                            lineNumber: 101,
                                                                            columnNumber: 147
                                                                        }, this)
                                                                    ]
                                                                }, src, true, {
                                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                    lineNumber: 101,
                                                                    columnNumber: 51
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                                            lineNumber: 100,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, k, true, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 91,
                                                    columnNumber: 19
                                                }, this)),
                                            take && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                                                className: "kbl-take",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                        children: "Key takeaway"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                                        lineNumber: 106,
                                                        columnNumber: 54
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        children: take
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                                        lineNumber: 106,
                                                        columnNumber: 73
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                lineNumber: 106,
                                                columnNumber: 26
                                            }, this),
                                            i === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                                                className: "kba-cta",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                children: "Want this built around you?"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                lineNumber: 110,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "Book a free, no-obligation 15-minute conversation with Nick about your goals."
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                lineNumber: 111,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                                        lineNumber: 109,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["EnquireButton"], {
                                                        className: "kb-btn",
                                                        service: a.title,
                                                        children: [
                                                            "Book a free consultation ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                                name: "arrow",
                                                                size: 18
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                lineNumber: 113,
                                                                columnNumber: 98
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                                        lineNumber: 113,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                lineNumber: 108,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, id, true, {
                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                        lineNumber: 82,
                                        columnNumber: 15
                                    }, this)),
                                long?.compare && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                    className: "kbl-cmp",
                                    "aria-labelledby": "kbl-cmp-h",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            id: "kbl-cmp-h",
                                            children: [
                                                "Gym membership or ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                    children: "coaching at home?"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 120,
                                                    columnNumber: 54
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                            lineNumber: 120,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "kbl-table",
                                            role: "table",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    role: "row",
                                                    className: "kbl-tr kbl-th",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            role: "columnheader"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                                            lineNumber: 122,
                                                            columnNumber: 61
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            role: "columnheader",
                                                            children: "Gym membership"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                                            lineNumber: 122,
                                                            columnNumber: 89
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            role: "columnheader",
                                                            children: "At home with Nick"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                                            lineNumber: 122,
                                                            columnNumber: 136
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 122,
                                                    columnNumber: 19
                                                }, this),
                                                long.compare.map(([k, a1, b1])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        role: "row",
                                                        className: "kbl-tr",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                                role: "rowheader",
                                                                children: k
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                lineNumber: 123,
                                                                columnNumber: 97
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                role: "cell",
                                                                children: a1
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                lineNumber: 123,
                                                                columnNumber: 124
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                role: "cell",
                                                                children: b1
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                lineNumber: 123,
                                                                columnNumber: 153
                                                            }, this)
                                                        ]
                                                    }, k, true, {
                                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                                        lineNumber: 123,
                                                        columnNumber: 54
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                            lineNumber: 121,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                    lineNumber: 119,
                                    columnNumber: 15
                                }, this),
                                long && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                    className: "kbl-sum",
                                    "aria-labelledby": "kbl-sum-h",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            id: "kbl-sum-h",
                                            children: [
                                                "The short ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                    children: "version."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 129,
                                                    columnNumber: 46
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                            lineNumber: 129,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                            children: parts.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                            href: `#${c.id}`,
                                                            children: c.h
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                                            lineNumber: 130,
                                                            columnNumber: 54
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: c.take
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                                            lineNumber: 130,
                                                            columnNumber: 84
                                                        }, this)
                                                    ]
                                                }, c.id, true, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 130,
                                                    columnNumber: 39
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                            lineNumber: 130,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                    lineNumber: 128,
                                    columnNumber: 15
                                }, this),
                                long?.faq && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                    className: "kbl-faq",
                                    "aria-labelledby": "kbl-faq-h",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            id: "kbl-faq-h",
                                            children: [
                                                "Questions people ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                    children: "ask."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 135,
                                                    columnNumber: 53
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                            lineNumber: 135,
                                            columnNumber: 17
                                        }, this),
                                        long.faq.map(([q, an])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                                        children: q
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                                        lineNumber: 136,
                                                        columnNumber: 61
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        children: an
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                                        lineNumber: 136,
                                                        columnNumber: 83
                                                    }, this)
                                                ]
                                            }, q, true, {
                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                lineNumber: 136,
                                                columnNumber: 44
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                    lineNumber: 134,
                                    columnNumber: 15
                                }, this),
                                a.sources && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "kba-sources",
                                    children: [
                                        "Sources: ",
                                        a.sources.map(([name, href])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: href,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                children: name
                                            }, href, false, {
                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                lineNumber: 139,
                                                columnNumber: 96
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                    lineNumber: 139,
                                    columnNumber: 27
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "kba-note",
                                    children: "General information, not medical advice. Check with your GP before starting if you have a health condition."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                    lineNumber: 140,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "kba-author",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                            src: "/images/nick-real.jpg",
                                            alt: "Nick Kelly",
                                            width: 88,
                                            height: 88
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                            lineNumber: 142,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: "Nick Kelly"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 143,
                                                    columnNumber: 18
                                                }, this),
                                                "YMCA Level 3 Personal Trainer, coaching over-40s. 23 years' coaching, 10 of them in Dubai. ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/about-nick",
                                                    children: "About Nick"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 143,
                                                    columnNumber: 141
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                            lineNumber: 143,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                    lineNumber: 141,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/blog/[slug]/page.js",
                            lineNumber: 72,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$blog$2f$CtaAside$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            service: a.title
                        }, void 0, false, {
                            fileName: "[project]/src/app/blog/[slug]/page.js",
                            lineNumber: 146,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/blog/[slug]/page.js",
                    lineNumber: 70,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/blog/[slug]/page.js",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "kb-library kba-next",
                "aria-labelledby": "kba-next-h",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "wrap",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "kb-head",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "kb-kicker",
                                    children: "Keep going"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                    lineNumber: 152,
                                    columnNumber: 36
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    id: "kba-next-h",
                                    children: [
                                        "Read ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                            children: "next."
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/blog/[slug]/page.js",
                                            lineNumber: 152,
                                            columnNumber: 100
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                    lineNumber: 152,
                                    columnNumber: 75
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/blog/[slug]/page.js",
                            lineNumber: 152,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "kb-grid",
                            children: related.map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    style: {
                                        "--i": i
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: `/blog/${x.slug}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "kb-img",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                    src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$blogPhotos$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["blogPhoto"])(x.slug),
                                                    alt: "",
                                                    fill: true,
                                                    sizes: "(max-width: 640px) 100vw, 33vw"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                                    lineNumber: 157,
                                                    columnNumber: 44
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                lineNumber: 157,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "kb-text",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                                children: x.category
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                lineNumber: 159,
                                                                columnNumber: 28
                                                            }, this),
                                                            x.minutes,
                                                            " min read"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                                        lineNumber: 159,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        children: x.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                                        lineNumber: 160,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "kb-desc",
                                                        children: x.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                                        lineNumber: 161,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                        children: [
                                                            "Read the article ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                                name: "arrow",
                                                                size: 16
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                                lineNumber: 162,
                                                                columnNumber: 42
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                                        lineNumber: 162,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/blog/[slug]/page.js",
                                                lineNumber: 158,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/blog/[slug]/page.js",
                                        lineNumber: 156,
                                        columnNumber: 17
                                    }, this)
                                }, x.slug, false, {
                                    fileName: "[project]/src/app/blog/[slug]/page.js",
                                    lineNumber: 155,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/blog/[slug]/page.js",
                            lineNumber: 153,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/blog/[slug]/page.js",
                    lineNumber: 151,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/blog/[slug]/page.js",
                lineNumber: 150,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["FinalCta"], {}, void 0, false, {
                fileName: "[project]/src/app/blog/[slug]/page.js",
                lineNumber: 170,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$SectionStack$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                root: ".kb",
                settle: true,
                round: true,
                flow: true
            }, void 0, false, {
                fileName: "[project]/src/app/blog/[slug]/page.js",
                lineNumber: 171,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/blog/[slug]/page.js",
        lineNumber: 50,
        columnNumber: 5
    }, this);
}
const __debugCreateInstantConfigStack = process.env.NODE_ENV !== 'production' ? function instant() {
    const error = new Error(' ');
    error.name = 'Instant Validation';
    return error;
} : null;
const __next_create_empty_gsp_error = function generateStaticParams() {
    return new Error('When using Cache Components, all `generateStaticParams` functions must return at least one result. This is to ensure that we can perform build-time validation that there is no other dynamic accesses that would cause a runtime error.\n\nLearn more: https://nextjs.org/docs/messages/empty-generate-static-params');
};
}),"[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/app/favicon.ico (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 48,
    height: 48
};
}),"[project]/src/app/icon.svg.mjs { IMAGE => \"[project]/src/app/icon.svg (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$svg__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/app/icon.svg (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$svg__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 100,
    height: 100
};
}),"[project]/src/components/blog/CtaAside.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CtaAside
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-rsc] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Enquiry.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Icon.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/site.js [app-rsc] (ecmascript)");
;
;
;
;
;
function CtaAside({ service }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "kbc",
        "aria-label": "Book a free consultation",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "kbc-card",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "kbc-stage kbc-photo",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                        src: "/images/kettlebell-beach.jpg",
                        alt: "Nick Kelly lifting a kettlebell on the beach",
                        fill: true,
                        sizes: "320px",
                        quality: 80
                    }, void 0, false, {
                        fileName: "[project]/src/components/blog/CtaAside.js",
                        lineNumber: 10,
                        columnNumber: 46
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/blog/CtaAside.js",
                    lineNumber: 10,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "kbc-kicker",
                    children: "Free 15-minute call"
                }, void 0, false, {
                    fileName: "[project]/src/components/blog/CtaAside.js",
                    lineNumber: 11,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: [
                        "Train at home, with ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                            children: "Nick."
                        }, void 0, false, {
                            fileName: "[project]/src/components/blog/CtaAside.js",
                            lineNumber: 12,
                            columnNumber: 33
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/blog/CtaAside.js",
                    lineNumber: 12,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    name: "check",
                                    size: 16
                                }, void 0, false, {
                                    fileName: "[project]/src/components/blog/CtaAside.js",
                                    lineNumber: 14,
                                    columnNumber: 15
                                }, this),
                                "One-to-one, at your door"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/blog/CtaAside.js",
                            lineNumber: 14,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    name: "check",
                                    size: 16
                                }, void 0, false, {
                                    fileName: "[project]/src/components/blog/CtaAside.js",
                                    lineNumber: 15,
                                    columnNumber: 15
                                }, this),
                                "All equipment supplied"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/blog/CtaAside.js",
                            lineNumber: 15,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    name: "check",
                                    size: 16
                                }, void 0, false, {
                                    fileName: "[project]/src/components/blog/CtaAside.js",
                                    lineNumber: 16,
                                    columnNumber: 15
                                }, this),
                                "23 years' coaching experience"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/blog/CtaAside.js",
                            lineNumber: 16,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/blog/CtaAside.js",
                    lineNumber: 13,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Enquiry$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["EnquireButton"], {
                    className: "kb-btn",
                    service: service,
                    children: [
                        "Book a free consultation ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Icon$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            name: "arrow",
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/src/components/blog/CtaAside.js",
                            lineNumber: 18,
                            columnNumber: 86
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/blog/CtaAside.js",
                    lineNumber: 18,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    className: "kbc-call",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["site"].phoneHref,
                    children: [
                        "or call ",
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["site"].phoneDisplay
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/blog/CtaAside.js",
                    lineNumber: 19,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/blog/CtaAside.js",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/blog/CtaAside.js",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/blog/Rail.js [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/components/blog/Rail.js from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/blog/Rail.js", "default");
}),"[project]/src/components/blog/Rail.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$blog$2f$Rail$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/blog/Rail.js [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$blog$2f$Rail$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/components/motion/SectionStack.js [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/components/motion/SectionStack.js from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/motion/SectionStack.js", "default");
}),"[project]/src/components/motion/SectionStack.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$SectionStack$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/motion/SectionStack.js [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$SectionStack$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/lib/articleLong.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "longform",
    ()=>longform
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$articleLongA$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/articleLongA.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$articleLongB$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/articleLongB.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$articleLongC$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/articleLongC.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$articleLongD$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/articleLongD.js [app-rsc] (ecmascript)");
;
;
;
;
// Long-form chapters for the articles, keyed by slug. Each chapter has its own picture, body copy, a pull quote and a takeaway.
// Articles without an entry here fall back to their short sections (see app/blog/[slug]/page.js).
const first = {
    "effective-training-without-a-home-gym": {
        standfirst: "You do not need a garage full of machines to get strong, mobile and fit. A small, well-chosen set of tools, a little floor space and a plan that suits you will take you further than most gym memberships ever do.",
        faq: [
            [
                "Can I really get fit without gym equipment?",
                "Yes. Strength, balance, mobility and stamina can all be trained with bodyweight, a few resistance bands and a couple of kettlebells or dumbbells. What matters most is a sensible plan, good technique and regular sessions, not the size of your kit list."
            ],
            [
                "How much space do I need at home?",
                "About the area of a large rug is enough for most sessions. If you can lie down with your arms overhead and turn around with your arms out, there is room to train. Many sessions take place in living rooms, spare rooms, garages and gardens."
            ],
            [
                "What if I have never trained before?",
                "That is a perfectly good place to start. Sessions begin at a level that suits you, with exercises that can be supported, shortened or made lighter, then built up step by step as you get stronger and more confident."
            ],
            [
                "Do I have to buy anything before the first session?",
                "No. In-person sessions arrive with everything needed. For online coaching, the plan is built around what you already have, even if that is only a chair, a towel and a little floor space."
            ],
            [
                "Is training at home as effective as a gym?",
                "For most people, yes. The best programme is the one you will actually do, week after week. Training at home removes the travel, the waiting and the self-consciousness that stop many people, and a coach makes sure each session is challenging and safe."
            ]
        ],
        compare: [
            [
                "Cost",
                "Monthly fee, whether or not you go",
                "Pay for the sessions you book"
            ],
            [
                "Travel",
                "Drive, park and walk in",
                "None: the coach comes to you"
            ],
            [
                "Privacy",
                "Shared floor, busy at peak times",
                "Just you, in your own space"
            ],
            [
                "Equipment",
                "Large, but you queue and guess",
                "Chosen for you and brought along"
            ],
            [
                "Programme",
                "Generic, or self-designed",
                "Built around your goals and joints"
            ],
            [
                "Technique",
                "Self-taught",
                "Coached and corrected in real time"
            ]
        ],
        chapters: [
            {
                h: "Less equipment than you think",
                img: "/photos/detail-kettlebell.jpg",
                alt: "A kettlebell and training kit laid out on the floor",
                caption: "A handful of tools covers almost everything: strength, mobility and conditioning.",
                stand: "The best home set-up is small, flexible and used every week.",
                points: [
                    [
                        "Kettlebell or dumbbells",
                        "One medium and one lighter weight covers most lifts, carries and presses."
                    ],
                    [
                        "Resistance bands",
                        "Light, medium and strong loops cover pulls, presses and gentle mobility work."
                    ],
                    [
                        "Suspension trainer",
                        "Anchors to a door or a sturdy beam, and scales by changing your body angle."
                    ],
                    [
                        "Slam ball",
                        "A soft-shell ball for throws and power. Choose a weight you can lift overhead easily."
                    ],
                    [
                        "A good mat",
                        "Thick enough to cushion knees and spine, so floor work feels comfortable."
                    ]
                ],
                pair: [
                    [
                        "/photos/coast-rack.jpg",
                        "Bands pack into a bag no bigger than a lunchbox."
                    ],
                    [
                        "/photos/nick-medball.jpg",
                        "A slam ball brings power work into a few square feet."
                    ]
                ],
                paras: [
                    "When people picture \"training at home\" they often imagine a spare room turned into a mini gym, with a rack, a bench and a wall of weights. It is an understandable picture, because that is how gyms advertise themselves. But the truth is much simpler. Almost every fitness quality that matters as we get older, strength, balance, mobility, stamina and the confidence to move well, can be trained with a few pieces of kit that fit in a single cupboard.",
                    "The core set is short. A pair of kettlebells or dumbbells gives you something to lift, carry and press. A set of resistance bands adds smooth, adjustable tension that is kind to the joints and easy to travel with. A suspension trainer such as a TRX turns your own bodyweight into a scalable workout, because you simply change your body angle to make an exercise easier or harder. A slam ball lets you add power and a little controlled fun. And a decent mat makes floor work comfortable, which matters more than it sounds.",
                    "What makes this list powerful is not any single item but the way they combine. A kettlebell swing builds the back of the body and gets your heart rate up. A banded row strengthens the muscles that hold your posture. A suspension squat lets you practise a deep, controlled movement with some support. Each tool covers a gap that another leaves open, which is why a small collection can replace a whole floor of machines.",
                    "It also helps to remember that equipment is only a means to an end. The goal is to load the movements your body relies on every day: pushing, pulling, squatting, hinging, carrying and rotating. If a tool lets you do that safely and progressively, it earns its place. If it does not, it is just something else to dust. A coach's job is to choose the few tools that suit you, your history and your home, and to show you how to use them well.",
                    "That is exactly how in-person sessions with Nick work. Everything needed arrives in the car, is set up in minutes and is packed away again afterwards. You never have to buy anything in advance, and you can decide later whether any of it is worth owning yourself."
                ],
                quote: "A small set of good tools, used well and used often, beats a room full of equipment used rarely.",
                take: "Start with kettlebells or dumbbells, bands, a suspension trainer, a slam ball and a mat. That is enough for a full programme."
            },
            {
                h: "Why variety helps",
                img: "/photos/coast-bands.jpg",
                alt: "Nick coaching a resistance band exercise by the sea",
                caption: "Different tools let the same session feel fresh from one week to the next.",
                stand: "Variety keeps you interested, and keeps your body adapting.",
                points: [
                    [
                        "Squat",
                        "Sitting down and standing up, the movement that keeps you independent."
                    ],
                    [
                        "Hinge",
                        "Bending from the hips to lift things safely from the floor."
                    ],
                    [
                        "Push and pull",
                        "Pressing away and rowing towards you, for balanced shoulders and posture."
                    ],
                    [
                        "Carry",
                        "Walking with a load, which builds grip, trunk strength and stability."
                    ],
                    [
                        "Rotate",
                        "Twisting with control, which protects the spine in everyday life."
                    ]
                ],
                pair: [
                    [
                        "/photos/client-overhead.jpg",
                        "An overhead press with a coach watching technique."
                    ],
                    [
                        "/photos/partner-plank.jpg",
                        "Partner work adds variety, and a little friendly competition."
                    ]
                ],
                paras: [
                    "Anyone who has followed the same routine for months knows how it feels. The first few weeks bring progress and a sense of purpose. Then the sessions blur together, the effort drops and, quite often, the habit fades away. Variety is the simplest remedy. Not random variety, which wastes effort, but planned variety, where the structure of the programme stays steady while the exercises, the tools and the tempo change in a sensible order.",
                    "Different tools ask different things of the body. Kettlebells tend to reward rhythm and hip power. Bands make the muscles work hardest at the end of a movement, where a free weight can feel easiest. A suspension trainer challenges balance and core control because your hands or feet are not fixed to anything. A slam ball is the opposite of slow and careful: it asks you to move fast and with intent, which is valuable for staying powerful as the years pass. Rotating through these keeps joints and muscles working in a range of ways, rather than wearing the same groove into the same tissues.",
                    "There is a motivational benefit too. A session that includes something new, a different carry, a fresh finisher, a slightly harder version of an old favourite, gives you a small reason to look forward to the next one. That matters, because the best programme in the world achieves nothing if you stop turning up. Many of the people Nick coaches say that what keeps them going is simply not knowing quite what the session will look like, only that it will be built for them that day.",
                    "Variety also lets a coach match the exercise to the person, rather than the person to the machine. A gym machine moves in one fixed path, so you must fit it. Free tools and bands move with you. If one shoulder is stiff or a knee is complaining, a good coach can swap a movement for a gentler cousin and keep the session productive instead of cutting it short. Over months, that flexibility is what keeps people training through the ordinary bumps of life.",
                    "Finally, variety supports progress that you can see. When a programme moves from a banded row to a suspension row to a heavier dumbbell row over a few weeks, you can feel each step. Those small, visible steps are what turn effort into confidence."
                ],
                quote: "Keep the structure steady and change the details. That is how training stays interesting without becoming chaotic.",
                take: "Rotate tools and exercises on a plan, so your body keeps adapting and you keep looking forward to the next session."
            },
            {
                h: "Space is not a barrier",
                img: "/photos/kit-garden.jpg",
                alt: "Training equipment set up on a lawn in a garden",
                caption: "A living room, a garage or a patch of lawn: sessions adapt to the space you have.",
                stand: "Roughly the area of a large rug is enough for most sessions.",
                points: [
                    [
                        "Arm's reach",
                        "Stretch both arms out and turn around. If nothing is hit, you have enough room."
                    ],
                    [
                        "Floor space",
                        "Room to lie down fully stretched, for mat work and core exercises."
                    ],
                    [
                        "A wall or doorframe",
                        "Useful for support, balance practice and anchoring bands."
                    ],
                    [
                        "A sturdy chair",
                        "Perfect for sit-to-stand practice, step-ups and supported exercises."
                    ],
                    [
                        "Good light and grip",
                        "Non-slip footwear or bare feet on a mat, and nothing breakable nearby."
                    ]
                ],
                pair: [
                    [
                        "/photos/client-window.jpg",
                        "A sunny corner of a living room is all this session needed."
                    ],
                    [
                        "/photos/client-pushup-home.jpg",
                        "Floor work fits in the space of a single rug."
                    ]
                ],
                paras: [
                    "One of the most common reasons people give for not training at home is a lack of room. They picture needing a whole spare bedroom, or a double garage. In practice, the space needed is modest. If you can lie on the floor with your arms stretched above your head and step comfortably around yourself, you can do the great majority of an effective session.",
                    "A living room with the coffee table pushed aside works well. So does a spare bedroom, a conservatory, a hallway that is wide enough, or a garage once the car has moved onto the drive. Many sessions take place in gardens during the warmer months, where the fresh air and the daylight are a bonus. On mild days a patch of lawn and a mat is all it takes, and a quiet terrace or a driveway can serve equally well when the grass is wet.",
                    "Good programmes are designed around the space, not the other way round. In a small room we choose movements that stay in one spot: squats, presses, rows, floor work and slow, controlled core exercises. We can use a wall for support, a doorframe to anchor a suspension trainer, or a sturdy chair to practise sit-to-stand movements that keep everyday life easy. In a larger space we can add carries, short walking lunges and brisk conditioning intervals. The session grows or shrinks to fit.",
                    "Safety deserves a mention. Before a first session, a coach will look at the floor surface, the lighting and anything breakable nearby, and will suggest simple changes such as lifting a rug with a curling edge. Non-slip footwear or bare feet on a mat are usually best. These are small details, but getting them right means you can concentrate on the exercise instead of worrying about the furniture.",
                    "Training at home also removes the usual friction. There is no packing a bag, no car park, no waiting for a machine and no feeling that anyone is watching. Many people find that this privacy is exactly what allows them to relax, ask honest questions and try something unfamiliar. If you can make a little room, you can make a lot of progress."
                ],
                quote: "The space you already have is almost always enough. The plan simply has to be designed for it.",
                take: "Clear an area about the size of a large rug and a coach can build a full, safe session around it, indoors or out."
            },
            {
                h: "What you don't need",
                img: "/photos/kit-coast.jpg",
                alt: "Compact training kit packed beside a coastal path",
                caption: "No membership, no car journey and no shopping list: the kit travels with the coach.",
                stand: "Less to buy, less to store and fewer excuses.",
                points: [
                    [
                        "No membership",
                        "No monthly fee for a place you rarely visit."
                    ],
                    [
                        "No commute",
                        "Time you used to spend driving goes into training and recovery."
                    ],
                    [
                        "No expensive kit",
                        "Nothing to buy until you know what you will actually use."
                    ],
                    [
                        "No audience",
                        "Train in your own space, at your own pace, without feeling watched."
                    ],
                    [
                        "No guesswork",
                        "A plan, technique coaching and progress built in from the first session."
                    ]
                ],
                pair: [
                    [
                        "/photos/nick-courtyard.jpg",
                        "Everything for the session arrives with the coach."
                    ],
                    [
                        "/photos/client-bosu.jpg",
                        "Balance work needs a wall, a mat and a little patience."
                    ]
                ],
                paras: [
                    "It is just as useful to know what you can safely leave out. You do not need a gym membership, with its monthly fee, its commute and the quiet guilt of paying for something you rarely use. You do not need to drive anywhere, find a parking space or plan your day around opening hours. And you do not need a garage full of expensive equipment, because most of what the fitness industry sells is far more than a person ever requires.",
                    "In particular, you do not need a machine for every muscle. Machines have their place, but they also do the balancing and stabilising for you, which means the small supporting muscles that protect your joints and keep you steady on your feet are left out. Training with free tools and your own bodyweight asks those muscles to work, which is precisely why it carries over so well into real life: carrying shopping, climbing stairs, lifting a grandchild or getting up from the floor.",
                    "You do not need to be fit before you begin, either. This is a surprisingly common worry. People tell themselves they will start once they have lost a little weight, or once the knee has settled, or once life is calmer. A good coach starts from where you are today. Exercises can be shortened, supported, slowed down or made lighter, then built up week by week. Beginning at a gentle level is not a failure. It is simply the sensible first step.",
                    "Finally, you do not need to figure it all out alone. Much of the cost of home training, in time and in money, comes from guessing: buying the wrong gadget, following a programme that was never meant for you, or repeating an exercise with poor technique. A single session with an experienced trainer can save weeks of confusion and protect you from avoidable aches.",
                    "In-person sessions arrive with all the equipment needed, and online sessions are planned around whatever you already have, even if that is nothing but a chair, a towel and a bit of floor. In both cases the aim is the same: to remove the obstacles so that the only thing left to do is the training itself."
                ],
                quote: "The most expensive piece of equipment is the one that sits unused. Start with what you will actually do.",
                take: "Skip the membership, the commute and the shopping spree. A coach brings the kit, or plans around what you already own."
            },
            {
                h: "Putting it together: a sample session",
                img: "/photos/client-garden-floor.jpg",
                alt: "A client working through a floor exercise in a garden",
                caption: "A typical 45-minute session: warm up, strength, balance and a short finisher.",
                stand: "Forty-five minutes is enough when every minute has a job.",
                points: [
                    [
                        "0 to 8 minutes",
                        "Warm-up: joint circles, gentle squats and a check-in on how you feel today."
                    ],
                    [
                        "8 to 28 minutes",
                        "Strength: hinge, press, row and squat, with rests to breathe and reset."
                    ],
                    [
                        "28 to 35 minutes",
                        "Balance and mobility: single-leg work, step-ups, hips and shoulders."
                    ],
                    [
                        "35 to 42 minutes",
                        "Finisher: a short, brisk round to lift the heart rate safely."
                    ],
                    [
                        "42 to 45 minutes",
                        "Cool-down: stretching, easy breathing and a plan for the week ahead."
                    ]
                ],
                pair: [
                    [
                        "/photos/client-mobility.jpg",
                        "Mobility work is where many people feel the biggest difference."
                    ],
                    [
                        "/photos/nick-suspension-client.jpg",
                        "Suspension training scales to any level, from gentle to demanding."
                    ]
                ],
                paras: [
                    "To make all of this concrete, here is how a typical 45-minute at-home session might flow. It is not a script, because every plan is adjusted to the person, but it shows how a handful of tools and a small space come together into something complete.",
                    "The session opens with around eight minutes of warm-up. Gentle joint circles, a few slow squats to a chair, some arm swings and a little marching on the spot raise your temperature and rehearse the movements to come. A coach uses this time to check how you feel that day, which matters more than any written plan. Sleep, stress, stiffness and energy all change from one week to the next, and the session should respond.",
                    "Next comes the main strength block, about twenty minutes. This might pair a kettlebell deadlift with a banded row, followed by a suspension squat and a dumbbell press. Each exercise is performed for a controlled number of repetitions, with rests that let you breathe and reset. Technique comes first and load second, so that every repetition is one you can be proud of.",
                    "A short balance and mobility section follows, perhaps six or seven minutes. Single-leg stands, slow step-ups and a few hip and shoulder stretches keep the joints moving and sharpen the reactions that protect you from a fall. These are the quiet exercises that rarely feel dramatic and often deliver the biggest rewards in daily life.",
                    "The session ends with a brief finisher and a cool-down. A few rounds of slam-ball throws or a short kettlebell carry lift the heart rate, and then everything slows down with stretching and easy breathing. You finish tired in a good way, rather than wrecked, and you know exactly what you did.",
                    "Afterwards the kit is packed away and your room is yours again. Next week the same structure returns with new details, a little more challenge in the places where you are ready for it. That repeatable pattern, week after week, is what quietly builds strength, confidence and energy. If you would like to see what it could look like for you, a free 15-minute conversation is the easiest place to begin."
                ],
                quote: "Warm up well, train the big movements, look after balance, finish strong and go home with energy to spare.",
                take: "A complete session needs only 45 minutes, a few tools and a plan that fits your day."
            }
        ]
    }
};
const longform = {
    ...first,
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$articleLongA$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["longA"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$articleLongB$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["longB"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$articleLongC$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["longC"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$articleLongD$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["longD"]
};
}),"[project]/src/lib/articleLongA.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


// Long-form chapters, part A. Pictures are filled in by the article page when a chapter has none.
__turbopack_context__.s([
    "longA",
    ()=>longA
]);
const longA = {
    "personal-trainer-cost-devon": {
        standfirst: "Price is only part of the picture. Here is what actually shapes the cost of a personal trainer, what is usually included, and how to compare one option fairly with another.",
        faq: [
            [
                "Is the price per session or per package?",
                "Nick's one-to-one packages are priced as a block of sessions over a set number of days, which is how the per-session figures in this article are worked out. The packages page lists each option in full."
            ],
            [
                "Are travel and equipment included?",
                "Yes. At-home sessions include travel and all the equipment needed, so there are no extras to add on top of the package price."
            ],
            [
                "Can I try it before I commit?",
                "Yes. A free 15-minute conversation lets you ask questions and see whether the approach suits you, with no obligation to continue."
            ]
        ],
        chapters: [
            {
                h: "What affects the price",
                stand: "Four things move the price more than any others: who, how long, where and what is included.",
                points: [
                    [
                        "Experience",
                        "Coaches with decades of practice usually charge more, because they adapt better and spot problems sooner."
                    ],
                    [
                        "Session length",
                        "Thirty, forty-five and sixty minutes are priced differently, so compare the minutes as well as the pounds."
                    ],
                    [
                        "Location",
                        "Gym floor, studio, your home or online each carry different costs for the coach."
                    ],
                    [
                        "What is included",
                        "Travel, equipment, planning and messages between sessions can all be in the price, or all be extras."
                    ]
                ],
                paras: [
                    "If you have searched for personal trainers and found prices that range from a modest hourly rate to something that makes you wince, you are not imagining things. The range is real, and the reasons for it are worth understanding before you decide what represents good value for you. A lower number is not automatically cheaper, and a higher one is not automatically better. What matters is what you receive for it.",
                    "Experience is the first factor. A coach who has trained hundreds of people over many years has seen most of the situations you might bring: the stiff hip, the nervous restart after illness, the busy week that falls apart. That judgement shows in the way sessions are planned and adjusted. It is not something you can easily see on a price list, but it is often the difference between a session that merely fills the time and one that moves you forward.",
                    "Session length and structure matter too. A thirty-minute slot at a busy gym is a very different product from a forty-five-minute private session that starts with a conversation about how you feel and ends with a plan for the week. When you compare quotes, divide by the minutes of genuine one-to-one attention, not the minutes on the clock.",
                    "Where you train changes the cost to the coach, and therefore to you. A trainer who rents space in a gym pays for it. A trainer who drives to your home spends time and fuel but removes your travel. An online coach saves on both, though a plan with no live contact is a very different thing from a live video session. Always check which of those you are actually being offered.",
                    "Finally, look at what is included. Is the equipment supplied, or do you need to buy it? Is the programme written for you, or copied from a template? Can you message between sessions if something hurts? Some of these are bundled into the price and some are charged separately. Comparing like with like is the only fair way to judge, and it is the question to put to every coach you speak to."
                ],
                quote: "Compare the minutes of real one-to-one attention and what is included, not just the headline figure.",
                take: "Price reflects experience, session length, location and inclusions. Ask what you receive, not only what you pay."
            },
            {
                h: "One-to-one prices",
                stand: "Three packages, each priced as a block of sessions, working out at roughly £55 to £60 a session.",
                points: [
                    [
                        "Awaken 30",
                        "£480 for 8 sessions, a good first step to build the habit."
                    ],
                    [
                        "Evolve 60",
                        "£920 for 16 sessions, enough time to see real change."
                    ],
                    [
                        "Transform 90",
                        "£1,320 for 24 sessions, for a longer, deeper programme."
                    ],
                    [
                        "Per session",
                        "Between £55 and £60, with travel and equipment included."
                    ]
                ],
                paras: [
                    "Here are the actual figures for one-to-one coaching at home with Nick Kelly. Awaken 30 is £480 for 8 sessions. Evolve 60 is £920 for 16 sessions. Transform 90 is £1,320 for 24 sessions. Each package runs over a fixed number of days, so the sessions are spread across a period that suits steady progress, and the cost per session works out at between £55 and £60.",
                    "Because those prices include travel and equipment, they are easy to compare with a studio or gym rate. There is nothing to add: no kit to buy, no membership to cover, and no fuel or parking to account for on your side. The session starts at your door and finishes there as well, which for many people is the biggest saving of all, because the time that would have gone on the journey stays with them.",
                    "The three packages are designed to suit different stages. The first, Awaken 30, suits someone who wants to start properly, build confidence and see how coaching feels. Eight sessions over thirty days is long enough to learn the basic movements, put a routine in place and notice the first changes in energy, sleep and strength. Many people begin here because it is a modest commitment with a clear shape.",
                    "Evolve 60 doubles the length. Sixteen sessions give time to progress beyond the basics: heavier or more challenging versions of the movements, more varied sessions and the chance to work on a specific goal such as balance, a stiff back or getting ready for a holiday. This is a popular choice for people who already know they enjoy the coaching and want something steadier.",
                    "Transform 90 is the longest option, with twenty-four sessions. It suits people who want to rebuild their fitness more thoroughly, who are working towards a larger goal, or who simply like having regular, dependable coaching as part of their week. The longer period also lowers the cost per session slightly, which is worth bearing in mind if you are sure you want to continue.",
                    "If a package feels like too much to begin with, the free 15-minute conversation is the place to talk it through. There is no pressure, and the right choice is often clearer once you have described what you want and heard what is realistic."
                ],
                quote: "Every figure includes travel and equipment, so the price you see is the price you pay.",
                take: "Awaken 30 (£480), Evolve 60 (£920) and Transform 90 (£1,320) work out at £55 to £60 per session, travel and kit included."
            },
            {
                h: "Sharing the cost",
                stand: "Training with a partner or friends brings the cost per person down, and often makes the habit stick.",
                points: [
                    [
                        "Partner packages",
                        "From £640 in total for 8 sessions, shared between two people."
                    ],
                    [
                        "Group of four",
                        "From £800 in total, which is £200 each."
                    ],
                    [
                        "Same coaching",
                        "Each person works at their own level with their own progressions."
                    ],
                    [
                        "Same convenience",
                        "Everything still comes to your home or a venue you choose."
                    ]
                ],
                paras: [
                    "One of the simplest ways to make personal training more affordable is to share it. Partner packages start at £640 in total for 8 sessions, which means two people each pay £320 for the same block of coaching. A small group of four starts at £800 in total, or £200 each. For people who were wondering whether private coaching was within reach, those figures often change the picture.",
                    "Sharing does not mean sharing the quality of attention. In a partner session, each person has their own exercises, their own weights and their own progressions. The coach moves between you, corrects technique and adjusts the level for each of you as the session unfolds. It is still a planned, private session in your own space, just with company.",
                    "There is also a motivational advantage that is hard to price. It is much harder to cancel when someone else is expecting you, and the encouragement of a husband, wife, friend or neighbour is often what carries people through the weeks when enthusiasm drops. Many couples say that the session becomes a fixed, enjoyable part of the week, rather than something to be fitted in.",
                    "Small groups work particularly well for friends, neighbours or family members who already see each other regularly. A group of three or four can train at one home or at a venue you choose. The programme is built to suit the whole group, with scaled versions of each exercise so that a beginner and someone more experienced can work side by side without either feeling out of place.",
                    "If you are interested in sharing, it helps to think about who you would be comfortable training with, and where you would like the sessions to take place. A short conversation will cover the practical details, including scheduling, space and the level of each person. Sharing is one of the best ways to get high-quality coaching at a lower cost per person."
                ],
                quote: "Shared sessions cost less per person and are harder to skip. That is a good combination.",
                take: "Partner packages start at £640 in total and groups of four at £800, bringing the cost per person down."
            },
            {
                h: "Is it worth it?",
                stand: "It depends on what has stopped you before, and that is something you can find out for free.",
                points: [
                    [
                        "If it was time",
                        "Training at your door removes the travel and fits into a fixed appointment."
                    ],
                    [
                        "If it was confidence",
                        "Private sessions mean no audience and no pressure to keep up."
                    ],
                    [
                        "If it was knowledge",
                        "A planned programme and coached technique replace guesswork."
                    ],
                    [
                        "If it was consistency",
                        "A fixed time with another person is much harder to cancel."
                    ]
                ],
                paras: [
                    "Whether personal training is worth the money is a very personal question, and anyone who tells you there is a single answer is selling something. The honest approach is to start with what has got in the way of exercise for you in the past, because that is what the money would actually be paying to solve.",
                    "For some people the barrier was time. Getting to a gym, changing, waiting for equipment, and getting home again turned a forty-five-minute workout into a two-hour commitment, and the routine collapsed. A session at home takes forty-five minutes, start to finish, and fits into a diary far more easily. If time was the obstacle, the saving is real and immediate.",
                    "For others it was confidence. Many people stay away from gyms not because they dislike exercise but because they feel on show, unsure what to do or worried about being judged. Training privately, with someone patient who shows you exactly what to do, removes that pressure. If that is what held you back, paying for a quiet space to learn can be the difference between starting and never starting.",
                    "A third group simply did not know what to do. They bought equipment, followed videos or joined a class, but could not tell whether they were doing the right things or doing them safely. A personal trainer replaces guesswork with a plan, and corrects small errors before they turn into aches. That alone can save months of wasted effort.",
                    "Finally, there is consistency. Most people can exercise well for a few weeks. What they struggle with is the weeks after that. A fixed appointment with another person gives the habit a backbone, and the cost is, in part, the price of showing up.",
                    "The easiest way to judge value is to test it before you spend anything. The free 15-minute call is designed for exactly that: you describe your situation, ask whatever you like and decide for yourself. If it is not right, you have lost nothing but a quarter of an hour."
                ],
                quote: "Value is not the cheapest option. It is the option that removes what has stopped you before.",
                take: "Work out what has blocked you in the past, then judge whether coaching at home removes it. The first call is free."
            }
        ]
    },
    "balance-exercises-for-older-adults": {
        standfirst: "Good balance is one of the quiet foundations of independence. These simple exercises can be done at home, with support close by, and built up gradually at a pace that suits you.",
        faq: [
            [
                "How often should I practise balance exercises?",
                "A little and often works best. A few minutes on most days is more useful than one long session, and NHS guidance for older adults includes balance work on at least two days a week."
            ],
            [
                "What if I feel unsteady during an exercise?",
                "Hold your support more firmly, shorten the time or make the movement smaller. If you feel dizzy, faint or in pain, stop, sit down and speak to your GP before continuing."
            ],
            [
                "Do I need a coach to do these?",
                "No, the exercises here can be tried on your own with a counter or chair for support. Some people prefer having a coach nearby for reassurance and to check technique."
            ]
        ],
        chapters: [
            {
                h: "Set up safely",
                stand: "A few minutes of preparation make every balance exercise safer and more confident.",
                points: [
                    [
                        "Supportive shoes",
                        "Flat, firm-soled shoes grip better than slippers or socks."
                    ],
                    [
                        "A clear floor",
                        "Move rugs with curling edges, cables and anything you could trip on."
                    ],
                    [
                        "Something steady",
                        "A kitchen counter or a heavy chair gives a reliable hand-hold."
                    ],
                    [
                        "Someone nearby",
                        "Where possible, have a person within calling distance, or tell someone you are exercising."
                    ]
                ],
                paras: [
                    "Balance exercises have a gentle reputation, and for good reason: they are about steadiness, control and calm concentration rather than effort. But because they involve deliberately challenging your balance, a little preparation is worthwhile. Setting up your space properly turns an uncertain exercise into a confident one, and it takes only a couple of minutes.",
                    "Start with your feet. Supportive, flat-soled shoes give you a stable base and a good feel for the ground. Bare feet can work well on a non-slip surface for some people, but slippery socks and loose slippers are best avoided. If you are not sure, choose the shoes you would wear for a walk around the garden.",
                    "Next, look at the floor. Roll up or move any rug with a curling edge, tidy trailing cables, and make sure there is nothing on the floor that you might step on. Good lighting helps, particularly if you are exercising in the morning or evening. A few seconds of tidying removes most of the common hazards around the home.",
                    "Choose your support carefully. A solid kitchen counter is ideal because it is the right height for resting a hand and does not move. A heavy chair with a firm back works too, provided it is placed against a wall or is heavy enough not to slide. Avoid anything with wheels, anything light, and anything you would be reluctant to lean on with some force.",
                    "It also helps to think about who knows you are exercising. If you live with someone, mention that you are about to practise. If you live alone, keep your phone within reach. These are small precautions that bring real peace of mind.",
                    "Finally, a word on health. If you have had a fall, feel dizzy or lightheaded, have a heart or neurological condition, or are unsure whether balance exercises are suitable, speak to your GP first. They can advise on what is appropriate and may suggest a physiotherapist for a more personal assessment. With that done, you are ready to begin."
                ],
                quote: "Five minutes of preparation is the difference between nervous practice and confident practice.",
                take: "Wear supportive shoes, clear the floor, use a solid support, and check with your GP if you have any concerns."
            },
            {
                h: "Standing on one leg",
                stand: "The simplest balance exercise there is, and one of the most useful.",
                points: [
                    [
                        "Stand tall",
                        "Feet hip-width apart, hand resting on the counter, eyes looking ahead."
                    ],
                    [
                        "Lift gently",
                        "Raise one foot just off the floor, no higher than feels comfortable."
                    ],
                    [
                        "Hold",
                        "Aim for up to ten seconds, breathing normally."
                    ],
                    [
                        "Swap sides",
                        "Repeat on the other leg, and do a few rounds each side."
                    ]
                ],
                paras: [
                    "Standing on one leg looks almost too simple to be worth doing, but it is a powerful exercise, because every step you take is, in effect, a moment spent on one leg. Practising it in a safe, supported way improves the small reactions in your ankles, hips and core that keep you upright when the ground is uneven or you are caught off guard.",
                    "Begin by standing beside your counter with one hand resting on it. Stand tall, with your feet about hip-width apart, shoulders relaxed and eyes looking ahead at a fixed point rather than down at your feet. Looking at something steady helps your brain make sense of the signals from your body.",
                    "Now shift your weight gently onto one leg and lift the other foot just a little way off the floor. You do not need to lift it high. A few centimetres is enough to begin with, and it is much better to lift it a small way and hold it steadily than to lift it high and wobble. Keep your standing knee soft rather than locked.",
                    "Hold the position for as long as feels comfortable, up to about ten seconds. Breathe normally, which is surprisingly easy to forget. If you feel steady, try resting only a fingertip on the counter instead of your whole hand. If you feel unsteady, keep a firmer grip, and that is perfectly all right. Everyone's balance varies from day to day.",
                    "Lower the foot, rest for a moment, and then repeat on the other side. A few rounds on each leg is plenty. Over the course of a few weeks you may notice that you can hold the position for longer, or with less support. That is a clear sign of progress, even if it feels small.",
                    "When one leg feels easy and secure, you can make the exercise slightly harder by closing the lift a little longer, holding with just a fingertip, or turning your head gently from side to side. Always make one change at a time, and only when the previous version feels comfortable. There is no race, and patience is the best strategy."
                ],
                quote: "Every step you take is a moment on one leg. Practising it makes everyday walking feel steadier.",
                take: "Hold the counter, lift one foot a little, stand tall for up to ten seconds, then swap sides."
            },
            {
                h: "Heel-to-toe walk",
                stand: "A slow, controlled walk that trains the steadiness you use on narrow paths and uneven ground.",
                points: [
                    [
                        "Stay by the counter",
                        "Walk alongside it so a hand is always within reach."
                    ],
                    [
                        "Heel to toe",
                        "Place one heel just in front of the toes of the other foot."
                    ],
                    [
                        "Slow steps",
                        "Five or six steps is plenty to begin with."
                    ],
                    [
                        "Look ahead",
                        "Fix your eyes on a point in front, not on your feet."
                    ]
                ],
                paras: [
                    "The heel-to-toe walk, sometimes called tandem walking, is a classic balance exercise used by physiotherapists and coaches because it so closely mimics real-life situations: stepping along a narrow pavement edge, walking a garden path or moving carefully through a crowded space. It narrows your base of support and asks your body to make fine adjustments with every step.",
                    "Set up beside your counter, or along a hallway wall where you can touch the wall lightly with one hand. Stand tall, with your feet together. Take a slow step forward and place your heel directly in front of the toes of your other foot, so that the two feet form a straight line, almost touching.",
                    "Pause for a moment and feel your weight settle. Then bring the back foot forward and place it, heel to toe, in front of the first. Continue for five or six steps, moving slowly and deliberately. Speed is the enemy of this exercise. The slower you move, the more your body has to work to stay steady, and the more benefit you receive.",
                    "Keep your eyes forward on something at eye level, such as a picture on the wall or the end of the counter. If you look down at your feet you will probably feel less steady, because your body relies on the horizon to judge its position. Keep your arms relaxed and let your hand skim the counter rather than gripping it, unless you need the extra support.",
                    "If the exercise feels too challenging, make the gap between your feet a little wider, so that the heel lands a short distance in front of the toes rather than touching. As you grow more confident, close the gap gradually. If it begins to feel easy, try walking with a fingertip on the counter or turning your head slowly as you step.",
                    "At the end of the line, turn carefully, using the counter for support, and walk back. Two or three passes is plenty for a session. Because the exercise is so gentle, it can be done almost every day, and many people find it becomes a calm, almost meditative part of their routine."
                ],
                quote: "The slower you walk, the harder your balance has to work. Take your time.",
                take: "Walk heel to toe beside the counter, slowly, with your eyes ahead and a hand ready."
            },
            {
                h: "Sit to stand and heel raises",
                stand: "Two everyday movements that build the leg strength balance depends on.",
                points: [
                    [
                        "Firm chair",
                        "Choose a sturdy chair that will not slide, with a seat at knee height."
                    ],
                    [
                        "Rise slowly",
                        "Lean forward a little, push through your feet and stand tall."
                    ],
                    [
                        "Sit with control",
                        "Lower yourself slowly rather than dropping into the seat."
                    ],
                    [
                        "Heel raises",
                        "Hold the counter, rise onto your toes and lower with care."
                    ]
                ],
                paras: [
                    "Balance is not only about the small muscles in your ankles. It also relies on strong legs, which is why two simple exercises, the sit to stand and the heel raise, belong in almost every balance routine. They are movements you already perform every day, so training them directly makes ordinary life feel easier.",
                    "For the sit to stand, choose a firm chair that will not slide, ideally with its back against a wall. Sit near the front edge with your feet flat on the floor, about hip-width apart. Lean slightly forward from the hips, press down through your feet and stand up tall. Use your hands on the chair arms or your thighs if you need them. That is perfectly acceptable, and reducing the help gradually is part of the progress.",
                    "The part many people skip is the way down. Instead of dropping into the seat, lower yourself slowly, as if you were being let down on a string. This is where much of the strength is built, because your muscles are working to control the movement. Aim for a slow count of three on the way down, and tap the seat lightly before standing again.",
                    "Start with five repetitions and rest. If that feels comfortable, add another few next time. If it feels too difficult, place a firm cushion on the seat to raise the height, which makes standing easier. Over weeks, you can reduce the cushion or reduce your reliance on your hands.",
                    "For heel raises, stand beside your counter holding it lightly. Rise slowly onto your toes, pause for a second at the top, and then lower your heels back to the floor with control. Keep your knees soft and your body tall. Aim for eight to ten repetitions, resting whenever you need to. Stronger calves help with walking, stairs and recovering your balance when you stumble.",
                    "These two exercises are quiet, unglamorous and enormously valuable. Practised regularly, they build the strength that sits underneath good balance and keep everyday tasks, such as getting out of an armchair or climbing a step, comfortable for longer."
                ],
                quote: "Lowering slowly is where the strength is built. Do not rush the way down.",
                take: "Practise standing from a chair and rising onto your toes, slowly and with control, using support when you need it."
            },
            {
                h: "Build gradually",
                stand: "A little, often, and only as much as feels steady, is how balance improves.",
                points: [
                    [
                        "Little and often",
                        "Short sessions on most days beat one long session a week."
                    ],
                    [
                        "One change at a time",
                        "Reduce support, lengthen a hold or add a movement, but never all at once."
                    ],
                    [
                        "Listen to your body",
                        "Stop if you feel pain, dizziness or unwell."
                    ],
                    [
                        "Keep a note",
                        "Jot down what you managed, so you can see progress."
                    ]
                ],
                paras: [
                    "The most important principle in balance training is to build up gradually. Balance is a skill, and like any skill it improves with regular, patient practice rather than with heroic effort. Five or ten minutes on most days will do far more for you than a long session once a week that leaves you tired and discouraged.",
                    "Plan a simple routine you can repeat. For example, you might do the one-leg stand for a few rounds on each side, the heel-to-toe walk for two or three passes, five sit to stands and eight heel raises. That takes about ten minutes and covers the main skills. Doing it at a regular time of day, perhaps while the kettle boils, helps it become a habit.",
                    "When you want to progress, change one thing at a time. You might use a fingertip instead of a full hand on the counter, hold the one-leg stand for a few more seconds, or add one extra sit to stand. If the new version feels unsteady, go back to the previous one for a week. There is no penalty for repeating what works, and no reward for rushing.",
                    "Listen carefully to your body. Mild effort and some wobbling are normal and are, in fact, the way balance improves. But sharp pain, dizziness, chest discomfort or feeling faint are signals to stop, sit down and rest. If they persist, speak to your GP. It is always better to be cautious than to push through something that does not feel right.",
                    "Keeping a simple record can be surprisingly motivating. A line in a notebook or on a calendar saying what you managed gives you evidence of progress on the days when it feels as if nothing is changing. Many people are pleasantly surprised after a month to see how much further they have come.",
                    "If you would like guidance, a coach can watch your technique, choose the right level and progress you safely. Some people find that a few sessions are enough to give them the confidence to continue alone, while others prefer regular coaching. Either way, the aim is the same: to keep you steady, capable and independent for as long as possible."
                ],
                quote: "Balance rewards patience. Small, regular practice beats any single heroic effort.",
                take: "Practise a little most days, change one thing at a time, and stop if something does not feel right."
            }
        ]
    },
    "best-exercise-for-over-60s": {
        standfirst: "There is no single best exercise, but there is a best mix. A blend of regular movement, strength work and balance practice will serve most people far better than any one activity on its own.",
        faq: [
            [
                "How much exercise do over-60s need?",
                "NHS guidance for adults over 65 suggests around 150 minutes of moderate activity each week, plus strength, balance and flexibility work on at least two days. Many people aged 60 and over find the same targets a useful guide."
            ],
            [
                "Is walking enough?",
                "Walking is excellent for the heart and mood, but it does not build strength or balance on its own. Adding simple strength and balance exercises covers the gaps."
            ],
            [
                "Should I see my doctor before starting?",
                "If you have not exercised for a while, or have a health condition, speak to your GP first. Most people can begin gently and build up from there."
            ]
        ],
        chapters: [
            {
                h: "Keep moving",
                stand: "Regular, moderate activity is the base on which everything else is built.",
                points: [
                    [
                        "Walking",
                        "The easiest place to start, and available almost anywhere."
                    ],
                    [
                        "Cycling",
                        "Gentle on the joints, and a good way to cover ground."
                    ],
                    [
                        "Dancing",
                        "Social, enjoyable and good for coordination."
                    ],
                    [
                        "Gardening",
                        "Digging, carrying and bending all count towards your weekly total."
                    ]
                ],
                paras: [
                    "If you could only pick one habit to protect your health as you get older, regular moderate activity would be a strong candidate. It looks after your heart, supports your mood, helps manage weight and blood pressure, and keeps you moving freely. And the good news is that it does not need to look like exercise in the traditional sense.",
                    "Moderate effort has a simple test. You should be able to talk comfortably, but not sing. If you are puffing so much that conversation is difficult, you are working hard. If you could belt out a song, you are probably going easily. Somewhere in between, a gentle glow and slightly quicker breathing, is the zone to aim for on most days.",
                    "Brisk walking is the most accessible option. It needs no equipment, no booking and no particular skill. A half-hour walk on five days a week gets you close to the standard guideline of 150 minutes. If half an hour feels like a lot, split it into three ten-minute walks. The body does not mind how you divide it, and shorter bouts are easier to fit into a day.",
                    "Cycling, swimming and dancing all offer fine alternatives, particularly if you have sore knees or hips, because they are gentler on the joints. Dancing in particular adds the benefits of coordination and social contact, which matter a great deal for wellbeing. Gardening, too, counts. Digging, raking, carrying pots and mowing are real physical work, and many keen gardeners are fitter than they realise.",
                    "The key is to choose something that you enjoy enough to repeat. Pleasure is not a luxury here. It is the reason people keep going. If you love walking with a friend, make it a weekly appointment. If you like music, try a class. If you prefer the quiet of a morning stroll, protect that time. The best activity is the one that actually happens.",
                    "If you have not been active for some time, start well below what you think you can do and build gradually. A few short walks a week, adding a few minutes at a time, is a perfectly sensible beginning. And if you have any health concerns, a quick conversation with your GP will give you confidence."
                ],
                quote: "Moderate means you can talk but not sing. That is the effort to aim for on most days.",
                take: "Aim for about 150 minutes of moderate activity a week, in whatever form you enjoy and will keep doing."
            },
            {
                h: "Get stronger",
                stand: "Strength is what lets you keep doing ordinary things without thinking about them.",
                points: [
                    [
                        "Sit to stands",
                        "Build the thigh strength used to get out of chairs and cars."
                    ],
                    [
                        "Resistance bands",
                        "Gentle, adjustable tension for arms, back and legs."
                    ],
                    [
                        "Carrying",
                        "Shopping bags, watering cans and grandchildren all count."
                    ],
                    [
                        "Light weights",
                        "Dumbbells or kettlebells, used with good technique."
                    ]
                ],
                paras: [
                    "Strength is often the missing ingredient in the exercise routines of people over sixty. Many are happy to walk, swim or garden, but fewer think about deliberately working their muscles against resistance. Yet muscle strength is what lets you climb stairs, lift a suitcase, stand up from the floor or carry the shopping, and it declines gradually unless it is given a reason to stay.",
                    "The encouraging truth is that muscles respond to training at any age. Studies of people in their seventies, eighties and beyond show that regular strengthening exercise can produce real gains in strength and function. It is never too late to begin, and the gains tend to show up in practical ways: easier stairs, steadier legs, fewer struggles with heavy objects.",
                    "Strength training does not require a gym. The sit to stand is one of the best exercises there is: you simply stand up from a firm chair and sit down slowly, repeating a handful of times. Add a resistance band for rowing and pressing movements, a pair of light dumbbells for arms and shoulders, and you have the basis of a full routine that fits in a single cupboard.",
                    "Carrying is another underrated exercise. Walking with a weight in each hand, perhaps shopping bags or a pair of kettlebells, trains your grip, shoulders and trunk while you walk. Many everyday tasks are actually strength exercises in disguise, and noticing them can make you feel more capable and more motivated.",
                    "Technique matters more than weight. A lighter load, lifted slowly and with good control, is much better than a heavy load lifted badly. Aim for movements that feel challenging by the last few repetitions but never painful or unsteady. If you are not sure what correct form looks like, a few sessions with a coach can help you learn safely and avoid bad habits.",
                    "Guidance for older adults suggests strengthening exercise on at least two days a week, working the main muscle groups of the legs, hips, back, chest, shoulders and arms. Two short sessions of twenty to thirty minutes are plenty to start with, and you will probably feel the difference within a few weeks."
                ],
                quote: "Muscles respond to training at any age. It is never too late to begin.",
                take: "Strengthen your main muscle groups on at least two days a week, starting with simple movements and light resistance."
            },
            {
                h: "Practise balance",
                stand: "Steadiness is a skill, and a few minutes of practice a few times a week keeps it sharp.",
                points: [
                    [
                        "One-leg stands",
                        "Near a counter, for a few seconds at a time."
                    ],
                    [
                        "Heel-to-toe walking",
                        "Slow and controlled, with support close by."
                    ],
                    [
                        "Tai chi or yoga",
                        "Classes that combine balance, mobility and calm."
                    ],
                    [
                        "Strength work",
                        "Strong legs give your balance a firm foundation."
                    ]
                ],
                paras: [
                    "Balance rarely gets attention until it fails, which is a pity, because it can be trained and because a fall can have consequences far beyond the moment. Practising balance a few times a week is one of the most practical things you can do to stay independent, and most of the exercises take only a few minutes.",
                    "A good starting point is to stand beside a sturdy surface, such as a kitchen counter, and practise standing on one leg for a few seconds at a time. Add a heel-to-toe walk along the counter, taking slow, careful steps. Both exercises ask your body to adjust constantly, and that ongoing adjustment is exactly the skill you are building.",
                    "Classes can also be an excellent route. Tai chi, with its slow, flowing movements, has a good reputation for improving balance and is available in many village halls and community centres. Gentle yoga and Pilates classes offer similar benefits, along with flexibility and body awareness. Many people enjoy the social side as much as the exercise.",
                    "Strength and balance go hand in hand. Strong thighs, hips and ankles give you the power to catch yourself if you trip, while good balance helps you avoid stumbling in the first place. This is why guidance usually recommends both together, and why combining them in a single routine makes good sense.",
                    "Keep your practice safe. Always have something firm within reach, wear supportive shoes and clear the floor of hazards. Progress only when the current version feels steady. If you are dizzy, have had falls or have a condition affecting your balance, talk to your GP or a physiotherapist before starting.",
                    "Balance improvements are often gradual and easy to miss. You might simply find that you are less wary on a wet pavement, or that you put your socks on standing up without thinking. Those small, quiet gains are the point of the exercise, and they add up to greater confidence in daily life."
                ],
                quote: "Strong legs give balance a foundation. Practise the two together.",
                take: "Spend a few minutes, two or three times a week, on supported one-leg stands and slow heel-to-toe walking."
            },
            {
                h: "Choose what you'll keep doing",
                stand: "The best plan is the one you will still be following in six months.",
                points: [
                    [
                        "Start smaller",
                        "Begin below what you think you can do, then build."
                    ],
                    [
                        "Fix a time",
                        "Habits stick to appointments, not intentions."
                    ],
                    [
                        "Add company",
                        "A friend, a class or a coach makes it harder to skip."
                    ],
                    [
                        "Check with your GP",
                        "Especially if you have not exercised for some time."
                    ]
                ],
                paras: [
                    "It is tempting to look for the perfect programme: the ideal mix of exercises, sets and days, optimised in every detail. But the most useful plan is rarely the cleverest one. It is the one you are able and willing to repeat week after week, because the benefits of exercise come from consistency far more than from precision.",
                    "Start by choosing something you do not dread. If you detest swimming, do not build your week around it. If you love being outdoors, put walking at the centre of your plan. Then add the other elements, strength and balance, in the smallest form that you will actually do. Two ten-minute sessions at home are better than a perfect routine that you never begin.",
                    "Begin below what you think you can manage. Many people overdo the first week, feel sore and discouraged, and stop. A gentler start leaves you feeling good, wanting to come back, and with room to grow. You can always add a little more next week, but you cannot undo a week spent recovering from doing too much.",
                    "Attach exercise to something fixed. A set time, a regular friend, a class that meets on Tuesdays, or an appointment with a coach turns an intention into a commitment. Behaviour change research consistently shows that vague plans fail more often than specific ones, and that other people make an enormous difference.",
                    "Think about enjoyment too. Exercise that makes you laugh, or that leaves you feeling accomplished or calm, will always be easier to continue. If a particular activity leaves you feeling miserable, it is perfectly sensible to change it. Variety is not a sign of failure.",
                    "Finally, if you have not exercised for some time, or have a medical condition, speak to your GP before you begin. They can advise on anything to avoid and may be pleased to hear you are planning to become more active. With their blessing, you can start with confidence and enjoy the many benefits that regular exercise brings."
                ],
                quote: "The exercise you enjoy and repeat matters more than the perfect plan you abandon.",
                take: "Start gently, pick things you enjoy, attach them to a fixed time, and check with your GP if in doubt."
            }
        ]
    }
};
}),"[project]/src/lib/articleLongB.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


// Long-form chapters, part B.
__turbopack_context__.s([
    "longB",
    ()=>longB
]);
const longB = {
    "fitness-after-50": {
        standfirst: "Muscle, balance and independence are not things we are born with forever. They are things we keep by using them, and the rewards of strength training grow more valuable with every decade.",
        faq: [
            [
                "Is it too late to start strength training?",
                "No. Research consistently shows that people respond to strength training well into their seventies, eighties and beyond. Starting later simply means starting gently and building steadily."
            ],
            [
                "Will lifting weights make me bulky?",
                "Very unlikely. Sensible strength training for health builds firm, capable muscle and supports your joints, without the large size associated with specialist bodybuilding programmes."
            ],
            [
                "How often should I train?",
                "UK guidance recommends muscle-strengthening activity on at least two days a week. Two short, well-planned sessions are a solid starting point for most people."
            ]
        ],
        chapters: [
            {
                h: "What changes",
                stand: "From midlife, strength fades slowly unless something asks it to stay.",
                points: [
                    [
                        "Muscle mass",
                        "Tends to reduce gradually from around middle age without regular challenge."
                    ],
                    [
                        "Strength and power",
                        "Power, the ability to move quickly, often declines faster than raw strength."
                    ],
                    [
                        "Balance",
                        "Reactions slow slightly, making steadiness worth practising."
                    ],
                    [
                        "Bone",
                        "Weight-bearing and resistance work help to keep bones strong."
                    ]
                ],
                paras: [
                    "Most people do not wake up one morning and find they have become weaker. The change is gradual, almost invisible, and it tends to reveal itself in small, slightly irritating ways. A low sofa becomes harder to rise from. A flight of stairs feels longer than it used to. A bag of shopping seems heavier. You put it down to getting older and carry on, without realising that much of it can be changed.",
                    "From around middle age, muscle mass and strength tend to decline slowly if nothing challenges them. The process is sometimes called sarcopenia when it becomes marked, but even in its milder form it affects how we move and how we feel. Muscles are not only about movement. They help regulate blood sugar, support our joints, protect our bones and play a part in our metabolism.",
                    "Power, the ability to produce force quickly, tends to decline even faster than raw strength. Power is what lets you catch yourself when you stumble, step quickly off a kerb or get up from the floor in one smooth motion. Because it fades earlier and matters so much for staying safe, it deserves a place in a thoughtful programme, usually through light, quick, well-controlled movements.",
                    "Balance changes too. Our reaction times slow a little, the sensors in our feet and ankles become slightly less precise and our vision and inner ear contribute differently than they once did. None of this is dramatic, but together it means that a trip that would once have been a stumble can become a fall. Fortunately, balance responds well to practice.",
                    "Bones also play a part. Bone is living tissue that responds to the loads placed upon it. Weight-bearing exercise and resistance training send signals to bone to stay strong, which matters particularly after menopause in women and with advancing age in everyone. Walking helps, and adding strength work helps more.",
                    "The important thing to take from all this is not worry, but opportunity. Almost every one of these changes is influenced by how we live, and training can slow, halt or even reverse a good deal of them. You do not need to accept the slow slide as inevitable."
                ],
                quote: "These changes are common, but they are not fixed. Use it, and you keep much more of it.",
                take: "Muscle, power, balance and bone all tend to fade gently with age, and all of them respond to being challenged."
            },
            {
                h: "What helps",
                stand: "The body keeps responding to training well into later life, and the guidance is clear.",
                points: [
                    [
                        "Two days a week",
                        "Muscle-strengthening activity on at least two days is the UK recommendation for adults."
                    ],
                    [
                        "Aerobic activity too",
                        "Regular moderate activity sits alongside strength work."
                    ],
                    [
                        "Balance for older adults",
                        "Balance exercises are added from around 65, and earlier if wanted."
                    ],
                    [
                        "Progress gradually",
                        "Small, steady increases are safer and more sustainable."
                    ]
                ],
                paras: [
                    "The most encouraging finding in research on ageing and exercise is how willing the body is to respond. Studies involving people in their seventies, eighties and even nineties have shown meaningful gains in strength after a few months of resistance training. Muscles adapt, nerves learn to recruit them better and function improves in ways people notice in daily life.",
                    "UK Chief Medical Officers' guidance advises adults to do muscle-strengthening activity on at least two days a week, alongside regular aerobic activity such as brisk walking, cycling or swimming. For older adults, balance and flexibility work is added to that. It is a straightforward framework, and it is a good one to build around.",
                    "What does muscle-strengthening activity actually look like? Anything that makes your muscles work harder than usual counts. Lifting weights is the classic example, but resistance bands, bodyweight exercises such as squats and push-ups against a wall, carrying heavy bags, and even some forms of yoga all qualify. The point is that the muscles feel the effort, particularly in the last few repetitions.",
                    "Variety helps. Training your legs, hips, back, chest, shoulders and arms ensures that no area is left behind, and combining pushing, pulling, squatting and hinging movements covers the main patterns your body uses each day. A well-designed programme need not be long. Two sessions of thirty to forty minutes can cover everything.",
                    "Recovery matters as much as effort. Muscles strengthen in the rest between sessions, so leaving a day or two between strength days is sensible, particularly in the early weeks. Sleep, protein-rich food and good hydration all support the process. If you feel unusually tired or sore, it is fine to ease off.",
                    "Finally, keep progress gradual. Add a little weight, a few more repetitions or a slightly more challenging version of an exercise every week or two, rather than making large jumps. The aim is to keep improving steadily and safely for many years, not to produce dramatic results this month."
                ],
                quote: "The body keeps listening. Give it something to respond to, twice a week.",
                take: "Aim for muscle-strengthening on at least two days a week, alongside regular moderate activity and balance practice."
            },
            {
                h: "How to start",
                stand: "Begin with movements you already use, learn them well and add a little at a time.",
                points: [
                    [
                        "Sit and stand",
                        "Squats from a chair build the legs and hips."
                    ],
                    [
                        "Push",
                        "Wall or kitchen-counter push-ups strengthen chest and arms."
                    ],
                    [
                        "Pull",
                        "Band rows develop the back and improve posture."
                    ],
                    [
                        "Carry",
                        "Walking with a weight trains grip, trunk and balance."
                    ]
                ],
                paras: [
                    "Starting strength training can feel daunting, particularly if you have never done it before or have not exercised for a long time. The way through is to keep things simple. You do not need complicated machines or an elaborate programme. A handful of basic movements, learned carefully, will take you a very long way.",
                    "Begin with movements that mirror everyday life. Standing up from a chair and sitting down again, which is really a squat, builds the strength you use every time you get out of a car or off the sofa. Pushing against a wall or the edge of a kitchen counter trains the muscles of the chest, shoulders and arms. Rowing with a resistance band works the back and encourages good posture.",
                    "Carrying is the fourth foundation. Walking with a weight in each hand, shopping bags or a pair of light kettlebells, challenges your grip, shoulders and core. It also happens to be one of the most practical skills you can build, because carrying things is something most of us do daily without thinking.",
                    "Use light resistance at first, even lighter than you think you need. The first few weeks are for learning the movements, finding the right range and building the confidence to move well. A weight that feels easy now will not stay easy for long, because your body adapts quickly. Resist the urge to rush.",
                    "Aim for around eight to twelve repetitions of each exercise, with a short rest between sets. The final few should feel challenging but never painful or shaky. If your form begins to slip, stop, rest or reduce the load. Quality is everything.",
                    "If you have a health condition, joint problems or concerns about your heart or blood pressure, check with your GP first. And if you would like someone to show you the movements and watch your technique, a few sessions with an experienced coach can provide a safe, confident foundation that you can carry forward for years."
                ],
                quote: "Start with movements you already use. Learn them well, then add a little at a time.",
                take: "Begin with sitting and standing, pushing, pulling and carrying, using light resistance and good technique."
            },
            {
                h: "The real goal",
                stand: "It is not about looking like anyone else. It is about keeping your choices.",
                points: [
                    [
                        "The walk you enjoy",
                        "Hills, beaches and footpaths stay open to you."
                    ],
                    [
                        "The garden you look after",
                        "Digging, lifting and kneeling remain comfortable."
                    ],
                    [
                        "The holiday you want to take",
                        "Cobbled streets, steps and luggage hold no fear."
                    ],
                    [
                        "Playing with grandchildren",
                        "Getting down to the floor, and back up again."
                    ]
                ],
                paras: [
                    "It is easy to get caught up in the goals that fitness advertising holds out: a certain weight, a certain shape, a certain number on a scale. For many people over fifty these goals feel remote, irrelevant or even discouraging. They are also not what keeps most of us exercising over the long term. What keeps us going is something much more personal.",
                    "The real goal of strength training in later life is to preserve your independence and your choices. It is the ability to walk the coastal path you love without worrying about the hills. It is looking after the garden without paying for it with a sore back for days afterwards. It is lifting a suitcase into the boot, climbing the steps on a city break and getting down on the floor to play with a grandchild, then getting up again without a fuss.",
                    "These things sound modest, but they are the substance of a full life, and they depend on strength, mobility and balance far more than most people realise. When those capacities fade, our world quietly narrows. We say no to the trip, the walk, the invitation, not because we do not want to go but because we do not feel sure we can manage.",
                    "Strength training pushes in the opposite direction. Each session is a small deposit in the account that you will draw on for years. Each improvement in leg strength widens the range of things that feel easy. And the confidence that comes with feeling capable spreads into other areas of life, too.",
                    "That is why a good coach asks about your life before choosing an exercise. What do you want to be able to do in a year? What would you hate to give up? Which activities make you happy? The answers shape the programme, and they give every session a purpose beyond the gym or the living room.",
                    "So if you are wondering whether strength training is for you, ask yourself a different question. Not whether you want to look a certain way, but whether you want to keep doing the things you love, for as long as you can. If the answer is yes, then you already have everything you need to begin."
                ],
                quote: "The purpose of getting stronger is keeping the life you want, for as long as possible.",
                take: "Train for the walks, the garden, the holidays and the grandchildren. Strength keeps those choices open."
            }
        ]
    },
    "no-gym-membership-needed": {
        standfirst: "Gym or home? The honest answer depends on cost, time, confidence and what has worked for you before. Here is a fair comparison, so you can choose with your eyes open.",
        faq: [
            [
                "Is a personal trainer at home more expensive than a gym?",
                "Per month, a gym membership is usually cheaper. A trainer who comes to you costs more because it is one-to-one, planned for you and includes equipment and travel. The comparison is about what you receive, not only what you pay."
            ],
            [
                "Can I do both?",
                "Yes. Some people use a gym for cardio and machines and have coached sessions at home for technique and accountability."
            ],
            [
                "What if I do not have much space at home?",
                "A space about the size of a large rug is enough for most sessions. We can also train in a garden or garage."
            ]
        ],
        chapters: [
            {
                h: "Cost",
                stand: "A membership is the cheaper monthly option. Coaching costs more because it gives you more.",
                points: [
                    [
                        "Gym membership",
                        "Lower monthly cost, plus joining fees and travel."
                    ],
                    [
                        "Coaching at home",
                        "Higher cost, with planning, equipment and travel included."
                    ],
                    [
                        "Hidden gym costs",
                        "Fuel, parking, classes and sessions you never use."
                    ],
                    [
                        "Value per use",
                        "Divide the cost by the sessions you actually complete."
                    ]
                ],
                paras: [
                    "Let us begin with the question most people ask first: which is cheaper? In straightforward monthly terms, a gym membership almost always wins. For the price of a few cups of coffee a week, you get access to a building full of equipment, and some memberships include classes, a pool or a sauna as well. That is excellent value, if you use it.",
                    "Coaching at home costs more, and it is fair to be clear about why. You are paying for one-to-one attention from an experienced coach, a programme planned around you, all the equipment brought to your door and the coach's travel time. Those are not small things, and they are the reason that a session with a personal trainer is priced differently from a gym visit.",
                    "To compare fairly, it helps to look beyond the headline price. Add the joining fee that some gyms charge, the fuel or bus fare to get there, the parking, and the cost of any classes or extras that are not included. Then ask how often you actually go. A membership of thirty pounds a month, used twice, costs fifteen pounds a visit. The same membership, used twelve times, costs two and a half.",
                    "That brings us to the crucial factor, which is use. The cheapest membership in the world is expensive if it sits unused, and many people have first-hand experience of paying month after month for a gym they rarely visit. Coaching with a fixed appointment tends to be used, because someone is expecting you, and so the cost per session you actually complete is often closer than the sticker price suggests.",
                    "Value also includes what you learn. A good coach teaches you to move well, helps you avoid injuries and builds a programme that works. Those benefits last long after the sessions end, and they can save you money on physiotherapy, wasted equipment and abandoned plans down the line.",
                    "In short, if budget is your main concern and you are confident training alone, a gym membership is hard to beat. If you have struggled to be consistent or do not know where to begin, paying more for coaching can be the more economical choice in the end."
                ],
                quote: "The cheapest membership is the one you use. Divide the cost by the visits you actually make.",
                take: "A gym is cheaper per month. Coaching costs more but includes planning, equipment, travel and accountability."
            },
            {
                h: "Time",
                stand: "A forty-five-minute session should take forty-five minutes.",
                points: [
                    [
                        "Travel",
                        "To and from the gym, and parking when you arrive."
                    ],
                    [
                        "Changing",
                        "Getting ready before and showered after."
                    ],
                    [
                        "Waiting",
                        "For machines or free weights at busy times."
                    ],
                    [
                        "At home",
                        "The session starts and ends at your door."
                    ]
                ],
                paras: [
                    "Time is the quiet cost of exercise, and for many people it is the real reason they stop. A workout that lasts forty-five minutes on paper often takes closer to two hours once you add the journey, the car park, the changing room, the wait for a machine, the shower and the drive home. That is a lot to ask in an already full day.",
                    "Think about how a typical gym visit unfolds. You leave the house ten or fifteen minutes before the session, find somewhere to park, walk in, change and warm up. If it is a busy evening you may wait for a bench or rack. Then comes the workout itself, followed by stretching, showering and getting dressed again. The exercise might be a third of the total time.",
                    "At home, the picture is simpler. The coach arrives at the agreed time with everything set up within minutes. You train for forty-five minutes. The kit is packed away and your day carries on. There is no commute at either end, no changing room and no queue. That time stays yours, to spend on a longer walk, a call with family or simply rest.",
                    "For people with busy lives, caring responsibilities or unpredictable schedules, this difference can be decisive. It is much easier to commit to something that takes forty-five minutes than to something that takes two hours, and commitment is the foundation of progress. Many clients say that the time saved is just as valuable as the coaching itself.",
                    "There is also the matter of flexibility. A gym is open during set hours, and the best times are the busiest. A coach can often schedule sessions in the quieter parts of the day, mid-morning or early afternoon, which suits people who are retired, work from home or have flexible hours.",
                    "If you love the social side of a gym, the journey may be part of the pleasure. But if time is what has stopped you in the past, training at home removes the barrier more completely than any other option."
                ],
                quote: "At home, a forty-five-minute session takes forty-five minutes. That changes whether people keep going.",
                take: "Travel, changing and waiting can triple the time a gym workout takes. At home, it starts and ends at your door."
            },
            {
                h: "Confidence and privacy",
                stand: "Some people enjoy a busy gym. Others never go because of it.",
                points: [
                    [
                        "Feeling watched",
                        "A common reason people never start or stop early."
                    ],
                    [
                        "Not knowing what to do",
                        "Machines and free weights can be intimidating without guidance."
                    ],
                    [
                        "Privacy at home",
                        "No audience, no queues, no comparisons."
                    ],
                    [
                        "Someone to show you",
                        "A coach explains every movement and watches your form."
                    ]
                ],
                paras: [
                    "It is not talked about as often as it should be, but self-consciousness is one of the main reasons people avoid gyms. The bright lights, the mirrors, the people who seem to know exactly what they are doing, the equipment that looks like it belongs in a science fiction film. For someone who is out of practice, nervous about their body or unsure how to begin, it can be a deeply uncomfortable place.",
                    "For many people this feeling is stronger as they get older. Some worry that they will be the oldest person in the room, or that they will be judged for how they look or how much they can lift. Others simply have no idea how to use the equipment and are afraid of making a mistake in front of strangers. These are completely understandable feelings, and they are very common.",
                    "Training at home turns all of this around. There is nobody watching, nobody to compare yourself with and nobody waiting for the bench. You are in your own space, wearing what you like, working at a pace that suits you. If you need to stop, ask a question or try something again, you can do it without a flicker of embarrassment.",
                    "A coach adds another layer of reassurance. Instead of guessing, you are shown exactly what to do. Every exercise is explained, demonstrated and adjusted to suit your body. Technique is corrected in the moment, before small errors become bad habits. That guidance is a large part of why people who felt uncertain at first quickly gain confidence.",
                    "Of course, not everyone feels this way. Many people thrive on the energy of a busy gym, enjoy the classes and like being around others who are working hard. If that is you, a gym can be a wonderful environment. The point is to be honest with yourself about which atmosphere helps you to keep going.",
                    "If you have tried a gym and found yourself avoiding it, that does not mean you are lazy or unmotivated. It may simply mean the setting did not suit you. A different setting may change everything."
                ],
                quote: "If a busy gym has put you off before, that says something about the setting, not about you.",
                take: "At home there is nobody watching, and someone showing you exactly what to do. That suits many people better."
            },
            {
                h: "Which suits you?",
                stand: "There is no single right answer, only the one that fits your life.",
                points: [
                    [
                        "Choose a gym if",
                        "You train regularly, know what you are doing and enjoy the atmosphere."
                    ],
                    [
                        "Choose coaching if",
                        "You keep stopping, want better technique or prefer privacy."
                    ],
                    [
                        "Mix both",
                        "Coaching to learn, a gym for variety and cardio."
                    ],
                    [
                        "Try before you decide",
                        "A free conversation costs nothing."
                    ]
                ],
                paras: [
                    "Having looked at cost, time and confidence, we can now return to the question in the title. The honest answer is that it depends on you, and either choice can work well. The skill is in matching the option to your circumstances, your personality and the obstacles that have got in your way before.",
                    "A gym may be all you need if you already train regularly, know your way around the equipment and enjoy the environment. If you are self-motivated, comfortable alone and keen to keep costs low, a membership offers enormous variety for a modest monthly fee. Many people use gyms happily for decades without any coaching at all.",
                    "Coaching is worth considering if your history has been one of starting and stopping. If you have joined gyms and stopped going within weeks, a fixed appointment and a personal commitment can change the pattern entirely. It is also worth considering if you want to learn good technique, if you have joint problems or past injuries, or if the idea of a gym fills you with dread.",
                    "Some people find the best answer is a mixture. They have a block of sessions with a coach to learn the movements, build confidence and establish a routine, and then use a gym for variety, cardio or classes. Others do the reverse, keeping a membership and adding occasional coached sessions to check their technique and refresh their programme.",
                    "If you are unsure, the most useful thing you can do is to try. A gym will often offer a free day pass, and a coach will usually offer a free conversation. Spending an hour or so exploring each, and noticing how you feel, will tell you more than any comparison article.",
                    "Whichever you choose, the key is to start and to keep going. The best option is the one that you will actually use. If you would like to talk through the choices, a free 15-minute conversation is an easy way to begin, with no obligation."
                ],
                quote: "The best choice is simply the one you will still be using in six months.",
                take: "Choose a gym if you are confident and consistent, coaching if you want guidance and accountability, or combine the two."
            }
        ]
    },
    "how-to-choose-a-personal-trainer": {
        standfirst: "A good personal trainer can change how you feel about exercise. A poor fit can put you off for years. These are the questions worth asking before you book anyone.",
        faq: [
            [
                "How do I know if a trainer is qualified?",
                "Ask to see their current qualifications, insurance and first aid certificate. A professional will be happy to show you, and Nick holds a YMCA Level 3 personal training qualification."
            ],
            [
                "Should I meet a trainer before committing?",
                "Yes. A short, free conversation lets you judge how they listen, how they explain things and whether you feel comfortable."
            ],
            [
                "What if it is not working out?",
                "A good trainer will want to know. Before you start, make sure you understand how to pause or stop, with no pressure and no penalty."
            ]
        ],
        chapters: [
            {
                h: "Who do they usually coach?",
                stand: "A trainer's usual clients shape how they think, plan and talk to you.",
                points: [
                    [
                        "Ask about their clients",
                        "Ages, goals and starting points."
                    ],
                    [
                        "Look for relevant experience",
                        "Someone used to your situation."
                    ],
                    [
                        "Listen to the language",
                        "Do they talk to you, or at you?"
                    ],
                    [
                        "Ask for examples",
                        "How they have helped people like you."
                    ]
                ],
                paras: [
                    "If you remember only one question from this article, make it this one: who do you usually work with? It sounds simple, but the answer tells you more about a trainer than a long list of certificates. Every coach develops a specialism, whether they intend to or not, and the people they coach most often shape the way they plan sessions, choose exercises and talk about progress.",
                    "A trainer who mostly prepares twenty-five-year-olds for physique competitions has built their experience around high-volume training, strict diets and aesthetic goals. That can be excellent for the right person, but it may not suit a fifty-five-year-old who wants to move well, protect their knees and feel confident on a hill walk. The skills are different, and so is the mindset.",
                    "Equally, a coach who has spent years with older adults, people returning after illness or injury and clients who have never trained before will have a very different feel. They tend to think carefully about joints, balance and recovery. They are patient with beginners, and they understand how nerves and past experiences affect motivation.",
                    "When you speak to a trainer, ask about the kinds of people they enjoy working with and what they find most rewarding. Listen to how they answer. Do they describe real people with real goals, or speak in generalities? Do they mention people like you? Are they interested in your story, or in showing off theirs?",
                    "It is also worth noticing the language they use. A good coach talks with you, not at you. They ask questions, listen to the answers and explain things in plain English. If you feel talked down to, rushed or confused during a first conversation, that is useful information, and you can safely move on.",
                    "Finally, ask for examples. A confident, experienced coach will be able to describe how they helped someone in a situation similar to yours, without breaking confidences. Those stories tell you a great deal about their approach and whether it suits you."
                ],
                quote: "The right trainer is not the most impressive one. It is the one experienced with people like you.",
                take: "Ask who they usually coach, and choose someone whose experience matches your age, goals and starting point."
            },
            {
                h: "How do they adapt?",
                stand: "No plan survives real life untouched. The question is what happens next.",
                points: [
                    [
                        "Sleep and stress",
                        "Good coaching responds to how you feel on the day."
                    ],
                    [
                        "Joints and history",
                        "Exercises are chosen and changed to suit your body."
                    ],
                    [
                        "When something hurts",
                        "There should be a clear, sensible plan."
                    ],
                    [
                        "When a week goes wrong",
                        "Progress should bend, not break."
                    ]
                ],
                paras: [
                    "On paper, a training programme looks neat and tidy. In real life, you may sleep badly, have a stressful week at work, feel a twinge in your knee or catch a cold. The quality of a coach is often revealed not by the plan they write, but by how they respond when the plan meets reality.",
                    "Ask directly: what happens if something hurts during a session? A good answer involves stopping, working out what is going on, choosing a different exercise and, if needed, suggesting you speak to your GP or a physiotherapist. A poor answer involves telling you to push through it. The difference could be the difference between a minor niggle and a lasting injury.",
                    "Ask also how sessions change from week to week. A good coach checks in at the start of each session: how did you sleep, how is your back, how are you feeling? They adjust the intensity, volume and exercises to suit your answer. A session on a day when you are exhausted should look different from one when you feel great, and a skilled coach knows how to make both worthwhile.",
                    "Adaptation extends beyond single sessions. Life brings holidays, family events, illness and changes in routine. A coach who can rework your programme to fit these interruptions, without making you feel guilty, is far more useful than one who demands perfection. The aim is for progress to bend, not break.",
                    "Pay attention, too, to how a coach talks about progress. Do they celebrate small wins, such as an easier staircase or a better night's sleep? Or do they focus only on numbers, such as weight lifted or pounds lost? Both have a place, but a rounded view of progress is a sign of someone thinking about your whole life.",
                    "Finally, ask how they decide what to teach you. A coach who builds a programme around your history, your joints and your preferences will adapt naturally. One who hands out a standard template will struggle the moment you step outside it."
                ],
                quote: "A plan is only as good as the way it bends when life does.",
                take: "Ask what happens when something hurts or a week goes wrong. Good coaches adapt calmly, without pressure."
            },
            {
                h: "Are they qualified and insured?",
                stand: "Basic professionalism is easy to check, and a good trainer will welcome the question.",
                points: [
                    [
                        "Qualification",
                        "A recognised personal training qualification, such as a Level 3."
                    ],
                    [
                        "Insurance",
                        "Public liability and professional indemnity cover."
                    ],
                    [
                        "First aid",
                        "A current first aid certificate."
                    ],
                    [
                        "Experience",
                        "Years of practice, and who they have worked with."
                    ]
                ],
                paras: [
                    "The fitness industry is largely unregulated, which means that almost anyone can call themselves a personal trainer. That is why it is worth checking a few basics before you hand over any money. The good news is that the checks are straightforward, and a professional will not be offended by them. In fact, they will usually be pleased that you asked.",
                    "Start with qualifications. In the UK, the standard entry-level qualification for personal training is a Level 3 diploma, awarded by recognised bodies. Ask what qualifications the trainer holds, who awarded them and when. Nick Kelly is a YMCA Level 3 qualified personal trainer. Additional courses, such as working with older adults or exercise referral, are a bonus, particularly if they are relevant to you.",
                    "Next, ask about insurance. A trainer working with clients should hold public liability insurance and, ideally, professional indemnity cover. These protect you and the trainer if something goes wrong. If a trainer works in your home, it is especially important that they are properly covered. A simple question, such as whether they are insured and whether you can see the certificate, is entirely reasonable.",
                    "First aid training matters too. A coach working one-to-one, often in a private home, needs to be able to respond sensibly if someone feels unwell. A current first aid certificate is a sign that they take that responsibility seriously. It costs little to ask, and the answer should be an easy yes.",
                    "Experience deserves attention alongside paper credentials. How long have they been coaching? What have they learned along the way? Years in the job do not guarantee quality, but they usually mean the trainer has met a wide variety of situations. Nick has coached for twenty-three years, including ten with private clients in Dubai, which shapes how he plans and adapts sessions.",
                    "Finally, trust your instincts. A trainer can have every certificate in the world and still be a poor fit for you. The paperwork establishes a baseline of competence and safety. Your own sense of whether you feel comfortable, understood and respected does the rest."
                ],
                quote: "A professional will be glad you asked about qualifications and insurance.",
                take: "Check current qualifications, insurance and first aid certification, then trust your own sense of fit."
            },
            {
                h: "Is everything clear?",
                stand: "You should understand what you are buying, what it costs and how to stop before you start.",
                points: [
                    [
                        "What is included",
                        "Session length, equipment, travel and messages."
                    ],
                    [
                        "The full price",
                        "Per session, per package and any extras."
                    ],
                    [
                        "How to pause or stop",
                        "Notice periods, refunds and rescheduling."
                    ],
                    [
                        "No pressure",
                        "You should never feel rushed into a decision."
                    ]
                ],
                paras: [
                    "Clarity is one of the clearest signs of a trustworthy trainer. Before you agree to anything, you should know exactly what you are buying, how much it costs and what happens if your circumstances change. If any of these are vague, or if you sense pressure to decide quickly, treat that as a warning sign.",
                    "Start with what is included. How long is each session? Does the price cover the coach's travel and any equipment? Can you message them between sessions? Is there a written plan, and how often is it reviewed? These questions are boring but important, because the answers determine whether a quote is genuinely comparable with another.",
                    "Then the money. Ask for the total price, not just the per-session figure, and whether there are any additional costs such as joining fees, equipment hire or cancellation charges. A transparent trainer will give you a straight answer, in writing if you ask. If the answer sounds complicated, ask them to explain it again more simply.",
                    "Equally important is how to stop. Life changes, and you should know in advance how to pause, reschedule or end an arrangement. Is there a notice period? What happens to unused sessions? A coach who is confident in their service will not make leaving difficult, because they would rather you stay by choice than by obligation.",
                    "Finally, pay attention to the feel of the conversation. Do they give you time to think, or push for a decision on the spot? Do they welcome questions, or become defensive? A good coach is comfortable with you taking a few days to decide, and will not use countdown timers or limited offers to hurry you.",
                    "A free introductory conversation is an ideal opportunity to find all this out. Nick offers a free 15-minute call with no obligation and no hard sell. You can ask anything you like, and make up your own mind in your own time."
                ],
                quote: "No pressure, no surprises. If anything is unclear, ask until it is not.",
                take: "Understand what is included, what it costs and how to stop, before you commit to anything."
            }
        ]
    }
};
}),"[project]/src/lib/articleLongC.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


// Long-form chapters, part C.
__turbopack_context__.s([
    "longC",
    ()=>longC
]);
const longC = {
    "getting-back-into-exercise-after-years-away": {
        standfirst: "Whether it has been two years or twenty, the way back is the same: begin gently, measure yourself against yourself, and let the habit grow before you ask much of it.",
        faq: [
            [
                "How soon will I notice a difference?",
                "Many people notice better sleep, mood and energy within a few weeks, often before any visible change. Strength and fitness gains build steadily over the following months."
            ],
            [
                "What if I have not exercised for years and feel nervous?",
                "That is very common. A first session can be as gentle as you like, and a good coach will start from where you are today, not from where you used to be."
            ],
            [
                "Should I see my GP first?",
                "If you have a health condition, take regular medication or have been inactive for a long time, a quick chat with your GP is sensible before you begin."
            ]
        ],
        chapters: [
            {
                h: "Start smaller than you think",
                stand: "The enthusiasm of week one is a gift. Do not spend it all at once.",
                points: [
                    [
                        "Aim for easy",
                        "Finish feeling you could have done a little more."
                    ],
                    [
                        "Short sessions",
                        "Twenty minutes is plenty to begin with."
                    ],
                    [
                        "Gentle effort",
                        "You should be able to talk throughout."
                    ],
                    [
                        "Rest days",
                        "Recovery is part of the programme, not a break from it."
                    ]
                ],
                paras: [
                    "There is a very familiar pattern among people who return to exercise after a long gap. They feel a surge of motivation, decide to make up for lost time, and throw themselves into an ambitious week of workouts. By the following Wednesday they can barely climb the stairs, by Friday they are discouraged, and by the end of the second week the whole project has quietly been shelved.",
                    "The solution is surprisingly simple and quietly counterintuitive: start smaller than you think you need to. If you believe you could manage forty minutes, do twenty. If you think you could lift a certain weight, choose a lighter one. The goal of the first few weeks is not to get fit. It is to make exercise a normal part of your life without hurting yourself or putting yourself off.",
                    "Muscle soreness is a good example. A little stiffness a day or two after a new workout is normal and harmless. But if you are so sore that you cannot move comfortably, you have done too much, and your body will not thank you. Soreness also makes it far more likely that you will skip the next session, which defeats the point. A gentler start avoids the whole cycle.",
                    "Pay attention to how you feel at the end of each session. Ideally, you should feel pleasantly worked, a little warmer, a little looser, and ready to come back. If you finish feeling wiped out, stay in bed the next day or dread the thought of repeating it, scale back next time. There is no medal for suffering.",
                    "It also helps to remember that your body has not forgotten how to exercise. Muscle memory is real, and people who were once fit often regain a surprising amount of ground quite quickly. You do not need to rush, because the progress will come, and it will come more reliably if you give your joints, tendons and confidence time to catch up.",
                    "Think of the first month as laying foundations. You are building the habit, learning the movements and teaching your body that exercise is safe and pleasant. Once those foundations are solid, you can add as much as you like, and you will do so from a place of strength rather than exhaustion."
                ],
                quote: "Leave something in the tank. The aim of week one is to come back for week two.",
                take: "Begin with shorter, easier sessions than you think you need. Consistency matters far more than intensity at the start."
            },
            {
                h: "Compare forwards",
                stand: "Measure this month against last month, not against your thirties.",
                points: [
                    [
                        "Your own baseline",
                        "Where you are today is the only honest starting point."
                    ],
                    [
                        "Small markers",
                        "Stairs, walking speed, how long you can stand."
                    ],
                    [
                        "Write it down",
                        "Notes show progress on days it feels invisible."
                    ],
                    [
                        "Skip the old numbers",
                        "The weights you lifted years ago are not a target."
                    ]
                ],
                paras: [
                    "One of the quiet obstacles to returning to exercise is comparison. Many people carry in their heads a picture of how fit they once were: the weights they could lift, the distances they could run, the shape they used to be. Every time they try something now, the memory is there to tell them how far they have fallen, and it can be deeply discouraging.",
                    "It helps to set that picture gently aside. Your body today has a different history, different demands and different needs than it did twenty years ago. Judging it against a younger version of yourself is a bit like judging a mature oak against its own sapling. They are not comparable, and the comparison does nothing to help you move forward.",
                    "A much healthier approach is to compare forwards. Take stock of where you are now, whatever that looks like, and measure your progress from there. Could you walk a little further this week? Is the staircase slightly easier? Can you hold a balance a few seconds longer? These are the real measures of change, and they are entirely your own.",
                    "Keeping notes makes this practical. A simple record of what you did, how it felt and any small observations gives you evidence to look back on. On days when it feels as though nothing has changed, a note from a month ago, saying you could barely manage five squats, can be a lovely reminder of how far you have come.",
                    "It is also worth resisting comparisons with other people. Friends, relatives or strangers at the gym have different bodies, backgrounds and goals. Their pace has nothing to do with yours. Many people find that the day they stop measuring themselves against others is the day exercise starts to feel enjoyable.",
                    "A good coach helps with this by setting goals that are personal, realistic and tied to your life. Instead of chasing arbitrary numbers, you work towards things that matter to you, such as walking the coast path comfortably, playing with grandchildren or feeling at ease in your own body."
                ],
                quote: "You are not trying to become who you were. You are becoming someone stronger than you are today.",
                take: "Judge your progress against last month, not against your younger self. Small, personal markers keep you motivated."
            },
            {
                h: "Make it an appointment",
                stand: "A fixed time with someone else is far harder to cancel than a vague intention.",
                points: [
                    [
                        "Pick a day and time",
                        "The same slot each week builds routine."
                    ],
                    [
                        "Tell someone",
                        "A friend or partner who will ask how it went."
                    ],
                    [
                        "Book a coach",
                        "A paid, fixed session is hard to skip."
                    ],
                    [
                        "Protect the slot",
                        "Treat it like any other important appointment."
                    ]
                ],
                paras: [
                    "If there is one piece of advice that applies to almost everyone returning to exercise, it is this: turn it into an appointment. Plans that live only in your head, such as I will go for a walk later or I really must start training, are surprisingly fragile. A busy day, a bit of bad weather or a slightly tired evening is enough to push them aside.",
                    "An appointment is different. When you have agreed a specific time with a specific person, the decision has already been made. You do not need to find the motivation on the day, because you are not deciding whether to exercise. You are simply turning up to something you have already committed to. That shift removes an enormous amount of friction.",
                    "The effect is strongest when another person is involved. Most of us are reluctant to let someone down, and that quiet social pressure is a powerful ally. A friend who meets you for a walk, a neighbour who joins you for a class or a coach who arrives at your door all provide a gentle form of accountability that willpower alone rarely matches.",
                    "Choose a time that genuinely suits you. If you are not a morning person, an early session will be a struggle, however good your intentions. If your energy is highest after lunch, build the appointment around it. Be realistic about your schedule, and pick a slot that is least likely to be disrupted by work, family or the unexpected.",
                    "Then protect it. Treat it with the same respect you would give a medical appointment or a meeting with a friend. If something does need to move, reschedule it rather than cancel it, so the habit survives. Over time, the regularity of the slot becomes its own reward, because your body and mind begin to expect it.",
                    "This is one of the main reasons that people find coaching at home so effective. The coach arrives at a fixed time, the session is planned, and there is no travelling to talk yourself out of. The appointment does much of the work that willpower would otherwise have to do."
                ],
                quote: "You do not need to find motivation on the day. You just need to be there.",
                take: "Fix a regular time, preferably with another person, and protect it as you would any important appointment."
            },
            {
                h: "Notice the other wins",
                stand: "Sleep, mood and energy often improve long before the mirror changes.",
                points: [
                    [
                        "Better sleep",
                        "Falling asleep faster and waking more refreshed."
                    ],
                    [
                        "Brighter mood",
                        "Exercise is a reliable lift on difficult days."
                    ],
                    [
                        "More energy",
                        "Afternoons feel less heavy."
                    ],
                    [
                        "Easier movement",
                        "Stairs, shoes and getting up from the floor."
                    ]
                ],
                paras: [
                    "When people return to exercise, they often judge their progress by one measure: how they look. They watch the scales, check the mirror and wait for something visible to change. Unfortunately, those changes can take a while, and in the meantime it is easy to conclude that nothing is happening and to give up.",
                    "In reality, a great deal is usually happening beneath the surface, long before the mirror notices. Sleep is one of the first things to change. Many people find they fall asleep more easily and wake feeling more refreshed within a few weeks of becoming more active. Better sleep, in turn, improves mood, concentration and appetite, creating a positive cycle.",
                    "Mood is another early beneficiary. Exercise has a well-documented ability to lift spirits, ease anxiety and reduce the sense of being overwhelmed. Even a short walk can shift how a difficult day feels. Many people report that the real reason they keep exercising is not how they look, but how it makes them feel for the rest of the day.",
                    "Energy tends to follow. People often expect that exercise will make them tired, and in the first few sessions it may. But as fitness builds, the afternoon slump eases and everyday tasks begin to feel lighter. You may find you have more enthusiasm for the garden, a walk or an evening out than you have had for years.",
                    "Then there are the functional gains: getting up from a low chair more easily, climbing the stairs without pausing, putting on socks without a wobble. These are quiet changes, and because they happen gradually, they are easy to overlook. Making a point of noticing them helps you see your progress for what it is.",
                    "Try keeping a short list of these wins. Each week, write down one or two things that feel easier or better. Over a few months, the list becomes a persuasive record of how much has improved, and a reminder of why you started in the first place."
                ],
                quote: "The mirror is the slowest thing to change. Sleep, mood and energy usually arrive first.",
                take: "Pay attention to sleep, mood, energy and ease of movement. They are real progress, and they keep you going."
            }
        ]
    },
    "personal-trainer-east-devon-what-to-expect": {
        standfirst: "If you have never had a personal trainer come to your home, it is natural to wonder what actually happens. Here is a calm, honest walk through a first session, from the moment before Nick arrives to the moment he leaves.",
        faq: [
            [
                "Do I need to be fit to begin?",
                "No. Beginners are very welcome, and sessions start at a level that suits you. You do not need to be fit to start, and you do not need to buy anything."
            ],
            [
                "What should I wear?",
                "Comfortable clothes you can move in, and supportive shoes or trainers. Nothing special is needed."
            ],
            [
                "How much space do I need?",
                "A little clear floor space is enough, about the area of a large rug. A room, garage or patch of lawn all work well."
            ]
        ],
        chapters: [
            {
                h: "Before I arrive",
                stand: "Every session is planned in advance, so the time we have together is used well.",
                points: [
                    [
                        "A plan for you",
                        "Based on your goals, ability and how you have been feeling."
                    ],
                    [
                        "The right kit",
                        "Only the equipment that session needs is packed."
                    ],
                    [
                        "Nothing to buy",
                        "All equipment is supplied."
                    ],
                    [
                        "Time to reply",
                        "You can message beforehand with questions or updates."
                    ]
                ],
                paras: [
                    "A good session begins long before the doorbell rings. Before Nick sets off, he has already thought about you: what you told him about your goals, how your last session went, any aches or niggles you mentioned, and what progress is sensible next. The session is not improvised. It is planned, and the planning is part of what you are paying for.",
                    "The plan begins with a conversation. Before any training takes place, there is a free 15-minute call to talk about what you want, what has worked or not in the past, and any health concerns or injuries worth knowing about. That conversation shapes everything that follows, so that even your very first session is built around you rather than a standard template.",
                    "Next comes the equipment. Rather than arriving with a van full of kit, Nick packs only what is needed for that particular session. That might be a kettlebell, some resistance bands and a suspension trainer, or perhaps a mat and light dumbbells. Packing thoughtfully means nothing is wasted, nothing is missing and the setup takes minutes rather than half the session.",
                    "You do not need to buy anything or prepare anything special. There is no shopping list and no special clothing to purchase. If you have any questions beforehand, such as what to wear, where to train or whether your space is suitable, you are welcome to ask. Most people find that a quick message settles any nerves.",
                    "It can also help to think about how you want the session to feel. Some people like a brisk, energetic start. Others prefer to ease in gently. Telling your coach what you would like, and how you are feeling on the day, means that adjustments can be made. A good trainer wants to hear this, and it makes the session better for both of you.",
                    "By the time he pulls up outside, everything is in place. The plan has been made, the kit is packed and the only thing left to do is to meet you and begin."
                ],
                quote: "Planning is part of the service. By the time I arrive, the session is already built around you.",
                take: "Sessions are planned around your goals and how you have been feeling, with just the equipment that session needs."
            },
            {
                h: "When I arrive",
                stand: "On time, ready to set up, and glad to be there.",
                points: [
                    [
                        "On time",
                        "Arrival at the agreed time, so your plans are respected."
                    ],
                    [
                        "A little space",
                        "About the area of a large rug is all that is needed."
                    ],
                    [
                        "Quick set-up",
                        "Equipment is laid out in a few minutes."
                    ],
                    [
                        "Your space",
                        "A living room, garden or garage, whichever suits you."
                    ]
                ],
                paras: [
                    "Nick arrives at your home, garden or agreed space at the time you have arranged, and is ready to start. Punctuality is not a small matter. It respects your time and tells you that the session is a priority, which is exactly how it should feel when you have made room in your day to look after yourself.",
                    "The first few minutes are usually relaxed. There is a hello, perhaps a cup of tea declined politely or a quick chat about your week, and then a short check-in about how you are feeling. Did you sleep well? Is anything sore? Are you tired or full of beans? This is not small talk. It is information that helps decide how the session should go.",
                    "Then comes the set-up. All you need to offer is a little clear floor space. A living room with the coffee table moved aside, a spare room, a garage or a patch of lawn are all perfectly good. If you are unsure whether your space will work, do not worry. Nick has trained people in homes of every size and shape, and will adapt the session to fit.",
                    "The equipment comes out of the bag and is laid out in a few minutes. Mats, bands, kettlebells or a suspension trainer, whichever the session needs, are placed so that everything is within reach and the space is safe. Before starting, any hazards, such as a loose rug or a low table, are quietly dealt with.",
                    "At this point, many first-time clients notice something about the atmosphere. Without the noise, mirrors and strangers of a typical gym, the room feels calm and private. There is nobody to impress and nobody watching. That sense of ease is one of the main reasons people say they enjoy training at home.",
                    "And then, once you are comfortable and everything is ready, the session begins. You do not need to know what to do, because you will be shown every step of the way."
                ],
                quote: "All you need to provide is a little clear floor space. Everything else comes with me.",
                take: "Nick arrives on time, checks how you feel, and sets up quickly in whatever space you have."
            },
            {
                h: "The 45 minutes",
                stand: "A warm-up, focused strength and conditioning work, and a calm finish.",
                points: [
                    [
                        "Warm-up",
                        "Gentle movement to loosen joints and raise your temperature."
                    ],
                    [
                        "Strength",
                        "Controlled exercises with a coach watching your technique."
                    ],
                    [
                        "Conditioning",
                        "A short, energising block, adjusted to your level."
                    ],
                    [
                        "Cool-down",
                        "Slow stretching and easy breathing to finish."
                    ]
                ],
                paras: [
                    "The session itself lasts forty-five minutes, and it follows a pattern designed to prepare you, challenge you and then let you recover. Each part has a purpose, and the whole is shaped by how you are feeling on the day. It is not a rigid script, and a good coach watches closely and adjusts as you go.",
                    "The warm-up comes first, usually five to eight minutes of gentle movement. Joint circles, easy squats, some arm swings and a little marching on the spot raise your body temperature, loosen stiff joints and rehearse the movements to come. It also gives Nick a chance to see how you move that day, which tells him a great deal about where to pitch the session.",
                    "The main section follows, focused on strength and conditioning. You might work through a series of exercises, such as a squat to a chair, a banded row, a kettlebell deadlift or a press, each performed with careful attention to technique. Nick demonstrates every movement, watches you perform it and offers small corrections. The aim is to do fewer repetitions well, not many badly.",
                    "Rests are built in. You will not be asked to keep going until you collapse. Short pauses between exercises let you breathe, drink water and prepare for the next movement. If something feels uncomfortable, say so. Exercises can be swapped, shortened or made easier immediately, and a good coach would much rather you speak up than struggle in silence.",
                    "Towards the end, there may be a short conditioning block to lift your heart rate, perhaps a few rounds of a simple circuit. The level is adjusted to you, and the aim is to leave you feeling energised rather than flattened.",
                    "The final minutes are calm. Slow stretching and easy breathing help your body settle, and you have a chance to talk about how the session felt. Beginners are very welcome, and you do not need to be fit to start. Most people are pleasantly surprised at how enjoyable and manageable the first session turns out to be."
                ],
                quote: "A good coach watches how you move and responds. The plan is a guide, not a script.",
                take: "Expect a warm-up, focused strength and conditioning, and a calm finish, all adjusted to you as the session unfolds."
            },
            {
                h: "Afterwards",
                stand: "The kit is packed away, and your day carries on without any travelling.",
                points: [
                    [
                        "Packed away",
                        "Nothing is left behind and nothing to tidy."
                    ],
                    [
                        "No journey home",
                        "No driving, no changing room, no queue."
                    ],
                    [
                        "Stay in touch",
                        "A message between sessions if you have questions."
                    ],
                    [
                        "Next steps",
                        "Each session builds on the last."
                    ]
                ],
                paras: [
                    "When the final stretch is finished, the session ends as quietly as it began. Nick packs away the equipment, checks that your space is as he found it and says goodbye. There is no changing room to visit, no car park to cross and no journey home. Your day simply carries on from where it left off, which is one of the great, understated pleasures of training at home.",
                    "Many people find that the end of a session is their favourite part. You feel pleasantly warm and worked, a little proud of yourself and, importantly, in your own home. You can have a shower, put the kettle on or sit down with a book, with no commute between the effort and the recovery. It is a luxury that is easy to underestimate until you have experienced it.",
                    "Before he leaves, Nick will usually tell you what he noticed during the session, what went well and what you might focus on next time. If there are exercises he would like you to try between sessions, such as a few gentle mobility movements, he will show you. These are optional extras rather than homework, and they help your progress along.",
                    "Between sessions, you are never on your own. If you have a question, feel an ache you are unsure about or simply want to rearrange a time, you can get in touch. Keeping a line of communication open helps the next session build on this one, and means that any small concerns are dealt with before they become bigger ones.",
                    "The following session picks up where the last one finished. You may repeat some movements to improve them, progress others to make them a little harder and introduce something new to keep things interesting. Over weeks, this steady building, without big jumps, is what produces lasting change.",
                    "If you are considering your first session, the best step is the free 15-minute conversation. It costs nothing, carries no obligation and gives you a chance to ask everything you would like to know before you decide."
                ],
                quote: "No journey home, no changing room. Your day carries on exactly where it left off.",
                take: "After the session, everything is packed away and you stay in touch, so each visit builds on the one before."
            }
        ]
    },
    "building-consistency-when-motivation-disappears": {
        standfirst: "Everyone's motivation fades. The people who stay fit are not the ones who feel inspired every day. They are the ones who have built systems that work on the days when inspiration has gone.",
        faq: [
            [
                "Why do I lose motivation after a few weeks?",
                "It is completely normal. Early enthusiasm is driven by novelty, and novelty wears off. Lasting habits rely on routines, appointments and small wins rather than on feeling motivated."
            ],
            [
                "What should I do after I miss a few sessions?",
                "Simply restart, ideally with a gentler session. Missing sessions does not erase your progress, and the sooner you return the easier it is."
            ],
            [
                "Does a coach really help with consistency?",
                "For many people, yes. A fixed appointment with another person is one of the most effective ways to keep going when motivation dips."
            ]
        ],
        chapters: [
            {
                h: "Motivation is unreliable",
                stand: "Almost everyone starts with enthusiasm and loses it by week three. That is normal.",
                points: [
                    [
                        "Novelty fades",
                        "New routines feel exciting for a short time only."
                    ],
                    [
                        "Moods vary",
                        "Some days you will simply not feel like it."
                    ],
                    [
                        "Habits last",
                        "Routine carries you through when feeling does not."
                    ],
                    [
                        "No failure here",
                        "Losing motivation is not a character flaw."
                    ]
                ],
                paras: [
                    "If you have ever started an exercise programme with real determination and found yourself skipping sessions a few weeks later, you are in very large company. It happens to almost everyone, and it is so common that it deserves to be treated not as a personal failing, but as a predictable feature of how human motivation works.",
                    "The reason is quite straightforward. In the early days of a new routine, motivation is fuelled by novelty, hope and a fresh sense of purpose. Everything feels exciting: the new shoes, the new plan, the first few tiring but satisfying sessions. Unfortunately, novelty is a short-lived fuel. After a few weeks, the exercises are familiar, the results are still slow, and the initial glow has faded.",
                    "At that point, many people conclude that something has gone wrong. They think they have lost their drive, or that they were never really committed. They blame themselves, feel guilty about missed sessions and sometimes stop altogether. In truth, nothing has gone wrong. Motivation has simply done what it always does, and the question is what you have in place to keep going without it.",
                    "That is where habits come in. A habit is something you do without needing to decide each time. Brushing your teeth does not require a burst of inspiration. You do it because it is part of your routine. The aim of a sustainable exercise programme is to move training into that category, so that it happens on ordinary days, tired days and unmotivated days alike.",
                    "Moods also fluctuate from day to day for reasons that have nothing to do with your commitment. Sleep, weather, work stress and family demands all affect how you feel. If you wait to feel like exercising, you will inevitably miss some sessions. If you rely on a routine, you will turn up more often than not.",
                    "So the first step is to accept that the fading of motivation is normal, and to stop treating it as a crisis. Once you stop relying on it, you are free to build the things that actually work: appointments, flexibility and small wins."
                ],
                quote: "Motivation is the spark. Habit is the fire that keeps burning when the spark is gone.",
                take: "Losing motivation is normal. Build routines that work without it, rather than waiting to feel inspired."
            },
            {
                h: "Make it an appointment",
                stand: "A fixed time with another person is much harder to skip than a vague plan.",
                points: [
                    [
                        "Fixed day and time",
                        "The same slot each week removes daily decisions."
                    ],
                    [
                        "Another person",
                        "Someone expecting you changes everything."
                    ],
                    [
                        "Paid or promised",
                        "A commitment you have made is hard to break."
                    ],
                    [
                        "Easy to reach",
                        "Training at home removes the travel excuse."
                    ]
                ],
                paras: [
                    "If motivation cannot be relied on, what can? One of the most effective answers is remarkably simple: an appointment. A fixed time, agreed with another person, turns an optional intention into a commitment. It is one of the biggest things a coach provides, and it is a big part of why people who struggle to stay consistent on their own often thrive with support.",
                    "The power of an appointment lies in what it removes. When you are exercising on your own schedule, every session begins with a decision. Shall I go today? Am I too tired? Is there something else I should do? Each of these questions gives you a chance to talk yourself out of it. With an appointment, the decision has already been made, and all that remains is to turn up.",
                    "The presence of another person adds a second layer. Most of us do not like letting people down. Knowing that a coach is on their way, or that a friend is waiting at the end of the road, gives you a reason to show up that is independent of how you feel. This quiet social obligation is gentle but surprisingly strong.",
                    "Convenience matters too. Every barrier between you and the session is a chance for the habit to break. Travelling to a gym, finding parking, packing a bag and facing a busy changing room are all small hurdles that add up. When the session takes place in your own home, those hurdles disappear, and the appointment becomes much easier to keep.",
                    "If you are not working with a coach, you can borrow the same principle. Arrange to walk with a friend every Tuesday morning. Book a class and pay in advance. Put your session in your diary as you would a meeting, and tell someone about it. Anything that makes skipping slightly more awkward will increase the odds that you show up.",
                    "Many of Nick's clients say that the regular appointment is the thing that has made the biggest difference. They do not necessarily feel more motivated than before. They just keep turning up, and the results follow."
                ],
                quote: "An appointment turns a decision you make daily into one you made once.",
                take: "A fixed time with another person is the most reliable way to keep training when you do not feel like it."
            },
            {
                h: "Lower the bar on bad days",
                stand: "A shorter, gentler session still counts. The aim is to keep the habit alive.",
                points: [
                    [
                        "The ten-minute rule",
                        "Start, and give yourself permission to stop after ten."
                    ],
                    [
                        "Gentler version",
                        "Swap a hard session for an easy one, not for nothing."
                    ],
                    [
                        "Keep the streak",
                        "Showing up matters more than performance."
                    ],
                    [
                        "Listen carefully",
                        "Rest when you are genuinely unwell or exhausted."
                    ]
                ],
                paras: [
                    "Many people approach exercise with an all-or-nothing mentality. If they cannot do the full planned session, they skip it entirely, reasoning that a short workout is not worth bothering with. This is a pity, because it turns every difficult day into a missed session, and missed sessions add up to a broken habit.",
                    "A much more useful approach is to lower the bar on bad days. If you are tired, stressed or short of time, do a smaller version of the session instead of nothing at all. Ten minutes of gentle movement, a short walk or a handful of simple exercises all count. The point is not the amount of work. It is keeping the habit alive and the routine intact.",
                    "The ten-minute rule is a handy trick. When you really do not feel like exercising, promise yourself that you will start and do just ten minutes. If, at the end, you want to stop, you are free to do so. More often than not, once you have started, the resistance fades and you carry on. And if you do stop, you have still done something, which is far better than nothing.",
                    "A coach can help by adapting the session on the spot. If you arrive at a session feeling drained, there is no need to push through a gruelling programme. Nick might swap heavy lifting for mobility work, reduce the volume or focus on movements that make you feel better rather than more tired. You still train, and you still keep the rhythm going.",
                    "None of this means ignoring your body. If you are unwell, injured or genuinely exhausted, rest is the right choice, and returning when you feel better is entirely sensible. The skill lies in telling the difference between needing rest and merely not feeling like it, and that comes with experience and honesty.",
                    "Over time, you will find that these gentler sessions are some of the most valuable of all. They teach you that you can show up whatever the circumstances, and they protect the routine that carries you through the rest of the year."
                ],
                quote: "A short session on a bad day protects the habit. A skipped session starts to break it.",
                take: "On hard days, do a smaller, gentler version rather than nothing. Keeping the habit alive is the goal."
            },
            {
                h: "Count more than the mirror",
                stand: "Sleep, mood, energy and ease of movement are the reasons the habit lasts.",
                points: [
                    [
                        "Sleep",
                        "Falling asleep faster and waking more refreshed."
                    ],
                    [
                        "Mood",
                        "A reliable lift, especially on difficult days."
                    ],
                    [
                        "Energy",
                        "Fewer slumps, more get-up-and-go."
                    ],
                    [
                        "Everyday ease",
                        "Stairs, bags, shoes and getting up from the floor."
                    ]
                ],
                paras: [
                    "It is natural to want visible results from exercise. We look in the mirror, step on the scales and expect to see a change. But the body rarely cooperates on our timetable, and it can take weeks or months for the outer picture to shift noticeably. In the meantime, if the mirror is your only measure, it is easy to feel that nothing is happening.",
                    "Fortunately, there are many other signs of progress that tend to appear much sooner, and they are often the more important ones. Sleep is a classic example. Regular exercise helps many people to fall asleep more easily, sleep more deeply and wake feeling more rested. Better sleep affects almost everything else, from mood to appetite to concentration.",
                    "Mood is another early reward. Physical activity is one of the most reliable natural mood lifters we have. A session can ease stress, clear a foggy head and leave you feeling more positive about the day. Many people find that this alone is reason enough to keep going, long before any change in their appearance.",
                    "Energy and ease of movement come next. As your fitness grows, you may find that stairs feel lighter, that you can carry shopping without a second thought and that you are less tired by mid-afternoon. These changes are quiet, but they make daily life more enjoyable, and they are a sign that your body is getting stronger and more resilient.",
                    "The trick is to notice them. Because they arrive gradually, they are easy to overlook. Try keeping a simple weekly note of how you slept, how you felt and anything that seemed easier. Looking back over a few weeks, you will probably be surprised at how much has quietly improved.",
                    "When you measure your progress in this fuller way, motivation becomes easier to sustain. You are no longer waiting for the mirror to reward you. You are enjoying benefits that you can feel today, and that is the best reason of all to keep training."
                ],
                quote: "Notice the things the mirror cannot show. They are the reason the habit lasts.",
                take: "Track sleep, mood, energy and everyday ease. They arrive first and keep you going while the visible changes catch up."
            }
        ]
    },
    "online-personal-training-how-it-works": {
        standfirst: "Online coaching can feel surprisingly close to training in person, as long as it is live, personal and built around you. Here is how it works in practice, and who it suits best.",
        faq: [
            [
                "What do I need for an online session?",
                "A phone, tablet or laptop with a camera, a reasonable internet connection and a little clear floor space. We set everything up together before your first session."
            ],
            [
                "Do I need any equipment?",
                "No. Your programme is planned around what you have, including nothing at all. Simple, inexpensive items such as a resistance band can be added later if you wish."
            ],
            [
                "Is it as effective as training in person?",
                "For many people, yes. Live sessions let your coach watch your technique and correct it in real time, which is the most important part of good coaching."
            ]
        ],
        chapters: [
            {
                h: "Live, not pre-recorded",
                stand: "In a live session I can see you, watch your technique and correct it in real time.",
                points: [
                    [
                        "Real time",
                        "Feedback and encouragement as you move."
                    ],
                    [
                        "One-to-one",
                        "The session is only about you."
                    ],
                    [
                        "Technique checks",
                        "Small corrections that prevent aches."
                    ],
                    [
                        "Two-way",
                        "You can ask, adjust and talk throughout."
                    ]
                ],
                paras: [
                    "The most important thing to understand about online personal training is the difference between live coaching and pre-recorded content. The internet is full of workout videos, apps and programmes that you can follow in your own time. They can be useful, but they are not personal training. They cannot see you, cannot respond to you and cannot tell whether you are doing the exercises correctly.",
                    "A live session is completely different. You join a video call at the agreed time, and your coach is there on the screen in front of you. They can see how you move, notice if your back is rounding or your knee is drifting inwards, and give you a quiet correction before a small mistake becomes a habit. It is real coaching, delivered through a screen rather than in the room.",
                    "That live feedback is the heart of good training. Technique is what keeps exercise safe and effective, and it is notoriously difficult to judge for yourself. We cannot see our own posture while we squat, and we often feel as though we are doing something correctly when we are not. A coach watching in real time closes that gap.",
                    "The session is also conversational. You can ask questions, tell your coach if something feels wrong and discuss how you are feeling. Exercises can be adjusted on the spot, made easier or harder, swapped for alternatives or shortened if you are tired. This two-way flow is what separates coaching from simply following a video.",
                    "Encouragement matters, too. It is much easier to push through the last few repetitions when someone is counting alongside you and telling you that you can do it. Many online clients say they were surprised by how personal and motivating the sessions feel.",
                    "Sessions are typically around forty-five minutes, with a warm-up, main exercises and cool-down, just as they would be in person. The only real difference is that you are in your own home, and so is the coach, which means there is no travel for either of you and a great deal of flexibility."
                ],
                quote: "It is one-to-one coaching, not a generic video. I see you, and I respond to what I see.",
                take: "Live sessions give you real-time technique checks, adjustments and encouragement, just like training in person."
            },
            {
                h: "A programme built for you",
                stand: "Your plan reflects your goals, your schedule and the equipment you have, including none.",
                points: [
                    [
                        "Your goals",
                        "Strength, balance, weight, energy, or a bit of everything."
                    ],
                    [
                        "Your week",
                        "Sessions that fit your routine."
                    ],
                    [
                        "Your kit",
                        "Built around what you own, even if that is nothing."
                    ],
                    [
                        "Regular reviews",
                        "Adjusted as life changes."
                    ]
                ],
                paras: [
                    "Alongside live sessions, online coaching includes a programme that is written for you. This is another key difference from generic apps and videos. Instead of following a plan designed for thousands of people, you receive one that reflects who you are, what you want and what your life looks like.",
                    "It begins with a conversation about your goals. Are you hoping to build strength, improve your balance, lose weight, ease a stiff back or simply feel more energetic? Do you have any injuries or health conditions to bear in mind? What has worked or failed in the past? The answers shape everything that follows, including the exercises chosen, the pace of progress and the way sessions are structured.",
                    "Your schedule matters, too. A programme that assumes you can train five times a week is no use if you can realistically manage two. Your coach plans around the days and times that suit you, and builds in flexibility for the weeks when life gets busy. A plan you can actually follow is always better than a perfect one you cannot.",
                    "Equipment is another consideration. Many people assume they need dumbbells, a bench or an expensive set-up to train at home, but this is rarely true. A good programme can be built around bodyweight exercises, household items such as a chair and a towel, and a few inexpensive additions such as a resistance band. If you already own some kit, it is used. If you do not, nothing is lost.",
                    "Crucially, the plan is not fixed. It is reviewed regularly and adjusted as you progress, as your circumstances change or as new goals emerge. If you have a bad week, injure a shoulder or go on holiday, the programme bends with you. That flexibility is what keeps people going over the longer term.",
                    "Between sessions, you may also receive short check-ins, guidance on additional movement and answers to any questions that arise. The aim is to make you feel supported throughout the week, not just for the forty-five minutes of the live session."
                ],
                quote: "A plan you can follow is always better than a perfect one you cannot.",
                take: "Your programme is written around your goals, your schedule and whatever equipment you have, then reviewed as life changes."
            },
            {
                h: "Who it suits",
                stand: "People outside my local area, people who travel, and people who prefer their own space.",
                points: [
                    [
                        "Further away",
                        "You live beyond the areas covered in person."
                    ],
                    [
                        "Frequent travellers",
                        "Train from anywhere with a screen."
                    ],
                    [
                        "Home lovers",
                        "You would rather train in your own space."
                    ],
                    [
                        "Tech beginners",
                        "We set everything up together first."
                    ]
                ],
                paras: [
                    "Online coaching is not for everybody, but it suits a wider range of people than many expect. One obvious group is people who live outside the areas that Nick covers in person. If you are in a different part of the country, or even abroad, online training makes it possible to work with an experienced coach regardless of the distance.",
                    "Another group is people who travel regularly. If your work or family commitments take you away from home often, a gym membership or in-person sessions can be difficult to maintain. With online coaching, all you need is a screen, a little space and an internet connection. Your sessions can follow you to a hotel room, a holiday cottage or a relative's living room.",
                    "Some people simply prefer to train in their own space. They may enjoy the privacy, like the flexibility of choosing times that suit them or find that they concentrate better at home. For those who feel self-conscious in gyms, or who dislike travelling, the combination of home comfort and expert guidance is very appealing.",
                    "A frequent worry is technology. If you are not confident with video calls, apps or devices, you may wonder whether online training is realistic for you. In practice, it is simpler than most people expect. The first step is usually a short call to set everything up together, check your camera angle and make sure you are comfortable. After that, joining a session is as simple as clicking a link.",
                    "Online coaching can also complement in-person sessions. Some people have a block of in-person training and then continue online, or alternate between the two depending on the week. This flexibility is particularly useful for people who want ongoing support without needing a coach to travel every time.",
                    "If you are unsure whether it is right for you, a free conversation will answer your questions. Nick will tell you honestly whether he thinks online coaching suits your goals and circumstances, and what you can realistically expect."
                ],
                quote: "If you are not confident with technology, we set everything up together before the first session.",
                take: "Online coaching suits people further away, people who travel and people who prefer to train in their own space."
            },
            {
                h: "Getting started",
                stand: "It begins with a free 15-minute conversation, with no obligation to continue.",
                points: [
                    [
                        "Free call",
                        "Fifteen minutes to talk through your goals."
                    ],
                    [
                        "Honest advice",
                        "Is online right for you, or in person?"
                    ],
                    [
                        "Simple set-up",
                        "Camera, space and a quick test."
                    ],
                    [
                        "First session",
                        "Gentle, and built around where you are today."
                    ]
                ],
                paras: [
                    "Starting online coaching is easier than most people imagine, and it begins with a conversation. The first step is a free fifteen-minute call, during which you can describe what you would like to achieve, ask any questions and get a sense of whether the approach feels right for you. There is no pressure and no obligation to continue.",
                    "During the call, Nick will ask about your goals, your current activity, any health conditions or injuries, and the kind of schedule you are working with. He will also be honest with you. If he thinks that online coaching is not the best option for your situation, he will say so, and might suggest a different approach.",
                    "If you decide to go ahead, the practical set-up is straightforward. You will need a device with a camera, such as a laptop, tablet or phone, a reasonable internet connection and a little clear floor space. Before your first session, you will have a short test, to check your camera angle and sound so that your coach can see you properly and you can hear them clearly.",
                    "The first live session is gentle. It is designed to help you and your coach get to know each other, to explore how you move and to establish a sensible starting level. Nobody expects you to perform perfectly. You will be shown the movements, given time to practise and encouraged along the way.",
                    "From there, the programme develops. Sessions build gradually, and you and your coach will review how things are going at regular intervals, adjusting goals and exercises as you progress. Many people are surprised by how quickly the sessions begin to feel natural and how much they come to look forward to them.",
                    "If you are curious, the free call is the best place to start. It takes fifteen minutes, costs nothing and tells you everything you need to decide whether online coaching is right for you."
                ],
                quote: "Fifteen minutes, free, with no obligation. It is the easiest way to find out if online suits you.",
                take: "Start with a free 15-minute call, then a quick tech check, then a gentle first live session."
            }
        ]
    },
    "couples-and-partner-personal-training-at-home": {
        standfirst: "Training together can turn fitness from a solitary chore into something shared. With the right coaching, couples and friends can work at their own levels, in their own home, and keep each other going.",
        faq: [
            [
                "What if one of us is much fitter than the other?",
                "That is very common. Each person has their own exercises, weights and progressions, so you can work side by side at completely different levels."
            ],
            [
                "Can friends or family train together, not just couples?",
                "Yes. Two friends, relatives or neighbours, or a small private group of three or four, can train together in the same way."
            ],
            [
                "Is partner training cheaper?",
                "The cost per person is lower than one-to-one. Partner packages start at £640 in total for 8 sessions, and a group of four starts at £800."
            ]
        ],
        chapters: [
            {
                h: "Built-in accountability",
                stand: "It is much harder to skip a session when someone else is waiting.",
                points: [
                    [
                        "Shared commitment",
                        "You are each other's reason to turn up."
                    ],
                    [
                        "Mutual encouragement",
                        "Praise and a nudge from someone who knows you."
                    ],
                    [
                        "Fixed slot",
                        "A joint appointment is harder to move."
                    ],
                    [
                        "Shared progress",
                        "Celebrate wins together."
                    ]
                ],
                paras: [
                    "Ask a group of couples who train together what keeps them going, and one answer comes up again and again: the other person. When you have a partner counting on you, the temptation to skip a session on a cold, tired evening loses much of its power. You are no longer just deciding for yourself. You are deciding for two.",
                    "This is not about guilt or pressure. It is a gentle, positive form of accountability that many people find more motivating than any app or reminder. Your partner knows when you are having an off day and can give you the encouragement you need. You, in turn, can do the same for them. That mutual support makes the whole process feel lighter.",
                    "A fixed joint appointment helps, too. When both of you have agreed that Tuesday morning is training time, the slot becomes a natural part of the household's week. Other plans are arranged around it. Nobody has to renegotiate whether it is happening, because it already is, and that stability removes a lot of the friction that undermines good intentions.",
                    "Sharing the journey also adds an enjoyable dimension. You have someone to compare notes with, someone who understands why the third set of squats was a struggle and someone who is just as pleased as you are when you finally manage that exercise you had been working towards. Fitness stops being a private effort and becomes something you do together.",
                    "It can also draw you closer. Many couples say they enjoy the sessions as shared time, a chance to laugh, challenge each other and do something active in place of another evening on the sofa. For couples with busy lives, that quality time can be as valuable as the exercise itself.",
                    "A coach adds structure to all of this. Nick plans the session, keeps both of you on track and makes sure that the shared time is productive, enjoyable and safe. You do not have to organise anything. You simply turn up, ready to train."
                ],
                quote: "When someone else is waiting for you, the session happens. That is the whole secret.",
                take: "Training with a partner builds natural accountability, mutual encouragement and a shared routine that sticks."
            },
            {
                h: "Different levels, same session",
                stand: "Each of you works at your own level, with your own weights and progressions.",
                points: [
                    [
                        "Own weights",
                        "Heavier or lighter for each person, same exercise."
                    ],
                    [
                        "Own progressions",
                        "Easier or harder versions of each movement."
                    ],
                    [
                        "Own technique coaching",
                        "Corrections for each of you."
                    ],
                    [
                        "Own goals",
                        "Strength for one, balance for the other."
                    ]
                ],
                paras: [
                    "A very common worry among couples is that one of them is fitter, stronger or more experienced than the other. One partner may have trained for years, while the other has barely exercised in a decade. Will the session be too hard for one, or too easy for the other? In practice, this is exactly what a good coach is trained to handle.",
                    "The key is that you are doing the same session but not the same workout. Imagine a session built around squats, rows, presses and carries. Both of you perform each of those movements at the same time, but with different weights, different variations and different numbers of repetitions. One of you might squat to a chair with a light kettlebell while the other performs a deeper squat with a heavier one.",
                    "The coach moves between you, watching technique and adjusting the level for each person. If one partner is finding an exercise too easy, it can be made harder with a slower tempo, more load or a more challenging variation. If the other is struggling, it can be simplified or supported. Both of you feel stretched, and neither is left behind or held back.",
                    "Goals can differ, too. One partner might be working on strength and building muscle, while the other wants to improve balance and mobility. A good programme blends these into a shared session, with some exercises in common and others tailored to each person's aims. The result is a session that feels cohesive but personal.",
                    "This approach also removes the competitive pressure that sometimes creeps in. Because each of you has your own targets, there is nothing to win or lose against each other. You are each measured against your own progress, which makes the sessions encouraging rather than stressful.",
                    "Many couples are surprised by how well it works. They arrive expecting that one of them will feel awkward, and discover instead that the difference in ability becomes irrelevant, and that they enjoy watching each other improve."
                ],
                quote: "Same session, different workouts. Each of you is stretched, and neither is left behind.",
                take: "Partners can train together at completely different levels, with individual weights, progressions and technique coaching."
            },
            {
                h: "A healthier shared routine",
                stand: "Training together at home turns fitness into time spent with each other.",
                points: [
                    [
                        "Quality time",
                        "An active alternative to another evening on the sofa."
                    ],
                    [
                        "No gym crowds",
                        "Private, relaxed, and at your own pace."
                    ],
                    [
                        "Shared habits",
                        "Healthier choices become easier together."
                    ],
                    [
                        "At home",
                        "No travel, no waiting, no audience."
                    ]
                ],
                paras: [
                    "Many couples find that their lifestyle habits tend to move together. If one of you is stuck in a rut of long evenings on the sofa, the other often finds it easier to follow. If one of you starts making healthier choices, the other tends to benefit as well. Training together harnesses that tendency in a positive direction.",
                    "At home, it becomes a shared routine that you both look forward to. There is no hurried drive to the gym, no separate schedules to juggle and no feeling that exercise takes you away from each other. Instead, it brings you together, offering a regular, active time in each other's company that many couples find surprisingly special.",
                    "The privacy of your own home also makes a difference. Many people are uncomfortable training in front of strangers, and that discomfort can be even stronger when exercising with a partner. At home, you can laugh at the wobbly moments, enjoy the effort and not worry about who is watching. That relaxed atmosphere helps both of you to enjoy the process.",
                    "Healthy habits often spread beyond the session itself. Couples who train together frequently report that they begin cooking differently, walking more at weekends or going to bed earlier. Each small change supports the others, and because you are making them together, they are easier to sustain. A shared routine tends to reinforce itself.",
                    "It can also help during times of change. Couples facing retirement, an empty nest, recovery from illness or a general sense of slowing down often find that regular training gives structure and purpose to their week. It becomes something to plan around and look forward to, and a source of mutual encouragement when circumstances are difficult.",
                    "With a coach arranging the sessions, all the organisation is taken care of. You simply need to clear a little space, and the rest arrives at your door, including the equipment and the plan."
                ],
                quote: "Fitness stops being a chore and becomes a time you spend together.",
                take: "Training together at home builds a shared routine, strengthens healthy habits and gives you regular time with each other."
            },
            {
                h: "Friends and small groups too",
                stand: "Two friends, or a private group of three or four, can work together in the same way.",
                points: [
                    [
                        "Two friends",
                        "Share the cost and the motivation."
                    ],
                    [
                        "Small groups",
                        "Three or four people, in a home or venue you choose."
                    ],
                    [
                        "Family",
                        "Parents and adult children, or siblings."
                    ],
                    [
                        "Scaled exercises",
                        "Every person works at their own level."
                    ]
                ],
                paras: [
                    "Partner training is not just for couples. The same principles apply to two friends, a parent and an adult child, siblings, neighbours or colleagues who want to train together. If you have someone in your life who shares your goals or simply enjoys your company, there is a good chance that training together will suit you both.",
                    "Small groups of three or four work particularly well. They bring the social energy of a class without the crowd, and the personal attention of one-to-one coaching without the full cost. A friendly circle of neighbours, a few members of a walking group or a handful of friends from a book club can all form a natural training group.",
                    "The sessions can take place at one person's home, in a shared garden or at a local venue, depending on what suits the group. The coach brings all the equipment, so there is nothing to organise beyond finding a space. For groups, a slightly larger area is helpful, but a good-sized living room or garden is usually plenty.",
                    "Exercises are scaled for each person, as in a partner session. The group may perform the same movement at the same time, but each person uses their own weight, range and variation. This makes it possible for people of different ages, experience and fitness to train together comfortably, without anyone feeling out of place.",
                    "The cost is shared, which brings coaching within reach of more people. A group of four starts at £800 in total, which works out at £200 each. Partner packages start at £640 for 8 sessions. For many people, that makes private coaching a realistic option, particularly when combined with the added benefits of company and mutual encouragement.",
                    "If you are thinking of training with someone, the simplest next step is a free conversation. Tell Nick who you have in mind, where you would like to train and what you hope to achieve, and he will explain how it could work in practice."
                ],
                quote: "A little company makes the effort lighter, the habit stronger and the cost lower.",
                take: "Friends, relatives and small groups can train together privately, sharing the cost and the motivation."
            }
        ]
    }
};
}),"[project]/src/lib/articleLongD.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


// Long-form chapters, part D.
__turbopack_context__.s([
    "longD",
    ()=>longD
]);
const longD = {
    "balance-and-mobility-for-over-50s": {
        standfirst: "Moving freely and staying steady are the quiet foundations of independence. Both can be trained at any age, and the earlier you give them attention, the longer they serve you.",
        faq: [
            [
                "What is the difference between balance and mobility?",
                "Balance is your ability to stay steady, whether standing still or moving. Mobility is how freely your joints move through their range. They work together, and both can be trained."
            ],
            [
                "Is it safe to start if I have stiff joints?",
                "Usually, yes, if you begin gently. Slow, controlled movement often eases stiffness over time. If you have a diagnosed condition or an injury, speak to your GP or physiotherapist first."
            ],
            [
                "How long before I notice a difference?",
                "Many people feel looser within a few weeks of regular practice. Balance tends to improve more gradually over a couple of months."
            ]
        ],
        chapters: [
            {
                h: "Why they matter",
                stand: "Moving freely and staying steady underpin almost everything you do.",
                points: [
                    [
                        "Getting up from the floor",
                        "Needs mobility, strength and balance together."
                    ],
                    [
                        "Stairs and kerbs",
                        "Steadiness on one leg at a time."
                    ],
                    [
                        "Uneven ground",
                        "Fast, small adjustments in the ankles and hips."
                    ],
                    [
                        "Hobbies",
                        "Golf, gardening, walking and dancing all rely on both."
                    ]
                ],
                paras: [
                    "When we think about fitness, we usually think about heart, lungs and muscles. Balance and mobility rarely get a mention, yet they quietly shape how we live. They determine whether you can get down onto the floor to play with a grandchild and get back up again, whether you can step onto a bus without a second thought and whether you feel safe walking the dog along an uneven path.",
                    "Balance is the ability to stay upright and steady, whether standing still or in motion. It relies on a remarkable coordination between your eyes, your inner ear and the sensors in your feet and joints, all feeding information to your brain, which then tells your muscles how to respond. When that system works well, you do not notice it. When it falters, even slightly, everyday life feels more precarious.",
                    "Mobility is how freely your joints move through their natural range. Stiff hips, tight shoulders and a rigid spine do not just feel uncomfortable. They change how you move, often forcing other parts of your body to compensate. Over time, that can lead to aches, awkward movement and a growing reluctance to do things that used to feel easy.",
                    "Together, balance and mobility support the activities that make life enjoyable. Golf needs a mobile spine and hips. Gardening needs the ability to kneel, bend and rise. Travelling involves steps, luggage and cobbled streets. Walking in the hills calls for steady ankles and confident footing. If these capacities fade, our world quietly shrinks.",
                    "There is also a safety dimension. Falls become more common and more serious as we age, and good balance, supported by strong legs, is one of the best defences. Even small improvements in steadiness can reduce the risk of a stumble becoming a fall.",
                    "The encouraging part is that both qualities can be improved. They are skills, and like any skill they respond to regular, sensible practice. You do not need to be an athlete or spend hours exercising. A few minutes of well-chosen movement, done often, can make a real difference to how you feel and how safely you move."
                ],
                quote: "You rarely notice balance and mobility until they falter. Training them keeps that from happening.",
                take: "Balance and mobility support independence, safety and the activities you enjoy, and both can be improved."
            },
            {
                h: "Both can be trained",
                stand: "Like strength, balance and mobility respond to regular, well-coached practice.",
                points: [
                    [
                        "Mobility",
                        "Gentle, controlled movement through the full range of each joint."
                    ],
                    [
                        "Balance",
                        "Progressive challenges, from supported to unsupported."
                    ],
                    [
                        "Strength",
                        "Strong legs and hips make balance easier."
                    ],
                    [
                        "Regularity",
                        "Short and often beats long and rare."
                    ]
                ],
                paras: [
                    "There is a common assumption that stiffness and unsteadiness are simply part of getting older, to be put up with rather than tackled. It is true that some changes with age are unavoidable, but a good deal of what we experience as ageing is actually the result of doing less. When we stop moving through our full range, joints stiffen. When we stop challenging our balance, it fades.",
                    "The reverse is also true. When you begin to move more fully and to practise balance regularly, your body responds. Joints loosen, muscles lengthen, reactions sharpen and confidence grows. These changes do not require dramatic effort. They come from consistent, thoughtful practice over weeks and months.",
                    "Mobility training is usually gentle. It might involve slow, controlled circles of the shoulders, hips and ankles, spinal rotations, stretches for the calves and hamstrings, and movements that take your joints through their comfortable range. The emphasis is on control and smoothness, not on pushing into discomfort. Most people find the sessions pleasant, even soothing.",
                    "Balance training progresses in stages. It often begins with exercises performed near a support, such as standing on one leg beside a counter. As confidence grows, the support is reduced, the base is narrowed or the movement becomes more dynamic. The aim is always to challenge you just beyond your comfort zone, without ever putting you at risk.",
                    "Strength underpins both. Strong legs, hips and core muscles stabilise your joints and give you the power to correct a wobble. For that reason, a good programme combines mobility, balance and strength work rather than treating them as separate subjects.",
                    "A coach can make this much easier. Seeing someone demonstrate an exercise, receiving small corrections and having the difficulty adjusted to suit you takes away much of the uncertainty. It also means that progress is steady and safe, which is exactly what you want when working on balance."
                ],
                quote: "Much of what feels like ageing is actually doing less. The good news is that it can be reversed.",
                take: "Balance and mobility improve with regular, gentle practice, supported by leg and hip strength."
            },
            {
                h: "Start gently",
                stand: "Begin with simple, controlled movements and learn them well.",
                points: [
                    [
                        "Shoulder and hip circles",
                        "Slow and smooth, as a warm-up."
                    ],
                    [
                        "Spinal rotations",
                        "A gentle twist from a seated or standing position."
                    ],
                    [
                        "Calf and hamstring stretches",
                        "Held steadily, never forced."
                    ],
                    [
                        "Supported one-leg stands",
                        "Near a counter, for a few seconds."
                    ]
                ],
                paras: [
                    "If you are new to this kind of training, the best advice is the simplest: begin gently. The movements that improve balance and mobility are not complicated, and they work best when performed slowly and with attention. There is no benefit in rushing, and a great deal of benefit in doing a few things well.",
                    "A good place to start is with a short routine of joint-friendly movements. Stand or sit tall and draw slow circles with your shoulders, forwards and then backwards. Rotate your hips gently, as though drawing a circle with your belt buckle. Roll your ankles in each direction. These simple movements warm and lubricate your joints and remind your body how to move freely.",
                    "Add some gentle stretches for the muscles that tend to tighten with age. The calves, the backs of the thighs and the front of the hips often benefit most. Hold each stretch for around twenty to thirty seconds, breathing steadily, and stop at the point of mild tension rather than discomfort. Stretching should feel like release, never like strain.",
                    "Then introduce a little balance practice. Stand beside a sturdy surface and lift one foot just off the floor for a few seconds. Repeat on the other side. Over time, you can hold the position for longer, use less support or turn your head slowly while you balance. Each of these small changes adds a quiet challenge.",
                    "Aim for around ten minutes to begin with, three or four days a week. That is enough to start making a difference without feeling like a burden. You can build up gradually if you wish, but many people find that this modest routine is easy to sustain and delivers lasting benefits.",
                    "Throughout, pay attention to how you feel. Mild effort and a sense of stretch are fine. Sharp pain, dizziness or a feeling of instability are signals to stop. The goal is steady, comfortable progress, and the best sessions are the ones that leave you feeling better than when you began."
                ],
                quote: "Progress is about doing a little more over weeks, not pushing hard in a single session.",
                take: "Start with ten gentle minutes, three or four days a week, and progress slowly in small, comfortable steps."
            },
            {
                h: "Talk to a professional",
                stand: "If you have a medical condition or injury, get advice first, and then train with confidence.",
                points: [
                    [
                        "Your GP",
                        "Can advise on whether exercise is suitable and what to avoid."
                    ],
                    [
                        "A physiotherapist",
                        "Can assess specific problems and suggest exercises."
                    ],
                    [
                        "A coach",
                        "Can plan and supervise safe progression."
                    ],
                    [
                        "A private chat",
                        "Your history is discussed before any training."
                    ]
                ],
                paras: [
                    "For most people, gentle balance and mobility work is safe and beneficial. But everyone's body is different, and some situations call for professional advice before you begin. If you have a diagnosed medical condition, such as a heart problem, high blood pressure, osteoporosis, a neurological condition or diabetes, it is sensible to talk to your GP first.",
                    "The same applies if you have had a recent injury, surgery or a fall, or if you suffer from regular dizziness, joint pain or unexplained weakness. Your GP can tell you whether exercise is appropriate, which movements to avoid and whether you would benefit from a referral to a physiotherapist or another specialist.",
                    "A physiotherapist can be particularly valuable if you have a specific problem, such as a painful shoulder, a replaced joint or recurring balance difficulties. They can assess exactly what is going on, treat it and provide a programme of exercises tailored to your condition. Once they are happy for you to progress, a coach can help you continue safely.",
                    "Working with a personal trainer can complement this care. A good coach will begin by discussing your history privately and carefully, asking about any conditions, injuries or concerns. They will take on board any advice from your GP or physiotherapist and plan sessions accordingly, adjusting exercises and intensity to keep you safe while you build strength and confidence.",
                    "It can be reassuring to know that someone is watching your technique and that exercises can be modified instantly if something does not feel right. Many people find that this support gives them the confidence to try movements that they would have avoided alone.",
                    "None of this should put you off. The vast majority of people benefit enormously from improving their balance and mobility, and a little professional guidance at the start simply makes the process smoother. If you would like to talk it through, the free 15-minute conversation is a relaxed way to begin."
                ],
                quote: "A little professional guidance at the start makes everything that follows safer and more confident.",
                take: "If you have a condition or injury, speak to your GP or physio first, then train with a coach who knows your history."
            }
        ]
    },
    "from-scotland-to-dubai-to-devon": {
        standfirst: "Twenty-three years of coaching, from Scotland to a decade with private clients in Dubai and now to homes across East Devon. This is the story of how those years shape the way Nick Kelly coaches today.",
        faq: [
            [
                "How long has Nick been coaching?",
                "Nick began coaching in 2003, which makes 23 years of experience, including ten years with private clients in Dubai."
            ],
            [
                "Where does Nick work now?",
                "Nick is based in Axminster and brings personal training to clients' homes and gardens across East Devon, West Dorset and South Somerset, as well as online."
            ],
            [
                "What qualifications does Nick hold?",
                "Nick is a YMCA Level 3 qualified personal trainer, coaching mainly over-40s."
            ]
        ],
        chapters: [
            {
                h: "It began in 2003",
                stand: "Nick started coaching in Scotland, learning how different people train and what each needs.",
                points: [
                    [
                        "2003",
                        "The year coaching began."
                    ],
                    [
                        "Scotland",
                        "Where the foundations were laid."
                    ],
                    [
                        "All kinds of people",
                        "Different ages, goals and starting points."
                    ],
                    [
                        "A craft",
                        "Learning to watch, listen and adapt."
                    ]
                ],
                paras: [
                    "Every coach has a beginning, and Nick Kelly's started in Scotland in 2003. It was the start of a career that would eventually span more than two decades and two very different parts of the world. In those early years, the work was simple in outline: help people to move better, get stronger and feel more confident in their bodies. The craft of doing it well took much longer to learn.",
                    "The early years of any coaching career are a kind of apprenticeship. You learn the theory, you gain your qualifications and you begin to work with real people, and you quickly discover that real people do not behave like textbook examples. One client's shoulder does not move the way the diagram says it should. Another is nervous, another distracted and another pushing too hard. Each of them needs something slightly different from you.",
                    "That is where the habits that still shape Nick's work were formed. He learned to watch closely, to listen carefully to what clients said and, equally, to what they did not say. He learned that a session plan is only a starting point, and that the best coaching happens when you respond to the person in front of you rather than the page in front of you.",
                    "Working with a wide variety of people taught another lesson. Different ages, different backgrounds and different goals each bring their own challenges. A young athlete preparing for a season has little in common with someone returning to exercise after an illness. Learning to speak to each in a way that made sense to them was as important as learning any exercise.",
                    "These years also built an understanding of how motivation works in practice. People rarely fail because they do not know what to do. They struggle with routine, confidence, time and life getting in the way. A good coach is as much a supporter and problem-solver as a technician, and that insight began to take shape early on.",
                    "By the time Nick looked towards the next chapter of his career, he had built a solid foundation: technical knowledge, practical experience and a genuine curiosity about people. All of it would be tested, and refined, in a very different setting."
                ],
                quote: "Real people do not behave like textbook examples. Learning to coach them is the craft.",
                take: "Coaching began in Scotland in 2003, where Nick learned to watch, listen and adapt to each individual."
            },
            {
                h: "Ten years in Dubai",
                stand: "A decade with private clients, where discretion and high standards were expected.",
                points: [
                    [
                        "Private clients",
                        "One-to-one coaching, often at home."
                    ],
                    [
                        "High standards",
                        "Preparation, punctuality and attention to detail."
                    ],
                    [
                        "Discretion",
                        "Privacy treated as a basic professional courtesy."
                    ],
                    [
                        "Variety",
                        "A mix of backgrounds, languages and goals."
                    ]
                ],
                paras: [
                    "The next chapter took Nick to Dubai, where he spent ten years working with private clients. It was a very different environment from the one in which he had started, and in many ways it was a demanding school. Clients there expected a high standard of service, and they were not shy about saying so. Punctuality, preparation and attention to detail were not optional extras. They were the baseline.",
                    "Working privately meant that sessions often took place in clients' own homes, gardens or buildings, rather than in a busy gym. That shaped the way Nick worked. He learned to carry the right equipment, to set up quickly and professionally in any space, and to make the session feel calm and unhurried from the first minute. Many of the habits that make an at-home session run smoothly today were refined in those years.",
                    "Discretion was another cornerstone. Clients needed to know that what they shared about their health, their worries and their goals would go no further. That sense of privacy and trust is vital in any coaching relationship, and it remains central to how Nick works. People tend to be most honest, and make the most progress, when they feel completely safe.",
                    "The clients themselves were wonderfully varied. Dubai is home to people from all over the world, and working with them meant adapting to different cultures, expectations and ways of communicating. Some wanted rigorous, structured programmes. Others needed gentle encouragement. Learning to read each person, and to adjust your approach accordingly, is a skill that no course can fully teach.",
                    "Over a decade, there is a great deal of time for a coach to deepen their understanding. Long-term relationships with clients allowed Nick to see how people change over years, not just weeks: how their goals evolve, how setbacks are overcome and how consistent, patient work produces results that look dramatic only in hindsight.",
                    "By the end of those ten years, Nick had not only a wealth of practical experience but also a clear sense of the kind of coaching he valued: personal, discreet, thoughtful and built around the individual. It was a philosophy he was keen to bring home."
                ],
                quote: "Discretion, high standards and personal attention were expected. They became the way I coach.",
                take: "A decade of private coaching in Dubai shaped Nick's focus on preparation, discretion and personal attention."
            },
            {
                h: "Why East Devon",
                stand: "Now based in Axminster, Nick brings that experience to clients' doors, with all the equipment.",
                points: [
                    [
                        "Axminster",
                        "Home base in East Devon."
                    ],
                    [
                        "Wider area",
                        "East Devon, West Dorset and South Somerset."
                    ],
                    [
                        "At your door",
                        "Homes, gardens and agreed spaces."
                    ],
                    [
                        "Online too",
                        "For clients further afield."
                    ]
                ],
                paras: [
                    "After a decade abroad, the move to East Devon was a return to a very different pace of life. Based in Axminster, Nick found himself in an area of rolling countryside, historic market towns, coastal paths and close communities. It was a place where many people value privacy, independence and doing things properly, qualities that sit comfortably with the kind of coaching he had spent his career developing.",
                    "What he noticed was a gap. In many of the towns and villages of East Devon, West Dorset and South Somerset, the nearest gym can be a real journey, and the options for experienced, personal coaching are limited. For people who were curious about exercise but did not want to drive for half an hour, or who felt uncomfortable in a busy gym, there was often nowhere suitable to turn.",
                    "The answer was to bring the coaching to them. Nick now travels to clients' homes and gardens across the area, with every piece of equipment needed for the session packed in the car. There is no gym to join and no kit to buy. All that is required is a little clear space and a willingness to begin.",
                    "It also suits the people he most enjoys working with. Many of his clients are over forty, some returning to exercise after a long break, others wanting to stay strong, steady and independent as the years go by. For them, a calm, private session at home, with a coach who has seen it all before, is often exactly what they were looking for.",
                    "For people outside the local area, or those who prefer to train from a distance, the same coaching is available online. Live video sessions allow Nick to watch technique, offer corrections and keep clients motivated, wherever they are. The approach is the same: personal, patient and tailored to the individual.",
                    "Looking back, the journey from Scotland to Dubai to Devon seems almost like a long preparation for this work. Each stage contributed something, and together they have produced a coach who is comfortable in any setting and focused on one thing: helping each person to feel stronger and more capable."
                ],
                quote: "I wanted to bring that level of personal service to people who had never had it on their doorstep.",
                take: "Based in Axminster, Nick travels across East Devon, West Dorset and South Somerset, and coaches online too."
            },
            {
                h: "Experience is judgement",
                stand: "The value of 23 years is not the number. It is knowing what to do next.",
                points: [
                    [
                        "When to push",
                        "Recognising when someone is ready for more."
                    ],
                    [
                        "When to adapt",
                        "Changing the plan when a body or a day calls for it."
                    ],
                    [
                        "When to reassure",
                        "Helping people trust what they can do."
                    ],
                    [
                        "When to refer",
                        "Knowing when a GP or physio is the right next step."
                    ]
                ],
                paras: [
                    "It is tempting to treat years of experience as a number on a profile, a figure to be compared with other trainers like a score. But the real value of twenty-three years is not the total. It is what those years have taught: a depth of judgement that is difficult to describe and impossible to learn from a textbook.",
                    "Judgement shows up in small decisions. It is knowing, from the way someone stands up at the start of a session, that their back is troubling them today and the plan needs to change. It is sensing that a client who says they are fine is actually tired and needs a gentler day. It is recognising that someone who insists they cannot do an exercise is in fact capable of far more than they believe.",
                    "That last point is perhaps the most rewarding. Many people arrive with a low opinion of what their body can do, shaped by years of inactivity, injury or discouragement. A coach with experience can see beyond that. By setting tasks that are challenging but achievable, and by celebrating each small success, they help clients to rediscover their own capability.",
                    "Equally, experience teaches caution. Knowing when not to push is as important as knowing when to push. It means taking pain seriously, respecting limits and recognising when a problem is beyond the scope of training and needs a GP or physiotherapist. That humility protects clients, and it builds the trust on which good coaching depends.",
                    "Experience also brings calm. Having seen many situations, from nerves to setbacks to unexpected obstacles, a seasoned coach does not become flustered. They respond steadily, and that steadiness is contagious. Clients often say that they feel at ease the moment a session begins, because they sense they are in safe hands.",
                    "If you would like to experience that for yourself, the first step is simple. A free 15-minute conversation lets you ask questions, share your goals and see whether Nick's approach feels right for you, with no obligation at all."
                ],
                quote: "Twenty-three years is not a number to be proud of. It is a way of seeing what each person needs.",
                take: "Experience means judgement: knowing when to push, when to adapt and when someone can do more than they think."
            }
        ]
    },
    "what-happens-on-a-free-fitness-consultation": {
        standfirst: "The free 15-minute consultation is the easiest way to find out whether coaching is right for you. It is a relaxed conversation with no obligation and no hard sell. Here is what to expect.",
        faq: [
            [
                "Is the consultation really free?",
                "Yes. It is a free 15-minute conversation with no obligation, and no pressure to book anything afterwards."
            ],
            [
                "Does it take place in person?",
                "It is usually a short phone or video call, which makes it quick and convenient. If you prefer, you can arrange to talk it through in another way."
            ],
            [
                "What if I am not sure I am ready?",
                "That is exactly what the call is for. Many people are unsure, and talking it through often makes the next step clearer, whichever way you decide."
            ]
        ],
        chapters: [
            {
                h: "A conversation, not a sales pitch",
                stand: "A chance to talk about your goals, and for both of us to decide whether working together makes sense.",
                points: [
                    [
                        "Relaxed",
                        "No scripts, no hard sell."
                    ],
                    [
                        "Two-way",
                        "You ask as many questions as I do."
                    ],
                    [
                        "No obligation",
                        "You are free to walk away."
                    ],
                    [
                        "Honest",
                        "If it is not right for you, I will say so."
                    ]
                ],
                paras: [
                    "Many people hesitate to book a consultation because they are afraid of a sales pitch. They imagine being cornered into signing up for something they are not sure about, or being made to feel awkward if they say no. It is an understandable worry, and it is exactly why the free consultation is designed to feel completely different.",
                    "The call is a conversation. It is a chance for you to talk about what you would like to achieve, to describe your life and your history with exercise, and to ask whatever questions are on your mind. It is equally a chance for Nick to listen, to understand what you need and to decide honestly whether he can help.",
                    "That last point matters. A good coach does not take on every client who asks. If your goals fall outside what Nick can offer, or if another approach would suit you better, he will say so. That honesty is part of what makes the consultation useful, and it is why you can trust the advice you receive at the end of it.",
                    "There is no script, and no pressure to commit on the call. You are welcome to think things over, talk to a partner or friend, and return in a few days or weeks if you would like to. Many people do exactly that. The aim is for you to make a decision that feels right, in your own time, rather than to hurry you into one.",
                    "The tone is friendly and informal. You do not need to prepare a speech or have clear goals in mind. Some people arrive with a very specific aim, such as preparing for a hiking holiday. Others simply say that they would like to feel better and are not sure where to start. Both are perfectly good starting points.",
                    "In short, think of the consultation as a chat with someone who knows a great deal about exercise and genuinely wants to help. If it leads to coaching, wonderful. If it does not, you will still have some useful ideas and a clearer sense of your options."
                ],
                quote: "There is no pressure to continue. The call is as much for you to decide as it is for me.",
                take: "The consultation is a relaxed, honest conversation, with no obligation and no hard sell."
            },
            {
                h: "What we'll cover",
                stand: "Your goals, your routine, what has not stuck before and what suits you best.",
                points: [
                    [
                        "Your goals",
                        "What you would like to be able to do."
                    ],
                    [
                        "Your routine",
                        "Your week, your commitments, your energy."
                    ],
                    [
                        "Your history",
                        "Past attempts, injuries and health conditions."
                    ],
                    [
                        "Your options",
                        "In person at home, online, or a mix."
                    ]
                ],
                paras: [
                    "Fifteen minutes is a short time, so the conversation is focused on the things that matter most. It begins with you and what you would like to achieve. Do you want to feel stronger, steadier or more energetic? Are you preparing for something specific, such as a holiday, a hike or a family occasion? Or is it simply a general wish to look after yourself better?",
                    "Next, the talk turns to your routine. What does a typical week look like for you? When do you have the most energy? How much time could you realistically set aside for exercise? Answering these questions honestly helps to design a plan that fits into your life rather than one that demands a complete overhaul. A programme you can follow always beats a perfect one you cannot.",
                    "Nick will also ask about your history with exercise. Have you tried things in the past that did not stick, and why? Have you had injuries, surgery or health conditions that need to be taken into account? Understanding what has worked and what has not saves a great deal of time later on, and it ensures that the plan avoids the pitfalls you have encountered before.",
                    "Practical matters follow. Where do you live, and is it within the area Nick covers in person? Would you prefer to train at home, in the garden or online? Do you have any space available, and would you like to train alone, with a partner or with friends? None of these are obstacles. They simply shape what is offered.",
                    "There will also be time for your questions, which are just as important as his. You might want to ask about prices, what a typical session looks like, what equipment is used or how progress is measured. Every question is welcome, and straight answers are part of the deal.",
                    "By the end of the fifteen minutes, both of you should have a clear picture of what you are looking for and whether coaching is likely to deliver it."
                ],
                quote: "Fifteen minutes is enough to understand your goals, your week and what is likely to work.",
                take: "We cover your goals, your routine, your history and whether in-person or online coaching suits you best."
            },
            {
                h: "What you'll leave with",
                stand: "A clear idea of what a sensible plan looks like, and what to do next, if you want to.",
                points: [
                    [
                        "A sensible plan",
                        "The shape of what working together could look like."
                    ],
                    [
                        "The right option",
                        "In person, online, one-to-one or shared."
                    ],
                    [
                        "Straight answers",
                        "Including what it costs and what it involves."
                    ],
                    [
                        "A next step",
                        "Or none, if that is your choice."
                    ]
                ],
                paras: [
                    "At the end of the consultation, you should feel that you know where you stand. That does not mean you will necessarily have decided to start coaching. It means you will have a clear picture of what is on offer, whether it suits you and what the sensible next step would be.",
                    "The first thing you will leave with is an outline of a sensible plan. Based on what you have said, Nick will describe what a programme might look like: how often you might train, what kind of exercises would feature, how the sessions would progress and what results you could realistically expect over the first few months. It is not a detailed programme, but it gives you a clear sense of the approach.",
                    "You will also have a view on which option fits you best. In-person sessions at home suit many people, but online coaching can be a better choice if you live further away or prefer to train in your own time. Partner or small-group sessions might be appropriate if you would like to share the cost and the motivation. Hearing these options laid out, with an honest recommendation, makes the decision much easier.",
                    "Straight answers on practicalities come too. You will know what the packages involve, how much they cost, what is included and how scheduling works. There should be no mystery and no small print, so that if you do decide to continue, you do so with your eyes open.",
                    "Finally, you will have a next step, if you want one. For some people that means booking a first session. For others it means thinking about it for a while, or speaking to their GP, or mentioning it to a partner. All of those are fine. The consultation is not designed to hurry you, only to give you what you need to decide.",
                    "Many people say that the most valuable thing they take from the call is simple reassurance. The idea of starting can seem daunting, and hearing a calm, practical explanation of how it works often turns anxiety into anticipation."
                ],
                quote: "You should finish the call knowing exactly where you stand, and what you could do next.",
                take: "You will leave with a sensible outline, the right option for you, straight answers and a clear next step."
            },
            {
                h: "How to prepare",
                stand: "There is nothing to prepare, though a little thought about the future can help.",
                points: [
                    [
                        "Nothing required",
                        "Just a phone or video link and fifteen minutes."
                    ],
                    [
                        "Think ahead",
                        "What would you like to do in six months?"
                    ],
                    [
                        "Jot down questions",
                        "So nothing is forgotten on the call."
                    ],
                    [
                        "A quiet moment",
                        "Somewhere you can talk comfortably."
                    ]
                ],
                paras: [
                    "The reassuring news about preparing for a free consultation is that you really do not need to do anything. There is no questionnaire to complete, no medical record to find and no fitness test to pass. You simply need fifteen minutes, a phone or a video link and a willingness to talk about yourself.",
                    "That said, a little reflection beforehand can make the conversation even more useful. A good question to ask yourself is this: what would you like to be able to do in six months that feels difficult today? It might be climbing a flight of stairs without pausing, walking a favourite route with ease, playing with grandchildren on the floor or simply feeling more energetic. Whatever it is, having a sense of it helps to focus the discussion.",
                    "It may also help to think about what has got in the way before. Was it time, motivation, pain, confidence or not knowing what to do? Being honest about the obstacles you have faced will help Nick to plan around them. There is no judgement attached to any answer. Most people have tried and stopped more than once, and that experience is useful rather than embarrassing.",
                    "If you have any health conditions, injuries or medication that might be relevant, have a rough idea of what to say. You do not need to remember every detail, and you will not be asked to provide medical records. The aim is simply to give enough information to plan sensibly and safely, and to know whether it would be wise to speak to your GP first.",
                    "Jotting down a few questions is a good idea. During a short call, it is easy to forget the things you meant to ask. Whether it is about prices, what to wear, how much space you need or what happens if you miss a session, write it down and bring it along.",
                    "Finally, choose a quiet moment and a comfortable spot, so that you can talk freely. Then relax. The call is meant to be easy, and Nick will guide the conversation gently. When you are ready, you can arrange your free consultation and take the first step."
                ],
                quote: "Think about what you would like to be able to do in six months. That is all the preparation you need.",
                take: "No preparation is needed. A few questions and a sense of your goals will make the call even more useful."
            }
        ]
    }
};
}),"[project]/src/lib/blogPhotos.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "blogPhoto",
    ()=>blogPhoto
]);
// One picture per article, shared by the library and the article pages.
const photos = {
    "personal-trainer-cost-devon": "/photos/nick-courtyard.jpg",
    "balance-exercises-for-older-adults": "/photos/nick-older-client.jpg",
    "best-exercise-for-over-60s": "/photos/nick-suspension-client.jpg",
    "fitness-after-50": "/photos/client-overhead.jpg",
    "no-gym-membership-needed": "/photos/kit-garden.jpg",
    "how-to-choose-a-personal-trainer": "/photos/nick-client-portrait.jpg",
    "getting-back-into-exercise-after-years-away": "/photos/client-bosu.jpg",
    "personal-trainer-east-devon-what-to-expect": "/photos/client-window.jpg",
    "building-consistency-when-motivation-disappears": "/photos/coast-press.jpg",
    "effective-training-without-a-home-gym": "/photos/coast-bands.jpg",
    "online-personal-training-how-it-works": "/photos/client-pushup-home.jpg",
    "couples-and-partner-personal-training-at-home": "/photos/partner-medball.jpg",
    "balance-and-mobility-for-over-50s": "/photos/client-mobility.jpg",
    "from-scotland-to-dubai-to-devon": "/images/nick-real.jpg",
    "what-happens-on-a-free-fitness-consultation": "/photos/coast-look.jpg"
};
const blogPhoto = (slug)=>photos[slug] ?? "/photos/coast-lift.jpg";
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/src/app/blog/[slug]/page.js [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/blog/[slug]/page.js [app-rsc] (ecmascript)"));
}),"[project]/src/app/favicon.ico (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/favicon.117ezoe8m31dk.ico" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),"[project]/src/app/icon.svg (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/icon.0-2_s662qo1ii.svg" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1grszfj3qs5py._.js.map