/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: AV, bendOf, BENDS, BEVELS, boxStyle, CELLS, colour, dash, DASHES, dashHas, dashKind, ENDS, ENTER_D, ENTER_LAP, ENTER_S, ENTER_SIDED,
  ENTER_SIDES, enterCan, enterClean, ENTERS, F_COL, F_ONE, FACES, FITS, fixed, fmt, FONT, font, FOOT, FORMS, FX_PRESETS, fxOne, G, gradOf, HEAD_Z,
  headSize, HEX, IC_NAME, ID, int, isObj, joinOf, joins, KINDS, LIGHTS, LIMITS, line, LINES, lookRead, lookWrite, lstops, marksOf, MATERIALS, MO_K,
  MOVE, n, num, on, ON_DO, ON_GO, ON_K, ON_REL, ON_TAB, OUTS, PAGE, PAGE_INKS, paras, PART_FAINT, PART_K, PART_N, PATTERNS, patternTile, PLACES,
  PRESETS, r2, rnd, ROLES, ROW_FAINT, runs, shadowAt, SITE_MAX, SIZES, SLIDE, SP, SPECIAL, SPOT_FS, SRC, STAMP, STEP, STEP_FOLLOW, STEP_NT, STEP_PACE,
  STEP_PT, STEP_S, STEP_TMS, stepView, stops, stopsOf, texture, TEXTURES, THEME, TILE, TILES, TO, TOKENS, TRAIL, WARPS, WAYN, WAYS, WEAR, webOf,
  whole, WORD_PT, words
