// Cut out of exact.js (step 31, tools/move.mjs): exact adding, by hand, for the program refuses this cut (its values are used on both sides). It belongs to
// counting (packages/ground-counting) and moves with it. What it does is not changed: it stands right after exact.js and hangs the adding on PORTAL.exact.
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
//   on                 false: every addition as before, `(a || 0) + x` (the check of every figure with and without; nothing on screen sets it)
//   counts             { plain }: how many additions could not be exact (the check reads it)
(function () {
  var S = 10000, MAX = 9007199254740991;
  var K = PORTAL.exact; K.S = S; K.on = true; K.counts = { plain: 0 };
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
  K.units = units; K.add = add; K.of = of; K.sum = sum;
})();
