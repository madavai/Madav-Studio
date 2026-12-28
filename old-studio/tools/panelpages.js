// The right panels with nothing chosen, as tools/panelstates.js holds a thing's (step PN2d, point P105): a slide of one's own, a theme's cover, main and closing page, a presentation's
// own cover and closing, the home's band, and a design theme's sections (Basics, Hero, Dashboards, Data, Downloaded file, and one a capability's row declares: made up here). The set `pages` of
// tools/panel-before.js and of the walk's block "PN2d": its states, how each is opened, and what is kept of it (`KEPT`): everything the app keeps but what it notes by itself.
"use strict";
const J = JSON.stringify, S0 = (id, o) => Object.assign({ id, k: "shape", p: "rect", x: 0.8, y: 1.6, w: 2.4, h: 1.4, f: { fill: "brand", ln: "dark", lw: 1 } }, o);
const SVG = (a) => "data:image/svg+xml;base64," + Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60" viewBox="0 0 120 60"><rect width="120" height="60" rx="8" fill="' + a + '"/></svg>').toString("base64");
const PIC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mNk+M9Qz0AEYBxVSF+FABJADveWkH6oAAAAAElFTkSuQmCC";
const LAYS = ["text", "two", "chart", "chtext", "figs", "pic", "sect", "blank"], THEME = "tclay001", GRAD = [{ p: 0, c: "#1F6FEB" }, { p: 40, c: "#FFFFFF" }, { p: 100, c: "brand" }];
// `lay`: made by the app's own rule of layouts as the page opens; `deck` (1) in the presentation of three slides; `cv` what its canvas holds beside its things
const SLIDES = { pn2dsl: { deck: 1, objs: [S0("o0pn2da1")] }, pn2dsn: { deck: 1, objs: [S0("o0pn2db1", { x: 4 })] }, pn2dso: { objs: [S0("o0pn2dc1")] }, pn2dsg: { deck: 1, bg: "#1F3A5F", objs: [S0("o0pn2dd1")] }, pn2dsr: { deck: 1, bg: "#1F6FEB", pic: { g: { s: GRAD, a: 45 } }, objs: [S0("o0pn2de1")] },
  pn2dsp: { deck: 1, bg: "white", pic: { src: PIC, fit: "tile", a: 20, w: 10, h: 10 }, objs: [S0("o0pn2df1")] }, pn2dsx: { theme: "none", objs: [S0("o0pn2dg1")] }, pn2dsk: { deck: 1, objs: [S0("o0pn2dh1")], looks: { list: [{ id: "k1", nm: "Look 1" }, { id: "k2", nm: "Look 2" }], on: "k1" } }, pn2dsc: { theme: THEME, deck: 1, objs: [S0("o0pn2di1")] } };
LAYS.forEach((l) => { SLIDES["pn2dl" + l] = { deck: 1, lay: l, objs: [] }; });
const MADE = { id: "zmade", group: "look", icon: ["M4 6h16", "M4 12h10", "M4 18h13"], words: { en: { name: "Made-up notes", line: "A capability made up for the check" }, fr: { name: "Notes inventées", line: "Une fonction inventée pour le contrôle" }, es: { name: "Notas inventadas", line: "Una función inventada para la comprobación" } }, caps: [], slides: "on", dashboards: "on",
  sect: { at: 70, mid: "dash", rows: [{ k: "tone", ctl: "seg", words: { en: "Tone", fr: "Ton", es: "Tono" }, opts: [{ v: 0, words: { en: "Calm", fr: "Calme", es: "Sereno" } }, { v: 1, words: { en: "Loud", fr: "Fort", es: "Fuerte" } }] }, { k: "ink", ctl: "colour", words: { en: "Ink", fr: "Encre", es: "Tinta" } }] } };
