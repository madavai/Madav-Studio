// One row of controls, everywhere (plan step U16; the owner's observations 124 and 131): "On phone and iPad, based on their screen size,
// wherever it is possible to show relevant objects as an icon without texts, so that everything stays in the same row"; "They need to
// remain compact at their original size. Just text becomes icons". The screen half of the one rule: it measures each control of a row
// with its words and with its icon alone, asks the pure rule PORTAL.barplan.fit (templates/barplan.js) which drop their words, and
// applies the answer; it decides nothing itself. A control drawn as its icon keeps its words for a screen reader (visually hidden, never
// removed) and is named on hover (`title`); its height, corner and gaps stay as they are (only its side insets narrow to the house's
// small step). A row that does not fit even as icons scrolls sideways (`rf-scroll`), never runs onto a second line; but for a page's
// filters and a tile's icons (`two`; step CL6, observation 479: "when there is one first line that is full, show it on the second line
// ... not as scrolling"): from a tablet's width up they go on a further line (`rf-two`), a phone keeps its one line that is swiped; and
// for a dashboard's steps on a phone too (`two` is "all"; step FX17, observation 481: "I want it on the second line, not a scroll").
//
//   PORTAL.rowfit.fit(row, { flex, least, ctl, scroll, below, two })   fit one row now
//   PORTAL.rowfit.watch(root)                               fit every row of ROWS in a document or a shadow root, as they come and change
//
// `flex`: a selector of the row's one child that takes what is left (a title, the trail, a search); `least`: its least width (a number
// or a function of the row); `ctl`: a selector of its controls (else every button, link, label, tab or `role=button` that starts with an
// icon and has words after it, or a label that names the control it holds); `scroll`: a selector of the child that scrolls sideways when even icons are too many (else the row);
// `below`: a selector of children that stand on a line of their own under the row by design (a tile's choices under its title): the row
// is the rest, and may only wrap to put them there.
(function () {
  var P = (window.PORTAL = window.PORTAL || {});
  if (P.rowfit) return;
  // every row of controls in the app (the rows observation 124 names), by its own selector: [row, flex part, least, scroller, controls]
  // a tile's title keeps room to be read before its choices give up their words (plan step S18, the mock compared: "Compare…" in the
  // editing screen): as much as its words take, up to 180 px and two fifths of the head, never under 56
  function headLeast(r) { var t = r.querySelector(":scope > div:first-child"), h = t && (t.querySelector("h1, h2, h3, h4") || t); return !h ? 56 : Math.max(56, Math.min(180, Math.round(r.clientWidth * 0.4), wordsWide(h))); }
  // the width a title's words take, whatever the box they stand in now (its `scrollWidth` is the box's when the words are shorter: step CL6)
  function wordsWide(h) { var g = h.ownerDocument.createRange(); g.selectNodeContents(h); return Math.ceil(g.getBoundingClientRect().width); }
  // the top bar's name keeps 64, but on a phone whose bar holds a slide's pager it gives way to the keys (observation 449, chosen "Phone too")
  function barLeast(r) { var pg = r.querySelector(".bar-pager:not([hidden])"); return pg && window.matchMedia && window.matchMedia("(max-width:640px)").matches ? 0 : 64; }
  // the editing screen's name keeps 48, but on a phone it gives way to the keys, as the bar's does: with the saved mark on the line (a
  // change just made) Done stood past a window of 390 (step DT5, seen by DT4 in every section of a theme)
  function topLeast() { return window.matchMedia && window.matchMedia("(max-width:640px)").matches ? 0 : 48; }
  function saidLeast(r) { var t = r.querySelector(":scope > .pz-said"); return t && t.textContent.trim() ? 96 : 0; }      // what a window's foot says keeps room to be read; empty, none
  function phone() { return !!window.matchMedia && window.matchMedia("(max-width:640px)").matches; }
  var ROWS = [      // (the last one: `two`)
    [".bar-in", "nav", barLeast, ".tools"],                                               // the top bar: the mark (its name goes first), the trail, the tools
    ["#docs-bar", ".docs-find", function (r) { return Math.min(220, Math.max(120, Math.round(r.clientWidth * 0.3))); }, "", ".docs-kinds .sel-sg, .docs-new, .fa-lock"],      // the home's row (U14)
    [".xp-headmain .filters", "", 0, "", "", "", true],                                    // a page's filters
    [".panel-head", "div:first-child", headLeast, ".wg-hr", "", ".wg-under", true],                     // a tile's head: its title, its choices, its three dots (the line under it its own row)
    [".wg-under", "", 0],                                                                  // the line under a tile's head
    [".wg-tabs:not(.xp-tabrow > .wg-tabs)", "", 0], [".wg-steps", "", 0, "", "", "", "all"],                  // the tabs and steps strips (a dashboard's tabs in their own row wrap: observation 440)
    [".ed-top", ".ed-crumbs", topLeast], [".ed-bar", "", 0], [".ed-ph", "", 0],                  // the editing screen's top line, its insert bar, its panel's head
    [".hd", ".hd-m", 96], [".pz-top", ".hd-m", 96], [".pz-foot", ".pz-said", saidLeast]                       // a head (a page's, a window's) and a window's row of buttons
  ];
  var CTL = "button, a[href], label, [role=button], [role=tab]";
  var HIDE = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", "white-space": "nowrap", margin: "0", padding: "0" };
  function iconish(n) { return n.nodeType === 1 && (/^(svg|img)$/i.test(n.tagName) || !!(n.querySelector && n.querySelector("svg,img")) && !(n.textContent || "").trim()); }
  function shown(n) { return n.nodeType === 1 && n.getClientRects().length > 0; }
  // a control's words: its children after its icon that hold text (bare text is put in a span once); none when it does not start with an icon
  function wordsOf(c) {
    var kids = Array.prototype.filter.call(c.childNodes, function (n) { return n.nodeType === 1 ? (shown(n) || n.hasAttribute("data-rf-w")) : n.nodeType === 3 && n.textContent.trim(); });
    if (!kids.length) return [];
    // a label's words name the control it holds (Measure, Split by, From): its own text goes, the control it labels stays
    if (c.tagName === "LABEL" && c.querySelector("select, input, button, [role=button], [role=radio], [role=tab]"))
      return kids.filter(function (n) { return n.nodeType === 3 || n.hasAttribute("data-rf-w"); }).map(function (n) {
        if (n.nodeType !== 3) return n; var s = c.ownerDocument.createElement("span"); s.setAttribute("data-rf-w", ""); c.insertBefore(s, n); s.appendChild(n); return s; });
    if (!iconish(kids[0])) return [];
    var out = [];
    kids.slice(1).forEach(function (n) {
      if (n.nodeType === 3) { var s = c.ownerDocument.createElement("span"); s.setAttribute("data-rf-w", ""); c.insertBefore(s, n); s.appendChild(n); out.push(s); return; }
      if (!iconish(n) && (n.textContent || "").trim() && !/^(I|SMALL)$/.test(n.tagName) && getComputedStyle(n).position !== "absolute" || n.hasAttribute("data-rf-w")) { n.setAttribute("data-rf-w", ""); out.push(n); }
    });
    return out;
  }
  function controls(row, sel) {
    var all = Array.prototype.filter.call(row.querySelectorAll(sel || CTL), function (c) { return shown(c) || c.classList.contains("io"); });
    return all.filter(function (c) { return !all.some(function (o) { return o !== c && o.contains(c); }); })
      .map(function (c) { return { el: c, words: wordsOf(c) }; }).filter(function (x) { return x.words.length; });
  }
  function iconOnly(x, on) {
    var c = x.el;
    x.words.forEach(function (w) { Object.keys(HIDE).forEach(function (k) { if (on) w.style.setProperty(k, HIDE[k]); else w.style.removeProperty(k); }); });
    if (on) {
      var said = x.words.map(function (w) { return w.textContent.trim(); }).join(" ").trim();
      if (!c.title) { c.title = said; c.setAttribute("data-rf-t", ""); }
      var pl = parseFloat(getComputedStyle(c).paddingLeft) || 0;
      if (pl > 8) { c.style.setProperty("padding-left", "var(--sp-8)"); c.style.setProperty("padding-right", "var(--sp-8)"); }
    } else {
      if (c.hasAttribute("data-rf-t")) { c.removeAttribute("title"); c.removeAttribute("data-rf-t"); }
      c.style.removeProperty("padding-left"); c.style.removeProperty("padding-right");
    }
    c.classList.toggle("io", !!on);
  }
  function fit(row, o) {
    o = o || {}; var R = P.barplan;
    if (!R || !R.fit || !row || !row.isConnected || !row.clientWidth) return null;
    var cs = getComputedStyle(row); if (!/flex/.test(cs.display)) return null;
    var kids = Array.prototype.filter.call(row.children, function (k) { var p = shown(k) ? getComputedStyle(k).position : "absolute"; return p !== "absolute" && p !== "fixed" && !(o.below && k.matches(o.below)); });
    var flex = o.flex ? kids.filter(function (k) { return k.matches(o.flex); })[0] || null : null;
    var least = typeof o.least === "function" ? o.least(row) : +o.least || 0;
    var sc = o.scroll ? row.querySelector(o.scroll) : row;
    var two = o.two === "all" || !!o.two && !phone(); row.classList.remove("rf-two");      // a full row goes on a further line (the stylesheet lays it)
    if (two) row.style.removeProperty("flex-wrap"); else if (!o.below) row.style.setProperty("flex-wrap", "nowrap");
    if (flex) flex.style.setProperty("min-width", "0px");
    var cl = controls(row, o.ctl).filter(function (x) { return !o.below || !x.el.closest(o.below); });
    cl.forEach(function (x) { iconOnly(x, false); x.el.style.setProperty("white-space", "nowrap"); x.el.style.setProperty("flex-shrink", "0"); });
    if (sc) sc.classList.remove("rf-scroll");
    var words = cl.map(function (x) { return x.el.getBoundingClientRect().width; });
    cl.forEach(function (x) { iconOnly(x, true); }); var icons = cl.map(function (x) { return x.el.getBoundingClientRect().width; });
    cl.forEach(function (x) { iconOnly(x, false); });
    // what the row's other parts take with every word shown: its children (the flexible one at its least) and the gaps between them
    var gap = parseFloat(cs.columnGap) || 0, inner = row.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
    var natural = function (k) { return k === sc && sc !== row ? Math.max(k.scrollWidth, k.getBoundingClientRect().width) : k.getBoundingClientRect().width; };
    var taken = kids.reduce(function (a, k) { return a + (k === flex ? 0 : natural(k)); }, 0) + gap * Math.max(0, kids.length - 1);
    var sum = words.reduce(function (a, w) { return a + w; }, 0);
    var plan = R.fit({ width: inner - (taken - sum), gap: 0, flex: flex ? least : 0, parts: cl.map(function (x, i) { return { id: String(i), words: words[i], icon: icons[i] }; }) });
    cl.forEach(function (x, i) { iconOnly(x, plan.icons.indexOf(String(i)) >= 0); });
    if (flex) flex.style.setProperty("min-width", (plan.fits || !o.below || sc !== row ? least : 0) + "px");      // the flexible part keeps its least (a row that may wrap its own line under it gives it up before it would wrap)
    var full = !!sc && !plan.fits && !(o.below && sc === row); row.classList.toggle("rf-two", full && two);
    if (sc) sc.classList.toggle("rf-scroll", full && !two);
    if (sc && sc === row && !o.below) { if (full && !two) row.style.setProperty("overflow-x", "auto"); else row.style.removeProperty("overflow-x"); }
    row.classList.toggle("rf-io", plan.icons.length > 0);
    return plan;
  }
  function entry(r) { return ROWS.filter(function (x) { return r.matches(x[0]); })[0]; }      // a row that two lines name is the first's
  function fitAll(root, only) {
    ROWS.forEach(function (d) {
      var list = only ? only.filter(function (r) { return r.matches(d[0]); }) : Array.prototype.slice.call(root.querySelectorAll(d[0]));
      list.forEach(function (r) { if (entry(r) !== d) return; see(r); fit(r, opts(d)); });
    });
  }
  // (plan step PF7) a row that leaves the page is no longer watched (the one observer kept every row it had ever watched, and all under
  // it); found again as its root changes, it is watched again
  var RO = window.ResizeObserver ? new ResizeObserver(function (es) { es.forEach(function (e) { var r = e.target; if (!r.isConnected) { RO.unobserve(r); if (seen) seen.delete(r); return; } var d = entry(r); if (d) fit(r, opts(d)); }); }) : null;
  function opts(d) { return { flex: d[1], least: d[2], scroll: d[3], ctl: d[4], below: d[5], two: d[6] }; }
  var seen = window.WeakSet ? new WeakSet() : null;
  function see(r) { if (RO && seen && !seen.has(r)) { seen.add(r); RO.observe(r); } }
  var SEL = ROWS.map(function (d) { return d[0]; }).join(",");
  function watch(root) {
    if (!root || root._rowfit) return; root._rowfit = true;
    var t = 0, rows = [], whole = false;
    function run() { t = 0; var r = rows; rows = []; var w = whole; whole = false; fitAll(root, w ? null : r.filter(function (x) { return x.isConnected; })); if (mo) mo.takeRecords(); }
    function soon() { if (!t) t = setTimeout(run, 120); }
    var mo = window.MutationObserver ? new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        var n = m.target.nodeType === 1 ? m.target : m.target.parentElement, up = n && n.closest ? n.closest(SEL) : null;
        if (up && rows.indexOf(up) < 0) rows.push(up);
        Array.prototype.forEach.call(m.addedNodes || [], function (a) { if (a.nodeType !== 1) return; if (a.matches(SEL)) rows.push(a); if (a.querySelector(SEL)) whole = true; });
      });
      if (rows.length || whole) soon();
    }) : null;
    if (mo) mo.observe(root, { childList: true, subtree: true, characterData: true });
    whole = true; soon();
  }
  // every view, window and editing screen that draws in a shadow root of its own is watched as it is made (closed copies are not)
  if (window.Element && Element.prototype.attachShadow && !Element.prototype.attachShadow._rowfit) {
    var own = Element.prototype.attachShadow;
    Element.prototype.attachShadow = function (init) { var r = own.call(this, init); if (init && init.mode === "open") watch(r); return r; };
    Element.prototype.attachShadow._rowfit = true;
  }
  function start() { watch(document); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitAll(document); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  P.rowfit = { fit: fit, watch: watch, rows: ROWS.map(function (d) { return d[0]; }) };
})();
