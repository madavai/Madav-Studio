// Find and replace on a table of cells (step TE2f of the one table engine; docs/briefs/TE2f.md; the owner, 23 December 2026, D-28: "In edit mode,
// I need an option to Ctrl+F, search, and edit ... search, and edit based on a word"). One slim bar over the table, never a window over it. The
// rules are the table's own (PORTAL.cells `seek`, `replace`, `replaced`); the bar asks its place only for the sheet as a value, the cell in hand
// and what is chosen, so a data source's sheet has it first and a slide's and a dashboard's table after it (step TE4).
//
//   PORTAL.findbar(o) -> { el, open(replace), shut(), changed(), moved() }
//     o.id, o.icon(paths)          its elements' names; the place's drawing of an icon
//     o.sheet(), o.cur(), o.boxes()   the sheet, the cell in hand [r, c], what is chosen as a list of boxes
//     o.choose(r, c)               a cell chosen and brought into view, the keys left where they are
//     o.marks(fn | null, box)      `fn(box)` the cells to mark in a box of the rows in view; `box` what is looked in, when it is not the whole sheet
//     o.act(a), o.became(sheet)    one act; a sheet made by several, both one step of Undo;  o.undo(), o.redo()
//     o.stand()                    the keys given back to the cell in hand
//     o.rules, o.how               another place than a table of cells (a presentation, step PS1): its own { seek, act, replaced } (none: PORTAL.cells), and which lines of How to look it has (none: all)
//   The place tells it when the sheet changed (`changed`) and when something was chosen (`moved`).
(function () {
  "use strict";
  var P = window.PORTAL = window.PORTAL || {};
  var IC = { more: ["M9 6l6 6-6 6"], up: ["M6 15l6-6 6 6"], down: ["M6 9l6 6 6-6"], opts: ["M4 7h9", "M17 7h3", "M15 5v4", "M4 17h3", "M11 17h9", "M9 15v4"], x: ["M6 6l12 12", "M18 6L6 18"] };
  var RUN = 12, OPTS = [["caps", "Match capitals"], ["cell", "The whole cell"], ["fm", "Look in formulas"], ["sel", "Only the chosen cells"]];
  function h(tag, a, kids) { var e = document.createElement(tag); Object.keys(a || {}).forEach(function (k) { if (a[k] == null) return; if (k === "text") e.textContent = a[k]; else if (k === "cls") e.className = a[k]; else e.setAttribute(k, a[k]); }); (kids || []).forEach(function (x) { if (x) e.appendChild(x); }); return e; }
  function count(n) { return Number(n).toLocaleString("en-US"); }
  P.findbar = function (o) {
    var R = o.rules || P.cells, WAYS = OPTS.filter(function (r) { return !o.how || o.how.indexOf(r[0]) >= 0; });
    var id = o.id, on = false, S = null, ready = false, T = 0, wait = 0, run = 0, from = null, mine = false, did = false, busy = false, held = null, opt = { caps: false, cell: false, sel: null, fm: false };
    function field(k, name) { return h("input", { type: "text", id: id + "-" + k, "aria-label": name, placeholder: name, autocomplete: "off", spellcheck: "false", maxlength: String(P.canvas.LIMITS.cell) }); }
    function key(k, name, ic, fn) { var b = h("button", { type: "button", cls: "ib", id: id + "-" + k, title: name, "aria-label": name }, [o.icon(ic)]); b.addEventListener("click", fn); return b; }
    function words(k, name, fn) { var b = h("button", { type: "button", cls: "btn", id: id + "-" + k, text: name }); b.addEventListener("click", fn); return b; }
    var wi = field("w", "Find"), bi = field("by", "Replace with"), n = h("span", { cls: "gf-n", id: id + "-n", role: "status" }), said = h("span", { cls: "gf-said", id: id + "-said", role: "status" }), hid = h("span", { cls: "gf-said gf-hid", id: id + "-hid", role: "status", title: "In a hidden row or column, or in a closed group. They stay as they are." });
    var fold = key("fold", "Replace", IC.more, function () { unfold(!el.classList.contains("gf-on")); (el.classList.contains("gf-on") && wi.value ? bi : wi).focus(); });
    var pv = key("prev", "Previous", IC.up, function () { go(-1); }), nx = key("next", "Next", IC.down, function () { go(1); }), op = key("opts", "How to look", IC.opts, menu), x = key("x", "Close", IC.x, function () { shut(); });
    var one = words("one", "Replace", function () { replace(); }), all = words("all", "Replace all", replaceAll);
    var el = h("div", { cls: "gf", id: id, role: "search", "aria-label": "Find and replace", hidden: "" }, [h("div", { cls: "gf-row" }, [fold, h("span", { cls: "gf-f" }, [wi, n]), pv, nx, op, x]), h("div", { cls: "gf-row gf-rep" }, [h("span", { cls: "gf-f" }, [bi]), one, all]), said, hid]);
    function how() { var q = { in: opt.fm ? "typed" : "shown" }; if (opt.caps) q.caps = 1; if (opt.cell) q.cell = 1; if (opt.sel) q.box = opt.sel; return q; }
    function unfold(v) { el.classList.toggle("gf-on", v); fold.setAttribute("aria-expanded", String(v)); }
    function say(list) { said.textContent = ""; list.forEach(function (t, i) { if (i) said.appendChild(document.createTextNode(" ")); said.appendChild(h("span", { text: t })); }); }
    // where the reader is among what was found; while a large sheet is still being read, that
    function paint() {
      var w = wi.value, k = S ? S.count() : 0, c = o.cur(), i = S && ready ? S.place(c[0], c[1]) : 0;
      n.textContent = !w ? "" : !ready ? "Searching\u2026" : !k ? (said.textContent ? "" : "Nothing found") : i ? count(i) + " of " + count(k) : count(k) + " found";
      i = w && ready && S ? S.hidden() : 0; i = !i ? "" : i === 1 ? (k ? "1 more is hidden." : "1 is hidden.") : count(i) + (k ? " more are hidden." : " are hidden."); if (hid.textContent !== i) hid.textContent = i;
      pv.disabled = nx.disabled = !k; one.disabled = all.disabled = !k || busy; var no = P.cells.looks(o.sheet()); [bi, one, all].forEach(function (b) { b.title = no || ""; if (no) b.disabled = true; }); op.classList.toggle("on", !!(opt.caps || opt.cell || opt.sel || opt.fm));
    }
    function choose(p) { mine = true; o.choose(p[0], p[1]); mine = false; }
    // the sheet read in runs of a few milliseconds, the page's turn between them; `lead`: the first one from the cell the search began at is chosen
    // as soon as it is known. What was read before is kept, so after a change only what changed is read
    function look(lead) {
      clearTimeout(T); var mark = ++run, w = wi.value, s = o.sheet(), first = !!lead; if (!on || !w) { S = null; ready = true; o.marks(null, on ? opt.sel : null); paint(); return; }
      if (P.ledger) P.ledger.did("sheetFind"); S = R.seek(s, w, Object.assign(how(), { at: from[0] }), S); ready = false;
      (function step() {
        if (mark !== run) return; var t0 = Date.now(), p, now = false, k = S.count(), had = ready, sums = false; while (!(ready = S.more(4000)) && Date.now() - t0 < RUN);
        while (ready && !(sums = S.rest(16384)) && Date.now() - t0 < RUN);      // the count stands once the cells are read; a total worked out joins it when its column is added up
        if (first && (p = S.next(from[0], from[1], 1, true))) { first = false; now = true; choose(p); if (mark !== run) return; }
        if (now || (ready && (!had || S.count() !== k))) o.marks(S.within, opt.sel); paint(); if (!sums) T = setTimeout(step, 0);
      })();
    }
    function go(dir) { var c = o.cur(), p = S && S.next(c[0], c[1], dir); if (!p) return; from = p; choose(p); paint(); }
    function here() { var c = o.cur(); return S && S.place(c[0], c[1]) ? c : null; }
    // this one, then on to the next; with the cell in hand none of them, to the next first
    function replace() {
      if (busy || !S || !S.count()) return; var c = here(), s = o.sheet(), Q = S, q; if (!c) { go(1); return; }
      o.act(Object.assign({ k: "replace", w: wi.value, by: bi.value, cells: [c] }, how())); q = R.replaced(s, o.sheet(), [c]); did = did || q.done > 0; say(tale(q, true));
      var p = (ready ? S : Q).next(c[0], c[1], 1); if (p) { from = p; choose(p); } paint();
    }
    function tale(q, single) {
      var l = q.done || !single ? [q.done ? count(q.done) + " replaced." : "Nothing replaced."] : [];
      if (q.fm) l.push(q.fm === 1 ? "1 shows a formula\u2019s result and stays as it is." : count(q.fm) + " show a formula\u2019s result and stay as they are.");
      if (q.left) l.push(q.left === 1 ? "1 is written by its format and stays as it is." : count(q.left) + " are written by their format and stay as they are."); return l;
    }
    // every one, a band of the sheet at a time with the page's turn between them, then laid as one step of Undo; a sheet changed meanwhile is left as it is
    function replaceAll() {
      if (busy || !S || !S.count()) return; if (!ready) { clearTimeout(wait); wait = setTimeout(replaceAll, 60); return; }
      var s = o.sheet(), to = s, Q = S, a = Object.assign({ k: "replace", w: wi.value, by: bi.value }, how()), sum = { done: 0, fm: 0, left: 0 }, k = 0, N = Q.bands(); busy = true; paint(); wi.focus();
      var end = function (list) { busy = false; say(list); look(false); };
      (function step() {
        if (!on) { busy = false; return; } if (o.sheet() !== s) { end(["The sheet was changed meanwhile: nothing was replaced."]); return; }
        for (var t0 = Date.now(); k < N && Date.now() - t0 < RUN; k++) { var c = Q.cells(k), y, q; if (!c.length) continue; y = R.act(to, Object.assign({ cells: c }, a)); q = R.replaced(to, y, c); sum.done += q.done; sum.fm += q.fm; sum.left += q.left; to = y; }
        if (k < N) { say(["Replacing\u2026"]); setTimeout(step, 0); return; }
        if (sum.done) { o.became(to); did = true; } end(tale(sum));
      })();
    }
    // how to look, on the app's one list of things to tick; with no range chosen, the line that needs one stands greyed and says so
    function menu() {
      var ok = !!(opt.sel || held), again = function () { say([]); start(); look(true); }, L = WAYS.filter(function (r) { return r[0] !== "sel" || ok; });
      P.ticks.open({ by: op, id: id + "-m", label: "How to look", back: wi, list: L.map(function (r) { return [r[0], null, r[1]]; }), on: function (k) { return !!opt[k]; },
        toggle: function (k) { opt[k] = k === "sel" ? (opt.sel ? null : held) : !opt[k]; again(); }, clear: function () { opt = { caps: false, cell: false, sel: null, fm: false }; again(); },
        below: ok || WAYS.length < OPTS.length ? [] : [{ t: "Only the chosen cells", dim: true, title: "Choose more than one cell first." }] });
    }
    function start() { from = opt.sel ? [opt.sel[0].r0, opt.sel[0].c0] : from || o.cur(); }
    function chosen() { var b = o.boxes(), q = b[0]; return b.length > 1 || q.r0 !== q.r1 || q.c0 !== q.c1 ? b : null; }
    function open(rep) {
      if (!on) { on = true; el.hidden = false; from = o.cur(); held = chosen(); opt.sel = null; did = false; say([]); unfold(!!rep); } else if (rep) unfold(true);
      wi.focus(); wi.select(); look(false);
    }
    function shut() { if (!on) return; on = false; el.hidden = true; clearTimeout(T); clearTimeout(wait); run++; busy = false; S = null; o.marks(null, null); o.stand(); }
    wi.addEventListener("input", function () { did = false; say([]); start(); look(true); }); bi.addEventListener("input", function () { did = false; });
    el.addEventListener("keydown", function (e) {
      var k = e.key.toLowerCase(), mod = (e.ctrlKey || e.metaKey) && !e.altKey, own = function () { e.preventDefault(); e.stopPropagation(); }; if (e.isComposing || e.keyCode === 229) return;
      if (e.key === "Escape") { own(); shut(); }
      else if (mod && !e.shiftKey && (k === "f" || k === "h")) { own(); open(k === "h"); }
      else if (mod && did && (k === "z" || k === "y")) { own(); say([]); if (k === "y" || e.shiftKey) o.redo(); else o.undo(); }      // the replacing is what was done last here, not the typing
      else if (e.key === "Enter" && e.target === wi) { own(); go(e.shiftKey ? -1 : 1); }
      else if (e.key === "Enter" && e.target === bi) { own(); if (mod) replaceAll(); else replace(); }
    });
    return { el: el, open: open, shut: shut,
      changed: function () { if (on && !busy) { say([]); look(false); } },      // at once: what is replaced next is what the sheet holds now
      moved: function () { if (!on || mine) return; from = o.cur(); held = chosen(); if (held && opt.sel) { opt.sel = held; look(false); } else paint(); } };
  };
})();
