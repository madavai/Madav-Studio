// A tile copied, by one function, whatever asks for it (templates/tilecopy.js, step CD1; the points F196, F197, B13, B17): what a copy keeps, where its
// figures come from, what is said, a live tile, a whole dashboard under another key. As values. Run by tests/test_tilecopy.py.
//   node tools/check-tilecopy.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !extra ? "" : "  (" + extra + ")")); };
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", "tilecopy.js"), "utf8"), ctx);
const T = ctx.window.PORTAL.tilecopy, J = (x) => JSON.stringify(x);

// two data sources that give their columns the same keys, a dashboard of each; two dashboards of the first; an older dashboard that is its own source; an empty one
const A = "page-aaaa1111", A2 = "page-aaaa2222", SA = "page-srcaaaaa", B = "page-bbbb1111", SB = "page-srcbbbbb", OLD = "page-olddddd1", NONE = "page-empty111", GONE = "page-gone1111";
const BASE = { [A]: { key: SA }, [A2]: { key: SA }, [B]: { key: SB }, [OLD]: { key: OLD, whl: 1 }, [NONE]: { key: NONE }, [SA]: { key: SA }, [SB]: { key: SB } };
const COLS = { [A]: [["month", "Month"], ["d0", "Shop"], ["m0", "Sales"]], [B]: [["month", "Month"], ["d0", "Region"], ["d1", "Shop"], ["m0", "Budget"]], [NONE]: [] };
let n = 0; const O = (here, to, more) => Object.assign({ here, to, base: (k) => BASE[k] || null, id: () => "new" + ++n, tid: () => "otab" + ++n, cols: (k) => COLS[k] || [], name: (t) => t.title || t.id, std: (f, id) => (id === "std1" ? { form: "figure", m: "m0", dims: [], title: "" } : null) }, more);
const chart = { id: "k1", type: "kpi", form: "bars", m: "m0", dims: ["d0"], title: "Sales", size: "w4", f: { d0: ["North"] }, colors: { North: "#112233" }, sort: "name", target: 5, memo: "A note", fx: { fill: "#FFFFFF" }, co: [{ t: "here" }], tab: "T", at: [1, 1, 4, 6], hide: 1, shows: ["s1"] };

// 1. where a copy's figures come from
let r = T.give([chart], O(A, B)), t = r.tiles[0];
check(t.type === "far" && t.from === SA && !t.whl && t.kpi.m === "m0", "to a dashboard of another source: a chart of its own data source, never of that dashboard's columns, and never of the dashboard it was copied from", J(t));
check(J(t.kpi.f) === J(chart.f) && J(t.kpi.colors) === J(chart.colors) && t.kpi.sort === "name" && t.kpi.target === 5 && t.kpi.title === "Sales", "its own filter, colours, order, goal and title come along");
check(t.memo === "A note" && J(t.fx) === J(chart.fx) && J(t.co) === J(chart.co) && !("memo" in t.kpi) && !("fx" in t.kpi), "its note, look and callouts stand on the tile, where such a tile wears them");
check(["tab", "at", "hide", "shows"].every((k) => !(k in t) && !(k in t.kpi)) && t.id !== "k1" && t.size === "w4", "its place, tab, eye and steps stay behind; an id of its own, its width kept");
t = T.give([chart], O(A, A2)).tiles[0]; check(t.type === "kpi" && t.m === "m0" && !t.from && t.memo === "A note", "to a dashboard of the same source: an ordinary chart of that dashboard");
t = T.give([Object.assign({}, chart, { id: "k9" })], O(OLD, B)).tiles[0]; check(t.from === OLD && t.whl === 1, "of an older dashboard that is its own source: that source, marked so that the dashboard's own filters do not reach it");
t = T.give([chart], O(A, NONE)).tiles[0]; check(t.from === SA, "to an empty dashboard: its own data source too");
r = T.give([chart], O(GONE, B)); check(!r.tiles.length && r.lost.length === 1, "its data source is not here: nothing is laid down on another one's columns, and it is said");
check(J(chart.f) === J({ d0: ["North"] }) && chart.tab === "T", "the tile given is left as it was");