const OWN = '#ed-follow [data-v="own"]', KIND = (v) => '#ed-bg-kind [data-v="' + v + '"]';
// ---- the states. `at`: "slide", "theme:<page>", "deck:<page>", "band", "sect:<section>"; `file`: a made-up file of tests/templates taken in there; `warm`: pressed and taken back first, so that what is
// kept is kept whole; `keys`: the rows pressed; `dress` as in panelstates.js, and "feed <row> <png|svg|pptx>": a file handed to that row
const STATES = [
  { name: "a slide", at: "slide", sl: "pn2dsl", parts: 5 },
  { name: "a slide alone in its presentation", at: "slide", sl: "pn2dso", cards: ["slname", "sltheme", "slide", "where"], keys: /^sl\.(name|lay|story|sec|folder|deck|flow|all)|^move\.m/ },
  { name: "a slide that wears no theme", at: "slide", sl: "pn2dsx", cards: ["sltheme", "bg"], keys: /^(sl\.|bg\.kind|f\.fill)/ },
  { name: "a slide of another theme", at: "slide", sl: "pn2dsc", cards: ["sltheme", "bg"], keys: /^(sl\.|bg\.kind|f\.fill)/ },
  { name: "a slide with a colour of its own", at: "slide", sl: "pn2dsg", cards: ["bg"], parts: 2 },
  { name: "a slide with a gradient", at: "slide", sl: "pn2dsr", cards: ["bg"], parts: 3 },
  { name: "a slide with a gradient from the middle", at: "slide", sl: "pn2dsr", dress: [KIND("rad")], cards: ["bg"], keys: /^(gpre|f\.gs|bg\.)/ },
  { name: "a slide with a picture behind", at: "slide", sl: "pn2dsp", cards: ["bg"], parts: 2 },
  { name: "a slide asked for a picture", at: "slide", sl: "pn2dsl", dress: [KIND("pic")], cards: ["bg"], keys: /^bg\./ },
  { name: "a slide whose title was moved", at: "slide", sl: "pn2dsl", part: 1, cards: ["sltheme"], keys: /^sl\.(parts|all)/ },
  { name: "a slide with a transition", at: "slide", sl: "pn2dsl", dress: ["menu #ed-trans push"], cards: ["slide"], keys: /^move\./, parts: 2 },
  { name: "a slide with looks", at: "slide", sl: "pn2dsk", cards: ["looks"] }].concat(
  LAYS.map((l) => ({ name: "a slide of the layout " + l, at: "slide", sl: "pn2dl" + l, lay: l, cards: ["slide"], keys: /^sl\.(lay|foot)$/ })), [
  { name: "an uploaded slide", at: "slide", sl: "pn2dsl", up: "Collage", cards: ["bg", "slide", "sltheme"], keys: /^(bg\.kind|f\.fill|sl\.lay|sl\.parts)$/ },
  { name: "a theme's cover", at: "theme:cover", parts: 6 },
  { name: "a theme's main page", at: "theme:main", parts: 6 },
  { name: "a theme's closing", at: "theme:closing", cards: ["bg", "pwords", "areas", "move", "end"], parts: 2 },
  { name: "a theme's main page with a gradient", at: "theme:main", dress: [KIND("lin")], cards: ["bg"], parts: 2 },
  { name: "a theme's main page with a picture", at: "theme:main", dress: [KIND("pic"), "feed ed-bg-pic png"], cards: ["bg"] },
  { name: "a theme's main page with a footer", at: "theme:main", dress: ["#ed-ft-on", '#ed-ft-d [data-v="typed"]'], cards: ["foot", "areas"] },
  { name: "a theme's main page that sets its own", at: "theme:main", dress: [OWN], cards: ["follow", "colours", "faces"] },
  { name: "a theme's cover with a transition", at: "theme:cover", dress: ["menu #ed-trans push"], cards: ["move"], keys: /^move\.[ds]/ },
  { name: "a theme's cover with a picture", at: "theme:cover", dress: [KIND("pic"), "feed ed-bg-pic png"], cards: ["bg"] },
  { name: "a theme's cover from a file", at: "theme:cover", file: "Animated", cards: ["end", "anim", "areas"] },
  { name: "a theme's closing from a file", at: "theme:closing", file: "Collage", cards: ["end", "anim", "areas"] },
  { name: "a presentation's cover", at: "deck:cover", parts: 2 },
  { name: "a presentation's closing", at: "deck:closing", cards: ["bg", "pwords", "end", "move"], keys: /^(w\.|end\.|move\.s|bg\.kind)/ },
  { name: "a presentation's cover from a file", at: "deck:cover", file: "Animated", cards: ["end", "anim", "pwords", "areas"] },
  { name: "the band", at: "band", parts: 2 },
  { name: "the band without its logo", at: "band", bare: 1, cards: ["bg", "hsize"], keys: /^(bg\.kind|hb\.)/ },
  { name: "the band with a gradient", at: "band", dress: [KIND("lin")], cards: ["bg"] },
  { name: "the band with a picture", at: "band", dress: [KIND("pic"), "feed ed-bg-pic png"], cards: ["bg"] },
    { name: "a theme's Basics", at: "sect:basics" }, { name: "a theme's Basics with a logo", at: "sect:basics", dress: ["feed ed-b-logo svg"], keys: /^b\.logo/ }, { name: "a theme's Basics with a logo hard to see", at: "sect:basics", dress: ["feed ed-b-logo dark"], keys: /^hard/ },
  { name: "a theme's Hero", at: "sect:hero", cards: ["follow", "hfaces", "bg"], keys: /^(hb\.|bg\.kind)/ }, { name: "a theme's Dashboards", at: "sect:dash" }, { name: "a theme's Data", at: "sect:data" }, { name: "a theme's Data, plain", at: "sect:data", dress: [OWN, '#ed-t-head [data-v="0"]', '#ed-t-fig [data-v="0"]'], cards: ["dtables"] },
  { name: "a theme's Downloaded file", at: "sect:file" }, { name: "a theme's Downloaded file with links", at: "sect:file", dress: ["#pn-add-dfoot", "type ed-f-ln0-name Site", "type ed-f-ln0-url https://example.org/", "#pn-add-dfoot", "type ed-f-ln1-name Post", "type ed-f-ln1-url mailto:us@example.org"], cards: ["dfoot", "dfoot-0", "dfoot-1"] },
  { name: "a theme's section of a capability", at: "sect:zmade" }]);
