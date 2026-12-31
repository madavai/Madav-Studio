// What is kept of a comparison of a data source before and after a newer file, cleaned (PORTAL.newer; for the cleaners). The comparing itself has moved: `packages/ground-counting/src/newer.ts`. Pure: values in, values
// out; no page, no element, no store, no clock, no model. RULES BUILT, SCREEN TO COME: not yet read by the page (no line of templates/shell.html). Checked by tools/check-newer.mjs (tests/test_newer.py)
//
//   keep(difference)    -> what a record may keep of it: the counts and the examples, never a list of rows;   clean(value) -> the same cleaned (the one rule of what is kept), or null
//     for what is no such value: a value kept before, or by a later form, reads calmly as nothing
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {}), MADE = P.cutNewerSentencesThreeLanguages;
  // how two tables are compared, and the words of it, stand in newer-sentences-three-languages.js (steps 41 and 33), reached through the bridge
  var R = MADE.newerRules({ 
    versions: function () { var V = P.versions; return { match: V.match, rowKey: V.rowKey, changed: V.changed }; }, sources: function () { var S = P.sources; return { cells: S.cells, labelled: S.labelled }; },
    profile: function () { var F = P.profile; return { one: F.one, id: F.id, alike: F.alike, more: F.more, rows: F.rows }; }, twice: function () { return P.ledger && P.ledger.twice; }
  });
  var KINDS = R.KINDS, WORDS = MADE.NEWER_WORDS, EX = 3, MOST = 80, SAYS = 4;
  function list(v) { return Array.isArray(v) ? v : []; }
  function tidy(t) { return t == null ? "" : String(t).replace(/\s+/g, " ").trim(); }

  // ---- what is kept
  function text(v, n) { return typeof v === "string" || typeof v === "number" ? tidy(v).slice(0, n).trim() : ""; }
  function int(v) { return typeof v === "number" && isFinite(v) && v > 0 ? Math.floor(v) : 0; }
  function num(v) { return typeof v === "number" && isFinite(v) ? v : null; }
  function example(kind, f, e) {
    if (!e || typeof e !== "object") return null; var o = {}, s;
    if (kind === "cols-in" || kind === "cols-out") { o.key = text(e.key, 40); o.label = text(e.label, 60); return o.key ? o : null; }
    if (kind === "cols-renamed") { o.key = text(e.key, 40); o.was = text(e.was, 60); o.now = text(e.now, 60); return o.key ? o : null; }
    if (kind === "values" || kind === "alike" || (kind === "twice" && f.key)) { o.name = text(e.name, 120); if (kind === "alike") o.like = text(e.like, 120); o.n = int(e.n); return o.name && o.n ? o : null; }
    o.row = int(e.row); if (kind === "far") { o.v = num(e.v); if (o.v === null) return null; }
    s = list(e.says).map(function (t) { return text(t, 60); }).filter(Boolean).slice(0, SAYS); o.says = s; return o;
  }
  function clean(v) {
    if (!v || typeof v !== "object" || Array.isArray(v) || v.v !== 1 || !Array.isArray(v.finds)) return null;
    var r = v.rows && typeof v.rows === "object" ? v.rows : {}, out = { v: 1, rows: { was: int(r.was), now: int(r.now), in: int(r.in), out: int(r.out), changed: int(r.changed) }, by: text(v.by, 40), finds: [] };
    if (v.first === true) out.first = true;
    v.finds.forEach(function (f) {
      if (!f || typeof f !== "object" || KINDS.indexOf(f.kind) < 0 || !int(f.n) || out.finds.length >= MOST) return;
      var o = { kind: f.kind, n: int(f.n) }, col = f.kind === "values" || f.kind === "far" || f.kind === "alike" || f.kind === "total" || (f.kind === "twice" && text(f.key, 40));
      if (col) { o.key = text(f.key, 40); o.label = text(f.label, 60); if (!o.key) return; }
      if (f.kind === "values" || f.kind === "alike" || (f.kind === "twice" && col)) o.of = int(f.of);
      if (f.kind === "values" && f.month === 1) o.month = 1;
      if (f.kind === "twice" && !col) o.was = int(f.was);
      if (f.kind === "far") { o.low = num(f.low); o.high = num(f.high); if (o.low === null || o.high === null) return; }
      if (f.kind === "total") { o.was = num(f.was); o.now = num(f.now); o.had = int(f.had); o.has = int(f.has); if (o.was === null || o.now === null) return; }
      if (typeof f.check === "string" && /^(list|between|unique):/.test(f.check) && f.check.slice(f.check.indexOf(":") + 1) === o.key) o.check = f.check;
      o.examples = list(f.examples).slice(0, EX).map(function (e) { return example(f.kind, o, e); }).filter(Boolean);
      out.finds.push(o);
    });
    out.finds.sort(function (a, b) { return KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind); });
    return out;
  }
  function keep(d) { return clean(d); }

  P.newer = { KINDS: KINDS, ACTS: R.ACTS, WORDS: WORDS, MOVED: R.MOVED, compare: R.compare, acts: R.acts, say: MADE.newerSay, line: MADE.newerLine, keep: keep, clean: clean };
  if (P.shell && P.shell.lang && P.shell.lang.more) P.shell.lang.more(WORDS);
})();