// 2. a tile of another source copied on, home too
const far = { id: "f1", type: "far", from: SB, size: "w6", kpi: { form: "bars", m: "m0", dims: ["d0"], title: "Budget" }, fx: { fill: "#000000" }, li: { at: B, id: "x" } };
t = T.give([far], O(A, A2)).tiles[0]; check(t.type === "far" && t.from === SB && !t.li, "a tile of another source stays of that source; a copy of a live one is live no more");
t = T.give([far], O(A, B)).tiles[0]; check(t.type === "kpi" && t.m === "m0" && J(t.fx) === J(far.fx) && !t.from, "copied to a dashboard of its own source it is an ordinary chart there, its look kept", J(t));
t = T.give([{ id: "f2", type: "far", from: B, size: "w6", std: "std1", name: "Old one" }], O(A, A2)).tiles[0]; check(t.from === SB && t.kpi && !t.std && t.kpi.title === "Old one", "one named by its id alone comes as its description, from the data source", J(t));
r = T.give([{ id: "std1", size: "w3" }, { id: "std9" }], O(A, B)); check(r.tiles.length === 1 && r.tiles[0].kpi.form === "figure" && r.tiles[0].size === "w3" && r.lost.length === 1, "a standard tile by the description it shows; one its page draws by code alone is said, not made");

// 3. parts, and what ties tiles together
const table = { id: "k2", type: "kpi", form: "text", kind: "table", tb: { id: "otable01", rows: [[{ t: "k2" }]] } }, linked = { id: "k3", type: "kpi", form: "text", kind: "lchart", lk: { tb: "k2" } };
r = T.give([table, linked], O(A, B)); check(r.tiles[1].lk.tb === r.tiles[0].id && r.tiles[0].tb.id !== "otable01" && r.tiles[0].id !== "k2" && r.tiles[0].tb.rows[0][0].t === "k2", "a linked chart follows the table that came with it, each with an id of its own; a word that reads like an id stays the person's", J(r.tiles));
const text = { id: "k4", type: "kpi", form: "text", kind: "text", ob: { k: "text", paras: [{ t: "650", runs: [{ t: "650", fg: { from: A, kpi: { m: "m0" } } }] }] } }, block = { id: "k5", type: "kpi", form: "text", kind: "block", bk: { bk: "race", from: A, kpi: { m: "m0" } } };
r = T.give([text, block], O(A, B)); check(r.tiles[0].ob.paras[0].runs[0].fg.from === SA && r.tiles[1].bk.from === SA, "a figure in words and a living block read the data source");
r = T.give([text, block], O(A, A2)); check(r.tiles[0].ob.paras[0].runs[0].fg.from === A2 && r.tiles[1].bk.from === A2, "where the same source is read they are that dashboard's own, under its filters");
r = T.give([{ id: "k6", type: "kpi", form: "text", kind: "text", ob: { paras: [{ runs: [{ t: "1", fg: { from: OLD, kpi: { m: "m0" } } }] }] } }], O(OLD, B)); check(r.tiles[0].ob.paras[0].runs[0].fg.whl === 1, "of an older dashboard that is its own source: without that dashboard's filters");
// (the second review of step CD1) a living block keeps values of its own beside `from` and `kpi`: its two sides among them. Whatever a copy writes, every one of them comes as it was
const two = { id: "k5b", type: "kpi", form: "text", kind: "block", bk: { bk: "duel", from: A, sd: "", sa: "North", sb: "East", tk: "thick", li: "x", kpi: { form: "bars", m: "m0", dims: ["d0"], title: "Two" } } };
[[A, B], [OLD, B], [A, A2], [A, A]].forEach(([from, to]) => { const b0 = Object.assign({}, two.bk, { from }), b1 = T.give([Object.assign({}, two, { bk: b0 })], O(from, to)).tiles[0].bk, rest = (b) => { const o = Object.assign({}, b); delete o.from; delete o.whl; return J(o); };
  check(rest(b1) === rest(b0), "a block of two chosen sides keeps both, and every value of its own, from " + from + " to " + to, J(b1)); });
