// Where a chart's fields stand, as values (step CP1): node tools/check-stand.mjs
// templates/stand.js (PORTAL.stand) read alone: the places of every form, what stands in them, what a field dropped, moved or taken out
// makes of the description, the options dealt into the panel's cards, the sentence. No page, no screen, no store. That the engine takes
// every one of these moves for every form, and that no option of a chart is left without a card, is the walk's block "CP1a".
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), J = JSON.stringify;
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || said == null ? "" : "  (" + (typeof said === "string" ? said : J(said)) + ")")); if (!ok) bad++; };
const SRC = read("stand.js"), bare = SRC.replace(/^\s*\/\/.*$/gm, ""), P = {};
check(!/document|window|localStorage|innerHTML|Date\b/.test(bare), "it names no page, no screen, no store and no clock: values in, values out");
new Function("PORTAL", SRC)(P); const S = P.stand;
const K = { dim: (k) => /^(d\d|month)$/.test(k), fig: (k) => /^m\d$/.test(k), own: (k) => (k === "@0" ? { m: "m1", op: "sub", mb: "m2", uname: "Margin" } : null), only: "month", dims: 5 };
const C = (x) => Object.assign({ form: "columns", m: "m0", dims: ["d0"], split: "", f: {} }, x), go = (d, a, k) => S.move(d, a, k || K), st = (r) => (r.why ? r.why : [r.d.dims.join("+"), r.d.split || "-"].join("/"));

