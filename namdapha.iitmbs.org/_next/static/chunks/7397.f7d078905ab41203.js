"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7397], {
        7397: (e, r, t) => {
            t.d(r, {
                teamService: () => s
            });
            var a = t(550),
                i = t(9708),
                l = t(9947);
            let s = {
                async getVisibleMembers() {
                    let e = (0, i.P)((0, i.rJ)(a.db, "teams"), (0, i._M)("isVisible", "==", !0)),
                        r = (await (0, i.GG)(e)).docs.map(e => {
                            var r;
                            let t, a = e.data();
                            return "string" == typeof a.imageUrl && "" !== a.imageUrl.trim() ? t = a.imageUrl.trim() : a.imageUrl && "object" == typeof a.imageUrl && "string" == typeof(t = a.imageUrl.url || a.imageUrl.secure_url || a.imageUrl.path || a.imageUrl.downloadURL || void 0) && (t = t.trim()), {
                                id: e.id,
                                ...a,
                                imageUrl: t,
                                createdAt: (null == (r = a.createdAt) ? void 0 : r.toDate()) || new Date
                            }
                        }).sort((e, r) => e.order - r.order);
                    return r.length > 0 && l.r.set("teams_visible", r, 60), r
                },
                async getMembersByCategory(e) {
                    return (await this.getVisibleMembers()).filter(r => r.category === e)
                }
            }
        }
    }
]);