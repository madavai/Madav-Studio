// The top bar's plan (plan step U7; the owner's observation 91; since U14 without More): which icons the top bar shows and in which
// order, the same on every page. A pure rule: values in, values out; no page, no screen and no element named. The shell's bar asks it
// each time it paints (templates/shell/bar.js `paintBar`) and lays its buttons out by the answer; tools/check-barplan.mjs checks it.
//
//   PORTAL.barplan.plan({ kind, can, narrow, down, fit }) -> { bar: [...], small } (with `down` also { down: [...] }; on a phone also { menu,
// sheet: { page: [...], app: [...] } })
//
// Plan step U14 (the owner's observation 123: "remove this three-dot. I don't want this more option... Always show all icons on every
// page"; on a phone "Smaller icons, one row"): no More; every icon a page can use stands on the bar itself, in one order.
// `kind`: what the page is: "home", "dashboard", "slide", "deck" (a presentation's page of slides, its cover or closing) or "page" (a
// page of the portal read as it is) or "data" (a data source's own page, step DA3a: nothing of the bar's own tools, whatever the page
// says it can do; Theme and Settings alone, beside the shell's Back, Forward and title); anything else is read as "page".
// `can`: what the page can do now, each true or false: eyes (a presentation's eye list, first, before the pencil: plan step DT1,
// observation 234; on a presentation's page alone), edit (the pencil), editing (a page changed in place: Undo, Save and Cancel
// where the pencil stands, shown with it or without it), present, save (Download), views (Saved views), about (About this data), actions (Actions and decisions), full (Full screen). No upload: since observation 340 it is an icon tile
// at the right of a page's title row, deleted from the bar.
// Plan step U18 (observations 126, 134): no My dashboard shortcut and no Compare: neither is a tool of the bar any more.
// No Help icon (step CS1, observation 401, chosen "Off the bar on every page"; it replaces plan step H1's ? at the bar's right end): the
// manual opens from Settings' Help row ("How to"), the ? key and F1; nothing of the bar, its sheet or its plan names it.
// `tablet` (observation 444): with `narrow` and `down`, a tablet's presentation pages and dashboards take their own tools in the page (below).
// `down` (step CS1, observations 401 and 402): the page that shows holds a place of its own for its tools (the home's row of the
// documents, the first line of a presentation's page, slide, cover or closing; since step FX21, observation 488, a dashboard's title row); on a computer and a tablet (not `narrow`) its own tools,
// everything the bar would show left of Full screen but Undo, Save and Cancel, leave the bar for that place, in the bar's order (`down`
// in the answer); Undo, Save and Cancel, Full screen, Theme and Settings stay on the bar. A phone's answer is unchanged.
// `narrow`: a phone's width (observation 356, step PHN1; on the home Theme stays on the bar, observation 368 (f); the owner: "on the top row, there are too many icons to scroll. Maybe we can move
// that under one small icon with three lines"; chosen "Sheet from below"; it replaces U14's "one row that may scroll sideways; never a
// menu" on a phone alone): `bar` keeps only Undo, Save and Cancel while a page is changed in place, `menu` is true when anything is left
// for the three-line button, and `sheet` holds every other id the wide bar would show, in its order: `page` (this page's tools) and
// `app` (Theme, Settings); nothing is left out, a wider window's answer is unchanged.
// `fit` with `narrow` (observation 445, the owner: "Tools on the bar"; decision 5130): a tablet, whose bar holds `fit` keys of the plan;
// Undo, Save and Cancel (and the home's Theme) take theirs first, as on a phone; what a phone puts in the sheet stands on the bar, in the
// bar's order, not `small`, when it all fits in the places left; else as many less one (the three lines take the last place) and the sheet keeps only the ids past them, `menu` true. Without `fit` a phone's answer is unchanged.
// The answer: `bar` the bar's ids in order, Theme and Settings at its end.
// Nothing a page cannot use is in it.
// Saved views stand on a dashboard and on a slide that holds live charts (plan step U9: the slide's paint says `views` only then); Needs
// attention on every page that says it has something to show there.
//
//   PORTAL.barplan.offers({ kind, has }) -> { present, save: [...] }  (plan step U9: one table for Present and Download, so a dashboard
// and a slide offer alike where they can)
// `has`, each true or false: page (a page that is read by itself: a dashboard, a slide; not the home or a section),
// deck (it stands in a presentation: one of its slides, its page of slides, its cover or closing), viewer (its figures go into a file with
// a small viewer of its own, the engine's), nohtml (it cannot be a file of itself alone), nodeck (no presentation file of it), lines (its
// lines as a spreadsheet file), slides (a presentation in the app is made from it: a dashboard, step HD1), steps (it has steps: a presentation file with a slide per step).
// `present`: "page" (the page alone, as a slide: its steps one by one), "deck" (the presentation it stands in) or "choose" (the window
// that chooses pages). Download offers its files in ONE place on every kind of page, the portal's Download window (step AF-E1; the
// audit's finding F3, row 39; the owner's observation 326: "Download (the one window on both)"): inside a presentation that
// presentation alone, a slide included, which always stands in one; on a page read by itself (a dashboard) that page, with its own
// kinds of file; else the portal or chosen pages. The answer `via` ("menu" for a page, "window" else) is deleted. `save`: the files
// offered, in order: "html" (an HTML file that works by itself), "pdf" (the PDF report; information only was deleted by step CS1,
// observation 391), "slides" (a presentation in the app, a slide a page of each tab),
// "lines" (a spreadsheet file of its lines), "pics" (a presentation's slides as pictures), "deck" (a presentation file), "steps" (a slide per step).
//
//   PORTAL.barplan.row({ width, gap, search, parts: [{ id, words, icon }] }) -> { icons: [ids], search }  (plan step U14; the owner's
// observation 120: the home's row above the documents, "I don't want them to appear in two rows"): the search at the left, the controls
// at the right; each control as wide as `words` (its words and icon) or `icon` (its icon alone). While the row does not fit `width`, the
// controls drop their words one by one from the left (All · Dashboards · Presentations first, New last); the search takes what is left,
// never less than `search` (its least width). `icons`: the ids drawn as icons alone; `search`: the search's width.
//
//   PORTAL.barplan.fit({ width, gap, flex, parts: [{ id, words, icon, rank }] }) -> { icons: [ids], flex, fits }  (plan step U16; the
// owner's observations 124 and 131: "wherever it is possible to show relevant objects as an icon without texts, so that everything stays
// in the same row"; "They need to remain compact at their original size. Just text becomes icons"): `row` generalised to every row of
// controls in the app (the top bar, a page's filters and tools, a tile's head, the editing screen's lines, a window's rows): a control
// with an icon drops its words by its `rank` (lowest first) until the row fits; `fits` false when even its icons do not (the row then
// scrolls sideways, or goes on a further line where the helper says so). Screen code only measures and applies it (templates/rowfit.js, `PORTAL.rowfit`).
(function () {
  var P = (window.PORTAL = window.PORTAL || {});
  // the bar's order, left to right; Theme and Settings end the bar (plan step U14: what More held stands on the bar, after Upload)
  var BAR = ["edit", "undo", "done", "cancel", "present", "save", "eyes", "views", "about", "actions", "full"], END = ["theme", "settings"];
  // which kinds of page may show a tool at all (a tool not named here may show on every kind of page that can use it)
  var ONLY = { views: ["dashboard", "slide"], eyes: ["deck", "dashboard", "home"] };      // the eye list after Download (step PT1, observation 304)
  var KINDS = ["home", "dashboard", "slide", "deck", "page", "data"], EDIT = ["undo", "done", "cancel"];      // EDIT: on a phone's bar while a page is changed in place (step PHN1)
  var STAY = EDIT.concat(["full"]);      // what stays on the bar when the page holds its own tools (step CS1, observations 401 and 402)
  function kindOf(k) { return KINDS.indexOf(k) >= 0 ? k : "page"; }
  function shows(id, kind, can) {
    if (!can[id]) return false;
    if (kind === "data") return false;      // a data source's own page reads only (step DA3a): no pencil, no Present, no Download, no eye
    if (id === "undo" || id === "done" || id === "cancel") return !!can.editing;      // where the pencil stands, while a page is changed in place (also a page changed in place without it)
    return !ONLY[id] || ONLY[id].indexOf(kind) >= 0;
  }
  function plan(o) {
    o = o || {}; var kind = kindOf(o.kind), can = {}, src = o.can || {};
    Object.keys(src).forEach(function (k) { can[k] = !!src[k]; });
    can.undo = can.done = can.cancel = !!can.editing;
    var bar = BAR.filter(function (id) { return shows(id, kind, can); }).concat(END);
    // `tablet` (observation 444, chosen "Tools on the bar"): the phone's navigation on a tablet; a presentation's page (bar.js: never a row whose pager goes up, 443), slide read, cover,
    // closing or dashboard (step FX21) that holds a place takes its own tools there as on a computer (`down`), the rest as a phone's (the three lines' sheet
    // keeps only what does not stand in the page); the home's bar is observation 445's
    if (o.narrow && o.tablet && o.down && kind !== "home") {
      var lowT = function (id) { return BAR.indexOf(id) >= 0 && STAY.indexOf(id) < 0; }, pt = plan({ kind: kind, can: src, narrow: true });
      pt.down = bar.filter(lowT); pt.sheet.page = pt.sheet.page.filter(function (id) { return !lowT(id); });
      pt.menu = pt.sheet.page.length + pt.sheet.app.length > 0; return pt;
    }
    if (!o.narrow && o.down) {
      var low = function (id) { return BAR.indexOf(id) >= 0 && STAY.indexOf(id) < 0; };
      return { bar: bar.filter(function (id) { return !low(id); }), small: false, down: bar.filter(low) };
    }
    if (!o.narrow) return { bar: bar, small: false };
    // the home's top bar on a phone keeps Switch light and dark beside New and the three lines (observation 368 (f): "On the top bar of the
    // main screen, you will have New + Light Mode screen and the three lines")
    var keep = function (id) { return EDIT.indexOf(id) >= 0 || (kind === "home" && id === "theme"); };
    var stay = bar.filter(keep), rest = bar.filter(function (id) { return !keep(id); });
    // a tablet (observation 445, chosen "Tools on the bar"): the first `fit` of the rest stand on the bar as on a computer, in the bar's
    // order; the sheet holds only those past them (none: no three lines)
    if (typeof o.fit === "number") {
      var n = Math.max(0, Math.floor(o.fit) - stay.length), on = rest.slice(0, rest.length > n ? Math.max(0, n - 1) : n); rest = rest.slice(on.length);      // the three lines take a place when needed
      stay = bar.filter(function (id) { return keep(id) || on.indexOf(id) >= 0; });
    }
    return { bar: stay, small: typeof o.fit !== "number", menu: rest.length > 0,
      sheet: { page: rest.filter(function (id) { return END.indexOf(id) < 0; }), app: rest.filter(function (id) { return END.indexOf(id) >= 0; }) } };
  }
  // plan step U16 (observations 124, 131): the one rule for every row of controls in the app, `row` generalised. A control with an icon
  // (`icon` narrower than `words`) drops its words, the lowest `rank` first (the same rank: the leftmost first), until the row fits; a
  // control is never made wider than with its words (its icon form is used only when it is narrower), nothing grows taller (the rule
  // knows widths alone). `flex`: the least width of the one part that takes what is left (a title, a search, the trail), 0 when none.
  // The answer: `icons` the ids drawn as their icon alone, in the order they dropped; `flex` the width left for the flexible part;
  // `fits` whether the row fits in one line (false: even as icons it does not; the row then scrolls sideways, never a second line).
  function fit(o) {
    o = o || {}; var W = +o.width || 0, gap = Math.max(0, +o.gap || 0), least = Math.max(0, +o.flex || 0), parts = Array.isArray(o.parts) ? o.parts : [];
    var icons = [], num = function (v) { return Math.max(0, +v || 0); }, wide = function (p) { return icons.indexOf(String(p.id)) >= 0 ? Math.min(num(p.icon), num(p.words)) : num(p.words); };
    function used() { return parts.reduce(function (a, p) { return a + wide(p); }, 0) + gap * parts.length; }
    var order = parts.map(function (p, i) { return { p: p, i: i, r: isFinite(+p.rank) && p.rank !== null && p.rank !== "" ? +p.rank : i }; })
      .filter(function (x) { return x.p.icon != null && num(x.p.icon) < num(x.p.words); })
      .sort(function (a, b) { return a.r - b.r || a.i - b.i; });
    for (var k = 0; k < order.length && W - used() < least; k++) icons.push(String(order[k].p.id));
    var left = Math.round(W - used());
    return { icons: icons, flex: Math.max(least, left), fits: left >= least };
  }
  // the home's row (plan step U14) is `fit` with the search as its flexible part, its controls dropping their words from the left
  function row(o) {
    o = o || {}; var parts = (Array.isArray(o.parts) ? o.parts : []).map(function (p, i) { return { id: p.id, words: p.words, icon: +p.icon || 0, rank: i }; });
    var f = fit({ width: o.width, gap: o.gap, flex: o.search, parts: parts });
    return { icons: f.icons, search: f.flex };
  }
  var SAVE = ["html", "pdf", "slides", "lines", "deck", "steps"], WIN = ["html", "pdf", "pics", "deck", "steps"];      // `WIN`: what the Download window offers for the pages it holds
  function offers(o) {
    o = o || {}; var kind = kindOf(o.kind), has = {}, src = o.has || {};
    Object.keys(src).forEach(function (k) { has[k] = !!src[k]; });
    if (kind === "deck" || has.deck) return { present: "deck", save: WIN.slice() };
    if (kind === "home" || !has.page) return { present: "choose", save: WIN.slice() };
    var ok = { html: !has.nohtml, pdf: true, slides: has.slides, lines: has.lines, deck: !has.nodeck, steps: !has.nodeck && has.steps };
    return { present: "page", save: SAVE.filter(function (k) { return ok[k]; }) };
  }
  P.barplan = { plan: plan, row: row, fit: fit, offers: offers, save: SAVE.slice(), order: BAR.concat(END), kinds: KINDS.slice() };
})();
