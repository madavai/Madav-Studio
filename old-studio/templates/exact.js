// Exact decimals (plan step PF9; the deep review's D6, docs/history/performance-deep-review.md part 4.2; the owner's observation 276:
// "keeping data 100% accurate on numbers and quality", and the owner's choice Q2 of section 17.1: "Exactly right"). Pure: values in,
// values out; nothing here names a page, a screen or a store, and nothing goes by the clock.
//
// Every figure the engine adds is a decimal kept to at most four places (amounts in whole cents, hours in whole tenths, a file's figures
// in whole ten-thousandths: the readers round them so). Added as 64-bit binary numbers, their sum depends on the order of adding in its
// last digits, and where a figure is written in whole units and its true sum ends in exactly a half, one order writes it one unit off
// (the hours 1,234,567.5 were 1234567.4999999998 line by line, written 1,234,567, and 1,234,568 as the end of a running total). Here a
// figure is added as whole ten-thousandths, whole numbers that a 64-bit number holds exactly, so every sum is the exact decimal, the
// same in any order, and the page agrees with itself.
//
//   S                  10000: a figure's unit is a ten-thousandth
//   add(a, x)          a + x exactly: `a` (a sum so far, or nothing: 0) and `x` as whole ten-thousandths, added, and given back as the
//                      64-bit number nearest the exact decimal. Where either is not a decimal of at most four places (it does not come
//                      back to itself as whole ten-thousandths: a rate, a share, a sum already off), or the sum would pass what a
//                      64-bit number holds exactly, they are added as before, `(a || 0) + x`, and `counts.plain` says so
//   units(x)           x as whole ten-thousandths, or null where it is not such a decimal (the lines as columns add these, PF4)
//   of(n)              whole ten-thousandths back to the figure (n / S: the nearest 64-bit number to the exact decimal)
//   sum(list)          the exact sum of a list of figures, from 0 (the order does not matter)
//   whole(v)           v in whole units as the page writes it (Math.round of its size, the sign put back: an exact half away from zero)
//   plain(v)           v as the page writes a figure nobody told it how to write (steps HF9 and R-Drawn-1, points F438 and F469; decisions 10030 and
//                      10218): as many of its decimals as four figures hold and no noughts after them, so never wider than "1,235": two
//                      below a hundred (1.6, 12.35, 2), one below a thousand (100.4), none from there ("1,235", "1,970,651"), a half away
//                      from zero; a figure whose size is below one keeps its decimals, as far as the engine holds them
//                      (four places: 0.6, 0.75, -0.4, never 1 or 0), and one smaller still is written to its first digit, never as 0.
//                      The tile, the table, a chart's labels and scale, a downloaded page and `shape` without decimals of its own ask it
//   word(name)         a measure's or a grouping's name as it stands after its figure or inside a sentence (step FX14): "Hours" -> "hours"; a name with
//                      capitals of its own keeps them: "Sales (EUR)", "CoE", the app's and a file's one rule
//   shape(v, o)        v written as a tile was told to write its figures (step FX13: lifted from the engine, so that a downloaded file writes
//                      them alike): `o.nf` "num" | "k" | "mil" | "cur" | "acc" ("" as the measure is), `o.dec` its decimals ("" the
//                      form's own), `o.cur` the currency's sign, `o.money` the measure is money, `o.tail` what stands after it
//   on                 false: every addition as before, `(a || 0) + x` (the check of every figure with and without; nothing on screen sets it)
//   cell(v)            v as a cell of a workbook holds it: two decimals, a figure below one as `plain` writes it (0.004, never 0), no figure an empty cell
//   pct(v)             a share in per cent, with its own sign (a part below zero: -12%, so the shares add to 100%; point F507), a tiny one to its first digit
//   counts             { plain }: how many additions could not be exact (the check reads it)
PORTAL.exact = (function () {
  var S = 10000, MAX = 9007199254740991;
  var K = { S: S, on: true, counts: { plain: 0 } };
  function units(x) {
    if (typeof x !== "number" || !isFinite(x)) return null;
    var n = Math.round(x * S);
    return n / S === x && Math.abs(n) <= MAX ? n : null;
  }
  function add(a, x) {                                                // one call an addition: the test of `units` written out in it
    if (a == null) a = 0;
    if (!K.on) return a + x;
    if (typeof x === "number") {
      var nx = Math.round(x * S), na = a === 0 ? 0 : Math.round(a * S), n = na + nx;
      if (nx / S === x && na / S === a && nx <= MAX && nx >= -MAX && na <= MAX && na >= -MAX && n <= MAX && n >= -MAX) return n / S;      // both decimals of four places (NaN and Infinity fail here)
    }
    K.counts.plain++; return a + x;
  }
  function of(n) { return n / S; }
  function sum(list) { var s = 0; for (var i = 0; i < list.length; i++) s = add(s, list[i]); return s; }
  function whole(v) { var n = Math.round(Math.abs(v)); return v < 0 && n ? -n : n; }
  function plain(v) {
    var a = Math.abs(v), t, n;
    if (a >= 1 && a < 1000) { t = a < 100 ? 100 : 10; n = units(a); a = Math.round(n === null ? a * t : n * t / S) / t; if (a % 1) return (v < 0 ? "-" : "") + a; }
    if (!(a > 0 && a < 1)) return (v < 0 ? "-" : "") + String(Math.round(a)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    t = a.toFixed(4); if (!+t) t = a.toFixed(Math.min(20, Math.ceil(-Math.log(a) / Math.LN10)));      // smaller than the fourth place: to its first digit
    t = t.replace(/\.?0+$/, "") || "0";
    return (v < 0 && t !== "0" ? "-" : "") + t;
  }
  function pct(v) { var a = Math.abs(v), t = a >= 10 || !a ? String(Math.round(a)) : a.toFixed(1); if (a && !+t) t = plain(+a.toPrecision(1)); return (v < 0 && +t ? "-" : "") + t + "%"; }
  function cell(v) { return v == null ? "" : Math.abs(v) < 1 ? +plain(v) : Math.round(v * 100) / 100; }
  function parts(a, dec) { var t = a.toFixed(dec).split("."); t[0] = t[0].replace(/\B(?=(\d{3})+(?!\d))/g, ","); return t.join("."); }
  function shape(v, o) {
    if (v == null || isNaN(v)) return "\u2013"; var nf = o.nf || "", dec = o.dec === "" || o.dec == null ? null : +o.dec, a = Math.abs(v), t;
    if (nf === "acc" && !a) return "\u2013";
    var cur = nf === "cur" || nf === "acc" || (nf !== "num" && o.money) ? o.cur || "" : "", tail = nf === "cur" || nf === "acc" ? "" : o.tail || "";
    t = nf === "k" ? parts(a / 1e3, dec == null ? 1 : dec) + "K" : nf === "mil" ? parts(a / 1e6, dec == null ? 2 : dec) + "M" : dec == null ? plain(a) : parts(a, dec);
    return nf === "acc" ? (v < 0 ? "(" + cur + t + ")" : cur + t) : (v < 0 ? "-" : "") + cur + t + tail;
  }
  function word(name) { name = String(name == null ? "" : name); return /^[A-Z][^A-Z]*$/.test(name) ? name.charAt(0).toLowerCase() + name.slice(1) : name; }
  K.shape = shape; K.plain = plain; K.cell = cell; K.pct = pct; K.word = word; K.units = units; K.add = add; K.of = of; K.sum = sum; K.whole = whole;
  return K;
})();
