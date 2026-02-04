try {
    ! function() {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            e = (new t.Error).stack;
        e && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[e] = "02b6bd80-fa3d-4da1-8ea5-ea92efe3047d", t._sentryDebugIdIdentifier = "sentry-dbid-02b6bd80-fa3d-4da1-8ea5-ea92efe3047d")
    }()
} catch (t) {}
"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [463], {
        3433: (t, e, n) => {
            n.d(e, {
                A: () => F
            });
            var r = n(12115),
                o = n(29722),
                i = n(92798);

            function a(t) {
                try {
                    return t.matches(":focus-visible")
                } catch (t) {}
                return !1
            }
            var l = n(99129),
                s = n(11996),
                u = n(48189),
                c = n(59419),
                d = n(12938);
            class p {
                static create() {
                    return new p
                }
                static use() {
                    let t = (0, d.A)(p.create).current,
                        [e, n] = r.useState(!1);
                    return t.shouldMount = e, t.setShouldMount = n, r.useEffect(t.mountEffect, [e]), t
                }
                mount() {
                    return this.mounted || (this.mounted = function() {
                        let t, e, n = new Promise((n, r) => {
                            t = n, e = r
                        });
                        return n.resolve = t, n.reject = e, n
                    }(), this.shouldMount = !0, this.setShouldMount(this.shouldMount)), this.mounted
                }
                start() {
                    for (var t = arguments.length, e = Array(t), n = 0; n < t; n++) e[n] = arguments[n];
                    this.mount().then(() => {
                        var t;
                        return null == (t = this.ref.current) ? void 0 : t.start(...e)
                    })
                }
                stop() {
                    for (var t = arguments.length, e = Array(t), n = 0; n < t; n++) e[n] = arguments[n];
                    this.mount().then(() => {
                        var t;
                        return null == (t = this.ref.current) ? void 0 : t.stop(...e)
                    })
                }
                pulsate() {
                    for (var t = arguments.length, e = Array(t), n = 0; n < t; n++) e[n] = arguments[n];
                    this.mount().then(() => {
                        var t;
                        return null == (t = this.ref.current) ? void 0 : t.pulsate(...e)
                    })
                }
                constructor() {
                    this.mountEffect = () => {
                        this.shouldMount && !this.didMount && null !== this.ref.current && (this.didMount = !0, this.mounted.resolve())
                    }, this.ref = {
                        current: null
                    }, this.mounted = null, this.didMount = !1, this.shouldMount = !1, this.setShouldMount = null
                }
            }
            var h = n(21915),
                f = n(23929),
                g = n(65672),
                v = n(79319),
                y = n(96070);

            function m(t, e) {
                var n = Object.create(null);
                return t && r.Children.map(t, function(t) {
                    return t
                }).forEach(function(t) {
                    n[t.key] = e && (0, r.isValidElement)(t) ? e(t) : t
                }), n
            }

            function b(t, e, n) {
                return null != n[e] ? n[e] : t.props[e]
            }
            var x = Object.values || function(t) {
                    return Object.keys(t).map(function(e) {
                        return t[e]
                    })
                },
                A = function(t) {
                    function e(e, n) {
                        var r = t.call(this, e, n) || this,
                            o = r.handleExited.bind(function(t) {
                                if (void 0 === t) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
                                return t
                            }(r));
                        return r.state = {
                            contextValue: {
                                isMounting: !0
                            },
                            handleExited: o,
                            firstRender: !0
                        }, r
                    }(0, v.A)(e, t);
                    var n = e.prototype;
                    return n.componentDidMount = function() {
                        this.mounted = !0, this.setState({
                            contextValue: {
                                isMounting: !1
                            }
                        })
                    }, n.componentWillUnmount = function() {
                        this.mounted = !1
                    }, e.getDerivedStateFromProps = function(t, e) {
                        var n, o, i = e.children,
                            a = e.handleExited;
                        return {
                            children: e.firstRender ? m(t.children, function(e) {
                                return (0, r.cloneElement)(e, {
                                    onExited: a.bind(null, e),
                                    in: !0,
                                    appear: b(e, "appear", t),
                                    enter: b(e, "enter", t),
                                    exit: b(e, "exit", t)
                                })
                            }) : (Object.keys(o = function(t, e) {
                                function n(n) {
                                    return n in e ? e[n] : t[n]
                                }
                                t = t || {}, e = e || {};
                                var r, o = Object.create(null),
                                    i = [];
                                for (var a in t) a in e ? i.length && (o[a] = i, i = []) : i.push(a);
                                var l = {};
                                for (var s in e) {
                                    if (o[s])
                                        for (r = 0; r < o[s].length; r++) {
                                            var u = o[s][r];
                                            l[o[s][r]] = n(u)
                                        }
                                    l[s] = n(s)
                                }
                                for (r = 0; r < i.length; r++) l[i[r]] = n(i[r]);
                                return l
                            }(i, n = m(t.children))).forEach(function(e) {
                                var l = o[e];
                                if ((0, r.isValidElement)(l)) {
                                    var s = e in i,
                                        u = e in n,
                                        c = i[e],
                                        d = (0, r.isValidElement)(c) && !c.props.in;
                                    u && (!s || d) ? o[e] = (0, r.cloneElement)(l, {
                                        onExited: a.bind(null, l),
                                        in: !0,
                                        exit: b(l, "exit", t),
                                        enter: b(l, "enter", t)
                                    }) : u || !s || d ? u && s && (0, r.isValidElement)(c) && (o[e] = (0, r.cloneElement)(l, {
                                        onExited: a.bind(null, l),
                                        in: c.props.in,
                                        exit: b(l, "exit", t),
                                        enter: b(l, "enter", t)
                                    })) : o[e] = (0, r.cloneElement)(l, { in: !1
                                    })
                                }
                            }), o),
                            firstRender: !1
                        }
                    }, n.handleExited = function(t, e) {
                        var n = m(this.props.children);
                        t.key in n || (t.props.onExited && t.props.onExited(e), this.mounted && this.setState(function(e) {
                            var n = (0, g.A)({}, e.children);
                            return delete n[t.key], {
                                children: n
                            }
                        }))
                    }, n.render = function() {
                        var t = this.props,
                            e = t.component,
                            n = t.childFactory,
                            o = (0, f.A)(t, ["component", "childFactory"]),
                            i = this.state.contextValue,
                            a = x(this.state.children).map(n);
                        return (delete o.appear, delete o.enter, delete o.exit, null === e) ? r.createElement(y.A.Provider, {
                            value: i
                        }, a) : r.createElement(y.A.Provider, {
                            value: i
                        }, r.createElement(e, o, a))
                    }, e
                }(r.Component);
            A.propTypes = {}, A.defaultProps = {
                component: "div",
                childFactory: function(t) {
                    return t
                }
            };
            var S = n(47616),
                w = n(23462),
                M = n(95155),
                I = n(672);
            let z = (0, I.A)("MuiTouchRipple", ["root", "ripple", "rippleVisible", "ripplePulsate", "child", "childLeaving", "childPulsate"]);

            function E() {
                let t = (0, h._)(["\n  0% {\n    transform: scale(0);\n    opacity: 0.1;\n  }\n\n  100% {\n    transform: scale(1);\n    opacity: 0.3;\n  }\n"]);
                return E = function() {
                    return t
                }, t
            }

            function P() {
                let t = (0, h._)(["\n  0% {\n    opacity: 1;\n  }\n\n  100% {\n    opacity: 0;\n  }\n"]);
                return P = function() {
                    return t
                }, t
            }

            function R() {
                let t = (0, h._)(["\n  0% {\n    transform: scale(1);\n  }\n\n  50% {\n    transform: scale(0.92);\n  }\n\n  100% {\n    transform: scale(1);\n  }\n"]);
                return R = function() {
                    return t
                }, t
            }

            function B() {
                let t = (0, h._)(["\n  opacity: 0;\n  position: absolute;\n\n  &.", " {\n    opacity: 0.3;\n    transform: scale(1);\n    animation-name: ", ";\n    animation-duration: ", "ms;\n    animation-timing-function: ", ";\n  }\n\n  &.", " {\n    animation-duration: ", "ms;\n  }\n\n  & .", " {\n    opacity: 1;\n    display: block;\n    width: 100%;\n    height: 100%;\n    border-radius: 50%;\n    background-color: currentColor;\n  }\n\n  & .", " {\n    opacity: 0;\n    animation-name: ", ";\n    animation-duration: ", "ms;\n    animation-timing-function: ", ";\n  }\n\n  & .", " {\n    position: absolute;\n    /* @noflip */\n    left: 0px;\n    top: 0;\n    animation-name: ", ";\n    animation-duration: 2500ms;\n    animation-timing-function: ", ";\n    animation-iteration-count: infinite;\n    animation-delay: 200ms;\n  }\n"]);
                return B = function() {
                    return t
                }, t
            }
            let C = (0, w.i7)(E()),
                j = (0, w.i7)(P()),
                k = (0, w.i7)(R()),
                T = (0, l.Ay)("span", {
                    name: "MuiTouchRipple",
                    slot: "Root"
                })({
                    overflow: "hidden",
                    pointerEvents: "none",
                    position: "absolute",
                    zIndex: 0,
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0,
                    borderRadius: "inherit"
                }),
                W = (0, l.Ay)(function(t) {
                    let {
                        className: e,
                        classes: n,
                        pulsate: i = !1,
                        rippleX: a,
                        rippleY: l,
                        rippleSize: s,
                        in: u,
                        onExited: c,
                        timeout: d
                    } = t, [p, h] = r.useState(!1), f = (0, o.A)(e, n.ripple, n.rippleVisible, i && n.ripplePulsate), g = (0, o.A)(n.child, p && n.childLeaving, i && n.childPulsate);
                    return u || p || h(!0), r.useEffect(() => {
                        if (!u && null != c) {
                            let t = setTimeout(c, d);
                            return () => {
                                clearTimeout(t)
                            }
                        }
                    }, [c, u, d]), (0, M.jsx)("span", {
                        className: f,
                        style: {
                            width: s,
                            height: s,
                            top: -(s / 2) + l,
                            left: -(s / 2) + a
                        },
                        children: (0, M.jsx)("span", {
                            className: g
                        })
                    })
                }, {
                    name: "MuiTouchRipple",
                    slot: "Ripple"
                })(B(), z.rippleVisible, C, 550, t => {
                    let {
                        theme: e
                    } = t;
                    return e.transitions.easing.easeInOut
                }, z.ripplePulsate, t => {
                    let {
                        theme: e
                    } = t;
                    return e.transitions.duration.shorter
                }, z.child, z.childLeaving, j, 550, t => {
                    let {
                        theme: e
                    } = t;
                    return e.transitions.easing.easeInOut
                }, z.childPulsate, k, t => {
                    let {
                        theme: e
                    } = t;
                    return e.transitions.easing.easeInOut
                }),
                L = r.forwardRef(function(t, e) {
                    let {
                        center: n = !1,
                        classes: i = {},
                        className: a,
                        ...l
                    } = (0, s.b)({
                        props: t,
                        name: "MuiTouchRipple"
                    }), [u, c] = r.useState([]), d = r.useRef(0), p = r.useRef(null);
                    r.useEffect(() => {
                        p.current && (p.current(), p.current = null)
                    }, [u]);
                    let h = r.useRef(!1),
                        f = (0, S.A)(),
                        g = r.useRef(null),
                        v = r.useRef(null),
                        y = r.useCallback(t => {
                            let {
                                pulsate: e,
                                rippleX: n,
                                rippleY: r,
                                rippleSize: a,
                                cb: l
                            } = t;
                            c(t => [...t, (0, M.jsx)(W, {
                                classes: {
                                    ripple: (0, o.A)(i.ripple, z.ripple),
                                    rippleVisible: (0, o.A)(i.rippleVisible, z.rippleVisible),
                                    ripplePulsate: (0, o.A)(i.ripplePulsate, z.ripplePulsate),
                                    child: (0, o.A)(i.child, z.child),
                                    childLeaving: (0, o.A)(i.childLeaving, z.childLeaving),
                                    childPulsate: (0, o.A)(i.childPulsate, z.childPulsate)
                                },
                                timeout: 550,
                                pulsate: e,
                                rippleX: n,
                                rippleY: r,
                                rippleSize: a
                            }, d.current)]), d.current += 1, p.current = l
                        }, [i]),
                        m = r.useCallback(function() {
                            let t, e, r, o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                                i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                                a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
                                {
                                    pulsate: l = !1,
                                    center: s = n || i.pulsate,
                                    fakeElement: u = !1
                                } = i;
                            if ((null == o ? void 0 : o.type) === "mousedown" && h.current) {
                                h.current = !1;
                                return
                            }(null == o ? void 0 : o.type) === "touchstart" && (h.current = !0);
                            let c = u ? null : v.current,
                                d = c ? c.getBoundingClientRect() : {
                                    width: 0,
                                    height: 0,
                                    left: 0,
                                    top: 0
                                };
                            if (!s && void 0 !== o && (0 !== o.clientX || 0 !== o.clientY) && (o.clientX || o.touches)) {
                                let {
                                    clientX: n,
                                    clientY: r
                                } = o.touches && o.touches.length > 0 ? o.touches[0] : o;
                                t = Math.round(n - d.left), e = Math.round(r - d.top)
                            } else t = Math.round(d.width / 2), e = Math.round(d.height / 2);
                            s ? (r = Math.sqrt((2 * d.width ** 2 + d.height ** 2) / 3)) % 2 == 0 && (r += 1) : r = Math.sqrt((2 * Math.max(Math.abs((c ? c.clientWidth : 0) - t), t) + 2) ** 2 + (2 * Math.max(Math.abs((c ? c.clientHeight : 0) - e), e) + 2) ** 2), (null == o ? void 0 : o.touches) ? null === g.current && (g.current = () => {
                                y({
                                    pulsate: l,
                                    rippleX: t,
                                    rippleY: e,
                                    rippleSize: r,
                                    cb: a
                                })
                            }, f.start(80, () => {
                                g.current && (g.current(), g.current = null)
                            })) : y({
                                pulsate: l,
                                rippleX: t,
                                rippleY: e,
                                rippleSize: r,
                                cb: a
                            })
                        }, [n, y, f]),
                        b = r.useCallback(() => {
                            m({}, {
                                pulsate: !0
                            })
                        }, [m]),
                        x = r.useCallback((t, e) => {
                            if (f.clear(), (null == t ? void 0 : t.type) === "touchend" && g.current) {
                                g.current(), g.current = null, f.start(0, () => {
                                    x(t, e)
                                });
                                return
                            }
                            g.current = null, c(t => t.length > 0 ? t.slice(1) : t), p.current = e
                        }, [f]);
                    return r.useImperativeHandle(e, () => ({
                        pulsate: b,
                        start: m,
                        stop: x
                    }), [b, m, x]), (0, M.jsx)(T, {
                        className: (0, o.A)(z.root, i.root, a),
                        ref: v,
                        ...l,
                        children: (0, M.jsx)(A, {
                            component: null,
                            exit: !0,
                            children: u
                        })
                    })
                });
            var O = n(1356);

            function V(t) {
                return (0, O.Ay)("MuiButtonBase", t)
            }
            let D = (0, I.A)("MuiButtonBase", ["root", "disabled", "focusVisible"]),
                N = (0, l.Ay)("button", {
                    name: "MuiButtonBase",
                    slot: "Root"
                })({
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    boxSizing: "border-box",
                    WebkitTapHighlightColor: "transparent",
                    backgroundColor: "transparent",
                    outline: 0,
                    border: 0,
                    margin: 0,
                    borderRadius: 0,
                    padding: 0,
                    cursor: "pointer",
                    userSelect: "none",
                    verticalAlign: "middle",
                    MozAppearance: "none",
                    WebkitAppearance: "none",
                    textDecoration: "none",
                    color: "inherit",
                    "&::-moz-focus-inner": {
                        borderStyle: "none"
                    },
                    ["&.".concat(D.disabled)]: {
                        pointerEvents: "none",
                        cursor: "default"
                    },
                    "@media print": {
                        colorAdjust: "exact"
                    }
                });

            function _(t, e, n) {
                let r = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
                return (0, c.A)(o => (n && n(o), r || t[e](o), !0))
            }
            let F = r.forwardRef(function(t, e) {
                let n = (0, s.b)({
                        props: t,
                        name: "MuiButtonBase"
                    }),
                    {
                        action: l,
                        centerRipple: d = !1,
                        children: h,
                        className: f,
                        component: g = "button",
                        disabled: v = !1,
                        disableRipple: y = !1,
                        disableTouchRipple: m = !1,
                        focusRipple: b = !1,
                        focusVisibleClassName: x,
                        LinkComponent: A = "a",
                        onBlur: S,
                        onClick: w,
                        onContextMenu: I,
                        onDragLeave: z,
                        onFocus: E,
                        onFocusVisible: P,
                        onKeyDown: R,
                        onKeyUp: B,
                        onMouseDown: C,
                        onMouseLeave: j,
                        onMouseUp: k,
                        onTouchEnd: T,
                        onTouchMove: W,
                        onTouchStart: O,
                        tabIndex: D = 0,
                        TouchRippleProps: F,
                        touchRippleRef: H,
                        type: U,
                        ...X
                    } = n,
                    q = r.useRef(null),
                    K = p.use(),
                    Y = (0, u.A)(K.ref, H),
                    [J, $] = r.useState(!1);
                v && J && $(!1), r.useImperativeHandle(l, () => ({
                    focusVisible: () => {
                        $(!0), q.current.focus()
                    }
                }), []);
                let G = K.shouldMount && !y && !v;
                r.useEffect(() => {
                    J && b && !y && K.pulsate()
                }, [y, b, J, K]);
                let Q = _(K, "start", C, m),
                    Z = _(K, "stop", I, m),
                    tt = _(K, "stop", z, m),
                    te = _(K, "stop", k, m),
                    tn = _(K, "stop", t => {
                        J && t.preventDefault(), j && j(t)
                    }, m),
                    tr = _(K, "start", O, m),
                    to = _(K, "stop", T, m),
                    ti = _(K, "stop", W, m),
                    ta = _(K, "stop", t => {
                        a(t.target) || $(!1), S && S(t)
                    }, !1),
                    tl = (0, c.A)(t => {
                        q.current || (q.current = t.currentTarget), a(t.target) && ($(!0), P && P(t)), E && E(t)
                    }),
                    ts = () => {
                        let t = q.current;
                        return g && "button" !== g && !("A" === t.tagName && t.href)
                    },
                    tu = (0, c.A)(t => {
                        b && !t.repeat && J && " " === t.key && K.stop(t, () => {
                            K.start(t)
                        }), t.target === t.currentTarget && ts() && " " === t.key && t.preventDefault(), R && R(t), t.target === t.currentTarget && ts() && "Enter" === t.key && !v && (t.preventDefault(), w && w(t))
                    }),
                    tc = (0, c.A)(t => {
                        b && " " === t.key && J && !t.defaultPrevented && K.stop(t, () => {
                            K.pulsate(t)
                        }), B && B(t), w && t.target === t.currentTarget && ts() && " " === t.key && !t.defaultPrevented && w(t)
                    }),
                    td = g;
                "button" === td && (X.href || X.to) && (td = A);
                let tp = {};
                if ("button" === td) {
                    let t = !!X.formAction;
                    tp.type = void 0 !== U || t ? U : "button", tp.disabled = v
                } else X.href || X.to || (tp.role = "button"), v && (tp["aria-disabled"] = v);
                let th = (0, u.A)(e, q),
                    tf = { ...n,
                        centerRipple: d,
                        component: g,
                        disabled: v,
                        disableRipple: y,
                        disableTouchRipple: m,
                        focusRipple: b,
                        tabIndex: D,
                        focusVisible: J
                    },
                    tg = (t => {
                        let {
                            disabled: e,
                            focusVisible: n,
                            focusVisibleClassName: r,
                            classes: o
                        } = t, a = (0, i.A)({
                            root: ["root", e && "disabled", n && "focusVisible"]
                        }, V, o);
                        return n && r && (a.root += " ".concat(r)), a
                    })(tf);
                return (0, M.jsxs)(N, {
                    as: td,
                    className: (0, o.A)(tg.root, f),
                    ownerState: tf,
                    onBlur: ta,
                    onClick: w,
                    onContextMenu: Z,
                    onFocus: tl,
                    onKeyDown: tu,
                    onKeyUp: tc,
                    onMouseDown: Q,
                    onMouseLeave: tn,
                    onMouseUp: te,
                    onDragLeave: tt,
                    onTouchEnd: to,
                    onTouchMove: ti,
                    onTouchStart: tr,
                    ref: th,
                    tabIndex: v ? -1 : D,
                    type: U,
                    ...tp,
                    ...X,
                    children: [h, G ? (0, M.jsx)(L, {
                        ref: Y,
                        center: d,
                        ...F
                    }) : null]
                })
            })
        },
        12938: (t, e, n) => {
            n.d(e, {
                A: () => i
            });
            var r = n(12115);
            let o = {};

            function i(t, e) {
                let n = r.useRef(o);
                return n.current === o && (n.current = t(e)), n
            }
        },
        15085: (t, e, n) => {
            n.d(e, {
                A: () => r
            });
            let r = n(21496).A
        },
        18250: (t, e, n) => {
            n.d(e, {
                A: () => s
            });
            var r = n(51546),
                o = n(85509),
                i = n(3072),
                a = n(95155);

            function l(t) {
                let e = (0, r.tT)(t);
                return t !== e && e.styles ? (e.styles.match(/^@layer\s+[^{]*$/) || (e.styles = "@layer global{".concat(e.styles, "}")), e) : t
            }
            let s = function(t) {
                let {
                    styles: e,
                    themeId: n,
                    defaultTheme: r = {}
                } = t, s = (0, i.A)(r), u = n && s[n] || s, c = "function" == typeof e ? e(u) : e;
                return u.modularCssLayers && (c = Array.isArray(c) ? c.map(t => "function" == typeof t ? l(t(u)) : l(t)) : l(c)), (0, a.jsx)(o.A, {
                    styles: c
                })
            }
        },
        21496: (t, e, n) => {
            n.d(e, {
                A: () => l
            });
            var r, o = n(12115);
            let i = 0,
                a = { ...r || (r = n.t(o, 2))
                }.useId;

            function l(t) {
                if (void 0 !== a) {
                    let e = a();
                    return null != t ? t : e
                }
                let [e, n] = o.useState(t), r = t || e;
                return o.useEffect(() => {
                    null == e && (i += 1, n("mui-".concat(i)))
                }, [e]), r
            }
        },
        23086: (t, e, n) => {
            n.d(e, {
                A: () => i
            });
            var r = n(12115),
                o = n(97420);
            let i = function(t) {
                let e = r.useRef(t);
                return (0, o.A)(() => {
                    e.current = t
                }), r.useRef(function() {
                    for (var t = arguments.length, n = Array(t), r = 0; r < t; r++) n[r] = arguments[r];
                    return (0, e.current)(...n)
                }).current
            }
        },
        23929: (t, e, n) => {
            n.d(e, {
                A: () => r
            });

            function r(t, e) {
                if (null == t) return {};
                var n = {};
                for (var r in t)
                    if (({}).hasOwnProperty.call(t, r)) {
                        if (-1 !== e.indexOf(r)) continue;
                        n[r] = t[r]
                    }
                return n
            }
        },
        35991: (t, e, n) => {
            n.d(e, {
                A: () => x
            });
            var r = n(12115),
                o = n(29722),
                i = n(92798),
                a = n(96264),
                l = n(99129),
                s = n(65378),
                u = n(11996),
                c = n(59171),
                d = n(47301),
                p = n(672),
                h = n(1356);

            function f(t) {
                return (0, h.Ay)("MuiTypography", t)
            }(0, p.A)("MuiTypography", ["root", "h1", "h2", "h3", "h4", "h5", "h6", "subtitle1", "subtitle2", "body1", "body2", "inherit", "button", "caption", "overline", "alignLeft", "alignRight", "alignCenter", "alignJustify", "noWrap", "gutterBottom", "paragraph"]);
            var g = n(95155);
            let v = {
                    primary: !0,
                    secondary: !0,
                    error: !0,
                    info: !0,
                    success: !0,
                    warning: !0,
                    textPrimary: !0,
                    textSecondary: !0,
                    textDisabled: !0
                },
                y = (0, a.Dg)(),
                m = (0, l.Ay)("span", {
                    name: "MuiTypography",
                    slot: "Root",
                    overridesResolver: (t, e) => {
                        let {
                            ownerState: n
                        } = t;
                        return [e.root, n.variant && e[n.variant], "inherit" !== n.align && e["align".concat((0, c.A)(n.align))], n.noWrap && e.noWrap, n.gutterBottom && e.gutterBottom, n.paragraph && e.paragraph]
                    }
                })((0, s.A)(t => {
                    var e;
                    let {
                        theme: n
                    } = t;
                    return {
                        margin: 0,
                        variants: [{
                            props: {
                                variant: "inherit"
                            },
                            style: {
                                font: "inherit",
                                lineHeight: "inherit",
                                letterSpacing: "inherit"
                            }
                        }, ...Object.entries(n.typography).filter(t => {
                            let [e, n] = t;
                            return "inherit" !== e && n && "object" == typeof n
                        }).map(t => {
                            let [e, n] = t;
                            return {
                                props: {
                                    variant: e
                                },
                                style: n
                            }
                        }), ...Object.entries(n.palette).filter((0, d.A)()).map(t => {
                            let [e] = t;
                            return {
                                props: {
                                    color: e
                                },
                                style: {
                                    color: (n.vars || n).palette[e].main
                                }
                            }
                        }), ...Object.entries((null == (e = n.palette) ? void 0 : e.text) || {}).filter(t => {
                            let [, e] = t;
                            return "string" == typeof e
                        }).map(t => {
                            let [e] = t;
                            return {
                                props: {
                                    color: "text".concat((0, c.A)(e))
                                },
                                style: {
                                    color: (n.vars || n).palette.text[e]
                                }
                            }
                        }), {
                            props: t => {
                                let {
                                    ownerState: e
                                } = t;
                                return "inherit" !== e.align
                            },
                            style: {
                                textAlign: "var(--Typography-textAlign)"
                            }
                        }, {
                            props: t => {
                                let {
                                    ownerState: e
                                } = t;
                                return e.noWrap
                            },
                            style: {
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap"
                            }
                        }, {
                            props: t => {
                                let {
                                    ownerState: e
                                } = t;
                                return e.gutterBottom
                            },
                            style: {
                                marginBottom: "0.35em"
                            }
                        }, {
                            props: t => {
                                let {
                                    ownerState: e
                                } = t;
                                return e.paragraph
                            },
                            style: {
                                marginBottom: 16
                            }
                        }]
                    }
                })),
                b = {
                    h1: "h1",
                    h2: "h2",
                    h3: "h3",
                    h4: "h4",
                    h5: "h5",
                    h6: "h6",
                    subtitle1: "h6",
                    subtitle2: "h6",
                    body1: "p",
                    body2: "p",
                    inherit: "p"
                },
                x = r.forwardRef(function(t, e) {
                    let {
                        color: n,
                        ...r
                    } = (0, u.b)({
                        props: t,
                        name: "MuiTypography"
                    }), a = !v[n], l = y({ ...r,
                        ...a && {
                            color: n
                        }
                    }), {
                        align: s = "inherit",
                        className: d,
                        component: p,
                        gutterBottom: h = !1,
                        noWrap: x = !1,
                        paragraph: A = !1,
                        variant: S = "body1",
                        variantMapping: w = b,
                        ...M
                    } = l, I = { ...l,
                        align: s,
                        color: n,
                        className: d,
                        component: p,
                        gutterBottom: h,
                        noWrap: x,
                        paragraph: A,
                        variant: S,
                        variantMapping: w
                    }, z = p || (A ? "p" : w[S] || b[S]) || "span", E = (t => {
                        let {
                            align: e,
                            gutterBottom: n,
                            noWrap: r,
                            paragraph: o,
                            variant: a,
                            classes: l
                        } = t, s = {
                            root: ["root", a, "inherit" !== t.align && "align".concat((0, c.A)(e)), n && "gutterBottom", r && "noWrap", o && "paragraph"]
                        };
                        return (0, i.A)(s, f, l)
                    })(I);
                    return (0, g.jsx)(m, {
                        as: z,
                        ref: e,
                        className: (0, o.A)(E.root, d),
                        ...M,
                        ownerState: I,
                        style: { ..."inherit" !== s && {
                                "--Typography-textAlign": s
                            },
                            ...M.style
                        }
                    })
                })
        },
        37721: (t, e, n) => {
            n.d(e, {
                A: () => R
            });
            var r = n(12115),
                o = n(29722),
                i = n(85158),
                a = n(92798),
                l = n(15085),
                s = n(57203),
                u = n(99129),
                c = n(65378),
                d = n(11996),
                p = n(3433),
                h = n(60192),
                f = n(59171),
                g = n(47301),
                v = n(672),
                y = n(1356);

            function m(t) {
                return (0, y.Ay)("MuiButton", t)
            }
            let b = (0, v.A)("MuiButton", ["root", "text", "textInherit", "textPrimary", "textSecondary", "textSuccess", "textError", "textInfo", "textWarning", "outlined", "outlinedInherit", "outlinedPrimary", "outlinedSecondary", "outlinedSuccess", "outlinedError", "outlinedInfo", "outlinedWarning", "contained", "containedInherit", "containedPrimary", "containedSecondary", "containedSuccess", "containedError", "containedInfo", "containedWarning", "disableElevation", "focusVisible", "disabled", "colorInherit", "colorPrimary", "colorSecondary", "colorSuccess", "colorError", "colorInfo", "colorWarning", "textSizeSmall", "textSizeMedium", "textSizeLarge", "outlinedSizeSmall", "outlinedSizeMedium", "outlinedSizeLarge", "containedSizeSmall", "containedSizeMedium", "containedSizeLarge", "sizeMedium", "sizeSmall", "sizeLarge", "fullWidth", "startIcon", "endIcon", "icon", "iconSizeSmall", "iconSizeMedium", "iconSizeLarge", "loading", "loadingWrapper", "loadingIconPlaceholder", "loadingIndicator", "loadingPositionCenter", "loadingPositionStart", "loadingPositionEnd"]),
                x = r.createContext({}),
                A = r.createContext(void 0);
            var S = n(95155);
            let w = [{
                    props: {
                        size: "small"
                    },
                    style: {
                        "& > *:nth-of-type(1)": {
                            fontSize: 18
                        }
                    }
                }, {
                    props: {
                        size: "medium"
                    },
                    style: {
                        "& > *:nth-of-type(1)": {
                            fontSize: 20
                        }
                    }
                }, {
                    props: {
                        size: "large"
                    },
                    style: {
                        "& > *:nth-of-type(1)": {
                            fontSize: 22
                        }
                    }
                }],
                M = (0, u.Ay)(p.A, {
                    shouldForwardProp: t => (0, s.A)(t) || "classes" === t,
                    name: "MuiButton",
                    slot: "Root",
                    overridesResolver: (t, e) => {
                        let {
                            ownerState: n
                        } = t;
                        return [e.root, e[n.variant], e["".concat(n.variant).concat((0, f.A)(n.color))], e["size".concat((0, f.A)(n.size))], e["".concat(n.variant, "Size").concat((0, f.A)(n.size))], "inherit" === n.color && e.colorInherit, n.disableElevation && e.disableElevation, n.fullWidth && e.fullWidth, n.loading && e.loading]
                    }
                })((0, c.A)(t => {
                    let {
                        theme: e
                    } = t, n = "light" === e.palette.mode ? e.palette.grey[300] : e.palette.grey[800], r = "light" === e.palette.mode ? e.palette.grey.A100 : e.palette.grey[700];
                    return { ...e.typography.button,
                        minWidth: 64,
                        padding: "6px 16px",
                        border: 0,
                        borderRadius: (e.vars || e).shape.borderRadius,
                        transition: e.transitions.create(["background-color", "box-shadow", "border-color", "color"], {
                            duration: e.transitions.duration.short
                        }),
                        "&:hover": {
                            textDecoration: "none"
                        },
                        ["&.".concat(b.disabled)]: {
                            color: (e.vars || e).palette.action.disabled
                        },
                        variants: [{
                            props: {
                                variant: "contained"
                            },
                            style: {
                                color: "var(--variant-containedColor)",
                                backgroundColor: "var(--variant-containedBg)",
                                boxShadow: (e.vars || e).shadows[2],
                                "&:hover": {
                                    boxShadow: (e.vars || e).shadows[4],
                                    "@media (hover: none)": {
                                        boxShadow: (e.vars || e).shadows[2]
                                    }
                                },
                                "&:active": {
                                    boxShadow: (e.vars || e).shadows[8]
                                },
                                ["&.".concat(b.focusVisible)]: {
                                    boxShadow: (e.vars || e).shadows[6]
                                },
                                ["&.".concat(b.disabled)]: {
                                    color: (e.vars || e).palette.action.disabled,
                                    boxShadow: (e.vars || e).shadows[0],
                                    backgroundColor: (e.vars || e).palette.action.disabledBackground
                                }
                            }
                        }, {
                            props: {
                                variant: "outlined"
                            },
                            style: {
                                padding: "5px 15px",
                                border: "1px solid currentColor",
                                borderColor: "var(--variant-outlinedBorder, currentColor)",
                                backgroundColor: "var(--variant-outlinedBg)",
                                color: "var(--variant-outlinedColor)",
                                ["&.".concat(b.disabled)]: {
                                    border: "1px solid ".concat((e.vars || e).palette.action.disabledBackground)
                                }
                            }
                        }, {
                            props: {
                                variant: "text"
                            },
                            style: {
                                padding: "6px 8px",
                                color: "var(--variant-textColor)",
                                backgroundColor: "var(--variant-textBg)"
                            }
                        }, ...Object.entries(e.palette).filter((0, g.A)()).map(t => {
                            let [n] = t;
                            return {
                                props: {
                                    color: n
                                },
                                style: {
                                    "--variant-textColor": (e.vars || e).palette[n].main,
                                    "--variant-outlinedColor": (e.vars || e).palette[n].main,
                                    "--variant-outlinedBorder": e.alpha((e.vars || e).palette[n].main, .5),
                                    "--variant-containedColor": (e.vars || e).palette[n].contrastText,
                                    "--variant-containedBg": (e.vars || e).palette[n].main,
                                    "@media (hover: hover)": {
                                        "&:hover": {
                                            "--variant-containedBg": (e.vars || e).palette[n].dark,
                                            "--variant-textBg": e.alpha((e.vars || e).palette[n].main, (e.vars || e).palette.action.hoverOpacity),
                                            "--variant-outlinedBorder": (e.vars || e).palette[n].main,
                                            "--variant-outlinedBg": e.alpha((e.vars || e).palette[n].main, (e.vars || e).palette.action.hoverOpacity)
                                        }
                                    }
                                }
                            }
                        }), {
                            props: {
                                color: "inherit"
                            },
                            style: {
                                color: "inherit",
                                borderColor: "currentColor",
                                "--variant-containedBg": e.vars ? e.vars.palette.Button.inheritContainedBg : n,
                                "@media (hover: hover)": {
                                    "&:hover": {
                                        "--variant-containedBg": e.vars ? e.vars.palette.Button.inheritContainedHoverBg : r,
                                        "--variant-textBg": e.alpha((e.vars || e).palette.text.primary, (e.vars || e).palette.action.hoverOpacity),
                                        "--variant-outlinedBg": e.alpha((e.vars || e).palette.text.primary, (e.vars || e).palette.action.hoverOpacity)
                                    }
                                }
                            }
                        }, {
                            props: {
                                size: "small",
                                variant: "text"
                            },
                            style: {
                                padding: "4px 5px",
                                fontSize: e.typography.pxToRem(13)
                            }
                        }, {
                            props: {
                                size: "large",
                                variant: "text"
                            },
                            style: {
                                padding: "8px 11px",
                                fontSize: e.typography.pxToRem(15)
                            }
                        }, {
                            props: {
                                size: "small",
                                variant: "outlined"
                            },
                            style: {
                                padding: "3px 9px",
                                fontSize: e.typography.pxToRem(13)
                            }
                        }, {
                            props: {
                                size: "large",
                                variant: "outlined"
                            },
                            style: {
                                padding: "7px 21px",
                                fontSize: e.typography.pxToRem(15)
                            }
                        }, {
                            props: {
                                size: "small",
                                variant: "contained"
                            },
                            style: {
                                padding: "4px 10px",
                                fontSize: e.typography.pxToRem(13)
                            }
                        }, {
                            props: {
                                size: "large",
                                variant: "contained"
                            },
                            style: {
                                padding: "8px 22px",
                                fontSize: e.typography.pxToRem(15)
                            }
                        }, {
                            props: {
                                disableElevation: !0
                            },
                            style: {
                                boxShadow: "none",
                                "&:hover": {
                                    boxShadow: "none"
                                },
                                ["&.".concat(b.focusVisible)]: {
                                    boxShadow: "none"
                                },
                                "&:active": {
                                    boxShadow: "none"
                                },
                                ["&.".concat(b.disabled)]: {
                                    boxShadow: "none"
                                }
                            }
                        }, {
                            props: {
                                fullWidth: !0
                            },
                            style: {
                                width: "100%"
                            }
                        }, {
                            props: {
                                loadingPosition: "center"
                            },
                            style: {
                                transition: e.transitions.create(["background-color", "box-shadow", "border-color"], {
                                    duration: e.transitions.duration.short
                                }),
                                ["&.".concat(b.loading)]: {
                                    color: "transparent"
                                }
                            }
                        }]
                    }
                })),
                I = (0, u.Ay)("span", {
                    name: "MuiButton",
                    slot: "StartIcon",
                    overridesResolver: (t, e) => {
                        let {
                            ownerState: n
                        } = t;
                        return [e.startIcon, n.loading && e.startIconLoadingStart, e["iconSize".concat((0, f.A)(n.size))]]
                    }
                })(t => {
                    let {
                        theme: e
                    } = t;
                    return {
                        display: "inherit",
                        marginRight: 8,
                        marginLeft: -4,
                        variants: [{
                            props: {
                                size: "small"
                            },
                            style: {
                                marginLeft: -2
                            }
                        }, {
                            props: {
                                loadingPosition: "start",
                                loading: !0
                            },
                            style: {
                                transition: e.transitions.create(["opacity"], {
                                    duration: e.transitions.duration.short
                                }),
                                opacity: 0
                            }
                        }, {
                            props: {
                                loadingPosition: "start",
                                loading: !0,
                                fullWidth: !0
                            },
                            style: {
                                marginRight: -8
                            }
                        }, ...w]
                    }
                }),
                z = (0, u.Ay)("span", {
                    name: "MuiButton",
                    slot: "EndIcon",
                    overridesResolver: (t, e) => {
                        let {
                            ownerState: n
                        } = t;
                        return [e.endIcon, n.loading && e.endIconLoadingEnd, e["iconSize".concat((0, f.A)(n.size))]]
                    }
                })(t => {
                    let {
                        theme: e
                    } = t;
                    return {
                        display: "inherit",
                        marginRight: -4,
                        marginLeft: 8,
                        variants: [{
                            props: {
                                size: "small"
                            },
                            style: {
                                marginRight: -2
                            }
                        }, {
                            props: {
                                loadingPosition: "end",
                                loading: !0
                            },
                            style: {
                                transition: e.transitions.create(["opacity"], {
                                    duration: e.transitions.duration.short
                                }),
                                opacity: 0
                            }
                        }, {
                            props: {
                                loadingPosition: "end",
                                loading: !0,
                                fullWidth: !0
                            },
                            style: {
                                marginLeft: -8
                            }
                        }, ...w]
                    }
                }),
                E = (0, u.Ay)("span", {
                    name: "MuiButton",
                    slot: "LoadingIndicator"
                })(t => {
                    let {
                        theme: e
                    } = t;
                    return {
                        display: "none",
                        position: "absolute",
                        visibility: "visible",
                        variants: [{
                            props: {
                                loading: !0
                            },
                            style: {
                                display: "flex"
                            }
                        }, {
                            props: {
                                loadingPosition: "start"
                            },
                            style: {
                                left: 14
                            }
                        }, {
                            props: {
                                loadingPosition: "start",
                                size: "small"
                            },
                            style: {
                                left: 10
                            }
                        }, {
                            props: {
                                variant: "text",
                                loadingPosition: "start"
                            },
                            style: {
                                left: 6
                            }
                        }, {
                            props: {
                                loadingPosition: "center"
                            },
                            style: {
                                left: "50%",
                                transform: "translate(-50%)",
                                color: (e.vars || e).palette.action.disabled
                            }
                        }, {
                            props: {
                                loadingPosition: "end"
                            },
                            style: {
                                right: 14
                            }
                        }, {
                            props: {
                                loadingPosition: "end",
                                size: "small"
                            },
                            style: {
                                right: 10
                            }
                        }, {
                            props: {
                                variant: "text",
                                loadingPosition: "end"
                            },
                            style: {
                                right: 6
                            }
                        }, {
                            props: {
                                loadingPosition: "start",
                                fullWidth: !0
                            },
                            style: {
                                position: "relative",
                                left: -10
                            }
                        }, {
                            props: {
                                loadingPosition: "end",
                                fullWidth: !0
                            },
                            style: {
                                position: "relative",
                                right: -10
                            }
                        }]
                    }
                }),
                P = (0, u.Ay)("span", {
                    name: "MuiButton",
                    slot: "LoadingIconPlaceholder"
                })({
                    display: "inline-block",
                    width: "1em",
                    height: "1em"
                }),
                R = r.forwardRef(function(t, e) {
                    let n = r.useContext(x),
                        s = r.useContext(A),
                        u = (0, i.A)(n, t),
                        c = (0, d.b)({
                            props: u,
                            name: "MuiButton"
                        }),
                        {
                            children: p,
                            color: g = "primary",
                            component: v = "button",
                            className: y,
                            disabled: b = !1,
                            disableElevation: w = !1,
                            disableFocusRipple: R = !1,
                            endIcon: B,
                            focusVisibleClassName: C,
                            fullWidth: j = !1,
                            id: k,
                            loading: T = null,
                            loadingIndicator: W,
                            loadingPosition: L = "center",
                            size: O = "medium",
                            startIcon: V,
                            type: D,
                            variant: N = "text",
                            ..._
                        } = c,
                        F = (0, l.A)(k),
                        H = null != W ? W : (0, S.jsx)(h.default, {
                            "aria-labelledby": F,
                            color: "inherit",
                            size: 16
                        }),
                        U = { ...c,
                            color: g,
                            component: v,
                            disabled: b,
                            disableElevation: w,
                            disableFocusRipple: R,
                            fullWidth: j,
                            loading: T,
                            loadingIndicator: H,
                            loadingPosition: L,
                            size: O,
                            type: D,
                            variant: N
                        },
                        X = (t => {
                            let {
                                color: e,
                                disableElevation: n,
                                fullWidth: r,
                                size: o,
                                variant: i,
                                loading: l,
                                loadingPosition: s,
                                classes: u
                            } = t, c = {
                                root: ["root", l && "loading", i, "".concat(i).concat((0, f.A)(e)), "size".concat((0, f.A)(o)), "".concat(i, "Size").concat((0, f.A)(o)), "color".concat((0, f.A)(e)), n && "disableElevation", r && "fullWidth", l && "loadingPosition".concat((0, f.A)(s))],
                                startIcon: ["icon", "startIcon", "iconSize".concat((0, f.A)(o))],
                                endIcon: ["icon", "endIcon", "iconSize".concat((0, f.A)(o))],
                                loadingIndicator: ["loadingIndicator"],
                                loadingWrapper: ["loadingWrapper"]
                            }, d = (0, a.A)(c, m, u);
                            return { ...u,
                                ...d
                            }
                        })(U),
                        q = (V || T && "start" === L) && (0, S.jsx)(I, {
                            className: X.startIcon,
                            ownerState: U,
                            children: V || (0, S.jsx)(P, {
                                className: X.loadingIconPlaceholder,
                                ownerState: U
                            })
                        }),
                        K = (B || T && "end" === L) && (0, S.jsx)(z, {
                            className: X.endIcon,
                            ownerState: U,
                            children: B || (0, S.jsx)(P, {
                                className: X.loadingIconPlaceholder,
                                ownerState: U
                            })
                        }),
                        Y = "boolean" == typeof T ? (0, S.jsx)("span", {
                            className: X.loadingWrapper,
                            style: {
                                display: "contents"
                            },
                            children: T && (0, S.jsx)(E, {
                                className: X.loadingIndicator,
                                ownerState: U,
                                children: H
                            })
                        }) : null;
                    return (0, S.jsxs)(M, {
                        ownerState: U,
                        className: (0, o.A)(n.className, X.root, y, s || ""),
                        component: v,
                        disabled: b || T,
                        focusRipple: !R,
                        focusVisibleClassName: (0, o.A)(X.focusVisible, C),
                        ref: e,
                        type: D,
                        id: T ? F : k,
                        ..._,
                        classes: X,
                        children: [q, "end" !== L && Y, p, "end" === L && Y, K]
                    })
                })
        },
        39830: (t, e, n) => {
            n.d(e, {
                A: () => l
            });
            var r = n(18250),
                o = n(42764),
                i = n(1593),
                a = n(95155);
            let l = function(t) {
                return (0, a.jsx)(r.A, { ...t,
                    defaultTheme: o.A,
                    themeId: i.A
                })
            }
        },
        47616: (t, e, n) => {
            n.d(e, {
                A: () => l
            });
            var r = n(12938),
                o = n(12115);
            let i = [];
            class a {
                static create() {
                    return new a
                }
                start(t, e) {
                    this.clear(), this.currentId = setTimeout(() => {
                        this.currentId = null, e()
                    }, t)
                }
                constructor() {
                    this.currentId = null, this.clear = () => {
                        null !== this.currentId && (clearTimeout(this.currentId), this.currentId = null)
                    }, this.disposeEffect = () => this.clear
                }
            }

            function l() {
                var t;
                let e = (0, r.A)(a.create).current;
                return t = e.disposeEffect, o.useEffect(t, i), e
            }
        },
        48189: (t, e, n) => {
            n.d(e, {
                A: () => r
            });
            let r = n(59542).A
        },
        59419: (t, e, n) => {
            n.d(e, {
                A: () => r
            });
            let r = n(23086).A
        },
        59542: (t, e, n) => {
            n.d(e, {
                A: () => o
            });
            var r = n(12115);

            function o() {
                for (var t = arguments.length, e = Array(t), n = 0; n < t; n++) e[n] = arguments[n];
                let o = r.useRef(void 0),
                    i = r.useCallback(t => {
                        let n = e.map(e => {
                            if (null == e) return null;
                            if ("function" == typeof e) {
                                let n = e(t);
                                return "function" == typeof n ? n : () => {
                                    e(null)
                                }
                            }
                            return e.current = t, () => {
                                e.current = null
                            }
                        });
                        return () => {
                            n.forEach(t => null == t ? void 0 : t())
                        }
                    }, e);
                return r.useMemo(() => e.every(t => null == t) ? null : t => {
                    o.current && (o.current(), o.current = void 0), null != t && (o.current = i(t))
                }, e)
            }
        },
        79319: (t, e, n) => {
            function r(t, e) {
                return (r = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, e) {
                    return t.__proto__ = e, t
                })(t, e)
            }

            function o(t, e) {
                t.prototype = Object.create(e.prototype), t.prototype.constructor = t, r(t, e)
            }
            n.d(e, {
                A: () => o
            })
        },
        85509: (t, e, n) => {
            n.d(e, {
                A: () => i
            });
            var r = n(23462),
                o = n(95155);

            function i(t) {
                let {
                    styles: e,
                    defaultTheme: n = {}
                } = t, i = "function" == typeof e ? t => e(null == t || 0 === Object.keys(t).length ? n : t) : e;
                return (0, o.jsx)(r.mL, {
                    styles: i
                })
            }
        },
        96070: (t, e, n) => {
            n.d(e, {
                A: () => r
            });
            let r = n(12115).createContext(null)
        },
        96264: (t, e, n) => {
            n.d(e, {
                Dg: () => l,
                Dp: () => a
            });
            var r = n(2962),
                o = n(39830),
                i = n(95155);

            function a(t) {
                return function(e) {
                    return (0, i.jsx)(o.A, {
                        styles: "function" == typeof t ? n => t({
                            theme: n,
                            ...e
                        }) : t
                    })
                }
            }

            function l() {
                return r.A
            }
        },
        97420: (t, e, n) => {
            n.d(e, {
                A: () => o
            });
            var r = n(12115);
            let o = "undefined" != typeof window ? r.useLayoutEffect : r.useEffect
        }
    }
]);