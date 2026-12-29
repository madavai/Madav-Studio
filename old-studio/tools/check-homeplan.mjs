// The home's pure rules (templates/homeplan.js, plan step U15; the owner's observations 121, 128 and 129) against a stand-in browser:
// which tiles show and in what order, nothing fixed; a tile switched off and on, moved; a block's look on a home tile; the count up of a
// figure. Run by tests/test_homeplan.py.
//   node tools/check-homeplan.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), SRC = fs.readFileSync(path.join(ROOT, "templates", "homeplan.js"), "utf8");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra ? "  (" + extra + ")" : "")); };
const ctx = { window: {} }; vm.createContext(ctx); ["homeplan-written-figure-read.js", "homeplan-number-written-same.js"].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), ctx)); vm.runInContext(SRC, ctx);
const H = ctx.window.PORTAL.homeplan, J = (x) => JSON.stringify(x);
const docs = [{ key: "doc-a" }, { key: "doc-b" }, { key: "deck-x" }, { key: "page-y" }];
const keys = (t) => t.map((x) => x.key), ons = (t) => t.map((x) => x.on ? 1 : 0).join("");

// 1. which tiles show and in what order: the shell's order until the reader arranges; every tile listed, the app's own as any other
{
  const t = H.tiles(docs, {});
  check(J(keys(t)) === J(["doc-a", "doc-b", "deck-x", "page-y"]) && ons(t) === "1111", "nothing arranged: every tile, in the shell's order, all on", J(t));
  const m = H.tiles(docs, { order: "mine", keys: ["page-y", "doc-a"] });
  check(J(keys(m)) === J(["page-y", "doc-a", "doc-b", "deck-x"]), "the reader's order first; tiles it does not know yet follow in the shell's order", J(keys(m)));
  const n = H.tiles(docs, { keys: ["page-y", "doc-a"] });
  check(J(keys(n)) === J(keys(t)), "keys without the reader's order (newest first) change nothing");
  const g = H.tiles(docs.concat([{ key: "doc-a" }, null, { key: "__proto__" }, { key: "bad key!" }]), { order: "mine", keys: ["gone", "doc-b"], hide: ["gone"] });
  check(J(keys(g)) === J(["doc-b", "doc-a", "deck-x", "page-y"]), "a key twice, a bad key and a key of a document gone are left out", J(keys(g)));
}
// 2. a tile switched off and on: only `hide` changes, the rest of the front page's values as they were; the app's own tile alike
{
  const f0 = { order: "mine", keys: ["doc-b", "doc-a"], tiles: { "doc-a": [{ t: "fig" }] }, names: { "doc-a": "Mine" } };
  const f1 = H.turn(f0, "doc-a", false);
  check(J(f1.hide) === J(["doc-a"]) && J(f1.tiles) === J(f0.tiles) && J(f1.names) === J(f0.names) && J(f1.keys) === J(f0.keys) && !f0.hide, "switched off: in `hide`, nothing else changes, the value given is not touched", J(f1));
  check(ons(H.tiles(docs, f1)) === "1011" && J(keys(H.tiles(docs, f1))) === J(["doc-b", "doc-a", "deck-x", "page-y"]), "switched off, the tile keeps its place in the list (it is listed, off)");
  const f2 = H.turn(f1, "doc-a", true), f3 = H.turn(H.turn(f1, "doc-a", false), "doc-a", false);
  check(J(f2.hide) === "[]" && J(f3.hide) === J(["doc-a"]), "switched on again; switched off twice is once", J([f2.hide, f3.hide]));
  check(J(H.turn(f1, "bad key!", false).hide) === J(["doc-a"]), "a bad key changes nothing");
}
// 3. a tile moved: put at its place among every tile; the order becomes the reader's; keys of documents not here keep their places after
{
  const m1 = H.move(docs, {}, "page-y", 0);
  check(m1.order === "mine" && J(m1.keys) === J(["page-y", "doc-a", "doc-b", "deck-x"]), "the last tile moved first", J(m1));
  const m2 = H.move(docs, m1, "page-y", 2);
  check(J(m2.keys) === J(["doc-a", "doc-b", "page-y", "deck-x"]), "moved down by two", J(m2.keys));
  const m3 = H.move(docs, { order: "mine", keys: ["old", "doc-b"] }, "doc-a", 99), m4 = H.move(docs, m1, "doc-a", -5), m5 = H.move(docs, m1, "nope", 1);
  check(J(m3.keys) === J(["doc-b", "deck-x", "page-y", "doc-a", "old"]) && m4.keys[0] === "doc-a" && J(m5.keys) === J(m1.keys), "a place past the end is the last, before the first the first; a key not shown changes nothing; a gone key is kept after", J([m3.keys, m4.keys, m5.keys]));
  const hid = H.move(docs, { hide: ["doc-b"] }, "doc-b", 0);
  check(J(hid.hide) === J(["doc-b"]) && hid.keys[0] === "doc-b", "a tile switched off can be moved and stays off", J(hid));
}
// 4. a block's look on a home tile: a chart bare with its caption and opening its dashboard; a figure counts up; the rest as they are
{
  const c = H.look("far"), v = H.look("vis");
  check(!c.title && !c.controls && !c.legend && c.caption && c.opens && !c.counts && c.kind === "chart" && J(v) === J(c), "a chart: no title on top, no controls, no legend; its name a caption under it; a click opens its dashboard", J(c));
  const fs3 = ["fig", "row", "turn"].map(H.look);
  check(fs3.every((x) => x.counts && x.kind === "figure" && !x.caption && !x.opens), "a big figure, small figures and figures turning count up", J(fs3));
  check(H.look("slides").kind === "slides" && !H.look("slides").counts && H.look("slides").turns && H.look("own").kind === "own" && H.look("own").counts && !H.look("own").turns && !H.look("what").counts && H.look("what").kind === "own", "a presentation's slides and a document's preview as they are; an unknown kind as its preview");
}
// 5. the count up: the number runs, its signs and unit stay, the same arithmetic for every figure
{
  const c = H.count("€12.4M");
  check(c && c.pre === "€" && c.end === 12.4 && c.dec === 1 && !c.sep && c.post === "M", "€12.4M: the euro sign and M stay, 12.4 runs, one decimal", J(c));
  check(H.at(c, 0) === "€0.0M" && H.at(c, 1) === "€12.4M" && H.at(c, 0.5) === "€9.3M", "at the start, at the end, half way eased out", [H.at(c, 0), H.at(c, 0.5), H.at(c, 1)].join(" "));
  const s = H.count("1,204 people");
  check(s.sep && s.end === 1204 && H.at(s, 0.999).indexOf(",") === 1 && H.at(s, 1) === "1,204 people", "1,204: the thousands' commas kept while it runs", H.at(s, 0.999));
  const p = H.count("16% more in Oct than in Jan"), n = H.count("-3 months"), z = H.count("No figure");
  check(p.end === 16 && p.post === "% more in Oct than in Jan" && H.at(p, 0.2).endsWith("% more in Oct than in Jan") && n.pre === "-" && n.end === 3 && z === null && H.at(null, 1) === "", "a percentage and a sentence after it; a sign before; a text with no figure is not counted", J([p, n, z]));
  let last = -1, up = true; for (let k = 0; k <= 1.0001; k += 0.05) { const v = parseFloat(H.at(c, k).replace(/[^\d.]/g, "")); if (v < last) up = false; last = v; }
  check(up && H.ease(0) === 0 && H.ease(1) === 1 && H.ease(2) === 1 && H.ease(-1) === 0, "it only ever counts up, eased out, from 0 to its figure");
  const A = (b, calm) => J(H.anim(b, calm));
  check(A({ t: "fig" }) === J({ counts: true, turns: false, hold: 350, ms: 1600 }) && A({ t: "row" }).indexOf('"counts":true') > 0 && A({ t: "turn" }).indexOf('"counts":true') > 0 && A({ t: "fig", anim: 0 }) === J({ counts: false, turns: false, hold: 0, ms: 0 }) && !H.anim({ t: "fig" }, true).counts && !H.anim({ t: "far" }).counts && !H.anim({ t: "slides" }).counts && !H.anim(null).counts && H.anim("fig").counts,
    "U15f: a figure block counts up unless its Animate switch is off (anim: 0) or reduced motion is asked for; it holds at zero for a moment in view, then runs 1.6 seconds; charts and slides do not count", [A({ t: "fig" }), A({ t: "fig", anim: 0 })].join(" "));
  check(H.at(H.count(42), 1) === "42" && H.count(42).end === 42, "a figure given as a number is read as its text");
}
// 6. the one rule of a turning block's beat and order (plan step U15b, observation 130): the tile's own "Figures, turning" and the reader's own
{
  const T = H.turning, walk = (n, p, k) => { const out = []; let pos = { page: 0, at: 0 }; for (let i = 0; i < k; i++) { out.push(T.index(pos, p)); pos = T.next(pos, n, p); } return out; };
  check(T.BEAT === 1000 && T.per(9) === 4 && T.pool(9, 4) === 8 && T.pool(3, 4) === 3 && T.pool(4, 4) === 4, "the tile's own: four small figures under the big one, whole pages of four (nine figures show eight)", J([T.per(9), T.pool(9, 4), T.pool(3, 4)]));
  check(J(walk(8, 4, 10)) === J([0, 1, 2, 3, 4, 5, 6, 7, 0, 1]), "the tile's own order: each figure of its page in turn, then the next page, then the first again", J(walk(8, 4, 10)));
  check(T.per(3, true) === 3 && T.per(6, true) === 6 && T.per(7, true) === 4 && T.pool(7, 4, true) === 7, "one's own: every figure under the big one up to six; more, four to a page, none left out", J([T.per(3, true), T.per(7, true), T.pool(7, 4, true)]));
  check(J(walk(7, 4, 9)) === J([0, 1, 2, 3, 4, 5, 6, 0, 1]) && J(walk(3, 3, 5)) === J([0, 1, 2, 0, 1]), "a last page not full: its figures, then the first page again", J(walk(7, 4, 9)));
  check(J(walk(3, 1, 5)) === J([0, 1, 2, 0, 1]) && J(walk(1, 1, 3)) === J([0, 0, 0]), "charts, one at a time: the same rule with one to a page", J(walk(3, 1, 5)));
  check(J(T.jump(5, 4)) === J({ page: 1, at: 1 }) && T.index(T.jump(2, 1), 1) === 2 && J(T.next({ page: 9, at: 9 }, 3, 1)) === J({ page: 1, at: 0 }), "a jump to the sixth figure is page two, second; a dot jumps to its chart; a place out of range comes back in", J(T.jump(5, 4)));
  check(T.beat(0, 3) === 0 && T.beat(4, 3) === 1 && T.beat(5, 0) === -1, "one turning moves on each beat, the home's turnings in turn: never together");
  check(H.anim({ t: "tfig" }).turns && H.anim({ t: "tfig" }).counts && H.anim({ t: "tchart" }).turns && !H.anim({ t: "tchart" }).counts && !H.anim({ t: "tfig", anim: 0 }).turns && !H.anim({ t: "tfig", anim: 0 }).counts && !H.anim({ t: "tchart" }, true).turns && !H.anim({ t: "turn" }).turns,
    "a turning block of one's own turns, its figures count; with Animate off or reduced motion nothing turns or counts; the tile's own block as before");
  check(H.look("tfig").kind === "figure" && H.look("tfig").counts && H.look("tchart").kind === "charts" && !H.look("tchart").title, "turning figures count up; turning charts are charts drawn bare");
}
// 7. a turning block of one's own as values (plan step U15b): figures from any dashboards, charts; added, removed, reordered
{
  const S = H.spin, b0 = { t: "tfig", sz: "f", f: [{ src: "chargeback", key: "total" }, { src: "people", key: "now", n: "People" }, { src: "chargeback", key: "growth", at: 2 }] };
  const c = S.clean(b0);
  check(J(c) === J(b0) && c !== b0, "three figures from two dashboards: kept as values, by source and key, in their order", J(c));
  check(S.clean({ t: "tfig", f: [{ src: "bad src!", key: "x" }, { src: "a", key: "<b>" }, { src: "a", key: "k" }, { src: "a", key: "k" }, null] }).f.length === 1 && S.clean({ t: "tfig", f: [] }) === null && S.clean({ t: "fig" }) === null && S.clean({ t: "tfig", f: Array.from({ length: 20 }, (_, i) => ({ src: "a", key: "k" + i })) }).f.length === 12,
    "a bad source or key is left out, one figure twice once, none left is no block, twelve at most");
  const a1 = S.add(b0, [{ src: "projects", key: "count" }, { src: "chargeback", key: "total" }]);
  check(a1.f.length === 4 && a1.f[3].src === "projects" && b0.f.length === 3, "a figure added at the end; one already there not twice; the value given untouched", J(a1.f));
  const d1 = S.drop(a1, 0), m1 = S.move(a1, 3, 0), o1 = S.order(a1, [2, 0]);
  check(d1.f.length === 3 && d1.f[0].src === "people" && m1.f[0].src === "projects" && m1.f[1].key === "total" && J(o1.f.map((x) => x.key)) === J(["growth", "total", "now", "count"]) && a1.f[0].key === "total",
    "a figure removed; the last put first; a new order (those not named keep theirs after)", J([d1.f.length, m1.f.map((x) => x.key), o1.f.map((x) => x.key)]));
  check(S.drop({ t: "tfig", f: [{ src: "a", key: "k" }] }, 0) === null && J(S.drop(b0, 9).f) === J(b0.f) && J(S.move(b0, 0, 99).f.map((x) => x.key)) === J(["now", "growth", "total"]), "the last removed: the block goes; a place out of range changes nothing or is the last");
  const ch = S.clean({ t: "tchart", anim: 0, c: [{ from: "chargeback", std: "cb.month", name: "Charged back per month" }, { src: "people", vis: 1 }, { from: "x", kpi: { a: "<script>" } }, { from: "y", kpi: { m: "sum" }, name: "Mine" }] });
  check(ch.c.length === 3 && ch.anim === 0 && ch.c[1].vis === 1 && ch.c[2].kpi.m === "sum" && S.list(ch) === "c", "charts: a dashboard's by its standard KPI or a reader's KPI as values, a tile's own chart by its section; markup refused; Animate off kept", J(ch));
  // a dashboard's own figure (step FX13): where it stands, a tile by its id or a description, beside a section's by its key
  const fd = S.clean({ t: "tfig", f: [{ from: "page-a", std: "page-a-lead-m0", name: "Sales", n: "A" }, { from: "page-a", kpi: { form: "figure", m: "m1" }, name: "Hours" }, { src: "people", key: "now" }, { from: "page-a", std: "page-a-lead-m0" }, { from: "page-a" }, { from: "bad key!", std: "x" }, { from: "page-a", kpi: { m: "<b>" } }] });
  check(fd && fd.f.length === 3 && fd.f[0].std === "page-a-lead-m0" && fd.f[0].n === "A" && fd.f[1].kpi.m === "m1" && fd.f[2].src === "people" && S.add(fd, [{ from: "page-b", std: "page-b-lead-m0" }, fd.f[1]]).f.length === 4, "turning figures: a dashboard's tile by its id, a measure's total by its description, a section's by its key; the same once, what names nothing or holds markup refused", J(fd));
  check(J(S.fig({ t: "fig", sz: "h", from: "page-a", std: "k1", name: "Sales", extra: 1 })) === J({ from: "page-a", std: "k1", name: "Sales" }) && S.fig({ src: "people", key: "now" }) === null && S.fig({ from: "page-a" }) === null && S.fig(null) === null, "one figure of a dashboard cleaned, as a big figure and a row keep it");
}
// 9. the figure a dashboard's tile shows large (step FX29): what its dashboard shows first, never a column no tile reads
{
  const can = { m0: 1, m1: 1, rows: 1 }, L = (x) => H.lead(x, can);
  check(L([{ form: "ring", m: "rows" }, { form: "bars", m: "m9" }, { form: "columns", m: "m1" }]) === "rows" && L([{ form: "line", m: "avg" }, { form: "columns", m: "m1" }]) === "m1", "the first tile that shows a figure added up or counted; an average is passed over");
  check(L([{ type: "far", from: "page-x", m: "m0" }, { form: "text", m: "m0" }, { form: "slicer", m: "m0" }, { form: "figure", m: "m1" }]) === "m1", "a tile of another dashboard, words and a filter show no figure of their own");
  check(L([{ form: "figure", m: "m0", per: "m1" }, { form: "figure", m: "m1" }]) === "m1" && L([{ form: "figure", m: "m0", calc: "yoyp" }]) === "m0", "a plain figure before one divided or compared; that one's own measure where no plain one stands");
  check(L([]) === "rows" && L(null) === "rows" && H.lead([{ m: "m0" }], null) === "rows" && L([{ form: "bars", m: "m7" }]) === "rows", "no tile, no summary or a measure it does not hold: the rows counted");
}
console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