const SET = { of: "slide tpage hero tfile tsect", states: STATES, things: {},
  about: "What the right panels with nothing chosen held and did: a slide of one's own, a theme's cover, main and closing page, a presentation's own cover and closing, the home's band and a design theme's sections, read by tools/panel-before.js --write --set pages from the app as it stood on main before step PN2d. A state: `cards` every card, row and choice the builder was asked for; `inside`: where it stands | its row's key | the control -> what it says, and a menu's items; `acts`: the press -> the values kept that changed, each [path, before, after] (`said`: the words a file was refused with; `undo`, `redo`: this press is no step of the screen's Undo, or one Redo does not make it again: as it was).",
  half: (S) => { const i = STATES.findIndex((x) => x.name === S.name); return i === 0 ? "a" : i < 12 ? "b" : i < 21 ? "c" : S.name === "a theme's cover" ? "d" : S.name === "a theme's main page" ? "e" : /^theme/.test(S.at) ? "f" : /^(deck|band)/.test(S.at) ? "g" : "h"; },
  lists: [["Slide", { at: "slide", sl: "pn2dsl" }], ["Design theme: Basics", { at: "sect:basics" }], ["Design theme: Hero", { at: "sect:hero" }], ["Design theme: Dashboards", { at: "sect:dash" }], ["Design theme: Data", { at: "sect:data" }], ["Design theme: Downloaded file", { at: "sect:file" }], ["Cover page", { at: "theme:cover" }], ["Main page", { at: "theme:main" }], ["Closing page", { at: "theme:closing" }], ["The band", { at: "band" }]].map((x) => Object.assign({ name: "listed " + x[0], panel: x[0] }, x[1])) };

const SEED = (a) => { try { if (localStorage.getItem("zz.pnbefore")) return; localStorage.setItem("zz.pnbefore", "1"); const now = "2026-12-01T00:00:00.000Z", ids = Object.keys(a.slides), cv = { v: 1, slides: {} };
  localStorage.setItem("portal.themes", JSON.stringify({ v: 1, def: "std", list: [{ id: a.theme, name: "Clay", co: { colours: { brand: "#B4432E" } } }] }));
  localStorage.setItem("portal.slides", JSON.stringify(ids.map((id) => Object.assign({ id: id, title: "Panel " + id.slice(4), lead: "", name: "", when: now }, a.slides[id].theme ? { theme: a.slides[id].theme } : {}))));
  ids.forEach((id) => { const c = Object.assign({}, a.slides[id]); ["deck", "lay", "theme"].forEach((k) => delete c[k]); cv.slides[id] = c; }); localStorage.setItem("portal.canvas", JSON.stringify(cv));
  localStorage.setItem("portal.decks", JSON.stringify([{ id: "pn2ddeck", title: "A year of boats", slides: ids.filter((id) => a.slides[id].deck), when: now }].concat(ids.filter((id) => !a.slides[id].deck).map((id) => ({ id: id.replace("pn2d", "pn2dalone"), title: "Alone " + id.slice(4), slides: [id], when: now }))))); } catch (e) {} };

