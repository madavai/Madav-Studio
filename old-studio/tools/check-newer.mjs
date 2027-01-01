// What changed since the last file, the rules (step DA10r of docs/briefs/RULES3.md, the point D126): node tools/check-newer.mjs (run by tests/test_newer.py)
// The rules of templates/newer.js (PORTAL.newer) are pure: no page, no screen, no store, no clock. Read here as the one part they are, beside the parts they ask (the one profile, the
// sources' rules, the versions' rules) and the page's own reader, which reads every small file of this check, so a table is the record the app keeps. Every answer is worked out beforehand
// and written here: two files of 40 and 42 orders with a column that names the rows; two small ones with none; what is empty, words among figures, below zero, days, one row, none;
// French and Spanish; what is kept, read back; a value from before; 250,000 rows by 12 columns in runs, with its time measured. And where it stands: one way to compare (the versions'
// rules asked, never written again), every fact the profile's, not yet read by the page.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0, n = 0; const check = (ok, name, said) => { n++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || said === undefined ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify;
globalThis.window = globalThis; globalThis.PORTAL = {};
const SRC = read("templates", "newer.js"), code = (SRC + read("..", "packages", "ground-counting", "src", "newer.ts") + read("..", "packages", "ground-words", "src", "newer-sentences-three-languages.ts") + read("templates", "newer-sentences-three-languages.js")).replace(/^\s*\/\/.*$/gm, "");
for (const f of ["exact.js", "exact.for-ground-counting.js", "ingest-file-plain-values.js", "ingest.js", "profile-findings-facts-said.js", "profile.js", "sources-columns-changes-headings.js", "sources.js", "versions-rows-columns-two.js", "versions.js"]) new Function(read("templates", f))();
new Function("PORTAL", read("templates", "views", "lib", "widgets-ledger-figure-asked-once.js") + read("templates", "views", "lib", "widgets", "ledger.js"))(PORTAL);
new Function(read("templates", "newer-sentences-three-languages.js") + SRC)();
const N = PORTAL.newer, F = PORTAL.profile, S = PORTAL.sources, V = PORTAL.versions, IN = PORTAL.ingest, LG = PORTAL.ledger;
const file = async (text) => (await IN.any("orders.csv", new TextEncoder().encode(text))).data;
const csv = (head, rows) => [head].concat(rows).map((r) => r.join(",")).join("\n") + "\n";
let runs = 0, most = 0, slow = 0, inRuns = 0; const slices = async (m, size, step) => { for (let i = 0; i < m; i += size) { runs++; most = Math.max(most, Math.min(m, i + size) - i); const t = performance.now(); step(i, Math.min(m, i + size)); slow = Math.max(slow, performance.now() - t); inRuns += performance.now() - t; await null; } };
const by = (d, kind) => d.finds.filter((f) => f.kind === kind), one = (d, kind, key) => by(d, kind).filter((f) => key === undefined || f.key === key)[0];
const O = { count: (v) => v.toLocaleString("en-US"), figure: (k, v) => v.toLocaleString("en-US"), month: (m) => m };
const W = {}; N.WORDS.forEach((w) => { W[w[0]] = w; });
const tr = (pieces, L) => pieces.map((x) => (typeof x === "string" ? (W[x] ? W[x][L] : "?" + x + "?") : x.own)).join("");

check(!/\b(document|localStorage|querySelector|addEventListener|Date|performance|setTimeout|fetch)\b/.test(code), "the part names no page, no screen, no store and no clock");
check(J(N.KINDS) === J(["rows-in", "rows-out", "rows-changed", "cols-in", "cols-out", "cols-renamed", "values", "far", "twice", "alike", "total"]), "eleven kinds of finding, in the order they are said");
// the rows before, with those new and without those gone, are the rows now: held of every difference of this check
let sums = 0, off = []; const whole = (d, what) => { sums++; if (d.rows.was + d.rows.in - d.rows.out !== d.rows.now) off.push(what + " " + J(d.rows)); return d; };

// ---- 1. two files of orders, with a column that names the rows. Before: SO-1001 to SO-1040; Revenue 100, 110 ... 490, but SO-1020 at 77,777 (far off already); three regions, two
// channels, days of January and February. After: SO-1003 and SO-1007 are gone; SO-1005 reads 150 (was 140), SO-1010 reads 99,999 (was 190), SO-1020 was sold on the Web (its 77,777 stands); four rows more: SO-1041 (East, 2 March, 500),
// SO-1042 ("north", 510), SO-1043 twice (88,888 each); the column Note is gone, Team and Zone are new.
const REG = ["North", "South", "West"], day = (i) => (i < 20 ? "2026-01-" : "2026-02-") + String(1 + (i % 28)).padStart(2, "0");
const rowB = (i) => ["SO-" + (1001 + i), REG[i % 3], i % 2 ? "Shop" : "Web", day(i), i === 19 ? 77777 : 100 + 10 * i, i % 5 ? "ok" : "late"];
const rowsB = []; for (let i = 0; i < 40; i++) rowsB.push(rowB(i));
const rowsA = rowsB.filter((r, i) => i !== 2 && i !== 6).map((r) => [r[0], r[1], r[0] === "SO-1020" ? "Web" : r[2], r[3], r[0] === "SO-1005" ? 150 : r[0] === "SO-1010" ? 99999 : r[4], "Blue", "Z1"])
  .concat([["SO-1041", "East", "Web", "2026-03-02", 500, "Blue", "Z1"], ["SO-1042", "north", "Shop", "2026-02-10", 510, "Blue", "Z2"], ["SO-1043", "South", "Web", "2026-02-11", 88888, "Red", "Z2"], ["SO-1043", "South", "Web", "2026-02-11", 88888, "Blue", "Z2"]]);
