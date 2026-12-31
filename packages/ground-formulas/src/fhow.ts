// How each formula works, in plain words: its steps, its parts, what to do about a mistake, and the search by a reader's own words. The sentences are the words' part's;
// here are the rules that read them. `list.said` of the answer is every sentence in its three languages, for the app's own dictionary.
//
//   A SENTENCE is a line of `CARDS`: { what, steps: [three], pic, tip, ask }. `what` one plain sentence; `steps` patterns; `pic` the working out with the reader's own figures; `tip`
//   "Good to know"; `ask` words a beginner may type, in the three languages. A FUNCTION is a line of `PARTS`: its parts in order, each a word of `TAKES` (its name, what it takes);
//   "x?" may be left out, "x*" may come again, "(x y)*" both again, "(x y?)*" the second of them where it is wanted. Its sentence and its example are the picks' (`about`, `example`). A new sentence or function is a line there;
//   old-studio/tools/check-fhow.mjs fails when one has none, when a language is missing, when a step names a part the sentence has not, or when a function's parts are not as many as it takes.
//   Words are [English, French, Spanish]; they are handed to the app's one list of words as they are read.
//
//   In a pattern: {0} part 0 in the reader's words; {when} the condition; {yes} {all} how many rows it lets through, of how many; {n0} {s0} how many figures column 0 holds, and their
//   total; {at} the cell in hand. In `pic` also: {a0} {b0} part 0 on the first and the second row; {l0+} {l0,} the first values of column 0; {w} the first rows, those skipped marked;
//   {op1} the sign chosen; {test} yes or no; {src} where a look-up looks; {=} the answer, {=b} the second row's. "|" parts two sentences: one whose figure is not known is left out.
//
//   groups            [[id, name, [cards]]] the tiles, by what they do for a person
//   kinds             [[id, name, [functions]]] the list Every function, by what they do, the most used first
//   read(k, q)        -> { what, steps: [[piece]], pic: [piece], tip }; a piece is { t: words of the app, said in the reader's language } or { v: the reader's own } with `no` (a row
//                     that is skipped), `ans` (the answer) or `ask` (a part still to choose). `q`: { say(words), of(token) -> [pieces] | string | null: not known | undefined: not asked }
//   parts(name)       -> [{ name, takes, opt, many }] the parts of a function; part(name, i): the one its value number i answers
//   inside(text, at)  -> { n, a, args: [{ a, b }], i, whole, open } the function round the caret of a formula being typed, finished or not (no caret: the one the formula begins with):
//                     its name, its values' letters, which the caret is in, whether it is the whole formula, how many brackets still wait to be closed
//   used(text)        -> the names of every function in a formula, each once
//   find(q, words(k, isFn), say) -> what the reader's words ask for, the best first: [{ k } | { n }]
//   mend(code), kind(id) -> what to do about an error code; a sentence for what is off (words, or a pattern with {n})
import type { Loose } from './engine.ts';

// The sentences, which stand with the app's words: each a list of three, in English, French and Spanish.
export type Three = readonly string[];
export interface HowSaid {
  HOW_GROUPS: readonly Loose[]; HOW_KINDS: readonly Loose[]; HOW_CARDS: Record<string, Loose>; HOW_TAKES: Record<string, Loose>; HOW_PARTS: Record<string, Loose>;
  HOW_MEND: Record<string, Three>; HOW_KIND: Record<string, Three>; HOW_ASKS: Record<string, Loose>; HOW_MORE: Loose;
}
// What is asked: those, and of the engine the name of every function it knows.
export interface HowAsk { said: HowSaid; all(): string[] }

