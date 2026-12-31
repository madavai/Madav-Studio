// A figure is asked once: a figure already worked out for the same data and the same question is remembered, so a kept answer is the same numbers, never numbers made again.
// Values in, values out. What remembers is made once a page (`ledgerBook` is asked once): two of them would not know of each other's answers.
// The question is one text (`sig`): plain values, every object's keys in one fixed order, so the same question is the same text however its fields were made; -0, NaN and the infinities said apart.

type Loose = Record<string, any>;
export interface Keeper { get(name: string, question: string): any; put(name: string, question: string, answer: any): void }      // where answers of named lists are kept between visits
export interface BookAsk {
  most?: number;                                                      // answers kept for one list of lines (400), the oldest let go first
  share?: boolean;                                                    // an answer's lists and tables are kept frozen and shared, each answer handed out as a new object of its fields
  kept?: () => Keeper | null | undefined;
}
export interface Book {
  // The answer kept for `data` (a list, by identity: new data is a new list) and the question, else `work()` done once and kept. What is handed out is a copy, unless it is shared.
  ask(data: any, question: string, work: () => any): any;
  size(data: any): number;
  drop(data: any): void;
  counts: { asked: number; made: number; kept: number };
}
export interface Ledger {
  on: boolean;                                                        // false turns every book off, and `lists` turns `once` off: the check of figures with and without
  lists: boolean;
  done: Record<string, number>;                                       // how often a work of a name was done: what the checks of speed read
  did(name: string): void;
  sig(question: unknown): string;
  copy(value: any): any;
  book(o?: BookAsk): Book;
  once(data: any, key: string, work: () => any): any;                 // worked out once a list and key, kept with it and handed out as it is: the lines a filter lets through, a column
  name(list: any, text?: string): string;                             // a list's name, set with `text`: where its lines came from; a list `once` makes of a named list is named too
  twice(rows: unknown): number;                                       // how many lines stand a second time, word for word
  mix(row: unknown): number;
  print(value: unknown): string;                                      // a short text that is the same for the same text or the same lines, whatever list holds them
}

