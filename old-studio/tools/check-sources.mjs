// The sources, a place to act on data (the Data Factory since step DA3b3; first the window Your data sources, deleted); a folder linked to any dashboard (templates/sources.js, plan step U17): the owner's rule "a
// folder or an upload belongs to a source, never to a collection of tiles", which actions a dashboard offers and on which source, and a
// source's line, as values. Run by tests/test_sources.py.
//   node tools/check-sources.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra ? "  (" + extra + ")" : "")); };
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", "watch.js"), "utf8"), ctx);
["sources-columns-changes-headings.js", "sources.js"].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), ctx));
ctx.PORTAL = ctx.window.PORTAL; ["exact.js", "exact.for-ground-counting.js", "profile-findings-facts-said.js", "profile.js", path.join("views", "lib", "widgets", "inserts.js")].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), ctx));      // the one profile and the chart a column makes (step DA3e)
// what a rule takes up of a list, counted (never timed: a loaded machine is no fault of the rule): `n` how many times, `most` the furthest one
const tally = (a) => { const t = { n: 0, most: -1 }; t.list = new Proxy(a, { get: (o, k) => { if (typeof k === "string" && /^\d+$/.test(k)) { t.n++; t.most = Math.max(t.most, +k); } return o[k]; } }); return t; };
const S = ctx.window.PORTAL.sources, W = ctx.window.PORTAL.watch, J = (x) => JSON.stringify(x);

// 1. which source a page draws on; a watch kept for a source of the portal's own is let go
check(S.of("chargeback") === "" && S.of("projects") === "" && S.of("ops-team") === "" && S.of("ops-ob-cost") === "", "an address of a built-in page names no source: the pages left the code (step CL8)");
check(S.of("page-ab12cd34") === "ab12cd34" && S.of("home") === "" && S.of("slide-x1") === "", "a dashboard from a file draws on its file; the home and a slide have no source of their own");
const kept = W.sound({ "k-chargeback": { on: true, folder: "Costs" }, "k-budget": { on: true, folder: "Budgets" }, ab12cd34: { on: true, folder: "Mine" }, "<b>": { on: true } });
check(J(Object.keys(kept)) === J(["ab12cd34"]) && kept.ab12cd34.folder === "Mine", "BU1: a watch kept for a source of the portal's own (k-<source>) is let go as the store is read; the reader's own stay", J(Object.keys(kept)));
check(!["pages", "wid", "src", "table", "template"].some((k) => k in S), "BU1: no rule for a source of the portal's own is left");

// 2. the owner's rule: a folder or an upload belongs to a source, never to a collection of tiles
// (step DA3c4b: a dashboard offers no act on a file; `acts` gives no list of acts any more, they stand on the source's page, `line`)
const one = S.acts({ own: { id: "chargeback", name: "Chargeback lines" }, far: [], way: "folder", can: true });
check(one.on === "chargeback" && !("acts" in one) && one.line === "" && !one.from.length && J(Object.keys(one)) === J(["on", "from", "line"]), "a dashboard with one source names it (its Open in Data Factory) and offers no act on its file", J(one));
check(!("acts" in S.acts({ own: { id: "team", name: "People roster" }, way: "folder", watching: true, can: true })), "no Watch a folder, Drive or Watching on a dashboard, whatever the browser can");
const sent = S.acts({ own: null, far: [{ id: "chargeback", name: "Chargeback lines" }, { id: "team", name: "People roster" }, { id: "chargeback", name: "Chargeback lines" }, { id: "ab12cd34", name: "Vendor costs" }], way: "folder", can: true });
check(sent.on === null && sent.line === "Figures from: Chargeback lines, People roster, Vendor costs" && J(sent.from.map((x) => x.id)) === J(["chargeback", "team", "ab12cd34"]),
  "a dashboard of tiles sent from others names no source of its own: \"Figures from: …\" with each source once, in order", J(sent));
const mixed = S.acts({ own: { id: "ab12cd34", name: "Vendor costs" }, far: [{ id: "ab12cd34", name: "Vendor costs" }, { id: "chargeback", name: "Chargeback lines" }], way: "folder", can: true });
check(mixed.on === "ab12cd34" && mixed.line === "Also figures from: Chargeback lines" && mixed.from.length === 1, "a mixed one names its own source and says where its other figures come from", J(mixed));
check(S.acts({ own: { id: "chargeback", name: "x" }, can: false }).on === "chargeback" && S.acts({}).line === "" && S.acts(null).on === null, "what the reader may do changes nothing it says; nothing given, nothing said");
check(S.acts({ own: { id: "<script>", name: "x" }, far: [{ id: "a b" }] }).on === null, "only a source's id is taken, never markup");

// 3. a source's line (its tile in the Data Factory): its file, rows and when loaded, its watch, the pages that use it
const pages = [{ key: "page-ab12cd34", name: "Vendor costs" }, { key: "page-ef56ab78", name: "Q4 board" }, { key: "page-ab12cd34", name: "Vendor costs" }], t = new Date(2026, 11, 14, 9, 30).getTime();
const b1 = S.line({ name: "Vendor costs", file: "costs-dec.xlsx", rows: 38664, when: t, pages: pages, w: { on: true, folder: "Costs", auto: true, last: null } });
check(b1.meta === "costs-dec.xlsx \u00b7 38,664 rows \u00b7 loaded 14 Dec 2026" && J(b1.pages.map((p) => p.key)) === J(["page-ab12cd34", "page-ef56ab78"]) && /^Watching Costs \u00b7 Autopilot on/.test(b1.watch) && J(Object.keys(b1)) === J(["name", "meta", "pages", "watch"]), "a source's line: its file, rows and when it was loaded, the folder it watches, the pages that use it once each as links; no action", J(b1));
const o1 = S.line({ name: "Vendor costs", file: "vendor.csv", rows: 1, when: "2026-12-01T10:00:00Z", pages: [] });
check(o1.meta === "vendor.csv \u00b7 1 row \u00b7 loaded 1 Dec 2026" && !o1.pages.length && o1.watch === "", "one row is said as one; nothing watched, nothing said", J(o1));
check(S.when("") === "" && S.when("nonsense") === "" && S.when(t) === "14 Dec 2026", "when loaded, in one fixed form");

// 4. a data source's own page (step DA3a): its address both ways, the one list of what a column is, the source as values
check(S.route("ab12cd34") === "data-ab12cd34" && S.route("k-budget") === "" && S.route("") === "" && S.route("<b>") === "", "a source of the reader's own has the address data-<id>; what is no source has none");
check(S.idOf("data-ab12cd34") === "ab12cd34" && S.idOf("#data-ab12cd34") === "ab12cd34" && S.idOf("page-ab12cd34") === "" && S.idOf("data-") === "" && S.idOf("data-constructor!") === "" && S.idOf("data-k-budget") === "", "an address names its source, and only such an address does");
check(J(S.KINDS.map((k) => k[0])) === J(["month", "dim", "sum", "avg", "off"]) && S.KINDS.every((k) => k[1] && Array.isArray(k[2]) && k[2].length), "what a column can be: one list, each kind its words and its icon");
const rowsK = [["2026-01", 0, 10, 0.5], ["2026-02", 1, null, 0.25], ["", 0, 7, 1]];
const kept1 = { rows: rowsK, cols: ["month", "region", "sales", "rate"], dims: { region: ["North", "South"] }, sums: ["sales", "rate"], avg: ["rate"], labels: { month: "Order date", region: "Region", sales: "Sales <b>", rate: "Rate" }, month: "month" };
const keptWas = J(kept1);
const r1 = S.record({ page: { id: "ab12cd34", title: "Sales orders", file: "sales-orders.xlsx", when: t }, data: kept1, pages: [{ key: "page-ab12cd34", name: "Sales orders" }, { key: "page-zz99zz99", name: "By region" }, { key: "page-ab12cd34", name: "Sales orders" }], far: 3 });
check(r1.id === "ab12cd34" && r1.name === "Sales orders" && r1.file === "sales-orders.xlsx" && !r1.typed && r1.rows === 3 && r1.route === "data-ab12cd34" && r1.when === "14 Dec 2026", "the source as values: its id, name, file, rows, when read and its address", J(r1));
check(r1.holds === "2 figures (1 averaged) · 1 grouping · by month", "DA3b3: what it holds, in the words the deleted window had: its figures (how many averaged), its groupings, by month or not", r1.holds);
check(r1.meta === "sales-orders.xlsx · 3 rows · 4 columns · loaded 14 Dec 2026", "its one line: the file, the rows, the columns, when loaded, in the words the Data Factory says them", r1.meta);
// when the newest file was loaded (step DA3c3): the kept record's own `source.loaded`; none, or no date, reads the entry's as before
{ const newer = Object.assign({}, kept1, { source: { file: "sales-orders.xlsx", rows: 3, loaded: "2026-12-19T09:00:00.000Z" } }), page = { id: "ab12cd34", title: "Sales orders", file: "sales-orders.xlsx", when: t };
  const a = S.record({ page: page, data: newer }), b = S.record({ page: page, data: Object.assign({}, kept1, { source: { file: "x", loaded: "soon" } }) }), c = S.record({ page: page, data: Object.assign({}, kept1, { source: { file: "x" } }) });
  check(a.when === "19 Dec 2026" && / · loaded 19 Dec 2026$/.test(a.meta) && b.when === "14 Dec 2026" && c.when === "14 Dec 2026" && / · loaded 14 Dec 2026$/.test(c.meta) && page.when === t,
    "the head's line says when the newest file was loaded where the kept record says so; a record kept before, or one that names no date, reads the day it was brought in", J([a.meta, b.when, c.meta])); }
check(J(r1.cols.map((c) => c.kind)) === J(["month", "dim", "sum", "avg"]) && r1.cols[2].label === "Sales b" && r1.cols[1].what === "Grouping" && r1.cols.every((c) => c.icon === S.KINDS.filter((k) => k[0] === c.kind)[0][2]), "each column with what it is, its words and icon from the one list; a name cleaned", J(r1.cols.map((c) => [c.kind, c.label])));
check(J(r1.used.map((u) => u.key)) === J(["page-ab12cd34", "page-zz99zz99"]) && r1.also === "3 charts on slides or other pages" && S.record({ page: { id: "ab12cd34", title: "x" }, data: kept1, far: 1 }).also === "a chart on a slide or another page", "where it is used: each dashboard once, the charts elsewhere in words");
check(J(kept1) === keptWas && S.record({ page: { id: "ab12cd34", title: "x" }, data: kept1 }).rows === 3, "nothing handed in is changed and no row is copied");
const r2 = S.record({ page: { id: "ty12pe34", title: "My figures", file: "Typed figures", when: t }, data: { rows: [[0, 1]], cols: ["a", "b"], dims: { a: ["x"] }, sums: ["b"], labels: {}, month: "", typed: true } });
{ const bare = { rows: [], cols: [], dims: {}, sums: [], labels: {}, month: "", typed: [[""], [""]] }, page = { id: "ne12pe34", title: "My figures", file: "Typed figures.csv", when: t, alone: true }, f = S.record({ page, data: bare, fresh: true });
  check(S.record({ page, data: bare }) === null && f && f.fresh === true && f.none === "Not saved yet." && f.cols.length === 0 && f.typed && r2.fresh === false, "a data source started empty has a record while it is not saved, and says so (step NE1); any other with no column has none"); }
check(r2.typed && r2.file === "" && r2.meta === "Typed or pasted figures · 1 row · 2 columns · loaded 14 Dec 2026" && r2.cols[0].label === "a" && r2.watch === "", "typed or pasted figures are a source too, and say so", r2.meta);
const r3 = S.record({ page: { id: "ab12cd34", title: "Sales orders", file: "s.csv" }, data: kept1, w: { on: true, folder: "Sales", auto: true, last: null } });
check(/^Watching Sales · Autopilot on/.test(r3.watch) && r3.watch === S.line({ name: "x", w: { on: true, folder: "Sales", auto: true, last: null } }).watch, "a folder it watches is said in U12's own line", r3.watch);
check(S.record({ page: { id: "ab12cd34", title: "x" }, data: { rows: [], cols: [] } }) === null && S.record({ page: { id: "<b>" }, data: kept1 }) === null && S.record(null) === null, "a dashboard with no column of its own, or no id, is no data source");

// 4b. the columns' acts on a data source's page (step DA3c1): the reader's own columns worked out by the one rule, and the links in words
const base = { title: "Orders", source: { file: "o.csv" }, rows: [["2026-01", 0, 10, 4], ["2026-02", 1, null, 2], ["2026-03", 2, 250, 0]], cols: ["month", "region", "sales", "units"], dims: { region: ["North", "South", "West"] },
  sums: ["sales", "units"], avg: ["units"], filters: ["region"], labels: { month: "Month", region: "Region", sales: "Sales", units: "Units" }, month: "month", links: [{ id: "l1", to: "zz99zz99", a: "region", b: "area" }, { id: "l2", to: "gone0000", a: "region", b: "area" }, { id: "l3", to: "zz99zz99", a: "sales", b: "area" }],
  calc: [{ id: "c1", name: "Zone", kind: "group", of: "region", map: { North: "Upper" }, rest: "Lower" }, { id: "c2", name: "Size", kind: "band", of: "sales", edges: [100] }, { id: "c3", name: "Per unit", kind: "calc", a: "sales", b: "units", op: "/" },
    { id: "c4", name: "Lost", kind: "group", of: "nowhere" }, { id: "c5", name: "Twice", kind: "calc", a: "sales", num: 2, op: "*" }, { id: "", name: "x", kind: "group", of: "region" }] };
const baseWas = J(base), dv = S.derive(base);
// (step RF2, points F317 and F319) a calculated column named as a rate is averaged by the reader's own rule, what it is made of asked first; any other adds up as before; a division by nothing has no value
{ const c2 = { TextDecoder, PORTAL: {} }; c2.window = c2; vm.createContext(c2); ["ingest-file-plain-values.js", "ingest.js", "sources-columns-changes-headings.js", "sources.js"].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), c2)); const D = c2.window.PORTAL.sources.derive;
  const src = () => ({ title: "T", cols: ["m0", "m1", "m2", "m3"], dims: {}, sums: ["m0", "m1", "m2", "m3"], avg: ["m1", "m3"], labels: { m0: "Sales", m1: "Price", m2: "Cost", m3: "Score" }, month: "", rows: [[10, 2, 4, 1], [null, 4, 1, 2], [6, 0, 0, 0], [0, 5, 5, 5], [-8, 4, 2, 0]] });
  const K = (name, op, b, a) => { const d = Object.assign(src(), { calc: [{ id: "c1", name, kind: "calc", a: a || "m0", op, b, num: 2 }] }), was = J(d), o = D(d); return (o.avg.includes("fc1") ? "avg" : o.sums.includes("fc1") ? "sum" : "none") + (J(d) === was ? "" : " changed"); };
  const got = [K("Margin %", "/", "m2"), K("Conversion rate", "/", ""), K("Worth", "*", "m1"), K("Price times Units", "*", "m0", "m1"), K("Price fois Units", "*", "m0", "m1"), K("Price por Units", "*", "m0", "m1"), K("Price times 1.2", "*", "", "m1"), K("Margin", "-", "m2"), K("Margin", "+", "m2"), K("Margin %", "-", "m2"), K("Margin in percent", "-", "m2"), K("Price minus Score", "-", "m3", "m1"), K("Margin", "/", "m2"), K("Left", "-", "m2"), K("Share %", "/", "m2"), K("Weight %", "/", ""), K("Growth %", "/", "")];
  check(J(got) === J(["avg", "avg", "sum", "sum", "sum", "sum", "avg", "sum", "sum", "avg", "avg", "avg", "avg", "sum", "avg", "avg", "avg"]), "RF2: a column of one's own named as a rate is averaged; a product of two, one amount less another (Margin: Sales less Cost) and any other name add up; the record handed in is not changed (F317)", J(got));
  // the same of a column of a formula (step OE1c): two figures and a sign as above, a larger one by the name a person gave it, never by one the app proposed; of a column of one's own it reads, what that one is
  const Q = (name, fm, more, is) => { const o = D(Object.assign(src(), { calc: [{ id: "c1", name, kind: "fm", fm, is: is || "sum" }].concat(more || []), made: { c1: [1, 2, 3, 4, 5], c2: [1, 1, 1, 1, 1] } })); return o.avg.includes("fc1") ? "avg" : o.sums.includes("fc1") ? "sum" : "dim"; }, RT = [{ id: "c2", name: "Rate", kind: "fm", fm: "={m0}/{m2}", is: "sum" }];
  const gf = [Q("Margin %", "={m0}/{m2}"), Q("Worth", "={m0}*{m1}"), Q("Price times Units", "={m1}*{m0}"), Q("Price fois Units", "={m1}*{m0}"), Q("Price times 1.2", "={m1}*1.2"), Q("Margin", "={m0}-{m2}"), Q("Margin %", "=({m0}-{m2})/{m0}"), Q("From Price and Units", "=ROUND({m1}*{m0},2)"), Q("D\u2019apr\u00e8s Price et Units", "=ROUND({m1}*{m0},2)"), Q("Running total of Price", "=SUM({m1^})"), Q("Share", "={m0}/SUM({m0:})", null, "avg"), Q("Price less Rate", "={m1}-{fc2}", RT), Q("Margin", "={m0}-{fc2}", RT), Q("Price band", '=IF({m1}>3,"High","Low")', null, "dim")];
  check(J(gf) === J(["avg", "sum", "sum", "sum", "avg", "sum", "avg", "sum", "sum", "sum", "avg", "avg", "avg", "dim"]), "OE1c: a column of a formula is averaged where one of two figures and a sign would be", J(gf));
  const five = (rows) => { const o = D({ title: "T", cols: ["m0", "m1"], dims: {}, sums: ["m0", "m1"], avg: [], labels: { m0: "Gain", m1: "Sales" }, month: "", rows, calc: [{ id: "c1", name: "Return %", kind: "calc", a: "m0", op: "/", b: "m1", num: null }] }); return (o.avg || []).join(); }, r5 = [1, 2, 3, 4, 5].map(() => [20, 100]);
  check(five(r5) === "fc1" && five(r5.concat([[20, 100]])) === "fc1" && five({ n: 5, parts: 1 }) === "fc1", "RF2: a calculated rate that comes to 100 % is a rate, with a row more and before its rows are read too", J([five(r5), five({ n: 5, parts: 1 })]));
  const by = D(Object.assign(src(), { calc: [{ id: "c1", name: "Ratio", kind: "calc", a: "m0", op: "/", b: "m1", num: null }] })).rows.map((r) => r[4]);
  check(J(by) === J([5, null, null, 0, -2]), "RF2: a column of one's own that divides by 0 has no value there, an empty cell none either; 0 divided by 5 stays 0 (F319)", J(by)); }
// (step R-Total-1, points F458 and F444, decision 10205) a figure of one's own is what a person chose for it: before the reader's rule, never instead of it where nobody chose
{ const c3 = { TextDecoder, PORTAL: {} }; c3.window = c3; vm.createContext(c3); ["ingest-file-plain-values.js", "ingest.js", "sources-columns-changes-headings.js", "sources.js"].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), c3)); const S3 = c3.window.PORTAL.sources;
  const src = (calc, tot, more) => Object.assign({ title: "T", cols: ["d0", "m0", "m1"], dims: { d0: ["N", "S"] }, sums: ["m0", "m1"], labels: { d0: "Region", m0: "Part", m1: "Half" }, month: "", rows: [[0, 100, 2], [0, 60, 2], [1, 40, 2]], calc, made: { c1: [50, 30, 20], c2: [5, 3, 2] } }, tot ? { look: { tot } } : {}, more);
  const is = (d) => { const o = S3.derive(d); return (o.sums.filter((k) => /^f/.test(k)).map((k) => k + ":" + ((o.avg || []).includes(k) ? "avg" : "sum")).join(" ")) + ((o.filed || {}).fc1 ? " %" : ""); };
  const fm = (is, name) => [{ id: "c1", name: name || "Share %", kind: "fm", fm: "={m0}/{m1}", is: is || "sum" }], old = [{ id: "c1", name: "Share %", kind: "calc", a: "m0", op: "/", b: "m1", num: null }], two = fm().concat([{ id: "c2", name: "Margin", kind: "fm", fm: "={m0}-{fc1}", is: "sum" }]);
  const got = [is(src(fm())), is(src(fm(), { fc1: "sum" })), is(src(fm(), { fc1: "avg" })), is(src(old)), is(src(old, { fc1: "sum" })), is(src(fm("sum", "Worth"))), is(src(fm("sum", "Worth"), { fc1: "avg" })), is(src(fm("avg", "Part of all"))), is(src(fm("avg", "Part of all"), { fc1: "sum" })), is(src(fm("dim"), { fc1: "avg" })), is(src(two)), is(src(two, { fc1: "sum" })), is(src(fm(), { fc1: "sum" }, { names: { m0: { from: "Part", to: "Sales" } } })), is(src(fm(), { fc1: "sum" }, { rows: { n: 3, parts: 1 } })), is(src(fm(), { fc1: "max" })), is(src(fm(), { fc1: ["sum"] })), is(src(fm(), { m0: "avg" }))];
  const ov = (S3.derive(src(fm("sum", "Worth"))).over || {}).fc1 || {};
  check(J(got) === J(["fc1:avg", "fc1:sum", "fc1:avg", "fc1:avg", "fc1:sum", "fc1:avg", "fc1:avg", "fc1:avg %", "fc1:sum %", "", "fc1:avg fc2:avg", "fc1:sum fc2:sum", "fc1:sum", "fc1:sum", "fc1:avg", "fc1:avg", "fc1:avg"]) && J([ov.a, ov.b]) === J(["m0", "m1"]), "R-Total-1: Share % is averaged by the rule and added up where a person says so, by a formula and by the older window; one written as a per cent stays one; words have no choice; one that reads it follows it; anything else kept there is no choice; Worth, one division nobody chose for, says its two sides (step R-Total-3)", J([got, ov]));
  const LC = S3.look.clean, l = LC({ tot: { fc1: "sum", fc2: "avg", fc9: "sum", m0: "avg", gc1: "sum", fc3: "toString", fc4: 1 } }, ["m0", "gc1", "fc1", "fc2", "fc3", "fc4"]); check(J(l) === J({ tot: { fc1: "sum", fc2: "avg" } }) && J(LC({ tot: { __proto__: null, constructor: "sum", fc1: "constructor" } })) === "{}" && J(LC({ tot: "sum" })) === "{}", "R-Total-1: what is kept is a value, cleaned with the look: added up or averaged, of a figure of one's own that is there", J(l));
  const rec = S3.record({ page: { id: "ab12cd34", title: "T", file: "t.csv" }, data: src(fm().concat([{ id: "c5", name: "Zone", kind: "group", of: "d0", map: { N: "Up" } }]), { fc1: "sum" }), at: () => null }), kd = (k) => { const c = S3.column(rec, k, {}); return c.kinds && c.kinds.map((x) => x.kind + (x.on ? "*" : "")).join(); };
  check(kd("fc1") === "sum*,avg,div" && kd("gc5") === null && kd("m0") === "month,dim,sum*,avg,off", "R-Total-1: the card of a figure of one's own offers the two kinds of a figure and, as a division, the third, a grouping of one's own none, a file's column all five", J([kd("fc1"), kd("gc5"), kd("m0")])); }
