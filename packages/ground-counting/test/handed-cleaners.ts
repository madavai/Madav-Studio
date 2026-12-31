// The cleaners the rules of filters, names matched and business rules are handed: they stand in the old files still, and are kept here as they are, so that the old answers can be asked for.
// When they have a part of their own, they are brought in from there and this file goes.
type Loose = Record<string, any>;

export function filterCleaners(ends: (t: any) => [number, number] | null) {
  const OF: Loose = { month: 1, quarter: 3, year: 12 }, DAYS: Loose = { day: 1, week: 7 }, MON = /^\d{4}-(0[1-9]|1[0-2])$/, KEY = /^[\w~-]{1,40}$/;
  function obj(v: any) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function list(v: any) { var seen: Loose = {}; return (Array.isArray(v) ? v : []).filter(function (x: any) { return x != null && typeof x !== "object"; }).map(String).filter(function (x: any) { if (seen["$" + x]) return false; return (seen["$" + x] = 1); }); }
  function whole(v: any, lo: any, hi: any) { v = typeof v === "number" ? Math.round(v) : NaN; return v >= lo ? Math.min(v, hi) : 0; }
  function word(v: any) { return typeof v === "string" ? v.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) : ""; }
  function fig(v: any) { return typeof v === "number" && isFinite(v); }
  function clean(v: any) {
    if (Array.isArray(v)) { v = list(v); return v.length ? v : null; }
    if (!obj(v)) return null;
    var out: any = {}, l = list(v.in);
    if (OF[v.of] && whole(v.last, 1, 60)) {
      out = { last: whole(v.last, 1, 60), of: v.of }; if (whole(v.back, 1, 60)) out.back = whole(v.back, 1, 60);
      l = l.filter(function (m: any) { return MON.test(m); }); if (l.length) out.in = l; return out;
    }
    if (DAYS[v.of] && whole(v.last, 1, 400)) { out = { last: whole(v.last, 1, 400), of: v.of }; if (whole(v.back, 1, 400)) out.back = whole(v.back, 1, 400); return monthsIn(out, l); }
    if (ends(v.from) || ends(v.to)) { var a = ends(v.from), z = ends(v.to); if (a && z && a[0] > z[0]) { out.from = v.to; out.to = v.from; } else { if (a) out.from = v.from; if (z) out.to = v.to; } return monthsIn(out, l); }
    if (v.over) return { over: 1 };
    if (whole(v.most, 1, 1000)) return { most: whole(v.most, 1, 1000) };
    if (fig(v.min) || fig(v.max)) { if (fig(v.min)) out.min = v.min; if (fig(v.max)) out.max = v.max; if (out.min > out.max) out = { min: v.max, max: v.min }; return out; }
    if (l.length) out.in = l; if (l.length && v.not) out.not = 1;
    ["begin", "end", "hold", "lack"].forEach(function (k: any) { var w = word(v[k]); if (w) out[k] = w; });
    if (whole(v.top, 1, 100)) { out.top = whole(v.top, 1, 100); if (typeof v.by === "string" && KEY.test(v.by)) out.by = v.by; }
    var ks = Object.keys(out); return !ks.length ? null : ks.length === 1 && out.in ? out.in : out;
  }
  function monthsIn(o: any, l: any) { l = l.filter(function (m: any) { return MON.test(m); }); if (l.length) o.in = l; return o; }
  function rule(v: any) { return obj(v); }
  function figure(v: any) { return obj(v) && (v.min !== undefined || v.max !== undefined || !!v.most || !!v.over); }
  return { clean, rule, figure };
}
export function masterCleaners(empty: (name: string) => boolean) {
  const LONG = 200;
  function arr(v: any) { return Array.isArray(v) ? v : []; }
  function name(v: any): string { return typeof v === "string" ? v : typeof v === "number" && isFinite(v) ? String(v) : v && typeof v === "object" && !Array.isArray(v) ? name(v.name) : ""; }
  function text(v: any, n?: number) { return name(v).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || LONG); }      // what a person types, and a key
  function said(v: any) { var s = name(v); return s && !nothing(s) ? s : ""; }      // a name as its source writes it: never cut, never tidied, or it would no longer be found
  function nothing(s: any) { return empty(s); }
  function clean(k: any) {
    k = k && typeof k === "object" && !Array.isArray(k) ? k : {};
    var out: any = { of: text(k.of, 80), list: text(k.list, 80), col: text(k.col, 80), took: [], left: [], add: [] }, at = new Map(), seen: any = new Set();
    arr(k.took).forEach(function (p: any) {
      var a = Array.isArray(p) ? said(p[0]) : "", b = Array.isArray(p) ? said(p[1]) : ""; if (!a || !b || a === b) return;
      if (at.has(a)) out.took[at.get(a)] = [a, b]; else { at.set(a, out.took.length); out.took.push([a, b]); }
    });
    arr(k.left).forEach(function (v: any) { v = said(v); if (v && !at.has(v) && !seen.has(v)) { seen.add(v); out.left.push(v); } });
    seen = new Set(); arr(k.add).forEach(function (v: any) { v = said(v); if (v && !seen.has(v)) { seen.add(v); out.add.push(v); } });
    return out;
  }
  function take(k: any, a: any, b: any) {
    k = clean(k); a = said(a); b = said(b); if (!a) return k;
    k.took = k.took.filter(function (p: any) { return p[0] !== a; }); if (b) k.took.push([a, b]);
    return clean(k);
  }
  function accept(k: any, rows: any) {
    k = clean(k); arr(rows).forEach(function (r: any) { if (r && typeof r === "object" && !Array.isArray(r)) k.took.push([r.name, r.to]); });
    return clean(k);
  }
  function leave(k: any, a: any, on: any) {
    k = clean(k); a = said(a); if (!a) return k;
    k.left = k.left.filter(function (v: any) { return v !== a; }); if (on !== false) { k.took = k.took.filter(function (p: any) { return p[0] !== a; }); k.left.push(a); }
    return clean(k);
  }
  function add(k: any, a: any) { k = clean(k); a = text(a); if (a && !nothing(a)) { k.add.push(a); k.left = k.left.filter(function (v: any) { return v !== a; }); k.took = k.took.filter(function (p: any) { return p[0] !== a; }); } return clean(k); }
  function entries(v: any) {      // names in their order, each once, those that say nothing left out
    var out: any = [], seen: any = new Set();
    arr(v).forEach(function (t: any, i: any) { var nm = name(t); if (!nm || nothing(nm) || seen.has(nm)) return; seen.add(nm); out.push({ name: nm, n: t && typeof t.n === "number" ? t.n : 1, ix: t && typeof t.ix === "number" ? t.ix : i }); });
    return out;
  }
  function listed(list: any, k: any) { k = clean(k); var out: any = entries(list).map(function (t: any) { return t.name; }), seen: any = new Set(out); k.add.forEach(function (v: any) { if (!seen.has(v)) { seen.add(v); out.push(v); } }); return out; }
  return { clean, take, accept, leave, add, entries, listed, nothing };
}
export function judgeCleaners(P: { sources: any }, J: { OPS: any[]; DOS: string[]; KEY: RegExp; MOST: any; span: (v: any, open?: boolean) => [number, number] | null }) {
  const OPS = J.OPS, DOS = J.DOS, KEY = J.KEY, MOST = J.MOST, BY: Loose = {}, span = J.span; OPS.forEach((o) => { BY[o[0]] = o; });
  function has(o: any, k: any) { return Object.prototype.hasOwnProperty.call(o, k); }
  function list(v: any) { return Array.isArray(v) ? v : []; }
  function isObj(v: any) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function fin(v: any) { return typeof v === "number" && v === v && v !== Infinity && v !== -Infinity; }
  function low(v: any) { return String(v == null ? "" : v).toLowerCase().replace(/\s+/g, " ").trim(); }      // as a link compares two sources' values (`linked`, views/sheet.js)
  function tidy(v: any) { return P.sources.tidy(v); }
  function header(v: any) { return P.sources.header(v); }
  function said(v: any) { return String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim(); }
  function val(v: any, whole?: any) { return fin(v) ? v : whole ? said(v) : said(v).slice(0, MOST.text); }
  function named(v: any) { var t: any = said(v); return t.length > MOST.label ? t : tidy(v); }      // a column's name as it is kept; one too long stays whole, to be refused
  function texts(v: any, most?: any, whole?: any) { var seen: Loose = {}, out: any = []; list(v).forEach(function (x: any) { x = whole ? said(x) : said(x).slice(0, MOST.text); var k = "k" + low(x); if (!x || seen[k] || out.length >= (most || MOST.list)) return; seen[k] = 1; out.push(x); }); return out; }
  function cond(c: any, loose?: any) {
    if (!isObj(c) || !has(BY, String(c.op)) || !KEY.test(String(c.col == null ? "" : c.col))) return null;
    var op = String(c.op), takes = BY[op][2], out: any = { col: String(c.col), op: op }, a: any, b: any, sa: any, sb: any;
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
  function tree(w: any, loose?: any) {
    var n = 0;
    function grp(g: any, deep: any) {
      var join = isObj(g) && g.join === "or" ? "or" : "and", of: any = [];
      list(isObj(g) ? g.of : null).forEach(function (x: any) {
        if (isObj(x) && Array.isArray(x.of)) {
          var inner = grp(x, deep + 1); if (!inner.of.length) return;
          if (inner.join === join || (inner.of.length === 1 && !loose)) inner.of.forEach(function (y: any) { of.push(y); }); else if (loose || deep < 1) of.push(inner);
        } else if (loose || n < MOST.conds) { var c = cond(x, loose); if (c) { of.push(c); n++; } }
      });
      return { join: join, of: of };
    }
    if (isObj(w) && !Array.isArray(w.of) && w.op) w = { join: "and", of: [w] };
    var t: any = grp(w, 0); if (t.of.length === 1 && t.of[0].of && !loose) t = t.of[0];
    return t;
  }
  function flat(t: any, out?: any): any[] { out = out || []; list(t && t.of).forEach(function (x: any) { if (x.of) flat(x, out); else out.push(x); }); return out; }
  function levels(t: any): number { return t && t.of ? 1 + Math.max.apply(null, [0].concat(t.of.map(levels))) : 0; }
  function rule(r: any, by: any) {
    if (!isObj(r) || !/^u\d{1,6}$/.test(String(r.id))) return null;
    var when = tree(r.when), then: any = [], seen: Loose = {};
    list(r.then).forEach(function (x: any) {
      if (!isObj(x) || DOS.indexOf(x.do) < 0 || then.length >= MOST.then) return; var to = String(x.to == null ? "" : x.to); if (!has(by, to) || by[to].by !== x.do || seen[to]) return;
      var out: any = { do: x.do, to: to }; if (x.do !== "mark") { out.v = x.do === "set" ? val(x.v) : said(x.v).slice(0, MOST.text); if (out.v === "") return; }
      seen[to] = 1; then.push(out);
    });
    if (!when.of.length || !then.length) return null;
    var out: any = { id: String(r.id), name: said(r.name).slice(0, MOST.name), when: when, then: then }; if (r.off) out.off = 1;
    return out;
  }
  function clean(set: any) {
    var s = isObj(set) ? set : {}, cols: any[] = [], by: Loose = {}, heads: any = Object.create(null), grp = false, seen: Loose = {}, out: any = [], used: Loose = {}, n = fin(s.n) && s.n > 0 ? Math.floor(s.n) : 0;
    list(s.cols).forEach(function (c: any) {
      if (!isObj(c) || !/^r\d{1,6}$/.test(String(c.key)) || DOS.indexOf(c.by) < 0 || has(by, c.key)) return;
      var label = tidy(c.label), h = header(label); if (!h || heads[h] || (c.by === "group" && grp)) return;
      if (c.by === "group") grp = true; heads[h] = 1; by[c.key] = { key: String(c.key), label: label, by: c.by }; cols.push(by[c.key]);
    });
    list(s.list).forEach(function (r: any) { r = rule(r, by); if (!r || seen[r.id] || out.length >= MOST.rules) return; seen[r.id] = 1; out.push(r); r.then.forEach(function (x: any) { used[x.to] = 1; }); n = Math.max(n, +r.id.slice(1)); });
    cols = cols.filter(function (c: any) { return used[c.key]; }); cols.forEach(function (c: any) { n = Math.max(n, +c.key.slice(1)); });
    return { n: n, cols: cols, list: out };
  }
  function loose(d: any, set?: any) {
    d = isObj(d) ? d : {}; var by: Loose = {}, then: any = []; list(isObj(set) ? set.cols : null).forEach(function (c: any) { if (isObj(c)) by[c.key] = c; });
    list(d.then).forEach(function (x: any) {
      if (!isObj(x) || DOS.indexOf(x.do) < 0) return; var c = x.to != null && has(by, String(x.to)) ? by[String(x.to)] : null;
      if (x.do === "mark") then.push({ do: "mark", as: named(c ? c.label : x.as) });
      else if (x.do === "set") then.push({ do: "set", col: named(c ? c.label : x.col), v: val(x.v, true) });
      else then.push({ do: "group", v: said(x.v) });
    });
    var out: any = { id: /^u\d{1,6}$/.test(String(d.id)) ? String(d.id) : "", name: said(d.name), when: tree(d.when, true), then: then }; if (d.off) out.off = 1;
    return out;
  }
  return { clean, loose, cond, tree, flat, levels, val, named, texts };
}
