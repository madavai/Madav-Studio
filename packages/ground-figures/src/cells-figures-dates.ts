// A table's figures, dates and times: read from a cell's words, and written as the cell says. A figure and a day are kept as they were typed and only
// shown another way, so what is kept never changes with a format. One rule says each thing, for a slide, a dashboard, a data source and a file.
// It is one closed function of several rules that ask each other. What it needs of others is handed in (`ask`) and asked each time a rule runs.

// What a person typed, a file gave or another part keeps: its fields are looked at before they are used.
export type Loose = { [field: string]: any };
// The same, where not even that is known: a rule asks for its words, its figure or its field before it uses it.
export type Raw = any;
type Two = (x: number) => string;

// How a figure is written: `k` its kind (num, cur, pct, short, date, acc, text, sci, frac, dur, own), `d` its decimals, `p` which date, time or fraction,
// `ng` below zero in red (r), in brackets (b) or both, `th` 0 no thousands apart, `cur` a currency's three letters, `pre` and `suf` words of one's own,
// `h` in hundredths, as a table read before per cents had one meaning.
export interface Form { k: string; d?: number; p?: string; ng?: string; th?: number; cur?: string; pre?: string; suf?: string; h?: number }
// A run of words with a look of its own, and a cell: `t` its words, `fm` its formula, `ff` its result as a file saved it, `nf` its form, `r` its role.
export interface Run { t: string; [look: string]: unknown }
export interface Cell { t: string; fm?: string; ff?: number | boolean; nf?: Form; runs?: Run[]; r?: string; cs?: number; rs?: number; [more: string]: any }
export interface Table { rows: Cell[][]; [more: string]: any }
// A figure read: its value, the decimals it was typed with, the sign or letters before and after it, whether it was typed as a per cent or with its thousands apart.
export interface Figure { v: number; d: number; pre: string; suf: string; pct: boolean; grp: boolean }
export interface FigureLike { v: number; d: number; pre?: string; suf?: string; pct?: boolean; grp?: boolean }
// A day or a time read, as a spreadsheet counts days (`v`): whether the words named one day, and whether they named a time.
export interface Day { v: number; day: boolean; time: boolean }
// The currency's sign the place writes, where it is not the app's own.
export interface SignSaid { sign?: unknown }
// A column being added up; its total; its facts, read cell by cell.
export interface Adding { v: number; any: boolean; all: boolean; like: { x: Figure; nf: Form | null } | null; d: number; grp: boolean }
export interface Total { v: number; d: number; grp: boolean; like: { x: Figure; nf: Form | null }; sa?: number[]; dv?: unknown }
export interface Facts { S: Adding; lo: number; hi: number; big: number; n: number; tot: number; dt: boolean }
// What a cell says: its words, the figure or the day they show, and what the drawing asks (red, accounting's pieces, a tick, a total, an average ...).
export interface Said { t: string; [more: string]: any }

export interface FormulaRules { numSay(v: number): string; addr(row: number, column: number): string; [more: string]: any }
export interface FiguresAsk {
  readonly NFS: readonly string[];                                    // the kinds of a form, one list for the cleaner and the writing
  readonly RUNS_ON: readonly (readonly string[])[];                   // the names of months and days that a list runs on through, in three languages
  tres(q: Table): Table;                                              // a table with its formulas worked out
  readonly page: {                                                    // what the page holds, asked each time: some of it comes later, some never does
    SIGNS(): Loose | undefined; sign(): ((of?: { currency: string }) => unknown) | undefined;      // the signs of the currencies, and the app's own rule of one
    shell(): unknown; formula(): FormulaRules; howmade(): Loose | undefined;
  };
}

// A new line in a cell reads as a space wherever words are looked for, ordered or compared.
export function flat(t: string): string { return t.indexOf("\n") < 0 ? t : t.replace(/\s*\n\s*/g, " "); }