// (step R-Total-2, point F459, decision 10235) a column made a per cent by an act on its whole form is averaged: the look notes the act (`per`), the record's `avg` says it to whoever asks, and it is written nowhere else.
// Every order of four acts is counted through by tools/check-totalacts.mjs; here the rule alone, a value at a time
{ const c4 = { TextDecoder, PORTAL: {} }; c4.window = c4; vm.createContext(c4); ["ingest-file-plain-values.js", "ingest.js", "sources-columns-changes-headings.js", "sources.js"].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), c4)); const S4 = c4.window.PORTAL.sources, I4 = c4.window.PORTAL.ingest.page, PC = { nf: { k: "pct", d: 0 } };
  const rec = (look, more) => Object.assign({ cols: ["d0", "m0", "m1", "m2"], dims: { d0: ["N"] }, sums: ["m0", "m1", "m2"], labels: { d0: "Region", m0: "Growth", m1: "Price", m2: "Units" }, avg: ["m1"], look, rows: [[0, 0.1, 2, 3]] }, more), said = (d) => [(d.avg || []).slice().sort().join(), J(d.kinds || 0), J((d.look || {}).per || 0)].join(" ").replace(/"/g, ""), go = (d, look, same) => S4.perLaid(d, look, same) + " " + said(d);
  const got = [go(rec({}), { per: { m0: 1 }, wear: { m0: PC } }, true), go(rec({ per: { m0: 1 } }, { avg: ["m0", "m1"] }), {}, true), go(rec({ per: { m0: 1 } }, { avg: ["m0", "m1"] }), { per: { m0: 1 } }, true), go(rec({}), { wear: { m0: PC } }, true), go(rec({}), { per: { m1: 1, d0: 1, m9: 1 } }, true), go(rec({}, { kinds: { Growth: "sum" } }), { per: { m0: 1 } }, true), go(rec({ per: { m0: 2 } }, { kinds: { Growth: "sum" } }), { per: { m0: 1 } }, true), go(rec({}, { kinds: { Growth: "sum" } }), { per: { m0: 3 } }, true), go(rec({}), { per: { m0: 2 } }), go(rec({}), { per: { fc1: 1 } }, true), go(rec({}), { per: { fc1: 1 }, tot: { fc1: "sum" } }, true)];
  check(J(got) === J(["true m0,m1 0 {m0:1}", "true m1 0 0", "false m0,m1 0 {m0:1}", "false m1 0 0", "false m1 0 0", "false m1 {Growth:sum} 0", "true m0,m1 {Growth:sum} {m0:3}", "false m1 {Growth:sum} 0", "false m1 0 0", "true m1 0 {fc1:1}", "false m1 0 0"]), "R-Total-2: the act laid on and taken off; a per cent kept before it, a column averaged by itself and one that is no figure need none; a kind chosen by hand stands over it, what Add wrote down does not", J(got));
  const hand = [rec({}, { kinds: { Growth: "avg" } }), rec({ per: { m0: 2 } }, { kinds: { Growth: "sum" } }), rec({ per: { m0: 1 } }), rec({}, { kinds: { Growth: "sum" } }), rec({}, { kinds: { Units: "avg" } })].map((d) => S4.handKind(d, "m0")); check(J(hand) === J([true, false, false, true, false]), "R-Total-2: whose a kind is: a person's, Add's, the act's", J(hand));
  const b0 = rec({ per: { m0: 1 } }, { avg: ["m0", "m1"] }), b1 = I4.bare(b0), b2 = rec({}); check(J(b1.avg) === J(["m1"]) && J(b0.avg) === J(["m0", "m1"]) && I4.bare(b2) === b2 && J(I4.noted(b1).avg) === J(["m0", "m1"]), "R-Total-2: every reading is made on the record without the act, which is laid on again; one with no act is the very record", J([b0.avg, b1.avg]));
  const k1 = I4.rekind(rec({ per: { m0: 1 } }, { avg: ["m0", "m1"] }), { m0: "sum" }), k2 = I4.rekind(k1, { m0: "avg" }), k3 = I4.rekind(rec({ per: { m0: 1 } }, { avg: ["m0", "m1"] }), { m2: "avg" }); check(J([k1, k2, k3].map(said)) === J(["m1 {Growth:sum} 0", "m0,m1 {Growth:avg} 0", "m0,m1,m2 {Units:avg} {m0:1}"]), "R-Total-2: a kind chosen by hand is the person's from then on and ends the act; another column's leaves it", J([k1, k2, k3].map(said)));
  const LC = S4.look.clean, l = LC({ per: { m0: 1, m9: 1, m1: true, m2: "1", d0: 5 } }, ["d0", "m0", "m1", "m2"]), fw = S4.look.follow({ per: { m0: 1 } }, { m0: "m5" }); check(J(l) === J({ per: { m0: 1 } }) && J(fw) === J({ per: { m5: 1 } }) && J(LC({ per: "m0" })) === "{}", "R-Total-2: the note is a value of the look, cleaned with it, and follows its column to a new key", J([l, fw]));
  const own = (look) => { const o = S4.derive(rec(look, { avg: undefined, calc: [{ id: "c1", name: "Twice", kind: "calc", a: "m0", op: "*", num: 2 }] })); return (o.avg || []).join(); };
  check(J([own({}), own({ per: { fc1: 1 } }), own({ per: { fc1: 1 }, tot: { fc1: "sum" } })]) === J(["", "fc1", ""]), "R-Total-2: a calculated column the same, by the one question whether it is averaged", J([own({}), own({ per: { fc1: 1 } })])); }
// what the act set never outlives it: through a Save, a newer file, a heading typed anew (its column has another key then) and a file without the column, by the two doors a source's rows come in by; the per cent taken off, nothing of it is left
{ const c5 = { TextDecoder, TextEncoder, URL, setTimeout, clearTimeout, PORTAL: { SIGNS: JSON.parse(/PORTAL\.SIGNS = (\{[^;]*\});/.exec(fs.readFileSync(path.join(ROOT, "templates", "shell.html"), "utf8"))[1]) } }; c5.window = c5; vm.createContext(c5);
  ["exact.js", "exact.for-ground-counting.js", "names-value-named-ordered.js", "names.js", "filters-filter-said-words.js", "filters.js", "profile-findings-facts-said.js", "profile.js", "ingest-file-plain-values.js", "ingest.js", "sources-columns-changes-headings.js", "sources.js", "cells-table-rules.js", "formula.js"].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), c5)); const I5 = c5.PORTAL.ingest, S5 = c5.PORTAL.sources;
  const bytes = (l) => new TextEncoder().encode(l.join("\n") + "\n"), keyOf = (d, n) => d.cols.find((k) => d.labels[k] === n), per = (d, look, names) => { const l = Object.assign({}, look); delete l.per; if (names.length) l.per = Object.fromEntries(names.map((n) => [keyOf(d, n), 1])); return S5.look.clean(l, d.cols); };
  const says5 = (d) => d.cols.slice(1).map((k) => d.labels[k] + " " + (!d.sums.includes(k) ? "dim" : (d.avg || []).includes(k) ? "avg" : "sum")).join(", ") + (d.kinds ? ", kept " + Object.keys(d.kinds).map((k) => k + " " + d.kinds[k]).join(" ") : "");
  const DO = { look: async (d, names) => { const n = Object.assign({}, d); S5.perLaid(n, per(n, d.look, names), true); return n; },
    save: async (d, l, moved, names) => { const old = Object.assign({}, d, { moved: Object.fromEntries(Object.keys(moved || {}).map((n) => [keyOf(d, n), moved[n]])) }), n = (await I5.retyped("v.csv", bytes(l), Object.assign({ old }, d.kinds ? { kinds: d.kinds } : null))).data;
      S5.perLaid(n, per(n, d.look, names || Object.keys((d.look || {}).per || {}).filter((k) => d.cols.includes(k)).map((k) => old.moved[k] || d.labels[k]))); return n; },
    newer: async (d, l) => I5.page.align(d, (await I5.any("v.csv", bytes(l), Object.assign({ figs: Object.fromEntries(d.sums.map((k) => [d.labels[k].toLowerCase(), (I5.page.bare(d).avg || []).includes(k) ? "avg" : "sum"])), names: S5.names(d), bides: I5.page.bides(d) }, d.kinds ? { kinds: d.kinds } : null))).data).data };
  const T5 = (n, g) => ["Shop," + n + ",Units"].concat(["North", "South", "East"].map((t, i) => t + "," + g[i] + "," + (i + 3))), G = [0.1, 0.2, 0.4], H = [0.3, 0.2, 0.6], ON = ["look", ["Growth"]], OFF = ["look", []], AWAY = ["newer", ["Shop,Units", "North,1", "South,2", "East,4"]], P5 = { Growth: "Pace" };
  const CASES = [["a Save, a newer file, then taken off", [ON, ["save", T5("Growth", G)], ["newer", T5("Growth", H)]], "Growth avg, Units sum", [OFF, ["newer", T5("Growth", G)]], "Growth sum, Units sum"],
    ["its heading typed anew, then taken off; a file with the old heading", [ON, ["save", T5("Pace", G), P5], ["newer", T5("Pace", H)]], "Pace avg, Units sum", [OFF, ["save", T5("Pace", G)], ["newer", T5("Growth", H)]], "Growth sum, Units sum"],
    ["typed anew twice", [ON, ["save", T5("Pace", G), P5], ["save", T5("Speed", G), { Pace: "Speed" }]], "Speed avg, Units sum", [OFF], "Speed sum, Units sum"],
    ["typed anew and taken off in one Save", [ON], "Growth avg, Units sum", [["save", T5("Pace", G), P5, []]], "Pace sum, Units sum"],
    ["away from one file and back in the next", [ON, AWAY, ["newer", T5("Growth", H)]], "Growth avg, Units sum", [OFF], "Growth sum, Units sum"],
    ["a look kept while the column is away: its per cent went, so its kind did", [ON, AWAY, OFF], "Units sum", [["newer", T5("Growth", H)]], "Growth sum, Units sum"]];
  for (const [name, a, wantA, b, wantB] of CASES) { let d = (await I5.any("v.csv", bytes(T5("Growth", G)))).data; const run = async (l) => { for (const [how, ...x] of l) d = await DO[how](d, ...x); return says5(d); }, got = [await run(a), await run(b)]; check(got[0] === wantA && got[1] === wantB, "R-Total-2: " + name, J(got)); } }
check(S.derive(kept1) === kept1 && S.derive({ cols: ["a"], calc: [] }).cols.length === 1, "a table with no column of the reader's own comes back as it is");
check(J(dv.cols) === J(["month", "region", "sales", "units", "gc1", "gc2", "fc3", "fc5"]) && J(dv.own) === J({ gc1: "c1", gc2: "c2", fc3: "c3", fc5: "c5" }) && dv.labels.gc1 === "Zone" && dv.labels.fc3 === "Per unit", "each column of the reader's own stands after the file's under its name; one whose base is gone is not made", J(dv.cols));
check(J(dv.dims.gc1) === J(["Upper", "Lower"]) && J(dv.rows.map((r) => r[4])) === J([0, 1, 1]), "a group: values put together under one name, the rest under theirs");
check(J(dv.dims.gc2) === J(["Below 100", "100 and above", "Not given"]) && J(dv.rows.map((r) => r[5])) === J([0, 2, 1]), "bands: a figure in its band, a cell with none in no band (F350)");
check(J(dv.rows.map((r) => r[6])) === J([2.5, null, null]) && J(dv.rows.map((r) => r[7])) === J([20, null, 500]) && dv.sums.indexOf("fc3") >= 0 && dv.sums.indexOf("fc5") >= 0, "a formula row by row: an empty cell gives no value, a division by nothing none; it adds up", J(dv.rows));
check(J(dv.filters) === J(["region", "gc1", "gc2"]) && J(dv.avg) === J(["units"]) && dv.month === "month" && dv.links === base.links && J(base) === baseWas, "the filters and the averaged figures are carried, a grouping of one's own starts as a filter, and the table handed in is not changed");
const other = { title: "Areas <b>", dims: { area: ["North"] } }, at = (id) => (id === "zz99zz99" ? other : null);
check(J(S.links(base, at)) === J([{ id: "l1", text: "Region \u2192 Areas b" }]) && J(S.links(base)) === "[]" && J(S.links(null, at)) === "[]", "a link in words: its column, an arrow, the other's title; one whose other source or column is gone is not said", J(S.links(base, at)));
const r4 = S.record({ page: { id: "ab12cd34", title: "Orders", file: "o.csv" }, data: base, at: at });
check(J(r4.cols.map((c) => c.key + ":" + c.kind + ":" + (c.own || ""))) === J(["month:month:", "region:dim:", "sales:sum:", "units:avg:", "gc1:dim:c1", "gc2:dim:c2", "fc3:sum:c3", "fc5:sum:c5"]), "the record reads the derived table: a column of the reader's own is in its columns, by its id", J(r4.cols.map((c) => c.key)));
check(r4.cols[4].what === "Grouping, a column of your own" && r4.cols[6].what === "Figure, added up, a column of your own" && r4.cols[1].what === "Grouping" && r4.cols[4].label === "Zone" && /8 columns/.test(r4.meta), "its head says it is a column of the reader's own; the file's columns say what they said");
check(J(r4.links) === J([{ id: "l1", text: "Region \u2192 Areas b" }]) && J(r1.links) === "[]" && J(base) === baseWas, "the record's links are values, none where there is none");

// 4d. a dashboard only reads (step DA3g): a drawn dashboard's own columns and links become its source's, by one rule
{ const src0 = { title: "Orders", source: { file: "o.csv" }, rows: [["2026-01", 0, 10, 4], ["2026-02", 1, 30, 2], ["2026-03", 2, 250, 5]], cols: ["month", "region", "sales", "units"], dims: { region: ["North", "South", "West"] }, sums: ["sales", "units"],
    labels: { month: "Month", region: "Region", sales: "Sales", units: "Units" }, month: "month", calcN: 2, links: [{ id: "l1", to: "zz99zz99", a: "region", b: "area" }],
    calc: [{ id: "c1", name: "Zone", kind: "group", of: "region", map: { North: "Upper" }, rest: "Lower" }, { id: "c2", name: "Twice", kind: "calc", a: "sales", num: 2, op: "*" }] };
  const drawn = { of: "ab12cd34", title: "Orders with Areas", source: { file: "", rows: 0 }, calcN: 3, filters: ["region", "gc1"], tpl: { from: "t1", tiles: [{ m: "fc3", dims: ["gc1"], f: { gc1: ["East"] } }, { m: "jl1_rent" }, { m: "jl9_rent" }] }, charts: [{ m: "fc2", by: "gc1" }],
    calc: [{ id: "c1", name: "Zone", kind: "group", of: "region", map: { West: "East" }, rest: "Rest" }, { id: "c2", name: "Twice", kind: "calc", a: "sales", num: 2, op: "*" }, { id: "c3", name: "Per unit", kind: "calc", a: "sales", b: "units", op: "/" }],
    links: [{ id: "l1", to: "yy88yy88", a: "region", b: "zone" }, { id: "l9", to: "zz99zz99", a: "region", b: "area" }, { id: "l5", to: "yy88yy88", a: "month", b: "m" }] };
  const srcWas = J(src0), drawnWas = J(drawn), A = S.adopt(src0, drawn), col = (d, k) => { const v = S.derive(d), i = v.cols.indexOf(k); return i < 0 ? null : v.rows.map((r) => (v.dims[k] ? v.dims[k][r[i]] : r[i])); };
  check(A.moved && J(A.base.calc.map((c) => c.id + ":" + c.name)) === J(["c1:Zone", "c2:Twice", "c4:Zone (Orders with Areas)", "c3:Per unit"]) && A.base.calcN === 4,
    "adopt: a column of the same name and definition is one column; another definition under a name already there keeps both, the adopted one named with the dashboard's title, under a new id; an id that is free stays", J(A.base.calc.map((c) => c.id + ":" + c.name)));
  check(J(A.base.links.map((l) => l.id + ">" + l.to)) === J(["l1>zz99zz99", "l1b>yy88yy88", "l5>yy88yy88"]), "adopt: a link the source has already is one link; another under an id already there takes a new id; a free id stays", J(A.base.links));
  check(J(A.keys) === J({ gc1: "gc4", jl1_: "jl1b_", jl9_: "jl1_" }) && !("calc" in A.own) && !("calcN" in A.own) && !("links" in A.own) && A.own.of === "ab12cd34" && A.own.title === "Orders with Areas",
    "adopt: the dashboard keeps its name and what it draws from, no column and no link; the keys that changed are named", J([A.keys, Object.keys(A.own)]));
  check(J(A.own.filters) === J(["region", "gc4"]) && J(A.own.tpl) === J({ from: "t1", tiles: [{ m: "fc3", dims: ["gc4"], f: { gc4: ["East"] } }, { m: "jl1b_rent" }, { m: "jl1_rent" }] }) && J(A.own.charts) === J([{ m: "fc2", by: "gc4" }]),
    "adopt: where an id changed, the dashboard's filters, template and charts are brought along in one pass (two keys that trade places stay apart)", J([A.own.filters, A.own.tpl, A.own.charts]));
  const before = Object.assign({}, src0, { calc: drawn.calc, links: drawn.links });
  check(J(col(before, "gc1")) === J(col(A.base, "gc4")) && J(col(before, "fc3")) === J(col(A.base, "fc3")) && J(col(before, "fc2")) === J(col(A.base, "fc2")) && J(col(A.base, "gc1")) === J(col(src0, "gc1")) && J(col(A.base, "gc4")) === J(["Rest", "Rest", "East"]),
    "adopt: a tile reads the same figure before and after, under the key it is brought to; the source's own column reads as it did", J([col(before, "gc1"), col(A.base, "gc4"), col(A.base, "fc3")]));
  check(J(src0) === srcWas && J(drawn) === drawnWas, "adopt: nothing handed in is changed");
  const B = S.adopt(A.base, A.own), C = S.adopt(A.base, drawn);
  check(!B.moved && B.base === A.base && B.own === A.own && J(B.keys) === "{}" && J(C.base) === J(A.base) && J(C.keys) === J(A.keys), "adopt: a second run changes nothing; the same dashboard read again in its older shape gives the same source and the same keys");
  const D = S.adopt({ title: "Plain", cols: ["a"], rows: [] }, { of: "ab12cd34", title: "Two", links: [{ id: "l7", to: "zz99zz99", a: "a", b: "b" }] }), E = S.adopt({ title: "Plain", cols: ["a"] }, { of: "ab12cd34", title: "Two", calc: [], links: [] });
  check(J(D.base.links) === J([{ id: "l7", to: "zz99zz99", a: "a", b: "b" }]) && !("calc" in D.base) && !("calcN" in D.base) && J(D.keys) === "{}" && E.moved && J(E.base) === J({ title: "Plain", cols: ["a"] }) && J(Object.keys(E.own)) === J(["of", "title"]) && !S.adopt(null, null).moved,
    "adopt: a link alone is adopted as it is; empty lists are only taken off the dashboard; nothing given, nothing moved", J([D.base, E.base, E.own]));
  const v = { a: ["gc1", "x"], gc1: { m: "jl1_rent", n: 3, z: null } };
  check(J(S.rekey(v, { gc1: "gc4", jl1_: "jl2_" })) === J({ a: ["gc4", "x"], gc4: { m: "jl2_rent", n: 3, z: null } }) && S.rekey(v, {}) === v && J(v) === J({ a: ["gc1", "x"], gc1: { m: "jl1_rent", n: 3, z: null } }), "rekey: a text and a part's name that is one of the keys are replaced, a link's measures by their start; with no key the value comes back as it is"); }

// 4c. the Data Factory on the home (step DA3b1): the home's tiles, a tile's three dots and the search, as values
const recA = Object.assign({}, r4, { drawn: 2 }), recB = Object.assign({}, r1, { older: true, id: "zz99zz99", route: "data-zz99zz99" }), recWas = J([recA, recB]);
const g2 = S.tiles([recA, recB, null, { id: "<b>", route: "home" }], { days: 90, max: 50 });
check(J(g2.map((g) => g.id + ":" + g.name + ":" + g.tiles.length)) === J(["mine:Your figures:1", "older:Older sources:1"]) && g2[0].line === "1 source, kept in this browser only" && g2[1].line === "Not used for 90 days: kept whole and not counted among the 50. Nothing is removed unless you remove it.",
  "the home's tiles stand in two groups in order, Your figures (with how many it holds, the line the deleted window had: step DA3b3) then Older sources with its line of what older means; what is no source is left out", J(g2.map((g) => [g.id, g.line])));
const tA = g2[0].tiles[0], tB = g2[1].tiles[0];
check(J(Object.keys(tA)) === J(["id", "name", "meta", "watch", "health", "found", "route", "older", "file", "drawn", "alone"]) && tA.alone === false && tA.health === "" && tA.found === false && tA.id === "ab12cd34" && tA.name === "Orders" && tA.meta === r4.meta && tA.watch === r4.watch && tA.route === "data-ab12cd34" && tA.older === false && tA.file === "o.csv" && tA.drawn === 2 && tB.older === true && tB.meta === r1.meta,
  "a tile is the record's own name, line, watch and address, never a second wording", J(tA));
check(J(S.tiles([recA], {}).map((g) => g.id)) === J(["mine"]) && J(S.tiles([recB]).map((g) => g.id + g.line)) === J(["older"]) && J(S.tiles([])) === "[]" && J(S.tiles(null)) === "[]" && J([recA, recB]) === recWas, "a group with no tile is left out, no source gives no group, and the records handed in are not changed");
check(J(S.menu(tA, true).map((m) => m.id)) === J(["open", "copy", "versions", "remove"]) && J(S.menu(tB, true).map((m) => m.id)) === J(["open", "copy", "versions", "back", "remove"]) && J(S.menu(tB, false).map((m) => m.id)) === J(["open"]) && J(S.menu(tA, true).map((m) => m.name)) === J(["Open", "Copy\u2026", "Earlier versions", "Remove"]) && S.menu(tB, true)[3].name === "Bring back",
  "a tile's three dots: Open, Copy… (step DA4i), Earlier versions (step VS1), Remove, and Bring back on an older source; a reader who may not change data has Open alone");
const rmA = S.menu(tA, true)[3], rmB = S.menu(tB, true)[4], rm0 = S.menu(Object.assign({}, tA, { drawn: 0 }), true)[3];
check(!rmA.sure && rmA.title === "Moves the source and the 2 dashboards drawn from it to Recently deleted, for 30 days" && rm0.title === "Moves the source to Recently deleted, for 30 days" && rmB.title === "Moves the source and its dashboard to Recently deleted, for 30 days",
  "Remove says what goes with it and where to: Recently deleted, for as long as it waits there (step VS1)", J([rmA, rmB, rm0]));
check(S.menu(Object.assign({}, tA, { drawn: 1 }), true)[3].title === "Moves the source and the dashboard drawn from it to Recently deleted, for 30 days", "DA3d3: one dashboard drawn from a source is said as one (a source and the dashboard made from it is the common case)");
const all2 = g2[0].tiles.concat(g2[1].tiles);
check(S.find(all2, "").length === 2 && S.find(all2, "  ").length === 2 && J(S.find(all2, "ORD").map((t) => t.id)) === J(["ab12cd34", "zz99zz99"]) && J(S.find(all2, "XLSX sales").map((t) => t.id)) === J(["zz99zz99"]) && J(S.find(all2, "o.csv orders").map((t) => t.id)) === J(["ab12cd34"]) && S.find(all2, "orders nothing").length === 0 && S.find(null, "x").length === 0,
  "the search: every word in the name or the file, whatever its case; an empty search shows all");