*/
// The canvas (PORTAL.canvas): one model for what stands on a design theme's three canvases (its cover, its main template, its
// closing slide) and, later, on a slide of one's own (the owner, 9 December 2026, observation 6, items bb and cc: "a theme
// holds three canvases: the cover, one main template, the closing"; "we will reuse the same concept in creating a new slide").
// The build plan is docs/plan-editor.md; the contract of every field is docs/canvas-contract.md.
//
// What is kept is values, never code: objects placed in inches, each of a known kind with a format of known names. Whatever is
// read back (what this browser kept, what the shared store sends, a file) goes through `clean` first: an unknown field or kind
// is dropped, a value out of range is brought into it, an object that cannot be read is left out; never an error on screen.
//
//   clean(doc, "theme")  -> { v: 2, look?, cover?, main?, closing? }        a theme's canvases (null when doc is no object)
//   clean(doc, "slide")  -> { v: 1, slides: { "<id>": { objs, own?, bg?, pic?, of? } } }  what stands on the slides of one's own (`pic`:
//                           a ground picture of its own, step S12c; `of`: the
//                           stamp of the record a slide made before the canvas was carried from, step S10a); a record kept under
//                           "page-<route>" before step CL8 is read as it is ({ objs, own?, bg?, pic?, theme?, tk? }) and opened nowhere
//   obj(o, where)        -> one object ("cover" | "main" | "closing" | "slide"), a new id when its own cannot be read; null
//   fmt(f)               -> a format (text, paragraph, box, effects), null when it holds nothing
//   paras(list, cap, to) -> paragraphs with roles and runs, at most `cap` characters in all
//   table(o)             -> a table's own fields (rows of cells, merged cells, header row, banded rows, column widths, row heights, fit,
//                           padding); tcols(q) -> its columns' widths in inches as they are drawn; tcover(q) -> for each cell, the cell that
//                           shows there (itself, or the merged cell it lies under); figure(text) -> whether a cell's words are a figure
//   TSTYLES, tlook(q, P, ground) -> a table's look (step S13b): the gallery of table styles, each a description in the theme's
//                           colours (never a drawing of its own), and the one rule that says what every cell and every line of a
//                           table shows: what its style and its switches give where the cell itself sets nothing. The renderer, the
//                           presentation writer (templates/deckfile.js) and the editing screen read it
//   tnum(text), tfmt(n, nf, o), tsay(q, o) -> a table's figures (step S13c): a figure read from a cell's words; a figure written as a
//                           cell says (`nf`: its thousands apart, the company's currency, a per cent, its decimals); and what every
//                           cell of a table says (its words, a figure written by its format, a total worked out in the total row).
//                           tlook also reads a column's colour by value (`cv`: a colour scale as the cells' ground, data bars);
//                           tfit(tableNode) shrinks a table's words to fit (`fit`), once it is laid out
//   geom(k, w, h, o)     -> a shape's outline as [[path, filled, edged]]; preset(kind, w, h, adjusts): the presentation format's own forms
//   fixed(x, nd), n(v)   -> numbers as Python writes them (the template reader in templates/brand.js reads them from here)
//   SHAPES, HEADS, NUMS, IC: the gallery of shapes, the arrowheads, the limits and the buttons' drawings, shared by the editing
//                           screen and its panel and the format ribbon (templates/ribbon.js: NUMS and IC); the icons are the one
//                           icon picker's (templates/icons.js, PORTAL.icons: step S11c), which draws an icon object here
//   house(), std(), scratch() -> the house's own Cover, Main and Closing (themes/house.json "slides", PORTAL.theme.slides);
//                           Standard; what a slide from scratch wears
//   look(theme), palette(colours), ink(token, palette) -> a theme's look over the house's; a token as a colour
//   resolve(theme, slide)  -> what a slide of one's own shows;  frameOf(theme) -> the frame a page wears as a slide (present.js's F)
//   unfilled(q)            -> a layout's place (`ph`: a text with no words yet, a picture with no file yet, a chart with no figures yet) that holds nothing yet
//   canvas(theme, which)   -> one of a theme's canvases (the house's where the theme has none)
//   draw(root, list, o)    -> the objects drawn in place (the renderer);  mini(view, width, o) -> the same, small, drawn once in view
//                             (`o.fluid`: as wide as what holds it). `o.chart(q, node)` gives a live chart (`o.page` is the
//                             page's number): the renderer holds no page
//   groundPic(node, ground, files, px, P) -> a canvas's ground picture (the theme's, or one of its pictures), or its gradient
//                           (`ground.pic.g`, observation 471; `P` the palette that says its colours), under what it draws
//   gradOf(g), groundCss(g, P) -> a ground's gradient cleaned ({ k?: "rad", a?, s: stops }); and as a stylesheet writes it
//   says(obj, o)           -> what an object's words say (its role's words, its own, or the app's): the renderer's rule, which the
//                             presentation writer (templates/deckfile.js, `objects`) reads too, so the slide and the file agree
//   lum, contrast, legible -> the contrast rule (present.js reads it here)
//   tiles(theme)           -> the slides' tiles as the house theme has them (the nine values a theme may change)
//   carry.theme(values, o) -> a theme kept before the canvas (its slide plan) as its canvases, by the rules that drew it;
//   carry.base(data)       -> a slide template a theme kept before plan step D2, as the plain values carry.theme starts from
//   carry.slide(record, o) -> a slide of one's own made before the canvas (its tiles as the KPI engine kept them) as objects, by
//                             `flow` or each where it stood on a free canvas; its other tabs and saved views handed back (step S10a)
//   flow(items, theme, o)  -> tiles of twelve columns laid out in rows in the theme's Main (plan 3.10); stamp(value) -> a short stamp
//   fresh(objs)            -> things copied together, as a paste copies them: each a new id, what names another of them (a line's
//                             joined end, what a click acts on) naming its copy, its groups numbered anew (step S15; decision 622)
//   snap(desc)             -> where a box that is moved or sized goes and what to draw: lines where edges and middles meet, arrows
//                             in equal gaps, the boxes of one size. One rule on plain boxes, which knows nothing of what they are: the
//                             editing screen asks it, and any other place that lays boxes out by hand can (step S6b; at the end of
//                             this file between the app's marks: a downloaded file does not carry it)
//   joins(obj), BENDS      -> whether a thing may hold a line's end (a shape that is no line, a text, a picture, an icon, a table, a
//                             place for content, a live chart: step S14), and the lines that bend (step S6c); a line keeps what its ends are joined to as
//                             `j1` and `j2` ({ id, d }: a thing of its canvas and one of its four dots) and an elbow's or a curve's
//                             way as `way`
//   join(desc)             -> lines that stay joined: the four dots of a box, the dot an end would join, where a line's ends are,
//                             a line's place from end to end and the way it bends, and the lines brought along when their boxes
//                             move. One rule on plain boxes and points, beside `snap` (step S6c; the app's alone)
//   series(desc), order(desc) -> a spreadsheet's two helps on plain words (step S13c; the app's alone): the words that carry a few
//                             on (a fill handle's copy and its series: figures by their step, months and weekdays by name, a text
//                             ending in a number), and the order a list of words is put in (figures before words, nothing last)
//
// THE STORE HAS A STRICT COPY of clean(doc, "theme") for the default theme shared with everyone (functions/api/store.js,
// `canvas`): change the two together. tools/check-store.mjs runs both on one corpus and fails on any difference.
// It runs in the page and in Node (the checks), and stands in a downloaded file (a presentation draws from it).
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};

  // ---- numbers as Python writes them ----------------------------------------------------------------------------------
  // "%.3f" and round(x, n) round the exact value of the number, a tie to the even digit; toFixed gives the exact digits
  function fixed(x, nd) {
    if (!isFinite(x)) return String(x);
    var neg = x < 0, s = Math.abs(x).toFixed(Math.min(100, nd + 60)), dot = s.indexOf("."), whole = s.slice(0, dot), frac = s.slice(dot + 1);
    var keep = frac.slice(0, nd), rest = frac.slice(nd), up;
    if (rest.charAt(0) > "5") up = true;
    else if (rest.charAt(0) < "5") up = false;
    else if (/[1-9]/.test(rest.slice(1))) up = true;
    else { var last = nd ? keep.charAt(nd - 1) : whole.charAt(whole.length - 1); up = (+last) % 2 === 1; }
    var digits = (whole + keep).split("").map(Number);
    if (up) { var i = digits.length - 1; while (i >= 0) { if (digits[i] === 9) { digits[i] = 0; i--; } else { digits[i]++; break; } } if (i < 0) digits.unshift(1); }
    var str = digits.join(""), w = str.slice(0, str.length - nd).replace(/^0+(?=\d)/, "") || "0", f = nd ? str.slice(str.length - nd) : "";
    var out = w + (nd ? "." + f : "");
    return neg && /[1-9]/.test(out) ? "-" + out : out;
  }
  function n(v) { var s = fixed(v, 3).replace(/0+$/, "").replace(/\.$/, ""); return s === "" || s === "-0" ? "0" : s; }
  function int(v) { var k = parseInt(v, 10); if (isNaN(k)) throw new Error("not a number: " + v); return k; }

  // ---- the model --------------------------------------------------------------------------------------------------------
  // Where a kind may stand ("cover", "main", "closing": a theme's canvases; "slide": a slide of one's own), its least size in
  // inches, and whether it is one of a theme's areas with a fixed id (at most one of each on a canvas)
  var THEME = ["cover", "main", "closing"], EVERY = THEME.concat(["slide"]), SPECIAL = ["cover", "closing"];
  var KINDS = {
    title: { where: THEME, least: [0.8, 0.2], fixed: 1 }, subtitle: { where: THEME, least: [0.8, 0.15], fixed: 1 },
    main: { where: ["main"], least: [1.5, 0.8], fixed: 1 }, num: { where: ["main"], least: [0.2, 0.1], fixed: 1 },
    // a logo box: on a theme's pages it names one of the theme's files by its place (`lg`); on a slide of one's own (step N13; the
    // owner's observation 83: "he can delete it, he can add a new one, and he can change the logo for a slide") it holds a file of its
    // own, kept inside the slide as a slide's picture is (`src`)
    logo: { where: EVERY, least: [0.3, 0.1] }, box: { where: ["main"], least: [0.3, 0.2] },
    shape: { where: EVERY, least: [0.05, 0.05] }, text: { where: EVERY, least: [0.05, 0.05] }, pic: { where: EVERY, least: [0.05, 0.05] },
    icon: { where: EVERY, least: [0.05, 0.05] }, table: { where: ["slide"], least: [0.5, 0.2] }, chart: { where: ["slide"], least: [1, 0.6] },
    art: { where: SPECIAL, least: [0, 0] },
    // the step strip (step S14b; observation 25): a slide's named steps in their order, one strip to a slide of one's own (never on a
    // theme's canvases); every other thing of the slide says the steps it shows in (`shows`)
    steps: { where: ["slide"], least: [1, 0.2], one: 1 },
    // an HTML design, animation or object as a live object (step N13; the owner's observation 83: "a user can upload HTML design, HTML
    // animation, or HTML object, but not an HTML entire website page"): its place, its file's text (`src`, kept inside the slide, shown
    // only ever in a locked frame: `htmlFrame`), its file's name (`nm`) and when it plays (`play`: none said always, "hover", "still").
    // Only what the fixed rule lets through (`htmlRule`) is kept. On slides alone: a theme's canvas holds none
    html: { where: ["slide"], least: [0.5, 0.3] },
    // a controller (plan step L1; the owner's observations 97 and 141): a slider, a dial, a play bar or chips that things of the slide
    // follow. Its place and its own values (its kind `ck`, its name, its range or its list, where it stands: PORTAL.motion.ctl), never
    // code. On slides of one's own alone; a thing that follows keeps its motion as `mo` (PORTAL.motion.clean)
    ctl: { where: ["slide"], least: [0.4, 0.2] },
    // a living block (plan step L4; the owner's observation 97): racing bars, a flow, a counting figure and gauge, before and after, a
    // timeline that plays, a map that breathes. Its place, where its figures come from and their description (as a live chart: `from`,
    // `kpi`), and its own options (PORTAL.blocks.own), never code. On slides of one's own alone
    blk: { where: ["slide"], least: [1, 0.6] }
  };
  // the kinds that may follow a driver (step L1): the slide's own things with a look of their own
  var MO_K = { shape: 1, text: 1, pic: 1, icon: 1, table: 1, chart: 1, blk: 1 };
  var LIMITS = { objs: 80, pobjs: 240, fobjs: 600, paras: 60, chars: 2000, charsTheme: 600, words: 600, rows: 60, cols: 12, cell: 600, long: 32767, logos: 8, pics: 8, src: 700000, memo: 400, alt: 200, name: 120, chart: 20000, slides: 120, runs: 800, steps: 9, rowsteps: 60, step: 40, nm: 60, fm: 1000 };
  // a colour: one of the theme's by its name, a #RRGGBB picked by the reader, or none (no fill, no line, no highlight)
  var TOKENS = ["brand", "strong", "ink", "deep", "dark", "grey", "white", "panel"], HEX = /^#[0-9A-Fa-f]{6}$/;
  // ONE RULE OF COLOUR NAMES (plan step OL2; the owner's observation 253, the coordinator's answer of observation 287: "one rule that
  // knows both sets of colour names; nothing kept changes colour"). A look names a colour by one of the canvas's names (TOKENS) or
  // by one of a page's own (PAGE_INKS: what a dashboard's tile has kept since plan step U3), or says it as #RRGGBB. Both sets are
  // cleaned by `colour`, read by `ink` against a palette that holds them all (`palette`), and drawn on a page by its own properties.
  var PAGE_INKS = [["brand", "Brand colour"], ["strong", "Brand colour, strong"], ["title", "The titles' colour"], ["tx", "Text"], ["tx2", "Quiet text"],
    ["s2", "Second colour"], ["s3", "Third colour"], ["warn", "Amber"], ["bad", "Red"]], NAMES = TOKENS.concat(PAGE_INKS.map(function (c) { return c[0]; }).filter(function (c) { return TOKENS.indexOf(c) < 0; }));
  // the presets a shape may be (the shapes' gallery below, in its order: the presentation format's own names), the lines among them, their heads
  var PRESETS = [], LINES = ["line", "arrow", "elbow", "curve"], ENDS = ["tri", "arrow", "stealth", "oval", "diamond"];
  // the further forms a shape may be (round step R6b): the forms `preset` draws that the gallery does not offer, so a shape read from
  // a file is a shape of the page with its own form (its adjustments `av`: up to eight whole numbers by their names, adj, adj1...)
  var FORMS = ["rtTriangle", "parallelogram", "trapezoid", "heptagon", "octagon", "decagon", "dodecagon", "upDownArrow", "notchedRightArrow", "star7", "star10", "star12", "star16", "star24", "star32",
    "cloud", "plus", "heart", "donut", "arc", "pie", "chord", "frame", "halfFrame", "snip1Rect", "snip2SameRect", "round1Rect", "teardrop",
    "chartPlus", "chartStar", "chartX", "cornerTabs", "leftRightCircularArrow", "nonIsoscelesTrapezoid", "plaqueTabs", "squareTabs"], AV = /^adj[1-8]?$/;      // the last eight: the format's forms no gallery offers, drawn from its table (plan step SH1)
  // lines that stay joined (plan step S6c; the owner's observation 24b: "its end joins one and stays joined"): each end of a line may
  // name a thing of its own canvas (`j1` its start, `j2` its end: { id, d }) and one of that thing's four dots (`d`: 0 the middle of
  // its top, 1 of its left side, 2 of its foot, 3 of its right side: a presentation program's order for a rectangle). A line that bends (an elbow,
  // a curve) keeps the way it takes (`way`): none, across then down in the middle then across; "v", down first; "hv", across then
  // down, one bend; "vh", down then across. What may hold an end: a shape that is no line, a text, a picture, an icon, a table, a
  // place for content and a live chart (plan step S14, decision 550: by the four dots of its box, as a picture); never the title, the
  // subtitle, the page number, a logo box or the main area
  // Since round step R9 an end may instead name one of the thing's own connection sites (`s`: its place in `sites(thing)`, each form's
  // own list; a join kept with `d` stays on the middle of that side of the box), a line that bends may take a way of four or five
  // parts ("h4", "h5": across first; "v4", "v5": down first), and keeps where it bends as values (`bend`: up to three lengths in
  // inches from its start, in its own frame, where its start is the corner it begins at; none: half way) and whether they were set
  // by hand (`hb`)
  var BENDS = ["elbow", "curve"], WAYS = ["v", "hv", "vh", "h4", "v4", "h5", "v5"], WAYN = { "": 1, v: 1, hv: 0, vh: 0, h4: 2, v4: 2, h5: 3, v5: 3 }, SITE_MAX = 24, JOINS = { shape: 1, text: 1, pic: 1, icon: 1, table: 1, box: 1, chart: 1 };
  function joins(q) { return isObj(q) && JOINS[q.k] === 1 && !(q.k === "shape" && LINES.indexOf(q.p) >= 0); }
  function joinOf(j) { return isObj(j) && typeof j.id === "string" && ID.test(j.id) && (j.d === 0 || j.d === 1 || j.d === 2 || j.d === 3) ? { id: j.id, d: j.d } : isObj(j) && typeof j.id === "string" && ID.test(j.id) && typeof j.s === "number" && j.s >= 0 && j.s < SITE_MAX && Math.floor(j.s) === j.s ? { id: j.id, s: j.s } : null; }
  function bendOf(b, way) { var k = WAYN[way || ""]; return Array.isArray(b) && k > 0 && b.length === k && b.every(function (v) { return typeof v === "number" && isFinite(v); }) ? b.map(function (v) { return r2(Math.max(-60, Math.min(60, v))); }) : null; }
  var ROLES = ["h", "b", "n", "v", "q", "by", "go"], CELLS = ["h", "v"], PLACES = ["title", "line2", "by", "contact"], FITS = ["fill", "fit", "stretch", "tile"];
  var FONT = /^[^"\\;:<>{}()\/\u0000-\u001f]{1,60}$/, ID = /^o[a-z0-9]{7}$/, TO = /^[\w-]{1,60}$/, SP = /^\d{1,9}$/, IC_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  var FOOT = /^(none|day|\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01]))$/;                          // a footer's date (step PS1)
  var SRC = /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+\/=]+$/, STAMP = /^[\w.:-]{1,40}$/, MOVE = /^[a-z][A-Za-z0-9]{0,23}$/, SLIDE = /^[a-z0-9]{4,12}$/, PAGE = /^page-([\w-]{1,60})$/, WEAR = /^(std|t[a-z0-9]{7})$/;
  // a step of a slide's strip (step S14b): its id, and what the things outside the chosen step do (dimmed, the default; hidden; as they are;
  // plan step ST4, the owner's observation 174, "S5 what came before and what comes after": Trail, what came before faint and what comes
  // after not there yet; Build up, what came before as it is and what comes after not there yet). A step's own seconds (`s`, the strip's
  // none said) and a note for the presenter (`nt`, STEP_NT characters) are values on the step (plan step ST4, "S6 a step's own pace and a
  // note for the presenter"); STEP_PACE: the gallery's three cards of a strip's pace (the register's kind `pace`)
  // a step points at a part (plan step ST2): what a thing keeps (`pk`) names its parts by their own words, at most PART_N a step, on the
  // kinds that hold parts (PART_K: a live chart or a chart from a table, a table's rows, a living block's members); a part lit stands as
  // itself, the rest of the same thing faint: a mark at PART_FAINT (the mock's 20 per cent), a table's row at ROW_FAINT (30)
  var PART_N = 20, PART_K = { chart: 1, table: 1, blk: 1 }, PART_FAINT = 0.2, ROW_FAINT = 0.3;
  // a spotlight step (plan step ST7): the strip's `out` "spot" says the spotlight is on; each step keeps its stop `sl` { x, y, w, h, f }
  // (its middle and size in inches, f one of SPOT_FS, none said: a circle); the dark and the glide are PORTAL.spotlight's (Y3's rule)
  var SPOT_FS = ["circle", "oval", "box"];
  // a step that changes the view (plan step Y6; the owner's observation 95, idea D: "a saved view or month per step, the charts
  // animating"): `vw` on a step, { f?: { <page>: a filter as a saved view keeps it }, v?: a saved view's id }; the filters cleaned by the
  // saved views' own rule (PORTAL.sviews.take), never a second one; a step that says nothing leaves the view as it stands
  function stepView(vw) {
    if (!isObj(vw) || !PORTAL.sviews) return undefined; var t = PORTAL.sviews.take({ f: vw.f }), o = {};
    if (Object.keys(t.f).length) o.f = t.f; if (typeof vw.v === "string" && /^[a-z0-9]{4,12}$/.test(vw.v)) o.v = vw.v;
    return o.f || o.v ? o : undefined;
  }
  var STEP = /^s[a-z0-9]{1,8}$/, OUTS = ["dim", "hide", "stay", "trail", "build", "spot"], STEP_S = [1, 60, 2.5], STEP_PT = [6, 40], STEP_NT = 400, STEP_PACE = ["secs", "note", "play"], TRAIL = 0.3;
  // how a thing comes in on its step and goes out after it (plan step ST1; the owner's observations 174 and 191): the eight ways, the
  // side a fly or a wipe starts from, how the things of one step follow each other (none said: together), a wait and a length in seconds
  var ENTERS = ["fade", "fly", "wipe", "zoom", "type", "split", "rise", "draw"], ENTER_SIDES = ["l", "r", "t", "b"], ENTER_SIDED = ["fly", "wipe"], STEP_TMS = ["after", "lap"], STEP_FOLLOW = ["together", "after", "lap"], ENTER_D = [0, 10, 0], ENTER_S = [0.2, 5, 0.6], ENTER_LAP = 0.4;
  // which kinds of thing may take which way: letters one by one is a text's, an outline drawn a shape's; every other way is anything's
  function enterCan(way, k) { return ENTERS.indexOf(way) >= 0 && (k === "tile" || (way === "type" ? k === "text" : way === "draw" ? k === "shape" || k === "line" : true)); }      // a dashboard's tile takes all eight since plan step OL-3 (observation 288: "the last two entrances"): it is revealed in the steps of its words, or round as an outline is drawn
  // a thing's `se` cleaned: { in?, from?, out?, to?, d?, s? }, or undefined where it says nothing
  function enterClean(o, k) {
    if (!isObj(o)) return undefined; var q = {};
    if (enterCan(o["in"], k)) { q["in"] = o["in"]; if (ENTER_SIDED.indexOf(q["in"]) >= 0 && ENTER_SIDES.indexOf(o.from) > 0) q.from = o.from; }
    if (enterCan(o.out, k)) { q.out = o.out; if (ENTER_SIDED.indexOf(q.out) >= 0 && ENTER_SIDES.indexOf(o.to) > 0) q.to = o.to; }
    if (!q["in"] && !q.out) return undefined;
    var d = num(o.d, ENTER_D[0], ENTER_D[1]); if (d !== undefined) { d = Math.round(d * 10) / 10; if (d) q.d = d; }
    var s = num(o.s, ENTER_S[0], ENTER_S[1]); if (s !== undefined) { s = Math.round(s * 10) / 10; if (s !== ENTER_S[2]) q.s = s; }
    return q;
  }
  // what a click on a thing of a slide does (step S14c; the owner's observation 25a): show, hide, show or hide, or light other things
  // (`do`, `things`), or go to a step of the slide's strip, another slide or a page (`go`, `to`); the kinds that may carry one
  // (plan step SH1: `go` "rel" goes along the presentation, `to` one of `ON_REL`: the next slide, the one before, the first, the last,
  // the slide last shown; an action button of the gallery is placed with the one its mark shows, `buttonGo`)
  var ON_REL = ["next", "prev", "first", "last", "back"];
  var ON_DO = ["show", "hide", "toggle", "highlight"], ON_GO = ["step", "slide", "page", "rel"], ON_TAB = "tab", ON_K = { shape: 1, text: 1, pic: 1, icon: 1, table: 1, chart: 1, blk: 1 };
  // a format: today's names (the format ribbon's, so the presentation writer and the slides read them as before) and the new ones
  // of the editing screen's panel: a weight, a case, an opacity, a gradient's kind, effects and a blend mode
  var F_NUM = { pt: [3, 96], lh: [0.7, 3], ls: [-5, 20], ind: [0, 4], sb: [0, 72], sa: [0, 72], fa: [0, 95], lw: [0, 12], pad: [0, 1], r: [0, 40], fw: [300, 700], op: [0, 100], lt: [0, 95], oa: [0, 95],
    cols: [1, 6], cgap: [0, 2], tga: [0, 359.99], tlw: [0.25, 6], hw: [0, 40], hs: [0, 99], hz: [0, 5] };      // round step R13: columns and the room between them, a gradient in the letters' angle, the letters' outline's width
  var F_ONE = { va: ["sup", "sub"], al: ["left", "center", "right", "justify"], an: ["t", "m", "b"], list: ["bullet", "number"], ld: ["solid", "dash", "dot"], fit: ["shrink", "grow", "none"],
    dir: ["h", "v90", "v270", "stk", "u45", "d45"], "case": ["title", "upper"], grad: ["lin", "rad", "rect", "path"], bl: ["multiply", "screen", "overlay", "darken", "lighten"], cap: ["rnd", "sq"], wrap: ["none", "on"],
    fk: ["pic", "tex", "pat", "bg"], cmpd: ["dbl", "thickThin", "thinThick", "tri"], jn: ["rnd", "bev", "mit"], tfk: ["grad", "none"],
    warp: ["arch", "archdn", "circle"], mat: ["glass", "paper", "neon"] };      // words on a curve (round step R6d: `curve`)
  var WARPS = F_ONE.warp;
  // a line's exact dash pattern (round step R6c; decision 771): the presentation file's own presets, each in widths of its line, dash
  // and gap by turns. A format keeps its name (`dp`) only while its kind (`ld`) still says it (a dot for the dotted one, else a dash):
  // a kind chosen anew draws that kind's plain pattern. `dash(f)` -> the pattern in force, or null. Read by whoever draws or writes a line
  var DASHES = { sysDash: [3, 1], sysDot: [1, 1], dash: [4, 3], dot: [1, 3], lgDash: [8, 3], dashDot: [4, 3, 1, 3], lgDashDot: [8, 3, 1, 3], sysDashDot: [3, 1, 1, 1], lgDashDotDot: [8, 3, 1, 3, 1, 3], sysDashDotDot: [3, 1, 1, 1, 1, 1] };
  function dashHas(k) { return typeof k === "string" && Object.prototype.hasOwnProperty.call(DASHES, k); }
  function dashKind(dp) { return /dot/i.test(dp) && !/dash/i.test(dp) ? "dot" : "dash"; }
  function dash(f) { return isObj(f) && dashHas(f.dp) && (f.ld === "dash" || f.ld === "dot") && dashKind(f.dp) === f.ld ? f.dp : null; }
  // ---- fill and line (round step R11; the owner's observations 50 and 9b): a fill's kind beside a colour and a gradient (`fk`: a
  // picture, a texture, a pattern, the slide's own ground), a gradient running from the middle as a rectangle or as the form's own
  // outline (`grad`: rect, path), a line's compound kind, its join, its transparency and a gradient of its own, and an arrowhead's
  // size at each end of a line. Plain values; one rule each, read by the renderer, the file writer and the editing screen alike
  // the file format's own patterns, each its eight rows of eight dots (a row a byte, its first dot the highest bit): drawn in the
  // fill's colour on the second colour's ground, one dot a pixel (three quarters of a point)
  var PATTERNS = { pct10: [128, 0, 8, 0, 128, 0, 8, 0], pct25: [136, 34, 136, 34, 136, 34, 136, 34], pct50: [170, 85, 170, 85, 170, 85, 170, 85], pct75: [119, 221, 119, 221, 119, 221, 119, 221],
    ltHorz: [255, 0, 0, 0, 255, 0, 0, 0], dkHorz: [255, 255, 0, 0, 255, 255, 0, 0], ltVert: [136, 136, 136, 136, 136, 136, 136, 136], dkVert: [204, 204, 204, 204, 204, 204, 204, 204],
    ltDnDiag: [136, 68, 34, 17, 136, 68, 34, 17], ltUpDiag: [17, 34, 68, 136, 17, 34, 68, 136], dkDnDiag: [204, 102, 51, 153, 204, 102, 51, 153], dkUpDiag: [51, 102, 204, 153, 51, 102, 204, 153],
    smGrid: [255, 136, 136, 136, 255, 136, 136, 136], lgGrid: [255, 128, 128, 128, 128, 128, 128, 128], diagCross: [129, 66, 36, 24, 24, 36, 66, 129], smCheck: [204, 204, 51, 51, 204, 204, 51, 51],
    lgCheck: [240, 240, 240, 240, 15, 15, 15, 15], dotGrid: [170, 0, 128, 0, 128, 0, 128, 0], horzBrick: [255, 128, 128, 128, 255, 8, 8, 8], diagBrick: [128, 64, 32, 16, 24, 36, 66, 129],
    weave: [136, 84, 34, 69, 136, 20, 34, 81], wave: [0, 24, 164, 3, 0, 24, 164, 3], zigZag: [129, 66, 36, 24, 129, 66, 36, 24], trellis: [255, 102, 255, 153, 255, 102, 255, 153],
    plaid: [170, 85, 170, 85, 240, 240, 240, 240], divot: [0, 8, 4, 8, 0, 128, 64, 128], sphere: [119, 152, 248, 248, 119, 137, 143, 143], shingle: [3, 132, 72, 48, 12, 2, 1, 1] };
  var PAT_K = Object.keys(PATTERNS);
  // a pattern as a drawing: { w, h (its tile, in points), svg: the tile's marks } in the two colours given (#RRGGBB)
  function patternTile(name, fg, bg) {
    var rows = PATTERNS[name] || PATTERNS.pct25, d = "", u = 0.75;
    rows.forEach(function (b, y) { for (var x = 0; x < 8; x++) if (b & (128 >> x)) d += "M" + n(x * u) + " " + n(y * u) + "h" + u + "v" + u + "h-" + u + "z"; });
    return { w: 8 * u, h: 8 * u, svg: '<rect width="' + 8 * u + '" height="' + 8 * u + '" fill="' + (bg || "#FFFFFF") + '"/><path d="' + d + '" fill="' + (fg || "#1F2933") + '"/>' };
  }
  // textures of the app's own, made by fixed rules (the same name and colour always give the same picture, a tile of 96 by 96 pixels):
  // each a grain of its kind laid over the fill's colour (`fill`; none: a warm grey). `texture(name, hex)` -> { url (a PNG address), bytes, w, h }
  var TEXTURES = ["paper", "canvas", "linen", "sand", "granite", "wood", "cork", "mesh"], TEX_N = 96, TEX_MEM = {};
  function rnd(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function grain(name, x, y, R, V) {                                  // how light a dot of the texture is, -1 (darker) to 1 (lighter)
    var N = TEX_N, s = Math.sin, PI2 = Math.PI * 2;
    if (name === "paper") return (R() - 0.5) * 0.18 + V[(y % N) * N + x] * 0.12;
    if (name === "canvas") return ((x % 4 < 2) !== (y % 4 < 2) ? 0.12 : -0.12) + (R() - 0.5) * 0.12;
    if (name === "linen") return (s(y * PI2 / 3) * 0.08 + s(x * PI2 / 2) * 0.06) + (R() - 0.5) * 0.2;
    if (name === "sand") return (R() - 0.5) * 0.45;
    if (name === "granite") return V[(y % N) * N + x] * 0.5 + (R() < 0.06 ? -0.5 : R() < 0.04 ? 0.45 : 0);
    if (name === "wood") return s((y + 6 * s(x * PI2 / N * 2)) * PI2 / 12) * 0.22 + (R() - 0.5) * 0.1;
    if (name === "cork") return V[(y % N) * N + x] * 0.35 + (R() < 0.12 ? -0.35 : 0) + (R() - 0.5) * 0.1;
    return ((x % 6 === 0) || (y % 6 === 0) ? -0.35 : 0.05) + (R() - 0.5) * 0.06;      // mesh
  }
  function texture(name, hex) {
    name = TEXTURES.indexOf(name) >= 0 ? name : "paper"; hex = HEX.test(hex || "") ? hex.toUpperCase() : "#C9C2B6";
    var key = name + hex; if (TEX_MEM[key]) return TEX_MEM[key];
    var N = TEX_N, R = rnd(TEXTURES.indexOf(name) * 977 + 13), V = new Array(N * N), base = parseInt(hex.slice(1), 16), c = [base >> 16 & 255, base >> 8 & 255, base & 255], i, x, y;
    for (i = 0; i < N * N; i++) V[i] = 0;
    for (i = 0; i < 4; i++) { var cx = R() * N, cy = R() * N, rr = N * (0.18 + R() * 0.3), w = R() - 0.5; for (y = 0; y < N; y++) for (x = 0; x < N; x++) { var dx = Math.min(Math.abs(x - cx), N - Math.abs(x - cx)), dy = Math.min(Math.abs(y - cy), N - Math.abs(y - cy)), d = Math.sqrt(dx * dx + dy * dy) / rr; if (d < 1) V[y * N + x] += w * (1 - d * d); } }
    var raw = new Uint8Array(N * (N * 3 + 1));
    for (y = 0; y < N; y++) { raw[y * (N * 3 + 1)] = 0; for (x = 0; x < N; x++) { var g = Math.max(-1, Math.min(1, grain(name, x, y, R, V))), o = y * (N * 3 + 1) + 1 + x * 3; for (var k = 0; k < 3; k++) raw[o + k] = Math.max(0, Math.min(255, Math.round(g >= 0 ? c[k] + (255 - c[k]) * g : c[k] * (1 + g)))); } }
    var bytes = png(N, N, raw);
    return (TEX_MEM[key] = { url: "data:image/png;base64," + b64(bytes), bytes: bytes, w: N, h: N });
  }
  // a PNG of rows already filtered (each row's first byte 0), its data stored without compression: written the same everywhere
  var CRC = null;
  function crc(b, from, to) { if (!CRC) { CRC = []; for (var nn = 0; nn < 256; nn++) { var c = nn; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC[nn] = c >>> 0; } } var v = 0xFFFFFFFF; for (var i = from; i < to; i++) v = CRC[(v ^ b[i]) & 255] ^ (v >>> 8); return (v ^ 0xFFFFFFFF) >>> 0; }
  function png(w, h, raw) {
    var blocks = Math.ceil(raw.length / 65535) || 1, zl = 2 + raw.length + blocks * 5 + 4, out = new Uint8Array(8 + 25 + 12 + zl + 12), at = 0, i;
    var put = function (v) { out[at++] = v; }, u32 = function (v) { put(v >>> 24 & 255); put(v >>> 16 & 255); put(v >>> 8 & 255); put(v & 255); };
    var chunk = function (type, len, body) { u32(len); var s = at; for (i = 0; i < 4; i++) put(type.charCodeAt(i)); body(); u32(crc(out, s, at)); };
    [137, 80, 78, 71, 13, 10, 26, 10].forEach(put);
    chunk("IHDR", 13, function () { u32(w); u32(h); put(8); put(2); put(0); put(0); put(0); });
    chunk("IDAT", zl, function () {
      put(0x78); put(0x01); var a = 1, b = 0;
      for (var s = 0; s < raw.length || s === 0; s += 65535) { var L = Math.min(65535, raw.length - s); put(s + L >= raw.length ? 1 : 0); put(L & 255); put(L >> 8); put(~L & 255); put(~L >> 8 & 255); for (i = s; i < s + L; i++) { put(raw[i]); a = (a + raw[i]) % 65521; b = (b + a) % 65521; } if (!L) break; }
      u32(((b << 16) | a) >>> 0);
    });
    chunk("IEND", 0, function () {});
    return out;
  }
  function b64(b) { var A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", s = "", i; for (i = 0; i + 2 < b.length; i += 3) { var v = b[i] << 16 | b[i + 1] << 8 | b[i + 2]; s += A[v >> 18 & 63] + A[v >> 12 & 63] + A[v >> 6 & 63] + A[v & 63]; } var r = b.length - i; if (r) { var v2 = b[i] << 16 | (r > 1 ? b[i + 1] << 8 : 0); s += A[v2 >> 18 & 63] + A[v2 >> 12 & 63] + (r > 1 ? A[v2 >> 6 & 63] : "=") + "="; } return s; }
  // a line's gradient (`lgs`, its angle `lga`) stands only while its first stop is the line's colour: a colour chosen anew makes it one colour again
  function lstops(f) { var g = f && f.lgs; return Array.isArray(g) && g.length >= 2 && String(f.ln || "").toUpperCase() === String(g[0].c || "").toUpperCase() ? g : null; }
  // an arrowhead's size (`z1`, `z2` on a line: its width and its length, each small, medium or large; none said: medium) -> times the line's width
  var HEADZ = { s: 2, m: 3, l: 5 }, HEAD_Z = /^[sml]{2}$/;
  function headSize(z) { z = HEAD_Z.test(z || "") ? z : "mm"; return { w: HEADZ[z.charAt(0)], l: HEADZ[z.charAt(1)] }; }
  // the stops of a gradient as written (two to eight, sorted by their place), one rule for a fill's and a line's
  function stopsOf(list) {
    var gs = [];
    (Array.isArray(list) ? list : []).slice(0, 8).forEach(function (st) { if (!isObj(st)) return; var c = colour(st.c), p = num(st.p, 0, 100); if (!c || p === undefined) return; var x = { p: p, c: c }, a = whole(st.a, 0, 100); if (a) x.a = a; gs.push(x); });
    return gs.sort(function (a, b) { return a.p - b.p; });
  }
  // a ground's gradient (observation 471: the one card Background, on a theme's three pages and a slide of one's own): its stops by the
  // rule above, linear (its angle as a fill says it, 0 from left to right, 90 downwards: none said) or radial (`k: "rad"`); null when
  // it is none. It stands in the place of the ground's picture (`ground.pic.g`), so whatever carries a ground's picture carries it
  function gradOf(g) {
    if (!isObj(g)) return null;
    var s = stopsOf(g.s); if (s.length < 2) return null;
    var o = { s: s }, a = whole(g.a, 0, 359); if (g.k === "rad") o.k = "rad"; else if (a !== undefined && a !== 90) o.a = a;
    return o;
  }
  var F_ON = ["b", "i", "u", "s", "sh", "ck"], F_COL = ["c", "hl", "fill", "fill2", "ln", "tc2", "tln", "acc", "oth"], FX = ["drop", "inner", "glow", "blur", "refl", "3d", "bgblur"], FX_NUM = { x: [-50, 50], y: [-50, 50], b: [0, 100], a: [0, 100] };
  // round step R12, effects: what each kind keeps (numbers with their limits, colours, names of a list); a shadow's size and its
  // perspective (`s`, `sy` in per cent, `kx` a slant in degrees), a reflection's size, distance and blur, the 3-D format and rotation
  // (a bevel's kind, width and height, depth and contour with their colours, the material, the lighting, the turn about each axis and
  // the field of view); at most eight effects, one of each kind
  var BEVELS = ["circle", "relaxedInset", "cross", "coolSlant", "angle", "softRound", "convex", "slope", "divot", "riblet", "hardEdge", "artDeco"];
  var MATERIALS = ["matte", "warmMatte", "plastic", "metal", "dkEdge", "softEdge", "flat", "softmetal", "clear", "powder"];
  var LIGHTS = ["threePt", "balanced", "soft", "harsh", "flood", "contrast", "morning", "sunrise", "sunset", "chilly", "freezing", "flat", "twoPt", "glow", "brightRoom"];
  var FX_KEYS = { drop: "x y b a c s sy kx", inner: "x y b a c", glow: "b a c", blur: "b", bgblur: "b", refl: "a s d b", "3d": "bv bw bh dz dc cw cc mat lit rx ry rz pv" };
  var FX_LIM = { x: [-50, 50], y: [-50, 50], b: [0, 100], a: [0, 100], s: [1, 200], sy: [1, 200], kx: [-80, 80], d: [0, 100], bw: [0, 100], bh: [0, 100], dz: [0, 200], cw: [0, 50], rx: [0, 359.9], ry: [0, 359.9], rz: [0, 359.9], pv: [0, 120] };
  var TFX = ["drop", "glow", "refl"];                                  // the effects words take (round step R13)
  var FX_COL = ["c", "dc", "cc"], FX_NAME = { bv: BEVELS, mat: MATERIALS, lit: LIGHTS };
  function fxOne(e) {
    if (!isObj(e) || FX.indexOf(e.t) < 0) return null;
    var q = { t: e.t };
    FX_KEYS[e.t].split(" ").forEach(function (k) {
      if (FX_COL.indexOf(k) >= 0) { var c = colour(e[k]); if (c) q[k] = c; }
      else if (FX_NAME[k]) { if (FX_NAME[k].indexOf(e[k]) >= 0) q[k] = e[k]; }
      else { var v = num(e[k], FX_LIM[k][0], FX_LIM[k][1]); if (v !== undefined) q[k] = v; }
    });
    if (q.t === "refl" && q.s > 100) q.s = 100;                         // a reflection shows at most the whole thing
    return q;
  }
  // a shadow's offset from its angle (clockwise from the right, as the file format turns) and its distance, in points
  function shadowAt(deg, d) { var a = (+deg || 0) * Math.PI / 180; return { x: Math.round(Math.cos(a) * (+d || 0) * 100) / 100, y: Math.round(Math.sin(a) * (+d || 0) * 100) / 100 }; }
  // the shadow presets, as values (outer and inner by where the shadow falls; perspective ones laid on the ground behind)
  var FX_PRESETS = (function () {
    var at = { br: 45, b: 90, bl: 135, r: 0, c: -1, l: 180, tr: 315, t: 270, tl: 225 }, out = { drop: [], inner: [], persp: [] };
    Object.keys(at).forEach(function (k) {
      var c = at[k] < 0, o = c ? { x: 0, y: 0 } : shadowAt(at[k], 3), i = c ? { x: 0, y: 0 } : shadowAt(at[k], 3);
      out.drop.push([k, Object.assign(o, { b: c ? 5 : 4, a: 40 }, c ? { s: 102 } : {})]);
      out.inner.push([k, Object.assign(i, { b: c ? 9 : 5, a: 50 })]);
    });
    out.persp = [["ul", { x: 0, y: 0, b: 6, a: 20, sy: 23, kx: -36 }], ["ur", { x: 0, y: 0, b: 6, a: 20, sy: 23, kx: 36 }], ["below", { x: 0, y: 4, b: 8, a: 25, sy: 15 }],
      ["ll", { x: 0, y: 2, b: 6, a: 20, sy: 50, kx: -36 }], ["lr", { x: 0, y: 2, b: 6, a: 20, sy: 50, kx: 36 }]];
    return out;
  })();
  var SIZES = ["title", "subtitle", "heading", "body", "small"], FACES = ["heading", "body"];
  var TILE = { r: [0, 32], box: [0, 32], small: [0, 24], ctl: [20, 48], pad: [0, 40], gap: [0, 48] }, TILES = ["r", "box", "small", "ends", "ctl", "shadow", "border", "pad", "gap"];

  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function r2(x) { return Math.round(x * 100) / 100; }
  function num(v, lo, hi) { return typeof v === "number" && isFinite(v) ? r2(Math.max(lo, Math.min(hi, v))) : undefined; }
  function whole(v, lo, hi) { return typeof v === "number" && isFinite(v) ? Math.round(Math.max(lo, Math.min(hi, v))) : undefined; }
  function on(v) { return v === 1 || v === true; }
  // words as typed: a line break kept, every other control character out; a name or a note on one line
  function words(v, cap) { return typeof v === "string" ? v.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").slice(0, cap) : ""; }
  function line(v, cap) { return typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, cap) : ""; }
  function colour(c, none) { return typeof c !== "string" ? "" : HEX.test(c) ? c.toUpperCase() : NAMES.indexOf(c) >= 0 ? c : none && c === "none" ? "none" : ""; }
  function font(v) { return typeof v === "string" && FONT.test(v.trim()) ? v.trim() : ""; }

  // a gradient's stops stand only while the fill and the second colour still say its first and its last one: a colour chosen anew
  // makes it a gradient of those two colours again (one rule for the cleaner and for whoever draws or writes a fill)
  function stops(f) { var g = f && f.gs, up = function (v) { return String(v || "").toUpperCase(); }; return Array.isArray(g) && g.length >= 2 && up(f.fill) === up(g[0].c) && up(f.fill2) === up(g[g.length - 1].c) ? g : null; }
  function fmt(f, own) {                                              // own: false where a format may not keep a picture inside it (a theme's)
    if (!isObj(f)) return null;
    var o = {}, ft = font(f.font); if (ft) o.font = ft;
    Object.keys(F_NUM).forEach(function (k) { var v = f[k], L = F_NUM[k]; if (typeof v !== "number" || !isFinite(v)) return; v = Math.max(L[0], Math.min(L[1], v)); o[k] = k === "ind" || k === "cols" || k === "hw" || k === "hs" || k === "hz" ? Math.round(v) : k === "fw" ? Math.round(v / 100) * 100 : r2(v); });
    Object.keys(F_ONE).forEach(function (k) { if (F_ONE[k].indexOf(f[k]) >= 0) o[k] = f[k]; });
    F_ON.forEach(function (k) { if (f[k] === 0 || f[k] === 1 || f[k] === true || f[k] === false) o[k] = f[k] ? 1 : 0; });
    F_COL.forEach(function (k) { var c = colour(f[k], true); if (c) o[k] = c; });
    // a gradient's own stops (round step R6b): two to eight, each its place in per cent, its colour and its transparency; `ga` the angle
    // a linear one runs at, in degrees clockwise from left to right (none said: 90, downwards)
    if (Array.isArray(f.gs)) {
      var gs = [];
      f.gs.slice(0, 8).forEach(function (st) { if (!isObj(st)) return; var c = colour(st.c), p = num(st.p, 0, 100); if (!c || p === undefined) return; var x = { p: p, c: c }, a = whole(st.a, 0, 100); if (a) x.a = a; gs.push(x); });
      if (gs.length >= 2 && stops({ fill: o.fill, fill2: o.fill2, gs: gs })) { o.gs = gs; var ga = num(f.ga, 0, 359.99); if (ga !== undefined && ga !== 90) o.ga = ga; }
    }
    if (!o.hz) delete o.hz;      // its height above the page (plan row AL2): none on the page itself
    if (!o.hw) { delete o.hw; delete o.hs; } else if (!o.hs) delete o.hs;      // the hand-drawn look (plan step SH6): how rough, and which hand
    if (f.fl === 1 || f.fl === -1) o.fl = f.fl;      // a dashed line's dashes flow the way it leads (1) or back (-1) (plan step SH9)
    if (typeof f.dp === "string" && dash(Object.assign({}, o, { dp: f.dp }))) o.dp = f.dp;
    // round step R11: a fill of another kind keeps what it needs (a picture of the theme's by its place, or a slide's own inside it,
    // `src` where `own` allows it; tiled at a size in inches), a texture's or a pattern's name; a gradient runs only with a colour
    if (o.fk === "pic") {
      var fp = isObj(f.fpic) ? f.fpic : {}, pq = {}, pi = whole(fp.p, 0, LIMITS.pics - 1);
      if (own !== false && typeof fp.src === "string" && fp.src.length <= LIMITS.src && SRC.test(fp.src)) pq.src = fp.src; else if (pi !== undefined) pq.p = pi;
      if (on(fp.tile)) { pq.tile = 1; var tw = num(fp.tw, 0.1, 20), th = num(fp.th, 0.1, 20); if (tw !== undefined && th !== undefined) { pq.tw = tw; pq.th = th; } }
      if (pq.src || pq.p !== undefined) o.fpic = pq; else delete o.fk;
    }
    if (o.fk === "tex") { if (TEXTURES.indexOf(f.tex) >= 0) o.tex = f.tex; else delete o.fk; }
    if (o.fk === "pat") { if (PAT_K.indexOf(f.pat) >= 0) o.pat = f.pat; else delete o.fk; }
    if (o.fk) { ["gs", "ga", "grad"].forEach(function (k) { delete o[k]; }); if (o.fk !== "pat") delete o.fill2; }
    // a line's own gradient (two to eight stops, its first the line's colour) and its angle
    if (Array.isArray(f.lgs) && o.ln && o.ln !== "none") { var lg = stopsOf(f.lgs); if (lg.length >= 2 && lstops({ ln: o.ln, lgs: lg })) { o.lgs = lg; var lga = num(f.lga, 0, 359.99); if (lga !== undefined && lga) o.lga = lga; } }
    // a text's four insets, left, top, right, bottom, in inches (round step R6c: kept on the thing, as its file has them; a padding set
    // by hand stands before them)
    if (Array.isArray(f.ins) && f.ins.length === 4 && f.ins.every(function (v) { return typeof v === "number" && isFinite(v); })) o.ins = f.ins.map(function (v) { return r2(Math.max(0, Math.min(1, v))); });
    // round step R13 (the owner's observations 50 and 52): the letters' own fill, outline and effects, and columns. A gradient inside
    // the letters runs from the words' colour to a second (`tfk` "grad", `tc2`, its angle `tga`, none said: 90), or the letters are
    // hollow (`tfk` "none", which only an outline shows); an outline of its own colour and width (`tln`, `tlw`); a shadow, a glow and a
    // reflection on the words (`tfx`, one of each); two to six columns and the room between them in inches (`cols`, `cgap`)
    if (o.tfk === "grad" && !(o.tc2 && o.tc2 !== "none")) delete o.tfk;
    if (o.tfk !== "grad") { delete o.tc2; delete o.tga; } else if (o.tga === 90) delete o.tga;
    if (!o.tln || o.tln === "none") { delete o.tln; delete o.tlw; }
    if (o.tfk === "none" && !o.tln) delete o.tfk;
    if (o.cols != null && o.cols < 2) delete o.cols; if (!o.cols) delete o.cgap;
    if (Array.isArray(f.tfx)) { var tx = []; f.tfx.slice(0, 6).forEach(function (e) { var q = isObj(e) && TFX.indexOf(e.t) >= 0 ? fxOne(e) : null; if (q && !tx.some(function (x) { return x.t === q.t; })) tx.push(q); }); if (tx.length) o.tfx = tx; }
    if (Array.isArray(f.fx)) {                                        // effects, at most eight, one of each kind (round step R12; four kinds before it)
      var fx = [];
      f.fx.slice(0, 16).forEach(function (e) {
        var q = fx.length < 8 ? fxOne(e) : null;
        if (q && !fx.some(function (x) { return x.t === q.t; })) fx.push(q);
      });
      if (fx.length) o.fx = fx;
    }
    return Object.keys(o).length ? o : null;
  }

  // ONE READER AND ONE WRITER OF A LOOK (plan step OL2; observation 287: "one set of fields, one cleaner, one reader and writer"; a
  // canvas's thing keeps its look under `f`, a dashboard's tile under `fx`, and both are these values, cleaned by `fmt`).
  //   lookRead(look, base)        a look as a panel's values: what is set over what the thing shows by itself (`base`), a switch true
  //                               or false (b, i, u, s, sh), a colour or a font not set as ""
  //   lookWrite(look, k, v, base) one value written into a look -> the look as it then stands (cleaned), or null where nothing is set;
  //                               nothing (undefined, null, "") gives the value back to the thing; with `base`, a value the thing
  //                               shows by itself is not written unless it was set before (what lookRead gives writes back unchanged)
  function lookRead(look, base) {
    var f = fmt(look) || {}, v = {};
    Object.keys(base || {}).forEach(function (k) { v[k] = base[k]; }); Object.keys(f).forEach(function (k) { v[k] = f[k]; });
    F_ON.forEach(function (k) { v[k] = v[k] === 1 || v[k] === true; });
    F_COL.concat(["font", "va"]).forEach(function (k) { if (v[k] == null) v[k] = ""; });
    return v;
  }
  function lookWrite(look, k, v, base) {
    var f = isObj(look) ? JSON.parse(JSON.stringify(look)) : {}, near = function (a, b) { return a === b || (typeof a === "number" && typeof b === "number" && Math.abs(a - b) < 1e-9); };
    if (F_ON.indexOf(k) >= 0 && (v === true || v === false)) v = v ? 1 : 0;
    if (F_NUM[k] && typeof v === "string" && v.trim() !== "" && isFinite(+v)) v = +v;      // a figure typed in a panel's box
    if (v === undefined || v === null || v === "") delete f[k];
    else if (base && !(k in f) && near(v, F_ON.indexOf(k) >= 0 ? (base[k] ? 1 : 0) : base[k])) return fmt(f);
    else f[k] = v;
    return fmt(f);
  }

  // ONE DRAWING OF A BOX'S LOOK (plan step OL2, decision 2519; the owner: "Finish it in OL-2 now"): what the Typography, Fill, Border
  // and Effects cards of a chart, a linked chart and a living block write is drawn by this one rule on a slide (the renderer's
  // `tileLook`) and on a dashboard's tile (the engine's `fxOn`). Values in, style declarations out; where the two places differ is
  // only how a value becomes a length or a colour there, which each hands in:
  //   o.paint(colour, strength 0..1) -> a colour as the place writes it ("" where it is none)
  //   o.pt(points), o.inch(inches), o.rad(corner) -> lengths; o.size(points) -> the title's size; o.fam(font) -> a font family
  //   o.shadow -> the place's own shadow (the look's `sh`), o.bold and o.plain -> the title's two weights, o.span -> the box's
  //   shorter side in pixels (a shadow's size)
  // -> { box: [[property, value]], title: [[property, value]] }: the box's fill (a gradient of two, its transparency), border,
  // padding, corner, shadow and effects (a shadow, an inner shadow, a glow), a chart's own colour and the others', the family and the
  // colour of every word in it; its title's size, style, highlight and alignment
  function boxStyle(f, o) {
    var B = [], T = []; if (!isObj(f)) return { box: B, title: T };
    var al = 1 - (+f.fa || 0) / 100, a = f.fill && f.fill !== "none" ? o.paint(f.fill, al) : "", b = f.fill2 && f.fill2 !== "none" ? o.paint(f.fill2, al) : "";
    if (a) B.push(["background", b ? "linear-gradient(180deg," + a + "," + b + ")" : a]);
    var l = f.ln && f.ln !== "none" ? o.paint(f.ln, 1) : "";
    if (l) B.push(["border", o.pt(f.lw != null ? f.lw : 1, 1) + " " + (f.ld === "dash" ? "dashed" : f.ld === "dot" ? "dotted" : "solid") + " " + l]);
    else if (f.lw === 0) B.push(["border-color", "transparent"]);
    if (f.pad != null) B.push(["padding", o.inch(f.pad)]);
    if (f.r != null) B.push(["border-radius", o.rad(f.r)]);
    var cast = [], glow = [];
    if (f.sh === 1 || f.sh === true) cast.push(o.shadow);
    (Array.isArray(f.fx) ? f.fx : []).forEach(function (e) {
      var c = o.paint(e.c || "dark", (e.a != null ? e.a : 35) / 100), at = o.pt(e.x || 0) + " " + o.pt(e.y || 0) + " " + o.pt(e.b || 0); if (!c) return;
      if (e.t === "drop") cast.push(at + (e.s != null && e.s !== 100 && o.span ? " " + Math.round((e.s - 100) / 200 * o.span * 100) / 100 + "px" : "") + " " + c); else if (e.t === "inner") cast.push("inset " + at + " " + c);
      else if (e.t === "glow") { var g = e.b != null ? e.b : 8; glow.push("drop-shadow(0 0 " + o.pt(g / 3) + " " + c + ")", "drop-shadow(0 0 " + o.pt(g / 2) + " " + o.paint(e.c || "dark", (e.a != null ? e.a : 35) / 100 * 0.8) + ")"); }
    });
    if (cast.length) B.push(["box-shadow", cast.join(",")]); else if (f.sh === 0 || f.sh === false) B.push(["box-shadow", "none"]);
    if (glow.length) B.push(["filter", glow.join(" ")]);
    // a chart's own colour and the colour of the members it does not light: the two properties every chart of the engine reads
    var acc = f.acc ? o.paint(f.acc, 1) : "";
    if (acc) B.push(["--acc", acc]);
    if (f.acc || f.oth || f.oa != null) { var oc = o.paint(f.oth || f.acc || "brand", (100 - (f.oa != null ? f.oa : 55)) / 100); if (oc) B.push(["--wg-oth", oc]); }
    // the words: their family and colour reach every word drawn in the box; the title takes its size, style, highlight and alignment
    var fam = f.font ? o.fam(f.font) : "", ink0 = f.c && f.c !== "none" ? o.paint(f.c, 1) : "", deco = [f.u ? "underline" : "", f.s ? "line-through" : ""].join(" ").trim();
    if (fam) { B.push(["font-family", fam]); T.push(["font-family", fam]); }
    if (ink0) { B.push(["color", ink0]); T.push(["color", ink0]); }
    if (f.pt != null) T.push(["font-size", o.size(f.pt)]);
    if (f.fw != null) T.push(["font-weight", f.fw >= 600 ? o.bold : o.plain]); else if (f.b === 1) T.push(["font-weight", o.bold]); else if (f.b === 0) T.push(["font-weight", o.plain]);
    if (f.i === 1) T.push(["font-style", "italic"]); if (deco) T.push(["text-decoration", deco]);
    var hl = f.hl && f.hl !== "none" ? o.paint(f.hl, 1) : ""; if (hl) { T.push(["background", hl]); T.push(["box-decoration-break", "clone"]); }
    if (f.va) T.push(["vertical-align", f.va === "sup" ? "super" : "sub"]);
    if (f.al) T.push(["text-align", f.al]);
    return { box: B, title: T };
  }

  var WORD_PT = 400;      // the largest a word of a text or a shape is written, in points (step OP1: a file's large numeral keeps its size; a table's cell, a tile's title: 96)
  // ---- words: paragraphs with roles, and runs (the words of a paragraph formatted while typing: kept only while they spell it)
  // ---- a web address a click opens (step OP1; point P7, "links alive"; decision 5971): `web` on a run of words, or on a thing. One rule cleans it, for
  // what is typed, pasted, read from a file or kept: http, https, a mail or a telephone number; one that names no way and looks like an address is
  // https; anything else (a script, a file of a computer, words) is none -> the address, or "". It is opened in a tab of its own, never fetched
  var WEB = /^(https?:\/\/[^\s<>"'`\\{}|^]+\.[^\s<>"'`\\{}|^]+|https?:\/\/localhost[^\s<>"'`\\{}|^]*|mailto:[^\s<>"'`\\{}|^@]+@[^\s<>"'`\\{}|^@]+|tel:\+?[\d().-]{3,24})$/i, WEB_LONG = 1000;
  function webOf(v) {
    if (typeof v !== "string") return ""; var t = v.trim(); if (!t || t.length > WEB_LONG) return "";
    if (/^www\.[^\s\/]+\.[a-z]{2,}/i.test(t) || /^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}(\/|$)/i.test(t)) t = "https://" + t; else if (/^[^\s@:\/]+@[^\s@\/]+\.[a-z]{2,}$/i.test(t)) t = "mailto:" + t;
    return WEB.test(t) ? t : "";
  }
  var WORD_W = [300, 500, 600], WORD_CS = ["upper", "title", "none"];
  function runOf(r) {
    var o = {}; if (WORD_W.indexOf(r.w) >= 0) o.b = r.w >= 600 ? 1 : 0;
    ["b", "i", "u", "s", "sup", "sub"].forEach(function (k) { if ((r[k] === 1 || r[k] === 0) && !(k in o)) o[k] = r[k]; });
    ["u", "s", "sup", "sub"].forEach(function (k) { if (!o[k]) delete o[k]; }); if (o.sup && o.sub) delete o.sub;
    var c = colour(r.c), hl = colour(r.hl, true), f = font(r.f); if (c) o.c = c; if (hl) o.hl = hl; if (f) o.f = f;
    var sz = num(r.sz, 3, WORD_PT); if (sz !== undefined && r.sz > 0) o.sz = sz;
    if (WORD_W.indexOf(r.w) >= 0) o.w = r.w; if (WORD_CS.indexOf(r.cs) >= 0) o.cs = r.cs; var ls = num(r.ls, F_NUM.ls[0], F_NUM.ls[1]); if (ls !== undefined) o.ls = r2(ls);      // a weight between plain and bold (`b` says the nearer one to whoever knows no other), and its letters: capitals, each word capitalised, as typed; the room between them (step TX1)
    var FG = G.PORTAL.figs, fg = FG && r.fg ? FG.clean(r.fg) : null; if (fg) o.fg = fg;      // a live figure in the words (plan step Y1): its page and description, by the figures' own rule
    var wb = r.web && webOf(r.web); if (wb) o.web = wb;                 // the address its words open (step OP1)
    return o;
  }
  function runs(R, text, cap) {                                      // the runs of `text` (as cleaned), cut to `cap` characters; null when they do not spell it or carry nothing
    if (!Array.isArray(R) || !R.length || R.length > LIMITS.runs) return null;
    var cs = [];
    R.forEach(function (r) { if (!isObj(r) || typeof r.t !== "string") return; var t = words(r.t, 100000), p = runOf(r); for (var j = 0; j < t.length; j++) cs.push([t.charAt(j), p]); });
    if (cs.map(function (c) { return c[0]; }).join("") !== text) return null;
    var out = [], key = null;
    cs.slice(0, cap).forEach(function (c) {
      var k = JSON.stringify(Object.keys(c[1]).sort().map(function (x) { return [x, c[1][x]]; }));
      if (out.length && k === key) { out[out.length - 1].t += c[0]; return; }
      var r = {}; Object.keys(c[1]).forEach(function (x) { r[x] = c[1][x]; }); r.t = c[0]; out.push(r); key = k;
    });
    return out.some(function (r) { return Object.keys(r).length > 1; }) ? out : null;
  }
  // paragraphs: { t, runs?, r?, lv? }, the role one of a heading (h), a bullet (b, its level lv 0 to 4), a numbered step (n), a
  // figure's value (v), a statement (q), the line under it (by) or a link's pill (go, only where the object leads somewhere)
  function paras(list, cap, to) {
    if (!Array.isArray(list)) return null;
    var out = [], left = cap;
    list.slice(0, LIMITS.paras).forEach(function (q) {
      if (!isObj(q) || (left <= 0 && out.length)) return;
      var full = words(q.t, 100000), t = full.slice(0, Math.max(0, left)), p = { t: t }, rn = runs(q.runs, full, t.length);
      if (rn) p.runs = rn;
      if (ROLES.indexOf(q.r) >= 0 && (q.r !== "go" || to)) p.r = q.r;
      var pf = pfOf(q.pf), mk = markOf(q.mk, p.r); if (pf) p.pf = pf; if (mk) p.mk = mk;
      if (p.r === "b" || (p.r === "n" && mk)) { var lv = whole(q.lv, 0, 4); if (lv) p.lv = lv; }
      left -= t.length; out.push(p);
    });
    return out;
  }
  // ---- a paragraph's own place and mark (step OP1; point P7, "a list with three levels comes in as a list with three levels, its marks or
  // numbers, its indents"; decision 5970). A paragraph that says none is drawn by its role as before; what one brought in from a file says:
  //   pf  { l: its words' distance from the text's edge, i: how much further its first line begins (below nothing: a mark hangs there), both in
  //       inches; sb, sa: the room before and after it in points; lh: its line height; al: its side; pt: how large an empty line is }. A paragraph
  //       that says `l` has lines as high as its own words, as in a presentation file; one that does not, as high as the text's
  //   mk  a bullet's { s: its mark, one or two signs } or a number's { n: how it is written ("1." "1)" "(1)" "1", the same with a, A, i, I),
  //       at: the first number }, each with its colour `c` and its size `z` in per cent of the words'
  // `marksOf(paras, list)` -> what stands before each paragraph with a mark or an indent of its own (a dot or "1." where it names none; "" where
  // the role's own drawing stands): the one rule of a number's place in
  // its list, which the drawing, the presentation file and the checks ask. A level's count goes on past a deeper paragraph and begins again
  // after one of its own level or above that is no number
  var PF = { l: [0, 20], i: [-10, 10], sb: [0, 144], sa: [0, 144], lh: [0.5, 4], pt: [3, WORD_PT] }, MARK_N = /^(\((?:1|a|A|i|I)\)|(?:1|a|A|i|I)[.)]?)$/;
  function pfOf(v) {
    if (!isObj(v)) return null; var o = {};
    Object.keys(PF).forEach(function (k) { var x = num(v[k], PF[k][0], PF[k][1]); if (x !== undefined) o[k] = x; });
    if (F_ONE.al.indexOf(v.al) >= 0) o.al = v.al;
    return Object.keys(o).length ? o : null;
  }
  function markOf(v, role) {
    if (!isObj(v) || (role !== "b" && role !== "n")) return null; var o = {};
    if (role === "b") { var s = words(v.s, 8).replace(/[\s\u200b]/g, "").slice(0, 2); if (!s) return null; o.s = s; }
    else { if (typeof v.n !== "string" || !MARK_N.test(v.n)) return null; o.n = v.n; var at = whole(v.at, 1, 9999); if (at > 1) o.at = at; }
    var c = colour(v.c), z = whole(v.z, 25, 400); if (c) o.c = c; if (z && z !== 100) o.z = z;
    return o;
  }
  function numeral(k, how) {
    var a = /[1aAiI]/.exec(how)[0], t = String(k), v = k;
    if (a === "a" || a === "A") { t = ""; for (; v > 0; v = Math.floor((v - 1) / 26)) t = String.fromCharCode(97 + (v - 1) % 26) + t; }
    else if (a !== "1") { t = ""; [[1000, "m"], [900, "cm"], [500, "d"], [400, "cd"], [100, "c"], [90, "xc"], [50, "l"], [40, "xl"], [10, "x"], [9, "ix"], [5, "v"], [4, "iv"], [1, "i"]].forEach(function (r) { while (v >= r[0]) { t += r[1]; v -= r[0]; } }); }
    return how.replace(a, a === "A" || a === "I" ? t.toUpperCase() : t);
  }
  function marksOf(ps, list) {
    var n = [];
    return (Array.isArray(ps) ? ps : []).map(function (p) {
      var r = p.r || (list === "bullet" ? "b" : list === "number" ? "n" : ""), lv = p.lv || 0, own = p.mk || (p.pf && p.pf.l != null ? { s: "•", n: "1." } : null); n.length = Math.min(n.length, lv + 1);
      if (r !== "n" || !own) { if (/\S/.test(p.t || "") || r) n.length = Math.min(n.length, lv); return r === "b" && own ? own.s : ""; }
      if (n[lv] && n[lv].how !== own.n) n[lv] = null;
      n[lv] = { how: own.n, k: n[lv] ? n[lv].k + 1 : own.at || 1 };
      return numeral(n[lv].k, own.n);
    });
  }

