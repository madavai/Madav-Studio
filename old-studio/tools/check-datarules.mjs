// Checks on a data source, the rules (plan step DA5a): node tools/check-datarules.mjs
// The rules of templates/datarules.js (PORTAL.datarules) are pure: no page, no screen, no store, no clock. Read here as the one part
// they are: the six kinds on a small table made here (what is kept, what the profile supports, the rows each finds, the health and
// the words, what a card lists), then on the sample company's eight files and the untidy files of tests/messy.py, read by the
// page's own reader (templates/ingest.js): the same table always gives the same issues, a proposal's count is the profile's own,
// and a column is read once however many checks ask of it. And where it stands: it asks the one profile and walks no table for a
// fact, it is read once in the shell after the profile, between the app's marks.
import fs from "fs";
import os from "os";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify;
globalThis.window = globalThis; globalThis.PORTAL = {};
const SRC = read("templates", "datarules.js"), code = (SRC + read("..", "packages", "ground-counting", "src", "datarules.ts") + read("..", "packages", "ground-words", "src", "datarules-check-result-said.ts")).replace(/^\s*\/\/.*$/gm, "");
new Function(read("templates", "exact.js"))(); new Function(read("templates", "exact.for-ground-counting.js"))();
new Function(read("templates", "ingest-file-plain-values.js") + "\n" + read("templates", "ingest.js"))();
new Function(read("templates", "profile-findings-facts-said.js") + read("templates", "profile.js"))();
new Function(read("templates", "datarules-check-result-said.js") + SRC)();
const done = {}; PORTAL.ledger = { did: (k) => { done[k] = (done[k] || 0) + 1; } };
const D = PORTAL.datarules, P = PORTAL.profile, IN = PORTAL.ingest;
check(!/\b(document|localStorage|querySelector|addEventListener|Date|performance|setTimeout|fetch)\b/.test(code), "the part names no page, no screen, no store and no clock");
check(J(D.KINDS.map((k) => k[0])) === J(["given", "unique", "list", "between", "pattern", "date"]) && D.KINDS.every((k) => k[1]), "six kinds, each with its words: given, unique, in a list, between, a pattern, a date");

// 1. a small table: 40 orders; an id on every row, a channel of four values, a region with two rows not given, a revenue, a date
const ch = ["Web", "Shop", "Phone", "Partner"], ids = [], rows = [];
for (let i = 0; i < 40; i++) { ids.push("SO-" + String(100000 + i)); rows.push([i, i % 4, i === 7 || i === 9 ? 1 : 0, i < 38 ? "2026-0" + (1 + i % 3) : "", i * 310 + 10]); }
const T = { cols: ["d0", "d1", "d2", "month", "m0"], dims: { d0: ids, d1: ch, d2: ["North", "Not given"] }, sums: ["m0"], labels: { d0: "Order ID", d1: "Channel", d2: "Region", month: "Order date", m0: "Revenue" }, month: "month", rows };
const O = { label: (k) => T.labels[k], count: (n) => n.toLocaleString("en-US"), figure: (k, v) => v.toLocaleString("en-US") };
const before = J(T), pr = P.of(T), prop = D.propose(pr);
check(J(prop.map((c) => c.id)) === J(["given:d0", "unique:d0", "pattern:d0", "given:d1", "list:d1", "given:d2", "date:month", "given:m0", "between:m0"]),
  "proposed only where the profile supports it, in the columns' order: a key never empty, unique and of a pattern; a grouping of few values one of them; a figure between its smallest and largest; the month a date", J(prop.map((c) => c.id)));
check(J(prop.map((c) => D.say(c, O))) === J(["Order ID is never empty", "Order ID has no value twice", "Order ID looks like SO-000000", "Channel is never empty", "Channel is one of 4 values", "Region is never empty", "Order date is a date", "Revenue is never empty", "Revenue is between 10 and 12,100"]),
  "each said in plain words, a pattern with the letters every value shares", J(prop.map((c) => D.say(c, O))));