check(J(S.tiles([], {})) === "[]" && J(S.tiles([recB], {}).map((g) => g.id)) === J(["older"]) && J(S.tiles([recA], { built: [{ id: "budget", name: "Budget" }] }).map((g) => g.id)) === J(["mine"]),
  "a group with no tile is not given: Your figures stands in the list only with a source of the reader's own (step HO1); no third group (step BU1)");

// 4f. link by header; rename a column (step DA3h): the header as it is compared, the name as it is kept, what can be linked from the
// headers and kinds alone (the test hands sources without rows), a rename as values, and the speed
{
  const H = S.header, NB = "\u00a0", ZW = "\u200b";
  check(H(" Dealer ID") === "dealerid" && H("Dealer ID ") === "dealerid" && H("Dealer  ID") === "dealerid" && H("Dealer" + NB + "ID") === "dealerid" && H(ZW + "Dealer ID\ufeff") === "dealerid" && H("DEALER id") === "dealerid" && H("dealer_id") === "dealerid" && H("Dealer-Id") === "dealerid" && H("Dealer.ID") === "dealerid" && H("Dealer (ID):") === "dealerid",
    "header: a space in front, behind, two inside, a no-break space, one that cannot be seen, capitals, an underscore, a hyphen, a full stop and other punctuation do not count");
  check(H("Region 2") === "region2" && H("Region 2") !== H("Region 3") && H("Région") === "région" && H("Région") !== H("Region") && H("Re\u0301gion") === H("Région") && H("Dealer") !== H("Dealers") && H(null) === "" && H(" _-. ") === "",
    "header: letters and digits count, accents are kept as written (however they are stored); nothing given is no header");
  check(S.tidy("  Dealer   ID ") === "Dealer ID" && S.tidy(NB + "Dealer" + NB + NB + "ID" + ZW) === "Dealer ID" && S.tidy("\tDealer\nID") === "Dealer ID" && S.tidy("dealer_id") === "dealer_id" && S.tidy(null) === "" && S.tidy("   ") === "" && S.tidy("x".repeat(80)).length === 60 && S.tidy("<b>") === "b",
    "tidy: spaces in front and behind go, several become one, what cannot be seen goes, the writing stays, 60 characters at most, never markup");
  const c = (key, label, kind) => ({ key, label, kind: kind || "dim" }), src = (id, title, cols) => ({ id, title, cols });
  const mine = src("aa11aa11", "Workshops", [c("month", "Month", "month"), c("d0", " Dealer ID"), c("d1", "Workshops"), c("d2", "Region"), c("d3", "Delaer name"), c("d4", "Country code"), c("m0", "Hours", "sum"), c("m1", "Stock no", "sum")]);
  const sales = src("bb22bb22", "Sales", [c("month", "Month", "month"), c("d0", "Region"), c("d1", "dealer_id"), c("d5", "Workshop"), c("m0", "Hours", "sum"), c("m1", "Amount", "sum")]);
  const stock = src("cc33cc33", "Stock", [c("d0", "Warehouse"), c("m0", "Dealer-Id", "sum"), c("d1", "Stock No.")]);
  const budget = src("dd44dd44", "Budget plan", [c("d0", "Cost centre"), c("m0", "Budget", "avg"), c("month", "Month", "month")]);
  const names2 = src("ee55ee55", "Names", [c("d0", "Dealer name"), c("d1", "Country")]);
  const all = [sales, stock, budget, names2, mine, null], was = J([mine, all]), L = S.linkable(mine, all);
  check(J(L.offers) === J([{ id: "bb22bb22", title: "Sales", on: [{ a: "d0", b: "d1", label: "Dealer ID", as: ["Dealer ID", "dealer_id"] }, { a: "d2", b: "d0", label: "Region", as: ["Region", "Region"] }] }]),
    "linkable: only a source with a grouping under the same header is offered, its headers in this source's column order, each with how it is written on both sides; a month and a figure both have are no link", J(L.offers));
  check(J(Object.keys(L)) === J(["offers"]) && !("out" in L) && !("near" in L) && !("kind" in L), "linkable (step DA4j): it answers what can be joined alone; the sources left out, the headers nearly the same and a figure on one side are no longer told", J(Object.keys(L)));
  check(J([mine, all]) === was && J(S.linkable(null, null)) === J({ offers: [] }) && J(S.linkable(mine, [src("ff66ff66", "Empty", [])])) === J({ offers: [] }), "linkable: nothing handed in is changed; nothing given, nothing offered; a source with no column is not offered");
  // a rename as values: kept with the record, applied in one place, the key and the file's header untouched
  const d = { title: "Workshops", source: { file: "w.csv" }, cols: ["month", "d0", "d1", "m0"], dims: { d0: ["North"], d1: ["W1", "W2"] }, sums: ["m0"], labels: { month: "Month", d0: "Region", d1: "Workshop", m0: "Hours" }, month: "month", rows: [["2026-01", 0, 0, 3], ["2026-01", 0, 1, 4]],
    names: { d1: { from: " Workshop ", to: "  Dealer   ID " }, d9: { from: "Gone", to: "Kept" }, "<b>": { from: "x", to: "y" }, m0: { from: "Hours", to: "" }, d0: null } }, dWas = J(d);
  check(J(S.names(d)) === J({ d1: { from: "Workshop", to: "Dealer ID" }, d9: { from: "Gone", to: "Kept" } }) && J(S.names({})) === "{}" && J(S.names({ names: "x" })) === "{}", "names: the kept renames, cleaned: a column's key, both names tidied and given; anything else is dropped", J(S.names(d)));
  const R = S.renamed(d);
  check(R !== d && R.labels.d1 === "Dealer ID" && R.labels.d0 === "Region" && R.rows === d.rows && R.dims === d.dims && J(d) === dWas && S.renamed({ labels: { a: "A" } }).labels.a === "A" && S.renamed(null) === null && (() => { const x = { labels: { a: "A" }, names: {} }; return S.renamed(x) === x; })(),
    "renamed: the record with its renames written into its labels, a copy that shares the rows; the record itself is not changed, and one with no rename comes back as it is");
  check(S.renamed({ cols: ["d1"], labels: { d1: "City" }, names: { d1: { from: "Workshop", to: "Dealer" } } }).labels.d1 === "City" && S.renamed({ cols: ["d1"], labels: { d1: " workshop" }, names: { d1: { from: "Workshop", to: "Dealer" } } }).labels.d1 === "Dealer" && S.renamed({ cols: ["d0"], labels: { d1: "Workshop" }, names: { d1: { from: "Workshop", to: "Dealer" } } }).labels.d1 === "Workshop",
    "renamed: a rename holds while its column carries the header it was given for; another column that came to stand under its key, or a column no longer in the table, is not renamed");
  check(S.derive(d).labels.d1 === "Dealer ID" && S.derive(Object.assign({}, d, { calc: [{ id: "c1", name: "Twice", kind: "calc", a: "m0", op: "*", b: "", num: 2 }] })).labels.d1 === "Dealer ID" && J(S.heads("aa11aa11", "Workshops", d).cols) === J([{ key: "month", label: "Month", kind: "month" }, { key: "d0", label: "Region", kind: "dim" }, { key: "d1", label: "Dealer ID", kind: "dim" }, { key: "m0", label: "Hours", kind: "sum" }]),
    "the one place a rename is applied: derive (with and without a column of the reader's own) and the heads linkable takes show the name", J(S.heads("aa11aa11", "Workshops", d).cols));
  const rr = S.record({ page: { id: "aa11aa11", title: "Workshops", file: "w.csv", when: "2026-12-01T10:00:00Z" }, data: d }), cc = rr.cols.filter((x) => x.key === "d1")[0];
  check(cc.label === "Dealer ID" && cc.was === "Workshop" && !("was" in rr.cols[1]) && J(rr.renamed) === J([{ key: "d1", from: "Workshop", to: "Dealer ID", waits: false }, { key: "d9", from: "Gone", to: "Kept", waits: true }]) && J(S.record({ page: { id: "aa11aa11", title: "W", file: "w.csv" }, data: Object.assign({}, d, { names: undefined }) }).renamed) === "[]",
    "record: a renamed column says its name and what the file calls it; the renames are listed, one that waits for its header marked", J([cc, rr.renamed]));
  // the speed: 200 sources of 200 columns each, by their names alone
  const big = (n) => src("s" + n, "Source " + n, Array.from({ length: 200 }, (_, i) => c("d" + i, i < 3 ? "Shared key " + i : "Column " + i + " of source " + n, i % 5 === 4 ? "sum" : "dim")));
  let named = 0; const heard = (s) => { s.cols.forEach((x) => { const l = x.label; Object.defineProperty(x, "label", { get: () => { named++; return l; }, enumerable: true }); }); return s; };
  const me2 = heard(big(0)), many = Array.from({ length: 200 }, (_, i) => heard(big(i + 1))), LB = S.linkable(me2, many);
  check(LB.offers.length === 200 && LB.offers[0].on.length === 3 && named <= 2 * 201 * 200, "volume: 200 sources of 200 columns each are answered by reading each column's name twice at most, never once for every pair of columns (names only, no row)", named + " names read");
}

// 4h. Download a data source (step DA4g1): both files' cells, values in, values out
{
  const d = { title: "Repairs", cols: ["month", "d0", "m0", "m1", "d1"], dims: { d0: ["North", "South"], d1: ["Workshop A", "Workshop B"] }, sums: ["m0", "m1"], avg: ["m1"], month: "month",
    labels: { month: "Period", d0: "Region", m0: "Cost", m1: "Score", d1: "Workshop" }, names: { d1: { from: "Workshop", to: "Dealer" } },
    calc: [{ id: "a1", kind: "calc", name: "Cost twice", a: "m0", op: "*", num: 2 }], links: [{ id: "l1", to: "x", a: "d0", b: "d0" }],
    rows: [["2026-01", 0, 10.5, 3, 0], ["2026-02", 1, 20, 4.25, 1], ["2026-03", 0, null, 5, 1], ["2026-04", 1, 7, 2, 0]] };
  const was = J(d), v = S.sheet(d, {});
  check(J(v.head) === J(["Period", "Region", "Cost", "Score", "Dealer", "Cost twice"]) && J(v.rows[0]) === J(["2026-01", "North", 10.5, 3, "Workshop A", 21]) && v.rows[2][2] === "" && v.rows[2][5] === "" && J(v.said) === J({ rows: 4, all: 4, cols: 6 }),
    "DA4g1: with its values: the page's table, a renamed column by its name, a column of the reader's own after the file's, a month as kept, a grouping by its name, a figure (also averaged) a number, an empty cell empty", J(v));
  const n = S.sheet(d, { rows: [3, 1] });
  check(n.rows.length === 2 && n.rows[0][0] === "2026-04" && n.rows[1][1] === "South" && J(n.said) === J({ rows: 2, all: 4, cols: 6 }), "DA4g1: rows narrowed: only those, in the page's order, and the count of all said", J(n.said));
  const t = S.sheet(d, { template: true, rows: [3] });
  check(J(t.head) === J(["Period", "Region", "Cost", "Score", "Workshop"]) && t.rows.length === 3 && J(t.rows[0]) === J(["2026-01", "North", 10.5, 3, "Workshop A"]) && t.rows[2][0] === "2026-03" && t.said.rows === 3,
    "DA4g1: as a template: the file's own columns under the file's own names (never the rename), no column of the reader's own, the first three rows whatever the page shows", J(t));
  const few = S.sheet(Object.assign({}, d, { rows: d.rows.slice(0, 2) }), { template: true });
  check(few.rows.length === 2 && S.sheet(Object.assign({}, d, { rows: [] }), { template: true }).rows.length === 0, "DA4g1: a source with fewer than three rows gives the rows it has");
  const sl = S.sheet(d, { from: 1, to: 3 }), col = S.sheet(d, { at: (c) => [0, 1, 2, 3].map((i) => (c === 1 ? 1 : d.rows[i][c])) });
  check(sl.rows.length === 2 && sl.rows[0][0] === "2026-02" && sl.said.rows === 4 && col.rows[0][1] === "South", "DA4g1: a slice makes only its rows; a column's values handed once by the page are used", J(sl.rows));
  check(J(d) === was, "DA4g1: nothing handed in is changed");
  // the speed: 250,000 rows of 12 columns made into cells
  const N = 250000, big = { cols: [], dims: {}, sums: [], labels: {}, month: "c0", rows: new Array(N) };
  for (let c = 0; c < 12; c++) { const k = "c" + c; big.cols.push(k); big.labels[k] = "Column " + c; if (c > 0 && c < 6) big.dims[k] = ["A", "B", "C", "D"]; else if (c >= 6) big.sums.push(k); }
  for (let i = 0; i < N; i++) big.rows[i] = ["2026-" + String(1 + (i % 12)).padStart(2, "0"), i % 4, (i + 1) % 4, i % 3, 1, 2, i, i / 7, 3, 4.5, i % 100, 9];
  const one = tally(big.rows[7]), tR = tally(big.rows); big.rows[7] = one.list; const all = S.sheet(Object.assign({}, big, { rows: tR.list }), {});
  check(all.rows.length === N && all.rows[N - 1].length === 12 && tR.n <= 12 * N && one.n > 0 && one.n <= 1 * 12, "DA4g1: 250,000 rows of 12 columns are made into cells in one pass: each row is taken up once a column at most, each cell read once", [tR.n / N, one.n].join() + " a row, a cell");
}

// 4g. a source by itself, and Make a dashboard (step DA3d1, decisions 9100 to 9104): the one mark on the entry, what the record says of
// it, its tile and its Remove, and the name of a dashboard made from a source
{
  const data = { rows: [["2026-01", 0, 5], ["2026-02", 1, 7]], cols: ["month", "region", "units"], dims: { region: ["North", "South"] }, sums: ["units"], labels: { month: "Month", region: "Region", units: "Units" }, month: "month" };
  const was = J(data), lone = { id: "so10so10", title: "Orders", file: "orders.csv", when: "2026-12-21T09:00:00.000Z", alone: true }, old = { id: "ol10ol10", title: "Orders", file: "orders.csv", when: "2026-12-21T09:00:00.000Z" };
  check(S.alone(lone) === true && S.alone(old) === false && S.alone({ alone: 1 }) === false && S.alone({ alone: "true" }) === false && S.alone(null) === false, "DA3d1: a source by itself is an entry that carries the mark `alone: true`; an entry kept before has none, and nothing else counts as the mark");
  const r0 = S.record({ page: lone, data: data, pages: [{ key: "page-so10so10", name: "Orders" }] }), rOld = S.record({ page: old, data: data, pages: [{ key: "page-ol10ol10", name: "Orders" }] });
  check(r0.alone === true && r0.make === undefined && J(r0.used) === "[]" && r0.none === "No dashboard draws on this yet." && r0.route === "data-so10so10" && r0.rows === 2, "DA3d1: its record says it stands alone: no dashboard of its own among `used` (never itself), the calm line, and no Make a dashboard (step DH2)", J([r0.alone, r0.used, r0.none]));
  check(rOld.alone === false && rOld.make === undefined && J(rOld.used.map((u) => u.key)) === J(["page-ol10ol10"]) && rOld.none === "" && rOld.meta === r0.meta && J(rOld.cols) === J(r0.cols), "DA3d1: a source kept before this step reads as before (its own dashboard under Used on, no line); the rest of the record is the same", J([rOld.used, rOld.none]));
  const r1d = S.record({ page: lone, data: data, pages: [{ key: "page-so10so10", name: "Orders" }, { key: "page-da10da10", name: "Orders" }, { key: "page-da20da20", name: "Orders 2" }], far: 1 });
  check(J(r1d.used.map((u) => u.key + "=" + u.name)) === J(["page-da10da10=Orders", "page-da20da20=Orders 2"]) && r1d.none === "" && r1d.also === "a chart on a slide or another page" && J(data) === was, "DA3d1: the dashboards made from it stand under Used on, each once, and the line goes; nothing handed in is changed, no row is copied", J(r1d.used));
  const tl = S.tiles([Object.assign({}, r0, { drawn: 0 }), Object.assign({}, r0, { id: "so20so20", route: "data-so20so20", older: true, drawn: 0 }), Object.assign({}, r0, { id: "so30so30", route: "data-so30so30", older: true, drawn: 2 }), Object.assign({}, rOld, { older: true, drawn: 0 })], { days: 90, max: 50 });
  const T = tl[0].tiles.concat(tl[1].tiles), rm = (t) => S.menu(t, true).filter((m) => m.id === "remove")[0].title;
  check(J(tl.map((g) => g.id + ":" + g.tiles.length)) === J(["mine:1", "older:3"]) && T[0].alone === true && T[3].alone === false && J(S.menu(T[0], true).map((m) => m.id)) === J(["open", "copy", "versions", "remove"]) && J(S.menu(T[1], true).map((m) => m.id)) === J(["open", "copy", "versions", "back", "remove"]),
    "DA3d1: a source by itself is a tile of Your figures or Older sources as any source is, with the same three dots (Open, Copy… since DA4i, Bring back on an older one, Remove)", J(tl.map((g) => g.id + ":" + g.tiles.length)));
  check(rm(T[0]) === "Moves the source to Recently deleted, for 30 days" && rm(T[1]) === "Moves the source to Recently deleted, for 30 days" && rm(T[2]) === "Moves the source and the 2 dashboards drawn from it to Recently deleted, for 30 days" && rm(T[3]) === "Moves the source and its dashboard to Recently deleted, for 30 days",
    "DA3d1: Remove says what goes with it: a source by itself takes nothing with it, one with dashboards made from it takes them, and a source kept before still says its dashboard", J(T.map(rm)));
  check(S.titled("Orders", []) === "Orders" && S.titled("Orders", ["orders"]) === "Orders 2" && S.titled("Orders", ["Orders", "ORDERS 2", "Other"]) === "Orders 3" && S.titled("", []) === "Dashboard" && S.titled("x".repeat(80), ["x".repeat(60)]).length === 60 && / 2$/.test(S.titled("x".repeat(80), ["x".repeat(60)])),
    "DA3d1: a dashboard made from a source is named after it, a second one \"<source> 2\", then 3: the first name no dashboard has, capitals folded, 60 letters at most", J([S.titled("Orders", ["orders"]), S.titled("Orders", ["Orders", "ORDERS 2"])]));
}

