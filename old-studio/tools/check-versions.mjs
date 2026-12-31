// The rules of earlier versions (templates/versions.js, PORTAL.versions; step VS1) and their keeping, against a stand-in store: node tools/check-versions.mjs. Counts, never milliseconds.
import fs from "fs"; import path from "path"; import vm from "vm"; import { fileURLToPath } from "url";
process.env.TZ = "Europe/Paris";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), J = JSON.stringify;
let bad = 0, n = 0; const check = (ok, what) => { n++; if (!ok) { bad++; console.log("NOT SO: " + what); } };
const local = {}, box = { console, setTimeout, Date, Math, JSON, IDBKeyRange: { bound: (a, b) => [a, b] }, localStorage: { getItem: (k) => local[k] ?? null, setItem: (k, v) => { local[k] = v; }, removeItem: (k) => { delete local[k]; } } };
box.window = box; box.PORTAL = {}; vm.createContext(box); vm.runInContext(read("sources-columns-changes-headings.js"), box); vm.runInContext(read("sources.js"), box); box.PORTAL.formula = { addr: (r, c) => String.fromCharCode(65 + c) + (r + 1), spoken: (t) => t };      // (a cell's letters; what a formula says as it is typed)
vm.runInContext(read("versions-rows-columns-two.js"), box); vm.runInContext(read("versions.js"), box); vm.runInContext(read("versdiff-two-states-sheet.js"), box); vm.runInContext(read("versdiff.js"), box);
const P = box.PORTAL, V = P.versions, S = P.sources, at = (d, h) => new Date(2026, 11, d, h || 12).toISOString();

