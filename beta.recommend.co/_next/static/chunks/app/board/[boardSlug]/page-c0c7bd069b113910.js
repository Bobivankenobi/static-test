try {
    ! function() {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            t = (new e.Error).stack;
        t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "7c27c8af-65fb-4316-80f9-37955ff5ab70", e._sentryDebugIdIdentifier = "sentry-dbid-7c27c8af-65fb-4316-80f9-37955ff5ab70")
    }()
} catch (e) {}(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [993], {
        26120: (e, t, i) => {
            "use strict";

            function a(e) {
                var t;
                let i = e.elementsDict ? function e(t) {
                    let i = {};
                    for (let a in t) {
                        let l = t[a];
                        if ("string" == typeof l) try {
                            let t = JSON.parse(l);
                            t && "object" == typeof t && !Array.isArray(t) ? i[a] = e(t) : i[a] = l
                        } catch (e) {
                            i[a] = l
                        } else "object" != typeof l || null === l || Array.isArray(l) ? i[a] = l : i[a] = e(l)
                    }
                    return i
                }(e.elementsDict) : {};
                return {
                    id: e.idContent,
                    slug: e.slug,
                    title: e.title,
                    elementsDict: i,
                    contentAssets: e.contentAssets,
                    templateCode: e.templateCode || (null == (t = e.contentTemplate) ? void 0 : t.code),
                    contentElements: e.contentElements || null
                }
            }
            i.d(t, {
                S: () => a
            })
        },
        44757: (e, t, i) => {
            "use strict";
            i.d(t, {
                default: () => p
            });
            var a = i(95155),
                l = i(1094);
            let n = {
                advertising_instagram_ad: l.qr,
                advertising_linkedin_ad: l.Kj,
                advertising_meta_ad: l.FM,
                advertising_display_ad: l.Wg,
                advertising_search_ad: l.c5,
                landing_page_simple: l.Pr,
                landing_page_product: l.mC,
                blog_blog_post: l.RN,
                blog_opinion_piece: l.Fs,
                blog_comparison_blog: l.wK,
                blog_instructional_post: l.Iv,
                blog_case_study: l.Qq,
                blog_listicle: l.wq,
                blog_linkedin_article: l.rS,
                blog_thought_leadership_article: l.$d,
                social_media_facebook: l.cO,
                social_media_instagram: l.YI,
                social_media_linkedin: l.SQ,
                social_media_pinterest: l.YF,
                social_media_reddit: l.o8,
                social_media_tiktok: l.O4,
                social_media_twitter: l.L3,
                pr_press_release: l.F1,
                pr_crisis_communication: l.Sz,
                pr_speaker_bio: l._n,
                pr_event_agenda: l.xi,
                strategy_content_calendar: l.Aq,
                strategy_campaign_brief: l.zm,
                strategy_white_paper_outline: l.qG,
                strategy_webinar_outline: l.pr,
                product_product_description: l.iy,
                products_product_bullets: l.j8,
                products_product_guide: l.iV,
                email_cold_email: l.bS,
                email_internal_communications: l.vR,
                email_investor_update_email: l.vR,
                email_media_pitch_email: l.TI,
                email_linkedin_inmail: l.vz,
                email_welcome_email: l.VX,
                email_promotional_email: l.Rz,
                email_newsletter: l.op
            };
            var r = i(9339);
            let o = (0, r.createServerReference)("409dea955fbf9677d1c838ad78b3fd70b186dbd748", r.callServer, void 0, r.findSourceMapURL, "createShareableLink"),
                s = (0, r.createServerReference)("40f8cbb8564afe59af4c73a5ab47c1a3d9c671ae1d", r.callServer, void 0, r.findSourceMapURL, "getSimilarContentAction");
            var c = i(12115),
                d = function(e) {
                    return e.EUR = "EUR", e.USD = "USD", e.HUF = "HUF", e.CZK = "CZK", e.CHF = "CHF", e.PLN = "PLN", e.DKK = "DKK", e.RON = "RON", e.SEK = "SEK", e.TRY = "TRY", e.BGN = "BGN", e.GBP = "GBP", e.MKD = "MKD", e
                }({});

            function u(e, t, i) {
                try {
                    let a = Number.parseFloat(e ? e.toString() : "0");
                    return new Intl.NumberFormat("EUR" === t ? "hr-HR" : i, {
                        currency: t,
                        style: "currency"
                    }).format(a)
                } catch (t) {
                    return Number.parseFloat(e ? e.toString() : "0").toFixed(2)
                }
            }
            var _ = i(26120);

            function m(e) {
                var t, i;
                let a = null == (t = e.contentAssets) ? void 0 : t.find(e => "Cover" === e.assetType);
                return {
                    id: e.id,
                    title: e.title || "",
                    image: null == a || null == (i = a.mediaFile) ? void 0 : i.url,
                    slug: e.slug
                }
            }

            function p(e) {
                var t, i, r, p, g, f, b;
                let y, {
                        content: v,
                        initialSimilarData: C
                    } = e,
                    h = (b = v.templateCode) ? n[b] : null,
                    [S, w] = (0, c.useState)(C.items),
                    [P, D] = (0, c.useState)(C.meta.currentPage),
                    [T, k] = (0, c.useState)(C.meta.currentPage < C.meta.totalPages),
                    [A, N] = (0, c.useState)(!1),
                    R = C.meta.perPage,
                    F = (0, c.useCallback)(async () => {
                        if (!A && T) {
                            N(!0);
                            try {
                                let e = P + 1,
                                    t = await s({
                                        idContent: v.id,
                                        page: e,
                                        perPage: R,
                                        enabled: !0
                                    });
                                if (t && Array.isArray(t.items)) {
                                    let i = t.items.map(_.S);
                                    w(e => [...e, ...i]), D(e);
                                    let a = e < t.meta.totalPages;
                                    k(a)
                                }
                            } finally {
                                N(!1)
                            }
                        }
                    }, [P, T, A, v.id, R]);
                if (!h) return null;
                let U = null == (t = v.contentAssets) ? void 0 : t.find(e => "Cover" === e.assetType),
                    x = (null == U || null == (i = U.mediaFile) ? void 0 : i.url) || null,
                    E = async (e, t) => {
                        try {
                            let i = await o({
                                slug: t || String(e),
                                idContent: v.id
                            });
                            setTimeout(() => {
                                window.open("/redirect/".concat(i), "_blank")
                            }, 100)
                        } catch (e) {
                            console.error("Failed to create shareable link:", e)
                        }
                    },
                    K = ((null == v || null == (r = v.elementsDict) ? void 0 : r.products) ? JSON.parse(v.elementsDict.products) : []).map(e => {
                        let t = e.oldPrice && e.price ? Math.round((e.oldPrice - e.price) / e.oldPrice * 100) : 0,
                            i = e.currency || d.EUR,
                            a = "hr-HR";
                        return { ...e,
                            discount: t,
                            price: u(e.price, i, a),
                            oldPrice: void 0 !== e.oldPrice ? u(e.oldPrice, i, a) : void 0
                        }
                    }),
                    L = S.map(m);
                if (null == (p = v.elementsDict) ? void 0 : p.CTA) {
                    let e = v.elementsDict.CTA;
                    if ("string" == typeof e) try {
                        e = JSON.parse(e)
                    } catch (t) {
                        e = void 0
                    }
                    e && (y = {
                        ctaLabel: (null == e ? void 0 : e.ctaCopy) || (null == e ? void 0 : e.ctaLabel),
                        ctaUrl: null == e ? void 0 : e.ctaUrl
                    })
                }
                let B = {
                    elementsDict: { ...v.elementsDict || {},
                        CTA: y,
                        products: K,
                        productCtaButtonText: null == (g = v.elementsDict) ? void 0 : g.productCtaButtonText,
                        productsTitle: null == (f = v.elementsDict) ? void 0 : f.productsTitle
                    },
                    contentAssets: v.contentAssets || [],
                    assetUrl: x,
                    assetType: x ? "image" : void 0,
                    onProductClick: E,
                    onButtonClick: () => {
                        var e;
                        let t = null == (e = v.elementsDict) ? void 0 : e.CTA;
                        if ("string" == typeof t) try {
                            t = JSON.parse(t)
                        } catch (e) {
                            console.warn("Failed to parse CTA data");
                            return
                        }
                        let i = null == t ? void 0 : t.ctaUrl;
                        i ? (i.startsWith("http://") || i.startsWith("https://") || (i = "https://" + i), window.open(i, "_blank")) : console.warn("CTA URL is not defined")
                    },
                    similarContent: L,
                    similarContentTitle: "<h2>Dodatna inspiracija</h2>",
                    onLoadMoreSimilarContent: F,
                    isLoadingMoreSimilarContent: A,
                    hasNextPageSimilarContent: T
                };
                return (0, a.jsx)("main", {
                    className: "flex flex-col text-gray-900 min-h-screen bg-white",
                    "data-sentry-component": "BoardPage",
                    "data-sentry-source-file": "BoardPage.tsx",
                    children: (0, a.jsx)(l.CX, {
                        templateCode: v.templateCode,
                        data: B,
                        "data-sentry-element": "NormalizeTemplate",
                        "data-sentry-source-file": "BoardPage.tsx"
                    })
                })
            }
        },
        79112: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 44757))
        }
    },
    e => {
        e.O(0, [18, 4, 277, 948, 463, 153, 441, 57, 358], () => e(e.s = 79112)), _N_E = e.O()
    }
]);