// 4j. a data source kept in parts (step DA3p2a, decisions 9095 to 9099): the record cut in a head and parts, and back exactly
{
  const mk = (n, cols, uniq) => { const d = { title: "Orders", source: { file: "o.csv", rows: n }, dims: { d0: [], d1: ["North", "South"] }, cols: ["month", "d0", "d1"].concat(new Array(cols - 3).fill(0).map((_, i) => "s" + i)), sums: [], labels: {}, month: "month", rows: [] };
    for (let i = 0; i < n; i++) { if (i < uniq) d.dims.d0.push("ID-" + i); const r = ["2026-01", i % uniq, i % 2]; for (let c = 3; c < cols; c++) r.push(c === 4 && i % 20 === 0 ? null : i * c + 0.5); d.rows.push(r); }
    return { data: d, name: "o.csv", when: "2026-12-21T10:00:00.000Z" }; };
  const r1 = mk(240000, 12, 240000), before = J(r1), c1 = S.parts(r1);
  check(c1.parts.length === 6 && J(c1.head.data.rows) === J({ n: 240000, parts: 3 }) && J(c1.head.data.dims.d0) === J({ n: 240000, parts: 3 }) && Array.isArray(c1.head.data.dims.d1) && S.pieces(c1.head) === 6,
    "DA3p2a: the head holds a count and the number of parts in the place of the rows and of a long grouping; a short grouping stays in the head", J([c1.head.data.rows, c1.head.data.dims.d0, c1.parts.length]));
  check(c1.parts[0].length === S.PART && c1.parts[2].length === 40000 && c1.parts[0][0] === r1.data.rows[0] && typeof c1.parts[3][0] === "string" && J(c1.head).length < 2000,
    "DA3p2a: a part is a slice of 100,000 rows at 12 columns (the rows themselves, none copied), then the grouping's slices; the head is small", String(J(c1.head).length));
  check(J(r1) === before && Array.isArray(r1.data.rows), "DA3p2a: nothing handed in is changed");
  const back = S.whole(JSON.parse(J(c1.head)), JSON.parse(J(c1.parts)));
  check(J(back) === before && J(Object.keys(back.data)) === J(Object.keys(r1.data)), "DA3p2a: whole(head, parts) gives the record back exactly, its keys in their order");
  // wide: a part holds 1,250,000 cells at most, so a wide file's part is no larger than a narrow one's
  const w = S.parts(mk(3000, 1000, 5));
  check(w.parts.length === 3 && w.parts[0].length === 1250 && J(S.whole(w.head, w.parts)) === J(mk(3000, 1000, 5)), "DA3p2a: a file of 1,000 columns is cut in parts of 1,250 rows", String(w.parts.length));
  // no rows: its own head, no parts; the old single form is whole as it is
  const e1 = { data: { of: "abcd1234", title: "Drawn", filters: {} }, name: "", when: "x" }, e2 = { data: { title: "Empty", cols: [], rows: [] }, name: "", when: "x" }, e3 = { budget: 1 };
  check([e1, e2, e3, null].every((r) => { const c = S.parts(r); return c.head === r && c.parts.length === 0 && S.pieces(r) === 0 && S.whole(r, []) === r; }),
    "DA3p2a: a record with no rows (a drawn dashboard, an empty one, another kind's) is its own head with no parts");
  check(S.whole(r1, []) === r1 && S.pieces(r1) === 0, "DA3p2a: a record kept before (its rows a list) is whole as it is");
  // measured: 1,500,000 rows by 12 columns with an ID on every row (the brief: does a grouping need parts too)
  const big = mk(1500000, 12, 1500000), idMB = J(big.data.dims.d0).length / 1048576, own = big.data.rows, tC = tally(own); big.data.rows = tC.list; const cb = S.parts(big); big.data.rows = own;
  const largest = cb.parts.reduce((m, p) => Math.max(m, J(p).length), 0) / 1048576, wb = S.whole(cb.head, cb.parts), same = own.every((r, i) => wb.data.rows[i] === r);
  check(same && tC.n <= 1 * own.length && idMB > 12.7 && cb.head.data.dims.d0.parts === 15 && cb.parts.length === 30 && largest < 12.7 && wb.data.rows.length === 1500000 && wb.data.rows[1499999] === big.data.rows[1499999] && wb.data.dims.d0[1499999] === "ID-1499999",
    "DA3p2a: at 1,500,000 rows a grouping with a value a row is over a tenth of the store's ceiling as one value, so it is cut too; no part reaches a tenth of the ceiling; cut and put together again no row is copied, each taken up once",
    "the grouping " + idMB.toFixed(1) + " MB as text, the largest part " + largest.toFixed(1) + " MB, " + tC.n / own.length + " a row");
  // step DA3p2d (decision 9147): a handmade sheet's typed cells and its sheet are cut as the rows are; `bulk` names the lists cut
  const ty = mk(5000, 200, 3); ty.data.typed = []; ty.data.sheet = { rows: [], cw: [120], rh: [] };
  for (let i = 0; i < 5001; i++) { const r = [], q = []; for (let c = 0; c < 200; c++) { r.push("v" + i + "." + c); q.push(c === 0 ? { t: r[c], f: { b: 1 } } : { t: r[c] }); } ty.data.typed.push(r); ty.data.sheet.rows.push(q); }
  ty.data.kinds = { a: "dim" };
  const tyBefore = J(ty), ct = S.parts(ty), tb = S.bulk(ty);
  check(J(ct.head.data.typed) === J({ n: 5001, parts: 1 }) && J(ct.head.data.sheet) === J({ rows: { n: 5001, parts: 4 }, cw: [120], rh: [] }) && ct.parts.length === 1 + 1 + 4 && S.pieces(ct.head) === 6 && ct.parts[1][0] === ty.data.typed[0] && ct.parts[2].length === 1562 && J(ct.head).length < 20000,
    "DA3p2d: a handmade sheet of 5,001 by 200 leaves its head: its typed cells one part, its sheet four (a cell there is an object), after the rows'; the head is small", J([ct.head.data.typed, ct.head.data.sheet.rows, ct.parts.length, J(ct.head).length]));
  const tw2 = S.whole(ct.head, ct.parts);
  check(J(tw2) === tyBefore && J(ty) === tyBefore && J(Object.keys(tw2.data)) === J(Object.keys(ty.data)) && J(Object.keys(tw2.data.sheet)) === J(["rows", "cw", "rh"]), "DA3p2d: whole gives the record back exactly, typed and sheet in their places; nothing handed in is changed");
  check(tb.length === 3 && tb[0] === ty.data.rows && tb[1] === ty.data.typed && tb[2] === ty.data.sheet.rows && J(S.bulk(S.whole(c1.head, c1.parts)).map((l) => l.length)) === J([240000, 240000]) && S.bulk(c1.head).length === 0 && S.bulk({ data: { rows: [] } }).length === 0 && S.bulk(null).length === 0,
    "DA3p2d: bulk gives the lists a record is cut from, themselves, in the parts' order (rows, a long grouping, typed, the sheet's rows); a head or a record with no rows gives none");
  const oldHead = { data: Object.assign({}, ty.data, { rows: { n: 5000, parts: 1 } }), name: "o", when: "w" };
  check(S.pieces(oldHead) === 1 && S.whole(oldHead, [ty.data.rows]).data.typed === ty.data.typed && J(S.whole(oldHead, [ty.data.rows])) === J({ data: ty.data, name: "o", when: "w" }), "DA3p2d: a head kept before this step (typed and sheet in it, the rows in parts) reads as it is");
  // step DA3p2d, second part (decision 9152): a record names a column of one's own and counts the rows without copying a row
  {
    const d = { title: "Own", source: { file: "o.csv" }, cols: ["d0", "m0"], dims: { d0: ["a", "b"] }, sums: ["m0"], labels: { d0: "Kind", m0: "Sales" }, month: "", rows: [], calc: [{ id: "x1", name: "Twice", kind: "calc", a: "m0", op: "*", num: 2 }, { id: "x2", name: "Group", kind: "group", of: "d0", map: { a: "A" }, rest: "Other" }] };
    for (let i = 0; i < 500; i++) d.rows.push([i % 2, i]);
    const whole = S.record({ page: { id: "ab12cd34", title: "Own", file: "o.csv" }, data: d });
    let copied = 0; const rows = d.rows.map((r) => { const q = r.slice(); q.slice = function () { copied++; return Array.prototype.slice.call(this); }; return q; }), seen = Object.assign({}, d, { rows });
    const lean = S.record({ page: { id: "ab12cd34", title: "Own", file: "o.csv" }, data: seen }), head = S.record({ page: { id: "ab12cd34", title: "Own", file: "o.csv" }, data: Object.assign({}, d, { rows: { n: 500, parts: 1 } }) });
    check(copied === 0 && J(lean) === J(whole) && J(head.cols) === J(whole.cols) && whole.rows === 500 && whole.cols.length === 4 && whole.cols[2].own && S.derive(seen).rows.length === 500 && copied === 500,
      "DA3p2d: a record with columns of one's own names them and counts the rows and copies no row (derive, asked for the table, still gives every row its own cells); the same record as from its head", J([copied, whole.rows, whole.cols.map((c) => c.label)]));
  }
  const tiny = { data: { cols: ["d0"], dims: { d0: ["a"] }, rows: [], typed: [["A"], ["a"]] } };
  check(S.parts(tiny).head === tiny, "DA3p2d: a record with no rows keeps its typed cells in it: its own head");
  // (step DA4a3) a sheet kept as short lists beside its words: a long list of formulas, looks or rows' places is cut by the same rule, a short one stays in the head
  const longFm = Array.from({ length: 250000 }, (x, i) => [i + 1, 3, "=B" + (i + 2) + "*2"]), lists2 = { data: { cols: ["d0", "m0"], rows: Array.from({ length: 3 }, (x, i) => [0, i]), dims: { d0: ["a"] }, typed: [["a", "b"], ["c", "1"]], sheet: { v: 2, n: 250001, cw: [0, 2], rh: { 4: 1 }, fm: longFm, f: [[1, 1, { b: 1 }]], at: Array.from({ length: 30000 }, (x, i) => i * 2) } }, name: "o", when: "w" };
  const c2 = S.parts(lists2), h2 = c2.head.data.sheet, back2 = S.whole(c2.head, c2.parts);
  check(J(h2.fm) === J({ n: 250000, parts: 3 }) && J(h2.at) === J({ n: 30000, parts: 1 }) && Array.isArray(h2.f) && h2.v === 2 && J(h2.cw) === "[0,2]" && S.pieces(c2.head) === c2.parts.length && c2.parts.length === 6 && c2.parts[2][0] === longFm[0] && back2.data.sheet.fm.length === 250000 && back2.data.sheet.fm[249999] === longFm[249999] && J(back2.data.sheet.at) === J(lists2.data.sheet.at) && J(Object.keys(back2.data.sheet)) === J(Object.keys(lists2.data.sheet)) && S.bulk(lists2).length === 4 && lists2.data.sheet.fm === longFm,
    "DA4a3: a sheet's long lists (250,000 formulas, 30,000 rows' places) are cut by the one rule of parts, 100,000 entries a piece, after its words; a short list (one look), its widths and heights stay in the head; made whole again exactly; nothing handed in changed", J([h2.fm, h2.at, c2.parts.length]));
}

// 4k. a column's card on a data source's page (step DA3e, decisions 9123 to 9127): the one profile's facts in order, the kind's choices
// from the one list, the chart the one rule makes; nothing counted here
{
  const Pf = ctx.window.PORTAL.profile, I = ctx.window.PORTAL.inserts;
  const d = { rows: [["2026-01", 0, 10, 0.5], ["2026-02", 1, null, 0.25], ["2026-02", 0, 7, 1], ["2026-03", 2, 4, 0.75]], cols: ["month", "region", "sales", "rate"], dims: { region: ["North", "South", "West"] }, sums: ["sales", "rate"], avg: ["rate"], labels: { month: "Order date", region: "Region", sales: "Sales", rate: "Rate" }, month: "month" };
  const rec = S.record({ page: { id: "ab12cd34", title: "Orders", file: "orders.csv", when: "2026-12-14T09:00:00Z" }, data: d }), prof = Pf.of(d), was = J(prof);
  const o = { count: (n) => "n" + n, figure: (k, v) => k + ":" + v, month: (m) => "m" + m };
  const reg = S.column(rec, "region", prof, o), fig = S.column(rec, "sales", prof.by, o), avg = S.column(rec, "rate", prof, o), mon = S.column(rec, "month", prof, o);
  const pr = prof.by.region, ps = prof.by.sales;
  check(reg.name === "Region" && reg.kind === "dim" && J(reg.facts.map((x) => x.k)) === J(["given", "filled", "empty", "distinct"]) && reg.facts[0].value === "n" + pr.given && reg.facts[3].value === "n" + pr.distinct,
    "DA3e: a grouping's card: its values, empty and distinct, all the one profile's (every value with its bar is drawn from the profile's own list since step DC2)", J(reg));
  check(J(fig.facts.map((x) => x.k)) === J(["given", "filled", "empty", "distinct", "min", "max", "mean"]) && fig.facts[2].value === "n1" && fig.facts[4].value === "sales:" + ps.min && fig.facts[5].value === "sales:" + ps.max && fig.facts[6].value === "sales:" + ps.mean,
    "DA3e: a figure's card adds its smallest, largest and average, written by the page's own rule (the profile's `by` or the profile alike)", J(fig.facts));
  check(J(mon.facts.map((x) => x.k)) === J(["given", "filled", "empty", "distinct", "first", "last"]) && mon.facts[4].value === "m2026-01" && mon.facts[5].value === "m2026-03", "DA3e: a month's card says its first and last month", J(mon.facts));
  check(J(reg.kinds.map((k) => k.kind)) === J(S.KINDS.map((k) => k[0])) && reg.kinds.filter((k) => k.on).map((k) => k.kind).join() === "dim" && avg.kinds.filter((k) => k.on).map((k) => k.kind).join() === "avg" && reg.kinds[0].words === S.KINDS[0][1],
    "DA3e: Kind is the one list of what a column can be, the one in force lit", J(reg.kinds));
  // step CC1: which facts say most, one order a kind; what is not among them is the rest, and nothing is lost
  const K = (x) => J([x.tiles.map((f) => f.k), x.line.map((f) => f.k), x.rest.map((f) => f.k)]), deep = (...ks) => ks.map((k) => ({ k: k, words: k, value: "1" })), all = (c, ks) => S.leads(c.kind, c.facts.concat(deep(...ks)));
  check(K(all(reg, ["short", "long"])) === J([["filled", "distinct", "empty"], ["short", "long"], ["given"]]) && K(all(reg, ["twice", "short", "long"])) === J([["filled", "distinct", "empty"], ["twice"], ["given", "short", "long"]]) && K(S.leads(reg.kind, reg.facts)) === J([["filled", "distinct", "empty"], [], ["given"]]),
    "CC1: a grouping's tiles are Filled, Different, Empty, its line Shortest and Longest, of a column that names its rows More than once", K(all(reg, ["twice", "short", "long"])));
  check(K(all(fig, ["total", "mid", "zero"])) === J([["min", "max", "mean"], ["filled", "total"], ["given", "empty", "distinct", "mid", "zero"]]) && K(all(avg, ["mid"])) === J([["min", "max", "mean"], ["filled", "mid"], ["given", "empty", "distinct"]]) && K(S.leads(mon.kind, mon.facts)) === J([["first", "last", "filled"], ["distinct", "empty"], ["given"]])
    && K(S.leads("sum", fig.facts.filter((f) => !/^m/.test(f.k)))) === J([["filled", "distinct", "empty"], [], ["given"]]) && K(S.leads("dim", [])) === "[[],[],[]]", "CC1: a figure's tiles are Smallest, Largest, Average, a month's First, Last, Filled; a fact that is not there gives its place to the next", K(all(fig, ["total", "mid", "zero"])));
  const fil = (given, empty) => S.column(rec, "region", { region: Object.assign({}, pr, { given: given, empty: empty }) }, o).facts.find((f) => f.k === "filled").value;
  check(J([fil(100, 0), fil(999, 1), fil(1, 999), fil(0, 5), fil(0, 0)]) === J(["100%", "99%", "under 1%", "0%", "0%"]), "CC1: Filled is never all where a row is empty and never nothing where one is not", J([fil(100, 0), fil(999, 1), fil(1, 999), fil(0, 5)]));
  check([reg, fig, avg, mon].every((c) => !("chart" in c)), "CC1: a column's card holds no chart: none is made of one column in the Data Factory");
  const ownD = JSON.parse(J(d)); ownD.calc = [{ id: "c1", name: "Area", kind: "group", of: "region", map: { North: "Upper" }, rest: "Lower" }];
  const recO = S.record({ page: { id: "ab12cd34", title: "Orders", file: "orders.csv" }, data: ownD }), ownCol = recO.cols.filter((c) => "own" in c)[0];
  check(!!ownCol && S.column(recO, ownCol.key, {}).own && S.column(recO, ownCol.key, {}).kinds === null, "DA3e: a column of the reader's own has no Kind choices (it is changed where it was made)");
  check(S.column(rec, "nothing", prof) === null && S.column(null, "region", prof) === null && S.column(rec, "region", null).facts.length === 0, "DA3e: no such column, no card; no profile handed in, no facts counted here");
  check(J(prof) === was, "DA3e: the profile handed in is not changed");
}

// 4l. a source's rows read only when it is opened (step DA3p2b): which sources a page needs, and a head's count
{
  const head = (o) => Object.assign({ cols: ["month", "region", "sales"], dims: { region: ["N"] }, sums: ["sales"], labels: { month: "Month", region: "Region", sales: "Sales" }, month: "month", rows: { n: 250000, parts: 3 } }, o || {});
  const recs = { aaaa1111: head({ links: [{ id: "l1", a: "region", b: "area", to: "bbbb2222" }, { id: "l2", a: "region", b: "x", to: "cccc3333" }, { id: "l3", a: "region", b: "y", to: "bbbb2222" }, { id: "l4", to: "gone0000" }] }),
    bbbb2222: head({ links: [{ id: "l5", to: "aaaa1111" }] }), cccc3333: head(), dddd4444: { of: "aaaa1111", title: "Drawn" }, eeee5555: { of: "dddd4444" }, ffff6666: head({ links: [{ id: "l6", to: "dddd4444" }, { id: "l7", to: "ffff6666" }] }) };
  const was = J(recs);
  check(J(S.needs("aaaa1111", recs)) === J(["aaaa1111", "bbbb2222", "cccc3333"]), "DA3p2b: a source needs itself, then each source it is linked with, once each, in order; a link to no kept source gives none");
  check(J(S.needs("dddd4444", recs)) === J(["aaaa1111", "bbbb2222", "cccc3333"]), "DA3p2b: a drawn dashboard needs its source and its source's links, never itself");
  check(J(S.needs("bbbb2222", recs)) === J(["bbbb2222", "aaaa1111"]) && J(S.needs("ffff6666", recs)) === J(["ffff6666", "aaaa1111"]), "DA3p2b: the source is never named twice (a link back to itself, a link to a dashboard drawn from it); a link to a drawn dashboard is its source");
  check(J(S.needs("cccc3333", recs)) === J(["cccc3333"]) && J(S.needs("nope0000", recs)) === J([]) && J(S.needs("aaaa1111", null)) === J([]), "DA3p2b: a source with no link needs itself alone; an id not held needs nothing");
  check(J(S.needs("eeee5555", recs)) === J(["dddd4444"]), "DA3p2b: a record drawn from a drawn dashboard asks that one alone (it draws nothing of its own)");
  // 4m. what is drawn again after a save on a source (step DA3p2c): `needs` read the other way
  check(J(S.readers("aaaa1111", recs)) === J(["aaaa1111", "bbbb2222", "dddd4444", "ffff6666"]), "DA3p2c: a source's readers are itself first, then each dashboard drawn from it and each source linked with it, in the records' order");
  check(J(S.readers("dddd4444", recs)) === J(S.readers("aaaa1111", recs)), "DA3p2c: asked for a drawn dashboard, the readers are its source's");
  check(J(S.readers("cccc3333", recs)) === J(["cccc3333", "aaaa1111", "dddd4444"]), "DA3p2c: a source linked from another is read by that one and by its dashboards; a source that does not name it is none");
  check(J(S.readers("nope0000", recs)) === J([]) && J(S.readers("aaaa1111", null)) === J([]), "DA3p2c: an id not held has no reader");
  check(Object.keys(recs).every((k) => S.readers(k, recs).slice(1).every((x) => S.needs(x, recs).indexOf(S.needs(k, recs)[0]) >= 0)), "DA3p2c: every reader named needs the source (the one rule, read the other way)");
  check(J(recs) === was, "DA3p2b: needs changes nothing handed in");
  check(S.rowsOf(head()) === 250000 && S.rowsOf({ rows: [[1], [2]] }) === 2 && S.rowsOf({ of: "x" }) === 0 && S.rowsOf(null) === 0, "DA3p2b: rowsOf is a list's length or a head's count");
  check(!S.loaded(head()) && S.loaded({ rows: [] }) && S.loaded({ of: "x" }) && S.loaded(null), "DA3p2b: a head's rows are not in it; a list or no rows are");
  // the record and the reader's own columns over a head: the same columns, kinds and count, no row
  const hd = head({ calc: [{ id: "1", kind: "group", name: "Area", of: "region", map: { N: "North" } }, { id: "2", kind: "calc", name: "Twice", a: "sales", op: "*", num: 2 }] });
  const rh = S.record({ page: { id: "aaaa1111", title: "Orders", file: "o.csv", when: "2026-12-01T10:00:00Z" }, data: hd }), dh = S.derive(hd);
  check(rh && rh.rows === 250000 && /250,000 rows/.test(rh.meta) && rh.cols.length === 5 && rh.cols[3].own === "1" && rh.cols[4].kind === "sum", "DA3p2b: a source's record from its head says its rows counted and every column, its own included", rh && rh.meta);
  check(J(dh.rows) === J({ n: 250000, parts: 3 }) && J(dh.dims.g1) === J(["North"]) && dh.sums.indexOf("f2") >= 0, "DA3p2b: derive over a head works out the columns and leaves the count as it is");
  // the home tile's summary (the owner's DA3p2b-1, "Keep a small summary"): made from a whole record, kept as values, never from a head
  const whole4 = { cols: ["d0", "m0"], dims: { d0: ["North", "South", "East", "West"] }, sums: ["m0"], labels: { d0: "Region", m0: "Amount <b>" }, rows: [[0, 5], [1, 7], [0, 1], [2, 2], [3, 0.5], [1, null]] }, w4 = J(whole4);
  const b4 = S.brief(whole4), b5 = S.brief({ cols: ["d0"], dims: { d0: ["a", "b"] }, sums: [], labels: {}, rows: [[0], [1], [1]] });
  check(J(b4) === J({ rows: 6, by: "d0", figs: { m0: { label: "Amount b", total: 15.5, top: [["South", 7], ["North", 6], ["East", 2]] }, rows: { label: "Rows", total: 6, top: [["North", 2], ["South", 2], ["East", 1]] } } }) && J(whole4) === w4, "DA3p2b, FX29: brief holds each figure's total and its three largest values, the rows counted too, its label cleaned; nothing handed in changed", J(b4));
  check(J(b5) === J({ rows: 3, by: "d0", figs: { rows: { label: "Rows", total: 3, top: [["b", 2], ["a", 1]] } } }) && S.brief(head()) === null && S.brief({ rows: [], cols: [] }) === null, "DA3p2b: with no figure brief counts rows; a head or a record with no column gives none", J(b5));
  // a number first (step FX29): 200 orders, their number a value on every row, 100 sellers on two rows each, a country, a month, a figure and an average
  const nums = (f) => Array.from({ length: 200 }, (x, i) => f(i)), ord = { cols: ["d0", "d1", "d2", "month", "m0", "m1"], month: true, sums: ["m0", "m1"], avg: ["m1"], labels: { d0: "Order ID", d1: "Seller", d2: "Country", m0: "Revenue", m1: "Days" },
    dims: { d0: nums((i) => "SO-" + i), d1: Array.from({ length: 100 }, (x, i) => "Seller " + i), d2: ["France", "Spain", "Italy", "Chile"] }, rows: nums((i) => [i, i % 100, i % 4, "2026-" + String(1 + i % 12).padStart(2, "0"), i % 4 + 1, 3]) };
  const o1 = S.brief(ord), o2 = S.brief(Object.assign({}, ord, { dims: { d0: ord.dims.d0 } })), o3 = S.brief({ cols: ["d0", "m0"], sums: ["m0"], labels: { m0: "Revenue" }, dims: { d0: ord.dims.d0 }, rows: ord.rows.map((r) => [r[0], r[4]]) });
  check(o1.by === "d2" && J(o1.figs.m0.top) === J([["Chile", 200], ["Italy", 150], ["Spain", 100]]) && !o1.figs.m1 && !/SO-|Seller/.test(J(o1)), "FX29: a number on every row and a column of a hundred values never name the tile's bars, the first grouping whose values are few and repeat does; an average is no figure of it", J(o1));
  check(o2.by === "month" && o2.figs.m0.top.length === 12 && o2.figs.m0.top[0][0] === "2026-01" && o2.figs.rows.top.reduce((a, x) => a + x[1], 0) === 200 && o3.by === "" && !o3.figs.m0.top.length && o3.figs.m0.total === 500, "FX29: no such grouping: the months in their order; no month either: the figure alone", J([o2.figs.m0.top, o3]));
  check(J(S.briefOf(JSON.parse(J(b4)))) === J(b4) && S.briefOf({ label: "Amount", total: 1, rows: 2, top: [] }) === null && S.briefOf(null) === null && J(S.briefOf({ rows: 2, by: "<d0", figs: { "<x>": { total: 1 }, m0: { label: "<i>", total: 1, top: [["<b>", 1], ["y", "z"], 3] }, rows: { label: "Rows", total: 2 } } })) === J({ rows: 2, by: "d0", figs: { m0: { label: "i", total: 1, top: [["b", 1]] }, rows: { label: "Rows", total: 2, top: [] } } }), "DA3p2b: a kept summary is read back as values alone; one kept before step FX29 is none", J(S.briefOf({ rows: 2, by: "<d0", figs: { m0: { label: "<i>", total: 1, top: [["<b>", 1]] }, rows: { label: "Rows", total: 2 } } })));
}

