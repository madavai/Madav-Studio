// How the app says a text in French and in Spanish: by its list of words and its frames (languages.ts, and what a part hands in with `more`), by fixed rules, with no model.
// What is no word of the list and fits no frame is left as it is, so a name, a figure or a person's own words are never touched.
// A speaker holds the list for whoever made it. Which language is in use, whose words stand at a place and which place it is are handed in: nothing here knows a page.
import type { AppFrame, PlacedFrame, Said } from './languages.ts';

// The languages a person can choose, each by its own name.
export const LANGUAGES: readonly (readonly [code: string, name: string])[] = [["en", "English"], ["fr", "Français"], ["es", "Español"]];
// Where a language stands in an entry of the list. English is the key.
export const LANGUAGE_AT: Record<string, number> = { fr: 1, es: 2 };

// The words a person gave at a place: is this one of them?
export interface Own { has(name: string): boolean }
// Where a text stands: a frame of a scale asks whether it is one of its places.
export interface Place { matches?(places: string): boolean }
export interface SpeakWays {
  readonly now: () => string;                                 // the language in use
  readonly words: (text: string, lang: string) => string;     // the company's own words put into a text
}
export interface Speaker {
  // the app's list and frames, before what a part handed in earlier; `notes`: so many frames are tried before a text is read sentence by sentence
  take(words: readonly Said[], frames: readonly AppFrame[], notes: number, placed?: readonly PlacedFrame[] | null): void;
  // the words of a part read later: each counts from now on
  more(words: readonly Said[], frames?: readonly AppFrame[] | null): void;
  // the list is read anew, for the language in use
  again(): void;
  // a text in the language in use; null where nothing of it is the app's
  say(text: string): string | null;
  // the same for a hover or a name read aloud: a long one only where it is a sentence of the list, or several of them
  hover(text: string): string | null;
  // a long text that is neither a word of the list nor several sentences: it is not looked at
  skips(text: string): boolean;
  // what was said already is remembered, so no frame is laid on it a second time
  said(text: unknown): string;
  // a word of the list in the language named, whatever the one in use
  word(text: unknown, lang: string): string;
  // a name the app gave by itself, which nobody chose
  given(name: string): boolean;
  // while `run` runs, these words are a person's own; while it runs, this is the place in hand
  own<T>(words: (() => Own | null | undefined) | null | undefined, run: () => T): T;
  at<T>(place: Place | null | undefined, run: () => T): T;
}
interface Held { s: string; of: string[] }

