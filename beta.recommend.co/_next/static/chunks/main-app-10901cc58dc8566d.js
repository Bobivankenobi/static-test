try {
    ! function() {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            s = (new e.Error).stack;
        s && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[s] = "9e522786-ffa3-40cf-a3b4-bb3172dec625", e._sentryDebugIdIdentifier = "sentry-dbid-9e522786-ffa3-40cf-a3b4-bb3172dec625")
    }()
} catch (e) {}(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [358], {
        2330: (e, s, t) => {
            Promise.resolve().then(t.t.bind(t, 61304, 23)), Promise.resolve().then(t.t.bind(t, 78616, 23)), Promise.resolve().then(t.t.bind(t, 64777, 23)), Promise.resolve().then(t.t.bind(t, 57121, 23)), Promise.resolve().then(t.t.bind(t, 17837, 23)), Promise.resolve().then(t.t.bind(t, 74581, 23)), Promise.resolve().then(t.t.bind(t, 90484, 23)), Promise.resolve().then(t.bind(t, 86869))
        },
        19734: (e, s, t) => {
            "use strict";
            t.r(s), t.d(s, {
                onRouterTransitionStart: () => l
            });
            var r = t(544),
                n = t(81851),
                a = t(67264),
                i = t(68744);
            globalThis._sentryRewritesTunnelPath = void 0, globalThis.SENTRY_RELEASE = void 0, globalThis._sentryBasePath = void 0, globalThis._sentryNextJsVersion = "15.5.10", globalThis._sentryRewriteFramesAssetPrefixPath = "", globalThis._sentryAssetPrefix = void 0, globalThis._sentryExperimentalThirdPartyOriginStackFrames = void 0, globalThis._sentryRouteManifest = '{"dynamicRoutes":[{"path":"/board/:boardSlug","regex":"^/board/([^/]+)$","paramNames":["boardSlug"],"hasOptionalPrefix":false},{"path":"/redirect/:code","regex":"^/redirect/([^/]+)$","paramNames":["code"],"hasOptionalPrefix":false},{"path":"/u/:username","regex":"^/u/([^/]+)$","paramNames":["username"],"hasOptionalPrefix":false}],"staticRoutes":[{"path":"/"},{"path":"/test-sentry"},{"path":"/test-env-client"}],"isrRoutes":[]}';
            let o = i.v.NEXT_PUBLIC_RCMND_ENVIROMENT;
            ("production" === o || "green" === o) && r.TsN({
                dsn: "https://bcfbe0549790def1cdeaf132f8f8e635@o1052572.ingest.us.sentry.io/4510556469592064",
                environment: i.v.NEXT_PUBLIC_RCMND_ENVIROMENT,
                release: i.v.NEXT_PUBLIC_SENTRY_RELEASE,
                tracesSampleRate: .05,
                integrations: [n.d({
                    levels: ["warn", "error"]
                })],
                enableLogs: !0
            });
            let l = a.Nc
        },
        68744: (e, s, t) => {
            "use strict";
            t.d(s, {
                v: () => n
            });
            var r = t(41463);
            let n = {
                NEXT_PUBLIC_RCMND_ENVIROMENT: "staging",
                NEXT_PUBLIC_ROBOTS_ALLOW_CRAWLING: r.env.NEXT_PUBLIC_ROBOTS_ALLOW_CRAWLING,
                NEXT_PUBLIC_FRONTEND_URL: r.env.NEXT_PUBLIC_FRONTEND_URL,
                NEXT_PUBLIC_SENTRY_DSN: "https://bcfbe0549790def1cdeaf132f8f8e635@o1052572.ingest.us.sentry.io/4510556469592064",
                NEXT_PUBLIC_SENTRY_RELEASE: ""
            }
        }
    },
    e => {
        var s = s => e(e.s = s);
        e.O(0, [441, 57], () => (s(19734), s(83861), s(2330))), _N_E = e.O()
    }
]);