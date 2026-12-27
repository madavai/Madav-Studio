// The top bar's plan (templates/barplan.js, plan step U7; since U14 without More) against a stand-in browser: the same icons in the
// same order on every kind of page, what a page cannot use left out, every icon on the bar itself, smaller on a phone; the home's row
// (U14) one row at every width. Run by tests/test_barplan.py.
//   node tools/check-barplan.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), SRC = fs.readFileSync(path.join(ROOT, "templates", "barplan.js"), "utf8");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra ? "  (" + extra + ")" : "")); };
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(SRC, ctx);
const B = ctx.window.PORTAL.barplan, P = (kind, can, narrow, down) => B.plan({ kind, can, narrow, down }), J = (x) => JSON.stringify(x);
const ALL = { edit: true, present: true, save: true, views: true, upload: true, actions: true, full: true, about: true };

// 1. the order of the bar, the owner's (plan step U14, observation 123: no More): pencil, Present, Download, Saved views,
// Actions and decisions, Full screen (Upload since observation 340 a tile on the page's title row), then Theme and Settings (plan step U18: no Compare and no My dashboard)
{
  const d = P("dashboard", ALL);
  check(J(d.bar) === J(["edit", "present", "save", "views", "about", "actions", "full", "theme", "settings"]), "a dashboard: every icon it can use on the bar itself, Actions and decisions and Full screen after About this data, Theme and Settings at the end; no Upload (observation 340: an icon tile on the title's row)", J(d.bar));
  check(B.order.indexOf("upload") < 0, "Upload is no tool of the bar (observation 340)");
  check(d.bar.indexOf("more") < 0 && !("more" in d) && B.order.indexOf("more") < 0 && !("more" in B) && !("fold" in B), "no More anywhere: not on the bar, not in the answer, not in the rule");
  check(B.order.indexOf("add") < 0 && P("dashboard", Object.assign({ add: true }, ALL)).bar.indexOf("add") < 0, "no plus on the bar: Add is the insert bar's Chart");
}
// 2. the same on every kind of page, those a page cannot use not shown
{
  const base = { edit: true, present: true, save: true, actions: true, full: true }, kinds = ["home", "dashboard", "slide", "deck", "page"];
  const bars = kinds.map((k) => P(k, base).bar);
  check(bars.every((b) => J(b) === J(["edit", "present", "save", "actions", "full", "theme", "settings"])), "a slide, a presentation's page, the home, a dashboard and a page: the same icons in the same order", J(bars));
  const s = P("slide", ALL), h = P("home", ALL), dk = P("deck", ALL);
  check(s.bar.indexOf("views") >= 0, "a slide shows Saved views where its charts say so (plan step U9)", J(s));
  check(h.bar.indexOf("views") < 0 && J(P("dashboard", Object.assign({ cmp: true, mine: true }, ALL)).bar).indexOf("cmp") < 0 && J(P("home", Object.assign({ cmp: true, mine: true }, ALL)).bar).indexOf("mine") < 0, "the home: no Saved views; Compare and My dashboard are deleted (plan step U18): never on the bar, whatever a page says", J(h));
  check(J(dk.bar) === J(s.bar.filter((x) => x !== "views")), "a presentation's page as a slide, without Saved views (no charts of its own)", J(dk));
  check(J(P("something else", base)) === J(P("page", base)), "an unknown kind is read as a page");
  const ro = P("dashboard", { present: true, save: true, views: true, full: true, actions: true });
  check(ro.bar.indexOf("edit") < 0 && ro.bar.indexOf("upload") < 0 && ro.bar.indexOf("views") >= 0, "what the page cannot do is not shown (a viewer: no pencil, no Upload)", J(ro.bar));
}
// 3. Theme and Settings always end the bar
{
  const n = P("page", {});
  check(J(n.bar) === J(["theme", "settings"]), "a page that can do nothing else: Theme and Settings alone", J(n));
}
// 4. a page changed in place: Undo, Save and Cancel beside the pencil
{
  const e = P("page", { edit: true, editing: true, present: true }), f = P("page", { editing: true, present: true }), g = P("page", { edit: true, present: true });
  check(J(e.bar.slice(0, 4)) === J(["edit", "undo", "done", "cancel"]), "changed in place: Undo, Save and Cancel right after the pencil", J(e.bar));
  check(J(f.bar.slice(0, 4)) === J(["undo", "done", "cancel", "present"]), "a page changed in place with no pencil of its own: Undo, Save and Cancel where the pencil stands", J(f.bar));
  check(g.bar.indexOf("undo") < 0, "not while nothing is changed in place", J(g.bar));
}
// 5. a phone (observation 356, step PHN1; it replaces observation 123's "Smaller icons, one row" on a phone): the bar keeps the three-line
// button alone (Undo, Save and Cancel while a page is changed in place); every icon of the wide bar is in its sheet, in the same order,
// this page's first, then Theme and Settings (no Help since step CS1); nothing folds away and a wide window is unchanged
{
  const p = P("dashboard", Object.assign({ help: true }, ALL), true), w = P("dashboard", Object.assign({ help: true }, ALL));
  const inSheet = p.sheet ? p.sheet.page.concat(p.sheet.app) : [];
  check(J(p.bar) === J([]) && p.menu === true && p.small === true && w.small === false && !w.sheet && !w.menu, "a phone: nothing on the bar but the three-line button", J(p));
  check(J(inSheet) === J(w.bar), "a phone: the sheet holds the very icons of the wide bar, in its order", J([inSheet, w.bar]));
  check(J(p.sheet.app) === J(["theme", "settings"]) && p.sheet.page.indexOf("theme") < 0 && inSheet.indexOf("help") < 0, "a phone: the app's own two apart, last; no Help in the sheet (step CS1, observation 401: the manual is in Settings)", J(p.sheet));
  const ed = P("page", { edit: true, editing: true, save: true, help: true }, true);
  check(J(ed.bar) === J(["undo", "done", "cancel"]) && ed.sheet.page.indexOf("undo") < 0 && ed.sheet.page.indexOf("edit") === 0, "a phone, a page changed in place: Undo, Save and Cancel stay on the bar", J(ed));
  const none = P("page", {}, true);
  check(J(none.bar) === J([]) && none.menu === true && J(none.sheet.app) === J(["theme", "settings"]), "a phone, a page with no tools of its own: Theme and Settings in the sheet", J(none));
}
// 6. values in, values out: the plan names no element, changes nothing it is given and gives the same answer every time
{
  const can = Object.assign({}, ALL), a = P("dashboard", can), b = P("dashboard", can);
  check(J(a) === J(b) && J(can) === J(ALL), "the same answer every time; what it is given is left as it was");
  check(!/document|querySelector|getElementById|localStorage|addEventListener/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "no page, element or storage named in the rule");
}
// 7. plan step U9: Saved views on a slide that holds live charts, as on a dashboard; not on a slide without them (Needs attention, which stood
// beside it, left the code with step CL7, observation 477: a page that still says `attn` gets no icon for it)
{
  const s = P("slide", { edit: true, present: true, save: true, views: true }), n = P("slide", { edit: true, present: true, save: true });
  check(J(s.bar) === J(["edit", "present", "save", "views", "theme", "settings"]), "a slide with live charts: Saved views where a dashboard has them", J(s.bar));
  check(n.bar.indexOf("views") < 0, "a slide without charts does not show them", J(n.bar));
  check(["dashboard", "slide", "home", "data"].every((k) => { const x = P(k, Object.assign({ attn: true }, ALL)), y = P(k, Object.assign({ attn: true }, ALL), true); return J(x).indexOf("attn") < 0 && J(y).indexOf("attn") < 0; }), "CL7: Needs attention is no tool of the bar, its sheet or a page's own place, whatever a page says");
  check(J(P("slide", { save: true, views: true }, true).sheet.page) === J(["save", "views"]), "on a phone they stand in the sheet, as a dashboard's do (step PHN1, observation 356)");
  const hm = P("home", { theme: true, settings: true, help: true, eyes: true }, true);
  check(J(hm.bar) === J(["theme"]) && hm.sheet.app.indexOf("theme") < 0 && hm.sheet.app.indexOf("settings") >= 0 && P("dashboard", { theme: true, settings: true }, true).sheet.app.indexOf("theme") >= 0,
    "on a phone the home's bar keeps Switch light and dark (observation 368 (f)); another page's stays in the sheet", J(hm));
  check(P("deck", { views: true }).bar.indexOf("views") < 0 && P("page", { views: true }).bar.indexOf("views") < 0, "Saved views stands on a dashboard and a slide only");
}
// 8. plan step U9: one table for Present and Download (`offers`): a dashboard and a slide offer alike where they can
{
  const O = (kind, has) => B.offers({ kind, has }), base = { page: true };
  const d = O("dashboard", Object.assign({ viewer: true, lines: true, steps: true, json: true, slides: true }, base)), s = O("slide", Object.assign({ steps: true }, base));
  check(d.present === "page" && s.present === "page", "Present: a dashboard and a slide by itself are presented alone, as a slide, their steps one by one");
  check(J(d.save) === J(["html", "pdf", "slides", "lines", "deck", "steps"]), "a dashboard's Download: HTML, the PDF report (information only deleted, step CS1), slides made from it (step HD1), its lines, a presentation file, a slide per step (a built-in page's data file left with the pages, step CL8)", J(d.save));
  check(J(s.save) === J(["html", "pdf", "deck", "steps"]), "a slide read by itself, outside a presentation: the same rows in the same order, without what it does not have (lines)", J(s.save));
  check(J(O("dashboard", base).save) === J(O("slide", base).save), "the same page on both kinds offers the same rows: one table", J([O("dashboard", base).save, O("slide", base).save]));
  const k = O("slide", { page: true, deck: true });
  check(k.present === "deck" && !("via" in k) && J(k.save) === J(["html", "pdf", "pics", "deck", "steps"]) && O("deck", { page: true }).present === "deck", "inside a presentation (a slide always stands in one): Present plays it, Download opens its window (that presentation alone) with HTML, PDF, pictures (step HD1), a presentation file and steps", J(k));
  check(!("via" in d) && d.present === "page" && k.save.every((x) => x === "pics" || d.save.indexOf(x) >= 0), "AF-E1: Download is one window on both: no `via` any more (a dashboard's menu is deleted); a dashboard's window offers every file a slide's does, in the same order, and its own kinds beside them", J([d.save, k.save]));
  check(O("home", {}).present === "choose" && !("via" in O("home", {})) && O("page", {}).present === "choose", "the home and a section: Present chooses pages, Download opens the portal's window");
  check(O("page", { page: true, nohtml: true, nodeck: true }).save.indexOf("html") < 0 && O("page", { page: true, nodeck: true }).save.indexOf("deck") < 0 && O("page", { page: true, nodeck: true, steps: true }).save.indexOf("steps") < 0, "a page that cannot be a file by itself or a presentation file is offered neither");
  check(J(B.save) === J(["html", "pdf", "slides", "lines", "deck", "steps"]), "Download's rows, in their one order");
}
// 9. plan step U14 (observation 120): the home's row, one row at every width; the controls' words go from the left as the width narrows
{
  const parts = [{ id: "all", words: 64, icon: 36 }, { id: "dash", words: 104, icon: 36 }, { id: "deck", words: 118, icon: 36 }, { id: "shelf", words: 170, icon: 52 }, { id: "new", words: 80, icon: 40 }];
  const R = (width) => B.row({ width, gap: 8, search: 160, parts }), wide = R(1400), mid = R(600), nar = R(520), tiny = R(358);
  check(J(wide.icons) === J([]) && wide.search === 1400 - (64 + 104 + 118 + 170 + 80 + 40), "wide: every control with its words, the search takes the rest", J(wide));
  check(J(mid.icons) === J(["all", "dash", "deck"]) && mid.search >= 160, "narrower: All, Dashboards and Presentations drop their words first", J(mid));
  check(J(nar.icons) === J(["all", "dash", "deck", "shelf"]) && nar.search >= 160, "narrower still: Recently deleted next, New keeps its word longest", J(nar));
  check(J(tiny.icons) === J(["all", "dash", "deck", "shelf", "new"]) && tiny.search === 160, "a phone: icons alone, the search at its least, one row (never two)", J(tiny));
  check([1440, 1024, 768, 390].every((w, i, a) => i === 0 || R(w).icons.length >= R(a[i - 1]).icons.length), "the narrower the window, never more words");
  check(J(B.row({ width: 800, gap: 8, search: 160, parts: [{ id: "x", words: 30, icon: 30 }] }).icons) === J([]) && J(B.row({}).icons) === J([]), "a control with no shorter form keeps it; nothing given, nothing changed");
}
// 10. plan step U16 (observations 124, 131): one rule for every row of controls (`fit`, `row` generalised): words go by rank until the row
// fits, a control never grows, a control without an icon keeps its words, the flexible part never below its least, `fits` says when even
// icons are too many (the row scrolls sideways, never a second line)
{
  const parts = [{ id: "new", words: 80, icon: 34, rank: 9 }, { id: "filter", words: 90, icon: 34, rank: 1 }, { id: "label", words: 60 }, { id: "dl", words: 110, icon: 34, rank: 2 }];
  const F = (width, flex) => B.fit({ width, gap: 8, flex: flex || 0, parts }), need = 80 + 90 + 60 + 110 + 4 * 8;
  check(J(F(need).icons) === J([]) && F(need).fits && F(need).flex === 0, "room enough: every control with its words, one row", J(F(need)));
  check(J(F(need - 1).icons) === J(["filter"]) && F(need - 1).fits, "a pixel less: the lowest rank drops its words first, whatever its place", J(F(need - 1)));
  check(J(F(need - 60).icons) === J(["filter", "dl"]) && J(F(230).icons) === J(["filter", "dl", "new"]), "narrower: the next rank, the highest last", J([F(need - 60), F(230)]));
  const tiny = F(120);
  check(J(tiny.icons) === J(["filter", "dl", "new"]) && tiny.fits === false && tiny.icons.indexOf("label") < 0, "too narrow even as icons: every icon form used, a control with no icon keeps its words, `fits` false (the row scrolls sideways, never wraps)", J(tiny));
  const g = B.fit({ width: 500, gap: 8, flex: 200, parts }), h = B.fit({ width: 900, gap: 8, flex: 200, parts });
  check(g.flex >= 200 && h.flex === 900 - need && J(h.icons) === J([]), "the flexible part (a title, the trail, a search) takes what is left, never less than its least", J([g, h]));
  const odd = B.fit({ width: 10, parts: [{ id: "w", words: 30, icon: 40 }, { id: "z", words: 20, icon: 20 }] });
  check(J(odd.icons) === J([]), "never grows: an icon form as wide as its words or wider is never chosen", J(odd));
  check([1440, 1024, 768, 390].every((w, i, a) => i === 0 || F(w).icons.length >= F(a[i - 1]).icons.length), "the narrower the window, never more words");
  const same = JSON.stringify(parts); B.fit({ width: 100, parts }); check(JSON.stringify(parts) === same && J(B.fit({})) === J({ icons: [], flex: 0, fits: true }), "values in, values out: what it is given is left as it was; nothing given, nothing changed");
  check(B.fit({ width: -40, parts: [] }).fits === false && B.fit({ width: -40, parts: [{ id: "a", words: 50, icon: 20 }] }).fits === false, "a row whose other parts alone are wider than it (a page's filters, which have no icons) does not fit: it scrolls sideways", J(B.fit({ width: -40, parts: [] })));
  const r = B.row({ width: 520, gap: 8, search: 160, parts: [{ id: "all", words: 64, icon: 36 }, { id: "dash", words: 104, icon: 36 }, { id: "deck", words: 118, icon: 36 }, { id: "shelf", words: 170, icon: 52 }, { id: "new", words: 80, icon: 40 }] }),
    f = B.fit({ width: 520, gap: 8, flex: 160, parts: [{ id: "all", words: 64, icon: 36 }, { id: "dash", words: 104, icon: 36 }, { id: "deck", words: 118, icon: 36 }, { id: "shelf", words: 170, icon: 52 }, { id: "new", words: 80, icon: 40 }] });
  check(J(r.icons) === J(f.icons) && r.search === f.flex, "the home's row is the same rule: `row` is `fit` with the search as its flexible part (one rule, not two)", J([r, f]));
}
// 11. step CS1 (observation 401, chosen "Off the bar on every page"; it replaces plan step H1's ? at the bar's right end): no Help on the bar
// of any kind of page, nor in a phone's sheet, whatever the page says; the rule's order ends with Theme and Settings
{
  const kinds = ["home", "dashboard", "slide", "deck", "page"], H = Object.assign({ help: true }, ALL);
  check(kinds.every((k) => { const b = P(k, H).bar; return b.indexOf("help") < 0 && J(b.slice(-2)) === J(["theme", "settings"]); }), "no Help on the bar of any kind of page, even where the page says it has the manual; Theme and Settings end it", J(P("home", H).bar));
  check(kinds.every((k) => { const p = P(k, H, true); return p.sheet.page.concat(p.sheet.app).indexOf("help") < 0; }) && B.order.indexOf("help") < 0 && J(B.order.slice(-2)) === J(["theme", "settings"]), "a phone's sheet holds no Help either; the rule's order names none");
}
// 12. step CS1 (observations 401 and 402): where the page holds a place for its tools (`down`: the home's row of the documents, the first
// line of a presentation's page, a slide read, its cover or closing), its own tools leave the bar for it, in the bar's order: everything
// left of Full screen but Undo, Save and Cancel; Full screen, Theme and Settings stay; a phone's answer is unchanged
{
  const E = Object.assign({ eyes: true }, ALL), h = P("home", E, false, true), w = P("home", E);
  check(J(h.down) === J(["edit", "present", "save", "eyes", "about", "actions"]) && J(h.bar) === J(["full", "theme", "settings"]) && J(h.down.concat(h.bar)) === J(w.bar) && !("down" in w),
    "the home: the pencil, Present, Download, the eye list, About this data (where it says so) and Actions and decisions go to the page's place in the bar's order; the bar keeps Full screen, Theme and Settings; with no place the answer is as before", J([h, w]));
  const dk = P("deck", E, false, true), sl = P("slide", E, false, true), db = P("dashboard", E, false, true);
  check(J(dk.down) === J(["edit", "present", "save", "eyes", "about", "actions"]) && J(sl.down) === J(["edit", "present", "save", "views", "about", "actions"]) && [dk, sl, db].every((x) => J(x.bar) === J(["full", "theme", "settings"])),
    "a presentation's page and a slide read: their own tools (Saved views where they have them) in the page, Full screen, Theme and Settings on the bar", J([dk, sl]));
  const ed = P("home", Object.assign({ editing: true }, E), false, true);
  check(J(ed.bar) === J(["undo", "done", "cancel", "full", "theme", "settings"]) && ed.down[0] === "edit" && ["undo", "done", "cancel"].every((x) => ed.down.indexOf(x) < 0),
    "while the home is arranged (or a page changed in place) Undo, Save and Cancel stay on the bar where they stood; the pencil, lit, in the page", J(ed));
  const ph = P("home", E, true, true), ph0 = P("home", E, true);
  check(J(ph) === J(ph0) && !("down" in ph) && ph.sheet.page.indexOf("edit") === 0, "a phone and a tablet: nothing moves, the three-line sheet holds the tools as before (the page's place stands hidden)", J(ph));
}
// step PT1 (the owner's observation 304: "on the top row in slides, on the homepage, and on the dashboards page"; chosen "After the download
// icon"; it stood first on a presentation's page since plan step DT1): the eye list right after Download, the same place on a presentation's
// page, a dashboard and the home, only while the page says it can; never on a slide or a page of the portal
{
  const E = Object.assign({}, ALL, { eyes: true }), after = (k) => { const b = P(k, E).bar; return b.indexOf("eyes") === b.indexOf("save") + 1; };
  check(["deck", "dashboard", "home"].every(after) && ["slide", "page"].every((k) => P(k, E).bar.indexOf("eyes") < 0) && ["deck", "dashboard", "home"].every((k) => P(k, ALL).bar.indexOf("eyes") < 0),
    "the eye list right after Download on a presentation's page, a dashboard and the home, only while the page says it can; on no slide or page of the portal", J(["deck", "dashboard", "home"].map((k) => P(k, E).bar)));
}
// observation 444 (chosen "Tools on the bar"): a tablet (`tablet` with `narrow`) takes a presentation's own tools into its place as a
// computer does (`down`), the bar and the sheet as a phone's but without them; the home's answer and a phone's are unchanged
{
  const E = Object.assign({ eyes: true }, ALL), Q = (k, o) => B.plan(Object.assign({ kind: k, can: E, narrow: true, tablet: true, down: true }, o || {}));
  const dk = Q("deck"), sl = Q("slide"), cw = P("deck", E, false, true), ph = P("deck", E, true, true), hm = Q("home"), hm0 = P("home", E, true, true);
  check(J(dk.down) === J(cw.down) && J(sl.down) === J(P("slide", E, false, true).down) && dk.small && dk.menu && J(dk.sheet.page) === J(["full"]) && J(dk.sheet.app) === J(["theme", "settings"]) && !dk.bar.length,
    "444: on a tablet a presentation's page and a slide read hold the computer's tools in the page (bar.js hands no `tablet` where the place's row holds a pager, observation 443); the three-line sheet keeps Full screen, Theme and Settings", J([dk, sl]));
  const ed = Q("deck", { can: Object.assign({ editing: true }, E) });
  check(J(ed.bar) === J(["undo", "done", "cancel"]) && ed.down[0] === "edit" && ["undo", "done", "cancel"].every((x) => ed.down.indexOf(x) < 0), "444: while changed in place Undo, Save and Cancel stay on a tablet's bar", J(ed));
  check(J(hm) === J(hm0) && !("down" in ph) && ph.sheet.page.indexOf("edit") === 0 && J(Q("deck", { down: false })) === J(P("deck", E, true)), "444: the home's answer (observation 445's), a phone's and a page with no place are unchanged", J([hm, ph]));
}
// a data source's own page (step DA3a): the bar holds Theme and Settings alone, whatever the page says it can do; a phone the same.
// (the bell of step DA3f, which stood there while something waited, left the code with step CL7)
{
  const calm = Object.assign({ editing: true, eyes: true, views: true, about: true }, ALL);
  const d = P("data", calm), n = P("data", calm, true);
  check(J(d.bar) === J(["theme", "settings"]) && B.kinds.indexOf("data") >= 0, "a data source's own page: Theme and Settings alone, no pencil, Present, Download or eye", J(d.bar));
  check(!n.bar.length && J(n.sheet.page) === "[]" && J(n.sheet.app) === J(["theme", "settings"]), "on a phone its sheet holds Theme and Settings, nothing of a page's own", J(n));
}
// observation 445 (the owner: "Tools on the bar"; decision 5130): a tablet's bar holds `fit` places; what a phone puts in the sheet stands
// on the bar in the bar's order while it all fits, else the first `fit` - 1 and the three lines; a phone without `fit` unchanged
{
  const can = { edit: true, present: true, save: true, eyes: true, actions: true, full: true }, T = (kind, fit, editing) => B.plan({ kind, can: Object.assign({ editing: !!editing }, can), narrow: true, fit });
  const all = T("home", 20), few = T("home", 5), none = T("home", 1), ed = T("dashboard", 6, true), ph = P("home", can, true);
  check(J(all.bar) === J(["edit", "present", "save", "eyes", "actions", "full", "theme", "settings"]) && !all.menu && !all.small, "445: a tablet with room: every tool of the home on the bar, in the bar's order, no three lines", J(all));
  check(J(few.bar) === J(["edit", "present", "save", "theme"]) && few.menu && J(few.sheet.page) === J(["eyes", "actions", "full"]) && J(few.sheet.app) === J(["settings"]), "445: five places: the home's Theme, three tools and the three lines; the sheet keeps only what does not fit", J(few));
  check(J(none.bar) === J(["theme"]) && J(none.sheet) === J(ph.sheet) && none.menu, "445: one place (the home's Theme): the phone's sheet", J(none));
  check(J(ed.bar) === J(["edit", "undo", "done", "cancel", "present"]) && J(ed.sheet.page) === J(["save", "eyes", "actions", "full"]), "445: Undo, Save and Cancel take their places on a tablet's bar first, as on a phone's, then the tools that fit", J(ed));
  const dk = B.plan({ kind: "deck", can, narrow: true, tablet: true, down: true, fit: 20 }), dk0 = B.plan({ kind: "deck", can, narrow: true, tablet: true, down: true });
  check(J(dk) === J(dk0) && dk.down && dk.down.indexOf("edit") >= 0, "445 with 444: a presentation's place on a tablet keeps 444's own tools in its head, `fit` changes nothing there (decision 5134)", J(dk));
  check(ph.small && J(ph.bar) === J(["theme"]) && J(ph.sheet.page) === J(["edit", "present", "save", "eyes", "actions", "full"]), "445: a phone unchanged", J(ph));
}
// step FX21 (observation 488: "move them in the same row as the rest of the tile icons"): a dashboard's title row holds its tools, on a
// computer and on a tablet, by the very rule of the home, a presentation and a slide; nothing of the page's own ever fills the three lines
// (observation 449's `more` left the rule with the tools that folded: a full row goes on a second line); a phone is unchanged
{
  const can = { edit: true, present: true, save: true, eyes: true, views: true, about: true, actions: true, full: true }, SEVEN = ["edit", "present", "save", "eyes", "views", "about", "actions"];
  const pc = B.plan({ kind: "dashboard", can, down: true }), tb = B.plan({ kind: "dashboard", can, narrow: true, tablet: true, down: true, fit: 20 }), ph = B.plan({ kind: "dashboard", can, narrow: true, down: true }), was = B.plan({ kind: "dashboard", can, narrow: true });
  check(J(pc.down) === J(SEVEN) && J(pc.bar) === J(["full", "theme", "settings"]), "FX21: a dashboard on a computer: the seven stand in its title's row in the bar's order, Full screen, Theme and Settings on top", J(pc));
  check(J(tb.down) === J(SEVEN) && !tb.bar.length && J(tb.sheet) === J({ page: ["full"], app: ["theme", "settings"] }), "FX21: a tablet the same; its three lines keep Full screen, Theme and Settings", J(tb));
  check(J(ph) === J(was) && J(ph.sheet.page) === J(SEVEN.concat(["full"])), "FX21: a phone keeps every tool in its three-line sheet", J(ph));
  check(J(B.plan({ kind: "dashboard", can, narrow: true, fit: 20, more: true })) === J(B.plan({ kind: "dashboard", can, narrow: true, fit: 20 })), "FX21: `more` asks for nothing any more");
}
console.log(bad ? bad + " check(s) failed" : "All checks passed"); process.exit(bad ? 1 : 0);