// A day as a cover, a footer and About write it: "24 December 2026", "24 décembre 2026".
export interface Day { toLocaleDateString(language: string, how: object): string }
export function longDay(day: Day, lang: string): string {
  return day.toLocaleDateString(({ fr: "fr-FR", es: "es-ES" } as Record<string, string>)[lang] || "en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function speaker(ways: SpeakWays): Speaker {
  const LX = LANGUAGE_AT, now = ways.now;
  var MONS: Record<string, string[]> = { Jan: ["janv.", "ene"], Feb: ["févr.", "feb"], Mar: ["mars", "mar"], Apr: ["avr.", "abr"], May: ["mai", "may"], Jun: ["juin", "jun"], Jul: ["juil.", "jul"], Aug: ["août", "ago"], Sep: ["sept.", "sep"], Oct: ["oct.", "oct"], Nov: ["nov.", "nov"], Dec: ["déc.", "dic"] };
  ["janvier enero", "février febrero", "mars marzo", "avril abril", "mai mayo", "juin junio", "juillet julio", "août agosto", "septembre septiembre", "octobre octubre", "novembre noviembre", "décembre diciembre"].forEach(function (x, i) {
    MONS["January February March April May June July August September October November December".split(" ")[i]] = x.split(" ");
  });
  var DICT: Record<string, string> = {}, SPOKEN: Record<string, number> = Object.create(null);
  var WORDS: Said[] = [], PATS: readonly AppFrame[] = [], NT = 0;
  var TO: Record<string, string> = { fr: "à", es: "a" };
  // The company's own words (Settings > Your company, "Words of your trade"): an entry or a frame of the lists above that names
  // the trade writes {coe}, {chr+}... and is read in the company's words, in English and in the language chosen.
  function TW(t: string, l: string): string { return t && t.indexOf("{") >= 0 ? ways.words(t, l) : t; }
  // A text is looked up whole, then as parts joined by " · " (each part through the list), then against the patterns. A pattern
  // puts the parts it holds through the list too (up to four levels down), so "CHRs deployed, Jan to Nov 2026" is the frame
  // "<caption>, <period>" round two entries. Its third element: true, at least one part translated; "all", every part that has
  // words in it translated (a name from the data never stands in English inside a French frame); "m", one form per language with
  // the months put in; "name", its part is a name, as is every part between quotation marks: the list's own word for it, else as it is
  // written, never a frame laid on it ("Renamed: Discount, month par mois", step FX20); "own", or in quotation marks, its part is what a
  // person named (a dashboard "Overview", step FX26): as it is written, but for the few names the app gives itself (`GIVEN`) and its own templates'. A number: that part alone is what a person named ("The version of 3 août, 10:20 is back: Region"). A pattern that does not fit leaves the text to the next one. Fixed rules only, no model.
  // several sentences in one text (a tile's notes, step FX15): each through the list by itself, and only where every one of them is known
  var SAID = /\. (?=[A-Z\uE000-\uE0FF]|\d+ values? (?:of its filter|it leaves out) )/g;      // (how many values are not in this data begins with its figure, step R-Filter-1)
  function tSaid(s: string): string | null {
    if (s.length > 900 || s.search(SAID) < 0) return null;
    var out: (string | null)[] = []; return s.replace(SAID, ".\n").split("\n").every(function (x) { var t = tOne(x, 1); out.push(t); return t != null; }) ? out.join(" ") : null;
  }
  var MONTH1 = /^(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?:uary|ruary|ch|il|e|y|ust|tember|ober|ember)?\b/;      // a month is written small in French and Spanish, but where it begins a sentence ("déc. 1,212", step LN1)
  function tEnd(s: string, out: string): string {
    out = out.replace(/([^.])\.\.(?!\.)/g, "$1.");                         // "jusqu'en nov.." -> "nov."
    return /^[A-Z]/.test(s) && /^[a-zà-ÿ]/.test(out) && (/\.$/.test(s) || !MONTH1.test(s)) ? out.charAt(0).toUpperCase() + out.slice(1) : out;   // a sentence starts with a capital
  }
  var WHOSE: Own | null = null;
  function inOwn<T>(w: (() => Own | null | undefined) | null | undefined, fn: () => T): T { var was = WHOSE; WHOSE = (w ? w() : null) as Own | null; try { return fn(); } finally { WHOSE = was; } }
  // the names the app gives a thing until a person names it: these alone are the app's own words where a name stands
  var GIVEN = /^(?:Main|Standard|Your documents|(?:New|Blank|Untitled|My) (?:slide|slides|presentation|dashboard|folder|section|theme|data source|figures|view|shape)|Slide)(?: \d+)?$/;
  // what a tile keeps by a filter of its own, a column and its values, one or several (step FL1b): "Only Region: North · Month: Jan 2025, whatever the page's filters say.".
  // Every part by itself, the app's words ("Month", "3 months", "all but") put through the list and a person's own as they are written; never left in English for holding
  // none of the app's
  var ONLY = /^Only ([^:]+: .+?)(, whatever the page's filters say)?(\.?)$/, ONLYS: Record<string, readonly [string, string, string]> = { fr: ["Seulement ", " : ", ", quels que soient les filtres de la page"], es: ["Solo ", ": ", ", digan lo que digan los filtros de la página"] };
  function mine2(v: string): boolean { return !!WHOSE && (hers(v) || v.split(", ").some(function (_x, i, l) { return i > 0 && hers(l.slice(0, i).join(", ")) && hers(l.slice(i).join(", ")); })); }      // one name, or two beside each other, a comma in either
  function tOnly(s: string, depth: number): string | null {
    var m = ONLY.exec(s), w = ONLYS[now()]; if (!m || !w) return null;
    var parts = m[1].split(" \u00b7 ").map(function (b): string[] | null { var i = b.indexOf(": "); return i < 0 ? null : [b.slice(0, i), b.slice(i + 2)]; }) as string[][]; if (parts.some(function (p) { return !p; })) return null;
    if (s.search(SAID) >= 0 && !parts.every(function (p) { return p[1].search(SAID) < 0 || mine2(p[1]); })) return null;      // two sentences, but for a name that holds a full stop ("St. Ives")
    var say = function (x: string): string { var t = tOne(x, depth + 1); return t == null ? x : t; };
    var val = function (v: string): string {      // "3 months", "3 region values", "3 chosen": how many it keeps; else each of its names, else the whole of it
      var n = /^([\d,]+) (months|chosen|(?:.+ )?values)$/.exec(v), l = v.split(", ").map(function (x) { return tOne(x, depth + 1); }), t: string | null;
      if (n) return n[1] + " " + ({ fr: ["mois", "choisis", "valeurs"], es: ["meses", "elegidos", "valores"] } as Record<string, string[]>)[now()][n[2] === "months" ? 0 : n[2] === "chosen" ? 1 : 2];
      if (l.every(function (x) { return x != null; })) return l.join(", "); t = tOne(v, depth + 1); return t != null ? t : v.split(", ").map(say).join(", ");
    };
    return w[0] + parts.map(function (p) { return say(p[0]) + w[1] + (mine2(p[1]) ? p[1] : val(p[1])); }).join(" \u00b7 ") + (m[2] ? w[2] : "") + m[3];
  }
  // a sentence of the app's own that is read only where it stands (`PLACED` of shell/languages.js, each with its place): `AT`, the place in hand, none for a
  // hover, a name or a part of a sentence. So no frame of a scale is ever laid on a name that reads like it, wherever the name is shown (step WO1)
  var PLACED: readonly PlacedFrame[] = [], PLACES = "", AT: Place | null = null;
  function inPlace<T>(n: Place | null | undefined, fn: () => T): T { var was = AT; AT = n && PLACES && n.matches && n.matches(PLACES) ? n : null; try { return fn(); } finally { AT = was; } }
  function tPlaced(s: string, depth: number): string | null {
    for (var i = 0, p: PlacedFrame, m: RegExpExecArray | null; i < PLACED.length; i++) {
      p = PLACED[i]; m = p[0].exec(s); if (!m || !AT!.matches!(p[2])) continue;
      return tEnd(s, inPlace(null, function () { return p[1][LX[now()] - 1].replace(/\$(\d)/g, function (_, n) { var t = tOne(m![+n], depth + 1); return t != null ? t : m![+n]; }); }));
    }
    return null;
  }
  // a person's name of several words is one thing to every frame: before a sentence is looked up each such name in it is held by one sign no text holds (`names`), and written back as
  // it was once the sentence is said (`tHeld`). So no frame cuts through one, wherever it stands and however many there are: "Choose the colour of Sales by month" is "Choisir la couleur
  // de Sales by month", "Sales by month by month" is "Sales by month par mois" (steps HF11 and LN1, F580, F624)
  var HELD = /[\uE000-\uE0FF]/g, HOLDS = /^[\uE000-\uE0FF]$/, HEDGE = /^[“‘«("']+|[”’»)"'.,;:!?…]+$/g;
  function hers(x: string): boolean { return !!WHOSE && (HOLDS.test(x) || WHOSE.has(x)); }
  function named(x: string): boolean { return WHOSE!.has(x) && !(/ values$/.test(x) && WHOSE!.has(x.slice(0, -7))); }      // a name a person gave; "country values" is the app's word on one, "country"
  function names(s: string): Held | null {
    if (s.length > 900 || s.search(HELD) >= 0) return null; var w = s.split(" "), n = w.length, out: string[] = [], held: string[] = [], i = 0, j: number, x!: string, y!: string; if (n < 2) return null;
    for (; i < n; i++) {
      for (j = Math.min(n, i + 24); j > i + 1; j--) { x = w.slice(i, j).join(" "); y = named(x) ? x : x.replace(HEDGE, ""); if (y.indexOf(" ") > 0 && named(y)) break; }
      if (j > i + 1 && held.length < 200) { out.push(x.replace(y, function () { return String.fromCharCode(0xE000 + held.push(y) - 1); })); i = j - 1; } else out.push(w[i]);
    }
    return held.length ? { s: out.join(" "), of: held } : null;
  }
  function tHeld(h: Held): string | null { var t = tOne(h.s); return t == null ? null : t.replace(HELD, function (c) { return h.of[c.charCodeAt(0) - 0xE000]; }); }
  function tOne(s: string, depth?: number): string | null {
    var here = AT ? tPlaced(s, depth || 0) : null; if (here != null) return here;
    if (hers(s)) return s;
    if (WHOSE) { var of = /^(.+) [^\sA-Za-z]*\d[^\sA-Za-z]*$/.exec(s); if (of && hers(of[1])) return s; }      // a column's name with its figure ("Open 10"): never the frame of a button (F217)
    if (WHOSE) { var un = /^[^\sA-Za-z]*\d[^\sA-Za-z]* (.+)$/.exec(s); if (un && (HOLDS.test(un[1]) || named(un[1]))) return s; }      // a figure with what is counted, by a column's name ("395 sales by month", step HF11)
    if (Object.prototype.hasOwnProperty.call(DICT, s)) return DICT[s];
    if (WHOSE && !depth && s.indexOf(" ") > 0) { var held = names(s); if (held) return tHeld(held); }
    if (!depth && SPOKEN[s] === 1) return null;      // said in the reader's language already by whoever drew it: never a frame laid on it ("Part du total" became "Total Part du", step WO1)
    depth = depth || 0; var only = s.charCodeAt(0) === 79 ? tOnly(s, depth) : null; if (only != null) return only;
    if ((s.length > 170 && !long(s)) || depth > 6) return depth ? null : tSaid(s);
    if (s.indexOf(" · ") > 0) {
      var any0 = false, bits = s.split(" · ").map(function (b) { var t = tOne(b, depth! + 1); if (t != null) any0 = true; return t != null ? t : b; });
      if (any0 || !/\.$/.test(s)) return any0 ? bits.join(" · ") : null;      // a note may hold the parts of a filter
    }
    for (var i = 0; i < PATS.length; i++) {
      if (i === NT && s.search(SAID) >= 0) return depth ? null : tSaid(s);
      var m = PATS[i][0].exec(s); if (!m) continue; var f = PATS[i][1], ix = LX[now()] - 1, need = PATS[i][2];
      if (typeof f === "string" || need === "m") {
        var tpl = TW(typeof f === "string" ? f : f[ix], now()), one = tpl.replace(/m(\d)/g, function (_, n) { return MONS[m![+n]][ix]; }).replace(/\$(\d)/g, function (_, n) { return m![+n]; });
        return typeof f === "string" ? one.replace(" to ", " " + TO[now()] + " ") : /\.$/.test(s) ? tEnd(s, one) : one;
      }
      var any = false, all = true, out = TW(f[ix], now()).replace(/\$(\d)/g, function (_, n: string, at: number, fr9: string) {
        var c = m![+n] == null ? "" : m![+n], nm = need === "name", mine = need === "own" || need === +n || (/«\s?$/.test(fr9.slice(0, at)) && !/the template \S*$/.test(s.slice(0, s.indexOf(c)))), inner = hers(c) ? c : mine && !GIVEN.test(c) ? null : nm || mine ? given(c) : depth! >= 6 ? null : tOne(c, depth! + 1);
        if (inner != null) any = true; else if (/[A-Za-z]{2}/.test(c)) all = false;
        return inner != null ? inner : c;
      });
      if ((need === true && !any) || (need === "all" && !all)) continue;     // not this frame: try the next one
      return tEnd(s, out);
    }
    return /\.$/.test(s) && Object.prototype.hasOwnProperty.call(DICT, s.slice(0, -1)) ? DICT[s.slice(0, -1)] + "." : null;      // a name of the list as a sentence of a note
  }
  // a name of the list, and the view a dashboard keeps by itself, with its number ("My view 2", step WO1)
  function given(c: string): string | null { var h = Object.prototype.hasOwnProperty, m = h.call(DICT, c) ? null : /^(My view)( \d+)$/.exec(c); return h.call(DICT, c) ? DICT[c] : m && h.call(DICT, m[1]) ? DICT[m[1]] + m[2] : null; }
  // a line of several parts in a place of the app's own is read part by part however long its figures make it (a forecast's, step WO1)
  function long(s: string): boolean { return !!AT && s.length <= 900 && s.indexOf(" · ") > 0; }
  function tFull(s: string): string | null { var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s)!, t = m[2] ? tOne(m[2]) : null; return t == null ? null : m[1] + t + m[3]; }
  function speak1(w: Said): void { var t = TW(w[LX[now()]], now()); DICT[TW(w[0], "en")] = t; SPOKEN[t] = 1; }
  function dictNow(): void { DICT = {}; SPOKEN = Object.create(null); SPN = 0; if (LX[now()]) WORDS.forEach(speak1); }
  // what a screen was given in the reader's language (`t`), or put together itself with a name in it ("Mesure : Sales by month"), is said: no frame is laid on it again as
  // the watcher meets it (step LN1). A few thousand at the most: then the list begins anew
  var SPN = 0; function said(text: unknown): string { var s = String(text); if (now() === "en" || SPOKEN[s] === 1) return s; if (++SPN > 6000) { var l: Record<string, number> = {}; Object.keys(DICT).forEach(function (k) { l[DICT[k]] = 1; }); SPOKEN = Object.assign(Object.create(null), l); SPN = 1; } SPOKEN[s] = 1; return s; }
  // a word of the list in any of the three languages, whatever the language in use (plan step SH2: a shape's names handed to the
  // shape reader in English, French and Spanish); a word the list does not hold is given back as it is
  var BYL: Record<string, Record<string, string>> = {};
  function wordIn(text: unknown, l: string): string { var s = String(text); if (!LX[l]) return s; if (!BYL[l]) { BYL[l] = {}; WORDS.forEach(function (w) { BYL[l][TW(w[0], "en")] = TW(w[LX[l]], l); }); } return Object.prototype.hasOwnProperty.call(BYL[l], s) ? BYL[l][s] : s; }
  function take(words: readonly Said[], frames: readonly AppFrame[], nt: number, placed?: readonly PlacedFrame[] | null): void { PLACED = placed || []; PLACES = PLACED.map(function (p) { return p[2]; }).join(","); WORDS = words.concat(WORDS); PATS = frames.concat(PATS); NT = nt; BYL = {}; }
  function more(l: readonly Said[], frames?: readonly AppFrame[] | null): void { l.forEach(function (w) { WORDS.push(w); if (LX[now()]) speak1(w); }); if (frames) PATS = PATS.concat(frames); BYL = {}; }
  function hover(s: string): string | null { return s.length > 170 && s.search(SAID) < 0 && !Object.prototype.hasOwnProperty.call(DICT, s) ? null : tOne(s); }
  function skips(cur: string): boolean { return cur.length > 170 && !long(cur) && cur.search(SAID) < 0 && !Object.prototype.hasOwnProperty.call(DICT, cur.trim()); }
  return { take, more, again: dictNow, say: tFull, hover, skips, said, word: wordIn, given: function (x) { return GIVEN.test(x); }, own: inOwn, at: inPlace };
}
