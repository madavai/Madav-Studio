// What every chart could do before its panel was rebuilt, and that it still does (step CP1; the owner, 23 December 2026: "What I don't want
// to remove is the functionalities that we have: 3D, look and feel, and all those capabilities"). The list is tests/charts-before.json, read
// from the app itself as it stood at 7c6d2f27, before any line of CP1; the pivot's own entry from dc069a42, its first part (step PT1a), which held
// every option it had (a figure of it is a cell now, one of which a Tab reaches, and what it holds is kept as `pv` as well):
//
//   node tools/charts-before.js [<page>]              every entry of the list found again on that page and doing the same (the checks' page)
//   node tools/charts-before.js <page> --write        the list written from that page (once, from the page as it stood; never to make a check pass)
//   node tools/charts-before.js <page> --against <before>   two built pages side by side: every form, flat and 3D, light and dark, compared
//                                                     picture by picture; those that differ are laid into --pics <folder>
//
// The list, on the walk's own dashboard (tools/walkdash.js): `states`, the ways a chart is set up here (by shop, by month, split, by two);
// `forms`: a form's name, the forms it can become, and in each state it takes: `d` what is kept, `press` how many of its marks can be pressed,
// `draw` its drawing, `rows`: an option's key -> { card, label, kind, v: its choices, n: [where a choice does more than set its own key, or is
// refused: what it changes], draw: the drawings of all its choices }. `dots`: the three dots' entries in each place. An option that did not apply
// is not listed; one that has come since is no fault. The card an option stands in is told, not held: CP1 lays the cards anew.
// A drawing is told by its shapes and words alone (tags, classes, places, sizes, colours, text), never by an id, a name for a reader or data, nor by
// which figures found no room (`v-off`: measured on the page).
// Step CP1b (C43) wrote 285 choices of the list anew, named one by one: Figures off and Millions, which the list itself held as doing nothing on some forms, act there now; no drawing of a chart as it was kept, no page and no presentation file differed.
// Then (C3, C7) 103 more: By name orders the colours of a split too, split bars take a rate or an average side by side, and the refusal of a stacked one names them.
// The reviewer of #1333 let 98 more follow (comment 8086028009), no drawing of a kept chart among them: 92 choices leave the mark `act` beside what they set (widgets/lines.js, `idleOut`), 6 drawings of bars bear it as a class. The entry sun / two / sort keeps its place and loses By name, which moves nothing there.
"use strict";
const fs = require("fs"), path = require("path"), { chromium } = require("playwright"), WD = require("./walkdash.js");
const ROOT = path.join(__dirname, ".."), FILE = path.join(ROOT, "tests", "charts-before.json"), A = process.argv.slice(2), arg = (n) => { const i = A.indexOf(n); return i < 0 ? "" : A[i + 1]; };
const page = A[0] && !/^--/.test(A[0]) ? path.resolve(A[0]) : require("./testpage.js").file(), GONE = /^(vs|vsup)$/;      // the portal's own Budget leaves with step BU1 (observation 485): never held here
// the pivot built by dragging (step PT1, second part): what a pivot counts, groups by and keeps stands in its boxes and in the card of the part in
// hand, no longer as option rows; Figures and Legend did nothing for a table and are not shown for one (the reviewer's F82). Brought up to date by
// hand in the list, with these reasons: its Highlight's drawings (figures on a scale in the text's colour, an open group's row out of it, F75) and
// its place in a presentation file (one picture of the table, whole rows and columns, what is left out counted, F68: its words stand in the picture).
// A tile's filter of its own is said on a line under the drawing, no longer among the words under its title, and no more in place of a figure's period
// (step FL1b, point B29, as the mock the owner approved): the drawings of the rows `f.*` brought up to date by hand, after the same list read from both
// pages without those words was the same in every other drawing.
// Its downloaded page since the ten's step PT1b: the pivot is worked out there, so its funnels, Add a filter and its foot stand in the page as in the app (V22).
const BOXED = { pivot: /^(m|n|df|pas|top|sort|split|lo\.m|dim\..+|more\..+|lab|leg)$/ };
// ---- run in the page: what one description draws, and what every option of it does. `was`: the list's own descriptions, asked again; without it they are made here
// since step CP1a a word of a legend can be pressed (point C4): a class and a press more, taken off here, so that the rest is still held as it was; a map's
// figures are written as large as can be read (F218) and a tile that stands in the downloaded page wears its panel's width: the entries of the map, and of
// the figures in a row in the page, were brought up to date for these two alone
// The land was mended since the list was read (F175: a white strip through the north, engine/ingest/worldmap.py `cut`): today's land is told as the land of
// before, worked out here from the same source uncut, so a map that differs by anything else still shows
const LAND = (() => { const py = "import json,sys;sys.path.insert(0,'.');from engine.ingest import worldmap as w;from engine.paths import ASSETS;r=[x for x in w.rings(json.loads((ASSETS/'geo'/'land-110m.json').read_text(encoding='utf-8'))) if max(p[1] for p in x)>-60];print(json.dumps([''.join(w.line(q,True) for x in r for q in w.cut(x)),''.join(w.line(x,True) for x in r)]))";
  const got = JSON.parse(require("child_process").execFileSync(process.platform === "win32" ? "python" : "python3", ["-c", py], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 24 })), W = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "worldmap.json"), "utf8")).width;
  return got.map((l) => l.split(/(?=M)/).filter((q) => { const xs = (q.match(/-?\d+(\.\d+)?(?=,)/g) || []).map(Number); return !xs.length || Math.max(...xs) - Math.min(...xs) < W * 0.8; }).join("")); })();      // (as PORTAL.land hands it on)
