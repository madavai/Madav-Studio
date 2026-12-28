// More ways than ticking in a filter's list (step FL1, the points B24, B26, B27): what stands over and under the ticks of the app's one
// list (PORTAL.ticks), as rows of the panel (PORTAL.panel.rows); what each says is a rule of PORTAL.filters, put on through the place's own
// `put`. It reads no page and keeps nothing: the place hands what is on and an object of its own (`keep`), so that what was open and
// where the cursor stood stand again after the place has drawn itself. Asked for as a filter is opened, so it stands after the shell.
//   PORTAL.filterways.of(o) -> { above, below, flush() }     o { id: what its controls' ids begin with; kind: "month" | "word" | "figure"; get() -> what
//     is on (a rule, a list of names, null), put(rule), keep, months: the data's, now: the present one, month(key) -> its words, by: the name of the figure the largest are
//     counted by, empties: does the column hold an empty value?, root() -> where the list stands after the place has drawn itself }
//     (step FL2) kind "day": a column that holds days. top, now: its newest day and today, "2026-03-05"; day("2026-03-05") -> its words. A place that stays as it is after a change (a sheet's list) says
//     `still`; paint() then says what is on now. `ends`: it has the two ends of a figure in its own fields already (focus(end) goes to one), `per`: they are per cents; `open`: More ways stands open at first
//   PORTAL.filterways.lend(root, nodes, name) -> the nodes to stand in a list drawn in a page with styles of its own: rows of the panel wear the panel's look, which stands on the document
//   flush(): what is typed and not yet put on is put on (the place asks it as its list shuts), -> was there any
/*app<*/
PORTAL.filterways = (function () {
  var FL = PORTAL.filters;
  function copy(v) { return v ? JSON.parse(JSON.stringify(v)) : {}; }
  function of(o) {
    var RS = [], rows = function (l) { var r = P.rows(l.filter(Boolean)); RS.push(r); r.el._paint = r.paint; return r.el; }, paint = function () { RS.forEach(function (r) { r.paint(); }); };
    var K = o.keep, wait = null, end = "", get = function () { var v = o.get(); return Array.isArray(v) ? { in: v } : v || {}; }, P = PORTAL.panel;
    // put on once the press that ended the typing has said where the cursor goes; the place draws itself, and the cursor stands there again
    function put(v) { wait = null; if (v && v.min > v.max) { v = copy(v); delete v[end === "min" ? "max" : "min"]; var w = end === "min" ? "At most was taken off: it was below At least." : "At least was taken off: it was above At most.", L9 = window.PORTAL.shell && window.PORTAL.shell.lang; if (window.PORTAL.said) window.PORTAL.said.say(L9 && L9.t ? L9.t(w) : w, { undo: false }); } o.put(FL.clean(v)); if (o.still) paint(); }      // the end typed last holds, one it passes lets go: only once it is typed, "1" of "1500" passes none
    function typed(v) {
      wait = v; setTimeout(function () {
        if (wait !== v) return; var r = o.root(), at = r && r.activeElement ? r.activeElement.id : ""; put(v); if (!at) return;
        var n = o.root() && o.root().getElementById(at); if (n && n !== o.root().activeElement) { n.focus({ preventScroll: true }); if (n.select) n.select(); }
      }, 0);
    }
    function field(k, change) { return { get: function () { var v = (wait || get())[k]; return v === undefined ? "" : v; }, set: function (x, l) { var v = copy(wait || get()); change(v, x); if (l && l.live) wait = v; else typed(v); } }; }
    function text(k, label) { return Object.assign({ ctl: "text", id: o.id + k, key: k, label: label, max: 80 }, field(k, function (v, x) { if (x) v[k] = x; else delete v[k]; })); }
    function num(k, label) { return Object.assign({ ctl: "num", id: o.id + k, key: k, label: label, place: "Any", none: true, dec: 6, big: true }, field(k, function (v, x) { delete v.most; delete v.over; if (x === null || x === "") { delete v[k]; return; } v[k] = +x; end = k; })); }
    function flush() { var v = wait; if (!v) return false; put(v); return true; }
    if (o.kind === "month") {
      var T = FL.times(o.months, o.now), L = window.PORTAL.shell && window.PORTAL.shell.lang, say = function (a, b) {      // "Sep to Nov 2026", over a new year "Nov 25 to Jan 26"
        a = o.month(a); b = o.month(b); var y = a.slice(-4) === b.slice(-4), t = a === b ? a : y ? a.slice(0, -5) + " to " + b : a.slice(0, -4) + a.slice(-2) + " to " + b.slice(0, -4) + b.slice(-2); return L && L.t ? L.t(t) : t;
      };
      return { above: [rows([{ ctl: "samples", id: o.id + "when", key: "when", name: "Ready choices", cols: 2, opts: T.map(function (t) { return [t[0], t[1]]; }), under: o.now && o.months[o.months.length - 1] > o.now ? "Counted from the present month, since the data goes past it: it moves on by itself." : "Counted from the newest month in the data: it moves on by itself.",
        sample: function (c, k) { var t = T.filter(function (x) { return x[0] === k; })[0], l = t[3] ? FL.span(t[2], o.months, o.now) : null; return l ? say(l[0], l[1]) : "\u2013"; },
        off: function (c, k) { return T.some(function (t) { return t[0] === k && !t[3]; }) ? "The data has no such months." : ""; },
        get: function () { var v = o.get(), t = T.filter(function (x) { return FL.rule(v) && FL.same(x[2], { last: v.last, of: v.of, back: v.back }); })[0]; return t ? t[0] : ""; },
        set: function (k) { var t = T.filter(function (x) { return x[0] === k; })[0]; put(FL.same(t[2], o.get()) ? null : t[2]); } }])], below: [], flush: flush, paint: paint };
    }
    if (o.kind === "day") return Object.assign(days(o, K, rows, put, get), { paint: paint });
    if (o.kind === "figure") {
      var go = function (k) { if (o.ends) { o.focus(k); return; } var n = o.root() && o.root().getElementById(o.id + k); if (n) { n.focus({ preventScroll: true }); if (n.select) n.select(); } }, was = function () { var v = get(); var a = v.min !== undefined, z = v.max !== undefined; return v.most ? "most" : v.over ? "over" : a && z ? "both" : K.cond && (K.cond === "both" || v[K.cond] !== undefined || (!a && !z)) ? K.cond : a ? "min" : z ? "max" : ""; };
      // a condition that needs a figure leads to its field; one that is on is taken off by the same press
      function cond(k) { var v = get(), off = was() === k, n = {}; K.cond = off || k === "most" || k === "over" ? "" : k; if (k === "most" || k === "over") { put(off ? null : k === "most" ? { most: 10 } : { over: 1 }); return; }
            if (!off) { if (k !== "max" && v.min !== undefined) n.min = v.min; if (k !== "min" && v.max !== undefined) n.max = v.max; } if (!FL.same(n, v) || v.most || v.over) put(n); else paint(); if (!off) setTimeout(function () { go(k === "max" ? "max" : "min"); }, 0); }
      return { above: [rows([o.ends ? null : num("min", "At least"), o.ends ? null : num("max", "At most"),
        { ctl: "tiles", id: o.id + "cond", key: "cond", name: "Conditions", kind: "one", cols: 3, opts: [["min", "At least", ICON.min], ["max", "At most", ICON.max], ["both", "Between", ICON.both]], get: was, set: cond },
        { ctl: "tiles", id: o.id + "rank", key: "rank", name: "Conditions", kind: "one", cols: 2, opts: [["over", "Above average", ICON.over], ["most", "Top ten", ICON.most]], get: was, set: cond }])], below: [], flush: flush, paint: paint };
    }
    var v0 = get(), mine = WORDS.some(function (w) { return !!v0[w[0]]; }) || !!v0.top, more = document.createElement("details"), head = document.createElement("summary"), empty = function () { var v = get(); return !v.not && !!v.in && v.in.length === 1 && FL.bare(v.in[0]) === ""; };
    // a condition is a tile; one that asks for words shows its field while it is on (step FL2, the point D38)
    var C = K.on || (K.on = {}), has = function (k) { return k === "top" ? !!get().top || !!C.top : k === "empty" ? empty() : !!get()[k] || !!C[k]; }, fields = WORDS.map(function (w) { return Object.assign(text(w[0], w[1]), { when: function () { return has(w[0]); } }); });
    more.className = "fw-more"; more.open = K.more === undefined ? !!o.open || mine : K.more; more.addEventListener("toggle", function () { K.more = more.open; }); head.textContent = "More ways"; more.appendChild(head);
    more.appendChild(rows([{ ctl: "tiles", id: o.id + "cond", key: "cond", name: "Conditions", kind: "acts", cols: 3, opts: WORDS.map(function (w) { return [w[0], w[1], ICON[w[0]]]; }).concat([["empty", "Is empty", ICON.empty], ["top", "The largest", ICON.most]]), off: function (c, k) { return k === "empty" && !o.empties && !empty() ? "No cell of it is empty." : ""; }, on: function (c, k) { return has(k); },
      act: function (c, k) {
        if (k === "empty") { put(empty() ? null : [""]); return; } var on = has(k), v = copy(get()); C[k] = !on; if (on && v[k]) { delete v[k]; if (k === "top") delete v.by; put(v); return; } if (empty()) put(null); else redraw();
        if (!on && k !== "top") setTimeout(function () { var n = o.root() && o.root().getElementById(o.id + k); if (n) n.focus({ preventScroll: true }); }, 0);
      } }].concat(fields, [{ ctl: "seg", id: o.id + "top", key: "top", when: function () { return has("top"); }, label: "The largest", line: o.by ? "by " + o.by : "", opts: [["", "All"], ["3", "3"], ["5", "5"], ["10", "10"]], get: function () { return get().top || ""; }, set: function (k) { var v = copy(get()); if (k) v.top = +k; else { delete v.top; delete v.by; } put(v); } }])));
    function redraw() { paint(); }
    return { above: [], below: [rows([{ ctl: "switch", id: o.id + "not", key: "not", label: "All but these", get: function () { return K.not === undefined ? !!get().not : K.not; },
      set: function (on) { var v = copy(get()); K.not = on; if (on) v.not = 1; else delete v.not; put(v); } }]), more], flush: flush, paint: paint };
  }
  // ---- a column of days (step FL2, the points D39 and B25): the ready choices, then from one day to another, typed or pressed on a small calendar
  var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], two = function (n) { return (n < 10 ? "0" : "") + n; };
  function iso(n) { var d = new Date((n - 25569) * 864e5); return d.getUTCFullYear() + "-" + two(d.getUTCMonth() + 1) + "-" + two(d.getUTCDate()); }
  function read(t) { var R = PORTAL.cells && PORTAL.cells.rules, x = R && R.tdate(t), k; if (!x || (x.time && !x.day)) return ""; k = iso(Math.floor(x.v)); return x.day ? k : /q/i.test(t) ? "" : k.slice(0, 7); }      // a day typed as any day of a sheet is, or a month by itself
  function days(o, K, rows, put, get) {
    var T = FL.ready(o.top, o.now), typed = {}, W = K.cal || (K.cal = {}), box = null, ahead = o.now && o.now < o.top, tl = function (t) { var L = window.PORTAL.shell && window.PORTAL.shell.lang; return L && L.t ? L.t(t) : t; };
    function words(k) { return !k ? "" : k.length === 7 ? o.month(k) : o.day(k); }
    function short(s) {      // "2 Jan 2025", "30 Dec to 5 Jan", a whole month "Dec 2024", whole months "Oct to Dec 24", a year "2024"
      if (!s) return "\u2013"; var a = iso(s[0]), z = iso(s[1]); if (a === z) return tl(o.day(a));
      if (a.slice(8) === "01" && iso(s[1] + 1).slice(8) === "01") return a.slice(0, 7) === z.slice(0, 7) ? tl(o.month(a.slice(0, 7))) : a.slice(5) === "01-01" && z.slice(5) === "12-31" ? a.slice(0, 4) : tl((a.slice(0, 4) === z.slice(0, 4) ? o.month(a.slice(0, 7)).slice(0, -5) : yy(o.month(a.slice(0, 7)))) + " to " + yy(o.month(z.slice(0, 7))));
      return tl((a.slice(0, 7) === z.slice(0, 7) ? String(+a.slice(8)) : o.day(a).slice(0, -5)) + " to " + o.day(z).slice(0, -5));
    }
    function yy(t) { return t.slice(0, -4) + t.slice(-2); }      // "Nov 24"
    function ends(k, x) { var v = get(), n = {}; if (v.from) n.from = v.from; if (v.to) n.to = v.to; if (x) n[k] = x; else delete n[k]; put(n); }
    function set1(k, t, last) {      // `last`: as the list shuts
      delete typed[k]; t = String(t || "").trim(); if (t === words(get()[k])) return true; var x = t ? read(t) : ""; if (t && !x) { if (last) return false; if (window.PORTAL.said) window.PORTAL.said.say(tl("This is no day: ") + "\u201c" + t + "\u201d", { undo: false }); typed[k] = t; setTimeout(function () { var n = o.root() && o.root().getElementById(o.id + k); if (n) { n.focus({ preventScroll: true }); n.select(); } }, 0); return false; }      // what was typed stays in hand, to be mended
      ends(k, x); if (x) { W.at = x.slice(0, 7); cal(); } return true;
    }
    function field(k, label) { return { ctl: "text", id: o.id + k, key: k, label: label, max: 40, place: o.day(k === "from" && T[8][3] ? iso(T[8][3][0]) : o.top), get: function () { return typed[k] === undefined ? words(get()[k]) : typed[k]; }, set: function (x, l) { if (l && l.live) typed[k] = x; else set1(k, x); } }; }
    function button(c, t, label, fn) { var b = document.createElement("button"); b.type = "button"; b.className = c; b.textContent = t; if (label) { b.title = label; b.setAttribute("aria-label", label); } b.addEventListener("click", fn); return b; }
    // the calendar: the first press is From, the next one To; the days of the range lie on one band
    function cal(focus) {
      if (!box) return; var v = get(); if (!W.open && !v.from && !v.to) return; var s = v.from || v.to || v.last ? FL.stretch(v, o.top, o.now) : null, at = W.at || (W.at = (v.to || v.from || (o.now && o.now < o.top ? o.now : o.top)).slice(0, 7)), y = +at.slice(0, 4), m = +at.slice(5), first = FL.dayNo(at + "-01"), n = first - ((first - 2) % 7 + 7) % 7, i, g, r;
      var go = function (by, f) { var x = y * 12 + m - 1 + by; W.at = Math.floor(x / 12) + "-" + two(x % 12 + 1); cal(f); }; box.textContent = "";
      var head = document.createElement("div"); head.className = "fw-ch"; r = document.createElement("b"); r.textContent = MON[m - 1] + " " + y; r.setAttribute("role", "status"); head.append(button("fw-cn", "\u2039", "The month before", function () { go(-1, "-"); }), r, button("fw-cn", "\u203a", "The month after", function () { go(1, "+"); })); box.appendChild(head);
      g = document.createElement("div"); g.className = "fw-cg"; ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach(function (w) { var e = document.createElement("small"); e.textContent = w; g.appendChild(e); });
      for (i = 0; i < 42; i++) (function (d) {
        var k = iso(d), b = button("fw-cd", String(+k.slice(8)), o.day(k), function () { var e = W.end === "to" ? "to" : "from", v1 = get(), n1 = {}; if (e === "to" && !v1.from) e = "from"; if (e === "to") n1.from = v1.from; else if (v1.to && FL.daysOf(v1.to)[1] >= d) n1.to = v1.to; n1[e] = k; W.end = e === "to" ? "from" : "to"; if (k.slice(0, 7) !== W.at) W.at = k.slice(0, 7); put(n1); cal(k); });
        b.setAttribute("data-d", k); b.tabIndex = -1; if (k.slice(0, 7) !== at) b.classList.add("off"); if (k === o.now) b.classList.add("now"); if (s && d >= s[0] && d <= s[1]) { b.classList.add("in"); if (d === s[0] || d === s[1]) b.classList.add("end"); b.setAttribute("aria-pressed", "true"); }
        g.appendChild(b);
      })(n + i);
      g.addEventListener("keydown", function (e) {
        var k = e.target.getAttribute && e.target.getAttribute("data-d"), by = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 }[e.key]; if (!k || (!by && e.key !== "PageDown" && e.key !== "PageUp")) return; e.preventDefault(); e.stopPropagation();
        if (by) { k = iso(FL.dayNo(k) + by); W.at = k.slice(0, 7); cal(k); } else go(e.key === "PageDown" ? 1 : -1, true);
      });
      box.appendChild(g); r = g.querySelector('.end:not(.off)') || g.querySelector(".now:not(.off)") || g.querySelector(".fw-cd:not(.off)"); r.tabIndex = 0;
      if (focus) { r = focus === "-" ? head.firstChild : focus === "+" ? head.lastChild : (focus !== true && g.querySelector('[data-d="' + focus + '"]')) || r; r.tabIndex = 0; r.focus({ preventScroll: true }); }
    }
    var el = rows([{ ctl: "samples", id: o.id + "when", key: "when", name: "Ready choices", cols: 3, opts: T.map(function (t) { return [t[0], t[1]]; }), under: ahead ? "Counted from today, since the data goes past it: it moves on by itself." : "Counted from the newest day in the data: it moves on by itself.",
      sample: function (c, k) { return short(T.filter(function (x) { return x[0] === k; })[0][3]); }, get: function () { var v = get(), t = T.filter(function (x) { return v.last && FL.same(x[2], v); })[0]; return t ? t[0] : ""; },
      set: function (k) { var t = T.filter(function (x) { return x[0] === k; })[0]; W.end = "from"; W.at = t[3] ? iso(Math.min(t[3][1], FL.dayNo(o.top))).slice(0, 7) : ""; put(FL.same(t[2], get()) ? null : t[2]); cal(); } },
      field("from", "From"), field("to", "To"), { ctl: "custom", id: o.id + "cal", key: "cal", wide: true, when: function () { var v = get(); return !!(W.open || v.from || v.to); }, make: function () { box = document.createElement("div"); box.className = "fw-cal"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Calendar"); return box; } }]); cal();
    el.addEventListener("focusin", function (e) { var k = e.target.id === o.id + "from" ? "from" : e.target.id === o.id + "to" ? "to" : ""; if (!k) return; W.end = k; if (!W.open) { W.open = 1; el._paint(); cal(); } });
    return { above: [el], below: [], flush: function () { var ks = Object.keys(typed); ks.forEach(function (k) { set1(k, typed[k], true); }); return ks.length > 0; } };
  }
  var WORDS = [["begin", "Begins with"], ["hold", "Contains"], ["end", "Ends with"], ["lack", "Does not contain"]];
  var ICON = { min: ["M4 19h16", "M4 14l7-5 9-4"], max: ["M4 5h16", "M4 10l7 5 9 4"], both: ["M4 5h16", "M4 19h16", "M12 9v6"], over: ["M4 14h16", "M8 14V6", "M13 14V9", "M18 14V4"], most: ["M5 20V5", "M10 20V9", "M15 20v-7", "M20 20v-4"],
    begin: ["M5 5v14", "M9 9h10", "M9 15h6"], hold: ["M4 8V5h3", "M17 5h3v3", "M20 16v3h-3", "M7 19H4v-3", "M8 12h8"], end: ["M19 5v14", "M5 9h10", "M9 15h6"], lack: ["M5 12h14", "M8 18L16 6"], empty: ["M5 5h14v14H5z"] };
  function lend(root, nodes, name) {
    var host = root && root.host; if (!nodes.length || !host) return nodes; var w = document.createElement("div"), s = document.createElement("slot"); w.className = "fw"; w.slot = s.name = name; nodes.forEach(function (n) { w.appendChild(n); }); host.appendChild(w); s._lent = w; return [s];
  }
  return { of: of, lend: lend };
})();
// the words of its days and its tiles, read with it (step FL2); what a chip says stands with the sheet (templates/gridsheet.js) and in the app's own list
if (window.PORTAL.shell && window.PORTAL.shell.lang && window.PORTAL.shell.lang.more) window.PORTAL.shell.lang.more([
  ["Last quarter", "Le trimestre dernier", "El trimestre pasado"], ["Between", "Entre", "Entre"], ["Ends with", "Finit par", "Termina en"], ["Is empty", "Vide", "Vacía"], ["Conditions", "Conditions", "Condiciones"],
  ["No cell of it is empty.", "Aucune cellule n’en est vide.", "Ninguna de sus celdas está vacía."], ["Calendar", "Calendrier", "Calendario"], ["The month before", "Le mois précédent", "El mes anterior"], ["The month after", "Le mois suivant", "El mes siguiente"],
  ["Mon", "lun.", "lun"], ["Tue", "mar.", "mar"], ["Wed", "mer.", "mié"], ["Thu", "jeu.", "jue"], ["Fri", "ven.", "vie"], ["Sat", "sam.", "sáb"], ["Sun", "dim.", "dom"], ["This is no day: ", "Ce n’est pas un jour : ", "No es un día: "],
  ["Counted from the newest day in the data: it moves on by itself.", "Compté depuis le jour le plus récent des données : il avance tout seul.", "Se cuenta desde el día más reciente de los datos: avanza solo."],
  ["Counted from today, since the data goes past it: it moves on by itself.", "Compté depuis aujourd’hui, car les données vont au-delà : il avance tout seul.", "Se cuenta desde hoy, porque los datos van más allá: avanza solo."]
], [
  [/^(\d+) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) to (\d+) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/, ["$1 m2 au $3 m4", "$1 m2 a $3 m4"], "m"], [/^(\d+) to (\d+) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/, ["$1 au $2 m3", "$1 a $2 m3"], "m"],
  [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d\d) to (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d\d)$/, ["m1 $2 à m3 $4", "m1 $2 a m3 $4"], "m"]
]);
/*>app*/