export function howFormulasWork(ask: HowAsk) {
  var SAID = [];
  function own(o: Loose, k: Loose) { return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null; }
  var SPOKEN = ask.said, GROUPS = SPOKEN.HOW_GROUPS, KINDS = SPOKEN.HOW_KINDS, CARDS = SPOKEN.HOW_CARDS, TAKES = SPOKEN.HOW_TAKES, PARTS = SPOKEN.HOW_PARTS, MEND = SPOKEN.HOW_MEND, KIND = SPOKEN.HOW_KIND, FASKS = SPOKEN.HOW_ASKS, MORE = SPOKEN.HOW_MORE;

  // ---- the rules that read them
  function cut(p: Loose, of: Loose) {
    var out: Loose[] = [], l = String(p).split(/\{([^{}]+)\}/), i, x;
    for (i = 0; i < l.length; i++) { if (!(i % 2)) { if (l[i]) out.push({ t: l[i] }); continue; } x = of(l[i]); if (x == null) return x; out = out.concat(typeof x === "string" ? { v: x } : x); }
    return out;
  }
  // a pattern said in the reader's language, sentence by sentence: one whose figure is not known yet is left out
  function told(p: Loose, q: Loose) { var out: Loose[] = []; q.say(p[0]).split("|").forEach(function (s: Loose) { var x = cut(s, q.of); if (x) out = out.concat(out.length ? { t: " " } : [], x); }); return out; }
  function read(k: Loose, q: Loose) {
    var c = own(CARDS, k); if (!c) return null; var pic: Loose[] = [], l = c.pic.split(/ (?=[^ ])/), i, x;
    for (i = 0; i < l.length; i++) { x = cut(l[i], q.of); if (!x) { pic = []; break; } pic = pic.concat(x); }
    return { what: q.say(c.what[0]), steps: c.steps.map(function (s: Loose) { return told(s, q); }).filter(function (s: Loose) { return s.length; }), pic: pic, tip: q.say(c.tip[0]) };
  }
  // a function's line read: [{ k: [words of TAKES], opt, many }]
  function shape(n: Loose) { var t = own(PARTS, n), l: Loose[] = []; if (!t) return l; t.replace(/\(([^)]+)\)(\*?)|([a-z]+)([?*]?)/g, function (m: Loose, g: Loose, gs: Loose, w: Loose, s: Loose) { l.push({ k: g ? g.split(" ") : [w], opt: s === "?", many: gs === "*" || s === "*" }); return m; }); return l; }
  function parts(n: Loose) { var out: Loose[] = []; shape(n).forEach(function (g: Loose) { g.k.forEach(function (k: Loose) { var may = /\?$/.test(k), x; k = k.replace("?", ""); x = own(TAKES, k); out.push({ k: k, name: x ? x[0][0] : "", takes: x ? x[1][0] : "", opt: g.opt || may, many: g.many }); }); }); return out; }
  // the part value number i answers: what stands before the one that comes again, then that one's own in turn, then what follows once there is no room for it whole (SWITCH's last)
  function part(n: Loose, i: Loose, all: Loose) {
    var P = parts(n), a = 0, b, m; while (a < P.length && !P[a].many) a++; b = a; while (b < P.length && P[b].many) b++; if (i < a || a === P.length) return P[i] || null; m = b - a;
    if (b < P.length && all != null && i === all - 1 && (i - a) % m === 0 && i - a >= m) return P[b]; return P[a + (i - a) % m];
  }
  function inside(text: Loose, at: Loose) {
    text = String(text || ""); if (!/^=/.test(text)) return null; var st = [], done = [], i, c, q = "", m, x: Loose, caret = at == null ? -1 : at, hit: Loose = null;
    for (i = 1; i < text.length; i++) {
      c = text.charAt(i); if (q) { if (c === q) q = ""; continue; } if (c === '"' || c === "'") { q = c; continue; }
      if (c === "(") { m = /([A-Za-z][A-Za-z0-9.]*)$/.exec(text.slice(0, i)); st.push({ n: m ? m[1].toUpperCase() : "", a: m ? i - m[1].length : i, s: i + 1, args: [], c: i + 1 }); }
      else if ((c === "," || c === ";") && st.length) { x = st[st.length - 1]; x.args.push({ a: x.c, b: i }); x.c = i + 1; }
      else if (c === ")" && st.length) { x = st.pop(); x.args.push({ a: x.c, b: i }); x.e = i; done.push(x); }
    }
    var open = st.length; st.slice().reverse().forEach(function (y: Loose) { y.args.push({ a: y.c, b: text.length }); y.e = text.length; y.un = 1; done.push(y); });
    done.forEach(function (y: Loose) { if (y.n && caret >= y.s && caret <= y.e && (!hit || y.s > hit.s)) hit = y; });
    if (!hit) hit = done.filter(function (y: Loose) { return y.n && y.a === 1; })[0] || null; if (!hit) return null;
    if (hit.args.length === 1 && !text.slice(hit.args[0].a, hit.args[0].b).trim() && !parts(hit.n).length) hit.args = [];
    x = -1; hit.args.forEach(function (y: Loose, j: Loose) { if (caret >= y.a && caret <= y.b) x = j; });
    return { n: hit.n, a: hit.a, args: hit.args.map(function (y: Loose) { return { a: y.a, b: y.b, t: text.slice(y.a, y.b).trim() }; }), i: x, whole: hit.a === 1 && (hit.un || hit.e === text.trim().length - 1) ? true : false, open: open, quote: q };
  }
  function used(text: Loose) { var l = [], t = String(text || "").replace(/"[^"]*"|'[^']*'/g, " "), m, re = /([A-Za-z][A-Za-z0-9.]*)\(/g; while ((m = re.exec(t))) { m = m[1].toUpperCase(); if (ask.all().indexOf(m) >= 0 && l.indexOf(m) < 0) l.push(m); } return l; }
  function fold(t: Loose) { return String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u2019/g, "'").toLowerCase().trim(); }
  // the reader's words: what holds every one of them; none, what holds most of those that say something. A word begins one of the line's words ("add" is not found in "ladder")
  function find(q: Loose, words: Loose, list: Loose) {
    var w = fold(q).split(/[\s,.;:!?]+/).filter(Boolean), l: Loose[] = []; if (!w.length) return l;
    list.forEach(function (x: Loose, i: Loose) { var s = " " + fold(words(x)).replace(/[^a-z0-9.']+/g, " ") + " ", n = 0, big = 0, name = fold(x.n || x.k) === w.join(" "); w.forEach(function (y: Loose) { if (s.indexOf(" " + y) >= 0 || s.indexOf("'" + y) >= 0) { n++; if (y.length > 2) big++; } }); l.push({ x: x, i: i, n: n, big: big, name: name }); });
    var all = l.filter(function (y: Loose) { return y.n === w.length; }), some = all.length ? all : l.filter(function (y: Loose) { return y.big; }), top = some.reduce(function (m: Loose, y: Loose) { return Math.max(m, y.big); }, 0);
    return (all.length ? all : some.filter(function (y: Loose) { return y.big === top; })).sort(function (a: Loose, b: Loose) { return (b.name - a.name) || a.i - b.i; }).map(function (y: Loose) { return y.x; });
  }
  var triple = function (x: Loose) { return Array.isArray(x) && x.length === 3 && x.every(function (t: Loose) { return typeof t === "string"; }); };
  (function walk(o: Loose) { if (triple(o)) { SAID.push(o); return; } if (o && typeof o === "object") Object.keys(o).forEach(function (k: Loose) { walk(o[k]); }); })([GROUPS.map(function (g: Loose) { return g[1]; }), KINDS.map(function (g: Loose) { return g[1]; }), CARDS, TAKES, MEND, KIND, MORE]);
  return { groups: GROUPS.map(function (g: Loose) { return [g[0], g[1][0], g[2]]; }), kinds: KINDS.map(function (g: Loose) { return [g[0], g[1][0], g[2]]; }), read: read, parts: parts, part: part, inside: inside, used: used, find: find, asks: function (k: Loose) { var c = own(CARDS, k); return c ? c.ask : own(FASKS, k) || ""; },
    mend: function (e: Loose) { var m = own(MEND, e && e.form ? "form" : e && e.q ? "q" + e.q[0] : "") || own(MEND, String(e && e.e || e)); return m ? m[0] : ""; }, kind: function (k: Loose) { return KIND[k][0]; }, list: { cards: CARDS, takes: TAKES, parts: PARTS, mend: MEND, kind: KIND, more: MORE, said: SAID } };
}
