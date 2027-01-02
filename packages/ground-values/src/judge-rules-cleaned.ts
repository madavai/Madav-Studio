// Business rules as they are kept, cleaned by one rule; and a rule as a draft, where a value may still be missing. Values in, values out. How a rule is asked, run, said and read stands in
// packages/ground-counting, which says too how a rule is kept; the two ask each other.
//   clean(set) -> { n, cols, list }        the set as it is kept;  loose(draft, set) -> a rule as a draft, never cut
//   cond(c, loose), tree(when, loose)      a condition and the conditions of a rule, cleaned;  flat(tree), levels(tree): its conditions in a row, how deep it goes
//   val, named, texts                      a value, a column's name and a list of values as they are kept
import type { Loose, Raw } from '@madav-studio/ground-figures';

export interface Tree { join: "and" | "or"; of: Raw[] }
export interface KeptCol { key: string; label: string; by: string }
export interface KeptRule { id: string; name: string; when: Tree; then: Raw[]; off?: 1 }
// What is handed in, asked when a rule is cleaned and never before: who hands it over may put the last five there later.
export interface RulesAsk {
  tidy(name: Raw): string; header(name: Raw): string;                 // a column's name as it is kept, and as it is compared
  BY: Record<string, readonly [name: string, fits: string, takes: Raw]>;      // what each comparison takes, by its name
  DOS: readonly string[]; KEY: RegExp;                                // what a rule may do; a column's and a source's key
  MOST: { rules: number; conds: number; then: number; list: number; text: number; label: number; name: number };      // how many, and how long
  span(v: Raw): readonly [number, number] | null;                     // the first and the last day of a day or a month
}

