// How a filter is cleaned (PORTAL.filters; for the cleaners). What it lets through has moved: `packages/ground-counting/src/filters.ts`, which says too how a filter is kept. Pure: values in, values out.
//   clean(v)          -> a plain list, a rule with only what is known, or null where nothing is filtered
//   rule(v)           -> is it a rule (not a plain list)?      figure(v) -> is it one on a figure?
PORTAL.filters = (function () {
  var OF = { month: 1, quarter: 3, year: 12 }, DAYS = { day: 1, week: 7 }, MON = /^\d{4}-(0[1-9]|1[0-2])$/, KEY = /^[\w~-]{1,40}$/;
  function obj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function list(v) { var seen = {}; return (Array.isArray(v) ? v : []).filter(function (x) { return x != null && typeof x !== "object"; }).map(String).filter(function (x) { if (seen["$" + x]) return false; return (seen["$" + x] = 1); }); }
  function whole(v, lo, hi) { v = typeof v === "number" ? Math.round(v) : NaN; return v >= lo ? Math.min(v, hi) : 0; }
  function word(v) { return typeof v === "string" ? v.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) : ""; }
  function fig(v) { return typeof v === "number" && isFinite(v); }
  function clean(v) {
    if (Array.isArray(v)) { v = list(v); return v.length ? v : null; }
    if (!obj(v)) return null;
    var out = {}, l = list(v.in);
    if (OF[v.of] && whole(v.last, 1, 60)) {
      out = { last: whole(v.last, 1, 60), of: v.of }; if (whole(v.back, 1, 60)) out.back = whole(v.back, 1, 60);
      l = l.filter(function (m) { return MON.test(m); }); if (l.length) out.in = l; return out;
    }
    if (DAYS[v.of] && whole(v.last, 1, 400)) { out = { last: whole(v.last, 1, 400), of: v.of }; if (whole(v.back, 1, 400)) out.back = whole(v.back, 1, 400); return monthsIn(out, l); }
    if (ends(v.from) || ends(v.to)) { var a = ends(v.from), z = ends(v.to); if (a && z && a[0] > z[0]) { out.from = v.to; out.to = v.from; } else { if (a) out.from = v.from; if (z) out.to = v.to; } return monthsIn(out, l); }
    if (v.over) return { over: 1 };
    if (whole(v.most, 1, 1000)) return { most: whole(v.most, 1, 1000) };
    if (fig(v.min) || fig(v.max)) { if (fig(v.min)) out.min = v.min; if (fig(v.max)) out.max = v.max; if (out.min > out.max) out = { min: v.max, max: v.min }; return out; }
    if (l.length) out.in = l; if (l.length && v.not) out.not = 1;
    ["begin", "end", "hold", "lack"].forEach(function (k) { var w = word(v[k]); if (w) out[k] = w; });
    if (whole(v.top, 1, 100)) { out.top = whole(v.top, 1, 100); if (typeof v.by === "string" && KEY.test(v.by)) out.by = v.by; }
    var ks = Object.keys(out); return !ks.length ? null : ks.length === 1 && out.in ? out.in : out;
  }
  function monthsIn(o, l) { l = l.filter(function (m) { return MON.test(m); }); if (l.length) o.in = l; return o; }
  function rule(v) { return obj(v); }
  function figure(v) { return obj(v) && (v.min !== undefined || v.max !== undefined || !!v.most || !!v.over); }
  // what a filter lets through, and its words, stand in filters-filter-said-words.js (steps 41 and 32), reached through the bridge
  var SAID = PORTAL.cutFiltersFilterSaidWords, MADE = SAID.filterRules({ words: SAID, exact: function () { var E = PORTAL.exact; return E ? { S: E.S, add: E.add } : null; }, clean: clean, rule: rule, figure: figure }), ends = MADE.ends, R = MADE.filters;      // `ends`: the first and the last day of a day or a month, by their numbers
  R.clean = clean; R.rule = rule; R.figure = figure;
  return R;
})();
