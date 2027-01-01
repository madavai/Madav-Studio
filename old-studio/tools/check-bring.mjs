// Bring your figures' rules (plan step U10; the owner's observation 93): node tools/check-bring.mjs
// The rules are pure, values in and values out, and named by no screen: what a file's columns become (anyRead in templates/ingest.js:
// every column listed and kept, one the same on every row or empty a grouping that says so, a second date a grouping by its months,
// "Left out" only when chosen, every grouping a filter), which rows are not counted (rowsOut: title, total, sub-total and grand total
// rows listed with their counts, and the switch that counts them), and the Charts step's list (PORTAL.inserts.picks: the proposals in,
// ticked, added to from the gallery and reordered, the ticked ones out in order). Each is read here alone, with nothing of a browser.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const J = JSON.stringify;
globalThis.PORTAL = {};
new Function(fs.readFileSync(path.join(ROOT, "templates", "ingest-file-plain-values.js"), "utf8") + "\n" + fs.readFileSync(path.join(ROOT, "templates", "ingest.js"), "utf8"))();
const SRC = fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "widgets", "inserts.js"), "utf8");
new Function("PORTAL", SRC)(globalThis.PORTAL);
const IN = PORTAL.ingest, PK = PORTAL.inserts.picks;
const enc = (t) => new TextEncoder().encode(t);

// ---- which rows are not counted
const above = [["Monthly cost report"], [null, ""]], body = [["Jan", "A", 1], ["Jan", "Plant A total", 1], ["Sub-total", "", 2], ["Grand total", "", 4], ["Total", "", 4], ["Feb", "B", 3]];
const r0 = IN.rowsOut(above, body, false), r1 = IN.rowsOut(above, body, true);
check(r0.title === 1 && r0.total === 2 && r0.sub === 1 && r0.grand === 1 && r0.body.length === 2 && !r0.counted && r0.kept.length === 0, "rows not counted: a title line, totals, a sub-total and a grand total are counted apart and left out of the body", J(r0));
check(r1.counted && r1.body.length === 7 && r1.body[0][0] === "Monthly cost report" && r1.kept.length === 5 && r1.title === 1 && r1.total === 2, "the switch counts them: the title line first, each total where it stands, and they are listed as counted", J(r1));
check(J(IN.rowsOut([], [], false)) === J({ body: [], title: 0, total: 0, sub: 0, grand: 0, counted: false, kept: [] }) && body.length === 6, "nothing in, nothing out; what is given is never changed");

// ---- what a file's columns become
const CSV = "Monthly cost report\nMonth,COE,Manager,Finance controller,Notes,Resolved,Amount\n2026-01-05,Alpha,Ann,Gina,,2026-02-01,100\n2026-01-09,Beta,Bob,Gina,,2026-03-01,200\n2026-02-03,Alpha,Ann,Gina,,2026-03-04,150\n2026-02-11,Gamma,Cid,Gina,,2026-04-02,50\n2026-03-01,Beta,Bob,Gina,,2026-04-02,120\n2026-03-08,Alpha,Ann,Gina,,2026-05-01,90\n2026-03-09,Alpha,Ann,Gina,,2026-05-02,10\n2026-03-10,Beta,Ann,Gina,,2026-05-03,10\n2026-03-11,Alpha,Bob,Gina,,2026-05-04,10\n2026-03-12,Beta,Cid,Gina,,2026-05-05,10\nTotal,,,,,,750\n";
const g = await IN.any("costs.csv", enc(CSV)), nt = g.notes, K = {}; nt.cols.forEach((c) => { K[c.label] = c; });
check(nt.cols.length === 7 && nt.left.length === 0 && nt.dims.length === 5 && nt.sums.length === 1 && nt.month === "Month", "every column of the file is listed and kept: nothing left out by itself", J([nt.cols.map((c) => c.label + ":" + c.kind), nt.left]));
check(K["Finance controller"].kind === "dim" && K["Finance controller"].note === "same" && K.Notes.kind === "dim" && K.Notes.note === "empty" && K.Resolved.kind === "dim" && K.Resolved.note === "date",
  "one value on every row and an empty column are groupings that say so; a second date is a grouping", J([K["Finance controller"], K.Notes, K.Resolved]));
const rk = Object.keys(g.data.labels).find((k) => g.data.labels[k] === "Resolved");
check(J(g.data.dims[rk]) === J(["2026-02", "2026-03", "2026-04", "2026-05"]), "a second date groups by its months", J(g.data.dims[rk]));
check(nt.cols.filter((c) => c.kind === "dim").every((c) => c.filter === true) && nt.cols.filter((c) => c.kind !== "dim").every((c) => c.filter === false), "every grouping starts as a filter, and only a grouping");
check(nt.out.title === 1 && nt.out.total === 1 && nt.totals === 1 && nt.rows === 10 && !nt.out.counted && !g.data.counted, "the title and total rows are said with their counts and not counted", J(nt.out));
const g2 = await IN.any("costs.csv", enc(CSV), { count: true });
check(g2.notes.rows === 12 && g2.notes.out.counted && g2.notes.month === "Month" && g2.notes.nomonth === 2 && g2.data.counted === 1 && g2.notes.totals === 0, "counted, they are rows (under no month), never decide what a column is, and the switch is kept with the page", J([g2.notes.rows, g2.notes.month, g2.notes.nomonth]));
const g3 = await IN.any("costs.csv", enc(CSV), { kinds: { Notes: "off", "Finance controller": "off" } }), K3 = {}; g3.notes.cols.forEach((c) => { K3[c.label] = c; });
check(K3.Notes.kind === "off" && K3.Notes.why === "chosen" && K3["Finance controller"].kind === "off" && J(g3.notes.left) === J(["Finance controller", "Notes"]) && g3.notes.cols.length === 7 && J(g3.data.kinds) === J({ "Finance controller": "off", Notes: "off" }),
  "Left out only when the reader says so, still listed, and kept with the page for a newer file", J(g3.notes.left));
