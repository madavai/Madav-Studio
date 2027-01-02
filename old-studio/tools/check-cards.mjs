// One panel and one formatting model (plan step U3): node tools/check-cards.mjs
// The rules of templates/views/lib/widgets/cards.js (PORTAL.cards) are pure: no page, no screen. Read here as the one part they are, with
// nothing of a browser beside them, they must say which cards a chosen thing's panel shows and in which order (a dashboard's tile of each
// kind, a slide's thing as its panel has shown it), read a tile's look into the panel's values and write it back unchanged (what the
// format ribbon kept reads the same), say what Copy the look takes and gives, and list everything on a dashboard.
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "widgets", "cards.js"), "utf8");
const P = {}; new Function("PORTAL", SRC)(P);
const K = P.cards, J = JSON.stringify;
check(!/\b(document|window|localStorage|querySelector|addEventListener)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the part names no page, no screen and no store: values only");

// a tile's kind, from its description
const kinds = [[{ type: "kpi", form: "columns" }, "chart"], [{ type: "kpi", form: "ring" }, "chart"], [{ type: "kpi", form: "figure" }, "figure"], [{ type: "kpi", form: "spark" }, "figure"], [{ type: "kpi", form: "table" }, "table"], [{ type: "kpi", form: "pivot" }, "table"],
  [{ type: "kpi", form: "text", kind: "text" }, "text"], [{ type: "kpi", form: "text", kind: "para" }, "text"], [{ type: "kpi", form: "text", kind: "table" }, "owntable"],
  [{ type: "kpi", form: "text", kind: "pic" }, "picture"], [{ type: "kpi", form: "text", kind: "chart" }, "place"], [{ id: "cb-trend" }, "std"], [{ type: "far", from: "projects" }, "chart"]];      // a chart another source draws is a chart (step AF-D, audit finding F2)
check(kinds.every((x) => K.kind(x[0]) === x[1]) && K.kind(null) === "", "a tile's kind: a chart, a big figure, a table, a text, a table of one's own, a picture, a place, a standard KPI, another page's", J(kinds.filter((x) => K.kind(x[0]) !== x[1])));

// THE ONE TABLE (plan step OL1): one row a kind, read by a slide and a dashboard alike; what differs is only what the core engine allows
// and what one kind of page holds. `ALL`: everything allowed (the table itself); `CORE`: the core engine as it stands today
const ALL = () => true, D = { mode: "dash", allowed: ALL }, S = { mode: "slide", own: true, allowed: ALL }, TH = { mode: "theme", own: true, allowed: ALL };
const NOW = { steps: ["slide", "dash"], shwin: ["slide", "dash"], notes: ["slide", "dash"], figin: ["slide", "dash"], tn: ["slide", "dash"], tplay: ["slide", "dash"], depth: ["slide"], matter: ["slide"], lvs: ["slide", "dash"], look: ["slide"], words: ["slide"], when: ["slide"], motion: ["slide"], spot: ["slide"] }, CORE = (row, where) => (NOW[row] || []).indexOf(where) >= 0;      // a stand-in: the six capabilities switched off on dashboards (Settings > Admin Control); since plan step OL-3 they are built there
const DN = { mode: "dash", allowed: CORE }, SN = { mode: "slide", own: true, allowed: CORE };
const less = (l, out) => l.filter((x) => out.indexOf(x) < 0);
check(/var KINDS = \{/.test(SRC) && !/\bvar (TILE|THING|STRIP)\b/.test(SRC) && (SRC.match(/\bvar [A-Z]+ = \{\s*(\/\/[^\n]*\n\s*)*chart:/g) || []).length === 2, "one table of cards, keyed by kind: no table of a dashboard's and none of a slide's");
check(J(K.of("chart", S)) === J(["stepsin", "lookin", "chart", "options", "notes", "tn", "tplay", "mtr", "shwin", "typo", "fill", "border", "fx", "depth", "matl", "size", "words", "leads", "click", "motion", "arrange"]), "a chart: Steps, Look in hand, its chart and its options, Typography, Fill, Border, Effects, Size, In words, Leads to (step PC1), When … then, Motion, Arrange", J(K.of("chart", S)));
check(J(K.of("chart", D)) === J(less(K.of("chart", S), ["leads", "arrange"])), "the same row on a dashboard: only Arrange (a grid has no order) and Leads to (a slide's own thing, step PC1) are a canvas's", J(K.of("chart", D)));
check(J(K.of("chart", DN)) === J(["stepsin", "chart", "options", "notes", "tn", "tplay", "mtr", "shwin", "typo", "fill", "border", "fx", "size"]) && J(K.of("chart", SN)) === J(K.of("chart", S)) && J(less(K.of("chart", D), K.of("chart", DN))) === J(["lookin", "depth", "matl", "words", "click", "motion"]), "switched off on dashboards, a dashboard's chart shows no Look in hand, In words, When … then or Motion; switched on (plan step OL-3) it shows them where a slide's chart does: the table did not change", J(K.of("chart", D)));
check(J(K.of("figure", D)) === J(K.of("chart", D)) && J(K.of("pivot", D)) === J(K.of("chart", D)) && J(K.of("figure", S)) === J(K.of("chart", S)), "a big figure and a table of figures: the same cards as a chart, on both");
check(J(K.of("block", DN)) === J(["stepsin", "blk", "blko-what", "blko-by", "blko-filt", "blks", "blkc", "blkl", "blkm", "blkf", "blkp", "blkn", "shwin", "typo", "fill", "border", "fx", "size"]) && J(less(K.of("block", SN), ["lookin", "depth", "matl", "words", "leads", "click", "motion", "arrange"])) === J(K.of("block", DN)), "a living block: the Block cards, then Typography, Fill, Border, Effects, Size on both; its capabilities with a switch where they are on", J(K.of("block", DN)));
check(J(K.of("lchart", DN)) === J(["stepsin", "lchart", "fill", "border", "fx", "size"]) && J(less(K.of("lchart", SN), ["lookin", "depth", "matl", "words", "leads", "click", "motion", "arrange"])) === J(K.of("lchart", DN)), "a linked chart: its card, then its box, on both");
check(K.kinds().indexOf("words") < 0 && K.kinds().indexOf("picture") < 0 && K.kinds().indexOf("link") < 0, "one row for a text and one for a picture (plan step OL2): no row `words`, `picture` or `link` of a tile's own", K.kinds().join(" "));
check(J(K.of("text", DN)) === J(["stepsin", "figs", "lvs", "styles", "typo", "para", "lists", "tbox", "letters", "size", "box", "fx"]) && J(K.of("text", Object.assign({}, DN, { own: true }))) === J(["stepsin", "figs", "lvs", "styles", "typo", "para", "lists", "leads", "tbox", "letters", "size", "box", "fx"]) && J(K.of("pic", DN)) === J(["stepsin", "pic", "shwin", "size", "look", "fx", "adv"]),
  "a dashboard's text and picture read the canvas's own row: Live figures (plan step Y1), Styles, Typography, Paragraph, Lists, Leads to, Text box, Letters, Size, Box, Effects; Picture, Size, Appearance, Effects, Advanced", J([K.of("text", DN), K.of("pic", DN)]));
check(J(K.of("owntable", DN)) === J(["stepsin", "table", "typo", "fill", "border", "fx", "size"]), "a tile holding the one table keeps its own cards beside the table's: its title, its box", J(K.of("owntable", DN)));
check(J(K.of("std", DN)) === J(["stepsin", "chart", "typo", "fill", "border", "fx", "size"]) && J(K.of("far", DN)) === "[]" && J(K.of(K.kind({ type: "far", from: "projects" }), DN)) === J(K.of("chart", DN)) && J(K.of("nothing", D)) === "[]", "a page's own tile: no options of its own; a chart another source draws has every card of a chart (step AF-D: no row \"far\"); an unknown kind: no card");
check(["chart", "figure", "pivot", "owntable", "place", "std", "block", "lchart"].every((k) => J(K.of(k, DN).slice(-4)) === J(["fill", "border", "fx", "size"]) && K.of(k, DN)[0] === "stepsin"), "every tile that is no text and no picture begins with Steps and ends with Fill, Border, Effects, Size and position, in that order");
check(J(K.of("strip", SN)) === J(["steps", "stepc", "steplk", "looks", "stfont", "out", "spot", "stepp", "stepfx", "within", "flow", "size", "arrange"]) && J(K.of("strip", DN)) === J(["steps", "stepc", "stfont", "out", "stepp", "stepfx", "within", "flow"]), "the strip of steps: one row; a dashboard's has no looks, no spotlight step yet (OL-3), and no size or order of its own", J(K.of("strip", DN)));
// a canvas's thing
const mid = (l) => less(l, ["stepsin", "lookin", "words", "click", "motion"]);
check(J(mid(K.of("text", S))) === J(["figs", "lvs", "styles", "typo", "para", "lists", "leads", "tbox", "letters", "size", "box", "fx", "depth", "matl", "arrange"]) && J(mid(K.of("text", TH))) === J(["figs", "lvs", "styles", "typo", "para", "lists", "tbox", "letters", "size", "box", "fx", "depth", "matl", "arrange"]), "a slide's text: its cards as since round step R13 (Leads to on a slide's own text only; Live figures first, where the core table allows it: plan step Y1)", J(K.of("text", S)));
check(J(K.of("text", S).slice(-4)) === J(["words", "click", "motion", "arrange"]) && J(K.of("text", S).slice(0, 2)) === J(["stepsin", "lookin"]), "Steps and Look in hand first; In words, When … then and Motion just before Arrange");
check(J(mid(K.of("shape", S))) === J(["dials", "shlook", "shfig", "look", "border", "lstyle", "text", "typo", "styles", "letters", "fx", "depth", "matl", "adv", "leads", "arrange", "size"]) && J(mid(K.of("line", S))) === J(["line", "lstyle", "size", "fx", "leads", "arrange"]), "a slide's shape and its line", J(K.of("shape", S)));
check(J(mid(K.of("pic", S))) === J(["pic", "shwin", "size", "look", "fx", "depth", "matl", "adv", "leads", "arrange"]) && J(mid(K.of("picplace", S))) === J(["pic", "size", "arrange"]) && J(mid(K.of("icon", S))) === J(["icon", "size", "leads", "arrange"]), "a picture, a place for one, an icon");
check(J(mid(K.of("head", S))) === J(["typo", "para", "size", "box", "fx", "depth", "matl"]) && J(mid(K.of("num", S))) === J(["typo", "size"]) && J(mid(K.of("num", TH))) === J(["num", "typo", "size"]), "a title or a subtitle; a page number (how it counts is the theme's)");
check(J(mid(K.of("logo", { mode: "slide", own: false, allowed: ALL }))) === J(["logo", "size"]) && J(mid(K.of("logo", S))) === J(["logo", "size", "arrange"]) && J(mid(K.of("logo", { mode: "theme", allowed: ALL }))) === J(["logo", "size", "arrange"]), "a logo box: ordered unless it is a part of the theme on a slide");
check(J(mid(K.of("box", S))) === J(["box", "size"]) && J(mid(K.of("main", TH))) === J(["box", "typo", "size"]) && J(mid(K.of("html", S))) === J(["html", "shwin", "size", "arrange"]) && J(mid(K.of("live", S))) === J(["live", "size", "arrange"]) && J(mid(K.of("page", S))) === J(["page", "size", "arrange"]), "a place for content, the main area, a live object, a live piece, a page's content");
check(J(mid(K.of("table", S))) === J(["tlook", "tnumber", "tcst", "tvalue", "tstyle", "tlines", "tcells", "ttidy", "tfc", "table", "fx", "size", "leads", "arrange"]) && J(mid(K.of("ctl", S))) === J(["ctl", "size", "arrange"]) && J(mid(K.of("many", S))) === J(["many", "shwin", "arrange", "size"]), "a table (since step TE4a the cards of every table of cells, Look to Cells, Tidy and Formula, then the one card Table of what only a table on a page has; a tile's table in hand too), a controller, several things");
check(K.of("fshape", S)[1] === "anim" && K.of("fileart", S).join() === "lookin,anim,size,arrange" && K.of("filewords", S).indexOf("motion") < 0, "a thing of a file's own slide: its file's animations first, no Motion");
check(K.kinds().every((k) => K.of(k, S).every((id) => typeof id === "string" && id.indexOf("@") < 0) && new Set(K.of(k, S)).size === K.of(k, S).length), "every row: plain ids, none twice");
check(Object.keys(K.CARD).every((id) => K.kinds().some((k) => K.of(k, S).concat(K.of(k, D)).indexOf(id) >= 0)) && J(Object.keys(K.CARD).sort()) === J(["cam", "click", "depth", "figs", "lookin", "looks", "lvs", "matl", "motion", "notes", "shwin", "spot", "steplk", "stepsin", "stepvw", "tfc", "tn", "tplay", "words"]), "a card that is a capability with a switch names its row of the core engine's table (the card that builds a formula since step FC1; the weather's card left the code with step CL7)");
check(K.of("chart", D) !== K.of("chart", D) && (() => { const a = K.of("shape", S); a.length = 0; return K.of("shape", S).length === 22; })(), "each call gives a new list: a change to one does not reach the rule");
// the core engine's real table: what it allows today is what the pane shows
{
  const W = {}; new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "core-switchboard.js"), "utf8"))(W, W); new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "core.js"), "utf8"))(W, W); const P2 = W.PORTAL; P2.company = {}; new Function("PORTAL", SRC)(P2);
  const tab = P2.core.take(JSON.parse(fs.readFileSync(path.join(ROOT, "..", "packages", "ground-switchboard", "src", "register-table.json"), "utf8")).core);
  const rowsOk = Object.values(P2.cards.CARD).every((r) => !!P2.core.row(r));
  check(rowsOk && tab.rows.length > 10, "every card's row stands in the core engine's table (templates/register.json, core)");
  const real = (row, where) => P2.core.allowed(row, where);
  check(J(P2.cards.of("chart", { mode: "dash" })) === J(K.of("chart", { mode: "dash", allowed: real })) && J(P2.cards.of("chart", { mode: "slide", own: true })) === J(K.of("chart", S)) && ["click", "motion"].every((c) => P2.cards.of("chart", { mode: "dash" }).indexOf(c) > 0), "asked with the core engine there, the table answers what it allows: a dashboard's chart (When … then and Motion since plan step OL-3) and a slide's", J(P2.cards.of("chart", { mode: "dash" })));
  P2.company.admin = { steps: ["dashboards"], motion: ["slides"] };
  check(P2.cards.of("chart", { mode: "dash" }).indexOf("stepsin") < 0 && P2.cards.of("chart", { mode: "slide", own: true }).indexOf("stepsin") >= 0 && P2.cards.of("chart", { mode: "slide", own: true }).indexOf("motion") < 0, "a switch turned off in Admin Control takes its card out there and not on the other surface");
}