const B1 = await file(csv(["Order ID", "Region", "Channel", "Order date", "Revenue", "Note"], rowsB)), A1 = await file(csv(["Order ID", "Region", "Channel", "Order date", "Revenue", "Team", "Zone"], rowsA));
const kB = Object.keys(B1.labels).reduce((o, k) => { o[B1.labels[k]] = k; return o; }, {}), kA = Object.keys(A1.labels).reduce((o, k) => { o[A1.labels[k]] = k; return o; }, {});
const wasB = J(B1), wasA = J(A1), D1 = whole(await N.compare(B1, A1, slices), "orders");
check(J(B1) === wasB && J(A1) === wasA, "nothing handed in is changed");
check(D1.v === 1 && D1.first === false && D1.by === kA["Order ID"] && J(D1.rows) === J({ was: 40, now: 42, in: 4, out: 2, changed: 3 }), "the rows are told apart by the column that names them: 40 before, 42 now, 4 new, 2 gone, 3 that read otherwise", J(D1.rows) + " by " + D1.by);
check(J(D1.finds.map((f) => f.kind)) === J(["rows-in", "rows-out", "rows-changed", "cols-in", "cols-out", "values", "values", "far", "twice", "alike", "total"]), "what was found, in its order", J(D1.finds.map((f) => f.kind)));
const ri = one(D1, "rows-in"), ro = one(D1, "rows-out"), rc = one(D1, "rows-changed");
check(rc.n === 3 && J(rc.rows) === J([3, 7, 17]) && J(rc.examples.map((e) => e.says[0])) === J(["SO-1005", "SO-1010", "SO-1020"]) && J(rc.acts) === J(["show", "versions"]), "rows that read otherwise: three, the rows they stand on, each begun with its name", J(rc));
check(ri.n === 4 && J(ri.rows) === J([38, 39, 40, 41]) && J(ri.examples) === J([{ row: 38, says: ["SO-1041", "East", "Web", "2 Mar 2026"] }, { row: 39, says: ["SO-1042", "north", "Shop", "10 Feb 2026"] }, { row: 40, says: ["SO-1043", "South", "Web", "11 Feb 2026"] }]) && J(ri.acts) === J(["show"]),
  "rows new: four, the rows they stand on, three examples that begin with their name, and Show them", J(ri));
check(ro.n === 2 && J(ro.rows) === J([2, 6]) && J(ro.examples.map((e) => e.says[0])) === J(["SO-1003", "SO-1007"]) && J(ro.acts) === J(["versions"]), "rows gone: two, by their place in the file before, and Earlier versions holds them", J(ro));
const ci = one(D1, "cols-in"), co = one(D1, "cols-out");
check(ci.n === 2 && J(ci.examples.map((e) => e.label)) === J(["Team", "Zone"]) && J(ci.cols) === J([kA.Team, kA.Zone]) && J(ci.acts) === J(["kinds"]) && co.n === 1 && J(co.examples) === J([{ key: kB.Note, label: "Note" }]) && J(co.acts) === J(["versions"]) && !one(D1, "cols-renamed"),
  "columns: Team and Zone are new, Note is gone", J([ci, co]));
const vr = one(D1, "values", kA.Region), vm = one(D1, "values", "month");
check(vr && vr.n === 1 && vr.of === 1 && J(vr.rows) === J([38]) && J(vr.examples) === J([{ name: "East", n: 1 }]) && vr.check === "list:" + kA.Region && J(vr.acts) === J(["show", "check"]), "a value never seen: East in Region, on one row, with a check of a list to add", J(vr));
check(vm && vm.n === 1 && vm.month === 1 && J(vm.rows) === J([38]) && J(vm.examples) === J([{ name: "2026-03", n: 1 }]) && !vm.check && J(vm.acts) === J(["show"]), "a month never seen: March 2026, said as a month", J(vm));
const fr = one(D1, "far"), mA = F.more(A1, kA.Revenue), farAll = F.rows(A1, kA.Revenue, "far", mA);
check(fr && fr.key === kA.Revenue && fr.n === 3 && J(fr.rows) === J([7, 40, 41]) && J(farAll) === J([7, 17, 40, 41]) && fr.low === mA.far.low && fr.high === mA.far.high && fr.check === "between:" + kA.Revenue && J(fr.examples[0]) === J({ row: 7, v: 99999, says: ["SO-1010", "North", "Shop", "10 Jan 2026"] }),
  "figures far off: the profile finds four, three are news (a cell that changed and two new rows); 77,777 stood there before, on a row whose channel changed, and is not: that very cell reads as it did", J(fr) + " " + J(farAll));
const tw = one(D1, "twice"), al = one(D1, "alike");
check(tw && tw.key === kA["Order ID"] && tw.n === 1 && tw.of === 2 && J(tw.rows) === J([40, 41]) && J(tw.examples) === J([{ name: "SO-1043", n: 2 }]) && tw.check === "unique:" + kA["Order ID"] && J(tw.acts) === J(["show", "once", "check"]), "a likely duplicate: SO-1043 stands twice now", J(tw));
check(al && al.key === kA.Region && al.n === 1 && al.of === 1 && J(al.rows) === J([39]) && J(al.examples) === J([{ name: "north", like: "North", n: 1 }]) && J(al.acts) === J(["show", "alike"]) && !vr.examples.some((e) => e.name === "north"),
  "a likely duplicate: \"north\" is probably North, said once, here and not among the values never seen", J(al));
const tt = one(D1, "total");
check(tt && tt.key === kA.Revenue && tt.was === 89287 && tt.now === 367612 && tt.n === 1 && tt.had === 40 && tt.has === 42 && J(tt.acts) === J(["versions"]) && tt.was === F.one(B1, kB.Revenue).sum && tt.now === F.one(A1, kA.Revenue).sum, "a total that moved far: Revenue from 89,287 to 367,612, the profile's own sums", J(tt));
check(tr(N.line(D1, O), 0) === "4 new rows, 2 rows are gone, 3 rows read otherwise, 2 new columns, 1 column is gone, Region: 1 value never seen before, Order date: 1 value never seen before, Revenue: 3 figures far off, Order ID: 1 value stands more than once now, Region: 1 new value looks like one already there, Revenue: the total moved from 89,287 to 367,612",
  "all of it in one line", tr(N.line(D1, O), 0));