const wide = "K," + Array.from({ length: 30 }, (_, i) => "G" + i).join(",") + "," + Array.from({ length: 20 }, (_, i) => "F" + i).join(",") + "\n" + Array.from({ length: 4 }, (_, r) => "k" + r + "," + Array.from({ length: 30 }, (_, i) => "v" + ((r + i) % 3)).join(",") + "," + Array.from({ length: 20 }, (_, i) => r * 10 + i).join(",")).join("\n");
const gw = await IN.any("wide.csv", enc(wide));
check(gw.notes.cols.length === 51 && gw.notes.dims.length + gw.notes.sums.length === 51 && gw.notes.dims.length >= 30 && gw.notes.sums.length >= 20 && gw.notes.left.length === 0, "no cap leaves a grouping or a figure out by itself", J([gw.notes.dims.length, gw.notes.sums.length]));

// ---- the Charts step's list
const props = [{ id: "a", name: "Amount", kpi: { form: "spark", m: "m0", chg: 1, size: "w4" } }, { id: "b", name: "Amount by month", kpi: { form: "columns", m: "m0", dims: ["month"] } }, { id: "c", name: "Amount by COE", kpi: { form: "ring", m: "m0", dims: ["d0"] } }, { id: "c2", name: "Twice", kpi: { form: "ring", m: "m0", dims: ["d0"] } }];
const l0 = PK.start(props);
check(l0.length === 3 && l0.every((x) => x.on) && J(l0[0].kpi) === J({ form: "spark", m: "m0", chg: 1 }) && l0 !== props, "the proposals in: each ticked, once, as values (no size: the layout lays them)", J(l0));
const l1 = PK.tick(l0, "b"), l2 = PK.tick(l1, "b");
check(!l1[1].on && l2[1].on && l0[1].on, "a click unticks one, another ticks it again; the list given is never changed");
const gal = PK.gallery([{ k: "m0", label: "Amount", kind: "m" }, { k: "month", kind: "month" }, { k: "d0", label: "COE", kind: "dim", n: 3 }, { k: "d1", label: "Manager", kind: "dim", n: 12 }], { m0: "m0", m0label: "Amount", months: 3 }, l0);
check(J(gal.map((x) => x.id)) === J(["col-d1"]) && gal[0].name === "Amount by manager" && gal[0].kpi.form === "bars" && gal[0].kpi.top === 10, "the gallery: each column's chart (PORTAL.inserts.column) not yet among them", J(gal));
const l3 = PK.add(l1, gal[0]), l4 = PK.add(l3, gal[0]);
check(l3.length === 4 && l3[3].on && l3[3].id === "col-d1" && l4.length === 4, "one added from the gallery comes ticked at the end, never twice");
const l5 = PK.move(l3, 3, 0), l6 = PK.order(l3, ["c", "col-d1"]);
check(J(l5.map((x) => x.id)) === J(["col-d1", "a", "b", "c"]) && J(l6.map((x) => x.id)) === J(["c", "col-d1", "a", "b"]) && J(PK.move(l3, 9, 0)) === J(l3), "a drag reorders (by places or by the keys in their new order); a place out of the list changes nothing");
const ch = PK.chosen(l5);
check(J(ch.map((x) => x.id)) === J(["col-d1", "a", "c"]) && ch.every((x) => !("on" in x)), "the ticked ones out, in their order", J(ch));
check(!PK.all(l5, false).some((x) => x.on) && PK.all(l5, true).every((x) => x.on), "tick all, untick all");
check(PK.same(l0, props) && !PK.same(l1, props) && !PK.same(l5, props), "whether the ticked ones are the proposals as they came");
check(J(PK.fit({ form: "spark" })) === J([3, 6, 1]) && J(PK.fit({ form: "table", dims: ["d0"] })) === J([12, 12, 0]) && J(PK.fit({ form: "columns", dims: ["month"] })) === J([8, 12, 0]) && J(PK.fit({ form: "ring", dims: ["d0"] })) === J([4, 12, 0]) && J(PK.fit({ form: "bars", dims: ["d0"] })) === J([6, 12, 0]),
  "each chart's widths on the twelve columns: those of the dashboard built at once");
const rowsSrc = fs.readFileSync(path.join(ROOT, "templates", "ingest-file-plain-values.js"), "utf8") + "\n" + fs.readFileSync(path.join(ROOT, "templates", "ingest.js"), "utf8"), fn = rowsSrc.slice(rowsSrc.indexOf("function rowsOut("), rowsSrc.indexOf("function anyRead("));
check(!/\b(document|window|localStorage|querySelector|addEventListener)\b/.test(fn.replace(/^\s*\/\/.*$/gm, "")), "the rule of the rows names no page, no screen and no store");
console.log(bad ? bad + " check(s) failed" : "all passed");
process.exit(bad ? 1 : 0);
