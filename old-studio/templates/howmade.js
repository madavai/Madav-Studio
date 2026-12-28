// How a total is made, said beside it (step R-Total-2, the points F459 and F481; decision 10236): a column of figures is added up in its total row or averaged, and the figure alone does not say which
// (Market share % with 60, 70 and 65 is 195 or 65). One rule and one drawing for every place a total stands: a table on a slide and on a dashboard, a data source's sheet, a table tile, a pivot table, the
// show, a downloaded page and the presentation file. No figure is made or changed here.
//
//   of(avg, label, o)    "avg": it is averaged, always said; "sum": it is added up although its column's name says a rate (or its figures are per cents), so a file's column of that name would be averaged;
//                        "": added up as everybody expects. The rate is the reader's one rule (PORTAL.ingest.page.rated). `o` { per: its figures are per cents, money: they are money }
//                        "div" (handed in as `avg`): the total of what stands over the line by the total of what stands under it, always said (step R-Total-3, F421)
//   measure(m)           the same of a chart's measure (a downloaded file's says it itself, `m.how`); one worked out of two others, or by a way of its own, says how in its name
//   lay(box, how, al)    the figure that stands in `box` gets its word before it, on its own line and quietly: the word, where it has no room its short form, then its sign, else nothing (it is said on hover and to a
//                        screen reader all the same). It never takes room of the figure, never makes the row higher and never the column wider: the stylesheet gives it what the figure leaves (`.howm`).
//                        `al` how the words of the cell stand: "left" (the word then stands after the figure), "center", else the right
//   fit(how, room)       the same for a file that has no such box: the longest of the three that has room, `room` in the word's own ems; "" none
//   told(m, v, text)     a division's total within a sentence, as the line under a list of rows says it: "divided 6.25 paid each"; "\u2013 paid each" where no row has a figure
//   words(how)           [the word, its short form, its sign] in the reader's language
PORTAL.howmade = (function () {
  var WORDS = { avg: ["average", "avg", "\u00d8"], sum: ["sum", "sum", "\u03a3"], div: ["divided", "div.", "\u00f7"] }, EM = 0.6;
  function lang() { return PORTAL.shell && PORTAL.shell.lang; }
  function of(avg, label, o) {
    if (avg) return avg === "div" ? "div" : "avg"; var IN = PORTAL.ingest && PORTAL.ingest.page; return IN && IN.rated && IN.rated(String(label == null ? "" : label), o || {}) ? "sum" : "";
  }
  function measure(m) { return !m || m.way || m.made ? "" : m.over ? "div" : m.avg || m.mean ? "avg" : m.how || (m.sum === true ? of(false, m.label, { money: m.cur }) : ""); }
  function words(how) { var L = lang(); return WORDS[how].map(function (w, i) { return i < 2 && L && L.t ? L.t(w) : w; }); }
  function told(m, v, text) { return (v == null ? "\u2013" : words("div")[0] + " " + text) + " " + (v === 1 ? m.one : m.many); }
  function mark(D, how) {
    var e = D.createElement("span"), i = e.appendChild(D.createElement("i")), L = lang(), say = function () { var w = words(how); e.title = w[0]; e.setAttribute("aria-label", w[0]); e.setAttribute("data-s", w[1]); };
    e.className = "howm howm-" + how; e.setAttribute("role", "img"); i.setAttribute("data-z", WORDS[how][2]); if (L && L.told) L.told(e, say); else say(); return e;
  }
  function lay(box, how, al) {
    if (!WORDS[how] || !box) return box; var D = box.ownerDocument, acc = box.querySelector("[data-acc]"), m = mark(D, how), f, b;
    if (acc && acc.children.length > 1) { acc.style.alignItems = "baseline"; acc.insertBefore(m, acc.children[1]); return box; }      // accounting: its sign at the left, its figure at the right, the word between them
    f = D.createElement("span"); f.className = "howm-f"; while (box.firstChild) f.appendChild(box.firstChild);
    b = box.appendChild(D.createElement("span")); b.className = "howm-b" + (al === "left" ? " howm-l" : ""); if (al === "left") { b.appendChild(f); b.appendChild(m); } else { b.appendChild(m); b.appendChild(f); if (al === "center") b.appendChild(D.createElement("span")).className = "howm-e"; } return box;
  }
  function fit(how, room) { return !WORDS[how] ? "" : words(how).filter(function (w, i) { return (i < 2 ? w.length * EM : 1) <= room; })[0] || ""; }
  return { of: of, measure: measure, words: words, told: told, lay: lay, fit: fit };
})();