const TOLD = ("" + ((n0) => { const LD = "LAND"; const KEEP = ["class", "d", "x", "y", "x1", "x2", "y1", "y2", "cx", "cy", "r", "rx", "ry", "width", "height", "points", "transform", "viewBox", "style", "fill", "stroke", "offset", "stop-color", "text-anchor", "stroke-dasharray", "colspan", "rowspan"];
  const told = (n) => { if (n.nodeType === 3) return n.nodeValue; if (n.nodeType !== 1) return ""; return "<" + n.tagName.toLowerCase() + KEEP.map((k) => (n.hasAttribute(k) && !(k === "class" && n.className === "wg-lk") ? " " + k + "=" + (n.getAttribute(k) === LD[0] ? LD[1] : n.getAttribute(k)).replace(/url\([^)]*\)/g, "url()").replace(/ ?\b(v-off|ax-off|ax-m|wg-lk)\b/g, "") : "")).join("") + ">" + [...n.childNodes].map(told).join("") + "</>"; };
  const s = typeof n0 === "string" ? n0 : told(n0); let a = 5381, b = 52711; for (let i = 0; i < s.length; i++) { a = (a * 33) ^ s.charCodeAt(i); b = (b * 31) ^ s.charCodeAt(i); } return ((a >>> 0).toString(36) + (b >>> 0).toString(36)).slice(0, 9); })).replace('"LAND"', () => JSON.stringify(LAND));
