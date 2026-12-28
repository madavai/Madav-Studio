// Art made from the figures and a living miniature (group FR-J: plan rows F13 and F14): node tools/check-figart.mjs
// templates/figart.js (PORTAL.figArt) is pure but for its drawing. Read here beside templates/matter.js (which cleans the chart's one
// value and hands these two kinds over), it must clean what a chart keeps, draw each art as a true reading of the figures (an arc's
// sweep, a band's thickness, a ray's length, a member's dots), always the same for the same figures and names, and build the town: a
// house as tall as its figure, a flag on the largest, a crane where it grew, dark windows where it fell, a cart a member.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "figart.js"), "utf8"), W = {};
new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "matter.js"), "utf8"))(W, W);
new Function("window", "globalThis", SRC)(W, W);
const A = W.PORTAL.figArt, M = W.PORTAL.matter, J = JSON.stringify, pure = SRC.slice(0, SRC.indexOf("// ---- the drawing"));
const near = (a, b, e) => Math.abs(a - b) <= (e || 0.02);
check(!/\b(document|localStorage|querySelector|addEventListener|Date|setTimeout|requestAnimationFrame|Math\.random)\b/.test(pure.replace(/^\s*\/\/.*$/gm, "")), "the pure rules name no page, no screen, no store, no clock and no chance");
check(J(A.clean({ k: "art", a: "rays", bd: true, x: 1 })) === J({ k: "art", a: "rays", bd: 1 }) && J(A.clean("art")) === J({ k: "art", a: "rings" }) && J(A.clean({ k: "art", a: "spirals", bd: 0 })) === J({ k: "art", a: "rings" }) && J(A.clean({ k: "world", a: "rays" })) === J({ k: "world" }) && A.clean({ k: "weight" }) === null && A.clean(null) === null, "clean: art with one of its four drawings (rings where none is said) and whether it is a backdrop; a miniature; anything else dropped");
check(J(M.clean({ k: "art", a: "field" })) === J({ k: "art", a: "field" }) && J(M.clean({ k: "world" })) === J({ k: "world" }) && J(M.clean({ k: "liquid" })) === J({ k: "liquid" }) && M.clean({ k: "gas" }) === null, "the chart's one cleaner (PORTAL.matter.clean) keeps both kinds, by this rule");
const sd = A.seed(["North", "South", "East"]);
check(sd === A.seed(["North", "South", "East"]) && sd !== A.seed(["North", "South", "West"]) && A.rnd(sd, 4) === A.rnd(sd, 4) && A.rnd(sd, 4) !== A.rnd(sd, 5) && [0, 1, 2, 3, 99].every((i) => A.rnd(sd, i) >= 0 && A.rnd(sd, i) < 1), "seed, rnd: from the names' letters, always the same for the same names and place, from 0 to 1");
const V = [200, 100, 50, 0, -4], S = A.shares(V);
check(S.max === 200 && S.sum === 350 && J(S.of) === J([1, 0.5, 0.25, 0, 0]) && near(S.part[0], 200 / 350, 1e-9) && A.shares([]).max === 0, "shares: each over the largest and over the whole; nothing or less counts as none");
const R = A.art("rings", V, { seed: sd });
check(R.length === 5 && J(R.map((s) => s.sweep)) === J([340, 170, 85, 0, 0]) && R[3].d === "" && /^M[-\d. ]+A/.test(R[0].d) && R[0].o > R[4].o && R.every((s) => s.s > 0), "rings: an arc a member, its sweep its share of the largest (the largest 340 degrees); none for nothing");
const B = A.art("ribbons", V, { seed: sd }), T = 270 * 0.62;
check(B.length === 5 && near(B[0].thick, T * 200 / 350) && near(B[1].thick, T * 100 / 350) && near(B.reduce((a, s) => a + s.thick, 0), T, 0.05) && B[3].d === "" && /Z$/.test(B[0].d), "ribbons: a band a member, its thickness its share of the whole, the bands together the whole");
const Y = A.art("rays", V, { seed: sd });
check(J(Y.map((s) => s.len)) === J([236, 118, 59, 0, 0]) && Y[4].d === "" && /^M240 /.test(Y[0].d), "rays: a ray a member from the foot of the drawing, its length its share of the largest");
const D = A.dots([6000, 3000, 40, 0]), F = A.art("field", [6000, 3000, 40, 0], { seed: sd });
check(D.unit === 100 && J(D.per) === J([60, 30, 1, 0]) && D.count === 91 && F.length === 91 && F.filter((s) => s.i === 0).length === 60 && F.every((s) => s.t === "c" && s.x >= 0 && s.x <= A.W && s.y >= 0 && s.y <= A.H) && Math.hypot(F[0].x - A.W / 2, F[0].y - A.H / 2) < Math.hypot(F[90].x - A.W / 2, F[90].y - A.H / 2), "field: a member's dots are its figure in round units (the largest sixty at most, one at least for any figure), the first member at the heart");
check(J(A.art("rings", V, { seed: sd })) === J(R) && J(A.art("rings", V, { seed: sd + 1 })) !== J(R) && A.art("rings", V, { seed: sd, k: 0.5 })[0].sweep === 170 && A.art("field", [6000, 3000], { seed: sd, k: 0.5 }).length === 45 && A.art("rays", [], {}).length === 0 && A.art("spirals", V, { seed: sd })[0].sweep === 340, "art: the same figures and names, the same drawing; other names, another; drawn in by `k`; an unknown drawing is rings");
const TW = A.town([5120, 2920, 0, 1400], { seed: sd, prev: [100, 100, 5, 100], last: [150, 90, 0, 101] });
check(TW.full === 5500 && J(TW.houses.map((h) => h.lv)) === J([0.93, 0.53, 0, 0.25]) && J(TW.houses.map((h) => h.floors)) === J([9, 5, 0, 3]) && near(TW.houses[0].h, 5120 / 5500 * A.HT) && J(TW.houses.map((h) => h.flag)) === J([1, 0, 0, 0]), "town: a house a member, as tall as its figure against a round full height (the largest or a little more); a flag on the largest; an empty lot for nothing");
check(J(TW.houses.map((h) => h.crane)) === J([1, 0, 0, 0]) && J(TW.houses.map((h) => h.fell)) === J([0, 1, 1, 0]) && J(A.town([5, 3], { seed: sd }).houses.map((h) => h.crane + h.fell)) === J([0, 0]), "town: a crane where the last month stands over the month before, dark windows where it fell under it (two per cent either way: neither); no months, neither");
check(TW.carts.length === 3 && J(TW.carts.map((c) => c.i)) === J([0, 1, 3]) && TW.carts[0].v > TW.carts[1].v && TW.carts[1].v > TW.carts[2].v && TW.carts[0].dir === 1 && TW.carts[1].dir === -1, "town: a cart a member with a figure, faster the larger its figure, the lanes going opposite ways");
const c0 = TW.carts[0], c1 = TW.carts[1], cc = { x0: 100, dir: 1, v: 0.05, len: 16, span: 496 }, cb = { x0: 100, dir: -1, v: 0.05, len: 16, span: 496 };
check(A.cartAt(cc, 0) === 84 && A.cartAt(cc, 1000) === 134 && A.cartAt(cc, 8000) === -12 && A.cartAt(cb, 1000) === 34 && A.cartAt(cb, 3000) === 430 && [0, 5000, 1e6, 12345678].every((t) => [c0, c1].every((c) => { const x = A.cartAt(c, t); return x >= -c.len && x <= A.W; })) && A.cartAt(c0, 777) === A.cartAt(c0, 777), "cartAt: a cart's place at a moment by one rule; it leaves one side and comes back at the other, never outside the street");
const lits = [0, 1, 2, 3, 4, 5, 6, 7].flatMap((f) => [0, 1, 2].map((c) => [A.lit(sd, 0, f, c, 0), A.lit(sd, 0, f, c, 1)]));
check(lits.filter((x) => x[0]).length > lits.filter((x) => x[1]).length && A.lit(sd, 0, 1, 1, 0) === A.lit(sd, 0, 1, 1, 0), "lit: most windows lit, few where the figure fell; always the same windows");
const TW2 = A.town([5, 3, 1], { seed: sd, w: 720 }), cl = A.cloudAt(1, 5000, sd, 720);
check(TW2.w === 720 && TW2.houses[2].x === 600 && A.town([5], { w: 99999 }).w === 760 && A.town([5], {}).w === A.W && cl.x >= -80 && cl.x <= 720 && cl.y > 0 && cl.y < 80 && J(cl) === J(A.cloudAt(1, 5000, sd, 720)), "a wide box: a long street (its width from 320 to 760), the houses and the clouds spread over it");
console.log(bad ? "\n" + bad + " failed" : "\nall passed"); process.exit(bad ? 1 : 0);