// 4n. Copy a data source (step DA4i, decisions 9172 to 9179): the choices and their reasons, the copy as values sharing nothing with the
// original, the original unchanged, the reader's own columns, renames, kinds and links carried, no dashboard's part, the cells as a sheet
// writes them, the copy's name
{
  const orig = { title: "Orders", source: { file: "orders.xlsx", rows: 3, sheet: "Q1" }, cols: ["month", "d0", "m0"], dims: { d0: ["North", "South"] }, sums: ["m0"], avg: ["m0"], labels: { month: "Order date", d0: "Region", m0: "Revenue" }, month: "month",
    rows: [["2026-01", 0, 120.5], ["2026-02", 1, null], ["2026-03", 0, 80]], kinds: { Region: "dim" }, calc: [{ id: "1", kind: "calc", name: "Twice", a: "m0", op: "*", num: 2 }], calcN: 2, links: [{ id: "1", to: "zz11zz11", a: "d0", b: "d0" }], names: { d0: { from: "Region", to: "Area" } },
    tpl: { from: "x" }, charts: [{ name: "Revenue", kpi: {} }], filters: ["d0"] }, was = J(orig);
  const w3 = S.copyWays(orig), big = Object.assign({}, orig, { rows: { n: 250000, parts: 3 } }), wide = Object.assign({}, orig, { cols: Array.from({ length: 201 }, (_, i) => "m" + i) });
  check(J(w3.map((x) => x.as + "=" + x.name)) === J(["sheet=A free sheet", "file=Another file source"]) && w3[0].line === "Every cell is yours to change, with formulas anywhere." && w3[1].line === "Keeps the file's columns as they are read; a newer file can be loaded into it later.",
    "DA4i: a file's source can be copied as A free sheet or as Another file source, each with its one line", J(w3));
  const wb = S.copyWays(big), ww = S.copyWays(wide), w4999 = S.copyWays(Object.assign({}, orig, { rows: { n: 4999, parts: 1 } })), w5000 = S.copyWays(Object.assign({}, orig, { rows: { n: 5000, parts: 1 } }));
  // (step DA4a3; the owner, 22 December 2026: "No ceiling, 250,000 fast": A free sheet was greyed past 5,000 rows by 200 columns with a sentence of the limit; it is offered at any size and no way says a reason)
  check([wb, ww, w4999, w5000].every((ws) => J(ws) === J(w3)) && !("ok" in w3[0]) && !("why" in w3[0]) && !/A sheet holds|COPY_LIMIT/.test(fs.readFileSync(path.join(ROOT, "..", "packages", "ground-keeping", "src", "sources-parts.ts"), "utf8") + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-counting", "src", "sources-columns-changes-headings.ts"), "utf8") + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-formulas", "src", "sources-workbook-formulas.ts"), "utf8") + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-links", "src", "sources-who-reads-joins.ts"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "sources.js"), "utf8")),
    "DA4a3: A free sheet and Another file source are offered at any size (250,000 rows, 201 columns, answered from a head's count); no way is greyed and no sentence of a limit stands in the rules", J([wb, ww]));
  check(J(S.copyWays(orig, { typed: true }).map((x) => x.as)) === J(["file"]) && J(S.copyWays(null)) === "[]" && J(S.copyWays({ of: "x", cols: ["a"] })) === "[]" && J(S.copyWays({ cols: [] })) === "[]",
    "DA4i: a typed or pasted source has one way (copied whole, at once); a drawn dashboard or no table has none");
  const cf = S.copy(orig, "file", { title: "Orders copy", loaded: "2026-12-01T10:00:00Z" });
  check(J(orig) === was && cf.title === "Orders copy" && J(cf.rows) === J(orig.rows) && J(cf.dims) === J(orig.dims) && J(cf.calc) === J(orig.calc) && J(cf.links) === J(orig.links) && J(cf.names) === J(orig.names) && J(cf.kinds) === J(orig.kinds) && J(cf.avg) === J(orig.avg) && cf.calcN === 2 && cf.month === "month" && cf.source.file === "orders.xlsx" && cf.source.sheet === "Q1" && cf.source.loaded === "2026-12-01T10:00:00Z",
    "DA4i: Another file source is the record whole: rows, columns, groupings, the reader's own columns, links, renames, kinds; its file's name and sheet, when its file was loaded; the original unchanged", J(cf.source));
  check(!("tpl" in cf) && !("charts" in cf) && !("filters" in cf) && !("of" in cf), "DA4i: no dashboard's part comes along (its template, charts, filters)", J(Object.keys(cf)));
  const shared = (a, b, seen = new Set()) => { if (!a || typeof a !== "object") return false; if (a === b) return true; if (seen.has(a)) return false; seen.add(a); return Object.keys(a).some((k) => b && typeof b === "object" && shared(a[k], b[k], seen)); };
  check(!shared(cf, orig), "DA4i: the copy and the original share no list or object");
  cf.rows[0][2] = 999; cf.dims.d0.push("East"); cf.calc[0].name = "Thrice"; cf.labels.m0 = "Sales"; cf.source.file = "mine.csv"; cf.names.d0.to = "Zone";
  check(J(orig) === was, "DA4i: the copy changed leaves the original as it was");
  const cf2 = S.copy(orig, "file", { title: "Orders copy 2" }); orig.rows[1][2] = 5;
  check(cf2.rows[1][2] === null && !cf2.source.loaded, "DA4i: the original changed leaves the copy as it was; with no date the copy says none of its own"); orig.rows[1][2] = null;
  const cs = S.copy(orig, "sheet", { title: "Orders copy" });
  check(J(cs.typed) === J([["Order date", "Region", "Revenue"], ["Jan 2026", "North", "120.5"], ["Feb 2026", "South", ""], ["Mar 2026", "North", "80"]]) && J(cs.rows) === "[]" && J(cs.dims) === J({ d0: [] }) && cs.source.file === "Typed figures.csv" && !cs.sheet && J(cs.calc) === J(orig.calc) && J(cs.names) === J(orig.names) && J(cs.labels) === J(orig.labels) && !("charts" in cs) && J(orig) === was,
    "DA4i: A free sheet holds the cells as a sheet writes them (the file's own headers, a month as written, a grouping by its name, a blank empty), to be read again as typed figures; the reader's own columns and renames come along", J(cs.typed));
  check(S.copy(big, "file") === null && S.copy(big, "sheet") === null && S.copy(Object.assign({}, orig, { rows: Array.from({ length: 5000 }, () => ["2026-01", 0, 1]) }), "sheet").typed.length === 5001 && S.copy({ of: "x", cols: ["a"], rows: [] }, "file") === null,
    "DA4i: a head (its rows not read) and a drawn dashboard give no copy; a table of 5,000 rows is copied as A free sheet whole (step DA4a3: no ceiling)");
  const typ = { title: "Typed", source: { file: "Typed figures.csv", rows: 1 }, cols: ["d0", "m0"], dims: { d0: ["A"] }, sums: ["m0"], labels: { d0: "Site", m0: "Units" }, rows: [[0, 10]], typed: [["Site", "Units"], ["A", "=1+9"]], sheet: { rows: [[{ t: "Site" }, { t: "Units" }], [{ t: "A" }, { t: "", fm: "=1+9" }]], cw: [], rh: [] } };
  const ct = S.copy(typ, "file", { title: "Typed copy" });
  check(J(ct.typed) === J(typ.typed) && ct.typed !== typ.typed && ct.typed[1] !== typ.typed[1] && J(ct.sheet) === J(typ.sheet) && ct.sheet !== typ.sheet && !shared(ct, typ), "DA4i: a typed source's copy keeps its typed cells and its sheet, as values of its own");
  check(J(S.cells(orig, { from: 1, to: 3, head: false })) === J([["Feb 2026", "South", ""], ["Mar 2026", "North", "80"]]) && S.cells(big) === null, "DA4i: the cells are written in slices too; a head has none");
  check(S.copyName("Orders", ["Orders"]) === "Orders copy" && S.copyName("Orders", ["orders COPY"]) === "Orders copy 2" && S.copyName("Orders", ["Orders copy", "Orders copy 2"]) === "Orders copy 3" && S.copyName("x".repeat(70), []).length <= 60, "DA4i: the copy's name by the one naming rule: \"<name> copy\", then \"<name> copy 2\"");
  // the speed: a copy of 250,000 rows by 12 columns is one pass over its rows (measured in the browser by tools/perf/copy.js)
  const N = 250000, bigD = { title: "Big", source: { file: "b.csv", rows: N }, cols: Array.from({ length: 12 }, (_, i) => (i < 6 ? "d" : "m") + i), dims: {}, sums: [], labels: {}, rows: new Array(N) };
  bigD.cols.forEach((k, i) => { bigD.labels[k] = "C" + i; if (i < 6) bigD.dims[k] = ["a", "b", "c"]; else bigD.sums.push(k); });
  for (let i = 0; i < N; i++) bigD.rows[i] = [i % 3, 1, 2, 0, 1, 2, i, 1.5, 2, 3, 4, 5];
  const tK = tally(bigD.rows), cb = S.copy(Object.assign({}, bigD, { rows: tK.list }), "file", { title: "Big copy" });
  check(cb.rows.length === N && cb.rows[N - 1][6] === N - 1 && cb.rows[5] !== bigD.rows[5] && tK.n <= 1 * N, "DA4i: a copy of 250,000 rows by 12 columns is made whole, each row a list of its own, taken up once", tK.n / N + " a row");
}

// 4d. a dashboard asked of a source that exists (step DA3d3, the owner's D-19): what the window Make a dashboard shows of it
{
  const d = { title: "Orders", cols: ["month", "region", "channel", "units", "rate"], labels: { month: "Order date", region: "Region", channel: "<b>Channel</b>", units: "Units", rate: "Rate" }, month: "month", sums: ["units", "rate"], avg: ["rate"],
    dims: { region: ["North", "South", "East"], channel: ["Shop", "Web"] }, filters: ["region"], rows: [["2026-01", 0, 0, 3, 0.5], ["2026-01", 1, 1, 5, 0.25], ["2026-02", 0, 1, 2, 0.5], ["2026-02", 2, 0, 7, 0.75], ["2026-03", 2, 0, 1, 0.75]] }, was = J(d);
  const a = S.asked(d), by = (k) => a.cols.filter((c) => c.key === k)[0];
  check(a.rows === 5 && a.month === "Order date" && J(a.sums) === J(["Units", "Rate"]) && J(a.dims) === J(["Region", "b Channel /b"]) && J(a.cols.map((c) => c.key + ":" + c.kind)) === J(["month:month", "region:dim", "channel:dim", "units:sum", "rate:avg"]) && J(d) === was,
    "DA3d3: a source that exists says its rows, its month, its figures and its groupings as a file's notes do, each column by its key and what it is; the source is not changed", J(a.cols.map((c) => c.key + ":" + c.kind)));
  check(J(by("region").sample) === J(["North", "South", "East"]) && J(by("channel").sample) === J(["Shop", "Web"]) && J(by("month").sample) === J(["2026-01", "2026-02", "2026-03"]) && J(by("units").sample) === J(["3", "5", "2"]) && !/[<>]/.test(J(a)),
    "DA3d3: a column shows up to three of its values, a grouping's by their names, each once; no markup", J(a.cols.map((c) => c.sample)));
  check(by("region").filter === true && by("channel").filter === false && by("units").filter === undefined && S.asked(Object.assign({}, d, { filters: undefined })).cols.filter((c) => c.filter).length === 2,
    "DA3d3: a grouping starts as a filter where the source has it as one; a source that keeps no list has every grouping as one; a figure and the month have no switch");
  check(J(S.filters(d, [])) === J(["region", "channel"]) && J(S.filters(d, ["channel"])) === J(["region"]) && J(S.filters(d, ["region", "channel", "nosuch"])) === "[]" && J(S.filters(d)) === J(["region", "channel"]),
    "DA3d3: the dashboard's filters are the groupings of the file not switched off, in the columns' order", J(S.filters(d, ["channel"])));
  const own = S.derive(Object.assign({}, d, { calc: [{ id: "c1", name: "Area", kind: "group", of: "region", map: { North: "Up", South: "Down" }, rest: "Other" }] })), ao = S.asked(own);
  check(ao.cols.length === 6 && ao.cols[5].own === true && ao.cols[5].kind === "dim" && J(ao.cols[5].sample) === J(["Up", "Down", "Other"]) && S.filters(own, []).indexOf(ao.cols[5].key) < 0,
    "DA3d3: a column of the reader's own stands after the file's and is marked; a grouping of one's own is always a filter (the derive rule), so the window gives it no switch", J(ao.cols[5]));
  check(J(S.asked(null)) === J({ rows: 0, month: "", sums: [], dims: [], cols: [] }) && J(S.asked({ cols: ["a"] }).cols) === "[]" && J(S.filters(null)) === "[]", "DA3d3: nothing asked gives nothing");
}

// 4o. Add a column made plain (step DA4j, decisions 9200 to 9203): where the window opens, in what order, and the example's values,
// from the record's columns and the one profile's facts (asked once by the page, handed in here)
{
  const P = ctx.window.PORTAL.profile;
  const rows = Array.from({ length: 40 }, (_, i) => [i, i % 3, i % 2, 0, i < 39 ? i % 4 : 0, 50 + i * 120, 20 + i, 0.5]);
  const sales = { cols: ["d0", "d1", "d2", "d3", "d4", "m0", "m1", "m2"], dims: { d0: rows.map((r) => "SO-" + r[0]), d1: ["Denmark", "Sweden", "Norway"], d2: ["Web", "Shop"], d3: ["All"], d4: ["A", "B", "C", "D"] },
    sums: ["m2", "m0", "m1"], avg: ["m2"], labels: { d0: "Order ID", d1: "Country", d2: "Channel", d3: "Company", d4: "Region", m0: "Order value", m1: "Cost", m2: "Margin %" }, month: "", rows };
  const was = J(sales), F = P.of(sales).by, A = S.columnStart(sales, F);
  check(J(A.group) === J(["d2", "d1", "d4", "d3", "d0"]), "columnStart: the groupings, the fewest different values first (two at least); a column of one value is not offered first; the key (as many values as rows) last", J(A.group));
  check(A.band === "m0" && J(sales) === was, "columnStart: Ranges opens on the first figure that is added up (an averaged one passed over); nothing handed in is changed", J([A.band]));
  check(J(A.eg.group) === J({ key: "d2", label: "Channel", a: "Web", b: "Shop" }), "columnStart: the example's values: two real values of the grouping it opens on, the commonest first", J([A.eg.group]));
  const eb = A.eg.band; check(eb.key === "m0" && eb.label === "Order value" && eb.lo > 0 && eb.lo < eb.hi && eb.lo > F.m0.min && eb.hi < F.m0.max && J([eb.lo, eb.hi]) === J([1000, 2000]), "columnStart: two round ends between the figure's smallest and largest, by the one profile (50 to 4,730: under 1,000, 1,000 to 2,000, and more)", J(eb));
  // nearly a key: 19 in 20 rows another value is offered last too
  const near = { cols: ["d0", "d1"], dims: { d0: Array.from({ length: 39 }, (_, i) => "C" + i), d1: ["x", "y", "z"] }, sums: [], labels: { d0: "Customer", d1: "Kind" }, rows: rows.map((r, i) => [i < 39 ? i : 0, i % 3]) };
  check(J(S.columnStart(near, P.of(near).by).group) === J(["d1", "d0"]), "columnStart: a grouping with a value nearly every row (39 of 40) is offered after the others");
  // no figure, one figure, no grouping, nothing at all
  const nof = S.columnStart({ cols: ["d0"], dims: { d0: ["a", "b"] }, sums: [], labels: { d0: "Kind" }, rows: [[0], [1]] }, null);
  check(nof.band === "" && nof.eg.band === null && J(nof.group) === J(["d0"]) && J(nof.eg.group) === J({ key: "d0", label: "Kind", a: "a", b: "b" }), "columnStart: a source with no figure has no Ranges to open on; with no facts the record's own values serve", J(nof));
  const one = S.columnStart({ cols: ["d0", "m0"], dims: { d0: ["a", "b"] }, sums: ["m0"], labels: { d0: "Kind", m0: "Hours" }, rows: [[0, 2], [1, 2]] }, P.of({ cols: ["d0", "m0"], dims: { d0: ["a", "b"] }, sums: ["m0"], labels: { d0: "Kind", m0: "Hours" }, rows: [[0, 2], [1, 2]] }).by);
  check(one.band === "m0" && one.eg.band.lo === 0 && one.eg.band.hi === 0, "columnStart: a figure whose smallest is its largest gives no ends", J([one.eg]));
  const nog = S.columnStart({ cols: ["m0", "m1"], dims: {}, sums: ["m0", "m1"], labels: { m0: "A", m1: "B" }, rows: [] }, {});
  check(J(nog.group) === "[]" && nog.eg.group === null && nog.band === "m0" && J(S.columnStart(null, null)) === J({ group: [], band: "", eg: { group: null, band: null } }), "columnStart: a source with no grouping has nothing to combine; nothing given, nothing offered", J(nog));
}

// 4m. draft or in use; what a save changed (step DA4c1, decisions 9164 to 9171): values in, values out
{
  const head = (o) => Object.assign({ cols: ["region", "sales"], dims: { region: ["N"] }, sums: ["sales"], labels: { region: "Region", sales: "Sales" }, rows: [[0, 1]] }, o || {});
  const recs = { aaaa1111: head(), bbbb2222: head({ links: [{ id: "l1", to: "aaaa1111" }] }), dddd4444: { of: "aaaa1111", title: "Drawn" }, eeee5555: { of: "bbbb2222", title: "Of the linked" }, cccc3333: head() };
  const was = J(recs);
  const d0 = S.state("cccc3333", recs, { own: false, far: 0 });
  check(d0.state === "draft" && J(d0.dashboards) === "[]" && J(d0.linked) === "[]" && d0.elsewhere === 0 && J(S.stateSaid(d0)) === J(["Draft: nothing draws on this yet, so you can change anything."]),
    "DA4c1: a source by itself that nothing draws on is a draft, and says so in one sentence", J(d0));
  const u1 = S.state("aaaa1111", recs, { own: false, far: 2 });
  check(u1.state === "use" && J(u1.dashboards) === J(["dddd4444", "eeee5555"]) && J(u1.linked) === J(["bbbb2222"]) && u1.elsewhere === 2 && S.stateSaid(u1).join("") === "In use: 2 dashboards, 1 linked data source and 2 charts on slides or other pages draw on this.",
    "DA4c1: in use by the dashboards drawn from it, the source linked with it and that one's dashboard (`readers`), and the charts elsewhere handed in", J(u1) + " " + S.stateSaid(u1).join(""));
  const u2 = S.state("cccc3333", recs, { own: true }), u3 = S.state("cccc3333", recs, { far: 1 });
  check(u2.state === "use" && J(u2.dashboards) === J(["cccc3333"]) && S.stateSaid(u2).join("") === "In use: 1 dashboard draws on this." && u3.state === "use" && S.stateSaid(u3).join("") === "In use: a chart on a slide or another page draws on this.",
    "DA4c1: a dashboard's own source is in use by that dashboard; one chart elsewhere is use too; one thing 'draws'", S.stateSaid(u2).join("") + " | " + S.stateSaid(u3).join(""));
  check(S.state("dddd4444", recs, {}).state === "use" && S.state("nope0000", recs, { far: 0 }).state === "draft" && J(recs) === was, "DA4c1: a drawn dashboard is asked as its source; an id not held is a draft; nothing handed in is changed");
  const r = S.record({ page: { id: "aaaa1111", title: "Sales", file: "sales.csv", alone: true }, data: head({ source: { file: "sales.csv", rows: 1, edits: { cells: 12, rows: 2, cols: 1 } } }), recs: recs, far: 0 });
  const r0 = S.record({ page: { id: "cccc3333", title: "Plan", file: "plan.csv", alone: true }, data: head() }), rt = S.record({ page: { id: "cccc3333", title: "Typed", file: "Typed figures", alone: true }, data: head({ typed: [["a"], ["1"]], source: { edits: { cells: 3 } } }), recs: recs });
  check(r.state === "use" && r.stateSaid.join("") === "In use: 2 dashboards and 1 linked data source draw on this." && r.edits === 15 && r.edited === "Edited by hand: 15 changes since the file was loaded." && r0.state === "" && r0.edits === 0 && r0.edited === "" && rt.state === "draft" && rt.edits === 0 && rt.edited === "",
    "DA4c1: the record gives the state where the kept records are handed in, and how often a file's source was edited by hand; a typed source and a record kept before say none", J([r.state, r.stateSaid, r.edits, r.edited, r0.state, rt.state, rt.edits]));
  check(S.edited({ source: { edits: { cells: 1 } } }) === 1 && S.editedSaid(1) === "Edited by hand: 1 change since the file was loaded." && S.edited({}) === 0 && S.editedSaid(0) === "", "DA4c1: one change is said as one; none says nothing");
  const T = [["Region", "Sales", "Note"], ["North", "10", "a"], ["South", "20", "b"], ["East", "30", "c"], ["West", "40", "d"]];
  const cp = () => T.map((x) => x.slice());
  const e0 = S.edits(T, cp());
  check(J(e0) === J({ cells: 0, rows: 0, cols: 0, out: { rows: 0, cols: 0 }, in: { rows: 0, cols: 0 } }) && J(S.editsSaid(e0)) === J(["Nothing was changed."]), "DA4c1: the same cells are no change", J(e0));
  const a1 = cp(); a1[1][1] = "11"; a1[4][2] = "z"; a1[0][2] = "Remark";
  const e1 = S.edits(T, a1);
  check(e1.cells === 3 && e1.rows === 0 && e1.cols === 0 && S.editsSaid(e1).join("") === "3 cells changed.", "DA4c1: cells typed over, a heading too, count a cell each", J(e1));
  const a2 = cp(); a2.splice(2, 1); a2[3][1] = "41";
  const e2 = S.edits(T, a2);
  check(e2.cells === 1 && e2.rows === 1 && e2.out.rows === 1 && e2.in.rows === 0 && e2.cols === 0 && S.editsSaid(e2).join("") === "1 cell changed, 1 row deleted.", "DA4c1: a row deleted counts once, never as its cells, beside a cell changed further down", J(e2));
  const a3 = cp().map((x) => [x[0], x[2]]); a3.splice(1, 2);
  const e3 = S.edits(T, a3);
  check(e3.cells === 0 && e3.rows === 2 && e3.cols === 1 && e3.out.cols === 1 && S.editsSaid(e3).join("") === "2 rows deleted, 1 column deleted.", "DA4c1: a column deleted counts once, and rows are set side by side over the columns both have", J(e3));
  const a4 = cp().map((x, i) => [x[0], i ? "" : "New", x[1], x[2]]); a4.splice(3, 0, ["Mid", "", "25", "m"]); a4.push(["Last", "", "1", "l"]);
  const e4 = S.edits(T, a4);
  check(e4.cells === 0 && e4.rows === 2 && e4.in.rows === 2 && e4.cols === 1 && e4.in.cols === 1 && S.editsSaid(e4).join("") === "2 rows added, 1 column added.", "DA4c1: rows and a column put in count once each", J(e4));
  const big = [["Id", "V"]]; for (let i = 0; i < 4999; i++) big.push(["r" + i, String(i)]);
  const big2 = big.filter((x, i) => i !== 2500).map((x) => x.slice()); big2[10][1] = "x"; big2[4000][1] = "y";
  const eb = S.edits(big, big2);
  check(eb.cells === 2 && eb.rows === 1 && eb.out.rows === 1, "DA4c1: at a sheet's 5,000 rows a row deleted between two cells changed is still one row and two cells", J(eb));
  check(J(S.edits(null, [["a"], ["1"]])) === J({ cells: 0, rows: 1, cols: 1, out: { rows: 0, cols: 0 }, in: { rows: 1, cols: 1 } }), "DA4c1: nothing before reads as everything put in, never a crash");
}

