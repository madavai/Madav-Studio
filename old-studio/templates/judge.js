// What is kept of business rules, cleaned (PORTAL.judge; for the cleaners). How a rule is asked, run, said and read has moved: `packages/ground-counting/src/judge.ts`, which says too how a rule is kept. Values in, values
// out: no page, no element, no clock, no store, no model. RULES BUILT, SCREEN TO COME: no page reads this file yet (no line of shell.html). Checked by tools/check-judge.mjs (tests/test_judge.py)
//   clean(set) -> the set as it is kept
/*app<*/
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  // how a rule is asked of a table, run, said and read back, and the words of it, stand in judge-rule-sentence-read.js (steps 41 and 33), reached through the bridge
  var SAID = P.cutJudgeRuleSentenceRead, J = SAID.judgeRules({
    words: SAID,
    sources: function () { var S = P.sources; return S ? { tidy: S.tidy, header: S.header, heads: S.heads, dayAt: S.dayAt, linkable: S.linkable } : null; }, empty: function () { return P.profile && P.profile.empty; }, phrase: function () { return { words: P.phrase.words }; },
    clean: clean, loose: loose, cond: cond, tree: tree, flat: flat, levels: levels, val: val, named: named, texts: texts
  });
  var OPS = J.OPS, DOS = J.DOS, KEY = J.KEY, MOST = J.MOST, BY = {}, span = J.span; OPS.forEach(function (o) { BY[o[0]] = o; });
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function list(v) { return Array.isArray(v) ? v : []; }
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function fin(v) { return typeof v === "number" && v === v && v !== Infinity && v !== -Infinity; }
  function low(v) { return String(v == null ? "" : v).toLowerCase().replace(/\s+/g, " ").trim(); }
  function said(v) { return String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim(); }
  function tidy(v) { return P.sources.tidy(v); }
  function header(v) { return P.sources.header(v); }

  // ---- what is kept: values, cleaned by one rule (`loose`: a draft, where a value may still be missing)
  // `whole`: a draft, which is never cut: what passes a limit stays in it as it was made, and `why` says so
  function val(v, whole) { return fin(v) ? v : whole ? said(v) : said(v).slice(0, MOST.text); }
  function named(v) { var t = said(v); return t.length > MOST.label ? t : tidy(v); }      // a column's name as it is kept; one too long stays whole, to be refused
  function texts(v, most, whole) { var seen = {}, out = []; list(v).forEach(function (x) { x = whole ? said(x) : said(x).slice(0, MOST.text); var k = "k" + low(x); if (!x || seen[k] || out.length >= (most || MOST.list)) return; seen[k] = 1; out.push(x); }); return out; }
  function cond(c, loose) {
    if (!isObj(c) || !has(BY, String(c.op)) || !KEY.test(String(c.col == null ? "" : c.col))) return null;
    var op = String(c.op), takes = BY[op][2], out = { col: String(c.col), op: op }, a, b, sa, sb;
    if (c.src != null && c.src !== "") { if (!KEY.test(String(c.src))) return null; out.src = String(c.src); }
    var to = out.src && c.to != null && KEY.test(String(c.to)) ? String(c.to) : "";
    if (takes === "src") { if (to) out.to = to; return out.src || loose ? out : null; }
    if (out.src && c.by != null && KEY.test(String(c.by))) out.by = String(c.by);
    if (to) out.to = to;
    if (takes === 1) {
      a = val(c.v, loose); if (/^(over|under|least|most)$/.test(op) && !fin(a)) a = ""; if (/^(before|after)$/.test(op) && !span(a)) a = "";
      if (a === "" && !loose) return null; out.v = a;
    } else if (takes === 2) {
      a = val(c.v, loose); b = val(c.v2, loose); sa = span(a); sb = span(b);
      if (fin(a) && fin(b)) { out.v = Math.min(a, b); out.v2 = Math.max(a, b); }
      else if (sa && sb) { out.v = sa[0] <= sb[0] ? a : b; out.v2 = sa[0] <= sb[0] ? b : a; }
      else if (!loose) return null;
      else { out.v = fin(a) || sa ? a : ""; out.v2 = fin(b) || sb ? b : ""; }
    } else if (takes === "list") { out.list = loose ? texts(c.list, 1e9, true) : texts(c.list); if (!out.list.length && !loose) return null; }
    return out;
  }
  function tree(w, loose) {
    var n = 0;
    function grp(g, deep) {
      var join = isObj(g) && g.join === "or" ? "or" : "and", of = [];
      list(isObj(g) ? g.of : null).forEach(function (x) {
        if (isObj(x) && Array.isArray(x.of)) {
          var inner = grp(x, deep + 1); if (!inner.of.length) return;
          if (inner.join === join || (inner.of.length === 1 && !loose)) inner.of.forEach(function (y) { of.push(y); }); else if (loose || deep < 1) of.push(inner);
        } else if (loose || n < MOST.conds) { var c = cond(x, loose); if (c) { of.push(c); n++; } }
      });
      return { join: join, of: of };
    }
    if (isObj(w) && !Array.isArray(w.of) && w.op) w = { join: "and", of: [w] };
    var t = grp(w, 0); if (t.of.length === 1 && t.of[0].of && !loose) t = t.of[0];
    return t;
  }
  function flat(t, out) { out = out || []; list(t && t.of).forEach(function (x) { if (x.of) flat(x, out); else out.push(x); }); return out; }
  function levels(t) { return t && t.of ? 1 + Math.max.apply(null, [0].concat(t.of.map(levels))) : 0; }
  function rule(r, by) {
    if (!isObj(r) || !/^u\d{1,6}$/.test(String(r.id))) return null;
    var when = tree(r.when), then = [], seen = {};
    list(r.then).forEach(function (x) {
      if (!isObj(x) || DOS.indexOf(x.do) < 0 || then.length >= MOST.then) return; var to = String(x.to == null ? "" : x.to); if (!has(by, to) || by[to].by !== x.do || seen[to]) return;
      var out = { do: x.do, to: to }; if (x.do !== "mark") { out.v = x.do === "set" ? val(x.v) : said(x.v).slice(0, MOST.text); if (out.v === "") return; }
      seen[to] = 1; then.push(out);
    });
    if (!when.of.length || !then.length) return null;
    var out = { id: String(r.id), name: said(r.name).slice(0, MOST.name), when: when, then: then }; if (r.off) out.off = 1;
    return out;
  }
  function clean(set) {
    var s = isObj(set) ? set : {}, cols = [], by = {}, heads = Object.create(null), grp = false, seen = {}, out = [], used = {}, n = fin(s.n) && s.n > 0 ? Math.floor(s.n) : 0;
    list(s.cols).forEach(function (c) {
      if (!isObj(c) || !/^r\d{1,6}$/.test(String(c.key)) || DOS.indexOf(c.by) < 0 || has(by, c.key)) return;
      var label = tidy(c.label), h = header(label); if (!h || heads[h] || (c.by === "group" && grp)) return;
      if (c.by === "group") grp = true; heads[h] = 1; by[c.key] = { key: String(c.key), label: label, by: c.by }; cols.push(by[c.key]);
    });
    list(s.list).forEach(function (r) { r = rule(r, by); if (!r || seen[r.id] || out.length >= MOST.rules) return; seen[r.id] = 1; out.push(r); r.then.forEach(function (x) { used[x.to] = 1; }); n = Math.max(n, +r.id.slice(1)); });
    cols = cols.filter(function (c) { return used[c.key]; }); cols.forEach(function (c) { n = Math.max(n, +c.key.slice(1)); });
    return { n: n, cols: cols, list: out };
  }
  // a rule as a draft: a kept one's columns by their words (`set`), every value in its place even where it is still missing. A
  // draft is never cut: a value, a name, a list, a condition or a result past its limit stays as it was made, and `why` refuses it
  function loose(d, set) {
    d = isObj(d) ? d : {}; var by = {}, then = []; list(isObj(set) ? set.cols : null).forEach(function (c) { if (isObj(c)) by[c.key] = c; });
    list(d.then).forEach(function (x) {
      if (!isObj(x) || DOS.indexOf(x.do) < 0) return; var c = x.to != null && has(by, String(x.to)) ? by[String(x.to)] : null;
      if (x.do === "mark") then.push({ do: "mark", as: named(c ? c.label : x.as) });
      else if (x.do === "set") then.push({ do: "set", col: named(c ? c.label : x.col), v: val(x.v, true) });
      else then.push({ do: "group", v: said(x.v) });
    });
    var out = { id: /^u\d{1,6}$/.test(String(d.id)) ? String(d.id) : "", name: said(d.name), when: tree(d.when, true), then: then }; if (d.off) out.off = 1;
    return out;
  }

  P.judge = { OPS: OPS, DOS: DOS, LANGS: J.LANGS, MOST: MOST, clean: clean, heads: J.heads, blank: J.blank, more: J.more, less: J.less, why: J.why, keep: J.keep, draft: J.draft, drop: J.drop, move: J.move, turn: J.turn, rename: J.rename, run: J.run, tryOn: J.tryOn, line: J.line, say: J.say, choices: J.choices, choose: J.choose, read: J.read };
})();
/*>app*/
