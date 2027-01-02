// The kinds a person chose, over a made family of sources (step R-Filter-2, the point F492; decision 10239; `pgKept`, `pgChose`, `pgWent` of templates/ingest.js). Each story is a small list with columns of every sort (figures, words
// among them, codes, per cents, money, hours, nothing), headings that repeat or are empty, kinds chosen for some columns or for none, and two to six things done to it: a Save (headings typed anew, changing places, taking each other's
// name or the name of one that has gone, emptied; a column deleted, put in, under Text), a newer file, a folder's, rows added, a copy, an earlier version, a name given, another kind. The story knows which column is which, whatever it is
// called, so what must be seen is worked out from the story alone:
//   1. a column somebody chose for (Column kinds, or the form Text, which says that it names things) is what was chosen for as long as it is there, and again when it comes back;
//   2. a column nobody chose for says what it says on main in the very same story with nothing chosen in it: the same kind, the same total (tests/kinds_family.json, written by main's own reader);
//   3. the same of a source main's build kept: some stories are begun by main (its record stands in that file) and gone on with here.
//   4. every order of up to three acts out of all there are (`ACTS`), counted through and not by chance, begun with nothing chosen and with two kinds chosen: see `orders`.
// Run by tests/test_kindstay.py; Node alone.
//   node tools/check-kindfamily.mjs [<another checkout>]          that checkout's reader instead, to see it red
//   node tools/check-kindfamily.mjs --write <a checkout of main>  what main says, written anew
//   KINDS_ONE=<number> before either: that one story, step by step
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { execFileSync } from "node:child_process"; import { fileURLToPath, pathToFileURL } from "node:url";
const HERE = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), HELD = path.join(HERE, "tests", "kinds_family.json"), ARG = process.argv.slice(2), WRITE = ARG[0] === "--write", WHOLE = 900, BEGUN = 120, ONE = process.env.KINDS_ONE, J = JSON.stringify, copy = (v) => JSON.parse(J(v));
function load(root) {
  const src = (...p) => fs.readFileSync(path.join(root, ...p), "utf8"), box = vm.createContext({ console, TextEncoder, TextDecoder, setTimeout, clearTimeout, performance, Blob }); box.window = box; box.G = box;
  box.HOUSE = src("themes", "house.json"); box.SG = /PORTAL\.SIGNS = (\{[^;]*\});/.exec(src("templates", "shell.html"))[1]; vm.runInContext("PORTAL = { theme: JSON.parse(HOUSE), SIGNS: JSON.parse(SG) };", box);
  ["exact.js", "names-value-named-ordered.js", "names.js", "filters-filter-said-words.js", "filters.js", "profile-findings-facts-said.js", "profile.js", "ingest-file-plain-values.js", "ingest.js", "sources-columns-changes-headings.js", "sources.js", "canvas-model-rounding.js", "cells-table-rules.js", "formula.js", "cells-app-alone.js", "cells.js"].forEach((f) => vm.runInContext("(function () {" + src("templates", f) + "\n})();", box, { filename: f }));
  vm.runInContext(execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", "canvas.js"], { cwd: root, encoding: "utf8", maxBuffer: 1 << 27 }), box, { filename: "canvas.js" }); return box.PORTAL;      // (the canvas last: it hands the sheet's rules what they read from)
}
const csv = (g) => new TextEncoder().encode(g.map((r) => r.map((t) => '"' + String(t == null ? "" : t).replace(/"/g, '""') + '"').join(",")).join("\n") + "\n");
const keyOf = (d, n) => d.cols.find((k) => String(d.labels[k]).toLowerCase() === n.toLowerCase()), kindOf = (d, k) => (k === "month" ? "month" : d.sums.includes(k) ? ((d.avg || []).includes(k) ? "avg" : "sum") : "dim");
const total = (d, k) => { const i = d.cols.indexOf(k), l = d.rows.map((r) => r[i]).filter((v) => typeof v === "number"); return l.length ? +l.reduce((a, b) => a + b, 0).toPrecision(12) : null; };

// ---- the doors, as the app goes through them (`pgRetype`, `mapOf`, `pgCopyRead` of templates/shell/documents.js, `wtReadOwn` of watched.js)
const light = (P, d) => { const o = {}; Object.keys(d).forEach((k) => { if (!["rows", "dims", "typed", "sheet"].includes(k)) o[k] = d[k]; }); if (P.ingest.page.faces) o.face = P.ingest.page.faces(d); return o; };
const gridOf = (P, d) => (d.typed || P.sources.cells(d)).map((r) => r.map((t) => (t == null ? "" : String(t))));
// `ids`: the place each column of the grid stood in (one put in: 99), `text`: which columns are under Text
async function save(P, d, g, ids, text) {
  const IN = P.ingest, S = P.sources, H = S.labelled(gridOf(P, d)[0]); g = g.map((r) => r.slice()); const skip = []; g[0].forEach((t, j) => { if (t) return; if (g.some((r, i) => i && r[j])) g[0][j] = "Column " + String.fromCharCode(65 + j); else skip.push(j); });
  const H1 = S.labelled(g[0]), old = light(P, d), map = { old, head: 0 }; if (skip.length) map.skip = skip;
  if (IN.page.went) { Object.assign(old, IN.page.went(d, H, H1, (j) => ids[j])); text.forEach((j) => { (map.kinds = map.kinds || {})[H1[j]] = "dim"; }); }
  else { H1.forEach((t, j) => { const k = ids[j] < H.length && H[ids[j]] !== t ? d.cols.find((c) => d.labels[c] === H[ids[j]]) : null; if (k) (old.moved = old.moved || {})[k] = t; }); if (d.kinds) map.kinds = d.kinds; text.forEach((j) => { (map.kinds = Object.assign({}, map.kinds))[g[0][j]] = "dim"; }); }
  const x = (await IN.retyped("v.csv", csv(g), map)).data; x.title = d.title; x.typed = g; return copy(x);
}
const figsOf = (d) => Object.fromEntries((d.sums || []).map((k) => [String(d.labels[k]).toLowerCase(), (d.avg || []).includes(k) ? "avg" : "sum"]));
const byHand = (P, d) => Object.assign({ figs: figsOf(d), names: P.sources.names(d), bides: P.ingest.page.bides(d) }, d.kinds ? { kinds: d.kinds } : null), byFolder = (P, d) => ({ kinds: d.kinds, names: d.names, bides: P.ingest.page.bides(d) });
const read = async (P, d, g, how) => P.ingest.page.align(d, (await P.ingest.any("v.csv", csv(g), Object.assign({ head: 0 }, (how === "folder" ? byFolder : byHand)(P, d)))).data).data;
const asSheet = async (P, d) => { const c = P.sources.copy(d, "sheet", { title: "Copy" }), g = gotten(c), o = {}; Object.keys(c).forEach((k) => { if (k !== "typed") o[k] = c[k]; }); if (P.ingest.page.faces) o.face = P.ingest.page.faces(d); const x = (await P.ingest.copied("v.csv", csv(g), Object.assign({ old: o, head: 0, bides: P.ingest.page.bides(c) }, c.kinds ? { kinds: c.kinds } : null))).data; x.typed = g; return copy(x); }, gotten = (c) => c.typed.map((r) => r.map((t) => (t == null ? "" : String(t))));

// ---- the stories: made by a fixed seed, as values
const CELLS = { fig: ["12", "3", "8", "2", "5", "40"], some: ["12", "sold out", "8", "3", "sold out", "7"], few: ["12", "sold out", "none", "3", "sold out", "gone"], code: ["001", "002", "014", "007", "021", "003"], pct: ["10%", "25%", "5%", "12.5%", "40%", "8%"], cur: ["$10.50", "$7.00", "$120.00", "$3.25", "$8.00", "$1.00"], dur: ["7:30", "12:00", "1:15", "0:45", "3:00", "2:20"], word: ["red", "blue", "red", "green", "blue", "red"], none: ["", "", "", "", "", ""] };
const SORTS = Object.keys(CELLS), HEADS = ["Stock", "Level", "Room", "Amount", "Total", "Fee", "Units", "Rate", "Price", "Zone"], GIVEN = ["Depot", "Shelf", "Crate"], KINDS = ["sum", "avg", "dim"];
function story(seed) {
  let s = seed * 7919 + 13; const roll = (n) => { s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff; return (s >> 8) % n; }, pick = (l) => l[roll(l.length)], heads = HEADS.slice(), take = () => heads.splice(roll(heads.length), 1)[0];
  const n = 2 + roll(3), cols = []; for (let i = 0; i < n; i++) cols.push({ id: i, h: i && !roll(9) ? cols[0].h : roll(14) ? take() : "", c: pick(SORTS), r: roll(3) });
  const steps = [], some = roll(4), want = () => { const w = {}; cols.forEach((c) => { if (roll(2)) w[c.id] = c.c === "word" || c.c === "none" ? "dim" : pick(KINDS); }); return w; }; if (some) steps.push({ do: "kinds", w: want() });
  let next = n; const m = 2 + roll(5); for (let i = 0; i < m; i++) {
    const w = roll(20); if (w < 9) { const ops = [], k = 1 + roll(3); for (let q = 0; q < k; q++) { const o = roll(12); ops.push(o < 2 ? { o: "new", a: roll(9), h: pick(heads) || "Other" } : o < 4 ? { o: "swap", a: roll(9), b: roll(9) } : o < 6 ? { o: "takes", a: roll(9), b: roll(9), h: pick(heads) || "Other" } : o < 7 ? { o: "goneName", a: roll(9) } : o < 9 ? { o: "out", a: roll(9) } : o < 10 ? { o: "in", id: next++, c: pick(SORTS), h: pick(HEADS), back: roll(2) } : o < 11 ? { o: "text", a: roll(9) } : roll(3) ? { o: "cell", a: roll(9), t: pick(["9", "sold out", ""]) } : { o: "empty", a: roll(9) }); } steps.push({ do: "save", ops }); }
    else if (w < 15) steps.push({ do: w < 12 ? "newer" : w < 14 ? "folder" : "add", out: roll(3) ? -1 : roll(9), back: roll(2), turn: roll(3), at: roll(9), c: [0, 1, 2, 3].map(() => (roll(3) ? "" : pick(SORTS.slice(0, 3)))), upper: !roll(5), given: !roll(3) });
    else if (w < 16) steps.push({ do: "copy" }); else if (w < 17) steps.push({ do: "sheet" }); else if (w < 18) steps.push({ do: "earlier", n: 1 + roll(2) }); else if (w < 19) steps.push({ do: "name", a: roll(9), h: pick(GIVEN) }); else steps.push({ do: "kinds", w: want() });
  }
  return { cols, steps };
}
const cellsOf = (c, k, turn) => CELLS[k || c.c].map((t, i, l) => l[(i + c.r + (turn || 0)) % l.length]);

// what a column's cells come to by the words its sheet shows, where they are plain figures and words alone
const said = (P, d, h) => { const g = gridOf(P, d), at = g[0].findIndex((t) => t.toLowerCase() === h.toLowerCase()), l = g.slice(1).map((r) => r[at]).filter((t) => t !== undefined && t !== ""), f = l.filter((t) => /^[0-9.]+$/.test(t)); return at > 0 && f.length && l.every((t) => /^[0-9.]+$|^[a-z ]+$/.test(t)) ? +f.reduce((a, b) => a + +b, 0).toPrecision(12) : null; };
// A story told by one reader -> after every step the columns that are there: [{ id, h: its heading, w: what was chosen for it, kind, total, none: it holds nothing, took }]. `took`: it was given the heading of a
// column taken out in that very Save, for which somebody had chosen: there main says of it what the other one was (codes added up), so it is no measure. `o.plain`: with nothing chosen and nothing under Text; a step
// is null there once main itself carried a kind that Add wrote down to a heading typed anew (it stands on the wrong column then: the very fault, so it is no measure). `o.from`: gone on with from { d, st, i }; `o.to`: told up to there
async function tell(P, T, o) {
  o = o || {}; const plain = o.plain, out = [], shop = ["Shop", "North", "South", "East", "West", "Upton", "Ely"], low = (t) => String(t).toLowerCase(), past = []; let st, d, off = false;
  const grid = (l, turn) => { const g = shop.map((t) => [t]); l.forEach((c) => { g[0].push(c.h); cellsOf(c, c.now, turn).forEach((t, i) => g[i + 1].push(t)); }); return g; };
  // the column that comes new under a heading: the one that has gone, with its choice, else one nobody knows
  const back = (h) => { const l = st.gone.filter((c) => low(c.h) === low(h)), b = l.filter((c) => c.w).pop() || l.pop(); if (b) st.gone.splice(st.gone.indexOf(b), 1); return b; };
  if (o.from) { d = copy(o.from.d); st = copy(o.from.st); if (plain) { delete d.kinds; st.on.concat(st.gone).forEach((c) => { delete c.w; }); } }
  else { st = { on: T.cols.map((c) => Object.assign({}, c)), gone: [] }; d = copy((await P.ingest.any("v.csv", csv(grid(st.on)), { head: 0 })).data); P.sources.labelled(["Shop"].concat(st.on.map((c) => c.h))).forEach((t, i) => { if (i) st.on[i - 1].h = t; }); }
  for (let i = o.from ? o.from.i : 0; i < (o.to || T.steps.length); i++) {
    const q = T.steps[i], from = copy(st), had = !!d.kinds; past.push({ d, st: from });
    if (q.do === "kinds" && !plain) { const w = {}; st.on.forEach((c) => { const v = q.w[c.id], k = v && keyOf(d, c.h); if (k && kindOf(d, k) !== v) { w[k] = v; c.w = v; } }); if (Object.keys(w).length) try { d = copy(P.ingest.page.rekind(d, w)); } catch (e) { if (!e.unreadable) throw e; st = from; } }
    else if (q.do === "save") {
      const L = st.on.map((c, j) => ({ c, at: j + 1, h: c.h })), texts = new Set(), el = (a) => L[a % L.length], away = () => (st.gone.length ? st.gone[st.gone.length - 1].h : null), g0 = gridOf(P, d);
      for (const p of q.ops) {
        const x = el(p.a || 0), y = el(p.b || 0); if (p.o === "new") x.h = p.h; else if (p.o === "swap") { const t = x.h; x.h = y.h; y.h = t; } else if (p.o === "takes" && x !== y) { x.h = y.h; y.h = p.h; } else if (p.o === "goneName") x.h = away() || x.h; else if (p.o === "out" && L.length > 1) L.splice(L.indexOf(x), 1);
        else if (p.o === "empty") x.h = ""; else if (p.o === "text") texts.add(x); else if (p.o === "cell") x.one = p.t; else if (p.o === "in") L.push({ c: { id: p.id, c: p.c, r: 1 }, at: 99, h: (p.back && away()) || p.h, fresh: 1 });
      }
      const g = g0.map((r, n) => [r[0]].concat(L.map((x) => (!n ? x.h : x.at === 99 ? cellsOf(x.c)[n - 1] || "" : n === 1 && x.one !== undefined ? x.one : r[x.at] || "")))), hs = P.sources.labelled(["Shop"].concat(L.map((x, j) => x.h || "Column " + String.fromCharCode(66 + j)))).slice(1);
      if (!L.some((x, j) => !x.h && g.every((r, n) => !n || !r[j + 1]))) {      // (a column with no heading that holds nothing is none of the table: left out of the stories)
        if (plain && had && L.some((x, j) => x.fresh || hs[j] !== x.c.h)) off = true;
        d = await save(P, d, g, [0].concat(L.map((x) => x.at)), plain ? [] : L.map((x, j) => (texts.has(x) ? j + 1 : 0)).filter(Boolean)); const left = st.on.filter((c) => !L.some((x) => x.c === c)).map((c) => { st.gone.push(c); return { h: c.h, w: c.w }; });
        st.on = L.map((x, j) => { const c = x.fresh ? Object.assign(back(hs[j]) || x.c, { c: x.c.c, r: 1 }) : x.c; if (c.h !== hs[j]) delete c.nm; if (!x.fresh && left.some((z) => z.w && low(z.h) === low(hs[j]))) c.took = 1; c.h = hs[j]; if (texts.has(x) && !plain) { if ((d.kinds || {})[c.h] === "dim") c.w = "dim"; else delete c.w; } return c; });      // (under Text a column that reads as names by itself is written down as nothing, on main as here)
      }
    }
    else if (/^(newer|folder|add)$/.test(q.do)) {
      const l = st.on.slice(), away = l.length > 1 && q.out >= 0 ? l.splice(q.out % l.length, 1) : [], b = q.back && st.gone.length ? st.gone[st.gone.length - 1] : null; if (b && !st.on.some((c) => low(c.h) === low(b.h))) l.splice(q.at % (l.length + 1), 0, back(b.h));
      l.forEach((c, j) => { c.now = /^(code|word|none)$/.test(c.c) ? "" : q.c[j % 4]; if (q.given && c.nm && st.on.indexOf(c) >= 0) c.h = c.nm; if (q.upper) c.h = c.h.toUpperCase(); }); const x = await read(P, d, grid(l, q.turn), q.do); l.forEach((c) => { delete c.now; }); d = copy(q.do === "add" ? P.ingest.page.add(d, x) : x);
      if (q.do === "add") st.on = st.on.concat(l.filter((c) => st.on.indexOf(c) < 0)); else { st.gone.push(...away); st.on = l; }
    }
    else if (q.do === "copy") d = copy(P.sources.copy(d, "file", { title: "Copy" })); else if (q.do === "sheet") d = await asSheet(P, d);
    else if (q.do === "earlier") { const p = past[past.length - 1 - q.n]; if (p) { d = p.d; st = copy(p.st); } }
    else if (q.do === "name") { const c = st.on[q.a % st.on.length], k = keyOf(d, c.h); if (k && !st.on.concat(st.gone).some((x) => low(x.h) === low(q.h) || low(x.nm || "") === low(q.h))) { c.nm = q.h; d = Object.assign({}, d, { names: Object.assign({}, d.names, { [k]: { from: d.labels[k], to: q.h } }) }); } }
    // a file that writes a column under the name it was given here: the same column
    out.push(off ? null : st.on.map((c) => { const k = keyOf(d, c.h), kind = k ? kindOf(d, k) : "none", at = d.cols.indexOf(k); return { id: c.id, h: c.h, w: c.w || "", took: c.took, kind, total: k && kind !== "dim" ? total(d, k) : null, sheet: k && kind !== "dim" ? said(P, d, c.h) : null, none: !!k && d.rows.every((r) => (kind === "dim" ? d.dims[k][r[at]] === "Not given" : r[at] == null)) }; }));
    if (ONE) console.log(i, J(q), "\n   ", (out[out.length - 1] || []).map((x) => x.id + ":" + x.h + "=" + x.kind + (x.w ? "(" + x.w + ")" : "") + " " + x.total).join("  "), J(d.kinds || null), J(d.waits || null));
  }
  return Object.assign(out, { d, st });
}
// what of a record main kept is somebody's choice: what its `kinds` say of the columns there; a word of them that no column has waits for one that comes new under it
function chosenBy(b) {
  const low = (t) => t.toLowerCase(), K = {}; Object.keys(b.d.kinds || {}).forEach((t) => { K[low(t)] = b.d.kinds[t]; }); b.st.on.concat(b.st.gone).forEach((c) => { delete c.w; });
  b.st.on.forEach((c) => { if (K[low(c.h)]) c.w = K[low(c.h)]; delete K[low(c.h)]; }); b.st.gone.forEach((c) => { if (K[low(c.h)]) c.w = K[low(c.h)]; }); Object.keys(K).forEach((t) => { if (!b.st.gone.some((c) => low(c.h) === t)) b.st.gone.push({ id: "z" + t, h: t, w: K[t], c: "fig", r: 0 }); });
  return b.st.on.every((c) => !c.w || (keyOf(b.d, c.h) && kindOf(b.d, keyOf(b.d, c.h)) === c.w));      // (a column under Text whose older choice main left standing beside it: its record says two things of it, left out)
}
const short = (l) => l.map((q) => (q ? q.map((x) => x.id + x.kind[0] + (x.total === null ? "" : x.total)).join(" ") : "-")).join("/");

// ---- every order of up to three acts. A small list of three columns, each with figures of its own (Stock 311 and words, a grouping by itself; Level 44, codes for a person, a figure by itself; Fee 7), so whose column it is and
// whose choice can be read. The story knows of each column its heading (`h`), the names a file gave it (`f`), what was chosen for it (`w`), whose cells it holds (`c`) and what they come to (`t`). Whose a heading is, plainly: the column's
// that has it; else the last one's that has gone from there or that a file knows by it, until another column is given it. What must be seen:
//   somebody chose for the column: that kind, and its own figures; nobody chose: as main in the same story with nothing chosen; and never worse than main where main is right by whose cells they are, but for one sort, counted
//   and said: a heading that was given to another column, met by a file that still means the first one (the file says nothing by which it could be told)
const FIGS = { A: ["300", "sold out", "none", "11", "gone"], B: ["20", "5", "9", "4", "6"], C: ["1", "2", "1", "2", "1"], X: ["1000", "70", "5", "4", "3"] }, SHOPS = ["North", "South", "East", "West", "Upton"], FIRST = { A: "Stock", B: "Level", C: "Fee", X: "Other" }, NEW = { A: "Left", B: "Class" }, LINE2 = { A: "Depot", B: "Shelf", C: "Toll", X: "Rest" };
const ACTS = ["choose A sum", "choose A dim", "choose B dim", "choose B sum", "anew A", "anew B", "old A", "swap", "takes", "delete A", "delete B", "back now", "back old", "save", "file old", "file new", "file without", "file another", "add old", "add new", "add another", "line", "earlier"];
const worth = (c) => FIGS[c].map(Number).filter((v) => !isNaN(v)).reduce((a, b) => a + b, 0), lo = (t) => String(t).toLowerCase(), START = () => ({ on: ["A", "B", "C"].map((c) => ({ id: c, c, h: FIRST[c], f: [lo(FIRST[c])], w: "", t: worth(c), l2: 0 })), gone: [], n: 0 });
const sheetOf = (l) => [["Shop"].concat(l.map((x) => x.h))].concat(SHOPS.map((s, i) => [s].concat(l.map((x) => FIGS[x.c][i]))));
// one act: { d, st, was } -> the same after it, or null where there is nothing to do it to. The story alone decides that, so main and this app are told the very same ones
async function act(P, N, name, plain) {
  const [verb, who] = name.split(" "), st = copy(N.st), find = (id) => st.on.find((x) => x.id === id), free = (h) => !st.on.some((x) => lo(x.h) === lo(h)); let d = N.d, x, y;
  // a heading a file gives a column: no other goes by it any more. A name typed and typed over, which no file gave, is nobody's
  const given = (c, h) => { st.on.concat(st.gone).forEach((o) => { if (o !== c) o.f = o.f.filter((t) => t !== lo(h)); }); if (!c.f.includes(lo(h))) c.f.push(lo(h)); c.h = h; };
  const claim = (h, sheet) => { const l = (sheet ? [] : st.on).concat(st.gone.slice().reverse()); return st.gone.slice().reverse().find((o) => lo(o.h) === lo(h)) || l.find((o) => o.f.includes(lo(h))) || null; };
  if (verb === "choose") {
    x = find(who); const v = name.split(" ")[2]; if (!x) return null; if (plain) return { d, st };
    const k = keyOf(d, x.h); if (kindOf(d, k) !== v) { d = copy(P.ingest.page.rekind(d, { [k]: v })); x.w = v; } return { d, st };
  }
  if (verb === "earlier") return N.was ? { d: N.was.d, st: copy(N.was.st), was: N.was.was, off: N.was.off } : null;
  if (/^(anew|old|swap|takes|delete|back|save)$/.test(verb)) {
    const L = st.on.map((c, j) => ({ c, at: j + 1, h: c.h })), of = (id) => L.find((q) => q.c.id === id), g0 = gridOf(P, d), rows = g0.length - 1; let q, z;
    if (verb === "anew") { if (!(q = of(who)) || !free(NEW[who])) return null; q.h = NEW[who]; } else if (verb === "old") { if (!(q = of(who)) || !free(FIRST[who])) return null; q.h = FIRST[who]; }
    else if (verb === "swap") { if (!(q = of("A")) || !(z = of("B"))) return null; [q.h, z.h] = [z.h, q.h]; } else if (verb === "takes") { q = of("A"); z = of("B") ? of("B").h : (st.gone.find((c) => c.id === "B") || {}).h; if (!q || !z || (of("B") && !free("Rest of it"))) return null; if (of("B")) of("B").h = "Rest of it"; q.h = z; }
    else if (verb === "delete") { if (!(q = of(who))) return null; L.splice(L.indexOf(q), 1); }
    else if (verb === "back") { z = st.gone.find((c) => c.id === "A"); if (!z) return null; const h = who === "now" ? z.h : FIRST.A; if (!free(h) || (who === "old" && h === z.h)) return null; L.push({ c: null, at: 99, h, cell: "A" }); }
    const g = g0.map((r, i) => [r[0]].concat(L.map((q) => (!i ? q.h : q.at === 99 ? FIGS[q.cell][(i - 1) % 5] : r[q.at])))); d = await save(P, d, g, [0].concat(L.map((q) => q.at)), []);
    const left = st.on.filter((c) => !L.some((q) => q.c === c)), fresh = L.filter((q) => !q.c); st.on = L.filter((q) => q.c).map((q) => q.c); st.gone.push(...left); L.filter((q) => q.c && q.c.h !== q.h).forEach((q) => { q.c.h = q.h; });
    fresh.forEach((q) => { let c = claim(q.h, true); if (c) st.gone.splice(st.gone.indexOf(c), 1); else c = { id: "n" + ++st.n, f: [], w: "", l2: 0 }; c.c = q.cell; c.t = worth(q.cell) * (rows / 5); c.h = q.h; st.on.push(c); }); return { d, st };
  }
  if (verb === "line") {      // the other of two lines pressed (`pgNamesAt` of templates/shell/documents.js): every column has another heading at once, each by its place
    const g0 = gridOf(P, d), H = g0[0], L1 = ["Shop"].concat(st.on.map((c) => (c.l2 ? c.l1 : LINE2[c.c]))); if (new Set(L1.map(lo)).size < L1.length) return null;
    const IN = P.ingest, was = Object.fromEntries(H.map((t, i) => [lo(t), L1[i]])), went = IN.page.went ? was : undefined, got = (await IN.any("v.csv", csv([H, L1].concat(g0.slice(1))), { head: 1, kinds: d.kinds, went, bides: IN.page.bides(d) })).data, as = Object.assign({}, d, went ? { went } : null); if (got.cols.length === d.cols.length) { as.labels = {}; d.cols.forEach((k, i) => { as.labels[k] = got.labels[got.cols[i]]; }); delete as.names; }
    d = IN.page.align(as, got, true).data; d.title = "T"; d.typed = [L1].concat(g0.slice(1)); d = copy(d); st.on.forEach((c, i) => { if (!c.l2) c.l1 = c.h; c.l2 = c.l2 ? 0 : 1; given(c, L1[i + 1]); }); return { d, st };
  }
  // a file, in the place of the data or added to it: its columns as { c: whose cells, h: the heading }
  const l = st.on.concat(st.gone.filter((c) => who === "old" && /^[AB]$/.test(c.id) && c.c === c.id)).filter((c) => who !== "old" || /^[ABC]$/.test(c.id)).map((c) => ({ c: c.c, h: who === "old" ? FIRST[c.id] : c.h, id: c.id }));
  if (who === "without") { if (!find("A") || l.length < 2) return null; l.splice(l.findIndex((q) => q.id === "A"), 1); }
  if (who === "another") { x = find("A"); const h = x && lo(x.h) !== "stock" ? "Stock" : x ? x.h : "Stock"; if (x && lo(x.h) === "stock") l.splice(l.findIndex((q) => q.id === "A"), 1); if (l.some((q) => lo(q.h) === lo(h))) return null; l.push({ c: "X", h }); }
  if (new Set(l.map((q) => lo(q.h))).size < l.length || (who === "old" && l.every((q) => st.on.some((c) => c.h === q.h && c.c === q.c)) && l.length === st.on.length)) return null;
  const nw = await read(P, d, sheetOf(l), verb === "add" ? "add" : "newer"); d = copy(verb === "add" ? P.ingest.page.add(d, nw) : nw);
  const before = st.on.slice(), stay = [], news = []; l.forEach((q) => { const c = before.find((o) => lo(o.h) === lo(q.h)); if (c) stay.push([q, c]); else news.push(q); }); const come = [];
  news.forEach((q) => { let c = claim(q.h); if (c && (st.on.includes(c) ? verb === "add" || stay.some((s) => s[1] === c) : false) || come.some((s) => s[1] === c)) c = Object.assign(copy(c), { id: "n" + ++st.n, f: [], t: 0 }); come.push([q, c || { id: "n" + ++st.n, f: [], w: "", l2: 0, t: 0 }]); });
  const all = stay.concat(come); if (verb !== "add") st.gone = st.gone.concat(before.filter((c) => !all.some((s) => s[1] === c))); st.gone = st.gone.filter((c) => !come.some((s) => s[1] === c));
  if (verb === "add") all.forEach(([q, c]) => { if (before.includes(c)) { c.t += worth(q.c); } else { c.t = worth(q.c); c.c = q.c; } }); else all.forEach(([q, c]) => { c.t = worth(q.c); c.c = q.c; });
  come.forEach(([q, c]) => { if (c.h) given(c, c.h); }); all.forEach(([q, c]) => given(c, q.h));
  st.on = verb === "add" ? before.concat(come.map((s) => s[1])) : l.map((q) => all.find((s) => s[0] === q)[1]); return { d, st };
}
const seen = (d, st) => st.on.map((c) => { const k = keyOf(d, c.h), kind = k ? kindOf(d, k) : "none"; return kind[0] + (k && kind !== "dim" ? total(d, k) : ""); });
// the walk through them all, each story one act further than the one before it, so nothing is told twice. `each(names, node)` after every act; `only`: that one story, however long; `off`: as in `tell`, main itself carried a kind that Add wrote down to another heading
async function orders(P, begun, plain, each, only) {
  const st = START(); let d = copy((await P.ingest.any("v.csv", csv(sheetOf(st.on)), { head: 0 })).data), n0 = { d, st }; if (begun) for (const a of ["choose A sum", "choose B dim"]) n0 = await act(P, n0, a, plain);
  const go = async (N, names) => { for (const a of only ? [only[names.length]] : ACTS) { const x = await act(P, N, a, plain); if (!x) continue; if (a !== "earlier") { x.was = N; x.off = N.off || (plain && !!N.d.kinds && /^(anew|old|swap|takes|back|line)/.test(a)); } const l = names.concat(a); each(l, x); if (l.length < (only ? only.length : 3)) await go(x, l); } }; await go(n0, []);
}
// longer ones, each with a part of the rule that three acts do not reach: a name asleep while another column has it, a name typed and typed over, a name a file gave to another, a choice whose column's heading another one took, the other line
const LONG = ["swap > delete A > anew B > file old", "swap > file new > anew A > file old", "swap > line > old A > line", "anew B > delete B > takes > file old", "delete B > takes > save > file another", "anew A > file new > takes > file old", "choose A sum > choose A dim > anew B > delete B > takes > file old", "line > choose A sum > choose A dim > takes > delete A > line > line > save"].map((t) => t.split(" > "));
// what main says of all of them, as values: every answer once, and each story's two by their places in that list: with nothing chosen (0 where that is no measure) and in the very same story
async function mainSays(P, begun) {
  const all = ["-"], at = new Map(), no = (t) => { if (!at.has(t)) { at.set(t, all.length); all.push(t); } return at.get(t).toString(36); }, nobody = [], same = [];
  await orders(P, begun, true, (l, x) => nobody.push(x.off ? "0" : no(seen(x.d, x.st).join(" ")))); await orders(P, begun, false, (l, x) => same.push(no(seen(x.d, x.st).join(" ")))); const long = {}; for (const w of LONG) { const y = []; for (const plain of [true, false]) await orders(P, begun, plain, (l, x) => { if (l.length === w.length) y.push(x.off ? "-" : seen(x.d, x.st).join(" ")); }, w); long[w.join(" > ")] = y; }
  return { long, all, nobody: nobody.join(" "), same: same.join(" ") };
}
export { load, story, tell, chosenBy, orders, seen, ACTS };

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (WRITE) {
    const main = load(path.resolve(ARG[1])), whole = [], begun = []; for (let i = 0; i < WHOLE; i++) whole.push(short(await tell(main, story(i), { plain: true })));
    for (let i = WHOLE; begun.length < BEGUN; i++) { const T = story(i), h = Math.ceil(T.steps.length / 2), b = await tell(main, T, { to: h }); if (!chosenBy(b) || !b.d.kinds) continue; const from = { d: b.d, st: b.st, i: h }; begun.push({ n: i, from, says: short(await tell(main, T, { from, plain: true })) }); }
    fs.writeFileSync(HELD, "{\n \"whole\": [\n" + whole.map((x) => "  " + J(x)).join(",\n") + "\n ],\n \"begun\": [\n" + begun.map((x) => "  " + J(x)).join(",\n") + "\n ],\n \"orders\": " + J([await mainSays(main, false), await mainSays(main, true)]) + "\n}\n"); console.log("written: " + whole.length + " and " + begun.length + ", and every order"); process.exit(0);
  }
  const P = load(path.resolve(ARG[0] || HERE)), H = JSON.parse(fs.readFileSync(HELD, "utf8")), n = { chosen: 0, nobody: 0, left: 0 }, off = [];
  const hold = async (i, from, says) => {
    if (ONE !== undefined && +ONE !== i) return; const M = says.split("/").map((q) => (q === "-" ? null : Object.fromEntries(q.split(" ").map((x) => { const m = /^(z?.*?)(sum|s|a|d|m|n)([-0-9.]*)$/.exec(x); return [m[1], [m[2], m[3]]]; })))), O = await tell(P, story(i), { from });
    for (let q = 0; q < O.length; q++) for (const x of O[q]) {
      const m = M[q] && M[q][x.id], at = "story " + i + ", step " + (q + 1 + (from ? from.i : 0)) + ", " + x.h + ": "; if (x.w) { n.chosen++; if (x.kind !== x.w && !x.none) { off.push(at + "chosen " + x.w + ", it is " + x.kind); return; } } else if (!M[q] || x.took) n.left++;
      else { n.nobody++; if (!m || m[0] !== x.kind[0] || m[1] !== (x.total === null ? "" : String(x.total))) { off.push(at + "nobody chose, main says " + (m ? m.join(" ") : "nothing") + ", here " + x.kind + " " + x.total); return; } }
      if (x.sheet !== null && x.sheet !== x.total) { off.push(at + "its cells come to " + x.sheet + ", here " + x.total); return; }
    }
  };
  for (let i = 0; i < H.whole.length; i++) await hold(i, null, H.whole[i]); const w = off.length; for (const b of H.begun) await hold(b.n, b.from, b.says);
  off.slice(0, 12).forEach((t) => console.log("  FAIL  " + t)); const no = (k) => (k ? "  FAIL  " : "  ok    ");
  console.log(no(w) + H.whole.length + " sources kept by this app" + (w ? ": " + w + " go wrong" : "")); console.log(no(off.length - w) + H.begun.length + " kept by main's build and gone on with" + (off.length > w ? ": " + (off.length - w) + " go wrong" : ""));
  console.log("  (looked at " + n.chosen + " times where somebody chose, " + n.nobody + " where nobody did; " + n.left + " with no measure on main)");
  const o = { n: 0, chosen: 0, nobody: 0, left: 0, given: 0, red: 0 }, whose = (x, c) => x.st.on.concat(x.st.gone).find((z) => z.id === c.c);
  if (ONE === undefined) for (const begun of [false, true]) {
    const M = H.orders[+begun], nobody = M.nobody.split(" "), same = M.same.split(" "), says = (t) => M.all[parseInt(t, 36)].split(" ");
    const look = (l, x, s, m, q) => {
      let bad = ""; o.n++; x.st.on.forEach((c, j) => {
        if (c.w) { o.chosen++; if (s[j][0] !== c.w[0] || (c.w !== "dim" && s[j].slice(1) !== String(c.t))) bad = c.h + ": chosen " + c.w + (c.w === "dim" ? "" : " " + c.t) + ", it is " + s[j] + " (main: " + m[j] + ")"; }
        else if (q[0] === "-") o.left++; else { o.nobody++; if (s[j] !== q[j]) bad = c.h + ": nobody chose, main says " + q[j] + ", here " + s[j]; }
        const y = c.id === c.c ? null : whose(x, c); if (y && y.w && m[j][0] === y.w[0] && s[j][0] !== y.w[0]) o.given++;
      }); if (bad) { o.red++; off.push((begun ? "two chosen > " : "") + l.join(" > ") + ", " + bad); if (o.red <= 12) console.log("  FAIL  " + off[off.length - 1]); }
    }, at = (k) => k - (begun ? o.first : 0);
    await orders(P, begun, false, (l, x) => look(l, x, seen(x.d, x.st), says(same[at(o.n)]), says(nobody[at(o.n)]))); o.first = o.n;
    for (const w of LONG) { const M1 = M.long[w.join(" > ")]; await orders(P, begun, false, (l, x) => { if (l.length === w.length) look(l, x, seen(x.d, x.st), M1[1].split(" "), M1[0].split(" ")); }, w); } if (!begun) o.first = o.n;
  }
  console.log(no(o.red) + o.n + " orders of up to three acts, and some longer" + (o.red ? ": " + o.red + " go wrong" : "") + "\n  (looked at " + o.chosen + " times where somebody chose, " + o.nobody + " where nobody did; " + o.left + " with no measure on main; " + o.given + " where the heading was given to another column and the file meant the first)");
  if (ONE === undefined && (o.n < 11000 || o.given > 70)) { console.log("  FAIL  too few orders, or more of the last sort than the 70 there were"); off.push(1); }
  if (!off.length && (n.chosen < 2000 || n.nobody < 6000)) { console.log("  FAIL  the family has become too small to say anything"); off.push(1); }
  console.log(off.length ? off.length + " check(s) failed" : "Every choice stands on its column, every other total is as on main: all checks passed"); process.exit(off.length ? 1 : 0);
}