// 4q. a source's health kept with its head (step DA5b, decisions 9256 to 9261): the two counts by the record's own rule, cleaned when
// read back, on the home's tile in the words of PORTAL.datarules.head
{
  ["datarules-check-result-said.js", "datarules.js"].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), ctx)); const DR = ctx.window.PORTAL.datarules;
  const t5 = { cols: ["d0", "m0"], dims: { d0: ["North", "South", ""] }, sums: ["m0"], labels: { d0: "Region", m0: "Amount" }, rows: [[0, 5], [1, 7], [2, 1], [0, 2]],
    checks: [{ id: "given:d0", kind: "given", col: "d0" }, { id: "between:m0", kind: "between", col: "m0", min: 0, max: 10 }] }, w5 = J(t5);
  const h5 = S.health(t5), iss = DR.check(t5, DR.clean(t5.checks)), rec5 = S.record({ page: { id: "aaaa5555", title: "Orders", file: "o.csv" }, data: t5, check: (tb, cs) => S.issuesOf(t5, tb, cs) });
  check(J(h5) === J({ pass: 1, found: 1 }) && J(h5) === J(DR.health(iss)) && J(h5) === J(rec5.health) && J(t5) === w5, "DA5b: a whole record's health is the record's own (one check passes, one found something); nothing handed in changed", J([h5, rec5 && rec5.health]));
  check(S.health(Object.assign({}, t5, { checks: [] })) === null && S.health(Object.assign({}, t5, { rows: { n: 4, parts: 1 } })) === null && S.health(null) === null && S.health({ cols: [], rows: [] }) === null, "DA5b: no check kept, a head, nothing or no column gives no health");
  // a source with a column of the reader's own (decision 9257, mended): its checks worked out on the table the page shows, the own column's too
  const t6 = Object.assign({}, t5, { calc: [{ id: "1", kind: "calc", name: "Twice", a: "m0", op: "*", num: 2 }], checks: t5.checks.concat([{ id: "between:f1", kind: "between", col: "f1", min: 0, max: 10 }]) }), w6 = J(t6);
  const h6 = S.health(t6), rec6 = S.record({ page: { id: "aaaa6666", title: "Orders", file: "o.csv" }, data: t6, check: (tb, cs) => S.issuesOf(t6, tb, cs) }), want6 = DR.health(DR.check(S.derive(t6), DR.clean(t6.checks)));
  check(J(h6) === J({ pass: 1, found: 2 }) && J(h6) === J(want6) && J(rec6.health) === J(h6) && J(rec6.issues.map((x) => [x.id, x.n])) === J([["given:d0", 1], ["between:m0", 0], ["between:f1", 1]]) && J(t6) === w6,
    "DA5b: a source with a column of the reader's own has its health like any other, worked out on the table the page shows (its own column's check finds its row); the record says the same; nothing handed in changed", J([h6, rec6 && rec6.health]));
  check(J(S.healthOf(JSON.parse(J(h5)))) === J(h5) && S.healthOf({ pass: 0, found: 0 }) === null && S.healthOf({ pass: "1", found: 0 }) === null && S.healthOf({ pass: -1, found: 2 }) === null && J(S.healthOf({ pass: 2.7, found: 1, x: "<b>" })) === J({ pass: 2, found: 1 }), "DA5b: a kept health is read back as two counts alone");
  const g5 = S.tiles([Object.assign({}, r4, { health: h5 }), Object.assign({}, r1, { id: "bbbb2222", route: "data-bbbb2222", health: { pass: 3, found: 0 } }), Object.assign({}, r1, { id: "cccc3333", route: "data-cccc3333" })], {})[0].tiles;
  check(g5[0].health === DR.head(h5) && g5[0].health === "1 check found something" && g5[0].found === true && g5[1].health === "All checks pass" && g5[1].found === false && g5[2].health === "" && g5[2].found === false,
    "DA5b: a tile says its health in the words of PORTAL.datarules.head, found where something was; a source with no check kept says nothing more", J(g5.map((t) => [t.health, t.found])));
  check(!S.attn && !/srcFound|paintBell/.test(fs.readFileSync(path.join(ROOT, "templates", "shell", "documents.js"), "utf8") + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-keeping", "src", "documents-backup.ts"), "utf8") + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-links", "src", "documents-formulas-across-sources.ts"), "utf8")), "CL7: nothing lists a source's health in a bell any more (the group \"In the data\" left the code with Needs attention, observation 477)");
  const docs5 = fs.readFileSync(path.join(ROOT, "templates", "shell", "documents.js"), "utf8") + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-keeping", "src", "documents-backup.ts"), "utf8") + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-links", "src", "documents-formulas-across-sources.ts"), "utf8"), ing5 = fs.readFileSync(path.join(ROOT, "..", "packages", "ground-keeping", "src", "ingest-browser-store-unsaved.ts"), "utf8");
  check(/S\.health && whole \? S\.health\(record\.data\)/.test(ing5) && /PORTAL\.sources\.issuesOf\(d, table, checks\)/.test(docs5) && !/DR\.check\(table, checks\)/.test(docs5), "DA5b: every keep works the health out by the one rule beside the head, and the page's record asks the same rule for its issues");
}

// 4p. A file's table worked as a look (step DA4e1, decisions 9240 to 9249): the look as values by the columns' keys, the columns as the
// grid draws them, and every act values in, values out; nothing reads a row
{
  const L = S.look, K = ["a", "b", "c", "d"];
  check(J(L.clean(null, K)) === "{}" && J(L.clean({ order: K, hide: [], cw: {}, hold: 0, rows: "normal" }, K)) === "{}", "DA4e1: a table as its file gives it keeps no look at all");
  check(J(L.apply(K, null)) === J({ cols: K.map((k, i) => ({ key: k, at: i, w: 0 })), hold: 0, rows: "normal", hidden: [] }), "DA4e1: with no look the grid draws every column in the file's order, none sized, none held, rows as today", J(L.apply(K, null)));
  const h1 = L.hide(null, K, "b");
  check(J(h1) === J({ hide: ["b"] }) && J(L.apply(K, h1).cols.map((c) => c.at)) === "[0,2,3]" && J(L.apply(K, h1).hidden) === J(["b"]), "DA4e1: a column hidden is left out of what is drawn and named as hidden; the others keep their place in the file", J(L.apply(K, h1)));
  check(J(L.show(h1, K, "b")) === "{}" && J(L.showAll(L.hide(h1, K, "c"), K)) === "{}", "DA4e1: shown again, and Show all, leave no look behind");
  let all = null; K.forEach((k) => { all = L.hide(all, K, k); });
  check(all.hide.length === 3 && L.apply(K, all).cols.length === 1 && J(L.clean({ hide: K }, K)) === "{}", "DA4e1: the last column shown is never hidden", J(all));
  const m1 = L.move(null, K, "d", 0), m2 = L.move(null, K, "a", 4), m3 = L.move(null, K, "b", 1), m4 = L.move(null, K, "b", 2);
  check(J(m1.order) === J(["d", "a", "b", "c"]) && J(m2.order) === J(["b", "c", "d", "a"]) && J(m3) === "{}" && J(m4) === "{}", "DA4e1: a column moved stands before the column at its new place (past the last: at the end); dropped where it stands, nothing is kept", J([m1, m2, m3, m4]));
  const mh = L.move(L.hide(null, K, "b"), K, "d", 1);
  check(J(L.apply(K, mh).cols.map((c) => c.key)) === J(["a", "d", "c"]) && J(L.apply(K, L.show(mh, K, "b")).cols.map((c) => c.key)).indexOf('"b"') > 0, "DA4e1: a move counts the columns shown, and a hidden column keeps a place for when it is shown again", J(mh));
  check(J(L.move(m1, K, "d", 4)) === "{}", "DA4e1: moved back to the file's order, the order is let go");
  const s1 = L.size(null, K, "c", 2.345), s2 = L.size(null, K, "c", 99), s3 = L.fit(null, K, "c", 9), s4 = L.fit(null, K, "c", 1.2);
  check(s1.cw.c === 2.35 && s2.cw.c === 12 && L.size(null, K, "c", 0.01).cw.c === 0.4 && s3.cw.c === 4 && s4.cw.c === 1.2 && L.FIT === 4 && J(L.size(s1, K, "c", 0)) === "{}", "DA4e1: a width is inches, between 0.4 and 12; a fit never passes 4 inches by itself; no width: as wide as it needs", J([s1, s2, s3, s4]));
  check(L.apply(K, s1).cols[2].w === 2.35 && L.apply(K, s1).cols[0].w === 0, "DA4e1: the grid is handed each column's width, 0 where it has none of its own");
  const o1 = L.hold(null, K, 2);
  check(o1.hold === 2 && L.apply(K, o1).hold === 2 && L.hold(null, K, 9).hold === 3 && J(L.hold(o1, K, 0)) === "{}" && J(L.hold(null, K, -3)) === "{}", "DA4e1: the columns up to a place are held, never all of them; held to none lets go", J(o1));
  check(L.hide(o1, K, "a").hold === 1 && L.hide(o1, K, "d").hold === 2, "DA4e1: a held column hidden takes its place in the count with it; one hidden after them leaves them held");
  check(L.rows(null, K, "compact").rows === "compact" && L.rows(null, K, "tall").rows === "tall" && J(L.rows({ rows: "tall" }, K, "normal")) === "{}" && J(L.rows(null, K, "huge")) === "{}", "DA4e1: rows are Compact, Normal or Tall, and Normal keeps nothing");
  // a newer file: the look follows the columns' keys; a column that is gone drops out, a new one stands after those in the order
  const big = { order: ["d", "c", "b", "a"], hide: ["b"], cw: { a: 2, b: 3 }, hold: 2, rows: "tall" }, K2 = ["a", "c", "d", "e"];
  check(J(L.clean(big, K2)) === J({ order: ["d", "c", "a", "e"], cw: { a: 2 }, hold: 2, rows: "tall" }), "DA4e1: under a newer file the look is kept by the columns' keys, a column that is gone drops out of it and a new one stands last", J(L.clean(big, K2)));
  check(J(L.clean(big)) === J(big) && J(L.clean({ order: [1, "a", "a", null], hide: "x", cw: { a: "wide", b: -1, c: 1 }, hold: "2", rows: 7, more: "<b>" })) === J({ order: ["a"], cw: { c: 1 }, hold: 2 }), "DA4e1: without the columns only the look's shape is cleaned: values, nothing else kept", J(L.clean({ order: [1, "a", "a", null], hide: "x", cw: { a: "wide", b: -1, c: 1 }, hold: "2", rows: 7, more: "<b>" })));
  const frozen = JSON.stringify(big); L.hide(big, K, "a"); L.move(big, K, "a", 0); L.size(big, K, "a", 5); L.hold(big, K, 1); L.rows(big, K, "compact"); L.showAll(big, K);
  check(JSON.stringify(big) === frozen, "DA4e1: an act never changes the look handed in");
  check(J(L.apply([{ key: "a" }, { key: "b" }], { hide: ["a"] }).cols) === J([{ key: "b", at: 1, w: 0 }]), "DA4e1: the columns may be handed as values with a key");
  // Download "With its values" follows the page: the columns it shows, in its order; "As a template" the file's own
  const T = { cols: ["a", "b", "c"], labels: { a: "A", b: "B", c: "C" }, rows: [[1, 2, 3], [4, 5, 6]], dims: {}, sums: ["a", "b", "c"] }, shown = L.apply(T.cols, L.move(L.hide(null, T.cols, "b"), T.cols, "c", 0)).cols.map((c) => c.key);
  const dv = S.sheet(T, { table: T, cols: shown }), dc = S.sheet(T, { table: T, cols: shown, at: (c) => T.rows.map((r) => r[c]) });
  check(J(dv.head) === J(["C", "A"]) && J(dv.rows) === J([[3, 1], [6, 4]]) && J(dc.rows) === J(dv.rows) && dv.said.cols === 2 && J(S.sheet(T, { template: true, cols: shown }).head) === J(["A", "B", "C"]) && J(S.sheet(T, { table: T }).head) === J(["A", "B", "C"]), "DA4e1: a download with its values holds the columns the page shows in the page's order (a column handed by its place in the table); a template, and a download that names no columns, hold every column", J([dv, dc.rows]));
  // at volume: 50 columns, every act visits the columns alone (no row is handed in at all)
  const K50 = []; for (let i = 0; i < 50; i++) K50.push("c" + i);
  let l50 = null; for (let i = 0; i < 50; i++) l50 = L.move(l50, K50, "c" + i, 0);
  check(J(L.apply(K50, l50).cols.map((c) => c.at)) === J(K50.map((k, i) => 49 - i)), "DA4e1: fifty columns turned round one by one stand in the order they were put");
}

