// The things whose right panel is held to what it was, and how each is opened and chosen as a person does (steps PN1b, PN2a, PN2b and PN2c): read by tools/panel-before.js, which presses every
// choice of each state, and by the walk's block "PN2b", which measures the form of the pictures' states in every language, face and width.
//
//   const PS = require("./panelstates.js"), M = PS.make({ browser, raw, set: "pictures", fail, lang, dark, phone });
//   const T = await M.open(state), no = await M.dress(T);      -> { p: its page, errs, S: the state as it stands }, the presses that could not be made
"use strict";
const fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, ".."), WD = require("./walkdash.js"), J = JSON.stringify;

// ---- the sets. A state: `sl` its slide, `ids` what is chosen (one press, the others with Shift), `dress` what is pressed first (a selector; "menu <button> <n>"
// the n-th line of the menu it opens), `first` a press before anything is read, `cards` the cards whose choices are pressed (none said: all), `parts` the
// browsers that share its presses; `place` where it stands when it is no slide of one's own: "theme:main", "theme:cover", "band", "pic" or "icon" (a new tile of the walk's dashboard), "file:<name>" (a made-up file of
// tests/templates taken in as a theme's cover); `touch`: moved a step and back first, so that what is kept holds the thing whole; `on`: what its page carries before the screen opens
// (a place for content, a footer, a line as a drawing of its file, a picture's tile emptied); `panel` its panel in the list of step PN-1, `names` what an id is called in a path of the file (`as: "id"`: in a path alone, as the text's list was written), `dash` a tile of the walk's dashboard
const FX7 = ["drop", "inner", "glow", "blur", "refl", "3d", "bgblur"].map((k) => '#ed-fx-kinds [data-v="' + k + '"]'), REC = "menu #pn-add-click 0";
const PIC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mNk+M9Qz0AEYBxVSF+FABJADveWkH6oAAAAAElFTkSuQmCC";
const SH = (o) => Object.assign({ k: "shape", p: "rect", x: 0.8, y: 1.6, w: 2.4, h: 1.4, f: { fill: "brand", ln: "dark", lw: 1 } }, o), LN = (o) => Object.assign({ k: "shape", p: "line", x: 1, y: 2, w: 3, h: 0.8, f: { ln: "brand", lw: 2 } }, o);
const A1 = { id: "o0pn2aa1" }, B1 = { id: "o0pn2bb1", x: 5, y: 1.6, f: { fill: "accent", ln: "none" } }, T1x = { id: "o0pn2tt1", k: "text", x: 0.8, y: 4, w: 2.4, h: 0.5, paras: [{ t: "Some words" }] };
const NM = { o0pn2aa1: "a", o0pn2bb1: "b", o0pn2cc1: "c", o0pn2tt1: "text", o0pn2pp1: "picture" };
const SETS = {
  text: { of: "text", things: { pn1bsl: [{ id: "o0pn1sh1", k: "shape", p: "ellipse", x: 0.3, y: 2.4, w: 1.4, h: 1, f: { fill: "brand", ln: "none" }, t: "Hello" }, { id: "o0pn1tx1", k: "text", x: 2, y: 1.2, w: 2.4, h: 0.8, paras: [{ t: "Some words" }, { t: "A second line" }] }] },
    about: "What the text's right panel held inside its custom rows and behind each + of a card's head, and what a press of every choice kept on the slide, read by tools/panel-before.js --write from the app as it stood on main before step PN1b. `inside`: where it stands | its row's key | the control -> what it says, and a menu's items. `acts`: the press -> the values of the slide that changed, each [path, before, after].",
    lists: [{ name: "listed", panel: "Text box", sl: "pn1bsl", ids: ["o0pn1tx1"], dress: FX7.concat([REC]) }],
    states: [{ name: "plain", sl: "pn1bsl", ids: ["o0pn1tx1"], names: { o0pn1tx1: "text" }, first: '#ed-o-fw [data-v="400"]', as: "id" },      // (a text's box takes its words' height at the first change of its words' look, and no Undo gives the seed's own height back: it is fitted before anything is read)
      { name: "dressed", sl: "pn1bsl", ids: ["o0pn1tx1"], names: { o0pn1tx1: "text" }, first: '#ed-o-fw [data-v="400"]', dress: FX7.concat([REC, '#ed-o-grad [data-v="lin"]', '#ed-o-ld [data-v="solid"]', '#ed-o-tfk [data-v="grad"]', "#ed-o-tlnon", '#ed-on-do [data-v="go"]', "#ed-se-out"]), as: "id" }] },
  // (`noAdd`: the + of a card that the list holds and main had no more before step PN2a: a line takes no recipe)
  shapes: { of: "shape line many",
    things: { pn2a: [SH(Object.assign({ t: "Hello" }, A1)), SH(B1), T1x], pn2b: [SH(A1), SH(B1), SH({ id: "o0pn2cc1", y: 4, x: 5 })], pn2pic: [SH({ id: A1.id, f: { fk: "pic", fpic: PIC, fill: "brand", ln: "none" } }), SH(B1)],
      pn2blob: [SH({ id: A1.id, p: "blob" }), SH(B1)], pn2fig: [SH({ id: A1.id, kf: { fm: "col", tg: 1000000, gr: 900000, am: 500000, from: WD.key, kpi: { id: A1.id, type: "kpi", form: "figure", m: "m0", dims: [], size: "w3", title: "Sales" } } }), SH(B1)],
      pn2ln: [LN(A1), SH(B1), T1x], pn2ln2: [LN({ id: A1.id, a1: "tri", a2: "oval", f: { ln: "brand", lw: 2, ld: "dash" } }), SH(B1)],
      pn2elb: [LN({ id: A1.id, p: "elbow", a2: "tri" }), SH(B1)], pn2con: [SH({ id: "o0pn2cc1", x: 0.8, y: 1.6, w: 1.6 }), SH(B1), LN({ id: A1.id, p: "elbow", x: 2.4, y: 2.3, w: 2.6, h: 0, a2: "tri", j1: { id: "o0pn2cc1", d: 3 }, j2: { id: "o0pn2bb1", d: 1 } })],
      pn2sp: [SH({ id: A1.id, p: "ellipse" }), { id: "o0pn2pp1", k: "pic", src: PIC, x: 5, y: 1.6, w: 1.6, h: 1.6 }],
      pn2grp: [SH(Object.assign({ g: 1 }, A1)), LN({ id: "o0pn2bb1", x: 4, g: 1 }), Object.assign({}, T1x, { g: 1 })],
      pn2st: [SH(Object.assign({ t: "Hello" }, A1)), LN({ id: "o0pn2bb1", x: 4 }), LN({ id: "o0pn2cc1", x: 4, y: 3.4 }), { id: "o0pn2sp1", k: "steps", x: 0.6, y: 5, w: 6, h: 0.5, steps: [{ id: "sa", name: "Plan" }, { id: "sb", name: "Build" }, { id: "sc", name: "Run" }] }],      // the list's own things stood on a slide with a strip of steps
      pn2pp: [{ id: A1.id, k: "pic", src: PIC, x: 0.8, y: 1.6, w: 1.6, h: 1.6 }, { id: "o0pn2bb1", k: "pic", src: PIC, x: 5, y: 2, w: 2, h: 1.4 }],
      pn2tc: [{ id: A1.id, k: "text", x: 0.6, y: 1.6, w: 2.4, h: 0.5, paras: [{ t: "Some words" }] }, { id: "o0pn2bb1", k: "chart", from: WD.key, kpi: { id: "o0pn2bb1", type: "kpi", form: "columns", m: "m0", dims: ["d0"], size: "w6", title: "Sales by shop" }, x: 4, y: 1.5, w: 5, h: 3 }],
      pn2lns: [LN(A1), LN({ id: "o0pn2bb1", x: 5, a2: "tri", f: { ln: "brand", lw: 4 } })] },
    about: "What the right panels of a shape, a line, a connector and several things held and did, read by tools/panel-before.js --write --set shapes from the app as it stood on main before step PN2a. A state: `cards` every card, row and choice the builder was asked for; `inside`: where it stands | its row's key | the control -> what it says, and a menu's items; `acts`: the press -> the values kept that changed, each [path, before, after].",
    lists: [{ name: "listed shape", panel: "Shape", sl: "pn2st", ids: [A1.id], dress: [REC] }, { name: "listed line", panel: "Line or connector", sl: "pn2st", ids: ["o0pn2bb1"], noAdd: ["click"] }, { name: "listed several", panel: "Several things", sl: "pn2st", ids: [A1.id, "o0pn2bb1"] }],
    states: [
      { name: "a shape", sl: "pn2a", ids: [A1.id], parts: 4 },
      { name: "a shape dressed", sl: "pn2a", ids: [A1.id], dress: FX7.concat([REC, '#ed-o-grad [data-v="lin"]', '#ed-o-ld [data-v="dash"]', "#ed-o-lgr", '#ed-o-tfk [data-v="grad"]', "#ed-o-tlnon", "#ed-o-kf", '#ed-o-look [data-v="hand"]', "#ed-o-glass", '#ed-on-do [data-v="go"]']), cards: ["shlook", "shfig", "look", "border", "lstyle", "letters", "fx", "click"], parts: 5 },
      { name: "a shape with a picture in it", sl: "pn2pic", ids: [A1.id], cards: ["look"] },
      { name: "a shape with a texture", sl: "pn2b", ids: [A1.id], dress: ['#ed-o-fk [data-v="tex"]'], cards: ["look"] },
      { name: "a shape with a pattern", sl: "pn2b", ids: [A1.id], dress: ['#ed-o-fk [data-v="pat"]'], cards: ["look"], parts: 2 },
      { name: "a shape with dials", sl: "pn2blob", ids: [A1.id], cards: ["dials", "shlook"] },
      { name: "a shape that follows a figure", sl: "pn2fig", ids: [A1.id], cards: ["shfig"] },
      { name: "a line", sl: "pn2ln", ids: [A1.id], parts: 2 },
      { name: "a line dressed", sl: "pn2ln2", ids: [A1.id], dress: ["#ed-o-lgr"], cards: ["line", "lstyle"], parts: 2 },
      { name: "a bent line", sl: "pn2elb", ids: [A1.id], cards: ["line", "size"] },
      { name: "a connector joined at both ends", sl: "pn2con", ids: [A1.id], cards: ["line", "size", "arrange"] },
      { name: "two shapes", sl: "pn2b", ids: [A1.id, "o0pn2bb1"] },
      { name: "three shapes", sl: "pn2b", ids: [A1.id, "o0pn2bb1", "o0pn2cc1"], cards: ["arrange", "size"] },
      { name: "a shape with a text", sl: "pn2a", ids: [A1.id, "o0pn2tt1"] },
      { name: "a shape with a picture", sl: "pn2sp", ids: [A1.id, "o0pn2pp1"] },
      { name: "two pictures", sl: "pn2pp", ids: [A1.id, "o0pn2bb1"] },
      { name: "a text with a chart", sl: "pn2tc", ids: [A1.id, "o0pn2bb1"] },
      { name: "two lines that differ", sl: "pn2lns", ids: [A1.id, "o0pn2bb1"] },
      { name: "three things in a group", sl: "pn2grp", ids: [A1.id] },
      { name: "a shape's tile", dash: true, cards: ["stepsin", "shlook", "look", "border", "text", "size", "adv"], parts: 4 }] } };