export function ledgerBook(): Ledger {
  var L = { on: true, lists: true, done: {} } as Ledger;
  L.did = function (k: string) { L.done[k] = (L.done[k] || 0) + 1; };
  function plainObj(v: unknown): v is Record<string, unknown> { return v !== null && typeof v === "object" && !Array.isArray(v); }
  function num(v: number): string { return Object.is(v, -0) ? "-0" : v !== v ? "NaN" : v === Infinity ? "Inf" : v === -Infinity ? "-Inf" : JSON.stringify(v); }
  function sig(v: unknown): string {
    if (v === undefined) return "u";
    if (v === null) return "null";
    if (typeof v === "number") return num(v);
    if (typeof v === "string") return JSON.stringify(v);
    if (typeof v === "boolean") return v ? "true" : "false";
    if (Array.isArray(v)) return "[" + v.map(sig).join(",") + "]";
    if (plainObj(v)) return "{" + Object.keys(v).sort().filter(function (k: string) { return v[k] !== undefined; }).map(function (k: string) { return JSON.stringify(k) + ":" + sig(v[k]); }).join(",") + "}";
    return "?" + typeof v;                                            // a function or anything else: never part of a question
  }
  function deepFreeze(v: any): any { if (v === null || typeof v !== "object" || Object.isFrozen(v)) return v; Object.freeze(v); var x; for (var k in v) if (Object.prototype.hasOwnProperty.call(v, k)) { x = v[k]; if (x !== null && typeof x === "object") deepFreeze(x); } return v; }
  function copy(v: any): any {
    if (Array.isArray(v)) { var a = new Array(v.length); for (var i = 0; i < v.length; i++) a[i] = copy(v[i]); return a; }
    if (plainObj(v) && (Object.getPrototypeOf(v) === Object.prototype || Object.getPrototypeOf(v) === null)) { var o: Loose = {}; for (var k in v) if (Object.prototype.hasOwnProperty.call(v, k)) o[k] = copy(v[k]); return o; }
    return v;
  }
  // a list of lines named by where it came from: a page's every line by its data's fingerprint, then each list a filter
  // made of a named list by that list's name and the filter (`once`), so the same name is the same lines on another visit
  var NAMES: WeakMap<object, string> | null = typeof WeakMap === "function" ? new WeakMap() : null;
  function name(list: any, text?: string): string { if (!NAMES || list === null || typeof list !== "object") return ""; if (typeof text === "string" && text) NAMES.set(list, text); return NAMES.get(list) || ""; }
  function book(o?: BookAsk): Book {
    var most = o && o.most! > 0 ? o.most! : 400, by: WeakMap<object, Map<string, any>> | null = typeof WeakMap === "function" ? new WeakMap() : null, B = { counts: { asked: 0, made: 0, kept: 0 } } as Book;
    // `o.kept` (a function giving { get(name, sig), put(name, sig, answer) } or nothing): where the answers of a named list are kept
    // between visits; asked when an answer is not in this book, told each answer made (a copy)
    // `o.share`: an answer is an object whose own fields a caller may set again but whose lists and
    // tables nobody changes in place; kept with those lists and tables frozen and shared, handed out as a new object of the same fields
    // (no deep copy of thousands of figures at every asking). A caller that tried to change a shared list could not
    var share = !!(o && o.share);
    function keepOf(v: any) { if (!share || !plainObj(v)) return copy(v); var out: Loose = {}; for (var k in v) if (Object.prototype.hasOwnProperty.call(v, k)) { if (v[k] !== null && typeof v[k] === "object") deepFreeze(v[k]); out[k] = v[k]; } return out; }
    function give(v: any) { if (!share || !plainObj(v)) return copy(v); var out: Loose = {}; for (var k in v) if (Object.prototype.hasOwnProperty.call(v, k)) out[k] = v[k]; return out; }
    function keeper(): Keeper | null { var k = o && typeof o.kept === "function" ? o.kept() : null; return k && typeof k.get === "function" && typeof k.put === "function" ? k : null; }
    B.ask = function (data: any, s: string, work: () => any) {
      B.counts.asked++;
      if (!L.on || !by || data === null || typeof data !== "object" || typeof s !== "string") { B.counts.made++; return work(); }
      var m = by.get(data); if (!m) { m = new Map(); by.set(data, m); }
      if (m.has(s)) return give(m.get(s));
      var nm = name(data), K = nm ? keeper() : null, v = K ? K.get(nm, s) : undefined, kept;
      if (v !== undefined) { B.counts.kept++; if (m.size >= most) m.delete(m.keys().next().value!); kept = keepOf(copy(v)); m.set(s, kept); return give(kept); }
      B.counts.made++; v = work();
      if (m.size >= most) m.delete(m.keys().next().value!);
      kept = keepOf(v); m.set(s, kept); if (K) K.put(nm, s, share ? kept : copy(v)); return share ? give(kept) : v;
    };
    B.size = function (data: any) { var m = by && data && by.get(data); return m ? m.size : 0; };
    B.drop = function (data: any) { if (by && data && typeof data === "object") by.delete(data); };
    return B;
  }
  var ONCE: WeakMap<object, Map<string, any>> | null = typeof WeakMap === "function" ? new WeakMap() : null;
  function once(data: any, key: string, work: () => any): any {
    if (!L.lists || !ONCE || data === null || typeof data !== "object" || typeof key !== "string") return work();
    var m = ONCE.get(data); if (!m) { m = new Map(); ONCE.set(data, m); }
    if (m.has(key)) return m.get(key);
    var v = work(); if (m.size >= 200) m.delete(m.keys().next().value!);
    var nm = name(data); if (nm && v !== null && typeof v === "object" && !name(v)) name(v, nm + "|" + key);      // a list made of a named list is named
    m.set(key, v); return v;
  }
  // The lines that stand twice, word for word (About this data's count): the same count as writing every line as JSON's
  // text and counting the texts met before, never more or less. A line is first given a number (a fixed mix of its values, so two lines
  // whose texts are the same always share it: a figure by its 64 bits, -0 as 0, a figure that is not finite and a value JSON writes as
  // null alike); only lines that share a number are written as text and compared, so a mix that two different lines share costs a
  // comparison, never a wrong count. Text that cannot be written (a loop, a big integer): 0, as before.
  var F64 = typeof Float64Array === "function" ? new Float64Array(1) : null!, U32 = F64 ? new Uint32Array(F64.buffer) : null!;
  function mixOf(r: unknown): number {
    if (!Array.isArray(r) || !F64) return 0;
    var h = (2166136261 ^ r.length) | 0, i, j, v, t;
    for (i = 0; i < r.length; i++) {
      v = r[i]; t = typeof v;
      if (t === "number") { if (v === v && v !== Infinity && v !== -Infinity) { F64[0] = v === 0 ? 0 : v; h = Math.imul(h ^ U32[0], 16777619); h = Math.imul(h ^ U32[1], 16777619); } else h = Math.imul(h ^ 7, 16777619); }
      else if (t === "string") { h = Math.imul(h ^ 11, 16777619); for (j = 0; j < v.length; j++) h = Math.imul(h ^ v.charCodeAt(j), 16777619); }
      else if (v == null || t === "function" || t === "symbol") h = Math.imul(h ^ 7, 16777619);
      else if (t === "boolean") h = Math.imul(h ^ (v ? 13 : 17), 16777619);
      else return 0;      // anything else: compared as text with every line of the same kind
    }
    return h;
  }
  function twice(rows: unknown): number {
    if (!Array.isArray(rows)) return 0;
    try {
      if (typeof Map !== "function" || !F64) { var seen: Record<string, number> = {}, n0 = 0; rows.forEach(function (r: unknown) { var k = JSON.stringify(r); if (seen[k]) n0++; else seen[k] = 1; }); return n0; }
      var by = new Map<number, any>(), many: number[][] = [], n = 0, i, k, b: any;
      for (i = 0; i < rows.length; i++) { k = mixOf(rows[i]); b = by.get(k); if (b === undefined) by.set(k, i); else if (typeof b === "number") { b = [b, i]; by.set(k, b); many.push(b); } else b.push(i); }
      for (i = 0; i < many.length; i++) { var s = new Set(); for (var j = 0; j < many[i].length; j++) { var x = JSON.stringify(rows[many[i][j]]); if (s.has(x)) n++; else s.add(x); } }
      return n;
    } catch (e) { return 0; }
  }
  // A print: a short text that is the same for the same text, or for the same lines whatever list holds them
  // and in whatever visit: two mixes of every value of every line (a figure by its 64 bits, a text by its letters, where a line ends)
  // and how many there are; a named list's is its name's (a block's fingerprint, above). Made once a list (`once`). It says whether
  // what was read before still stands, never what a figure is; no clock.
  function fin(h1: number, h2: number, n: number): string {
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36) + "-" + n.toString(36);
  }
  function printText(t: string): string { var h1 = 0xdeadbeef, h2 = 0x41c6ce57, i, c; for (i = 0; i < t.length; i++) { c = t.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); } return fin(h1, h2, t.length); }
  function printRows(rows: readonly any[]): string {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57, i, j, k, r, v, t, x: string;
    for (i = 0; i < rows.length; i++) {
      r = rows[i]; if (!Array.isArray(r)) r = [r];
      for (j = 0; j < r.length; j++) {
        v = r[j]; t = typeof v;
        if (t === "number" && F64) { F64[0] = v === 0 ? 0 : v; h1 = Math.imul(h1 ^ U32[0], 2654435761); h2 = Math.imul(h2 ^ U32[1], 1597334677); h1 = Math.imul(h1 ^ U32[1], 2246822507); h2 = Math.imul(h2 ^ U32[0], 3266489909); }
        else { x = t === "string" ? v : v == null ? "\u0001" : t === "boolean" ? (v ? "\u0002" : "\u0003") : "\u0004" + (function () { try { return JSON.stringify(v) || ""; } catch (e) { return ""; } })();
          h1 = Math.imul(h1 ^ 11, 2654435761); h2 = Math.imul(h2 ^ x.length, 1597334677);
          for (k = 0; k < x.length; k++) { h1 = Math.imul(h1 ^ x.charCodeAt(k), 2654435761); h2 = Math.imul(h2 ^ x.charCodeAt(k), 1597334677); } }
      }
      h1 = Math.imul(h1 ^ 13 ^ r.length, 2654435761); h2 = Math.imul(h2 ^ 17, 1597334677);
    }
    return fin(h1, h2, rows.length);
  }
  function print(v: unknown): string {
    if (typeof v === "string") return printText(v);
    if (!Array.isArray(v)) return "";
    var nm = name(v); if (nm) return "n" + printText(nm);
    return once(v, "\u0001print", function () { return "r" + printRows(v); });
  }
  L.sig = sig; L.copy = copy; L.book = book; L.once = once; L.name = name; L.twice = twice; L.mix = mixOf; L.print = print;
  return L;
}
