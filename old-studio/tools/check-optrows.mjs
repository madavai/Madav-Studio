// A chart's options as rows of the one panel (step EN7, observation 459, row 7 of the audit; the owner: "Same cards as panel"):
// node tools/check-optrows.mjs
// templates/views/lib/widgets/optrows.js (PORTAL.optRows) against a stand-in page: what each kind of row of `optsOf` becomes in the
// panel (its control, its key, its id, its hint), which rows and cards are left out, what a card's head says, how a list opens by the
// place's own way and what a choice writes. Then the source: the editing screen's makers and the window "A new chart" are calls of it,
// and the window's own fields are gone. That the window and the right panel show the same cards on the page is the walk's block "EN7".
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || said == null ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = read("views/lib/widgets/optrows.js"), J = JSON.stringify, bare = (s) => s.replace(/^\s*\/\/.*$/gm, "");
check(!/localStorage|innerHTML|optsOf\(|setKey\(|kpiHost|\.form\b/.test(bare(SRC)), "it holds no rule of a chart, keeps nothing and writes no markup: rows in, the panel's rows out");
check(/^PORTAL\.optRows = \(function \(\) \{\n  \/\*app<\*\/[\s\S]*\/\*>app\*\/\n\}\)\(\);\s*$/.test(bare(SRC.replace(/^\s*\/\* DOOR\b[\s\S]*?\*\/\n/, "")).trim()), "the whole of it stands between the app's marks: a downloaded file carries none of it");

// ---- a stand-in page: elements with children, attributes and ears; a menu and a list of values to tick that say what they were asked
class N {
  constructor(tag) { this.tagName = tag.toUpperCase(); this.children = []; this.at = {}; this.ears = {}; this.words = ""; this.hidden = false; }
  setAttribute(k, v) { this.at[k] = String(v); } getAttribute(k) { return k in this.at ? this.at[k] : null; } removeAttribute(k) { delete this.at[k]; }
  appendChild(k) { this.children.push(k); return k; } set textContent(t) { this.words = String(t); this.children = []; } get textContent() { return this.words + this.children.map((k) => k.textContent).join(""); }
  all() { return this.children.flatMap((k) => [k, ...k.all()]); } querySelectorAll(q) { return this.all().filter((n) => n.tagName === q.toUpperCase()); }
  addEventListener(t, f) { (this.ears[t] = this.ears[t] || []).push(f); } fire(t) { (this.ears[t] || []).forEach((f) => f({ type: t })); } click() { this.fire("click"); } focus() { D.on = this; }
}
const D = { on: null, createElement: (t) => new N(t), createElementNS: (ns, t) => new N(t) };
const asked = { menu: [], ticks: [], shut: 0, boxed: [] };
const P = { menu: { of: () => null, shut: () => { asked.shut++; }, box: (o) => { asked.boxed.push(o.role); } }, ticks: { open: (o) => { asked.ticks.push(o); return o.open({ ticks: true }); } }, shell: { lang: { t: (s) => s === "Search" ? "Chercher" : s === "All" ? "Tous" : s, now: () => "fr" } } };
new Function("PORTAL", "document", SRC)(P, D); const R = P.optRows;
check(R && Object.keys(R).join() === "pick,rows,cards,chosen", "PORTAL.optRows gives pick, rows, cards and what is chosen, nothing else");

// ---- one row of each kind, as `optsOf` says them
const ICON = ["M1 1h2"], NOW = {
  m: { k: "m", label: "Measure", kind: "pick", v: "cost", opts: [["cost", "Cost"], ["fte", "People", "People (FTE)"]], hint: "What is counted" },
  "f.coe": { k: "f.coe", label: "CoE", kind: "multi", many: "CoEs", own: true, says: ["Data", "Web", "SAP"], opts: () => [["Data", "Data", 12], ["Web", "Web", 7]] },
  look: { k: "look", label: "Drawn", kind: "seg", v: "", opts: [["", "Flat", ICON], ["3d", "3D", ICON]] },
  sort: { k: "sort", label: "Order", kind: "seg", v: "v", opts: [["v", "Largest first"], ["n", "By name"]] },
  nf: { k: "nf", label: "Figures", kind: "seg", v: "", opts: [["", "As the page", "1,234"], ["k", "Thousands", "1k"], ["m", "Millions", "1M"]] },
  lab: { k: "lab", label: "Figures on the chart", kind: "switch", v: true },
  target: { k: "target", label: "Target", kind: "num", v: null, place: "No target", hint: "A line across the chart" },
  note: { k: "note", label: "Text", kind: "text", v: "", max: 600, lines: 4, place: "What it is about" },
  keep: { k: "keep", label: "Named measure", kind: "act", words: "Keep it" },
  ap: { k: "ap", label: "Stands apart", kind: "switch", v: false, idle: true },
  gone: { k: "gone", label: "Does not apply", kind: "pick", v: "", opts: [], off: true },
  odd: { k: "odd", label: "A kind of tomorrow", kind: "dial", v: 1 },
};
const io = { pre: "ch.", id: (k) => "x-" + k.replace(/[^a-z0-9]+/gi, "-"), now: (k) => NOW[k], menu: (b, key, m) => { asked.menu.push([b, key, m]); return m; } };
const rows = R.rows({ id: "what", rows: Object.keys(NOW).map((k) => NOW[k]) }, io), by = {}; rows.forEach((r) => { by[r.key] = r; });
check(rows.map((r) => r.key + ":" + r.ctl).join() === "ch.m:custom,ch.f.coe:custom,ch.look:seg,ch.sort:seg,ch.nf:seg,ch.lab:switch,ch.target:num,ch.note:text,ch.keep:button,ch.ap:switch",
  "each kind of row becomes the panel's own control, in the description's order; a row that does not apply (`off`) and a kind it does not know are not shown", rows.map((r) => r.key + ":" + r.ctl).join());
const greyed = by["ch.ap"].off(); NOW.ap.idle = false; check(greyed === true && by["ch.ap"].off() === false && !by["ch.lab"].off, "a switch that waits for another row stands greyed until that row says so, never left out: a list open from the other row keeps its key (step FL1b)");
check(rows.every((r) => r.key.indexOf("ch.") === 0 && r.label) && by["ch.look"].id === "x-look" && by["ch.target"].id === "x-target" && by["ch.keep"].id === "x-keep",
  "a row's key starts with what the place hands (`pre`), its id is the place's own (`id`), its name the description's");
check(by["ch.m"].hint === "What is counted" && by["ch.target"].hint === "A line across the chart" && by["ch.lab"].hint === undefined, "what a row explains is said on hover: its hint goes along for every kind");
check(by["ch.look"].only === true && J(by["ch.look"].opts[1]) === J(["3d", "3D", ICON, null, true]) && J(by["ch.sort"].opts) === J([["v", "Largest first"], ["n", "By name"]]) && !by["ch.sort"].only,
  "a short choice is the one rail: drawn where every choice has a drawing, in words otherwise", J(by["ch.look"]) + J(by["ch.sort"]));
check(by["ch.nf"].tiles === true && by["ch.nf"].small === true && by["ch.nf"].cols === 3 && by["ch.nf"].opts[1][0] === "k" && by["ch.nf"].opts[1][1] === "Thousands" && by["ch.nf"].opts[1][2]().textContent === "1k",
  "three or more choices that write something are small tiles showing what they write (\"1k\"), named on hover");
check(by["ch.lab"].words === "Figures on the chart" && by["ch.target"].none === true && by["ch.target"].place === "No target" && by["ch.note"].max === 600 && by["ch.note"].lines === 4 && by["ch.note"].place === "What it is about",
  "a switch, a figure (empty allowed, its hint in the field) and a text (its length, several lines where the description says so)");
const kept = []; by["ch.keep"].act({ set: (k, v) => kept.push([k, v]) }); NOW.keep.words = "Forget it";
check(by["ch.keep"].words() === "Forget it" && J(kept) === J([["ch.keep", 1]]), "a button says what it does as the chart stands now, and its press is one write of its key");

// ---- a list: one chosen from a menu by the place's own way of opening one, several ticked in the one list of values to tick
const state = { "ch.m": "cost", "ch.f.coe": ["Web"] }, wrote = [], ctx = { get: (k) => state[k], set: (k, v) => { wrote.push([k, J(v)]); state[k] = v; } };
let painter = null; const b = by["ch.m"].make(ctx, (f) => { painter = f; }); painter();
check(b.tagName === "BUTTON" && b.at.id === "x-m" && b.at["aria-haspopup"] === "menu" && b.textContent === "Cost" && b.at["aria-label"] === "Measure : Cost", "a list's field is a button that says the chosen value, named with its row (in the language's own way)", J(b.at) + b.textContent);
b.click(); const m1 = asked.menu[0], lines = m1[2].box.children.filter((n) => n.tagName === "BUTTON");
check(asked.menu.length === 1 && m1[0] === b && m1[1] === "ch.m" && asked.boxed.join() === "dialog" && lines.map((n) => n.at["data-v"] + ":" + n.textContent + (/mn-on/.test(n.at.class) ? "*" : "")).join() === "cost:Cost*,fte:People",
  "a press opens the list by the place's own way (`io.menu`): a line a value, the chosen one ticked", lines.map((n) => n.at["data-v"] + ":" + n.textContent + ":" + n.at.class).join());
lines[1].click(); painter();
check(J(wrote) === J([["ch.m", '"fte"']]) && asked.shut === 1 && D.on === b && b.textContent === "People (FTE)", "a line pressed writes its value once, shuts the list and gives the field the focus back; the field says the value's own long name", J(wrote) + b.textContent);
NOW.big = { k: "big", label: "By", kind: "pick", v: "", opts: Array.from({ length: 13 }, (x, i) => ["d" + i, "Grouping " + i]) };
const big = R.rows({ id: "by", rows: [NOW.big] }, io)[0].make({ get: () => "", set: () => {} }, () => {}); big.click();
check(asked.menu[1][2].box.children[0].tagName === "INPUT" && asked.menu[1][2].box.children[0].at.type === "search" && asked.menu[1][2].box.children[0].at.placeholder === "Chercher" && asked.menu[1][2].focus === "field",
  "a list of more than twelve has a search over it, in the reader's language, the cursor in it");
let p2 = null; const t = by["ch.f.coe"].make(ctx, (f) => { p2 = f; }); p2();
check(t.textContent === "Data, Web +1" && t.at.translate === undefined && t.children[0].at.translate === "no", "several ticked: the field names the first two and counts the rest, in the user's own words", t.textContent + J(t.children[0].at));
t.click(); const tk = asked.ticks[0];
check(asked.ticks.length === 1 && tk.by === t && tk.many === "CoEs" && tk.own === true && J(tk.list) === J([["Data", 12, "Data"], ["Web", 7, "Web"]]) && asked.menu[2][1] === "ch.f.coe" && asked.menu[2][2].ticks === true,
  "a press opens the one list of values to tick (PORTAL.ticks), each value with its figure, by the place's own way of opening a list", J(tk.list));
tk.toggle("Data"); tk.toggle("Web"); const two = J(state["ch.f.coe"]); tk.clear();
check(tk.on("Web") === false && two === J(["Data"]) && J(wrote.slice(1)) === J([["ch.f.coe", '["Web","Data"]'], ["ch.f.coe", '["Data"]'], ["ch.f.coe", "[]"]]), "a tick writes the ticked values at once, Clear writes none", J(wrote));
NOW["f.coe"].says = []; p2(); check(t.textContent === "Tous", "nothing ticked says \"All\", in the reader's language", t.textContent);

// ---- the cards
const first = [{ ctl: "colour", key: "f.acc", label: "Colour" }], SECS = { what: { id: "what", title: "What it counts", rows: [NOW.m] }, filt: { id: "filt", title: "Filters of its own", fold: true, says: "1 filter on", rows: [NOW["f.coe"]] },
  none: { id: "none", title: "Nothing applies", rows: [NOW.gone] }, look: { id: "look", title: "Look", fold: true, rows: [NOW.look] } };
const cards = R.cards([SECS.what, SECS.filt, SECS.none, SECS.look], io, first, (id) => SECS[id]);
check(cards.map((c) => c.id + ":" + c.title + ":" + c.fold + ":" + c.rows.length).join() === "ch-what:What it counts:false:1,ch-filt:Filters of its own:true:1,ch-look:Look:true:2",
  "a section is a card of the panel (`ch-<id>`), folded where the description says so; a section none of whose rows applies is no card", cards.map((c) => c.id + ":" + c.fold + ":" + c.rows.length).join());
SECS.filt.says = "2 filters on";
check(!cards[0].summary && cards[1].summary() === "2 filters on" && cards[2].rows[0].key === "f.acc" && cards[2].rows[1].key === "ch.look", "a card's head says what the section says as it stands now; a place's own rows stand first in Look");
const lone = R.cards([SECS.what], io, first, (id) => SECS[id]), bareCards = R.cards([], io, first, () => null);
check(lone.map((c) => c.id).join() === "ch-what,ch-look" && lone[1].fold === true && bareCards.length === 1 && bareCards[0].fold === false && R.cards(null, io, null, null).length === 0,
  "a chart with no Look section gets one for a place's own rows (open when it is the only card); nothing in, nothing out");

// ---- the source: one maker, asked by the editing screen and by the window
const all = (dir) => fs.readdirSync(path.join(ROOT, "templates", dir), { withFileTypes: true }).flatMap((e) => e.isDirectory() ? all(dir + "/" + e.name) : /\.js$/.test(e.name) ? [(dir + "/" + e.name).replace(/^\.\//, "")] : []);
const makers = all(".").filter((f) => /^\s*PORTAL\.optRows\s*=/m.test(read(f)));
check(makers.join() === "views/lib/widgets/optrows.js" && read("views/lib/widgets/parts.txt").split("\n").filter((l) => l.trim() === "optrows.js").length === 1, "PORTAL.optRows is made in one file, a part of the KPI engine listed once", makers.join());
const DRAW = read("editor/drawing.js"), PANE = read("editor/pane.js"), OPT = read("views/lib/widgets/options.js"), HAND = read("views/lib/widgets/hand.js");
check(/function chMenuRow\([^)]*\) \{ return P\.optRows\.pick\(chIo\(\), /.test(DRAW) && /function chOptRows\(sec, nowOf, pre, idPre\) \{ return P\.optRows\.rows\(sec, chIo\(nowOf, pre, idPre\)\); \}/.test(DRAW) && /function optCards\([^)]*\) \{ return P\.optRows\.cards\(secs, chIo\(nowOf, pre, idPre\), first, secOf\); \}/.test(PANE),
  "the editing screen's makers of a chart's rows and cards are calls of it (`chMenuRow`, `chOptRows`, `optCards`): they hand only their keys, ids and how a list opens");
const win = OPT.slice(OPT.indexOf("function openWin("));
check(OPT.indexOf("function openWin(") > 0 && /PORTAL\.panel\.build\(cards, PORTAL\.optRows\.cards\(SL, io, O\.cards \? \{\} : null, [^\n]*?\), ctx, \{ kind: "tile-chart" \}\)/.test(win) && /O\.cards \? \[[^\n]*?\.concat\(O\.cards\) : O\.secs/.test(win) && /told = setKey\(d, k, v\)/.test(win),
  "Create a chart (and the engine's own window) builds the panel's own cards from the same rows, and a choice is written by the engine's one `setKey`");
const ids = (OPT + HAND).match(/["']#?wg-f-[a-z0-9-]*["']/g) || [];
check(ids.sort().join() === '"wg-f-","wg-f-said","wg-f-title"' && /fromF = F \? PORTAL\.farField\(/.test(win) && !/function (field|group|fopen|moreBox|chips)\(/.test(bare(win)) && !/function stepped\(/.test(HAND) && !/h\("select"/.test(bare(win)),
  "the window's own fields are gone: what is left is its steps before the options (the title, the data source by PORTAL.farField, what a switch said)", ids.join());

console.log(bad ? "\n" + bad + " check(s) failed" : "\nall passed");
process.exit(bad ? 1 : 0);