// a tile's look: made safe, read, written back. Since plan step OL2 a tile's look is the canvas's own: one cleaner (PORTAL.canvas.fmt),
// one reader and one writer (lookRead, lookWrite), one rule of colour names; PORTAL.cards keeps none of them
check(!K.clean && !K.read && !K.write && !K.COLOURS && !K.col && !/function (clean|read|write)\(/.test(SRC), "the cards' rules keep no cleaner, reader or writer of a look and no colour names of their own (plan step OL2: the canvas's)");
const CV = (() => { const g = globalThis; g.window = g.window || g; g.PORTAL = g.PORTAL || {}; g.PORTAL.theme = g.PORTAL.theme || JSON.parse(fs.readFileSync(path.join(ROOT, "themes", "house.json"), "utf8")); new Function(fs.readFileSync(path.join(ROOT, "templates", "canvas-model-rounding.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-table-rules.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-app-alone.js"), "utf8") + execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", "canvas.js"], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 }))(); return g.PORTAL.canvas; })();
const LK = { clean: CV.fmt, read: CV.lookRead, write: CV.lookWrite };
check(["title", "tx", "tx2", "s2", "s3", "warn", "bad", "brand", "strong", "ink", "deep", "dark", "grey", "white", "panel"].every((c) => (CV.fmt({ c: c, fill: c, acc: c }) || {}).c === c && CV.fmt({ fill: c }).fill === c) && CV.fmt({ c: "red" }) === null
  && ["title", "tx", "tx2", "s2", "s3", "warn", "bad", "brand", "strong", "ink", "deep", "dark", "grey", "white", "panel"].every((c) => /^#[0-9A-F]{6}$/.test(CV.ink(c, CV.palette({ brand: "#06AEFE" })))),
  "one rule of colour names: a page's own names and the canvas's are all colours of a look, and every one of them is a colour of the palette");
const srt = (o) => J(Object.keys(o || {}).sort().map((k) => [k, o[k]]));
check(srt(LK.clean({ font: "Poppins", pt: 200, b: 1, i: 2, c: "brand", hl: "#aabbcc", fill: "nope", al: "center", an: "x", lw: -3, ind: 2.4, junk: 1 })) === srt({ font: "Poppins", pt: 96, lw: 0, ind: 2, b: 1, c: "brand", hl: "#AABBCC", al: "center" }) && LK.clean({}) === null && LK.clean("x") === null, "a look made safe: known names, figures within their limits, a colour one of the theme's or a #RRGGBB", J(LK.clean({ font: "Poppins", pt: 200, b: 1, i: 2, c: "brand", hl: "#aabbcc", fill: "nope", al: "center", an: "x", lw: -3, ind: 2.4, junk: 1 })));
const BASE = { pt: 12, b: 0, i: 0, u: 0, s: 0, al: "left", an: "t", sh: 1, lh: 1.25, ls: 0, sb: 0, sa: 0 };
const R0 = LK.read(null, BASE);
check(R0.pt === 12 && R0.b === false && R0.sh === true && R0.al === "left" && R0.fill === "" && R0.c === "" && R0.font === "", "a tile nothing was set on reads as it shows by itself: its size, no bold, its shadow, no colour of its own", J(R0));
const RIB = { font: "Poppins", pt: 18, b: 1, u: 1, c: "strong", al: "center", fill: "#102030", fill2: "s2", fa: 40, ln: "brand", lw: 2, ld: "dash", pad: 0.25, r: 12, sh: 0 };
const R1 = LK.read(RIB, BASE);
check(R1.font === "Poppins" && R1.pt === 18 && R1.b === true && R1.i === false && R1.u === true && R1.c === "strong" && R1.al === "center" && R1.fill === "#102030" && R1.fill2 === "s2" && R1.fa === 40 && R1.ln === "brand" && R1.lw === 2 && R1.ld === "dash" && R1.pad === 0.25 && R1.r === 12 && R1.sh === false, "a tile formatted with the ribbon reads the same in the panel: every value it kept", J(R1));
let back = RIB; Object.keys(R1).forEach((k) => { back = LK.write(back, k, R1[k], BASE) || {}; });
check(srt(LK.clean(back)) === srt(LK.clean(RIB)), "round trip: every value read, written back, leaves what the ribbon kept unchanged", J(back));
let none = null; Object.keys(R0).forEach((k) => { none = LK.write(none, k, R0[k], BASE); });
check(none === null, "round trip of a tile nothing was set on: nothing is written", J(none));
check(J(LK.write({ b: 0 }, "b", false, BASE)) === J({ b: 0 }) && J(LK.write(null, "b", true, BASE)) === J({ b: 1 }) && J(LK.write({ b: 1 }, "b", false, BASE)) === J({ b: 0 }), "a switch is kept as the ribbon keeps it (1 or 0); one set before stays set");
check(LK.write({ fill: "brand" }, "fill", "") === null && LK.write({ fill: "brand" }, "fill", undefined) === null && J(LK.write({ fill: "brand", r: 4 }, "fill", null)) === J({ r: 4 }), "nothing (undefined, null, empty) gives the value back to the tile");
check(J(LK.write(null, "pt", 500)) === J({ pt: 96 }) && LK.write(null, "c", "red") === null && J(LK.write(null, "fill", "#abcdef")) === J({ fill: "#ABCDEF" }), "what is written is made safe: a size within its limits, a colour that is one");
check(J(LK.write(null, "al", "left")) === J({ al: "left" }) && LK.write(null, "al", "left", BASE) === null, "the ribbon writes a value as it is given; the panel does not write what the tile shows by itself");
const L0 = { b: 1 }; LK.write(L0, "i", 1); check(J(L0) === J({ b: 1 }), "what comes in is not changed");

// a chart tile's own colours (plan steps OL1 and OL1b): values of the look, made safe; what a downloaded file may set from them
check(srt(LK.clean({ acc: "brand", oth: "#aabbcc", oa: 500 })) === srt({ acc: "brand", oth: "#AABBCC", oa: 95 }) && LK.clean({ acc: "<script>", oth: "javascript:1", oa: "x" }) === null && LK.clean({ acc: "url(x)", fill: "brand" }).acc === undefined,
  "a chart's own colour and the others' are colours of the look and nothing else: what is no colour is dropped, the transparency stays within its limits");
{
  const VSRC = fs.readFileSync(path.join(ROOT, "templates", "viewer.js"), "utf8"), m = /var TONE_OK = (\/.+\/);\n/.exec(VSRC), RE = m ? new RegExp(m[1].slice(1, -1)) : null;
  const good = ["#06AEFE", "var(--brand)", "rgba(6,174,254,0.45)", "color-mix(in srgb, var(--brand) 45%, transparent)", "color-mix(in srgb, #06AEFE 45%, transparent)"];
  const bad = ["red", "url(x)", "var(--brand);background:url(x)", "expression(1)", "#06AEFE;--x:1", "var(--BRAND)", "color-mix(in srgb, var(--brand) 45%, url(x))", "", "rgba(1,2,3,4)"];
  check(!!RE && good.every((v) => RE.test(v)) && bad.every((v) => !RE.test(v)), "a downloaded file sets a tile's two colours only from a value of one fixed pattern (a hexadecimal colour, a colour of the page's own, either at a strength): nothing else is ever written into a style", m ? "" : "no pattern");
  check(/if \(p\.tone && typeof p\.tone === "object"\)/.test(VSRC) && /TONE_OK\.test\(v\)\) node\.style\.setProperty\(t\[1\], v\)/.test(VSRC) && /var TONE_OK/.test(VSRC) && /own && TONE_OK\.test\(String\(own\)\)/.test(VSRC) && !/\bTONE = /.test(VSRC), "a tile's own two colours and its members' own colours are set only where the pattern lets them, and no other table of tones stands in the viewer");
}

// Copy the look
const B = K.brush("text", { b: 1, c: "brand", list: "b", lh: 1.4, fill: "#112233" });
check(B.k === "text" && J(B.f) === J({ b: 1, c: "brand", list: "b", lh: 1.4, fill: "#112233" }) && K.brush("chart", null).f === null && K.brush("chart", {}).f === null, "Copy the look takes the whole look of a thing (its box and its words' look); a thing with none gives none");
check(J(K.give(B, "text")) === J(B.f) && J(K.give(B, "chart")) === J(B.f) && J(K.give(B, "shape")) === J(B.f), "a text, a shape and a tile take it all");
check(J(K.give(B, "title")) === J({ b: 1, c: "brand", lh: 1.4, fill: "#112233" }) && J(K.give(B, "pic")) === J({ b: 1, c: "brand", fill: "#112233" }) && J(K.give(B, "icon")) === J(K.give(B, "pic")), "a title keeps no list; a picture and an icon no paragraph");
check(K.give(K.brush("chart", null), "chart") === null && K.give(null, "chart") === null, "a look of nothing given: the thing is as it shows by itself again");
const g1 = K.give(B, "text"); g1.b = 0; check(B.f.b === 1, "the look in hand is not changed by giving it");

// everything on a dashboard
const ARR = { items: [{ id: "a", type: "kpi", form: "columns", title: "Costs" }, { id: "b", type: "kpi", form: "text", kind: "para", tab: "Notes", hide: 1 }, { id: "c" }, { id: "d", type: "far", tab: "People", name: "Heads" }, { id: "e", type: "kpi", form: "figure", tab: "Notes" }], tabs: ["People", "Notes", "Empty"] };
const L = K.list(ARR, { now: "Notes", name: (it) => it.title || it.name || "Tile " + it.id });
check(L.map((r) => r.id + ":" + r.tab).join(" ") === "a: c: d:People b:Notes e:Notes", "everything on a dashboard: Main first, then each tab in the tabs' order, the tiles in theirs", J(L));
check(L.map((r) => r.kind).join(" ") === "chart std chart text figure" && L[0].name === "Costs" && L[2].name === "Heads" && L[1].name === "Tile c", "each row with its kind and its name");
check(L.filter((r) => r.hidden).map((r) => r.id).join() === "b" && L.filter((r) => r.on).map((r) => r.id).join() === "b,e", "a hidden tile says so; the tiles of the tab shown say so");
check(K.list({ items: [{ id: "x", type: "kpi", form: "bars" }] }, {}).map((r) => r.id + r.tab + r.on).join() === "xtrue" && K.list(null).length === 0 && K.list({ items: [null, {}] }).length === 0, "a dashboard with no tab is its Main; nothing in, nothing out");
check(K.list({ items: [{ id: "x", tab: "Gone" }], tabs: [] }, { now: "" })[0].tab === "Gone", "a tab a tile names, not in the kept order, still shows after the others");
// a page with nothing chosen (observations 469 to 471): one row for a theme's cover, main and closing page, one order; the card
// Background second on a theme's page and on the band, one id (`bg`) on the four places; a presentation's own cover or closing
// (read as a slide) holds none of the theme's shared cards
check(J(K.of("tpage", TH)) === J(["follow", "bg", "pwords", "colours", "faces", "sizes", "areas", "foot", "tiles", "anim", "move", "end", "theme"]) && J(K.of("tpage", { mode: "slide", allowed: ALL })) === J(["bg", "pwords", "areas", "anim", "move", "end"])
  && J(K.of("slide", S)) === J(["slname", "sltheme", "bg", "slide", "looks", "where"]) && J(K.of("hero", TH)) === J(["hfollow", "bg", "hfaces", "hsize"]) && !/hground|endlook|"ground"/.test(SRC),
  "a page with nothing chosen asks the one table: Basics, Background, Words, Colours, Fonts, Text sizes, Areas and shapes, Tiles, Animation, Page file, Theme on a theme's three pages; a presentation's own cover or closing without the theme's shared cards; a slide of one's own and the band hold the same card Background", J([K.of("tpage", TH), K.of("slide", S), K.of("hero", TH)]));
console.log(bad ? bad + " check(s) failed" : "all passed");
process.exit(bad ? 1 : 0);
