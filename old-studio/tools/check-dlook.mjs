// A dashboard's look from the design theme it wears (plan step U8): node tools/check-dlook.mjs
// The rules of templates/views/lib/widgets/dlook.js (PORTAL.dlook) are pure: no page, no screen, no store. Read here beside the canvas's
// own rules of a slide's look (PORTAL.canvas: `palette`, `tokens`, `hex`), with nothing of a browser, they must keep the theme a dashboard
// wears as one clean value (none: the house theme), give the values its tiles are drawn with from the theme as slides wear it (its brand and
// shades, its two typefaces over the house's, what it changes of its tiles), nothing for the house theme, and the default colour a tile's
// card offers ("Theme colour", else the app colour).
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { load } from "./check-canvas.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
load();
const SRC = fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "widgets", "dlook.js"), "utf8");
new Function("PORTAL", SRC)(globalThis.PORTAL);
const D = globalThis.PORTAL.dlook, C = globalThis.PORTAL.canvas, TH = globalThis.PORTAL.theme, J = JSON.stringify;
const code = SRC.replace(/^\s*\/\/.*$/gm, "");
check(!/\b(document|window|localStorage|querySelector|addEventListener|getComputedStyle)\b/.test(code), "the part names no page, no screen and no store: values only");
check(/C\(\)\.palette\(/.test(code) && /C\(\)\.tokens\(/.test(code) && !/#[0-9A-Fa-f]{6}/.test(code), "a dashboard's colours are the canvas's one rule of a slide's (palette, tokens): no colour of its own");

// what is kept
check(D.clean("") === "" && D.clean(null) === "" && D.clean(7) === "" && D.clean("house") === "", "no theme, or one that is no key, is the house theme");
check(D.clean("std") === "std" && D.clean(" tab12cd34 ") === "tab12cd34", "Standard and a design theme's id are kept, trimmed");
check(D.clean("t<script>") === "" && D.clean("T1") === "" && D.clean("t" + "a".repeat(41)) === "", "anything else is refused");
check(D.step("", "tab1") && D.step("tab1", "") && !D.step("tab1", " tab1") && !D.step("", "nope"), "a choice that changes nothing is no step of Undo");

// the house theme: nothing
const H = D.of(null, { fonts: TH.fonts, th: TH });
check(J(H) === J({ worn: false }) && J(D.vars(H)) === "[]", "the house theme gives nothing: the tiles stay as the app draws them");
check(J(D.of({ colours: {} })) === J({ worn: false }) && J(D.of({ colours: { brand: "nope" } })) === J({ worn: false }), "a theme with no brand colour is the house theme");
check(J(D.def(H, { hex: "#06AEFE", words: "App colour" })) === J({ hex: "#06AEFE", words: "App colour" }) && D.def(H) === null, "with the house theme the default is the app colour");

// a theme worn
const wear = { colours: { brand: "#a1b2c3", strong: "#102030", deep: "#203040" }, look: { fonts: { heading: "Brand Sans", body: TH.fonts.reading.family }, tiles: { r: 4, border: 0, shadow: 1, gap: 99 } } };
const L = D.of(wear, { fonts: TH.fonts, th: TH }), P = C.palette(wear.colours, TH);
check(L.worn && J(L.palette) === J(P) && J(L.series) === J([P.brand, P.strong, P.deep]) && L.figure === P.strong, "its charts take the theme's brand and shades, its figures the strong shade: the slide's own palette", J(L.series));
check(L.title === "#102030", "its titles the theme's titles' colour (the strong shade where it names none)");
check(L.fonts.title.indexOf('"Brand Sans"') === 0 && L.fonts.title.indexOf(TH.fonts.title.family) > 0, "the theme's heading typeface first, the house's after it", L.fonts.title);
check(L.fonts.read === '"' + TH.fonts.reading.family + '", ' + TH.fonts.reading.fallback, "a typeface the house already has stands as the house gives it", L.fonts.read);
check(J(L.tile) === J({ r: 4, border: 0, shadow: 1 }), "of its tiles, what the theme changes: corner, line and shadow, nothing else", J(L.tile));
check(J(D.of({ colours: wear.colours }, { fonts: TH.fonts }).tile) === "{}", "a theme that changes nothing of its tiles leaves them as they are");
check(J(D.def(L, { hex: "#06AEFE", words: "App colour" })) === J({ hex: "#A1B2C3", words: "Theme colour" }), "the default colour of a tile's card is the theme's brand, \"Theme colour\"");
const V = Object.fromEntries(D.vars(L));
check(V["--brand"] === "#A1B2C3" && V["--brand-strong"] === "#102030" && V["--brand-deep"] === "#203040" && V["--brand-rgb"] === "161,178,195", "its holder takes the brand and its shades as the stylesheets' own tokens", J(V));
// since step TH-B (observation 464, "Mend the rule") the canvas's tokens hold the words on a fill of the brand (`--on-acc`) and the brand as
// the dark face shows it (`--brand-lit`): a holder takes them with the brand, so a dashboard that wears a pale or a very dark theme reads
check(J(Object.keys(V).filter((k) => k.indexOf("--brand") === 0 || k === "--on-acc").sort()) === J(C.tokens(wear.colours).split(";").map((d) => d.split(":")[0]).sort()) && V["--on-acc"] === "#FFFFFF" && /^#[0-9A-F]{6}$/.test(V["--brand-lit"]), "the same tokens a slide's canvas takes, no more");
check(V["--font-title"] === L.fonts.title && V["--font-read"] === L.fonts.read && V["--font"] === L.fonts.read && V["--wg-tr"] === "4px", "and the two typefaces and the tiles' corner");
check(Object.keys(V).every((k) => /^--(brand|on-acc$|font|wg-tr)/.test(k)), "nothing of the app's frame: only the tiles' own names");
// readable on every Brand colour (observation 464, "Mend the rule"): the canvas's one rule, which the app's tokens and a holder ask
{
  const acc = C.hex(TH.accent), dark = C.hex(TH.faces.dark.panel2), shade = (b) => { const v = parseInt(b.slice(1), 16); return "#" + [v >> 16 & 255, v >> 8 & 255, v & 255].map((x) => ("0" + Math.round(x * 0.2).toString(16)).slice(-2)).join("").toUpperCase(); };
  check(C.onAcc(acc, shade(acc)) === "#FFFFFF" && C.lit(acc) === acc, "the house's own accent keeps its white words and is itself in the dark face", [C.onAcc(acc, shade(acc)), C.lit(acc)].join());
  check(["#FFE066", "#FFD400", "#FFFFFF"].every((b) => C.onAcc(b, shade(b)) === shade(b) && C.contrast(shade(b), b) >= 4.5 && C.lit(b) === b), "on a pale brand the words are the brand's dark shade, which reads; a pale brand is itself in the dark face");
  check(["#101820", "#0B2A5B", "#000000", "#7A1FA2"].every((b) => C.onAcc(b, shade(b)) === "#FFFFFF" && C.lit(b) !== b && C.contrast(C.lit(b), dark) >= 4.5 && C.contrast("#FFFFFF", C.lit(b)) >= 2), "a brand too dark for the dark face is lightened until it stands 4.5 to 1 on the dark face's lighter panel, and white words still read on it", ["#101820", "#0B2A5B"].map((b) => C.lit(b)).join());
  check(/;--on-acc:#[0-9A-F]{6};--brand-lit:#[0-9A-F]{6};--brand-lit-rgb:\d+,\d+,\d+;--brand-strong-lit:#[0-9A-F]{6}$/.test(C.tokens({ brand: "#101820" })) && C.onAcc("", "") === "#FFFFFF" && C.lit("") === "", "the tokens carry them; no colour, nothing worked out");
  // a shade of the brand in the dark face: itself while the brand needs no lightening there (the house's own strong shade to the letter), else the lightened brand
  check(C.litShade(acc, "#123456") === "#123456" && C.litShade("#FFE066", "#8F7D39") === "#8F7D39" && C.litShade("#101820", "#101820") === C.lit("#101820") && C.litShade("#7A1FA2", "#5B1778") === C.lit("#7A1FA2") && C.litShade("", "") === ""
    && new RegExp(";--brand-strong-lit:" + C.lit("#101820") + "$").test(C.tokens({ brand: "#101820" })) && /;--brand-strong-lit:#123456$/.test(C.tokens({ brand: acc, strong: "#123456" })),
    "a brand already bright keeps its strong shade in the dark face, to the letter; a brand shown lightened gives its strong marks that colour", [C.litShade(acc, "#123456"), C.litShade("#101820", "#101820")].join());
}
const nasty = D.of({ colours: wear.colours, look: { fonts: { heading: 'X"; } body{color:red' } } }, { fonts: TH.fonts });
check(!/[;{}]/.test(nasty.fonts.title), "a typeface's name cannot write a rule", nasty.fonts.title);

// a design theme's sections Dashboards and Data (observation 430, step DT3): each follows the theme's Basics or sets its own
const SL = { colours: { brand: "#A1B2C3", strong: "#102030", ink: "#102030", deep: "#203040", title: "#102030", titleOnDark: "#DDEEFF" }, look: { fonts: { heading: "Brand Sans" }, tiles: { r: 4, border: 0, gap: 99 }, sizes: { title: 30 } } };
const shades = (c) => Object.assign({ strong: "#000001", ink: "#000002", deep: "#000003", title: "#000001", titleOnDark: "#FFFFFE" }, c);
check(D.dash(null) === null && D.dash({ colours: { brand: "red" } }) === null && J(D.dash({ colours: { brand: "#a1b2c3", strong: "#000000", nope: "#111111" }, heading: "A;B", body: "Serif One", r: 50, border: 1, shadow: 2, more: 1 })) === J({ colours: { brand: "#A1B2C3", strong: "#000000" }, heading: "", body: "Serif One", r: 32, border: 1 }),
  "the Dashboards section's own values are cleaned: its colours, two fonts' names, its tiles' corner, line and shadow, nothing else");
check(D.data(null) === null && D.data("x") === null && J(D.data({})) === J({ head: "", fig: "", lines: 1 }) && J(D.data({ head: "theme", fig: "#a1b2c3", lines: 0, more: 1 })) === J({ head: "theme", fig: "#A1B2C3", lines: 0 }) && J(D.data({ head: "red", fig: "Theme", lines: "0" })) === J({ head: "", fig: "", lines: 1 }),
  "the Data section's own values are cleaned: a header's tint and a figures' colour (none, the theme's, or a colour) and whether lines stand between rows");
check(J(D.data({ head: "theme", fig: "theme", tot: "#a1b2c3", bar: "#0a0b0c", heading: "Serif One", body: "Own Sans" })) === J({ head: "theme", fig: "theme", lines: 1, tot: "#A1B2C3", bar: "#0A0B0C", heading: "Serif One", body: "Own Sans" }) && J(D.data({ head: "", fig: "", tot: "theme", bar: "red", heading: "A;B", body: "" })) === J({ head: "", fig: "", lines: 1 }),
  "and since step TH-A the Total's colour, the bars' colour and its two fonts' names, each kept only where it is set");
check(D.wear(null, {}) === null && D.wear({ look: {} }, {}) === null, "a theme with no colours gives nothing");
const w0 = D.wear(SL, null, { shades });
check(J(w0) === J({ colours: SL.colours, look: { fonts: SL.look.fonts, tiles: SL.look.tiles } }) && !("data" in D.of(w0, { fonts: TH.fonts, th: TH })), "the built-in look and a theme a file carries hold no sections: a dashboard wears what its slides wear, its tables as the house has them");
const w1 = D.wear(SL, {}, { shades });
const FN = { heading: "Brand Sans", body: "" };
check(J(w1.colours) === J(SL.colours) && J(w1.look) === J({ fonts: FN, tiles: {} }) && J(w1.data) === J({ head: "#A1B2C3", fig: "theme", tot: "theme", bar: "#A1B2C3", bar2: C.lit("#A1B2C3"), ink: ["#102030", C.lit("#A1B2C3")], fonts: FN, lines: 1 }) && C.lit("#A1B2C3") === "#A1B2C3",      // on the dark face the brand as that face shows it (step TH-B, observation 464): a bright one is itself
  "following, a theme with no colour of its own gives a dashboard the build's colours as they are, its two fonts, and none of the slides' tiles; its tables a header and bars in the brand, figures and the Total in the theme's colour, lines between rows", J(w1));
// observation 463: a colour, a corner, a line or a shadow set by hand on the slides never reaches a dashboard or its tables
const hand = { colours: { brand: "#A1B2C3", strong: "#AA0001", ink: "#0000FF", deep: "#111111", title: "#AA0002" } }, SLH = { colours: Object.assign({}, SL.colours, hand.colours), look: { fonts: SL.look.fonts, tiles: { r: 30, border: 0, shadow: 0 } } };
const wh = D.wear(SLH, hand, { shades }), wp = D.wear({ colours: shades({ brand: "#A1B2C3" }), look: { fonts: SL.look.fonts } }, { colours: { brand: "#A1B2C3" } }, { shades });
check(J(wh) === J(wp) && wh.colours.ink === "#000002" && J(wh.data.ink) === J(["#000002", "#A1B2C3"]) && !/0000FF|AA000/.test(J(wh)) && J(wh.look.tiles) === "{}",
  "the slides' colours set by hand (Small coloured text, Titles and figures, Dark ground) and their tiles' corner, lines and shadow reach neither a dashboard nor a table that follows: the shades are the build's, from Basics' Brand colour", J(wh));
const w2 = D.wear(SL, { basics: { brand: "#0a0b0c", heading: "Basic Serif", body: "", lg: 1 } }, { shades });
check(w2.colours.brand === "#0A0B0C" && w2.colours.strong === "#000001" && J(w2.look.fonts) === J({ heading: "Basic Serif", body: "" }) && J(w2.look.tiles) === "{}" && w2.data.head === "#0A0B0C" && w2.data.bar === "#0A0B0C" && w2.data.fonts.heading === "Basic Serif",
  "following, once the slides set their own, a dashboard and its tables wear Basics: its brand with the shades that follow it, its two fonts", J(w2));
const own = { colours: { brand: "#445566", title: "#010203" }, heading: "", body: "Own Sans", r: 0, shadow: 0 };
const w3 = D.wear(SL, { basics: { brand: "#0a0b0c" }, dash: own, data: { head: "", fig: "#778899", lines: 0 } }, { shades });
check(w3.colours.brand === "#445566" && w3.colours.title === "#010203" && w3.colours.strong === "#000001" && J(w3.look) === J({ fonts: { heading: "", body: "Own Sans" }, tiles: { r: 0, shadow: 0 } }) && J(w3.data) === J({ head: "", fig: "#778899", tot: "#778899", bar: "#0A0B0C", bar2: C.lit("#0A0B0C"), ink: ["#000002", C.lit("#0A0B0C")], fonts: { heading: "", body: "" }, lines: 0 }) && C.lit("#0A0B0C") !== "#0A0B0C",      // a very dark brand is lightened on the dark face, as ink and as the bars that follow Basics
  "setting its own, a dashboard wears the section's values alone: its colours, its fonts, its tiles; its tables the Data section's", J(w3));
check(J(D.wear(SL, { data: { head: "theme", fig: "theme", lines: 1 } }, { shades }).data) === J(w1.data), "a Data section that sets its own and names the theme's colours shows what following shows");
const L3 = D.of(w3, { fonts: TH.fonts, th: TH }), V3 = Object.fromEntries(D.vars(L3)), V1 = Object.fromEntries(D.vars(D.of(w1, { fonts: TH.fonts, th: TH })));
check(J(L3.tile) === J({ r: 0, shadow: 0 }) && V3["--brand"] === "#445566" && V3["--brand-title"] === "#010203" && V3["--wg-tr"] === "0px" && L3.fonts.read.indexOf('"Own Sans"') === 0 && L3.fonts.title === D.of({ colours: SL.colours }, { fonts: TH.fonts }).fonts.title, "and its holder takes them as any worn theme's: the same tokens, typefaces and tile");
check(V1["--dt-head"] === "color-mix(in srgb,#A1B2C3 14%,var(--panel))" && V1["--dt-fig"] === "var(--dt-ink)" && V1["--dt-tot"] === "var(--dt-ink)" && V1["--dt-bar"] === "#A1B2C3" && /^"Brand Sans"/.test(V1["--dt-title"]) && !("--dt-line" in V1) && !("--dt-head" in V3) && V3["--dt-fig"] === "#778899" && V3["--dt-line"] === "transparent",
  "a table's header tint, its figures' colour and its row lines are three values of the holder, each only where it is given", J([V1["--dt-head"], V3["--dt-fig"]]));
const w4 = D.wear(SL, { dash: own }, { shades }), w5 = D.wear(SL, { basics: { brand: "#0a0b0c" }, dash: own }, { shades });
const V4 = Object.fromEntries(D.vars(D.of(w4, { fonts: TH.fonts, th: TH })));
check(J(w4.data) === J(w1.data) && J(w5.data) === J({ head: "#0A0B0C", fig: "theme", tot: "theme", bar: "#0A0B0C", bar2: C.lit("#0A0B0C"), ink: ["#000002", C.lit("#0A0B0C")], fonts: { heading: "", body: "" }, lines: 1 }) && w4.colours.brand === "#445566"
  && V4["--dt-head"] === V1["--dt-head"] && V4["--dt-fig"] === "var(--dt-ink)" && V4["--dt-ink-l"] === "#102030" && V4["--dt-ink-d"] === "#A1B2C3" && V4["--brand"] === "#445566",
  "a Data section that follows takes Basics' colours, also while the Dashboards section sets its own: its header Basics' brand, its figures and its Total Basics' small-text shade (the brand on the dark face), its bars and its fonts Basics', never the charts' own colour or fonts", J([w4.data, w5.data, V4["--dt-fig"]]));
// observation 472: the Total, the bars and the fonts are the Data section's, else Basics', whatever the Dashboards section sets
const wt = (data, dash) => D.wear(SL, Object.assign({ data }, dash ? { dash } : {}), { shades }).data, dv = { head: "theme", fig: "#778899", lines: 1 }, plain0 = { head: "", fig: "", lines: 1 };
check(wt(dv).tot === "#778899" && wt(Object.assign({ tot: "#112233" }, dv)).tot === "#112233" && wt(plain0).tot === "theme" && wt(Object.assign({ tot: "#112233" }, plain0)).tot === "#112233", "the Total takes the figure colour until it has its own; with the figures as the text it stands in Basics' colour, as the house draws a Total", J([wt(dv), wt(plain0)]));
check(J(wt(dv, own)) === J(wt(dv)) && J(wt(null, own)) === J(wt(null)) && wt(Object.assign({ bar: "#445500", heading: "Serif One", body: "Own Sans" }, dv), own).bar === "#445500" && J(wt(Object.assign({ heading: "Serif One" }, dv), own).fonts) === J({ heading: "Serif One", body: "" }), "whatever the Dashboards section sets, a table and a list are the same: their bars and fonts the Data section's own, else Basics'");
check(Object.keys(V1).concat(Object.keys(V3), Object.keys(V4)).every((k) => /^--(brand|on-acc$|font|wg-tr|dt-(head|fig|line|ink-l|ink-d|tot|bar|bar-d|title|read)$)/.test(k)), "still nothing of the app's frame: only the tiles' and the tables' own names");
{ // the bars of a ranked list on the dark face (step TH-B, observation 464): Basics' brand as that face shows it; a colour chosen in Data as chosen
  const wo = D.wear(SL, { data: { head: "theme", fig: "theme", lines: 1, bar: "#0a0b0c" } }, { shades }), Vo = Object.fromEntries(D.vars(D.of(wo, { fonts: TH.fonts, th: TH })));
  check(wo.data.bar === "#0A0B0C" && wo.data.bar2 === "" && !("--dt-bar-d" in Vo) && Vo["--dt-bar"] === "#0A0B0C" && V1["--dt-bar-d"] === C.lit("#A1B2C3") && V1["--dt-ink-d"] === C.lit("#A1B2C3"),
    "the bars that follow Basics and a table's ink take the brand as the dark face shows it; a bar colour chosen in Data is that colour on both faces", J([wo.data, V1["--dt-bar-d"]]));
}
const V0 = Object.fromEntries(D.vars(D.of({ colours: SL.colours, look: { fonts: SL.look.fonts } }, { fonts: TH.fonts, th: TH }))), plain = Object.fromEntries(D.vars(D.of(D.wear(SL, { data: { head: "", fig: "", lines: 1 } }, { shades }), { fonts: TH.fonts, th: TH })));
check(J(Object.fromEntries(Object.entries(plain).filter(([k]) => !/^--dt/.test(k)))) === J(V0) && !["--dt-head", "--dt-fig", "--dt-line"].some((k) => k in plain) && plain["--dt-bar"] === V0["--brand"] && plain["--dt-title"] === V0["--font-title"] && plain["--dt-read"] === V0["--font-read"] && plain["--dt-ink-l"] === V0["--brand-ink"] && plain["--dt-ink-d"] === V0["--brand"],
  "a Data section set to the plain table gives no tint, no figures' colour and no line, and its bars, Total and fonts are the very ones the dashboard follows: a dashboard that wore the theme before looks as it did", J(plain));
check(!/[;{}<]/.test(J(D.vars(D.of(D.wear(SL, { data: { head: "#12345;}", fig: "red;}" } }, { shades }), { fonts: TH.fonts, th: TH })).filter((d) => /^--dt/.test(d[0])))), "a colour that is no colour cannot write a rule");

console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
