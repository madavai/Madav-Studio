// Chart types against the features their window offers, and which a Brenvo tile shows:
//   node sample/brenvo/build/feature-matrix.js [<templates folder>] -> sample/brenvo/feature-matrix.md
// The per-type tables are read from the app's code (templates/views/lib/widgets/model.js in the latest app; widgets.js before it), the
// tiles from sample/brenvo/showcase/workspace-backup.json (every saved view of every dashboard). A feature counts for a type when the
// tile's window offers it for that type; features every tile has (measure, title, width) are left out. Nothing is written to the app.
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "..", "..");
const TPL = process.argv[2] || path.join(ROOT, "templates");
const split = path.join(TPL, "views", "lib", "widgets", "model.js"), whole = path.join(TPL, "views", "lib", "widgets.js");
const src = fs.readFileSync(fs.existsSync(split) ? split : whole, "utf8");
const get = (n) => { const m = src.match(new RegExp("\\b" + n + " = (\\{[^}]*\\})")); return m ? eval("(" + m[1] + ")") : {}; };
const T = {}; ["ONE", "SOLID", "NODIM", "TWO", "AIM", "MODEF", "TOPF", "RAGF", "DRILLF", "TRENDF", "MULTIF", "HTF", "VSF", "WIF", "SAYF"].forEach((n) => { T[n] = get(n); });
const block = src.slice(src.indexOf("var FORMS"), src.indexOf("var SIZES"));
const forms = [...block.matchAll(/\["(\w+)", "([^"]+)"\]/g)].map((m) => [m[1], m[2]]);
const ALOK = { figure: 1, spark: 1, table: 1, pivot: 1, text: 1, bars: 1 };
const GRID = { columns: 1, line: 1, area: 1, combo: 1, pareto: 1, waterfall: 1, mix: 1, hist: 1 };
const SC = { columns: 1, line: 1, area: 1 };
const NOCH = (f) => !!T.NODIM[f] || ["table", "pivot", "slicer", "timeline", "text"].includes(f);
const ROWSOFF = (f) => T.NODIM[f] || ["map", "pie", "ring", "treemap", "waterfall", "scatter"].includes(f);
// a feature: its name, the types it applies to, whether a tile uses it
const F = [
  ["Split into colours/columns", (f) => !T.NODIM[f] && !T.ONE[f], (i) => !!i.split],
  ["The parts stand (stacked/100%/side)", (f) => !!T.MODEF[f], (i) => !!i.mode],
  ["Largest only", (f) => !!T.TOPF[f], (i) => i.top > 0],
  ["Rank", (f) => f === "bars" || f === "table", (i) => !!i.rank],
  ["Show N at a time", (f) => !ROWSOFF(f), (i) => i.n > 0],
  ["Order by name", (f) => !T.NODIM[f], (i) => i.sort === "name"],
  ["Deeper (drill)", (f) => !!T.DRILLF[f], (i) => !!i.drill],
  ["Small charts", (f) => !!T.MULTIF[f], (i) => !!i.multi],
  ["Filter on the tile", (f) => f !== "text", (i) => !!i.slice],
  ["Filters of its own", (f) => f !== "text", (i) => i.f && Object.keys(i.f).length > 0],
  ["Calculation", (f) => f !== "text", (i) => !!i.calc],
  ["Formula / divided by", (f) => f !== "text", (i) => !!i.op || !!i.per],
  ["Figures as (K, M, currency)", (f) => f !== "text", (i) => !!i.nf],
  ["Decimals", (f) => f !== "text", (i) => i.dec !== "" && i.dec != null],
  ["Text stands", (f) => !!ALOK[f], (i) => !!i.align || !!(i.ob && i.ob.f && i.ob.f.al && i.ob.f.al !== "left")],      // a text box keeps it as its own alignment (main #316)
  ["Figures stand", (f) => !!ALOK[f] && f !== "text" && f !== "bars", (i) => !!i.nalign],
  ["Show figures as (shares)", (f) => f === "pivot", (i) => !!i.pas],
  ["Highlight", (f) => f === "pivot", (i) => !!i.cf],
  ["Figures off", (f) => !NOCH(f), (i) => i.lab === "off"],
  ["Legend above / off", (f) => !NOCH(f), (i) => !!i.leg],
  ["Gridlines", (f) => !!GRID[f], (i) => !!i.grid],
  ["Scale fitted / log", (f) => !!SC[f], (i) => !!i.sc],
  ["Target or limit", (f) => !!T.AIM[f], (i) => i.target != null],
  ["Amber / green", (f) => !!T.RAGF[f], (i) => i.amber != null || i.green != null],
  ["Trend", (f) => !!T.TRENDF[f], (i) => !!i.trend],
  ["Set against the budget", (f) => !!T.VSF[f], (i) => i.vs === "budget"],
  ["What if", (f) => !!T.WIF[f], (i) => !!i.what],
  ["In words", (f) => !!T.SAYF[f], (i) => !!i.say],
  ["3D", (f) => !!T.SOLID[f], (i) => i.look === "3d"],
  ["Height", (f) => !!T.HTF[f], (i) => !!i.tall || !!i.hpx],
  ["Note on the tile", () => true, (i) => !!i.memo],
];
const d = JSON.parse(fs.readFileSync(path.join(ROOT, "sample", "brenvo", "showcase", "workspace-backup.json"), "utf8"));
const items = [];
for (const a of Object.values(d.arrangements || {})) for (const v of a.views || []) for (const it of v.items || []) if (it.form) items.push(Object.assign({}, it, { _page: a.page }));
const byForm = {}; items.forEach((i) => { (byForm[i.form] = byForm[i.form] || []).push(i); });
// the pairs the chart window refused when tried by clicks (howto-all.js, kept in not-offered.json): said apart from those not shown yet
let NO = []; try { NO = JSON.parse(fs.readFileSync(path.join(ROOT, "sample", "brenvo", "not-offered.json"), "utf8")); } catch (e) {}
const refused = (f, name) => NO.find((x) => x.form === f && x.feature === name && !x.nominal);
const nominal = (f, name) => NO.find((x) => x.form === f && x.feature === name && x.nominal);
let pairs = 0, shown = 0, nooff = 0, nom = 0; const rows = [];
for (const [f, label] of forms) {
  const ts = byForm[f] || [], app = F.filter((x) => x[1](f));
  const kept = app.filter((x) => ts.some((t) => x[2](t))).map((x) => x[0]), miss = app.filter((x) => !ts.some((t) => x[2](t))).map((x) => x[0]);
  // taken but not drawn: kept on a tile, or tried on a tile and then kept off it so its note says only what shows (howto-caps.js NOMINAL)
  const have = kept.filter((x) => !nominal(f, x)), drawnNot = kept.filter((x) => nominal(f, x)).concat(miss.filter((x) => nominal(f, x) && !refused(f, x)));
  const no = miss.filter((x) => refused(f, x)), left = miss.filter((x) => !refused(f, x) && !nominal(f, x));
  pairs += app.length; shown += have.length; nooff += no.length; nom += drawnNot.length;
  rows.push("| " + label + " | " + ts.length + " | " + have.length + " of " + app.length + " | " + (have.join(", ") || "-") + " | " + (drawnNot.join(", ") || "-") + " | " + (no.join(", ") || "-") + " | " + (left.join(", ") || "-") + " |");
}
const md = ["# Chart types and their features: what the Brenvo tiles show", "",
  "Read from the latest app's code (`templates/views/lib/widgets/model.js`: the per-type tables behind the tile's window) and matched against the " + items.length + " tile settings in `showcase/workspace-backup.json` (every saved view of every dashboard), after the click-only rebuild on the latest app. Made by `build/feature-matrix.js`.",
  "", "A feature counts for a type when the app's tables (and this script's reading of them) say the type has it. Features every tile has (measure, title, width) are left out. **" + shown + " of " + pairs + " type-and-feature pairs are shown; " + nom + " the window took but the chart does not draw (seen on the How to's tiles); " + nooff + " the chart window refused when they were tried by clicks on a How to tile; " + (pairs - shown - nooff - nom) + " are not shown yet.** Each one of the last three kinds, with the setting, the window's words and the tile, is in `not-offered.json`.", "",
  "| Chart type | Tiles | Shown | Shown on a Brenvo tile | Taken, nothing drawn | The window refused it (tried by clicks) | Not shown yet |", "|---|---|---|---|---|---|---|"].concat(rows).concat(["",
  "Notes: a few features depend on the data as well as the type (months as, small charts need a second grouping); the count takes the type alone. What the window would not take when a tile was made by hand is listed in the click-only report, not counted here.", ""]);
fs.writeFileSync(path.join(ROOT, "sample", "brenvo", "feature-matrix.md"), md.join("\n"));
console.log("tiles", items.length, "pairs", pairs, "shown", shown, "nothing drawn", nom, "refused", nooff, "left", pairs - shown - nooff - nom);