// ---- in the page: everything the app keeps, but what it notes by itself (its trail, what was used lately, this screen's own habits): every value of `portal.*`, the theme in hand with its files,
// its band, a presentation's own cover and closing with theirs. A list of things that have ids is held by them; a file by its length and a figure worked out from its letters
const KEPT = async (a) => { const E = PORTAL.editor.current(); if (E && E.kept) E.kept(); const SKIP = /^portal\.(trail|panel|editor|lately|quick|ideas|front|shapes-recent|offers|panes?|dividers|kept|sums|measures|signed|example|bands|dlooks|winfull|canvas|canvas-db|company|sample|one-place|open-line|recent|theme-way|docicons|colour-last)$|-by$/;
  const mark = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return "file " + s.length + " " + (h >>> 0).toString(36); };
  const tidy = (v) => { if (typeof v === "string") return v.length > 240 || /^data:/.test(v) ? mark(v) : /^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(v) ? "now" : v; if (!v || typeof v !== "object") return v;
    if (Array.isArray(v)) { if (!v.length || !v.every((x) => x && typeof x === "object" && typeof x.id === "string")) return v.map(tidy); const n = {}, o = { order: v.map((x) => x.id).join(" ") };
      v.forEach((x) => { const k = x.k || "one"; n[k] = (n[k] || 0) + 1; if (/^([ot][0-9a-z]{7}|[a-z](?=[0-9a-z]*\d)[0-9a-z]{6,7})$/.test(x.id) && !/^(o0pn2|o0lay|ofoot|pn2d|tclay)/.test(x.id) && !names[x.id]) names[x.id] = k + " " + n[k]; o[x.id] = tidy(x); }); return o; }
    const o = {}; Object.keys(v).sort().forEach((k) => { if (v[k] !== undefined && k !== "when") o[k] = tidy(v[k]); }); return o; };
  const whole = (rec) => { const o = {}; Object.keys(rec || {}).forEach((k) => { if (Array.isArray(rec[k]) && /^(logos|spics)$/.test(k)) { const l = rec[k].slice(); while (l.length && l[l.length - 1] == null) l.pop(); if (!l.length && rec[k].length) return; o[k] = l; return; } const t = JSON.stringify(rec[k]) || ""; o[k] = k !== "when" && t.length > 1500 && !Array.isArray(rec[k]) ? (rec[k].name || k) + ", " + mark(JSON.stringify(tidy(rec[k]))) : rec[k]; }); return o; };      // a presentation file by its name and its letters; a list of files is read by place (step HF13), so a place that emptied stays: with nothing after it, it is nothing
  const names = {}, out = {}, put = (id, v) => { if (v != null) out[id] = tidy(v); };      // (an id made on this page is never the same twice: a thing is named by its kind and its place in its list)
  Object.keys(localStorage).filter((k) => /^portal\./.test(k) && !SKIP.test(k)).sort().forEach((k) => { let v = localStorage.getItem(k); try { v = JSON.parse(v); } catch (e) {} if (k === "portal.workspace" && v) delete v.id; put(k, v); });      // (a workspace's own id is made at random)
  try { const SL = PORTAL.shell.slides, cv = {}; SL.list().forEach((x) => { cv[x.id] = SL.canvas(x.id); }); put("canvas", cv); if (/^(theme|sect|band)/.test(a.at)) { const T = PORTAL.shell.themes, id = window.__TH || (window.__TH = T.list().def); if (a.at !== "band") { const t = await T.load(id); put("theme", t.values); put("files", whole(t.rec)); } put("band", (await PORTAL.shell.hero.of(id)).band); }
    if (/^deck/.test(a.at)) { const D = PORTAL.shell.decks.ends, t = D.load ? await D.load("pn2ddeck", a.at.slice(5)) : null; if (t) put("files", whole(t.rec)); } } catch (e) { return null; }
  let t = JSON.stringify(out); Object.keys(names).forEach((id) => { t = t.split(id).join(names[id]); }); return [{ id: "kept", v: JSON.parse(t) }]; };

