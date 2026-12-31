// A period in words, long and short, and its key read back. English; the page puts it into other languages. Values in, values out.
// Its key: "2026", "2026-Q1", "2026-03", "2026-W11", "2026-03-14"; without its year "Q1", "03", "W11", "03-14". What a period is, and which one a day stands in: periods.ts.

export interface PeriodParts { g: string; y: number; n?: number; d?: number }      // its group (y, q, m, w, d), its year, its number in the year, its day

export var MONTH_KEY = /^(\d{4})-(\d\d)$/, DAY_KEY = /^(\d{4})-(\d\d)-(\d\d)$/;
var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var BARE = /^(\d\d|Q[1-4]|W\d\d|\d\d-\d\d)$/;                         // a period without its year

// "2026", "Q1 2026", "Mar 2026" (`long`: "March 2026"), "Week 11, 2026", "14 Mar 2026"; without its year "Jan", "Week 11", "14 Mar"; "": "No date".
export function periodName(k: any, long?: unknown): string {
  k = String(k == null ? "" : k); var x: RegExpExecArray | null; if (BARE.test(k)) return periodName("2000-" + k, long).replace(/,? 2000$/, "");
  if (/^\d{4}$/.test(k)) return k;
  if ((x = /^(\d{4})-Q([1-4])$/.exec(k))) return "Q" + x[2] + " " + x[1];
  if ((x = /^(\d{4})-W(\d\d)$/.exec(k))) return "Week " + (+x[2]) + ", " + x[1];
  if ((x = MONTH_KEY.exec(k))) return ((long ? LONG : MON)[+x[2] - 1] || x[2]) + " " + x[1];
  if ((x = DAY_KEY.exec(k))) return (+x[3]) + " " + ((long ? LONG : MON)[+x[2] - 1] || x[2]) + " " + x[1];
  return k || "No date";
}
// The parts of a key; null: it is no period with its year.
export function periodParts(k: any): PeriodParts | null {
  var x: RegExpExecArray | null; k = String(k); if (/^\d{4}$/.test(k)) return { g: "y", y: +k }; if ((x = /^(\d{4})-([QW])(\d+)$/.exec(k))) return { g: x[2].toLowerCase(), y: +x[1], n: +x[3] };
  return (x = DAY_KEY.exec(k)) ? { g: "d", y: +x[1], n: +x[2], d: +x[3] } : (x = MONTH_KEY.exec(k)) ? { g: "m", y: +x[1], n: +x[2] } : null;
}
// For an axis: "Q1", "W11", "14 Mar"; `year`: with its year, "Q1 26".
export function periodShort(k: any, year?: unknown): string {
  var x = periodParts(k), y = x && year ? " " + String(k).slice(2, 4) : ""; if (!x) return BARE.test(k) ? periodShort("2000-" + k) : periodName(k);
  return x.g === "y" ? String(k) : (x.g === "q" ? "Q" + x.n : x.g === "w" ? "W" + x.n : x.g === "m" ? MON[x.n! - 1] || k : x.d + " " + (MON[x.n! - 1] || k)) + y;
}