export function figuresDates(ask: FiguresAsk) {
  // The signs of money, the longest first: made once for one table of signs, for they are asked for every cell that is no plain figure.
  var SIGNS: Loose | null = null, SIGNED: string[] = null as never;      // made once for the app's one table of signs: `tnum` asks for every cell that is no plain figure
  function moneySigns(): string[] { var S = ask.page.SIGNS() || {}; if (S === SIGNS) return SIGNED; SIGNS = S; return SIGNED = Object.keys(S).map(function (k) { return String(S[k]).trim(); }).filter(Boolean).sort(function (a, b) { return b.length - a.length; }); }
  // Three letters that are money, as the reader of a file has them. "SKU 2" names a thing.
  var COINS = /^(?:EUR|USD|GBP|JPY|CNY|INR|KRW|BRL|CAD|AUD|MXN|NZD|HKD|ILS|VND|PHP|TWD|CHF|SEK|NOK|DKK|PLN|CZK|HUF|ZAR|SGD|TRY|AED|SAR|IDR|THB|MYR|EGP|NGN)$/;      // three letters that are money, as the reader of a file has them (`CODES`): "SKU 2" names a thing
  // A figure read from a cell's words, or null where they are none: 1,234.5, (12), -3 %, $1.2M, 12,5, 1 234. A phone number, a card's number and a day are none.
  function tnum(text: unknown): Figure | null {
    var s = String(text == null ? "" : text).trim(), neg = false, pre = "", suf = "", pct = false, mul = 1, m: RegExpExecArray | null, i, L;
    if (!s || s.length > 40) return null; if (s.charAt(0) === "+" && s.replace(/\D/g, "").length >= 10 && !/[.,]/.test(s)) return null; if (s.length > 15 && /^[-+]?\d{16,}$/.test(s)) return null;      // a plus and ten digits or more: a phone number; sixteen digits or more: a card or an account, as the reader of a file has them
    if (s.length < 16 && (m = /^-?\d+(?:\.(\d+))?$/.exec(s))) return { v: +s, d: m[1] ? Math.min(6, m[1].length) : 0, pre: "", suf: "", pct: false, grp: false };      // a plain figure, the most there are of: the same answer at once
    if (/^(?:\d{1,2}\.\d{1,2}\.(?:\d{4}|\d{2})|\d{4}\.\d{1,2}\.\d{1,2})(?!\d)/.test(s)) return null;      // a day written with full stops is no figure, as the reader of a file has it
    if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1).trim(); }                      // a figure in brackets is below zero
    if ((m = /^[-−+]\s*/.exec(s))) { if (m[0].charAt(0) !== "+") neg = !neg; s = s.slice(m[0].length); }
    for (L = moneySigns(), i = 0; i < L.length; i++) {                                       // a currency's sign, before or after
      if (s.indexOf(L[i]) === 0) { pre = L[i]; s = s.slice(L[i].length).trim(); break; }
      if (s.length > L[i].length && s.slice(-L[i].length) === L[i]) { suf = (/\s$/.test(s.slice(0, -L[i].length)) ? " " : "") + L[i]; s = s.slice(0, -L[i].length).trim(); break; }
    }
    if (!pre && !suf) {                                                                     // or its three letters
      if ((m = /^([A-Z]{3})\s?(?=[\d.,])/.exec(s)) && COINS.test(m[1])) { pre = m[1] + " "; s = s.slice(m[0].length); }
      else if ((m = /^(.*\d[.,]?)\s?([A-Z]{3})$/.exec(s)) && COINS.test(m[2])) { suf = " " + m[2]; s = m[1]; }
    }
    if ((pre || suf) && !neg) { if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1).trim(); } else if (/^[-–]$/.test(s)) s = "0"; }      // as accounting writes it: brackets after the sign, a dash for nought
    if ((m = /^[-−]\s*/.exec(s))) { neg = !neg; s = s.slice(m[0].length); }             // a minus after the currency's sign
    if ((m = /\s?%$/.exec(s))) { pct = true; s = s.slice(0, -m[0].length); }
    else if ((m = /\s?(k|K|m|M|bn)$/.exec(s)) && (pre || suf || (m[0] === m[1] && m[1] !== "m"))) {      // a size is money's, or written on the figure: "5 m" is 5 of a unit (as `sizeIn` of the reader has it)
      mul = m[1] === "bn" ? 1e9 : /m/i.test(m[1]) ? 1e6 : 1e3; s = s.slice(0, -m[0].length); }
    var apart = /[\s']/.test(s); if (apart && /\d[.,]?\s+(?!(?:\d{2}\s)*\d{3}(?!\d))\d/.test(s)) return null;      // spaces that part no thousands: "+49 170 1234567" is a phone number, as the reader of a file has it
    s = s.replace(/[\s']/g, "");      // a space of any kind (a thin or a hard one too) or an apostrophe parts thousands
    if (!/^(\d[\d.,]*|[.,]\d+)$/.test(s)) return null;
    var dots = s.split(".").length - 1, commas = s.split(",").length - 1, dec = "";
    if (dots && commas) dec = s.lastIndexOf(".") > s.lastIndexOf(",") ? "." : ",";         // both: the last one parts the decimals
    else if (commas === 1 && !/^\d{1,3},\d{3}$/.test(s)) dec = ",";                         // one comma that parts no thousands: a decimal comma
    else if (dots === 1) dec = ".";
    var at = dec ? s.lastIndexOf(dec) : -1, head = at < 0 ? s : s.slice(0, at), tail = at < 0 ? "" : s.slice(at + 1);
    if (/[.,]/.test(tail)) return null;
    var v = parseFloat((head.replace(/[.,]/g, "") || "0") + (tail ? "." + tail : "")) * mul; if (!isFinite(v)) return null;
    if (pct) v /= 100;                                                // "25%" is the figure 0.25
    return { v: neg ? -v : v, d: mul > 1 ? 0 : Math.min(6, tail.length), pre: pre, suf: suf, pct: pct, grp: apart || /[.,]/.test(head) };
  }
  // A figure typed in a field (a goal, a limit, a filter's two ends). It is read as a cell's is, with two things of the field's own: in French and Spanish one full
  // stop with three figures after it parts thousands (1.000 is one thousand, never after a lone nought), and a size after a figure is one ("5 m" is five million).
  // "90%" is 90 there. `figField` says a figure so that `figTyped` reads the same one back.
  function fieldEn(): boolean { var L = (ask.page.shell() as Loose) && (ask.page.shell() as Loose).lang; return !L || !L.now || L.now() === "en"; }
  function figTyped(text: unknown): number {
    var s = String(text == null ? "" : text).trim(), x; if (/^[-+]?\d+(\.\d+)?e[-+]?\d+$/i.test(s)) return isFinite(+s) ? +s : NaN;
    if (!fieldEn() && !/\d\s?(k|m|bn)$/i.test(s)) s = s.replace(/^([^\d.,]*0*[1-9]\d{0,2})\.(\d{3}[^\d.,]*)$/, "$1$2");
    s = s.replace(/^([^\d.,]*0+),(\d{3}[^\d.,]*)$/, "$1.$2");      // nothing is parted after a lone nought: "0,750" is 0.75 in every language, as "0.750" is
    x = tnum(/\d\s?(k|m|bn)$/i.test(s) ? "USD " + s : s); return !x ? NaN : x.pct ? Math.round(x.v * 1e8) / 1e6 : x.v;
  }
  function figField(v: unknown, dec?: number): string {
    if (typeof v !== "number" || !isFinite(v)) return ""; var k = Math.pow(10, dec || 0), t = (Math.round(v * k) / k || 0).toLocaleString("en-US", { maximumFractionDigits: dec || 0 });
    return !fieldEn() && /^-?[1-9]\d{0,2}\.\d{3}$/.test(t) ? t + "0" : t;
  }
  // A cell's figure as its form reads it: none under Text; a duration (26:30), a fraction (1 1/2) and a power of ten (1.2E+4) under their own forms; else its words'.
  // Asked wherever the cell itself is at hand, never its words alone.
  function tfig(c: Cell): Figure | null {
    var k = c.nf && c.nf.k, x = k === "text" ? null : tnum(c.t), t, m: Raw, v; if (x || !/^(dur|frac|sci)$/.test(k!)) return x; t = String(c.t || "").trim();
    if (k === "dur" && (m = /^-?(\d{1,6}):([0-5]\d)(?::([0-5]\d))?$/.exec(t))) v = (m[1] * 3600 + m[2] * 60 + (+m[3] || 0)) / 86400;
    if (k === "frac" && (m = /^-?(?:(\d{1,9})\s+)?(\d{1,9})\/([1-9]\d{0,8})$/.exec(t))) v = (+m[1] || 0) + m[2] / m[3];
    if (k === "sci" && /^-?\d{1,20}(\.\d{1,20})?e[-+]?\d{1,3}$/i.test(t)) v = Math.abs(+t);
    return v === undefined || !isFinite(v) ? null : { v: t.charAt(0) === "-" ? -v : v, d: 0, pre: "", suf: "", pct: false, grp: false };
  }
  // A figure of a data source's record as its cell is typed: 25 of a column of per cents is "25%", 10.5 of one of dollars "$10.50", with every decimal it has.
  // `own`: the form the file itself writes the column in (null: plain figures), which alone says what a record's figure is worth, never a form laid over it.
  function figWords(v: number | null | undefined, nf?: Raw, own?: Raw): string {
    if (v == null) return ""; if (own && (own.k === "pct" || own.k === "dur")) nf = own; var t = String(v), d, k = nf && nf.k, S = ask.page.SIGNS() || {}, two: Two; if (k === "pct") return own === undefined || (own && own.k === "pct") ? t + "%" : t; if (k === "dur") { d = Math.round(Math.abs(v) * 86400); two = function (x) { return (x < 10 ? ":0" : ":") + x; }; return (v < 0 && d ? "-" : "") + Math.floor(d / 3600) + two(Math.floor(d / 60) % 60) + (nf.p === "s" || d % 60 ? two(d % 60) : ""); }
    if (k !== "cur" || !nf.cur || /e/i.test(t)) return t;      // money in the app's own sign names no currency: the figure as it is, its form writes the sign (`curSign`); never a sign looked up by no name
    d = (t.split(".")[1] || "").length; if (d < (nf.d || 0)) t = v.toFixed(nf.d); return (v < 0 ? "-" : "") + (S[nf.cur] ? String(S[nf.cur]).trim() : nf.cur + " ") + t.replace(/^-/, "");
  }
  // The words a cell is put in order and tried by a condition with. Those that are no figure stand behind a mark nobody sees.
  function tkey(c: Cell): string { var k = c.nf && c.nf.k, x; return k === "text" ? (said1(c) ? "\u2060" + c.t : "") : /^(dur|frac|sci)$/.test(k!) && (x = tfig(c)) ? FORMULA().numSay(x.v) : flat(c.t || ""); }
  // A per cent the way a spreadsheet has it: "25%" typed is the figure 0.25, for every rule. `hundred` gives it in hundredths, with no more figures than were typed;
  // `isPer` says whether a figure shows as a per cent, `tdec` its decimals as typed, said as a per cent or not.
  function hundred(v: number): number { return +(v * 100).toPrecision(15); }
  function isPer(x: { pct?: boolean } | null | undefined, nf?: Form | null): boolean { return nf ? nf.k === "pct" : !!x && !!x.pct; }
  function tdec(x: { d?: number; pct?: boolean }, per?: boolean): number { return Math.max(0, (x.d || 0) + (x.pct ? 2 : 0) - (per ? 2 : 0)); }
  // What is typed into a cell written as a per cent, as it is kept: a plain figure of 1 or more is so many per cent, a smaller one the figure itself.
  function tper(t: string, nf?: Raw): string {
    var x = nf && nf.k === "pct" ? tnum(t) : null; if (!x || x.pct || x.pre || x.suf || (!nf.h && Math.abs(x.v) < 1)) return t;
    return signed(t, x);
  }
  function tperIn(c: Cell, nf?: Form | null): void { var t = tper(c.t, nf); if (t !== c.t) respell(c, t); }
  // A plain figure's words with the per cent sign after its last digit; where they would not read back as the same figure (1.2k), the figure itself with the sign.
  function signed(t: Raw, x: Figure): string {
    t = String(t); var i = t.length; while (i > 0 && !/[\d.,]/.test(t.charAt(i - 1))) i--;
    var to = t.slice(0, i) + "%" + t.slice(i), y = tnum(to); return y && y.pct && y.v === x.v / 100 && y.d === x.d ? to : FORMULA().numSay(x.v) + "%";
  }
  // A cell's words said anew, one sign put in or taken out: each run of words keeps its look.
  function respell(c: Cell, to: string): void {
    var was = String(c.t || ""), a = 0, z = 0; c.t = to; if (!Array.isArray(c.runs) || !c.runs.length) return;
    while (a < was.length && a < to.length && was.charAt(a) === to.charAt(a)) a++; while (z < was.length - a && z < to.length - a && was.charAt(was.length - 1 - z) === to.charAt(to.length - 1 - z)) z++;
    var at = 0, put: string | null = to.slice(a, to.length - z), out: Run[] = []; c.runs.forEach(function (r, k) {
      var t = String(r.t || ""), b = at + t.length, s = t.slice(0, Math.max(0, a - at)); if (put !== null && (b >= a && a > at || b > a || k === c.runs!.length - 1)) { s += put; put = null; }
      s += t.slice(Math.max(0, was.length - z - at)); at = b; if (s) out.push(Object.assign({}, r, { t: s }));
    });
    c.runs = out; if (!out.length) delete c.runs;
  }
  // Whether a column's figures are per cents: its first one says it.
  function isPerCol(q: Table, c: number): boolean { q = ask.tres(q); for (var B = tbody(q), i = B[0]; i < B[1]; i++) { var k = q.rows[i][c], x = k && tnum(k.t); if (x) return isPer(x, k.nf); } return false; }
  function FORMULA(): FormulaRules { return ask.page.formula(); }
  function roundUp(a: number, d: number): string { var k = Math.pow(10, d); return (Math.round(a * k + 1e-9) / k).toFixed(d); }      // a tie goes up, as a spreadsheet rounds
  function apartBy3(s: string): string { var i = s.indexOf("."), w = i < 0 ? s : s.slice(0, i); return w.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (i < 0 ? "" : s.slice(i)); }
  // The currency's sign: of the form's own currency, else the one the place says, else the app's.
  function curSign(nf?: Form | null, o?: SignSaid | null): string {
    if (nf && nf.cur) { var S = ask.page.SIGNS() || {}; return typeof ask.page.sign() === "function" ? String(ask.page.sign()!({ currency: nf.cur })) : S[nf.cur] || nf.cur + " "; }
    return o && o.sign != null ? String(o.sign) : typeof ask.page.sign() === "function" ? String(ask.page.sign()!()) : "";
  }
  // A figure as words, by its form; with no form as it was typed, its own sign and decimals.
  function tfmt(n: Raw, nf?: Raw, o?: SignSaid | null): string {
    if (typeof n === "number") n = { v: n, d: 0, pre: "", suf: "", pct: false, grp: false };
    var k = nf && nf.k !== "text" && ask.NFS.indexOf(nf.k) >= 0 ? nf.k : "", own = nf && typeof nf.d === "number", per = k ? k === "pct" : n.pct, d = own ? Math.max(0, Math.min(6, Math.round(nf.d))) : Math.min(6, tdec(n, per));
    if (k === "date") return tdfmt(n.v, nf.p); if (k === "acc") return tacc(n, nf, o).slice(0, 2).join(" ").trim();
    var body: Raw, a = Math.abs(per ? hundred(n.v) : n.v);
    if (k === "short") {                                              // short figures: a thousand K, a million M, a billion bn
      var U: [string, number][] = [["", 1], ["K", 1e3], ["M", 1e6], ["bn", 1e9]], u = 0; while (u < 3 && a >= U[u + 1][1]) u++;
      var dd = own ? d : u ? 1 : d; body = roundUp(a / U[u][1], dd);
      if (u < 3 && +body >= 1000 && u) { u++; body = roundUp(a / U[u][1], dd); }
      if (!own && u) body = body.replace(/\.0+$/, "");
      body = (u ? body : apartBy3(body)) + U[u][0];
    } else if (k === "sci") { body = a.toExponential(own ? d : 2).split("e"); body = body[0] + "E" + body[1].charAt(0) + (body[1].length < 3 ? "0" : "") + body[1].slice(1); }
    else if (k === "frac") body = tfrac(a, +nf.p || 99);
    else if (k === "dur") { var se = nf.p === "s", sc = Math.floor(a * (se ? 86400 : 1440) + (se ? 0.5 : 1e-4)), two = function (x: number) { return (x < 10 ? ":0" : ":") + x; }; body = Math.floor(sc / (se ? 3600 : 60)) + (se ? two(Math.floor(sc / 60) % 60) : "") + two(sc % 60); }
    else { body = roundUp(a, d); if ((k || n.grp) && !(nf && nf.th === 0)) body = apartBy3(body); }
    var zero = !/[1-9]/.test(body), ng = nf && nf.ng, br = n.v < 0 && !zero && (ng === "b" || ng === "rb"), neg = n.v < 0 && !zero && !br ? "-" : "";
    var out;
    if (k === "cur" || (k === "short" && nf.cur)) out = curSign(nf, o) + body;
    else if (k === "pct") out = body + "%";
    else if (k === "own") out = (nf.pre || "") + body + (nf.suf || "");
    else if (k && k !== "pct") out = body;
    else out = (n.pre || "") + body + (n.pct ? "%" : "") + (n.suf || "");
    return br ? "(" + out + ")" : neg + out;
  }
  // A form with the decimals the app shows a figure with, for whatever writes the form into a file: with none said there, 0.25 would be read as 0.
  function nfShown<N extends Form | null | undefined>(nf: N, x: FigureLike | null | undefined): N | Form {
    if (!nf || !x || nf.d != null || !/^(num|cur|pct|short|own)$/.test(nf.k)) return nf; var t = tfmt({ v: x.v, d: x.d, pct: x.pct }, { k: nf.k === "pct" || nf.k === "short" ? nf.k : "num" });
    return Object.assign({}, nf, { d: ((/\.(\d+)/.exec(t) || [])[1] || "").length });
  }
  // Accounting is two pieces on one line, and what keeps the room of a bracket: the sign at the left edge, the figure at the right, ")" or nothing. Nought is a dash.
  function tacc(n: Raw, nf: Raw, o?: SignSaid | null): [string, string, string] {
    if (typeof n === "number") n = { v: n, d: 0 }; var b = tfmt({ v: Math.abs(n.v), d: 0 }, { k: "num", d: nf.d != null ? nf.d : 2, th: nf.th }), z = !/[1-9]/.test(b), br = n.v < 0 && !z;
    return [curSign(nf, o).trim(), z ? "\u2013" : br ? "(" + b + ")" : b, br ? "" : ")"];
  }
  // A figure as a whole and a fraction over `D`, or over the nearest of 1 to 99: 1.5 in eighths is 1 4/8.
  function tfrac(a: number, D: number): string {
    var w = Math.floor(a), f = a - w, n = 0, d = D, i, e, best = 1;
    if (D < 99) n = Math.floor(f * D + 0.5); else for (i = 1; i < 100 && best > 1e-9; i++) { e = Math.floor(f * i + 0.5); if (Math.abs(f - e / i) < best - 1e-12) { best = Math.abs(f - e / i); n = e; d = i; } }
    if (n === d) { w++; n = 0; } return n ? (w ? w + " " : "") + n + "/" + d : String(w);
  }
  // A day is a number, as a spreadsheet counts them: days since 30 December 1899, a time its part of a day. So days are compared whatever way each was typed.
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], DAY0 = Date.UTC(1899, 11, 30);
  // A month's name in three languages, whole or its first letters, as its place from 0, or -1.
  function monthOf(w: Raw): number {
    w = String(w).toLowerCase().replace(/\.$/, ""); if (w.length < 3) return -1;
    var Ls = [ask.RUNS_ON[0], ask.RUNS_ON[1], ask.RUNS_ON[4], ask.RUNS_ON[6]];
    for (var i = 0; i < Ls.length; i++) for (var x = 0; x < 12; x++) { var m = Ls[i][x].toLowerCase(); if (m === w || (w.length >= 3 && m.indexOf(w) === 0)) return x; }
    return -1;
  }
  function dayNo(y: number, m: number, d: number): number | null {
    if (!(y >= 1000 && y <= 9999 && m >= 0 && m <= 11 && d >= 1 && d <= 31)) return null;
    var t = Date.UTC(y, m, d), dt = new Date(t); if (dt.getUTCMonth() !== m || dt.getUTCDate() !== d) return null;
    return Math.round((t - DAY0) / 864e5);
  }
  // A day or a time read from words: 2026-12-12, 12/12/2026 (the day first, unless it cannot be), 12 Dec 2026, Dec 12, 2026, Dec 2026, Q4 2026, with a time or a time alone.
  function tdate(text: unknown): Day | null {
    var s = String(text == null ? "" : text).trim(), m, tm = 0, time = false, y, mo, d, v;
    if (!s || s.length > 40) return null;
    if ((m = /(?:^|[\sT,]+)(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([ap]\.?m\.?)?$/i.exec(s))) {
      var h = +m[1], mi = +m[2], ap = m[4] ? m[4].charAt(0).toLowerCase() : "";
      if (ap) { if (h < 1 || h > 12) return null; h = h % 12 + (ap === "p" ? 12 : 0); }
      if (h > 23 || mi > 59 || (m[3] && +m[3] > 59)) return null;
      tm = (h * 3600 + mi * 60 + (+m[3] || 0)) / 86400; time = true; s = s.slice(0, m.index).trim();
      if (!s) return { v: tm, day: false, time: true };
    }
    var yr = function (t: Raw) { t = +t; return t < 100 ? 2000 + t : t; };
    if ((m = /^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/.exec(s))) { y = +m[1]; mo = +m[2] - 1; d = +m[3]; }
    else if ((m = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4}|\d{2})$/.exec(s))) { var p1 = +m[1], p2 = +m[2]; y = yr(m[3]); if (p1 <= 12 && p2 > 12) { mo = p1 - 1; d = p2; } else { d = p1; mo = p2 - 1; } }
    else if ((m = /^(\d{1,2})(?:st|nd|rd|th|er)?[\s\-\/.]+(?:de\s+)?([A-Za-zÀ-ÿ]+\.?)[\s\-\/.,]+(?:de\s+)?(\d{4})$/i.exec(s))) { d = +m[1]; mo = monthOf(m[2]); y = +m[3]; }
    else if ((m = /^([A-Za-zÀ-ÿ]+\.?)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})$/i.exec(s))) { mo = monthOf(m[1]); d = +m[2]; y = +m[3]; }
    else if ((m = /^([A-Za-zÀ-ÿ]+\.?)[\s\-\/.,]+(?:de\s+)?(\d{4})$/i.exec(s))) { mo = monthOf(m[1]); d = 1; y = +m[2]; v = "m"; }
    else if ((m = /^(\d{4})-(\d{1,2})$/.exec(s))) { y = +m[1]; mo = +m[2] - 1; d = 1; v = "m"; }
    else if ((m = /^(?:Q([1-4])\s*(\d{4})|(\d{4})\s*Q([1-4]))$/i.exec(s))) { var qq = +(m[1] || m[4]); y = +(m[2] || m[3]); mo = (qq - 1) * 3; d = 1; v = "q"; }
    else return null;
    if (mo < 0) return null;
    var n = dayNo(y, mo, d); if (n === null) return null;
    return { v: n + tm, day: !v, time: time };
  }
  // A day's number written as `p` says: d 12 Dec 2026, n 12/12/2026, m Dec 2026, q Q4 2026, t 14:30, s 14:30:05, w with its weekday, l its month in full, dt with its time.
  function tdfmt(v: unknown, p?: string): string {
    if (typeof v !== "number" || !isFinite(v)) return "";
    var days = Math.floor(v + 1e-9), dt = new Date(DAY0 + days * 864e5), Y = dt.getUTCFullYear(), Mo = dt.getUTCMonth(), D0 = dt.getUTCDate();
    var mins = Math.round((v - days) * 1440), two = function (x: number) { return (x < 10 ? "0" : "") + x; };
    if (mins >= 1440) mins = 1439;
    var t = two(Math.floor(mins / 60)) + ":" + two(mins % 60), day = D0 + " " + MON[Mo] + " " + Y;
    if (p === "s") { mins = Math.min(86399, Math.round((v - days) * 86400)); return two(Math.floor(mins / 3600)) + ":" + two(Math.floor(mins / 60) % 60) + ":" + two(mins % 60); }
    if (p === "w") return ask.RUNS_ON[2][(dt.getUTCDay() + 6) % 7] + " " + day; if (p === "l") return D0 + " " + ask.RUNS_ON[1][Mo] + " " + Y;
    if (p === "n") return two(D0) + "/" + two(Mo + 1) + "/" + Y;
    if (p === "m") return MON[Mo] + " " + Y;
    if (p === "q") return "Q" + (Math.floor(Mo / 3) + 1) + " " + Y;
    if (p === "t") return t;
    if (p === "dt") return day + " " + t;
    return day;
  }
  // Days carried on as days: the `n` words after `src` (`back`: before it), written the way the first of them is, by the step between them; months where each stands on
  // the same day of its month, or on its last. null: they are not all days written one way. Days with no even step are repeated.
  function tdays(src: readonly Raw[], n: number, back?: unknown): Raw[] | null {
    var us = false, k = src.length, W: Raw[] = src.map(function (t) {
      var m; t = String(t).trim(); if ((m = /^(\d{4})([-\/.])(\d{1,2})\2(\d{1,2})$/.exec(t))) return { s: "ymd", y: m[1], m: m[3], d: m[4], g: [m[2], m[2]] };
      if ((m = /^(\d{1,2})([\/.-])(\d{1,2})\2(\d{4}|\d\d)$/.exec(t))) { if (+m[3] > 12) us = true; return { s: "dmy", d: m[1], m: m[3], y: m[4], g: [m[2], m[2]] }; }
      if ((m = /^(\d{1,2})([\s-]+)([A-Za-z\u00c0-\u00ff]+)([\s-]+)(\d{4})$/.exec(t))) return { s: "dwy", d: m[1], w: m[3], y: m[5], g: [m[2], m[4]] };
      return (m = /^([A-Za-z\u00c0-\u00ff]+)(\s+)(\d{1,2})(,?\s+)(\d{4})$/.exec(t)) ? { s: "wdy", w: m[1], d: m[3], y: m[5], g: [m[2], m[4]] } : null;
    }), a = W[0], names: readonly string[] | null = null, out: Raw[] = [], D: Raw[], M: Raw[], i, st: number, by = 0; if (!k || W.some(function (w) { return !w || w.s !== a.s; })) return null;
    if (a.w) { names = ask.RUNS_ON.filter(function (l) { return l.length === 12 && W.every(function (w) { return l.some(function (x) { return x.toLowerCase() === w.w.toLowerCase(); }); }); })[0]; if (!names) return null; }
    if (a.s === "dmy" && us) W.forEach(function (w) { var x = w.d; w.d = w.m; w.m = x; });
    D = W.map(function (w) { var y = +w.y; return dayNo(y < 100 ? 2000 + y : y, w.w ? names!.map(function (x) { return x.toLowerCase(); }).indexOf(w.w.toLowerCase()) : w.m - 1, +w.d); }); if (D.some(function (v) { return v === null; })) return null;
    M = D.map(function (v) { var t = new Date(DAY0 + v * 864e5); return [t.getUTCFullYear() * 12 + t.getUTCMonth(), t.getUTCDate()]; }); st = k > 1 ? D[1] - D[0] : 1;
    var last0 = function (mo: number) { return new Date(Date.UTC(Math.floor(mo / 12), mo % 12 + 1, 0)).getUTCDate(); }, even = k > 1 && M[1][0] !== M[0][0] && M.every(function (x, j) { return x[0] - M[0][0] === j * (M[1][0] - M[0][0]); }), ends = false;
    if (even && (M.every(function (x) { return x[1] === M[0][1]; }) || (ends = M.every(function (x) { return x[1] === last0(x[0]); })))) by = M[1][0] - M[0][0];
    else if (D.some(function (v, j) { return v - D[0] !== j * st; }) || !st) { for (i = 0; i < n; i++) out.push(src[(((back ? -1 - i : k + i) % k) + k) % k]); return out; }
    var two = function (v: number, q?: unknown) { return (v < 10 && (q ? /^0/.test(a.d) : W.every(function (w) { return w.d.length > 1 && w.m.length > 1; })) ? "0" : "") + v; }, up = a.w && a.w === a.w.toUpperCase(), low = a.w && a.w === a.w.toLowerCase();
    for (i = 0; i < n; i++) {
      var at = back ? -1 - i : k + i, mo = M[0][0] + at * by, last1 = last0(mo), t = new Date(by ? Date.UTC(Math.floor(mo / 12), mo % 12, ends ? last1 : Math.min(M[0][1], last1)) : DAY0 + (D[0] + at * st) * 864e5), y: Raw = t.getUTCFullYear(), w: Raw = names && names[t.getUTCMonth()];
      if (!(y >= 1000 && y <= 9999)) { out.push(""); continue; } y = a.y.length === 2 ? ("0" + y % 100).slice(-2) : String(y); w = up ? w.toUpperCase() : low ? w.toLowerCase() : w; var d = two(t.getUTCDate(), names), m1 = names ? "" : two(t.getUTCMonth() + 1);
      out.push(a.s === "ymd" ? y + a.g[0] + m1 + a.g[1] + d : a.s === "dmy" ? (us ? m1 + a.g[0] + d : d + a.g[0] + m1) + a.g[1] + y : a.s === "dwy" ? d + a.g[0] + w + a.g[1] + y : w + a.g[0] + d + a.g[1] + y);
    }
    return out;
  }
  // A cell's words as a day where its form is a day: as typed, or a day's number as a spreadsheet keeps one. Written as a time, a figure may be a part of one day.
  function tdOf(text: unknown, p?: string): Day | null { var x = tdate(text); if (x) return x; var f = tnum(text); return f && !f.pre && !f.suf && !f.pct && f.v >= (p === "t" || p === "s" ? 0 : 1) && f.v < 2958466 ? { v: f.v, day: true, time: f.v % 1 !== 0 } : null; }
  // Where a table's figures stand: the rows under its header row and over its total row ([first, one past the last]).
  function tbody(q: { rows?: ArrayLike<unknown>; head?: unknown; total?: unknown }): [first: number, past: number] { var n = (q.rows || []).length; return [q.head ? 1 : 0, q.total && n > 1 ? n - 1 : n]; }
  // A cell of a column of ticks: says no, or nothing; and says yes, in three languages.
  function tunticked(t: unknown): boolean { return /^\s*(false|no|n|0|-|\u2610|non|faux|falso)?\s*$/i.test(String(t == null ? "" : t)); }      // says no, or nothing
  function ttick(t: unknown): boolean { return /^\s*(true|yes|y|x|1|\u2713|\u2714|\u2611|oui|s[ií]|vrai|verdadero)\s*$/i.test(String(t == null ? "" : t)); }
  // A column's total, cell by cell: every cell of it that holds words is a figure, and one of them at the least (`x`: its figure, where it was read already).
  function said1(c: { t?: string }): boolean { return /\S/.test(c.t || ""); }
  function tsum0(): Adding { return { v: 0, any: false, all: true, like: null, d: 0, grp: false }; }
  function tadd(S: Adding, c: Cell, x?: Figure | null): void {                                            // every cell of it that holds words is a figure, and one of them at the least (`x`: its figure, where it was read already)
    if (!S.all || !said1(c)) return;
    if (x === undefined) x = tfig(c); if (!x) { S.all = false; return; }
    S.v += x.v; S.any = true; if (!S.like) S.like = { x: x, nf: c.nf || null }; S.d = Math.max(S.d, c.nf && c.nf.d != null ? c.nf.d : tdec(x, isPer(S.like.x, S.like.nf))); if (x.grp) S.grp = true;
  }
  // The facts of a column of any length, cell by cell; a heading cell counts in none but the total.
  function tfact0(): Facts { return { S: tsum0(), lo: Infinity, hi: -Infinity, big: 0, n: 0, tot: 0, dt: false }; }
  function tfact(F: Facts, c: Cell): void {
    if (c.t === "" || !said1(c)) return; var x = tfig(c); tadd(F.S, c, x); if (c.nf && c.nf.k === "date") F.dt = true; if (!x || c.r === "h") return;
    if (x.v < F.lo) F.lo = x.v; if (x.v > F.hi) F.hi = x.v; F.big = Math.max(F.big, Math.abs(x.v)); F.n++; F.tot += x.v;
  }
  function tsumOf(S: Adding): Total | null { return S.all && S.any && !(S.like!.nf && S.like!.nf.k === "date") ? { v: S.v, d: S.d, grp: S.grp, like: S.like! } : null; }
  // What one cell says. `sum`: its column's total, where it is the total row's cell and left empty; `tick`: whether it stands in a column of ticks.
  function tword(cell: Raw, o?: SignSaid | null, sum?: Total | null, tick?: unknown): Said {
    var s: Said = { t: cell.t || "" };
    if (said1(cell) && cell.nf && cell.nf.k === "date") { var dx = tdOf(cell.t, cell.nf.p); if (dx) { s.t = tdfmt(dx.v, cell.nf.p); s.date = dx.v; } }      // a date written as its format says
    else if (said1(cell)) { var x1 = cell.nf ? tfig(cell) : null; if (x1) { if (cell.nf.h && x1.pct && cell.nf.k !== "pct") x1.v = hundred(x1.v), x1.pct = false; s.t = tfmt(x1, cell.nf, o); s.fig = x1.v; if (cell.nf.k === "acc") s.lr = tacc(x1, cell.nf, o); if (x1.v < 0 && /r/.test(cell.nf.ng || "") && /[1-9]/.test(s.t)) s.red = true; } }
    else if (sum) {                                                   // the total row's cell, left empty: its column's total, written as the cell says, else as the column's figures are written
      var nf = cell.nf || sum.like.nf, lx = sum.like.x, of = isPer(lx, sum.like.nf) || lx.pct, v = !nf || !nf.h || of === (nf.k === "pct") ? sum.v : of ? hundred(sum.v) : sum.v / 100;      // `h`: written another way than its column, in a table made before step TE1d
      s.t = tfmt({ v: v, d: sum.d, pre: lx.pre, suf: lx.suf, pct: lx.pct, grp: sum.grp }, nf && nf.k !== "date" ? Object.assign({}, nf, { d: nf.d != null ? nf.d : /^(short|sci|acc)$/.test(nf.k) ? undefined : v !== sum.v ? sum.d : tdec({ d: sum.d, pct: isPer(lx, sum.like.nf) }, nf.k === "pct") }) : null, o);
      s.fig = v; s.total = true; if (sum.sa) s.avg = true; if (sum.dv) s.div = true; if (nf && nf.k === "acc") s.lr = tacc(v, nf, o); if (v < 0 && nf && /r/.test(nf.ng || "") && /[1-9]/.test(s.t)) s.red = true;
    }
    if (cell.calc) s.fm = true; if (cell.err) s.err = cell.err; if (cell.why) s.why = cell.why; if (cell.web) s.web = cell.web; if (cell.ff && cell.fm) s.ff = true;      // a formula worked out, what went wrong, a result a file saved
    if (tick && !cell.sub && (ttick(cell.t) || tunticked(cell.t))) { s.tick = ttick(cell.t) ? 1 : 0; s.t = s.tick ? "\u2611" : "\u2610"; delete s.fig; delete s.red; }      // a tick in a cell: ticked or not, as a box; any other word stays a word
    if (cell.sub) s.sub = cell.gkey != null ? "key" : 1;
    return s;
  }
  // How a total is made, in its word: averaged, added up, or two totals divided (`avg` "div").
  function thow(avg: unknown, head: string | undefined, t: string): string {      // (`avg` "div": its two totals divided)
    var W = ask.page.howmade(), x = avg || !W ? null : tnum(t); return !W || (!avg && !x) ? "" : W.of(avg, head, x && { per: x.pct, money: !!(x.pre || x.suf) }); }
  // Whether a formula in a total row is its column's own sum or its own average over the rows `a` to `z`; and the same formula, the other way.
  function footOf(text: unknown, c: number, a: number, z: number): "" | "sum" | "avg" {
    var F = ask.page.formula(), m = /^=(SUM|AVERAGE|SUBTOTAL)\((?:(\d+),)?([A-Z]+\d+:[A-Z]+\d+)\)$/.exec(String(text == null ? "" : text).replace(/[\s$]/g, "").toUpperCase()); if (!m || m[3] !== F.addr(a, c) + ":" + F.addr(z, c)) return "";
    return m[1] === "SUBTOTAL" ? (+m[2] % 100 === 9 ? "sum" : +m[2] % 100 === 1 ? "avg" : "") : m[2] ? "" : m[1] === "SUM" ? "sum" : "avg";
  }
  function footAs(text: string, k: string): string { return /^\s*=\s*SUBTOTAL/i.test(text) ? text.replace(/(\()\s*\d+/, "$1" + (k === "avg" ? 1 : 9)) : text.replace(/SUM|AVERAGE/i, k === "avg" ? "AVERAGE" : "SUM"); }      // the same formula, the other way
  return {
    MON, DAY0, figWords, hundred, isPer, tdec, tper, tperIn, signed, respell, isPerCol, moneySigns, tnum, figTyped, figField, tfig, tkey, roundUp, apartBy3, curSign, tfmt, nfShown,
    monthOf, dayNo, tdate, tdays, tunticked, tdfmt, tdOf, tbody, ttick, said1, tsum0, tadd, tfact0, tfact, tsumOf, tword, footOf, footAs, thow, FORMULA,
  };
}