// the set of step PN2b: pictures, icons, logos, a live object, what is left of a slide's own things, and a file's own
const B64 = (t) => Buffer.from(t).toString("base64"), SVG = "data:image/svg+xml;base64," + B64('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60" viewBox="0 0 120 60"><rect width="120" height="60" rx="8" fill="#1F6FEB"/><circle cx="30" cy="30" r="18" fill="#FFFFFF"/></svg>');
const GIF = "data:image/gif;base64,R0lGODlhAgACAIAAAP8AAAAA/yH/C05FVFNDQVBFMi4wAwEAAAAh+QQACgAAACwAAAAAAgACAAACAoRRACH5BAAKAAAALAAAAAACAAIAAAICjFEAOw==", LIVE = '<!doctype html><html><head><style>div{width:60px;height:60px;background:#1F6FEB}</style></head><body><div></div></body></html>';
const PC = (o) => Object.assign({ id: A1.id, k: "pic", src: PIC, x: 0.8, y: 1.6, w: 3, h: 2, alt: "" }, o), IN2 = (q) => [q, SH(B1)];
const LOOKS2 = { list: [{ id: "k1", nm: "Look 1" }, { id: "k2", nm: "Look 2" }], on: "k1" };
SETS.pictures = { of: "pic picplace icon logo html head num foot box main art fshape fpic fline filepic fileline fileshape fileart filewords",
  things: { pn2bpc: IN2(PC()), pn2bgf: IN2(PC({ src: GIF })), pn2bwn: IN2(PC({ wn: { p: "ellipse" } })), pn2bcr: IN2(PC({ crop: { l: 0.1, t: 0.1, r: 0.2, b: 0 } })), pn2bph: IN2({ id: A1.id, k: "pic", ph: 1, x: 0.8, y: 1.6, w: 3, h: 2 }),
    pn2blk: { objs: IN2(PC()), looks: LOOKS2 }, pn2bic: IN2({ id: A1.id, k: "icon", ic: "star", x: 0.8, y: 1.6, w: 1, h: 1, f: { c: "brand" } }), pn2bim: IN2({ id: A1.id, k: "icon", ic: "heart", x: 0.8, y: 1.6, w: 1, h: 1, motion: "animated", play: "loop" }),
    pn2blg: IN2({ id: A1.id, k: "logo", src: SVG, nm: "mark.svg", x: 0.8, y: 1.6, w: 2, h: 1 }), pn2ble: IN2({ id: A1.id, k: "logo", x: 0.8, y: 1.6, w: 2, h: 1 }), pn2bhx: IN2({ id: A1.id, k: "html", src: LIVE, nm: "pulse.html", x: 0.8, y: 1.6, w: 3, h: 2 }), pn2bhw: IN2({ id: A1.id, k: "html", src: LIVE, x: 0.8, y: 1.6, w: 3, h: 2, wn: { p: "ellipse" }, play: "hover" }),
    pn2bst: [PC({ w: 1.6, h: 1.2 }), { id: "o0pn2bp1", k: "pic", ph: 1, x: 3, y: 1.6, w: 1.6, h: 1.2 }, { id: "o0pn2bi1", k: "icon", ic: "star", x: 5.2, y: 1.6, w: 1, h: 1 }, { id: "o0pn2bl1", k: "logo", src: SVG, nm: "mark.svg", x: 0.8, y: 3.2, w: 2, h: 1 }, { id: "o0pn2bh1", k: "html", src: LIVE, nm: "pulse.html", x: 3.4, y: 3.2, w: 2, h: 1 },
      { id: "o0pn2sp1", k: "steps", x: 0.6, y: 5, w: 6, h: 0.5, steps: [{ id: "sa", name: "Plan" }, { id: "sb", name: "Build" }, { id: "sc", name: "Run" }] }],      // the list's own things stood on a slide with a strip of steps (never the last: a menu of slides that share a name is told by its last)
    pn2bhd: [SH(B1)] },
  about: "What the right panels of a picture, an icon, a logo, a live object, a title, a page number, a box, the main area and a file's own things held and did, read by tools/panel-before.js --write --set pictures from the app as it stood on main before step PN2b. A state: `cards` every card, row and choice the builder was asked for; `inside`: where it stands | its row's key | the control -> what it says, and a menu's items; `acts`: the press -> the values kept that changed, each [path, before, after] (`said`: the words a file was refused with).",
  lists: [{ name: "listed picture", panel: "Picture", sl: "pn2bst", ids: [A1.id] }, { name: "listed place for a picture", panel: "Place for a picture", sl: "pn2bst", ids: ["o0pn2bp1"] }, { name: "listed icon", panel: "Icon", sl: "pn2bst", ids: ["o0pn2bi1"] },
    { name: "listed logo box", panel: "Logo box", sl: "pn2bst", ids: ["o0pn2bl1"] }, { name: "listed live object", panel: "Live object", sl: "pn2bst", ids: ["o0pn2bh1"] }],      // (a title's card was put together with a text's in that list: what it holds stands in its own states below)
  states: [
    { name: "a picture", sl: "pn2bpc", ids: [A1.id], parts: 4 },
    { name: "a drawing taken in", sl: "pn2bpc", ids: [A1.id], cards: ["pic"], file: "svg" },
    { name: "a moving picture", sl: "pn2bgf", ids: [A1.id], cards: ["pic"] },
    { name: "a picture in a window", sl: "pn2bwn", ids: [A1.id], cards: ["pic", "shwin", "look"] },
    { name: "a picture cropped", sl: "pn2bcr", ids: [A1.id], cards: ["pic"] },
    { name: "a picture dressed", sl: "pn2bpc", ids: [A1.id], dress: FX7.concat([REC, '#ed-o-ld [data-v="dash"]', '#ed-on-do [data-v="go"]']), cards: ["look", "fx", "click", "motion"], parts: 4 },
    { name: "a picture with a look in hand", sl: "pn2blk", ids: [A1.id], cards: ["lookin", "pic"] },
    { name: "a place for a picture", sl: "pn2bph", ids: [A1.id] },
    { name: "an icon", sl: "pn2bic", ids: [A1.id], parts: 2 },
    { name: "an icon that moves", sl: "pn2bim", ids: [A1.id], cards: ["icon"] },
    { name: "a logo box", sl: "pn2blg", ids: [A1.id] },
    { name: "an empty logo box", sl: "pn2ble", ids: [A1.id], cards: ["logo"] },
    { name: "the theme's logo", sl: "pn2bhd", ids: ["logo"], cards: ["logo", "size"] },
    { name: "a live object", sl: "pn2bhx", ids: [A1.id] },
    { name: "a live object in a window", sl: "pn2bhw", ids: [A1.id], cards: ["html", "shwin"] },
    { name: "a title that follows", sl: "pn2bhd", ids: ["title"], parts: 3 },
    { name: "a title of its own", sl: "pn2bhd", ids: ["title"], dress: ['#ed-o-fw [data-v="500"]', '#ed-o-al [data-v="center"]', '#ed-o-ld [data-v="solid"]', "#ed-fx-kinds [data-v=glow]"], cards: ["typo", "para", "box", "fx"], parts: 2 },
    { name: "a subtitle that follows", sl: "pn2bhd", ids: ["subtitle"], cards: ["typo", "para", "size"] },
    { name: "a subtitle of its own", sl: "pn2bhd", ids: ["subtitle"], dress: ['#ed-o-fw [data-v="600"]', '#ed-o-ld [data-v="solid"]'], cards: ["typo", "para", "box"] },
    { name: "a page number that follows", sl: "pn2bhd", ids: ["num"] },
    { name: "a page number of its own", sl: "pn2bhd", ids: ["num"], dress: ['#ed-o-al [data-v="center"]'], cards: ["typo", "size"] },
    { name: "a theme's title", place: "theme:main", ids: ["title"], touch: 1, cards: ["typo", "para", "box"] },
    { name: "a theme's page number", place: "theme:main", ids: ["num"], touch: 1 },
    { name: "a theme's main area", place: "theme:main", ids: ["main"], touch: 1 },
    { name: "a theme's place for content", place: "theme:main", on: "box", ids: ["o0pn2bx1"], touch: 1 },
    { name: "a theme's footer", place: "theme:main", on: "foot", ids: ["ofooter1"], touch: 1 },
    { name: "a theme's logo box", place: "theme:main", ids: ["logo"], touch: 1 },
    { name: "a logo of the band", place: "band", ids: ["logo"], touch: 1 },
    { name: "a picture's tile", place: "pic", ids: ["tile"], parts: 2 },
    { name: "a picture's tile that holds none", place: "pic", on: "empty", ids: ["tile"], first: '#ed-dt-size [data-v="w8"]' },
    { name: "an icon's tile", place: "icon", ids: ["tile"] },
    { name: "a file's shape", place: "file:Collage", ids: ["o00000af"], touch: 1, parts: 4 },
    { name: "a file's shape that is animated", place: "file:Animated", ids: ["o000003f"], cards: ["anim"], touch: 1 },
    { name: "a file's shape with a pattern", place: "file:Collage", ids: ["o00000af"], dress: ['#ed-o-fk [data-v="pat"]'], cards: ["look"], touch: 1, parts: 2 },
    { name: "a file's line", place: "file:Collage", ids: ["o000003f"], touch: 1, parts: 2 },
    { name: "a file's picture", place: "file:Collage", ids: ["o00000kf"], touch: 1, parts: 2 },
    { name: "a file's words", place: "file:Collage", ids: ["o000002f"], touch: 1, parts: 2 },
    { name: "a file's words that are animated", place: "file:Animated", ids: ["o000005f"], cards: ["anim"], touch: 1 },
    { name: "a file's cut picture", place: "file:Corner", ids: ["o00000bf"], touch: 1 },
    { name: "a file's drawn shape", place: "file:Forms", ids: ["o00008df"], touch: 1 },
    { name: "a file's drawn line", place: "file:Collage", on: "line", ids: ["o000003f"], touch: 1 },
    { name: "a file's table", place: "file:Forms", ids: ["o00008ef"], touch: 1 }] };

