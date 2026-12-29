// How a formula works, in plain words (PORTAL.formula.how; step FV1 of the one table engine; the owner, 23 December 2026: "details on how to use that formula, even more
// friendly. Think of someone who's never worked in [a spreadsheet program]"). ONE list of words beside the cards of PORTAL.formula (templates/fpicks.js), and the rules that read it:
// pure, values in, values out; it names no page and works no formula out. Read after the first screen, with the card (templates/fcard.js), in `shell-tcards`; never in a downloaded file.
//
//   A SENTENCE is a line of `CARDS`: { what, steps: [three], pic, tip, ask }. `what` one plain sentence; `steps` patterns; `pic` the working out with the reader's own figures; `tip`
//   "Good to know"; `ask` words a beginner may type, in the three languages. A FUNCTION is a line of `PARTS`: its parts in order, each a word of `TAKES` (its name, what it takes);
//   "x?" may be left out, "x*" may come again, "(x y)*" both again, "(x y?)*" the second of them where it is wanted. Its sentence and its example stand in templates/fpicks.js (`ABOUT`, `EG`). A new sentence or function is a line here;
//   tools/check-fhow.mjs fails when one has none, when a language is missing, when a step names a part the sentence has not, or when a function's parts are not as many as it takes.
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
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, F = G.PORTAL.formula, SAID = [];
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null; }
  // every sentence stands in fhow-sentences-parts-remedies.js (step 32); what is asked of it here goes through the bridge
  var SPOKEN = G.PORTAL.cutFhowSentencesPartsRemedies, GROUPS = SPOKEN.HOW_GROUPS, KINDS = SPOKEN.HOW_KINDS, CARDS = SPOKEN.HOW_CARDS, TAKES = SPOKEN.HOW_TAKES, PARTS = SPOKEN.HOW_PARTS, MEND = SPOKEN.HOW_MEND, KIND = SPOKEN.HOW_KIND, FASKS = SPOKEN.HOW_ASKS, MORE = SPOKEN.HOW_MORE;

  // ---- the rules that read them
  function cut(p, of) {
    var out = [], l = String(p).split(/\{([^{}]+)\}/), i, x;
    for (i = 0; i < l.length; i++) { if (!(i % 2)) { if (l[i]) out.push({ t: l[i] }); continue; } x = of(l[i]); if (x == null) return x; out = out.concat(typeof x === "string" ? { v: x } : x); }
    return out;
  }
  // a pattern said in the reader's language, sentence by sentence: one whose figure is not known yet is left out
  function told(p, q) { var out = []; q.say(p[0]).split("|").forEach(function (s) { var x = cut(s, q.of); if (x) out = out.concat(out.length ? { t: " " } : [], x); }); return out; }
  function read(k, q) {
    var c = own(CARDS, k); if (!c) return null; var pic = [], l = c.pic.split(/ (?=[^ ])/), i, x;
    for (i = 0; i < l.length; i++) { x = cut(l[i], q.of); if (!x) { pic = []; break; } pic = pic.concat(x); }
    return { what: q.say(c.what[0]), steps: c.steps.map(function (s) { return told(s, q); }).filter(function (s) { return s.length; }), pic: pic, tip: q.say(c.tip[0]) };
  }
  // a function's line read: [{ k: [words of TAKES], opt, many }]
  function shape(n) { var t = own(PARTS, n), l = []; if (!t) return l; t.replace(/\(([^)]+)\)(\*?)|([a-z]+)([?*]?)/g, function (m, g, gs, w, s) { l.push({ k: g ? g.split(" ") : [w], opt: s === "?", many: gs === "*" || s === "*" }); return m; }); return l; }
  function parts(n) { var out = []; shape(n).forEach(function (g) { g.k.forEach(function (k) { var may = /\?$/.test(k), x; k = k.replace("?", ""); x = own(TAKES, k); out.push({ k: k, name: x ? x[0][0] : "", takes: x ? x[1][0] : "", opt: g.opt || may, many: g.many }); }); }); return out; }
  // the part value number i answers: what stands before the one that comes again, then that one's own in turn, then what follows once there is no room for it whole (SWITCH's last)
  function part(n, i, all) {
    var P = parts(n), a = 0, b, m; while (a < P.length && !P[a].many) a++; b = a; while (b < P.length && P[b].many) b++; if (i < a || a === P.length) return P[i] || null; m = b - a;
    if (b < P.length && all != null && i === all - 1 && (i - a) % m === 0 && i - a >= m) return P[b]; return P[a + (i - a) % m];
  }
  function inside(text, at) {
    text = String(text || ""); if (!/^=/.test(text)) return null; var st = [], done = [], i, c, q = "", m, x, caret = at == null ? -1 : at, hit = null;
    for (i = 1; i < text.length; i++) {
      c = text.charAt(i); if (q) { if (c === q) q = ""; continue; } if (c === '"' || c === "'") { q = c; continue; }
      if (c === "(") { m = /([A-Za-z][A-Za-z0-9.]*)$/.exec(text.slice(0, i)); st.push({ n: m ? m[1].toUpperCase() : "", a: m ? i - m[1].length : i, s: i + 1, args: [], c: i + 1 }); }
      else if ((c === "," || c === ";") && st.length) { x = st[st.length - 1]; x.args.push({ a: x.c, b: i }); x.c = i + 1; }
      else if (c === ")" && st.length) { x = st.pop(); x.args.push({ a: x.c, b: i }); x.e = i; done.push(x); }
    }
    var open = st.length; st.slice().reverse().forEach(function (y) { y.args.push({ a: y.c, b: text.length }); y.e = text.length; y.un = 1; done.push(y); });
    done.forEach(function (y) { if (y.n && caret >= y.s && caret <= y.e && (!hit || y.s > hit.s)) hit = y; });
    if (!hit) hit = done.filter(function (y) { return y.n && y.a === 1; })[0] || null; if (!hit) return null;
    if (hit.args.length === 1 && !text.slice(hit.args[0].a, hit.args[0].b).trim() && !parts(hit.n).length) hit.args = [];
    x = -1; hit.args.forEach(function (y, j) { if (caret >= y.a && caret <= y.b) x = j; });
    return { n: hit.n, a: hit.a, args: hit.args.map(function (y) { return { a: y.a, b: y.b, t: text.slice(y.a, y.b).trim() }; }), i: x, whole: hit.a === 1 && (hit.un || hit.e === text.trim().length - 1) ? true : false, open: open, quote: q };
  }
  function used(text) { var l = [], t = String(text || "").replace(/"[^"]*"|'[^']*'/g, " "), m, re = /([A-Za-z][A-Za-z0-9.]*)\(/g; while ((m = re.exec(t))) { m = m[1].toUpperCase(); if (F.all.indexOf(m) >= 0 && l.indexOf(m) < 0) l.push(m); } return l; }
  function fold(t) { return String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u2019/g, "'").toLowerCase().trim(); }
  // the reader's words: what holds every one of them; none, what holds most of those that say something. A word begins one of the line's words ("add" is not found in "ladder")
  function find(q, words, list) {
    var w = fold(q).split(/[\s,.;:!?]+/).filter(Boolean), l = []; if (!w.length) return l;
    list.forEach(function (x, i) { var s = " " + fold(words(x)).replace(/[^a-z0-9.']+/g, " ") + " ", n = 0, big = 0, name = fold(x.n || x.k) === w.join(" "); w.forEach(function (y) { if (s.indexOf(" " + y) >= 0 || s.indexOf("'" + y) >= 0) { n++; if (y.length > 2) big++; } }); l.push({ x: x, i: i, n: n, big: big, name: name }); });
    var all = l.filter(function (y) { return y.n === w.length; }), some = all.length ? all : l.filter(function (y) { return y.big; }), top = some.reduce(function (m, y) { return Math.max(m, y.big); }, 0);
    return (all.length ? all : some.filter(function (y) { return y.big === top; })).sort(function (a, b) { return (b.name - a.name) || a.i - b.i; }).map(function (y) { return y.x; });
  }
  var triple = function (x) { return Array.isArray(x) && x.length === 3 && x.every(function (t) { return typeof t === "string"; }); };
  (function walk(o) { if (triple(o)) { SAID.push(o); return; } if (o && typeof o === "object") Object.keys(o).forEach(function (k) { walk(o[k]); }); })([GROUPS.map(function (g) { return g[1]; }), KINDS.map(function (g) { return g[1]; }), CARDS, TAKES, MEND, KIND, MORE]);
  F.how = { groups: GROUPS.map(function (g) { return [g[0], g[1][0], g[2]]; }), kinds: KINDS.map(function (g) { return [g[0], g[1][0], g[2]]; }), read: read, parts: parts, part: part, inside: inside, used: used, find: find, asks: function (k) { var c = own(CARDS, k); return c ? c.ask : own(FASKS, k) || ""; },
    mend: function (e) { var m = own(MEND, e && e.form ? "form" : e && e.q ? "q" + e.q[0] : "") || own(MEND, String(e && e.e || e)); return m ? m[0] : ""; }, kind: function (k) { return KIND[k][0]; }, list: { cards: CARDS, takes: TAKES, parts: PARTS, mend: MEND, kind: KIND, more: MORE, said: SAID } };
  if (G.PORTAL.shell && G.PORTAL.shell.lang && G.PORTAL.shell.lang.more) G.PORTAL.shell.lang.more(SAID);
})();