const D1b = await N.compare(B1, A1), D1c = await N.compare(B1, A1, slices, { facts: { before: F.of(B1), after: F.of(A1) } }), D1d = await N.compare(B1, A1, slices, { facts: { before: F.of(B1, { lean: true }), after: F.of(A1, { lean: true }) } });
check(J(D1b) === J(D1) && J(D1c) === J(D1) && J(D1d) === J(D1), "the same answer in one run, in runs, with the profile's facts handed in, and with lean ones handed in (not taken)");
const D1r = whole(await N.compare(A1, B1, slices), "orders back");
check(J(D1r.rows) === J({ was: 42, now: 40, in: 2, out: 4, changed: 3 }) && one(D1r, "cols-in").n === 1 && one(D1r, "cols-out").n === 2 && !one(D1r, "twice") && !one(D1r, "far") && !one(D1r, "values"),
  "the other way round: two rows new, four gone, nothing never seen, nothing far off that is news, no name twice", J(D1r.rows) + " " + J(D1r.finds.map((f) => f.kind)));

// ---- 2. no column names the rows: by what they hold, the versions' own rule. Before: six rows of Region, Product, Units. After: Units is headed Pieces; West Figs 6 is gone; East Kiwis 11
// is new and North Apples 5 stands a second time
const B2 = await file(csv(["Region", "Product", "Units"], [["North", "Apples", 5], ["North", "Pears", 7], ["South", "Apples", 3], ["South", "Pears", 9], ["West", "Plums", 4], ["West", "Figs", 6]]));
const A2 = await file(csv(["Region", "Product", "Pieces"], [["North", "Apples", 5], ["North", "Pears", 7], ["South", "Apples", 3], ["South", "Pears", 9], ["West", "Plums", 4], ["East", "Kiwis", 11], ["North", "Apples", 5]]));
const D2 = await N.compare(B2, A2, slices), M2 = V.match(["Region", "Product", "Units"], ["Region", "Product", "Pieces"]);
const keys = (d, side) => S.cells(d, { head: false }).map((r) => V.rowKey(r.map((t) => String(t == null ? "" : t).replace(/\s+/g, " ").trim()), side, M2)), split = (t) => t.split("\u0001");
const E2 = V.changed(keys(B2, 0), keys(A2, 1), (i, j) => { const x = split(keys(B2, 0)[i]), y = split(keys(A2, 1)[j]); let m = 0; x.forEach((t, c) => { if (t !== y[c]) m++; }); return m; }, M2);
check(D2.by === "" && D2.rows.in === 2 && D2.rows.out === 1 && D2.rows.in === E2.in.rows && D2.rows.out === E2.out.rows && M2.renamed === 1 && M2.cols.in === 0 && M2.cols.out === 0,
  "rows by what they hold: two new, one gone, the very counts the versions' rule gives for the same two tables", J(D2.rows) + " " + J([E2.in, E2.out]));
const rn = one(D2, "cols-renamed"), t2 = one(D2, "twice");
check(rn && rn.n === 1 && J(rn.examples) === J([{ key: A2.cols[2], was: "Units", now: "Pieces" }]) && J(rn.acts) === J(["rename"]) && !one(D2, "cols-in") && !one(D2, "cols-out"), "a column given another name, as the versions' rule tells it: Units is Pieces now", J(rn));
check(t2 && !t2.key && t2.n === 1 && t2.was === 0 && t2.n === LG.twice(A2.rows) && t2.was === LG.twice(B2.rows) && t2.rows === null && t2.examples.length === 0 && J(t2.acts) === J(["once"]),
  "a row that stands a second time, word for word: the app's one count of them (the ledger's), which names no row, so none is listed and Remove duplicates is offered", J(t2));
check(J(one(D2, "values").examples) === J([{ name: "East", n: 1 }]) && by(D2, "values").length === 2 && !one(D2, "total") && !one(D2, "far"), "East and Kiwis never seen; the total moved from 34 to 44 with seven rows for six, which is not far", J(D2.finds.map((f) => [f.kind, f.label, f.n])));
whole(D2, "fruit");
// South Pears reads 10 where 9 stood, nothing else: one row reads otherwise, and it is said
const A2c = await file(csv(["Region", "Product", "Units"], [["North", "Apples", 5], ["North", "Pears", 7], ["South", "Apples", 3], ["South", "Pears", 10], ["West", "Plums", 4], ["West", "Figs", 6]])), D2c = whole(await N.compare(B2, A2c, slices), "one cell");
check(J(D2c.rows) === J({ was: 6, now: 6, in: 0, out: 0, changed: 1 }) && J(D2c.finds.map((f) => f.kind)) === J(["rows-changed"]) && tr(N.line(D2c, O), 0) === "1 row reads otherwise" && J(N.keep(D2c).finds.map((f) => [f.kind, f.n])) === J([["rows-changed", 1]]),
  "only a cell changed: never \"Nothing changed\"; one row reads otherwise, kept too", J(D2c.rows) + " " + tr(N.line(D2c, O), 0));