// the set of step PN2c: living blocks (every kind), a strip of steps, controllers (every kind), what a thing shows in, does on a click and follows, a living sentence, on a slide and on
// a dashboard. `each`: things chosen one after another in one browser, of which what shows is held and nothing pressed; `board`: a dashboard's own tiles and steps (`pickT`: the tile chosen, or
// "strip"; `warm`: what is pressed and taken back first; `keys`: the rows pressed; `anew`: each press on a page just opened, since these rows act on the controller as it was when the pane was made, before an Undo; `two`: presses that are two steps of Undo there, the slider placed and the tile following it); `once`: the menus whose lines are held and not pressed here (every kind of block is a line of one menu, pressed in another state; every slide a line of It stands on, whose press changes that slide alone)
const VM = require("vm"), PURE = (() => { const g = { console }; g.window = g; VM.createContext(g); for (const f of ["homeplan.js", "motion.js", "recipes.js", "looks.js", "fileplay.js", "blocks.js"]) VM.runInContext(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), g); return g.PORTAL; })();
const BKS = PURE.blocks.KINDS.slice(), ABT = { measures: [["m0", "Sales"], ["m1", "Hours"], ["m2", "Units"]], dims: [["month", "Month"], ["d0", "Shop"], ["d1", "Country"], ["d2", "Way"], ["d3", "Product"], ["d4", "Seller"]], months: WD.months };
const PLAY = { by: { d: "time", how: "in", s: 4 }, ease: "steady", f: [{ p: "play" }] };
const BKQ = (bk, o) => { const w9 = PURE.blocks.wish(bk, ABT) || { form: "bars", m: "m0", dims: ["d0"] }, mo = PURE.blocks.mo(bk); return Object.assign({ id: A1.id, k: "blk", bk, from: WD.key, kpi: Object.assign({ type: "kpi", id: (o && o.id) || A1.id, size: "w6", title: "" }, JSON.parse(J(w9))), x: 0.8, y: 1.6, w: 5, h: 3 }, mo ? { mo: JSON.parse(J(mo)) } : {}, o); };
const CT = (o) => Object.assign({ id: A1.id, k: "ctl", ck: "slider", nm: "Price", x: 0.8, y: 1.6, w: 3, h: 0.7, lo: 0, hi: 100, at: 40 }, o), STS = (o) => Object.assign({ id: A1.id, k: "steps", x: 0.6, y: 5, w: 6, h: 0.5, steps: [{ id: "sa", name: "Plan" }, { id: "sb", name: "Build" }, { id: "sc", name: "Run" }] }, o);
const CHT = (id, o) => Object.assign({ id, k: "chart", from: WD.key, kpi: { id, type: "kpi", form: "columns", m: "m0", dims: ["month"], size: "w6", title: "Sales by month" }, x: 7, y: 1.2, w: 5, h: 3 }, o), IN3 = [SH({ id: "o0pn2bb1", x: 0.8, y: 1.4, shows: ["sa"] }), SH({ id: "o0pn2cc1", x: 4, y: 1.4, f: { fill: "accent", ln: "none" }, shows: ["sb"] })];
const LVT = (o) => Object.assign({ id: A1.id, k: "text", x: 0.8, y: 1.6, w: 6, h: 0.6, paras: [{ t: "Sales are 120 and costs are 45, so it rises" }] }, o), KPT = (id, x) => Object.assign({ id, type: "kpi", form: "columns", m: WD.sales, dims: [WD.shop], title: id, size: "w6" }, x), CTT = (ob, x) => Object.assign({ id: "pn2cctl1", type: "kpi", form: "text", kind: "ctl", size: "w4", ob: Object.assign({ id: "otile000", k: "ctl", x: 0, y: 0, w: 3.2, h: 0.6, ck: "slider", nm: "Price", lo: 0, hi: 100, at: 40 }, ob) }, x);
const BLT = (bk, x) => { const q = BKQ(bk); return Object.assign({ id: "pn2cblk1", type: "kpi", form: "text", kind: "block", title: "Alive", size: "w6", bk: Object.assign({ bk, from: q.from, kpi: q.kpi }, q.mo ? { mo: q.mo } : {}) }, x); };
const EACH = {}; for (let i = 0; i < BKS.length; i += 12) EACH["pn2cg" + String.fromCharCode(97 + i / 12)] = BKS.slice(i, i + 12).map((bk, j) => BKQ(bk, { id: "o0k" + ("00000" + (i + j)).slice(-5), x: 0.3 + (j % 4) * 3.2, y: 0.3 + Math.floor(j / 4) * 2.3, w: 3, h: 2.1 }));
// the kinds that have rows of their own: those rows alone are pressed, on the slide of their twelve
const OWN9 = ["flow", "count", "wipe", "wheel", "funnel", "tree", "icons", "bridge", "duel", "bell", "pyr", "bubble", "coins", "cdown", "since", "lever"].map((bk) => { const sl = Object.keys(EACH).filter((k) => EACH[k].some((q) => q.bk === bk))[0];
  return { name: "a living block: " + bk, sl, ids: [EACH[sl].filter((q) => q.bk === bk)[0].id], cards: ["blk", "blko-by", "blkm", "blkf", "blkp"], keys: /^bk\.(pa|pb|st|ly|per|sd|sa|sb|mx0|mx1|dd|wp|sq|tn|or|ot|tk|o\.dim\.\w+|sh|tg|ic|use)$/ }; });