const ctl = { id: "k7", type: "kpi", form: "text", kind: "ctl", title: "Shop", ob: { k: "ctl", ck: "drop" }, dv: { d: "member", g: "d0" } };
r = T.give([ctl], O(A, B)); check(r.tiles[0].dv.g === "d1" && !r.lost.length, "a controller drives the column of the same NAME there, whatever its key", J(r.tiles[0].dv));
r = T.give([ctl], O(A, NONE)); check(!r.tiles[0].dv && r.lost[0].what === "Shop", "a column that is not there: it drives nothing, and the column is named", J(r.lost));
r = T.give([Object.assign({}, chart, { id: "k8", on: { do: "show", things: ["k2"] }, mo: { by: { d: "ctl", id: "k7" } }, rc: [{ w: "after", of: "k2" }, { w: "click" }] })], O(A, B, { all: ["k8", "k2", "k7"] })); t = r.tiles[0];
check(!t.on && !t.mo && t.rc.length === 1, "what names a tile that did not come along is left out; the rest of it stays", J([t.on, t.mo, t.rc]));

// 4. on the same dashboard: everything but its eye
t = T.give([Object.assign({}, chart, { on: { do: "show", things: ["k2"] } })], O(A, A, { all: ["k1", "k2"] })).tiles[0]; check(t.type === "kpi" && t.shows && t.on.things[0] === "k2" && !t.hide && !t.at, "a Duplicate keeps its steps and what its click shows");

// 5. a live tile
const L = T.live(chart, A, { id: "L1", name: "Sales" }); check(L.type === "far" && L.from === A && J(L.li) === J({ at: A, id: "k1" }) && L.kpi.title === "Sales" && !L.tab, "live: of the first dashboard, following that tile");
const now = T.live(Object.assign({}, chart, { form: "line", title: "Sales anew" }), A, { id: "x" }); let F = T.follow(Object.assign({}, L, { size: "w12", tab: "Mine" }), now);
check(F.kpi.form === "line" && F.kpi.title === "Sales anew" && F.id === "L1" && F.size === "w12" && F.tab === "Mine", "it is what the first is now, in its own place and width", J(F));
check(T.same(F, now) && !T.same(L, now) && T.same(L, Object.assign({}, L, { size: "w3", tab: "Z" })), "the same but for its place is the same; another form is not");
t = T.free(L, B, (k) => BASE[k]); check(!t.li && t.from === SA && t.type === "far", "let go it stands by itself, from the data source"); t = T.free(L, A2, (k) => BASE[k]); check(t.type === "kpi" && t.id === "L1", "on a dashboard of that source as an ordinary chart of it");

// 6. a whole dashboard
const made = (v) => JSON.parse(J(v).replace(/"k(\d+)"/g, (m, d) => '"kmy3jk3g' + d + '"')), K = (d) => "kmy3jk3g" + d;      // ids as the app makes them
const kept = made({ v: 3, star: "v1", at: "#" + A, key: A, views: [{ id: "v1", name: "Board", tabs: ["T"], seen: [A + "-lead-m0"], st: 1, f: { F: { d0: ["North"] } }, th: "std", ct: { k7: "North" }, steps: { steps: [{ id: "s1", wh: { fg: { from: A, kpi: { m: "m0" } } } }] }, mv: { joins: [{ a: "k1", b: A + "-lead-m0" }] },
  items: [chart, table, linked, ctl, { id: A + "-lead-m0", type: "kpi", form: "figure", m: "m0", dims: [], title: "k1" }, far] }, { id: "v2", name: "Other", items: [chart] }], inbox: [{ id: "k20", type: "far", from: SB, kpi: { form: "bars" } }] });