check(!prop.some((c) => c.id === "list:d2" || c.id === "unique:d1" || c.id === "pattern:d1") && D.propose(P.of(T, { lean: true })).length === 0 && D.propose(null).length === 0 && J(D.propose(pr, ["m0"]).map((c) => c.id)) === J(["given:m0", "between:m0"]) && J(D.propose(pr, [{ key: "d1" }])) === J(prop.filter((c) => c.col === "d1")),
  "a grouping of one value that says something gets no list, a grouping of few no unique and no pattern; a lean profile and none propose nothing; the columns asked alone");
const iss = D.check(T, prop), by = {}; iss.forEach((x) => { by[x.id] = x; });
check(J(T) === before && iss.length === prop.length && J(iss.map((x) => x.id)) === J(prop.map((c) => c.id)) && J(by["given:d2"]) === J({ id: "given:d2", n: 2, rows: [7, 9] }) && J(by["date:month"].rows) === J([38, 39]) && iss.filter((x) => x.n).length === 2,
  "an issue a check, in their order: the rows that do not hold it by their place; the table is not changed; what was proposed from all values holds on all", J(iss.filter((x) => x.n)));
check(J(D.health(iss)) === J({ pass: 7, found: 2 }) && D.head(D.health(iss), O) === "2 checks found something" && D.head({ pass: 3, found: 1 }) === "1 check found something" && D.head({ pass: 3, found: 0 }) === "All checks pass" && D.head({ pass: 0, found: 0 }) === "" && D.head(null) === ""
  && D.found(by["given:d2"], O) === "2 rows" && D.found({ n: 1 }) === "1 row" && D.found(by["given:d0"]) === "" && D.found({ n: 14000 }, O) === "14,000 rows",
  "the health counts the checks that hold and those that found something; its one line, and how many rows a check found");
// a newer file's rows: an id twice, an id of another shape, a channel not in the list, a revenue past the range, empty cells
const T2 = JSON.parse(before); T2.dims.d0 = ids.concat(["ORDER 7", ""]); T2.dims.d1 = ch.concat(["Fax", "n/a"]);
T2.rows.push([3, 4, 0, "2026-02", 99999], [40, 5, 0, "2026-02", null], [41, 0, 0, "2026-03", -1], [3, 1, 0, "2026-03", 50]);
const i2 = {}; D.check(T2, prop).forEach((x) => { i2[x.id] = x; });
check(J(i2["unique:d0"].rows) === J([3, 40, 43]) && J(i2["pattern:d0"].rows) === J([41]) && J(i2["given:d0"].rows) === J([42]) && J(i2["list:d1"].rows) === J([40]) && J(i2["given:d1"].rows) === J([41]) && J(i2["between:m0"].rows) === J([40, 42]) && J(i2["given:m0"].rows) === J([41]),
  "kept checks on a newer file: every row of a value that stands twice (the first too), a value of another shape, a value outside the list, a figure outside its range (both ends counted in); an empty cell is found by never empty alone", J(Object.keys(i2).map((k) => [k, i2[k].rows])));
done.checkCol = 0; D.check(T2, prop);
check(done.checkCol === 5 && D.check(T2, prop.concat([{ kind: "given", col: "gone" }])).length === prop.length && D.check(null, prop).length === 0 && D.check(T2, []).length === 0 && J(D.check(T2, prop)) === J(D.check(T2, prop)),
  "a column is read once however many checks ask of it (nine checks, five passes); a check of a column that is gone gives no issue; no table and no check are answered; the same table gives the same issues", String(done.checkCol));
{ const E = { cols: ["month", "g", "amt"], at: { month: 1, g: 0 }, months: ["2026-01", "2026-02"], dims: { g: ["A", "Unknown"] }, sums: ["amt"], labels: {}, month: "month", vals: { amt: [5, null, -1] }, rows: [[0, 0], [1, 1], [0, undefined]] };
  const e = {}; D.check(E, [{ kind: "given", col: "g" }, { kind: "date", col: "month" }, { kind: "given", col: "amt" }, { kind: "between", col: "amt", min: 0, max: 9 }]).forEach((x) => { e[x.id] = x.rows; });
  check(J(e) === J({ "given:g": [1], "date:month": [2], "given:amt": [1], "between:amt": [2] }), "a table of the portal's own: a column where the table says it stands, a month by its index, a figure kept beside the rows", J(e)); }

