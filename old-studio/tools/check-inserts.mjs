// What a document's insert bar holds and the chart a column makes (plan step U2): node tools/check-inserts.mjs
// The rules of templates/views/lib/widgets/inserts.js (PORTAL.inserts) are pure: no page, no screen. Read here as the one part they are,
// with nothing of a browser beside them, they must give each kind of document its chips in order (a dashboard: Text, Table, Chart,
// Steps, Ask Madav with "Soon"), Text's seeds, and for each column of a data set the chart it makes by the fixed rules of a dashboard
// built from a file.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "widgets", "inserts.js"), "utf8");
// since plan step OL0 the rail's chips and their order are the core engine's one table (templates/register.json, `core`; templates/core.js)
const W = {}; new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "core-switchboard.js"), "utf8"))(W, W); new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "core.js"), "utf8"))(W, W);
const P = W.PORTAL; P.core.take(JSON.parse(fs.readFileSync(path.join(ROOT, "..", "packages", "ground-switchboard", "src", "register-table.json"), "utf8")).core); new Function("PORTAL", SRC)(P);
const I = P.inserts, J = JSON.stringify, ks = (l) => l.map((c) => c.k + (c.soon ? "~" : "")).join(" ");
check(!/\b(document|window|localStorage|querySelector|addEventListener)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the part names no page, no screen and no store: values only");

// the bar of each kind of document
check(ks(I.bar("dash")) === "text shape table chart blk steps ctl pic icon hand ask~", "a dashboard's bar: Text, Shape (plan step OL-3: a tile in the grid), Table, Chart, Blocks (plan step LD1), Steps (live since plan step U6), Controller (plan step CT1: a tile in the grid), Picture (plan step OL2: the one picture), Icon (plan step OL-3), then Ask Madav (soon): the slide's places in the slide's order", ks(I.bar("dash")));
check(!I.bar("dash").some((c) => /^(logo|figure|link)$/.test(c.k)), "a dashboard's bar holds no Logo (the owner's observation 321: slides only), nor a Figure or a Link chip of its own");
check(ks(I.bar("slide")) === "text shape table chart blk steps ctl pic icon logo hand ask~", "a slide's bar: Text, Shape, Table, Chart, Blocks (plan step L4), Steps, Controller (plan step L1), Picture, Icon, Logo, Ask Madav", ks(I.bar("slide")));
check(J(I.bar("slide").filter((c) => c.k === "blk")[0].kinds.slice(0, 12)) === J(["race", "flow", "count", "wipe", "line", "map", "wheel", "funnel", "tree", "icons", "rings", "thermo"]) && J(I.bar("slide").filter((c) => c.k === "blk")[0].kinds.slice(12)) === J(["bridge", "duel", "slope", "bell", "tug", "cross", "scale", "pyr", "bubble", "orbit", "podium", "board", "runners", "ticker", "lrace", "reorder", "waffle", "split", "cloud", "tiles", "burst", "coins", "mosaic", "seats", "stack", "stream", "road", "beat", "spiral", "cdown", "stairs", "sand", "cone", "web", "spotlit", "lights", "corners", "moons", "sent", "hit", "record", "few", "smalls", "lamps", "stars", "rate", "onein", "watch", "stock", "gap", "h2h", "band", "ice", "balloon", "photo", "medal", "slice", "puzzle", "brick", "crowd", "nest", "tring", "cal", "clock", "beads", "ridge", "arcs", "ties", "settle", "overlap", "unroll", "globe", "mfill", "swell", "film", "since", "cohort", "lever", "zoom", "morph", "story", "ticks", "queue", "burn", "cards", "relay", "bench", "spend", "drain", "even", "snow", "pace", "bucket", "basket", "reviews", "toscale", "many", "height", "petals", "weather", "sunq", "zoomtl", "vitals", "signal", "layers", "rebal", "rose", "bartab", "shapef", "tally", "abacus", "skyline", "climb", "levels", "badges", "streak", "laps", "domino", "pins", "swarm", "punch", "glow"])  && I.bar("slide").filter((c) => c.k === "blk")[0].word === "Blocks" && ["theme", "end"].every((k) => !I.bar(k).some((c) => c.k === "blk")), "the Blocks chip says its hundred and thirty-four living blocks (L4's six, L5's six, L7's eight, L8's eight, L9's nine, L10's eight, L11's five, L12's seven, L21's four, L14's thirteen, L13's nine, L15's six, L16's five, L17's thirteen, L18's nine, L19's four and L20's fourteen) and stands on a slide's bar: never a theme's page, a cover or a closing (plan step L4)");
check(J(I.bar("dash").filter((c) => c.k === "blk")[0].kinds) === J(I.bar("slide").filter((c) => c.k === "blk")[0].kinds) && I.bar("dash").filter((c) => c.k === "blk")[0].word === "Blocks" && I.bar("dash").findIndex((c) => c.k === "blk") === I.bar("dash").findIndex((c) => c.k === "chart") + 1,
  "the same Blocks chip, with the same twelve, stands on a dashboard's bar beside Chart (plan step LD1; the owner's observation 161)");
check(I.bar("slide").filter((c) => c.k === "ctl")[0].kinds === undefined && ["theme", "end"].every((k) => !I.bar(k).some((c) => c.k === "ctl")) && I.bar("dash").filter((c) => c.k === "ctl")[0].kinds === undefined, "the Controller chip holds no menu of kinds (plan step SG1, observation 214: the Controllers window replaces it) and stands on a slide's and a dashboard's bar (plan steps L1 and CT1): never a theme's page, a cover or a closing");
check(ks(I.bar("end")) === "text shape pic icon logo hand ask~", "a cover or a closing holds no table, chart or step strip", ks(I.bar("end")));
check(ks(I.bar("theme")) === ks(I.bar("slide").filter((c) => c.k !== "ctl" && c.k !== "blk")) && ks(I.bar("nothing")) === ks(I.bar("slide")), "a theme's pages show every chip but the Controller and Blocks, a slide's alone (plan steps L1 and L4); an unknown kind reads as a slide");
check(I.bar("dash").map((c) => c.word).join(",") === "Text,Shape,Table,Chart,Blocks,Steps,Controller,Picture,Icon,Hand,Ask Madav", "each chip's word");
const seeds = (k) => I.bar(k)[0].seeds.map((s) => s.k).join(" ");
check(seeds("slide") === "text heading list steps statement figure link" && seeds("theme") === "text heading list steps statement figure" && seeds("end") === seeds("theme"), "Text's seeds on a slide as today (a link on a slide only)", seeds("slide"));
check(seeds("dash") === seeds("slide") && seeds("dash") === "text heading list steps statement figure link" && I.bar("dash")[0].seeds.map((s) => s.part).join(" ") === seeds("dash"), "a dashboard's Text: the one text's seeds, the same as a slide's (plan step OL2), each named by itself", seeds("dash"));
check(J(I.bar("dash")[3].folds) === J(["figure"]) && I.bar("dash")[0].folds === undefined, "a dashboard's Chart holds the Figure (Big figure is one of its forms); its Text folds nothing: a link is a seed of the one text");
check(I.bar("dash") !== I.bar("dash") && (() => { const a = I.bar("dash"); a[0].seeds.length = 0; return I.bar("dash")[0].seeds.length === 7; })(), "each call gives a new value: a change to one does not reach the rule");

// one column, the chart it makes
const O = { m0: "amount", m0label: "Amount", months: 10 };
const C = (c, o) => I.column(c, o || O);
check(J(C({ k: "hours", label: "Hours", kind: "m" })) === J({ form: "spark", m: "hours", chg: 1, dims: [], size: "w4", title: "Hours" }), "a figure with months: its trend and the change on the month before");
check(C({ k: "hours", label: "Hours", kind: "m" }, { m0: "amount", months: 1 }).form === "figure" && C({ k: "rate", label: "Rate", kind: "m", ratio: true }).form === "figure", "a figure of one month, or a ratio: the figure alone");
check(J(C({ k: "month", kind: "month" })) === J({ form: "columns", m: "amount", dims: ["month"], size: "w8", title: "Amount by month" }) && C({ k: "month", kind: "month" }, { m0: "amount", m0label: "Amount", months: 30 }).form === "area", "the months: the main figure by month as columns, as an area past two years");
check(J(C({ k: "type", label: "Employee type", kind: "dim", n: 3 })) === J({ form: "ring", m: "amount", dims: ["type"], size: "w4", title: "Amount by employee type" }) && C({ k: "coe", label: "CoE", kind: "dim", n: 6 }).title === "Amount by CoE", "a grouping of six values or fewer: a ring (a name with capitals of its own keeps them)");
check(J(C({ k: "country", label: "country", kind: "dim", n: 40 })) === J({ form: "bars", m: "amount", dims: ["country"], top: 10, size: "w6", title: "Amount by country" }) && C({ k: "x", label: "X", kind: "dim" }).form === "bars", "a grouping of more: bars of the largest ten; values not known: bars");
check(C({ k: "", kind: "m" }) === null && C({ k: "x", kind: "dim", n: 3 }, {}) === null && C({ k: "x", kind: "other" }) === null && C(null) === null, "no chart: a column with no key, a grouping with no main figure, a column of no known kind");
const cs = I.columns([{ k: "month", kind: "month" }, { k: "amount", label: "Amount", kind: "m" }, { k: "type", label: "Type", kind: "dim", n: 2 }, null, { kind: "dim" }], O);
check(cs.map((c) => c.k + ":" + (c.d ? c.d.form : "-")).join(" ") === "month:columns amount:spark type:ring", "every column in its order, each with its chart", J(cs));
check(I.low("Employee type") === "employee type" && I.low("CoE") === "CoE" && I.low("Cost centre") === "cost centre" && I.low("the IT budget") === "the IT budget", "a name inside a sentence: lower case unless it carries capitals of its own");
console.log(bad ? bad + " check(s) failed" : "all passed");
process.exit(bad ? 1 : 0);
