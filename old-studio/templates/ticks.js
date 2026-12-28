// One list of values to tick for the whole app (step EN5, observation 459; the owner: "I want one engine for similar objects that is used
// across", and on this row "Make lists one"). A page filter's list is the model; a chart's funnel, "A new chart", the right panel's lists
// and the Data Factory's column filter are the same list: a search where it is asked, a figure beside each value, the chosen ones ticked,
// Clear and Done. A tick acts at once; nothing ticked shows everything. A place says what its values are, which are ticked and what a
// change does; it draws no list of its own. It opens from a key on the one menu (templates/menu.js), so its placing, its keys and its
// shutting are that one's. Nothing here reads a page, a source or a chart.
//
//   PORTAL.ticks.box(o) -> the list, for a place that stands it itself (a page's filter row, a phone's sheet, the grid)
//     o.list    [[key, figure, words]]: `figure` null where there is none; `words` where `text(key)` does not say them
//               a third part that is a list, [[key, figure], ...], holds the values under it (the days of a month, step IN2), each ticked by itself: an arrow, or Right and
//               Left on its line, opens and shuts them; they stand open where all of them are few (31), where one is ticked, where the search meets one
//     o.on(key), o.toggle(key), o.clear(), o.done()      ticked or not; a value pressed; Clear; Done
//     o.fig(figure)   how a figure is written (else a whole number)
//     o.many    what the values are called ("countries"): the search says it;  o.own: the values are the user's own words, never translated
//     o.search  true: a search over the list;  o.q, o.type(text): what it holds, told as it is typed;  o.qid: its id
//     o.list null: no list at all, the lines over and under it alone (a filter on a figure, step FL1); whatever reads the list reads none there, in `box`
//               and in `open` (step HF1: the days under a month were counted in a list that was not there, and the page went blank)
//     o.cap     at most so many drawn, the rest by typing;  o.none: what is said where nothing is there
//     o.above, o.below      further lines over and under the list, PORTAL.menu's own (a way back, a sorting, conditions)
//     o.fields  [{ label, type, value, hint, opts, set(value), now() }]: two ends in the list's place (the grid's filter of a figure or a month), or over it where there
//               is a list too; `now` what it says after a tick
//     o.keep    a place that draws itself again at a tick, the list with it, hands one object each time: what was typed (`q`), how far
//               the list was scrolled (`top`) and the value pressed (`at`) are kept in it, and stand again
//   PORTAL.ticks.open(o) -> the same list standing open from a key: `by`, `host`, `side`, `at`, `of`, `gap`, `again`, `back`, `shut`, `stood` are
//     PORTAL.menu.open's; o.cls, o.id, o.label: the box's; o.open(m): a place that opens its menus by a rule of its own (the editing screen)
//     A search stands over more than eight values (PORTAL.ticks.MANY). Done shuts it, and its key has the focus again
(function () {
  var PORTAL = window.PORTAL = window.PORTAL || {};
  if (PORTAL.ticks) return;
  var T = PORTAL.ticks = { MANY: 8 };
  function h(tag, at, kids) { var n = document.createElement(tag); Object.keys(at || {}).forEach(function (k) { if (at[k] == null) return; if (k === "cls") n.className = at[k]; else if (k === "text") n.textContent = at[k]; else n.setAttribute(k, at[k]); }); (kids || []).forEach(function (k) { n.appendChild(k); }); return n; }
  function whole(v) { return (v < 0 ? "-" : "") + String(Math.round(Math.abs(v))).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  // A FIELD OF A FIGURE OF THE DATA SAYS HOW IT READ WHAT IS TYPED (step R-Typed, decision 10227), wherever it stands: the panel's (`numField`), a filter's two ends here, the filter menu
  // of a table (canvas/tabletools.js), in the app and in a file. While it is typed a small tag on the field's upper edge says "= 185" where the figure reads other than it is written; nothing
  // moves for it. Once the field is left it holds the figure itself, its thousands apart. The reader is the one of templates/cells.js (`figTyped`, `figField`)
  //   T.tells(inp, box) -> tell(words): the tag of a field, shown while its words are not what is typed, gone with ""
  //   T.figure(inp) -> the element to stand for it: the field typed in words, never the browser's own field of figures (it takes no "200m", and the browser's language read its full stop, not
  //      the app's); its arrows, by key and by the two at its right end, step it by one as the browser's did, in a list too, and say `input` and `change`;   T.value(inp) -> the figure in it, or NaN
  function rules() { return PORTAL.cells && PORTAL.cells.rules && PORTAL.cells.rules.figTyped ? PORTAL.cells.rules : null; }
  T.tells = function (inp, box) {
    var tag = null; return function (t) {
      var plain = inp.value.trim().replace(/^\+/, "").replace(/[.,]$/, ""), on = t !== "" && t !== plain; if (!on && !tag) return;
      if (!tag) { tag = inp.ownerDocument.createElement("span"); tag.className = "fig-read"; tag.setAttribute("role", "status"); tag.setAttribute("translate", "no"); box.appendChild(tag); }
      t = on ? "= " + t : ""; if (tag.textContent !== t) tag.textContent = t; tag.hidden = !on; box.classList.toggle("fig-said", on);
    };
  };
  T.value = function (inp) { var R = rules(), g = inp._fig; return g && g.t === inp.value ? g.v : R ? R.figTyped(inp.value) : inp.value.trim() === "" ? NaN : +inp.value; };
  T.figure = function (inp) {
    var R = rules(); if (!R) return inp; var D = inp.ownerDocument, box = D.createElement("span"), st = D.createElement("span"), tell = T.tells(inp, box), told = null;
    inp.type = "text"; inp.setAttribute("inputmode", "decimal"); inp.setAttribute("autocomplete", "off"); inp.setAttribute("spellcheck", "false"); box.className = "fig-in"; box.appendChild(inp);
    function said(v) { return R.figField(v, 6); }
    function heard(k) { inp.dispatchEvent(new (D.defaultView || window).Event(k || "input", { bubbles: true })); }
    function step(by) { var v = T.value(inp); inp.value = said((isFinite(v) ? v : 0) + by); heard(); heard("change"); told = inp.value; }      // both, as the browser's own field said them: a place that hears `change` alone (a pivot's funnel) is told too, once: what the browser says again as the field is left is let go (`told`)
    function hands(by) {      // the small arrow pressed: one step at once, and on while it is held, wherever the pointer lifts
      var W = D.defaultView || window, up = ["pointerup", "pointercancel", "blur"], t = W.setTimeout(on, 400); function on() { if (!inp.isConnected) { off(); return; } step(by); t = W.setTimeout(on, 80); }
      function off() { W.clearTimeout(t); up.forEach(function (k) { W.removeEventListener(k, off, true); }); } up.forEach(function (k) { W.addEventListener(k, off, true); }); step(by);
    }
    function hold(v) { inp._fig = { t: isFinite(v) ? said(v) : "", v: v }; }      // the figure and the words the field says it in: those words left as they stand are that figure, to its last decimal
    hold(inp.value === "" ? NaN : +inp.value); inp.value = inp._fig.t;
    inp.addEventListener("input", function () { var v = T.value(inp), none = inp.value.trim() === ""; inp.classList.toggle("bad", !none && !isFinite(v)); tell(isFinite(v) ? said(v) : ""); if (none || isFinite(v)) hold(v); });
    inp.addEventListener("change", function (e) { var t = inp.value.trim(), twice = e.isTrusted && told === inp.value; told = null; inp.classList.remove("bad"); tell(""); if (twice) { e.stopImmediatePropagation(); return; } if (t === inp._fig.t) return; inp.value = inp._fig.t; if (t && !isFinite(R.figTyped(t))) { heard(); var L = PORTAL.shell && PORTAL.shell.lang, w = "This is not a figure:"; if (PORTAL.said) PORTAL.said.say((L && L.t ? L.t(w) : w) + " " + t.slice(0, 40), { undo: false }); } });
    inp.addEventListener("blur", function () { tell(""); });
    inp.addEventListener("keydown", function (e) { if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); e.stopPropagation(); step(e.key === "ArrowUp" ? 1 : -1); } });      // the field's own key: a list it stands in walks its lines by the same ones
    st.className = "fig-st";      // no button: a menu lays its own buttons out as rows, and its arrow keys go through them
    st.setAttribute("aria-hidden", "true"); [[1, "M7 14l5-5 5 5"], [-1, "M7 10l5 5 5-5"]].forEach(function (x) {
      var b = D.createElement("i"), g = D.createElementNS("http://www.w3.org/2000/svg", "svg"), p = D.createElementNS("http://www.w3.org/2000/svg", "path"); g.setAttribute("viewBox", "0 0 24 24"); p.setAttribute("d", x[1]); g.appendChild(p); b.appendChild(g); st.appendChild(b);
      b.addEventListener("pointerdown", function (e) { e.preventDefault(); if (e.button > 0) return; if (inp.getRootNode().activeElement !== inp) inp.focus({ preventScroll: true }); hands(x[0]); }); b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); });
    }); box.appendChild(st); return box;
  };
  T.box = function (o) {
    var K = o.keep || {}, q = o.q || K.q || "", say = "Search" + (o.many ? " " + o.many : ""), search = o.search ? h("input", { type: "search", id: o.qid, placeholder: say, "aria-label": say }) : null, rows = [];
    var opts = h("div", { cls: "opts", role: "listbox", "aria-multiselectable": "true" });
    function mark(b, k) { var on = !!o.on(k); b.className = "opt mn-r" + (on ? " on mn-on" : ""); b.setAttribute("aria-selected", on ? "true" : "false"); }
    var under = function (x) { return Array.isArray(x[2]) ? x[2] : []; }, few = (o.list || []).reduce(function (n, x) { return n + under(x).length; }, 0) <= 31, open = K.open || (K.open = {}), ends = [];
    function marks() { rows.forEach(function (r) { mark(r[0], r[1]); }); ends.forEach(function (e) { if (e[0].now) e[1].value = e[0].now(); }); }      // the place keeps the list standing: it says what is ticked now
    function line(t) { opts.appendChild(h("div", { cls: "muted", style: "padding:8px", text: t })); }
    function fill() {
      opts.textContent = ""; rows = []; var s = q.toLowerCase(), n = 0;
      o.list.forEach(function (x) {
        var kids = under(x), hits = s ? kids.filter(function (y) { return say1(y).toLowerCase().indexOf(s) >= 0; }) : kids, on = s ? hits.length > 0 && hits.length < 32 : open[x[0]] != null ? open[x[0]] : few || kids.some(function (y) { return o.on(y[0]) && !o.on(x[0]); });
        if (!put(x, !hits.length && s, kids.length ? function (b) { return fold(x[0], b, on); } : null)) return;
        if (on) hits.forEach(function (y) { put(y, false, null, true); });
      });
      function say1(x) { return o.text ? o.text(x[0]) : x[2]; }
      function arrow() { var g = document.createElementNS("http://www.w3.org/2000/svg", "svg"), p = document.createElementNS("http://www.w3.org/2000/svg", "path"); g.setAttribute("viewBox", "0 0 24 24"); g.setAttribute("aria-hidden", "true"); p.setAttribute("d", "M9 5l7 7-7 7"); g.appendChild(p); return g; }
      function fold(k, b, on) {
        var a = h("button", { type: "button", cls: "tks-f", tabindex: "-1", "aria-label": on ? "Close" : "Open", title: on ? "Close" : "Open", "aria-expanded": String(on) }, [arrow()]);
        var turn = function () { open[k] = !on; var top = opts.scrollTop; fill(); opts.scrollTop = top; var q1 = Array.prototype.filter.call(opts.querySelectorAll(".opt"), function (z) { return z.getAttribute("data-v") === String(k); })[0]; if (q1) q1.focus({ preventScroll: true }); };
        a.addEventListener("click", function (e) { e.stopPropagation(); turn(); });
        b.addEventListener("keydown", function (e) { if (e.key === (on ? "ArrowLeft" : "ArrowRight")) { e.preventDefault(); e.stopPropagation(); turn(); } });
        return h("div", { cls: "tks-g", role: "presentation" }, [a, b]);
      }
      function put(x, must, wrap, sub) {
        var t = say1(x); if (s && (must || !under(x).length) && t.toLowerCase().indexOf(s) < 0) return false;
        if (++n > (o.cap || Infinity)) return false;
        var b = h("button", { type: "button", role: "option", "data-v": String(x[0]) }, [h("span", { cls: "ot", text: t, translate: o.own ? "no" : null })]);      // one menu row: the figure a note at the right, the tick on the chosen one (HT7)
        if (x[1] != null) b.appendChild(h("small", { cls: "on2", text: (o.fig || whole)(x[1]) }));
        mark(b, x[0]); rows.push([b, x[0]]);
        b.addEventListener("click", function (e) { e.stopPropagation(); K.top = opts.scrollTop; K.at = String(x[0]); o.toggle(x[0]); marks(); });
        if (sub) b.setAttribute("data-in", ""); opts.appendChild(wrap ? wrap(b) : b); return true;
      }
      if (!n) line(o.list.length ? "No match." : o.none || "No match.");
      if (o.cap && n > o.cap) line("Showing the first " + o.cap + ". Type to narrow.");
    }
    if (search) { search.value = q; search.addEventListener("input", function () { q = K.q = search.value; if (o.type) o.type(q); fill(); }); search.addEventListener("click", function (e) { e.stopPropagation(); }); }
    var fields = o.fields ? h("div", { cls: "popfs" }, o.fields.map(function (f) {
      var fig = f.type === "number" && rules(), inp = f.opts ? h("select", {}, f.opts.map(function (x) { var op = h("option", { value: x[0], text: x[1] }); if (String(x[0]) === String(f.value)) op.selected = true; return op; })) : h("input", { type: f.type || "text", value: f.value, placeholder: (fig && f.hint ? fig.figField(+f.hint, 6) : f.hint) || null }), at = fig ? T.figure(inp) : inp;
      inp.addEventListener(f.opts ? "change" : "input", function () { var v = fig ? T.value(inp) : 0; f.set(!fig ? inp.value : isFinite(v) ? String(v) : ""); marks(); }); ends.push([f, inp]);
      return h("label", { cls: "popfl" }, [h("span", { text: f.label }), at]);
    })) : null;
    var L = o.list || [], both = fields && L.length > 0; if (o.list && (!fields || both)) fill();
    var clear = h("button", { type: "button", cls: "chipx clear", text: "Clear" }); clear.addEventListener("click", function (e) { e.stopPropagation(); o.clear(); marks(); });
    var done = h("button", { type: "button", cls: "chipx", text: "Done" }); done.addEventListener("click", function (e) { e.stopPropagation(); o.done(); });
    var pop = PORTAL.menu.box({ cls: "pop" + (o.cls ? " " + o.cls : ""), id: o.id, label: o.label, role: "" }, (o.above || []).concat(both ? fields : [], (fields && !both) || !o.list ? [] : search || [], fields && !both ? fields : o.list ? opts : [], o.below || [], h("div", { cls: "popf" }, [clear, done])));
    pop.addEventListener("click", function (e) { e.stopPropagation(); }); pop.marks = marks;      // (step FL2) a rule put on beside the ticks says what is ticked now
    return pop;
  };
  T.open = function (o) {
    var p = {}, K = o.keep || {}, b; Object.keys(o).forEach(function (k) { p[k] = o[k]; });
    p.cls = "tks" + (o.cls ? " " + o.cls : ""); p.search = (o.list || []).reduce(function (n, x) { return n + 1 + (Array.isArray(x[2]) ? x[2].length : 0); }, 0) > T.MANY; p.done = o.done || function () { PORTAL.menu.shut(b, true); };
    b = T.box(p); var s = b.querySelector("input[type=search]"), L = b.querySelector(".opts"), m = { box: b };
    // from the search, Enter takes the first value left and the arrow down leads to it, whatever lines stand over the list
    if (s) s.addEventListener("keydown", function (e) { var f = e.key === "Enter" || e.key === "ArrowDown" ? L.querySelector(".opt") : null; if (!f) return; e.preventDefault(); e.stopPropagation(); if (e.key === "Enter") f.click(); else f.focus(); });
    if (s && !(window.matchMedia && window.matchMedia("(pointer:coarse)").matches)) m.focus = "field";      // on a touch screen the keyboard only when the search is tapped (step PHN2)
    ["by", "host", "side", "at", "of", "gap", "again", "back", "shut", "stood"].forEach(function (k) { if (o[k]) m[k] = o[k]; });
    m = (o.open || PORTAL.menu.open)(m); if (!m) return null;
    if (L && K.at != null) { L.scrollTop = K.top || 0; var at = Array.prototype.filter.call(L.querySelectorAll(".opt"), function (n) { return n.getAttribute("data-v") === K.at; })[0]; if (at) at.focus({ preventScroll: true }); }
    return m;
  };
})();
