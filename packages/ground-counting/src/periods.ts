// Days by year, quarter, month, week and day: one rule for a pivot, a chart's axis and its colours, and a downloaded file. Values in, values out; nothing goes by the clock.
// A source keeps a date as its month ("2026-03") or, where it holds days, as its day ("2026-03-14"). A period is a key that sorts as text in the order of time.
// A date field and its period stand in one key: "month:q" is the field `month` by quarter; "month:m-" the period without its year (January to December);
// "month:w+" the year that period stands in (a week's own year: 30 December 2024 is in week 1 of 2025). How a period is written: periods-words.ts.
import { DAY_KEY, MONTH_KEY, periodName, periodParts, periodShort } from './periods-words.ts';

export interface PeriodDim { k: string; g: string; w: string }        // a field, its group, and "", "-" or "+"

var GROUPS: [string, string][] = [["y", "Year"], ["q", "Quarter"], ["m", "Month"], ["w", "Week"], ["d", "Day"]];
var WORDS: Record<string, [string, string]> = { y: ["years", "a year"], q: ["quarters", "a quarter"], m: ["months", "a month"], w: ["weeks", "a week"], d: ["days", "a day"] };
var PART = /^(.+):([yqmwd])([+-]?)$/;
function two(n: number): string { return (n < 10 ? "0" : "") + n; }

// The groups a source offers: Year, Quarter, Month where it holds months alone; Week and Day too where it holds days.
function offers(days: unknown): string[] { return GROUPS.slice(0, days ? 5 : 3).map(function (g) { return g[0]; }); }
// "d" where every key given is a day, "m" where every one is a month (an empty one is no date), else "".
function holds(keys: readonly unknown[] | null | undefined): string {
  var d = 0, m = 0, n = 0; (keys || []).forEach(function (v) { var k = String(v == null ? "" : v); if (!k) return; n++; if (DAY_KEY.test(k)) d++; else if (MONTH_KEY.test(k)) m++; });
  return n && d === n ? "d" : n && m === n ? "m" : "";
}
// The days since 1 March of year 0: what a weekday and a year's first week are worked out from.
function count(y: number, m: number, d: number): number { y -= m <= 2 ? 1 : 0; var era = Math.floor(y / 400), yoe = y - era * 400, doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1; return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy; }
// The week of a day as the calendar counts it: a week begins on Monday, a year's first week holds its first Thursday.
function week(y: number, m: number, d: number): string {
  var n = count(y, m, d), wd = ((n + 2) % 7 + 7) % 7 + 1, thu = n - wd + 4, lo = y - 1, hi = y + 1;      // wd: Monday 1 to Sunday 7; the Thursday of its week says its year
  var yr = thu < count(y, 1, 1) ? lo : thu >= count(hi, 1, 1) ? hi : y;
  return yr + "-W" + two(Math.floor((thu - count(yr, 1, 1)) / 7) + 1);
}
// A day's number as the app keeps it, a workbook's (1 March 1900 is 61; its hour left out), as the day: "2026-03-14".
function day(n: number): string { var z = Math.floor(n) + 693899, era: number, doe: number, yoe: number, doy: number, mp: number, m: number; era = Math.floor(z / 146097); doe = z - era * 146097; yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365); doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100)); mp = Math.floor((5 * doy + 2) / 153); m = mp + (mp < 10 ? 3 : -9); return ("000" + (yoe + era * 400 + (m <= 2 ? 1 : 0))).slice(-4) + "-" + two(m) + "-" + two(doy - Math.floor((153 * mp + 2) / 5) + 1); }
// The period a month or a day stands in. A month asked for its week or day stays its month (it cannot say); what is no date: "".
function key(k: any, g: string): string {
  k = String(k == null ? "" : k); var d = DAY_KEY.exec(k), m = d || MONTH_KEY.exec(k); if (!m) return "";
  if (g === "y") return m[1]; if (g === "q") return m[1] + "-Q" + Math.ceil(+m[2] / 3); if (g === "m" || !d) return m[1] + "-" + m[2];
  return g === "w" ? week(+d[1], +d[2], +d[3]) : k;
}
// Every name a month or a day goes by, in words and as a key, in each of its periods: what a file asks of its rows.
function called(v: unknown): string[] {
  var l: string[] = []; GROUPS.forEach(function (g) { var k = key(v, g[0]); if (k) [k, of(k, "-"), of(k, "+")].forEach(function (x) { l.push(x, periodName(x), periodName(x, true), periodShort(x, true), periodShort(x, false)); }); }); return l;
}
// A group's words: "quarters", "a quarter".
function many(g: string): string { return (WORDS[g] || WORDS.m)[0]; }
function a(g: string): string { return (WORDS[g] || WORDS.m)[1]; }
function dim(k: string, g: string, w?: string): string { return k + ":" + g + (w || ""); }
function part(d: unknown): PeriodDim | null { var x = PART.exec(String(d == null ? "" : d)); return x ? { k: x[1], g: x[2], w: x[3] } : null; }
// A period's key as `w` asks it: "2026-Q1" -> "Q1" ("-") or "2026" ("+").
function of(k: any, w?: string): string { k = String(k == null ? "" : k); return !w || !k ? k : w === "+" ? k.slice(0, 4) : k.slice(5) || k; }
// Every period of a year without its year, in their order: the twelve months, the four quarters; none for weeks and days.
function all(g: string): string[] { var n = g === "m" ? 12 : g === "q" ? 4 : 0, o: string[] = [], i; for (i = 1; i <= n; i++) o.push(g === "q" ? "Q" + i : two(i)); return o; }
// The same period a year before.
function back(k: any): string { k = String(k); return /^\d{4}/.test(k) ? ("000" + (+k.slice(0, 4) - 1)).slice(-4) + k.slice(4) : k; }
// The period after it: "2026-Q4" -> "2027-Q1", "2026-02-28" -> "2026-03-01".
function next(k: any): string {
  var x = periodParts(k); if (!x) return k; if (x.g === "y") return String(x.y + 1);
  if (x.g === "q") return x.n! > 3 ? x.y + 1 + "-Q1" : x.y + "-Q" + (x.n! + 1); if (x.g === "m") return x.n! > 11 ? x.y + 1 + "-01" : x.y + "-" + two(x.n! + 1);
  if (x.g === "d") return day(count(x.y, x.n!, x.d!) - 693899 + 1);
  var n = count(x.y, 1, 4); n = n - ((n + 2) % 7 + 7) % 7 + x.n! * 7; return key(day(n - 693899), "w");      // the Monday after it: 4 January always stands in week 1
}
function word(g: string): string { var f = GROUPS.filter(function (x) { return x[0] === g; })[0]; return f ? f[1] : ""; }

export const periodRules = { GROUPS: GROUPS, offers: offers, holds: holds, key: key, day: day, name: periodName, word: word, many: many, a: a, dim: dim, part: part, of: of, all: all, back: back, next: next, short: periodShort, called: called };
