(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7177], {
        136: (e, t, a) => {
            "use strict";
            a.d(t, {
                default: () => c
            });
            var s = a(2115),
                r = a(5142),
                i = a(4090),
                l = a(7696),
                n = a(3134);
            async function o() {
                try {
                    let {
                        councilService: e
                    } = await a.e(5937).then(a.bind(a, 5937)), {
                        teamService: t
                    } = await a.e(7397).then(a.bind(a, 7397));
                    await Promise.allSettled([r.c.getActiveCategories(), r.c.getPublishedResources(), i.c.getPublishedPYQs(), l.e.getActiveContacts(), n.u.getActiveLinksByType("social"), n.u.getActiveLinksByType("important"), e.getVisibleMembers(), t.getVisibleMembers()])
                } catch (e) {
                    console.error("Preload error:", e)
                }
            }

            function c() {
                return (0, s.useEffect)(() => {
                    o()
                }, []), null
            }
        },
        550: (e, t, a) => {
            "use strict";
            a.d(t, {
                db: () => l
            });
            var s = a(2078),
                r = a(9708);
            let i = 0 === (0, s.Dk)().length ? (0, s.Wp)({
                    apiKey: "AIzaSyDmmdMaYidH3IOu0IFGGlawVljSd0fL7E4",
                    authDomain: "namdapha-website.firebaseapp.com",
                    projectId: "namdapha-website",
                    storageBucket: "namdapha-website.appspot.com",
                    messagingSenderId: "808670989465",
                    appId: "1:808670989465:web:b569505a4ac1feb51c7c08"
                }) : (0, s.Dk)()[0],
                l = (0, r.aU)(i)
        },
        1290: () => {},
        2319: (e, t, a) => {
            "use strict";
            a.d(t, {
                default: () => d
            });
            var s = a(5155),
                r = a(63),
                i = a(5239),
                l = a(2619),
                n = a.n(l),
                o = a(898);

            function c() {
                return (0, s.jsxs)("footer", {
                    className: "relative bg-[#0A0A0B] text-white overflow-hidden",
                    children: [(0, s.jsx)("div", {
                        className: "absolute inset-0",
                        children: (0, s.jsx)(i.default, {
                            src: "/footorbg.svg",
                            alt: "Footer background",
                            fill: !0,
                            className: "object-cover",
                            priority: !0
                        })
                    }), (0, s.jsx)("section", {
                        className: "relative z-10 py-8 md:py-12 px-6 md:px-8 lg:px-12",
                        children: (0, s.jsx)("div", {
                            className: "max-w-[1200px] mx-auto text-center",
                            children: (0, s.jsxs)("div", {
                                className: "space-y-6 max-w-2xl mx-auto",
                                children: [(0, s.jsxs)("h1", {
                                    className: "text-[2.5rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.25rem] xl:text-[3.75rem] bg-[radial-gradient(89.47%_51.04%_at_44.27%_50%,_#E2E3E9_0%,_#D4D6DE_52.73%,_#3D3F4C_100%)] bg-clip-text font-medium text-transparent leading-[1.1] tracking-tight mb-4",
                                    children: ["Join Namdapha House", (0, s.jsx)("br", {}), (0, s.jsx)("span", {
                                        className: "inline-block bg-clip-text text-transparent bg-gradient-to-r from-white via-[#c8f0d0] to-[#25D366]",
                                        children: "WhatsApp"
                                    }), " ", "Community"]
                                }), (0, s.jsx)("p", {
                                    className: "text-gray-300 text-lg md:text-lg leading-relaxed",
                                    children: "Get updates, ask questions, and connect with members in our active WhatsApp community."
                                }), (0, s.jsx)("div", {
                                    className: "flex flex-col sm:flex-row gap-3 justify-center items-center",
                                    children: (0, s.jsxs)(n(), {
                                        href: "/whatsapp",
                                        className: "inline-flex items-center bg-[#25D366] hover:bg-[#1da851] text-white px-6 py-3 rounded-lg font-medium transition-colors text-base",
                                        children: [(0, s.jsx)(o.EcP, {
                                            className: "w-5 h-5 mr-2"
                                        }), "Join Now"]
                                    })
                                })]
                            })
                        })
                    }), (0, s.jsx)("div", {
                        className: "relative z-10 border-t border-gray-800 py-12 px-6 md:px-8 lg:px-12",
                        children: (0, s.jsxs)("div", {
                            className: "max-w-[1200px] mx-auto",
                            children: [(0, s.jsxs)("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12",
                                children: [(0, s.jsxs)("div", {
                                    className: "lg:col-span-1",
                                    children: [(0, s.jsx)("div", {
                                        className: "flex items-center space-x-2 mb-6",
                                        children: (0, s.jsx)("span", {
                                            className: "text-white font-semibold text-lg",
                                            children: "Namdapha House"
                                        })
                                    }), (0, s.jsxs)("div", {
                                        className: "flex space-x-4",
                                        children: [(0, s.jsx)("a", {
                                            href: "#",
                                            "aria-label": "X",
                                            className: "text-gray-400 hover:text-white transition-colors",
                                            children: (0, s.jsx)(o.feZ, {
                                                className: "w-5 h-5"
                                            })
                                        }), (0, s.jsx)("a", {
                                            href: "https://www.youtube.com/@Namdapha_IITM",
                                            "aria-label": "YouTube",
                                            className: "text-gray-400 hover:text-white transition-colors",
                                            children: (0, s.jsx)(o.Vk6, {
                                                className: "w-5 h-5"
                                            })
                                        }), (0, s.jsx)("a", {
                                            href: "#",
                                            "aria-label": "GitHub",
                                            className: "text-gray-400 hover:text-white transition-colors",
                                            children: (0, s.jsx)(o.hL4, {
                                                className: "w-5 h-5"
                                            })
                                        }), (0, s.jsx)("a", {
                                            href: "https://www.linkedin.com/company/namdapha-iitm/?originalSubdomain=in",
                                            "aria-label": "LinkedIn",
                                            className: "text-gray-400 hover:text-white transition-colors",
                                            children: (0, s.jsx)(o.QEs, {
                                                className: "w-5 h-5"
                                            })
                                        }), (0, s.jsx)("a", {
                                            href: "https://www.instagram.com/namdapha_iitm",
                                            "aria-label": "Instagram",
                                            className: "text-gray-400 hover:text-white transition-colors",
                                            children: (0, s.jsx)(o.ao$, {
                                                className: "w-5 h-5"
                                            })
                                        })]
                                    })]
                                }), (0, s.jsxs)("div", {
                                    children: [(0, s.jsx)("h3", {
                                        className: "text-white font-semibold text-base mb-4",
                                        children: "Visit"
                                    }), (0, s.jsxs)("ul", {
                                        className: "space-y-3",
                                        children: [(0, s.jsx)("li", {
                                            children: (0, s.jsx)(n(), {
                                                href: "/link-tree",
                                                className: "text-gray-400 hover:text-white transition-colors text-sm",
                                                children: "LinkTree"
                                            })
                                        }), (0, s.jsx)("li", {
                                            children: (0, s.jsx)(n(), {
                                                href: "/verify-certificate",
                                                className: "text-gray-400 hover:text-white transition-colors text-sm",
                                                children: "Certificate Verification"
                                            })
                                        }), (0, s.jsx)("li", {
                                            children: (0, s.jsx)(n(), {
                                                href: "/whatsapp",
                                                className: "text-gray-400 hover:text-white transition-colors text-sm",
                                                children: "Join WhatsApp Groups"
                                            })
                                        })]
                                    })]
                                }), (0, s.jsxs)("div", {
                                    children: [(0, s.jsx)("h3", {
                                        className: "text-white font-semibold text-base mb-4",
                                        children: "Pages"
                                    }), (0, s.jsxs)("ul", {
                                        className: "space-y-3",
                                        children: [(0, s.jsx)("li", {
                                            children: (0, s.jsx)(n(), {
                                                href: "/council",
                                                className: "text-gray-400 hover:text-white transition-colors text-sm",
                                                children: "Council"
                                            })
                                        }), (0, s.jsx)("li", {
                                            children: (0, s.jsx)(n(), {
                                                href: "/teams",
                                                className: "text-gray-400 hover:text-white transition-colors text-sm",
                                                children: "Teams"
                                            })
                                        }), (0, s.jsx)("li", {
                                            children: (0, s.jsx)(n(), {
                                                href: "/events",
                                                className: "text-gray-400 hover:text-white transition-colors text-sm",
                                                children: "Events"
                                            })
                                        }), (0, s.jsx)("li", {
                                            children: (0, s.jsx)(n(), {
                                                href: "resources",
                                                className: "text-gray-400 hover:text-white transition-colors text-sm",
                                                children: "Resource Hub"
                                            })
                                        })]
                                    })]
                                }), (0, s.jsxs)("div", {
                                    children: [(0, s.jsx)("h3", {
                                        className: "text-white font-semibold text-base mb-4",
                                        children: "Tools"
                                    }), (0, s.jsxs)("ul", {
                                        className: "space-y-3",
                                        children: [(0, s.jsx)("li", {
                                            children: (0, s.jsx)(n(), {
                                                href: "/resources/grade-predictor",
                                                className: "text-gray-400 hover:text-white transition-colors text-sm",
                                                children: "Grade Predictor"
                                            })
                                        }), (0, s.jsx)("li", {
                                            children: (0, s.jsx)(n(), {
                                                href: "#",
                                                className: "text-gray-400 hover:text-white transition-colors text-sm",
                                                children: "Grade Calculator"
                                            })
                                        })]
                                    })]
                                }), (0, s.jsxs)("div", {
                                    children: [(0, s.jsx)("h3", {
                                        className: "text-white font-semibold text-base mb-4",
                                        children: "About Us"
                                    }), (0, s.jsxs)("ul", {
                                        className: "space-y-3",
                                        children: [(0, s.jsx)("li", {
                                            children: (0, s.jsx)(n(), {
                                                href: "#",
                                                className: "text-gray-400 hover:text-white transition-colors text-sm",
                                                children: "Explore Gallery"
                                            })
                                        }), (0, s.jsx)("li", {
                                            children: (0, s.jsx)(n(), {
                                                href: "#",
                                                className: "text-gray-400 hover:text-white transition-colors text-sm",
                                                children: "Blogs"
                                            })
                                        }), (0, s.jsx)("li", {
                                            children: (0, s.jsx)(n(), {
                                                href: "/credits",
                                                className: "text-gray-400 hover:text-white transition-colors text-sm",
                                                children: "Credits"
                                            })
                                        }), (0, s.jsx)("li", {
                                            children: (0, s.jsx)(n(), {
                                                href: "/privacy",
                                                className: "text-gray-400 hover:text-white transition-colors text-sm",
                                                children: "Privacy Policy"
                                            })
                                        }), (0, s.jsx)("li", {
                                            children: (0, s.jsx)(n(), {
                                                href: "/terms",
                                                className: "text-gray-400 hover:text-white transition-colors text-sm",
                                                children: "Terms of Service"
                                            })
                                        })]
                                    })]
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center",
                                children: [(0, s.jsxs)("p", {
                                    className: "text-gray-500 text-sm mb-4 md:mb-0",
                                    children: ["Copyright \xa9 ", new Date().getFullYear(), " Namdapha House. All rights reserved."]
                                }), (0, s.jsx)("div", {
                                    className: "flex space-x-6",
                                    children: (0, s.jsx)("p", {
                                        className: "text-gray-500 text-sm mb-4 md:mb-0",
                                        children: "Build & Maintained by Web-Ops Team Namdapha"
                                    })
                                })]
                            })]
                        })
                    })]
                })
            }

            function d() {
                let e = (0, r.usePathname)();
                return "/maintenance" === e || "/whatsapp" === e || (null == e ? void 0 : e.startsWith("/whatsapp")) || "/credits" === e ? null : (0, s.jsx)(c, {})
            }
        },
        3134: (e, t, a) => {
            "use strict";
            a.d(t, {
                u: () => n
            });
            var s = a(550),
                r = a(9708),
                i = a(9947);
            let l = "links",
                n = {
                    async getActiveLinksByType(e) {
                        let t = "links_".concat(e, "_active"),
                            a = i.r.get(t);
                        if (a) return a;
                        let n = (0, r.P)((0, r.rJ)(s.db, l), (0, r._M)("type", "==", e), (0, r._M)("status", "==", "active")),
                            o = (await (0, r.GG)(n)).docs.map(e => ({
                                id: e.id,
                                ...e.data()
                            })).sort((e, t) => e.order - t.order);
                        return i.r.set(t, o, 60), o
                    },
                    async incrementClicks(e) {
                        let t = (0, r.H9)(s.db, l, e);
                        await (0, r.mZ)(t, {
                            clicks: (0, r.GV)(1)
                        })
                    }
                }
        },
        3464: (e, t, a) => {
            "use strict";
            a.d(t, {
                default: () => o
            });
            var s = a(5155),
                r = a(2619),
                i = a.n(r),
                l = a(2115),
                n = a(63);

            function o() {
                let [e, t] = (0, l.useState)(!1), [a, r] = (0, l.useState)(!1), [o, c] = (0, l.useState)(!0), [d, x] = (0, l.useState)(0), h = (0, n.useRouter)(), m = (0, n.usePathname)();
                (0, l.useEffect)(() => {
                    let e = () => {
                        let e = window.scrollY;
                        e < d || e < 10 ? c(!0) : e > d && e > 100 && c(!1), e > 50 ? r(!0) : r(!1), x(e)
                    };
                    return window.addEventListener("scroll", e, {
                        passive: !0
                    }), () => window.removeEventListener("scroll", e)
                }, [d]);
                let u = e => {
                    if (e.startsWith("/#"))
                        if ("/" !== m) return void h.push(e);
                        else {
                            let t = e.substring(2),
                                a = document.getElementById(t);
                            if (a) return void a.scrollIntoView({
                                behavior: "smooth",
                                block: "start"
                            })
                        }
                    h.push(e)
                };
                return "/credits" === m ? null : (0, s.jsxs)("header", {
                    className: "fixed top-0 left-0 right-0 z-[9999] w-full px-6 py-5 md:px-8 lg:px-12 text-white transition-transform duration-500 ease-in-out ".concat(o ? "translate-y-0" : "-translate-y-full", " max-md:[body[data-dialog-open]_&]:hidden"),
                    children: [(0, s.jsxs)("nav", {
                        className: "flex items-center justify-between mx-auto relative transition-all duration-300 ".concat(a ? "max-w-[900px] lg:max-w-[1000px]" : "max-w-[1200px]"),
                        children: [(0, s.jsx)("div", {
                            className: "absolute -left-4 -right-4 -top-2 -bottom-2 rounded-[2rem] transition-all duration-300 ".concat(a ? "opacity-100" : "opacity-0"),
                            style: {
                                zIndex: -1,
                                background: "rgba(0, 0, 0, 0.6)",
                                backdropFilter: "blur(20px)",
                                WebkitBackdropFilter: "blur(20px)",
                                border: "1px solid rgba(255, 255, 255, 0.1)"
                            }
                        }), (0, s.jsx)("div", {
                            className: "flex items-center relative z-10 transition-all duration-300 ".concat(a ? "space-x-2" : "space-x-3"),
                            children: (0, s.jsx)(i(), {
                                href: "/",
                                className: "font-medium text-lg lg:text-xl tracking-tight bg-[radial-gradient(89.47%_51.04%_at_44.27%_50%,_#E2E3E9_0%,_#D4D6DE_52.73%,_#3D3F4C_100%)] bg-clip-text text-transparent",
                                children: "Namdapha House"
                            })
                        }), (0, s.jsxs)("div", {
                            className: "hidden lg:flex items-center rounded-full px-4 py-2 relative z-10 transition-all duration-300 ".concat(a ? "border border-white/20 space-x-1" : "border border-transparent space-x-3"),
                            style: {
                                background: "rgba(255, 255, 255, 0.1)",
                                backdropFilter: "blur(4px)"
                            },
                            children: [(0, s.jsx)("button", {
                                onClick: () => u("/#about"),
                                className: "text-white hover:opacity-90 transition-colors text-base px-3 py-1 cursor-pointer",
                                children: "About us"
                            }), (0, s.jsx)("button", {
                                onClick: () => u("/council"),
                                className: "text-white hover:opacity-90 transition-colors text-base px-3 py-1 cursor-pointer",
                                children: "Council"
                            }), (0, s.jsx)("button", {
                                onClick: () => u("/teams"),
                                className: "text-white hover:opacity-90 transition-colors text-base px-3 py-1 cursor-pointer",
                                children: "Teams"
                            }), (0, s.jsx)("button", {
                                onClick: () => u("/events"),
                                className: "text-white hover:opacity-90 transition-colors text-base px-3 py-1 cursor-pointer",
                                children: "Events"
                            }), (0, s.jsx)("button", {
                                onClick: () => u("/resources"),
                                className: "text-white hover:opacity-90 transition-colors text-base px-3 py-1 cursor-pointer",
                                children: "Resource Hub"
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "flex items-center relative z-10 transition-all duration-300 ".concat(a ? "space-x-2" : "space-x-4"),
                            children: [(0, s.jsxs)("button", {
                                onClick: () => u("/whatsapp"),
                                className: "hidden lg:inline-flex items-center justify-center outline-none relative tracking-tight leading-none focus:outline-white focus:outline-1 focus:outline-offset-4 h-10 text-15 rounded-full md:h-9 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.74)] font-semibold transition-all duration-300 group cursor-pointer ".concat(a ? "px-4" : "px-6"),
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
                                    children: "Join WhatsApp"
                                })]
                            }), (0, s.jsxs)("button", {
                                onClick: () => t(!e),
                                className: "lg:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 cursor-pointer",
                                "aria-label": "Toggle menu",
                                children: [(0, s.jsx)("span", {
                                    className: "block w-6 h-0.5 bg-white transition-all duration-300 ".concat(e ? "rotate-45 translate-y-2" : "")
                                }), (0, s.jsx)("span", {
                                    className: "block w-6 h-0.5 bg-white transition-all duration-300 ".concat(e ? "opacity-0" : "")
                                }), (0, s.jsx)("span", {
                                    className: "block w-6 h-0.5 bg-white transition-all duration-300 ".concat(e ? "-rotate-45 -translate-y-2" : "")
                                })]
                            })]
                        })]
                    }), e && (0, s.jsxs)("div", {
                        className: "lg:hidden fixed inset-0 z-[99999] h-screen",
                        onClick: () => t(!1),
                        children: [(0, s.jsx)("div", {
                            className: "absolute inset-0 bg-black/80 backdrop-blur-sm"
                        }), (0, s.jsxs)("div", {
                            className: "fixed top-0 right-0 h-screen w-[85vw] max-w-[320px] bg-[#0A0A0B] shadow-2xl transform transition-transform duration-300 z-[99999]",
                            onClick: e => e.stopPropagation(),
                            children: [(0, s.jsx)("div", {
                                className: "absolute inset-0 opacity-10",
                                children: (0, s.jsx)("div", {
                                    className: "absolute inset-0",
                                    style: {
                                        backgroundImage: "url(/bg.svg)",
                                        backgroundSize: "cover",
                                        backgroundPosition: "center"
                                    }
                                })
                            }), (0, s.jsxs)("div", {
                                className: "relative flex flex-col h-screen text-white overflow-hidden",
                                children: [(0, s.jsxs)("div", {
                                    className: "flex-shrink-0 flex items-center justify-between px-6 py-6 border-b border-white/10",
                                    children: [(0, s.jsx)("span", {
                                        className: "font-medium text-lg tracking-tight bg-[radial-gradient(89.47%_51.04%_at_44.27%_50%,_#E2E3E9_0%,_#D4D6DE_52.73%,_#3D3F4C_100%)] bg-clip-text text-transparent",
                                        children: "Namdapha House"
                                    }), (0, s.jsx)("button", {
                                        onClick: () => t(!1),
                                        className: "w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-lg transition-colors",
                                        "aria-label": "Close menu",
                                        children: (0, s.jsx)("svg", {
                                            className: "w-6 h-6 text-white",
                                            fill: "none",
                                            stroke: "currentColor",
                                            viewBox: "0 0 24 24",
                                            children: (0, s.jsx)("path", {
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                strokeWidth: 2,
                                                d: "M6 18L18 6M6 6l12 12"
                                            })
                                        })
                                    })]
                                }), (0, s.jsx)("div", {
                                    className: "flex-1 px-6 py-8 overflow-y-auto",
                                    children: (0, s.jsxs)("div", {
                                        className: "space-y-6",
                                        children: [(0, s.jsx)("button", {
                                            onClick: () => {
                                                t(!1), u("/#about")
                                            },
                                            className: "block text-white/90 hover:text-white transition-colors text-lg py-2 w-full text-left",
                                            children: "About us"
                                        }), (0, s.jsx)("button", {
                                            onClick: () => {
                                                t(!1), u("/council")
                                            },
                                            className: "block text-white/90 hover:text-white transition-colors text-lg py-2 w-full text-left",
                                            children: "Council"
                                        }), (0, s.jsx)("button", {
                                            onClick: () => {
                                                t(!1), u("/teams")
                                            },
                                            className: "block text-white/90 hover:text-white transition-colors text-lg py-2 w-full text-left",
                                            children: "Teams"
                                        }), (0, s.jsx)("button", {
                                            onClick: () => {
                                                t(!1), u("/events")
                                            },
                                            className: "block text-white/90 hover:text-white transition-colors text-lg py-2 w-full text-left",
                                            children: "Events"
                                        }), (0, s.jsx)("button", {
                                            onClick: () => {
                                                t(!1), u("/resources")
                                            },
                                            className: "block text-white/90 hover:text-white transition-colors text-lg py-2 w-full text-left",
                                            children: "Resource Hub"
                                        })]
                                    })
                                }), (0, s.jsx)("div", {
                                    className: "flex-shrink-0 px-6 py-6 border-t border-white/10",
                                    children: (0, s.jsxs)("button", {
                                        onClick: () => {
                                            t(!1), u("/whatsapp")
                                        },
                                        className: "inline-flex items-center justify-center outline-none relative tracking-tight leading-none h-10 text-15 px-6 rounded-full shadow-[0px_2px_2px_0px_rgba(0,0,0,0.74)] font-semibold transition-colors duration-300 group w-full",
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
                                            children: "Join WhatsApp"
                                        })]
                                    })
                                })]
                            })]
                        })]
                    })]
                })
            }
        },
        4090: (e, t, a) => {
            "use strict";
            a.d(t, {
                c: () => n
            });
            var s = a(550),
                r = a(9708),
                i = a(9947);
            let l = "pyqs",
                n = {
                    async getPublishedPYQs() {
                        let e = i.r.get("pyqs_published");
                        if (e) return e;
                        let t = (0, r.rJ)(s.db, l),
                            a = (0, r.P)(t, (0, r._M)("status", "==", "published")),
                            n = (await (0, r.GG)(a)).docs.map(e => {
                                var t, a;
                                return {
                                    id: e.id,
                                    ...e.data(),
                                    createdAt: null == (t = e.data().createdAt) ? void 0 : t.toDate(),
                                    updatedAt: null == (a = e.data().updatedAt) ? void 0 : a.toDate()
                                }
                            }).sort((e, t) => t.createdAt.getTime() - e.createdAt.getTime());
                        return i.r.set("pyqs_published", n, 30), n
                    },
                    async incrementDownloads(e) {
                        let t = (0, r.H9)(s.db, l, e),
                            a = (await this.getPublishedPYQs()).find(t => t.id === e);
                        a && await (0, r.mZ)(t, {
                            downloads: (a.downloads || 0) + 1
                        })
                    }
                }
        },
        5142: (e, t, a) => {
            "use strict";
            a.d(t, {
                c: () => o
            });
            var s = a(550),
                r = a(9708),
                i = a(9947);
            let l = "resources",
                n = "resourceCategories",
                o = {
                    async getAllResources() {
                        let e = i.r.get("resources_all");
                        if (e) return e;
                        let t = (await (0, r.GG)((0, r.rJ)(s.db, l))).docs.map(e => ({
                            id: e.id,
                            ...e.data()
                        }));
                        return i.r.set("resources_all", t, 30), t
                    },
                    async getResourcesByCategory(e) {
                        let t = (0, r.P)((0, r.rJ)(s.db, l), (0, r._M)("category", "==", e));
                        return (await (0, r.GG)(t)).docs.map(e => ({
                            id: e.id,
                            ...e.data()
                        }))
                    },
                    async getPublishedResources() {
                        let e = i.r.get("resources_published");
                        if (e) return e;
                        let t = (0, r.P)((0, r.rJ)(s.db, l), (0, r._M)("status", "==", "published")),
                            a = (await (0, r.GG)(t)).docs.map(e => ({
                                id: e.id,
                                ...e.data()
                            }));
                        return i.r.set("resources_published", a, 30), a
                    },
                    async addResource(e) {
                        let t = await (0, r.gS)((0, r.rJ)(s.db, l), { ...e,
                            createdAt: new Date,
                            updatedAt: new Date,
                            downloads: 0,
                            clicks: 0
                        });
                        return i.r.clear("resources_all"), i.r.clear("resources_published"), t.id
                    },
                    async incrementClicks(e) {
                        let t = (0, r.H9)(s.db, l, e),
                            a = (await (0, r.GG)((0, r.P)((0, r.rJ)(s.db, l)))).docs.find(t => t.id === e);
                        if (a) {
                            let e = a.data().clicks || 0;
                            await (0, r.mZ)(t, {
                                clicks: e + 1
                            })
                        }
                    },
                    async updateResource(e, t) {
                        let a = (0, r.H9)(s.db, l, e);
                        await (0, r.mZ)(a, { ...t,
                            updatedAt: new Date
                        }), i.r.clear("resources_all"), i.r.clear("resources_published")
                    },
                    async deleteResource(e) {
                        await (0, r.kd)((0, r.H9)(s.db, l, e)), i.r.clear("resources_all"), i.r.clear("resources_published")
                    },
                    async getAllCategories() {
                        let e = i.r.get("categories_all");
                        if (e) return e;
                        let t = (await (0, r.GG)((0, r.rJ)(s.db, n))).docs.map(e => ({
                            id: e.id,
                            ...e.data()
                        })).sort((e, t) => e.order - t.order);
                        return i.r.set("categories_all", t, 60), t
                    },
                    async getActiveCategories() {
                        let e = i.r.get("categories_active");
                        if (e) return e;
                        let t = (0, r.P)((0, r.rJ)(s.db, n), (0, r._M)("isActive", "==", !0)),
                            a = (await (0, r.GG)(t)).docs.map(e => ({
                                id: e.id,
                                ...e.data()
                            })).sort((e, t) => e.order - t.order);
                        return i.r.set("categories_active", a, 60), a
                    },
                    async addCategory(e) {
                        let t = await (0, r.gS)((0, r.rJ)(s.db, n), { ...e,
                            createdAt: new Date,
                            updatedAt: new Date
                        });
                        return i.r.clear("categories_all"), i.r.clear("categories_active"), t.id
                    },
                    async updateCategory(e, t) {
                        let a = (0, r.H9)(s.db, n, e);
                        await (0, r.mZ)(a, { ...t,
                            updatedAt: new Date
                        }), i.r.clear("categories_all"), i.r.clear("categories_active")
                    },
                    async deleteCategory(e) {
                        await (0, r.kd)((0, r.H9)(s.db, n, e)), i.r.clear("categories_all"), i.r.clear("categories_active")
                    }
                }
        },
        6138: (e, t, a) => {
            "use strict";
            a.d(t, {
                default: () => i
            });
            var s = a(2115),
                r = a(63);

            function i() {
                let e = (0, r.useRouter)(),
                    t = (0, r.usePathname)();
                return (0, s.useEffect)(() => {
                    let a = a => {
                        if (!(a.target instanceof HTMLInputElement || a.target instanceof HTMLTextAreaElement) && !a.target.isContentEditable) {
                            if ("Escape" === a.key) {
                                if (a.preventDefault(), "/" === t) return;
                                e.back()
                            }(a.altKey || a.metaKey) && "h" === a.key && (a.preventDefault(), e.push("/")), (a.altKey || a.metaKey) && "r" === a.key && (a.preventDefault(), e.push("/resources")), (a.altKey || a.metaKey) && "e" === a.key && (a.preventDefault(), e.push("/events")), (a.altKey || a.metaKey) && "c" === a.key && (a.preventDefault(), e.push("/council")), (a.altKey || a.metaKey) && "t" === a.key && (a.preventDefault(), e.push("/teams")), (a.altKey || a.metaKey) && "k" === a.key && (a.preventDefault(), alert("⌨️ Keyboard Shortcuts:\n\nESC - Go back\nAlt+H - Home\nAlt+R - Resources\nAlt+E - Events\nAlt+C - Council\nAlt+T - Teams\nAlt+K - Show shortcuts\n\n(Use Option key on Mac)"))
                        }
                    };
                    return window.addEventListener("keydown", a), () => window.removeEventListener("keydown", a)
                }, [e, t]), null
            }
        },
        7012: (e, t, a) => {
            "use strict";
            a.d(t, {
                default: () => c
            });
            var s = a(5155),
                r = a(2115),
                i = a(7237),
                l = a(6698),
                n = a(6983),
                o = a(9559);

            function c(e) {
                let {
                    children: t
                } = e, [a, c] = (0, r.useState)(null), [d, x] = (0, r.useState)(!1);
                (0, r.useEffect)(() => {
                    h()
                }, []);
                let h = async () => {
                        try {
                            let e = await (0, i.W)();
                            e.isEnabled && c(e)
                        } catch (e) {
                            console.error("Error checking maintenance:", e)
                        }
                    },
                    m = async () => {
                        x(!0);
                        try {
                            (await (0, i.W)()).isEnabled ? setTimeout(() => x(!1), 1e3) : window.location.reload()
                        } catch (e) {
                            console.error("Error checking maintenance:", e), x(!1)
                        }
                    };
                return (null == a ? void 0 : a.isEnabled) ? (0, s.jsx)("div", {
                    className: "min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4",
                    children: (0, s.jsxs)("div", {
                        className: "max-w-2xl w-full text-center",
                        children: [(0, s.jsx)("div", {
                            className: "mb-8 flex justify-center",
                            children: (0, s.jsxs)("div", {
                                className: "relative",
                                children: [(0, s.jsx)("div", {
                                    className: "absolute inset-0 bg-yellow-500 blur-3xl opacity-20 animate-pulse"
                                }), (0, s.jsx)(l.A, {
                                    className: "w-24 h-24 text-yellow-500 relative animate-bounce"
                                })]
                            })
                        }), (0, s.jsx)("h1", {
                            className: "text-5xl md:text-6xl font-bold text-white mb-4",
                            children: "Under Maintenance"
                        }), (0, s.jsx)("p", {
                            className: "text-xl text-gray-300 mb-8",
                            children: a.message
                        }), (0, s.jsx)("div", {
                            className: "bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 mb-8",
                            children: (0, s.jsxs)("div", {
                                className: "flex items-center justify-center gap-3 text-gray-400",
                                children: [(0, s.jsx)(n.A, {
                                    className: "w-5 h-5"
                                }), (0, s.jsx)("span", {
                                    children: a.estimatedEndTime ? "Expected back: ".concat(new Date(a.estimatedEndTime).toLocaleString()) : "We'll be back shortly"
                                })]
                            })
                        }), (0, s.jsx)("div", {
                            className: "flex flex-col sm:flex-row gap-4 justify-center",
                            children: (0, s.jsxs)("button", {
                                onClick: m,
                                disabled: d,
                                className: "inline-flex items-center justify-center gap-2 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 disabled:bg-yellow-600 disabled:opacity-50 text-gray-900 font-semibold rounded-xl transition-colors",
                                children: [(0, s.jsx)(o.A, {
                                    className: "w-5 h-5 ".concat(d ? "animate-spin" : "")
                                }), d ? "Checking..." : "Check Again"]
                            })
                        }), (0, s.jsxs)("p", {
                            className: "text-sm text-gray-500 mt-8",
                            children: ["If you need immediate assistance, please contact us at", " ", (0, s.jsx)("a", {
                                href: "mailto:namdapha-webad@ds.study.iitm.ac.in",
                                className: "text-yellow-500 hover:underline",
                                children: "namdapha-webad@ds.study.iitm.ac.in"
                            })]
                        })]
                    })
                }) : (0, s.jsx)(s.Fragment, {
                    children: t
                })
            }
        },
        7237: (e, t, a) => {
            "use strict";
            a.d(t, {
                W: () => i
            });
            var s = a(550),
                r = a(9708);
            let i = async () => {
                try {
                    let e = (0, r.H9)(s.db, "settings/maintenance"),
                        t = await (0, r.x7)(e);
                    if (t.exists()) return t.data();
                    return {
                        isEnabled: !1,
                        message: ""
                    }
                } catch (e) {
                    return console.error("Error getting maintenance status:", e), {
                        isEnabled: !1,
                        message: ""
                    }
                }
            }
        },
        7696: (e, t, a) => {
            "use strict";
            a.d(t, {
                e: () => i
            });
            var s = a(550),
                r = a(9708);
            let i = {
                async getActiveContacts() {
                    let e = (0, r.P)((0, r.rJ)(s.db, "contacts"), (0, r._M)("status", "==", "active"));
                    return (await (0, r.GG)(e)).docs.map(e => {
                        let t = e.data();
                        return {
                            id: e.id,
                            ...t,
                            category: t.category || t.type
                        }
                    }).sort((e, t) => e.order - t.order)
                }
            }
        },
        9764: (e, t, a) => {
            Promise.resolve().then(a.t.bind(a, 1290, 23)), Promise.resolve().then(a.bind(a, 7012)), Promise.resolve().then(a.bind(a, 2319)), Promise.resolve().then(a.bind(a, 6138)), Promise.resolve().then(a.bind(a, 3464)), Promise.resolve().then(a.bind(a, 136)), Promise.resolve().then(a.t.bind(a, 1933, 23)), Promise.resolve().then(a.t.bind(a, 798, 23)), Promise.resolve().then(a.t.bind(a, 1423, 23)), Promise.resolve().then(a.t.bind(a, 6397, 23)), Promise.resolve().then(a.t.bind(a, 2480, 23))
        },
        9947: (e, t, a) => {
            "use strict";
            a.d(t, {
                r: () => r
            });
            let s = "namdapha_cache_";
            class r {
                static set(e, t) {
                    let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 30,
                        r = {
                            data: t,
                            timestamp: Date.now(),
                            ttl: 60 * a * 1e3
                        };
                    this.memoryCache.set(e, r);
                    try {
                        localStorage.setItem(s + e, JSON.stringify(r))
                    } catch (e) {}
                }
                static get(e) {
                    let t = this.memoryCache.get(e);
                    if (!t) try {
                        let a = localStorage.getItem(s + e);
                        a && (t = JSON.parse(a), this.memoryCache.set(e, t))
                    } catch (e) {
                        return null
                    }
                    return t ? Date.now() - t.timestamp > t.ttl ? (this.clear(e), null) : t.data : null
                }
                static clear(e) {
                    this.memoryCache.delete(e);
                    try {
                        localStorage.removeItem(s + e)
                    } catch (e) {}
                }
                static clearAll() {
                    this.memoryCache.clear();
                    try {
                        Object.keys(localStorage).filter(e => e.startsWith(s)).forEach(e => localStorage.removeItem(e))
                    } catch (e) {}
                }
            }
            r.memoryCache = new Map
        }
    },
    e => {
        e.O(0, [1741, 2735, 9135, 6711, 5239, 1845, 2619, 5184, 8441, 1255, 7358], () => e(e.s = 9764)), _N_E = e.O()
    }
]);