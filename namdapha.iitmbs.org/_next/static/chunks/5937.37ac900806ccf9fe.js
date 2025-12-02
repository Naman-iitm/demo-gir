"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5937], {
        5937: (e, r, t) => {
            t.d(r, {
                councilService: () => o
            });
            var i = t(550),
                l = t(9708),
                a = t(9947);
            let s = "council_visible",
                o = {
                    async getVisibleMembers() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        e && a.r.clear(s);
                        let r = a.r.get(s);
                        if (r) return r;
                        let t = (await (0, l.GG)((0, l.rJ)(i.db, "council"))).docs.map(e => {
                            var r;
                            let t, i = e.data();
                            return "string" == typeof i.imageUrl && "" !== i.imageUrl.trim() ? t = i.imageUrl.trim() : i.imageUrl && "object" == typeof i.imageUrl && "string" == typeof(t = i.imageUrl.url || i.imageUrl.secure_url || i.imageUrl.path || i.imageUrl.downloadURL || void 0) && (t = t.trim()), {
                                id: e.id,
                                ...i,
                                imageUrl: t,
                                createdAt: (null == (r = i.createdAt) ? void 0 : r.toDate()) || new Date
                            }
                        }).filter(e => e.isVisible).sort((e, r) => (e.order || 0) - (r.order || 0));
                        return a.r.set(s, t, 2), t
                    },
                    async getLeadership() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        return (await this.getVisibleMembers(e)).filter(e => "leadership" === e.type)
                    },
                    async getCoordinators() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        return (await this.getVisibleMembers(e)).filter(e => "coordinator" === e.type)
                    },
                    clearCache() {
                        a.r.clear(s)
                    }
                }
        }
    }
]);