const W = T.twin(kept, A, "page-copy1111", O(A, A)), v = W.kept.views[0], id = W.ids;
check(v.items.length === 6 && v.items[4].id === "page-copy1111-lead-m0" && v.items[0].id === id[K(1)] && id[K(1)] !== K(1) && W.kept.views[1].items[0].id === id[K(1)], "every tile comes, each with an id of its own, the same one in every view; one its file made has the id the new key gives it", J(id));
check(v.items[2].lk.tb === v.items[1].id && v.ct[id[K(7)]] === "North" && v.mv.joins[0].a === id[K(1)] && v.mv.joins[0].b === "page-copy1111-lead-m0" && v.steps.steps[0].wh.fg.from === "page-copy1111", "a linked chart, a controller's place, a connector and a step's condition name the copy's own tiles");
check(v.items[0].tab === "T" && J(v.items[0].at) === J(chart.at) && v.items[0].hide === 1 && v.th === "std" && J(v.f) === J(kept.views[0].f) && W.kept.star === "v1" && W.kept.at === "#page-copy1111" && v.items[4].title === K(1), "places, tabs, eyes, theme, filters and star as they were, a title never read as an id");
check(v.items[5].li.at === B && W.kept.inbox[0].id !== K(20) && J(v.seen) === J(["page-copy1111-lead-m0"]), "what is live on it follows as before; what waits comes too; the tiles its file made that were seen are the same, under its own name, so one a newer file brought comes in on both");
check(!J(W.kept).includes(A) && J(kept).includes(A) && kept.views[0].items[0].id === K(1), "nothing in it names the first any more, and the first is left as it was", J(W.kept).slice(0, 200));
check(J(T.part({ [A]: 1, [A + "|" + K(1)]: { p: 2 }, [A + "9|" + K(1)]: 3, other: 4 }, A, "page-copy1111", id)) === J({ "page-copy1111": 1, ["page-copy1111|" + id[K(1)]]: { p: 2 } }), "what is kept beside the dashboards, by its key or by a chart of it, comes as the copy's own");
check(T.twin(null, A, B, O(A, A)).kept && J(T.give(null, O(A, B)).tiles) === "[]", "nothing given, nothing made");
const plain = T.twin({ v: 3, views: [{ id: "v1", items: [{ id: "north", type: "kpi", form: "bars", f: { d0: ["north"] } }, { id: K(1), type: "kpi", form: "bars", on: { do: "show", things: ["north"] }, f: { d0: ["north"] } }] }] }, A, "page-copy1111", O(A, A)).kept.views[0].items;
check(plain[0].id === "north" && plain[1].id !== K(1) && plain[1].on.things[0] === "north" && J(plain.map((x) => x.f)) === J([{ d0: ["north"] }, { d0: ["north"] }]), "an id that could be a person's word stays, a tile's id being its dashboard's own: a filter on the shop called so is never renamed", J(plain));

// 7. a copy sent before this step: its title says one column, its key is another one here
const MINE = [["month", "Month"], ["m0", "Budget"], ["m1", "Tickets"], ["d0", "Region"]], ORD = { key: SA, name: "Orders", cols: [["month", "Month"], ["m0", "Sales"], ["m1", "Costs"], ["d0", "Shop"]] }, STK = { key: "page-stock", name: "Stock", cols: [["m0", "Stock"], ["d0", "Shop"]] };
const odd = (title, more) => T.odd(Object.assign({ id: "z", type: "kpi", form: "bars", m: "m0", dims: ["d0"], title }, more || {}), MINE, [STK, ORD]);
let o = odd("Sales by shop"); check(o && o.says === "Sales" && o.is === "Budget" && J(o.all) === J([{ key: SA, name: "Orders" }]), "“Sales by shop” over Budget: said, with the source that has Sales under that very key", J(o));
check(odd("sales").says === "Sales" && !odd("Salesforce") && !odd("Costs"), "the name as a word of its own, by the key the chart holds alone");
check(!odd("Sales by shop", { ttr: 1 }), "a title the person said is right is never asked about again");
check(!odd("Sales against budget") && !odd("Budget by region") && !odd("") && !odd("My own words"), "a title that names a column of this very source, or none at all, tells nothing");
check(!odd("Sales", { m: "n" }) && !odd("Sales", { kind: "table", form: "text" }) && !odd("Sales", { type: "far" }), "a count of rows, a table and a chart that says its source are never asked");