const CKS = PURE.motion.KINDS.slice(), CKO = { play: { list: ["North", "South", "West"], at: 0 }, chips: { list: ["North", "South", "West"], at: 0 }, switch: { list: ["Before", "After"], at: 0 }, drop: { list: ["North", "South", "West"], at: 0 }, list: { list: ["North", "South", "West"], at: 0 }, knob: { list: ["Low", "Middle", "High"], at: 1 }, stepper: { lo: 1, hi: 9, at: 3 }, range: { at: 20, at2: 60 }, pad: { at: 20, at2: 60, lo2: 0, hi2: 50, nx: "Price", ny: "Volume" } };
const CCS = {}; CKS.forEach((ck) => { CCS["pn2cc" + ck] = [CT(Object.assign({ ck }, CKO[ck] ? Object.assign(CKO[ck].list ? { lo: undefined, hi: undefined } : {}, CKO[ck]) : {})), CT({ id: "o0pn2bb1", nm: "Volume", y: 3 }), CT({ id: "o0pn2cc1", nm: "Costs", y: 4.2, ck: "dial", h: 1 }), CHT("o0pn2pp1"), Object.assign({}, T1x, { y: 5.8 })]; });
const MOS = (by, f) => ({ mo: { by, ease: "soft", f } }), XY = [{ p: "x", a: 1, b: 4 }, { p: "y", a: 1, b: 3 }, { p: "size", a: 1, b: 2 }, { p: "turn", a: 0, b: 90 }, { p: "fade", a: 100, b: 20 }, { p: "colour", a: "brand", b: "accent" }];
SETS.living = { of: "block strip ctl text shape icon",
  things: Object.assign({ pn2cbl: [BKQ("race"), SH(B1), CT({ id: "o0pn2cc1", nm: "Volume", y: 5.4 })], pn2cbd: [BKQ("race", { nt: [{ t: "Best yet", at: 500 }], stp: { t: "Record", r: "on" }, cr: "tg", cv: 500 }), SH(B1)], pn2cbs: [BKQ("count", { bk: "count", from: undefined, kpi: undefined, mo: PLAY }), SH(B1)],
      pn2cbt: [BKQ("race", { shows: ["sa", "sb"], y: 1.2, h: 2.6 }), SH({ id: "o0pn2bb1", x: 7 }), STS({ id: "o0pn2sp1" })], pn2cst: [STS()].concat(IN3), pn2csm: [STS(), CHT("o0pn2pp1"), SH({ id: "o0pn2bb1", y: 1.4 })],
      pn2csw: [STS({ steps: [{ id: "sa", name: "Ask", wt: { c: "o0pn2cc1", a: 40 } }, { id: "sb", name: "Reveal" }] }), CT({ id: "o0pn2cc1", nm: "Your guess", y: 2.6 }), SH({ id: "o0pn2bb1", x: 6, y: 1.4, shows: ["sb"] })],
      pn2csf: [STS({ steps: [{ id: "sa", name: "Ask", fk: [{ t: "Grow", to: "sb" }, { t: "Save", to: "sc" }] }, { id: "sb", name: "Grow", nx: "sd" }, { id: "sc", name: "Save" }, { id: "sd", name: "Both" }] })].concat(IN3),
      pn2csi: [STS({ steps: [{ id: "sa", name: "Over", wh: { fg: { from: WD.key, kpi: { id: "o0pn2fg1", type: "kpi", form: "figure", m: "m0", dims: [], size: "w3", title: "Sales" } }, op: "gt", v: 100 } }, { id: "sb", name: "Then" }] })].concat(IN3.slice(0, 1)),
      pn2csp: [STS({ rp: 1, r0: 1, play: 1, num: "abc", steps: [{ id: "sa", name: "Plan", s: 4, c: "accent", nt: "Say hello" }, { id: "sb", name: "Build", s: 3 }] })].concat(IN3), pn2csl: { objs: [STS({ steps: [{ id: "sa", name: "Plan", lk: "k2" }, { id: "sb", name: "Build" }] })].concat(IN3), looks: LOOKS2 },
      pn2ccs: [CT({ ck: "chips", list: undefined, nm: "Scenes", at: 0, lo: undefined, hi: undefined, sc: [{ nm: "Now", at: { o0pn2bb1: 40 } }, { nm: "Later", at: { o0pn2bb1: 80 } }] }), CT({ id: "o0pn2bb1", nm: "Volume", y: 3 })], pn2ccw: [CT({ nm: "Revenue", hi: 1000, wf: { fm: "=A1*B1", in: ["o0pn2bb1", "o0pn2cc1"], gw: 0 } }), CT({ id: "o0pn2bb1", nm: "Price", y: 3 }), CT({ id: "o0pn2cc1", nm: "Volume", y: 4.2 }), CT({ id: "o0pn2pp1", nm: "Costs", y: 5.4 })],
      pn2clv: [LVT(), SH(B1)], pn2cld: [LVT({ lv: { n: { 0: { mv: 1, lo: 50, hi: 200 }, 1: { fm: "=A1*0.4" } }, w: [{ t: "rises", ch: ["rises", "falls"] }] } }), SH(B1)],
      pn2cmt: [SH(Object.assign({}, A1, MOS({ d: "time", how: "in", s: 2 }, XY))), SH(B1)], pn2cmc: [SH(Object.assign({}, A1, MOS({ d: "ctl", id: "o0pn2cc1" }, XY.slice(0, 2)))), CT({ id: "o0pn2cc1", nm: "Volume", y: 5.4 })], pn2cmb: [BKQ("race", MOS({ d: "ctl", id: "o0pn2cc1" }, [{ p: "play" }])), CT({ id: "o0pn2cc1", nm: "Volume", y: 5.4 })],
      pn2cmp: [{ id: A1.id, k: "icon", ic: "star", x: 0.8, y: 1.6, w: 1, h: 1, mo: { by: { d: "pointer", at: "slide" }, ease: "spring", f: XY.slice(0, 1) } }, SH(B1)] }, EACH, CCS),
  about: "What the right panels of a living block, a strip of steps and a controller held and did, with what a thing shows in, does on a click and follows, and a living sentence, read by tools/panel-before.js --write --set living from the app as it stood on main before step PN2c. A state: `cards` every card, row and choice the builder was asked for (`show` 1: it showed), `inside` what stands inside each custom row and behind each +, `acts` what a press kept, as the paths whose value changed. `kinds`: of every kind of living block, the rows that show in each card and the lines of its own menus.",
  lists: [], half: (S) => (S.each || S.keys && !S.anew ? "a" : /^a controller/.test(S.name) && !S.board ? "c" : /^a living block|^a block/.test(S.name) ? "b" : "d"),
  states: Object.keys(EACH).map((sl) => ({ name: "blocks " + sl.slice(-1), sl, each: EACH[sl].map((q) => [q.bk, q.id]), menus: ["ed-bk-as", "ed-bk-cr", "ed-bk-cmp"] })).concat(OWN9, [
    { name: "a living block", sl: "pn2cbl", ids: [A1.id], parts: 6 },
    { name: "a living block dressed", sl: "pn2cbd", ids: [A1.id], dress: ["#ed-fx-kinds [data-v=glow]", REC, '#ed-on-do [data-v="show"]'], cards: ["blkc", "blkn", "click", "border", "fx"], parts: 3 },
    { name: "a living block with sample figures", sl: "pn2cbs", ids: [A1.id], cards: ["blk", "blkl"], once: ["ed-bk-kind"] },
    { name: "a living block shown in steps", sl: "pn2cbt", ids: [A1.id], dress: ['#ed-se-in', '#ed-ways-in [data-v="fly"]'], cards: ["stepsin"] },
    { name: "a living block that follows a controller", sl: "pn2cmb", ids: [A1.id], cards: ["blk", "motion"], once: ["ed-bk-kind"] },
    { name: "a strip of steps", sl: "pn2cst", ids: [A1.id], parts: 3 },
    { name: "a strip from a chart's months", sl: "pn2csm", ids: [A1.id], dress: ['#ed-sp-by [data-v="months"]'], cards: ["steps", "stepvw"] },
    { name: "a strip from the script", sl: "pn2cst", ids: [A1.id], dress: ['#ed-sp-by [data-v="say"]'], cards: ["steps"] },
    { name: "a strip with a camera and a light", sl: "pn2cst", ids: [A1.id], dress: ['#ed-sp-cmm [data-v="own"]', '#ed-sp-out [data-v="spot"]'], cards: ["out", "cam", "spot"] },
    { name: "a step that waits", sl: "pn2csw", ids: [A1.id], cards: ["stepp"] },
    { name: "a story that forks", sl: "pn2csf", ids: [A1.id], cards: ["stepfx"] },
    { name: "a step with a condition", sl: "pn2csi", ids: [A1.id], cards: ["stepfx"] },
    { name: "a strip with a pace", sl: "pn2csp", ids: [A1.id], cards: ["stepc", "stepp", "flow", "stfont"] },
    { name: "a strip on a slide with looks", sl: "pn2csl", ids: [A1.id], cards: ["steplk", "looks"] }],
    CKS.map((ck) => ({ name: "a controller: " + ck, sl: "pn2cc" + ck, ids: [A1.id], cards: ck === "slider" ? null : ["ctl"], once: ["ed-mc-on", "ed-mc-wf0"], parts: ck === "slider" ? 2 : 1 })), [
    { name: "a controller of scenes", sl: "pn2ccs", ids: [A1.id], cards: ["ctl"], once: ["ed-mc-on", "ed-mc-wf0"] },
    { name: "a controller set by hand", sl: "pn2ccslider", ids: [A1.id], cards: ["ctl"], keys: /^mc\.wf/, anew: 1 },
    { name: "a controller worked out by a formula", sl: "pn2ccw", ids: [A1.id], cards: ["ctl"], keys: /^mc\.wf/, anew: 1, parts: 3 },
    { name: "a living sentence", sl: "pn2clv", ids: [A1.id], cards: ["lvs"] },
    { name: "a living sentence at work", sl: "pn2cld", ids: [A1.id], cards: ["lvs"] },
    { name: "a shape that follows time", sl: "pn2cmt", ids: [A1.id], cards: ["motion"] },
    { name: "a shape that follows a controller", sl: "pn2cmc", ids: [A1.id], cards: ["motion"] },
    { name: "an icon that follows the pointer", sl: "pn2cmp", ids: [A1.id], cards: ["motion"] },
    { name: "a block's tile", place: "block", board: { items: [BLT("race"), KPT("pn2ckpi1")], steps: 0 }, pickT: "pn2cblk1", warm: "#ed-bk-lt", two: ["A new slider"], once: ["ed-bk-kind"], parts: 4 },
    { name: "a controller's tile", place: "ctl", board: { items: [CTT(), KPT("pn2ckpi1"), KPT("pn2ckpi2", { dims: ["month"] })], steps: { steps: [{ id: "sa", name: "Costs" }, { id: "sb", name: "Change" }] } }, pickT: "pn2cctl1", warm: '#ed-mc-ck [data-v="dial"]', parts: 2 },
    { name: "a controller's tile that drives the month", place: "ctl", board: { items: [CTT({ ck: "range", lo: undefined, hi: undefined }, { dv: { d: "month" } }), KPT("pn2ckpi1", { dims: ["month"] })], steps: 0 }, pickT: "pn2cctl1", warm: '#ed-mc-ck [data-v="slider"]', cards: ["ctl"] },
    { name: "steps on a dashboard", place: "strip", board: { items: [KPT("pn2ckpi1", { shows: ["sa"] }), KPT("pn2ckpi2", { dims: ["month"], shows: ["sb"] }), CTT()], steps: { steps: [{ id: "sa", name: "Costs" }, { id: "sb", name: "Change" }, { id: "sc", name: "Months" }] } }, pickT: "strip", warm: '#ed-sp-num [data-v="abc"]', parts: 3 }]).map((S) => { if (!S.cards) delete S.cards; return S; }) };