const READ = (was) => {
  const E = PORTAL.kpiLiveOf().eng[WD.key], M = WD.sales, S = { shop: { dims: ["d0"] }, land: { dims: ["d1"] }, month: { dims: ["month"] }, split: { dims: ["d0"], split: "d1" }, monthsplit: { dims: ["month"], split: "d1" }, two: { dims: ["d0", "d1"] } };
  // forms that are made from no other chart, or need something first
  const goal = { target: 2000000 }, OWN = { figure: { alone: {}, goal }, gauge: { goal }, spark: { alone: {} }, bullet: { goal }, bubble: { land: { dims: ["d1"], m2: "m1", mz: "m2" } }, score: { alone: {}, more: { more: [{ m: "m1" }] } }, fcast: { alone: {}, goal }, figs: { alone: { figs: [{ calc: "total", m: M }, { calc: "count", m: M, dim: "d0" }] } }, lines: { alone: {} },
    columns: { goal: Object.assign({ dims: ["month"] }, goal) }, line: { goal: Object.assign({ dims: ["month"] }, goal) }, mix: { more: { dims: ["month"], more: [{ m: "m1", as: "line", axis: "r" }] } }, combo: { month: { dims: ["month"], m2: "m1" } }, slicer: { shop: { dims: ["d0"] } }, timeline: { month: { dims: ["month"] } } };
  const J = JSON.stringify, C = (o) => JSON.parse(J(o)); let nth = 0;
  const draw = (d) => { let n = null; try { n = E.draw(C(d), "cb" + nth++); } catch (e) { return { h: "threw", n: 0 }; } return n ? { h: CBTOLD(n), n: n.querySelectorAll("[role=button]:not(.wg-lk), button, [tabindex='0']:not(.wg-lk), td[tabindex='-1'][data-c]").length } : { h: "nothing", n: 0 }; };
  const diff = (a, b) => { const o = {}; new Set(Object.keys(a).concat(Object.keys(b))).forEach((k) => { if (k !== "id" && J(a[k]) !== J(b[k])) o[k] = b[k] === undefined ? null : b[k]; }); return o; };
  const live = (d) => { const l = {}, O = E.opts(d, {}); (O ? O.secs : []).forEach((s) => s.rows.forEach((r) => { if (!r.off && r.kind !== "act") l[r.k] = [r, s.title]; })); return l; };
  const choices = (r) => (r.kind === "pick" || r.kind === "seg" ? r.opts.map((x) => [x[0], String(x[1])]) : r.kind === "switch" ? [[true, "on"], [false, "off"]] : r.kind === "num" ? [[100, "100"], [null, "none"]] : r.kind === "text" ? [["Words of mine", "words"], ["", "none"]]
    : r.kind === "multi" ? r.opts().slice(0, 2).map((x) => [[x[0]], String(x[1])]).concat([[[], "none"]]) : []);
  // one option of a description: its choices, what each changes beyond its own key (or why it is refused), and the drawings of all
  const row = (d, k, at) => { const r = at[0], ch = choices(r), n = {}, made = [], hs = ch.map((x, i) => { const q = E.put(d, k, x[0]); if (q.why) { n[i] = q.why; return "-"; } made.push([x, q.d]); const c = diff(d, q.d); if (Object.keys(c).some((y) => y !== k.split(".")[0])) n[i] = c; return draw(q.d).h; });
    return [{ card: at[1], label: r.label, kind: r.kind, v: ch.map((x) => x[0]), w: ch.map((x) => x[1]), n, draw: CBTOLD(hs.join()), each: hs }, made]; };
  const state = (d) => { const p = draw(d), out = { d, press: p.n, draw: p.h, rows: {}, under: {} }, l = live(d), came = {};
    Object.keys(l).forEach((k) => { const x = row(d, k, l[k]); out.rows[k] = x[0]; x[1].forEach((m) => { const l2 = live(m[1]); Object.keys(l2).forEach((k2) => { if (!l[k2] && !came[k2]) { came[k2] = 1; const r2 = row(m[1], k2, l2[k2])[0]; r2.by = [k, m[0][0]]; out.under[k2] = r2; } }); }); });
    return out; };
  const forms = {};
  window.CBFORMS.forEach((f) => { const F = (forms[f[0]] = { name: f[1], states: {} }), seen = {}, T = {};
    if (was) Object.keys((was.forms[f[0]] || { states: {} }).states).forEach((s) => (T[s] = was.forms[f[0]].states[s].d));
    else { Object.keys(S).forEach((s) => { const from = Object.assign({ form: "columns", m: M }, S[s]), d = f[0] === "columns" ? from : E.as(from, f[0]); if (d) T[s] = d; }); Object.keys(OWN[f[0]] || {}).forEach((s) => (T[s] = Object.assign({ form: f[0], m: M }, OWN[f[0]][s]))); }
    Object.keys(T).forEach((s) => { const q = E.put(T[s], "m", T[s].m || M); if (q.why) { if (was) F.states[s] = { why: q.why }; return; } const d = q.d; delete d.id; if (d.form !== f[0]) { if (was) F.states[s] = { why: "it opens as " + d.form }; return; }
      if (!was) { const k = J(d); if (seen[k]) return; seen[k] = 1; } F.states[s] = state(d); if (!F.to) { const a = E.about({ kpi: d }, true); F.to = a && a.forms ? a.forms.map((x) => x[0]) : []; } }); });
  const full = { can: true, rows: true, tabs: true, notes: true, others: 2, slides: 2, downloads: 2, ideas: true, alive: true, figures: true, factory: true, collect: true, web: true, held: true, mine: true, from: "page-a", here: "page-b", many: "lines" };
  const dots = {}; [["dash", "edit"], ["dash", "read"], ["dash", "present"], ["slide", "edit"], ["slide", "read"], ["file", "read"]].forEach((x) => { dots[x.join(" ")] = PORTAL.chead.dots(Object.assign({}, full, { where: x[0], mode: x[1] })).map((y) => [y.k, y.word]); });
  return { forms, dots };
};
const FORMS = ["figure:Big figure", "columns:Columns", "bars:Bars", "line:Line", "area:Area", "pie:Pie", "ring:Ring", "treemap:Tree map", "table:Table", "map:Map", "heat:Heat map", "scatter:Scatter", "combo:Columns and line", "waterfall:Waterfall", "gauge:Gauge", "spark:Figure and trend", "mix:Combined", "pivot:Pivot table", "funnel:Funnel", "pareto:Pareto", "bullet:Bullet", "radar:Radar", "hist:Histogram", "whisker:Box and whisker", "sun:Sunburst", "bubble:Bubble", "slicer:Slicer", "timeline:Timeline", "score:Scorecard", "fcast:Forecast to year end", "bridge:What changed", "figs:Figures in a row", "lines:Every line", "keys:List with columns", "flow:Started and stopped"].map((x) => x.split(":"));
async function open(browser, file, dark, seed, given) {
  const c = await browser.newContext({ viewport: { width: 1440, height: 900 } }); await WD.give(c); if (seed) await c.addInitScript(seed, given); await c.addInitScript((a) => { window.CBFORMS = a.f; window.CBTOLD = (0, eval)(a.told); try { if (a.dark) localStorage.setItem("portal-theme", "dark"); } catch (e) {} }, { f: FORMS, dark, told: TOLD });
  const p = await c.newPage(), errs = []; p.on("pageerror", (e) => errs.push(e.message)); const raw = fs.readFileSync(file, "utf8"); await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw })); await WD.open(p, WD.key);
  await p.waitForFunction(() => PORTAL.kpiLiveOf().eng[WD.key]); return { c, p, errs };
}
// ---- what leaves the app: a dashboard of every chart as its downloaded page, a presentation of them as its file (step CP1). Each form flat, and
// in 3D where it has it; read as the drawing is: in the page by its tile, in the file by the shapes and words of its slide
const THREE = "columns bars line area pie ring treemap map heat scatter combo waterfall gauge spark funnel pareto bullet mix".split(" ");
// the pivot last: it alone has grown since (step PT1a), and a taller tile would push the others
function every(list) {
  const each = []; Object.keys(list.forms).sort((a, b) => (a === "pivot") - (b === "pivot")).forEach((f) => { const st = list.forms[f].states, s = Object.keys(st)[0]; if (!s || !st[s].d) return; [""].concat(THREE.includes(f) ? ["3d"] : []).forEach((l) => each.push([f + (l ? " 3D" : ""), Object.assign({}, st[s].d, { look: l, title: f + l })])); }); return each;
}
const LAID = (a) => { try { if (localStorage.getItem("zz.cb")) return; localStorage.setItem("zz.cb", "1");
    localStorage.setItem("portal.widgets", JSON.stringify({ [a.key]: { v: 2, cur: "Every chart", views: [{ name: "Every chart", seen: WD.all, items: a.each.map((x, i) => Object.assign({}, x[1], { id: "cb" + String(i).padStart(4, "0"), type: "kpi" })) }] } }));
    const now = "2026-12-01T00:00:00.000Z", ids = a.each.map((x, i) => "cb" + String(i).padStart(4, "0")), sl = JSON.parse(localStorage.getItem("portal.slides") || "[]"), dk = JSON.parse(localStorage.getItem("portal.decks") || "[]"), cv = JSON.parse(localStorage.getItem("portal.canvas") || '{"v":1,"slides":{}}');
    a.each.forEach((x, i) => { sl.push({ id: ids[i], title: x[0], lead: "", when: now }); cv.slides[ids[i]] = { objs: [{ id: "o000" + String(i).padStart(4, "0"), k: "chart", from: a.key, kpi: x[1], x: 0.6, y: 1.3, w: 8, h: 3.6 }] }; });
    dk.push({ id: "cbdeck01", title: "Every chart", slides: ids, when: now }); localStorage.setItem("portal.slides", JSON.stringify(sl)); localStorage.setItem("portal.decks", JSON.stringify(dk)); localStorage.setItem("portal.canvas", JSON.stringify(cv)); } catch (e) {} };