// rows twice, the ledger's count against a count of one's own: eight rows of Kind, Note, Value; the newer file has a column Batch more and a ninth row that is row 0 again in the three
// old columns with another Batch: no row stands a second time (the ledger says 0), so nothing is said
const rows8 = []; for (let i = 0; i < 8; i++) rows8.push(["k" + (i % 3), "note " + i, 10 + i]);
const B4 = await file(csv(["Kind", "Note", "Value"], rows8)), A4 = await file(csv(["Kind", "Note", "Value", "Batch"], rows8.map((r) => r.concat(["b1"])).concat([rows8[0].concat(["b2"])])));
const D4 = whole(await N.compare(B4, A4, slices), "batch");
check(LG.twice(A4.rows) === 0 && !one(D4, "twice") && D4.rows.in === 1, "a row equal to another in the columns both files have, and not in the new one, stands no second time: the app's count is 0 and nothing is said", J(D4.finds.map((f) => [f.kind, f.n])));
// "more of them than before": one row stood twice before; it still does, and a new row came: nothing said. Then a second one stands twice: said, 2 now and 1 before
const dupB = rows8.concat([rows8[0]]), B5 = await file(csv(["Kind", "Note", "Value"], dupB)), A5 = await file(csv(["Kind", "Note", "Value"], dupB.concat([["k9", "new", 99]]))), A6 = await file(csv(["Kind", "Note", "Value"], dupB.concat([rows8[1]])));
const D5 = whole(await N.compare(B5, A5, slices), "still twice"), D6 = whole(await N.compare(B5, A6, slices), "twice more");
check(LG.twice(B5.rows) === 1 && LG.twice(A5.rows) === 1 && !one(D5, "twice") && D5.rows.in === 1 && one(D6, "twice") && one(D6, "twice").n === 2 && one(D6, "twice").was === 1,
  "a row that stood twice before and still does is no news; one more is: 2 now, 1 before", J([D5.finds.map((f) => f.kind), one(D6, "twice")]));
// a figure far off with no naming column: Kind, Note, Value of 10 to 19 and one 900; only the note of the 900 row changes: that very cell reads as it did, so it is no news
const rows11 = []; for (let i = 0; i < 10; i++) rows11.push(["k" + (i % 3), "n" + (i % 4), 10 + i]); rows11.push(["k0", "big", 900]);      // (a note stands on several rows: no column names the rows)
const B7 = await file(csv(["Kind", "Note", "Value"], rows11)), A7 = await file(csv(["Kind", "Note", "Value"], rows11.slice(0, 10).concat([["k0", "big one", 900]]))), D7 = whole(await N.compare(B7, A7, slices), "note of the far one");
check(J(one(D2, "rows-in").rows) === J([5, 6]) && J(one(D2, "rows-out").rows) === J([5]) && J(one(D2, "rows-out").examples) === J([{ row: 5, says: ["West", "Figs", "6"] }]) && J(one(D2, "rows-in").acts) === J(["show"]) && J(one(D2, "rows-in").examples[0]) === J({ row: 5, says: ["East", "Kiwis", "11"] }),
  "the rows it names: new on rows 5 and 6, gone from row 5 of the file before, each with its examples and Show them", J(one(D2, "rows-in")));
check(J(one(D2c, "rows-changed").rows) === J([3]) && J(one(D2c, "rows-changed").examples) === J([{ row: 3, says: ["South", "Pears", "10"] }]) && J(one(D2c, "rows-changed").acts) === J(["show", "versions"]), "the row that reads otherwise, named", J(one(D2c, "rows-changed")));
check(D7.by === "" && F.more(A7, A7.cols[2]).far.n === 1 && !one(D7, "far") && J(D7.rows) === J({ was: 11, now: 11, in: 0, out: 0, changed: 1 }), "with no naming column too a figure far off is news only where that very cell changed: the note of the 900 row changed, the 900 did not", J(D7.finds.map((f) => [f.kind, f.n])));

// ---- 2b. a column names the rows, but a name is empty or stands on several rows: no row is lost
const R30 = []; for (let i = 0; i < 30; i++) R30.push([i === 12 ? "" : "K-" + String(i + 1).padStart(2, "0"), "t" + (i % 4), 5 + i]);
const HK = ["Ref", "Tag", "Worth"], B8 = await file(csv(HK, R30)), kRef = B8.cols[0];
// (a) three rows more with no Ref
const D8a = whole(await N.compare(B8, await file(csv(HK, R30.concat([["", "t9", 1], ["", "t9", 2], ["", "t9", 3]]))), slices), "no name");
check(D8a.by === kRef && J(D8a.rows) === J({ was: 30, now: 33, in: 3, out: 0, changed: 0 }) && J(one(D8a, "rows-in").rows) === J([30, 31, 32]), "three rows more with no name: three new rows, the one that had none before is as it was", J(D8a.rows));
// (b) K-05 stood on two rows, the second is gone; (c) the other way round; (d) it stands on two rows in both, and the second reads otherwise
const two = R30.slice(0, 5).concat([["K-05", "t3", 77]], R30.slice(5)), B9 = await file(csv(HK, two));
const D8b = whole(await N.compare(B9, B8, slices), "second gone"), D8c = whole(await N.compare(B8, B9, slices), "second came");
check(D8b.by === kRef && J(D8b.rows) === J({ was: 31, now: 30, in: 0, out: 1, changed: 0 }) && J(one(D8b, "rows-out").rows) === J([5]) && J(one(D8b, "rows-out").examples) === J([{ row: 5, says: ["K-05", "t3", "77"] }]) && !one(D8b, "twice"),
  "a name stood on two rows and its second row is gone: one row gone, the very one", J(D8b.rows) + " " + J(one(D8b, "rows-out")));
check(J(D8c.rows) === J({ was: 30, now: 31, in: 1, out: 0, changed: 0 }) && J(one(D8c, "rows-in").rows) === J([5]) && one(D8c, "twice").n === 1 && J(one(D8c, "twice").rows) === J([4, 5]), "the other way round: one new row, and the name stands more than once now", J(D8c.rows));
const A9 = await file(csv(HK, two.map((r, i) => (i === 5 ? ["K-05", "t3", 78] : i === 20 ? [r[0], "t0", r[2]] : r)))), D8d = whole(await N.compare(B9, A9, slices), "still twice");
check(J(D8d.rows) === J({ was: 31, now: 31, in: 0, out: 0, changed: 2 }) && J(one(D8d, "rows-changed").rows) === J([5, 20]) && !one(D8d, "twice"),
  "a name that stood on two rows before and still does is no likely duplicate (\"and did not before\"); its row that reads otherwise is found among the two, the first stands as it did", J(D8d.rows) + " " + J(D8d.finds.map((f) => f.kind)));

