// Every order of up to four acts on a column's per cent and its Kind, counted through (step R-Total-2, the point F459, decision 10235; run by tests/test_totalacts.py)
//   node tools/check-totalacts.mjs                              this checkout: the plain answer, and beside main where no act on a column's whole form is among them
//   node tools/check-totalacts.mjs <another checkout>           that one's rules instead (it is red on the head that judged by how the cells look)
//   node tools/check-totalacts.mjs --write <a checkout of main>  main's own answers written anew (tests/totalacts_main.json), the sources it kept among them
//   ORDER="plain:colOn,save,rowIn" before the first             that one order, act by act
// One rule: a Kind is turned by a person's act on the whole column's form alone, and a Kind chosen by hand is theirs. So the plain answer needs no cell: it is worked out here from the acts (`plainly`), never from the
// record. After every act the column is asked in four places: the sheet as it stands, its Total row with its word, and, saved and opened again, what a chart reads and what a downloaded workbook holds.
// The doors are the app's: `F.kept` and the reader for a Save, `align` and `add` for a file, `rekind` for Column kinds, `PORTAL.unsaved` for a page left with changes. What of them stands in the shell alone
// (pgRetype, pgLook1, pgKindTotal, pgTotal, pgForms) is said here as it is there.
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import os from "node:os"; import { createHash } from "node:crypto"; import { execFile, execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const HERE = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), HELD = path.join(HERE, "tests", "totalacts_main.json"), ARG = process.argv.slice(2), WRITE = ARG[0] === "--write", ROOT = path.resolve(WRITE ? ARG[1] : ARG[0] || HERE), ONE = process.env.ORDER, DEEP = +process.env.DEEP || 4, J = JSON.stringify, copy = (v) => JSON.parse(J(v));
const src = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), box = vm.createContext({ console, TextEncoder, TextDecoder, setTimeout, clearTimeout, performance, Blob }); box.window = box; box.localStorage = { getItem: () => null, setItem() {}, removeItem() {} }; box.addEventListener = () => {}; box.document = { addEventListener() {}, hidden: false };
box.HOUSE = src("themes", "house.json"); box.SG = /PORTAL\.SIGNS = (\{[^;]*\});/.exec(src("templates", "shell.html"))[1]; vm.runInContext("PORTAL = { theme: JSON.parse(HOUSE), SIGNS: JSON.parse(SG) };", box);
vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", "canvas-model-rounding.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-table-rules.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-app-alone.js"), "utf8") + execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", "canvas.js"], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 }), box, { filename: "canvas.js" });
["exact.js", "names-value-named-ordered.js", "names.js", "filters-filter-said-words.js", "filters.js", "profile-findings-facts-said.js", "profile.js", "grid-pasted-text-split.js", "grid.js", "views/lib/widgets-ledger-figure-asked-once.js", "views/lib/widgets/ledger.js", "ingest-file-plain-values.js", "ingest.js", "sources-columns-changes-headings.js", "sources.js", "sheetface-column-formula-worked.js", "sheetface.js", "unsaved-sheet-typed-changes.js", "unsaved.js", "howmade.js"].forEach((f) => { if (fs.existsSync(path.join(ROOT, "templates", f))) vm.runInContext("(function () {" + src("templates", f) + "\n})();", box, { filename: f }); });
const P = box.PORTAL, X = P.cells, S = P.sources, IN = P.ingest, U = P.unsaved, ID = "ab12cd34", DATA = src("templates", "views", "data.js"), part = (re) => (re.exec(DATA) || [""])[0], inBox = (args, body) => vm.runInContext("(function (" + args + ") {" + body + "})", box);
const laidOf = inBox("S", part(/ {2}function looksLaid\([\s\S]*?\n {2}}/) + part(/ {2}function looksOf\(.*/) + "; return { laid: looksLaid, of: looksOf };")(S), older = inBox("F, S, raw, cols", part(/var KO = new WeakMap\(\)[\s\S]*?(?=\n {4}PORTAL\.cells\.averages\()/) + "; return kindIn;");      // (a checkout whose page still says itself what a column is)

// ---- a source as the page opens it, and what is kept of it
const csv = (g) => new TextEncoder().encode(g.map((r) => r.map((t) => '"' + String(t == null ? "" : t).replace(/"/g, '""') + '"').join(",")).join("\n") + "\n");
const KEPT = { why: "Its look alone is changed here." };
function face(d) {
  const page = { id: ID, title: "T", file: d.typed ? "Typed figures.csv" : "v.csv", alone: true }, make = (raw) => { const rec = S.record({ page, data: raw, recs: [], pages: [] }), t = S.derive(raw), k = raw.sheet, g = raw.typed; let seen = null;
    if (g) { const o = Object.assign({}, k, { rows: k && k.tw ? g.concat([k.tw]) : g, plain: 1, own: ID }); if (k && k.tw && k.at) o.at = k.at.concat([k.n - 1]); delete o.tw; seen = { sheet: X.sheet(copy(o)), at: null, words: g }; }
    const F = P.sheetface.of({ rec, raw, table: t, seen, facts: () => null, rowsIn: (w) => IN.page.rowsIn("Typed figures.csv", w, raw.counted === 1, S.headAt(raw), raw), kind: (l, w) => ({ is: IN.page.kindOf(l, w, !raw.month) }), figure: String, month: String, count: String, wait: (f) => f() });
    F.is = F.kindIn || older(F, S, raw, F.cols); return F; };
  const F = make(d); X.averages(ID, (s, c) => F.is(s, c) === "avg"); return { F, make, d };
}
function opens(d) { const K = face(d), s = K.F.sheet(K.F.look(), true), first = X.follow(d.typed ? s : X.looks(s, KEPT.why)); K.F.opened(first); return Object.assign(K, { s: first, first, line: [], redo: [] }); }
const keepWord = (t) => String(t == null ? "" : t).replace(/\s+/g, " ").trim(), lists = (sh) => { const n = X.rows(sh), foot = X.values(sh).total ? 1 : 0, k = { v: 2, n, m: X.cols(sh), cw: [], rh: {} }; for (let j = 0; j < k.m; j++) k.cw.push(X.width(sh, j)); if (foot) k.tw = X.said(sh, n - 1, n - 1)[0].map(keepWord); return Object.assign(k, X.more(sh, 0, n - 1, keepWord)); };
const worded = (sh) => X.said(sh, 0, X.rows(sh) - (X.values(sh).total ? 2 : 1)).map((r) => r.map(keepWord));
const light = (d) => { const o = {}; Object.keys(d).forEach((k) => { if (!["rows", "dims", "typed", "sheet"].includes(k)) o[k] = d[k]; }); o.face = IN.page.faces(d); return o; };
const look1 = (d, look, was, old, same) => { if (S.perLaid) { S.perLaid(d, S.look.clean(look), same); return; } d.look = S.look.clean(look); if (!Object.keys(d.look).length) delete d.look; if (S.perFollows) S.perFollows(d, was, old); };
const calcs = (d) => (d.calc || []).map((c) => ({ id: "c" + c.id, c }));
async function save(E) {
  const d = E.d, M = E.F.mades(E.s), K = E.F.kept(E.s, M && M.keys);
  if (!d.typed) { const n = copy(d); look1(n, K.look(d), d.look, undefined, true); return copy(n); }
  const sh = K.sheet, g = worded(sh), H = S.labelled(d.typed[0]), H1 = S.labelled(g[0]), old = light(d), map = { old, head: 0 };
  if (IN.page.went) Object.assign(old, IN.page.went(d, H, H1, (j) => X.colId(sh, j))); else { H1.forEach((t, j) => { const at = X.colId(sh, j), k = at < H.length && H[at] !== t ? d.cols.find((c) => d.labels[c] === H[at]) : null; if (k) (old.moved = old.moved || {})[k] = t; }); if (d.kinds) map.kinds = d.kinds; }
  const n = (await IN.retyped("v.csv", csv(g), map)).data; n.title = d.title; n.typed = g; n.source = { file: "Typed figures.csv", rows: n.rows.length }; look1(n, K.look(n), d.look, Object.assign({}, d, { moved: old.moved })); n.sheet = lists(sh); return copy(n);
}
const bare = (d) => (IN.page.bare ? IN.page.bare(d) : d), figs = (d) => Object.fromEntries(d.sums.map((k) => [String(d.labels[k]).toLowerCase(), (bare(d).avg || []).includes(k) ? "avg" : "sum"]));
const kindOf = (d, k) => (!d.sums.includes(k) ? "dim" : (d.avg || []).includes(k) ? "avg" : "sum"), derived = (d) => S.derive(d);
// the sheet of a typed source laid anew under a newer file's rows, its total row by the columns' kinds (`pgTotal`), and the form a person chose going on with it (`pgForms`)
function relaid(old, n) {
  if (!old.typed) return; const W = Object.assign({}, (n.look || {}).wear); let any = false; n.sums.forEach((k) => { if (!old.cols.includes(k) || !old.sheet || !Array.isArray(old.sheet.wr)) return; const f = (old.forms || {})[k], x = S.formOf(old, k) || (f ? S.TYPED : null); if (x && J(x) !== J(f || null)) { W[k] = Object.assign({}, W[k], { nf: x }); any = true; } }); if (any) n.look = Object.assign({}, n.look, { wear: W });
  const g = S.cells(Object.assign({}, n, { look: null }), { from: 0, to: n.rows.length, head: true }).map((r) => r.map(keepWord)); let s = X.sheet({ v: 2, rows: g, plain: 1, own: ID, wr: n.cols.map((k, i) => { const f = S.formOf(n, k); return f ? [i, { nf: f }] : null; }).filter(Boolean) });
  X.totalled(s, (c) => { const k = n.cols.find((q) => n.labels[q] === g[0][c]); return k ? kindOf(n, k).replace("dim", "") : ""; }).forEach((a) => { s = X.act(s, a); }); n.typed = g; n.sheet = lists(s); n.source = { file: "Typed figures.csv", rows: n.rows.length };
}
const met = async (d, g) => IN.page.align(d, (await IN.any("v.csv", csv(g), Object.assign({ head: 0, figs: figs(d), names: S.names(d), bides: IN.page.bides(d) }, d.kinds ? { kinds: d.kinds } : null))).data).data;
function totalTurned(old, n) {      // `pgKindTotal`: its own sum in a kept total row becomes the other one
  if (!n.typed) return; let s = face(n).F.sheet({}, true); const z = X.footRow(s), A = P.formula.addr; if (z < 2) return; const D0 = derived(old), D1 = derived(n);
  for (let c = 0; c < X.cols(s); c++) { const h = String(X.shows(s, 0, c)).trim(), of = (D) => { const k = D.cols.find((q) => String(D.labels[q]).trim() === h); return k ? kindOf(D, k) : "dim"; }, a = of(D0), b = of(D1), t = String(X.raw(s, z, c)).toUpperCase(), W = { sum: "=SUM(", avg: "=AVERAGE(" }, r = A(1, c) + ":" + A(z - 1, c) + ")"; if (a !== b && W[a] && W[b] && t === W[a] + r) s = X.act(s, { k: "put", at: [z, c], t: W[b] + r }); }
  n.typed = worded(s); n.sheet = lists(s);
}

// ---- the sources: a small list whose second column is asked. Two were kept by main: one with two of its four figures under per cents, cell by cell, and one whose whole column was made a per cent there
const TYPED = (h, l) => [["Region", h, "Units"]].concat(l.map((v, i) => [["North", "South", "East", "West"][i], v, String(5 + i)]));
async function typed(h, l, acts) { const d = (await IN.any("v.csv", csv(TYPED(h, l)))).data; d.title = "T"; d.typed = TYPED(h, l); d.source = { file: "Typed figures.csv", rows: l.length }; let s = X.sheet({ rows: d.typed, plain: 1, own: ID }); X.totalled(s, (c) => (c ? kindOf(d, "m" + (c - 1)) : "")).concat(acts || []).forEach((a) => { s = X.act(s, a); }); d.sheet = lists(s); return copy(d); }
// the same of a source whose look alone is changed here: its Total row is a switch of its look
async function footed(d) { const E = opens(d); let s = E.s; X.totalled(s, (c) => E.F.is(s, c).replace("dim", "")).forEach((a) => { s = X.act(s, a); }); return save(Object.assign(E, { s })); }
const PC = { k: "pct" }, UNDER = (r0, r1) => ({ k: "nf", box: { r0, r1, c0: 1, c1: 1 }, nf: PC }), MADE = { plain: () => typed("Growth", ["0.1", "0.2", ""]), rate: () => typed("Price", ["0.1", "0.2", ""]), cells: () => typed("Growth", ["0.1", "0.2", "0.3", "0.4"], [UNDER(1, 2)]), whole: () => typed("Growth", ["0.1", "0.2", ""], [UNDER(0, 4)]),
  file: async () => footed(copy(Object.assign((await IN.any("v.csv", csv(TYPED("Growth", ["0.1", "0.2", ""])))).data, { title: "T", source: { file: "v.csv", rows: 3 } }))),
  own: async () => footed(copy(Object.assign((await IN.any("v.csv", csv(TYPED("Growth", ["0.1", "0.2", ""])))).data, { title: "T", source: { file: "v.csv", rows: 3 }, calc: [{ id: "c1", name: "Twice", kind: "calc", a: "m0", op: "*", num: 2 }], calcN: 1 }))) };
// what is known of each beforehand: the figures of the column, whether it is averaged by itself, and whether its name says a rate
const KNOWN = { plain: { l: [0.1, 0.2, null], base: "sum" }, rate: { l: [0.1, 0.2, null], base: "avg" }, cells: { l: [0.1, 0.2, 0.3, 0.4], base: "sum" }, whole: { l: [0.1, 0.2, null], base: "sum", all: true }, file: { l: [0.1, 0.2, null], base: "sum" }, own: { l: [0.2, 0.4, null], base: "sum", of: 2 } };

// ---- the acts. `on`: the sheet's own, `rec`: the record's; `whole`: an act on the column's whole form, `up` whether it is made a per cent by it; `m(model)` what it does to the figures
const at = (E) => { const k = E.d.calc ? "fc1" : null; for (let c = 0; c < X.cols(E.s); c++) if (k ? E.F.key(X.colId(E.s, c)) === k : X.colId(E.s, c) === 1) return c; return 1; }, all = (E, nf) => ({ k: "nf", box: { r0: 0, r1: X.rows(E.s) - 1, c0: at(E), c1: at(E) }, nf }), one = (E, r0, r1, nf) => ({ k: "nf", box: { r0, r1, c0: at(E), c1: at(E) }, nf });
const donor = X.act(X.sheet({ rows: [["A", "B"], ["1", "2"], ["3", "4"]], plain: 1 }), { k: "nf", box: { r0: 0, r1: 2, c0: 0, c1: 0 }, nf: PC }), look = (E, c) => ({ k: "lay", only: "look", of: donor, from: { r0: 1, r1: 1, c0: c, c1: c }, to: { r0: 0, r1: X.rows(E.s) - 1, c0: at(E), c1: at(E) } });
const ACTS = {
  colOn: { on: (E) => [all(E, PC)], up: 1 }, colOnCard: { on: (E) => [all(E, { k: "pct", d: 1 })], up: 1 }, paintOn: { on: (E) => [{ k: "nf", box: Object.assign(one(E, 1, X.rows(E.s) - 1).box, { all: "col" }), nf: PC }], up: 1 }, colOff: { on: (E) => [all(E, null)], up: 0 }, colClear: { on: (E) => [{ k: "clear", what: "look", box: all(E).box }], up: 0 }, pasteOn: { on: (E) => [look(E, 0)], up: 1, sheet: 1 }, pasteOff: { on: (E) => [look(E, 1)], up: 0, sheet: 1 },
  cellOn: { on: (E) => [one(E, 1, 1, PC)], cell: 1 }, cellsOn: { on: (E) => [one(E, 1, X.rows(E.s) - 2, PC)], sheet: 1 }, cellOff: { on: (E) => [one(E, 1, 1, null)], cell: 0 },
  rowIn: { on: (E) => [{ k: "insert", what: "row", at: 2, n: 1 }, { k: "put", at: [2, 0], t: "New" }, { k: "put", at: [2, at(E)], t: "0.5" }, { k: "put", at: [2, 2], t: "9" }], sheet: 1, m: (m) => { m.l = [m.l[0], 0.5].concat(m.l.slice(1)); } }, rowOut: { on: (E) => (X.rows(E.s) > 4 ? [{ k: "delete", what: "row", from: 1, to: 1 }] : null), sheet: 1, m: (m) => { m.l = m.l.slice(1); } },
  head: { on: (E) => [{ k: "put", at: [0, at(E)], t: X.shows(E.s, 0, at(E)) === "Pace" ? "Speed" : "Pace" }], sheet: 1, m: (m) => { m.name = m.name === "Pace" ? "Speed" : "Pace"; } },
  undo: { step: -1 }, redo: { step: 1 }, save: { keep: 1 }, reload: { again: 1 },
  handSum: { hand: "sum" }, handAvg: { hand: "avg" },
  newer: { rec: async (d, m) => { const n = await met(d, TYPED(d.labels[d.cols[1]], ["0.3", "0.2", "0.6"])); relaid(d, n); return n; }, m: (m) => { m.l = [0.3, 0.2, 0.6].map((v) => v * (m.of || 1)); } }, adds: { rec: async (d) => { const n = IN.page.add(d, await met(d, [["Region", d.labels[d.cols[1]], "Units"], ["Isles", "none", "3"], ["Coast", "none", "4"], ["Hills", "0.7", "6"]])); relaid(d, n); return n; }, m: (m) => { m.l = m.l.concat([null, null, 0.7 * (m.of || 1)]); } },
  copied: { rec: async (d) => { const n = S.copy(d, "file", { title: "Copy" }); return n || d; } }, earlier: { back: 1 }
};
const clone = (m) => Object.assign({}, m, { l: m.l.slice() }), plainKind = (m) => m.hand || (m.act ? "avg" : m.base);
function plainly(m, a, name, was) {      // `was`: whether the column is a per cent as a whole already, as the sheet writes it
  m = clone(m); if (a.m) a.m(m); if (a.up !== undefined && !m.hand && m.base === "sum") { if (!a.up) m.act = false; else if (!was) m.act = true; } if (a.hand && a.hand !== plainKind(m)) { m.hand = a.hand; m.act = false; } return m;
}
const under = (E) => { const c = at(E), w = X.more(E.s, 0, X.rows(E.s) - 1), own = (w.wr || []).some((q) => q[0] === c && q[1].nf && q[1].nf.k === "pct"), other = (w.nf || []).some((q) => q[1] === c); return own && !other; };

// ---- what is seen: in the sheet as it stands, then saved and opened again. A column whose heading is typed anew is read by its new words until it is saved, as on main (`anew`): its Total row holds what it held
const near = (a, b) => a === b || (typeof a === "number" && typeof b === "number" && Math.abs(a - b) < 1e-9);
function total(E) { const c = at(E), z = X.footRow(E.s), k = E.F.is(E.s, c); const anew = !E.d.calc && String(X.shows(E.s, 0, c)) !== String(E.d.labels[E.d.cols[1]]); if (z < 1) return { k, anew }; const t = X.tells(E.s, z, c), v = X.result(E.s, z, c), f = String(X.raw(E.s, z, c)); return { k, anew, t: t.t, how: t.how || "", f: f.replace(/^=SUBTOTAL\(1,/, "AVERAGE(").replace(/^=SUBTOTAL\(9,/, "SUM(").replace(/\(.*/, "").replace("=", ""), v: v ? v.v : t.fig === undefined ? null : t.fig }; }
function charts(d) { const D = derived(d), k = d.calc ? "fc1" : D.cols.find((q) => q === (d.typed ? D.cols[1] : "m0")), i = D.cols.indexOf(k), l = D.rows.map((r) => r[i]).filter((v) => typeof v === "number"), a = kindOf(D, k), t = l.reduce((x, y) => x + y, 0); return { k: a, v: a === "dim" ? null : +(a === "avg" ? t / l.length : t).toPrecision(12) }; }
const FM = { sum: "SUM", avg: "AVERAGE" }, wants = (m) => { const l = m.l.filter((v) => v !== null), k = plainKind(m), t = l.reduce((x, y) => x + y, 0); return { k, v: +(k === "avg" ? t / l.length : t).toPrecision(12) }; };
function wrong(x, m) {
  const w = wants(m), rate = /Price/.test(m.name), said = (q) => (w.k === "avg" ? "avg" : rate || /%/.test(q.t) ? "sum" : ""), bad = []; [["the sheet", x.now], ["opened again", x.again]].forEach(([n, q]) => { if (!q) return; if (q.k !== w.k && !(q.anew && !m.act)) bad.push(n + ": " + q.k); if (q.f !== undefined && (q.f !== FM[w.k] || !near(q.v, w.v))) bad.push(n + ", Total: " + q.f + " " + q.v); if (P.howmade && q.how !== undefined && q.how !== said(q)) bad.push(n + ", its word: " + (q.how || "none")); });
  if (x.chart.k !== w.k || !near(x.chart.v, w.v)) bad.push("a chart: " + x.chart.k + " " + x.chart.v); return bad.length ? "wanted " + w.k + " " + w.v + "; " + bad.join(", ") : "";
}

// ---- the orders, over the states they lead to: a state met again is not worked out again, every order is counted
const NODES = new Map(), RECS = new Map(), SEEN = new Map(), SAVES = new Map(), recOf = (d) => { const j = J(d); if (!RECS.has(j)) RECS.set(j, "r" + RECS.size); return RECS.get(j); };
// a page left with changes and opened again: a typed sheet's acts are done again one by one, so its line of Undo stands (`re`: once it was); of a source whose look alone is changed the look is laid as one, with no line (`had`)
const inEdit = (N) => (N.E ? N : Object.assign({}, N, { E: opens(N.d), names: [], undone: [], re: "", had: "" })), changed = (N) => N.names.length > 0 || !!N.had;
async function seen(N) {
  const d = N.E ? await saved(N) : N.d, now = N.E ? (reface(N.E), total(N.E)) : null, id = recOf(d); if (!SEEN.has(id)) SEEN.set(id, { again: total(opens(d)), chart: charts(d) }); return Object.assign({ now }, SEEN.get(id));
}
function reface(E) { X.averages(ID, (s, c) => E.F.is(s, c) === "avg"); }
async function saved(N) { if (!N.kept) { reface(N.E); N.kept = N.d; if (changed(N)) { const s = N.E.s, k = recOf(N.d) + J([worded(s), X.more(s, 0, X.rows(s) - 1), s.tn, X.values(s)]); if (!SAVES.has(k)) SAVES.set(k, await save(N.E)); N.kept = SAVES.get(k); } } return N.kept; }
async function node(N) { const key = N.src + recOf(N.d) + "<" + recOf(N.prev || 0) + "|" + (N.E ? N.names.join() + "|" + N.undone.map((u) => u.name).join() + "|" + N.re + "|" + N.had : "-"); if (!NODES.has(key)) { N.out = {}; NODES.set(key, N); N.x = await seen(N); } return NODES.get(key); }
async function done(N, name) {      // -> { to, was } or null where the act is not there to be done
  const a = ACTS[name];
  if (a.on || a.step || a.again) {
    if (a.sheet && !N.d.typed) return null; if (!a.on && !N.E) return a.again ? { to: N } : null; const Q = inEdit(N), E = Q.E; reface(E);
    if (a.step === -1) { if (!E.line.length) return null; const b = E.line[E.line.length - 1]; return { to: await node(Object.assign({}, Q, { kept: null, E: Object.assign({}, E, { s: b.s, line: E.line.slice(0, -1) }), names: Q.names.slice(0, -1), undone: Q.undone.concat([{ name: Q.names[Q.names.length - 1], s: E.s }]) })), undo: 1 }; }
    if (a.step === 1) { if (!Q.undone.length) return null; const b = Q.undone[Q.undone.length - 1]; return { to: await node(Object.assign({}, Q, { kept: null, E: Object.assign({}, E, { s: b.s, line: E.line.concat([{ s: E.s }]) }), names: Q.names.concat([b.name]), undone: Q.undone.slice(0, -1) })), redo: 1 }; }
    if (a.again) { const O = opens(N.d); let s; if (N.d.typed) { const p = U.part([], X.steps(E.s)); if (p) { const R = U.replay([copy(p.acts)], O.first); while (!R.more(1000)); s = R.sheet(); O.line = R.trail.map((q) => ({ s: q.s })); } else s = O.first; } else s = laidOf.laid(copy(laidOf.of(E.F, N.d, E.s)), N.d, O.make, KEPT); reface(O); O.s = s; if (!N.d.typed) return { to: await node(Object.assign({}, N, { kept: null, E: O, names: [], undone: [], had: changed(N) ? N.had + "~" + N.names.join() : "" })), end: 2 }; return { to: await node(Object.assign({}, N, { kept: null, E: O, undone: [], re: "~" })), end: 1 }; }
    if (a.cell !== undefined && !N.d.typed) return null; const l = a.on(E); if (!l) return null; const was = a.up ? under(E) : false; let s = E.s; l.forEach((b) => { s = X.act(s, b); }); if (l.length > 1) X.asOne(E.s, s); return { to: await node({ src: N.src, d: N.d, prev: N.prev, E: Object.assign({}, E, { s, line: E.line.concat([{ s: E.s }]) }), names: Q.names.concat([name]), undone: [], re: Q.re, had: Q.had }), was };
  }
  const d = N.E ? await saved(N) : N.d, prev = N.E && changed(N) ? N.d : N.prev, end = (n) => node({ src: N.src, d: n, prev: n === d ? prev : d }); if (a.keep) return N.E ? { to: await end(d), kept: 1 } : null; if (a.back) return prev ? { to: await node({ src: N.src, d: prev, prev: d }), back: 1 } : null;
  if (a.hand) { const D = derived(d), k = d.calc ? "fc1" : d.typed ? d.cols[1] : "m0"; if (kindOf(D, k) === a.hand) return { to: await end(d) }; let n; if (d.calc) { n = copy(d); const l = Object.assign({}, d.look, { tot: Object.assign({}, (d.look || {}).tot, { fc1: a.hand }) }), p = Object.assign({}, l.per); if (S.perLaid) { delete p.fc1; l.per = p; } look1(n, l, d.look, undefined, true); } else { n = IN.page.rekind(d, { [k]: a.hand }); totalTurned(d, n); } return { to: await end(copy(n)) }; }
  return { to: await end(copy(await a.rec(d))) };
}
// the model beside it: the same line of Undo, the same record before
function follows(T, name, r) {
  const a = ACTS[name], q = T.m, open = T.line || [];
  if (a.on) return Object.assign({}, T, { m: plainly(q, a, name, r.was), line: open.concat([q]), undone: [], rec: T.rec || q });
  if (r.undo) return Object.assign({}, T, { m: open[open.length - 1], line: open.slice(0, -1), undone: (T.undone || []).concat([q]) }); if (r.redo) return Object.assign({}, T, { m: T.undone[T.undone.length - 1], line: open.concat([q]), undone: T.undone.slice(0, -1) }); if (r.end) return Object.assign({}, T, { undone: [] }, r.end === 2 ? { line: [], had: T.had || open.length > 0, rec: T.rec || q } : null);
  if (a.again) return T; const n = open.length || T.had ? { m: q, prev: T.rec } : { m: q, prev: T.prev }; if (a.keep) return { m: q, rec: q, prev: n.prev }; if (a.back) return { m: n.prev, rec: n.prev, prev: q };
  const to = plainly(q, a, name), same = !!a.hand && plainKind(q) === a.hand; return { m: to, rec: to, prev: same ? n.prev : q };
}
const began = Date.now(); let bad = 0, count = 0; const held = WRITE ? { starts: {}, says: {} } : JSON.parse(fs.readFileSync(HELD, "utf8")), names = Object.keys(ACTS), free = (n) => ACTS[n].up === undefined, sums = {};
const tell = (x) => J([x.now && [x.now.k, x.now.f, x.now.v == null ? null : +(+x.now.v).toPrecision(9), x.now.t], [x.again.k, x.again.f, x.again.v == null ? null : +(+x.again.v).toPrecision(9), x.again.t], x.chart]);
const FAILS = [], fail = (t) => { bad++; if (FAILS.length < 200) FAILS.push(t); };
async function walk(N, T, order, src, main) {
  for (const name of names) {
    let r = N.out[name]; if (r === undefined) { try { r = N.out[name] = await done(N, name); } catch (e) { r = N.out[name] = { to: null, err: e }; } } if (!r) continue; const l = order.concat([name]), said = src + ": " + l.join(", "); if (r.err) { count++; fail(said + "  (" + (r.err.stack || r.err).split("\n").slice(0, 3).join(" ") + ")"); continue; }
    count++; const Q = follows(T, name, r), m = main && free(name); if (!WRITE) { const w = wrong(r.to.x, Q.m); if (w) { fail(said + "  (" + w + ")"); } }
    if (m) { const g = src + ":" + l.slice(0, 2).join(); (sums[g] = sums[g] || createHash("sha256")).update(l.join() + tell(r.to.x) + "\n"); }
    if (l.length < DEEP) await walk(r.to, Q, l, src, m);
  }
}
if (ONE) { const [s, l] = ONE.split(":"); let N = await node({ src: s, d: held.starts[s], prev: null }), T = { m: Object.assign({ name: held.starts[s].labels.m0 }, KNOWN[s]), prev: null }; console.log("       ", J(N.x)); for (const name of l.split(",").filter(Boolean)) { const r = await done(N, name); if (!r) { console.log(name, "is not there to be done"); break; } T = follows(T, name, r); N = r.to; console.log(name.padEnd(10), tell(N.x), wrong(N.x, T.m) || "right", J([N.d.look, N.d.kinds, N.d.avg])); } process.exit(0); }
// ---- the act and a Kind chosen by hand crossed, over both columns of figures (with step R-Filter-2, decision 10239): the per cent on and off, a Kind either way, a heading typed anew, the two that change places, a Save, a file that
// still writes the first headings, and the Undo of "Column kinds changed". The plain answer: a choice and an act belong to their column. A file's column is the one that has its heading now; where none has it, it is a new column,
// which wears no form, so no act, and answers to the choice of the column its file knew under that name
const CROSS = ["colOn", "colOff", "handSum", "handAvg", "head", "swap", "save", "old", "undoKinds"], FIRST = ["Growth", "Units"];
const both = (E) => [1, 2].map((c) => { const z = X.footRow(E.s); return [E.F.is(E.s, c), z < 1 ? "" : String(X.raw(E.s, z, c)).replace(/\(.*/, "").slice(1), z < 1 ? null : X.result(E.s, z, c).v, String(X.shows(E.s, 0, c))]; }), drawn = (d) => { const D = derived(d); return [1, 2].map((i) => { const l = D.rows.map((q) => q[i]).filter((v) => typeof v === "number"), t = l.reduce((x, y) => x + y, 0), k = kindOf(D, D.cols[i]); return [k, k === "avg" ? t / l.length : t]; }); };
async function crossed() {
  const L0 = [{ n: "Growth", files: ["Growth"], l: [0.1, 0.2, null] }, { n: "Units", files: ["Units"], l: [5, 6, 7] }], cl = (M) => M.map((q) => Object.assign({}, q)), kd = (q) => q.hand || (q.act ? "avg" : "sum"), start = { d: held.starts.plain, M: L0, names: [], E: null }, memo = new Map();
  // the sheet of a file taken in is laid afresh, so the forms are the record's; `per`: a column that wears the per cent as a whole
  const acts = async (N, name) => {
    let M = cl(N.M), E = N.E, d = N.d, keep = N.keep; const put = (l) => { E = E || opens(d); reface(E); let s = E.s; l.forEach((a) => { s = X.act(s, a); }); E = Object.assign({}, E, { s }); keep = null; }, saves = async () => { if (E) { reface(E); d = await save(E); E = null; } };
    if (name === "colOn" || name === "colOff") { const on = name === "colOn"; put([{ k: "nf", box: { r0: 0, r1: X.rows((E || opens(d)).s) - 1, c0: 1, c1: 1 }, nf: on ? PC : null }]); if (!M[0].hand && !(on && M[0].per)) M[0].act = on; M[0].per = on; }
    else if (name === "head") { M[0].n = ["Pace", "Speed", "Rank"].find((t) => M.every((q) => q.n !== t)); put([{ k: "put", at: [0, 1], t: M[0].n }]); }
    else if (name === "swap") { const [a, b] = [M[0].n, M[1].n]; M[0].n = b; M[1].n = a; put([{ k: "put", at: [0, 1], t: b }, { k: "put", at: [0, 2], t: a }]); }
    else if (name === "save") { if (!E) return null; await saves(); }
    else if (name === "undoKinds") { if (!keep || E) return null; d = keep.d; M = cl(keep.M); keep = null; }
    else if (name === "old") { await saves(); keep = null; const n = await met(d, TYPED("Growth", ["0.3", "0.2", "0.6"])); relaid(d, n); d = copy(n); const F = [[0.3, 0.2, 0.6], [5, 6, 7]]; M = FIRST.map((h, i) => { const by = M.find((q) => q.n === h), was = by || M.find((q) => q.files.includes(h)), files = was ? was.files.filter((t) => t === h || !FIRST.includes(t)).concat(h) : [h]; return by ? Object.assign({}, by, { l: F[i], files }) : { n: h, files, l: F[i], hand: was && was.hand }; }); }
    else { const k = name === "handSum" ? "sum" : "avg"; await saves(); if (kd(M[0]) === k) { keep = null; } else { const n = IN.page.rekind(d, { [d.cols[1]]: k }); totalTurned(d, n); keep = { d, M: cl(M) }; d = copy(n); M[0].hand = k; M[0].act = false; } }
    return { d, M, E, keep };
  };
  const look2 = async (N, said) => {
    const bads = [], test = (at, got) => got.forEach((q, i) => { const m = N.M[i], w = kd(m), l = m.l.filter((v) => v !== null), t = l.reduce((x, y) => x + y, 0), v = w === "avg" ? t / l.length : t; if (at === "a chart" ? q[0] !== w || !near(+q[1].toPrecision(12), +v.toPrecision(12)) : (at !== "the sheet" && q[0] !== w) || (q[1] && (q[1] !== FM[w] || !near(q[2], v))) || q[3] !== m.n) bads.push(at + ", " + m.n + ": " + J(q) + " for " + w + " " + v); });
    if (N.E) { reface(N.E); test("the sheet", both(N.E)); } const d = N.E ? await save(N.E) : N.d, id = "x" + recOf(d); if (!memo.has(id)) memo.set(id, [both(opens(d)), drawn(d)]); test("opened again", memo.get(id)[0]); test("a chart", memo.get(id)[1]); if (bads.length) fail("crossed: " + said + "  (" + bads.join("; ") + ")");
  };
  const go = async (N, l) => { for (const name of CROSS) { let Q; try { Q = await acts(N, name); } catch (e) { fail("crossed: " + l.concat(name).join(", ") + "  (" + e.stack.split("\n").slice(0, 3).join(" ") + ")"); continue; } if (!Q) continue; count++; await look2(Q, l.concat(name).join(", ")); if (l.length <= DEEP - 1 + (DEEP > 3 ? 1 : 0) - 1) await go(Q, l.concat(name)); } };
  await go(start, []); return memo.size;
}
// each source in a process of its own, as many at once as the machine has room for; what each found is put together here
const ONLY = process.env.ONLY;
if (!ONLY) {
  const list = Object.keys(MADE).concat(WRITE ? [] : "crossed"), got = {}, next = async () => { while (list.length) { const s = list.shift(); got[s] = await new Promise((go) => execFile(process.execPath, [fileURLToPath(import.meta.url)].concat(ARG), { env: Object.assign({}, process.env, { ONLY: s }), maxBuffer: 1 << 28 }, (e, out, err) => { let x; try { x = JSON.parse(out); } catch (z) { x = { bad: 1, fails: [s + ": " + (err || out || e).slice(0, 2000)], says: {}, count: 0, states: 0 }; } go(x); })); } };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(4, os.cpus().length)) }, next)); const all = Object.keys(got).map((s) => got[s]), sum = (k) => all.reduce((n, x) => n + x[k], 0), says = Object.assign({}, ...all.map((x) => x.says)), said = " over " + sum("states") + " states, " + Object.keys(says).length + " groups of them beside main, " + (Date.now() - began) + " ms";
  all.forEach((x) => x.fails.slice(0, 12).forEach((t) => console.log("  FAIL  " + t)));
  if (WRITE && !sum("bad")) { fs.writeFileSync(HELD, JSON.stringify({ starts: Object.assign({}, ...Object.keys(MADE).map((s) => ({ [s]: got[s].start }))), says }) + "\n"); console.log("written: " + sum("count") + " orders" + said); process.exit(0); }
  console.log(sum("count") + " orders of up to " + DEEP + " acts" + said + ": " + (sum("bad") ? sum("bad") + " wrong" : "all right")); process.exit(sum("bad") ? 1 : 0);
}
if (ONLY === "crossed") { const n = await crossed(); console.log(J({ bad, count, states: n, fails: FAILS, says: {} })); process.exit(0); }
const d0 = WRITE ? await MADE[ONLY]() : held.starts[ONLY], N0 = await node({ src: ONLY, d: d0, prev: null }), T0 = { m: Object.assign({ name: d0.labels.m0 }, KNOWN[ONLY]), prev: null }; if (!WRITE) { const w = wrong(N0.x, T0.m); if (w) fail(ONLY + " as it was kept  (" + w + ")"); } await walk(N0, T0, [], ONLY, true);
Object.keys(sums).forEach((g) => { sums[g] = sums[g].digest("hex").slice(0, 10); });
if (!WRITE) { const mine = Object.keys(held.says).filter((g) => g.indexOf(ONLY + ":") === 0); mine.filter((g) => held.says[g] !== sums[g]).concat(Object.keys(sums).filter((g) => !(g in held.says))).forEach((g) => fail("otherwise than on main, with no act on the column's whole form: " + g + " and what follows")); }
console.log(J({ start: d0, bad, count, states: NODES.size, fails: FAILS, says: sums }));