// 2. what is kept: values, cleaned by one rule
const dirty = [{ kind: "given", col: "d0", extra: "<b>", id: "x" }, { kind: "given", col: "d0" }, { kind: "list", col: "d1", list: ["Web", "Web", " <i>Shop</i> ", 4, ""] }, { kind: "list", col: "d1", list: [] }, { kind: "list", col: "d9", list: [] }, { kind: "between", col: "m0", min: 9, max: "1" }, { kind: "between", col: "m0", min: 9, max: 1 },
  { kind: "pattern", col: "d0", pattern: "AA-0", like: "SO-0" }, { kind: "pattern", col: "d2", pattern: "---" }, { kind: "pattern", col: "d3", pattern: "A0", like: "toolong" }, { kind: "script", col: "d0" }, { kind: "date", col: "bad key!" }, null, "given:d0", { kind: "date", col: "month" }];
const kept = D.clean(dirty);
check(J(kept) === J([{ id: "given:d0", kind: "given", col: "d0" }, { id: "list:d1", kind: "list", col: "d1", list: ["Web", "i Shop /i", "4"] }, { id: "between:m0", kind: "between", col: "m0", min: 1, max: 9 }, { id: "pattern:d0", kind: "pattern", col: "d0", pattern: "AA-0", like: "SO-0" }, { id: "pattern:d3", kind: "pattern", col: "d3", pattern: "A0", like: "A0" }, { id: "date:month", kind: "date", col: "month" }])
  && J(D.clean(kept)) === J(kept) && D.clean(null).length === 0 && D.clean(new Array(300).fill(0).map((x, i) => ({ kind: "given", col: "c" + i }))).length === 200 && J(D.clean(prop)) === J(prop),
  "kept as values: a known kind with its column and its own values, each once, nothing else carried, 200 at most; cleaned twice it is the same", J(kept));
check(D.say({ kind: "list", col: "d1", list: ["Web"] }, O) === "Channel is always Web" && D.say({ kind: "between", col: "m0", min: 5, max: 5 }, O) === "Revenue is 5" && D.say({ kind: "x" }) === "" && D.say({ kind: "given", col: "d0" }) === "d0 is never empty", "one value and one figure are said as one; no words for what is no check; a place that hands in no way of writing gets the plain ones");

// 3. what a card lists: the proposals with what is kept in its place, and a kept check the profile proposes no longer
const mine = [{ kind: "between", col: "m0", min: 0, max: 5000 }, { kind: "list", col: "d2", list: ["North", "South"] }, { kind: "given", col: "d2" }];
const cards = D.all(pr, mine), ls = D.lines(pr, mine, D.check(T, cards), O), L = {}; ls.forEach((l) => { L[l.id] = l; });
check(J(ls.map((l) => l.id)) === J(["given:d0", "unique:d0", "pattern:d0", "given:d1", "list:d1", "given:d2", "list:d2", "date:month", "given:m0", "between:m0"]) && J(ls.filter((l) => l.on).map((l) => l.id)) === J(["given:d2", "list:d2", "between:m0"])
  && L["between:m0"].text === "Revenue is between 0 and 5,000" && L["between:m0"].n === 23 && L["between:m0"].found === "23 rows" && L["given:d0"].found === "" && L["given:d2"].found === "2 rows" && J(ls.map((l) => l.check)) === J(cards),
  "a card's lines: every proposal worked out before it is kept, a kept check in its proposal's place with its own values, one the profile proposes no longer after its column's; each with its words, whether it is on and what it found", J(ls.map((l) => [l.id, l.on, l.n])));