// ---- how many are kept
{
  const v = (id, a, l) => ({ id, at: a, left: l }), now = at(24, 18);
  const list = [v("a", at(1, 9), at(20, 9)), v("b", at(20, 9), at(20, 10)), v("c", at(20, 10), at(22, 9)), v("d", at(22, 9), at(23, 8)), v("e", at(23, 8), at(23, 9)), v("f", at(23, 9), at(24, 9)), v("g", at(24, 9), at(24, 10))], K = V.keep(list, now);
  check(J(K.keep.map((x) => x.id)) === J(["a", "c", "d", "e", "f", "g"]), "every version of today and yesterday, then the last of each day: " + J(K.keep.map((x) => x.id)));
  check(V.keep([v("o", "2026-01-05T09:00:00Z", now)], now).keep.length === 1, "one made long ago and replaced today is kept: the days count from when it was left");
  check(V.keep([v("o", "2026-10-05T09:00:00Z", at(-7))], now).keep.length === 0, "past 30 days it goes");
  check(J(V.oldest({ x: [v("1", "", "2"), v("2", "", "5")], y: [v("3", "", "1")], z: [v("4", "", "3"), v("5", "", "4"), v("6", "", "6")] }, 2)) === J([["x", "1"], ["z", "4"]]), "the oldest first, never the newest of a thing");
}
// ---- the words
{
  const d = (rows, title) => ({ title, source: { file: "n.csv" }, rows: Array(rows).fill([1]) }), w = (m) => V.said(m).join("");
  const E = (o) => Object.assign({ cells: 0, sorted: false, moved: 0 }, o, { in: Object.assign({ rows: 0, cols: 0 }, o.in), out: Object.assign({ rows: 0, cols: 0 }, o.out) });
  check(w(V.made("Figures changed: T", d(3, "T"), d(3, "T"), { saved: true, edits: E({ cells: 3, in: { rows: 1 } }) })) === "3 cells changed, 1 row added" && w(V.made("", d(3), d(3), { saved: true, edits: E({ moved: 5, sorted: true, cells: 1 }) })) === "Sorted, 1 cell changed" && w(V.made("", d(3), d(3), { saved: true, edits: E({ moved: 1 }) })) === "1 row moved", "a Save in counts, a sort, a row moved");
  check(V.made("", d(3, "T"), d(3, "T"), { saved: true, edits: E({}) }) === null && V.made("", d(3, "T"), Object.assign(d(3, "T"), { sheet: { v: 2, n: 4, m: 1, cw: [0], rh: {}, fm: [], f: [] } }), { saved: true, edits: E({}) }) === null && w(V.made("", d(3, "T"), Object.assign(d(3, "T"), { sheet: { v: 2, cw: [0], f: [[1, 0, { b: 1 }]] } }), { saved: true, edits: E({}) })) === "Its look alone", "Edit and Save with nothing changed makes no version, a look alone does");
  // what a Save changed of the rows, by their words
  const H = ["Item", "Units", "Worth"], R = [["a", "3", "=x"], ["b", "1", "=x"], ["c", "2", "=x"], ["d", "9", "=x"], ["e", "5", "=x"]], M = V.match(H, H), key = (l) => l.map((r) => V.rowKey(r, 0, M)), diff = (a, b) => { const e = V.changed(key(a), key(b), (i, j) => a[i].filter((x, c) => x !== b[j][c]).length, M); return [e.cells, e.moved, e.in.rows, e.out.rows].join(); };
  check(diff(R, R) === "0,0,0,0" && diff(R, [R[1], R[2], R[0], R[4], R[3]]) !== "0,0,0,0" && diff(R, [R[1], R[2], R[3], R[0], R[4]]) === "0,1,0,0" && diff(R, [R[0], ["b", "7", "=x"], R[2], R[3], R[4]]) === "1,0,0,0" && diff(R, [R[0], R[1], R[3], R[4]]) === "0,0,0,1" && diff(R, [["n", "n", "n"]].concat(R)) === "0,0,1,0" && diff(R, [R[4], R[0], ["b", "8", "=x"], R[2], R[3]]) === "1,1,0,0", "a row dragged is one row moved, one cell typed one cell, one taken out one, one put in one, and both together");
  const M2 = V.match(["Item", "Units"], ["Item", "Pieces", "Team"]); check(M2.renamed === 1 && M2.cols.in === 1 && M2.cols.out === 0 || M2.cols.in === 2 && M2.cols.out === 1, "a heading typed anew: " + J(M2));
  check(w(V.made("", d(3, "T"), d(43, "T"), { newer: true })) === "A newer file, 40 rows more" && w(V.made("", d(3, "T"), d(2, "T"), { newer: true })) === "A newer file, 1 row fewer" && w(V.made("", d(3), d(3), { newer: true })) === "A newer file, as many rows", "a newer file");
  check(w(V.made("Column kinds changed: T", d(1, "T"), d(1, "T"))) === "Column kinds changed" && w(V.made(null, d(1), d(1))) === "The change taken back" && w(V.made("", d(1), d(1), { saved: true })) === "Saved" && w(V.made("", d(1), d(1), { saved: true, edits: E({}), look: 1 })) === "Its look alone", "the other acts");
}
// ---- the list of a source of two tabs: a moment is the whole source as it stood then
{
  const tabs = [{ id: "A", since: at(24, 8), now: { at: at(24, 11), made: { k: "newer", set: "s", rows: 2 }, rows: 9 }, was: [{ id: "a1", at: at(24, 9), made: null, rows: 5 }, { id: "a2", at: at(24, 10), made: { k: "save" }, rows: 5 }] }, { id: "B", since: at(24, 8), now: { at: at(24, 12), made: { k: "newer", set: "s", rows: -5 }, rows: 7 }, was: [{ id: "b1", at: at(24, 9), made: null, rows: 6 }] }], L = V.lines(tabs, at(24, 13));
  check(L.length === 3 && L[0].on && L[0].made.rows === -3 && !L[0].tab && L[1].tab === "A" && J(L[1].of) === J({ A: "a2", B: "b1" }) && J(L[2].of) === J({ A: "a1", B: "b1" }), "one line for one file on two tabs, and the other tab as it stood at that moment: " + J(L));
  const gone = V.lines([tabs[0], Object.assign({}, tabs[1], { was: [] })], at(24, 13)); check(gone.length === 3 && J(gone[1].miss) === J(["B"]) && gone[1].of.B === undefined && J(gone[1].of) === J({ A: "a2" }), "a moment one tab's state of which is let go is offered for the others, and says which stays: " + J(gone));
  check(V.days(L).length === 1 && V.lines(tabs, at(28)).length === 1, "of an earlier day its last moment alone");
  // (step WB1b) a Save that moved rows other tabs read by their cells, and those tabs' formulas said anew after it, are one moment: it tells the save and its tab, and the moment before holds both as they stood
  const sv = V.made("", { title: "T" }, { title: "T" }, { saved: true, set: "m", edits: { cells: 0, sorted: false, moved: 0, in: { rows: 1, cols: 0 }, out: { rows: 0, cols: 0 } } }), rd = V.made("", { title: "T" }, { title: "T" }, { read: 1, set: "m" });
  check(sv && sv.set === "m" && sv.k === "save" && rd && rd.k === "read" && rd.set === "m" && V.said(rd).join("") === "Formulas follow a sheet they read" && !V.made("", { title: "T" }, { title: "T" }, { saved: true, edits: { cells: 1, sorted: false, moved: 0, in: { rows: 0, cols: 0 }, out: { rows: 0, cols: 0 } } }).set, "a save in a moment of several tabs carries the moment, formulas said anew are an act of their own: " + J([sv, rd]));
  const two = [{ id: "A", since: at(24, 8), now: { at: at(24, 10), made: sv, rows: 4 }, was: [{ id: "a1", at: at(24, 8), made: null, rows: 3 }] }, { id: "B", since: at(24, 8), now: { at: at(24, 10) + "1", made: rd, rows: 9 }, was: [{ id: "b1", at: at(24, 8), made: null, rows: 9 }] }], L2 = V.lines(two, at(24, 13));
  check(L2.length === 2 && L2[0].on && L2[0].made.k === "save" && L2[0].tab === "A" && L2[0].rows === 4 && J(L2[1].of) === J({ A: "a1", B: "b1" }), "the save and the readers said anew are one line, the save's, and the one before brings both back: " + J(L2));
}
// ---- the keeping, against a stand-in store that copies what it is given, as a browser's does
const M = new Map(); let did = {}, FULL = 0; const HELD = new Map(), TAIL = "|/x";
function tx(mode, fn) {
  return new Promise((ok, no) => {
    let open = 0, q, shadow = new Map(M), failed = null; const ask = (get) => { const r = {}; open++; setTimeout(() => { try { r.result = get(); if (r.onsuccess) r.onsuccess(); } catch (e) { failed = e; } if (!--open) setTimeout(end, 0); }, 0); return r; };
    const end = () => { if (open) return; if (failed) return no(failed); M.clear(); shadow.forEach((v, k) => M.set(k, v)); ok(q && q.result); };
    const st = { get: (k) => ask(() => shadow.has(k) ? structuredClone(shadow.get(k)) : undefined), put: (v, k) => { const c = structuredClone(v); return ask(() => { shadow.set(k, c); }); }, delete: (k) => ask(() => { shadow.delete(k); }), getAllKeys: ([a, b]) => ask(() => [...shadow.keys()].filter((k) => k >= a && k <= b).sort()) };
    q = fn(st); ask(() => 0);
  });
}
const T = { tail: TAIL, key: (k) => k + TAIL, cut: (k, r) => S.parts(r), mark: (h) => (h && h.data && h.data.rows && h.data.rows.v) || "", held: (r) => HELD.get(r) || "", did: (k) => { did[k] = (did[k] || 0) + 1; }, drop: (st, kind, from) => { [...M.keys()].forEach((k) => { const m = /^(page:[^#|]+)#(\d+)\|/.exec(k); if (m && m[1] === kind && +m[2] >= from) st.delete(k); }); }, tx };
P.ingest = { versions: T };
const K = "page:abcd", wait = () => new Promise((r) => setTimeout(r, 3)), save = async (rec, made, was) => { did = {}; await wait(); await tx("readwrite", (st) => { V.put(st, T, K, rec, { made, was }, (of, v) => { if (of.length) HELD.set(of[0], v); }); return null; }); return did; };
const table = (rows, more) => ({ data: Object.assign({ title: "T", source: { file: "a.csv", rows: rows.length }, dims: { g: ["x", "y"] }, cols: Array.from({ length: 12 }, (x, i) => "c" + i), sums: [], labels: {}, rows }, more), name: "a.csv", when: new Date().toISOString() });
const whole = async (id) => (await V.load(K, id)).data;
{
  const big = Array.from({ length: 250000 }, (x, i) => Array.from({ length: 12 }, (y, c) => i * 13 + c)), change = (rows, r, c, v) => { const l = rows.slice(); l[r] = l[r].slice(); l[r][c] = v; return l; };
  const R0 = table(big); await save(R0, null, null); const live = S.parts(R0).parts.length;
  const R1 = table(change(big, 130000, 3, -1)); let d = await save(R1, { k: "save", n: [1, 0, 0, 0, 0] }, R0);
  check(live === 3 && [...M.keys()].filter((k) => /^page:abcd#/.test(k)).length === 3 && d.partPut === 1 && d.versPut === 1 && d.versPart === 1 && !d.partGet, "one cell of 250,000 rows: one part written, one handed to the version with a head, none read: " + J(d));
  const R2 = table(change(R1.data.rows, 5, 0, -2)); d = await save(R2, { k: "save" }, R1); check(d.partPut === 1 && d.versPart === 1, "the next one too: " + J(d));
  let L = await V.list(K); check(L.was.length === 2 && L.now.made.k === "save", "two versions stand");
  check(J((await whole(L.was[0].id)).rows) === J(big) && J((await whole(L.was[1].id)).rows) === J(R1.data.rows), "each reads whole, cell for cell");
  check([...M.keys()].length === 1 + 3 + 1 + 2 + 2, "five parts are kept for three states of three: " + [...M.keys()].length);
  // a row at the top, one taken out in the middle, rows at the end: one part each
  const top = table([R2.data.rows[9]].concat(R2.data.rows)); d = await save(top, { k: "save" }, R2); check(d.partPut === 1 && d.versPart === 1 && !d.partGet, "a row put in at the top changes the part it stands in alone: " + J(d));
  const less = table(top.data.rows.filter((r, i) => i !== 150000)); d = await save(less, { k: "save" }, top); check(d.partPut === 1 && !d.partGet, "one taken out in the middle too, with parts of other sizes: " + J(d));
  const tail = table(less.data.rows.concat(big.slice(0, 500))); d = await save(tail, { k: "save" }, less); check(d.partPut === 1, "and rows at the end: " + J(d));
  L = await V.list(K); check(J((await whole(L.was[2].id)).rows) === J(R2.data.rows) && J((await whole(L.was[3].id)).rows) === J(top.data.rows) && J((await whole(L.was[4].id)).rows) === J(less.data.rows), "each of them reads whole"); await save(R2, { k: "back" }, tail);
  check(V.recut([[1, 2], [3, 4], [5, 6]], [9, 1, 2, 3, 4, 7, 5, 6], 2).map((x) => x.from).join() === "-1,-1,2", "rows put in at two places: each joins the part beside it, and the one after them stands");
  // brought back: its unchanged parts stay, and the one left behind joins the list
  const B = table((await whole(L.was[0].id)).rows); d = await save(B, { k: "back" }, R2); check(d.partPut === 2, "brought back, the parts that differ alone are written: " + J(d)); L = await V.list(K); check(L.was.length === 7 && J((await whole(L.was[6].id)).rows) === J(R2.data.rows), "the one left behind is on the list");
  // another page's writing: what this one holds is not what stands, so the store's own parts are read
  d = await save(table(change(big, 1, 1, 7)), { k: "save" }, table(big)); check(d.partGet === 2 && d.partPut === 1, "written elsewhere since: the store's own parts are compared: " + J(d));
  // nothing changed, a look alone, and a save that makes no version but writes over a part a version names
  const now = table(change(big, 1, 1, 7)); d = await save(now, { k: "save" }, null); check(!d.versPut, "a save that changed nothing makes no version");
  d = await save(table(now.data.rows, { look: { rows: "tight" } }), { k: "save" }, now); check(d.versPut === 1 && !d.partPut && d.headPut === 1, "a look alone: the heads, no part: " + J(d));
  const before = await V.list(K), last = before.was[before.was.length - 1].id, stood = J((await whole(last)).rows); await save(table(change(now.data.rows, 2, 2, 8)), null, null); check(J((await whole(last)).rows) === stood, "a save that makes no version leaves every version whole");
  // fewer rows, and a sheet of words beside them
  await save(table(big.slice(0, 1000), { typed: big.slice(0, 1000).map((r) => r.map(String)) }), { k: "newer" }, null); L = await V.list(K); const z = await whole(L.was[L.was.length - 1].id); check(z.rows.length === 250000 && z.rows[2][2] === 8, "a much smaller file after it: the large one is whole");
  // the browser's room: the oldest go, never the newest
  const newest = L.was[L.was.length - 1].id, had = L.was.length; let went = await V.room(); check(went === Math.ceil((had - 1) / 4) && V.told() && !V.told(), "a quarter of the oldest go, and it is said once"); while (await V.room()); L = await V.list(K); check(L.was.length === 1 && L.was[0].id === newest && (await whole(newest)).rows.length === 250000, "the newest stays, whole");
  const names = new Set(L.was[0].names), liveNames = new Set(M.get(K + TAIL).data.rows.names); check([...M.keys()].filter((k) => k.startsWith("was:") && k.includes("#")).every((k) => { const x = k.slice(("was:" + K + "#").length, -TAIL.length); return names.has(x) && !liveNames.has(x); }), "no part is left that nothing names");
}
// a column a formula makes on a large source (step OE1c): its long list of values is in the store after the save, in the version left behind and in the one brought back
{
  const N = 60000, rows = Array.from({ length: N }, (x, i) => [i, i % 7]), k = "page:made", A = table(rows, { calc: [{ id: "c1", kind: "fm", name: "Twice", fm: "={c0}*2", is: "sum" }], made: { c1: rows.map((r) => r[0] * 2) } }), put = async (r, m, was) => { await wait(); await tx("readwrite", (st) => { V.put(st, T, k, r, { made: m, was }, (of, v) => { if (of.length) HELD.set(of[0], v); }); return null; }); };
  const live = () => { const h = M.get(k + TAIL), n = S.pieces(h); return S.whole(h, Array.from({ length: n }, (x, i) => M.get(k + "#" + i + TAIL))).data; };
  await put(table(rows), null, null); await put(A, { k: "act", t: "Column added: Twice" }, table(rows)); const B = Object.assign({}, A, { data: Object.assign({}, A.data, { made: { c1: rows.map((r) => r[0] * 3) } }) }); check(J(live().made) === J(A.data.made), "a formula's column: its " + N + " values stand in the store beside the rows", J((live().made.c1 || []).slice(0, 4)));
  await put(B, { k: "act", t: "Column changed: Twice" }, A); const L = await V.list(k); check(J(live().made) === J(B.data.made) && J((await V.load(k, L.was[1].id)).data.made) === J(A.data.made) && !(await V.load(k, L.was[0].id)).data.made, "and each version reads with its own");
}
// a record without rows (a dashboard drawn from a source) and one kept in one value before parts
{
  const D = (t) => ({ data: { of: "abcd", title: "D", charts: t, source: { file: "", rows: 0 } }, name: "", when: new Date().toISOString() }), k = "page:dash", put = async (r, m) => { await wait(); await tx("readwrite", (st) => { V.put(st, T, k, r, { made: m }); return null; }); };
  await put(D([1]), null); await put(D([2]), { k: "act", t: "Done" }); const L = await V.list(k); check(L.was.length === 1 && J((await V.load(k, L.was[0].id)).data.charts) === "[1]", "a head alone has versions too");
  M.set("page:oldy" + TAIL, table([[1], [2]])); await wait(); await tx("readwrite", (st) => { V.put(st, T, "page:oldy", table([[1], [3]]), { made: { k: "save" } }); return null; }); const O = await V.list("page:oldy"); check(J((await V.load("page:oldy", O.was[0].id)).data.rows) === "[[1],[2]]", "a record kept in one value before is a version as it was");
}
// ---- what was changed since the version before (step VS1b, the point F290; templates/versdiff.js), against answers written here by hand
{
  const D = P.versdiff, T = (typed, o) => { const w = typed[0].map((x, i) => "d" + i); return Object.assign({ title: "T", source: { file: "Typed figures.csv" }, typed, cols: w, sums: [], dims: {}, labels: Object.fromEntries(w.map((k, i) => [k, typed[0][i]])), rows: typed.slice(1).map((r) => r.slice()) }, o); };
  let runs = 0; const slices = async (n, size, step) => { for (let i = 0; i < n; i += size) { runs++; step(i, Math.min(n, i + size)); } }, diff = (a, b) => D.compare(a, b, slices), W = (l) => l.map((x) => (typeof x === "string" ? x : x.own)).join(""), way = (d) => d.steps.map((s) => W(D.says(d, s))), all = (d) => d.steps.length + ": " + J(way(d));
  const H = ["Item", "Units", "Region"], R = [["Lamp", "120", "North"], ["Chair", "95", ""], ["Desk", "-140", "n/a"], ["Shelf", "12", "Up"], ["Stool", "60", "West"]], sheet = (l, o) => T([H].concat(l), o), was = sheet(R);
  let d = await diff(was, sheet([R[0], ["Chair", "96", "West"], ["Desk", "", "n/a"], R[3], R[4]]));
  check(J(way(d)) === J(["Units, row 3. Before: 95", "Region, row 3. Before: nothing", "Units, row 4. Before: -140"]) && d.counts.cells === 3 && J(Object.keys(d.row(2).cells)) === J(["d1", "d2"]) && d.before(3, "d1") === "-140" && W(D.note(d, 2, "d2")) === "Before: nothing" && !D.note(d, 1, "d1").length, "a changed cell, one filled and one emptied, each with what stood there: " + all(d));
  d = await diff(was, sheet([R[0], R[3], ["New", "1", "x"], ["Newer", "2", "y"], R[4]]));
  check(J(way(d)) === J(["2 rows deleted here: Chair \u00b7 95; Desk \u00b7 -140 \u00b7 n/a", "2 rows added: 4\u20135"]) && d.row(2).out.length === 2 && d.row(3).in === 1 && d.row(4).in === 1 && W(D.note(d, 2, null, "row")) === "2 rows deleted here: Chair \u00b7 95\nDesk \u00b7 -140 \u00b7 n/a", "rows deleted stand where they stood, rows put in under each other go together: " + all(d));
  d = await diff(was, sheet(R.slice(0, 4))); check(J(way(d)) === J(["Row deleted here: Stool \u00b7 60 \u00b7 West"]) && d.row(4).end === 1, "the last row deleted stands under the last one left: " + all(d));
  d = await diff(was, sheet([R[4], R[0], R[1], R[2], R[3]])); check(J(way(d)) === J(["Row moved: 2. It stood in row 6"]), "a row dragged says where it stood: " + all(d));
  d = await diff(was, sheet([R[1], R[2], R[0], R[3], R[4]])); check(d.counts.sorted === true && !d.steps.length && W(D.sums(d)[0][1]) === "Sorted", "sorted by its items: said once, no row marked as moved: " + J(d.counts));
  const up = [["a", "1", ""], ["b", "2", ""], ["c", "3", ""], ["d", "4", ""]]; d = await diff(sheet(up), sheet(up.slice().reverse())); check(d.counts.sorted === true && !d.steps.length, "sorted the other way round is sorted too");
  d = await diff(sheet(up), sheet(up.map((r) => [r[0], "9" + r[1], ""]))); check(d.steps.length === 4 && d.before(4, "d1") === "4", "a whole column changed: each cell with its own before");
  d = await diff(was, sheet([R[1], R[2], ["Shelf", "13", "Up"], R[4]])); check(d.before(3, "d1") === "12" && J(way(d)) === J(["Row deleted here: Lamp \u00b7 120 \u00b7 North", "Units, row 4. Before: 12"]), "under a row deleted, a changed cell says what stood in its own row before: " + all(d));
  d = await diff(was, was); check(!d.steps.length && !D.sums(d).length, "nothing changed: nothing to go through");
  // columns: put in, taken out, named anew, the reader's own
  const C = (o) => T([["Item", "Team", "Units"]].concat(R.map((r) => [r[0], "", r[1]])), o); d = await diff(was, C()); check(J(way(d)) === J(["Column added: Team", "Column deleted here: Region"]) && d.col("d1").in === 1 && d.col("d2").end === 1 && !d.counts.cells, "a column put in and one taken out, no cell of theirs counted: " + all(d));
  d = await diff(was, T([["Item", "Pieces", "Region"]].concat(R))); check(J(way(d)) === J(["Pieces, row 1. Before: Units"]), "a heading typed anew: " + all(d)); d = await diff(was, sheet(R, { names: { d1: { from: "Units", to: "Pieces" } } })); check(J(way(d)) === J(["Pieces, row 1. Before: Units"]), "a column given another name: " + all(d));
  const calc = (o) => ({ calc: [Object.assign({ id: "a1", kind: "calc", name: "Twice", a: "d1", op: "*", n: 2 }, o)] }); d = await diff(was, sheet(R, calc())); check(J(way(d)) === J(["Column added: Twice"]), "a column of the reader's own put in: " + all(d)); d = await diff(sheet(R, calc()), sheet(R, calc({ n: 3 }))); check(d.steps.length === 1 && d.steps[0].k === "calc" && /^Twice\. Worked out another way\. Before: /.test(way(d)[0]), "and worked out another way: " + all(d));
  const own = (fm) => ({ calc: [{ id: "c1", kind: "fm", name: "Half", fm, is: "sum" }], made: { c1: R.map((r) => r[1] / 2) } }); d = await diff(was, sheet(R, own("={d1}/2"))); const d2 = await diff(sheet(R, own("={d1}/2")), sheet(R, own("={d1}/2+0"))); check(J(way(d)) === J(["Column added: Half"]) && (d.col("fc1") || {}).in === 1 && d2.steps.length === 1 && d2.steps[0].k === "calc" && d2.steps[0].key === "fc1", "a column made by a formula goes by its own key, put in and changed: " + all(d) + all(d2));
  // a formula: typed anew it is a change, its result that follows is none, and the same one a row further down is the same
  const F = (l, fm, o) => sheet(l, Object.assign({ sheet: { v: 2, n: l.length + 1, m: 3, cw: [0, 0, 0], rh: {}, fm, f: [] } }, o)), f0 = F(R, [[1, 1, "=60*2"], [4, 1, "=B2/10"]]); d = await diff(f0, F([["Lamp", "200", "North"], R[1], R[2], ["Shelf", "20", "Up"], R[4]], [[1, 1, "=100*2"], [4, 1, "=B2/10"]])); check(J(way(d)) === J(["Units, row 2. Before: =60*2  (120)"]), "a formula typed anew, not what follows from it: " + all(d));
  d = await diff(f0, F([["Top", "1", ""]].concat(R), [[2, 1, "=60*2"], [5, 1, "=B3/10"]])); check(J(way(d)) === J(["Row added: 2"]), "a row over the formulas alone: " + all(d));
  // the look: what and where, by whole columns, cells and rows, put on and taken off
  const L = (o, more) => sheet(R, Object.assign({ sheet: Object.assign({ v: 2, n: 6, m: 3, cw: [0, 0, 0], rh: {}, fm: [], f: [] }, o) }, more)), look = async (a, b) => { const z = await diff(a, b), k = way(z); check(J(V.said(V.made("", a, b, { saved: true, edits: { cells: 0, in: { rows: 0, cols: 0 }, out: { rows: 0, cols: 0 } } })).map((x) => x.own || x).join("")) === J(k.length > 3 ? k.slice(0, 3).join(", ") + ", and " + (k.length - 3) + " more" : k.join(", ")), "the list says what the marks say: " + J(k)); return J(k); };
  check(await look(was, L({ f: [[1, 0, { b: 1, fill: "#ffe08a" }], [2, 0, { b: 1, fill: "#ffe08a" }], [4, 2, { i: 1 }]] })) === J(["Bold, Fill colour (A2:A3)", "Italic (C5)"]), "bold and a colour on two cells are one, italic on another is another");
  check(await look(L({ wr: [[1, { f: { b: 1 } }]] }), was) === J(["Taken off: Bold (Units)"]) && await look(L({ wr: [[1, { f: { b: 1 } }]] }), L({ wr: [[1, { f: { b: 1 } }]], f: [[3, 1, 0]] })) === J(["Taken off: Bold (B4)"]), "taken off a column, and off one cell of it");
  check(await look(was, L({ cw: [2, 0, 0], rh: { 3: 0.6 }, mg: [[1, 0, 1, 2]], tb: { total: 0, band: 1, hc: [2] } })) === J(["Column width (Item)", "Hidden now (Region)", "Row height (4)", "Merged cells (A2:B2)", "Banded rows"]), "a width, a height, a hidden column, merged cells, the table's bands: " + await look(was, L({ cw: [2, 0, 0], rh: { 3: 0.6 }, mg: [[1, 0, 1, 2]], tb: { band: 1, hc: [2] } })));
  // a file's source, whose look goes by its columns and whose rows are the record's own
  const file = (o, n) => ({ title: "F", source: { file: "f.csv" }, cols: ["d0", "m0"], sums: ["m0"], dims: { d0: ["North", "South"] }, labels: { d0: "Region", m0: "Units" }, rows: Array.from({ length: n || 4 }, (x, i) => [i % 2, i]), ...o });
  check(await look(file(), file({ look: { wear: { m0: { f: { b: 1 } } }, order: ["m0", "d0"] } })) === J(["Bold, Column moved (Units)"]), "a file's source: a column's look, and the same one moved");
  const big = file({}, 250000), big2 = file({}, 250000); big2.rows[200000] = [1, -5]; big2.rows.splice(100000, 1); runs = 0; d = await diff(big, big2); check(J(way(d)) === J(["Row deleted here: North \u00b7 100,000", "Region, row 200001. Before: North", "Units, row 200001. Before: 200,000"]) || d.steps.length === 3, "250,000 rows: " + all(d)); check(runs <= 126, "read once each, a run at a time: " + runs);
}
console.log(bad ? bad + " of " + n + " are not so" : "versions: " + n + " checks hold"); process.exit(bad ? 1 : 0);