// (each slide's things have ids of their own: one id on two slides is one controller that stands on both)
(() => { const L = SETS.living, own = {}; Object.keys(L.things).filter((sl) => !EACH[sl]).forEach((sl, i) => { const k = String.fromCharCode(97 + Math.floor(i / 26)) + String.fromCharCode(97 + (i % 26)); own[sl] = (id) => id.replace(/^o0p/, "o" + k); L.things[sl] = JSON.parse(J(L.things[sl]).replace(/o0p(n2[a-z]{2}1)/g, "o" + k + "$1")); });
  L.states.forEach((S) => { if (!own[S.sl]) return; S.ids = S.ids.map(own[S.sl]); S.names = {}; Object.keys(NM).forEach((id) => { S.names[own[S.sl](id)] = NM[id]; }); }); })();
const SEED = (things) => { try { if (localStorage.getItem("zz.pnbefore")) return; localStorage.setItem("zz.pnbefore", "1"); const now = new Date().toISOString(), was = JSON.parse(localStorage.getItem("portal.slides") || "[]"), cv = JSON.parse(localStorage.getItem("portal.canvas") || '{"v":1,"slides":{}}');
  localStorage.setItem("portal.slides", JSON.stringify(Object.keys(things).map((id) => ({ id: id, title: "Panel", lead: "", when: now })).concat(was))); Object.keys(things).forEach((id) => { cv.slides[id] = Array.isArray(things[id]) ? { objs: things[id] } : things[id]; });
  localStorage.setItem("portal.canvas", JSON.stringify(cv)); } catch (e) {} };
// the set of step PN2d: the panels with nothing chosen (a slide, a cover, a closing, the band, a design theme): tools/panelpages.js
const PAGES = require("./panelpages.js"); SETS.pages = PAGES.SET;
const LISTEN = () => { const b = PORTAL.panel.build; if (b._pn) return; const w = function (host, secs, ctx, opts) { if (host && host.id === "ed-pb") window.__PN = { secs: secs, ctx: ctx, opts: opts || {} }; return b.apply(this, arguments); }; w._pn = 1; PORTAL.panel.build = w; };