// 4. the sample company's eight files and the untidy files, read by the page's own reader
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "portal-datarules-"));
execFileSync("python3", [path.join(ROOT, "tests", "messy.py"), dir], { stdio: "ignore" });
const BR = path.join(ROOT, "sample", "brenvo", "files");
const files = fs.readdirSync(BR).sort().map((n) => path.join(BR, n)).concat(fs.readdirSync(dir).filter((n) => !/\.expected\.json$/.test(n)).sort().map((n) => path.join(dir, n)));
let readN = 0, brn = 0, off = [], kinds = {}, took = "", saidN = 0;
for (const f of files) {
  let got = null; try { got = await IN.any(path.basename(f), new Uint8Array(fs.readFileSync(f))); } catch (e) { got = null; }
  if (!got || !got.data || !got.data.rows) { if (f.startsWith(BR)) off.push(path.basename(f) + " not read"); continue; }
  readN++; if (f.startsWith(BR)) brn++;
  const d = got.data, name = path.basename(f), p1 = P.of(d), cs = D.propose(p1), was = J(d.rows.slice(0, 50));
  done.checkCol = 0; const t0 = performance.now(), is = D.check(d, cs), ms = performance.now() - t0;
  if (name === "sales-orders.xlsx") took = d.rows.length.toLocaleString("en") + " rows by " + d.cols.length + " columns, " + cs.length + " checks in " + Math.round(ms) + " ms";
  if (done.checkCol > d.cols.length) off.push(name + " a column read twice");
  if (is.length !== cs.length || J(D.check(d, cs)) !== J(is) || J(d.rows.slice(0, 50)) !== was) off.push(name + " not the same twice");
  if (J(D.clean(JSON.parse(J(cs)))) !== J(cs)) off.push(name + " kept and read back");
  cs.forEach((c, i) => {
    kinds[c.kind] = 1; const x = is[i], col = p1.by[c.col], t = D.say(c, { label: (k) => d.labels[k] }); if (t) saidN++;
    if (!t || !col || x.id !== c.id || x.n !== x.rows.length || x.rows.some((r, j) => r < 0 || r >= d.rows.length || (j && r <= x.rows[j - 1]))) off.push(name + " " + c.id + " rows");
    // a proposal's count is the profile's own: empty for never empty and a date, none for what was proposed from every value
    if ((c.kind === "given" || c.kind === "date") && x.n !== col.empty) off.push(name + " " + c.id + " empty " + x.n + "/" + col.empty);
    if ((c.kind === "unique" || c.kind === "list" || c.kind === "between") && x.n) off.push(name + " " + c.id + " found " + x.n);
    if (c.kind === "pattern" && x.n > 0.2 * col.given + 1e-9) off.push(name + " " + c.id + " pattern " + x.n);
  });
  const h = D.health(is); if (h.pass + h.found !== cs.length || D.lines(p1, cs.slice(0, 2), is).length !== cs.length) off.push(name + " health or lines");
}
fs.rmSync(dir, { recursive: true, force: true });
check(!off.length && brn === 8 && readN > 8 && D.KINDS.every((k) => kinds[k[0]]) && saidN > 50, "the sample company's eight files and the untidy files (" + readN + " read as a table, " + saidN + " checks proposed, all six kinds): the same table gives the same issues, a proposal's count is the profile's own, the rows stand in their order, a column is read once", off.slice(0, 8).join(", ") + " | kinds " + Object.keys(kinds).join());
console.log("  note  the largest sample file's proposed checks: " + took);

// 5. where it stands: it asks the one profile, and the page carries it once, after the profile, between the app's marks
const SH = read("templates", "shell.html"), at = SH.indexOf("/*@include datarules.js*/");
check(/P\.profile\.empty/.test(code) && /P\.profile\.form/.test(code) && /ask\.empty\(\)/.test(code) && /ask\.form\(\)/.test(code) && !/EMPTYNAME|localeCompare|\.of\(/.test(code), "the names that say nothing and a value's shape are the profile's alone; no profile is worked out here (it is handed in)");
check(at > SH.indexOf("/*@include profile.js*/") && at < SH.indexOf("/*@include views/data.js*/") && SH.split("/*@include datarules.js*/").length === 2 && SRC.indexOf("/*app<*/") < SRC.indexOf("(function () {") && /\}\)\(\);\n\/\*>app\*\/\n$/.test(SRC), "the page carries the checks' rules once, after the profile and before the data page, the whole part between the app's marks (not in a downloaded file)");

console.log(bad ? "\n" + bad + " failed" : "\nall passed");
process.exit(bad ? 1 : 0);