// ---- 3. what is empty, words among figures, below zero, days, one row, none
const H3 = ["Name", "Group", "When", "Worth"];
const B3 = await file(csv(H3, [["a", "x", "2026-01-05", 10], ["b", "", "2026-01-06", 20], ["c", "y", "2026-01-07", 30]]));
const same = whole(await N.compare(B3, await file(csv(H3, [["a", "x", "2026-01-05", 10], ["b", "", "2026-01-06", 20], ["c", "y", "2026-01-07", 30]])), slices), "same");
check(same.finds.length === 0 && J(same.rows) === J({ was: 3, now: 3, in: 0, out: 0, changed: 0 }) && tr(N.line(same, O), 0) === "Nothing changed since the last file.", "the same file again: nothing changed, and it says so", J(same));
const D3 = whole(await N.compare(B3, await file(csv(H3, [["a", "x", "2026-01-15", 10], ["b", "", "2026-01-06", "n/a"], ["c", "", "2026-01-07", -90]])), slices), "untidy");
check(J(D3.rows) === J({ was: 3, now: 3, in: 0, out: 0, changed: 3 }) && one(D3, "rows-changed").n === 3 && !one(D3, "values") && !one(D3, "far") && one(D3, "total") && one(D3, "total").was === 60 && one(D3, "total").now === -80,
  "another day in the same month, \"n/a\" where a figure stood, a cell emptied, a figure below zero: all three rows read otherwise, an empty name is no value never seen, and the total went below zero (60 to -80)", J(D3.rows) + " " + J(D3.finds.map((f) => [f.kind, f.n, f.was, f.now])));
const one1 = await file(csv(["Name", "Worth"], [["a", 10]])), one2 = await file(csv(["Name", "Worth"], [["a", 10], ["b", 20]]));
const D31 = whole(await N.compare(one1, one1, slices), "one"), D32 = whole(await N.compare(one1, one2, slices), "two");
check(D31.finds.length === 0 && D32.rows.in === 1 && D32.rows.out === 0 && one(D32, "total").now === 30, "one row: the same again says nothing; a second row is one new row", J(D32.rows));
const none = { title: "N", cols: one1.cols, dims: { [one1.cols[0]]: [] }, sums: one1.sums, labels: one1.labels, month: "", rows: [] };
const D33 = whole(await N.compare(none, one2, slices), "none before"), D34 = whole(await N.compare(one2, none, slices), "none now"), D35 = await N.compare(null, one2, slices), D36 = whole(await N.compare(one2, null, slices), "no table now"), D37 = await N.compare({ cols: 3 }, "x");
check(D33.rows.in === 2 && !one(D33, "total") && D34.rows.out === 2 && D34.rows.in === 0 && D35.first === true && D35.finds.length === 0 && tr(N.line(D35, O), 0) === "The first file: there is none before it to compare with." && tr(N.line(D36, O), 0) === "2 rows are gone, 2 columns are gone" && D37.first === true,
  "no row before: every row is new and no total is judged; no row now: every row is gone; no table before: the first file, nothing compared; no table now: every row and every column is gone, never \"Nothing changed\"; what is no table: calmly", J([D33.rows, D34.rows, D35.first, tr(N.line(D36, O), 0)]));
const words = await file(csv(["Name", "Worth"], [["a", "ten"], ["b", "twenty"], ["c", "thirty"]])), apart = await file(csv(["Thing", "Size", "Extra"], [["q", 1, "z"]]));
const D38 = whole(await N.compare(one2, words, slices), "words"), D39 = whole(await N.compare(one2, apart, slices), "apart");
check(!one(D38, "far") && !one(D38, "total") && !by(D38, "values").some((f) => f.label === "Worth") && D39.rows.in === 1 && D39.rows.out === 2 && one(D39, "cols-in").n === 3 && one(D39, "cols-out").n === 2 && one(D39, "rows-in").rows === null,
  "a column of figures that holds words now is judged as neither; no column in common: every row new, every row gone, every column new and gone", J(D38.finds.map((f) => [f.kind, f.label])) + J(D39.rows));