// the drawings of a line's kinds and dash types in a pane of the new form, read as a person sees them (step PN2b, point F573): each tile's drawing painted large and its marks
// and gaps measured along its middle. Said: a dash type whose marks and gaps are not its own by one scale (one cut short, or pressed together), two drawings of one row that cannot be
// told apart (the same marks in the same order, their gaps less than twice as far), a chip that is not as wide as the others. Nothing said: all right, or no such row stands there
const DRAWN = async () => { const bad = [], D = PORTAL.canvas.DASHES, seen = (e) => e && e.getClientRects().length > 0, near = (a, b) => Math.abs(a - b) <= Math.max(0.35, 0.08 * b), wide = {};
  const marks = async (svg) => { const n = svg.cloneNode(true), src = [...svg.querySelectorAll("path")]; n.setAttribute("xmlns", "http://www.w3.org/2000/svg"); n.setAttribute("width", 400); n.setAttribute("height", 160); [...n.querySelectorAll("path")].forEach((p, i) => { p.setAttribute("stroke", "#000"); const c = getComputedStyle(src[i]); p.setAttribute("stroke-width", c.strokeWidth); }); n.setAttribute("fill", "none");
    const im = new Image(); im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(n)); await im.decode(); const c = document.createElement("canvas"); c.width = 400; c.height = 160; const g = c.getContext("2d"); g.drawImage(im, 0, 0); const px = g.getImageData(0, 0, 400, 160).data, on = (x, y) => px[(y * 400 + x) * 4 + 3] > 128, rows = [];
    for (let y = 0; y < 160; y++) { let any = false; for (let x = 0; x < 400 && !any; x++) any = on(x, y); if (any && (!rows.length || rows[rows.length - 1][1] < y - 1)) rows.push([y, y]); else if (any) rows[rows.length - 1][1] = y; }
    return rows.map(([a, b]) => { const y = Math.round((a + b) / 2), out = []; for (let x = 0, from = -1; x <= 400; x++) { const o = x < 400 && on(x, y); if (o && from < 0) from = x; if (!o && from >= 0) { out.push([from / 10, (x - from) / 10]); from = -1; } } return out; }); };
  for (const id of ["ed-o-ld", "ed-o-ldl", "ed-o-dp"]) { const grid = document.getElementById(id), all = []; if (!seen(grid) || !grid.classList.contains("pn-grid")) continue;
    for (const t of grid.querySelectorAll(".pn-gt")) { const v = t.getAttribute("data-v"), svg = t.querySelector(".pn-gi > svg.ed-lic"); if (!svg) { if (v !== "none") bad.push(id + ": no line is drawn for " + v); continue; } wide[Math.round(svg.parentNode.getBoundingClientRect().width)] = 1;
      const rows = await marks(svg), m = rows[0] || []; const kinds = rows.map((r) => { const k = r.map((x) => (x[1] < 4 ? "." : x[1] < 11 ? "-" : "=")).join(""); for (let i = 1; i < k.length; i++) if (k === k.slice(0, i).repeat(k.length).slice(0, k.length)) return k.slice(0, i); return k; }).join("/"), gap = m.length > 1 ? m[1][0] - m[0][0] - m[0][1] : 0;
      if (id === "ed-o-dp" && v) { const P = D[v], u = m.length ? m[0][1] / P[0] : 0; if (m.length < 2 || !m.every((x, i) => near(x[1], P[(2 * i) % P.length] * u) && (!i || near(x[0] - m[i - 1][0] - m[i - 1][1], P[(2 * i - 1) % P.length] * u)))) bad.push(id + ": " + v + " is not drawn as it is: " + m.map((x) => x[1]).join(" ")); }
      all.push({ v, kinds, gap }); }
    all.forEach((a, i) => all.slice(i + 1).forEach((b) => { if (a.kinds === b.kinds && Math.max(a.gap, b.gap) < 2 * Math.min(a.gap, b.gap) + 0.01 && !(a.gap === 0 ^ b.gap === 0)) bad.push(id + ": " + (a.v || "as its kind") + " and " + (b.v || "as its kind") + " look alike"); })); }
  if (Object.keys(wide).length > 1) bad.push("the chips of the line drawings are not one width: " + Object.keys(wide).join(", ")); return bad; };