// 8. every key a tile can hold (tests/tile_keys.json, held against the cleaner itself by tools/check-tilekeys.mjs): a tile of each kind with all of them, at
// every depth, each holding a word that is also the id of a tile copied along; and at every depth keys the list does not know, some called as those a copy leaves out elsewhere
const LIST = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "tile_keys.json"), "utf8")), listed = (at) => LIST.tiles[at] || LIST.parts[at], WD = "k2", E1 = "page-eeee1111";
const LOOK = /^(?!look)(\w+\.fx|\w+\.ob\.f|\w+\.tb\.f)$/, NAMED = /^(chart\.(colors|xf)|block\.bk\.(mc|pic|fg)|\w+\.pk|tile\.wn\.av|ctl\.ob\.sc\[\]\.at|strip\.steps\[\]\.cm\.f)$/, STRANGE = ["zz9", "sb", "li", "whl", "tab", "at", "over", "hide", "shows", "se", "pk", "mo", "rc", "on", "lk", "tk", "dv", "zn", "wf", "sc"];
function full(at) {      // a value for the place: its parts where it has any, else the word
  const norm = LOOK.test(at) ? "look" : at.replace(/^.*\.runs$/, "words").replace(/^.*\.paras$/, "line").replace(/^\w+\.(mo|rc|on|se|co|tn|tp|mt|wn)$/, "tile.$1").replace(/^(line|words)\.runs$/, "words");
  if (at === "chart.f") return { d0: part("filter"), [WD]: [WD] }; if (NAMED.test(at)) return { [WD]: WD };
  if (/(^|\.)kpi$/.test(at)) return { form: "bars", m: "m0", dims: ["d0"], title: WD, f: { d0: [WD] } };
  if (norm !== at && listed(norm)) return at.endsWith("runs") || at.endsWith("paras") ? [part(norm)] : part(norm);
  if (listed(norm)) return part(norm); if (listed(norm + "[]")) return [part(norm + "[]")]; if (listed(norm + "[][]")) return [[part(norm + "[][]")]]; return WD;
}
function part(at) { const o = {}; listed(at).split(" ").forEach((k) => { o[k] = full(at + "." + k); }); STRANGE.forEach((k) => { if (!(k in o) && !Object.prototype.hasOwnProperty.call(T.WAYS.tile, LIST.tiles[at] ? k : "")) o[k] = { x: [WD] }; }); return o; }
const DEEP = (o, f, at = "") => { if (Array.isArray(o)) o.forEach((x) => DEEP(x, f, at + "[]")); else if (o && typeof o === "object") { f(o, at); Object.keys(o).forEach((k) => DEEP(o[k], f, at + "." + k)); } return o; };
function whole(kind) {
  const t = part(kind); Object.assign(t, { id: "k1", size: "w4", type: kind === "far" ? "far" : "kpi" }); if (kind === "far") { t.from = SB; t.kpi = part("chart"); delete t.std; ["id", "size", "type", "kind"].concat(LIST.wears.split(" "), Object.keys(T.WAYS.tile)).forEach((k) => delete t.kpi[k]); t.kpi.form = "bars"; }
  else { t.form = kind === "chart" ? "bars" : "text"; if (kind !== "chart") t.kind = kind; }
  if (t.mo) t.mo.by = { d: "ctl", id: WD, how: WD, s: 1 }; if (t.rc) t.rc = [Object.assign(t.rc[0], { ctl: WD, of: WD, things: [WD, "k1"] })]; if (t.on) t.on = Object.assign(t.on, { things: [WD], go: "page", to: WD });
  if (t.dv && kind === "ctl") t.dv = Object.assign(t.dv, { d: "member", g: "d0", m: null, m2: null }); if (kind === "ctl") t.ob.wf["in"] = [WD, "k1"]; if (kind === "block") t.bk.from = A; if (kind === "shape") t.ob.kf.from = A;
  if (t.ob && t.ob.k) t.ob.k = kind; DEEP(t, (o) => { if (o.fg && o.fg.kpi) o.fg.from = E1; }); return t;
}
const sort = (v) => (Array.isArray(v) ? v.map(sort) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().filter((k) => v[k] !== undefined).map((k) => [k, sort(v[k])])) : v), BB = Object.assign({}, BASE, { [E1]: { key: E1, whl: 1 } });
const apart = (a, b, at = "") => (J(sort(a)) === J(sort(b)) ? [] : a && b && typeof a === "object" && typeof b === "object" ? [...new Set(Object.keys(a).concat(Object.keys(b)))].flatMap((k) => apart(a[k], b[k], at + "." + k)) : [at + ": " + J(a) + " -> " + J(b)]);
const keysOf = (kind, way) => LIST.copy.filter((x) => (x[0] === "tile" || x[0] === kind) && x[2] === way).map((x) => x[1]), cut = (t, ks) => ks.forEach((k) => { const p = k.split("."), v = p[1] ? t[p[0]] : t; if (v) delete v[p[p.length - 1]]; });
Object.keys(LIST.tiles).forEach((kind) => [["another source", B], ["a dashboard of the same source", A2], ["the same dashboard", A]].forEach(([where, to]) => {
  const t0 = whole(kind), was = J(t0), same = to === A, two = { id: WD, type: "kpi", form: "text", kind: "ctl", ob: { k: "ctl", ck: "chips" } }; let i = 0;
  const g = T.give([t0, two], O(A, to, { base: (k) => BB[k] || null, id: () => ["new1", "new2"][i++], tid: () => "newtab", all: ["k1", WD] })), had = g.tiles[0];
  let w = JSON.parse(was); cut(w, keysOf(kind, "place")); if (!same) { cut(w, keysOf(kind, "steps")); cut(w, keysOf(kind, "follows")); } w.id = "new1"; const S = where === "another source" ? { from: SA } : { from: A2 };
  // what the list says is turned, and nothing else
  if (w.mo) w.mo.by.id = "new2"; if (w.rc) Object.assign(w.rc[0], { ctl: "new2", of: "new2", things: ["new2", "new1"] }); if (w.on) w.on.things = ["new2"]; if (kind === "lchart") w.lk.tb = "new2"; if (kind === "table") w.tb.id = "newtab";
  if (kind === "ctl") { w.ob.src = "new2"; w.ob.wf["in"] = ["new2", "new1"]; w.ob.sc[0].at = { new2: WD }; if (to === B) w.dv.g = "d1"; }
  if (!same && kind === "block") w.bk.from = S.from; if (!same && kind === "shape") w.ob.kf.from = S.from; if (!same) DEEP(w, (o) => { if (o.fg && o.fg.kpi) o.fg.whl = 1; });
  if (!same && kind === "chart" && to === B) { const kpi = w; w = { id: "new1", type: "far", from: SA, size: "w4", name: kpi.title || "k1" }; LIST.wears.split(" ").concat("mo", "rc", "on").forEach((k) => { if (kpi[k] !== undefined) w[k] = kpi[k]; delete kpi[k]; }); delete kpi.id; delete kpi.size; w.kpi = kpi; }
  if (kind === "far" && to === B) { const kpi = w.kpi; ["from", "kpi", "name", "whl"].forEach((k) => delete w[k]); const o = Object.assign({}, kpi, w); o.type = "kpi"; w = o; } else if (kind === "far" && !same) delete w.whl;
  const d = apart(w, had); check(!d.length && J(t0) === was && !g.lost.length, "every key of a " + kind + " to " + where + ": kept word for word, one nobody has written down too, but those the list names", d.slice(0, 6).join(" | ") + J(g.lost));
}));
Object.keys(LIST.tiles).forEach((kind) => { const t0 = whole(kind); if (kind === "ctl") t0.ob.sc[0].at = { [WD]: 1, k5: 2 }; const t = T.give([t0], O(A, B, { base: (k) => BB[k] || null, all: ["k1", WD] })).tiles[0];
  check(!t.mo && !t.rc && !t.on && (kind !== "ctl" || (!t.ob.src && !t.ob.wf && J(Object.keys(t.ob.sc[0].at)) === J(["k5"]) && t.ob.nm === WD && t.ob.ck === WD)) && (kind !== "lchart" || t.lk.tb === WD), "a " + kind + " whose controller stays behind: what names it is left out, and nothing that only reads like its id", J([t.mo, t.rc, t.on, (t.ob || {}).sc])); });
check(J(T.LIFT.slice().sort()) === J(LIST.wears.split(" ").sort()), "what a chart wears, and lies on its tile once that is of another source, is the list's");

console.log(bad ? bad + " failed" : "All checks passed"); process.exit(bad ? 1 : 0);