export function rulesCleaner(ask: RulesAsk) {
  function has(o: object, k: PropertyKey): boolean { return Object.prototype.hasOwnProperty.call(o, k); }
  function list(v: Raw): Raw[] { return Array.isArray(v) ? v : []; }
  function isObj(v: unknown): v is Loose { return !!v && typeof v === "object" && !Array.isArray(v); }
  function fin(v: unknown): v is number { return typeof v === "number" && v === v && v !== Infinity && v !== -Infinity; }
  function low(v: Raw): string { return String(v == null ? "" : v).toLowerCase().replace(/\s+/g, " ").trim(); }
  function said(v: Raw): string { return String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim(); }

  // ---- what is kept: values, cleaned by one rule (`loose`: a draft, where a value may still be missing)
  // `whole`: a draft, which is never cut: what passes a limit stays in it as it was made, and `why` says so
  function val(v: Raw, whole?: boolean): string | number { return fin(v) ? v : whole ? said(v) : said(v).slice(0, ask.MOST.text); }
  function named(v: Raw): string { var t = said(v); return t.length > ask.MOST.label ? t : ask.tidy(v); }      // a column's name as it is kept; one too long stays whole, to be refused
  function texts(v: Raw, most?: number, whole?: boolean): string[] { var seen: Loose = {}, out: string[] = []; list(v).forEach(function (x) { x = whole ? said(x) : said(x).slice(0, ask.MOST.text); var k = "k" + low(x); if (!x || seen[k] || out.length >= (most || ask.MOST.list)) return; seen[k] = 1; out.push(x); }); return out; }
  function cond(c: Raw, loose?: boolean): Loose | null {
    if (!isObj(c) || !has(ask.BY, String(c.op)) || !ask.KEY.test(String(c.col == null ? "" : c.col))) return null;
    var op = String(c.op), takes = ask.BY[op][2], out: Loose = { col: String(c.col), op: op }, a: Raw, b: Raw, sa: Raw, sb: Raw;
    if (c.src != null && c.src !== "") { if (!ask.KEY.test(String(c.src))) return null; out.src = String(c.src); }
    var to = out.src && c.to != null && ask.KEY.test(String(c.to)) ? String(c.to) : "";
    if (takes === "src") { if (to) out.to = to; return out.src || loose ? out : null; }
    if (out.src && c.by != null && ask.KEY.test(String(c.by))) out.by = String(c.by);
    if (to) out.to = to;
    if (takes === 1) {
      a = val(c.v, loose); if (/^(over|under|least|most)$/.test(op) && !fin(a)) a = ""; if (/^(before|after)$/.test(op) && !ask.span(a)) a = "";
      if (a === "" && !loose) return null; out.v = a;
    } else if (takes === 2) {
      a = val(c.v, loose); b = val(c.v2, loose); sa = ask.span(a); sb = ask.span(b);
      if (fin(a) && fin(b)) { out.v = Math.min(a, b); out.v2 = Math.max(a, b); }
      else if (sa && sb) { out.v = sa[0] <= sb[0] ? a : b; out.v2 = sa[0] <= sb[0] ? b : a; }
      else if (!loose) return null;
      else { out.v = fin(a) || sa ? a : ""; out.v2 = fin(b) || sb ? b : ""; }
    } else if (takes === "list") { out.list = loose ? texts(c.list, 1e9, true) : texts(c.list); if (!out.list.length && !loose) return null; }
    return out;
  }
  function tree(w: Raw, loose?: boolean): Tree {
    var n = 0;
    function grp(g: Raw, deep: number): Tree {
      var join: Tree["join"] = isObj(g) && g.join === "or" ? "or" : "and", of: Raw[] = [];
      list(isObj(g) ? g.of : null).forEach(function (x) {
        if (isObj(x) && Array.isArray(x.of)) {
          var inner = grp(x, deep + 1); if (!inner.of.length) return;
          if (inner.join === join || (inner.of.length === 1 && !loose)) inner.of.forEach(function (y) { of.push(y); }); else if (loose || deep < 1) of.push(inner);
        } else if (loose || n < ask.MOST.conds) { var c = cond(x, loose); if (c) { of.push(c); n++; } }
      });
      return { join: join, of: of };
    }
    if (isObj(w) && !Array.isArray(w.of) && w.op) w = { join: "and", of: [w] };
    var t = grp(w, 0); if (t.of.length === 1 && t.of[0].of && !loose) t = t.of[0];
    return t;
  }
  function flat(t: Raw, out?: Raw[]): Raw[] { out = out || []; list(t && t.of).forEach(function (x) { if (x.of) flat(x, out); else out!.push(x); }); return out; }
  function levels(t: Raw): number { return t && t.of ? 1 + Math.max.apply(null, [0].concat(t.of.map(levels))) : 0; }
  function rule(r: Raw, by: Record<string, KeptCol>): KeptRule | null {
    if (!isObj(r) || !/^u\d{1,6}$/.test(String(r.id))) return null;
    var when = tree(r.when), then: Loose[] = [], seen: Loose = {};
    list(r.then).forEach(function (x) {
      if (!isObj(x) || ask.DOS.indexOf(x.do) < 0 || then.length >= ask.MOST.then) return; var to = String(x.to == null ? "" : x.to); if (!has(by, to) || by[to].by !== x.do || seen[to]) return;
      var out: Loose = { do: x.do, to: to }; if (x.do !== "mark") { out.v = x.do === "set" ? val(x.v) : said(x.v).slice(0, ask.MOST.text); if (out.v === "") return; }
      seen[to] = 1; then.push(out);
    });
    if (!when.of.length || !then.length) return null;
    var out: KeptRule = { id: String(r.id), name: said(r.name).slice(0, ask.MOST.name), when: when, then: then }; if (r.off) out.off = 1;
    return out;
  }
  function clean(set: Raw): { n: number; cols: KeptCol[]; list: KeptRule[] } {
    var s = isObj(set) ? set : {}, cols: KeptCol[] = [], by: Record<string, KeptCol> = {}, heads = Object.create(null), grp = false, seen: Loose = {}, out: KeptRule[] = [], used: Loose = {}, n = fin(s.n) && s.n > 0 ? Math.floor(s.n) : 0;
    list(s.cols).forEach(function (c) {
      if (!isObj(c) || !/^r\d{1,6}$/.test(String(c.key)) || ask.DOS.indexOf(c.by) < 0 || has(by, c.key)) return;
      var label = ask.tidy(c.label), h = ask.header(label); if (!h || heads[h] || (c.by === "group" && grp)) return;
      if (c.by === "group") grp = true; heads[h] = 1; by[c.key] = { key: String(c.key), label: label, by: c.by }; cols.push(by[c.key]);
    });
    list(s.list).forEach(function (r) { r = rule(r, by); if (!r || seen[r.id] || out.length >= ask.MOST.rules) return; seen[r.id] = 1; out.push(r); r.then.forEach(function (x: Raw) { used[x.to] = 1; }); n = Math.max(n, +r.id.slice(1)); });
    cols = cols.filter(function (c) { return used[c.key]; }); cols.forEach(function (c) { n = Math.max(n, +c.key.slice(1)); });
    return { n: n, cols: cols, list: out };
  }
  // a rule as a draft: a kept one's columns by their words (`set`), every value in its place even where it is still missing. A
  // draft is never cut: a value, a name, a list, a condition or a result past its limit stays as it was made, and `why` refuses it
  function loose(d: Raw, set?: Raw): KeptRule {
    d = isObj(d) ? d : {}; var by: Loose = {}, then: Loose[] = []; list(isObj(set) ? set.cols : null).forEach(function (c) { if (isObj(c)) by[c.key] = c; });
    list(d.then).forEach(function (x) {
      if (!isObj(x) || ask.DOS.indexOf(x.do) < 0) return; var c = x.to != null && has(by, String(x.to)) ? by[String(x.to)] : null;
      if (x.do === "mark") then.push({ do: "mark", as: named(c ? c.label : x.as) });
      else if (x.do === "set") then.push({ do: "set", col: named(c ? c.label : x.col), v: val(x.v, true) });
      else then.push({ do: "group", v: said(x.v) });
    });
    var out: KeptRule = { id: /^u\d{1,6}$/.test(String(d.id)) ? String(d.id) : "", name: said(d.name), when: tree(d.when, true), then: then }; if (d.off) out.off = 1;
    return out;
  }
  return { clean: clean, loose: loose, cond: cond, tree: tree, flat: flat, levels: levels, val: val, named: named, texts: texts };
}
