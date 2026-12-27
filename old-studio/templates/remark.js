// The story finds itself (PORTAL.remark; plan row AL4 of docs/plan-editor.md, section 17; the owner's observation 176, A4: "rules find the
// remarkable (largest, fastest riser, who fell, a share above half) and make the steps with a sentence each (RG1's sentences), restaged when
// the data changes"; group SC-G, decisions 3840 on). Pure: values in, values out; no page, no screen, no store, no clock, no chance and no
// model. The same figures always give the same steps. What it makes is ordinary steps through PORTAL.stepby.put (the strip's `steps`, each
// step's name and note, each thing's `shows` and `pk`), so the one step rule, drawer and player, a dashboard's steps and the presentation
// file's click animations take them with no code of their own.
//
// A thing's figures are its page engine's (`figs(it, L)`, widgets/reading.js): { m, months, names, rows: [{ n, v: [a month each], s, w?,
// ws? }], all: { v, s } }. Four fixed rules, in this order, a thing at a time (decision 3841):
//   half   a member whose whole is more than half of the thing's whole (then "big" is not said: it is the same member, said more strongly)
//   big    else the largest member by its whole (two members at least)
//   rise   the member that rose the most, in per cent, from the month before the last to the last (two months at least; a rise above 0)
//   fall   the member that fell the most so (a fall below 0); neither of a member with no row in one of the two months (`no`, the places of such months)
// Each fact is a sentence of the register's frames (RG1: `remHalf`, `remBig`, `remRise`, `remFall`, in English, French and Spanish), its
// figures written as the page writes them (`s`, `ws`), its share and change in whole per cent.
//
//   KINDS                        the four kinds, in their order
//   facts(things, o)             things: [{ id, name, F }] in reading order -> [{ id, part, kind, said }]
//   steps(things, o)             -> { steps: [{ name, nt }], lit: [[id]], pk: [{ id: [part] }], facts, sig } (nine steps at most)
//   name(q)                      a slide's chart or block by its name (its own, else its description's title)
//   sig(facts)                   a short fingerprint of what was found (its sentences): the steps are made again when it differs
//   stage(strip, all, figs, o)   the strip (`by: "rem"`) made again where what is found differs from its `rs`: `all` every thing of the place
//                                (the stepby rule's things), `figs` [{ id, name, F }] in reading order; o: { lang, frames, newId } -> true
//                                when anything changed. Nothing found: the steps stand as they are
// tools/check-remark.mjs checks it; run by tests/test_remark.py.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var MAX = 9, NAME = 40, NT = 400, KINDS = ["half", "big", "rise", "fall"];
  // the frames as the register has them in English: the rule's own words where the register is not at hand (a check in Node)
  var F0 = { remHalf: "{n} alone is more than half of {t}: {p}.", remBig: "{n} is the largest of {t}: {v}, {p} of the whole.",
    remRise: "{n} rose fastest in {t}: up {p} in {m}, from {a} to {b}.", remFall: "{n} fell the most in {t}: down {p} in {m}, from {a} to {b}." };
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function num(v) { return typeof v === "number" && isFinite(v) ? v : null; }
  function txt(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || 120); }
  function fill(fr, map) { return String(fr || "").replace(/\{(\w+)\}/g, function (m, k) { return map[k] != null ? String(map[k]) : ""; }); }
  function pct(x, lang) { var n = Math.round(Math.abs(x) * 100); return lang === "fr" ? n + "\u00a0%" : n + "%"; }
  function frame(o, k) { var f = o && isObj(o.frames) ? o.frames[k] : ""; return typeof f === "string" && f ? f : F0[k]; }
  function cut(s) { s = String(s || ""); return s.length <= NAME ? s : s.slice(0, NAME - 1).replace(/\s+\S*$/, "") + "…"; }
  // a member's whole and how the page writes it: over the months where there are months, else its one figure
  function whole(r, nm) { if (nm) { var w = num(r.w); if (w != null) return [w, txt(r.ws != null ? r.ws : r.w, 40)]; } var v = Array.isArray(r.v) ? num(r.v[r.v.length - 1]) : null; return v == null ? [null, ""] : [v, txt(Array.isArray(r.s) ? r.s[r.s.length - 1] : v, 40)]; }
  function one(t, o) {
    var F = t && isObj(t.F) ? t.F : null, out = []; if (!F || !Array.isArray(F.rows)) return out;
    var lang = o && o.lang, months = Array.isArray(F.months) ? F.months : [], nm = months.length, name = txt(t.name, 80) || txt(F.m, 80);
    var rows = F.rows.filter(function (r) { return isObj(r) && txt(r.n, 80); });
    if (rows.length < 2) return out;
    var ws = rows.map(function (r) { return whole(r, nm); }), tot = 0;
    ws.forEach(function (w) { if (w[0] != null && w[0] > 0) tot += w[0]; });
    var all = F.all && num(F.all.v); if (all != null && all > tot) tot = all;
    var bi = -1; ws.forEach(function (w, i) { if (w[0] != null && (bi < 0 || w[0] > ws[bi][0])) bi = i; });
    if (bi >= 0 && tot > 0 && ws[bi][0] > 0) {
      var sh = ws[bi][0] / tot, n0 = txt(rows[bi].n, 80);
      if (sh > 0.5) out.push({ id: t.id, part: n0, kind: "half", said: fill(frame(o, "remHalf"), { n: n0, t: name, p: pct(sh, lang), v: ws[bi][1] }) });
      else out.push({ id: t.id, part: n0, kind: "big", said: fill(frame(o, "remBig"), { n: n0, t: name, p: pct(sh, lang), v: ws[bi][1] }) });
    }
    if (nm >= 2) {
      var L = nm - 1, mn = txt(Array.isArray(F.names) ? F.names[L] : months[L], 40), up = null, dn = null;
      rows.forEach(function (r) {
        var a = Array.isArray(r.v) ? num(r.v[L - 1]) : null, b = Array.isArray(r.v) ? num(r.v[L]) : null; if (a == null || b == null || a === 0 || (Array.isArray(r.no) && (r.no.indexOf(L) >= 0 || r.no.indexOf(L - 1) >= 0))) return;      // a month it has no row in is not one with 0: no rise and no fall is said of it (step FF3)
       
        var ch = (b - a) / Math.abs(a), x = { r: r, ch: ch };
        if (ch > 0 && (!up || ch > up.ch)) up = x; if (ch < 0 && (!dn || ch < dn.ch)) dn = x;
      });
      [[up, "rise", "remRise"], [dn, "fall", "remFall"]].forEach(function (k) {
        var x = k[0]; if (!x) return; var r = x.r, n1 = txt(r.n, 80), s = Array.isArray(r.s) ? r.s : [];
        out.push({ id: t.id, part: n1, kind: k[1], said: fill(frame(o, k[2]), { n: n1, t: name, p: pct(x.ch, lang), m: mn, a: txt(s[L - 1] != null ? s[L - 1] : r.v[L - 1], 40), b: txt(s[L] != null ? s[L] : r.v[L], 40) }) });
      });
    }
    return out;
  }
  function facts(things, o) {
    var out = []; (Array.isArray(things) ? things : []).forEach(function (t) { if (isObj(t) && typeof t.id === "string" && t.id) one(t, o).forEach(function (f) { out.push(f); }); });
    return out;
  }
  // a short fingerprint (an ordinary string hash): the same sentences, the same fingerprint
  function sig(list) {
    var s = (Array.isArray(list) ? list : []).map(function (f) { return [f.id, f.kind, f.part, f.said].join("\u0001"); }).join("\u0002"), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return "r" + h.toString(36);
  }
  function steps(things, o) {
    var fs = facts(things, o).slice(0, MAX);
    return { steps: fs.map(function (f) { return { name: cut(f.said), nt: f.said.slice(0, NT) }; }), lit: fs.map(function (f) { return [f.id]; }),
      pk: fs.map(function (f) { var k = {}; k[f.id] = [f.part]; return k; }), facts: fs, sig: sig(fs) };
  }
  function stage(strip, all, figs, o) {
    o = o || {}; if (!isObj(strip) || strip.by !== "rem" || !P.stepby) return false;
    var r = steps(figs, o); if (!r.steps.length) return false;           // nothing remarkable found yet: the steps stand as they are
    if (strip.rs === r.sig && Array.isArray(strip.steps) && strip.steps.length === r.steps.length) return false;
    P.stepby.put(strip, all, r.steps, r.lit, r.pk, o.newId); strip.rs = r.sig;
    return true;
  }
  // a slide's chart or block by its name: its own name, else its description's title (one rule for the editing screen and a slide read)
  function name(q) { return isObj(q) ? txt(q.nm || (isObj(q.kpi) && (P.farTitle && q.k === "chart" ? P.farTitle(q) : q.kpi.title)) || "", 80) : ""; }
  P.remark = { KINDS: KINDS, MAX: MAX, F0: F0, facts: facts, steps: steps, sig: sig, stage: stage, name: name };
})();