// 4q. what more a column's card says (step DC1, decisions 9288 to 9297): where a column is used, its formula, where it comes from; small
// records, the answers known, no row handed in (every source is a head)
{
  const head = (o) => Object.assign({ rows: { n: 9, parts: 1 }, avg: [], month: "" }, o), tile = (id, m, dims, more) => Object.assign({ type: "kpi", id, form: "bars", m, dims }, more || {});
  const orders = head({ title: "Orders", cols: ["month", "d1", "d2", "d3", "m1", "m2", "m3"], month: "month", dims: { d1: ["N", "S", "E"], d2: ["A"], d3: ["x"] }, sums: ["m1", "m2", "m3"], filters: ["d1"],
    labels: { month: "Month", d1: "Region", d2: "Product", d3: "Note", m1: "Sales", m2: "Cost", m3: "Weight" }, names: { d1: { from: "Region", to: "Area" } },
    calc: [{ id: "c1", kind: "group", name: "Coast", of: "d1", map: { N: "Cold", S: "Warm", E: "Warm" }, rest: "Other" }, { id: "c2", kind: "band", name: "Sizes", of: "m1", edges: [100, 5000] }, { id: "c3", kind: "calc", name: "Margin", a: "m1", op: "-", b: "m2", num: null }, { id: "c4", kind: "calc", name: "Third", a: "m2", op: "/", b: "", num: 3 }],
    links: [{ id: "k1", to: "targ0001", a: "d1", b: "d9" }] });
  const recs = { orde0001: orders, dash0001: { of: "orde0001", title: "Sales", filters: ["d1"] }, dash0002: { of: "orde0001", title: "Views", filters: [] },
    targ0001: head({ title: "Targets", cols: ["d9", "m9"], dims: { d9: ["N"] }, sums: ["m9"], labels: { d9: "Area", m9: "Target" } }), plan0001: head({ title: "Plan", cols: ["d5", "m5"], dims: { d5: ["A"] }, sums: ["m5"], labels: { d5: "Product", m5: "Hours" }, links: [{ id: "z", to: "orde0001", a: "d5", b: "d2" }] }), othe0001: head({ title: "Other", cols: ["d7"], dims: { d7: ["A"] }, labels: { d7: "product " }, sums: [] }) };
  const pages = [["orde0001", 1], ["dash0001"], ["dash0002"], ["targ0001", 1], ["plan0001"], ["othe0001", 1]].map(([id, alone]) => ({ id, name: recs[id].title, alone: !!alone }));
  const o = { recs, pages, open: { dash0001: [{ id: "a", kpi: { form: "bars", m: "m1", dims: ["d1"] } }], dash0002: [{ id: "b", kpi: { form: "figure", m: "m2" } }], plan0001: [{ id: "p", kpi: { form: "bars", m: "jz_m1", dims: ["d5"] } }] },
    kept: { "page-dash0002": { v: 3, star: "vaaaa", views: [{ id: "vaaaa", name: "First", items: [tile("t1", "m1", ["d2"], { tab: "Detail", title: "d3" }), tile("t2", "rows", ["d2"], { f: { d1: ["N"], d2: ["d3"] } }), { type: "far", id: "t3", from: "page-dash0001", std: "a" }] }, { id: "vbbbb", name: "Later", items: [tile("t4", "m2", ["d1"])], st: 1, f: { months: [], F: { d2: ["A"] } } }] } },
    places: [{ href: "#slide-s1", name: "Slide 2", doc: "Review", v: [{ objs: [{ k: "chart", from: "page-orde0001", kpi: { form: "line", m: "m2", dims: ["month"], title: "Cost by month" } }, { k: "text", t: "d3" }] }] }, { href: "#slide-s2", name: "Table", doc: "", v: [{ objs: [{ k: "table", ln: { s: "orde0001", h: "1" } }] }] }, { href: "#home", name: "Home", doc: "", v: { x: [{ t: "far", from: "page-dash0001", std: "a", name: "By area" }] } }] };
  const was = J([o]), rec = S.record({ page: { id: "orde0001", title: "Orders", file: "o.csv", alone: true }, data: orders }), U = (k, x) => S.uses(rec, k, Object.assign({}, o, x));
  const quiet = { places: [], kept: {}, open: {}, recs: Object.assign({}, recs, { orde0001: Object.assign({}, orders, { filters: ["d1"] }), dash0002: undefined }) }; delete quiet.recs.dash0002;
  check(J(U("m3", quiet)) === J({ dashboards: [], places: [], joins: [], columns: [], formulas: [], none: true }) && S.uses(rec, "gone", o) === null && S.uses(null, "m1", o) === null, "DC1: a column nothing draws on says so, one that is not there has no answer", J(U("m3", quiet)));
  const m1 = U("m1"), d1 = U("d1"), d2 = U("d2"), m2 = U("m2"), mon = U("month");
  check(J(m1.dashboards) === J([{ key: "page-dash0001", name: "Sales", tabs: [{ tab: "", as: ["measure"] }], filter: false, views: [], charts: [""] }, { key: "page-dash0002", name: "Views", tabs: [{ tab: "Detail", as: ["measure"] }, { tab: "", as: ["measure"] }], filter: false, views: [], charts: ["d3", ""] }, { key: "page-plan0001", name: "Plan", tabs: [{ tab: "", as: ["measure"] }], filter: false, views: [], charts: [""] }]),
    "DC1: a figure is used by each dashboard whose tile adds it up, by tab; by a chart of another dashboard shown there; and, joined, by the other source's dashboard", J(m1.dashboards));
  check(J(d1.dashboards.map((x) => [x.name, x.tabs, x.filter, x.views])) === J([["Sales", [{ tab: "", as: ["grouping"] }], true, []], ["Views", [{ tab: "", as: ["grouping", "filter"] }], false, ["Later"]]]), "DC1: a grouping is used as a grouping, as a chart's own filter, as a filter of the page, in a saved view not shown at first", J(d1.dashboards));
  check(d2.dashboards.length === 1 && J(d2.dashboards[0].views) === J(["Later"]) && J(d2.dashboards[0].tabs.map((x) => x.tab)) === J(["Detail", ""]) && mon.dashboards.every((x) => x.filter || x.key === "page-plan0001") && mon.dashboards.length === 2, "DC1: a view's own filters count, a page's filters are its own list, the month is always one", J([d2.dashboards, mon.dashboards]));
  check(U("d3").none === false && U("d3").dashboards.length === 0 && J(U("d3").places.map((x) => x.href)) === J(["#slide-s2"]), "DC1: a title, words on a slide and a filter's value that happen to read as a column's key are no use of it", J(U("d3")));
  check(J(m2.places) === J([{ href: "#slide-s1", name: "Slide 2", doc: "Review", what: [{ is: "chart", name: "Cost by month" }] }, { href: "#slide-s2", name: "Table", doc: "", what: [{ is: "table", name: "" }] }]) && J(d1.places.map((x) => [x.href, x.what[0].name])) === J([["#slide-s2", ""], ["#home", "By area"]]), "DC1: a chart on a slide by its description, a table linked to the source, a dashboard's own chart on the home named by its id", J([m2.places, d1.places]));
  check(J(d1.joins) === J([{ id: "targ0001", name: "Targets" }]) && J(d2.joins) === J([{ id: "plan0001", name: "Plan" }]) && m1.joins.length === 0, "DC1: the joins made by a column, the source's own and another's with it", J([d1.joins, d2.joins]));
  check(J(m1.columns) === J([{ key: "gc2", name: "Sizes" }, { key: "fc3", name: "Margin" }]) && J(d1.columns) === J([{ key: "gc1", name: "Coast" }]), "DC1: the columns of one's own that read it", J([m1.columns, d1.columns]));
  check(J(U("gc1").dashboards.map((x) => [x.name, x.filter])) === J([["Sales", true], ["Views", true]]) && U("fc4", quiet).none, "DC1: a grouping of one's own starts as a filter of every page of the source, as its dashboards show it", J(U("gc1").dashboards));
  const f1 = S.formula(orders, "gc1"), f2 = S.formula(orders, "gc2"), f3 = S.formula(orders, "fc3"), f4 = S.formula(orders, "fc4"), T = (f) => f.say.map((x) => typeof x === "string" ? x : "[" + x.n + "]").join("");
  check(T(f1) === "Puts the values of [Area] into 2 groups." && J(f1.made) === J([{ name: "Cold", of: ["N"] }, { name: "Warm", of: ["S", "E"] }]) && f1.rest === "Other" && J(f1.reads) === J(["d1"]), "DC2: Combine values says what this very column does (its column by the name it shows), with its groups and the column it reads", J(f1));
  check(T(f2) === "Sorts [Sales] into 3 ranges." && J(f2.made.map((x) => x.name)) === J(["Below 100", "100 to 5,000", "5,000 and above"]) && J(f2.made.map((x) => x.name)) === J(S.derive(Object.assign({}, orders, { rows: [] })).dims.gc2), "DC1: Ranges of a figure, its ranges the very names the table shows", J(f2));
  check(T(f3) === "[Sales] minus [Cost], worked out for every row." && J(f3.reads) === J(["m1", "m2"]) && T(f4) === "[Cost] divided by 3, worked out for every row." && S.formula(orders, "m1") === null, "DC1: Calculate says its two figures, or its figure and number, by its own sign; a column of the file has no formula", J([f3, f4]));
  check(J(S.columnLine("group", null)) === J(["Puts several values of one column under one name."]) && J(S.columnLine("calc", null)) === "[]", "DC1: the window Add a column's line is the same rule, its example as before");
  const L = S.linkable(S.heads("orde0001", "Orders", orders), ["targ0001", "plan0001", "othe0001"].map((id) => S.heads(id, recs[id].title, recs[id]))).offers, og = S.origin(rec, "d2", L, d2.joins), od = S.origin(rec, "d1", L, d1.joins), oo = S.origin(rec, "gc1", L);
  check(J(og) === J({ at: 3, of: 11, was: "", own: false, file: "o.csv", same: [{ id: "othe0001", name: "Other" }] }) && od.was === "Region" && od.same.length === 0 && oo.own && oo.file === "" && oo.at === 8 && S.origin(rec, "gone", L) === null, "DC1: where it comes from: its place, the file's heading where renamed, the file, a column of one's own, the sources it could be joined with and is not yet", J([og, od, oo]));
  // what would lose a column whose key goes (step DC2): the first chart, filter or view, by name
  const no = { dashboards: [], places: [] }, D = (x) => ({ dashboards: [Object.assign({ name: "Sales", charts: [], views: [], filter: false }, x)], places: [] });
  check(S.needed(m1) === "A chart on Sales would lose this column." && S.needed(m2) === "The chart \u201cCost by month\u201d on Slide 2 would lose this column." && S.needed(D({ charts: ["By team"] })) === "The chart \u201cBy team\u201d on Sales would lose this column." && S.needed(D({ filter: true })) === "A filter of Sales would lose this column."
    && S.needed(D({ views: ["Later"] })) === "The saved view \u201cLater\u201d of Sales would lose this column." && S.needed({ dashboards: [], places: m2.places }) === "The chart \u201cCost by month\u201d on Slide 2 would lose this column." && S.needed({ dashboards: [D({ filter: true }).dashboards[0], Object.assign({}, D({ charts: ["By team"] }).dashboards[0], { name: "Second" })], places: [] }) === "The chart \u201cBy team\u201d on Second would lose this column." && S.needed(no) === "" && S.needed(null) === "", "DC2: what would lose a column is said in one sentence that names the chart, else the filter or the saved view; nothing where nothing draws on it", J([S.needed(m1), S.needed(m2)]));
  check(J([o]) === was, "DC1: nothing handed in is changed");
  // DH3 (decision 9299): how many things elsewhere draw on each source, by the same walk of the same places
  const n0 = S.elsewhere(o.places.map((x) => x.v)), slide = (...objs) => [{ objs }], ch = (id) => ({ k: "chart", from: "page-" + id, kpi: { form: "bars", m: "m1", title: "page-othe0001" } });
  check(J(n0) === J({ orde0001: 2, dash0001: 1 }) && J(S.elsewhere([])) === "{}" && J(S.elsewhere(null)) === "{}", "DH3: what draws on a source elsewhere is counted by source in one walk: a chart on a slide, a table linked to it, a dashboard's chart on the home", J(n0));
  const st = (v) => S.state("othe0001", { othe0001: recs.othe0001 }, { own: false, far: S.elsewhere([v]).othe0001 }).state;
  check(st(slide(ch("othe0001"))) === "use" && st(slide({ k: "table", ln: { s: "othe0001", h: "1" } })) === "use" && st(slide({ k: "text", paras: [{ runs: [{ t: "9", fg: { from: "page-othe0001", kpi: { m: "rows" } } }] }] })) === "use" && st(slide()) === "draft" && st(slide(ch("orde0001"))) === "draft" && st(slide({ k: "shape", ln: "FF0000", t: '"from":"page-othe0001"' })) === "draft",
    "DH3: one chart, one linked table or one live figure on a slide and nothing else is in use; taken away it is a draft; another source's chart and words that read like one are no use");
  const docs9 = fs.readFileSync(path.join(ROOT, "templates", "shell", "documents.js"), "utf8") + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-keeping", "src", "documents-backup.ts"), "utf8") + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-links", "src", "documents-formulas-across-sources.ts"), "utf8"), src9 = fs.readFileSync(path.join(ROOT, "templates", "sources.js"), "utf8") + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-counting", "src", "sources-columns-changes-headings.ts"), "utf8") + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-formulas", "src", "sources-workbook-formulas.ts"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "sources-columns-changes-headings.js"), "utf8");
  check((docs9.match(/srcPlaces\(/g) || []).length === 3 && /PORTAL\.sources\.elsewhere\(/.test(docs9) && !/split\('"from":"'/.test(docs9) && (src9.match(/typeof v\.from === "string"/g) || []).length === 1, "DH3: one list of places and one walk, asked by the count and by a column's card; no search of the kept text");
}

// 4r. the card's deeper profile and what changed of a column (step DC2, decisions 9330 to 9340): the one profile's dearer facts in words,
// where their rows can be shown or a check says the same already; the cells changed by hand of each column, a rename, the newest file
{
  const Pf = ctx.window.PORTAL.profile, rows = [], ids = [], names = ["North", "north", "NORTH", "South East", ""], amt = [-5, 0, 0, 10, 11, 12, 13, 14, 15, 9000, null];
  for (let i = 0; i < 22; i++) { if (i < 21) ids.push("A" + i); rows.push([i < 21 ? i : 0, i % 5, i < 11 ? amt[i] : i, i % 2 ? "2026-01" : "2026-04"]); }
  const d = { rows, cols: ["d0", "d1", "m0", "month"], dims: { d0: ids.concat("Unused"), d1: names }, sums: ["m0"], avg: [], labels: { d0: "Order", d1: "Region", m0: "Sales", month: "Month" }, month: "month", words: { m0: [10] }, names: { d1: { from: "Region", to: "Area" } },
    source: { file: "o.csv", fresh: ["m0"], missing: ["d1"], edits: { cells: 4, rows: 0, cols: 0, by: { d1: 3, d0: 1 } } } };
  const rec = S.record({ page: { id: "ab12cd34", title: "Orders", file: "o.csv" }, data: d }), pr = Pf.of(d), o = { count: (n) => "n" + n, figure: (k, v) => "" + v }, was = J([d, rec, pr]);
  const of = (k, more) => S.deeper(rec, k, pr.by[k], Pf.more(d, k, pr.by[k]), Object.assign({}, o, more)), L = (l) => l.map((x) => [x.k, x.value, x.show || x.check || ""].join("|")).join(" ");
  check(L(of("d0")) === "twice|n1|twice short|A0| long|A10|" && L(of("d1")) === "short|North| long|South East|" && of("d1")[0].mine === true, "DC2: a column that names its rows says how many values stand more than once and shows them; a grouping its shortest and longest value, the reader's own words", L(of("d0")) + " / " + L(of("d1")));
  check(L(of("m0")) === "total|9246| mid|14| zero|n2| below|n1| far|n1|far words|n1|words" && L(of("month")) === "", "DC2: a figure says its total, middle value, zeros, below zero, far off and the cells that held words; a month none of these", L(of("m0")));
  check(!S.deeper(rec, "gone", pr.by.d0, {}, o).length && !S.deeper(rec, "d0", pr.by.d0, null, o).length, "DC2: no such column, or its dearer facts not worked out yet: nothing said");
  const ck = [{ id: "unique:d0", col: "d0", kind: "unique", n: 2 }, { id: "given:d1", col: "d1", kind: "given", n: 4 }, { id: "date:month", col: "month", kind: "date", n: 0 }], fx = (k, c) => S.column(rec, k, pr, Object.assign({ checks: c }, o)).facts.find((x) => x.k === "empty");
  check(of("d0", { checks: ck })[0].check === "unique:d0" && !of("d0", { checks: ck })[0].show && fx("d1", ck).check === "given:d1" && fx("d1", []).show === "empty" && fx("m0", ck).show === "empty" && !("show" in fx("d0", [])) && !("check" in fx("month", ck)), "DC2: where a check found the same rows the fact leads to it, else its rows can be shown; nothing to show where there are none", J([fx("d1", ck), fx("m0", ck)]));
  check(J(S.changes(rec, "d1")) === J([{ k: "cells", n: 3 }, { k: "was", name: "Region" }, { k: "missing" }]) && J(S.changes(rec, "m0")) === J([{ k: "fresh" }]) && J(S.changes(rec, "d0")) === J([{ k: "cells", n: 1 }]) && !S.changes(rec, "month").length && !S.changes(rec, "gone").length && !S.changes(null, "d0").length,
    "DC2: what changed of a column: its cells changed by hand, its heading before a rename, new with the newest file or not in it; nothing where there is nothing to say", J(S.changes(rec, "d1")));
  check(J([d, rec, pr]) === was, "DC2: nothing handed in is changed");
  // the cells changed by hand, column by column: followed by the heading through a save, also one written anew; never a guess
  const T = [["Order", "Region", "Sales"], ["a", "N", "1"], ["b", "S", "2"]], T2 = [["Order", "Area", "Sales"], ["a", "X", "1"], ["b", "S", "9"]], e = S.edits(T, T2);
  check(e.cells === 3 && J(e.at) === J([["Region", "Area", 2], ["Sales", "Sales", 1]]), "DC2: a save says how many cells changed in each column, a heading one of them", J(e.at));
  const lab = (l) => ({ cols: Object.keys(l), labels: l }), old = Object.assign(lab({ d0: "Order", d1: "Region", m0: "Sales" }), { source: { edits: { cells: 3, rows: 1, cols: 0, by: { d1: 1, d0: 2 } } } }), now = lab({ d0: "Order", d5: "Area", m0: "Sales" });
  check(J(S.editsKept(old, now, e)) === J({ cells: 6, rows: 1, cols: 0, by: { d0: 2, d5: 3, m0: 1 } }), "DC2: they add up save after save, a column followed to its new heading and key", J(S.editsKept(old, now, e)));
  old.source.edits = { cells: 3, rows: 0, cols: 0 }; const blind = S.editsKept(old, now, e); old.source = {}; const first = S.editsKept(old, now, e);
  check(blind.cells === 6 && !("by" in blind) && J(first.by) === J({ d5: 2, m0: 1 }), "DC2: cells changed before they were counted by column: the counts go on, no column says a figure; a source never edited starts now", J([blind, first]));
  const gone = S.editsKept(Object.assign({}, old, { source: { edits: { cells: 1, rows: 0, cols: 0, by: { d1: 1 } } } }), lab({ d0: "Order" }), S.edits([["Order", "Region"], ["a", "N"]], [["Order"], ["a"]]));
  check(J(gone) === J({ cells: 1, rows: 0, cols: 1, by: {} }), "DC2: a changed column taken out leaves the count by column known, with nothing of it", J(gone));
  // a long list of the rows that held words is cut by the store's one rule of parts, never held in the head; a short one stays there
  const n = 210000, big = { rows: Array.from({ length: n }, (x, i) => [i]), cols: ["m0", "m1"], dims: {}, sums: ["m0", "m1"], labels: {}, words: { m0: Array.from({ length: n }, (x, i) => i), m1: [4, 9] } }, bigRec = { data: big, name: "b.csv" }, cutd = S.parts(bigRec), hw = cutd.head.data.words;
  check(J(hw) === J({ m0: { n, parts: 3 }, m1: [4, 9] }) && S.pieces(cutd.head) === cutd.parts.length && S.bulk(bigRec).indexOf(big.words.m0) > 0 && J(S.whole(cutd.head, cutd.parts)) === J(bigRec), "DC2: a long list of the rows that held words stands in parts and comes back exactly; the head keeps a short one alone", J(hw));
  const dup = S.edits([["A", "", "a"], ["1", "2", "3"]], [["A", "", "a"], ["1", "5", "6"]]);
  check(J(dup.at) === J([["Column 2", "Column 2", 1], ["a 2", "a 2", 1]]), "DC2: an empty heading and one that stands twice are named as the file's reader names them", J(dup.at));
}

// 4s. the window Column kinds of a long list (step DK1, decisions 9354 to 9357): what shows, in what order, how many of each kind
{
  const c = (label, kind, ...vals) => ({ key: label, label, kind, vals }), L = [c("Units", "avg", "4"), c("month", "month", "2026-01"), c("Region 10", "dim", "North"), c("region 2", "dim", "South  East".replace("  ", " ")), c("Cost", "sum", "9"), c("Note", "off", "")], was = J(L), g = (o) => S.kindRows(L, o).map((x) => x.label).join();
  check(g({}) === "Units,month,Region 10,region 2,Cost,Note" && g({ sort: "az" }) === "Cost,month,Note,region 2,Region 10,Units" && g({ sort: "za" }) === "Units,Region 10,region 2,Note,month,Cost", "DK1: the file's order, A to Z (capitals do not count, numbers as numbers), Z to A", g({ sort: "az" }));
  check(g({ sort: "kind" }) === "month,Region 10,region 2,Cost,Units,Note", "DK1: by kind: month, groupings, figures added up, averaged, left out; equal ones as the file has them", g({ sort: "kind" }));
  check(g({ q: " REGION " }) === "Region 10,region 2" && g({ q: "south   east" }) === "region 2" && g({ q: "x" }) === "" && g({ only: "fig" }) === "Units,Cost" && g({ only: "fig", sort: "kind", q: "9" }) === "Cost", "DK1: found by its name or a sample value; one kind alone, a figure of either sort; the three together");
  check(J(S.kindCounts(L.map((x) => x.kind))) === J({ month: 1, dim: 2, fig: 2, off: 1 }) && S.KIND_SETS.length === 4 && J(L) === was, "DK1: how many there are of each kind; nothing handed in is changed");
}

// 4t. a formula that reads another data source (step FS2): its names, its values, where a column went, who reads whom, a loop
{
  vm.runInContext("PORTAL.formula = { fars: (t) => [...String(t).matchAll(/'#([a-z0-9]+)'\\[([a-z0-9_]+)\\]/g)].map((m) => [m[1], m[2]]) }", ctx);
  const P1 = { title: "Prices", source: { file: "p.csv" }, cols: ["d0", "month", "m0"], sums: ["m0"], dims: { d0: ["P1", "Not given", "P3"] }, labels: { d0: "Product ID", month: "From", m0: "Price" }, month: "month", rows: [[0, "2026-01", 12.5], [1, "", null], [2, "2026-03", 0]], calc: [{ id: "c1", kind: "calc", name: "Twice", op: "*", a: "m0", num: 2 }], names: { m0: { from: "Price", to: "Unit price" } } };
  const O1 = { title: "Orders", cols: ["d0", "m1"], sums: ["m1"], dims: { d0: ["P1"] }, labels: { d0: "Product ID", m1: "Price" }, month: "", rows: [[0, 12.5]], reads: [{ at: "m1", to: "prices01", key: "d0" }, { at: "m1", to: "prices01", key: "m0" }] }, D1 = { of: "orders01", title: "Board" }, recs = { prices01: P1, orders01: O1, board001: D1, other001: { title: "Other", cols: ["d0"], sums: [], dims: { d0: [] }, labels: { d0: "Team" }, month: "", rows: [] } }, was = J(recs);
  const off = S.offered("prices01", "Prices", Object.assign({}, P1, { rows: { n: 3, parts: 1 } }));
  check(J(off.cols.map((c) => [c.key, c.label])) === J([["d0", "Product ID"], ["month", "From"], ["m0", "Unit price"], ["fc1", "Twice"]]), "FS2: a source as a list names it: a renamed column by its name, the reader's own too; its head alone will do", J(off));
  const vals = (k, d) => J(S.columnOf(d || P1, k).vals); check(vals("d0") === J(["P1", null, "P3"]) && vals("month") === J(["Jan 2026", null, "Mar 2026"]) && vals("m0") === J([12.5, null, 0]) && vals("fc1").startsWith("[25,"), "FS2: a column's values, a row each: a name, a month as a sheet writes it, a figure (none stays none, never 0), a column of the reader's own", J([vals("d0"), vals("month"), vals("m0"), vals("fc1")]));
  const typed = Object.assign({}, P1, { typed: [["Product ID", "From", "Price"], ["P1", "5 Jan 2026", "12.5"], ["", "", ""], ["P3", "9 Mar 2026", "0"]] }), less = Object.assign({}, typed, { typed: typed.typed.concat([["Total", "", "12.5"]]) });
  check(vals("month", typed) === J(["5 Jan 2026", null, "9 Mar 2026"]) && vals("month", less) === vals("month"), "FS2: a typed source gives its own words, so a day stays its day; where a row is none of the table's (a total), the table's");
  check(S.keyNow(P1, "m0") === "m0" && S.keyNow(P1, "fc1") === "fc1" && S.keyNow(P1, "m9") === "" && S.keyNow(Object.assign({}, P1, { keys: { m7: "m8", m8: "m0", d5: "d5" } }), "m7") === "m0" && S.keyNow(Object.assign({}, P1, { keys: { d5: "d6", d6: "d5" } }), "d5") === "", "FS2: a column followed to its key of now, through several; one that is gone is none, a ring never hangs");
  check(J(S.needs("orders01", recs)) === J(["orders01", "prices01"]) && J(S.needs("orders01", recs, true)) === J(["orders01"]) && J(S.readers("prices01", recs)) === J(["prices01", "orders01", "board001"]) && S.state("prices01", recs, {}).state === "use" && S.state("orders01", { orders01: O1 }, {}).state === "draft", "FS2: a formula's source is needed and read by the one walk; it is in use; without it the figures there are still show");
  check(S.loops("prices01", "orders01", recs) && S.loops("prices01", "prices01", recs) && !S.loops("orders01", "prices01", recs) && !S.loops("a", "b", { b: { reads: [{ to: "c" }] }, c: { reads: [{ to: "b" }] } }), "FS2: a loop is found, through others too, and a ring that is not one's own never hangs");
  check(J(S.readBy("prices01", recs)) === J([{ id: "orders01", name: "Orders", cols: ["Price"], cells: false }]) && J(S.readBy("prices01", recs, "month")) === "[]" && S.readBy("prices01", recs, "m0").length === 1, "FS2: who reads it, by its columns' names; and one column of it");
  check(J(S.readsOf([{ c: 1, to: "prices01", key: "m0" }, { c: 1, to: "prices01", key: "m0" }, { c: 0, to: "orders01", key: "m1" }], ["Product ID", "Price"], O1, "orders01", recs)) === J([{ at: "m1", to: "prices01", key: "m0", name: "Prices", head: "Unit price" }]), "FS2: what is kept with the head: each once, by its own column's key, never a loop");
  const KN = S.known(O1.reads, recs), left = { orders01: Object.assign({}, O1, { reads: KN }) }, no0 = Object.assign({}, P1, { cols: ["d0", "month"], title: "Prices now" });
  check(J(KN.map((x) => [x.key, x.name, x.head])) === J([["d0", "Prices", "Product ID"], ["m0", "Prices", "Unit price"]]) && J(S.known(KN, {})) === J(KN) && J(S.gone(Object.assign({ prices01: P1 }, left))) === "[]" && J(S.gone(left)) === J([{ id: "prices01", key: "d0", name: "Prices", head: "Product ID" }, { id: "prices01", key: "m0", name: "Prices", head: "Unit price" }]) && J(S.gone(Object.assign({ prices01: no0 }, left)).map((x) => [x.key, x.name])) === J([["m0", "Prices now"]]) && J(S.gone({ orders01: O1 })) === "[]"
    && J(S.readsOf([{ c: 1, to: "prices01", key: "m0" }], ["Product ID", "Price"], O1, "orders01", left, KN)) === J([{ at: "m1", to: "prices01", key: "m0", name: "Prices", head: "Unit price" }]) , "FS2: what is read is kept with its names as they are; gone, the last ones stay, through a save too; a source that stands is said by its name of now");
  const rec = S.record({ page: { id: "orders01", title: "Orders", file: "o.csv", alone: true }, data: O1, recs }), gone = S.record({ page: { id: "orders01", title: "Orders", file: "o.csv", alone: true }, data: O1, recs: { orders01: O1 } }), U = S.uses(S.record({ page: { id: "prices01", title: "Prices", file: "p.csv", alone: true }, data: P1, recs }), "m0", { recs, pages: [{ id: "orders01", name: "Orders" }], kept: {}, open: {}, places: [{ href: "#slide-s1", name: "Slide 1", doc: "", v: [{ objs: [{ k: "table", rows: [[{ t: "7", fm: "=SUM('#prices01'[m0])" }], [{ t: "7", fm: "=SUM('#prices01'[m0])" }]] }] }] }] });
  check(J(rec.reads) === J([{ at: "m1", to: "prices01", name: "Prices", route: "data-prices01", cols: ["Product ID", "Unit price"] }]) && gone.reads[0].route === "" && J(U.formulas) === J([{ id: "orders01", name: "Orders", cols: ["Price"] }]) && U.places.length === 1 && U.places[0].what.length === 1, "FS2: the page says what its formulas read, one that is gone too; a column's card names the formulas and the slide's table that read it, each once", J([rec.reads, U.formulas, U.places]));
  check(J(S.elsewhere([{ rows: [[{ fm: "='#prices01'[m0]" }, { fm: "='#prices01'[d0]" }]] }])) === J({ prices01: 1 }) && !("reads" in S.copy(O1, "sheet", {})) && J(S.copy(O1, "file", {}).reads) === J(O1.reads) && J(recs) === was, "FS2: a table that reads a source counts once; a copy as a free sheet holds no formula and so reads none; nothing handed in is changed");
}

// 4u. step SV1: which row is the headings, a column without one, an empty cell, digits that are no figure
{
  vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", "ingest-file-plain-values.js"), "utf8") + "\n" + fs.readFileSync(path.join(ROOT, "templates", "ingest.js"), "utf8"), ctx); vm.runInContext("PORTAL.formula = { colAZ: function (c) { return String.fromCharCode(65 + c); } }", ctx);
  const H = ["Visit", "City", "Amount"], D = [["a1", "Lyon", "10", ""], ["a2", "Porto", "20", "late"], ["a3", "Oslo", "30", ""]], bare = [H.concat("")].concat(D), at = (rows, was, h) => S.headRow(was || H, h || 0, rows);
  check(at(bare) === 0 && S.headAt({ typed: bare }) === 2 && S.headAt({ typed: bare, source: { head: 0 } }) === 0 && S.headAt({}) === 0, "SV1: row 1 stays the headings though a row under it is fuller; a record that says nothing is read as its last save read it", J([at(bare), S.headAt({ typed: bare })]));
  check(at([["Report 2026", "", ""], H].concat(D)) === 1 && at([["A", "B", "C"], H].concat(D)) === 0 && at([["Place", "City", "Amount"]].concat(D)) === 0 && at([["x", "y", "z"]].concat(D)) === 0 && at(D) === 0, "SV1: a title put in over the headings: they are followed; a row as full as they are is the new one; headings typed anew, all of them too, stay where they are");
  check(at([["Title", "", ""], ["", "", "May"], H].concat(D), H, 2) === 2 && at([H].concat(D), H, 2) === 0, "SV1: headings further down stay there, and move up as the lines over them go");
  check(J([[["Visit", "City", "Amount", ""], ["a", "b", "1", "x"]], [["Visit", ""], ["a", "x"]], [["Visits of 2026", "", ""], ["Visit", "City", ""]], [["City"], ["Lyon"]], [["", ""], ["a", "b"]], []].map(S.headFirst)) === J([0, -1, -1, 0, -1, 0]),
    "SV1: a sheet started empty has its headings in its first row from its first save on; looked for further down only where that row holds one cell or none and a later one holds more");
  const none = (rows, known) => J(S.headless(rows, 0, { word: "Column", holds: (c) => rows.slice(1).some((r) => r[c]), known }));
  check(none(bare) === J([{ c: 3, name: "Column D" }]) && none([["A", "", "Column B", ""], ["1", "x", "2", ""]]) === J([{ c: 1, name: "Column C" }, { c: 3, out: true }]) && none(bare, (c) => (c === 3 ? "Column 4" : "")) === "[]", "SV1: a column with no heading that holds something is named by its letter, the next free one; one that holds nothing is left out; one the record knows keeps its name", none([["A", "", "Column B", ""], ["1", "x", "2", ""]]));
  const T = { cols: ["d0", "d1", "m0"], dims: { d0: ["Ann", "Not given"], d1: ["00012"] }, sums: ["m0"], labels: { d0: "Who", d1: "SKU", m0: "N" }, month: "", rows: [[0, 0, 1], [1, 0, null]] };
  check(J(S.cells(T)) === J([["Who", "SKU", "N"], ["Ann", "00012", "1"], ["", "00012", ""]]) && J(S.sheet(T, {}).rows) === J([["Ann", "00012", 1], ["", "00012", ""]]) && J(S.sheet(T, { template: true }).rows) === J([["Ann", "00012", 1], ["", "00012", ""]]) && T.dims.d0[1] === "Not given", "SV1: a cell empty in the file is empty in the sheet and in every download; noughts are kept; the record says Not given as before", J([S.cells(T), S.sheet(T, {}).rows]));
}

// 4v. step IN2: the day a date gave stands in the row after its columns, and what is grouped, drawn and counted is the month as before
{
  ctx.TextDecoder = TextDecoder; const IN = ctx.window.PORTAL.ingest, read = async (t, map) => (await IN.any("v.csv", new TextEncoder().encode(t), map)).data, months = (d) => J([d.cols, d.dims, d.rows.map((r) => r.slice(0, d.cols.length))]);
  const A = await read("Item,Date,Worth,Due\na,2026-02-15,10,2026-05-09 14:30\nb,2026-02-03,20,\nc,soon,5,2026-05-01\nd,2026-03-20,7,2026-06-02\n"), F = await read("Item,Date,Worth\na,2026-02-01,10\nb,2026-03-01,20\n"), M = await read("Item,Date,Worth\na,Jan 2026,10\nb,2026-03,20\n");
  check(J(A.said) === J(["month", "d1"]) && J(A.rows) === J([[0, "2026-02", 10, 0, 46068, 46151.60417], [1, "2026-02", 20, 1, 46056, null], [2, "", 5, 0, "soon", 46143], [3, "2026-03", 7, 2, 46101, 46175]]) && J(A.cols) === J(["d0", "month", "m0", "d1"]) && J(A.dims.d1) === J(["2026-05", "Not given", "2026-06"]) && !F.said && !M.said && F.rows[0].length === 3,
    "IN2: each date's day after its row's columns, words that are no day in its place; all of them the first of a month, or months, have none", J([A, F.said, M.said]));
  const said = J(S.cells(A)), D = { labels: Object.assign({}, A.labels) }, calc = Object.assign({}, A, { calc: [{ id: "x1", kind: "calc", name: "Twice", a: "m0", op: "*", num: 2 }] }), dv = S.derive(calc);
  check(said === J([["Item", "Date", "Worth", "Due"], ["a", "15 Feb 2026", "10", "9 May 2026 14:30"], ["b", "3 Feb 2026", "20", ""], ["c", "soon", "5", "1 May 2026"], ["d", "20 Mar 2026", "7", "2 Jun 2026"]]) && J(dv.rows[0]) === J([0, "2026-02", 10, 0, 20, 46068, 46151.60417]) && S.saidAt(dv, "month") === 5 && J(calc.rows[0]) === J(A.rows[0]),
    "IN2: a cell says its day; a column of one's own stands before the days", J([said, dv.rows[0]]));
  check(J(S.sheet(A, {}).rows.map((r) => r[1])) === J([{ v: 46068, d: 1 }, { v: 46056, d: 1 }, "soon", { v: 46101, d: 1 }]) && J(S.sheet(A, {}).rows[0][3]) === J({ v: 46151.60417, d: 2 }) && J(S.sheet(M, {}).rows.map((r) => r[1])) === J(["2026-01", "2026-03"]) && J(S.columnOf(Object.assign({}, A), "month").vals) === J(["15 Feb 2026", "3 Feb 2026", "soon", "20 Mar 2026"]),
    "IN2: the download writes a day as a day, its hour too, a month as before; a formula of another source reads the day", J([S.sheet(A, {}).rows, S.columnOf(A, "month")]));
  const old = await read("Item,Date,Worth,Due\na,2026-01,1,2026-05\n"), P = IN.page, al = P.align(old, A).data, ad = P.add(M, F), ad2 = P.add(old, al), rk = P.rekind(A, { month: "dim" }), rk2 = P.rekind(await read("Item,Note,Worth\na,15/02/2026,1\nb,x,3\nc,y,3\n"), { d1: "month" });
  check(J(al.said) === J(["month", "d1"]) && months(al) === months(A) && S.daysCome(old, al) && !S.daysCome(al, al) && !ad.said && J(ad2.rows[0].slice(-2)) === "[null,null]" && J(ad2.rows[1].slice(-2)) === J([46068, 46151.60417])
    && J(rk.said) === J([Object.keys(rk.labels).find((q) => rk.labels[q] === "Date"), "d1"]) && J(S.cells(rk).map((r) => r[S.cells(rk)[0].indexOf("Date")])) === J(["Date", "15 Feb 2026", "3 Feb 2026", "soon", "20 Mar 2026"]) && J(rk2.rows.map((r) => r.slice(-1)[0])) === J([46068, "x", "y"]),
    "IN2: the days go along with a newer file, with rows added to the end and with a column whose kind is changed; a source kept before has none until its next file", J([al, ad2.rows, rk, rk2]));
  const e = (t, f) => IN.day(t, f); check(J([e("2026-02-31"), e("31.12.2025"), e("02/15/2026", false), e("15 février 2026"), e("Jan 5, 2026 8:05 pm"), e("20260215"), e("46068"), e("202602"), e("Feb 2026"), e(46068.6), e("9 May 26")]) === J([null, 46022, 46068, 46068, 46027.83681, 46068, 46068, null, null, 46068, 46151]), "IN2: a day in every form the reader knows, none where there is no such day", J([e("2026-02-31"), e("31.12.2025"), e("02/15/2026", false), e("15 février 2026"), e("Jan 5, 2026 8:05 pm"), e("20260215"), e("46068"), e("202602"), e("Feb 2026"), e(46068.6), e("9 May 26")]));
}
// a figure's empty cell stands in no range (step OE1c, F350), wherever a nought would fall; with none empty the ranges are as they were
{
  const d = (rows, edges) => S.derive({ cols: ["d0", "m0"], dims: { d0: ["a"] }, sums: ["m0"], labels: { d0: "K", m0: "Units" }, month: "", rows, calc: [{ id: "c1", kind: "band", name: "Size", of: "m0", edges }] }), R = [[0, 5], [0, null], [0, 0], [0, 30], [0, 12], [0, null]], at = (x) => x.rows.map((r) => x.dims.gc1[r[2]]);
  check(J(at(d(R, [10, 30]))) === J(["Below 10", "Not given", "Below 10", "30 and above", "10 to 30", "Not given"]) && J(at(d(R, [-1, 0, 15.5]))) === J(["0 to 15.5", "Not given", "0 to 15.5", "15.5 and above", "0 to 15.5", "Not given"]) && J(d(R, [10, 30]).dims.gc1) === J(["Below 10", "10 to 30", "30 and above", "Not given"]) && J(d([[0, 5]], [10]).dims.gc1) === J(["Below 10", "10 and above"]), "OE1c: a cell with no figure stands under Not given, in no range", J([at(d(R, [10, 30])), at(d(R, [-1, 0, 15.5]))]));
}
// a column of the older window as the formula with the very same figures (step OE1c, 9941): a guard only where it divides by a nought; what a source would have no more (9942), its own columns that read a lost one among them
{
  const d = { cols: ["d0", "m0", "m1"], dims: { d0: ["a"] }, sums: ["m0", "m1"], labels: { d0: "K", m0: "A", m1: "B" }, month: "", rows: [[0, 4, 2], [0, 9, 3]] }, c = (op, b, num) => ({ id: "c1", kind: "calc", name: "C", a: "m0", op, b, num }), A = (x, rows) => S.asFormula(rows ? Object.assign({}, d, { rows }) : d, x);
  check(J([A(c("-", "m1")), A(c("*", "", 1.2)), A(c("+", "", -3)), A(c("/", "m1")), A(c("/", "m1"), [[0, 4, 0]]), A(c("-", "m1"), [[0, null, 1]]), A(c("*", "", 2), [[0, null, 1]]), A(c("/", "m1"), [[0, 4, 0], [0, 1, null]]), A(c("-", "m9")), A({ kind: "fm", fm: "={m0}" }), A({ kind: "group", of: "d0" })])
    === J(["={m0}-{m1}", "={m0}*1.2", "={m0}+(-3)", "={m0}/{m1}", '=IF(COUNT({m0},{m1})<2,"",IF({m1}=0,"",{m0}/{m1}))', "={m0}-{m1}", "={m0}*2", '=IF(COUNT({m0},{m1})<2,"",IF({m1}=0,"",{m0}/{m1}))', "", "={m0}", ""]), "OE1c: a column of two figures and a sign as its formula: plain, for an empty cell gives none by itself; a nought divides to nought where the data holds one", J(A(c("+", "", -3))));
  const old = Object.assign({}, d, { calc: [{ id: "c1", kind: "calc", name: "C", a: "m0", op: "-", b: "m1" }, { id: "c2", kind: "fm", name: "D", fm: "={fc1}*2", is: "sum" }, { id: "c3", kind: "group", name: "E", of: "d0", map: {} }] }), nw = Object.assign({}, old, { cols: ["d0", "m0"], sums: ["m0"], rows: [[0, 1]] });
  check(J(S.lost(old, nw)) === J(["m1", "fc1", "fc2"]) && J(S.lost(old, old)) === "[]", "OE1c: what a newer file would take away: its column, the one of one's own that reads it and the one that reads that one", J(S.lost(old, nw)));
}
// a column a formula of its own makes (step OE1): its values beside the rows, in parts where they are long; what it reads, in words and by key
{
  const N = 210000, d = { title: "T", cols: ["d0", "m0"], dims: { d0: ["N", "S"] }, sums: ["m0"], labels: { d0: "Region", m0: "Amount" }, month: "", rows: [[0, 2], [1, 4], [0, null]], names: { m0: { from: "Amount", to: "Sales" } }, calc: [{ id: "c1", kind: "fm", name: "Twice", fm: "={m0}*2", is: "sum" }, { id: "c2", kind: "fm", name: "Size", fm: '=IF({m0}>3,"big {m0}","")', is: "dim" }, { id: "c3", kind: "fm", name: "Share", fm: "={fc1}/SUM({fc1:})-{m0<}+SUM({m0^})", is: "avg" }, { id: "c4", kind: "fm", name: "Lost", fm: "={m9}", is: "sum" }], made: { c1: [4, 8, null], c2: [null, "big {m0}", null], c3: [0.3, 0.7, null] } };
  const D = S.derive(d); check(J(D.cols) === J(["d0", "m0", "fc1", "fc2", "fc3"]) && J(D.rows) === J([[0, 2, 4, 0, 0.3], [1, 4, 8, 1, 0.7], [0, null, null, 0, null]]) && J(D.dims.fc2) === J(["Not given", "big {m0}"]) && J(D.sums) === J(["m0", "fc1", "fc3"]) && J(D.avg) === J(["fc3"]) && d.rows[0].length === 2 && !d.avg, "OE1: a formula's column stands with the others by its values: added up, averaged, or a grouping; one whose column is gone stands aside", J([D.cols, D.rows, D.dims.fc2]));
  const F3 = S.formula(d, "fc3"), F2 = S.formula(d, "fc2"); check(F3.kind === "fm" && J(F3.reads) === J(["fc1", "m0"]) && F3.say.slice(1).map((q) => q.n || q).join("") === "=[Twice]/SUM([Twice, every row])-[Sales, the row above]+SUM([Sales, so far])" && J(F3.say.filter((q) => typeof q === "string")) === J(["Worked out for every row: ", ", every row", ", the row above", ", so far"]) && F2.say[1].n === '=IF([Sales]>3,"big {m0}","")', "OE1: its card says the formula with the columns' names as they are now", J([F3, F2]));
  const rec = S.record({ page: { id: "abcd1234", title: "T", file: "t.csv", alone: true }, data: d, recs: [], pages: [] }), U = S.uses(rec, "m0", { recs: { abcd1234: d }, pages: [], kept: {}, places: [], offers: [] }); check(J(U.columns.map((c) => c.key)) === J(["fc1", "fc2", "fc3"]) && !U.none, "OE1: the columns that read a column are said where it is used", J(U.columns));
  const long = { data: Object.assign({}, d, { rows: Array.from({ length: N }, (x, i) => [i % 2, i]), made: { c1: Array.from({ length: N }, (x, i) => i * 2), c2: [null, "x"] } }), name: "t.csv" }, cu = S.parts(long), hm = cu.head.data.made; check(J(hm) === J({ c1: { n: N, parts: 3 }, c2: [null, "x"] }) && S.pieces(cu.head) === cu.parts.length && S.bulk(long).includes(long.data.made.c1) && J(S.whole(cu.head, cu.parts)) === J(long), "OE1: its values are cut by the store's one rule of parts and come back exactly", J(hm));
  const A = S.adopt({ title: "T", cols: ["d0", "m0"], calcN: 1, calc: [d.calc[0]] }, { of: "x", title: "Board", calc: [Object.assign({}, d.calc[0])] }); check(A.base.calc.length === 1 && S.ownKey(d.calc[1]) === "fc2" && J(S.fmKeys(d.calc[2].fm)) === J(["fc1", "m0"]), "OE1: its key is one rule's");
}

// a renamed column is read by what its file called it (step OE1): a share stays a per cent, money leads; the name a person gives says nothing of what the figures are
{
  ctx.window.addEventListener = ctx.addEventListener = () => {}; vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "kpihost.js"), "utf8"), ctx); const H = ctx.window.PORTAL.kpiHost;
  const d = { title: "T", cols: ["d0", "m0", "m1", "m2"], dims: { d0: ["N", "S"] }, sums: ["m0", "m1", "m2"], avg: ["m0"], labels: { d0: "Region", m0: "Margin %", m1: "Hours", m2: "Sales" }, month: "", rows: [[0, 0.12, 5, 100], [1, 0.4, 7, 200]] }, N = Object.assign({}, d, { names: { m0: { from: "Margin %", to: "Profitability" }, m1: { from: "Hours", to: "Time" }, m2: { from: "Sales", to: "Total" } } });
  const see = (x) => { const D = H.described(S.derive(x)), m = D.measures; return [m.m0.pct, m.m0.of(S.derive(x).rows[1]), m.m2.filed || m.m2.label]; }, g = S.derive(N).labels;
  check(J(see(d)) === J([true, 40, "Sales"]) && J(see(N)) === J(see(d)) && J([g.m0, g.m1, g.m2]) === J(["Profitability", "Time", "Total"]), "OE1: a column renamed keeps what its file's heading said of it: a per cent, and that it is money, which leads", J([see(d), see(N)]));
  const F = Object.assign({}, d, { calc: [{ id: "c1", kind: "fm", name: "Share", fm: "={m2}/SUM({m2:})", is: "avg" }], made: { c1: [0.25, 0.75] } }), FD = S.derive(F), fm = H.described(FD).measures.fc1; check(fm.pct && fm.avg && fm.label === "Share" && fm.of(FD.rows[1]) === 75, "OE1: a column of a formula written as a per cent is one in every chart", J([fm]));
}

