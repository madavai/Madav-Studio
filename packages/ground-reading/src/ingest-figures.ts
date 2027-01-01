// What a cell's words mean: a figure in any of the ways people write one, its unit and its currency, a month, a day; which row holds the names a reader looks for, in the
// company's own words too; and how a cell shows what it holds in its own sheet, so that a name is written as it stands there.
// One closed function, made once by `fileReader` (`ingest.ts`). What one reading of a named file was told and saw stands in `MATCH`: the old script sets it and reads it.
import type { AskedLater, fileCells, Loose, Raw } from './ingest-cells.ts';
import type { ReaderAsk } from './ingest.ts';

export function fileFigures(ask: ReaderAsk, cells: ReturnType<typeof fileCells>, later: AskedLater) {
  const {
    clean, Unreadable, has, fact, RULED, isNum, PLAIN, entire, round, saysIn, I_MON3, coveredIn,
  } = cells;
  // ---- finding the columns
  function squeeze(s: Raw) { return s.toLowerCase().replace(/[^a-z0-9]+/g, ""); }
  // Columns a reader matched by hand. `MATCH.told`
  // is { the header's name, squeezed: a field's key, or "" for a column to leave alone }, set only while one file is read; a field
  // matched by hand is taken from that column alone. `MATCH.seen` is the header row the last read stood on, for the window that matches.
  var MATCH: { told: Raw; seen: Raw } = { told: null, seen: null };
  function seenOf(table: Raw, ri: Raw, row: Raw, col: Raw) {
    var labels = [], sample: Loose = {}, at: Loose = {}, k, ci, r;
    for (ci = 0; ci < row.length; ci++) {
      if (typeof row[ci] !== "string" || clean(row[ci]) === "") continue;
      var lb = clean(row[ci]); if (labels.indexOf(lb) >= 0) continue;
      labels.push(lb); sample[lb] = [];
      for (r = ri + 1; r < table.length && r < ri + 400 && sample[lb].length < 3; r++) {
        var v = table[r] ? table[r][ci] : null; if (v === null || v === undefined) continue;
        v = clean(String(v)); if (v !== "" && sample[lb].indexOf(v) < 0) sample[lb].push(v.length > 28 ? v.slice(0, 27) + "\u2026" : v);
      }
    }
    for (k in col) if (typeof row[col[k]] === "string") at[k] = clean(row[col[k]]);
    return { header: labels.slice(0, 200), sample: sample, col: at };
  }
  // The company's own words in a reader's columns (engine/company.py, TERMS; words in the boot script, handed to the worker
  // too): a name written "{coe}" in a field's list stands for every form the company gives that word (one and many, in English,
  // French and Spanish; "{chr} number" for the one in each language), and "the {coe}" in what a field is says the company's word.
  // The same rule stands in engine/ingest/table.py (termed): change the two together.
  function TW(s: string) { var W = ask.words(); return W ? W(s) : s; }
  function termed(fields: Raw) {
    return fields.map(function (f: Raw) {
      var more: Raw[] = [];
      f[2].forEach(function (n: Raw) {
        if (n.indexOf("{") < 0 || !ask.words()) { more.push(n); return; }
        var alone = /^\{_?[A-Za-z]+\}$/.test(n);
        ["en", "fr", "es"].forEach(function (l) { (alone ? [n, n.replace(/\{(_?)([A-Za-z]+)\}/, "{$1$2+}")] : [n]).forEach(function (x) { var w = ask.words()(x, l).toLowerCase(); if (more.indexOf(w) < 0) more.push(w); }); });
      });
      return [f[0], TW(f[1]), more];
    });
  }
  function findHeader(tables: Raw, fields: Raw, need: Raw) {                        // -> [table number, row number, {key: column}, the header's cells]
    fields = termed(fields);
    var exact: Loose = {}, other: Loose = {}, best: Raw = null, wide: Raw = null, map = MATCH.told || {}, held: Loose = {}, known: Loose = {}, ti, ri;
    fields.forEach(function (f: Raw) { known[f[0]] = 1; });
    Object.keys(map).forEach(function (k) { if (map[k] && known[map[k]]) held[map[k]] = 1; });
    fields.forEach(function (f: Raw) { exact[squeeze(f[0])] = f[0]; });
    fields.forEach(function (f: Raw) { f[2].forEach(function (nm: Raw, n: Raw) { if (!(squeeze(nm) in other)) other[squeeze(nm)] = [f[0], n]; }); });      // an earlier name is preferred
    for (ti = 0; ti < tables.length; ti++) for (ri = 0; ri < tables[ti].length && ri < 50; ri++) {
      var row = tables[ti][ri], col: Loose = {}, sure: Loose = {}, shown = [], count: Raw = 0, rank: Loose = {}, ci;
      for (ci = 0; ci < row.length; ci++) {
        if (typeof row[ci] !== "string") continue;
        var label = clean(row[ci]), tries = [squeeze(label), squeeze(label.replace(/\([^)]*\)|\[[^\]]*\]/g, ""))], t, s;
        if (label !== "") shown.push(label);
        if (Object.prototype.hasOwnProperty.call(map, tries[0])) {     // matched by hand: this column is that field, or is left alone
          var mk = map[tries[0]];
          if (mk && known[mk] && !sure[mk]) { if (!(mk in col)) count++; col[mk] = ci; sure[mk] = true; }
          continue;
        }
        for (t = 0; t < 2; t++) {
          s = tries[t];
          if (Object.prototype.hasOwnProperty.call(exact, s) && held[exact[s]]) break;
          if (Object.prototype.hasOwnProperty.call(other, s) && !Object.prototype.hasOwnProperty.call(exact, s) && held[other[s][0]]) break;
          if (Object.prototype.hasOwnProperty.call(exact, s)) { if (!sure[exact[s]]) { if (!(exact[s] in col)) count++; col[exact[s]] = ci; sure[exact[s]] = true; } break; }
          if (Object.prototype.hasOwnProperty.call(other, s)) {
            var ok = other[s][0], on = other[s][1];
            if (!sure[ok] && (!(ok in col) || on < rank[ok])) { if (!(ok in col)) count++; col[ok] = ci; rank[ok] = on; }      // "CB in EUR" before "Cost", wherever they stand
            break;
          }
        }
      }
      if (need.every(function (k: Raw) { return k in col; })) { MATCH.seen = seenOf(tables[ti], ri, row, col); return [ti, ri, col, row]; }
      if (shown.length && (best === null || count > best[0])) best = [count, shown, col];
      // the row a reader would call the header: the one with the most names known, and of those the one with the most names
      if (shown.length > 1 && (wide === null || count > wide[0] || (count === wide[0] && shown.length > wide[1]))) wide = [count, shown.length, ti, ri, row, col];
    }
    if (best === null) throw Unreadable("This file has no lines.");
    fields.forEach(function (f: Raw) {
      if (need.indexOf(f[0]) >= 0 && !(f[0] in best[2])) {
        var e: Raw = Unreadable("The column with " + f[1] + " was not found. It can be called: " + [f[0]].concat(f[2]).join(", ") + ". The columns of this file are: " + best[1].slice(0, 40).join(", ") + ".");
        if (wide) e.match = seenOf(tables[wide[2]], wide[3], wide[4], wide[5]);
        throw e;
      }
    });
    throw Unreadable("This file has no lines.");
  }
  // ---- numbers
  var EXPONENT = /^[-+]?[0-9]*\.?[0-9]+[eE][-+]?[0-9]+$/;
  var BROKEN = /[0-9][^0-9A-Za-z]*[A-Za-z][^0-9]*[0-9]/;             // letters between two groups of digits ("1 Jan 2026", "12 of 30"): no figure
  var APART = /[0-9][.,]? +(?!(?:[0-9]{2} )*[0-9]{3}(?![0-9]))[0-9]/;      // beside a word, a space that parts no thousands ("Week 3 2026", "Jan 5, 2026"): none either
  // a month's own name or its usual abbreviation, whole ("12 marks" names none): beside one figure it is a day or a month, no figure ("1 Jan", "Feb 2")
  var NAMES = "(jan|janv|january|janvier|januar|feb|fev|f\u00e9v|fevr|f\u00e9vr|february|fevrier|f\u00e9vrier|februar|mar|m\u00e4r|march|mars|m\u00e4rz|apr|avr|april|avril|may|mai|jun|june|juin|juni"
    + "|jul|july|juil|juillet|juli|aug|august|aou|ao\u00fb|aout|ao\u00fbt|sep|sept|september|septembre|oct|okt|october|octobre|oktober|nov|november|novembre|dec|d\u00e9c|dez|december|decembre|d\u00e9cembre|dezember)";
  var DAYED = new RegExp("^(?:(?:[0-9]{1,2}(?:st|nd|rd|th|er|\\.)?|[0-9]{4})[ \\-]*" + NAMES + "\\.?|" + NAMES + "\\.?[ \\-]*(?:[0-9]{1,2}(?:st|nd|rd|th)?|[0-9]{4}))$", "i"),
    SHORT = new RegExp("^" + NAMES + "\\.?[ \\-]*[0-9]{1,2}(?:st|nd|rd|th)?$", "i");      // "Jan 26": a day or a year, so it says of no column that it is a date
  // a day written with full stops ("31.12.2025", "2026.1.5"): its groups are no thousands, so it is no figure under any heading
  var DOTTED = /^(?:[0-9]{1,2}\.[0-9]{1,2}\.(?:[0-9]{4}|[0-9]{2})|[0-9]{4}\.[0-9]{1,2}\.[0-9]{1,2})(?:[ T].*)?$/;
  // a value that begins with a nought and another digit ("00012") names a thing: a SKU, an invoice, an order. A column that holds one is no figure, whatever its
  // heading; a workbook's own figure has no such nought. The same rules as engine/ingest/table.py (DOTTED, padded): change the two together
  function padded(v: string | number) { return typeof v === "string" && /^0[0-9]/.test(clean(v)); }
  // eight digits that are a day ("20251231"): a column of nothing else is days
  function packedDay(v: number | string) { var m = /^((?:19|20)[0-9]{2})([0-9]{2})([0-9]{2})$/.exec(typeof v === "number" ? String(v) : typeof v === "string" ? clean(v) : ""); return !!m && +m[2] >= 1 && +m[2] <= 12 && +m[3] >= 1 && +m[3] <= 31; }
  var WORDED = /^[-+' ]*([A-Za-z\u00c0-\u024f][^0-9]*)[0-9]/, TAILED: Raw = /([0-9])[.,]?( ?)([A-Za-z\u00c0-\u024f][A-Za-z\u00c0-\u024f .]*)$/, COINS: Loose = {};
  function coin(w: string) { if (!has(COINS, w)) COINS[w] = new RegExp("^(?:" + CODES.join("|") + "|EUROS?|RS\\.?|[A-Z]{1,3}[$\u00a3\u00a5])[ .:]*[-+(]?[ .]*$", "i").test(w.trim()); return COINS[w]; }      // whether these letters are money and nothing else
  function parts(s: string) { var f = fact(s), v = f.pa; if (v === undefined) { v = f.pa = parts0(s); RULED.worked++; } return v; }
  function parts0(s: string) {                                               // a written number as [negative, digits with their dots and commas], or null
    s = clean(s).replace(/\u2212/g, "-");
    if (EXPONENT.test(s) || BROKEN.test(s) || DAYED.test(s) || DOTTED.test(s) || APART.test(s) || (s.charAt(0) === "+" && s.replace(/[^0-9]/g, "").length >= 10 && !/[.,]/.test(s)) || /^[-+]?[0-9]{16,}$/.test(s)) return null;      // (sixteen digits or more name a card or an account, and no figure holds them all; "+49 170 1234567": its groups are no thousands, so it is a phone number)
    var neg = false;
    if (s.charAt(0) === "(" && s.slice(-1) === ")") { neg = true; s = s.slice(1, -1); }
    var nm = WORDED.exec(s); if (nm) { if (!coin(nm[1])) return null; s = s.replace(nm[1], nm[1].replace(/[A-Za-z. :]/g, "")); }      // "Item 2", "Q1": a word before the digits names a thing, unless it is money; "Rs. 5" is 5, never .5
    s = s.replace(/[A-Za-z\u00c0-\u024f\u20ac$\u00a3\u00a5\u20b9' ]/g, "");
    if (s.charAt(0) === "-") { neg = !neg; s = s.slice(1); }
    else if (s.charAt(0) === "+") s = s.slice(1);
    else if (s.slice(-1) === "-") { neg = true; s = s.slice(0, -1); }
    return /^[0-9.,]*[0-9][0-9.,]*$/.test(s) && inThrees(s) ? [neg, s] : null;
  }
  function inThrees(b: string) {      // several dots or commas part thousands, or it is no figure ("1.2.3")
    var d = b.split(".").length - 1, c = b.split(",").length - 1; if (d < 2 && c < 2) return true; var k = Math.max(b.lastIndexOf("."), b.lastIndexOf(",")), w = d && c ? b.slice(0, k) : b;
    return /^[0-9]{1,3}(?:\.[0-9]{3})+$/.test(w) || /^[0-9]{1,3}(?:,[0-9]{2,3})*,[0-9]{3}$/.test(w);
  }
  function style(body: string) {                                             // "eu": the comma is plainly the decimal sign; "en": the dot is; null: either
    var dots = body.split(".").length - 1, commas = body.split(",").length - 1;
    if (dots && commas) return body.lastIndexOf(",") > body.lastIndexOf(".") ? "eu" : "en";
    if (!dots && !commas) return null;
    var sep = commas ? "," : ".", many = commas || dots, mine = commas ? "eu" : "en", theirs = commas ? "en" : "eu";
    if (many > 1) return theirs;                                     // 1,234,567: the sign groups thousands
    var two = body.split(sep);
    if (two[1].length !== 3 || two[0] === "" || two[0] === "0" || two[0].length > 3) return mine;
    return null;                                                     // 1,234 or 1.234
  }
  function styled(v: string) { var f = fact(v), st = f.st, p; if (st === undefined) { p = parts(v); st = f.st = p ? style(p[1]) : null; RULED.worked++; } return st; }      // the style of a cell's figure, null where it is none or says neither
  function european(values: Raw[]) {
    var eu = false, en = false;
    values.forEach(function (v) { if (typeof v !== "string") return; var st = styled(v); eu = eu || st === "eu"; en = en || st === "en"; });
    return eu && !en;
  }
  // The currency a column's name says, or null: a three-letter code standing as a word ("CB in EUR", "Amount (USD)"), "euro" or
  // "euros", or a sign ("Effort" with one in brackets). The same rule as engine/ingest/table.py (currency_of): change the two together.
  var CODES = ["EUR", "USD", "GBP", "JPY", "CNY", "INR", "KRW", "BRL", "CAD", "AUD", "MXN", "NZD", "HKD", "ILS", "VND", "PHP", "TWD",
    "CHF", "SEK", "NOK", "DKK", "PLN", "CZK", "HUF", "ZAR", "SGD", "TRY", "AED", "SAR", "IDR", "THB", "MYR", "EGP", "NGN"];
  var SIGNED = [["\u20ac", "EUR"], ["\u00a3", "GBP"], ["\u20b9", "INR"], ["\u00a5", "JPY"], ["\u20a9", "KRW"], ["\u20aa", "ILS"], ["\u20ab", "VND"], ["\u20b1", "PHP"], ["$", "USD"]];
  function currencyOf(h: Raw) {
    if (typeof h !== "string") return null;
    var t = h.toUpperCase(), i;
    if (/(^|[^A-Z])EUROS?(?![A-Z])/.test(t)) return "EUR";
    for (i = 0; i < CODES.length; i++) if (new RegExp("(^|[^A-Z])" + CODES[i] + "(?![A-Z])").test(t)) return CODES[i];
    for (i = 0; i < SIGNED.length; i++) if (h.indexOf(SIGNED[i][0]) >= 0) return SIGNED[i][1];
    return null;
  }
  function codeOf(d: Raw) { var P = ask.currency(); return P ? P(d && d.source) : (d && d.source && d.source.currency) || "EUR"; }      // as the page writes it
  function number(v: string, eu?: Raw) {
    if (typeof v !== "string") return number0(v, eu); var f = fact(v), x = eu ? f.nu : f.ne; if (x === undefined) { x = number0(v, eu); if (eu) f.nu = x; else f.ne = x; RULED.worked++; } return x;
  }
  function number0(v: Raw, eu?: boolean) {
    if (v == null || v === true || v === false) return null;
    if (isNum(v)) return isFinite(v) ? v : null;
    if (typeof v !== "string") return null;
    var s = clean(v);
    if (EXPONENT.test(s)) { var pw = Number(s); return isFinite(pw) ? pw : null; }      // (1e999 is no figure: no value, never one without end)
    var p = parts(s); if (!p) return null;
    var st = (p[1] === s ? styled(s) : style(p[1])) || (eu ? "eu" : "en"), body = st === "eu" ? p[1].replace(/\./g, "").replace(/,/g, ".") : p[1].replace(/,/g, "");      // the digits are the cell as it stands: their style is known
    if (!PLAIN.test(body)) return null;
    return p[0] ? -Number(body) : Number(body);
  }
  // a figure of a column that is read by its own words. A size is money's ("$3 m", "3 M\u20ac"), or written on the figure ("300K", "3.5M", "2bn"); "5 m" and "300 K" are 5 and 300 of a unit. A word after
  // the digits is a unit where the column agrees on it: one word, one and many the same ("1 day", "2 days"), written on the figure only as a measure is ("12kg", never "1A"); an hour ("10 am") and several words ("3 Main
  // Street") are none. `unitsOf` gives the one unit, "" where there is none or where there are two (`two`; `said`: as they are written): then nothing is added up and each cell keeps its words
  var SIZED = /^(.*?[0-9][.,]?)( ?)(k|K|m|M|bn) ?([A-Z]{3}|[\u20ac$\u00a3\u00a5\u20b9\u20a9\u20aa\u20ab\u20b1])?$/, SIZE: Loose = { k: 1e3, K: 1e3, m: 1e6, M: 1e6, bn: 1e9 };
  var NEAR = /^(?:[munkcd]?m|[mk]?g|t|[mcd]?l|L|m?s|min|h|hrs?|d|[kMG]?Wh?|[kKMGT]B|px|pts?|pcs?|ha|lbs?|oz|ft|yd|[kMG]?Hz|bar|x)$/;
  var WAY = /^(?:[a-z]*way|street|st|road|rd|avenue|ave|lane|square|place|rue|boulevard|bd|calle|plaza|avenida|[a-z]*stra(?:ss|\u00df)e|[a-z]*weg|[a-z]*platz)$/i;      // words of an address: they speak only where a column's words after the digits differ ("7 Broadway", "3 Highway"), so 1 place and 20 places are 21 places
  function money(w: string) { return /^[\u20ac$\u00a3\u00a5\u20b9\u20a9\u20aa\u20ab\u20b1]$/.test(w) || coin(w); }
  function sizeIn(s: string) { var f = fact(s), v = f.sz; if (v === undefined) { v = f.sz = sizeIn0(s); RULED.worked++; } return v; }
  function sizeIn0(s: string) {      // -> [the figure's words without its size, times] or null
    var m = SIZED.exec(s), w; if (!m) return null; w = /^[-+(' ]*([^0-9.,]*)/.exec(m[1])![1].trim();
    return (w && money(w)) || (m[4] && money(m[4])) || (!m[2] && !m[4] && m[3] !== "m") ? [m[1], SIZE[m[3]]] : null;
  }
  // one word for one and many, in the three languages: "days", "entries", "boxes", "journaux", "tableaux", "unidades", "veces", "Stunden"; the few that go their own way by name
  var MANY1: Loose = { people: "person", persons: "person", men: "man", women: "woman", children: "child", feet: "foot", teeth: "tooth", mice: "mouse", geese: "goose", halves: "half", shelves: "shelf", loaves: "loaf", knives: "knife", leaves: "leaf", yeux: "oeil" };
  function oneOf(w: string) {
    w = w.toLowerCase(); if (w.length < 3) return w; if (w.normalize) w = w.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); if (has(MANY1, w)) return MANY1[w];
    w = w.replace(/ies?$/, "y").replace(/(eau|eu)x$/, "$1").replace(/aux$/, "al").replace(/z$/, "c").replace(/(..)s+$/, "$1").replace(/(...)en$/, "$1").replace(/(..)e$/, "$1").replace(/(..)s+$/, "$1"); return w;
  }
  function unitAt(v: string | number) { if (typeof v !== "string") return ""; var f = fact(v), u = f.un; if (u === undefined) { u = f.un = unitAt0(v); RULED.worked++; } return u; }
  function unitAt0(v: string) {      // the unit a cell is written with, as one word for one and many; "" none; "?" a word that is no unit
    if (typeof v !== "string") return ""; var s = clean(v), m = TAILED.exec(s), w; if (!m || coin(m[3]) || sizeIn(s)) return ""; w = m[3].replace(/\.$/, "").trim();
    return /[ .]/.test(w) || /^[ap]m$/i.test(w) || (!m[2] && !NEAR.test(w)) ? "?" : oneOf(w);
  }
  // the one rule of what a unit is to the cells it stands among, asked by the reader of a file, by a sum in the sheet, by its foot and its card (`ingest.units`): `by` { unit: how many cells
  // are written with it }, `w` how many cells hold something, `n` how many of them are plain figures. One unit, on more than half of them or beside figures alone, is counted; two are never added up
  function unitFor(by: Loose, w: number, n: number) { var l = Object.keys(by), k = l.reduce(function (a, u) { return a + by[u]; }, 0); return l.length === 1 && (k * 2 > w || k + n === w) ? l[0] : ""; }
  function unitsOf(vals: Raw[]) {
    var by: Loose = {}, n = 0, k = 0, m = 0, said: Loose = {}; vals.forEach(function (v) { var u = unitAt(v); if (!u) { if (typeof v !== "string" || number(v) !== null) n++; return; } if (u === "?") return; k++; by[u] = (by[u] || 0) + 1; if (!said[u]) said[u] = TAILED.exec(clean(v))[3].replace(/\.$/, "").trim(); });
    m = Object.keys(by).length; return { unit: unitFor(by, vals.length, n), two: m > 1 && k * 2 > vals.length && !Object.keys(said).some(function (u) { return WAY.test(said[u]); }), said: Object.keys(said).map(function (u) { return said[u]; }) };
  }
  // a cell as a figure in the reader's own writing with its unit ("1,5 kg" of a European file: "1.5 kg"), or null
  function sized(v: Raw, eu: Raw) { if (typeof v !== "string") return isNum(v) ? String(v) : null; var u = unitAt(v), x = number(v, eu); return x === null || u === "?" ? null : x + (u ? " " + TAILED.exec(clean(v))[3].replace(/\.$/, "").trim() : ""); }
  function bareOf(v: string) { var s = clean(v), m = TAILED.exec(s); return m ? s.slice(0, m.index + 1) : s; }      // the figure's words without its unit
  function figure(v: Raw, eu: Raw, unit: Raw) {
    if (typeof v !== "string") return number(v, eu); var s = clean(v), b = s.charCodeAt(0) === 40 ? /^\((.*)\)$/.exec(s) : null, z = sizeIn(b ? b[1] : s), u, x; if (z) { x = number(z[0], eu); return x === null ? null : entire((b ? -x : x) * z[1]); }
    u = unitAt(v); return !u || u === unit ? number(v, eu) : null;
  }
  // ---- months
  var MONTHS: Loose = { jan: 1, janv: 1, feb: 2, fev: 2, "f\u00e9v": 2, mar: 3, "m\u00e4r": 3, apr: 4, avr: 4, may: 5, mai: 5, jun: 6, juin: 6, juni: 6, jul: 7, juil: 7, juli: 7,
    aug: 8, aou: 8, "ao\u00fb": 8, sep: 9, oct: 10, okt: 10, nov: 11, dec: 12, "d\u00e9c": 12, dez: 12 };
  var WORD = "([^0-9 \\-/.,']+)";
  var P_YM = new RegExp("^([0-9]{4})[-/._ ]([0-9]{1,2})$"), P_YMD = new RegExp("^([0-9]{4})[-/.]([0-9]{1,2})[-/.]([0-9]{1,2})(?:[ T].*)?$"),
    P_MY = new RegExp("^([0-9]{1,2})[-/._ ]([0-9]{4})$"), P_DMY = new RegExp("^([0-9]{1,2})[-/.]([0-9]{1,2})[-/.]([0-9]{4}|[0-9]{2})(?:[ T].*)?$"),
    P_NAME_Y = new RegExp("^" + WORD + "\\.?[ \\-/.,']*([0-9]{4}|[0-9]{2})$"), P_Y_NAME = new RegExp("^([0-9]{4})[ \\-/.,]*" + WORD + "\\.?$"),
    P_D_NAME_Y = new RegExp("^([0-9]{1,2})[ \\-/.,]*" + WORD + "\\.?[ \\-/.,']*([0-9]{4}|[0-9]{2})(?:[ T].*)?$"), P_NAME = new RegExp("^" + WORD + "\\.?$"),
    P_NAME_D_Y = new RegExp("^" + NAMES + "\\.? *([0-9]{1,2})(?:st|nd|rd|th)?,? +([0-9]{4})(?:[ T].*)?$", "i"), P_INT = /^[0-9]+$/;
  function named(word: string) { var w = word.toLowerCase(); function at(k: string) { return Object.prototype.hasOwnProperty.call(MONTHS, k) ? MONTHS[k] : 0; } return at(w) || at(w.slice(0, 4)) || at(w.slice(0, 3)); }
  function pad(n: Raw, w: number) { n = String(n); while (n.length < w) n = "0" + n; return n; }
  function ym(y: Raw, m: number) { y = parseInt(y, 10); if (y < 100) y += 2000; return m && y >= 1900 && y <= 2100 && m >= 1 && m <= 12 ? pad(y, 4) + "-" + pad(m, 2) : null; }
  function yearOf(v: Raw) {
    if (typeof v === "string") { v = clean(v).replace(/\.0+$/, ""); v = P_INT.test(v) && v.length <= 4 ? parseInt(v, 10) : null; }      // "2026.0", as a sheet saved as text writes a year
    if (v == null || v === true || v === false || !isNum(v) || v !== Math.floor(v)) return null;
    return v >= 1900 && v <= 2100 ? v : v >= 0 && v < 100 ? v + 2000 : null;
  }
  function serial(n: number) {                                               // a spreadsheet date number as [year, month] (days since 30 December 1899)
    var D = Math.floor, z = n - 25569 + 719468, era = D(z / 146097), doe = z - era * 146097,
      yoe = D((doe - D(doe / 1460) + D(doe / 36524) - D(doe / 146096)) / 365), doy = doe - (365 * yoe + D(yoe / 4) - D(yoe / 100)),
      mp = D((5 * doy + 2) / 153), m = mp < 10 ? mp + 3 : mp - 9;
    return [yoe + era * 400 + (m <= 2 ? 1 : 0), m];
  }
  function counted(n: number, whole: boolean, year: Raw) {
    if (whole && n >= 190001 && n <= 210012) return ym(Math.floor(n / 100), n % 100);
    if (whole && n >= 19000101 && n <= 21001231) return ym(Math.floor(n / 10000), Math.floor(n / 100) % 100);
    if (n >= 20000 && n <= 80000) { var s = serial(n); return ym(s[0], s[1]); }
    if (whole && n >= 1 && n <= 12 && year !== null) return ym(year, n);
    return null;
  }
  function dayFirst(values: Raw[]) {                                        // how a column writes 03/04/2026: true day first, false month first, null no such date
    var first = new Set(), second = new Set(), top1 = 0, top2 = 0, stops = false;
    values.forEach(function (v) {
      var m = typeof v === "string" ? P_DMY.exec(clean(v)) : null;
      if (m) { stops = stops || clean(v).charAt(m[1].length) === "."; first.add(+m[1]); second.add(+m[2]); top1 = Math.max(top1, +m[1]); top2 = Math.max(top2, +m[2]); }
    });
    if (!first.size) return null;
    if (top1 > 12) return true;
    if (top2 > 12) return false;
    if (stops) return true;      // written with full stops the day stands first, wherever that is usual: 05.01.2026 and 06.01.2026 are two days of January
    if (second.size === 1 && first.size > 1) return false;
    return true;
  }
  function month(v: string | number | null, year: number | null, dayfirst?: boolean | null) {
    if (typeof v !== "string" || year != null) return month0(v, year, dayfirst); var f = fact(v), m = dayfirst !== false ? f.md : f.mm;
    if (m === undefined) { m = month0(v, null, dayfirst); if (dayfirst !== false) f.md = m; else f.mm = m; RULED.worked++; } return m;
  }
  function month0(v: Raw, year: number | null, dayfirst?: boolean | null) {                               // a cell as "YYYY-MM", or null
    if (v == null || v === true || v === false) return null;
    year = yearOf(year);
    if (isNum(v)) return isFinite(v) ? counted(Math.floor(v), v === Math.floor(v), year) : null;
    if (typeof v !== "string") return null;
    var s = clean(v), m;
    if (P_INT.test(s)) return s.length <= 8 ? counted(parseInt(s, 10), true, year) : null;
    if ((m = P_YM.exec(s) || P_YMD.exec(s))) return ym(m[1], parseInt(m[2], 10));
    if ((m = P_MY.exec(s))) return ym(m[2], parseInt(m[1], 10));
    if ((m = P_DMY.exec(s))) return ym(m[3], parseInt(m[dayfirst !== false ? 2 : 1], 10));
    if ((m = P_NAME_Y.exec(s))) return ym(m[2], named(m[1]));
    if ((m = P_Y_NAME.exec(s))) return ym(m[1], named(m[2]));
    if ((m = P_D_NAME_Y.exec(s))) return ym(m[3], named(m[2]));
    if ((m = P_NAME_D_Y.exec(s))) return ym(m[3], named(m[1]));      // "Jan 5, 2026"
    if ((m = P_NAME.exec(s)) && year !== null) return ym(year, named(m[1]));
    return null;
  }
  // the day a cell gives, beside its month: a day's number as a spreadsheet counts it, its hour the part of a day after it;
  // null where the cell is a month alone, or no day there is (31 February). `month` above says what it is grouped by
  function dayOf(v: string | Loose | null, dayfirst: boolean | null) {
    var s, m: Raw, y, mo, d, h, x; if (isNum(v)) { if (!isFinite(v)) return null; s = String(Math.floor(v)); } else if (typeof v === "string") s = clean(v); else return null;
    if (P_INT.test(s)) { if (s.length === 8) { y = +s.slice(0, 4); mo = +s.slice(4, 6); d = +s.slice(6); } else return +s >= 20000 && +s <= 80000 ? +s : null; }
    else if ((m = P_YMD.exec(s))) { y = m[1]; mo = +m[2]; d = +m[3]; }
    else if ((m = P_DMY.exec(s))) { y = m[3]; mo = +m[dayfirst !== false ? 2 : 1]; d = +m[dayfirst !== false ? 1 : 2]; }
    else if ((m = P_D_NAME_Y.exec(s))) { y = m[3]; mo = named(m[2]); d = +m[1]; }
    else if ((m = P_NAME_D_Y.exec(s))) { y = m[3]; mo = named(m[1]); d = +m[2]; }
    else return null;
    if (!ym(y, mo)) return null; y = +y < 100 ? +y + 2000 : +y; x = new Date(Date.UTC(y, mo - 1, d)); if (x.getUTCMonth() !== mo - 1 || x.getUTCDate() !== d) return null;
    m = /[ T]([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?(?:\.[0-9]+)? *([ap]m)?/i.exec(s); h = m ? +m[1] : 0; if (m && m[4]) h = h % 12 + (/p/i.test(m[4]) ? 12 : 0);
    return Math.round(x.getTime() / 86400000) + 25569 + (m && h < 24 && +m[2] < 60 && +(m[3] || 0) < 60 ? round((h * 3600 + m[2] * 60 + +(m[3] || 0)) / 86400, 5) : 0);
  }
  // what stands in a row for a date's day: the day; its words where they are neither a day nor a month ("soon", "-"); null: its month says all
  function slot(v: Raw, df: boolean | null, _key?: Raw) { var x = dayOf(v, df); return x === null && month(v, null, df) === null ? saysIn(v) || null : x; }
  // the same of a month that is words by itself: a month written otherwise than the app writes one ("2026-03") keeps its words too
  function ownSlot(v: Raw, df: Raw) { var x = slot(v, df), w = typeof v === "string" ? clean(v) : "", m; if (x !== null || !w) return x; m = month(v, null, df); return m && I_MON3[parseInt(m.slice(5), 10) - 1] + " " + m.slice(0, 4) === w ? null : w; }
  // the sign a figure is typed with, by what stands about its digits, each such text read once: "cur USD", "pct", "" none
  var SIGNS_IN: Loose = {};
  function signIn(t: Raw) {
    if (PLAIN.test(t)) return ""; var r = t.replace(/[0-9.,' ()+\-\u2212\u00a0\u202f\u2009]/g, ""); if (!r || r.length > 6) return ""; if (!has(SIGNS_IN, r)) { var c = r === "%" ? "" : currencyOf(r); SIGNS_IN[r] = r === "%" ? "pct" : c ? "cur " + c : ""; } return SIGNS_IN[r];
  }
  // the currency one cell is written in, as its code, for telling two of them apart in one column: "$", "US$", "USD" and "USD$" are one, "C$", "CAD" and "5 $ CA" another; "" none
  // Only a sign or letters of the closed lists (CODES, SIGNED, DOLLARS) tell a currency: letters that are none of them ("5 k$", "3 M\u00a3", "5 $ mn") say how much, never what money
  var DOLLARS: Loose = { US: "USD", C: "CAD", CA: "CAD", A: "AUD", AU: "AUD", NZ: "NZD", HK: "HKD", S: "SGD", R: "BRL", MX: "MXN", NT: "TWD", CN: "CNY", JP: "JPY", UK: "GBP", GB: "GBP" };
  function coinOf(w: string): string { w = w.toUpperCase(); return CODES.indexOf(w) >= 0 ? w : has(DOLLARS, w) ? DOLLARS[w] : /^[KMBT]./.test(w) ? coinOf(w.slice(1)) : ""; }
  function coinIn(t: string) { var k = signIn(t), m = /^cur /.test(k) ? /([A-Za-z]{1,3})[$\u00a3\u00a5]/.exec(t) || /[$\u00a3\u00a5] *([A-Za-z]{2,3})(?![A-Za-z])/.exec(t) : null; return !/^cur /.test(k) ? (/^[-+( ]*rs\b/i.test(t) ? "INR" : "") : (m && coinOf(m[1])) || k.slice(4); }
  function bare1(v: string) { var a = v.charCodeAt(0), z = v.charCodeAt(v.length - 1); return (a === 45 || a === 46 || (a >= 48 && a <= 57)) && z >= 48 && z <= 57; }      // it begins and ends with a figure's own marks: no sign on it, asked of every cell of a large column
  // the currencies of a column (`signs`: a workbook's cell by its number format, "cur USD 2") -> { n: how many cells have one, codes: each once }
  function coinsOf(vals: Raw[], signs?: string[] | null) {
    var by: Loose = {}, n = 0; vals.forEach(function (v, i) { var c = isNum(v) ? (signs && /^cur /.test(signs[i] || "") ? signs[i].split(" ")[1] : "") : typeof v === "string" && !bare1(v) ? coinIn(v) : ""; if (c) { by[c] = 1; n++; } }); return { n: n, codes: Object.keys(by) };
  }
  function coinWord(v: Raw, k: Raw) { if (!isNum(v)) return typeof v === "string" ? clean(v) || null : null; k = String(k || "").split(" "); return k[0] !== "cur" ? String(entire(v)) : later.signOf(k[1]) + (+k[2] > 0 ? v.toFixed(+k[2]) : String(entire(v))); }      // a figure of such a column as its cell says it, with its currency
  function coinSaid(l: string[]) { return l.slice(0, 4).map(function (c) { return later.signOf(c).trim(); }); }
  function unitIn(v: Raw) { return !!unitAt(v) || !!sizeIn(clean(v)); }      // written with a word after its digits ("8 h", "1.2k"): its cell keeps it
  function decs(t: string, eu: boolean) { var p = parts(String(t).replace(/%\s*$/, "")), s = p ? p[1] : "", st = style(s) || (eu ? "eu" : "en"), i = s.lastIndexOf(st === "eu" ? "," : "."); return i < 0 ? 0 : Math.min(6, s.length - i - 1); }      // the decimals it was typed with ("10.50": 2)
  // what a figure's cell says where the column's form does not say it: its words where it is no figure, its own sign where the column has two; else null
  function figSaid(v: Raw, k: Raw, c: Loose) {
    if (c.own && isNum(v)) return c.form && c.form.k !== "num" ? String(entire(v)) : null;      // a workbook's figure: its name is read off its sheet (`pgNamed`)
    if (c.own && typeof v === "string") { var x0 = figure(v, c.eu, c.unit); if (x0 === null && /%\s*$/.test(v)) x0 = number(v.replace(/%\s*$/, ""), c.eu); return ownFig(clean(v), x0 === null ? null : entire(x0), unitIn(v) || (c.fig > 1 && signIn(v)) ? { k: "cur" } : c.form); }
    if (typeof v === "string" ? !clean(v) : !isNum(v)) return null; if (isNum(v)) { k = k.split(" "); if (c.fig > 1 && k[0] === "pct") return String(+(v * 100).toPrecision(15)) + "%"; return c.fig < 2 || k[0] !== "cur" ? null : later.signOf(k[1]) + (+k[2] > 0 ? v.toFixed(+k[2]) : String(v)); }
    var x = figure(v, c.eu, c.unit); if (x === null && /%\s*$/.test(v)) x = number(v.replace(/%\s*$/, ""), c.eu); return x === null || unitIn(v) || (c.fig > 1 && signIn(v)) ? clean(v) : null;
  }
  // A column that is words by itself and was called a figure or the month: one rule for its cells, asked by the reader of a file, by a Save (the same reader) and by Column kinds, so the kind set
  // back gives every word back whatever came between. `ownFig` what stays beside a figure: the cell's words wherever the figure does not write back as the same words ("007", "1e5", "10.50"), and where it is none; `write` how the
  // column writes a figure (a reader beside the page has none: there a column with a sign keeps every cell's words). `ownDays` the days of the month: `list` [[row, day, words]] -> { days: { day: its words }
  // | null, rows: { row: 1 } the cells whose words must stay in the row: a day written two ways, or more than 5,000 days written otherwise than the app writes one ("2 Mar 2026", `appDay`) }
  function ownFig(w: Raw, x: Raw, form: Raw, write?: Raw) { return w === "" || (x !== null && (write ? write(x, form) : form && form.k !== "num" ? null : String(x)) === w) ? null : w; }
  function appDay(w: Raw) { var m = /^[1-9][0-9]? ([A-Z][a-z]{2}) [0-9]{4}(?: [0-9]{2}:[0-9]{2}(?::(?!00)[0-9]{2})?)?$/.exec(w); return !!m && I_MON3.indexOf(m[1]) >= 0 && !/ 00:00$/.test(w); }
  function ownDays(list: Raw) {
    var how: Loose = {}, two: Loose = {}, rows: Loose = {}, many = 0; list.forEach(function (q: Raw) { var id = String(q[1]); if (!has(how, id)) { how[id] = q[2]; if (!appDay(q[2])) many++; } else if (how[id] !== q[2]) two[id] = 1; });
    list.forEach(function (q: Raw) { if ((many > 5000 || two[String(q[1])]) && !appDay(q[2])) rows[q[0]] = 1; });
    Object.keys(how).forEach(function (id) { if (many > 5000 || two[id] || appDay(how[id])) delete how[id]; }); return { days: Object.keys(how).length ? how : null, rows: rows };
  }
  // ---- a workbook's cell in its own sheet. `showsAs` what the cell shows, by its words there (`t`: "10.5", a per cent the reader reads as one already "25%") and its own number format `f` ("$10.50", "7:30"),
  // null where its words are all it shows. `faces(d, g)(k)` a record's column in its sheet, a cell a row: { word, form: its number format, name: what it shows, figure }, null where the sheet does not stand row by row beside the record;
  // `g` { rows, at, head, wr, nf }, the reader's `notes.grid` or a kept sheet (`kept0`)
  function showsAs(t: Raw, f: Raw) {
    var S = ask.sources(), x; if (!t) return null; if (/%$/.test(t)) return !PLAIN.test(t.slice(0, -1)) && number(t.slice(0, -1), false) === null ? null : t; if (!f || !/^(cur|dur|pct)$/.test(f.k)) return null;
    x = number(t, false); if (x === null || !PLAIN.test(t)) return null; return f.k === "pct" ? String(+(x * 100).toPrecision(15)) + "%" : S && S.figWords ? S.figWords(x, f) : null;
  }
  function kept0(d: Loose) { return Array.isArray(d.typed) && d.typed.length > 1 && ask.headAt() ? { rows: d.typed, at: d.sheet && d.sheet.at, mg: d.sheet && d.sheet.mg, head: ask.headAt()(d), wr: d.sheet && d.sheet.wr, nf: d.sheet && d.sheet.nf } : null; }
  function faces(d: Loose, g: Raw) {
    var S = ask.sources(), ln: Raw, H: Raw; if (!S || !g || !(g.head >= 0) || !Array.isArray(d.rows)) return function () { return null; };
    // (its rows one to one under its headings need no search, as on the source's page: sheetface)
    ln = g.head === 0 && g.rows.length - 1 === d.rows.length && !d.counted ? { at: null } : later.linesOf((d.source && d.source.file) || "Typed figures.csv", g.rows, d.counted === 1, g.head, { typed: g.rows, sheet: g.mg ? g : null, source: Object.assign({ adds: (d.source || {}).adds, again: (d.source || {}).again, rows: d.rows.length }, (d.source || {}).table ? { table: d.source.table, under: d.source.under } : null) }); if (ln.at && (ln.across || ln.at.length !== d.rows.length)) return function () { return null; }; H = S.labelled(g.rows[g.head]);
    return function (k: Raw) {
      var c = H.indexOf(d.labels[k]), own = new Map(), wr: Raw = null; if (c < 0) return null; (g.nf || []).forEach(function (q: Raw) { if (q[1] === c) own.set(q[0], q[2] || null); }); (g.wr || []).forEach(function (q: Raw) { if (q[0] === c) wr = (q[1] && q[1].nf) || null; });
      var under: Raw = null, inv: Raw = null, names = (d.sums || []).indexOf(k) < 0, line = function (i: Raw) { return ln.at ? ln.at[i] : i + 1; }; coveredIn(g.rows, g.at || null, g.mg, function (l: Raw, j: Raw, l0: Raw) { if (j !== c || l0 <= g.head) return; if (ln.at && !inv) { inv = new Map(); ln.at.forEach(function (x: Raw, i: Raw) { inv.set(x, i); }); } var a = ln.at ? inv.get(l) : l - 1, b = ln.at ? inv.get(l0) : l0 - 1; if (a !== undefined && b !== undefined) (under = under || new Map()).set(a, b); });      // the rows under a merged cell of this column, and the row it is written in: a name stands on each of them
      var up = function (i: Raw) { return names && under && under.has(i) ? under.get(i) : i; }, seen = new Map(), word = function (i: Raw) { var t = (g.rows[line(up(i))] || [])[c], w; if (t == null || t === "") return ""; if (PLAIN.test(t)) return String(t); w = seen.get(t); if (w === undefined) seen.set(t, w = clean(String(t))); return w; };
      var F = { c: c, wr: wr, line: line, under: under, word: word, form: function (i: Raw) { var r = line(up(i)); if (g.at) r = g.at[r]; return own.size && own.has(r) ? own.get(r) : wr; },
        name: function (i: Raw) { return showsAs(word(i), F.form(i)); }, figure: function (i: Raw) { var t = word(i); return PLAIN.test(t) ? number(t, false) : null; },
        called: function (i: Raw) { var N = ask.names(); return N ? N.show(word(i), F.form(i)) : null; } }; return F;      // its name where it is used as one ("$1,234.50")
    };
  }
  // a record kept with its sheet: `pgUnder(d, key)` which of its rows stand under a merged cell of that column (null: none), for a formula, which reads such a cell as empty; `pgOver(d, fn)` the lines of its kept words
  // that do in its columns of names and days, fn(the line, the column, the line the word is written in), for a table that shows them without their merges
  function pgUnder(d: Raw, key: Raw) { var g = d && d.sheet && d.sheet.mg ? kept0(d) : null, F = g ? faces(d, g)(key) : null; return F ? F.under : null; }
  function pgOver(d: Raw, fn: Raw) {
    var g: Raw = d && d.sheet && d.sheet.mg ? kept0(d) : null, H: Raw; if (!g) return; H = ask.sources().labelled(g.rows[g.head] || []).map(function (t: Raw) { var k = (d.cols || []).filter(function (x: Raw) { return d.labels[x] === t; })[0]; return !!k && (d.sums || []).indexOf(k) < 0; });
    coveredIn(g.rows, g.at || null, g.mg, function (l: Raw, c: Raw, l0: Raw) { if (l0 > g.head && H[c]) fn(l, c, l0); });
  }
  // the words kept beside a workbook's figures (a column that is words by itself, one of two signs), read off its sheet as its reading comes back: what each cell shows, wherever the column's form would write it otherwise. And the names
  // of a grouping, where its column goes that way (`pgFaced`). -> the record
  function pgNamed(d: Loose, g: Loose) {
    var N = ask.names(); if (d && N && d.dims && Array.isArray(d.rows)) pgFaced(d, g, N);
    if (!d || !g || !d.said || !Array.isArray(d.rows) || !Array.isArray(g.rows)) return d; var S = ask.sources(), all: Raw = null, R = d.rows, put = function (i: Raw, j: Raw, v: Raw) { if (R === d.rows) R = d.rows.slice(); if (R[i] === d.rows[i]) R[i] = R[i].slice(); R[i][j] = v; }; if (!S) return d;
    var H = S.labelled(g.rows[g.head] || []), signed = function (q: Raw) { return !!q && /^(cur|dur|pct)$/.test(q.k); }, of = function (k: Raw) {
      var c = H.indexOf(d.labels[k]); if (c < 0) return null; if (!(g.wr || []).some(function (q: Raw) { return q[0] === c && signed(q[1] && q[1].nf); }) && !(g.nf || []).some(function (q: Raw) { return q[1] === c && signed(q[2]); }) && !g.rows.some(function (r: Raw) { return /%\s*$/.test(r[c]); })) return null;
      all = all || faces(d, g); return all(k); };
    (d.said || []).forEach(function (k: string, j: number) {
      if ((d.sums || []).indexOf(k) < 0) return; var F = of(k), at = d.cols.indexOf(k), tl = d.cols.length + j, own = !!((d.was || {})[k] || {}).words, f = (d.forms || {})[k] || null; if (!F) return;
      d.rows.forEach(function (r: Raw, i: Raw) { var v = r[at], w; if (typeof v !== "number" || (r[tl] == null && !own)) return; w = F.name(i); if (w === null && F.figure(i) !== null) w = F.word(i); if (w === null) return; w = ownFig(w, v, f, S.figWords); if (w !== r[tl]) put(i, tl, w); });
    });
    d.rows = R; return d;
  }
  // Which way a grouping's names go. The reader names a workbook's cell by its bare figure (0.25, 10.5); `face` of the record says of a column whether its
  // workbook's cells are named as the sheet shows them (1: 25%, $10.50) or stay named so (0, the older way; 2, a list's own plain figures stood there first, in a source made from now on: a workbook's come in as plainly, one name an amount; 3, a list's plain figures stood there and no workbook's came yet: 2 as one comes); under "~" and its key what the column keeps of its names (`faceKept`). A column goes the older way that holds such a name already, or may have: of a source from before there was a
  // `face` (every reading carries one since) any but a list's that has figures written with their sign alone; the others take the sheet's look as the first figures of a workbook come in as names. Once written it stays, also while a file does not bring the column
  function bookOf(d: Loose) { var s = d.source || {}; return !!(s.whole || s.sheet) || /\.xls[xm]$/i.test(s.file || ""); }
  function faceWay(d: Loose, k: string) { var f = d.face, l = (d.dims || {})[k]; return f && has(f, k) ? f[k] : !f && Array.isArray(l) && (bookOf(d) || plainIn(l) || !l.some(function (t) { return SIGNLIKE.test(t); })) ? 0 : undefined; }
  function plainIn(l: Raw) { return Array.isArray(l) && l.some(function (t) { return PLAIN.test(t); }); }
  var SIGNLIKE = /^-?(?:[^\d\s.,:%-]{1,4} ?[\d.][\d,.]*|[\d.][\d,.]*%|\d+:\d\d(?::\d\d)?)$/;      // a figure written with its sign, as a list writes one: $10.50, 25%, 7:30
  function faceWays(d: Loose) { var f = Object.assign({}, d.face); Object.keys(d.dims || {}).forEach(function (k) { var w = faceWay(d, k); if (w !== undefined) f[k] = w; if (w === 1 && !f["~" + k] && ask.names() && (w = ask.names().look(d.dims[k]))) f["~" + k] = w; }); return f; }      // (a column without its look: read off the names that stand)
  function faceSet(d: Loose, f: Loose, on: boolean) { var g: Loose = {}; Object.keys(f).forEach(function (k) { var c = k.replace(/^~/, ""); if (f[k] != null && ((d.dims || {})[c] || (d.lost || {})[c]) && (c === k || f[c] === 1 || f[c] === 2)) g[k] = f[k]; }); if (on || Object.keys(g).length) d.face = g; else delete d.face; }
  // The one place where names come into a source: another file's rows (`pgAlign`: Replace, Add, a watched folder, a drive, Refresh) and the same sheet read once more (`shown0`: a Save, a copy as a sheet, worked out
  // again). `l` the names that come into the column `k` of `old` -> each one's own (names.one), null where the column does not go so. `faceKept` what the column keeps of its names then (names.kept), written into `F`, the
  // ways of the record: `old` the record before, `now` the names that stand; a list's column of a source from before that holds a plain figure from now on goes the older way; `now` null: another reading of its sheet is counted (`pgTurn`), so each of its amounts is remembered as it was called
  function pgCalled(F: Loose, k: string, l: string[], stood: string[], how: string) { var N = ask.names(); return N && (F[k] === 1 || F[k] === 2) && Array.isArray(l) ? N.one(l, stood || [], how === "again" && F[k] === 2 ? "typed" : how, F["~" + k]) : null; }
  function faceKept(F: Loose, k: string, old: Loose, now: string[]) {
    var N = ask.names(), stood = (old.dims || {})[k]; if (!N) return; if (F[k] === undefined && !old.face && plainIn(now)) F[k] = 0; if (F[k] === undefined && plainIn(stood) && !plainIn(now)) F[k] = 3;
    if (F[k] === 1 || F[k] === 2 || (F[k] !== 0 && now === null)) { var M = N.kept(stood, now, F["~" + k], F[k] === 1 ? N.look((stood || []).concat(now || [])) : null, F[k] === 2); if (M) F["~" + k] = M; else delete F["~" + k]; }
  }
  // a reading's names (or a sheet's, read again) as the sheet shows them, in every column that does not go the older way; what the reader called them stays beside the reading (`asRead`, never kept) for the source that does
  function pgFaced(d: Loose, g: Loose, N: Loose) {
    var S = ask.sources(), all: Raw = null, R = d.rows, H = S && g && Array.isArray(g.rows) ? S.labelled(g.rows[g.head] || []) : null, face = Object.assign({}, d.face), dims: Raw = null, was = d.was, signed = function (q: Raw) { return !!q && /^(cur|dur|pct)$/.test(q.k); };
    if (!H) { faceSet(d, face, true); return d; }
    Object.keys(d.dims).forEach(function (k) {
      var old = d.dims[k], at = d.cols.indexOf(k), c = H.indexOf(d.labels[k]), F: Raw, by: Raw, to, any = false, hrs = false, names: Raw, ix: Raw, of: Raw, least = 9, th, at1: Raw; if (face[k] === 0 || face[k] === 2 || face[k] === 3 || !Array.isArray(old) || at < 0 || c < 0 || !old.some(function (t) { return PLAIN.test(t); })) return;
      if (!(g.wr || []).some(function (q: Raw) { return q[0] === c && signed(q[1] && q[1].nf); }) && !(g.nf || []).some(function (q: Raw) { return q[1] === c && signed(q[2]); }) && !g.rows.some(function (r: Raw) { return typeof r[c] === "string" && r[c].charCodeAt(r[c].length - 1) === 37; })) return;
      all = all || faces(d, g); F = all(k); if (!F) return; by = new Map();      // a cell a row, each way a figure is written worked out once
      to = R.map(function (r: Raw, i: Raw) {
        var t = old[r[at]], f, id, n; if (!PLAIN.test(t)) return t; f = F.form(i); id = F.word(i) + "|" + (f ? f.k + (f.cur || "") + (f.d == null ? "" : f.d) + (f.p || "") + (f.th === 0 ? "-" : "") : ""); n = by.get(id);
        if (n === undefined) { n = F.called(i); if (n !== null && (!N.sign(n) || Math.abs(N.fig(n) - +t) > 1e-9 * Math.max(1, Math.abs(+t)))) n = null; by.set(id, n); } if (n === null) return t; any = true; if (N.sign(n) === ":") hrs = true; else if (f && f.k === "cur") { least = Math.min(least, f.d == null ? 2 : f.d); if (f.th === 0) th = 0; } return n; });
      if (!any) return; face[k] = 1; names = []; ix = new Map(); of = new Map(); to.forEach(function (n: Raw) { if (!of.has(n)) { of.set(n, of.size); names.push(n); } }); pgOne(names, N.one(names, []), of, ix); at1 = of; names = Array.from(ix.keys()); if (!face["~" + k]) { of = N.look(names, least < 9 ? least : null, th); if (of) face["~" + k] = of; }
      if (hrs && !((d.was || {})[k] || {}).form) { d.was = Object.assign({}, d.was); d.was[k] = Object.assign({ form: { k: "dur" } }, d.was[k]); }      // read back as hours where the sheet is not kept beside the record
      if (R === d.rows) R = d.rows.slice(); to.forEach(function (n: Raw, i: Raw) { var v = ix.get(at1.get(n)); if (R[i][at] === v) return; if (R[i] === d.rows[i]) R[i] = R[i].slice(); R[i][at] = v; }); (dims = dims || Object.assign({}, d.dims))[k] = names;
    });
    if (dims) { Object.defineProperty(d, "asRead", { value: { dims: d.dims, rows: d.rows, was: was }, enumerable: false, configurable: true }); d.dims = dims; d.rows = R; } faceSet(d, face, true); return d;
  }
  // each name of `list` put to its own (`one`, as long): `of` from a name to the one that stands, `ix` their places
  function pgOne(list: Raw, one: Raw, of: Raw, ix: Raw) { list.forEach(function (n: Raw, i: Raw) { if (!ix.has(one[i])) ix.set(one[i], ix.size); of.set(n, one[i]); }); }
  // a sheet read again as it is kept (a Save, a copy, the line of its names changed): `old` the record it was. A figure whose cell alone was given another form keeps the name it has
  function shown0(d: Raw, rows: Raw, head: Raw, sheet: Raw, old: Raw) {
    var s = sheet || {}, N = ask.names(), f0 = d.face, f1 = Object.assign({}, f0), held: Raw[] = []; if (old && d.dims) Object.keys(d.dims).forEach(function (k) { if (!has(f1, k) && plainIn((old.dims || {})[k])) { f1[k] = 3; held.push(k); } });
    if (held.length) d.face = f1;      // (a typed column of plain figures given a form alone keeps its names)
    pgNamed(d, { rows: rows, at: s.at, mg: s.mg, head: head, wr: s.wr, nf: s.nf }); if (held.length) { held.forEach(function (k) { delete d.face[k]; }); if (!f0 && !Object.keys(d.face).length) delete d.face; } if (!N || !old || !d.face) return d;
    var F = Object.assign({}, d.face); Object.keys(d.dims).forEach(function (k) {
      var l = d.dims[k], at = d.cols.indexOf(k), one = pgCalled(F, k, l, (old.dims || {})[k], "again"), ix: Raw, of: Raw; if (!one || one.every(function (t: Raw, i: Raw) { return t === l[i]; })) return;
      ix = new Map(); of = new Map(); pgOne(l, one, of, ix); var to = l.map(function (t: Raw) { return ix.get(of.get(t)); }); d.rows = d.rows.map(function (r: Raw) { if (r[at] == null || to[r[at]] === r[at]) return r; r = r.slice(); r[at] = to[r[at]]; return r; }); d.dims = Object.assign({}, d.dims); d.dims[k] = Array.from(ix.keys());
    }); Object.keys(Object.assign({}, old.dims, d.dims)).forEach(function (k) { faceKept(F, k, old, d.dims[k]); }); faceSet(d, F, true); return d;
  }
  return {
    MATCH, squeeze, TW, findHeader, SHORT, padded, packedDay, european, SIGNED, currencyOf, codeOf, number, unitAt, unitFor, unitsOf, sized, bareOf,
    figure, P_INT, pad, dayFirst, month, dayOf, slot, ownSlot, signIn, coinIn, bare1, coinsOf, coinWord, coinSaid, unitIn, decs, figSaid, ownFig,
    ownDays, kept0, faces, pgUnder, pgOver, pgNamed, bookOf, plainIn, faceWays, faceSet, pgCalled, faceKept, shown0,
  };
}