// ---- 3b. a total that moved far, clause by clause. Ten rows a to j, Worth 10, 20 ... 100: 550 together
const TEN = "abcdefghij".split(""), HT = ["Name", "Worth"], tot = async (rows) => file(csv(HT, rows)), T0 = await tot(TEN.map((t, i) => [t, 10 * (i + 1)]));
const moved = async (rows, what) => { const d = whole(await N.compare(T0, await tot(rows), slices), what); return one(d, "total") || null; };
const t30 = await moved(TEN.map((t, i) => [t, 10 * (i + 1) + 16.5]), "30%"), t20 = await moved(TEN.map((t, i) => [t, 10 * (i + 1) + 11]), "20%");
const t2x = await moved(TEN.concat("klmnopqrst".split("")).map((t, i) => [t, 10 * ((i % 10) + 1)]), "twice the rows");
check(t30 && t30.was === 550 && t30.now === 715 && t20 === null && t2x === null && N.MOVED === 0.25, "the quarter: 550 to 715 with as many rows is far (30%), 550 to 660 is not (20%), twice the rows with twice the total is not", J([t30, t20, t2x]));
const B20 = await tot("abcdefghijklmnopqrst".split("").map((t) => [t, 5])), D20 = whole(await N.compare(B20, await tot([["a", -10]]), slices), "sign");
check(one(D20, "total") && one(D20, "total").was === 100 && one(D20, "total").now === -10, "the sign: 100 on twenty rows to -10 on one is hardly further than the rows went (110% for 95%), yet it went below zero: far", J(D20.finds.map((f) => [f.kind, f.was, f.now])));
const Z0 = await tot([["a", -5], ["b", 5], ["c", 0]]), DZ = whole(await N.compare(Z0, await tot([["a", -5], ["b", 5], ["c", 7]]), slices), "from nothing");
check(one(DZ, "total") && one(DZ, "total").was === 0 && one(DZ, "total").now === 7, "from nothing: a total that stood at 0 and stands at 7 is far", J(DZ.finds.map((f) => [f.kind, f.was, f.now])));
const AV0 = await tot(TEN.map((t, i) => [t, 10 * (i + 1)])), AV1 = await tot(TEN.map((t, i) => [t, 30 * (i + 1)])); AV0.avg = [AV0.sums[0]]; AV1.avg = [AV1.sums[0]];
const DAV = whole(await N.compare(AV0, AV1, slices), "average"), DSUM = await N.compare(T0, await tot(TEN.map((t, i) => [t, 30 * (i + 1)])), slices);
check(!one(DAV, "total") && one(DSUM, "total") && DAV.rows.changed === 10 && tr(N.line(DAV, O), 0) === "10 rows read otherwise", "an averaged figure three times as high on every row is not judged as a total (the same figures added up are); the ten rows read otherwise, and that is said", tr(N.line(DAV, O), 0));
const WD = await tot(TEN.map((t, i) => [t, i === 4 ? "pending" : i === 9 ? 1000 : 10 * (i + 1)])), DWD = whole(await N.compare(T0, WD, slices), "words among figures");
check(F.rows(WD, WD.sums[0], "words").length === 1 && one(DWD, "far") && one(DWD, "far").n === 1 && !one(DWD, "total"), "words among the figures (\"pending\" in one cell): the column's total is not judged; 1,000 where 100 stood is still far off", J(DWD.finds.map((f) => [f.kind, f.n])));

// ---- 4. the words, in three languages
const said = (f, L) => { const s = N.say(f, O); return tr(s.text, L) + (s.sub.length ? " | " + tr(s.sub, L) : ""); }, all3 = (f) => [0, 1, 2].map((L) => said(f, L));
check(J(D1.finds.map((f) => said(f, 0))) === J(["4 new rows", "2 rows are gone", "3 rows read otherwise", "2 new columns", "1 column is gone", "Region: 1 value never seen before | On 1 row", "Order date: 1 value never seen before | On 1 row",
  "Revenue: 3 figures far off | Outside " + O.figure("", mA.far.low) + " to " + O.figure("", mA.far.high), "Order ID: 1 value stands more than once now | On 2 rows", "Region: 1 new value looks like one already there | On 1 row", "Revenue: the total moved from 89,287 to 367,612 | The rows went from 40 to 42"]),
  "each finding in plain words", J(D1.finds.map((f) => said(f, 0))));
check(J(D1.finds.map((f) => said(f, 1)).filter((t, i) => i !== 7)) === J(["4 nouvelles lignes", "2 lignes ont disparu", "3 lignes se lisent autrement", "2 nouvelles colonnes", "1 colonne a disparu", "Region : 1 valeur jamais vue | Sur 1 ligne", "Order date : 1 valeur jamais vue | Sur 1 ligne",
  "Order ID : 1 valeur figure maintenant plus d’une fois | Sur 2 lignes", "Region : 1 nouvelle valeur ressemble à une valeur déjà présente | Sur 1 ligne", "Revenue : le total est passé de 89,287 à 367,612 | Les lignes sont passées de 40 à 42"]) && said(fr, 1).indexOf("Revenue : 3 chiffres très éloignés | Hors de ") === 0,
  "in French, a column's name as it was typed", J(D1.finds.map((f) => said(f, 1))));
check(J(D1.finds.map((f) => said(f, 2)).filter((t, i) => i !== 7)) === J(["4 filas nuevas", "2 filas ya no están", "3 filas se leen de otro modo", "2 columnas nuevas", "1 columna ya no está", "Region: 1 valor nunca visto | En 1 fila", "Order date: 1 valor nunca visto | En 1 fila",
  "Order ID: 1 valor aparece ahora más de una vez | En 2 filas", "Region: 1 valor nuevo se parece a uno que ya está | En 1 fila", "Revenue: el total pasó de 89,287 a 367,612 | Las filas pasaron de 40 a 42"]) && said(fr, 2).indexOf("Revenue: 3 cifras muy alejadas | Fuera de ") === 0,
  "in Spanish", J(D1.finds.map((f) => said(f, 2))));
check(J(all3(rn)) === J(["1 column has a new name", "1 colonne a un nouveau nom", "1 columna tiene otro nombre"]) && J(all3(t2)) === J(["1 row stands a second time, word for word", "1 ligne figure une seconde fois, mot pour mot", "1 fila aparece una segunda vez, palabra por palabra"])
  && J(all3({ kind: "twice", n: 3, was: 2 })) === J(["3 rows stand a second time, word for word | 2 before", "3 lignes figurent une seconde fois, mot pour mot | 2 avant", "3 filas aparecen una segunda vez, palabra por palabra | 2 antes"]) && N.say({ kind: "later" }, O) === null && N.say(null, O) === null,
  "a new name and a row twice, one and many; what is no finding has no words", J([all3(rn), all3(t2)]));
