// The one field that finds something by a word (PORTAL.finder; step PV2's "Find a setting", taken out as a maker in step PT1 so that a second place
// asks the same field, never one of its own: the pivot's Fields). A place hands what its lines are and what taking one does; the field, its count,
// its list and its keys (the arrows, Enter, Escape) are here alone. Read after the first screen, in the script `shell-tcards`; never in a downloaded file.
//
//   PORTAL.finder(o) -> { key, seek, inp, open(on), shown(), look() }
//     o: id       its ids begin with it (`<id>-b` the magnifier, `<id>-in` the field, `<id>-n` the count, `<id>-list`, `<id>-<i>` a line)
//        label    what the field is called; place: the words that stand in it while it is empty; list: what its list is called
//        lines(q) -> the lines a word finds, the nearest first (none for no word)
//        row(line) -> { t: its words (a node or text), s: a quiet word at its end, dim, title, at } how a line is listed; none: the place shows
//                    what was found itself (tiles that stay, the others put away) and the field lists nothing
//        said(n, q) -> [[words, the reader's own?], ...] what the count says for a word typed
//        take(line) -> a line chosen (a press, or Enter on the one that is lit)
//        opened(on) -> the field came or went (a place that hides what stands under it)
//        stands   the field always stands: no magnifier, never hidden
//     key: the magnifier (none where it stands); seek: the field with its count and its list; open(on); shown(); look(): found again for what is typed
PORTAL.finder = function (o) {
  "use strict";
  var IC = ["M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z", "M15.5 15.5L20 20"], P = o.id, AT = -1, FOUND = [];
  function h(tag, at, kids) { var n = document.createElement(tag), k; for (k in at || {}) { if (at[k] == null) continue; if (k === "text") n.textContent = at[k]; else if (k === "cls") n.className = at[k]; else n.setAttribute(k, at[k]); } (kids || []).forEach(function (x) { if (x) n.appendChild(x); }); return n; }
  function drawn(p) { var NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "icon"); p.forEach(function (d) { var x = document.createElementNS(NS, "path"); x.setAttribute("d", d); s.appendChild(x); }); return s; }
  var key = o.stands ? null : h("button", { type: "button", cls: "ib tg-find", id: P + "-b", title: o.label, "aria-label": o.label, "aria-expanded": "false" }, [drawn(IC)]);
  var inp = h("input", { type: "search", cls: "pn-in", id: P + "-in", role: o.row ? "combobox" : null, "aria-expanded": o.row ? "false" : null, "aria-autocomplete": o.row ? "list" : null, "aria-controls": o.row ? P + "-list" : null, "aria-label": o.label, placeholder: o.place, autocomplete: "off", spellcheck: "false" });
  var count = h("p", { cls: "tg-n", id: P + "-n", role: "status" }), out = o.row ? PORTAL.menu.box({ cls: "tg-list", id: P + "-list", role: "listbox", label: o.list }) : null, seek = h("div", { cls: "tg-seek" + (o.stands ? " tg-stands" : ""), hidden: o.stands ? null : "" }, [inp, count, out]);
  function open(on) {
    if (!o.stands) { seek.hidden = !on; key.setAttribute("aria-expanded", String(on)); } if (o.opened) o.opened(on); if (!on) { FOUND = []; return; } inp.value = ""; look(); inp.focus({ preventScroll: true });
  }
  function light(i) { AT = i; if (!out) return; [].slice.call(out.children).forEach(function (b, j) { b.classList.toggle("mn-lit", i === j); b.setAttribute("aria-selected", String(i === j)); if (i === j) b.scrollIntoView({ block: "nearest" }); }); if (i < 0) inp.removeAttribute("aria-activedescendant"); else inp.setAttribute("aria-activedescendant", out.children[i].id); }
  function look() {
    var q = inp.value.trim(), n; FOUND = o.lines(q) || []; if (!q && o.row) FOUND = []; n = FOUND.length; count.textContent = ""; if (out) { out.textContent = ""; out.hidden = !n; inp.setAttribute("aria-expanded", String(!!n)); }
    if (q) (o.said(n, q) || []).forEach(function (x, i) { if (i) count.appendChild(document.createTextNode(" ")); count.appendChild(h("span", { text: x[0], translate: x[1] ? "no" : null })); });
    if (!out) { AT = n ? 0 : -1; return; }
    FOUND.forEach(function (e, i) { var r = o.row(e); out.appendChild(PORTAL.menu.row({ id: P + "-" + i, role: "option", t: r.t, s: r.s, dim: !!r.dim, title: r.title || null, at: Object.assign({ tabindex: "-1" }, r.at), fn: function () { o.take(e); } })); });
    light(n ? Math.max(0, FOUND.findIndex(function (e) { return !o.row(e).dim; })) : -1);
  }
  if (key) key.addEventListener("click", function () { open(seek.hidden); if (seek.hidden) key.focus(); });
  inp.addEventListener("input", look);
  seek.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (o.stands) { if (!inp.value) return; e.preventDefault(); e.stopPropagation(); inp.value = ""; look(); return; } e.preventDefault(); e.stopPropagation(); open(false); key.focus(); return; }
    if (e.key === "Enter") { e.preventDefault(); if (FOUND[AT]) o.take(FOUND[AT]); return; }
    if (!out || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return; var j = PORTAL.menu.step(FOUND.length, AT, e.key); e.preventDefault(); if (j != null && FOUND.length) light(j);
  });
  return { key: key, seek: seek, inp: inp, open: open, shown: function () { return !seek.hidden; }, look: look };
};
