// The rules of the chart forms of step CP2, without a page (docs/briefs/CP2.md): a stock chart's columns and marks (widgets/stock.js), a pie whose small
// slices stand in a second one (widgets/pie2.js). Each answer is worked out here by hand. Run by tests/test_chartforms.py.
//   node tools/check-chartforms.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (f) => fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "widgets", f), "utf8"), J = (x) => JSON.stringify(x);
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (!ok && extra !== undefined ? "  (" + (typeof extra === "string" ? extra : J(extra)) + ")" : "")); };
const g = vm.createContext({ PORTAL: {} }); vm.runInContext(read("stock.js") + read("pie2.js"), g); const S = g.PORTAL.stock, P = g.PORTAL.pieTwo;

// 1. a stock chart's columns, by their names
{
  const at = (...n) => { const c = S.columns(n.map((x) => [x, x])); return [c.o, c.h, c.l, c.c].join("|"); };
  check(at("Date", "Open", "High", "Low", "Close", "Volume") === "Open|High|Low|Close" && at("Opening price", "Highest", "Lowest", "Closing price") === "Opening price|Highest|Lowest|Closing price", "the four columns are found by their English names");
  check(at("Ouverture", "Plus haut", "Plus bas", "Clôture") === "Ouverture|Plus haut|Plus bas|Clôture" && at("Apertura", "Máximo", "Mínimo", "Cierre") === "Apertura|Máximo|Mínimo|Cierre", "and in French and Spanish, accents or none", [at("Ouverture", "Plus haut", "Plus bas", "Clôture"), at("Apertura", "Máximo", "Mínimo", "Cierre")]);
  check(at("Adj Close", "Close", "High", "Low") === "|High|Low|Close" && at("High", "Low", "Adj Close") === "|High|Low|Adj Close", "Close before an adjusted one, which stands where it is alone");
  check(at("Amount", "Quantity", "Discount", "Highlight", "Slowness", "Disclosed") === "|||" && at("High minus Low") === "|||", "a list of sales has none, a word that only holds one is none, a name that says two says neither", at("Amount", "Quantity", "Discount", "Highlight", "Slowness", "Disclosed"));
}
// 2. its marks
{
  const of = (rows, o) => S.work(rows, Object.assign({ key: (r) => r[0], o: (r) => r[1], h: (r) => r[2], l: (r) => r[3], c: (r) => r[4], order: "time", name: String }, o)).items, left = (rows) => S.work(rows, { key: (r) => r[0], o: (r) => r[1], h: (r) => r[2], l: (r) => r[3], c: (r) => r[4], name: String }).left;
  const one = of([["2026-02", 11, 14, 10, 12], ["2026-01", 10, 13, 9, 11]]);
  check(J(one) === J([{ k: "2026-01", h: 13, l: 9, c: 11, o: 10, n: 1 }, { k: "2026-02", h: 14, l: 10, c: 12, o: 11, n: 1 }]), "one line a period: its own four figures, the periods in the order of time whatever the file's", one);
  const rows = [["w", 5, 9, 4, 8, "2026-01-06"], ["w", 3, 7, 1, 5, "2026-01-05"], ["w", 8, 12, 6, 7, "2026-01-07"]], many = of(rows)[0], known = of(rows, { at: (r) => r[5] })[0];
  check(many.h === 12 && many.l === 1 && many.o === null && many.c === null && many.n === 3, "several lines and no moment: the highest and the lowest of them, no opening and no closing figure guessed", many);
  check(known.o === 3 && known.c === 7 && known.h === 12 && known.l === 1, "with each line's moment: the first one opened, the last one closed, in any order of the rows", known);
  const twice = of([["w", 5, 9, 4, 8, "a"], ["w", 3, 7, 1, 5, "a"]], { at: (r) => r[5] })[0]; check(twice.o === null && twice.c === null, "two lines of the same moment say neither", twice);
  const holes = of([["a", null, 5, 2, 3], ["b", 1, null, 2, 3], ["c", null, null, null, null], ["", 1, 2, 0, 1], ["d", null, -2, -9, -4]]);
  check(J(holes.map((x) => [x.k, x.h, x.l, x.c, x.o])) === J([["a", 5, 2, 3, null], ["d", -2, -9, -4, null]]), "an empty cell is no zero: no highest, no mark; below zero as it stands", holes);
  check(left([["a", 1, 5, 2, 3], ["b", 1, 9, null, 2], ["c", 4, null, null, null], ["d", null, null, null, null]]) === 2, "a group with figures but no highest or no lowest one is counted, never lost in silence; one with no figure at all is none");
  check(S.way({ o: 1, c: 2 }) === 1 && S.way({ o: 2, c: 1 }) === -1 && S.way({ o: 2, c: 2 }) === 0 && S.way({ o: null, c: 2 }) === 0, "a rise, a fall, neither, and no way without an opening figure");
  const sc = S.scale(one), flat = S.scale([{ h: 5, l: 5, c: 5, o: null }]); check(sc.lo > 0 && sc.lo < 9 && sc.hi > 14 && flat.lo < 5 && flat.hi > 5, "the scale fits the figures with room at both ends, also where all are the same", [sc, flat]);
  const big = []; for (let i = 0; i < 250000; i++) big.push([String(i % 400).padStart(3, "0"), 1, i, -i, 2]); const L = of(big); check(L.length === 400 && L[399].h === 249999 && L[399].l === -249999 && L[0].n === 625, "250,000 lines in 400 periods");
}
// 3. a pie of pie
{
  const L = [["a", 50], ["b", 30], ["c", 8], ["d", 4], ["e", 3], ["f", 3], ["g", 2]], ks = (l) => l.map((x) => x[0]).join(""), whole = (c) => c.first.concat(c.small).reduce((t, x) => t + x[1], 0) + (c.more ? c.more.v : 0);
  const c5 = P.cut(L), c10 = P.cut(L, { at: 10 }), n3 = P.cut(L, { by: "n", at: 3 });
  check(ks(c5.first) === "abc" && ks(c5.small) === "defg" && c5.others === 12 && c5.sum === 100, "as it starts: what is under 5% of the whole stands in the second, Others is its sum", c5);
  check(ks(c10.first) === "ab" && c10.others === 20 && ks(n3.small) === "efg" && n3.others === 8, "another share, or the smallest so many", [c10, n3]);
  check([c5, c10, n3].every((c) => whole(c) === 100 && c.first.reduce((t, x) => t + x[1], 0) + c.others === 100), "the first with Others is the whole, and so are both together");
  const few = P.cut([["a", 60], ["b", 38], ["c", 2]]), one = P.cut([["a", 5]]), none = P.cut([["a", 0], ["b", -3]]);
  check(few.small.length === 0 && ks(few.first) === "abc" && ks(one.first) === "a" && one.small.length === 0 && none.sum === 0, "one small slice alone, one member, nothing above zero: no second pie");
  const many = Array.from({ length: 400 }, (_, i) => ["k" + i, 1000 - i]), m = P.cut(many), even = P.cut(Array.from({ length: 12 }, (_, i) => ["k" + i, 10]), { by: "n", at: 2 });
  check(m.first.length === 1 && m.small.length === 6 && m.more.n === 393 && whole(m) === many.reduce((t, x) => t + x[1], 0), "400 members: the largest, the next ones, and the rest held together, nothing lost", [m.first.length, m.small.length, m.more]);
  check(even.first.length === 7 && even.moved === 3 && even.small.length === 5, "no more names than fit in the first: the others go to the second, and how many is said", [even.first.length, even.moved, even.small.length]);
  check(P.clean({}) === null && P.clean({ as: "pie", by: "share", at: 5 }) === null && J(P.clean({ as: "bar", by: "n", at: 4 })) === J({ as: "bar", by: "n", at: 4 }) && J(P.of({ as: "<b>", by: "x", at: 900 })) === J({ as: "pie", by: "share", at: 5 }) && P.of({ by: "n", at: 1 }).at === 3, "only what differs is kept, and a wrong choice is none");
}
// 4. a filled map: names, steps, the part shown; the bubbles' choices
{
  vm.runInContext(read("../widgets-fillmap-name-matched-country.js") + read("fillmap.js"), g); const F = g.PORTAL.fillMap, B = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "borders.json"), "utf8")), R = F.ready(B), at = (n) => { const i = R.find(n); return i < 0 ? "" : R.list[i].a2 || R.list[i].names[0]; };
  const same = { DE: "Germany|Allemagne|Alemania|DE|deu", GB: "United Kingdom|Royaume-Uni|Reino Unido|UK|GBR", CN: "China|Chine|CN", US: "USA|United States|États-Unis|Estados Unidos|EE.UU.", TR: "Turkey|Türkiye|Turquie|Turquía", CI: "Côte d’Ivoire|Cote d'Ivoire|Ivory Coast", KR: "Korea, Republic of|South Korea|Corée du Sud|Corea del Sur|Korea", TW: "Taiwan|Taiwán", CZ: "Czechia|République tchèque|República Checa", SG: "Singapore|Singapour|Singapur", NL: "Pays-Bas|Países Bajos|Holland", PS: "Palestine", SS: "South Sudan", VA: "Vatican City|Holy See|Cité du Vatican", BA: "Bosnia & Herzegovina", LC: "St. Lucia", CD: "DRC|Congo, Dem. Rep.", GR: "EL|Grèce" };
  const off = Object.keys(same).flatMap((k) => same[k].split("|").filter((n) => at(n) !== k).map((n) => n + ": " + at(n))); check(!off.length, "a country answers in English, French and Spanish, by its codes and its everyday names", off);
  check(["Atlantis", "England", "Not given", "", "Total", "Saint-Martin"].every((n) => at(n) === ""), "what is no country, a part of one, or a name two countries share answers to none", ["Atlantis", "England", "Not given", "", "Total", "Saint-Martin"].map(at));
  check(R.list.length === 241 && R.list.every((c) => c.d && c.names.every(Boolean) && c.box[0] <= c.box[2] && c.box[2] <= B.width + 0.1) && new Set(R.list.map((c) => c.a2).filter(Boolean)).size === R.list.filter((c) => c.a2).length, "241 outlines, each with its names in three languages, no code twice", R.list.length);
  const add = (a, b) => a + b, P = F.placed([["a", "Germany", 5], ["b", "DE", 7], ["c", "Atlantis", 3], ["d", "France", null], ["e", "Italy", -2]], R.find, add);
  check(P.on.length === 2 && P.on[0].v === 12 && J(P.on[0].ks) === J(["a", "b"]) && P.lost.length === 1 && P.lost[0][1] === "Atlantis", "two names of one country are added up as one, a name with no place is kept apart, no figure is no colour", P);
  const Q = F.placed([["a", "Germany", 0.1], ["b", "DE", 0.3], ["c", "Italy", 0.5]], R.find, (ks) => (ks.join() === "a,b" ? 0.2 : NaN), true);
  check(Q.on[0].v === 0.2 && Q.on[1].v === 0.5, "an average over two names of one country is asked for over their lines, never added", Q);
  const s1 = F.steps([1, 2, 3, 4, 5, 6, 7, 8, 9, 1000]), s2 = F.steps([0, 3, 50, 60, 97, 100], true), s3 = F.steps([4, 4, 9]), s4 = F.steps([]);
  check(J(s1) === J([[1, 2], [3, 4], [5, 6], [7, 8], [9, 1000]]) && J(s2) === J([[0, 20], [20, 40], [40, 60], [60, 80], [80, 100]]) && J(s3) === J([[4, 4], [9, 9]]) && s4.length === 0, "five steps with as many figures in each, or even ones; fewer figures, fewer steps", [s1, s2, s3]);
  check([1, 2, 3, 9, 1000].map((v) => F.at(s1, v)).join() === "0,0,1,4,4" && F.at(s2, 100) === 4 && F.at(s2, 0) === 0, "each figure stands in its step");
  const V = (o, l) => F.view(R, F.of(o), (l || []).map((n) => ({ i: R.find(n) })), 1000, 437.7), eu = V({ at: "2" }), few = V({}, ["DE", "FR"]), w = V({ at: "world" }), de = R.list[R.find("DE")].box;
  check(J(w) === J([0, 0, 1000, 437.7]) && eu[2] < 450 && few[2] < 250 && few[0] <= de[0] && few[0] + few[2] >= de[2] && [eu, few].every((v) => Math.abs(v[2] / v[3] - 1000 / 437.7) < 0.01), "the world whole, Europe without the width of Russia, the part with figures round its countries, each in a tile's shape", [eu, few]);
  check(F.clean({ at: "figs" }) === null && J(F.clean({ at: "2", st: "even" })) === J({ at: "2", st: "even" }) && F.clean({ at: "<x>", st: "?" }) === null && F.bmClean({}) === null && J(F.bmClean({ at: "figs", ap: true, nm: 0 })) === J({ at: "figs", ap: 1 }), "only what differs is kept, a wrong choice is none");
  const L = [{ x: 500, y: 100, r: 40, name: "A" }, { x: 505, y: 102, r: 30, name: "B" }, { x: 498, y: 98, r: 20, name: "C" }, { x: 800, y: 200, r: 20, name: "D" }], was = F.bubbles(L, null, 1000, 437.7), ap = F.bubbles(L, { ap: 1 }, 1000, 437.7).list, d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r;
  check(J(was.list.map((c) => [c.x, c.y, c.r, c.moved, c.said])) === J(L.map((c) => [c.x, c.y, c.r, false, false])) && J(was.view) === J([0, 0, 1000, 437.7]) && was.more === 0, "a map of bubbles kept before stands to the point as it did");
  check(d(ap[0], ap[1]) > -0.2 && d(ap[0], ap[2]) > -0.2 && d(ap[1], ap[2]) > -0.2 && ap[3].x === 800 && !ap[3].moved && J(ap) === J(F.bubbles(L, { ap: 1 }, 1000, 437.7).list), "bubbles apart do not cover each other, one that stands free stays, the same figures give the same places", ap);
  // many countries close together, on a wide tile, a half, a quarter and a phone: none covers another, none leaves the map, each is large enough to see, what has no room is counted
  const EU = [[-2, 54], [2.5, 46.5], [10.4, 51], [12.5, 42.8], [19.4, 52], [-3.7, 40.2], [-8, 39.6], [4.5, 50.6], [5.5, 52.2], [10, 56], [9, 61], [15, 62], [26, 63], [14.5, 47.5], [8.2, 46.8], [15.5, 49.8], [19.5, 48.7], [19.5, 47.2], [25, 46], [25, 42.7], [22, 39], [16, 45.5], [21, 44], [31.5, 49], [-8, 53.2]], FAR = Array.from({ length: 25 }, (x, i) => [i * 13 - 160, (i * 37) % 90 - 40]);
  const spot = ([lo, la], i, all) => ({ x: 500 + lo * 2.6, y: 215 - la * 2.4, r: 7 + Math.sqrt((986 - i * 14) / 986) * 34, name: "Country " + i });
  [EU, EU.concat(FAR)].forEach((set) => [{ ap: 1, nm: 1 }, { ap: 1, nm: 1, at: "figs" }].forEach((bm) => [1300, 640, 325, 170].forEach((px) => {
    const N = set.map(spot), T = F.bubbles(N, bm, 1000, 437.7, px), on = T.list.filter((c) => !c.out), pairs = on.flatMap((a, i) => on.slice(i + 1).filter((b) => Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r)).length, V = T.view;
    check(!pairs && T.more === set.length - on.length && (px < 600 || T.more <= 3) && on.length >= 8 && on.every((c) => c.r * T.z >= 3.99 && c.x - c.r >= V[0] - 0.01 && c.x + c.r <= V[0] + V[2] + 0.01 && c.y - c.r >= V[1] - 0.01 && c.y + c.r <= V[1] + V[3] + 0.01) && T.fs >= 11,
      set.length + " bubbles at " + px + " px" + (bm.at ? ", the part with figures" : "") + ": none covers another, none leaves the map, names of 11 px at least, " + T.more + " without room counted", [pairs, T.more, on.length, T.fs]); })));
  const full = F.bubbles(Array.from({ length: 200 }, (x, i) => ({ x: 520 + i % 9, y: 90 + i % 7, r: 30, name: "N" + i })), { ap: 1 }, 1000, 437.7, 170), stay = full.list.filter((c) => !c.out);
  check(full.more > 0 && full.more === 200 - stay.length && stay.length > 20 && !stay.some((a, i) => stay.some((b, j) => j > i && Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r)), "two hundred on a quarter's tile: the ones that find no room are counted, the others stand apart", [full.more, stay.length]);
  check(F.holds(["Cuba", "Namibia", "Ecuador", ""], R.find) && F.holds(["Allemagne", "Cuba", "Espagne", "Namibie"], R.find) && F.holds(["Cuba", "Peru", "Atlantis", null], R.find) && !F.holds(["North", "South", "Georgia"], R.find) && !F.holds(["", null, "Not given"], R.find) && !F.holds([], R.find), "a column holds countries where half at least of its names have a place, whatever its heading says");
  const Z = F.placed([["a", "Kenya", null], ["b", "India", 0], ["c", "Atlantis", null], ["d", "Germany", null], ["e", "DE", 4]], R.find, add);
  check(Z.on.length === 2 && Z.on[0].v === 0 && Z.on[1].v === 4 && Z.lost.length === 1 && Z.lost[0][2] === null, "a country with no figure at all is not coloured, a true 0 is; a name with neither a place nor a figure is still said", Z);
}
console.log(bad ? bad + " failed" : "every rule holds"); process.exit(bad ? 1 : 0);
