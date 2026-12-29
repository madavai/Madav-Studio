/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: chead
*/
// One chart's head and its three dots, as values (plan step U5; the owner's observations 90 and 91:
// "I don't want the user to feel two different objects inside the same application"; "one tile and its controls, one chart window";
// rules first, observation 108). One rule for a dashboard's tile and a chart on a slide: what its head shows (its form and the forms
// that can show it, Measure, By), what its three dots offer and in which order, where its source arrow leads and whether the filter icon
// shows, and what a change made in the head gives (which window adds a chart, `win`,
// asked only by the bar's hidden shortcut to a page's own add, was deleted with it by plan step D6). Nothing here names a screen or touches a page:
// values in, values out. The screens draw what these say (PORTAL.farNode.head draws the head, the engine's tile and the slide's chart
// draw the same three dots), and every change is checked by the page's own rule (`put`, the engine's).
//
//   head(t)         t: { d: { form, m, dims, split, title }, forms, measures, dims: [[key, label]], page, href, from, here, on, mode, held }
//                   -> { form: { now, list }, m: { now, word, list }, by: { now, word, list } | null, arrow: { says, tip, href } | null,
//                        filter: { n, words, tip } | null, back, kept } ; null where nothing can be changed (no description). In a
//                   downloaded file (mode "file", plan step U11) the same head: its source named without a way there, no filter icon (the
//                   file's filters are its own row), nothing kept and nothing to go back to
//   dots(t)         where "file" (plan step U11): what a file can do with one tile, nothing that arranges: its figures as a spreadsheet,
//                   the tile as a picture and, where the file holds lines (`rows`), the lines behind it (`many`: the file's word for them)
//   by(dims, d)     the groupings By offers: the first one and every one the chart does not already use (nor splits by)
//   dots(t)         t: { where: "dash" | "slide", mode: "edit" | "read" | "present", kind: "own" | "std" | "far" | "part", can, rows,
//                   from, here, figures, factory, slides, others, downloads, held, memo, ideas, tabs, notes, web } -> [{ k, word, fold, bad }] in the one order of ORDER
//                   (`web`, group FR-S, plan row F31: the tile can be put on another web page; its entry asks the core row `anywhere`)
//                   One list for a dashboard's tile and a chart on a slide (step AF-E1; the audit's finding F3, the owner's observation
//                   326): whether the three dots stand there at all is the core engine's row `chead` (`on(where)`); an entry stands
//                   where the place can do it, said by the place as a value (`can`: it may be changed here; `tabs`: the page has tabs;
//                   `notes`: a note under it; `rows`: it stands in a grid's rows, so Width, Earlier and Later, which a free page does
//                   not have by nature; `others`, `slides`, `downloads`: how many it can be sent to, put on, downloaded as; `mine`),
//                   Collect by its own row `collect`. Nothing is decided by `where`, which names the place in two of the words
//   on(where)       whether a chart's head and three dots stand on that surface: PORTAL.core.allowed("chead", ...), the row of Admin
//                   Control (Dashboard on, Slides off to start with); where the core engine is not there (a file), as the row starts
//                   (`ideas`, plan step RG2: the tile has ideas to offer; "Ideas" then stands after "Change this chart", also once dismissed)
//                   (`mine`, plan steps FT2 and OT1: a chart its file made, changed since; "Back to the chart as designed" then stands before "Remove")
//   change(d, k, v, put)   a change made in the head (k "form" | "m" | "by" | "f.<column>" with the values kept, plan step FT1), by the page's own rule `put(d, key, v)` -> { d } | { why }
//   parts(t)        which parts of a live chart's tile a place shows (plan step NF3; the owner's observation 150, fault 13: "a live chart's
//                   tile head (form button, Measure and By pickers, arrow, "...") shows on a slide and in the show"). t: { where: "slide" |
//                   "dash", title, on } -> { head, dots, arrow, filter, title }. On a slide (its editing screen, read and presented) a live
//                   chart reads as a picture of a chart reads: no head, no three dots, no source arrow; its own title only where the
//                   slide's chart has one; the filter icon only while a click on a mark filters it (the way back to the view it keeps).
//                   Anywhere else (a dashboard's tile) every part, as before. Since step AF-E1 that is no test of the surface: it is
//                   the row `chead` of the core engine's table, off on slides to start with (the NF3 look kept) and a working switch
//                   of Admin Control on both; switched on for slides a chart there shows every part, switched off for dashboards a
//                   tile shows none (its title stays, it is dragged by it; its options stay in the editing screen's panel)
//                   `detail` (plan step Y12, chapters): the row `chap`; on, the source arrow stands on both surfaces as "See the detail"
//                   (PORTAL.chapters: its page opened at the chart's view, and Back)
PORTAL.chead = (function () {
  var ORDER = ["change", "ideas", "alive", "from", "figures", "factory", "open", "dup", "tab", "send", "slide", "collect", "web", "note", "width", "earlier", "later", "download", "sheet", "picture", "copypic", "lines", "back", "designed", "remove"];
  var FOLD = { tab: 1, send: 1, slide: 1, download: 1 };
  // a row of figures has no head (each figure names its own measure; its options are the pane's); every line has no one measure (plan step OL-5)
  var NOHEAD = { figs: 1 }, NOM = { lines: 1, keys: 1, flow: 1 };
  function arr(x) { return Array.isArray(x) ? x : []; }
  function pairs(x) { return arr(x).filter(function (p) { return Array.isArray(p) && p.length >= 2 && p[0] != null; }).map(function (p) { return [String(p[0]), String(p[1])]; }); }
  function word(list, v) { var x = list.filter(function (p) { return p[0] === String(v); })[0]; return x ? x[1] : ""; }
  function by(dims, d) {
    var ds = arr(d && d.dims).map(String), sp = d && d.split ? String(d.split) : ""; if (!ds.length) return [];
    return pairs(dims).filter(function (x) { return x[0] === ds[0] || (ds.indexOf(x[0]) < 0 && x[0] !== sp); });
  }
  function head(t) {
    t = t || {}; var d = t.d; if (!d || typeof d !== "object" || !d.form || NOHEAD[d.form]) return null; var file = t.mode === "file";
    var forms = pairs(t.forms), ms = pairs(t.measures), bl = by(t.dims, d), ds = arr(d.dims);
    if (!forms.some(function (f) { return f[0] === d.form; })) forms.unshift([String(d.form), String(d.form)]);
    var n = Math.max(0, +t.on || 0), other = !!t.page && String(t.from || "") !== String(t.here || "");
    return {
      form: { now: String(d.form), list: forms },
      // Measure and By drawn as icons, named on hover with what each does, so By is not taken for a filter (observation 341: "make it clearer")
      m: NOM[d.form] ? null : { now: String(d.m || ""), word: word(ms, d.m), list: ms, why: "what is added up" },
      by: ds.length ? { now: String(ds[0]), word: word(bl, ds[0]), list: bl, why: "how the chart is divided; the total stays the same" } : null,
      arrow: other ? { says: "From " + t.page, tip: t.href && !file ? "From " + t.page + ": open it" : "From " + t.page, href: file ? "" : t.href || "" } : null,
      filter: n && !file ? { n: n, words: n + (n === 1 ? " filter on" : " filters on") + " · Show all", tip: (n === 1 ? "1 filter on" : n + " filters on") } : null,
      // the head's filter button (plan step FT1, observation 202): the chart's own filters, how many are on; none in a downloaded file
      filt: file ? null : (function () { var f = d.f && typeof d.f === "object" ? d.f : {}, k = Object.keys(f).filter(function (x) { return Array.isArray(f[x]) ? f[x].length : !!f[x]; }).length; return { n: k, tip: k ? (k === 1 ? "1 filter of its own" : k + " filters of its own") : "Filters of its own", why: "which lines this chart counts" }; })(),
      back: !!t.held && t.mode !== "edit" && !file,
      kept: t.mode === "edit"
    };
  }
  function dots(t) {
    t = t || {};
    if (t.where === "file") return ["sheet", "picture", "copypic", "lines"].filter(function (x) { return x !== "lines" || !!t.rows; }).map(function (x) {
      return { k: x, word: x === "sheet" ? "Its figures as a spreadsheet" : x === "picture" ? "The tile as a picture" : x === "copypic" ? "Copy as a picture" : "The " + (t.many ? String(t.many) : "lines") + " behind it" };
    });
    if (!allowed("chead", t.where)) return [];                        // the three dots are part of a chart's head: the row `chead` (step AF-E1)
    var D = t.where === "dash", ed = t.mode === "edit", pres = t.mode === "present", can = !!t.can && !pres, k = t.kind || "own";      // `D`: the place's name in the words alone
    var far = !!t.from && String(t.from) !== String(t.here || ""), on = {};
    on.change = can;                                                   // its options: the panel's cards (the editing screen; read, it opens there)
    on.ideas = can && !!t.ideas;                                       // its ideas, also after "Not now" (plan step RG2): the way back to them
    on.alive = can && !!t.alive && k !== "part";                       // a chart brought to life as its living block (plan step LO2): where a chart's actions already are
    on.from = can && k !== "part" && k !== "std";                      // where its figures come from: the one Add a chart, in its place
    on.figures = can && !!t.figures;
    on.factory = can && !!t.factory;                                   // its figures edited in the Data Factory (step DA4h): the place says it, as a dashboard does
    on.open = far && !pres;                                            // the page it comes from (as its arrow does)
    on.dup = can && !!t.dup;                                           // its copy beside it (step CD1, the point B13), as in a text's panel
    on.tab = can && !!t.tabs;
    on.send = can && +t.others > 0;                             // Send to… every dashboard of the home (plan step U18): a chart shown on or copied, a part copied (step NF5, fault 12)
    on.slide = can && +t.slides > 0;
    on.collect = !pres && k !== "part" && !!t.collect && allowed("collect", t.where);            // Collect while reading (step OL-SD): into the basket, or out of it again
    on.web = !pres && !!t.web && allowed("anywhere", t.where);       // a tile that lives anywhere (group FR-S, plan row F31): its own row of the core table
    on.note = can && !!t.notes;
    on.width = on.earlier = on.later = can && !!t.rows;
    on.download = !pres && +t.downloads > 0;
    on.copypic = !pres && !!t.pic;                                      // the tile's picture on the clipboard, beside its download (point B79)
    on.back = !!t.held && !ed;
    on.designed = can && k === "own" && !!t.mine;           // a chart its file made, changed since: back to the chart as designed (plan steps FT2 and OT1)
    on.remove = can;
    // Ideas and Bring it to life stand in the chart's head as icon tiles, beside Measure, By and the filter, not in the three dots
    // (observation 342: "Move these two options from More to Tiles icons next to Measure by Function Filter")
    var HEAD = { ideas: 1, alive: 1 };
    var W = {
      change: k === "part" ? "Change this component" : "Change this chart", ideas: "Ideas", alive: "Bring it to life", from: "Figures from…", figures: "Edit the figures", factory: "Edit the figures in Data Factory", open: "Open its page", dup: "Duplicate",
      tab: "Move to a tab", send: "Send to…", slide: "Put on a slide", collect: t.collected ? "Collected: take it out" : "Collect", web: "Put it on a website", note: t.memo ? "Change the note" : "Add a note", width: "Width",
      earlier: "Move earlier", later: "Move later", download: "Download", copypic: "Copy as a picture", back: D ? "Back to the dashboard as kept" : "Back to the view this slide keeps",
      designed: "Back to the chart as designed", remove: D ? "Remove from this page" : "Remove from this slide"
    };
    return ORDER.filter(function (x) { return on[x]; }).map(function (x) { var o = { k: x, word: W[x] }; if (FOLD[x]) o.fold = true; if (x === "remove") o.bad = true; if (HEAD[x]) o.head = true; return o; });
  }
  function change(d, k, v, put) {
    if (!d || typeof put !== "function") return { why: "This chart cannot be changed here." };
    var key = k === "by" ? "dim.0" : k === "m" || k === "form" || k === "ap" ? k : /^f\.[^.]+$/.test(String(k)) && Array.isArray(v) ? String(k) : ""; if (!key) return { why: "This chart cannot be changed here." };
    var r = null; try { r = put(d, key, v); } catch (e) { r = null; }
    if (!r || r.why || !r.d) return { why: (r && r.why) || "This chart cannot be shown that way." };
    var o = JSON.parse(JSON.stringify(r.d)); if (k === "form" && d.title != null) o.title = d.title;      // a new form keeps the title
    return { d: o };
  }
  function parts(t) {
    t = t || {}; var title = typeof t.title === "string" ? !!t.title.trim() : !!t.title;
    var CH = typeof PORTAL !== "undefined" && PORTAL.chapters, detail = CH && CH.on ? CH.on(t.where) : false;      // "See the detail" (plan step Y12): the row `chap`, asked by PORTAL.chapters
    if (!allowed("chead", t.where)) return { head: false, dots: false, arrow: detail, filter: +t.on > 0, title: t.where === "slide" ? title : true, detail: detail };      // (a tile keeps its title: it is dragged by it)
    return { head: true, dots: true, arrow: true, filter: +t.on > 0, title: true, detail: detail };
  }
  // the core engine's answer for the surface of a place (step AF-E1): the one question, PORTAL.core.allowed; where the core engine is
  // not there (a downloaded file, a rule read alone) a row answers as it starts: `chead` on a dashboard and not on a slide, any other on
  function allowed(row, where) {
    var C0 = typeof PORTAL !== "undefined" && PORTAL.core, s = where === "slide" ? "slides" : "dashboards";
    if (!C0 || !C0.tab || !C0.row(row)) return row !== "chead" || s === "dashboards";
    return C0.allowed(row, s);
  }
  function on(where) { return allowed("chead", where); }
  return { ORDER: ORDER, head: head, by: by, dots: dots, change: change, parts: parts, on: on };
})();
