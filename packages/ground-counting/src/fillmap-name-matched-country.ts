// A map whose countries are filled by their figure: a name matched to its country, in English, French or Spanish, by its code or an everyday name, and the
// steps of one colour the figures fall into. Values in, values out.

export interface Borders { countries: readonly (readonly any[])[]; continents?: unknown }      // a public set's, as it is given
export interface Country { i: number; a2: string; a3: string; part: number; names: string[]; d: string; box: number[] }
export interface Ready { list: Country[]; parts: unknown; find(name: unknown): number }
export type Row<K> = [key: K, name: string, value: number | null];
export interface Placed<K> { i: number; v: number | null; ks: K[]; names: string[] }

export var FILL_COUNT = 5;                                            // how many steps
var FILL_ALSO: Record<string, string> = { CN: "chine|mainland china|pr china|p r china|prc", VA: "vatican|holy see|cite du vatican|ciudad del vaticano|vaticano|saint siege|santa sede", HK: "hong kong sar", BA: "bosnia|bosnie", TT: "trinidad", PS: "state of palestine", IE: "republic of ireland|eire", ZA: "rsa", SA: "ksa|arabia saudi", NZ: "nueva zelandia", GR: "el", GB: "uk|u k|britain|great britain|grande bretagne|gran bretana", KR: "korea|coree|corea|republic of korea", CZ: "republique tcheque", NL: "holland|hollande|holanda", TR: "turkiye", AE: "uae|eau|emirates",
  US: "ee uu|eeuu|e e u u|etats unis d amerique|u s a|u s", CD: "dr congo|drc|dem rep congo|rd congo|congo kinshasa", CG: "congo brazzaville", MM: "burma|birmanie|birmania", SZ: "swaziland", MK: "macedonia", CV: "cape verde|cabo verde", CI: "ivory coast", VN: "viet nam", IR: "iran|islamic republic of iran", SY: "syria", RU: "russia", TW: "taiwan" };
// A name as it is compared: no accents, no capitals, no signs.
function plainName(t: any): string { t = String(t == null ? "" : t).toLowerCase(); try { t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) {} return t.replace(/&/g, " and ").replace(/[\u2000-\u206f\u3000]/g, " ").replace(/[^a-z0-9\u00df-\uffff]+/g, " ").trim(); }
// The set as it is drawn from, and `find`: a name -> its place in the list, or -1. A name two countries share is neither's: it is said, never guessed.
export function fillReady(d: Borders): Ready {
  var at: Record<string, number> = {}, two: Record<string, number> = {}, list: Country[] = d.countries.map(function (c: any, i: number) { return { i: i, a2: c[0], a3: c[1], part: c[2], names: c.slice(3, 6), d: c[6], box: c[7].map(function (v: number) { return v / 10; }) }; });
  function say(name: unknown, i: number, sure?: boolean) { var k = plainName(name); if (!k) return; if (at[k] === undefined || sure) { at[k] = i; if (sure) delete two[k]; } else if (at[k] !== i) two[k] = 1; }
  d.countries.forEach(function (c: any, i: number) { c.slice(3, 6).concat(c[8] || []).forEach(function (n: string) { say(n, i); }); });
  list.forEach(function (c) { if (c.a2) (FILL_ALSO[c.a2] || "").split("|").forEach(function (n) { say(n, c.i, true); }); }); list.forEach(function (c) { say(c.a3, c.i, true); say(c.a2, c.i, true); });
  return { list: list, parts: d.continents, find: function (name: unknown) {      // as written; else with its last part first ("Korea, Republic of"), without its article, with "St." in full
    function one(k: string) { return Object.prototype.hasOwnProperty.call(at, k) && !two[k] ? at[k]! : -1; }
    var k = plainName(name), i = one(k), s = String(name == null ? "" : name), c = s.lastIndexOf(","); if (i >= 0 || two[k]) return i;
    if (c > 0) i = one(plainName(s.slice(c + 1) + " " + s.slice(0, c)));
    return i >= 0 ? i : one(k.replace(/^(the|la|le|les|l|el|los|las) /, "").replace(/^st /, "saint "));
  } };
}
// What is kept of a filled map: which part of the world, and even steps.
export function fillOf(v: any): { at: string; st: string } { v = v && typeof v === "object" ? v : {}; return { at: v.at === "world" || /^[0-5]$/.test(String(v.at)) ? String(v.at) : "figs", st: v.st === "even" ? "even" : "" }; }
export function fillClean(v: unknown): { at?: string; st?: string } | null { var o = fillOf(v), out: { at?: string; st?: string } = {}; if (o.at !== "figs") out.at = o.at; if (o.st) out.st = o.st; return Object.keys(out).length ? out : null; }
export function fillAsked(v: unknown): boolean { return JSON.stringify(v || 0).indexOf('"form":"fmap"') >= 0; }
// The countries that have a figure, and the names that are no country. Two names of one country are one, added up; with `over`, `add` answers for their keys.
export function fillPlaced<K>(rows: readonly Row<K>[], find: (name: unknown) => number, add: (...of: any[]) => number | null, over?: unknown): { on: Placed<K>[]; lost: Row<K>[] } {
  var by: Record<number, Placed<K>> = {}, on: Placed<K>[] = [], lost: Row<K>[] = [];
  rows.forEach(function (r) { var i = find(r[1]), c; if (i < 0) { lost.push(r); return; } if (r[2] == null) return; c = by[i]; if (!c) on.push(c = by[i] = { i: i, v: null, ks: [], names: [] }); c.v = c.v === null ? r[2] : over ? null : add(c.v, r[2]); c.ks.push(r[0]); c.names.push(r[1]); });
  if (over) on.forEach(function (c) { if (c.ks.length > 1) c.v = add(c.ks); });
  return { on: on, lost: lost };
}
// The five steps, low to high: [[from, to]], fewer where there are fewer figures; and the step a figure is in.
export function fillSteps(values: readonly number[], even?: unknown): [number, number][] {
  var s = values.slice().sort(function (a, b) { return a - b; }), own = s.filter(function (v, i) { return !i || v !== s[i - 1]; }), out: [number, number][] = [], i;
  if (!s.length) return out; if (own.length <= FILL_COUNT) return own.map(function (v) { return [v, v]; });      // few figures: a step each
  if (even) { var lo = s[0]!, w = (s[s.length - 1]! - lo) / FILL_COUNT; for (i = 0; i < FILL_COUNT; i++) out.push([lo + w * i, i === FILL_COUNT - 1 ? s[s.length - 1]! : lo + w * (i + 1)]); return out; }
  for (i = 0; i < FILL_COUNT; i++) { var a = own[Math.floor(own.length * i / FILL_COUNT)]!, b = own[Math.floor(own.length * (i + 1) / FILL_COUNT) - 1]!; out.push([a, b]); }      // as many different figures in each
  return out;
}
export function fillAt(st: readonly (readonly number[])[], v: number): number { for (var i = st.length - 1; i > 0; i--) if (v >= st[i]![0]!) return i; return 0; }
