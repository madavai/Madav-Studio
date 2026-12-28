// Days by year, quarter, month, week and day: one rule (step PT1; the owner, 23 December 2026, on every chart: "Days by week, quarter or
// year, and back"; section 19's step C2 begins here). Pure: values in, values out; nothing here names a page, a screen or a store, and
// nothing goes by the clock. A source keeps a date as its month ("2026-03") or, where it holds days, as its day ("2026-03-14"); a
// period is a key that sorts as text in the order of time, so a pivot's rows and columns, and later a chart's axis (CP1), group and
// order by it without a rule of their own.
//
//   GROUPS                 [[key, word]]: y Year, q Quarter, m Month, w Week, d Day
//   offers(days)           the groups a source offers: Year, Quarter, Month where it holds months alone; Week and Day too where it holds days
//   holds(keys)            "d" where every key given is a day, "m" where every one is a month (an empty one is no date), else ""
//   key(k, g)              the period a month or a day stands in: "2026", "2026-Q1", "2026-03", "2026-W11", "2026-03-14"; a month asked
//                          for its week or day stays its month (it cannot say); what is no date: ""
//   day(n)                 a day's number as the app keeps it (1 January 1900 is 1; its hour left out) as the day: "2026-03-14"
//   name(key, long)        a period in words: "2026", "Q1 2026", "Mar 2026" ("March 2026"), "Week 11, 2026", "14 Mar 2026"; "": "No date"
//   word(g)                a group's word, "Quarter";  many(g) "quarters";  a(g) "a quarter"
// and for a chart's axis and its colours (step CP1b, points C2 and C40), which name a date field and its period in one key:
//   dim(k, g, w)           "month:q": the field `month` by quarter; w "-": the period without its year ("month:m-", January to December), w "+": the
//                          year that period stands in (a week's own year: 30 December 2024 is in week 1 of 2025)
//   part(dim)              -> { k, g, w } of such a key, or null of any other
//   of(key, w)             a period's key as `w` asks it: "2026-Q1" -> "Q1" or "2026"; a period without its year is named by `name` too ("Jan", "Week 11", "14 Mar")
//   all(g)                 every period of a year without its year, in their order: the twelve months, the four quarters; none for weeks and days
//   back(key)              the same period a year before ("2026-W11" -> "2025-W11")
//   next(key)              the period after it: "2026-Q4" -> "2027-Q1", "2026-02-28" -> "2026-03-01"
//   called(k)              every name a month or a day goes by, in words and as a key, in each of its periods
//   short(key, year)       a period for an axis: "Q1", "W11", "14 Mar"; `year`: with its year, "Q1 26"
PORTAL.periods = (function () {
  var GROUPS = [["y", "Year"], ["q", "Quarter"], ["m", "Month"], ["w", "Week"], ["d", "Day"]];
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var RM = /^(\d{4})-(\d\d)$/, RD = /^(\d{4})-(\d\d)-(\d\d)$/;
  function two(n) { return (n < 10 ? "0" : "") + n; }
  function offers(days) { return GROUPS.slice(0, days ? 5 : 3).map(function (g) { return g[0]; }); }
  function holds(keys) {
    var d = 0, m = 0, n = 0; (keys || []).forEach(function (k) { k = String(k == null ? "" : k); if (!k) return; n++; if (RD.test(k)) d++; else if (RM.test(k)) m++; });
    return n && d === n ? "d" : n && m === n ? "m" : "";
  }
  // the days since 1 March of year 0 (a count of days alone, no clock): what a weekday and a year's first week are worked out from
  function count(y, m, d) { y -= m <= 2 ? 1 : 0; var era = Math.floor(y / 400), yoe = y - era * 400, doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1; return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy; }
  // the week of a day as the calendar counts it: a week begins on Monday, a year's first week holds its first Thursday
  function week(y, m, d) {
    var n = count(y, m, d), wd = ((n + 2) % 7 + 7) % 7 + 1, thu = n - wd + 4, lo = y - 1, hi = y + 1;      // wd: Monday 1 to Sunday 7; the Thursday of its week says its year
    var yr = thu < count(y, 1, 1) ? lo : thu >= count(hi, 1, 1) ? hi : y;
    return yr + "-W" + two(Math.floor((thu - count(yr, 1, 1)) / 7) + 1);
  }
  function day(n) { var z = Math.floor(n) + 693899, era, doe, yoe, doy, mp, m; era = Math.floor(z / 146097); doe = z - era * 146097; yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365); doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100)); mp = Math.floor((5 * doy + 2) / 153); m = mp + (mp < 10 ? 3 : -9); return ("000" + (yoe + era * 400 + (m <= 2 ? 1 : 0))).slice(-4) + "-" + two(m) + "-" + two(doy - Math.floor((153 * mp + 2) / 5) + 1); }
  function key(k, g) {
    k = String(k == null ? "" : k); var d = RD.exec(k), m = d || RM.exec(k); if (!m) return "";
    if (g === "y") return m[1]; if (g === "q") return m[1] + "-Q" + Math.ceil(+m[2] / 3); if (g === "m" || !d) return m[1] + "-" + m[2];
    return g === "w" ? week(+d[1], +d[2], +d[3]) : k;
  }
  function name(k, long) {
    k = String(k == null ? "" : k); var x; if (BARE.test(k)) return name("2000-" + k, long).replace(/,? 2000$/, "");
    if (/^\d{4}$/.test(k)) return k;
    if ((x = /^(\d{4})-Q([1-4])$/.exec(k))) return "Q" + x[2] + " " + x[1];
    if ((x = /^(\d{4})-W(\d\d)$/.exec(k))) return "Week " + (+x[2]) + ", " + x[1];
    if ((x = RM.exec(k))) return ((long ? LONG : MON)[+x[2] - 1] || x[2]) + " " + x[1];
    if ((x = RD.exec(k))) return (+x[3]) + " " + ((long ? LONG : MON)[+x[2] - 1] || x[2]) + " " + x[1];
    return k || "No date";
  }
  // every name a month or a day goes by, in each period it stands in: what a file asks of its rows (PORTAL.names.telling)
  function called(v) {
    var l = []; GROUPS.forEach(function (g) { var k = key(v, g[0]); if (k) [k, of(k, "-"), of(k, "+")].forEach(function (x) { l.push(x, name(x), name(x, true), short(x, true), short(x, false)); }); }); return l;
  }
  var WORDS = { y: ["years", "a year"], q: ["quarters", "a quarter"], m: ["months", "a month"], w: ["weeks", "a week"], d: ["days", "a day"] }, PART = /^(.+):([yqmwd])([+-]?)$/, BARE = /^(\d\d|Q[1-4]|W\d\d|\d\d-\d\d)$/;
  function many(g) { return (WORDS[g] || WORDS.m)[0]; }
  function a(g) { return (WORDS[g] || WORDS.m)[1]; }
  function dim(k, g, w) { return k + ":" + g + (w || ""); }
  function part(d) { var x = PART.exec(String(d == null ? "" : d)); return x ? { k: x[1], g: x[2], w: x[3] } : null; }
  function of(k, w) { k = String(k == null ? "" : k); return !w || !k ? k : w === "+" ? k.slice(0, 4) : k.slice(5) || k; }
  function all(g) { var n = g === "m" ? 12 : g === "q" ? 4 : 0, o = [], i; for (i = 1; i <= n; i++) o.push(g === "q" ? "Q" + i : two(i)); return o; }
  function back(k) { k = String(k); return /^\d{4}/.test(k) ? ("000" + (+k.slice(0, 4) - 1)).slice(-4) + k.slice(4) : k; }
  function next(k) {
    var x = PARTS(k); if (!x) return k; if (x.g === "y") return String(x.y + 1);
    if (x.g === "q") return x.n > 3 ? x.y + 1 + "-Q1" : x.y + "-Q" + (x.n + 1); if (x.g === "m") return x.n > 11 ? x.y + 1 + "-01" : x.y + "-" + two(x.n + 1);
    if (x.g === "d") return day(count(x.y, x.n, x.d) - 693899 + 1);
    var n = count(x.y, 1, 4); n = n - ((n + 2) % 7 + 7) % 7 + x.n * 7; return key(day(n - 693899), "w");      // the Monday after it: 4 January always stands in week 1
  }
  function PARTS(k) {
    var x; k = String(k); if (/^\d{4}$/.test(k)) return { g: "y", y: +k }; if ((x = /^(\d{4})-([QW])(\d+)$/.exec(k))) return { g: x[2].toLowerCase(), y: +x[1], n: +x[3] };
    return (x = RD.exec(k)) ? { g: "d", y: +x[1], n: +x[2], d: +x[3] } : (x = RM.exec(k)) ? { g: "m", y: +x[1], n: +x[2] } : null;
  }
  function short(k, year) {
    var x = PARTS(k), y = x && year ? " " + String(k).slice(2, 4) : ""; if (!x) return BARE.test(k) ? short("2000-" + k) : name(k);
    return x.g === "y" ? String(k) : (x.g === "q" ? "Q" + x.n : x.g === "w" ? "W" + x.n : x.g === "m" ? MON[x.n - 1] || k : x.d + " " + (MON[x.n - 1] || k)) + y;
  }
  function word(g) { var f = GROUPS.filter(function (x) { return x[0] === g; })[0]; return f ? f[1] : ""; }
  return { GROUPS: GROUPS, offers: offers, holds: holds, key: key, day: day, name: name, word: word, many: many, a: a, dim: dim, part: part, of: of, all: all, back: back, next: next, short: short, called: called };
})();
