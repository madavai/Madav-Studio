// What was accepted when names were matched to one list, cleaned and changed. Values in, values out. How a name finds the one it most likely is stands in packages/ground-counting; it asks for these.
// What is kept, values alone, cleaned by `clean`, the one cleaner:
//   { of (the key of the column matched), list (the id of the data source that is the list), col (the key of its column of names),
//     took: [[name, right name], ...]   what was accepted, in the order it was, a name once
//     left: [name, ...]                 names left as they are: not asked again
//     add:  [name, ...] }               names added to the list from here
// A value kept before, or of another shape, is read calmly: what is no text is left out, nothing throws.
//   take(kept, name, to) -> kept with the pair (to "": the pair taken away, the name asked again);  accept(kept, rows) -> kept with every row handed in that names a right name
//   leave(kept, name, on) -> kept with the name left as it is (on false: asked again);  add(kept, name) -> kept with a new name of the list
//   entries(names) -> names in their order, each once;  listed(list, kept) -> [name, ...] the list's names with those added
import type { Raw } from '@madav-studio/ground-figures';

export interface Accepted { of: string; list: string; col: string; took: [name: string, right: string][]; left: string[]; add: string[] }
export interface Entry { name: string; n: number; ix: number }
export interface AcceptedAsk { nothing(name: string): boolean }       // whether a name says nothing: the one profile's rule

export function acceptedNames(ask: AcceptedAsk) {
  var LONG = 200;
  function arr(v: Raw): Raw[] { return Array.isArray(v) ? v : []; }
  function name(v: Raw): string { return typeof v === "string" ? v : typeof v === "number" && isFinite(v) ? String(v) : v && typeof v === "object" && !Array.isArray(v) ? name(v.name) : ""; }
  function text(v: Raw, n?: number): string { return name(v).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || LONG); }      // what a person types, and a key
  function said(v: Raw): string { var s = name(v); return s && !ask.nothing(s) ? s : ""; }      // a name as its source writes it: never cut, never tidied, or it would no longer be found

  // ---- what is kept
  function clean(k: Raw): Accepted {
    k = k && typeof k === "object" && !Array.isArray(k) ? k : {};
    var out: Accepted = { of: text(k.of, 80), list: text(k.list, 80), col: text(k.col, 80), took: [], left: [], add: [] }, at = new Map<string, number>(), seen = new Set<string>();
    arr(k.took).forEach(function (p) {
      var a = Array.isArray(p) ? said(p[0]) : "", b = Array.isArray(p) ? said(p[1]) : ""; if (!a || !b || a === b) return;
      if (at.has(a)) out.took[at.get(a)!] = [a, b]; else { at.set(a, out.took.length); out.took.push([a, b]); }
    });
    arr(k.left).forEach(function (v) { v = said(v); if (v && !at.has(v) && !seen.has(v)) { seen.add(v); out.left.push(v); } });
    seen = new Set<string>(); arr(k.add).forEach(function (v) { v = said(v); if (v && !seen.has(v)) { seen.add(v); out.add.push(v); } });
    return out;
  }
  function take(k: Raw, a: Raw, b?: Raw): Accepted {
    k = clean(k); a = said(a); b = said(b); if (!a) return k;
    k.took = k.took.filter(function (p: Raw) { return p[0] !== a; }); if (b) k.took.push([a, b]);
    return clean(k);
  }
  function accept(k: Raw, rows: Raw): Accepted {
    k = clean(k); arr(rows).forEach(function (r) { if (r && typeof r === "object" && !Array.isArray(r)) k.took.push([r.name, r.to]); });
    return clean(k);
  }
  function leave(k: Raw, a: Raw, on?: unknown): Accepted {
    k = clean(k); a = said(a); if (!a) return k;
    k.left = k.left.filter(function (v: string) { return v !== a; }); if (on !== false) { k.took = k.took.filter(function (p: Raw) { return p[0] !== a; }); k.left.push(a); }
    return clean(k);
  }
  function add(k: Raw, a: Raw): Accepted { k = clean(k); a = text(a); if (a && !ask.nothing(a)) { k.add.push(a); k.left = k.left.filter(function (v: string) { return v !== a; }); k.took = k.took.filter(function (p: Raw) { return p[0] !== a; }); } return clean(k); }
  function entries(v: Raw): Entry[] {      // names in their order, each once, those that say nothing left out
    var out: Entry[] = [], seen = new Set<string>();
    arr(v).forEach(function (t, i) { var nm = name(t); if (!nm || ask.nothing(nm) || seen.has(nm)) return; seen.add(nm); out.push({ name: nm, n: t && typeof t.n === "number" ? t.n : 1, ix: t && typeof t.ix === "number" ? t.ix : i }); });
    return out;
  }
  function listed(list: Raw, k: Raw): string[] { k = clean(k); var out = entries(list).map(function (t) { return t.name; }), seen = new Set(out); k.add.forEach(function (v: string) { if (!seen.has(v)) { seen.add(v); out.push(v); } }); return out; }
  return { clean: clean, take: take, accept: accept, leave: leave, add: add, entries: entries, listed: listed };
}