// ---- the places
const FORMS = [...read("views/lib/widgets/model.js").match(/var FORMS = \[([\s\S]*?)\]\];/)[1].matchAll(/\["(\w+)", "/g)].map((m) => m[1]);
check(FORMS.length === 39 && FORMS.filter((f) => f !== "pivot" && f !== "text").every((f) => S.forms.includes(f)) && S.forms.every((f) => FORMS.includes(f)), "every form of the engine has its places here, but the pivot (its own four boxes) and a text", FORMS.filter((f) => !S.forms.includes(f)));
check(S.forms.every((f) => { const b = S.boxes(f); return b[0].id === "filt" && b.every((x) => x.word && Array.isArray(x.icon) && x.max >= x.min && ["word", "fig", "any"].includes(x.takes)); }) && S.boxes("text").length === 0, "each says its name, its drawing, what it takes, how many and how few; the filters stand first, as a pivot's; a text has none");
check(J(S.boxes("columns").map((b) => b.word)) === J(["Filters", "Along the axis", "Values", "Split by colour"]) && J(S.boxes("bubble").map((b) => b.word)) === J(["Filters", "One dot for each", "Across, up, size"]), "Columns: Filters, Along the axis, Values, Split by colour; a Bubble: Filters, One dot for each, Across, up, size");

// ---- words between the axis and the colours
check(st(go(C(), { f: "d1", to: "sp" })) === "d0/d1", "a field dropped in Split by colour splits the chart");
check(st(go(C({ split: "d1" }), { f: "d1", from: "sp", i: 0, to: "" })) === "d0/-", "dragged out it is as before");
check(st(go(C({ split: "d1" }), { f: "d1", from: "sp", i: 0, to: "ax", at: 0 })) === "d1+d0/-", "from the colours to the axis, before the one that stands there");
check(st(go(C({ split: "d1" }), { f: "d0", from: "ax", i: 0, to: "sp" })) === "d1/d0", "the axis's only field into the colours: the two change places");
check(st(go(C({ split: "d1" }), { f: "d2", to: "sp" })) === "d0/d2" && st(go(C({ dims: ["d0", "d2"] }), { f: "d2", from: "ax", i: 1, to: "ax", at: 0 })) === "d2+d0/-", "a full place takes the new one in the old one's stead; a field moves within its place");
check(st(go(C(), { f: "d1", to: "ax" })) === "d0+d1/-" && /one here/.test(st(go(C(), { f: "d0", from: "ax", i: 0, to: "" }))) && /5 groupings/.test(st(go(C({ dims: ["d0", "d1", "d2", "d3"], split: "d4" }), { f: "d5", to: "ax" }))), "a second field on the axis stands beside the first; the last one is not taken out; five at most");
check(/A figure goes in the values/.test(st(go(C(), { f: "m1", to: "ax" }))) && /takes a figure/.test(st(go(C(), { f: "d1", to: "vals" }))) && /already/.test(st(go(C(), { f: "d0", to: "ax" }))), "what does not fit a place is said in words");
check(/countries/.test(st(go(C({ form: "map", dims: ["d1"] }), { f: "d0", to: "ax" }, Object.assign({}, K, { only: "d1" })))) && st(go(C({ form: "funnel" }), { f: "d1", to: "ax" })) === "d1/-", "a map keeps its countries; a funnel's one field is replaced");
check(!("lit" in go(C({ lit: ["x"] }), { f: "d1", to: "ax" }).d) && J(C()) === J(C()) && (() => { const d = C({ split: "d1" }), w = J(d); go(d, { f: "d0", from: "ax", i: 0, to: "sp" }); return J(d) === w; })(), "the members it lit go with the field they were of; the description handed in is never written");

// ---- the values
let r = go(C({ form: "pie", op: "sub", mb: "m1", uname: "Margin" }), { f: "m2", to: "vals" });
check(r.d.m === "m2" && !r.d.op && !r.d.uname, "a figure dropped in a place for one takes the first one's place, its formula and its name gone with it", r);
r = go(C(), { f: "@0", to: "vals" }); check(r.d.m === "m1" && r.d.op === "sub" && r.d.mb === "m2" && r.d.uname === "Margin" && J(r.d.xm) === J(["m0"]), "a measure of one's own brings its formula and its name, and stands first", r);
r = go(C(), { f: "m1", to: "vals" }); check(r.d.m === "m0" && J(r.d.xm) === J(["m1"]) && J(S.read(r.d).vals.map((v) => v.m)) === J(["m0", "m1"]), "a second measure on columns stands beside the first (C1)", r);
r = go(r.d, { f: "m2", to: "vals", at: 0 }); check(r.d.m === "m2" && J(r.d.xm) === J(["m0", "m1"]) && /full: 3/.test(st(go(r.d, { f: "m3", to: "vals" }))) && /already/.test(st(go(r.d, { f: "m1", to: "vals" }))), "a third where it is dropped; three at most, none twice", r);
check(/colours show its values/.test(st(go(r.d, { f: "d1", to: "sp" }))) && (() => { const q = go(go(r.d, { f: "m0", from: "vals", i: 1, to: "" }).d, { f: "m2", from: "vals", i: 0, to: "" }).d; return q.m === "m1" && !q.xm; })(), "with several values no field stands in the colours; each can be taken out, the last one stays");
r = go(C({ split: "d1" }), { f: "m1", to: "vals" }); check(r.d.m === "m1" && !r.d.xm && r.d.split === "d1", "split by colour, a second measure takes the first one's place", r);
check(["bars", "line", "area", "radar"].every((f) => J(go(C({ form: f }), { f: "m1", to: "vals" }).d.xm) === J(["m1"])) && S.says(C({ xm: ["m1", "m2"] }), { dim: (k) => k, val: (v) => v.m, only: () => "" }).map((y) => y[0]).join("") === "Shows m0, m1 and m2 for each d0.", "the same on bars, a line, an area and a radar; the sentence names them all");
r = go(C({ form: "scatter", m2: "m1" }), { f: "m1", from: "vals", i: 0, to: "vals" }); check(r.d.m === "m1" && r.d.m2 === "m0", "a scatter's two figures change places: across, then up", r);
r = go(C({ form: "bubble", m2: "m1", mz: "m2" }), { f: "m2", from: "vals", i: 2, to: "vals", at: 0 }); check(r.d.m2 === "m2" && r.d.m === "m0" && r.d.mz === "m1", "a bubble's size and its way across too", r);
r = go(C({ form: "mix", as0: "columns", more: [{ m: "m1", as: "line", axis: "r" }] }), { f: "m2", to: "vals" }); check(J(r.d.more) === J([{ m: "m1", as: "line", axis: "r" }, { m: "m2", as: "line", axis: "r" }]), "Combined takes one more, a line on the right scale", r);
r = go(r.d, { f: "m1", from: "vals", i: 1, to: "vals", at: 0 }); check(r.d.m === "m1" && r.d.as0 === "line" && r.d.more[0].m === "m0" && r.d.more[0].as === "columns", "moved first, each keeps how it is drawn", r);
check(/needs 2/.test(st(go(C({ form: "mix", more: [{ m: "m1" }] }), { f: "m1", from: "vals", i: 1, to: "" }))) && /already/.test(st(go(C({ form: "mix", more: [{ m: "m1" }] }), { f: "m1", to: "vals" }))), "it keeps two at least, none twice");
r = go(C({ form: "score", target: 9, limit: true, more: [{ m: "m1", goal: 5, low: false }] }), { f: "m0", from: "vals", i: 0, to: "" }); check(r.d.m === "m1" && r.d.target === 5 && r.d.limit === false && !r.d.more.length, "a scorecard's first figure taken out: the next stands first with its own goal", r);
r = go(C({ form: "table", xm: ["m1"] }), { f: "m2", to: "vals", at: 1 }); check(J(r.d.xm) === J(["m2", "m1"]), "a table's columns stand where they are dropped", r);
r = go(C({ form: "figs", figs: [{ calc: "total", m: "m0" }] }), { f: "d1", to: "vals" }); check(J(r.d.figs[1]) === J({ calc: "count", m: "m0", dim: "d1" }), "in a row of figures a field of words is how many it has", r);
r = go(C({ form: "keys", cols: [["share"]] }), { f: "d1", to: "cols", at: 0 }); check(J(r.d.cols) === J([["main", "", "d1"], ["share"]]), "a list's columns take both", r);

r = go(C({ form: "stock", m: "m2", hlo: { h: "m0", l: "m1", o: "" } }), { f: "m3", to: "vals" }); check(r.d.hlo.o === "m3" && r.d.m === "m2" && J(S.read(r.d).vals.map((v) => v.m)) === J(["m0", "m1", "m2", "m3"]), "a stock chart's highest, lowest and closing figure, and the opening one where there is one", r);
r = go(r.d, { f: "m3", from: "vals", i: 3, to: "vals", at: 0 }); check(r.d.hlo.h === "m3" && r.d.hlo.o === "m0" && /needs one here/.test(st(go(r.d, { f: "m1", from: "vals", i: 1, to: "" }))) && go(r.d, { f: "m0", from: "vals", i: 3, to: "" }).d.hlo.o === "" && /already/.test(st(go(r.d, { f: "m1", to: "vals" }))), "two of them change places; only the opening one can be taken out; four different columns", r);
r = go(C({ form: "stock", m: "m0", hlo: { h: "m1", l: "", o: "", q: 1 } }), { f: "m2", to: "vals" }); check(r.d.hlo.l === "m2" && r.d.hlo.q && go(r.d, { f: "m3", to: "vals" }).d.m === "m3", "one nobody has chosen yet is filled first", r);

// ---- the axis and the colours change places
r = go(C({ dims: ["d0", "d2"], split: "d1", lit: ["x"] }), { swap: true, f: "d0", from: "ax", i: 0, to: "sp" }); check(st(r) === "d1+d2/d0" && !r.d.lit && st(go(r.d, { swap: true, f: "d0", from: "sp", i: 0, to: "ax" })) === "d0+d2/d1", "one press: the first along the axis and the one in the colours change places, and again they stand as before", r);
check(/Only where both/.test(go(C(), { swap: true, f: "d0", from: "ax", i: 0, to: "sp" }).why) && !!go(C({ form: "pie" }), { swap: true, f: "d0", from: "ax", i: 0, to: "sp" }).why, "with no field in the colours, or no colours, it cannot");

// ---- the filters
r = go(C(), { f: "d2", to: "filt" }); check(r.ask === "d2" && J(r.d.f) === "{}" && J(S.read(r.d, ["d2"]).filt) === J([{ k: "d2", v: [] }]), "a field put in the filters waits for its names and stands there meanwhile", r);
r = go(C({ f: { d2: ["x"] } }), { f: "d2", from: "filt", i: 0, to: "" }); check(J(r.d.f) === "{}", "taken out, its names go", r);
check(S.read(C({ f: { d2: { op: "has", v: "a" } } })).filt[0].v.op === "has" && S.says(C({ f: { d2: { op: "has", v: "a" } } }), { dim: (k) => k, val: (v) => v.m, only: (k, v) => "with " + v.v }).map((y) => y[0]).join("") === "Shows m0 for each d0, only with a.", "a filter that is a rule (step FL1) stands there and is said");
check(st(go(C({ split: "d1" }), { f: "d1", from: "sp", i: 0, to: "filt" })) === "d0/-" && st(go(C(), { f: "d0", from: "ax", i: 0, to: "filt" })) === "d0/-", "dragged there from its place it leaves it, but where the chart needs it there it stands in both");

// ---- the cards
const R = (k, kind, x) => Object.assign({ k, label: k, kind, v: "" }, x), secs = [{ rows: [R("m", "pick"), R("per", "pick"), R("dim.0", "pick"), R("dim.1", "pick"), R("dim.add", "pick"), R("split", "pick"), R("mode", "seg", { opts: [["", "Stacked"], ["full", "Stacked to 100%"], ["side", "Side by side"]] })] },
  { rows: [R("f.d2", "multi"), R("grid", "switch", { words: "Gridlines across the chart" }), R("sc", "seg", { opts: [["", "The scale starts at zero", "From zero"], ["fit", "Fitted to the figures (a line)", "Fitted"], ["log", "Logarithmic", "Log"]] }), R("rank", "switch", { off: "For bars" }), R("sort", "seg", { opts: [["value", "Largest first", ["M1 1"]], ["name", "By name", "A-Z"]] })] }];
const d = C({ dims: ["d0", "d1"], split: "d3" }), L = S.cards(secs, d), ks = L.map((c) => c.id + ":" + c.rows.map((y) => (y.kind === "flips" ? y.rows.map((z) => z.k).join("+") : y.k)).join(",")).join(" ");
check(ks === "part:m,per,dim.0,dim.1,split,f.d2 shape:mode axis:sc,grid order:sort", "a field's and a value's own options stand in the card of the part in hand, the rest in the cards of the mock; what does not apply and the list \"One more\" are left out", ks);
check(J(L[0].rows.map((r) => r.at)) === J([{ box: "vals", i: 0 }, { box: "vals", i: 0 }, { box: "ax", i: 0 }, { box: "ax", i: 1 }, { box: "sp", i: 0 }, { box: "filt", k: "d2" }]), "each says which part it is of", L[0].rows.map((r) => r.at));
check(J(S.part("m2", C({ form: "scatter" }))) === J({ box: "vals", i: 0 }) && J(S.part("m", C({ form: "scatter" }))) === J({ box: "vals", i: 1 }) && J(S.part("more.1.as", C({ form: "mix" }))) === J({ box: "vals", i: 2 }) && S.part("grid", d) === null, "a scatter's measure across is its first value, a Combined's further ones follow");
{ const G = [{ id: "what", rows: [R("m", "pick")] }, { id: "goal", title: "Goal", says: "9", rows: [R("goal", "tiles"), R("target", "num"), R("limit", "tiles")] }, { id: "gsize", title: "Size", says: "Full", fold: true, rows: [R("sm", "tiles")] }, { id: "lab", rows: [R("lab", "switch")] }], q = S.cards(G, C({ form: "figure", dims: [] }));
  check(q.map((c) => c.id).join() === "part,goal,gsize,fig" && q[1].says === "9" && q[1].rows.length === 3 && q[1].icon.length && q[2].fold, "a figure's own cards (its goal, step GF1) stand as they are, each row once", q.map((c) => c.id)); }
{ const q = S.cards([{ rows: [R("hlo.o", "pick"), R("hlo.h", "pick"), R("hlo.l", "pick"), R("m", "pick"), R("dim.0", "pick")] }], C({ form: "stock", hlo: {} })), p = S.cards([{ rows: [R("p2.as", "seg", { opts: [["pie", "A second pie", "Pie"], ["bar", "A bar", "Bar"]] }), R("p2.at", "num")] }], C({ form: "pie2" }));
  check(q.map((c) => c.id + ":" + c.rows.map((x) => x.k)).join(" ") === "part:dim.0 hlo:hlo.o,hlo.h,hlo.l,m" && p[0].id === "shape" && p[0].rows[0].tiles[0][1] === "A second pie", "a stock chart's four figures stand together in one card; a pie of pie's choices in Shape", [q, p]); }
{ const q = S.cards([{ rows: [R("bm.at", "seg", { opts: [["", "The whole world", "World"], ["figs", "The part with figures", "Figures"]] }), R("bm.ap", "switch"), R("bm.nm", "switch")] }], C({ form: "map" })), p = S.cards([{ rows: [R("fm.at", "pick"), R("fm.st", "seg", { opts: [["", "As many countries in each", "Equal count"], ["even", "Even steps from the lowest to the highest", "Even steps"]] })] }], C({ form: "fmap" }));
  check(q.length === 1 && q[0].id === "shape" && q[0].rows.map((x) => x.kind).join() === "seg,flips" && p[0].id === "shape" && p[0].rows.length === 2 && p[0].rows[1].tiles.every((x) => Array.isArray(x[2]) || x[2] === "="), "a map's choices and a filled map's (step CP2b) stand in Shape, each step's way drawn", [q, p]); }
{ const q = S.cards([{ rows: [R("f.d1", "pick"), R("ap", "switch"), R("lab", "switch")] }], C({ form: "bars", f: { d1: ["x"] } }));
  check(q[0].id === "part" && q[0].rows.map((x) => x.k).join() === "f.d1,ap" && J(q[0].rows[1].at) === J({ box: "filt" }) && q[0].rows[1].kind === "switch", "Stands apart (step FL1b) stands under whichever filter is in hand", q); }
const ax = L.find((c) => c.id === "axis"); check(J(ax.rows[0].tiles.map((x) => x[1])) === J(["From zero", "Fitted", "Growing"]) && ax.rows[0].tiles[1][3] === "Fitted to the figures (a line)" && ax.rows[1].tiles[0][1] === "Gridlines" && !("tiles" in secs[1].rows[2]) && !("at" in secs[0].rows[0]), "a short choice gets its tiles, the long words said on hover; the engine's own rows are not written", ax);

// ---- a date's days, and this year beside last year (step CP1b, points C2 and C40)
{ const KY = Object.assign({}, K, { date: (k) => k === "month", years: (d) => d.form === "columns" }), D = C({ dims: ["month"], split: "" }), a = S.move(D, { f: "month", to: "sp" }, KY), r = a.d ? S.read(a.d) : {};
  check(!!a.d && a.d.sy === 1 && J(a.d.dims) === J(["month"]) && a.d.split === "month" && r.ax.length === 1 && r.sp.length === 1, "a date alone along the axis dropped into the colours: it stays on the axis, its years stand in the colours", a);
  check(/already/.test(S.move(a.d, { f: "month", to: "sp" }, KY).why || "") && /one field along the axis/.test(S.move(a.d, { f: "d1", to: "ax" }, KY).why || ""), "dropped there again, or another field on that axis: refused in words", [S.move(a.d, { f: "month", to: "sp" }, KY), S.move(a.d, { f: "d1", to: "ax" }, KY)]);
  const o = S.move(a.d, { f: "month", from: "sp", i: 0 }, KY), b = S.move(C({ form: "bars", dims: ["d0"], split: "month" }), { f: "month", to: "sp" }, KY); check(!!o.d && !o.d.sy && !o.d.split && J(o.d.dims) === J(["month"]) && !!b.why, "Year taken out: the chart by month as it was; a date in the colours of another field is no year beside a year", [o, b]);
  const q = S.cards([{ rows: [{ k: "pg.month", kind: "seg", label: "Its days by", v: "m", opts: [["d", "Day", "Day"], ["w", "Week", "Week"], ["m", "Month", "Month"], ["q", "Quarter", "Quarter"], ["y", "Year", "Year"]] }] }], D); check(q[0].id === "part" && J(q[0].rows[0].at) === J({ box: "ax", i: 0 }) && q[0].rows[0].tiles.length === 5, "its days by day, week, month, quarter or year stand in the card of the date itself, five tiles", q); }

// ---- a field of words as a value, counted (step CP1b, point C3)
{ const KC = Object.assign({}, K, { count: (k) => /^d\d$/.test(k) }), a = S.move(C({ dims: ["d0"], split: "" }), { f: "d1", to: "vals", at: 0 }, KC), b = S.move(C({ dims: ["d0"], split: "" }), { f: "d1", to: "vals", at: 0 }, K);
  check(!!a.d && S.read(a.d).vals.some((v) => v.m === "d1") && /takes a figure/.test(b.why || ""), "a field of words dropped in Values stands there where it can be counted, and is refused in words where it cannot", [a, b]);
  check(S.part("ag.m0", C({})).box === "vals" && S.part("ag.m1", C({ xm: ["m1"], split: "" })).i === 1 && S.WAYS.map((w) => w[0]).join() === "sum,avg,count,diff,min,max", "how a value is worked out stands in the card of that very value", S.part("ag.m1", C({ xm: ["m1"], split: "" }))); }

// ---- the sentence
const N = { dim: (k) => k.toUpperCase(), val: (v) => (v.m || v.calc).toUpperCase(), only: (k, v) => v.join(", ") }, says = (x) => S.says(C(x), N).map((y) => y[0]).join("");
check(says({ split: "d1", f: { d2: ["2026"] } }) === "Shows M0 for each D0, split by D1, only 2026." && says({ form: "figure", dims: [] }) === "Shows M0." && says({ form: "bubble", m2: "m1", mz: "m2" }) === "Shows M0 against M1, sized by M2 for each D0." && says({ form: "whisker", dims: ["d0", "d1"] }) === "Shows M0 for each D0, then D1.", "one sentence says what it shows", says({ split: "d1", f: { d2: ["2026"] } }));
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
