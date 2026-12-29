    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: ftRow, ftSec
    uses head.js: C, coreOn, cv, E, edit, el, look, objOf, T, themeParts
    uses ends.js: headWords, partOf
    */
    // ---- the footer (step PS1; the point P28 of the deep dive): one text of the theme's main page, `ft` on it saying the date that stands
    // after its words: the day it is shown, a day typed, or none. It is drawn, presented and written to a file as any text of the page
    // (`says` in canvas/renderer.js reads its date), stands on every slide at one place, and a slide lets it go by its own switch: the
    // theme's part taken off there, as Delete does (`gone`). Never on a cover or a closing
    function ftMain() { var m = E.mode === "slide" ? (E.W || {}).doc && E.W.doc.main : E.doc.main; return ((m && m.objs) || []).filter(function (q) { return q.ft; })[0] || null; }
    // beside the page number, on its line, up to the logo or the edge
    function ftNew() {
      var M = E.doc.main.objs, S = C.size(look()), n = M.filter(function (q) { return q.k === "num"; })[0], y = n ? n.y : S.h * 0.93, h = n ? n.h : 0.2, left = n && n.x < S.w / 2, x = left ? n.x + n.w + 0.15 : S.w * 0.05, to = S.w * 0.95;
      M.forEach(function (q) { if (q.hide || q === n && left || !(q.k === "logo" || q.k === "num" || q.k === "shape" || q.k === "pic") || q.y > y + h || q.y + q.h < y || q.x <= x) return; to = Math.min(to, q.x - 0.1); });
      return { id: "ofooter1", k: "text", ft: "day", x: Math.round(x * 100) / 100, y: y, w: Math.max(1.5, Math.round((to - x) * 100) / 100), h: h, paras: [], f: { pt: look().sizes.small, c: "grey", an: "m", pad: 0, wrap: "none", fit: "shrink" } };      // one line, made smaller where its words are many, never cut
    }
    function ftPut(k, v, live, burst) {
      edit(function () {
        var q = ftMain();
        if (k === "on") { if (v && !q) E.doc.main.objs.push(ftNew()); else if (q) { if (v) delete q.hide; else q.hide = 1; } }
        else if (q) { if (k === "t") q.paras = v ? [{ t: String(v).replace(/\s+/g, " ").slice(0, 90) }] : []; else q.ft = v; }
        E.sel = E.sel.filter(function (id) { var x = objOf(id); return x && !x.hide; }); E.changed = true;
      }, { burst: burst || k === "t", quiet: !!live });
      if (live && E.panel) E.panel.paint();
    }
    function ftToday() { var d = new Date(), two = function (n) { return (n < 10 ? "0" : "") + n; }; return d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate()); }
    // the card Footer: on the main page with nothing chosen, and on the footer itself
    function ftSec() {
      var on = function () { var q = ftMain(); return !!q && !q.hide; }, day = function () { var q = ftMain(); return !q ? "" : /^\d/.test(q.ft) ? "typed" : q.ft; };
      return { id: "foot", title: "Footer", summary: function () { return T(on() ? "On every slide" : "Off"); }, note: "One line at one place on every slide. The cover and the closing slide have none.", rows: [
        { ctl: "switch", key: "ft.on", words: "On every slide", id: "ed-ft-on", get: on, set: function (v) { ftPut("on", v); } },
        { ctl: "text", key: "ft.t", label: "Words", id: "ed-ft-t", max: 90, when: on, get: function () { var q = ftMain(); return q ? (q.paras || []).map(function (p) { return p.t; }).join(" ") : ""; }, set: function (v, o) { ftPut("t", v, o && o.live); } },
        { ctl: "seg", key: "ft.d", label: "Date", id: "ed-ft-d", only: true, when: on, short: { day: "Day shown", typed: "Chosen day" }, opts: [["day", "The day it is shown", ["M4 6h16v14H4z", "M4 10h16", "M8 3v4", "M16 3v4", "M12 13v3l2 1"]], ["typed", "A day you choose", ["M4 6h16v14H4z", "M4 10h16", "M8 3v4", "M16 3v4", "M9 15h6"]], ["none", "No date", ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M5.6 5.6l12.8 12.8"]]], get: day, set: function (v) { ftPut("ft", v === "typed" ? ftToday() : v); } },
        { ctl: "custom", key: "ft.day", label: "Day", when: function () { return on() && day() === "typed"; }, make: function (ctx, paint) {
          var inp = el("input", { type: "date", class: "pn-in", id: "ed-ft-day", "aria-label": T("Day") }); var had = ""; inp.addEventListener("change", function () { if (/^[1-9]/.test(inp.value)) { had = inp.value; ftPut("ft", had, false, true); } });      // a year half typed is no day yet; a day typed in one go is one step
          paint(function () { var q = ftMain(); if (q && /^\d/.test(q.ft) && (document.activeElement !== inp || q.ft !== had)) inp.value = had = q.ft; }); return inp; } }] };
    }
    // a slide's own switch, where its theme has a footer
    function ftHere() { return (cv().objs || []).filter(function (q) { return q.of === "theme" && q.ft; })[0] || null; }
    function ftRow() {
      return { ctl: "switch", key: "sl.foot", words: "Footer", id: "ed-sl-foot", hint: T("The theme's footer on this slide"), when: function () { var q = ftMain(); return !!q && !q.hide && coreOn("text"); }, get: function () { var q = ftHere(); return !!q && !q.hide; }, set: function (v) {
        edit(function () {
          var q = ftHere(), c = cv(), b = themeParts().filter(function (x) { return x.ft; })[0];
          if (!v && q) { c.gone = (c.gone || []).concat([q.id]); c.objs.splice(c.objs.indexOf(q), 1); E.sel = E.sel.filter(function (id) { return id !== q.id; }); }
          else if (v && q) delete q.hide;
          else if (v && b) { c.objs.splice(c.objs.filter(function (x) { return x.of === "theme"; }).length, 0, partOf(b, headWords())); c.gone = (c.gone || []).filter(function (x) { return x !== b.id; }); if (!c.gone.length) delete c.gone; }
          E.changed = true;
        }); } };
    }