// the lines of a menu: the app's one menu's, and those a gallery of transitions or a list of sections holds in one (the set `pages`)
const LINES = ".mn-r, .pz-tr, [data-dsec], [data-sec]";
function make(o) { const { browser, raw } = o, SET = o.set, SETN = SETS[SET], fail = o.fail || (() => {}), SCREEN = Object.assign({ viewport: { width: 1440, height: 900 } }, o.phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 } : {}), FACE = { lang: o.lang || "", dark: !!o.dark };
  const w = (p, n) => p.waitForTimeout(n);
  const screen = async () => { const c = await browser.newContext(SCREEN); if (FACE.lang || FACE.dark) await c.addInitScript((f) => { try { if (f.lang) localStorage.setItem("portal.lang", f.lang); if (f.dark) localStorage.setItem("portal-theme", "dark"); } catch (e) {} }, FACE); return c; };
  // Edit pressed where it stands: on the bar, or on a phone a key of the three-line sheet; a thing pressed by the mouse, or by a finger
  const edit1 = async (p) => { if (await p.evaluate(() => { const b = document.getElementById("portal-edit"); return !!b && !b.hidden && b.getClientRects().length > 0; })) { await p.click("#portal-edit"); return; } await p.click("#portal-menu"); await w(p, 400); await p.click('#portal-menu-sheet .bm-t[data-for="portal-edit"]'); };
  const hit = (p, x, y) => (o.phone ? p.touchscreen.tap(x, y) : p.mouse.click(x, y));
  // where a state stands when it is no slide: a theme's page, the band, a new tile of the dashboard, a file taken in as a theme's cover
  const clickIn = (p, sel) => p.evaluate((s) => { const b = [...document.querySelectorAll(s)].find((x) => x.offsetWidth) || document.querySelector(s); if (b) b.click(); return !!b; }, sel);
  const feed = async (p, sel, file) => { await clickIn(p, sel); if (!(await p.waitForSelector('#bi-pop [data-way="up"]', { timeout: 6000 }).then(() => true, () => false))) return false; await clickIn(p, '#bi-pop [data-way="up"]'); await p.setInputFiles("#bi-file", file); return true; };
  const PNGF = { name: "mine.png", mimeType: "image/png", buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAwAAAAICAIAAABChommAAAAEUlEQVR42mM4IRdFEDGMKgIAjnN4AR4ZQGgAAAAASUVORK5CYII=", "base64") }, SVGF = { name: "mark.svg", mimeType: "image/svg+xml", buffer: Buffer.from(SVG.split(",")[1], "base64") }, TXTF = { name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("no picture") }, HTMF = { name: "second.html", mimeType: "text/html", buffer: Buffer.from(LIVE.replace("1F6FEB", "C81E5A")) };
  // a dashboard's own tiles and steps (`board`), put on the walk's dashboard before its page opens; a tile, or the strip, chosen by a press on it
  const BOARD = (a) => { try { if (localStorage.getItem("zz.pnboard")) return; localStorage.setItem("zz.pnboard", "1"); const v = { id: "vpn2caaa", name: "Mine", seen: a.all, items: a.board.items }; if (a.board.steps) v.steps = a.board.steps; localStorage.setItem("portal.widgets", JSON.stringify({ [a.key]: { v: 3, star: v.id, at: "#" + a.key, key: a.key, page: a.title, views: [v] } })); } catch (e) {} };
  const onBoard = (p, S) => p.evaluate((S) => { const A = PORTAL.shell.shown.host.shadowRoot, sec = !!document.querySelector("#ed-pb .pn-sec"); return S.pickT === "strip" ? !!A.querySelector(".wg-ssel") && sec && !!document.getElementById("pn-sec-steps") : !!A.querySelector('[data-wg="' + S.pickT + '"].wg-sel, [data-wg="' + S.pickT + '"].sel') || (sec && document.getElementById("ed-pb")._pnT === S.pickT); }, { pickT: S.pickT });
  const boarded = async (S) => { const c = await screen(); await WD.give(c); await c.addInitScript(BOARD, { all: WD.all, key: WD.key, title: WD.title, board: S.board }); const p = await c.newPage(), errs = []; p.on("pageerror", (e) => errs.push(e.message));
    await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw })); await p.goto("https://portal.test/index.html#" + WD.key); await p.waitForFunction(() => window.PORTAL && PORTAL.shell && PORTAL.shell.shown && PORTAL.shell.shown.host && PORTAL.shell.shown.host.shadowRoot.querySelector("[data-wg]"), null, { timeout: 60000 }); await w(p, 1500);
    await edit1(p); await p.waitForSelector("#ed-done", { timeout: 60000 }); await w(p, 800); await p.evaluate(LISTEN); return { c, p, errs, S }; };
  const pickBoard = async (T) => { const { p, S } = T; for (let i = 0; i < 3 && !(await onBoard(p, S)); i++) {
    const at = await p.evaluate((id) => { const A = PORTAL.shell.shown.host.shadowRoot, f = id === "strip" ? A.querySelector(".cv-steps, .wg-strip, [data-steps]") : A.querySelector('[data-wg="' + id + '"]'); if (!f) return null; f.scrollIntoView({ block: "center" }); const b = f.getBoundingClientRect(); return id === "strip" ? [b.right - 4, b.top + b.height / 2] : [b.left + b.width / 2, b.top + 10]; }, S.pickT);
    if (!at) break; await hit(p, at[0], at[1]); await w(p, 500); await p.evaluate((id) => { const b = document.getElementById("ed-pb"); if (b && b.querySelector(".pn-sec")) b._pnT = id; }, S.pickT); } };
  const stand = async (S) => { if (S.board) return boarded(S); const c = await screen(), W = S.place, tile = W === "pic" || W === "icon"; if (tile) await WD.give(c); const p = await c.newPage(), errs = [], T = { c, p, errs, S }; p.on("pageerror", (e) => errs.push(e.message));
    await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw })); const go = async (h) => { await p.goto("https://portal.test/index.html#" + h); await p.waitForFunction(() => window.PORTAL && PORTAL.shell && PORTAL.shell.themes && PORTAL.shell.hero, null, { timeout: 60000 }); await w(p, 1200); };
    if (tile) { await go(WD.key); await edit1(p); await p.waitForSelector("#ed-done", { timeout: 60000 }); await w(p, 800); await p.evaluate(LISTEN);
      if (W === "pic") { if (!(await feed(p, "#ed-tool-pic", { name: "first.png", mimeType: "image/png", buffer: Buffer.from(PIC.split(",")[1], "base64") }))) fail(S.name + ": no file was asked for"); } else { await clickIn(p, "#ed-tool-icon"); await p.waitForSelector("#icp-g .icp-t", { timeout: 9000 }); await p.dblclick("#icp-g .icp-t"); }
      await p.waitForFunction((k) => !!document.getElementById("pn-sec-" + k), W, { timeout: 15000 }); await w(p, 600);
      if (S.on === "empty") { await p.evaluate((k) => { PORTAL.editor.current().kept(); const all = JSON.parse(localStorage.getItem("portal.widgets")), it = all[k].views[0].items.filter((x) => x.kind === "pic")[0]; delete it.ob; localStorage.setItem("portal.widgets", JSON.stringify(all)); }, WD.key); const e2 = await p.context().newPage(); await p.close(); T.p = e2; e2.on("pageerror", (e) => errs.push(e.message)); await e2.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw }));
        await e2.goto("https://portal.test/index.html#" + WD.key); await e2.waitForFunction(() => window.PORTAL && PORTAL.shell && PORTAL.shell.themes, null, { timeout: 60000 }); await w(e2, 1200); await edit1(e2); await e2.waitForSelector("#ed-done", { timeout: 60000 }); await w(e2, 800); await e2.evaluate(LISTEN); return T; } S.ids = await p.evaluate(() => [...document.querySelectorAll("#ed-over .ed-o.on")].map((x) => x.getAttribute("data-id"))); return T; }
    await go("home"); await p.evaluate(LISTEN);
    if (W === "band") { await p.evaluate(() => { const r = document.querySelector("[data-view=home]").shadowRoot; r.querySelector("header.brand.front").classList.add("pen-on"); r.getElementById("hero-pen").click(); }); await p.waitForFunction(() => { const e = document.getElementById("ed"); return !!e && e.hasAttribute("data-hero") && !!document.querySelector("#ed-over .ed-o"); }, null, { timeout: 15000 }); await w(p, 700); return named(T); }
    const page = /main/.test(W) ? "main" : "cover", edit = async () => { await p.evaluate(async () => { const T = PORTAL.shell.themes; await T.edit(T.list().def); }); await p.waitForSelector("#ed", { timeout: 20000 }); await w(p, 500); await clickIn(p, '#ed [data-sect="slides"]'); await w(p, 300); await clickIn(p, "#ed-th-" + page); await w(p, 400); };
    await edit();
    if (/^file:/.test(W)) { await p.evaluate(() => PORTAL.panel.whole()); if (!(await feed(p, "#ed-end-upload-upload", { name: W.slice(5) + ".pptx", mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation", buffer: fs.readFileSync(path.join(ROOT, "tests", "templates", W.slice(5) + ".pptx")) }))) fail(S.name + ": no file was asked for");
      await p.waitForFunction((id) => !!document.querySelector('#ed-over .ed-o[data-id="' + id + '"]'), S.ids[0], { timeout: 30000 }); await w(p, 1500); }
    if (S.on) { await moved(p); await p.click("#ed-done"); await w(p, 1500);      // a thing the page holds only as a person made it: a place for content, a footer, a line kept as a drawing of its file; put on the theme as it is kept, then the page opened again
      await p.evaluate(async ([on, page]) => { const T = PORTAL.shell.themes, id = T.list().def, t = await T.load(id), v = t.values, C = PORTAL.canvas, cv = v.canvas = C.clean(v.canvas || {}, "theme") || { v: 2 }; const L = cv[page].objs;
        if (on === "box") L.push({ id: "o0pn2bx1", k: "box", x: 0.7, y: 4.4, w: 3, h: 1.2 }); if (on === "foot") L.push({ id: "ofooter1", k: "text", ft: "day", x: 1.2, y: 5.2, w: 3, h: 0.2, paras: [{ t: "Our footer" }], f: { pt: 9, c: "grey", an: "m", pad: 0, wrap: "none", fit: "shrink" } });
        if (on === "line") L.forEach((q, i) => { if (q.id === "o000003f") L[i] = { id: q.id, k: "art", sp: q.sp, x: q.x, y: q.y, w: q.w, h: q.h }; });
        await T.save(id, v, t.rec, { files: false }); }, [S.on, page]); await p.reload(); await p.waitForFunction(() => window.PORTAL && PORTAL.shell && PORTAL.shell.themes, null, { timeout: 60000 }); await w(p, 1200); await p.evaluate(LISTEN); await edit(); }
    return named(T); };
  // "logo" in a state's ids: the first logo box of the page, whatever its id
  const named = async (T) => { const id = T.S.ids[0]; if (id === "logo") { const n = await T.p.evaluate(() => { const f = document.querySelector('#ed-over .ed-o[data-k="logo"]'); return f ? f.getAttribute("data-id") : ""; }); if (n) { T.S.ids = [n]; T.S.names = Object.assign({}, NM, { [n]: "logo" }); } else fail(T.S.name + ": no logo box stands there"); } return T; };
  const moved = async (p) => { await p.evaluate(() => { const o = document.getElementById("ed-over"); if (o) o.focus(); }); await p.keyboard.press("Control+a"); await w(p, 150); await p.keyboard.press("ArrowRight"); await w(p, 150); await p.keyboard.press("ArrowLeft"); await w(p, 900); await p.keyboard.press("Escape"); await w(p, 200); };
  const PG = SET === "pages" ? PAGES.make({ screen, edit1, feed, clickIn, w, raw, fail, LISTEN, PPTX: (n) => ({ name: n + ".pptx", mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation", buffer: fs.readFileSync(path.join(ROOT, "tests", "templates", n + ".pptx")) }) }) : null;
  const open = async (S) => { if (PG) return PG.open(S); S = Object.assign({}, S); if (S.place) return stand(S); const T = await openSlide(S); return S.ids && S.ids[0] === "logo" ? named(T) : T; };
  const openSlide = async (S) => { const c = await screen(); if (S.dash || SET === "living" || /^pn2(fig|tc)$/.test(S.sl)) await WD.give(c); await c.addInitScript(SEED, SETN.things); const p = await c.newPage(), errs = []; p.on("pageerror", (e) => errs.push(e.message));
    const key = S.dash ? WD.key : "slide-" + S.sl; await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw })); await p.goto("https://portal.test/index.html#" + key); await p.waitForFunction(() => window.PORTAL && PORTAL.shell && document.getElementById("portal-edit") && (!document.getElementById("portal-edit").hidden || (document.getElementById("portal-menu") || { hidden: true }).hidden === false), null, { timeout: 60000 }); await w(p, S.dash ? 1500 : 600);
    await edit1(p); await p.waitForSelector(S.dash ? "#ed-done" : (S.ids || [])[0] === "logo" ? '#ed #ed-over .ed-o[data-k="logo"]' : '#ed #ed-over .ed-o[data-id="' + (S.each ? S.each[0][1] : S.ids[0]) + '"]', { timeout: 60000 }); await w(p, S.dash ? 800 : 500); await p.evaluate(LISTEN);
    if (S.dash) { await p.click("#ed-tool-shape"); await p.waitForSelector('#ed-menu [data-do="sh-rect"]', { timeout: 8000 }); await p.click('#ed-menu [data-do="sh-rect"]'); await p.waitForFunction(() => !!document.getElementById("pn-sec-shlook"), null, { timeout: 15000 }); await w(p, 500); }
    return { c, p, errs, S }; };
  // the things of the state chosen as a person does: a press on the first, the others with Shift; nothing when they are chosen already
  const AT = (id) => { const f = document.querySelector('#ed-over .ed-o[data-id="' + id + '"]'); if (!f) return null; const b = f.getBoundingClientRect(), ln = f.hasAttribute("data-line"); return ln ? [b.left + b.width / 2, b.top + b.height / 2] : [b.left + 6, b.top + 6]; };
  const SPOT = (id) => { const f = document.querySelector('#ed-over .ed-o[data-id="' + id + '"]'); if (!f) return null; const r = f.getBoundingClientRect(), S0 = document.getElementById("ed-room").getBoundingClientRect(); for (let i = 1; i < 20; i++) for (let j = 1; j < 20; j++) { const x = r.left + r.width * i / 20, y = r.top + r.height * j / 20, n = x < S0.right && y > S0.top ? document.elementFromPoint(x, y) : null; if (n && n.closest(".ed-o") === f) return [x, y]; } return [r.left + r.width / 2, r.top + r.height / 2]; };
  const pick = async (T) => { const { p, S } = T; if (PG) return PG.pick(T); if (S.dash) return; if (S.board) return pickBoard(T);
    if (S.on === "empty") { if (await p.evaluate(() => !!document.getElementById("pn-sec-pic"))) return; const at = await p.evaluate(() => { const all = [...document.querySelectorAll("*")].map((n) => n.shadowRoot).filter(Boolean), f = all.map((r) => [...r.querySelectorAll("[data-wg]")].pop()).filter(Boolean)[0]; if (!f) return null; f.scrollIntoView({ block: "center" }); const b = f.getBoundingClientRect(); return [b.left + b.width / 2, b.top + 12]; }); if (at) await hit(p, at[0], at[1]); await p.waitForFunction(() => !!document.getElementById("pn-sec-pic"), null, { timeout: 6000 }).catch(() => {}); return; }
    if (SET === "pictures" || SET === "living") { const alone = () => p.evaluate((id) => { const f = [...document.querySelectorAll("#ed-over .ed-o.on")]; return f.length === 1 && f[0].getAttribute("data-id") === id && !!document.querySelector("#ed-pb .pn-sec"); }, S.ids[0]); if (await alone()) return;
      await p.evaluate(() => { const o = document.getElementById("ed-over"); if (o) o.focus(); }); await p.keyboard.press("Escape"); await w(p, 120); for (let i = 0; i < 3 && !(await alone()); i++) { const r = await p.evaluate(SPOT, S.ids[0]); if (!r) break; await hit(p, r[0], r[1]); await w(p, 400); } return; } const on = await p.evaluate((ids) => { const f = [...document.querySelectorAll("#ed-over .ed-o.on")].map((x) => x.getAttribute("data-id")); return ids.every((i) => f.includes(i)) && (ids.length > 1 ? f.length === ids.length : true) && !!document.querySelector("#ed-pb .pn-sec"); }, S.ids); if (on) return;
    await p.keyboard.press("Escape"); await w(p, 120); for (let i = 0; i < S.ids.length; i++) { const r = await p.evaluate(AT, S.ids[i]); if (!r) continue; if (i) await p.keyboard.down("Shift"); await hit(p, r[0], r[1]); if (i) await p.keyboard.up("Shift"); await w(p, i < S.ids.length - 1 ? 150 : 450); } };
  const whole = (p) => p.evaluate(() => { PORTAL.panel.whole(); for (let i = 0; i < 3; i++) document.querySelectorAll("#ed-pb .pn-fold[aria-expanded=false]").forEach((b) => { if (b.getClientRects().length) b.click(); }); });
  const press = async (p, sel) => { const ok = await p.evaluate((s) => { const e = document.querySelector(s); if (!e || e.disabled || e.getAttribute("aria-disabled") === "true" || !e.getClientRects().length) return false; e.click(); return true; }, sel); if (ok) await w(p, 50); return ok; };
  const shut = async (p) => { for (let i = 0; i < 3; i++) { const open = await p.evaluate(() => [...document.querySelectorAll(".mn, dialog[open], .pz-card, #cw, .ed-gal")].some((x) => x.getClientRects().length)); if (!open) return; await p.keyboard.press("Escape"); await w(p, 120); } };
  const menuLine = (p, n) => p.evaluate(([n, L]) => { const m = [...document.querySelectorAll(".mn")].filter((x) => x.getClientRects().length).pop(), r = m ? (typeof n === "string" ? [m.querySelector('[data-v="' + n + '"]')] : [...m.querySelectorAll(L)].filter((x) => x.getClientRects().length))[typeof n === "string" ? 0 : n] : null; if (!r || r.getAttribute("aria-disabled") === "true") return false; r.click(); return true; }, [n, LINES]);
  // dressed: what brings the rows that only show when they apply ("menu <button> <n or a value>", "feed <row> <png|svg|dark>", "<a colour> white", "type <field> <words>")
  const dress = async (T) => { const p = T.p; await pick(T); await whole(p); const no = [];
    for (const s of T.S.dress || []) { await whole(p); const fd = /^feed (\S+) (png|svg|dark)$/.exec(s), cl = /^(#\S+) (white)$/.exec(s); if (fd) { if (!(await feed(p, "#" + fd[1] + "-upload, #" + fd[1] + "-replace", fd[2] === "svg" ? SVGF : fd[2] === "dark" ? { name: "dark.svg", mimeType: "image/svg+xml", buffer: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60" viewBox="0 0 120 60"><circle cx="60" cy="30" r="22" fill="#01202E"/></svg>') } : PNGF))) no.push(s); await w(p, 1200); continue; }
      if (cl) { if (!(await press(p, cl[1]))) { no.push(s); continue; } await w(p, 250); await p.fill("#cw-hex", "#FFFFFF"); await p.click("#cw-ok"); await w(p, 900); continue; }
      const ty = /^type (\S+) (.+)$/.exec(s); if (ty) { await p.fill("#" + ty[1], ty[2]); await p.evaluate(() => document.activeElement.blur()); await w(p, 900); continue; }
      const m = /^menu (\S+) (\S+)$/.exec(s); if (!(await press(p, m ? m[1] : s))) { no.push(s); continue; } await w(p, 250); if (m) { if (!(await menuLine(p, /^\d+$/.test(m[2]) ? +m[2] : m[2]))) no.push(s); await w(p, 400); } }
    await whole(p); await w(p, 300); return no; };
  return { open, pick, whole, press, shut, menuLine, dress, moved, feed, clickIn, w, PNGF, SVGF, TXTF, HTMF };
}
module.exports = { SETS, NM, PIC, SVG, GIF, LISTEN, DRAWN, LINES, KEPT: PAGES.KEPT, make };