const every = []; N.KINDS.forEach((k) => [1, 2].forEach((m) => [{ kind: k, n: m, key: "k", label: "L", of: m, was: 1, now: 2, low: 0, high: 9, had: 1, has: 2 }].concat(k === "twice" ? [{ kind: k, n: m, was: m }] : []).forEach((f) => { const s = N.say(f, O); every.push(...s.text, ...s.sub); })));
every.push(...N.line(D1, O), ...N.line(same, O), ...N.line(D35, O), ...Object.values(N.ACTS));
const strings = every.filter((x) => typeof x === "string"), lost = strings.filter((t) => !W[t]), unused = N.WORDS.filter((w) => strings.indexOf(w[0]) < 0);
check(strings.length > 60 && lost.length === 0 && unused.length === 0 && N.WORDS.every((w) => w.length === 3 && w.every((t) => typeof t === "string" && t.length)) && new Set(N.WORDS.map((w) => w[0])).size === N.WORDS.length,
  "every word said stands in the list in three languages, once, and the list holds no word nothing says", J([lost, unused.map((w) => w[0])]));
// a word the app has already is said as the app says it
const LANG = ["../../packages/ground-words/src/languages.ts", "../../packages/ground-words/src/tcards-french-spanish-words.ts", "tidy.js", "verslist.js", "versions.js", "../../packages/ground-words/src/fwords.ts", "../../packages/ground-words/src/tguide-sentences-search-words.ts"].filter((f) => fs.existsSync(path.join(ROOT, "templates", f))).map((f) => read("templates", f)).join("\n"), differs = [];
N.WORDS.forEach((w) => { const at = LANG.indexOf("[" + J(w[0]) + ", "); if (at < 0) return; const m = /^\["(?:[^"\\]|\\.)*", "((?:[^"\\]|\\.)*)", "((?:[^"\\]|\\.)*)"\]/.exec(LANG.slice(at)); if (m && (m[1] !== w[1] || m[2] !== w[2])) differs.push(w[0]); });
check(differs.length === 0 && Object.keys(N.ACTS).every((a) => LANG.indexOf("[" + J(N.ACTS[a]) + ", ") >= 0), "a word the app has already is said as the app says it, and every act is one the app names already", J(differs));
check(J(Object.keys(N.ACTS)) === J(["show", "versions", "rename", "kinds", "check", "once", "alike"]) && J(N.acts({ kind: "values", rows: [], check: "" })) === J([]) && J(N.acts({ kind: "later" })) === J([]) && J(N.acts(null)) === J([]),
  "seven acts, each named after what the app has; Show them only where rows are listed, a check only where one is named");

// ---- 5. what is kept, read back; a value from before
const K1 = N.keep(D1), back = N.clean(JSON.parse(J(K1)));
check(J(back) === J(K1) && J(N.clean(back)) === J(K1) && !/"rows":\[|"acts"|"cols":\[/.test(J(K1)) && J(K1.rows) === J(D1.rows) && K1.by === D1.by && K1.finds.length === D1.finds.length && J(K1.finds[0]) === J({ kind: "rows-in", n: 4, examples: ri.examples }) && J(K1).length < 2500,
  "what is kept is the counts and the examples, no list of rows; read back it is the same, and cleaned again the same", J(K1).length + " " + J(K1.finds[0]));
check(J(K1.finds.map((f) => tr(N.say(f, O).text, 0))) === J(D1.finds.map((f) => tr(N.say(f, O).text, 0))), "what is kept says the same words");
check(N.clean(null) === null && N.clean("x") === null && N.clean([]) === null && N.clean({}) === null && N.clean({ v: 0, finds: [] }) === null && N.clean({ v: 2, finds: [] }) === null && N.clean({ v: 1 }) === null && N.clean({ rows: 12 }) === null,
  "a value from before, or of a later form, reads calmly as nothing");
const rough = N.clean({ v: 1, first: 1, rows: { was: -3, now: "7", in: 2.9 }, by: 9, extra: "<b>", finds: [{ kind: "later", n: 3 }, { kind: "rows-in", n: 0 }, null, "x", { kind: "values", n: 2 }, { kind: "far", key: "m0", label: "Worth", n: 1, low: "0", high: 9 },
  { kind: "cols-in", n: 5, rows: [1, 2], acts: ["show"], script: "x", examples: [{ key: "d1", label: "  A   long  name ".repeat(20) }, { key: "d2", label: "B" }, { key: "d3", label: "C" }, { key: "d4", label: "D" }, { label: "no key" }] },
  { kind: "values", key: "d1", label: "Region", n: 2, of: 5, check: "list:d9", month: true, examples: [{ name: "East", n: 3 }, { name: "", n: 2 }, { name: "Up", n: -1 }, 7] }, { kind: "total", key: "m0", label: "Worth", n: 1, was: 5, now: Infinity }, { kind: "rows-out", n: 2, examples: [{ row: 1.7, says: ["a", 5, null, { x: 1 }, "b", "c", "d"] }] }] });
check(J(rough) === J({ v: 1, rows: { was: 0, now: 0, in: 2, out: 0, changed: 0 }, by: "9", finds: [{ kind: "rows-out", n: 2, examples: [{ row: 1, says: ["a", "5", "b", "c"] }] }, { kind: "cols-in", n: 5, examples: [{ key: "d1", label: "A long name A long name A long name A long name A long name" }, { key: "d2", label: "B" }, { key: "d3", label: "C" }] },
  { kind: "values", n: 2, key: "d1", label: "Region", of: 5, examples: [{ name: "East", n: 3 }] }] }),
  "one rule cleans it: a kind it does not know, a count of nothing, a column with no key, a figure that is none, a check of another column and anything that is not a value are let go; names are cut, three examples at the most", J(rough));

const hundred = N.clean({ v: 1, finds: Array.from({ length: 100 }, (x, i) => ({ kind: "cols-in", n: i + 1, examples: [] })) });
check(hundred.finds.length === 80 && hundred.finds[79].n === 80, "80 findings at the most are kept, the first ones", hundred.finds.length);

// ---- 6. where it stands: one way to compare, every fact the profile's, not yet read by the page
check(/V\.match\(/.test(code) && /V\.rowKey\(/.test(code) && /V\.changed\(/.test(code) && /S\.cells\(/.test(code) && /S\.labelled\(/.test(code), "the columns, a row's words, its key and the rows by what they hold are asked of the versions' and the sources' rules");
check(/F\.one\(/.test(code) && /F\.more\(/.test(code) && /F\.rows\(/.test(code) && /F\.alike\(/.test(code) && /F\.id\(/.test(code) && /P\.ledger\.twice\b/.test(code) && /ask\.twice\(\)/.test(code) && !/toPrecision|0\.75|header\(|new Set\(\)|JSON\.stringify/.test(code),
  "the facts are asked of the one profile: a column's values, Far off, the rows it names, Look-alikes, the column that names its rows; the rows a second time of the ledger; no such rule is written here");
check(read("templates", "shell.html").indexOf("newer.js") < 0, "not yet read by the page: its screen is a step of its own");

// ---- 7. volume: 250,000 rows by 12 columns, in runs, its time measured. After: the first 1,000 rows are gone, the next 500 read otherwise (one figure more), 2,000 rows are new
const BIG = 250000, pad = (i) => "ID-" + String(i).padStart(7, "0");
const big = (ids, fig) => {
  const d = { title: "Big", cols: ["d0", "d1", "d2", "d3", "d4", "d5", "d6", "month", "m0", "m1", "m2", "m3"], dims: { d0: ids.map(pad), d1: ["North", "South", "East", "West", "Centre"], d2: ["Web", "Shop", "Phone"], d3: ["A", "B", "C", "D", "E", "F", "G"], d4: ["Open", "Closed"], d5: ["Gold", "Silver", "Bronze", "None"], d6: ["x", "y", "z"] },
    sums: ["m0", "m1", "m2", "m3"], labels: { d0: "Record", d1: "Region", d2: "Channel", d3: "Line", d4: "State", d5: "Tier", d6: "Tag", month: "Day", m0: "Units", m1: "Worth", m2: "Cost", m3: "Margin" }, month: "month", rows: new Array(ids.length) };
  for (let j = 0; j < ids.length; j++) { const i = ids[j]; d.rows[j] = [j, i % 5, i % 3, i % 7, i % 2, i % 4, i % 3, "2026-" + String(1 + (i % 12)).padStart(2, "0"), (i % 1000) + fig(i), (i % 977) * 1.5, (i % 331) + 0.25, (i % 89) - 20]; }
  return d;
};
const idsB = [], idsA = []; for (let i = 0; i < BIG; i++) { idsB.push(i); if (i >= 1000) idsA.push(i); } for (let i = BIG; i < BIG + 2000; i++) idsA.push(i);
const BB = big(idsB, () => 0), BA = big(idsA, (i) => (i >= 1000 && i < 1500 ? 1 : 0));
runs = 0; most = 0; slow = 0; let t0 = performance.now(); const DB = whole(await N.compare(BB, BA, slices), "volume"); let ms = performance.now() - t0;
check(DB.by === "d0" && J(DB.rows) === J({ was: 250000, now: 251000, in: 2000, out: 1000, changed: 500 }) && J(DB.finds.map((f) => f.kind)) === J(["rows-in", "rows-out", "rows-changed"]) && one(DB, "rows-changed").rows[0] === 0 && one(DB, "rows-changed").rows[499] === 499 && one(DB, "rows-in").rows[0] === 249000 && one(DB, "rows-in").rows.length === 2000 && J(one(DB, "rows-out").rows.slice(0, 2)) === J([0, 1]) && one(DB, "rows-out").examples[0].says[0] === "ID-0000000",
  "250,000 rows by 12 columns with a naming column: 2,000 new, 1,000 gone, 500 that read otherwise, nothing else to say", J(DB.rows) + " " + J(DB.finds.map((f) => f.kind)));
check(runs >= 63 + 63 + 12 + 12 && most <= 4000, "in runs, never one long task: the rows 4,000 a run at the most, a column's facts a run, its look-alikes a run", runs + " runs, " + most + " rows at the most");
console.log("        (measured: 250,000 rows by 12 columns, with a naming column: " + Math.round(ms) + " ms in " + runs + " runs, the longest " + Math.round(slow) + " ms)");
const strip = (d) => ({ title: d.title, cols: d.cols.slice(1), dims: Object.assign({}, d.dims, { d0: undefined }), sums: d.sums, labels: d.labels, month: d.month, rows: d.rows.map((r) => r.slice(1)) });
const NB = strip(BB), NA = strip(BA); delete NB.dims.d0; delete NA.dims.d0;
runs = 0; most = 0; slow = 0; inRuns = 0; t0 = performance.now(); const DN = whole(await N.compare(NB, NA, slices), "volume by what they hold"); ms = performance.now() - t0;
check(DN.by === "" && DN.rows.was === 250000 && DN.rows.now === 251000 && DN.rows.in - DN.rows.out === 1000 && DN.finds.every((f) => f.kind.indexOf("rows-") !== 0 || (f.rows.length === f.n && f.examples.length === 3)) && most <= 4000, "the same with no naming column, by what the rows hold: a thousand rows more, every finding of rows with its rows listed and three examples", J(DN.rows) + " " + J(DN.finds.map((f) => [f.kind, f.n])));
console.log("        (measured: the same with no naming column: " + Math.round(ms) + " ms in " + runs + " runs, the longest " + Math.round(slow) + " ms; then the versions' rule tells the rows apart in one task, " + Math.round(ms - inRuns) + " ms)");

check(sums >= 25 && off.length === 0, "of every difference here: the rows before, with those new and without those gone, are the rows now", J(off) + " of " + sums);
console.log(bad ? "\n" + bad + " of " + n + " FAILED" : "\n" + n + " checks, all passed");
process.exit(bad ? 1 : 0);
