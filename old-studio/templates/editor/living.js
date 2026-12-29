    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: lvGet, lvPut, lvSec
    uses head.js: colon, coreOn, E, edit, P, T
    uses screen.js: say, sayOwn
    uses panel.js: paintPanel
    */
    // ---- a living sentence (plan step TD1; the owner's observation 176, T1): the chosen text's card "Living sentence", on a slide of
    // one's own and a dashboard's text tile alike. Each figure of the words is a line (A1, B1… in their order): it stands, can be moved
    // (dragged where the text is read or presented; From and To its range, none said 0 to twice the figure) or is worked out by a formula
    // of the others (the tables' own formulas: "=A1*1.2"). Each word to press is a line of its choices with commas ("rises, falls"); a
    // word worked out is its word, then its formula ("more =IF(A1>100,"more","less")"); the last line adds one. What is kept is the text's
    // `lv`, cleaned by PORTAL.living, each change one step of Undo. Switched by the core engine's row `lvs`.
    function lvCan(q) { return !!P.living && !!q && q.k === "text" && coreOn("lvs"); }
    function lvText(q) { return (q.paras || []).map(function (p) { return p.runs ? p.runs.map(function (r) { return r.t || ""; }).join("") : p.t || ""; }).join("\n"); }
    function lvFigs(q) { return P.living.tokens(lvText(q)); }
    function lvNow(q) { return q.lv ? JSON.parse(JSON.stringify(q.lv)) : {}; }
    function lvKeep(q, lv, said) {
      var c = P.living.clean(lv), was = JSON.stringify(q.lv || null); if (JSON.stringify(c) === was) { if (E.panel) E.panel.paint(); return; }
      edit(function () { if (c) q.lv = c; else delete q.lv; E.changed = true; }, { burst: true }); E.panelKind = ""; paintPanel(); if (said) say(said);
    }
    function lvWordSay(x) { return x.fm ? x.t + " " + x.fm : x.ch.join(", "); }
    function lvWordRead(s) {
      s = String(s || "").trim(); if (!s) return null; var i = s.indexOf("=");
      if (i > 0) return { t: s.slice(0, i).trim(), fm: s.slice(i).trim() };
      var ch = s.split(",").map(function (x) { return x.trim(); }).filter(Boolean); return ch.length >= 2 ? { t: ch[0], ch: ch } : null;
    }
    function lvGet(q, k) {
      var lv = q.lv || {}, m = /^(n|f|lo|hi)\.(\d+)$/.exec(k), x = m && lv.n ? lv.n[m[2]] : null;
      if (m && m[1] === "n") return x ? (x.mv ? "mv" : "fm") : "";
      if (m && m[1] === "f") return x && x.fm ? x.fm : "";
      if (m && (m[1] === "lo" || m[1] === "hi")) { if (x && x[m[1]] !== undefined) return x[m[1]]; var f = lvFigs(q)[+m[2]], r = f ? P.living.read(f.t) : null; return r ? P.living.range(lv, +m[2], r.v)[m[1] === "lo" ? 0 : 1] : undefined; }
      var w = /^w\.(\d+)$/.exec(k); if (w) { var y = (lv.w || [])[+w[1]]; return y ? lvWordSay(y) : ""; }
      if (k === "w.new") return "";
      return undefined;
    }
    function lvPut(q, k, v, o) {
      if (o && o.live) return; var lv = lvNow(q), m = /^(n|f|lo|hi)\.(\d+)$/.exec(k), w = /^w\.(\d+|new)$/.exec(k);
      if (m) {
        var i = m[2], n = lv.n = lv.n || {}, x = n[i] || null;
        if (m[1] === "n") { if (v === "mv") n[i] = { mv: 1 }; else if (v === "fm") n[i] = { fm: x && x.fm ? x.fm : "=" + P.living.name(+i === 0 ? 1 : 0) }; else delete n[i]; lvKeep(q, lv, v === "mv" ? "Read or presented, it is dragged to change." : v === "fm" ? "It is worked out by its formula." : ""); return; }
        if (m[1] === "f") { var f = String(v || "").trim(); if (f && f.charAt(0) !== "=") f = "=" + f; if (!f) delete n[i]; else n[i] = { fm: f }; lvKeep(q, lv); return; }
        if (!x || !x.mv || !isFinite(+v)) return; var lo = m[1] === "lo" ? +v : lvGet(q, "lo." + i), hi = m[1] === "hi" ? +v : lvGet(q, "hi." + i);
        if (!(hi > lo)) { say("To must be more than From."); if (E.panel) E.panel.paint(); return; } n[i] = { mv: 1, lo: lo, hi: hi }; lvKeep(q, lv); return;
      }
      if (w) {
        var y = lvWordRead(v), L = lv.w = lv.w || [];
        if (w[1] === "new") { if (!y) { if (String(v || "").trim()) say("A word to press needs two choices or more, with a comma between them."); return; } L.push(y); }
        else if (y) L[+w[1]] = y; else L.splice(+w[1], 1);
        if (y && lvText(q).toLowerCase().indexOf(y.t.toLowerCase()) < 0) sayOwn(colon(T("The words do not hold"), y.t));
        lvKeep(q, lv); return;
      }
    }
    function lvSec(q) {
      if (!lvCan(q)) return null; var figs = lvFigs(q), lv = q.lv || {}, rows = [];
      if (!figs.length && !(lv.w || []).length) rows.push({ ctl: "text", key: "lv.none", label: "Figures", ro: true, id: "ed-lv-none", place: function () { return T("Type a figure in the words, or insert a live figure"); } });
      figs.forEach(function (f, i) {
        rows.push({ ctl: "seg", key: "lv.n." + i, label: P.living.name(i) + " · " + f.t, id: "ed-lv-n" + i, only: true, opts: [["", "Stands", ["M12 17v5", "M9 3h6l-1 7 3 3H7l3-3z"]], ["mv", "Can be moved", ["M4 12h16", "M8 8l-4 4 4 4", "M16 8l4 4-4 4"]], ["fm", "Worked out", ["M5 9h14", "M5 15h14"]]] });      // icons alone, each named on hover and to a screen reader: the words did not fit in French (WF3)
        rows.push({ ctl: "text", key: "lv.f." + i, label: "Formula", id: "ed-lv-f" + i, max: P.living.LIM.fm, hint: T("The figures are A1, B1, C1… and the words A2, B2…"), when: function () { return lvGet(q, "n." + i) === "fm"; }, place: function () { return "=A1*1.2"; } });
        rows.push({ ctl: "pair", label: "From, to", keys: ["lv.lo." + i, "lv.hi." + i], letters: ["", "→"], ids: ["lo" + i, "hi" + i], names: ["From", "To"], min: -1e12, max: 1e12, step: 1, dec: 2, id: "ed-lv-r" + i, when: function () { return lvGet(q, "n." + i) === "mv"; } });
      });
      (lv.w || []).forEach(function (x, j) { rows.push({ ctl: "text", key: "lv.w." + j, label: P.living.name(j, 2) + " · " + x.t, id: "ed-lv-w" + j, max: 240, hint: T("Its choices, with a comma between them; empty, it goes") }); });
      if ((lv.w || []).length < P.living.LIM.w) rows.push({ ctl: "text", key: "lv.w.new", label: "A word to press", id: "ed-lv-wn", max: 240, place: function () { return T("rises, falls"); }, hint: T("Its choices, with a comma between them") });
      var nm = Object.keys(lv.n || {}).length + (lv.w || []).length;
      return { id: "lvs", title: "Living sentence", summary: function () { return nm ? { own: String(nm) } : ""; }, rows: rows };
    }
