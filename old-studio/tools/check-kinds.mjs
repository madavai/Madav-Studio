// Column kinds: a kind changed never changes what a cell holds (step HF4, the point F339; the rule `pgRekind` of templates/ingest.js, the writing of a cell `PORTAL.sources.says`).
// Every column of the files of tests/kinds_cases.json is given every other kind and set back. Held, cell by cell: what each cell says (PORTAL.sources.cells: what the sheet shows) is
// the same after the change and after the way back; no other column changes; under a figure's kind a cell that is no figure is no value, never 0, so the count and the sum of the true
// figures are those the reader itself gives when the file is read with that choice, and the answers worked out by hand; money and per cents keep their form; set back, the record
// is as it was read. Run by tests/test_kinds.py.
//   node tools/check-kinds.mjs [<folder of another checkout>]     (the folder: the same check against that checkout's templates, to see it red before the mend)
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url"; import { write as bookOf, put } from "./workbooks.mjs";
const HERE = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), ROOT = process.argv[2] || HERE, T = JSON.parse(fs.readFileSync(path.join(HERE, "tests", "kinds_cases.json"), "utf8")), J = JSON.stringify;
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const src = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), page = src("templates", "shell.html"), signs = JSON.parse(/PORTAL\.SIGNS = (\{[^;]*\});/.exec(page)[1]);      // the app's one table of money signs, as the page hands it
// the reader, the sources' rules and the sheet's own (how a figure is written in its form, how hours are read), as the page has them: the canvas last, which hands the sheet's rules what they read from
globalThis.window = globalThis; globalThis.PORTAL = { theme: JSON.parse(src("themes", "house.json")), SIGNS: signs };
["exact.js", "names-value-named-ordered.js", "names.js", "filters-filter-said-words.js", "filters.js", "profile-findings-facts-said.js", "profile.js", "ingest-file-plain-values.js", "ingest.js", "sources-columns-changes-headings.js", "sources.js", "canvas-model-rounding.js", "cells-table-rules.js", "formula.js", "cells-app-alone.js", "cells.js"].forEach((f) => new Function(src("templates", f))());
new Function(execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", "canvas.js"], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 }))();
const P = globalThis.PORTAL, IN = P.ingest, S = P.sources;
// a case's file as bytes: a text file's lines, or a workbook written from its rows
const bytesOf = (F) => (F.book ? bookOf({ sheets: [{ name: "Sheet1", cells: put({}, "A1", F.book) }] }) : new TextEncoder().encode(F.lines.join("\n") + "\n")), fileOf = (F) => (F.book ? "v.xlsx" : "v.csv");
const read = async (F, kinds) => (await IN.any(fileOf(F), bytesOf(F), kinds ? { kinds } : undefined)).data;
const keyOf = (d, name) => d.cols.find((k) => d.labels[k] === name), kindOf = (d, k) => (k === "month" ? "month" : d.sums.indexOf(k) >= 0 ? ((d.avg || []).indexOf(k) >= 0 ? "avg" : "sum") : "dim");
const col = (d, name) => { const cs = S.cells(d), i = cs[0].indexOf(name); return i < 0 ? null : cs.slice(1).map((r) => r[i]); };
const figs = (d, name) => { const k = keyOf(d, name), i = d.cols.indexOf(k); return d.sums.indexOf(k) < 0 ? null : d.rows.map((r) => r[i]).filter((x) => x != null); };
const tot = (d, name) => { const v = figs(d, name); return v ? { n: v.length, sum: +v.reduce((a, b) => a + b, 0).toPrecision(12) } : null; };
const byName = (d, o) => Object.keys(o || {}).map((k) => [d.labels[k], o[k]]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
// what a record keeps beside its cells, by the columns' names (a column whose kind changes gets a new key): how figures are written, which cells keep their own words, the words among figures, units, what each column is
const kept = (d, names) => J([byName(d, d.forms), (d.said || []).map((k) => d.labels[k]).sort(), byName(d, d.words), byName(d, d.unit), byName(d, d.mixed), d.cols.map((k) => d.labels[k] + "=" + kindOf(d, k)), names === false ? 0 : byName(d, Object.fromEntries(Object.keys(d.dims).map((k) => [k, d.dims[k].slice().sort()])))]);

// a workbook stands as the app keeps it: its own sheet beside the record (pgFormulas of templates/shell/documents.js)
const kept1 = (got) => { const g = got.notes.grid, d = got.data; if (g) { d.typed = g.rows; d.sheet = { v: 2, n: g.n, wr: g.wr, nf: g.nf }; d.source.whole = true; const w = g.wr && S.worn(d); if (w) d.source.wear = w; } return d; }, whole = async (F) => kept1(await IN.any(fileOf(F), bytesOf(F)));
for (const fname of Object.keys(T.files)) {
  const F = T.files[fname], base = await (F.book ? whole(F) : read(F)), names = F.book ? F.book[0] : F.lines[0].split(","), off = { forth: [], others: [], zero: [], reader: [], form: [], back: [], kept: [], want: [] }; let n = 0;
  for (const name of names) {
    const k0 = keyOf(base, name), was = kindOf(base, k0), w0 = col(base, name), dated = was === "dim" && base.rows.some((r) => typeof r[S.saidAt(base, k0)] === "number");
    for (const to of ["dim", "sum", "avg", "month"]) {
      if (to === was) continue; let a; try { a = IN.page.rekind(base, { [k0]: to }); } catch (e) { if (!e.unreadable) throw e; continue; }      // the only grouping made a figure is refused in words
      n++; const tag = fname + " " + name + " " + was + " to " + to, k1 = keyOf(a, name), ref = await read(F, { [name]: to });
      // every cell says what it said; a date made the month says its day as the app writes a day (step IN2: the day goes along), and the way back gives the word it was
      const w1 = col(a, name), asDay = (w) => { const x = to === "month" && w ? IN.day(w) : null; return x == null ? null : S.dayWords(x); };
      // (a workbook's figure made a grouping is named as the reader names it, by what the sheet shows: 25%, $1,234.50; step KN1)
      if (F.book && to === "dim" ? J(w1) !== J(col(ref, name)) : !w0.every((w, i) => w1[i] === w || w1[i] === asDay(w))) off.forth.push(tag + ": " + J(w1) + " for " + J(w0));
      if (!names.every((x) => x === name || (J(col(a, x)) === J(col(base, x)) && J(tot(a, x)) === J(tot(base, x))))) off.others.push(tag);
      if (to === "sum" || to === "avg") {
        const at = a.cols.indexOf(k1), t = S.saidAt(a, k1), zero = a.rows.filter((r, i) => r[at] === 0 && !/^[-+(]?[^0-9]*0([.,]0+)?\D*$/.test(w0[i])).length; if (zero) off.zero.push(tag + ": " + zero + " cells written as 0");
        if (J(tot(a, name)) !== J(tot(ref, name)) || J((a.words || {})[k1]) !== J((ref.words || {})[keyOf(ref, name)])) off.reader.push(tag + ": " + J([tot(a, name), (a.words || {})[k1]]) + ", the reader " + J([tot(ref, name), (ref.words || {})[keyOf(ref, name)]]));
        if (J((a.forms || {})[k1]) !== J(was === "sum" || was === "avg" ? (base.forms || {})[k0] : (ref.forms || {})[keyOf(ref, name)])) off.form.push(tag + ": " + J((a.forms || {})[k1]) + ", the reader " + J((ref.forms || {})[keyOf(ref, name)]));
        const W = (F.want || {})[name]; if (W && (tot(a, name).n !== W.n || tot(a, name).sum !== W.sum || (W.words != null && a.words[k1].length !== W.words) || (W.average != null && tot(a, name).sum / tot(a, name).n !== W.average) || a.rows.some((r, i) => r[at] == null && w0[i] !== "" && (t < 0 || r[t] !== w0[i])))) off.want.push(tag + ": " + J([tot(a, name), a.words[k1]]) + " for " + J(W));
      }
      // the way back; the month that gave way to another is set back with it
      const set = { [k1]: was }, mon = names.find((x) => kindOf(base, keyOf(base, x)) === "month"); if (to === "month" && mon) set[keyOf(a, mon)] = "month";
      const b = IN.page.rekind(a, set);
      if (!names.every((x) => J(col(b, x)) === J(col(base, x)) && J(tot(b, x)) === J(tot(base, x)))) off.back.push(tag + ": " + J(col(b, name)) + " for " + J(w0));
      // (a second date made the month and set back is named "Feb 2026" where the reader named it "2026-02": the month made a grouping is written so; its cells say the same)
      if (kept(b, !(dated && to === "month")) !== kept(base, !(dated && to === "month"))) off.kept.push(tag + ": " + kept(b) + " for " + kept(base));
    }
  }
  const said = (l) => l.slice(0, 3).join("; ") + (l.length > 3 ? "; and " + (l.length - 3) + " more" : "");
  check(!off.forth.length, fname + ": " + n + " changes of kind, and every cell says what it said before", said(off.forth));
  check(!off.others.length, fname + ": no other column's cells or sums change (money stays money, a per cent a per cent)", said(off.others));
  check(!off.zero.length, fname + ": under a figure's kind a cell that holds no number is no value, never 0", said(off.zero));
  check(!off.reader.length, fname + ": the true figures' count and sum, and the rows of words, are those of the file read with that choice", said(off.reader));
  check(!off.form.length, fname + ": a column made a figure is written as the reader would write it (its money, its per cent)", said(off.form));
  check(!off.want.length, fname + ": the answers worked out by hand (Score: three figures, 60, 20 on average), each word kept with its row", said(off.want));
  check(!off.back.length, fname + ": the kind set back gives every cell back, every word", said(off.back));
  check(!off.kept.length, fname + ": set back, the record is as it was read: forms, words, units, kinds, the groupings' names", said(off.kept));
}
// twice round, and through a newer file read with the choice: the words stay
{
  const F = T.files.scores, base = await read(F), k0 = keyOf(base, "Score"), a = IN.page.rekind(base, { [k0]: "avg" }), nw = await read({ lines: F.lines.concat(["G,-40,$1.00,1%,2026-05-01,2,x7", "H,later,$1.00,1%,2026-05-02,2,x8"]) }, a.kinds), al = IN.page.align(a, nw).data;
  check(J(a.kinds) === J({ Score: "avg" }) && J(col(al, "Score")) === J(["10", "20", "", "n/a", "word", "30", "-40", "later"]) && J(tot(al, "Score")) === J({ n: 4, sum: 20 }), "a newer file is read with the choice: its words stand beside the figures, 4 figures, 20", J([a.kinds, col(al, "Score"), tot(al, "Score")]));
  const back = IN.page.rekind(al, { [keyOf(al, "Score")]: "dim" });
  check(J(col(back, "Score")) === J(["10", "20", "", "n/a", "word", "30", "-40", "later"]) && J(back.dims[keyOf(back, "Score")]) === J(["10", "20", "Not given", "word", "30", "-40", "later"]), "set back after the newer file: every word is a name again", J([col(back, "Score"), back.dims[keyOf(back, "Score")]]));
  let d = base; for (let i = 0; i < 3; i++) { d = IN.page.rekind(d, { [keyOf(d, "Score")]: "sum" }); d = IN.page.rekind(d, { [keyOf(d, "Score")]: "month" }); d = IN.page.rekind(d, { [keyOf(d, "Score")]: "dim", [keyOf(d, "Day")]: "month" }); }
  check(F.lines[0].split(",").every((x) => J(col(d, x)) === J(col(base, x))) && kept(d) === kept(base), "three times round every kind, the table is as it was read", kept(d));
  const off = IN.page.rekind(base, { [k0]: "off" }); check(!keyOf(off, "Score") && F.lines[0].split(",").every((x) => x === "Score" || J(col(off, x)) === J(col(base, x))), "a column left out goes, and takes nothing of another with it");
}
// what a reviewer pressed: a code is the word it was, a date among words stays the word and the name it was, hours come back as figures
{
  const C = await read(T.files.codes), code = keyOf(C, "Code"), fig = IN.page.rekind(C, { [code]: "sum" }), at = fig.cols.indexOf(keyOf(fig, "Code")), back = IN.page.rekind(fig, { [keyOf(fig, "Code")]: "dim" });
  check(J(col(fig, "Code")) === J(["007", "010", "A12", "0044", "1234567890123456789", "1e5"]) && fig.rows[0][at] === 7 && fig.rows[3][at] === 44 && fig.rows[5][at] === 100000 && fig.rows[2][at] === null && J(back.dims[keyOf(back, "Code")]) === J(C.dims[code]),
    "codes made a figure count as their figures (7, 44, 100000) and stand as they were written (007, 0044, 1e5); set back they are the names they were", J([col(fig, "Code"), fig.rows.map((r) => r[at]), back.dims[keyOf(back, "Code")]]));
  const seen = keyOf(C, "Seen"), mon = IN.page.rekind(C, { [seen]: "month" }), mk = mon.cols.indexOf("month"), again = IN.page.rekind(mon, { month: "dim" });
  check(J(col(mon, "Seen")) === J(["5 Jan 2026", "20 Jan 2026", "soon", "x", "y", "z"]) && J(mon.rows.map((r) => r[mk])) === J(["2026-01", "2026-01", "", "", "", ""]) && J(mon.rows.map((r) => r[S.saidAt(mon, "month")])) === J([46027, 46042, "soon", "x", "y", "z"])
    && J(again.dims[keyOf(again, "Seen")]) === J(C.dims[seen]) && J(col(again, "Seen")) === J(col(C, "Seen")) && !again.was && !again.said,
    "dates among words made the month: both are January and keep their day, as every date does; set back, each is the word it was and two days of one month are two names again", J([col(mon, "Seen"), mon.rows.map((r) => r[mk]), mon.was, again.dims[keyOf(again, "Seen")], again.was, again.said]));
  // one day written two ways keeps its words in the row, since one writing a day is all that is remembered
  const two = await read({ lines: ["Item,Seen", "a,2026-01-05", "b,05/01/2026", "c,soon", "d,x", "e,y"] }), tm = IN.page.rekind(two, { [keyOf(two, "Seen")]: "month" }), tb = IN.page.rekind(tm, { month: "dim" });
  check(J(col(tm, "Seen")) === J(col(two, "Seen")) && J(tm.rows.map((r) => r[tm.cols.indexOf("month")])) === J(["2026-01", "2026-01", "", "", ""]) && J(col(tb, "Seen")) === J(col(two, "Seen")) && J(tb.dims[keyOf(tb, "Seen")]) === J(two.dims[keyOf(two, "Seen")]),
    "one day written two ways: both are January, each cell keeps its own words, and set back they are two names", J([col(tm, "Seen"), tm.rows, tb.dims]));
  const H = await read(T.files.hours), hk = keyOf(H, "Hours"), pk = keyOf(H, "Paid"), grp = IN.page.rekind(H, { [hk]: "dim", [pk]: "dim" }), fg = IN.page.rekind(grp, { [keyOf(grp, "Hours")]: "sum", [keyOf(grp, "Paid")]: "sum" });
  check(J(H.forms[hk]) === J({ k: "dur" }) && J(tot(H, "Hours")) === J({ n: 4, sum: 1.97847222222 }) && J(col(H, "Hours")) === J(["14:30", "8:15", "", "0:45", "n/a", "23:59"]), "a workbook's hours are read as hours: four figures, 47 hours 29 minutes", J([H.forms, tot(H, "Hours"), col(H, "Hours")]));
  check(J(tot(fg, "Hours")) === J(tot(H, "Hours")) && J(col(fg, "Hours")) === J(col(H, "Hours")) && J(fg.forms[keyOf(fg, "Hours")]) === J({ k: "dur" }) && J(fg.words[keyOf(fg, "Hours")]) === "[]" ,
    "hours made a grouping and set back are the four figures again, written as hours", J([tot(fg, "Hours"), col(fg, "Hours"), fg.forms, fg.words]));
  check(J(fg.forms[keyOf(fg, "Paid")]) === J(H.forms[pk]) && J(col(fg, "Paid")) === J(col(H, "Paid")) && J(tot(fg, "Paid")) === J(tot(H, "Paid")) && !fg.was, "money shown with two decimals over a third comes back with its two, every figure the same; nothing is kept of the way once it is a figure again", J([fg.forms, col(fg, "Paid"), fg.was]));
  // the rule of a column's form is the reader's own, one function: Column kinds writes none of its own
  const code2 = src("templates", "ingest-file-plain-values.js") + "\n" + src("templates", "ingest.js"), rule = code2.slice(code2.indexOf("  function pgRekind(d, kinds) {"), code2.indexOf("  function pgAdd(") > code2.indexOf("  function pgRekind(") ? code2.indexOf("  function pgAdd(") : undefined);
  check((code2.match(/function figForm\(/g) || []).length === 1 && (code2.match(/figForm\(/g) || []).length === 3 && !/formIn/.test(code2) && !/kinds\.pct|least === most/.test(rule), "how a column writes its figures is one rule: the reader of a file and Column kinds both ask it");
}
// a Save and a newer file while the other kind stands (the second review: a dashboard said one "7" of 300 where the sheet said 007 and 7): the reader keeps the words as Column kinds does, so what the sheet says and what draws on it are the same, always
{
  const R = T.reread, L = R.lines, was = (n) => L.slice(1).map((l) => l.split(",")[L[0].split(",").indexOf(n)]), csv = (g) => new TextEncoder().encode(g.map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(",")).join("\n"));
  // what a dashboard groups a column by, a name a row, beside what the sheet says: a saved sheet's own cells, else the record's
  const drawn = (d, n) => { const k = keyOf(d, n), i = d.cols.indexOf(k); return d.dims[k] ? d.rows.map((r) => S.written(d.dims[k][r[i]])) : null; }, sheet = (d, n) => { if (!d.typed) return col(d, n); const c = d.typed[0].indexOf(n); return d.typed.slice(1).map((r) => r[c]); };
  // as the app saves a sheet (pgRetype of templates/shell/documents.js): its cells as they stand, one of them changed, read again under the record's keys
  const save = async (d, change) => { const g = (d.typed || S.cells(d)).map((r) => r.slice()), old = {}; if (change) change(g); Object.keys(d).forEach((q) => { if (["rows", "dims", "typed", "sheet"].indexOf(q) < 0) old[q] = d[q]; }); const map = { old, head: 0 }; if (d.month) map.month = d.labels.month; if (d.kinds) map.kinds = d.kinds; const r = (await IN.retyped("v.csv", csv(g), map)).data; r.typed = g; return r; };
  const ask = (d) => ({ kinds: d.kinds, bides: IN.page.bides ? IN.page.bides(d) : undefined }), newer = async (d, lines) => IN.page.align(d, (await IN.any("v.csv", bytesOf({ lines }), ask(d))).data).data, set = (d, n, k) => IN.page.rekind(d, { [keyOf(d, n)]: k });
  const same = (d, n, want) => J(sheet(d, n)) === J(want) && J(drawn(d, n)) === J(want), tell = (d, n) => J([sheet(d, n), drawn(d, n)]), sale = (g) => { g[4][1] = "6"; };
  const base = await read({ lines: L }), ref = set(base, "Ref", "sum"), seen = set(base, "Seen", "month"), more = L.concat(R.more), wasM = (n) => was(n).concat(R.more.map((l) => l.split(",")[L[0].split(",").indexOf(n)]));
  let d = await save(ref, sale), b = set(d, "Ref", "dim");
  check(tot(d, "Ref").sum === R.sum && same(b, "Ref", was("Ref")), "codes a figure, a cell changed and saved, set back: the sheet and what draws on it both say 007 and 7, two codes", J([tot(d, "Ref"), tell(b, "Ref")]));
  d = await save(await save(d), sale); check(same(set(d, "Ref", "dim"), "Ref", was("Ref")), "saved three times on the way: the same", tell(set(d, "Ref", "dim"), "Ref"));
  d = await newer(ref, more); b = set(d, "Ref", "dim"); check(J(col(d, "Ref")) === J(wasM("Ref")) && same(b, "Ref", wasM("Ref")), "codes a figure, a newer file, set back: every code of the file, the new ones too", J([col(d, "Ref"), tell(b, "Ref")]));
  d = IN.page.add(ref, await newer(ref, R.more.reduce((l, x) => l.concat([x]), [L[0]]))); b = set(d, "Ref", "dim"); check(same(b, "Ref", wasM("Ref")) && tot(d, "Ref").n === tot(await newer(ref, more), "Ref").n, "rows added in place of replaced: the codes of both", tell(b, "Ref"));
  d = await newer(await newer(ref, R.plain), more); check(same(set(d, "Ref", "dim"), "Ref", wasM("Ref")), "a file between whose codes all read as plain figures", tell(set(d, "Ref", "dim"), "Ref"));
  d = await newer(ref, R.plain); check(same(set(d, "Ref", "dim"), "Ref", R.plain.slice(1).map((l) => l.split(",")[0])), "and set back on that file: 10.50 and 10.5 are two", tell(set(d, "Ref", "dim"), "Ref"));
  d = await save(seen, sale); b = set(d, "Seen", "dim"); check(same(b, "Seen", was("Seen")), "dates among words the month, saved, set back: the sheet and what draws on it both say the day as it was written", tell(b, "Seen"));
  d = await save(b, sale); check(same(d, "Seen", was("Seen")), "and the next Save changes no name", tell(d, "Seen"));
  d = await newer(seen, more); b = set(d, "Seen", "dim"); check(same(b, "Seen", wasM("Seen")), "dates among words the month, a newer file, set back: its new days are the words they are, never Mar 2026", tell(b, "Seen"));
  d = IN.page.add(seen, await newer(seen, [L[0]].concat(R.more))); b = set(d, "Seen", "dim"); check(J(sheet(b, "Seen")) === J(drawn(b, "Seen")) && R.more.every((l) => sheet(b, "Seen").indexOf(l.split(",")[2]) >= 0) && !sheet(b, "Seen").some((w) => /^[A-Z][a-z]{2} \d{4}$/.test(w)), "the months of a file added: every day as it was written", tell(b, "Seen"));
  d = await save(await newer(seen, more), sale); b = set(d, "Seen", "dim"); check(same(b, "Seen", wasM("Seen")), "a newer file and then a Save: the same", tell(b, "Seen"));
  d = await read({ lines: ["Item,Seen,N", "a,2026-01-05,1", "b,5 Jan 2026,2", "c,soon,3", "d,x,4", "e,y,5"] }); b = set(set(d, "Seen", "month"), "Seen", "dim"); check(J(drawn(b, "Seen")) === J(drawn(d, "Seen")) && J(col(b, "Seen")) === J(col(d, "Seen")), "one day written as the app writes it and another way: two names again", tell(b, "Seen"));
  d = await read({ lines: L }, { Ref: "sum", Seen: "month" }); b = set(set(d, "Ref", "dim"), "Seen", "dim"); check(same(b, "Ref", was("Ref")) && same(b, "Seen", was("Seen")), "a file first read with the kinds chosen: set back, every word is there", J([tell(b, "Ref"), tell(b, "Seen")]));
  // a typed sheet's own words are what it shows: versions 1.10 and 1.1, which the reader itself calls figures
  d = await save(base); b = set(d, "Ver", "dim"); check(base.sums.indexOf(keyOf(base, "Ver")) >= 0 && d.typed[1][3] === "1.1", "(a file's versions are figures as they are read, 1.10 is 1.1 in the sheet too)");
  const ty = await read({ lines: L }); ty.typed = L.map((l) => l.split(",")); b = set(ty, "Ver", "dim"); check(same(b, "Ver", was("Ver")), "a typed column of versions made a grouping: 1.10 and 1.1 are two names, as the sheet says", tell(b, "Ver"));
  // a column of untidy words drawn by a fixed seed, called a figure or the month, saved and met by a newer file in every order, set back: every cell and every name as it was read
  let seed = 7, n = 0; const roll = (k) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % k; }, off = [];
  for (let t = 0; t < 1500; t++) {
    const pool = Array.from({ length: 3 + roll(4) }, () => R.pool[roll(R.pool.length)]), book = ["Item,Col,N"].concat(Array.from({ length: 4 + roll(8) }, (x, i) => 'i' + i + ',"' + pool[roll(pool.length)] + '",' + (i + 1))), b0 = await read({ lines: book }), k0 = keyOf(b0, "Col");
    if (kindOf(b0, k0) !== "dim" || b0.rows.some((r) => typeof r[S.saidAt(b0, k0)] === "number") || b0.dims[k0].every((x) => x === "Not given")) continue;      // words by itself alone
    const way = R.ways[roll(R.ways.length)], to = ["sum", "avg", "month"][roll(way.includes("add") ? 2 : 3)];      // (rows added to a month take the place of the same months)
    let x = set(b0, "Col", to); let of = 1; for (const w of way) { if (w === "add") { x = IN.page.add(x, await newer(x, book)); of += 1; } else { x = w === "save" ? await save(x) : await newer(x, book); if (w === "newer") of = 1; } } const z = set(x, "Col", "dim"), all = (l) => J([].concat(...Array.from({ length: of }, () => l))); n++;
    if (J(sheet(z, "Col")) !== all(col(b0, "Col")) || J(drawn(z, "Col")) !== all(drawn(b0, "Col"))) off.push(to + " " + way.join(", ") + ": " + tell(z, "Col") + " for " + tell(b0, "Col"));
  }
  check(n > 500 && !off.length, n + " columns of untidy words, there and back through a Save, a newer file and rows added in every order: every cell and every name as it was read", off.length + ": " + off[0]);
  // rows added: how both tables write their figures is joined by the one rule of a column's form, so no sign goes (the third review: "25" 100 and "25%" 40 where 25% is 140), in a list and in a workbook
  const drop = async (F, d) => IN.page.align(d, (await IN.any(fileOf(F), bytesOf(F), ask(d))).data).data, by = (d, n, m) => { const k = keyOf(d, n), i = d.cols.indexOf(k), j = d.cols.indexOf(keyOf(d, m)), o = {}; d.rows.forEach((r) => { const w = d.dims[k][r[i]]; o[w] = (o[w] || 0) + r[j]; }); return o; };
  for (const c of T.added) {
    const b1 = await whole(c.old), one = c.kind ? set(b1, c.col, c.kind) : b1, added = IN.page.add(one, await drop(c.more, one)), end = c.kind ? set(added, c.col, "dim") : added;
    check(J(col(added, c.col)) === J(c.says) && J(tot(added, c.col)) === J(c.tot) && (!c.kind || (J(drawn(end, c.col)) === J(c.names || c.says) && J(by(end, c.col, "Sales")) === J(c.sales))) && (c.form === undefined || J((added.forms || {})[keyOf(added, c.col)] || null) === J(c.form)), "rows added, " + c.what, J([col(added, c.col), tot(added, c.col), added.forms, c.kind && [drawn(end, c.col), by(end, c.col, "Sales")]]));
  }
  // a workbook's figures made a grouping are named as the reader names its cells, by what the sheet shows (25%, $10.50; step KN1), so rows added and a newer file bring no second name for one cell; made a figure again each is what its sheet shows and counts as it did (the
  // fifth find: 25% and 0.25 two names, 0.25 counted for 25)
  for (const c of T.grouped) {
    const g1 = set(await whole(c.old), c.col, "dim"), nw = await drop(c.more, g1), a1 = IN.page.add(g1, nw), f1 = set(a1, c.col, "avg"), n2 = (await IN.any(fileOf(c.more), bytesOf(c.more))).notes.grid, f2 = set(Object.assign({}, a1, { typed: g1.typed.concat(n2.rows.slice(1)), sheet: { v: 2, wr: g1.sheet.wr, nf: [] } }), c.col, "avg"), m = c.old.book.length - 1;
    check(J(drawn(a1, c.col)) === J(c.names) && J(drawn(nw, c.col)) === J(c.names.slice(m)) && J(tot(f1, c.col)) === J(c.tot) && J(col(f1, c.col)) === J(c.shows) && J([tot(f2, c.col), col(f2, c.col)]) === J([c.tot, c.shows]), "a workbook's " + c.what + " made a grouping, rows added: one name for one cell, and a figure again every one counts as it did", J([drawn(a1, c.col), drawn(nw, c.col), tot(f1, c.col), col(f1, c.col)]));
  }
  // before any kind is changed a workbook's grouping is named as its sheet shows it (step KN1, F503); called a figure, each cell shows what its sheet shows and counts as it is; set back, the names it had
  {
    const F = T.shown, C4 = ["Rate", "Fee", "Spent", "Mix"], d1 = await whole(F), n = (d) => C4.map((c) => drawn(d, c)), fig1 = C4.map((c) => set(d1, c, "sum")); check(J(n(d1)) === J(F.names), "a workbook's per cents, money and hours among words are named as the sheet shows them: 25%, $10.50, 7:30, a plain 7 as 7", J(n(d1)));
    check(J(fig1.map((x, i) => tot(x, C4[i]))) === J(F.tot) && J(fig1.map((x, i) => col(x, C4[i]))) === J(F.shows), "called a figure each counts as it is and shows what its sheet shows: 25% as 25, $10.50, 7:30, a plain 7 as 7", J(fig1.map((x, i) => [tot(x, C4[i]), col(x, C4[i])])));
    const back = C4.map((c, i) => drawn(set(fig1[i], c, "dim"), c)); check(J(back) === J(F.names), "and set back, the names it had", J(back));
  }
  { const F = T.mixbook, one = set(await whole(F), "Paid", "sum"), got = await IN.any(fileOf(F), bytesOf(F), ask(one)), nw = IN.page.align(one, got.data).data, z = set(kept1({ data: nw, notes: got.notes }), "Paid", "dim"); check(drawn(z, "Paid")[2] === "7", "a workbook's plain 7 beside money cells, met by its file again: named 7, never $7.00", tell(z, "Paid")); }
  // the same of a workbook's cells, each with its own number format: no total changes scale (a per cent is 25 on every way) and no name becomes two
  const wide = []; n = 0;
  for (let t = 0; t < 1200; t++) {
    const pool = Array.from({ length: 3 + roll(3) }, () => R.cells[roll(R.cells.length)]), F = { book: [["Shop", "Col", "N"]].concat(Array.from({ length: 4 + roll(6) }, (x, i) => ["i" + i, pool[roll(pool.length)], i + 1])) }, b0 = await whole(F), k0 = keyOf(b0, "Col"); if (kindOf(b0, k0) !== "dim" || b0.dims[k0].every((x) => x === "Not given")) continue;
    const one = set(b0, "Col", ["sum", "avg"][roll(2)]), way = R.bookways[roll(R.bookways.length)]; let x = one, of = 1, gone = false;
    for (const w of way) { const got = await IN.any(fileOf(F), bytesOf(F), ask(x)), nw = IN.page.align(x, got.data).data; if (kindOf(nw, keyOf(nw, "Col")) === "dim") { gone = true; break; } if (w === "add") { const G = got.notes.grid, S0 = x.sheet || {}, t0 = x.typed, m = t0.length - 1; x = IN.page.add(x, nw); of++; x.typed = t0.concat(G.rows.slice(1)); x.sheet = { v: 2, n: S0.n, wr: S0.wr, nf: (S0.nf || []).concat((G.nf || []).map((q) => [q[0] + m, q[1], q[2]])) }; x.source.whole = true; } else { x = kept1({ data: nw, notes: got.notes }); of = 1; } } if (gone) continue; n++;
    const want = [].concat(...Array.from({ length: of }, () => drawn(set(one, "Col", "dim"), "Col"))), z = drawn(set(x, "Col", "dim"), "Col"); if (J(z) !== J(want) || Math.abs(tot(x, "Col").sum - of * tot(one, "Col").sum) > 1e-6) wide.push(way.join(", ") + ": " + J([z, want, tot(x, "Col"), tot(one, "Col")]));
  }
  check(n > 300 && !wide.length, n + " columns of a workbook's mixed cells, met by a newer file and rows added in every order: the totals and the names of one table, never two of one", wide.length + ": " + wide[0]);
  // what the sheet draws, a cell's words by its column's form (the fourth review: euros drawn as dollars): rows added never change how a row that stands is drawn, and a new row is drawn as its own file draws it; one sign, two, or none in either table
  const show = (d, n) => { const f = d.sums.indexOf(keyOf(d, n)) < 0 ? null : S.formOf(d, keyOf(d, n)); return col(d, n).map((t) => (f ? P.cells.rules.tword({ t, nf: f }).t : t)); }, lines = () => { const set1 = Array.from({ length: 1 + roll(3) }, () => R.signs[roll(R.signs.length)]); return ["Shop,Paid"].concat(Array.from({ length: 2 + roll(5) }, (x, i) => { const l = set1[roll(set1.length)]; return "s" + i + "," + l[roll(l.length)]; })); }, moved = []; n = 0;
  for (let t = 0; t < 1500; t++) {
    let x = await read({ lines: lines() }); if (roll(2)) { try { x = set(x, "Paid", ["sum", "avg"][roll(2)]); } catch (e) { if (!e.unreadable) throw e; } } if (x.sums.indexOf(keyOf(x, "Paid")) < 0) continue; const from = J(col(x, "Paid"));
    for (let i = 0; i < 1 + roll(3); i++) { const l = lines(), nw = await newer(x, l); if (keyOf(nw, "Paid") !== keyOf(x, "Paid")) break; const y = IN.page.add(x, nw), a = show(x, "Paid"), b = show(nw, "Paid"), z = show(y, "Paid"); n++; if (J(z) !== J(a.concat(b)) || tot(y, "Paid").n !== (y.mixed ? 0 : tot(x, "Paid").n + tot(nw, "Paid").n)) moved.push(J(z) + " for " + J(a) + " and " + J(b) + " from " + from + " and " + J(l.slice(1))); x = y; }
  }
  check(n > 1000 && !moved.length, n + " times rows added to a column of one sign, two or none: every row that stood is drawn as it was, every new one as its own file draws it; two currencies are not added up (step RD1)", moved.length + ": " + moved.sort((a, b) => a.length - b.length)[0]);
  // figures of a plain column keep nothing beside them, in a file of any size
  check(!base.said && !base.was && !(await read({ lines: ["Shop,Sales", "a,\"1,200.50\"", "b,10.50"] })).said, "a column that is figures by itself keeps no words beside them", J([base.said, base.was]));
}
// a source hurt before the mend is told where it can be, and never made worse
{
  const H = T.hurt, z = S.zeroed ? S.zeroed(H.record) : null, typed = S.zeroed ? S.zeroed(Object.assign({}, H.record, { typed: [["Team", "Score"], ["A", "10"], ["B", "20"]] })) : null;
  check(!!z && z.length === 1 && z[0].key === "m0" && z[0].name === "Score" && z[0].n === H.n && z[0].said === H.said && typed[0].said === H.typed, "a cell that held words and stands as 0: told by its column, with the ways out (a typed source's words still stand in its sheet)", J(z));
  const zm = S.zeroed ? S.zeroed(H.month.record) : [], zn = S.zeroed ? S.zeroed(H.null.record) : [];
  check(zm.length === 1 && zm[0].name === "Day" && zm[0].n === H.month.n && zn.length === 1 && zn[0].name === "Cost" && zn[0].n === H.null.n && zn[0].said === H.null.said, "the month made a figure (0 beside its days) and a figure's empty cells named null are told too", J([zm, zn]));
  const sound = await read(T.files.scores), a = IN.page.rekind(sound, { [keyOf(sound, "Score")]: "avg" }), all = []; for (const f of Object.keys(T.files)) { const b = await read(T.files[f]); all.push(S.zeroed(b).length); for (const k of b.cols) for (const to of ["dim", "sum", "month"]) { try { all.push(S.zeroed(IN.page.rekind(b, { [k]: to })).length); } catch (e) {} } }
  check(!!S.zeroed && !S.zeroed(sound).length && !S.zeroed(a).length && !S.zeroed({ cols: ["m0"], sums: ["m0"], words: { m0: [0] }, rows: { n: 3, parts: 1 } }).length && all.every((n) => n === 0), "nothing is said of a sound source, whatever kinds its columns are given (" + all.length + " tables), nor before its rows are in", J(all));
  const b = IN.page.rekind(H.record, { m0: "dim" }), c2 = IN.page.rekind(H.record, { m0: "sum" }), healed = IN.page.rekind(IN.page.rekind(H.month.record, { m0: "month" }), { month: "sum" });
  check(J(col(b, "Score")) === J(["10", "20", "0", "n/a", "0", "30"]) && J(col(c2, "Score")) === J(col(H.record, "Score")) && J(tot(c2, "Score")) === J(tot(H.record, "Score")) && J(tot(healed, "Day")) === J({ n: 1, sum: 0 }) && J(col(healed, "Day")) === J(col(H.month.record, "Day")), "its kind changed again: each cell says what it said, nothing more is lost; days counted as 0 are no value once their kind is set anew (the empty cell written as 0 stays the 0 it now is)", J([col(b, "Score"), col(c2, "Score"), tot(healed, "Day"), col(healed, "Day")]));
}
// a form chosen in the app over the file's own (the column's Number card, kept in `look.wear`; F334): a figure is worth what the file's form says, the chosen one only draws it. So the kind changed and set back gives the
// file's form and the chosen one back, each as what it is, and rows added under a chosen form are worth what their own cells say
{
  const R = P.cells.rules, drawn = (d, name) => { const nf = S.formOf(d, keyOf(d, name)); return col(d, name).map((t) => (nf && t ? R.tword({ t, nf }).t : t)); };
  const MON = { k: "cur", cur: "USD", d: 2 }, PCT = { k: "pct", d: 0 }, NUM = { k: "num", d: 2 }, wear = (d, name, nf) => { const k = keyOf(d, name); return Object.assign({}, d, { look: Object.assign({}, d.look, { wear: { [k]: { nf } } }) }); };
  const F = { plain: ["120", "5", "0.5"], per: ["25%", "50%", "7%"], money: ["$10.50", "$3.00", "$120.00"] }, off = [], add = [], file = (l) => ({ lines: ["Name,V"].concat(l.map((v, i) => "n" + i + "," + v)) });
  for (const a of Object.keys(F)) for (const nf of [MON, PCT, NUM]) {
    const base = wear(await read(file(F[a])), "V", nf), k0 = keyOf(base, "V"), w = J([drawn(base, "V"), tot(base, "V"), S.filed(base, k0), S.formOf(base, k0)]);
    for (const to of ["dim", "month"]) { const x = IN.page.rekind(base, { [k0]: to }), b = IN.page.rekind(x, { [keyOf(x, "V")]: "sum" }), k = keyOf(b, "V"), z = J([drawn(b, "V"), tot(b, "V"), S.filed(b, k), S.formOf(b, k)]); if (z !== w) off.push(a + " under " + nf.k + " by " + to + ": " + z + " for " + w); }
    for (const c of Object.keys(F)) {
      const nw = await read(file(F[c])), sum = IN.page.add(base, IN.page.align(base, nw, true).data), alone = drawn(wear(nw, "V", nf), "V"), z = J(drawn(sum, "V")), want = J(drawn(base, "V").concat(alone)); if (z !== want) add.push(a + " and " + c + " under " + nf.k + ": " + z + " for " + want);
    }
  }
  check(!off.length, "a column under a form chosen in the app, its kind changed and set back: the file's form, the chosen one and every cell as drawn are what they were", off.slice(0, 4).join("; ") + " (" + off.length + ")");
  check(!add.length, "rows added under a form chosen in the app: every standing row drawn as before, every new one worth what its own cell says", add.slice(0, 4).join("; ") + " (" + add.length + ")");
}
// two finds of the sixth review: days written out beside a cell that says none, and a form chosen by hand on a list's sheet before rows are added
{
  const off = [], none = ["n/a", "-", "null", "none", "w".repeat(130), "Not given"], days = ["2 Mar 2026", "19 Mar 2026"], other = ["soon", "x", "y"];
  for (const cell of none.concat([""])) for (const set of [days, ["2 Mar 2026", "2026-03-19"], ["2026-03-02", "19 Mar 2026"], ["2 Mar 2026", "2 Mar 2026"]]) {
    const F = { lines: ["Ref,Seen,Sales"].concat(set.concat([cell], other).map((v, i) => "r" + i + "," + v + "," + (i + 1))) }, base = await read(F), k0 = keyOf(base, "Seen"); if (kindOf(base, k0) !== "dim") { off.push("read as " + kindOf(base, k0) + ": " + J(set) + " " + cell.slice(0, 5)); continue; }
    const m = IN.page.rekind(base, { [k0]: "month" }), named = (d) => { const k = keyOf(d, "Seen"), i = d.cols.indexOf(k); return d.rows.map((r) => d.dims[k][r[i]]); }, b = IN.page.rekind(m, { month: "dim" }), ask = { kinds: m.kinds, bides: IN.page.bides(m) }, g = IN.page.rekind(IN.page.align(m, await read(F, m.kinds)).data, { month: "dim" });
    const nw = (await IN.any("v.csv", bytesOf(F), ask)).data, h = IN.page.rekind(IN.page.align(m, nw).data, { month: "dim" }), a = IN.page.add(m, IN.page.align(m, nw, true).data), z = IN.page.rekind(a, { month: "dim" }), w = named(base);
    if (J(named(b)) !== J(w)) off.push("back: " + J(named(b)).slice(0, 120) + " for " + J(w).slice(0, 120)); if (J(named(h)) !== J(w)) off.push("a newer file: " + J(named(h)).slice(0, 120)); if (J(named(z).slice(-w.length)) !== J(w)) off.push("rows added: " + J(named(z)).slice(0, 120));
    if (J(col(b, "Seen")) !== J(col(base, "Seen"))) off.push("cells: " + J(col(b, "Seen")).slice(0, 120));
  }
  check(!off.length, "days written out among words, beside a cell that says none (n/a, a dash, a long text): made the Month and set back each day is its own name, also through a newer file and rows added", off.slice(0, 4).join("; ") + " (" + off.length + ")");
  const two = [], fee = (l) => ({ lines: ["Shop,Fee"].concat(l.map((v, i) => "s" + i + "," + v)) }), A = { cur: ["$10.50", "$7.00", "$30.00"], pct: ["25%", "10%", "7.5%"], plain: ["10.5", "7", "30"] };
  for (const f of Object.keys(A)) for (const nf of [{ k: "num" }, { k: "num", d: 2 }, { k: "pct" }, { k: "cur", cur: "USD", d: 2 }]) {
    const base = await read(fee(A[f])), nw = await read(fee([A[f][0], A[f][2]])); base.typed = [["Shop", "Fee"]].concat(A[f].map((v, i) => ["s" + i, v])); base.sheet = { v: 2, n: base.typed.length, wr: [[1, { nf }]] };      // the column's Number set by hand in Edit: kept with the sheet
    const a = IN.page.add(base, IN.page.align(base, nw, true).data), k = keyOf(a, "Fee"), b = IN.page.rekind(a, { [k]: "dim" }), kb = keyOf(b, "Fee"), i = b.cols.indexOf(kb), said = b.rows.map((r) => b.dims[kb][r[i]]), w = A[f].concat([A[f][0], A[f][2]]); if (J(said) !== J(w)) two.push(f + " under " + J(nf) + ": " + J(said));
  }
  check(!two.length, "a list's column given another form by hand, rows added, then made a grouping: one amount has one name, as the file writes it", two.slice(0, 4).join("; ") + " (" + two.length + ")");
}
// a list's rows added to a workbook and a workbook's to a list, a figure column of one sign: the figures there and back are those of both files, and one amount has one name
{
  const s = (v, k) => ({ v, s: k }), B = { money: [s(10.5, "money"), s(7, "money"), s(30, "money")], pct: [s(0.25, "pct"), s(0.1, "pct"), s(0.075, "pct")], plain: [10.5, 7, 30] }, L = { money: ["$10.50", "$7.00"], pct: ["25%", "10%"], plain: ["10.5", "7"] }, W = { money: [10.5, 7, 30], pct: [25, 10, 7.5], plain: [10.5, 7, 30] }, off = [];
  for (const f of Object.keys(B)) for (const first of ["book", "list"]) {
    const book = { book: [["Shop", "Col"]].concat(B[f].map((v, i) => ["i" + i, v])) }, list = { lines: ["Shop,Col"].concat(L[f].map((v, i) => "j" + i + "," + v)) }, a = first === "book" ? await whole(book) : await read(list), nw = await read(first === "book" ? list : book), d = IN.page.add(a, IN.page.align(a, nw, true).data);
    if (a.typed) { d.typed = a.typed.concat(S.cells(d).slice(1 + a.rows.length)); d.sheet = { v: 2, n: d.typed.length, wr: a.sheet.wr, nf: a.sheet.nf }; if (IN.page.typed) IN.page.typed(d, d.typed, 1 + a.rows.length); }      // the workbook's sheet stays, the list's rows under it, as the app keeps it (`pgTotal`)
    const g = IN.page.rekind(d, { [keyOf(d, "Col")]: "dim" }), i = g.cols.indexOf(keyOf(g, "Col")), names = g.rows.map((r) => g.dims[g.cols[i]][r[i]]), back = figs(IN.page.rekind(g, { [g.cols[i]]: "sum" }), "Col"), want = first === "book" ? W[f].concat(W[f].slice(0, 2)) : W[f].slice(0, 2).concat(W[f]);
    if (J(back) !== J(want)) off.push(f + ", the " + first + " first: back " + J(back)); if (new Set(names).size !== 3) off.push(f + ", the " + first + " first: " + J(names));
  }
  check(!off.length, "a list's rows added to a workbook, and a workbook's to a list: made a grouping one amount has one name, and back every figure is the one it was", off.join("; "));
}
console.log(bad ? bad + " check(s) failed" : "Column kinds: all checks passed"); process.exit(bad ? 1 : 0);