// RF1 (point F239; docs/briefs/RF1.md): a renamed column is found in a newer file by the name it was given and by the file's own, its key with its charts, filters and links the same
{
  const c6 = { window: {}, TextDecoder }; vm.createContext(c6); ["profile-findings-facts-said.js", "profile.js", "ingest-file-plain-values.js", "ingest.js"].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), Object.assign(c6, { PORTAL: c6.window.PORTAL || (c6.window.PORTAL = {}) })));
  const IN = c6.window.PORTAL.ingest, read = async (t, d) => (await IN.any("v.csv", new TextEncoder().encode(t), d ? { kinds: d.kinds, names: d.names } : undefined)).data, meet = async (d, t) => { const a = IN.page.align(d, await read(t, d)); return Object.assign(a.data, { gone: a.gone, fresh: a.fresh }); };
  const d0 = await read("Region,City,Margin %,Units\nNorth,Oslo,10,-4\nSouth,Rome,30,7\n,Riga,n/a,\n"), key = (d, l) => d.cols.find((k) => d.labels[k] === l), R = key(d0, "Region"), M = key(d0, "Margin %"), U = key(d0, "Units"); d0.names = { [R]: { from: "Region", to: "Place" }, [M]: { from: "Margin %", to: "Gain" } };
  { // HF9 (point F408): a column gone and back is the same column: its key, its place, never one's of another heading or kind
    const o = await read("Month,Shop,Kind,Sales,Costs\n2026-01,North,Pens,400,100\n2026-02,South,Ink,250,80\n"), g1 = await meet(o, "Month,Kind,Revenue,Costs\n2026-01,Pens,400,100\n2026-02,Ink,250,80\n"), g2 = await meet(g1, "Month,Kind,Costs\n2026-01,Pens,100\n2026-02,Ink,80\n"), bk = await meet(g2, "Month,Shop,Kind,Sales,Costs\n2026-01,North,Pens,400,100\n2026-02,South,Ink,250,80\n"), kd = await meet(g1, "Month,Kind,Sales,Costs\n2026-01,Pens,good,100\n2026-02,Ink,bad,80\n");
    check(J(bk.sums) === J(o.sums) && J(Object.keys(bk.dims)) === J(Object.keys(o.dims)) && Object.keys(o.labels).every((k) => bk.labels[k] === o.labels[k]) && J(bk.cols) === J(o.cols) && bk.gone.length === 0 && Object.keys(bk.lost).length === 1 && !kd.labels.m0 && kd.cols.every((k) => ["month", "d1", "m1"].includes(k) || o.cols.indexOf(k) < 0),
      "HF9: a column gone from two files and back has its own key and its own place again; one of the same heading and another kind is a new one", J([bk.sums, bk.dims, bk.labels, bk.lost, kd.labels]));
  }
  const shown = (d) => { const r = S.renamed(d), o = {}; r.cols.forEach((k) => { o[k] = r.labels[k]; }); return o; }, val = (d, i, k) => { const v = d.rows[i][d.cols.indexOf(k)]; return d.dims[k] ? d.dims[k][v] : v; };
  const a = await meet(d0, "Place,City,Gain,Units\nEast,Bonn,20,1\n"), b = await meet(a, "Region,City,Margin %,Units\nWest,Graz,40,2\n"), both = await meet(d0, "Place,Region,City,Gain,Units\nSquare,East,Bonn,20,1\n"), both2 = await meet(a, "Place,Region,City,Gain,Units\nSquare,East,Bonn,20,1\n");
  check(val(a, 0, R) === "East" && val(a, 0, M) === 20 && !a.fresh.length && !a.gone.length && J(a.avg) === J([M]) && shown(a)[R] === "Place" && val(b, 0, R) === "West" && shown(b)[R] === "Place" && shown(b)[M] === "Gain" && J(b.avg) === J([M]) && !b.fresh.length && a.cols.includes(U), "RF1: a newer file headed by a column's new name fills that column, and the one after it headed by the old name too; an average stays one", J([a.labels, a.avg, a.fresh, b.labels, b.avg]));
  const wt = (d) => S.record({ page: { id: "aa11aa11", title: "V", file: "v.csv", when: "2026-12-01T10:00:00Z" }, data: d }).renamed.map((x) => x.waits); check(J([wt(a), wt(b)]) === J([[false, false], [false, false]]), "RF1: a column a newer file has under its new name is not said to be missing from it", J([wt(a), wt(b)]));
  check([both, both2].every((d) => val(d, 0, R) === "East" && d.fresh.length === 1 && d.fresh[0] === "Place" && val(d, 0, key(d, "Place")) === "Square"), "RF1: a file that holds both: the file's own old heading is the column, the other a new one", J([both.labels, both2.labels, both2.fresh]));
  const lost = await meet(d0, "City,Units\nBonn,1\n"), found = await meet(lost, "Place,City,Units\nEast,Bonn,1\n"), ownIt = await meet(Object.assign({}, d0, { names: { [R]: { from: "Region", to: "City 2" } } }), "City 2,City,Margin %,Units\nEast,Bonn,5,1\n"), kd = Object.assign({}, d0, { kinds: { Units: "avg" }, avg: [M, U], names: { [U]: { from: "Units", to: "Pieces" } } }), pc = await meet(kd, "Region,City,Margin %,Pieces\nEast,Bonn,5,1\n"), pb = await meet(pc, "Region,City,Margin %,Units\nEast,Bonn,5,3\n");
  check(val(found, 0, R) === "East" && val(ownIt, 0, R) === "East" && J(pc.avg) === J([M, U]) && val(pc, 0, U) === 1 && J(pb.avg) === J([M, U]) && val(pb, 0, U) === 3, "RF1: a column that was missing comes back by its new name too; what the reader chose for it holds under both names", J([found.labels, ownIt.labels, pc.avg, pc.kinds, pb.avg, pb.kinds]));
}
// point F349 (decision 10026): how much of a joined source a figure covers, in words: "all of" only where every row of it was found
{ const C = S.covers || (() => "");
  check(C(4, 4, "Regions") === "all of Regions" && C(5, 4, "Regions") === "all of Regions" && C(3, 4, "Regions") === "3 of 4 rows of Regions found" && C(0, 4, "Regions") === "0 of 4 rows of Regions found" && C(0, 1, "Regions") === "0 of 1 row of Regions found"
    && C(1200, 250000, "Price list") === "1,200 of 250,000 rows of Price list found" && C(0, 0, "Regions") === "all of Regions" && C("{n}", 4, "Regions") === "{n} of 4 rows of Regions found" && C("{n}", 1234, "R") === "{n} of 1,234 rows of R found",
    "F349: a figure joined from another source says all of it only where every row of that source was found; else how many of its rows were, and the same words with the count left open for a downloaded page",
    J([C(4, 4, "Regions"), C(3, 4, "Regions"), C(0, 1, "Regions"), C(1200, 250000, "Price list"), C("{n}", 4, "Regions")])); }
// step HF5 (point F342): a kept sheet in which two rows of words stand at one row (a workbook without addresses read a part at a time, each part counted from the first row again) is told from the record alone
{
  const words = (n) => Array.from({ length: n }, (x, i) => ["L" + i, String(i)]), rec = (n, at, table) => Object.assign({ typed: words(n), sheet: Object.assign({ v: 2, n: at ? Math.max(...at) + 1 : n }, at ? { at } : null) }, table ? { cols: ["d0", "m0"], rows: words(table) } : null);
  const rise = (n, gap) => Array.from({ length: n }, (x, i) => i + Math.floor(i / gap)), fault = (n, k) => Array.from({ length: n }, (x, i) => (i < k ? i : i - k)), three = Array.from({ length: 10 }, (x, i) => i % 4);
  const sound = [rec(10), rec(10, rise(10, 3)), rec(1, [0]), rec(2, [5, 9]), { typed: words(3) }, { rows: [] }, null, { typed: words(3), sheet: { v: 2, at: [0, 1] } }].map((d) => S.piled(d));
  check(sound.every((x) => x === null), "a sound record is never said to be cut: no places kept, places that only rise (rows left empty between), one row, no sheet, a list of another length", J(sound));
  // rows written out of their order in the file (1, 2, 3, 5, 4, 6) each have a place of their own: that is no pile, and such a workbook is saved as any other (the reviewer's finding 1)
  const order = [rec(6, [0, 1, 2, 4, 3, 5]), rec(6, [5, 4, 3, 2, 1, 0]), rec(4, [9, 2, 7, 0])].map((d) => S.piled(d));
  check(order.every((x) => x === null), "rows that are only written out of their order are no pile: each has a place of its own", J(order));
  const cut = [S.piled(rec(60001, fault(60001, 33397))), S.piled(rec(10, three)), S.piled(rec(3, [0, 1, 1])), S.piled(rec(5, [0, 1, 2, 2, 3]))];
  check(J(cut) === J([{ shown: 33397, of: 60001 }, { shown: 4, of: 10 }, { shown: 2, of: 3 }, { shown: 4, of: 5 }]), "two rows at one place are told, with the places the rows hold and the rows of words: 33,397 of 60,001; three parts; one row twice", J(cut));
  // the rows counted as the page counts them: the rows of the table, the row of headings left out (60,000 for 60,001 rows of words), what is missing taken off that
  const d6 = rec(60001, fault(60001, 33397), 60000), said = S.piledSaid(S.piled(d6), d6), inEdit = S.piledSaid(S.piled(d6), d6, true), text = (l) => l.map((t) => t.own || t).join("");
  check(text(said) === "Rows this sheet shows: 33,396. Rows this data source holds: 60,000. Its file was not read whole when it came in. Press Upload, choose the file again, then Replace the existing data: then every row is here." && said.filter((t) => t.own).length === 2,
    "it is said in plain words with both counts as the page counts rows, and which buttons put it right: Upload, then Replace the existing data; the counts stand apart from the words, so the sentence is the same in every language", text(said));
  check(text(inEdit) === "Rows this sheet shows: 33,396. Rows this data source holds: 60,000. Its file was not read whole when it came in, so nothing typed here can be saved. Press Cancel, then Upload, choose the file again, then Replace the existing data." && /Press Cancel, then Upload/.test(S.PILED) && /^Nothing was saved: /.test(S.PILED),
    "in Edit, where no Upload stands, the line and the refused Save say the way there: Cancel first", text(inEdit));
  const none = rec(5, [0, 1, 2, 2, 3]), bare = text(S.piledSaid(S.piled(none), none)); check(/shows: 4\. Rows this data source holds: 5\. /.test(bare), "a sheet with no table counts its rows of words", bare);
  const lang = fs.readFileSync(path.join(ROOT, "templates", "shell", "languages.js"), "utf8"), miss = said.concat(inEdit).filter((t) => !t.own).concat([S.PILED, S.PILED_ADD]).filter((t) => lang.indexOf('["' + t + '", "') < 0); check(!miss.length && lang.indexOf("columns?" + S.PILED_DOWN.replace(/[;]/g, ";") + "$/") > 0, "every sentence of it has its French and its Spanish, the download's line too", J(miss));
}

// 5. pure: no page, no screen
const src = fs.readFileSync(path.join(ROOT, "..", "packages", "ground-keeping", "src", "sources-parts.ts"), "utf8") + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-counting", "src", "sources-columns-changes-headings.ts"), "utf8") + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-formulas", "src", "sources-workbook-formulas.ts"), "utf8") + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-links", "src", "sources-who-reads-joins.ts"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "sources.js"), "utf8");
check(!/document\.|querySelector|localStorage|addEventListener|location\./.test(src), "the rules name no screen and touch no browser");
console.log(bad ? bad + " check(s) failed" : "All checks passed"); process.exit(bad ? 1 : 0);
