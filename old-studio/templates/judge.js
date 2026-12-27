// Business rules on a data source, the rules (plan step DA6r of docs/briefs/RULES3.md; DA6 of docs/briefs/DA.md, mock moment 9; the
// owner's observation 59 (h): "A rule builder: when, then"; decisions 9983 to 9987). PORTAL.judge: a rule as values ("When Revenue is
// over 10,000 and Country is France, then mark Needs approval"), cleaned by one rule, run over a table in the rules' order, its result
// a column of its own, tried before it is kept, and said and read as a sentence of chosen words in three languages. Values in, values
// out: no page, no element, no clock, no store, no model. RULES BUILT, SCREEN TO COME: no page reads this file yet (no line of
// shell.html); the step that builds the screen puts it between the app's marks after sources.js and moves its words into the
// register's frames and the app's words. Checked by tools/check-judge.mjs (tests/test_judge.py).
//
// Not in datarules.js (PORTAL.datarules, the checks): a check only marks the rows where a column does not hold what it should and
// is proposed from the profile; a rule adds columns, reads other data sources and is written by the reader as a sentence. And not
// PORTAL.recipes, the slides' When ... then: only the sentence's shape is the same (PORTAL.register.sentence, choices, choose).
//
// What is kept with a data source, `rules` (cleaned by `clean` alone):
//   { n, cols: [{ key: "r<n>", label, by: "mark" | "set" | "group" }], list: [rule, ...] }
//   `n` the last number given: a column's key ("r3") and a rule's id ("u4") never come back, as a reader's own column's (`calcN`).
//   A column is the rules' own, never the file's: a rule never changes a figure that was brought in. It is kept while a rule names it.
//   rule: { id: "u<n>", name, off? (1: switched off), when: tree, then: [result, ...] (1 to 3, each another column) }
//   tree: { join: "and" | "or", of: [condition | { join, of: [condition, ...] }] }: one group inside the other at most
//   condition, on a column of this source:       { col, op, v?, v2?, list? }
//              found in another source or not:   { col, op: "found" | "lost", src, to }: `col` here and `to` there are the pair
//              on a column of a linked source:   { src, by, to, col, op, ... }: `by` here and `to` there are the pair, `col` is theirs
//              The pair is values handed in; what may be joined is the offer alone, which asks PORTAL.sources.linkable. A pair that
//              is not offered is refused in words; `keep` writes in the pair that was offered where a draft names none.
//   op, by what the column is (OPS): any: is, not, empty, given; a grouping: in, out (a list), has, starts, ends, found, lost; a
//   figure: over, under, least, most, between; a date: before, after, between ("2026-03" a month, "2026-03-15" a day).
//   result: { do: "mark", to } the column says Yes where a rule holds and No elsewhere; { do: "set", to, v } a value, words or a
//   figure; { do: "group", to, v } the source's one column Group. Where two rules write one column the first in the list that holds
//   wins (a mark: Yes where any holds). A draft, what the builder holds and a sentence reads, names its columns by their words:
//   { do: "mark", as }, { do: "set", col, v }, { do: "group", v }; `keep` gives them their keys.
// The limits guard what is kept, never a file's size: 100 rules a source, 20 conditions and 3 results a rule, 60 values a list, 120
// letters a value, 60 a column's name, 80 a rule's. None cuts in silence: what passes one is refused in words when the rule is made
// (`why`, `keep`, `tryOn`, `read`), and `keep` keeps a rule whole or not at all. A value is kept and compared as it was written
// ("<30 days" stays so): what the page needs cleaned is cleaned where it is drawn, never in what is compared.
//
// A table is the shape PORTAL.profile reads (`rows`, `cols`, `dims`, `sums`, `month`, and `at`, `months`, `vals`, `said`, `told`
// where a table has them); no row is copied or changed. Across data sources only by a pair PORTAL.sources.linkable offers (the same
// header, both groupings; decision 9075), values compared as a link compares them (capitals, and spaces in front, behind and
// doubled, do not count): a grouping or a date of the linked source is its first row that matches, a figure all its matching rows
// added up, as a link counts it. Words are compared the same way everywhere; an empty cell is the profile's (PORTAL.profile.empty).
// A negation is the exact other half: "is not" holds wherever "is" does not, an empty cell included.
//
//   OPS, DOS, LANGS, MOST
//   clean(set) -> the set as it is kept
//   heads(id, title, table) -> PORTAL.sources.heads with a date that carries its days marked "month": what `me` and `others` take
//   blank(o), more(draft, "c" | "g" | "t", o), less(draft, part) -> a draft to start from; with a condition, a group or a result
//     more; without the one a part names
//   why(draft, o) -> "" or why it cannot be kept, in words; o: { lang, me: heads, others: [heads], set }
//   keep(set, draft, o) -> { set, id, why }: the draft kept (a new rule last, a known id in its place; a result's column found by its
//     header or made); draft(set, id) -> a kept rule as a draft; drop(set, id), move(set, id, at), turn(set, id, on),
//     rename(set, key, label, o) -> { set, why }
//   run(table, set, o) -> { n, cols: [{ key, label, by, kind: "dim" | "sum", names?, vals, n, rules: [ids] }], rules: [{ id, off, n,
//     wrote: { key: rows }, why }] }; a grouping's `vals` are places in `names` (the first name is the empty one), a figure's are
//     numbers or null; a rule that cannot run says why and writes nothing, the others run. o: { lang, me: { id, title } | heads,
//     others: [{ id, title, table }], yes, no }
//   tryOn(table, set, draft, o) -> { n, of, eg: [{ row, cells: [{ id, label, v }] }] (the first three), adds: [{ label, by, fresh }], why }
//   line(tried, o) -> "1,204 rows match. A column "Needs approval" will be added (Yes / No)."; o: { lang, count(n) }
//   say(rule, o) -> { lines: [[{ t } | { part, id?, ref?, t }]], text }: the two lines When and then; a part is "c:<path>:col|op|v|v2",
//     "j:<path>" (a group's and/or), "t:<i>:do|as|col|v"; o: { lang, me, others, set, figure(key, v) }. A value whose own words
//     could be read as the sentence's stands in quotes ("Not started" after "is", a name that holds "and", a comma, a bracket)
//   choices(rule, part, o) -> [{ id, ref?, t }]; choose(rule, part, c, o) -> the draft changed, or null where it does not fit
//     (c: an id, { id, ref } or { t: what was typed })
//   read(text, o) -> { rule: draft | null, not: [words not understood], why, ok }: a sentence back into a rule, its words cut and
//     stemmed by PORTAL.phrase; "and" joins tighter than "or", a group stands in brackets
/*app<*/
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var LANGS = ["en", "fr", "es"], DOS = ["mark", "set", "group"], KEY = /^[A-Za-z0-9_~-]{1,60}$/, MOST = { rules: 100, conds: 20, then: 3, list: 60, text: 120, label: 60, name: 80 };
  // [op, what it fits (d a grouping, s a figure, m a date), what it takes (0, 1 or 2 values, "list", "src" another data source)]
  var OPS = [["is", "dsm", 1], ["not", "dsm", 1], ["in", "d", "list"], ["out", "d", "list"], ["has", "d", 1], ["starts", "d", 1], ["ends", "d", 1], ["over", "s", 1], ["under", "s", 1], ["least", "s", 1], ["most", "s", 1], ["between", "sm", 2], ["before", "m", 1], ["after", "m", 1], ["empty", "dsm", 0], ["given", "dsm", 0], ["found", "d", "src"], ["lost", "d", "src"]];
  var BY = {}, NEG = { not: "is", out: "in", given: "empty", lost: "found" }, KIND = { dim: "d", sum: "s", month: "m" }; OPS.forEach(function (o) { BY[o[0]] = o; });
  // The words, in three languages. They stand here until the screen's step moves them into the register's frames and the app's words.
  var WORDS = {
    en: { when: "When", then: "then", and: "and", or: "or", to: "to", by: "by", dot: " \u00b7 ", yes: "Yes", no: "No", group: "Group", sep: [",", "."],
      does: { mark: "mark", set: "set", group: "put in group" },
      op: { is: "is", not: "is not", in: "is one of", out: "is none of", has: "contains", starts: "starts with", ends: "ends with", over: "is over", under: "is under", least: "is at least", most: "is at most", between: "is between", before: "is before", after: "is after", empty: "is empty", given: "is not empty", found: "is in", lost: "is not in" },
      why: { none: "Add a condition.", value: "Give {a} a value.", gone: "A column this rule reads is no longer here.", fit: "{a} cannot be asked \"{b}\".", link: "{a} cannot be looked up in {b}: the two data sources have no column under the same header. Rename one in Data Factory.", result: "Say what the rule does.", name: "Give the column a name.", taken: "This data source already has a column {a}.", twice: "A rule writes a column once.", conds: "A rule holds {n} conditions at most.", list: "A list holds {n} values at most.", results: "A rule has {n} results at most.", rules: "A data source holds {n} rules at most.", deep: "A group can stand inside one other group, not deeper.", long: "\"{a}\" is too long: {n} letters at most.", junk: "A part of this rule cannot be read." },
      tried: { n0: "No row matches.", n1: "1 row matches.", n: "{n} rows match.", mark: "A column \"{a}\" will be added ({y} / {x}).", add: "A column \"{a}\" will be added.", into: "It writes into the column \"{a}\"." } },
    fr: { when: "Quand", then: "alors", and: "et", or: "ou", to: "\u00e0", by: "par", dot: " \u00b7 ", yes: "Oui", no: "Non", group: "Groupe", sep: [" ", ","],
      does: { mark: "marquer", set: "mettre", group: "mettre dans le groupe" },
      op: { is: "est", not: "n'est pas", in: "est parmi", out: "n'est pas parmi", has: "contient", starts: "commence par", ends: "finit par", over: "est sup\u00e9rieur \u00e0", under: "est inf\u00e9rieur \u00e0", least: "est au moins", most: "est au plus", between: "est entre", before: "est avant", after: "est apr\u00e8s", empty: "est vide", given: "n'est pas vide", found: "est dans", lost: "n'est pas dans" },
      why: { none: "Ajoutez une condition.", value: "Donnez une valeur \u00e0 {a}.", gone: "Une colonne que cette r\u00e8gle lit n'est plus l\u00e0.", fit: "{a} ne peut pas \u00eatre demand\u00e9 \u00ab {b} \u00bb.", link: "{a} ne peut pas \u00eatre cherch\u00e9 dans {b} : les deux sources de donn\u00e9es n'ont aucune colonne sous le m\u00eame en-t\u00eate. Renommez-en une dans la Fabrique de donn\u00e9es.", result: "Dites ce que fait la r\u00e8gle.", name: "Donnez un nom \u00e0 la colonne.", taken: "Cette source de donn\u00e9es a d\u00e9j\u00e0 une colonne {a}.", twice: "Une r\u00e8gle \u00e9crit une colonne une seule fois.", conds: "Une r\u00e8gle contient {n} conditions au plus.", list: "Une liste contient {n} valeurs au plus.", results: "Une r\u00e8gle a {n} r\u00e9sultats au plus.", rules: "Une source de donn\u00e9es contient {n} r\u00e8gles au plus.", deep: "Un groupe peut se trouver dans un autre groupe, pas plus profond.", long: "\u00ab {a} \u00bb est trop long : {n} lettres au plus.", junk: "Une partie de cette r\u00e8gle ne peut pas \u00eatre lue." },
      tried: { n0: "Aucune ligne ne correspond.", n1: "1 ligne correspond.", n: "{n} lignes correspondent.", mark: "Une colonne \u00ab {a} \u00bb sera ajout\u00e9e ({y} / {x}).", add: "Une colonne \u00ab {a} \u00bb sera ajout\u00e9e.", into: "Elle \u00e9crit dans la colonne \u00ab {a} \u00bb." } },
    es: { when: "Cuando", then: "entonces", and: "y", or: "o", to: "a", by: "por", dot: " \u00b7 ", yes: "S\u00ed", no: "No", group: "Grupo", sep: [".", ","],
      does: { mark: "marcar", set: "poner", group: "poner en el grupo" },
      op: { is: "es", not: "no es", in: "es uno de", out: "no es ninguno de", has: "contiene", starts: "empieza por", ends: "termina en", over: "es mayor que", under: "es menor que", least: "es al menos", most: "es como m\u00e1ximo", between: "est\u00e1 entre", before: "es anterior a", after: "es posterior a", empty: "est\u00e1 vac\u00edo", given: "no est\u00e1 vac\u00edo", found: "est\u00e1 en", lost: "no est\u00e1 en" },
      why: { none: "A\u00f1ada una condici\u00f3n.", value: "D\u00e9 un valor a {a}.", gone: "Una columna que esta regla lee ya no est\u00e1.", fit: "A {a} no se le puede preguntar \u00ab{b}\u00bb.", link: "{a} no se puede buscar en {b}: las dos fuentes de datos no tienen ninguna columna bajo el mismo encabezado. Cambie el nombre de una en la F\u00e1brica de datos.", result: "Diga qu\u00e9 hace la regla.", name: "D\u00e9 un nombre a la columna.", taken: "Esta fuente de datos ya tiene una columna {a}.", twice: "Una regla escribe una columna una sola vez.", conds: "Una regla admite {n} condiciones como m\u00e1ximo.", list: "Una lista admite {n} valores como m\u00e1ximo.", results: "Una regla tiene {n} resultados como m\u00e1ximo.", rules: "Una fuente de datos admite {n} reglas como m\u00e1ximo.", deep: "Un grupo puede estar dentro de otro grupo, no m\u00e1s adentro.", long: "\u00ab{a}\u00bb es demasiado largo: {n} letras como m\u00e1ximo.", junk: "Una parte de esta regla no se puede leer." },
      tried: { n0: "Ninguna fila coincide.", n1: "1 fila coincide.", n: "{n} filas coinciden.", mark: "Se a\u00f1adir\u00e1 una columna \u00ab{a}\u00bb ({y} / {x}).", add: "Se a\u00f1adir\u00e1 una columna \u00ab{a}\u00bb.", into: "Escribe en la columna \u00ab{a}\u00bb." } }
  };
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function list(v) { return Array.isArray(v) ? v : []; }
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  function text(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function fin(v) { return typeof v === "number" && v === v && v !== Infinity && v !== -Infinity; }
  function low(v) { return String(v == null ? "" : v).toLowerCase().replace(/\s+/g, " ").trim(); }      // as a link compares two sources' values (`linked`, views/sheet.js)
  function lang(o) { return o && LANGS.indexOf(o.lang) >= 0 ? o.lang : "en"; }
  function tidy(v) { return P.sources.tidy(v); }
  function header(v) { return P.sources.header(v); }
  function fill(s, m) { return String(s).replace(/\{(\w)\}/g, function (x, k) { return has(m, k) ? m[k] : ""; }); }
  // a value as a person or a file wrote it: what is compared is never changed for the page's sake ("<30 days" stays "<30 days";
  // whoever draws it draws it as words). Only what cannot be seen goes, and spaces are made one, which no comparison counts
  function said(v) { return String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim(); }
  function two(n) { return (n < 10 ? "0" : "") + n; }
  // a day as a spreadsheet counts it (PORTAL.sources.firstDay's count), worked out with no clock; a month is its first day to its last
  function dayNo(y, m, d) { if (m <= 2) y--; var era = Math.floor(y / 400), yoe = y - era * 400, doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1; return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy - 719468 + 25569; }
  function iso(n) {
    var z = n - 25569 + 719468, era = Math.floor(z / 146097), doe = z - era * 146097, yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
    var doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100)), mp = Math.floor((5 * doy + 2) / 153), d = doy - Math.floor((153 * mp + 2) / 5) + 1, m = mp < 10 ? mp + 3 : mp - 9;
    return (yoe + era * 400 + (m <= 2 ? 1 : 0)) + "-" + two(m) + "-" + two(d);
  }
  function span(v, open) {
    var m = (open ? /^(\d{4})-(\d{2})(?:-(\d{2}))?/ : /^(\d{4})-(\d{2})(?:-(\d{2}))?$/).exec(String(v == null ? "" : v).trim()); if (!m) return null;
    var y = +m[1], mo = +m[2]; if (mo < 1 || mo > 12) return null;
    var a = dayNo(y, mo, 1), z = (mo === 12 ? dayNo(y + 1, 1, 1) : dayNo(y, mo + 1, 1)) - 1, d = m[3] ? a + (+m[3]) - 1 : 0;
    return !m[3] ? [a, z] : d < a || d > z ? null : [d, d];
  }
  // a figure as a language writes it, and read back: 10,000.5 (en), 10 000,5 (fr), 10.000,5 (es); what could be two figures is none
  function num(v, l) {
    if (!fin(v)) return ""; var s = String(Math.abs(v)); if (/e/.test(s)) return String(v);
    var p = s.split("."); return (v < 0 ? "-" : "") + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, WORDS[l].sep[0]) + (p[1] ? WORDS[l].sep[1] + p[1] : "");
  }
  function unnum(t, l) {
    var s = String(t == null ? "" : t).replace(/[\s\u00a0\u202f]/g, ""), neg = /^[-\u2212]/.test(s), th = WORDS[l].sep[0], de = WORDS[l].sep[1]; if (neg || s.charAt(0) === "+") s = s.slice(1);
    var p = s.split(de), a = p[0], n; if (!s || p.length > 2) return null;
    if (p.length === 1 && th !== "." && /^\d+\.\d+$/.test(a)) n = +a;
    else {
      if (th !== " " && a.indexOf(th) >= 0) { if (!new RegExp("^\\d{1,3}(\\" + th + "\\d{3})+$").test(a)) return null; a = a.split(th).join(""); }
      if (!/^\d+$/.test(a) || (p.length === 2 && !/^\d+$/.test(p[1]))) return null;
      n = +(a + (p.length === 2 ? "." + p[1] : ""));
    }
    return fin(n) ? (neg ? -n : n) : null;
  }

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

  // ---- the columns a sentence and a run know: this source's and those of the sources it can be joined with
  function heads(id, title, T) {
    var S = P.sources, h = S.heads(id == null ? "" : id, title, isObj(T) ? T : {});
    h.cols.forEach(function (c) { if (c.kind === "dim" && S.dayAt(T, c.key) >= 0) c.kind = "month"; });      // a date with its days is asked as a date
    return h;
  }
  function lite(o, T) {
    o = o || {}; var meIn = isObj(o.me) ? o.me : {}, me = Array.isArray(meIn.cols) ? { id: String(meIn.id == null ? "" : meIn.id), title: text(meIn.title, 120), cols: meIn.cols } : T ? heads(meIn.id, meIn.title, T) : null, tabs = Object.create(null), hs = [], offers = Object.create(null), mine = Object.create(null);      // keyed by what a file or a kept value names: "constructor" is a name like any other
    list(o.others).forEach(function (x) {
      if (!isObj(x) || !KEY.test(String(x.id)) || has(tabs, String(x.id)) || (me && String(x.id) === me.id)) return; var tab = isObj(x.table) ? x.table : null;
      var h = Array.isArray(x.cols) ? { id: String(x.id), title: text(x.title, 120), cols: x.cols } : tab ? heads(x.id, x.title, tab) : null; if (!h) return;
      var by = Object.create(null); h.cols.forEach(function (c) { if (isObj(c)) by[c.key] = c; }); tabs[h.id] = { heads: h, table: tab, by: by }; hs.push(h);
    });
    if (me) { me.cols.forEach(function (c) { if (isObj(c)) mine[c.key] = c; }); P.sources.linkable(me, hs).offers.forEach(function (f) { offers[f.id] = f; }); }
    return { me: me, mine: mine, tabs: tabs, hs: hs, offers: offers, W: WORDS[lang(o)], l: lang(o) };
  }
  // A condition's pair of columns is values (`col` or `by` here, `to` there); what may be joined is the offer alone (`lite`, the one
  // place that asks PORTAL.sources.linkable): a pair that is not offered is refused in words, and another offer needs no other rule
  function pairOf(L, src, a, b) { var f = L.offers[src], on = f ? f.on : []; return on.filter(function (p) { return (!a || p.a === a) && (!b || p.b === b); })[0] || null; }
  // the other side in words: its source, and its column where that stands under another header
  function there(L, src, mine, to) { var t = L.tabs[src], x = t && to ? t.by[to] : null; return !t ? String(src) : t.heads.title + (x && header(x.label) !== header(mine || "") ? L.W.dot + x.label : ""); }
  function linked(c) { return !!c.src && BY[c.op][2] !== "src"; }
  // what a condition's column is, by the heads: { k: "d" | "s" | "m" | "", label } or a reason it cannot be asked
  function colOf(L, c) {
    if (linked(c)) {
      var p = pairOf(L, c.src, c.by, c.to), t = L.tabs[c.src]; var x = t ? t.by[c.col] : null;
      if (!p) return { why: "link", a: (L.mine[c.by] || {}).label || (x ? x.label : c.col), b: there(L, c.src, (L.mine[c.by] || {}).label, c.to), label: x ? t.heads.title + L.W.dot + x.label : "" }; return x && KIND[x.kind] ? { k: KIND[x.kind], label: t.heads.title + L.W.dot + x.label, own: x.label } : { why: "gone" };
    }
    var m = L.mine[c.col]; if (!m || !KIND[m.kind]) return { why: "gone" };
    if (BY[c.op][2] === "src" && c.src && !pairOf(L, c.src, c.col, c.to)) return { why: "link", a: m.label, b: there(L, c.src, m.label, c.to), label: m.label };
    return { k: KIND[m.kind], label: m.label };
  }
  function fits(c, k) {      // "" or what is missing of a condition on a column of kind k
    var op = BY[c.op], takes = op[2]; if (op[1].indexOf(k) < 0) return "fit";
    if (takes === "src") return c.src ? "" : "value";
    if (takes === "list") return list(c.list).length ? "" : "value";
    if (takes === 0) return "";
    var ok = function (v) { return k === "s" ? fin(v) : k === "m" ? !!span(v) : v !== "" && v != null; };
    return ok(c.v) && (takes === 1 || ok(c.v2)) ? "" : "value";
  }
  // what of a rule handed in would not be kept as it stands: a limit passed, a third level of groups, a part that cannot be read.
  // It is said in words at the moment the rule is made (`why`, so `keep`, `tryOn` and `read`); nothing is ever cut in silence
  function over(d) {
    d = isObj(d) ? d : {}; var n = 0, ok = 0, junk = false, big = false, long = null, then = 0, w = d.when;
    var len = function (v, most) { if (typeof v !== "string" || long) return; v = said(v); if (v.length > most) long = { why: "long", a: v.slice(0, 30) + "\u2026", n: most }; };
    var walk = function (x) {
      if (isObj(x) && Array.isArray(x.of)) { x.of.forEach(walk); return; }
      n++; if (!cond(x, true)) { junk = true; return; } ok++;
      len(x.v, MOST.text); len(x.v2, MOST.text); if (Array.isArray(x.list)) { x.list.forEach(function (v) { len(v, MOST.text); }); if (texts(x.list, 1e9, true).length > MOST.list) big = true; }
    };
    if (isObj(w) && !Array.isArray(w.of) && w.op) w = { of: [w] };
    if (isObj(w) && Array.isArray(w.of)) walk(w);
    list(d.then).forEach(function (x) { if (!isObj(x) || DOS.indexOf(x.do) < 0) { junk = true; return; } then++; len(x.as, MOST.label); len(x.col, MOST.label); len(x.v, MOST.text); });
    len(d.name, MOST.name);
    return long || (n > MOST.conds ? { why: "conds", n: MOST.conds } : big ? { why: "list", n: MOST.list } : then > MOST.then ? { why: "results", n: MOST.then } : junk ? { why: "junk" } : levels(tree(w, true)) > 2 ? { why: "deep" } : null);
  }
  function why(d, o) {
    o = o || {}; var r = loose(d, o.set), L = lite(o), W = L.W, cs = flat(r.when), i, c, k, y, seen = Object.create(null), taken = Object.create(null), mine = Object.create(null), x, h, label, ov = over(d);
    if (ov) return fill(W.why[ov.why], ov);
    if (!cs.length) return W.why.none;
    for (i = 0; i < cs.length; i++) {
      c = cs[i]; k = L.me ? colOf(L, c) : { k: "", label: c.col };
      if (k.why) return fill(W.why[k.why], k);
      y = k.k ? fits(c, k.k) : BY[c.op][2] === "src" && !c.src ? "value" : (BY[c.op][2] === 1 && c.v === "") || (BY[c.op][2] === 2 && (c.v === "" || c.v2 === "")) || (BY[c.op][2] === "list" && !c.list.length) ? "value" : "";
      if (y) return fill(W.why[y], { a: k.label, b: W.op[c.op] });
    }
    if (!r.then.length) return W.why.result;
    if (L.me) L.me.cols.forEach(function (m) { if (isObj(m)) taken[header(m.label)] = m.label; });
    list(isObj(o.set) ? clean(o.set).cols : null).forEach(function (m) { mine[header(m.label)] = m; });
    for (i = 0; i < r.then.length; i++) {
      x = r.then[i]; label = x.do === "mark" ? x.as : x.do === "set" ? x.col : ""; h = x.do === "group" ? "\u0001group" : header(label);
      if (x.do !== "group" && !h) return W.why.name;
      if (x.do !== "mark" && x.v === "") return fill(W.why.value, { a: x.do === "set" ? label : W.does.group });
      if (seen[h]) return W.why.twice; seen[h] = 1;
      if (x.do !== "group" && (taken[h] || (mine[h] && mine[h].by !== x.do))) return fill(W.why.taken, { a: taken[h] || mine[h].label });
    }
    return "";
  }
  function keep(set, d, o) {
    o = o || {}; var s = clean(set), W = WORDS[lang(o)], y = why(d, { lang: o.lang, me: o.me, others: o.others, set: s }); if (y) return { set: s, id: "", why: y };
    var r = loose(d, s), L = lite(o), by = Object.create(null), taken = Object.create(null), was = s.list.filter(function (x) { return x.id === r.id; })[0] || null, then = [];
    s.cols.forEach(function (c) { by[header(c.label)] = c; }); list(isObj(o.me) ? o.me.cols : null).forEach(function (m) { if (isObj(m)) taken[header(m.label)] = 1; });
    flat(r.when).forEach(function (c) { var p = !c.src || !L.me ? null : linked(c) ? pairOf(L, c.src, c.by, c.to) : pairOf(L, c.src, c.col, c.to); if (!p) return; c.to = p.b; if (linked(c)) c.by = p.a; });      // the pair it was offered is kept with it
    if (!was && s.list.length >= MOST.rules) return { set: s, id: "", why: fill(W.why.rules, { n: MOST.rules }) };
    var others = function (key) { return s.list.some(function (x) { return x !== was && x.then.some(function (t) { return t.to === key; }); }); };
    // first every result whose column is there by its header; only then a column for the others, so that a new name never takes
    // the column another result of the same rule writes
    var found = r.then.map(function (x) { return x.do === "group" ? s.cols.filter(function (c) { return c.by === "group"; })[0] || null : by[header(x.do === "mark" ? x.as : x.col)] || null; }), claimed = {};
    found.forEach(function (c) { if (c) claimed[c.key] = 1; });
    r.then.forEach(function (x, i) {
      var label = x.do === "mark" ? x.as : x.do === "set" ? x.col : W.group, col = found[i], old = was && was.then[i] && was.then[i].do === x.do ? s.cols.filter(function (c) { return c.key === was.then[i].to; })[0] : null, k = 1;
      if (x.do === "group" && !col) while (taken[header(label)] || by[header(label)]) label = W.group + " " + (++k);
      if (!col && old && !claimed[old.key] && !others(old.key)) { delete by[header(old.label)]; old.label = label; col = old; }      // its own column under a new name, written by this result alone, keeps its key
      if (!col) { col = { key: "r" + (++s.n), label: label, by: x.do }; s.cols.push(col); }
      by[header(col.label)] = col; claimed[col.key] = 1; if (x.do === "group") found = found.map(function (c, j) { return r.then[j].do === "group" ? col : c; });
      then.push(x.do === "mark" ? { do: "mark", to: col.key } : { do: x.do, to: col.key, v: x.v });
    });
    var out = { id: was ? was.id : "u" + (++s.n), name: r.name, when: r.when, then: then }, kept, got; if (r.off) out.off = 1;
    if (was) s.list[s.list.indexOf(was)] = out; else s.list.push(out);
    kept = clean(s); got = kept.list.filter(function (x) { return x.id === out.id; })[0];
    if (!got || got.then.length !== r.then.length || flat(got.when).length !== flat(r.when).length) return { set: clean(set), id: "", why: W.why.junk };      // never kept in part
    return { set: kept, id: out.id, why: "" };
  }
  function draft(set, id) { var s = clean(set), r = s.list.filter(function (x) { return x.id === id; })[0]; return r ? loose(r, s) : null; }
  function drop(set, id) { var s = clean(set); s.list = s.list.filter(function (x) { return x.id !== id; }); return clean(s); }
  function move(set, id, at) { var s = clean(set), i = -1; s.list.forEach(function (x, j) { if (x.id === id) i = j; }); if (i < 0) return s; var r = s.list.splice(i, 1)[0]; s.list.splice(Math.max(0, Math.min(s.list.length, Math.floor(+at) || 0)), 0, r); return s; }
  function turn(set, id, on) { var s = clean(set); s.list.forEach(function (x) { if (x.id !== id) return; if (on) delete x.off; else x.off = 1; }); return s; }
  function rename(set, key, label, o) {
    o = o || {}; var s = clean(set), W = WORDS[lang(o)], t = tidy(label), h = header(t), c = s.cols.filter(function (x) { return x.key === key; })[0], hit; if (!c) return { set: s, why: "" };
    if (!h) return { set: s, why: W.why.name };
    if (said(label).length > MOST.label) return { set: s, why: fill(W.why.long, { a: said(label).slice(0, 30) + "\u2026", n: MOST.label }) };
    hit = s.cols.filter(function (x) { return x !== c && header(x.label) === h; })[0] || list(isObj(o.me) ? o.me.cols : null).filter(function (m) { return isObj(m) && header(m.label) === h; })[0];
    if (hit) return { set: s, why: fill(W.why.taken, { a: hit.label }) };
    c.label = t; return { set: s, why: "" };
  }

  // ---- reading a table: one column's cells, by what the column is
  function reader(T, key) {
    var cols = list(T.cols), rows = list(T.rows), at = T.at && has(T.at, key) ? T.at[key] : cols.indexOf(key), own = T.vals && has(T.vals, key) ? list(T.vals[key]) : null; if (at < 0 && !own) return null;
    var names = T.dims && has(T.dims, key) && Array.isArray(T.dims[key]) ? T.dims[key] : null, mon = !!T.month && key === T.month, months = mon && Array.isArray(T.months) ? T.months : null;
    var fig = !names && !mon && (list(T.sums).indexOf(key) >= 0 || !!own), day = own || fig || !P.sources ? -1 : P.sources.dayAt(T, key), kind = mon || (names && day >= 0) ? "m" : names ? "d" : fig ? "s" : ""; if (!kind) return null;
    var cell = function (i) { var v = own ? own[i] : rows[i] ? rows[i][at] : null; return Array.isArray(v) ? v[0] : v; };
    var ix = function (i) { var v = cell(i); return typeof v === "number" && v >= 0 && v < names.length ? v : -1; };
    var when = function (i) {
      var d = day >= 0 && rows[i] ? rows[i][day] : null, v; if (fin(d)) { d = Math.floor(d); return [d, d]; }
      v = cell(i); if (months) v = typeof v === "number" ? months[v] : v; else if (names) v = typeof v === "number" ? names[v] : null;
      return span(v, true);
    };
    return { key: key, kind: kind, names: names, n: rows.length, ix: ix, when: when, fig: function (i) { var v = cell(i); return fin(v) ? v : null; },
      show: function (i) { var x; if (kind === "s") return this.fig(i); if (kind === "d") { x = ix(i); return x < 0 ? "" : String(names[x] == null ? "" : names[x]); } x = when(i); return !x ? "" : x[0] === x[1] ? iso(x[0]) : iso(x[0]).slice(0, 7); } };
  }
  // a condition on a column of the table itself -> { fn(i), blank (what a row with no cell answers), of(v) (a figure's answer), rd } | { why }
  function local(T, c, emp) {
    var rd = reader(T, c.col), op = BY[c.op], neg = has(NEG, c.op), base = neg ? NEG[c.op] : c.op, y, pos, blank, lv, set = {}, a, b;
    if (!rd) return { why: "gone" };
    y = fits(c, rd.kind); if (y) return { why: y, b: c.op };
    blank = (base === "empty") !== neg;
    if (rd.kind === "d") {
      lv = low(c.v); list(c.list).forEach(function (x) { set["k" + low(x)] = 1; });
      var ok = rd.names.map(function (nm) {
        nm = String(nm == null ? "" : nm); var said = emp ? !emp(nm) : nm.trim() !== "", t = low(nm);
        var p = base === "empty" ? !said : base === "is" ? t === lv : base === "in" ? set["k" + t] === 1 : base === "has" ? t.indexOf(lv) >= 0 : base === "starts" ? t.slice(0, lv.length) === lv : t.slice(t.length - lv.length) === lv;
        return p !== neg;
      });
      return { rd: rd, blank: blank, fn: function (i) { var x = rd.ix(i); return x < 0 ? blank : ok[x]; } };
    }
    if (rd.kind === "s") {
      a = c.v; b = c.v2;
      pos = base === "empty" ? function () { return false; } : base === "is" ? function (v) { return v === a; } : base === "over" ? function (v) { return v > a; } : base === "under" ? function (v) { return v < a; } : base === "least" ? function (v) { return v >= a; } : base === "most" ? function (v) { return v <= a; } : function (v) { return v >= a && v <= b; };
      var of = function (v) { return (v === null ? base === "empty" : pos(v)) !== neg; };
      return { rd: rd, blank: blank, of: of, fn: function (i) { return of(rd.fig(i)); } };
    }
    a = span(c.v); b = span(c.v2);
    pos = base === "empty" ? function () { return false; } : base === "is" ? function (r) { return r[0] >= a[0] && r[1] <= a[1]; } : base === "before" ? function (r) { return r[1] < a[0]; } : base === "after" ? function (r) { return r[0] > a[1]; } : function (r) { return r[0] >= a[0] && r[1] <= b[1]; };
    return { rd: rd, blank: blank, fn: function (i) { var r = rd.when(i); return (r === null ? base === "empty" : pos(r)) !== neg; } };
  }
  // the other source of a pair, walked once a pair and column: the values it holds, each value's first row, each value's figures added up
  function far(ctx, src, bKey, figKey) {
    var id = src + "\u0001" + bKey + "\u0001" + (figKey || ""), got = ctx.cache[id]; if (got) return got;
    var tab = ctx.L.tabs[src], T = tab && tab.table, rb = T ? reader(T, bKey) : null, rf = T && figKey ? reader(T, figKey) : null; if (!rb || rb.kind !== "d" || (figKey && !rf)) return null;
    var keys = rb.names.map(function (nm) { nm = String(nm == null ? "" : nm); return (ctx.emp ? ctx.emp(nm) : nm.trim() === "") ? null : low(nm); }), first = new Map(), sum = new Map(), i, x, k, v;
    for (i = 0; i < rb.n; i++) { x = rb.ix(i); k = x < 0 ? null : keys[x]; if (k === null) continue; if (!first.has(k)) first.set(k, i); if (rf) { v = rf.fig(i); if (v !== null) sum.set(k, (sum.get(k) || 0) + v); } }
    return (ctx.cache[id] = { first: first, sum: sum, T: T });
  }
  function compile(c, ctx) {
    var L = ctx.L, T = ctx.T, emp = ctx.emp, p, ra, F, keys, ok, inner, neg, blank;
    var mine = function (nm) { nm = String(nm == null ? "" : nm); return (emp ? emp(nm) : nm.trim() === "") ? null : low(nm); };
    var seen = function (id, label, show) { if (!ctx.reads.some(function (r) { return r.id === id; })) ctx.reads.push({ id: id, label: label, show: show }); };
    if (BY[c.op][2] === "src") {
      ra = reader(T, c.col); if (!ra) return { why: "gone" }; if (ra.kind !== "d") return { why: "fit", a: (L.mine[c.col] || {}).label || c.col, b: c.op };
      p = pairOf(L, c.src, c.col, c.to); F = p ? far(ctx, c.src, p.b) : null; if (!F) return { why: "link", a: (L.mine[c.col] || {}).label || c.col, b: there(L, c.src, (L.mine[c.col] || {}).label, c.to) };
      neg = c.op === "lost"; ok = ra.names.map(function (nm) { var k = mine(nm); return (k !== null && F.first.has(k)) !== neg; });
      seen(c.col, (L.mine[c.col] || {}).label || c.col, function (i) { return ra.show(i); });
      return { fn: function (i) { var x = ra.ix(i); return x < 0 ? neg : ok[x]; } };
    }
    if (linked(c)) {
      p = pairOf(L, c.src, c.by, c.to); ra = p ? reader(T, p.a) : null; F = p && ra && ra.kind === "d" ? far(ctx, c.src, p.b) : null; if (!F) return { why: "link", a: (L.mine[c.by] || {}).label || c.col, b: there(L, c.src, (L.mine[c.by] || {}).label, c.to) };
      inner = local(F.T, c, emp); if (inner.why) return { why: inner.why, a: colOf(L, c).label || c.col, b: c.op };
      keys = ra.names.map(mine); var label = colOf(L, c).label || c.col, id = c.src + "\u0001" + p.a + "\u0001" + c.col;
      if (inner.rd.kind === "s") {
        F = far(ctx, c.src, p.b, c.col); var tot = keys.map(function (k) { return k !== null && F.sum.has(k) ? F.sum.get(k) : null; });
        ok = tot.map(inner.of); blank = inner.of(null); seen(id, label, function (i) { var x = ra.ix(i); return x < 0 ? null : tot[x]; });
      } else {
        var row = keys.map(function (k) { return k !== null && F.first.has(k) ? F.first.get(k) : -1; });
        ok = row.map(function (j) { return j < 0 ? inner.blank : inner.fn(j); }); blank = inner.blank; seen(id, label, function (i) { var x = ra.ix(i); return x < 0 || row[x] < 0 ? "" : inner.rd.show(row[x]); });
      }
      return { fn: function (i) { var x = ra.ix(i); return x < 0 ? blank : ok[x]; } };
    }
    inner = local(T, c, emp); if (inner.why) return { why: inner.why, a: (L.mine[c.col] || {}).label || c.col, b: c.op };
    seen(c.col, (L.mine[c.col] || {}).label || c.col, function (i) { return inner.rd.show(i); });
    return inner;
  }
  function build(node, ctx) {
    var parts = [], i, b, n, bad = null;
    if (!node.of) return compile(node, ctx);
    for (i = 0; i < node.of.length; i++) { b = build(node.of[i], ctx); if (b.why) { bad = bad || b; continue; } parts.push(b.fn); }
    if (bad) return bad; n = parts.length;
    if (n === 1) return { fn: parts[0] };
    return { fn: node.join === "or" ? function (r) { for (var j = 0; j < n; j++) if (parts[j](r)) return true; return false; } : function (r) { for (var j = 0; j < n; j++) if (!parts[j](r)) return false; return true; } };
  }
  function context(T, o) { return { T: T, L: lite(o, T), cache: {}, reads: [], emp: P.profile && P.profile.empty }; }
  function sayWhy(b, W) { return fill(W.why[b.why] || "", { a: b.a || "", b: has(W.op, String(b.b)) ? W.op[b.b] : b.b || "" }); }

  // ---- the rules run over a table, in their order
  function run(T, set, o) {
    T = isObj(T) ? T : {}; o = o || {}; var s = clean(set), n = list(T.rows).length, ctx = context(T, o), W = ctx.L.W, cols = {}, rules = [];
    s.cols.forEach(function (c) { cols[c.key] = { key: c.key, label: c.label, by: c.by, w: typeof Int32Array === "function" ? new Int32Array(n) : null, vs: [], at: {}, n: 0, rules: [] }; if (!cols[c.key].w) { cols[c.key].w = []; for (var i = 0; i < n; i++) cols[c.key].w.push(0); } });
    s.list.forEach(function (r) {
      if (r.off) { rules.push({ id: r.id, off: true, n: 0, wrote: {}, why: "" }); return; }
      var b = build(r.when, ctx), wrote = {}, hit = 0, i, j, t; if (b.why) { rules.push({ id: r.id, off: false, n: 0, wrote: {}, why: sayWhy(b, W) }); return; }
      var tg = r.then.map(function (x) {
        var c = cols[x.to], k = (typeof x.v) + ":" + (x.do === "mark" ? "" : x.v); c.rules.push(r.id); wrote[x.to] = 0;
        if (!has(c.at, k)) { c.vs.push(x.do === "mark" ? 1 : x.v); c.at[k] = c.vs.length; }
        return { c: c, v: c.at[k] };
      });
      for (i = 0; i < n; i++) if (b.fn(i)) { hit++; for (j = 0; j < tg.length; j++) { t = tg[j]; if (t.c.w[i] === 0) { t.c.w[i] = t.v; wrote[t.c.key]++; t.c.n++; } } }
      rules.push({ id: r.id, off: false, n: hit, wrote: wrote, why: "" });
    });
    return { n: n, rules: rules, cols: s.cols.map(function (k) {
      var c = cols[k.key], out = { key: c.key, label: c.label, by: c.by, kind: "dim", n: c.n, rules: c.rules }, i, vals = new Array(n), figs = c.by === "set" && c.vs.length > 0 && c.vs.every(fin);
      if (figs) { out.kind = "sum"; for (i = 0; i < n; i++) vals[i] = c.w[i] ? c.vs[c.w[i] - 1] : null; }
      else if (c.by === "mark") { out.names = [text(o.no, 60) || W.no, text(o.yes, 60) || W.yes]; for (i = 0; i < n; i++) vals[i] = c.w[i]; }
      else { var ix = [0], seen = {}; out.names = [""]; c.vs.forEach(function (v) { var t = "k" + v; if (!has(seen, t)) { seen[t] = out.names.length; out.names.push(String(v)); } ix.push(seen[t]); }); for (i = 0; i < n; i++) vals[i] = ix[c.w[i]]; }      // 5 and "5" are one name
      out.vals = vals; return out;
    }) };
  }
  // a rule tried before it is kept: how many rows, the first three with what its conditions read, what it adds
  function tryOn(T, set, d, o) {
    T = isObj(T) ? T : {}; o = o || {}; var s = clean(set), n = list(T.rows).length, ctx = context(T, o), out = { n: 0, of: n, eg: [], adds: [], why: "" }, r = loose(d, s), i;
    out.why = why(d, { lang: o.lang, me: ctx.L.me, others: ctx.L.hs, set: s }); if (out.why) return out;
    var b = build(tree(r.when), ctx); if (b.why) { out.why = sayWhy(b, ctx.L.W); return out; }
    for (i = 0; i < n; i++) if (b.fn(i)) { out.n++; if (out.eg.length < 3) out.eg.push({ row: i, cells: ctx.reads.map(function (x) { return { id: x.id, label: x.label, v: x.show(i) }; }) }); }
    r.then.forEach(function (x) {
      var label = x.do === "mark" ? x.as : x.do === "set" ? x.col : "", c = x.do === "group" ? s.cols.filter(function (k) { return k.by === "group"; })[0] : s.cols.filter(function (k) { return header(k.label) === header(label); })[0];
      out.adds.push({ label: c ? c.label : label || ctx.L.W.group, by: x.do, fresh: !c });
    });
    return out;
  }
  function line(t, o) {
    o = o || {}; var W = WORDS[lang(o)], l = lang(o), count = typeof o.count === "function" ? o.count : function (n) { return num(n, l); }; if (!isObj(t) || t.why) return isObj(t) ? String(t.why) : "";
    var out = [t.n === 0 ? W.tried.n0 : t.n === 1 ? W.tried.n1 : fill(W.tried.n, { n: count(t.n) })];
    list(t.adds).forEach(function (a) { out.push(fill(!a.fresh ? W.tried.into : a.by === "mark" ? W.tried.mark : W.tried.add, { a: a.label, y: text(o.yes, 60) || W.yes, x: text(o.no, 60) || W.no })); });
    return out.join(" ");
  }

  // ---- a rule as a sentence of chosen words, both ways
  function stems(s) { return P.phrase.words(s).map(function (w) { return w.s; }); }
  var LEX = {};
  function lex(l) { var W = WORDS[l]; return LEX[l] || (LEX[l] = { and: stems(W.and), or: stems(W.or), then: stems(W.then), when: stems(W.when), to: stems(W.to), by: stems(W.by), ops: OPS.map(function (p) { return { s: stems(W.op[p[0]]), op: p[0] }; }), dos: DOS.map(function (k) { return { s: stems(W.does[k]), k: k }; }) }); }
  var QUOTED = /^"((?:[^"]|"")*)"$/;
  function unq(s) { var m = QUOTED.exec(s); return m ? m[1].replace(/""/g, "\"") : s; }
  // a value as the sentence writes it: in quotes where its own words could be read as the sentence's ("Not started" after "is", a
  // name that holds "and", a bracket, a comma), so that every sentence said is read back as the very rule
  function written(v, l, op, where) {
    v = String(v); var X = lex(l), vs = stems(v), os = op ? X.ops.filter(function (o) { return o.op === op; })[0].s : null;
    var risky = !vs.length || /["(),;]|^:/.test(v) || vs.some(function (s) { return s === X.and[0] || s === X.or[0] || (where === "c" && s === X.then[0]) || (where === "to" && s === X.to[0]); })
      || (!!os && X.ops.some(function (o) { return o.s.length > os.length && o.s[os.length] === vs[0] && o.s.slice(0, os.length).join(" ") === os.join(" "); })) || (where === "v" && unnum(v, l) !== null);
    return risky ? "\"" + v.replace(/"/g, "\"\"") + "\"" : v;
  }
  function at(t, path) { var n = t, p = String(path).split("."), i; if (path === "") return t; for (i = 0; i < p.length; i++) { if (!n || !n.of || !/^\d+$/.test(p[i])) return null; n = n.of[+p[i]]; } return n || null; }
  function shown(c, v, k, L, o) { return v === "" || v == null ? "\u2026" : fin(v) ? (typeof o.figure === "function" ? String(o.figure(c.col, v)) : num(v, L.l)) : k === "m" ? String(v) : written(v, L.l, c.op, "c"); }
  function say(d, o) {
    o = o || {}; var r = loose(d, o.set), L = lite(o), W = L.W, a = [{ t: W.when + " " }], b = [{ t: W.then + " " }];
    function one(c, path) {
      var k = L.me ? colOf(L, c) : {}, label = k.label || c.col, takes = BY[c.op][2], col = { part: "c:" + path + ":col", id: c.col, t: label }, p;
      if (linked(c)) { col.ref = c.src; p = L.offers[c.src]; if (c.by && p && p.on.length > 1 && L.mine[c.by]) col.t += " " + W.by + " " + L.mine[c.by].label; }
      a.push(col, { t: " " }, { part: "c:" + path + ":op", id: c.op, t: W.op[c.op] }); if (takes === 0) return;
      a.push({ t: " " });
      if (takes === "src") { p = { part: "c:" + path + ":v", id: c.src || "", t: c.src ? there(L, c.src, k.label, c.to) : "\u2026" }; if (c.to) p.ref = c.to; a.push(p); }
      else if (takes === "list") a.push({ part: "c:" + path + ":v", t: c.list.length ? c.list.map(function (v) { return written(v, L.l, c.op, "c"); }).join(", ") : "\u2026" });
      else { a.push({ part: "c:" + path + ":v", t: shown(c, c.v, k.k, L, o) }); if (takes === 2) a.push({ t: " " + W.and + " " }, { part: "c:" + path + ":v2", t: shown(c, c.v2, k.k, L, o) }); }
    }
    function grp(g, path) {
      g.of.forEach(function (x, i) {
        var p = path === "" ? String(i) : path + "." + i; if (i) a.push({ t: " " }, { part: "j:" + path, id: g.join, t: W[g.join] }, { t: " " });
        if (x.of) { a.push({ t: "(" }); grp(x, p); a.push({ t: ")" }); } else one(x, p);
      });
    }
    grp(r.when, "");
    r.then.forEach(function (x, i) {
      if (i) b.push({ t: " " + W.and + " " });
      b.push({ part: "t:" + i + ":do", id: x.do, t: W.does[x.do] }, { t: " " });
      if (x.do === "mark") b.push({ part: "t:" + i + ":as", t: x.as ? written(x.as, L.l, null, "t") : "\u2026" });
      else if (x.do === "set") b.push({ part: "t:" + i + ":col", t: x.col ? written(x.col, L.l, null, "to") : "\u2026" }, { t: " " + W.to + " " }, { part: "t:" + i + ":v", t: x.v === "" ? "\u2026" : fin(x.v) ? num(x.v, L.l) : written(x.v, L.l, null, "v") });
      else b.push({ part: "t:" + i + ":v", t: x.v ? written(x.v, L.l, null, "t") : "\u2026" });
    });
    var txt = function (ps) { return ps.map(function (p) { return p.t; }).join(""); };
    return { lines: [a, b], text: txt(a) + ", " + txt(b) };
  }
  // a condition's values made to fit what its column and its word take
  function refit(c, k) {
    var takes = BY[c.op][2], ok = function (v) { return k === "s" ? (fin(v) ? v : "") : k === "m" ? (span(v) ? v : "") : v == null || fin(v) ? "" : v; };
    if (takes === 1) { c.v = ok(c.v !== undefined && c.v !== "" ? c.v : list(c.list)[0]); delete c.v2; delete c.list; }
    else if (takes === 2) { c.v = ok(c.v); c.v2 = ok(c.v2); delete c.list; }
    else if (takes === "list") { c.list = list(c.list).length ? c.list : c.v !== undefined && c.v !== "" ? [String(c.v)] : []; delete c.v; delete c.v2; }
    else { delete c.v; delete c.v2; delete c.list; }
    if (takes !== "src" && !linked(c)) { delete c.src; delete c.by; delete c.to; }
    return c;
  }
  function choose(d, part, c, o) {
    o = o || {}; var r = loose(d, o.set), L = lite(o), id = typeof c === "string" || fin(c) ? c : isObj(c) ? c.id : undefined, ref = isObj(c) && c.ref != null ? String(c.ref) : "", typed = isObj(c) && typeof c.t === "string" ? c.t : null, m, x, k, v, f;
    var value = function (kind) { if (kind === "s") return fin(id) ? id : unnum(typed != null ? typed : id, L.l); v = said(typed != null ? typed : id); return kind === "m" ? (span(v) ? v : null) : v || null; };
    if ((m = /^c:([\d.]+):(col|op|v|v2)$/.exec(String(part)))) {
      x = at(r.when, m[1]); if (!x || x.of || !L.me) return null;
      if (m[2] === "col") {
        if (ref) { if (!pairOf(L, ref, null) || BY[x.op][2] === "src") { if (!pairOf(L, ref, null)) return null; x.op = "is"; } x.src = ref; x.col = String(id); delete x.by; delete x.to; }
        else { x.col = String(id); if (linked(x)) { delete x.src; delete x.by; delete x.to; } else if (x.src) { f = pairOf(L, x.src, x.col) ? x.src : (L.hs.filter(function (h) { return pairOf(L, h.id, x.col); })[0] || {}).id; if (f) { x.src = f; x.to = pairOf(L, f, x.col).b; } else { x.op = "is"; delete x.src; delete x.to; } } }
        k = colOf(L, x); if (k.why) return null; if (BY[x.op][1].indexOf(k.k) < 0) x.op = "is"; refit(x, k.k);
      } else if (m[2] === "op") {
        if (!has(BY, String(id))) return null; k = colOf(L, x); if (k.why && k.why !== "link") return null;
        if (BY[id][2] === "src") { if (linked(x)) return null; f = x.src && pairOf(L, x.src, x.col) ? x.src : (L.hs.filter(function (h) { return pairOf(L, h.id, x.col); })[0] || {}).id; if (!f) return null; x.src = f; x.to = pairOf(L, f, x.col).b; x.op = id; k = colOf(L, x); }
        else { if (BY[x.op][2] === "src") { delete x.src; delete x.to; } x.op = id; k = colOf(L, x); }
        if (k.why || BY[id][1].indexOf(k.k) < 0) return null; refit(x, k.k);
      } else {
        k = colOf(L, x); f = BY[x.op][2]; if (k.why && !(f === "src" && k.why === "link")) return null;
        if (f === "src") { v = m[2] === "v" ? pairOf(L, String(id), x.col, ref || null) : null; if (!v) return null; x.src = String(id); x.to = v.b; }
        else if (f === "list") { if (m[2] !== "v") return null; x.list = texts(isObj(c) && Array.isArray(c.list) ? c.list : String(typed != null ? typed : id == null ? "" : id).split(","), 1e9, true); if (!x.list.length || x.list.length > MOST.list) return null; }
        else if (f === 0 || (m[2] === "v2" && f !== 2)) return null;
        else { v = value(k.k); if (v === null) return null; x[m[2]] = v; }
      }
    } else if ((m = /^j:([\d.]*)$/.exec(String(part)))) { x = at(r.when, m[1]); if (!x || !x.of || (id !== "and" && id !== "or")) return null; x.join = id; }
    else if ((m = /^t:(\d+):(do|as|col|v)$/.exec(String(part)))) {
      x = r.then[+m[1]]; if (!x) return null;
      if (m[2] === "do") {
        if (DOS.indexOf(id) < 0 || (id === "group" && r.then.some(function (y) { return y !== x && y.do === "group"; }))) return null;
        v = x.do === "mark" ? x.as : x.do === "set" ? x.col : ""; f = x.do === "mark" ? "" : x.v;
        r.then[+m[1]] = id === "mark" ? { do: "mark", as: v || (fin(f) ? "" : f) } : id === "set" ? { do: "set", col: v, v: f } : { do: "group", v: fin(f) ? String(f) : f || v };
      } else if (m[2] === "as" && x.do === "mark") { v = named(typed != null ? typed : id); if (!v) return null; x.as = v; }
      else if (m[2] === "col" && x.do === "set") { v = named(typed != null ? typed : id); if (!v) return null; x.col = v; }
      else if (m[2] === "v" && x.do !== "mark") { v = fin(id) ? id : typed != null && x.do === "set" && unnum(typed, L.l) !== null ? unnum(typed, L.l) : said(typed != null ? typed : id); if (v === "") return null; x.v = x.do === "group" ? String(v) : v; }
      else return null;
    } else return null;
    return loose(r);
  }
  function choices(d, part, o) {
    o = o || {}; var r = loose(d, o.set), L = lite(o), W = L.W, out = [], m, x, ok = function (c) { return !!choose(r, part, c, o); }, s = isObj(o.set) ? clean(o.set) : { cols: [], list: [] };
    if ((m = /^c:([\d.]+):(col|op|v|v2)$/.exec(String(part)))) {
      x = at(r.when, m[1]); if (!x || x.of || !L.me) return out;
      if (m[2] === "col") {
        L.me.cols.forEach(function (c) { if (isObj(c) && KIND[c.kind] && ok(c.key)) out.push({ id: c.key, t: c.label }); });
        L.hs.forEach(function (h) { if (pairOf(L, h.id, null)) h.cols.forEach(function (c) { if (isObj(c) && KIND[c.kind] && ok({ id: c.key, ref: h.id })) out.push({ id: c.key, ref: h.id, t: h.title + W.dot + c.label }); }); });
      } else if (m[2] === "op") OPS.forEach(function (p) { if (ok(p[0])) out.push({ id: p[0], t: W.op[p[0]] }); });
      else if (BY[x.op][2] === "src") L.hs.forEach(function (h) { (L.offers[h.id] ? L.offers[h.id].on : []).forEach(function (p) { if (p.a === x.col) out.push({ id: h.id, ref: p.b, t: there(L, h.id, (L.mine[x.col] || {}).label, p.b) }); }); });
      else if (!linked(x) && o.profile && o.profile.by && o.profile.by[x.col] && /^(is|not|in|out)$/.test(x.op)) list(o.profile.by[x.col].all).slice(0, MOST.list).forEach(function (t) { out.push({ id: String(t.name), t: String(t.name) }); });
    } else if (/^j:/.test(String(part))) ["and", "or"].forEach(function (j) { if (ok(j)) out.push({ id: j, t: W[j] }); });
    else if ((m = /^t:(\d+):(do|as|col|v)$/.exec(String(part)))) {
      x = r.then[+m[1]]; if (!x) return out;
      if (m[2] === "do") DOS.forEach(function (k) { if (ok(k)) out.push({ id: k, t: W.does[k] }); });
      else if (m[2] === "v" && x.do === "group") s.list.forEach(function (q) { q.then.forEach(function (t) { if (t.do === "group" && !out.some(function (y) { return y.id === t.v; })) out.push({ id: t.v, t: t.v }); }); });
      else if (m[2] !== "v") s.cols.forEach(function (c) { if (c.by === x.do && c.by !== "group") out.push({ id: c.label, t: c.label }); });
    }
    return out;
  }
  function firstCond(L) { var c = L.me ? L.me.cols.filter(function (x) { return isObj(x) && KIND[x.kind]; })[0] : null; return c ? refit({ col: c.key, op: "is" }, KIND[c.kind]) : null; }
  function blank(o) { var c = firstCond(lite(o)); return loose({ when: { join: "and", of: c ? [c] : [] }, then: [{ do: "mark", as: "" }] }); }
  function more(d, what, o) {
    o = o || {}; var r = loose(d, o.set), c = firstCond(lite(o));
    if (what === "t") { if (r.then.length >= MOST.then) return null; r.then.push({ do: "mark", as: "" }); return r; }
    if (!c || flat(r.when).length >= MOST.conds) return null;
    r.when.of.push(what === "g" ? { join: r.when.join === "and" ? "or" : "and", of: [c] } : c); return loose(r);
  }
  function less(d, part, o) {
    var r = loose(d, o && o.set), m, p, g;
    if ((m = /^t:(\d+)/.exec(String(part)))) { if (!r.then[+m[1]]) return null; r.then.splice(+m[1], 1); return r; }
    if (!(m = /^c:([\d.]+)/.exec(String(part))) || !at(r.when, m[1])) return null;
    p = m[1].split("."); g = p.length > 1 ? at(r.when, p.slice(0, -1).join(".")) : r.when; g.of.splice(+p[p.length - 1], 1); return loose(r);
  }
  // a sentence read back into a rule: the phrase reader's words and stems, the longest name wins at each place
  function read(txt, o) {
    o = o || {}; txt = String(txt == null ? "" : txt); var PH = P.phrase, L = lite(o), W = L.W, X = lex(L.l), ws = PH.words(txt), not = [], st = stems, qs = [], QRE = /"((?:[^"]|"")*)"/g, qm;
    // a value in quotes is one word of the sentence, never read as the sentence's own
    while ((qm = QRE.exec(txt))) qs.push({ t: qm[0], s: "\u0001" + qs.length, at: qm.index, end: QRE.lastIndex });
    if (qs.length) ws = ws.filter(function (w) { return !qs.some(function (q) { return w.at >= q.at && w.end <= q.end; }); }).concat(qs).sort(function (a, b) { return a.at - b.at; });
    var hit = function (p, a) { if (!a.length || p + a.length > ws.length) return false; for (var i = 0; i < a.length; i++) if (ws[p + i].s !== a[i]) return false; return true; };
    var best = function (p, es) { var b = null; es.forEach(function (e) { if (hit(p, e.s) && (!b || e.s.length > b.s.length)) b = e; }); return b; };
    var AND = X.and, OR = X.or, THEN = X.then, WHEN = X.when, TO = X.to, BYW = X.by, cols = [], ops = X.ops, dos = X.dos;
    if (L.me) L.me.cols.forEach(function (c) { if (isObj(c) && KIND[c.kind]) cols.push({ s: st(c.label), col: c.key, k: KIND[c.kind] }); });
    L.hs.forEach(function (h) { if (pairOf(L, h.id, null)) h.cols.forEach(function (c) { if (isObj(c) && KIND[c.kind]) cols.push({ s: st(h.title).concat(st(c.label)), col: c.key, src: h.id, k: KIND[c.kind] }); }); });
    var srcs = L.hs.map(function (h) { return { s: st(h.title), id: h.id }; }), end = ws.length, i, p = 0, seq = [], deep = 0, then = [];
    var gap = function (a, b) { return txt.slice(a < 0 ? 0 : ws[a].end, b >= ws.length ? txt.length : ws[b].at); };      // what stands between two words
    var raw = function (a, b, stop) { var s = txt.slice(a === 0 ? 0 : ws[a - 1].end, b >= ws.length ? txt.length : ws[b].at).replace(/^[\s:]+/, "").replace(/[\s,;]+$/, ""), t = s.replace(/[\s)]+$/, ""); return stop && /\)$/.test(s) && (QUOTED.test(t) || s.indexOf("(") < 0) ? t : s; };
    var items = function (s) { var out = [], re = /\s*(?:("(?:[^"]|"")*")|([^,]*))\s*(?:,|$)/g, m; while ((m = re.exec(s)) && m[0] !== "") { out.push(m[1] != null ? unq(m[1]) : m[2].trim()); if (re.lastIndex >= s.length) break; } return out; };
    var joinAt = function (q) { return q < end && (hit(q, AND) || hit(q, OR)) && (!!best(q + 1, cols) || /\(/.test(gap(q, q + 1))); };
    var stop = function (q) { return q >= end || hit(q, THEN) || joinAt(q); };      // where a value ends: a join before a column's name, the sentence's then
    if (hit(0, WHEN)) p = WHEN.length;
    while (p < end) {
      // a column's name comes first where one is due: a header may hold "and", "or" or "then" ("Now and then") and is read as said
      var due = !seq.length || !!seq[seq.length - 1].j || seq[seq.length - 1] === "(", named = due && best(p, cols);
      if (hit(p, THEN) && !named) { end = p; break; }
      if ((hit(p, AND) || hit(p, OR)) && !named && (seq.length || joinAt(p))) { if (!due) seq.push({ j: hit(p, AND) ? "and" : "or" }); p++; continue; }
      if (/\(/.test(gap(p - 1, p)) && deep === 0) { seq.push("("); deep = 1; }
      var e = best(p, cols), c, q, f, k, v, z;
      if (!e) { not.push(ws[p].t); p++; continue; }
      p += e.s.length; c = { col: e.col }; if (e.src) { c.src = e.src; if (hit(p, BYW) && (f = best(p + BYW.length, cols.filter(function (x) { return !x.src && pairOf(L, e.src, x.col); })))) { c.by = f.col; p += BYW.length + f.s.length; } f = pairOf(L, e.src, c.by); if (f) { c.by = f.a; c.to = f.b; } }
      f = best(p, ops.filter(function (x) { return BY[x.op][1].indexOf(e.k) >= 0 && !(e.src && BY[x.op][2] === "src"); })); if (!f) { if (p < end && !hit(p, THEN)) not.push(ws[p].t); while (!stop(p)) p++; continue; }
      p += f.s.length; c.op = f.op; k = BY[c.op][2]; q = p;
      if (k === "src") { z = best(p, srcs); if (z) { c.src = z.id; p += z.s.length; f = best(p, L.tabs[z.id].heads.cols.filter(isObj).map(function (x) { return { s: st(x.label), col: x.key }; })); if (f) { c.to = f.col; p += f.s.length; } else if ((f = pairOf(L, z.id, c.col))) c.to = f.b; q = p; } else { while (!stop(q)) q++; not.push(raw(p, q, deep)); p = q; continue; } }
      else if (k !== 0) {
        while (!stop(q) && !(q > p && /\)/.test(gap(q - 1, q)))) q++;
        v = raw(p, q, deep);
        if (k === 2) { for (i = p + 1, z = -1; i < q; i++) if (hit(i, AND)) { z = i; break; } if (z < 0) { not.push(v); p = q; continue; } c.v = unq(raw(p, z)); c.v2 = unq(raw(z + 1, q, deep)); if (e.k === "s") { c.v = unnum(c.v, L.l); c.v2 = unnum(c.v2, L.l); } if (c.v === null || c.v2 === null) { not.push(v); p = q; continue; } }
        else if (k === "list") c.list = items(v);
        else { c.v = e.k === "s" ? unnum(unq(v), L.l) : unq(v); if (c.v === null) { not.push(v); p = q; continue; } }
        p = q;
      }
      if (!cond(c, true)) { not.push(raw(p - 1, p)); continue; }
      seq.push({ c: c });      // as it was written: what a limit would cut is said by `why`, never dropped here
      if (deep && /\)/.test(gap(p - 1, p))) { seq.push(")"); deep = 0; }
    }
    // the sequence as a tree: a bracket is a group; "and" joins tighter than "or"; a third level is not read
    var top = [], cur = top, deepOk = true;
    seq.forEach(function (x) { if (x === "(") { cur = []; top.push({ g: cur }); } else if (x === ")") cur = top; else cur.push(x); });
    var fold = function (items) {
      var runs = [[]], joins = {}; items.forEach(function (x) { if (x.j) { joins[x.j] = 1; if (x.j === "or") runs.push([]); } else runs[runs.length - 1].push(x.g ? fold(x.g) : x.c); });
      runs = runs.filter(function (a) { return a.length; }); if (!joins.or || runs.length < 2) return { join: joins.or ? "or" : "and", of: runs[0] || [] };
      return { join: "or", of: runs.map(function (a) { return a.length === 1 ? a[0] : { join: "and", of: a }; }) };
    };
    var whenT = fold(top), depth = function (n) { return n.of ? 1 + Math.max.apply(null, [0].concat(n.of.map(depth))) : 0; }; if (depth(whenT) > 2) deepOk = false;
    p = end + THEN.length;
    while (p < ws.length) {
      if (then.length && hit(p, AND)) { p++; continue; }
      var dd = best(p, dos), qq, r1; if (!dd) { not.push(ws[p].t); p++; continue; }
      p += dd.s.length; qq = p; while (qq < ws.length && !(hit(qq, AND) && best(qq + 1, dos))) qq++;
      if (dd.k === "set") { for (i = p + 1, z = -1; i < qq; i++) if (hit(i, TO)) { z = i; break; } if (z < 0) { not.push(raw(p, qq)); p = qq; continue; } r1 = raw(z + 1, qq); then.push({ do: "set", col: unq(raw(p, z)), v: !QUOTED.test(r1) && unnum(r1, L.l) !== null ? unnum(r1, L.l) : unq(r1) }); }
      else then.push(dd.k === "mark" ? { do: "mark", as: unq(raw(p, qq)) } : { do: "group", v: unq(raw(p, qq)) });
      p = qq;
    }
    var asRead = { when: whenT, then: then }, out = loose(asRead), y = deepOk ? why(asRead, o) : W.why.deep;
    return { rule: flat(out.when).length || out.then.length ? out : null, not: not.filter(function (x) { return x; }), why: y, ok: !y && !not.length && end < ws.length };
  }
  P.judge = { OPS: OPS, DOS: DOS, LANGS: LANGS, MOST: MOST, clean: clean, heads: heads, blank: blank, more: more, less: less, why: why, keep: keep, draft: draft, drop: drop, move: move, turn: turn, rename: rename, run: run, tryOn: tryOn, line: line, say: say, choices: choices, choose: choose, read: read };
})();
/*>app*/
