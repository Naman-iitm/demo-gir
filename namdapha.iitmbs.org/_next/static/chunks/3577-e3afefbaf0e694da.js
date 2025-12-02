"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3577], {
        370: (e, t, a) => {
            a.d(t, {
                default: () => n
            });
            var r = a(5155),
                i = a(2115),
                s = a(5239);
            let l = ["/_MG_0268.webp", "/_MG_0296.webp", "/_MG_0303.webp", "/_MG_0307.webp", "/_MG_0312.webp", "/_MG_0336.webp", "/_MG_0354.webp", "/_MG_0355.webp"];

            function n() {
                let [e, t] = (0, i.useState)(l), a = (0, i.useRef)(null);
                return (0, i.useEffect)(() => (a.current = window.setInterval(() => {
                    t(e => e.length <= 1 ? e : [...e.slice(1), e[0]])
                }, 2800), () => {
                    null !== a.current && window.clearInterval(a.current)
                }), []), (0, r.jsxs)("div", {
                    className: "w-full max-w-[480px] h-[360px] md:h-[460px] relative flex items-center justify-center",
                    children: [e.map((e, t) => {
                        let a = ["translate3d(0, -8px, 0) rotate(0deg) scale(1.02)", "translate3d(0, 6px, 0) rotate(6deg) scale(0.98)", "translate3d(0, 26px, 0) rotate(-6deg) scale(0.94)"],
                            i = {
                                width: 300 - 20 * (2 === t),
                                height: 380 - 40 * (2 === t),
                                zIndex: 30 - t,
                                transform: a[t] || a[2],
                                transition: "transform 700ms cubic-bezier(.2,.9,.2,1)",
                                boxShadow: "0 30px 60px rgba(20,20,20,0.25)",
                                borderRadius: 18,
                                overflow: "hidden",
                                background: "rgba(255,255,255,0.85)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                willChange: "transform"
                            };
                        return 1 === t && (i.left = 18), 2 === t && (i.left = -8), (0, r.jsx)("div", {
                            className: "absolute rounded-[18px] overflow-hidden border border-white/10 flex items-center justify-center",
                            style: i,
                            children: (0, r.jsx)(s.default, {
                                src: e,
                                alt: "gallery-".concat(t),
                                fill: !0,
                                className: "object-cover",
                                style: {
                                    pointerEvents: "none"
                                }
                            })
                        }, e)
                    }), (0, r.jsx)("div", {
                        "aria-hidden": !0,
                        className: "absolute rounded-[22px]",
                        style: {
                            width: 360,
                            height: 240,
                            bottom: -18,
                            right: 10,
                            background: "linear-gradient(180deg, rgba(0,0,0,0.06), rgba(0,0,0,0))",
                            filter: "blur(22px)",
                            zIndex: 0
                        }
                    })]
                })
            }
        },
        550: (e, t, a) => {
            a.d(t, {
                db: () => l
            });
            var r = a(2078),
                i = a(9708);
            let s = 0 === (0, r.Dk)().length ? (0, r.Wp)({
                    apiKey: "AIzaSyDmmdMaYidH3IOu0IFGGlawVljSd0fL7E4",
                    authDomain: "namdapha-website.firebaseapp.com",
                    projectId: "namdapha-website",
                    storageBucket: "namdapha-website.appspot.com",
                    messagingSenderId: "808670989465",
                    appId: "1:808670989465:web:b569505a4ac1feb51c7c08"
                }) : (0, r.Dk)()[0],
                l = (0, i.aU)(s)
        },
        1358: (e, t, a) => {
            a.d(t, {
                default: () => d
            });
            var r = a(5155),
                i = a(2115),
                s = a(951),
                l = a(6497),
                n = a(5239);
            let o = [{
                id: 0,
                name: "Chess Squad Champions",
                profielpic: "/Chess.png",
                story: "Our chess team dominated the inter-house championship, showcasing exceptional strategic thinking and teamwork. Congratulations to all winners!"
            }, {
                id: 1,
                name: "Kho Kho Female Warriors",
                profielpic: "/KhoKho.png",
                story: "The female Kho Kho team delivered outstanding performances, demonstrating speed, agility, and remarkable coordination. A proud moment for Namdapha!"
            }, {
                id: 2,
                name: "IPL Auction Winners",
                profielpic: "/IPLAuction.png",
                story: "Strategic brilliance and quick thinking led our team to victory in the IPL Auction event. Their analytical skills and teamwork were truly exceptional!"
            }, {
                id: 3,
                name: "Sprint Saga & Escape Room",
                profielpic: "/SprintSagaandescaperoom.png",
                story: "Amazing achievements in multiple events! From lightning-fast sprints to solving complex puzzles, our champions proved their versatility and determination!"
            }];

            function d() {
                let [e, t] = (0, i.useState)(0), a = (0, i.useRef)(null), d = () => {
                    t(e => (e + 1) % o.length)
                };
                (0, i.useEffect)(() => (a.current && clearInterval(a.current), a.current = setInterval(d, 4e3), () => {
                    a.current && clearInterval(a.current)
                }), []);
                let c = () => {
                    a.current && clearInterval(a.current), d(), a.current = setInterval(d, 4e3)
                };
                return (0, r.jsxs)("div", {
                    className: "flex flex-col justify-center items-center md:w-[58%] lg:w-[60%] overflow-hidden contain-paint",
                    children: [(0, r.jsx)("div", {
                        className: "hidden md:flex items-center justify-center gap-3 lg:gap-4 w-full h-[30rem] lg:h-[34rem] xl:h-[38rem] will-change-transform",
                        children: (() => {
                            let t = [];
                            for (let a = 0; a < o.length; a++) {
                                let r = (e + a) % o.length;
                                t.push({ ...o[r],
                                    position: a
                                })
                            }
                            return t
                        })().map((e, t) => {
                            let a = 0 === t;
                            return (0, r.jsxs)(s.P.div, {
                                layout: !0,
                                initial: !1,
                                animate: {
                                    width: a ? "var(--featured-width)" : "var(--queue-width)",
                                    opacity: a ? 1 : .7
                                },
                                transition: {
                                    layout: {
                                        duration: .6,
                                        ease: [.4, 0, .2, 1]
                                    },
                                    width: {
                                        duration: .6,
                                        ease: [.4, 0, .2, 1]
                                    },
                                    opacity: {
                                        duration: .4
                                    }
                                },
                                className: "relative rounded-2xl overflow-hidden border-2 border-gray-600 cursor-pointer flex-shrink-0 [--featured-width:32vw] lg:[--featured-width:30vw] xl:[--featured-width:28vw] 2xl:[--featured-width:26vw] [--queue-width:5vw] lg:[--queue-width:5.5vw] xl:[--queue-width:6vw] 2xl:[--queue-width:6vw] h-[26rem] lg:h-[30rem] xl:h-[34rem]",
                                onClick: () => !a && c(),
                                children: [(0, r.jsx)(n.default, {
                                    src: e.profielpic,
                                    alt: e.name,
                                    fill: !0,
                                    sizes: "(max-width: 1024px) 28vw, 24vw",
                                    quality: 85,
                                    loading: "lazy",
                                    className: "object-cover object-center"
                                }), (0, r.jsx)(s.P.div, {
                                    initial: !1,
                                    animate: {
                                        opacity: a ? 1 : .5
                                    },
                                    transition: {
                                        duration: .4
                                    },
                                    className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                                }), !a && (0, r.jsx)(s.P.div, {
                                    initial: {
                                        opacity: 0
                                    },
                                    animate: {
                                        opacity: 1
                                    },
                                    exit: {
                                        opacity: 0
                                    },
                                    transition: {
                                        duration: .3,
                                        delay: .2
                                    },
                                    className: "absolute inset-0 flex items-center justify-center",
                                    children: (0, r.jsx)("div", {
                                        className: "transform -rotate-90 whitespace-nowrap",
                                        children: (0, r.jsx)("p", {
                                            className: "text-white font-bold text-base lg:text-lg xl:text-xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]",
                                            children: e.name
                                        })
                                    })
                                })]
                            }, e.id)
                        })
                    }), (0, r.jsx)("div", {
                        className: "md:hidden w-full h-[22rem] relative",
                        children: (0, r.jsx)(l.N, {
                            mode: "wait",
                            children: (0, r.jsxs)(s.P.div, {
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
                                    duration: .5
                                },
                                className: "absolute inset-0 rounded-2xl overflow-hidden border-2 border-gray-600",
                                children: [(0, r.jsx)(n.default, {
                                    src: o[e].profielpic,
                                    alt: o[e].name,
                                    fill: !0,
                                    sizes: "100vw",
                                    quality: 85,
                                    className: "object-cover object-center"
                                }), (0, r.jsx)("div", {
                                    className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                                })]
                            }, e)
                        })
                    }), (0, r.jsxs)("div", {
                        className: "flex gap-6 mt-6 md:mt-8",
                        children: [(0, r.jsx)("button", {
                            onClick: () => {
                                a.current && clearInterval(a.current), t(e => (e - 1 + o.length) % o.length), a.current = setInterval(d, 4e3)
                            },
                            className: "w-10 h-10 lg:w-12 lg:h-12 relative bg-gray-800/50 hover:bg-gray-700/70 hover:scale-110 rounded-full flex justify-center items-center shrink-0 cursor-pointer transition-all duration-300 border border-gray-600/30",
                            children: (0, r.jsx)("svg", {
                                className: "w-5 h-5 lg:w-6 lg:h-6 text-white",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24",
                                children: (0, r.jsx)("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: 2,
                                    d: "M15 19l-7-7 7-7"
                                })
                            })
                        }), (0, r.jsx)("button", {
                            onClick: c,
                            className: "w-10 h-10 lg:w-12 lg:h-12 relative bg-gray-800/50 hover:bg-gray-700/70 hover:scale-110 rounded-full flex justify-center items-center shrink-0 cursor-pointer transition-all duration-300 backdrop-blur-sm border border-gray-600/30",
                            children: (0, r.jsx)("svg", {
                                className: "w-5 h-5 lg:w-6 lg:h-6 text-white",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24",
                                children: (0, r.jsx)("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: 2,
                                    d: "M9 5l7 7-7 7"
                                })
                            })
                        })]
                    }), (0, r.jsx)("div", {
                        className: "flex gap-2 mt-4",
                        children: o.map((i, s) => (0, r.jsx)("button", {
                            onClick: () => {
                                a.current && clearInterval(a.current), t(s), a.current = setInterval(d, 4e3)
                            },
                            className: "h-1.5 rounded-full transition-all duration-300 ".concat(s === e ? "w-8 bg-white" : "w-1.5 bg-white/40 hover:bg-white/60")
                        }, s))
                    })]
                })
            }
        },
        5792: (e, t, a) => {
            a.d(t, {
                default: () => s
            });
            var r = a(5155),
                i = a(2115);

            function s() {
                let e = (0, i.useRef)(null);
                return (0, i.useEffect)(() => {
                    let t = e.current;
                    if (!t) return;
                    let a = t.getContext("2d");
                    if (!a) return;
                    let r = t.width = t.offsetWidth,
                        i = t.height = t.offsetHeight,
                        s = () => {
                            r = t.width = t.offsetWidth, i = t.height = t.offsetHeight
                        };

                    function l(e, t) {
                        return Math.random() * (t - e) + e
                    }
                    window.addEventListener("resize", s);
                    class n {
                        draw() {
                            a.beginPath(), a.moveTo(this.path[0].x, this.path[0].y);
                            for (let e = 1; e < this.path.length; e++) a.lineTo(this.path[e].x, this.path[e].y);
                            let e = 1 - this.life / 20;
                            a.strokeStyle = "rgba(180,100,255,".concat(e, ")"), a.lineWidth = 2, a.shadowBlur = 20, a.shadowColor = "white", a.stroke()
                        }
                        update() {
                            this.life++, this.draw()
                        }
                        isDead() {
                            return this.life > 20
                        }
                        constructor() {
                            this.x = r / 2, this.y = i / 2, this.length = l(80, 180), this.path = [{
                                x: this.x,
                                y: this.y
                            }], this.life = 0;
                            let e = l(0, 2 * Math.PI),
                                t = this.x,
                                a = this.y;
                            for (let r = 0; r < this.length; r++) t += 4 * Math.cos(e), a += 4 * Math.sin(e), e += l(-.3, .3), this.path.push({
                                x: t,
                                y: a
                            })
                        }
                    }
                    let o = [];
                    return ! function e() {
                        a.clearRect(0, 0, r, i), .2 > Math.random() && o.push(new n), o.forEach((e, t) => {
                            e.update(), e.isDead() && o.splice(t, 1)
                        }), requestAnimationFrame(e)
                    }(), () => {
                        window.removeEventListener("resize", s)
                    }
                }, []), (0, r.jsx)("canvas", {
                    ref: e,
                    className: "absolute inset-0 w-full h-full",
                    style: {
                        zIndex: 0
                    }
                })
            }
        },
        9782: (e, t, a) => {
            a.d(t, {
                default: () => p
            });
            var r = a(5155),
                i = a(5239),
                s = a(2115),
                l = a(951),
                n = a(550),
                o = a(9708);
            let d = "activities",
                c = {
                    async getAllActivities() {
                        let e = (0, o.rJ)(n.db, d);
                        return (await (0, o.GG)(e)).docs.map(e => {
                            var t, a;
                            return {
                                id: e.id,
                                ...e.data(),
                                createdAt: null == (t = e.data().createdAt) ? void 0 : t.toDate(),
                                updatedAt: null == (a = e.data().updatedAt) ? void 0 : a.toDate()
                            }
                        }).sort((e, t) => e.order - t.order)
                    },
                    async getVisibleActivities() {
                        let e = (0, o.rJ)(n.db, d),
                            t = (0, o.P)(e, (0, o._M)("isVisible", "==", !0));
                        return (await (0, o.GG)(t)).docs.map(e => {
                            var t, a;
                            return {
                                id: e.id,
                                ...e.data(),
                                createdAt: null == (t = e.data().createdAt) ? void 0 : t.toDate(),
                                updatedAt: null == (a = e.data().updatedAt) ? void 0 : a.toDate()
                            }
                        }).sort((e, t) => e.order - t.order)
                    },
                    async addActivity(e) {
                        let t = (0, o.rJ)(n.db, d);
                        return (await (0, o.gS)(t, { ...e,
                            createdAt: o.Dc.now(),
                            updatedAt: o.Dc.now()
                        })).id
                    },
                    async updateActivity(e, t) {
                        let a = (0, o.H9)(n.db, d, e);
                        await (0, o.mZ)(a, { ...t,
                            updatedAt: o.Dc.now()
                        })
                    },
                    async deleteActivity(e) {
                        let t = (0, o.H9)(n.db, d, e);
                        await (0, o.kd)(t)
                    }
                },
                h = [{
                    name: "Valorant Vanguards",
                    description: "Tactical minds meet here — participate in Valorant tournaments, discussions, and team-building for the win.",
                    logo: "5_20251023_223111_0004.svg",
                    poster: "/valorant.webp",
                    category: "Gaming & Strategy",
                    isVisible: !0,
                    order: 0,
                    createdAt: new Date,
                    updatedAt: new Date
                }, {
                    name: "Clanforge",
                    description: "Build, battle, and bond — unite with fellow strategists for casual and competitive Clash of Clans gaming.",
                    logo: "2_20251023_223111_0001.svg",
                    poster: "/coc.webp",
                    category: "Gaming & Strategy",
                    isVisible: !0,
                    order: 1,
                    createdAt: new Date,
                    updatedAt: new Date
                }, {
                    name: "The Battleground",
                    description: "Squad up for high-octane BGMI matches — from fun room games to intense competitions, we play it all.",
                    logo: "8_20251023_223111_0007.svg",
                    poster: "/bgmi.webp",
                    category: "Gaming & Strategy",
                    isVisible: !0,
                    order: 2,
                    createdAt: new Date,
                    updatedAt: new Date
                }, {
                    name: "Knights64",
                    description: "Check your mind and master your moves through tournaments, puzzles, and engaging chess discussions.",
                    logo: "7_20251023_223111_0006.svg",
                    poster: "/chess.webp",
                    category: "Gaming & Strategy",
                    isVisible: !0,
                    order: 3,
                    createdAt: new Date,
                    updatedAt: new Date
                }, {
                    name: "FireStorm",
                    description: "For those who live for the thrill of battle — join casual and competitive Free Fire matches with your housemates.",
                    logo: "/FreeStorm.png",
                    poster: "/freefire.webp",
                    category: "Gaming & Strategy",
                    isVisible: !0,
                    order: 4,
                    createdAt: new Date,
                    updatedAt: new Date
                }, {
                    name: "Geek Squad",
                    description: "A reserved circle for true tech enthusiasts — coding, hackathons, robotics, and serious team collaborations await.",
                    logo: "/4_20251023_223111_0003.svg",
                    poster: "/freefire.webp",
                    category: "Tech & Innovation",
                    isVisible: !0,
                    order: 5,
                    createdAt: new Date,
                    updatedAt: new Date
                }, {
                    name: "ElectroSphere",
                    description: "A dedicated space for ES students of our house — connect, collaborate, and share course updates and opportunities.",
                    logo: "/11_20251023_223111_0010.svg",
                    poster: "/freefire.webp",
                    category: "Tech & Innovation",
                    isVisible: !0,
                    order: 6,
                    createdAt: new Date,
                    updatedAt: new Date
                }, {
                    name: "Trivia Titans",
                    description: "Fuel your curiosity with quizzes, trivia nights, and practice sessions designed to challenge and excite your mind.",
                    logo: "/6_20251023_223111_0005.svg",
                    poster: "/freefire.webp",
                    category: "Tech & Innovation",
                    isVisible: !0,
                    order: 7,
                    createdAt: new Date,
                    updatedAt: new Date
                }, {
                    name: "Kavya",
                    description: "A haven for poets, storytellers, and writers - let your imagination flow through verses, tales, and creative expression.",
                    logo: "/9_20251023_223111_0008.svg",
                    poster: "/freefire.webp",
                    category: "Arts, Expression & Public Speaking",
                    isVisible: !0,
                    order: 8,
                    createdAt: new Date,
                    updatedAt: new Date
                }, {
                    name: "Pulse of Arts",
                    description: "Where creativity comes alive — showcase your talent in photography, dance, music, sketching, and all things artistic.",
                    logo: "/10_20251023_223111_0009.svg",
                    poster: "/photography.webp",
                    category: "Arts, Expression & Public Speaking",
                    isVisible: !0,
                    order: 9,
                    createdAt: new Date,
                    updatedAt: new Date
                }, {
                    name: "The Podium",
                    description: "Where words win wars — join for debates, JAMs, and public speaking sessions that sharpen your expression and confidence.",
                    logo: "/3_20251023_223111_0002.svg",
                    poster: "/freefire.webp",
                    category: "Arts, Expression & Public Speaking",
                    isVisible: !0,
                    order: 10,
                    createdAt: new Date,
                    updatedAt: new Date
                }];

            function p() {
                let [e, t] = (0, s.useState)("Gaming & Strategy"), [a, n] = (0, s.useState)([]), [, o] = (0, s.useState)(!0), [d, p] = (0, s.useState)([]), [u, m] = (0, s.useState)(!1), [g, x] = (0, s.useState)(""), [b, f] = (0, s.useState)(!1), [w, v] = (0, s.useState)(null), y = s.useRef(null);
                (0, s.useEffect)(() => {
                    let e = y.current;
                    if (!e) return;
                    let t = setInterval(() => {
                        let t = e.scrollWidth - e.clientWidth;
                        e.scrollLeft >= t ? e.scrollTo({
                            left: 0,
                            behavior: "smooth"
                        }) : e.scrollBy({
                            left: .65 * e.clientWidth,
                            behavior: "smooth"
                        })
                    }, 3e3);
                    return () => clearInterval(t)
                }, [e]), (0, s.useEffect)(() => {
                    (async () => {
                        try {
                            let e = await c.getVisibleActivities();
                            n(e)
                        } catch (e) {
                            console.error("Failed to fetch activities:", e)
                        } finally {
                            o(!1)
                        }
                    })()
                }, []), (0, s.useEffect)(() => {
                    p(Array.from({
                        length: 50
                    }, () => ({
                        top: "".concat(100 * Math.random(), "%"),
                        left: "".concat(100 * Math.random(), "%"),
                        delay: "".concat(3 * Math.random(), "s"),
                        duration: "".concat(2 + 2 * Math.random(), "s")
                    })))
                }, []);
                let j = a.length > 0 ? a : h;
                return (0, r.jsxs)("section", {
                    className: "flex flex-col items-center z-10 relative justify-center text-white bg-black overflow-hidden transform-gpu contain-paint",
                    children: [(0, r.jsx)("div", {
                        className: "absolute inset-0 pointer-events-none",
                        children: d.map((e, t) => (0, r.jsx)("div", {
                            className: "absolute w-1 h-1 bg-white rounded-full animate-twinkle",
                            style: {
                                top: e.top,
                                left: e.left,
                                animationDelay: e.delay,
                                animationDuration: e.duration
                            }
                        }, t))
                    }), (0, r.jsx)("div", {
                        className: "w-full overflow-hidden leading-[0] transform-gpu",
                        children: (0, r.jsx)("svg", {
                            className: "relative block w-full h-[100px] md:h-[150px]",
                            xmlns: "http://www.w3.org/2000/svg",
                            viewBox: "0 0 1440 120",
                            preserveAspectRatio: "none",
                            children: (0, r.jsx)("path", {
                                d: "M0,0 C240,100 480,100 720,50 C960,0 1200,0 1440,50 L1440,0 L0,0 Z",
                                fill: "rgb(228,229,231)"
                            })
                        })
                    }), (0, r.jsx)("div", {
                        className: "w-full py-10 px-6 md:px-10 lg:px-12",
                        children: (0, r.jsxs)("div", {
                            className: "max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 items-start",
                            children: [(0, r.jsxs)("div", {
                                className: "w-full lg:w-2/5 flex flex-col gap-6",
                                children: [(0, r.jsx)("h2", {
                                    className: "text-4xl md:text-5xl xl:text-6xl font-title font-medium bg-[radial-gradient(89.47%_51.04%_at_44.27%_50%,_#E2E3E9_0%,_#D4D6DE_52.73%,_#3D3F4C_100%)] bg-clip-text text-transparent",
                                    children: "Namdapha Activites"
                                }), (0, r.jsx)("p", {
                                    className: "text-sm lg:text-base font-light text-gray-300 text-pretty",
                                    children: "Namdapha Activities brings together a vibrant mix of 11 communities — from gaming and coding to art, storytelling, and debate. It's where students connect, collaborate, and grow by pursuing what they love beyond the classroom."
                                }), (0, r.jsxs)("div", {
                                    className: "flex flex-col gap-3 mt-4",
                                    children: [(0, r.jsx)("button", {
                                        onClick: () => t("Gaming & Strategy"),
                                        className: "text-left px-4 py-3 rounded-xl border transition-all ".concat("Gaming & Strategy" == e ? "bg-purple-900/30 border-purple-800/50 shadow-[0px_0px_30px_10px_rgba(59,12,187,0.3)]" : "border-gray-600 hover:border-gray-500"),
                                        children: "Gaming Arena"
                                    }), (0, r.jsx)("button", {
                                        onClick: () => t("Tech & Innovation"),
                                        className: "text-left px-4 py-3 rounded-xl border transition-all ".concat("Tech & Innovation" == e ? "bg-purple-900/30 border-purple-800/50 shadow-[0px_0px_30px_10px_rgba(59,12,187,0.3)]" : "border-gray-600 hover:border-gray-500"),
                                        children: "Tech Clubs"
                                    }), (0, r.jsx)("button", {
                                        onClick: () => t("Arts, Expression & Public Speaking"),
                                        className: "text-left px-4 py-3 rounded-xl border transition-all ".concat("Arts, Expression & Public Speaking" == e ? "bg-purple-900/30 border-purple-800/50 shadow-[0px_0px_30px_10px_rgba(59,12,187,0.3)]" : "border-gray-600 hover:border-gray-500"),
                                        children: "Arts & Culture"
                                    })]
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "w-full lg:w-3/5 relative",
                                children: [(0, r.jsx)("div", {
                                    className: "md:hidden",
                                    children: ["Gaming & Strategy", "Tech & Innovation", "Arts, Expression & Public Speaking"].map(t => e == t && (0, r.jsx)("div", {
                                        ref: y,
                                        className: "flex overflow-x-auto gap-4 snap-x snap-mandatory scrollbar-hide pb-4",
                                        children: j.filter(e => e.category == t).slice(0, 4).map(e => (0, r.jsxs)("div", {
                                            className: "relative rounded-xl border border-gray-700 bg-black overflow-visible contain-paint flex-shrink-0 w-[65vw] snap-start",
                                            children: [(0, r.jsx)("div", {
                                                className: "absolute -inset-[1px] rounded-xl bg-pink-700 blur-lg animate-border-glow"
                                            }), (0, r.jsxs)("div", {
                                                className: "relative bg-black rounded-xl flex flex-col justify-center items-center",
                                                children: [(0, r.jsx)(i.default, {
                                                    src: e.poster,
                                                    alt: e.name,
                                                    width: 400,
                                                    height: 300,
                                                    className: "h-48 w-full rounded-t-[10px] object-cover mb-2",
                                                    priority: !0
                                                }), (0, r.jsx)(i.default, {
                                                    src: e.logo,
                                                    alt: e.name,
                                                    width: 88,
                                                    height: 88,
                                                    className: "h-22 w-22 rounded-full -mt-13 bg-black object-cover",
                                                    priority: !0
                                                }), (0, r.jsx)("h4", {
                                                    className: "text-base mb-2 font-medium lg:text-lg w-full text-start px-4",
                                                    children: e.name
                                                }), (0, r.jsx)("p", {
                                                    className: "text-gray-300 text-xs lg:text-sm w-full text-start pl-4 pr-4 text-pretty line-clamp-3",
                                                    children: e.description
                                                }), (0, r.jsxs)("div", {
                                                    className: "flex flex-col gap-2 w-full px-4 my-4",
                                                    children: [(0, r.jsx)("button", {
                                                        onClick: () => {
                                                            v(e), f(!0)
                                                        },
                                                        className: "bg-black border text-white px-2 py-1 rounded-md w-full cursor-pointer hover:bg-gray-900 transition-colors",
                                                        children: "View Details"
                                                    }), e.registrationLink ? (0, r.jsx)("a", {
                                                        href: e.registrationLink,
                                                        target: "_blank",
                                                        rel: "noopener noreferrer",
                                                        className: "bg-black border text-white px-2 py-1 rounded-md w-full cursor-pointer text-center hover:bg-gray-900 transition-colors",
                                                        children: "Register"
                                                    }) : (0, r.jsx)("button", {
                                                        onClick: () => {
                                                            x(e.name), m(!0)
                                                        },
                                                        className: "bg-black border text-white px-2 py-1 rounded-md w-full cursor-pointer hover:bg-gray-900 transition-colors",
                                                        children: "Register"
                                                    })]
                                                })]
                                            })]
                                        }, e.name))
                                    }, t))
                                }), (0, r.jsx)("div", {
                                    className: "hidden md:block",
                                    children: ["Gaming & Strategy", "Tech & Innovation", "Arts, Expression & Public Speaking"].map(t => (0, r.jsx)(l.P.div, {
                                        className: "grid grid-cols-2 gap-x-6 gap-y-8 max-w-2xl mx-auto",
                                        variants: {
                                            initial: {
                                                display: "none",
                                                opacity: 0,
                                                scale: .8
                                            },
                                            selected: {
                                                opacity: 1,
                                                scale: 1,
                                                display: "grid",
                                                transition: {
                                                    delay: .3,
                                                    ease: "easeIn"
                                                }
                                            }
                                        },
                                        transition: {
                                            duration: .4
                                        },
                                        animate: e == t ? "selected" : "initial",
                                        children: j.filter(e => e.category == t).slice(0, 4).map(e => (0, r.jsxs)("div", {
                                            className: "relative rounded-xl border border-gray-700 bg-black overflow-visible contain-paint",
                                            children: [(0, r.jsx)("div", {
                                                className: "absolute -inset-[1px] rounded-xl bg-pink-700 blur-lg animate-border-glow"
                                            }), (0, r.jsxs)("div", {
                                                className: "relative bg-black rounded-xl flex flex-col justify-center items-center",
                                                children: [(0, r.jsx)(i.default, {
                                                    src: e.poster,
                                                    alt: e.name,
                                                    width: 400,
                                                    height: 300,
                                                    className: "h-48 w-full rounded-t-[10px] object-cover mb-2",
                                                    priority: !0
                                                }), (0, r.jsx)(i.default, {
                                                    src: e.logo,
                                                    alt: e.name,
                                                    width: 88,
                                                    height: 88,
                                                    className: "h-22 w-22 rounded-full -mt-13 bg-black object-cover",
                                                    priority: !0
                                                }), (0, r.jsx)("h4", {
                                                    className: "text-base mb-2 font-medium lg:text-lg w-full text-start px-4",
                                                    children: e.name
                                                }), (0, r.jsx)("p", {
                                                    className: "text-gray-300 text-xs lg:text-sm w-full text-start pl-4 pr-4 text-pretty line-clamp-3",
                                                    children: e.description
                                                }), (0, r.jsxs)("div", {
                                                    className: "flex flex-col gap-2 w-full px-4 my-4",
                                                    children: [(0, r.jsx)("button", {
                                                        onClick: () => {
                                                            v(e), f(!0)
                                                        },
                                                        className: "bg-black border text-white px-2 py-1 rounded-md w-full cursor-pointer hover:bg-gray-900 transition-colors",
                                                        children: "View Details"
                                                    }), e.registrationLink ? (0, r.jsx)("a", {
                                                        href: e.registrationLink,
                                                        target: "_blank",
                                                        rel: "noopener noreferrer",
                                                        className: "bg-black border text-white px-2 py-1 rounded-md w-full cursor-pointer text-center hover:bg-gray-900 transition-colors",
                                                        children: "Register"
                                                    }) : (0, r.jsx)("button", {
                                                        onClick: () => {
                                                            x(e.name), m(!0)
                                                        },
                                                        className: "bg-black border text-white px-2 py-1 rounded-md w-full cursor-pointer hover:bg-gray-900 transition-colors",
                                                        children: "Register"
                                                    })]
                                                })]
                                            })]
                                        }, e.name))
                                    }, t))
                                })]
                            })]
                        })
                    }), (0, r.jsx)("div", {
                        className: "w-full overflow-hidden leading-[0] transform-gpu",
                        children: (0, r.jsx)("svg", {
                            className: "relative block w-full h-[100px] md:h-[150px]",
                            xmlns: "http://www.w3.org/2000/svg",
                            viewBox: "0 0 1440 120",
                            preserveAspectRatio: "none",
                            children: (0, r.jsx)("path", {
                                d: "M0,120 C240,20 480,20 720,70 C960,120 1200,120 1440,70 L1440,120 L0,120 Z",
                                fill: "#000000"
                            })
                        })
                    }), u && (0, r.jsx)("div", {
                        className: "fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4",
                        onClick: () => m(!1),
                        children: (0, r.jsxs)("div", {
                            className: "bg-black/70 backdrop-blur-sm rounded-2xl p-6 md:p-10 border-2 border-white max-w-md w-full relative",
                            onClick: e => e.stopPropagation(),
                            children: [(0, r.jsx)("button", {
                                onClick: () => m(!1),
                                className: "absolute top-4 right-4 bg-white/50 hover:bg-white/70 text-gray-900 rounded-lg px-4 py-2 text-xl transition-colors",
                                children: "\xd7"
                            }), (0, r.jsxs)("div", {
                                className: "text-center py-6 md:py-8",
                                children: [(0, r.jsx)("h3", {
                                    className: "text-xl md:text-[28px] font-bold text-white mb-3 md:mb-4",
                                    children: g
                                }), (0, r.jsx)("p", {
                                    className: "text-white/90 text-sm md:text-[16px] whitespace-nowrap",
                                    children: "Registration form is not available yet. Coming soon!"
                                })]
                            })]
                        })
                    }), b && w && (0, r.jsx)("div", {
                        className: "fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 overflow-y-auto",
                        onClick: () => f(!1),
                        children: (0, r.jsxs)("div", {
                            className: "bg-black/70 backdrop-blur-sm rounded-2xl p-6 md:p-8 border-2 border-white max-w-4xl w-full relative overflow-hidden my-auto",
                            onClick: e => e.stopPropagation(),
                            children: [(0, r.jsx)("button", {
                                onClick: () => f(!1),
                                className: "absolute top-4 right-4 z-20 bg-white/50 hover:bg-white/70 text-gray-900 rounded-lg px-4 py-2 text-xl transition-colors",
                                children: "\xd7"
                            }), (0, r.jsx)("div", {
                                className: "md:hidden absolute inset-0 z-0",
                                children: (0, r.jsx)(i.default, {
                                    src: w.poster,
                                    alt: w.name,
                                    fill: !0,
                                    className: "object-cover opacity-20"
                                })
                            }), (0, r.jsxs)("div", {
                                className: "flex flex-col md:flex-row gap-6 relative z-10",
                                children: [(0, r.jsx)("div", {
                                    className: "hidden md:flex md:w-1/2 flex-col items-center",
                                    children: (0, r.jsxs)("div", {
                                        className: "relative w-full mb-8",
                                        children: [(0, r.jsx)(i.default, {
                                            src: w.poster,
                                            alt: w.name,
                                            width: 400,
                                            height: 300,
                                            className: "w-full h-64 rounded-xl object-cover"
                                        }), (0, r.jsx)(i.default, {
                                            src: w.logo,
                                            alt: w.name,
                                            width: 88,
                                            height: 88,
                                            className: "absolute left-1/2 -translate-x-1/2 -bottom-11 h-22 w-22 rounded-full bg-black object-cover border-4 border-black"
                                        })]
                                    })
                                }), (0, r.jsxs)("div", {
                                    className: "md:w-1/2 flex flex-col items-center py-4 md:py-0",
                                    children: [(0, r.jsx)("h3", {
                                        className: "text-2xl md:text-3xl font-bold text-white mb-4 drop-shadow-lg self-start",
                                        children: w.name
                                    }), (0, r.jsx)("p", {
                                        className: "text-white/90 text-sm md:text-base leading-relaxed drop-shadow-md mb-4 self-start",
                                        children: w.description
                                    }), (0, r.jsx)("div", {
                                        className: "w-1/2",
                                        children: w.registrationLink ? (0, r.jsx)("a", {
                                            href: w.registrationLink,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            className: "block bg-black border text-white px-4 py-2 rounded-md text-center hover:bg-gray-900 transition-colors",
                                            children: "Register"
                                        }) : (0, r.jsx)("button", {
                                            onClick: () => {
                                                f(!1), x(w.name), m(!0)
                                            },
                                            className: "w-full bg-black border text-white px-4 py-2 rounded-md hover:bg-gray-900 transition-colors",
                                            children: "Register"
                                        })
                                    })]
                                })]
                            })]
                        })
                    })]
                })
            }
        }
    }
]);