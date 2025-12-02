(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8974], {
        6594: (e, t, a) => {
            "use strict";
            a.r(t), a.d(t, {
                default: () => D
            });
            var s = a(5155),
                l = a(2115),
                r = a(5239),
                n = a(2619),
                i = a.n(n),
                c = a(5792),
                d = a(370),
                o = a(1358),
                m = a(9782);

            function x() {
                let e = ["/_MG_0268.webp", "/_MG_0296.webp", "/_MG_0303.webp", "/_MG_0307.webp", "/_MG_0312.webp", "/_MG_0336.webp", "/_MG_0354.webp", "/_MG_0355.webp", "/_MG_0464.webp"],
                    t = ["-rotate-1", "rotate-1", "-rotate-3"],
                    a = ["", "ml-2", "ml-2"];
                return (0, s.jsxs)("div", {
                    className: "w-full md:w-[58%] grid grid-cols-3 gap-2 md:gap-4 relative max-md:h-[20rem] max-md:overflow-hidden md:h-[40rem] lg:h-[50rem] md:order-1 md:ml-8 contain-paint",
                    children: [(0, s.jsx)("div", {
                        className: "w-full h-5 absolute -top-1 bg-white z-10 blur-[10px] md:hidden"
                    }), (0, s.jsx)("div", {
                        className: "w-full h-5 absolute -bottom-1 bg-white z-10 blur-[10px] md:hidden"
                    }), [0, 1, 2].map(n => (0, s.jsx)("div", {
                        className: "flex flex-col gap-4 animate-marquee md:".concat(t[n], " ").concat(a[n] ? "md:".concat(a[n]) : "", " ").concat(n % 2 == 1 ? "direction-down" : "direction-up"),
                        children: [...e, ...e].map((e, t) => (0, s.jsxs)(l.Fragment, {
                            children: [(0, s.jsx)(r.default, {
                                width: 500,
                                height: 500,
                                alt: " ",
                                src: e,
                                className: "h-auto w-auto rounded-2xl md:hidden",
                                loading: t < 3 ? "eager" : "lazy"
                            }), (0, s.jsx)("div", {
                                className: "relative w-full aspect-[3/4] hidden md:block",
                                children: (0, s.jsx)(r.default, {
                                    fill: !0,
                                    alt: " ",
                                    src: e,
                                    className: "object-cover rounded-2xl",
                                    loading: t < 3 ? "eager" : "lazy",
                                    sizes: "33vw"
                                })
                            })]
                        }, "".concat(n, "-").concat(t)))
                    }, n))]
                })
            }
            var h = a(6497),
                u = a(951),
                g = a(9708),
                p = a(550);

            function f() {
                let [e, t] = (0, l.useState)(0), [a, n] = (0, l.useState)([]), [i, c] = (0, l.useState)(!0);
                if ((0, l.useEffect)(() => {
                        (async () => {
                            try {
                                let e = (0, g.P)((0, g.rJ)(p.db, "events"), (0, g._M)("type", "==", "upcoming"), (0, g._M)("status", "==", "active")),
                                    t = (await (0, g.GG)(e)).docs.map(e => ({
                                        id: e.id,
                                        ...e.data(),
                                        image: e.data().imageUrl
                                    }));
                                if (t.length > 0) n(t.sort((e, t) => (e.order || 0) - (t.order || 0))), c(!0);
                                else {
                                    let e = (0, g.P)((0, g.rJ)(p.db, "events"), (0, g._M)("type", "==", "past"), (0, g._M)("status", "==", "active")),
                                        t = (await (0, g.GG)(e)).docs.map(e => ({
                                            id: e.id,
                                            ...e.data(),
                                            image: e.data().imageUrl
                                        })).sort(() => Math.random() - .5).slice(0, 15);
                                    n(t), c(!1)
                                }
                            } catch (e) {
                                console.error("Error fetching events:", e)
                            }
                        })()
                    }, []), (0, l.useEffect)(() => {
                        if (0 === a.length) return;
                        let e = setInterval(() => {
                            t(e => (e + 1) % a.length)
                        }, 5e3);
                        return () => clearInterval(e)
                    }, [a.length]), 0 === a.length) return null;
                let d = a[e];
                return (0, s.jsxs)("div", {
                    className: "w-full max-w-5xl mx-auto mb-10",
                    children: [(0, s.jsx)("h3", {
                        className: "text-3xl font-title font-medium mb-8 bg-[radial-gradient(89.47%_51.04%_at_44.27%_50%,_#E2E3E9_0%,_#D4D6DE_52.73%,_#3D3F4C_100%)] bg-clip-text text-transparent text-center",
                        children: i ? "Upcoming Events" : "Past Events"
                    }), (0, s.jsxs)("div", {
                        className: "relative bg-gray-900/50 border border-gray-700 rounded-3xl overflow-hidden h-[480px] md:h-80",
                        children: [(0, s.jsx)(h.N, {
                            mode: "wait",
                            children: (0, s.jsxs)(u.P.div, {
                                initial: {
                                    opacity: 0,
                                    x: 100
                                },
                                animate: {
                                    opacity: 1,
                                    x: 0
                                },
                                exit: {
                                    opacity: 0,
                                    x: -100
                                },
                                transition: {
                                    duration: .5,
                                    ease: [.4, 0, .2, 1]
                                },
                                className: "flex flex-col md:flex-row h-full",
                                children: [(0, s.jsxs)("div", {
                                    className: "h-48 md:h-full md:w-2/5 relative overflow-hidden flex-shrink-0",
                                    children: [(0, s.jsx)(r.default, {
                                        src: d.image,
                                        alt: d.title,
                                        fill: !0,
                                        className: "object-cover",
                                        priority: !0,
                                        sizes: "(max-width: 768px) 100vw, 40vw"
                                    }), (0, s.jsx)("div", {
                                        className: "absolute inset-0 bg-gradient-to-r from-transparent to-gray-900/50 md:to-gray-900/80"
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "md:w-3/5 p-6 md:p-8 flex flex-col justify-between flex-1 overflow-hidden",
                                    children: [(0, s.jsxs)("div", {
                                        className: "flex-1 overflow-hidden",
                                        children: [(0, s.jsx)("h4", {
                                            className: "text-xl md:text-2xl font-semibold text-white mb-3 line-clamp-2",
                                            children: d.title
                                        }), (0, s.jsx)("p", {
                                            className: "text-sm md:text-base text-gray-300 leading-relaxed line-clamp-3 md:line-clamp-4",
                                            children: d.description
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "space-y-2 flex-shrink-0",
                                        children: [(0, s.jsxs)("div", {
                                            className: "flex items-center gap-2 text-xs md:text-sm text-gray-300",
                                            children: [(0, s.jsx)("svg", {
                                                className: "w-4 h-4 md:w-5 md:h-5 flex-shrink-0",
                                                fill: "none",
                                                stroke: "currentColor",
                                                viewBox: "0 0 24 24",
                                                children: (0, s.jsx)("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: 2,
                                                    d: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                })
                                            }), (0, s.jsx)("span", {
                                                className: "truncate",
                                                children: i && d.time ? "".concat(d.date, " • ").concat(d.time) : d.date
                                            })]
                                        }), i && (0, s.jsxs)("div", {
                                            className: "flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-2",
                                            children: [(0, s.jsxs)("div", {
                                                className: "flex items-center gap-2 text-xs md:text-sm text-gray-300 min-w-0",
                                                children: [(0, s.jsxs)("svg", {
                                                    className: "w-4 h-4 md:w-5 md:h-5 flex-shrink-0",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    viewBox: "0 0 24 24",
                                                    children: [(0, s.jsx)("path", {
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        strokeWidth: 2,
                                                        d: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                                    }), (0, s.jsx)("path", {
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        strokeWidth: 2,
                                                        d: "M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                                    })]
                                                }), (0, s.jsx)("span", {
                                                    className: "truncate",
                                                    children: d.venue
                                                })]
                                            }), d.meetLink && (0, s.jsxs)("a", {
                                                href: "https://".concat(d.meetLink),
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                className: "flex items-center gap-1 text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg transition-colors flex-shrink-0",
                                                children: [(0, s.jsx)("svg", {
                                                    className: "w-3 h-3",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    viewBox: "0 0 24 24",
                                                    children: (0, s.jsx)("path", {
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        strokeWidth: 2,
                                                        d: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                                                    })
                                                }), (0, s.jsx)("span", {
                                                    className: "hidden sm:inline",
                                                    children: "Join Meet"
                                                }), (0, s.jsx)("span", {
                                                    className: "sm:hidden",
                                                    children: "Join"
                                                })]
                                            })]
                                        })]
                                    })]
                                })]
                            }, e)
                        }), (0, s.jsx)("div", {
                            className: "absolute bottom-2 flex gap-1.5 z-10 left-1/2 -translate-x-1/2 md:!left-auto md:right-4 md:!translate-x-0 md:bottom-4",
                            children: a.map((a, l) => (0, s.jsx)("button", {
                                onClick: () => t(l),
                                className: "h-1.5 rounded-full transition-all ".concat(l === e ? "bg-white w-4" : "bg-gray-500 w-1.5")
                            }, l))
                        })]
                    })]
                })
            }
            var v = a(5708),
                b = a(403),
                j = a(2056),
                w = a(2529),
                N = a(5229),
                y = a(5880),
                _ = a(3511),
                k = a(5921);
            let M = {
                    async getActiveNotifications() {
                        try {
                            let e, t = (0, g.rJ)(p.db, "notifications");
                            try {
                                let a = (0, g.P)(t, (0, g._M)("isActive", "==", !0), (0, g.My)("createdAt", "desc"));
                                e = await (0, g.GG)(a)
                            } catch (s) {
                                let a = (0, g.P)(t, (0, g._M)("isActive", "==", !0));
                                e = await (0, g.GG)(a)
                            }
                            let a = e.docs.map(e => {
                                    var t, a, s;
                                    return {
                                        id: e.id,
                                        ...e.data(),
                                        createdAt: (null == (t = e.data().createdAt) ? void 0 : t.toDate()) || new Date,
                                        updatedAt: (null == (a = e.data().updatedAt) ? void 0 : a.toDate()) || new Date,
                                        expiresAt: null == (s = e.data().expiresAt) ? void 0 : s.toDate()
                                    }
                                }),
                                s = new Date;
                            return a.filter(e => !e.expiresAt || e.expiresAt > s).sort((e, t) => e.priority !== t.priority ? t.priority - e.priority : t.createdAt.getTime() - e.createdAt.getTime())
                        } catch (e) {
                            return console.error("Error fetching notifications:", e), []
                        }
                    }
                },
                A = () => {
                    let [e, t] = (0, l.useState)([]), [a, n] = (0, l.useState)(0), [i, c] = (0, l.useState)(!1), [d, o] = (0, l.useState)(!1), [m, x] = (0, l.useState)(!0), h = (0, l.useRef)(null);
                    (0, l.useEffect)(() => {
                        (async () => {
                            let e = await M.getActiveNotifications();
                            e.length > 0 && (t(e), c(!0))
                        })()
                    }, []), (0, l.useEffect)(() => (e.length > 1 && m && i && (h.current = setInterval(() => {
                        n(t => t === e.length - 1 ? 0 : t + 1)
                    }, 6e3)), () => {
                        h.current && clearInterval(h.current)
                    }), [e.length, m, i]), (0, l.useEffect)(() => () => {
                        h.current && clearInterval(h.current)
                    }, []);
                    let u = e[a],
                        g = e => {
                            switch (e) {
                                case "info":
                                default:
                                    return (0, s.jsx)(v.A, {
                                        className: "w-5 h-5"
                                    });
                                case "announcement":
                                    return (0, s.jsx)(b.A, {
                                        className: "w-5 h-5"
                                    });
                                case "warning":
                                    return (0, s.jsx)(j.A, {
                                        className: "w-5 h-5"
                                    });
                                case "success":
                                    return (0, s.jsx)(w.A, {
                                        className: "w-5 h-5"
                                    })
                            }
                        },
                        p = e => {
                            switch (e) {
                                case "info":
                                default:
                                    return "text-blue-600";
                                case "announcement":
                                    return "text-purple-600";
                                case "warning":
                                    return "text-amber-600";
                                case "success":
                                    return "text-green-600"
                            }
                        },
                        f = () => {
                            h.current && clearInterval(h.current), o(!0), setTimeout(() => {
                                c(!1)
                            }, 200)
                        },
                        A = e => {
                            window.open(e, "_blank", "noopener,noreferrer")
                        };
                    if (!i || !u) return null;
                    let D = (e => {
                        switch (e) {
                            case "info":
                                return {
                                    text: "Announcement • Info",
                                    bg: "bg-blue-100",
                                    text_color: "text-blue-800",
                                    border: "border-blue-200"
                                };
                            case "announcement":
                            default:
                                return {
                                    text: "Announcement",
                                    bg: "bg-purple-100",
                                    text_color: "text-purple-800",
                                    border: "border-purple-200"
                                };
                            case "warning":
                                return {
                                    text: "Announcement • Warning",
                                    bg: "bg-amber-100",
                                    text_color: "text-amber-800",
                                    border: "border-amber-200"
                                };
                            case "success":
                                return {
                                    text: "Announcement • Success",
                                    bg: "bg-green-100",
                                    text_color: "text-green-800",
                                    border: "border-green-200"
                                }
                        }
                    })(u.type);
                    return (0, s.jsx)("div", {
                        className: "fixed inset-0 z-50 flex items-center justify-center p-3 pt-28 sm:pt-20 md:pt-24 bg-black/30",
                        onClick: f,
                        children: (0, s.jsx)("div", {
                            onClick: e => e.stopPropagation(),
                            className: "relative w-full mx-auto transform transition-all duration-300 ".concat(d ? "scale-95 opacity-0 translate-y-4" : "scale-100 opacity-100 translate-y-0", " ").concat(u.imageUrl ? "max-w-xs sm:max-w-sm md:max-w-md lg:max-w-2xl xl:max-w-3xl" : "max-w-xs sm:max-w-sm lg:max-w-xl xl:max-w-2xl", " max-h-[calc(100vh-8rem)] sm:max-h-[calc(100vh-6rem)]"),
                            children: (0, s.jsxs)("div", {
                                className: "relative bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden",
                                children: [(0, s.jsx)("div", {
                                    className: "flex items-center justify-end p-3 pb-0 sm:p-4 sm:pb-0",
                                    children: (0, s.jsx)("button", {
                                        onClick: () => {
                                            h.current && clearInterval(h.current), o(!0), setTimeout(() => {
                                                a < e.length - 1 ? (n(a + 1), o(!1)) : c(!1)
                                            }, 200)
                                        },
                                        className: "p-1 sm:p-1.5 rounded-full hover:bg-gray-100 transition-colors group",
                                        children: (0, s.jsx)(N.A, {
                                            className: "w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-gray-600"
                                        })
                                    })
                                }), u.imageUrl ? (0, s.jsxs)("div", {
                                    className: "flex flex-col sm:flex-row",
                                    children: [(0, s.jsx)("div", {
                                        className: "sm:w-2/5 sm:flex-shrink-0",
                                        children: (0, s.jsx)("div", {
                                            className: "relative h-28 sm:h-36 md:h-40",
                                            children: (0, s.jsx)(r.default, {
                                                src: u.imageUrl,
                                                alt: "Notification image",
                                                fill: !0,
                                                className: "object-cover",
                                                sizes: "(max-width: 640px) 100vw, 40vw"
                                            })
                                        })
                                    }), (0, s.jsxs)("div", {
                                        className: "p-3 pt-2 sm:flex-1 sm:p-4",
                                        children: [(0, s.jsx)("div", {
                                            className: "mb-2",
                                            children: (0, s.jsxs)("div", {
                                                className: "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ".concat(D.bg, " ").concat(D.text_color, " ").concat(D.border),
                                                children: [(0, s.jsx)("div", {
                                                    className: p(u.type),
                                                    children: g(u.type)
                                                }), D.text]
                                            })
                                        }), (0, s.jsx)("h3", {
                                            className: "text-base sm:text-lg font-semibold text-gray-900 mb-2 leading-tight",
                                            children: u.title
                                        }), (0, s.jsx)("p", {
                                            className: "text-xs sm:text-sm text-gray-600 leading-relaxed mb-3",
                                            children: u.message
                                        }), u.actionButton && (0, s.jsx)("div", {
                                            className: "mb-2",
                                            children: (0, s.jsxs)("button", {
                                                onClick: () => A(u.actionButton.url),
                                                className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ".concat("primary" === u.actionButton.style ? "bg-[#D4AF37] text-white hover:bg-[#B8941F]" : "bg-gray-100 text-gray-700 hover:bg-gray-200"),
                                                children: [u.actionButton.text, (0, s.jsx)(y.A, {
                                                    className: "w-3 h-3"
                                                })]
                                            })
                                        })]
                                    })]
                                }) : (0, s.jsxs)("div", {
                                    className: "p-3 pt-2 sm:p-4 sm:pt-3",
                                    children: [(0, s.jsx)("div", {
                                        className: "mb-2",
                                        children: (0, s.jsxs)("div", {
                                            className: "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ".concat(D.bg, " ").concat(D.text_color, " ").concat(D.border),
                                            children: [(0, s.jsx)("div", {
                                                className: p(u.type),
                                                children: g(u.type)
                                            }), D.text]
                                        })
                                    }), (0, s.jsx)("h3", {
                                        className: "text-base sm:text-lg font-semibold text-gray-900 mb-2 leading-tight",
                                        children: u.title
                                    }), (0, s.jsx)("p", {
                                        className: "text-xs sm:text-sm text-gray-600 leading-relaxed mb-3",
                                        children: u.message
                                    }), u.actionButton && (0, s.jsx)("div", {
                                        className: "mb-2",
                                        children: (0, s.jsxs)("button", {
                                            onClick: () => A(u.actionButton.url),
                                            className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ".concat("primary" === u.actionButton.style ? "bg-[#D4AF37] text-white hover:bg-[#B8941F]" : "bg-gray-100 text-gray-700 hover:bg-gray-200"),
                                            children: [u.actionButton.text, (0, s.jsx)(y.A, {
                                                className: "w-3 h-3"
                                            })]
                                        })
                                    })]
                                }), e.length > 1 && (0, s.jsxs)("div", {
                                    className: "flex items-center justify-between px-3 py-2 sm:px-4 sm:py-3 bg-gray-50 border-t border-gray-100",
                                    children: [(0, s.jsxs)("div", {
                                        className: "flex items-center gap-3",
                                        children: [(0, s.jsx)("button", {
                                            onClick: () => {
                                                x(!m)
                                            },
                                            className: "p-1 rounded-full hover:bg-gray-200 transition-colors",
                                            title: m ? "Pause auto-scroll" : "Resume auto-scroll",
                                            children: m ? (0, s.jsx)(_.A, {
                                                className: "w-3 h-3 text-gray-600"
                                            }) : (0, s.jsx)(k.A, {
                                                className: "w-3 h-3 text-gray-600"
                                            })
                                        }), (0, s.jsxs)("div", {
                                            className: "flex items-center gap-2",
                                            children: [(0, s.jsxs)("span", {
                                                className: "text-xs text-gray-500",
                                                children: [a + 1, " of ", e.length]
                                            }), (0, s.jsx)("div", {
                                                className: "flex gap-1",
                                                children: e.map((e, t) => (0, s.jsx)("div", {
                                                    className: "w-1.5 h-1.5 rounded-full transition-colors ".concat(t === a ? "bg-[#D4AF37]" : "bg-gray-300")
                                                }, t))
                                            })]
                                        })]
                                    }), (0, s.jsx)("button", {
                                        onClick: f,
                                        className: "text-xs text-gray-500 hover:text-gray-700 transition-colors font-medium",
                                        children: "Dismiss all"
                                    })]
                                })]
                            })
                        })
                    })
                };

            function D() {
                let [e, t] = (0, l.useState)([]);
                return (0, l.useEffect)(() => {
                    let e = setTimeout(() => {
                        t(Array.from({
                            length: 30
                        }, () => ({
                            top: "".concat(100 * Math.random(), "%"),
                            left: "".concat(100 * Math.random(), "%"),
                            delay: "".concat(3 * Math.random(), "s"),
                            duration: "".concat(2 + 2 * Math.random(), "s")
                        })))
                    }, 100);
                    return () => clearTimeout(e)
                }, []), (0, s.jsxs)(s.Fragment, {
                    children: [(0, s.jsx)("script", {
                        type: "application/ld+json",
                        dangerouslySetInnerHTML: {
                            __html: JSON.stringify({
                                "@context": "https://schema.org",
                                "@type": "Organization",
                                name: "Namdapha House",
                                alternateName: "Namdapha House IIT Madras BS",
                                url: "https://namdapha.iitmbs.org",
                                logo: "https://namdapha.iitmbs.org/logo-namdapha.webp",
                                description: "Namdapha House is the premier student community at IIT Madras BS Degree program with 5000+ students.",
                                foundingDate: "2020",
                                memberOf: {
                                    "@type": "EducationalOrganization",
                                    name: "IIT Madras",
                                    url: "https://www.iitm.ac.in"
                                },
                                sameAs: ["https://www.instagram.com/namdaphahouse", "https://twitter.com/namdaphahouse", "https://www.linkedin.com/company/namdapha-house", "https://github.com/namdaphahouse"]
                            })
                        }
                    }), (0, s.jsxs)("div", {
                        className: "min-h-screen bg-[#0A0A0B] text-white relative overflow-hidden",
                        children: [(0, s.jsx)("div", {
                            className: "absolute left-1/2 top-0 w-[2842px] max-w-none -translate-x-1/2 opacity-80 will-change-auto",
                            children: (0, s.jsx)(r.default, {
                                src: "/bg.svg",
                                alt: "Background pattern",
                                width: 2842,
                                height: 1132,
                                className: "w-[2842px] max-w-none",
                                loading: "lazy",
                                quality: 75
                            })
                        }), (0, s.jsx)("main", {
                            className: "relative z-10 flex items-center min-h-[60vh] px-6 md:px-8 lg:px-12 pt-24",
                            children: (0, s.jsxs)("div", {
                                className: "max-w-[1200px] mx-auto w-full grid lg:grid-cols-2 gap-12 items-center pt-4 md:pt-12 pb-20",
                                children: [(0, s.jsxs)("div", {
                                    className: "space-y-6 pt-0",
                                    children: [(0, s.jsx)("div", {
                                        className: "space-y-1 mt-6",
                                        children: (0, s.jsxs)("h1", {
                                            className: "text-4xl sm:text-[3rem] md:text-[3.5rem] lg:text-6xl xl:text-[4rem] bg-[radial-gradient(89.47%_51.04%_at_44.27%_50%,_#E2E3E9_0%,_#D4D6DE_52.73%,_#3D3F4C_100%)] bg-clip-text font-medium text-transparent leading-[1.1] tracking-tight",
                                            children: ["Legacy. ", (0, s.jsx)("br", {}), "Leadership. ", (0, s.jsx)("br", {}), "Limitless."]
                                        })
                                    }), (0, s.jsx)("p", {
                                        className: "text-sm md:text-base lg:text-lg text-gray-300 max-w-[480px] leading-relaxed font-normal",
                                        children: "Namdapha House is the premier student community at IIT Madras BS Degree program, uniting 5000+ students through academics, events, and leadership."
                                    })]
                                }), (0, s.jsx)("div", {
                                    className: "relative flex items-center justify-center lg:justify-end",
                                    children: (0, s.jsx)("div", {
                                        className: "relative w-full h-[300px] lg:w-[500px] lg:h-[500px] flex items-center justify-center",
                                        children: (0, s.jsxs)("div", {
                                            className: "relative z-10 mx-auto w-full h-96 md:w-[520px] md:h-[520px] lg:w-[600px] lg:h-[600px] flex items-center justify-center",
                                            children: [(0, s.jsx)(c.default, {}), (0, s.jsx)("div", {
                                                className: "absolute inset-4 flex items-center justify-center z-10",
                                                children: (0, s.jsx)("div", {
                                                    className: "w-full h-full flex items-center justify-center",
                                                    children: (0, s.jsx)(r.default, {
                                                        src: "/logo-namdapha.webp",
                                                        alt: "NAMP Logo",
                                                        width: 560,
                                                        height: 560,
                                                        className: "object-contain rounded-full",
                                                        priority: !0
                                                    })
                                                })
                                            })]
                                        })
                                    })
                                })]
                            })
                        }), (0, s.jsxs)("section", {
                            id: "about",
                            className: "relative bg-[rgb(228,229,231)] overflow-hidden py-16 md:py-24 scroll-mt-20",
                            children: [(0, s.jsxs)("div", {
                                className: "absolute inset-0 pointer-events-none z-0",
                                children: [(0, s.jsx)("div", {
                                    className: "hidden lg:block absolute left-0 top-[45%] -translate-y-1/2 opacity-60 transform -translate-x-[30px] scale-105 pointer-events-none z-0 will-change-auto",
                                    children: (0, s.jsx)(r.default, {
                                        src: "/bg2.svg",
                                        alt: "Pattern left",
                                        width: 358,
                                        height: 1702,
                                        className: "w-[358px] h-auto object-contain",
                                        loading: "lazy",
                                        quality: 60
                                    })
                                }), (0, s.jsx)("div", {
                                    className: "hidden lg:block absolute right-0 top-[80%] -translate-y-1/2 opacity-60 transform translate-x-[30px] scale-105 pointer-events-none z-0 will-change-auto",
                                    children: (0, s.jsx)(r.default, {
                                        src: "/bg2.svg",
                                        alt: "Pattern right",
                                        width: 358,
                                        height: 1702,
                                        className: "w-[358px] h-auto object-contain transform scale-x-[-1]",
                                        loading: "lazy",
                                        quality: 60
                                    })
                                })]
                            }), (0, s.jsx)("div", {
                                className: "relative z-10 px-6",
                                children: (0, s.jsxs)("div", {
                                    className: "max-w-7xl mx-auto",
                                    children: [(0, s.jsx)("div", {
                                        className: "mb-16",
                                        children: (0, s.jsx)("div", {
                                            className: "relative mb-12",
                                            children: (0, s.jsxs)("div", {
                                                className: "max-w-4xl mx-auto text-center px-4",
                                                children: [(0, s.jsx)("h2", {
                                                    className: "fs-48 text-center font-title font-medium text-gray-8",
                                                    children: "Who we are !"
                                                }), (0, s.jsx)("p", {
                                                    className: "mx-auto mt-6 max-w-[688px] text-center text-18 leading-snug tracking-tight text-gray-30 sm:mt-4 sm:text-16",
                                                    children: "Namdapha House IIT Madras BS is a dynamic student community that thrives on unity, growth, and excellence. As part of the IIT Madras BS Degree program, we provide support in academics, opportunities in co-curriculars, and encouragement in extra-curriculars for all Namdapha House students."
                                                }), (0, s.jsxs)("div", {
                                                    className: "grid grid-cols-2 md:grid-cols-4 gap-6 justify-items-center mt-8 max-w-2xl mx-auto",
                                                    children: [(0, s.jsxs)("div", {
                                                        className: "text-center space-y-2",
                                                        children: [(0, s.jsx)("div", {
                                                            className: "text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800",
                                                            children: "5000+"
                                                        }), (0, s.jsx)("div", {
                                                            className: "text-xs md:text-sm text-gray-600",
                                                            children: "Active Members"
                                                        })]
                                                    }), (0, s.jsxs)("div", {
                                                        className: "text-center space-y-2",
                                                        children: [(0, s.jsx)("div", {
                                                            className: "text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800",
                                                            children: "50+"
                                                        }), (0, s.jsx)("div", {
                                                            className: "text-xs md:text-sm text-gray-600",
                                                            children: "Events Annually"
                                                        })]
                                                    }), (0, s.jsxs)("div", {
                                                        className: "text-center space-y-2",
                                                        children: [(0, s.jsx)("div", {
                                                            className: "text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800",
                                                            children: "11"
                                                        }), (0, s.jsx)("div", {
                                                            className: "text-xs md:text-sm text-gray-600",
                                                            children: "Activity Communities"
                                                        })]
                                                    }), (0, s.jsxs)("div", {
                                                        className: "text-center space-y-2",
                                                        children: [(0, s.jsx)("div", {
                                                            className: "text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800",
                                                            children: "24/7"
                                                        }), (0, s.jsx)("div", {
                                                            className: "text-xs md:text-sm text-gray-600",
                                                            children: "Community Support"
                                                        })]
                                                    })]
                                                }), (0, s.jsx)("div", {
                                                    className: "flex items-center justify-center mt-12",
                                                    children: (0, s.jsx)("div", {
                                                        className: "w-[300px] md:w-[340px] lg:w-[380px]",
                                                        children: (0, s.jsx)(d.default, {})
                                                    })
                                                })]
                                            })
                                        })
                                    }), (0, s.jsx)("div", {
                                        className: "mb-16",
                                        children: (0, s.jsx)("div", {
                                            className: "relative mb-12",
                                            children: (0, s.jsxs)("div", {
                                                className: "max-w-5xl mx-auto px-4",
                                                children: [(0, s.jsx)("h2", {
                                                    className: "fs-48 text-center font-title font-medium text-gray-8 mb-6",
                                                    children: "What We Do"
                                                }), (0, s.jsx)("p", {
                                                    className: "mx-auto max-w-[720px] text-center text-16 md:text-18 leading-relaxed text-gray-30",
                                                    children: "From academics to activities, Namdapha offers a holistic experience that nurtures talent, builds character, and creates lasting memories."
                                                }), (0, s.jsx)("div", {
                                                    className: "grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 mt-12",
                                                    children: [{
                                                        title: "Academic Support",
                                                        desc: "Study groups, peer tutoring, and resource sharing to help everyone excel academically.",
                                                        icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
                                                        bg: "/councilbg.svg"
                                                    }, {
                                                        title: "Events & Workshops",
                                                        desc: "Tech talks, cultural fests, and skill-building workshops throughout the year.",
                                                        icon: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9",
                                                        bg: "/teamsbg.svg"
                                                    }, {
                                                        title: "Community Building",
                                                        desc: "Regular meetups, team activities, and social events to strengthen bonds.",
                                                        icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
                                                        bg: "/events-hero-bg.svg"
                                                    }, {
                                                        title: "Innovation Hub",
                                                        desc: "Hackathons, project collaborations, and tech competitions to fuel creativity.",
                                                        icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
                                                        bg: "/resource-hub-bg.svg"
                                                    }, {
                                                        title: "Sports & Recreation",
                                                        desc: "Gaming tournaments, fitness challenges, and recreational activities for all.",
                                                        icon: "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                                                        bg: "/council-rc-bg.svg"
                                                    }, {
                                                        title: "Leadership Development",
                                                        desc: "Opportunities to lead teams, organize events, and develop management skills.",
                                                        icon: "M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z",
                                                        bg: "/council-card-bg.svg"
                                                    }].map((e, t) => (0, s.jsxs)("div", {
                                                        className: "relative rounded-xl p-3 sm:p-4 md:p-6 shadow-lg hover:shadow-xl transition-all overflow-hidden border-2 border-[#D4AF37] group",
                                                        children: [(0, s.jsx)(r.default, {
                                                            src: e.bg,
                                                            alt: "",
                                                            fill: !0,
                                                            className: "object-cover",
                                                            priority: !0
                                                        }), (0, s.jsxs)("div", {
                                                            className: "relative z-10",
                                                            children: [(0, s.jsx)("div", {
                                                                className: "w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-[#D4AF37]/20 rounded-lg flex items-center justify-center mb-2 sm:mb-3 md:mb-4 border border-[#D4AF37]/40",
                                                                children: (0, s.jsx)("svg", {
                                                                    className: "w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[#D4AF37]",
                                                                    fill: "none",
                                                                    stroke: "currentColor",
                                                                    viewBox: "0 0 24 24",
                                                                    children: (0, s.jsx)("path", {
                                                                        strokeLinecap: "round",
                                                                        strokeLinejoin: "round",
                                                                        strokeWidth: 2,
                                                                        d: e.icon
                                                                    })
                                                                })
                                                            }), (0, s.jsx)("h3", {
                                                                className: "text-sm sm:text-base md:text-lg font-semibold text-white drop-shadow-lg mb-1 sm:mb-2",
                                                                children: e.title
                                                            }), (0, s.jsx)("p", {
                                                                className: "text-xs sm:text-sm text-white drop-shadow-md",
                                                                children: e.desc
                                                            })]
                                                        })]
                                                    }, t))
                                                })]
                                            })
                                        })
                                    })]
                                })
                            })]
                        }), (0, s.jsx)(m.default, {}), (0, s.jsxs)("section", {
                            className: "z-10 relative text-white bg-black py-16 px-6 md:px-8 lg:px-12 min-h-[400px]",
                            children: [(0, s.jsx)("div", {
                                className: "absolute inset-0 pointer-events-none",
                                children: e.map((e, t) => (0, s.jsx)("div", {
                                    className: "absolute w-1 h-1 bg-white rounded-full animate-twinkle",
                                    style: {
                                        top: e.top,
                                        left: e.left,
                                        animationDelay: e.delay,
                                        animationDuration: e.duration
                                    }
                                }, t))
                            }), (0, s.jsxs)("div", {
                                className: "max-w-7xl mx-auto",
                                children: [(0, s.jsxs)("div", {
                                    className: "text-center mb-12",
                                    children: [(0, s.jsx)("h2", {
                                        className: "text-4xl md:text-5xl xl:text-6xl font-title font-medium bg-[radial-gradient(89.47%_51.04%_at_44.27%_50%,_#E2E3E9_0%,_#D4D6DE_52.73%,_#3D3F4C_100%)] bg-clip-text text-transparent mb-6",
                                        children: "Namdapha Events"
                                    }), (0, s.jsx)("p", {
                                        className: "text-sm lg:text-base font-light text-gray-300 text-pretty max-w-3xl mx-auto mb-8",
                                        children: "At Namdapha, events are the heartbeat of our community. From tech, cultural, and sports fests to expert sessions and hands-on workshops, we create spaces that spark creativity and connection."
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "flex flex-col items-center",
                                    children: [(0, s.jsx)(f, {}), (0, s.jsxs)(i(), {
                                        href: "/events",
                                        className: "inline-flex items-center justify-center outline-none relative tracking-tight leading-none h-10 text-15 px-6 rounded-full shadow-[0px_2px_2px_0px_rgba(0,0,0,0.74)] font-semibold transition-colors duration-300 group",
                                        children: [(0, s.jsx)("span", {
                                            className: "absolute -inset-px bottom-[-1.5px] rounded-full bg-[linear-gradient(180deg,#fcc171_0%,#C17C56_50%,#362821_100%)]"
                                        }), (0, s.jsx)("span", {
                                            className: "absolute -top-[5px] bottom-0.5 left-1/2 w-[91%] -translate-x-1/2 bg-btn-glowing mix-blend-screen blur-[1px] transition-transform duration-300 ease-in-out group-hover:translate-y-[-2px]"
                                        }), (0, s.jsx)("span", {
                                            className: "absolute inset-0 rounded-full bg-black"
                                        }), (0, s.jsx)("span", {
                                            className: "absolute inset-0 rounded-full bg-btn-glowing-inset opacity-100 transition-opacity duration-300 ease-in-out group-hover:opacity-0"
                                        }), (0, s.jsx)("span", {
                                            className: "absolute inset-0 rounded-full bg-btn-glowing-inset-hover opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100"
                                        }), (0, s.jsx)("span", {
                                            className: "relative z-20 bg-[linear-gradient(180deg,#FFF_33.33%,#E4D0B1_116.67%)] bg-clip-text text-transparent",
                                            children: "Checkout More Events"
                                        })]
                                    })]
                                })]
                            })]
                        }), (0, s.jsx)("div", {
                            className: "w-full overflow-hidden leading-[0] bg-black",
                            children: (0, s.jsx)("svg", {
                                className: "relative block w-full h-[100px] md:h-[150px]",
                                xmlns: "http://www.w3.org/2000/svg",
                                viewBox: "0 0 1440 120",
                                preserveAspectRatio: "none",
                                children: (0, s.jsx)("path", {
                                    d: "M0,120 C360,20 720,20 1080,70 C1200,90 1320,110 1440,70 L1440,120 L0,120 Z",
                                    fill: "#000000"
                                })
                            })
                        }), (0, s.jsxs)("div", {
                            className: "relative overflow-hidden bg-black min-h-[600px]",
                            children: [(0, s.jsx)("div", {
                                className: "absolute inset-0 z-0 pointer-events-none bg-black",
                                "aria-hidden": "true",
                                children: (0, s.jsx)(r.default, {
                                    src: "/councilbg.svg",
                                    alt: "Success stories background",
                                    fill: !0,
                                    className: "object-cover w-full h-full opacity-100",
                                    loading: "lazy",
                                    quality: 75,
                                    sizes: "100vw"
                                })
                            }), (0, s.jsx)("section", {
                                className: "relative py-16 md:py-20 lg:py-24",
                                children: (0, s.jsx)("div", {
                                    className: "relative z-10 px-8 md:px-8 lg:px-12",
                                    children: (0, s.jsx)("div", {
                                        className: "w-full mx-auto flex justify-between mb-12",
                                        children: (0, s.jsxs)("div", {
                                            className: "md:flex items-center justify-between",
                                            children: [(0, s.jsxs)("div", {
                                                className: "text-left mb-4 sm:w-full md:w-[35%]",
                                                children: [(0, s.jsx)("h2", {
                                                    className: "text-4xl sm:text-6xl max-md:text-center md:text-[2.5rem] md:leading-12 lg:text-[3.5rem] lg:leading-16 xl:text-6xl font-title md:text-start font-medium text-pretty bg-[radial-gradient(89.47%_51.04%_at_44.27%_50%,_#E2E3E9_0%,_#D4D6DE_52.73%,_#3D3F4C_100%)] bg-clip-text text-transparent",
                                                    children: "Success Stories"
                                                }), (0, s.jsxs)("div", {
                                                    className: "min-[500px]:w-10/12 mx-auto md:w-full",
                                                    children: [(0, s.jsx)("p", {
                                                        className: "mt-6 text-sm max-md:text-center w-full md:text-sm md:text-left xl:text-lg mx-auto md:w-full text-gray-300 font-light leading-snug tracking-tight",
                                                        children: "We're a thriving community of learners, creators, and innovators, growing by helping one another."
                                                    }), (0, s.jsx)("p", {
                                                        className: "mt-4 text-sm max-md:text-center w-full md:text-sm md:text-left xl:text-lg mx-auto md:w-full text-gray-300 font-light leading-snug tracking-tight",
                                                        children: "Here, success isn't individual it's shared."
                                                    })]
                                                })]
                                            }), (0, s.jsx)(o.default, {})]
                                        })
                                    })
                                })
                            }), (0, s.jsx)("div", {
                                className: "w-full overflow-hidden leading-[0] relative z-10",
                                children: (0, s.jsx)("svg", {
                                    className: "relative block w-full h-[100px] md:h-[150px]",
                                    xmlns: "http://www.w3.org/2000/svg",
                                    viewBox: "0 0 1440 120",
                                    preserveAspectRatio: "none",
                                    children: (0, s.jsx)("path", {
                                        d: "M0,120 C360,20 720,20 1080,70 C1200,90 1320,110 1440,70 L1440,120 L0,120 Z",
                                        fill: "#ffffff"
                                    })
                                })
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "flex flex-col md:flex-row justify-between items-center bg-white px-6 md:px-12 py-16 md:py-32 gap-8 md:gap-0 overflow-hidden min-h-[500px]",
                            children: [(0, s.jsxs)("div", {
                                className: "text-left w-full md:w-[35%] md:order-2",
                                children: [(0, s.jsxs)("h2", {
                                    className: "text-4xl sm:text-6xl max-md:text-center md:text-[2.5rem] md:leading-12 lg:text-[3.5rem] lg:leading-16 xl:text-6xl font-title md:text-end font-medium text-pretty bg-[radial-gradient(89.47%_51.04%_at_44.27%_50%,_#E2E3E9_0%,_#D4D6DE_52.73%,_#3D3F4C_100%)] bg-clip-text text-black",
                                    children: ["See the Journey ", (0, s.jsx)("br", {}), "Beyond the Wins"]
                                }), (0, s.jsx)("div", {
                                    className: "min-[500px]:w-10/12 mx-auto md:w-full",
                                    children: (0, s.jsx)("p", {
                                        className: "mt-6 text-sm max-md:text-center w-full md:text-sm md:text-end xl:text-lg mx-auto md:w-full text-gray-400 font-medium leading-snug tracking-tight text-pretty",
                                        children: "We're a thriving community of learners, creators, and innovators."
                                    })
                                })]
                            }), (0, s.jsx)(x, {})]
                        })]
                    }), (0, s.jsx)(A, {})]
                })
            }
        },
        8782: (e, t, a) => {
            Promise.resolve().then(a.bind(a, 6594))
        }
    },
    e => {
        e.O(0, [9135, 5239, 1845, 951, 2619, 5156, 3577, 8441, 1255, 7358], () => e(e.s = 8782)), _N_E = e.O()
    }
]);