// a state opened as a person opens it. `H`: panelstates' own hands ({ screen, edit1, feed, clickIn, w, LISTEN, raw, fail, FILES })
function make(H) { const { w, fail } = H;
  const up = async (T, h) => { const p = T.p; await p.goto("https://portal.test/index.html#" + h); await p.waitForFunction(() => window.PORTAL && PORTAL.shell && PORTAL.shell.themes && PORTAL.shell.hero && PORTAL.shell.slides && PORTAL.layouts && PORTAL.editor, null, { timeout: 60000 }); await w(p, 1000); };
  const free = (p) => p.evaluate(() => !document.querySelector("#ed-over .ed-o.on") && !!document.querySelector("#ed-pb .pn-sec"));
  // nothing chosen: a press on the slide's own empty edge would type or draw nothing, Escape lets go
  const pick = async (T) => { const p = T.p; for (let i = 0; i < 4 && !(await free(p)); i++) { await p.evaluate(() => { const o = document.getElementById("ed-over"); if (o) o.focus(); }); await p.keyboard.press("Escape"); await w(p, 250); } };
  const open = async (S) => { S = Object.assign({}, S); const c = await H.screen(), p = await c.newPage(), errs = [], T = { c, p, errs, S }, at = S.at.split(":"); p.on("pageerror", (e) => errs.push(e.message));
    await c.addInitScript(SEED, { slides: SLIDES, theme: THEME }); await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: H.raw }));
    const key = at[0] === "slide" ? "slide-" + S.sl : at[0] === "deck" ? "deck-pn2ddeck" : "home"; await up(T, key);
    if (S.lay) { await p.evaluate(async ([id, lay]) => { const wr = await PORTAL.shell.slides.wearOf(""), all = JSON.parse(localStorage.getItem("portal.canvas")), m = PORTAL.layouts.make(lay, wr.doc); m.objs.forEach((q, i) => { q.id = "o0lay00" + i; }); all.slides[id] = m; localStorage.setItem("portal.canvas", JSON.stringify(all)); }, [S.sl, S.lay]); await p.reload(); await up(T, key); }
    await p.evaluate(H.LISTEN); const ready = async () => { await p.waitForFunction(() => !!document.querySelector("#ed #ed-pb .pn-sec"), null, { timeout: 30000 }); await w(p, 700); };
    if (at[0] === "slide") { await H.edit1(p); await ready(); }
    else if (at[0] === "deck") { await p.waitForFunction((w9) => { const d = PORTAL.shell.decks.get("pn2ddeck"); return d && d[w9]; }, at[1], { timeout: 15000 }); await w(p, 500); await p.evaluate((h) => { location.hash = "#" + h; }, at[1] + "-pn2ddeck"); await w(p, 1200); await H.edit1(p); await ready(); }
    else if (at[0] === "band") { await p.evaluate(() => { const r = document.querySelector("[data-view=home]").shadowRoot; r.querySelector("header.brand.front").classList.add("pen-on"); r.getElementById("hero-pen").click(); }); await p.waitForFunction(() => { const e = document.getElementById("ed"); return !!e && e.hasAttribute("data-hero") && !!document.querySelector("#ed-over .ed-o"); }, null, { timeout: 15000 }); await ready(); }
    else { if (at[1] === "zmade") await p.evaluate((m) => { const t = JSON.parse(JSON.stringify(PORTAL.core.tab)); t.rows.push(m); PORTAL.core.take(t); }, MADE);
      await p.evaluate(async () => { const X = PORTAL.shell.themes; await X.edit(X.list().def); }); await ready(); if (at[0] === "theme") { await H.clickIn(p, '#ed [data-sect="slides"]'); await w(p, 500); await H.clickIn(p, "#ed-th-" + at[1]); await w(p, 600); } else if (at[1] !== "basics") { await H.clickIn(p, '#ed [data-sect="' + at[1] + '"]'); await w(p, at[1] === "hero" ? 1800 : 900); await ready(); } }
    if (S.file) { await pick(T); await p.evaluate(() => PORTAL.panel.whole()); if (!(await H.feed(p, "#ed-end-upload-upload", H.PPTX(S.file)))) fail(S.name + ": no file was asked for"); await p.waitForFunction(() => { const f = document.getElementById("ed-from"); return !!f || !!document.querySelector("#ed-end-upload-replace")?.getClientRects().length; }, null, { timeout: 30000 }); await w(p, 3500); }
    if (S.up) { await pick(T); await p.evaluate(() => PORTAL.panel.whole()); if (!(await H.feed(p, "#ed-sl-file-upload", H.PPTX(S.up)))) fail(S.name + ": no file was asked for"); await p.waitForFunction(() => [...document.querySelectorAll("dialog[open] .pz-go, .pz-card .pz-go, .cz .pz-go")].some((b) => b.getClientRects().length && !b.disabled), null, { timeout: 30000 }); await w(p, 900); await p.evaluate(() => [...document.querySelectorAll("dialog[open] .pz-go, .pz-card .pz-go, .cz .pz-go")].filter((b) => b.getClientRects().length).pop().click()); await w(p, 3000); }
    if (S.part || S.bare) { const sel = S.bare ? '#ed-over .ed-o[data-k="logo"]' : '#ed-over .ed-o[data-k="title"]', n = await p.locator(sel).count(); for (let i = 0; i < (S.bare ? n : 1); i++) { const b = await p.locator(sel).first().boundingBox(); if (!b) break; await p.mouse.click(b.x + 3, b.y + 3); await w(p, 300); await p.keyboard.press(S.bare ? "Delete" : "ArrowDown"); await w(p, 500); } }
    await pick(T); await w(p, 600); return T; };
  return { open, pick };
}
module.exports = { SET, KEPT, make, LAYS, SLIDES };
