// A living sentence (plan step TD1; the owner's observation 176, T1): a figure in a sentence is dragged, or a word pressed, and the rest of
// the sentence and what follows it is worked out again by a formula kept as values. It extends Y1 (a live figure in the words is a
// figure like any other), the home's one rule of writing a figure as it is written (PORTAL.homeplan.count and write) and the tables'
// one rule of formulas (N15c's `tcalc`: letters read into a tree and worked out by one table of functions, never run as a script).
//
// What is kept: the text's `lv`, values beside its words, never code:
//   { n: { "<i>": { mv: 1, lo?, hi? } | { fm: "=A1*1.2" } },   the text's figures by their order (0 the first), each one that may be moved
//                                                                (its range: `lo` to `hi`, none said 0 to twice the figure) or worked out
//     w: [{ t: "rises", ch: ["rises", "falls"] } | { t, fm }] } the words: one pressed steps through its choices; one worked out by a formula
// In a formula the figures are A1, B1, C1… in their order and the words A2, B2… (a pressed word counts as its choice's place, 1 the
// first). Which figures may be moved (decided, plan step TD1): the figures of the text its author marks "Can be moved", never one worked
// out by a formula; every other figure stands. A figure counts as it is written (€151.1M counts 151.1, 16% counts 16), and one worked out
// is written as the figure it stands in for is (its signs, its unit, its decimals, its commas).
// Played wherever the text is read, presented or stands on a dashboard; what is moved is the visit's. The editing screen draws the
// words as typed; a presentation file writes the sentence as typed (known limit). Allowed by the core engine's row `lvs`.
//
//   clean(lv)               -> lv cleaned, or null
//   tokens(text)            -> [{ a, b, t }] the figures of a text in their order (where each starts and ends, its words)
//   read(t)                 -> { v, c } a figure's words read: its number and how it is written (homeplan.count), or null
//   work(lv, nums, words, calc) -> { n: [{ v, t }], w: [{ v, t }] } every figure's and word's value and words now: `nums` [{ t, v }]
//                              (the figures as they stand: a moved one at its place), `words` [{ t, i }] (a pressed word at its choice);
//                              `calc` the tables' tcalc (rows of cells { t, fm })
//   range(lv, i, v)         -> [lo, hi, step] where a figure that may be moved goes
//   wire(node, lv, o)       -> the drawn words made alive (impure: it wraps the figures and words of the drawing and listens)
// tools/check-living.mjs runs the pure rules in Node; tests/test_living.py runs it.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var LIM = { n: 26, w: 6, ch: 8, word: 30, fm: 200 }, FIG = /(?:[€$£¥]\s?)?-?\d[\d,]*(?:\.\d+)?(?:\s?(?:%|[KMBkmb]n?\b))?/g;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function word(s) { return typeof s === "string" ? s.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, LIM.word) : ""; }
  function fmOf(s) { return typeof s === "string" && /^=/.test(s.trim()) && s.length <= LIM.fm && !/[<>{};`\\]/.test(s.replace(/"[^"]*"/g, "")) ? s.trim() : ""; }
  function fin(v) { return typeof v === "number" && isFinite(v) ? v : undefined; }
  function clean(lv) {
    if (!isObj(lv)) return null; var out = {}, n = {}, k = 0;
    if (isObj(lv.n)) Object.keys(lv.n).sort(function (a, b) { return a - b; }).forEach(function (i) {
      var x = lv.n[i]; if (k >= LIM.n || !/^\d{1,2}$/.test(i) || +i >= LIM.n || !isObj(x)) return;
      var f = fmOf(x.fm);
      if (x.mv === 1 || x.mv === true) { var o = { mv: 1 }, lo = fin(x.lo), hi = fin(x.hi); if (lo !== undefined && hi !== undefined && hi > lo) { o.lo = lo; o.hi = hi; } n[String(+i)] = o; k++; }
      else if (f) { n[String(+i)] = { fm: f }; k++; }
    });
    if (k) out.n = n;
    var w = (Array.isArray(lv.w) ? lv.w : []).map(function (x) {
      if (!isObj(x)) return null; var t = word(x.t); if (!t) return null;
      var f = fmOf(x.fm); if (f) return { t: t, fm: f };
      var seen = {}, ch = (Array.isArray(x.ch) ? x.ch : []).map(word).filter(function (c) { if (!c || seen[c.toLowerCase()]) return false; seen[c.toLowerCase()] = 1; return true; }).slice(0, LIM.ch);
      if (ch.length < 2) return null; if (ch.map(function (c) { return c.toLowerCase(); }).indexOf(t.toLowerCase()) < 0) ch.unshift(t);
      return { t: t, ch: ch.slice(0, LIM.ch) };
    }).filter(Boolean).slice(0, LIM.w);
    if (w.length) out.w = w;
    return out.n || out.w ? out : null;
  }
  function tokens(text) {
    var out = [], m; text = String(text || ""); FIG.lastIndex = 0;
    while ((m = FIG.exec(text)) && out.length < LIM.n) { var t = m[0].replace(/\s+$/, ""); if (!/\d/.test(t)) continue; out.push({ a: m.index, b: m.index + t.length, t: t }); }
    return out;
  }
  function count(t) { var H = G.PORTAL.homeplan; return H && H.count ? H.count(t) : null; }
  function read(t) { var c = count(String(t || "")); if (!c) return null; var v = +c.end; if (/-$/.test(c.pre)) { c = Object.assign({}, c, { pre: c.pre.slice(0, -1) }); v = -v; } return isFinite(v) ? { v: v, c: c } : null; }
  function letters(c) { var s = ""; c++; while (c > 0) { s = String.fromCharCode(65 + (c - 1) % 26) + s; c = Math.floor((c - 1) / 26); } return s; }
  function name(i, row) { return letters(i) + (row || 1); }
  function write(c, v) { var H = G.PORTAL.homeplan; if (!c || !H || !H.write) return String(v); return H.write(c, v); }
  function decOf(v) { var s = String(v); return s.indexOf(".") >= 0 ? Math.min(4, s.length - s.indexOf(".") - 1) : 0; }
  function range(lv, i, v) {
    var x = lv && lv.n ? lv.n[String(i)] : null, lo = x && x.lo !== undefined ? x.lo : Math.min(0, v * 2), hi = x && x.hi !== undefined ? x.hi : v ? Math.max(0, v * 2) : 100;
    var span = Math.abs(hi - lo) || 1, step = Math.pow(10, Math.floor(Math.log(span) / Math.LN10) - 2);
    return [lo, hi, step];
  }
  function work(lv, nums, words, calc) {
    lv = lv || {}; nums = nums || []; words = words || [];
    var N = lv.n || {}, W = lv.w || [], m = Math.max(nums.length, W.length, 1);
    function pad(row) { while (row.length < m) row.push({ t: "" }); return row; }
    var r1 = pad(nums.map(function (x, i) { var s = N[String(i)]; return s && s.fm ? { t: "", fm: s.fm } : { t: x && x.v !== undefined ? String(x.v) : "" }; }));
    var r2 = pad(W.map(function (x, j) { var w = words[j] || {}; return x.fm ? { t: "", fm: x.fm } : { t: String((w.i || 0) + 1) }; }));
    var R = null; try { R = typeof calc === "function" ? calc({ rows: [r1, r2] }) : null; } catch (e) { R = null; }
    var outN = nums.map(function (x, i) {
      var s = N[String(i)], got = R && R[0] && R[0][i], rd = read(x && x.t);
      if (!(s && s.fm)) return { v: x.v, t: rd && x.v !== undefined && x.v !== rd.v ? write(Object.assign({}, rd.c, { dec: Math.max(rd.c.dec || 0, decOf(x.v)) }), x.v) : x.t };
      if (!got) return { v: undefined, t: x.t };
      if (typeof got.v === "number" && rd) return { v: got.v, t: write(rd.c, got.v) };
      return { v: got.v, t: isObj(got.v) ? String(got.t) : String(got.v == null ? "" : got.t) };
    });
    var outW = W.map(function (x, j) {
      if (!x.fm) { var i = Math.max(0, Math.min(x.ch.length - 1, (words[j] || {}).i || 0)); return { v: i + 1, t: x.ch[i] }; }
      var got = R && R[1] && R[1][j]; return got ? { v: got.v, t: String(got.t).slice(0, LIM.word) } : { v: undefined, t: x.t };
    });
    return { n: outN, w: outW };
  }
  // ---- the drawing made alive
  function calcFn() { var C = G.PORTAL.canvas; return C && C.tcalc ? C.tcalc : null; }
  function wire(node, lv, o) {
    var D = G.document; lv = clean(lv); o = o || {}; if (!D || !node || !lv || node._lv) return false; node._lv = 1;
    var NF = D.defaultView && D.defaultView.NodeFilter ? D.defaultView.NodeFilter : { SHOW_TEXT: 4 };
    // every text of the drawing in its order; a live figure (Y1) is one figure, whole
    var texts = [], tw = D.createTreeWalker(node, NF.SHOW_TEXT, null), t;
    while ((t = tw.nextNode())) { if (t.parentNode && t.parentNode.closest && t.parentNode.closest(".cv-n")) continue; texts.push(t); }
    var nums = [], spans = [], seenFg = [];
    texts.forEach(function (tx) {
      var fg = tx.parentNode && tx.parentNode.closest ? tx.parentNode.closest(".cv-fg") : null;
      if (fg) { if (seenFg.indexOf(fg) >= 0 || nums.length >= LIM.n || !tokens(fg.textContent).length) return; seenFg.push(fg); var r0 = read(fg.textContent); nums.push({ t: fg.textContent, v: r0 ? r0.v : undefined }); spans.push(fg); return; }
      var toks = tokens(tx.nodeValue); if (!toks.length) return;
      var cur = tx, base = 0;
      toks.forEach(function (k) {
        if (nums.length >= LIM.n) return;
        var mid = cur.splitText(k.a - base), rest = mid.splitText(k.b - k.a), sp = D.createElement("span"); mid.parentNode.insertBefore(sp, mid); sp.appendChild(mid);
        var r = read(k.t); nums.push({ t: k.t, v: r ? r.v : undefined }); spans.push(sp); cur = rest; base = k.b;
      });
    });
    // the words, each at its first place outside a figure
    var wsp = (lv.w || []).map(function (x) {
      var re = new RegExp("(^|[^\\w])(" + x.t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![\\w])", "i"), got = null;
      var tw2 = D.createTreeWalker(node, NF.SHOW_TEXT, null), t2;
      while (!got && (t2 = tw2.nextNode())) { var par = t2.parentNode; if (par && par.closest && par.closest(".cv-lv, .cv-fg")) continue; var m = re.exec(t2.nodeValue); if (!m) continue; var a = m.index + m[1].length, mid = t2.splitText(a); mid.splitText(m[2].length); got = D.createElement("span"); mid.parentNode.insertBefore(got, mid); got.appendChild(mid); got.classList.add("cv-lv"); }
      return got;
    });
    var st = { nums: nums.map(function (x) { return { t: x.t, v: x.v }; }), words: (lv.w || []).map(function (x) { var i = x.ch ? x.ch.map(function (c) { return c.toLowerCase(); }).indexOf(x.t.toLowerCase()) : 0; return { i: Math.max(0, i) }; }) };
    var calc = calcFn(), N = lv.n || {};
    function paint() {
      var r = work(lv, st.nums, st.words, calc);
      spans.forEach(function (sp, i) { var s = N[String(i)]; if (!s) return; var tx2 = r.n[i] ? r.n[i].t : null; if (tx2 != null && sp.textContent !== tx2) { sp.textContent = tx2; sp.removeAttribute("data-fgk"); } if (s.mv) sp.setAttribute("aria-valuetext", sp.textContent); });
      wsp.forEach(function (sp, j) { if (!sp) return; var tx3 = r.w[j] ? r.w[j].t : null; if (tx3 && sp.textContent !== tx3) sp.textContent = tx3; });
    }
    spans.forEach(function (sp, i) {
      var s = N[String(i)]; if (!s) return; sp.classList.add("cv-lv", s.mv ? "cv-lv-mv" : "cv-lv-fm"); sp.setAttribute("data-lv", name(i));
      if (!s.mv || o.still || st.nums[i].v === undefined) return;
      var R = range(lv, i, st.nums[i].v), v0 = 0, x0 = 0, drag = false;
      sp.setAttribute("role", "slider"); sp.setAttribute("tabindex", "0"); sp.setAttribute("aria-valuemin", String(R[0])); sp.setAttribute("aria-valuemax", String(R[1])); sp.setAttribute("aria-label", "Drag to change: " + sp.textContent);
      function put(v) { v = Math.max(R[0], Math.min(R[1], Math.round(v / R[2]) * R[2])); v = +v.toFixed(6); st.nums[i].v = v; sp.setAttribute("aria-valuenow", String(v)); paint(); }
      sp.addEventListener("pointerdown", function (e) { e.preventDefault(); e.stopPropagation(); drag = true; v0 = st.nums[i].v; x0 = e.clientX; sp.classList.add("on"); try { sp.setPointerCapture(e.pointerId); } catch (x) {} });
      sp.addEventListener("pointermove", function (e) { if (!drag) return; e.stopPropagation(); put(v0 + (e.clientX - x0) / 200 * (R[1] - R[0])); });
      var end = function (e) { if (!drag) return; drag = false; sp.classList.remove("on"); e.stopPropagation(); };
      sp.addEventListener("pointerup", end); sp.addEventListener("pointercancel", end);
      sp.addEventListener("click", function (e) { e.stopPropagation(); e.preventDefault(); });
      sp.addEventListener("keydown", function (e) { var by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key]; if (!by) return; e.preventDefault(); e.stopPropagation(); put(st.nums[i].v + by * R[2] * (Math.abs(R[1] - R[0]) / R[2] > 400 ? 10 : 1)); });
    });
    wsp.forEach(function (sp, j) {
      var x = lv.w[j]; if (!sp) return; sp.classList.add(x.ch ? "cv-lv-ch" : "cv-lv-fm"); sp.setAttribute("data-lv", name(j, 2));
      if (!x.ch || o.still) return;
      sp.setAttribute("role", "button"); sp.setAttribute("tabindex", "0"); sp.setAttribute("aria-label", "Press to change: " + sp.textContent);
      var next = function (e) { e.preventDefault(); e.stopPropagation(); st.words[j].i = (st.words[j].i + 1) % x.ch.length; paint(); sp.setAttribute("aria-label", "Press to change: " + sp.textContent); };
      sp.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
      sp.addEventListener("click", next); sp.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") next(e); });
    });
    paint();
    return true;
  }
  G.PORTAL.living = { LIM: LIM, clean: clean, tokens: tokens, read: read, name: name, range: range, work: work, wire: wire };
})();
