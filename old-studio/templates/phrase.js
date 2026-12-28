// The phrase box's reader (PORTAL.phrase; plan step L6 of docs/plan-editor.md, section 17; the owner's observations 97, 156 and 157):
// a few words in, a reading out, by fixed rules: the block or the chart form, the measure, the groupings, the period, a target, and
// the words that were not understood, said. No model anywhere: the same words with the same register and the same data always give
// the same reading. Values in, values out: no page, no screen, no element, no clock and no browser call.
//
// Its vocabulary is never a list of its own:
//   - the blocks and chart forms: every living block's and chart form's name and synonyms in three languages, from the register
//     (templates/register.json, PORTAL.register.reg); a capability added later with its description is read without touching this code;
//   - the small words of a sentence ("by", "of", "in", "last", "target", "top", a word that means "by month", words passed over): the
//     register's `phrase` values in three languages (cleaned by PORTAL.register.cleanAll);
//   - the data's own names: the measures, the groupings and their members, the months, handed in by the place that asks (`o.data`).
//
// The rules, in order (each fixed):
//   1. the words: letters and figures, accents folded, each word stemmed by one rule (`stem`: a plural, "-ing", "-er", a final "e").
//   2. the longest run of words that is a known name wins at each place (a block's full name or a synonym, a measure's, a grouping's,
//      a member's or a month's name, one word of a longer name, a small word, a figure); what nothing knows is "not understood".
//   3. the page: the one whose measures, groupings and members the phrase names best (a whole name 1, one word of a name of n words
//      1/n, half again when it is the name's head: the last word of an English name, the first of a French or Spanish one), the
//      pages' order breaking a tie.
//   4. each run read by what stands before it: after "by" a grouping (a month word: by month), after "in" a member or a month or a
//      year, after "last" a count of months, after "target" a target, after "top" how many; else a block, then a measure, then a
//      grouping, then a member, then a month.
//   5. the block: the first one named; among those a run names, the living blocks first (the gallery's own), then the chart forms,
//      each in the register's order; the others named are its alternatives. None named but a measure read: the register's own
//      suggestion rules (PORTAL.register.suggest) pick one from what the reading holds, said as suggested.
//
//   read(text, o) -> { text, block: { id, alts, how: "named" | "suggested" } | null, from, m, by: [grouping keys], month: bool,
//                      per: null | { kind: "year" | "last" | "months", keys: [month keys], y?, n? }, f: { grouping: [member keys] },
//                      tg, top, not: [words not understood], words: [{ t, as }], ok }
//   hints(text, o) -> [{ t, as, at }]   the known words that continue the last word typed (at: where it starts in `text`), six at most
//   vocab(o) -> the entries the reader knows (for the checks)
//   o: { reg (the register; PORTAL.register.reg by default), lang, only: [capability ids the place can make] (all living blocks and
//        chart forms by default), data: { pages: [{ id, measures: [{ k, n: { en, fr?, es? } }], dims: [{ k, n, mem: [{ k, n }] }],
//        months: [{ k: "2026-03", n: [names] }] }] } }
// tools/check-phrase.mjs checks it (many phrases in three languages, the mock's tries, what is refused, a capability added to a test
// copy of the register); run by tests/test_phrase.py.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var LANGS = ["en", "fr", "es"], GRAM = ["by", "of", "in", "last", "target", "top", "mo", "skip"], KINDS = ["living", "form"];
  var RANK = { cap: 0, measure: 1, dim: 2, mem: 3, mon: 4 };
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function fold(s) { return String(s == null ? "" : s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  // one word's stem: the same rule for what is typed and for every name, so "Racing" meets "racing", "countries" "country", "meses" "mes"
  function stem(w) {
    w = fold(w); if (/^[0-9]/.test(w)) return w;
    if (w.length > 4 && /ies$/.test(w)) w = w.slice(0, -3) + "y"; else if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) w = w.slice(0, -1);
    if (w.length > 5 && /ing$/.test(w)) w = w.slice(0, -3); else if (w.length > 5 && /er$/.test(w)) w = w.slice(0, -2);
    if (w.length > 3 && /e$/.test(w)) w = w.slice(0, -1);
    return w;
  }
  var WORD = /[A-Za-zÀ-ÖØ-öø-ɏ]+|[0-9]+(?:[.,][0-9]+)?/g;
  function words(text) { var out = [], m; WORD.lastIndex = 0; text = String(text || ""); while ((m = WORD.exec(text))) out.push({ t: m[0], s: stem(m[0]), at: m.index, end: m.index + m[0].length }); return out; }
  function stems(s) { return words(s).map(function (w) { return w.s; }); }
  function reg0(o) { return (o && o.reg) || (P.register && P.register.reg) || { caps: [], phrase: {} }; }
  function langOf(o) { return o && LANGS.indexOf(o.lang) >= 0 ? o.lang : "en"; }
  function nameIn(n, l) { return typeof n === "string" ? (l === "en" ? n : "") : isObj(n) && typeof n[l] === "string" ? n[l] : ""; }

  // ---- what the reader knows: one entry a name, with its stems, what it is and how well it says it (q)
  function gramOf(reg) {
    var g = {}, ph = isObj(reg.phrase) ? reg.phrase : {};
    GRAM.forEach(function (k) { g[k] = []; LANGS.forEach(function (l) { ((ph[l] || {})[k] || []).forEach(function (x) { var s = stems(x); if (s.length) g[k].push(s); }); }); });
    return g;
  }
  function small(g) { var m = {}; GRAM.forEach(function (k) { if (k !== "mo") g[k].forEach(function (s) { if (s.length === 1) m[s[0]] = 1; }); }); return m; }
  var LAST = null;
  function vocab(o) {
    o = o || {}; var key = [o.reg, o.data, (o.only || []).join(",")];
    if (LAST && LAST.key[0] === key[0] && LAST.key[1] === key[1] && LAST.key[2] === key[2] && o.reg) return LAST.v;
    var v = vocab0(o); LAST = { key: key, v: v }; return v;
  }
  function vocab0(o) {
    var reg = reg0(o), g = gramOf(reg), sm = small(g), joins = {}, out = [], only = Array.isArray(o.only) ? o.only : null, pages = ((o.data || {}).pages || []).filter(isObj);
    function lead(ss) { var i = 0; while (i < ss.length - 1 && joins[ss[i]]) i++; return ss.slice(i); }      // "by country" is read as "country": the small word before it says how
    function add(toks, e) { if (toks.length && toks.length <= 8) out.push(Object.assign({ toks: toks }, e)); }
    ["by", "in", "of"].forEach(function (k) { g[k].forEach(function (s) { if (s.length === 1) joins[s[0]] = 1; }); });
    GRAM.forEach(function (k) { g[k].forEach(function (s) { add(s, { as: "gram", g: k, q: 0 }); }); });
    var order = 0;
    KINDS.forEach(function (kind) {
      (reg.caps || []).forEach(function (c, i) {
        if (c.kind !== kind || (only && only.indexOf(c.id) < 0)) return; var at = order++;
        LANGS.forEach(function (l) {
          var w = (c.words || {})[l]; if (!w) return;
          add(lead(stems(w.name)), { as: "cap", ref: c.id, q: 3, o: at, l: l, show: w.name });
          (w.syn || []).forEach(function (s) { add(lead(stems(s)), { as: "cap", ref: c.id, q: 2, o: at, l: l, show: s }); });
          stems(w.name).forEach(function (s) { if (s.length > 2 && !sm[s]) add([s], { as: "cap", ref: c.id, q: 1, o: at, l: l, show: w.name, part: 1 }); });
        });
      });
    });
    pages.forEach(function (pg, pi) {
      function named(kind, x, extra) {
        LANGS.forEach(function (l) {
          var n = nameIn(x.n, l); if (!n || (l !== "en" && n === nameIn(x.n, "en"))) return; var ss = stems(n), content = ss.filter(function (s) { return s.length > 2 && !sm[s]; });
          add(ss, Object.assign({ as: kind, ref: x.k, page: pg.id, pi: pi, q: 1, l: l, show: n }, extra));
          if (ss.length > 1) content.forEach(function (s) { var head = l === "en" ? s === ss[ss.length - 1] : s === ss[0]; add([s], Object.assign({ as: kind, ref: x.k, page: pg.id, pi: pi, q: Math.min(0.9, (head ? 1.5 : 1) / ss.length), l: l, show: n, part: 1 }, extra)); });
        });
        var ks = stems(x.k); if (kind !== "mem" && ks.length === 1 && ks[0].length > 2 && !out.some(function (e) { return e.page === pg.id && e.ref === x.k && e.toks.join(" ") === ks[0]; })) add(ks, Object.assign({ as: kind, ref: x.k, page: pg.id, pi: pi, q: 0.5, l: "en", show: x.k }, extra));
      }
      (pg.measures || []).forEach(function (x) { if (isObj(x) && x.k) named("measure", x); });
      (pg.dims || []).forEach(function (x) { if (!isObj(x) || !x.k) return; named("dim", x); (x.mem || []).forEach(function (mb) { if (isObj(mb) && mb.k != null) named("mem", { k: String(mb.k), n: mb.n == null ? String(mb.k) : mb.n }, { dim: x.k }); }); });
      (pg.months || []).forEach(function (x) { if (!isObj(x) || !x.k) return; (Array.isArray(x.n) ? x.n : []).forEach(function (nm) { var ss = stems(nm); if (ss.length === 1 && !/^[0-9]/.test(ss[0])) add(ss, { as: "mon", ref: x.k, page: pg.id, pi: pi, q: 0.5, show: nm }); }); });
    });
    return out;
  }

  // ---- the runs: the longest known run of words at each place, with every entry that says it
  function runs(ws, V) {
    var out = [], i = 0;
    while (i < ws.length) {
      var best = 0, hits = [];
      V.forEach(function (e) {
        var n = e.toks.length; if (n < best || i + n > ws.length) return;
        for (var j = 0; j < n; j++) if (ws[i + j].s !== e.toks[j]) return;
        if (n > best) { best = n; hits = []; } hits.push(e);
      });
      if (/^[0-9]/.test(ws[i].s) && best <= 1) { out.push({ i: i, n: 1, num: +ws[i].s.replace(",", "."), hits: [] }); i++; continue; }
      if (!best) { out.push({ i: i, n: 1, hits: [] }); i++; continue; }
      out.push({ i: i, n: best, hits: hits }); i += best;
    }
    return out;
  }
  function gramIn(r, k) { return r.hits.some(function (e) { return e.as === "gram" && e.g === k; }); }
  function content(r) { return r.hits.filter(function (e) { return e.as !== "gram"; }); }

  function read(text, o) {
    o = o || {}; var reg = reg0(o), V = vocab(o), ws = words(text), rs = runs(ws, V), pages = ((o.data || {}).pages || []).filter(isObj);
    var out = { text: String(text || ""), block: null, from: null, m: null, by: [], month: false, per: null, f: {}, tg: null, top: null, not: [], words: [], ok: false };
    // the page the phrase names best
    var score = {}; pages.forEach(function (p) { score[p.id] = 0; });
    rs.forEach(function (r) { var best = {}; content(r).forEach(function (e) { if (e.page && (!best[e.page] || e.q > best[e.page])) best[e.page] = e.q; }); Object.keys(best).forEach(function (k) { score[k] += best[k]; }); });
    var pg = null; pages.forEach(function (p) { if (score[p.id] > 0 && (!pg || score[p.id] > score[pg.id])) pg = p; });
    out.from = pg ? pg.id : null;
    var pgMonths = pg ? (pg.months || []).map(function (x) { return x.k; }) : [], hasMonth = !!pg && ((pg.dims || []).some(function (d) { return d.k === "month"; }) || pgMonths.length > 1);
    var ctx = "", caps = [], mq = -1, mons = null, year = null, last = null, pend = null;
    function said(r, as) { for (var j = 0; j < r.n; j++) out.words.push({ t: ws[r.i + j].t, as: as }); }
    function unknown(r) { for (var j = 0; j < r.n; j++) { var w = ws[r.i + j]; out.words.push({ t: w.t, as: "" }); if (w.t.length > 1 && out.not.indexOf(w.t) < 0) out.not.push(w.t); } }
    function byAdd(k) { if (k === "month") { if (hasMonth) out.month = true; return; } if (out.by.indexOf(k) < 0 && out.by.length < 2) out.by.push(k); }
    rs.forEach(function (r) {
      if (r.num != null) {
        var v = r.num;
        if (ctx === "target" && v > 0) { out.tg = v; said(r, "target"); }
        else if (ctx === "top" && v >= 1 && v === Math.round(v)) { out.top = v; said(r, "top"); }
        else if (ctx === "last" && v >= 1 && v === Math.round(v)) { last = v; said(r, "period"); ctx = "lastN"; return; }
        else if (v >= 1900 && v <= 2100 && v === Math.round(v)) { year = String(v); said(r, "period"); }
        else if (v >= 1 && v === Math.round(v)) { if (pend) unknown(pend); pend = r; }      // a count before its word ("les 3 derniers mois")
        else unknown(r);
        ctx = ""; return;
      }
      var cs = content(r), on = cs.filter(function (e) { return !e.page || (pg && e.page === pg.id); });
      if (!cs.length && r.hits.length) {                                 // a small word: it says how the next run is read
        var gk = ["by", "in", "last", "target", "top", "mo"].filter(function (k) { return gramIn(r, k); })[0];
        if (gk === "mo") { byAdd("month"); said(r, "by"); if (ctx === "lastN") ctx = ""; return; }
        if (ctx === "lastN" && !gk) { said(r, ""); return; }
        if (gk === "last" && pend) { last = pend.num; for (var j = 0; j < pend.n; j++) out.words.push({ t: ws[pend.i + j].t, as: "period" }); pend = null; ctx = "lastN"; said(r, "period"); return; }
        if (gk) ctx = gk; said(r, ""); return;
      }
      if (!on.length) { unknown(r); ctx = ""; return; }
      var want = ctx === "by" ? ["dim", "mem", "cap", "measure", "mon"] : ctx === "in" ? ["mem", "mon", "dim", "cap", "measure"] : ctx === "lastN" ? ["dim", "mon"] : ["cap", "measure", "dim", "mem", "mon"];
      var kind = want.filter(function (k) { return on.some(function (e) { return e.as === k; }); })[0];
      if (!kind) { unknown(r); ctx = ""; return; }
      var es = on.filter(function (e) { return e.as === kind; });
      if (kind === "cap") {
        es.sort(function (a, b) { return a.o - b.o || b.q - a.q; });
        es.forEach(function (e) { if (caps.indexOf(e.ref) < 0) caps.push(e.ref); }); said(r, "block");
      } else if (kind === "measure") {
        es.sort(function (a, b) { return b.q - a.q; });
        if (es[0].q > mq) { out.m = es[0].ref; mq = es[0].q; } said(r, "measure");
      } else if (kind === "dim") {
        es.sort(function (a, b) { return b.q - a.q; });
        if (ctx === "lastN") { said(r, "period"); if (es[0].ref !== "month") unknown(r); }
        else { byAdd(es[0].ref); said(r, "by"); }
      } else if (kind === "mem") {
        es.sort(function (a, b) { return b.q - a.q; }); var e0 = es[0];
        (out.f[e0.dim] = out.f[e0.dim] || []).indexOf(e0.ref) < 0 && out.f[e0.dim].push(e0.ref); said(r, "member");
      } else if (kind === "mon") {
        mons = (mons || []).concat(es.map(function (e) { return e.ref; })); said(r, "period");
      }
      ctx = "";
    });
    if (pend) unknown(pend);
    // the period: months named (with a year), a year, the last n months; on the page's own months
    if (pg && pgMonths.length) {
      var keys = null;
      if (mons) keys = pgMonths.filter(function (k) { return mons.indexOf(k) >= 0 && (!year || k.slice(0, 4) === year); });
      else if (year) keys = pgMonths.filter(function (k) { return k.slice(0, 4) === year; });
      if (keys && keys.length) out.per = { kind: mons ? "months" : "year", keys: keys, y: year || undefined };
      if (last) { var all = keys && keys.length ? keys : pgMonths; out.per = { kind: "last", keys: all.slice(-last), n: last }; }
    }
    if (!out.per && (mons || year || last)) out.words.forEach(function (w) { if (w.as === "period" && w.t.length > 1 && out.not.indexOf(w.t) < 0) out.not.push(w.t); });
    // the block: the first named, the others its alternatives; none named but a measure read: the register's suggestion rules
    if (caps.length) out.block = { id: caps[0], alts: caps.slice(1), how: "named" };
    else if (out.m && P.register && P.register.suggest) {
      var only = Array.isArray(o.only) ? o.only : null, shape = { measures: 1, month: out.month ? 1 : 0, grouping: out.by.length ? 1 : 0, target: out.tg ? 1 : 0 };
      var sg = P.register.suggest(shape, { reg: reg, lang: langOf(o) }).filter(function (x) { return KINDS.indexOf(x.id.split(":")[0]) >= 0 && (!only || only.indexOf(x.id) >= 0); });
      if (sg.length) out.block = { id: sg[0].id, alts: sg.slice(1, 4).map(function (x) { return x.id; }), how: "suggested" };
    }
    out.ok = !!out.block;
    return out;
  }

  // ---- the known words that continue what is being typed (the last one to three words), the blocks first while none is named
  function hints(text, o) {
    o = o || {}; text = String(text || ""); var ws = words(text), l = langOf(o); if (!ws.length || /\s$/.test(text)) return [];
    var V = vocab(o).filter(function (e) { return e.as !== "gram" && e.show && (!e.l || e.l === l || e.as !== "cap"); }), out = [], seen = {};
    var named = read(text.slice(0, ws[ws.length - 1].at), o).block;
    var lw = ws[ws.length - 1].s; if (V.some(function (e) { return e.toks.length === 1 && e.toks[0] === lw && fold(e.show) === fold(ws[ws.length - 1].t); })) return [];      // a word already whole: nothing to continue
    for (var k = Math.min(3, ws.length); k >= 1 && !out.length; k--) {
      var at = ws[ws.length - k].at, pre = fold(text.slice(at)).replace(/\s+/g, " ");
      var hit = V.filter(function (e) { var f = fold(e.show); return f.indexOf(pre) === 0 && f !== pre; });
      hit.sort(function (a, b) { var ra = RANK[a.as] + (a.as === "cap" && named ? 9 : 0), rb = RANK[b.as] + (b.as === "cap" && named ? 9 : 0); return ra - rb || (a.part || 0) - (b.part || 0) || (a.o || 0) - (b.o || 0) || (a.pi || 0) - (b.pi || 0); });
      hit.forEach(function (e) { var t = e.show, f = fold(t); if (seen[f] || out.length >= 6) return; seen[f] = 1; out.push({ t: e.as === "cap" ? t.charAt(0).toLowerCase() + t.slice(1) : t, as: e.as, at: at }); });
    }
    return out;
  }

  // ---- a shape found by describing it (plan step SH2; the owner's observation 172, idea 12 "Find a shape by describing it": "It reads
  // by rules, so words it does not know are named, never guessed. Three languages."). The same words and stems as a phrase; a shape's
  // names in three languages are handed in by the place that asks (`o.shapes`), the small words are the register's: `skip`, `by`, `of`
  // and `in` passed over, `shape` (words a description of a shape passes over: pointing, facing, shape…), `num` (one, two … twelve: a
  // word's place in the list is its figure) and `alias` ("circle: oval": a word read as another shape's word).
  //   shape(text, o) -> { text, key, alts: [keys], keys: [keys], not: [words], said: [words], ok, av? }
  //     o: { reg, shapes: [{ key, n: { en, fr?, es? }, dials?: [{ a, lo, hi, q?, fig?, w: [word | [word, value]] }] }] (the gallery's order) }
  //     A shape with dials (plan step SH6) also holds its dials' words: a figure beside a dial's word, or by itself the dial that counts (`fig`), sets that dial ("nine points"), a
  //     word that says a value sets it ("rounded"), a dial not said stands plain (`q`); the answer's `av` is the adjust values read
  //     A shape is chosen by how many of the phrase's words its names hold (in any of the three languages), then by how much of one of
  //     its names the phrase covers, then by the gallery's order; `keys`: every shape as good as that many words, best first (the cards
  //     the window keeps); `alts`: the others among them. A word the chosen shape's names do not hold is not understood (so "rounded" on
  //     a right arrow is said, never guessed: a dial a shape does not have is never read into it). The last word, still being typed,
  //     may be the start of a name's word.
  function shapeWords(reg) {
    var ph = isObj(reg.phrase) ? reg.phrase : {}, skip = {}, num = {}, alias = {};
    LANGS.forEach(function (l) {
      var g = ph[l] || {};
      ["skip", "shape", "by", "of", "in"].forEach(function (k) { (g[k] || []).forEach(function (x) { var s = stems(x); if (s.length === 1) skip[s[0]] = 1; }); });
      (g.num || []).forEach(function (x, i) { var s = stems(x); if (s.length === 1 && !num[s[0]]) num[s[0]] = String(i + 1); });
      (g.alias || []).forEach(function (x) { var p = String(x).split(":"); if (p.length !== 2) return; var a = stems(p[0]), b = stems(p[1]); if (a.length === 1 && b.length && !alias[a[0]]) alias[a[0]] = b; });
    });
    return { skip: skip, num: num, alias: alias };
  }
  // the words of a name or a phrase as the shape reader compares them: small words passed over, a number word its figure
  function shapeToks(text, W) {
    var out = [];
    words(text).forEach(function (w) {
      var s = w.s; if (W.skip[s]) return;
      if (/^[0-9]/.test(s)) s = String(Math.round(+s.replace(",", "."))); else if (W.num[s]) s = W.num[s];
      out.push({ t: w.t, s: s, at: w.at, end: w.end });
    });
    return out;
  }
  function shape(text, o) {
    o = o || {}; text = String(text == null ? "" : text).slice(0, 160);
    var W = shapeWords(reg0(o)), out = { text: text, key: null, alts: [], keys: [], not: [], said: [], ok: false };
    var list = (Array.isArray(o.shapes) ? o.shapes : []).filter(function (x) { return isObj(x) && typeof x.key === "string" && x.key; });
    var toks = shapeToks(text, W); if (!toks.length) return out;
    var lastAt = toks[toks.length - 1].at, typing = !/\s$/.test(text);
    // each shape's words: one list a language, and all of them together
    var S = list.map(function (x, i) {
      var names = LANGS.map(function (l) { return nameIn(x.n, l); }).filter(Boolean), sets = names.map(function (n) { return shapeToks(n, W).map(function (t) { return t.s; }); }), all = {};
      sets.forEach(function (s) { s.forEach(function (w) { all[w] = 1; }); });
      // a shape with dials (plan step SH6): each dial's words (a word may say a value: "rounded"), the figures it takes
      var dials = (Array.isArray(x.dials) ? x.dials : []).filter(isObj).map(function (d) {
        var ws = {}; (Array.isArray(d.w) ? d.w : []).forEach(function (w) { var st = Array.isArray(w) ? stems(w[0]) : stems(w); if (st.length === 1 && !W.skip[st[0]]) ws[st[0]] = Array.isArray(w) && typeof w[1] === "number" ? w[1] : null; });
        return { a: String(d.a || ""), lo: +d.lo, hi: +d.hi, q: typeof d.q === "number" ? d.q : null, ws: ws, fig: !!d.fig };
      }).filter(function (d) { return d.a; });
      return { key: x.key, i: i, sets: sets, all: all, dials: dials.length ? dials : null };
    });
    // a dial's word, and a figure beside one that the dial takes ("nine points", "with 11 sides")
    function dialOf(sh, t) { if (!sh.dials) return null; for (var i = 0; i < sh.dials.length; i++) if (Object.prototype.hasOwnProperty.call(sh.dials[i].ws, t.s)) return sh.dials[i]; return null; }
    function figOf(sh, t) {
      if (!sh.dials || !/^[0-9]+$/.test(t.s)) return null; var i = toks.indexOf(t), v = +t.s, near = [toks[i + 1], toks[i - 1]];
      for (var j = 0; j < near.length; j++) { var d = near[j] ? dialOf(sh, near[j]) : null; if (d && d.ws[near[j].s] == null && v >= d.lo && v <= d.hi) return { d: d, v: v }; }
      // a figure by itself is the shape's counting dial's ("nine points": a description passes "points" and "sides" over)
      for (var c = 0; c < sh.dials.length; c++) if (sh.dials[c].fig && v >= sh.dials[c].lo && v <= sh.dials[c].hi) return { d: sh.dials[c], v: v };
      return null;
    }
    // a word of the phrase holds for a shape: one of its names says it, or the word it stands for (an alias), or, the last word still
    // being typed, the start of one of its words
    function holds(sh, t, last) {
      if (sh.all[t.s]) return true;
      if (dialOf(sh, t) || figOf(sh, t)) return true;
      var a = W.alias[t.s]; if (a && a.every(function (w) { return sh.all[w]; })) return true;
      if (last && typing) { var f = fold(t.t); return Object.keys(sh.all).some(function (w) { return w.indexOf(f) === 0 || w.indexOf(t.s) === 0; }); }
      return false;
    }
    // the last word is still being typed only while it is no whole word of any shape and starts one: then it is never "not understood"
    var lt = toks[toks.length - 1], lf = fold(lt.t);
    if (typing) typing = !S.some(function (sh) { return sh.all[lt.s] || (W.alias[lt.s] && W.alias[lt.s].every(function (w) { return sh.all[w]; })); }) && lt.s.length >= 2 && S.some(function (sh) { return Object.keys(sh.all).some(function (w) { return w.indexOf(lf) === 0 || w.indexOf(lt.s) === 0; }); });
    var rank = S.map(function (sh) {
      var hit = toks.filter(function (t) { return holds(sh, t, t.at === lastAt); }), said = hit.map(function (t) { var a = W.alias[t.s]; return a && !sh.all[t.s] ? a : [t.s]; }).reduce(function (m, a) { return m.concat(a); }, []);
      var cover = sh.sets.reduce(function (m, s) { if (!s.length) return m; var n = s.filter(function (w) { return said.indexOf(w) >= 0; }).length; return Math.max(m, n / s.length); }, 0);
      return { sh: sh, n: hit.length, cover: cover, hit: hit };
    }).filter(function (r) { return r.n > 0; });
    if (!rank.length) { out.not = toks.filter(function (t) { return !(typing && t.at === lastAt); }).map(function (t) { return t.t; }); return out; }
    rank.sort(function (a, b) { return b.n - a.n || b.cover - a.cover || a.sh.i - b.sh.i; });
    var best = rank[0], top = rank.filter(function (r) { return r.n === best.n; });
    out.key = best.sh.key; out.keys = top.map(function (r) { return r.sh.key; }); out.alts = out.keys.slice(1, 6); out.ok = true;
    out.said = best.hit.map(function (t) { return t.t; });
    // the dials the words set: a figure beside a dial's word, a word that says a value; a dial not said stands plain (its `q`)
    if (best.sh.dials) {
      var av = {}, anyD = false;
      best.hit.forEach(function (t) { var f = figOf(best.sh, t); if (f) { av[f.d.a] = f.v; anyD = true; return; } var d = dialOf(best.sh, t); if (d && d.ws[t.s] != null && av[d.a] === undefined) { av[d.a] = d.ws[t.s]; anyD = true; } });
      if (anyD) { best.sh.dials.forEach(function (d) { if (av[d.a] === undefined && d.q != null) av[d.a] = d.q; }); out.av = av; }
    }
    out.not = toks.filter(function (t) { return best.hit.indexOf(t) < 0 && !(typing && t.at === lastAt); }).map(function (t) { return t.t; });
    return out;
  }

  P.phrase = { read: read, hints: hints, vocab: vocab, stem: stem, words: words, shape: shape };
})();