async function outside(browser, file, list) {
  const each = every(list), { c, p, errs } = await open(browser, file, false, LAID, { key: WD.key, each });
  const names = each.map((x) => x[0]), out = { page: {}, file: {} }, wait = (ms) => p.waitForTimeout(ms), os = require("os"), dir = fs.mkdtempSync(path.join(os.tmpdir(), "charts-"));
  const got = async (go, name) => { const [d] = await Promise.all([p.waitForEvent("download", { timeout: 90000 }), go()]), f = path.join(dir, name); await d.saveAs(f); return f; };
  // the dashboard's own page: each tile brought into view, then told
  await p.waitForFunction((n) => PORTAL.shell.shown.host.shadowRoot.querySelectorAll("[data-wg^=cb]").length === n, names.length, { timeout: 30000 });
  const html = await got(async () => { await p.click("#portal-save"); await p.waitForSelector("#dl-go"); await wait(400); await p.click("#dl-go"); }, "every.html"); await p.keyboard.press("Escape").catch(() => {});
  const v = await c.newPage(); v.on("pageerror", (e) => errs.push("the downloaded page: " + e.message)); await v.goto(require("url").pathToFileURL(html).href); await v.waitForTimeout(1500); await v.addScriptTag({ content: "window.CBTOLD=" + TOLD });
  const seen = await v.evaluate(async () => { const o = []; for (const n of document.getElementById("v").shadowRoot.querySelectorAll(".wg-grid > [data-wg]")) { n.scrollIntoView(); await new Promise((r) => setTimeout(r, 30)); o.push([+n.getAttribute("data-wg").slice(1), window.CBTOLD(n), n.querySelectorAll("[role=button]:not(.wg-lk), button, [tabindex='0']:not(.wg-lk)").length]); } return o; });
  seen.forEach((x) => { out.page[names[x[0]]] = { draw: x[1], press: x[2] }; }); await v.close();
  // the presentation: a slide a chart, its shapes by kind and its words (a place measured in this browser is not told: it goes by its fonts)
  const unzip = (await import(require("url").pathToFileURL(path.join(__dirname, "check-deckfile.mjs")).href)).unzip, raw = fs.readFileSync(file, "utf8"), LOT = Math.ceil(names.length / 4);
  await Promise.all([0, 1, 2, 3].map(async (q) => { const mine = names.map((x, i) => i).slice(q * LOT, (q + 1) * LOT); if (!mine.length) return;      // in four lots side by side: a slide takes more than a second
    const s = await c.newPage(); s.on("pageerror", (e) => errs.push("the presentation: " + e.message)); await s.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw })); await WD.open(s, WD.key);
    const [d] = await Promise.all([s.waitForEvent("download", { timeout: 100000 }), s.evaluate((ids) => { PORTAL.shell.present.exportPage(ids); }, mine.map((i) => "slide-cb" + String(i).padStart(4, "0")))]), f = path.join(dir, "lot" + q); await d.saveAs(f); const Z = unzip(fs.readFileSync(f)); await s.close();
    Object.keys(Z).filter((k) => /^ppt\/slides\/slide\d+\.xml$/.test(k)).map((k) => [+k.match(/\d+/)[0], String(Z[k])]).sort((x, y) => x[0] - y[0]).slice(1, 1 + mine.length).forEach((z, i) => {      // the cover first, the closing last
      // the slide's own number is told by its place: the list was read while the cover was counted, and since step PS1 (decision 5937) it is not
      z[1] = z[1].replace(/(<a:fld [^>]*type="slidenum">(?:(?!<\/a:fld>)[\s\S])*?<a:t>)[^<]*/g, "$1" + (i + 2));
      const w = [...z[1].matchAll(/<a:t>([^<]*)<\/a:t>/g)].map((m) => m[1]).filter((y) => y.trim()), kinds = {}; [...z[1].matchAll(/<p:(pic|graphicFrame|cxnSp)\b|prst="(\w+)"|<a:(custGeom)>/g)].forEach((m) => { const g = m[1] || m[2] || m[3]; kinds[g] = (kinds[g] || 0) + 1; });
      // the list of every line ends in its box since step S17-Fb (F316): the 21 rows with room stand, and one line counts the other 339 of its 360 lines; before, a
      // 22nd to a 24th ran on under the box. The 21 stay held word for word, the line is held as it reads, and the two rows the list was read with beside them are put back
      if (names[mine[i]] === "lines" && w.length === 224 && w[223] === "339 more rows") { w.pop(); w.push(..."Jan 2026|Old town shop|Mexico|In the shop|Desk|Eva Birch|9200|200|11|1|May 2026|Hill shop|Germany|In the shop|Table|Ben Ash|9160.5|229|16|1".split("|")); kinds.rect += 19; kinds.line += 20; }
      out.file[names[mine[i]]] = { shapes: kinds, words: w.length, draw: TELL(w.join("\n")) }; }); }));
  await c.close(); fs.rmSync(dir, { recursive: true, force: true }); return { out, errs, names };
}
const TELL = (0, eval)(TOLD);
// ---- the same charts on two built pages, picture by picture: every form flat and in 3D, light and dark, standing still
async function pictures(browser, file, dark, list) {
  const each = every(list), { c, p, errs } = await open(browser, file, dark, LAID, { key: WD.key, each }), out = {}; await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForFunction((n) => PORTAL.shell.shown.host.shadowRoot.querySelectorAll("[data-wg^=cb]").length === n, each.length, { timeout: 30000 });
  await p.evaluate(async () => { for (const n of PORTAL.shell.shown.host.shadowRoot.querySelectorAll("[data-wg^=cb]")) { n.scrollIntoView(); await new Promise((r) => setTimeout(r, 30)); } }); await p.mouse.move(2, 2); await p.waitForTimeout(1200);
  for (let i = 0; i < each.length; i++) out[each[i][0]] = await p.locator("[data-wg=cb" + String(i).padStart(4, "0") + "]").first().screenshot({ animations: "disabled" });
  await c.close(); return { out, errs };
}
async function against(browser, now, before, list, to) {
  const bad = [], one = (dark) => Promise.all([before, now].map((f) => pictures(browser, f, dark, list))); let n = 0;
  for (const dark of [false, true]) { const [a, b] = await one(dark); a.errs.concat(b.errs).forEach((e) => bad.push("threw: " + e));
    Object.keys(a.out).forEach((k) => { n++; if (b.out[k] && a.out[k].equals(b.out[k])) return; const m = k.replace(" ", "-") + (dark ? "-dark" : ""); bad.push(m); if (to) { fs.mkdirSync(to, { recursive: true }); fs.writeFileSync(path.join(to, m + "-before.png"), a.out[k]); if (b.out[k]) fs.writeFileSync(path.join(to, m + "-now.png"), b.out[k]); } }); }
  return { n, bad };
}
// ---- the list as it is kept: an option's words and choices once (`rows`), a state's options by their number there
const J = JSON.stringify;
function pack(now) {
  const rows = [], at = {}, forms = {};
  const put = (r) => { const x = { card: r.card, label: r.label, kind: r.kind, v: r.v, w: r.w }, k = J(x); if (!(k in at)) { at[k] = rows.length; rows.push(x); } const o = { r: at[k], draw: r.draw }; if (Object.keys(r.n).length) o.n = r.n; if (r.by) o.by = r.by; return o; };
  const all = (g) => { const o = {}; Object.keys(g).forEach((k) => { if (!GONE.test(k)) o[k] = put(g[k]); }); return o; };
  Object.keys(now.forms).forEach((f) => { const F = now.forms[f], st = {}; Object.keys(F.states).forEach((s) => { const x = F.states[s]; st[s] = x.why ? x : { d: x.d, press: x.press, draw: x.draw, rows: all(x.rows), under: all(x.under) }; }); forms[f] = { name: F.name, to: F.to, states: st }; });
  return { forms, rows, dots: now.dots, out: now.out };
}
// what of the list `was` is not found in `now`, or does something else: [[form, state, option or "", what is wrong, told at length]]
function compare(was, now) {
  const out = [], same = (a, b) => J(a) === J(b), say = (...x) => out.push(x);
  Object.keys(was.dots).forEach((p) => was.dots[p].forEach((e) => { if (!(now.dots[p] || []).some((y) => same(y, e))) say("three dots", p, e[0], "gone", e[1]); }));
  if (now.out) ["page", "file"].forEach((w) => Object.keys(was.out[w]).forEach((n) => { const a = was.out[w][n], b = now.out[w][n]; if (!same(a, b)) say(w === "page" ? "the downloaded page" : "the presentation file", n, "", b ? "is otherwise" : "gone", J(a) + " -> " + J(b)); }));
  Object.keys(was.forms).forEach((f) => { const A = was.forms[f], B = now.forms[f]; if (!B) { say(f, "", "", "gone", A.name); return; }
    (A.to || []).forEach((x) => { if ((B.to || []).indexOf(x) < 0) say(f, "", "", "becomes no more", x); });
    Object.keys(A.states).forEach((s) => { const a = A.states[s], b = B.states[s]; if (!b || b.why) { say(f, s, "", "cannot be shown", b ? b.why : ""); return; }
      Object.keys(a.d).forEach((k) => { if (!GONE.test(k) && !same(a.d[k], b.d[k])) say(f, s, "", "is kept otherwise", k + ": " + J(a.d[k]) + " -> " + J(b.d[k])); });
      if (a.draw !== b.draw) say(f, s, "", "draws otherwise", ""); if (b.press < a.press) say(f, s, "", "fewer marks to press", a.press + " -> " + b.press);
      ["rows", "under"].forEach((g) => Object.keys(a[g]).forEach((k) => { const x = a[g][k], y = b[g][k] || b.rows[k] || b.under[k]; if (!y && BOXED[f] && BOXED[f].test(k)) return; if (!y) { say(f, s, k, "gone", was.rows[x.r].label); return; }
        const X = was.rows[x.r], Y = now.rows[y.r], lost = X.v.filter((v) => !Y.v.some((z) => same(v, z))); if (X.label !== Y.label || X.kind !== Y.kind) say(f, s, k, "named otherwise", X.label + " (" + X.kind + ") -> " + Y.label + " (" + Y.kind + ")");
        if (lost.length) say(f, s, k, "lost choices", J(lost)); if (g === "under" && !same(x.by, y.by)) return;
        X.v.forEach((v, i) => { const j = Y.v.findIndex((z) => same(v, z)); if (j >= 0 && !same((x.n || {})[i], (y.n || {})[j])) say(f, s, k, "does otherwise", J(v) + ": " + J((x.n || {})[i]) + " -> " + J((y.n || {})[j])); });
        if (!lost.length && X.v.length === Y.v.length && x.draw !== y.draw) say(f, s, k, "draws otherwise", ""); })); }); });
  return out;
}
// Fifteen options of the list were brought up to date for these alone (step HF9, the owner's points F435 and F438): the change on the month before draws no
// point for the first month, which has none before it; a figure below one keeps its decimals and a share below 0.1% its first digit
// Nine more for step R-Drawn-1 (F469; its reviewer's comment 8110553062 on #1411), four of the Histogram, two of the Forecast, three of What changed: a figure keeps the
// decimals it needs (391.7 for 392); with the figures hidden they are the drawings of before
// The one thing drawn anew on purpose (step GF1): a big figure with a goal, as the mock the owner approved draws it ("approved for mocks", 24 December
// 2026, 02:06 UTC; docs/briefs/mocks/goal-figure.html). Its drawings in the state "goal" and the names of its rows target and limit, which stand in the card Goal
// now; what is kept of it and what each choice does stay held here, and that a figure kept before opens with the same goal by the walk's block "GF1a"
const MOCK = (x) => x[0] === "figure" && ((x[1] === "goal" && x[3] === "draws otherwise") || ((x[2] === "target" || x[2] === "limit") && ["gone", "named otherwise", "lost choices"].includes(x[3])));
module.exports = { FILE, page, against };
if (require.main === module) (async () => {
  const browser = await chromium.launch(), write = A.indexOf("--write") >= 0, was = write ? null : JSON.parse(fs.readFileSync(FILE, "utf8")), before = arg("--against");
  if (before) { const { n, bad } = await against(browser, page, path.resolve(before), was, arg("--pics")); await browser.close(); console.log(bad.length ? "  FAIL  " + bad.length + " of " + n + " pictures are not as they were: " + bad.join(", ") : "all passed: " + n + " pictures the same"); process.exit(bad.length ? 1 : 0); }
  const { c, p, errs } = await open(browser, page), now = pack(await p.evaluate(READ, was)); await c.close();
  const o = await outside(browser, page, was || now); now.out = o.out; errs.push(...o.errs); await browser.close();
  const count = (x) => { let r = 0, c = 0, s = 0; Object.keys(x.forms).forEach((f) => Object.keys(x.forms[f].states).forEach((y) => { s++; ["rows", "under"].forEach((g) => Object.keys((x.forms[f].states[y] || {})[g] || {}).forEach((k) => { r++; c += x.rows[x.forms[f].states[y][g][k].r].v.length; })); })); return Object.keys(x.forms).length + " forms in " + s + " states, " + r + " options, " + c + " choices, " + Object.keys(x.out.page).length + " in a downloaded page and a presentation file"; };
  const lines = (o) => Object.keys(o).map((k) => J(k) + ": " + J(o[k])).join(",\n");
  if (write) { fs.writeFileSync(FILE, '{\n"_": ' + J("What every chart could do on 24 December 2026, read by tools/charts-before.js from the app at 7c6d2f27, the pivot's from dc069a42 (step CP1): held after each pull request of it, never written again to make a check pass.") + ',\n"dots": ' + J(now.dots) + ',\n"rows": [\n' + now.rows.map(J).join(",\n") + '\n],\n"forms": {\n' + lines(now.forms) + '\n},\n"out": { "page": {\n' + lines(now.out.page) + '\n}, "file": {\n' + lines(now.out.file) + "\n} }\n}\n"); if (errs.length) console.log("it threw: " + errs.join(" | ")); console.log("written: " + count(now)); return; }
  const l = compare(was, now).filter((x) => !MOCK(x)), by = {}; l.forEach((x) => { const k = x[0] + " | " + x[3]; (by[k] = by[k] || []).push(x); });
  Object.keys(by).forEach((k) => { console.log("  FAIL  " + k + " x" + by[k].length); by[k].slice(0, +arg("--say") || 4).forEach((x) => console.log("          " + [x[1], x[2], x[4]].filter(Boolean).join(" | ").slice(0, 260))); });
  if (errs.length) console.log("  FAIL  the page threw: " + errs.slice(0, 3).join(" | "));
  console.log(l.length || errs.length ? l.length + " of the list are not as they were (" + count(was) + ")" : "all passed: " + count(was)); process.exit(l.length || errs.length ? 1 : 0);
})();
