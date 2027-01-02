// The functions still missing (step FN3): node tools/check-morefns.mjs (run by tests/test_morefns.py)
// templates/morefns.js holds their rules, read after the first screen and handed to the one engine (PORTAL.formula.more). Each function by its cases (`later` of tests/formula_cases.json:
// the definition's own examples and answers worked out beforehand by hand or by another reckoning), on a handmade sheet and on a table of a slide or a dashboard; its words, its parts and its name in
// a spreadsheet file; before the rules have come; what is by chance; cells named by words or by a distance; the sheets of a workbook; 250,000 rows by counts. No page, no browser.
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify;
let bad = 0, n = 0; const check = (ok, name, said) => { n++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
globalThis.window = globalThis; globalThis.PORTAL = { theme: JSON.parse(read("themes", "house.json")) };
new Function(fs.readFileSync(path.join(ROOT, "templates", "canvas-model-rounding.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-table-rules.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-app-alone.js"), "utf8") + execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", "canvas.js"], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 }))();
new Function(read("templates", "exact.js"))(); new Function(read("templates", "names-value-named-ordered.js") + read("templates", "names.js"))(); new Function(read("templates", "grid-pasted-text-split.js") + read("templates", "grid.js"))();
const X = PORTAL.cells, F = PORTAL.formula, CV = PORTAL.canvas, SRC = read("templates", "morefns.js") + read("templates", "morefns-handed.js"), CASES = JSON.parse(read("tests", "formula_cases.json")), FILLS = Object.keys(JSON.parse(read("tests", "fill_cases.json")).cases);
const cell = (t) => (/^=./.test(t) ? { t: "", fm: t } : { t }), S = (g, o) => X.sheet(Object.assign({ pc: 1, rows: g.map((r) => r.map(cell)) }, o || {})), tab = (g) => CV.table({ rows: g.map((r) => r.map(cell)) });
const act = (s, a) => X.act(s, a), put = (s, r, c, t) => act(s, { k: "put", at: [r, c], t }), at = (s, r, c) => X.shows(s, r, c);

// ---- before the rules have come: a name the app knows, its cell keeps the words it had
{
  const kept = X.sheet({ pc: 1, rows: [[{ t: "3" }, { t: "7", fm: "=XMATCH(3,A1:A1)" }, { t: "8", fm: "=B1+1" }]] }), t0 = CV.tcalc(CV.table({ rows: [[{ t: "3" }, { t: "7", fm: "=XMATCH(3,A1:A1)" }]] }))[0][1];
  const was = [at(kept, 0, 1), at(kept, 0, 2), t0.t, t0.aw, F.known("=XMATCH(1,A1:A2)"), F.waited()], fresh = X.sheet({ pc: 1, rows: [["3", "=XMATCH(3,A1:A1)", "=B1+1", "=SUM(A1:B1)"].map(cell)] }), new1 = [1, 2, 3].map((c) => X.result(fresh, 0, c)).map((x) => x.aw + ":" + x.t).join(), try1 = X.trial(fresh, "=B1*2", 0, 4).aw; new Function(SRC)();
  check(new1 === "rules:,rules:,rules:" && try1 === "rules" && at(fresh, 0, 1) === "1" && at(fresh, 0, 2) === "2" && at(fresh, 0, 3) === "4", "one just typed says it waits, and so does whatever may read it (a sum over it too): never a figure worked out of an empty cell; right once they are there", J([new1, try1, at(fresh, 0, 2), at(fresh, 0, 3)]));
  check(J(was) === J(["7", "8", "7", "rules", true, true]) && at(kept, 0, 1) === "1" && at(kept, 0, 2) === "2", "before their rules have come a cell keeps the words it had and says it waits, never #NAME?; once they are there it is worked out, and what reads it", J([was, at(kept, 0, 1), at(kept, 0, 2)]));
}
new Function(read("templates", "fpicks-functions-do-examples.js") + read("templates", "fpicks.js"))(); const handed = []; PORTAL.shell = { lang: { more: (l) => handed.push(...l) } }; new Function(read("templates", "fwords-french-spanish.js") + read("templates", "fwords.js"))(); new Function(read("templates", "fhow-sentences-parts-remedies.js") + read("templates", "fhow.js"))(); new Function(read("templates", "sources-columns-changes-headings.js") + read("templates", "sources.js"))();
const FNS = F.inner.FNS, LATER = F.after.filter((k) => !FILLS.includes(k));      // (what fills several cells, templates/fillfns.js in the same script, has a check of its own: tools/check-fillfns.mjs)
check(!/\b(document|localStorage|querySelector|addEventListener|setTimeout|fetch|eval|Date\.now)\b|new Date\(\s*\)|Math\.random/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the rules name no page, no store, no clock and no chance of their own");
check(LATER.every((k) => typeof FNS[k][6] !== "string") && new Set(F.all).size === F.all.length, "every name the engine knows beforehand has its rule in the file", J(LATER.filter((k) => FNS[k][6] === "later")));

// ---- each function answers as its published definition says
{
  const off = [], few = [], num = (t) => (/^-?\d+(\.\d+)?(e[-+]?\d+)?%?$/i.test(t) ? parseFloat(t) : null), same = (a, b) => { if (a === b) return true; const x = num(a), y = num(b); return x !== null && y !== null && Math.abs(x - y) <= 1e-9 * Math.max(1e-3, Math.abs(y)); };
  let told = 0; LATER.forEach((k) => { const l = CASES.later[k] || []; if (l.length < 4) few.push(k); l.forEach(([f, want, own]) => {
    const g0 = own || CASES.grid, wide = Math.max(...g0.map((r) => r.length)), g = g0.map((r) => r.concat(Array(wide - r.length).fill(""))).concat([[f].concat(Array(wide - 1).fill(""))]), z = g.length - 1; told++;
    const got = [at(S(g), z, 0), CV.tcalc(tab(g))[z][0].t]; if (!same(got[0], want) || !same(got[1], want)) off.push([f, want].concat(got)); }); });
  check(!off.length && !few.length && Object.keys(CASES.later).every((k) => LATER.includes(k)), "each of the " + LATER.length + " functions answers what the published definition says, in a sheet and in a table of a slide or a dashboard (" + told + " cases, four a function at the least)", J([off.length, off.slice(0, 12), few]));
}

{      // every unit CONVERT knows, by its public definition worked out in exact fractions apart from the app's own factors (F636: a wrong factor of one was seen by nothing). `units`: one of it in the group's first; `heat`: 100 of it in K
  const at0 = SRC.indexOf("var IN = 0.0254"), known = Object.keys(new Function(SRC.slice(at0, SRC.indexOf("function unit(n)", at0)) + " return units();")()), near = (a, b) => Math.abs(a - b) <= 2e-14 * Math.abs(b), off = [], ask = (x, u, v) => X.result(S([['=CONVERT(' + x + ',"' + u + '","' + v + '")']]), 0, 0).v;
  CASES.units.forEach(([u, b, w]) => { const v = ask(1, u, b), z = ask(1, b, u); if (typeof v !== "number" ? !(+w > 1e15) : !near(v, +w)) off.push([u, b, w, v]); if (typeof z === "number" && !near(z, 1 / +w)) off.push([b, u, 1 / +w, z]); }); CASES.heat.forEach(([u, b, w]) => { const v = ask(100, u, b); if (Math.abs(v - +w) > 1e-10) off.push([u, b, w, v]); });
  const held = new Set(CASES.units.concat(CASES.heat).map((q) => q[0])), bare = known.filter((u) => !held.has(u)); check(!off.length && !bare.length && known.length === held.size, "each of the " + known.length + " units of CONVERT is what its definition says, there and back", J([off.slice(0, 8), bare]));
}

const said1 = new Set(handed.map((t) => t[0]));
// ---- its words, its parts, a wrong number of parts, its name in a file
{
  const said = new Set(handed.map((t) => t[0])), bare = LATER.filter((k) => !F.about(k) || !F.example(k) || !F.known(F.example(k)) || F.example(k).indexOf(k + "(") < 0 || !said.has(F.about(k)));
  check(!bare.length && handed.every((t) => t.length === 3 && t.every((x) => x && !/[\u2013\u2014]/.test(x))), "every one has a plain sentence in English, French and Spanish and an example the app works out", J(bare));
  const wrong = LATER.filter((k) => { const [a, b] = FNS[k], ask = (m) => at(S([["=" + k + "(" + Array(m).fill("1").join(",") + ")"]]), 0, 0), few = a > 0 && ask(a - 1) !== "#ERROR!", many = b < 90 && ask(b + 1) !== "#ERROR!"; return few || many || (a > 0 ? ask(a) === "#ERROR!" : at(S([["=" + k + "()"]]), 0, 0) === "#ERROR!"); });
  check(!wrong.length, "one part too few or one too many cannot be read, for every one of them", J(wrong));
  const NEW = "XMATCH FORMULATEXT RANK.EQ RANK.AVG PERCENTILE.INC PERCENTILE.EXC QUARTILE.INC QUARTILE.EXC PERCENTRANK.INC PERCENTRANK.EXC MODE.SNGL COVARIANCE.P COVARIANCE.S NORM.DIST NORM.INV NORM.S.DIST NORM.S.INV CONFIDENCE.NORM BINOM.DIST POISSON.DIST FORECAST.LINEAR CEILING.MATH FLOOR.MATH COMBINA BASE DECIMAL ARABIC AGGREGATE PDURATION RRI UNICHAR UNICODE ISFORMULA ENCODEURL VALUETOTEXT ARRAYTOTEXT REGEXTEST REGEXEXTRACT REGEXREPLACE".split(" "), NONE = ["SHEET", "SHEETS"];
  const outs = LATER.map((k) => [k, F.out("=" + k + "(1)"), NONE.includes(k) ? null : (NEW.includes(k) ? "_xlfn." : "") + k + "(1)"]).filter((x) => x[1] !== x[2]), O = { row: (r) => r, col: (c) => c, text: () => "B2" }, ins = LATER.filter((k) => { const q = F.come((NEW.includes(k) || NONE.includes(k) ? "_xlfn." : "") + F.example(k).slice(1), Object.assign({ all: true }, O)); return q.ff || q.fm !== F.example(k); });
  check(!outs.length, "each goes out to a spreadsheet file by its name there, the later ones with the file's mark; what counts the sheets goes as its figure", J(outs));
  check(!ins.length, "each comes in from a file by its name there, dots and all, alive", J(ins.map((k) => [k, F.come(F.example(k).slice(1), O)])));
}

// ---- cells named by a distance or by words: followed as any cell is, past the table's end too; a file's own only where they still name the same cells
{      // past the table's end: as many cells as were asked, by arithmetic where they are counted, there and empty where each is asked, or refused in words; never fewer in silence (the reviewer, 25 December 2026)
  const G = [["Amount", "Note"], ["10", "a"], ["", "b"], ["TRUE", "x"], ["20", ""]], ask = (f) => { const g = G.map((r) => r.concat("")); g[0][2] = "Ask"; g[1][2] = f; const s = S(g), e = X.result(s, 1, 2).v; return [at(s, 1, 2), (e && e.why) || ""]; }, R = 1048576;
  const L = [['=COUNTBLANK(INDIRECT("A1:A5000"))', "4996"], ["=COUNTBLANK(OFFSET(A1,0,0," + R + ",2))", String(2 * R - 8)], ['=ROWS(INDIRECT("A1:A5000"))', "5000"], ["=COLUMNS(OFFSET(A1,0,0,1,3000))", "3000"], ['=COUNTIF(INDIRECT("A1:A5000"),"")', "4996"], ['=COUNTIF(INDIRECT("A1:A5000"),"<>x")', "5000"], ['=SUMPRODUCT(--(INDIRECT("A2:A5001")=""))', "4997"],
    ['=COUNTIFS(INDIRECT("A1:A5000"),"",INDIRECT("B1:B5000"),"b")', "1"], ['=INDEX(INDIRECT("A1:A5000"),4000)&"|"', "|"], ['=INDEX(INDIRECT("A1:A5000"),5001)', "#REF!"], ['=LEN(TEXTJOIN("-",FALSE,INDIRECT("A2:A3001")))', "3007"], ["=COUNTA(OFFSET(A1,0,0,9000,2))", "8"], ["=SUM(OFFSET(A1,1,0," + (R - 1) + ",1))", "30"], ["=MEDIAN(OFFSET(A1,1,0,400000,1))", "15"], ['=IFERROR(COUNTIF(OFFSET(A1,0,0,' + R + ',2),""),"refused")', "refused"]];
  const off = L.map(([f, w]) => [f, w, ask(f)[0]]).filter((x) => x[1] !== x[2]), big = ask("=COUNTIF(OFFSET(A1,0,0," + R + ',2),"")');
  check(!off.length && big[0] === "#NUM!" && /^It names more than 2,000,000 cells/.test(big[1]), "OFFSET and INDIRECT past the table's end name as many empty cells as were asked, or say that they are too many", J([off, big]));
  const A = ["=AVERAGEA(A:A)", "=MINA(A:A)", "=MAXA(A:A)", "=STDEVA(A:A)", "=VARA(A:A)", "=AVERAGE(A:A)"].map((f) => ask(f)[0]), B = ["=AVERAGEA(A1:A5)", "=MINA(A1:A5)", "=MAXA(A1:A5)", "=STDEVA(A1:A5)", "=VARA(A1:A5)"].map((f) => ask(f)[0]);
  check(J(A.slice(0, 5)) === J(B) && A[0] === "7.75" && A[5] === "15" && /heading counts as 0/.test(F.about("AVERAGEA")), "the five that count words read a whole column with its heading, a word, as a file does, and their sentences say so", J([A, B]));
  const T = ["=FACT(20)", "=COMBIN(100,50)", "=FACT(20)/FACT(18)", "=FACT(17)"].map(ask); check(T[0][0] === "#NUM!" && /^The answer is over 1,000,000,000,000,000/.test(T[0][1]) && /^The answer is over/.test(T[1][1]) && T[2][0] === "380" && T[3][0] === "355687428096000" && !!F.whyAway(T[0][1]), "an answer beyond fifteen digits says why; it can stand inside a formula", J(T));
  const d = { cols: ["a", "b"], labels: {}, rows: [], dims: {}, sums: [] }, W = { rows: [["x", "2432902008176640000"], ["y", "355687428096000"], ["z", "1.00891344545564E+29"]], at: [0, 1, 2], n: 3, m: 2 }, g = PORTAL.sources.formulas(d, { list: [[0, 1, "FACT(20)"], [1, 1, "FACT(17)"], [2, 1, "COMBIN(100,50)"]], rows: [0, 1, 2], cols: [0, 1] }, W);
  check(J(g.sheet.fm) === J([[0, 1, "=FACT(20)", 1], [1, 1, "=FACT(17)"], [2, 1, "=COMBIN(100,50)", 1]]) && g.said.why.big === 2 && /its answer is over/.test(F.whyKept("=FACT(20)", "big")), "one a workbook brought keeps the file's figure and says why", J([g.sheet.fm, g.said]));
}
{      // every function there is over a range that OFFSET or INDIRECT names past the table's end, beside the same function over a table that really has those empty rows: the same answer, never an error of the page (the reviewer, 25 December 2026: SUBTOTAL threw)
  const G = [["Region", "Qty", "Day", "Ask"], ["North", "5", "2 Mar 2026", ""], ["South", "7", "3 Mar 2026", ""], ["", "", "late", ""], ["East", "9", "", ""], ["North", "-4", "TRUE", ""]], P = Array.from({ length: 60 }, (_, r) => Array.from({ length: 12 }, (_, c) => (G[r] || [])[c] || ""));
  const R = [["OFFSET(B1,1,0,40,1)", "B2:B41"], ['INDIRECT("A2:A41")', "A2:A41"], ["OFFSET(A1,1,0,2,9)", "A2:I3"], ['INDIRECT("H20:J30")', "H20:J30"], ["OFFSET(C1,1,0,30,1)", "C2:C31"], ['INDIRECT("E2:H20")', "E2:H20"], ['INDIRECT("B2:C41")', "B2:C41"]], V = ["1", "2", '"a"', "TRUE", "B2:B5", "0.5", '"North"', '">1"', '""', "A2:A6"];
  const none = /^(RAND|RANDBETWEEN|NOW|TODAY|CELL|FORMULATEXT|ISFORMULA)$/, lay = (g, f) => { const x = g.map((r) => r.slice()); x[1][3] = f; return x; }, off = []; let n = 0;
  const go = (mk) => { const a = mk(0), b = mk(1); n++; let x, y, z; try { x = at(S(lay(G, a)), 1, 3); y = at(S(lay(P, b)), 1, 3); z = CV.tcalc(tab(lay(G, a)))[1][3].t; } catch (e) { x = "threw " + e.message; } if (x !== y || (z !== x && !(/ \d{4}( \d\d:\d\d)?$/.test(x) && /^\d+(\.\d+)?$/.test(z)))) off.push([a, x, y, z]); };      // (a slide's table shows a day as its number)
  F.all.filter((k) => !none.test(k) && !FILLS.includes(k)).forEach((k) => { const [least, most] = FNS[k], z = Math.min(most, Math.max(least, 1) + 1, 6);      // (one that fills several cells needs the rows themselves: tools/check-fillfns.mjs)
   
    for (let len = Math.max(least, 1); len <= z; len++) for (let p = 0; p < len; p++) R.forEach((r, i) => { go((w) => "=" + k + "(" + Array.from({ length: len }, (_, j) => (j === p ? r[w] : V[(j + p + i) % V.length])).join(",") + ")"); go((w) => "=" + k + "(" + Array.from({ length: len }, (_, j) => (j === p || j === (p + 1) % len ? r[w] : V[(j + i) % V.length])).join(",") + ")"); }); });
  R.forEach((r) => { for (let q = 1; q <= 19; q++) for (let o = 0; o <= 7; o++) go((w) => "=AGGREGATE(" + q + "," + o + "," + r[w] + (q > 13 ? ",1" : "") + ")"); for (let q = 1; q <= 11; q++) { go((w) => "=SUBTOTAL(" + q + "," + r[w] + ")"); go((w) => "=SUBTOTAL(" + (100 + q) + "," + r[w] + ",B2:B3)"); } go((w) => "=SUMPRODUCT((" + r[w] + '="")*1)'); });
  const f1 = S(lay(G, '=SUBTOTAL(9,INDIRECT("B2:B41"))')), f2 = act(f1, { k: "filter", c: 0, f: { k: "v", v: ["North"] } });
  check(!off.length && n > 10000 && at(f1, 1, 3) === "17" && at(f2, 1, 3) === "1", "every function over a range past the table's end answers as over a table that has those empty rows, SUBTOTAL and AGGREGATE with a filter too (" + n + " formulas)", J([off.length, off.slice(0, 8), at(f1, 1, 3), at(f2, 1, 3)]));
}
{      // errors, ticks, empty cells and figures beyond all measure in every part of every function: an answer or an error in the cell, at once; never an error of the page, never a walk without an end
  const G = [["#N/A", "", "TRUE", "5", "Ask"], ["=1/0", "TRUE", "FALSE", "x", ""], ["-3", "", "#REF!", "2 Mar 2026", ""], ["", "", "", "", ""], ["TRUE", "1e5", "-0", "14:30", ""]], V = ["A1:D5", "A2:B3", "A1", "B4", "TRUE", "NA()", "-1", "0", "1E+300", "1E+9", "40000000", "123456.7", '""', "C1:C5", "E2", '"x"', "1:1", "D:D", "OFFSET(A1,1,1,9,9)", ""], off = [], slow = []; let n = 0;
  F.all.forEach((k) => { const [least, most] = FNS[k], z = Math.min(most, Math.max(least, 1) + 2, 8); for (let len = least; len <= z; len++) V.forEach((_, i) => { for (let st = 0; st < 4; st++) {
    const f = "=" + k + "(" + Array.from({ length: len }, (_, j) => V[(i + j * (st * 2 + 1)) % V.length]).join(",") + ")", g = G.map((r) => r.slice()), t = Date.now(); g[1][4] = f; n++;
    try { const v = [at(S(g), 1, 4), CV.tcalc(tab(g))[1][4].t].join(); if (/object|undefined|NaN|function/.test(v)) off.push([f, v]); } catch (e) { off.push([f, "threw " + e.message]); } if (Date.now() - t > 1000) slow.push([f, Date.now() - t]); } }); });
  check(!off.length && !slow.length && n > 20000, "errors, ticks, empty cells and figures beyond measure in every part of every function: an answer or an error, at once (" + n + " formulas)", J([off.length, off.slice(0, 6), slow.slice(0, 6)]));
}
{      // a rule that stops by a fault of its own: planted in one function, it says so in its cell and takes nothing else with it, on a sheet, in what a Save keeps, as a trial and in a slide's table; and the page hears it
  const heard = [], ear = (e) => heard.push(e.message); process.on("unhandledRejection", ear); const was = FNS.PI[2]; FNS.PI[2] = () => { throw new TypeError("planted"); };
  const g = [["A", "B"], ["5", "=PI()"], ["7", "=SUM(A2:A3)"], ["", "=B2+1"], ["", '=IFERROR(B2,"kept")']]; let s = S(g), said, t; try { said = X.said(s, 1, 4).map((r) => r[1]); s = act(s, { k: "put", at: [1, 0], t: "6" }); t = CV.tcalc(tab(g)).map((r) => (r[1] || {}).t); said = said.concat("/", [1, 2, 3, 4].map((r) => at(s, r, 1)), "/", t.slice(1), X.trial(s, "=PI()", 5, 1).v.e, F.whyAway(X.result(s, 1, 1).v.why)); } catch (e) { said = "threw " + e.message; }
  await new Promise((ok) => setTimeout(ok, 5)); FNS.PI[2] = was; process.off("unhandledRejection", ear);
  check(J(said) === J(["#ERROR!", "12", "#ERROR!", "kept", "/", "#ERROR!", "13", "#ERROR!", "kept", "/", "#ERROR!", "12", "#ERROR!", "kept", "#ERROR!", "The app could not work this formula out: the fault is the app's own. The rest of the sheet stands. Try the formula written another way."]) && J(heard) === J(["planted"]), "a formula whose own rule stops says so in its cell; the rest of the sheet, a Save and a slide's table stand, and the page hears the fault once", J([said, heard]));
}
{      // rings through them, and a row put in: the text stays as typed, the address follows
  const ring = S([['=INDIRECT("B1")', '=INDIRECT("A1")', "=OFFSET(D1,0,0)", "=OFFSET(C1,0,0)+1", "=SUM(OFFSET(A1,0,4,1,2))", "=E1", "=INDIRECT(ADDRESS(1,7))"]]);
  let s = S([["a", "b"], ["1", '=INDIRECT("A3")'], ["7", "=OFFSET(A1,2,0)"], ["9", "=SUM(OFFSET(A2,0,0,3,1))"]]); const w0 = [1, 2, 3].map((r) => at(s, r, 1)).join(); s = act(s, { k: "insert", what: "row", at: 2, n: 1 }); const w1 = [1, 3, 4].map((r) => at(s, r, 1)).join(), t1 = X.raw(s, 1, 1);
  check([0, 1, 2, 3, 4, 5, 6].every((c) => at(ring, 0, c) === "#CYCLE!") && w0 === "7,7,17" && w1 === "0,0,8" && t1 === '=INDIRECT("A3")', "a ring of cells through INDIRECT and OFFSET is told as a ring; a row put in: what is named by words or by steps names the cell that stands there now", J([w0, w1, t1]));
}
{
  let s = S([["5", "=SUM(OFFSET(A1,0,0,4,1))", "=INDIRECT(\"A\"&D1)", "2"], ["7", "=INDIRECT(\"A9\")", "=INDIRECT(\"R[-1]C1\",FALSE)", ""]]); const a = [at(s, 0, 1), at(s, 0, 2), at(s, 1, 1), at(s, 1, 2)]; s = put(s, 1, 0, "8"); const b = [at(s, 0, 1), at(s, 0, 2)]; s = put(s, 0, 3, "1"); const c = at(s, 0, 2);
  s = act(s, { k: "insert", what: "row", at: 2, n: 7 }); s = put(s, 8, 0, "40"); const d = [at(s, 1, 1), at(s, 0, 1)]; s = act(s, { k: "insert", what: "row", at: 0 }); const e = [at(s, 1, 1), X.raw(s, 1, 1)];
  check(J([a, b, c, d, e]) === J([["12", "7", "0", "5"], ["13", "8"], "5", ["40", "13"], ["13", "=SUM(OFFSET(A2,0,0,4,1))"]]), "what OFFSET and INDIRECT name is followed as any cell is, also cells that come later; a row put in moves the cell named, never one written in words", J([a, b, c, d, e]));
  const by = (t, o) => { const q = F.come(t, Object.assign({ row: (r) => r, col: (c) => c, text: (r, c) => [["B2", "George", "Rates!B2", ""][c]][0] }, o || {})); return q.ff ? q.why : "alive"; }, sheet = (n) => (n === "Rates" ? { id: "rates001" } : n === "Mine" ? { own: true } : n === "Round" ? { circle: true } : null), asks = [];
  const got = [by("INDIRECT(\"B2\")"), by("INDIRECT(A1)"), by("INDIRECT(B1)"), by("INDIRECT(C1)", { sheet, asks }), by("INDIRECT(C1)"), by("INDIRECT(\"Gone!B2\")", { sheet }), by("INDIRECT(\"Round!B2\")", { sheet }), by("INDIRECT(\"'\"&A1&\"'!B2\")", { sheet }), by("INDIRECT(\"'\"&A1&\"'!B2\")", { sheet, all: true }), by("INDIRECT(\"B\"&A1)"), by("INDIRECT(SUBSTITUTE(A1,\" \",\"_\"))", { named: true }), by("INDIRECT(\"B2\")", { stands: false }), by("OFFSET(A1,1,0)"), by("OFFSET(A1,1,0)", { stands: false }), by("INDIRECT(\"R2C2\",FALSE)"), by("CELL(\"address\",A1)"), by("CELL(\"filename\",A1)"), by("CELL(\"row\")"), by("SHEETS()"), by("SHEETS()", { all: true })], P = "part:INDIRECT";
  check(J(got) === J(["alive", "alive", P, "alive", P, P, P, P, "alive", "alive", P, P, "alive", "part:OFFSET", "alive", "alive", "part:CELL", "part:CELL", "part:SHEETS", "alive"]) && J(asks) === J(["rates001"]), "a file's INDIRECT, OFFSET, CELL and SHEETS stay alive where they still say what they said there, else the file's figure stands and says why", J([got, asks]));
  // the tabs of one source by their names; another source, or a tab that is gone, never
  const T = [["x", "10"], ["y", "20"]], host = { turn: () => 1, list: () => [{ id: "one00001", name: "Book \u00b7 Mine", tab: "Mine", book: "bk", no: 0, cols: [] }, { id: "rates001", name: "Book \u00b7 Rates", tab: "Rates", book: "bk", no: 1, cols: [] }, { id: "other001", name: "Prices", cols: [] }], area: (id, B) => (host.got || (host.got = {}))[B.join()] || (host.got[B.join()] = { g: T.slice(B[0], B[1] + 1).map((r) => r.slice(B[2], B[3] + 1).map((v) => (/^\d+$/.test(v) ? +v : v))) }), column: () => ({ why: "nocol" }), formula: (id, r, c) => (r === 1 && c === 1 ? "=B1*2" : "") };
  F.away(host); const o = S([["Rates", "=INDIRECT(A1&\"!B2\")", "=SUM(INDIRECT(\"Rates!B1:B2\"))", "=INDIRECT(\"Mine!A1\")", "=INDIRECT(\"Prices!B2\")", F.home("=FORMULATEXT(Rates!B2)", "one00001"), F.home("=SUM(OFFSET(Rates!B1,1,0))", "one00001"), "=SHEET()", "=SHEETS()", "=SHEET(\"rates\")", F.home("=SHEET(Rates!A1)", "one00001"), "=SHEET(\"Prices\")", F.home("=CELL(\"address\",Rates!B2)", "one00001"), F.home("=ISFORMULA(Rates!B2)", "one00001"), F.home("=ISFORMULA(Rates!B1)", "one00001"), F.home("=CELL(\"contents\",Rates!A2)", "one00001")]], { own: "one00001" }), v = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((c) => at(o, 0, c)), r = X.reaches(o), p = CV.tcalc(tab([["=INDIRECT(\"Rates!B2\")"]]))[0][0].t; F.away(null);
  check(J(v) === J(["20", "30", "Rates", "#REF!", "=B1*2", "20", "1", "2", "2", "2", "#N/A", "Rates!$B$2", "TRUE", "FALSE", "y"]) && r.some((x) => x.to === "rates001" && x.key === "!" && x.c === 1) && p === "#REF!", "INDIRECT reads this sheet and the tabs of its own data source by their names, and the sheet knows it reads them; SHEET, SHEETS and CELL tell them; another data source is never read by words, nor from a slide's table", J([v, r, p]));
}

// ---- a pattern of letters: the same answers as the browser's own reading of it, for patterns made here at random (none that repeats what may be nothing: there the two ways differ); never longer than its length times the words'
{
  let seed = 7; const rnd = (n) => { seed = (seed + 0x9e3779b9) | 0; let x = Math.imul(seed ^ (seed >>> 15), 0x2c1b3c6d); x = Math.imul(x ^ (x >>> 12), 0x297a2d39); return ((x ^ (x >>> 15)) >>> 0) % n; }, pick = (l) => l[rnd(l.length)];
  const atom = (d) => (d > 2 || rnd(3) ? pick(["a", "b", "c", ".", "[ab]", "[^a]", "\\d", "\\w", "1", "[a-c1]", "\\b"]) : pick(["(?:", "("]) + any(d + 1) + ")"), piece = (d) => { const a = atom(d); return new RegExp("^(?:" + a.replace(/\\b/g, "") + ")$").test("") || a === "\\b" ? a : a + pick(["", "", "", "*", "+", "?", "*?", "+?", "??", "{2}", "{1,2}", "{0,2}?"]); }, run = (d) => Array.from({ length: 1 + rnd(3) }, () => piece(d)).join(""), any = (d) => Array.from({ length: 1 + (rnd(4) ? 0 : 1) }, () => run(d)).join("|");
  const off = []; let asked = 0; for (let i = 0; i < 3000; i++) { const p = (rnd(6) ? "" : "^") + any(0) + (rnd(6) ? "" : "$"), t = Array.from({ length: rnd(9) }, () => pick(["a", "b", "c", "1", " "])).join(""), q = p.replace(/"/g, '""'); let re; try { re = new RegExp(p, "g"); } catch (e) { continue; } asked++;
    const own = X.shows(S([['=REGEXREPLACE("' + t + '","' + q + '","<$0>")']]), 0, 0), theirs = t.replace(re, "<$&>"); if (own !== theirs) off.push([p, t, own, theirs]); }
  check(asked > 2500 && !off.length, "a pattern finds what the browser's own reading of it finds, for " + asked + " patterns made at random", J([off.length, off.slice(0, 6)]));
  const t0 = Date.now(), slow = ["^(a+)+$", "(a|aa)+$", "(a*)*b", "(.*)(.*)(.*)(.*)x", "(a?){30}a{30}b"].map((p) => X.shows(S([['=REGEXTEST(REPT("a",5000),"' + p + '")']]), 0, 0)), ms = Date.now() - t0;
  check(slow.join() === "TRUE,TRUE,FALSE,FALSE,FALSE" && ms < 8000, "the patterns that would run for ever elsewhere answer over 5,000 letters", J([slow, ms]));
  const whys = ["(a)\\1", "a(?=b)", "(?<!a)b", "a++", "(a", "[z-a]", "a{2000}"].map((p) => { const s = S([['=REGEXTEST("ab","' + p + '")']]), v = X.result(s, 0, 0).v; return F.why(v); });
  check(whys.slice(0, 4).every((w) => /could run without an end/.test(w)) && /cannot be read/.test(whys[4]) && /cannot be read/.test(whys[5]) && /too long/.test(whys[6]) && whys.every((w) => said1.has(w) && F.how.mend({ q: ["pat"] })), "a pattern that is not followed says why and what to do, in three languages", J(whys));
}

// ---- by chance: another figure once a cell of the sheet changed, the same for as long as none did, through Undo, a look and a sheet read again
{
  const s1 = S([["1", "=RAND()", "=RANDBETWEEN(1,1000000)", "=B1+1"]]), row = (s) => [1, 2, 3].map((c) => at(s, 0, c)).join(), a = row(s1), s2 = put(s1, 0, 0, "2"), b = row(s2), s3 = act(s2, { k: "look", box: { r0: 0, r1: 0, c0: 0, c1: 0 }, set: { b: 1 } }), c = row(s3), again = row(s1), s4 = put(s2, 0, 0, "3");
  check(a !== b && c === b && again === a && row(s1) === a && row(s2) === b && row(s4) !== b && Math.abs(+b.split(",")[2] - +b.split(",")[0] - 1) < 1e-12, "RAND and RANDBETWEEN: another figure after a cell of the sheet changed, what reads them too; the same however often it is asked, after a look alone and after Undo", J([a, b, c, again]));
  const kept = X.sheet({ pc: 1, rows: [[{ t: "1" }, { t: "0.25", fm: "=RAND()" }, { t: "0.5", fm: "=B1*2" }]] }), k0 = [at(kept, 0, 1), at(kept, 0, 2)], k1 = put(kept, 0, 0, "2");
  check(J(k0) === J(["0.25", "0.5"]) && at(k1, 0, 1) !== "0.25" && at(kept, 0, 1) === "0.25", "a sheet read again keeps the figures it was kept with until a cell changes, so its dashboards show the same", J([k0, at(k1, 0, 1)]));
  const q = tab([["1", "=RAND()"]]), t1 = CV.tcalc(q)[0][1].t, t2 = CV.tcalc(tab([["1", "=RAND()"]]))[0][1].t, t3 = CV.tcalc(tab([["2", "=RAND()"]]))[0][1].t;
  check(t1 === t2 && t1 !== t3, "a table of a slide drawn again shows the same figure, one whose cell changed another", J([t1, t2, t3]));
  const dice = act(X.blank(6000, 1), { k: "edit", box: { r0: 0, r1: 5999, c0: 0, c1: 0 }, t: "=RANDBETWEEN(1,6)" }), n1 = {}; for (let r = 0; r < 6000; r++) { const v = at(dice, r, 0); n1[v] = (n1[v] || 0) + 1; }
  check(Object.keys(n1).sort().join() === "1,2,3,4,5,6" && Object.values(n1).every((v) => v > 850 && v < 1150), "six thousand throws of a die: each of its six sides about a thousand times", J(n1));
}

// ---- AGGREGATE: the rows a filter leaves out and those hidden by hand, as it is told; kept until what shows changes
{
  let s = S([["Region", "Q", "F"], ["North", "10", "=AGGREGATE(9,5,B2:B5)"], ["South", "20", "=AGGREGATE(9,4,B2:B5)"], ["North", "#N/A", "=AGGREGATE(9,7,B2:B5)"], ["South", "5", "=AGGREGATE(14,7,B2:B5,1)"]]); const see = () => [1, 2, 3, 4].map((r) => at(s, r, 2)).join(), a = see();
  s = act(s, { k: "filter", c: 0, head: 1, f: { k: "v", v: ["North"] } }); const b = see(); s = act(s, { k: "filter", c: null, f: null }); const c = see(), hid = act(s, { k: "hide", what: "row", box: { r0: 2, r1: 2, c0: 0, c1: 0 } }), d = [1, 2, 3, 4].map((r) => at(hid, r, 2)).join();
  check(a === "#N/A,#N/A,35,20" && b === "#N/A,#N/A,10,10" && c === a && d === "#N/A,#N/A,15,10", "AGGREGATE follows a filter and hidden rows as it is told, at once as they change", J([a, b, c, d]));
}

// (what a group of functions adds is a line of LARGE)
var LARGE = [["=AGGREGATE(14,6,A$2:A$250001,ROW()-1)", [A0], 2000, 3], ["=AGGREGATE(9,3,A:A)", [A0], 50, 3], ["=SUMXMY2(A:A,B:B)", [A0, A0], 50, 6], ["=GCD(A:A)", [A0], 50, 2], ["=DSUM(A:B,\"H1\",A$1:A$2)", [W0, A0], 50, 8], ["=REGEXTEST(A2,\"^w[0-9]+$\")", [W0], 2000, 1], ["=XNPV(0.05,A$2:A$250001,B$2:B$250001)", [A0, (r) => String(40000 + ((r - 1) % 900))], 50, 6]];
function W0(r) { return "w" + (r % 977); }
function A0(r) { return String((r * 7919) % 100003); }
// ---- 250,000 rows: what a whole column is asked, a row at a time or once, is walked a fixed number of times, never once a row
{
  const N = 250001, big = (cols) => X.lazy({ n: N, m: cols.length + 1, at: (c, r) => (c < cols.length ? (r ? cols[c](r) : "H" + c) : r ? "" : "F") }), A1 = (r) => String((r * 7919) % 100003), B1 = (r) => String(((r * 7919) % 100003) * 2 + (r % 5)), D1 = (r) => (r % 50 ? A1(r) : r % 100 ? "" : "word"), W1 = (r) => "w" + (r % 977);
  const ask = (cols, f, rows) => { let s = big(cols); const c = cols.length; if (rows === 1) s = put(s, 1, c, f); else s = act(s, { k: "edit", box: { r0: 1, r1: N - 1, c0: c, c1: c }, t: f }); const a = F.looked(), t = Date.now(); let v = ""; for (let r = 1; r < 1 + rows * 50; r += 50) v = at(s, r, c); return [F.looked() - a, Date.now() - t, v]; }, slow = [], told = [];
  [["=PERCENTRANK(A$2:A$250001,A2)", [A1], 2000, 2], ["=RANK.AVG(A2,A$2:A$250001)", [A1], 2000, 2], ["=STANDARDIZE(A2,AVERAGE(A:A),STDEV(A:A))", [A1], 2000, 4], ["=PERCENTILE.EXC(A:A,0.5)", [A1], 50, 2], ["=TRIMMEAN(A:A,0.1)", [A1], 50, 2], ["=CORREL(A:A,B:B)", [A1, B1], 50, 6], ["=FORECAST(A2,B$2:B$250001,A$2:A$250001)", [A1, B1], 2000, 6], ["=AVERAGEA(A:A)", [D1], 50, 2], ["=SKEW(A:A)", [D1], 50, 2], ["=XMATCH(A2,A$2:A$250001)", [W1], 2000, 2]].concat(LARGE).forEach(([f, cols, rows, most]) => { const [n1, ms, v] = ask(cols, f, rows); told.push(f + " " + ms + " ms"); if (n1 > most * N || /^#/.test(v) || v === "") slow.push([f, n1, ms, v]); });
  check(!slow.length, "at 250,000 rows a column is walked a fixed number of times, however many rows ask", J(slow)); if (process.env.SAY) console.log(told.join("\n"));
}

console.log(bad ? bad + " of " + n + " failed" : "all passed (" + n + ")");
process.exit(bad ? 1 : 0);
