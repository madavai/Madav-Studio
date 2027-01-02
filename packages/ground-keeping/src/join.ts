// What two tabs of the browser made of the same thing, joined. The same slide, the list of slides or the list of presentations is held by every tab that shows it, and each would write its own over the
// other's whole. This is the one rule of taking the other's work in: three values, `base` what both started from, `mine` what this tab holds now, `theirs` what the other kept; what only one of the two
// changed is taken from that one, and what both changed is joined part by part as far as parts can be told apart. Values in, values out: the store, the time and the tab's own name are handed in.
// Every function here is asked at each nudge of a slide, so none is split, wrapped or asked once more: an older check counts the calls.
//
//   three(base, mine, theirs, said) -> the joined value. Equal on both sides, or changed on one side alone: that side's. Changed on both:
//       two records (plain objects)        key by key, by this same rule; a key one side took away and the other left alone is gone
//       two lists of records with an `id` (or, none having one, a `key`)  record by record, by this same rule, in the order of `order`: one made on either side stands, one a side took
//                                          away is gone, unless the other side changed it meanwhile (then it stays, as that side has it)
//       two lists of names (each once)     by `order`
//       anything else (words, a figure, a list without ids: a text's lines, a table's rows)   mine, and `said.both` counts it: it cannot be joined
//       taken away on one side, changed on the other   it stays, as changed (never a change lost to a removal), and `said.both` counts it
//     A KNOWN FAULT, kept as it was: one side an empty list, the other a list whose things have no id, and no such list in `base`: it stops with an error. Whoever mends it changes the test that holds it
//   order(base, mine, theirs, stays) -> the names in their joined order: the order of the side that moved them (neither or both: of the one whose list reads first, so that both tabs come to the same
//                                       order); one the other side added stands after the one it follows there; one a side took away is gone, unless `stays(name, here)` (the other side, this tab when
//                                       `here`, changed it since)
//   same(a, b) -> whether two values are the same, whatever order their records' keys were written in
//   tabs(S) -> { open, keep, hear, over, gone, settle, text, ... }: a value every tab holds in memory and writes whole under one name. A tab that hears another's write cannot tell whether that tab had taken in
//                                       its own; joining two whole values by a guess of what they had in common loses things as writes cross. So every write says beside it, under a name of its own
//                                       (`S.mark(name)`), **what it changed**; the browser tells every tab of all writes of the others in one order, and what stood before each, so each tab lays every
//                                       change once, in that one order, its own in their place: all come to the same value. What the store holds then lacks a change only until a tab that has it hears so,
//                                       which writes it. What one tab says to another is a kept form, letter by letter: two builds may be open side by side for hours.
//   files(base, mine, theirs, o) -> { rec, moved, full, both }: the files of a theme or of a cover: a record whose lists (`logos`, `spics`) are read by place, since a page names a picture by the number of
//                                       its place. Place by place: what one side alone changed is that side's; where both put a file of their own in one place, theirs keeps it and mine goes to the next free
//                                       one (`moved` { list: { from: to } }: who names it names it there), so both stand; `full` { list: [places] }: none was free, mine is not in. Any other file (the
//                                       presentation file, the ground's picture): what one side changed; both: mine, the later, counted. `o`: { most: places a list has (8) }
//   sameFiles(a, b)          whether two such records hold the same files at the same places (their stamp, a theme's band and an old template aside)
//   sameFile(a, b)           whether two files are one: by what they hold (a picture's `src`, a presentation file's bytes) and their names
//   pictures(base, mine, theirs) -> { pic, both }: three pictures of a document as its line of steps makes them ({ p: { key: a thing's text }, r: the rest as one text, each canvas's things as their ids })
//                                       joined: a thing by its text, then by `three`; the rest by `three`; and every canvas's list holds each thing that stands once, and no other
type Loose = any;                                                     // what a person made: whatever stands in it
type Of<T> = Record<string, T>;
export interface Said { both?: number; one?(at: string): boolean }   // `both`: how many values both sides changed and one of them had to give way; `one`: whether the value at that place ("/<key or id>/...") is one value, never joined within: the later stands whole
export type Change = [before: Loose, after: Loose, asMade?: Of<Loose>];      // a change, no larger than it must be; `asMade`: things that were not there before, as they were made
export interface Picture { p: Of<string>; r: string }
export interface FilesJoined { rec: Of<Loose>; moved: Of<Of<number>>; full: Of<number[]>; both: number }
// the mark beside a value: [whose, the how manieth, the change (0: none, 1: no room for it), the whole's sum, what is in it, this tab's change before, is it young, when]
export type Mark = [whose: string, nth: number, change: Change | 0 | 1, sum: string, holds: Of<number>, before: number, young: 0 | 1, when: number];
// this tab's own name; the store's, `set` throws where it is refused; the name a mark stands under; the time
export interface TabsStore { me: string; get(name: string): string | null; set(name: string, text: string): void; mark(name: string): string; now?(): number }
// How a name is held: `now` the value held; `clean` a kept value read to be compared, nothing of it left out; `take`: held from now on; `held`: a value as `take` leaves it (`clean`, where none is given);
// `hold`: what this tab will not let go, laid on it again, a change of its own; `one`: as in `said` of `three`. For `open` the first three are there; for `way` every one may be missing.
export interface Held { now?(): Loose; clean?(v: Loose): Loose; take?(v: Loose): void; held?(v: Loose): Loose; hold?(v: Loose, was: Loose): Loose; one?(at: string): boolean; direct?: boolean; plain?: boolean; whole?: boolean }
type Logged = [tab: string, nth: number, change: Change, before: number];
interface Line {
  name: string; mark: string; n: number; o: Held; v: Loose; c: Loose; mine: [number, Change][]; seen: string | null; text: string | null; held: Loose; vv: Of<number>; vq: string[]; log: Logged[]; as: Of<Loose>;
  said: Of<Mark>; sq: string[]; even: boolean; young: boolean; no: boolean; due: Change | null; busy: boolean; away: boolean;
  hand?: boolean; first?: Of<Loose> | null; did?: Change | null; pre?: { v: Loose; seen: string | null; even: boolean; text: string | null } | null;
}
export interface Tabs {
  open(name: string, text: string | null, o: Held): void;            // `text` as this tab read it
  way(name: string, o?: Held | null): void;                          // a value written by the store's own way (`over` is told of every writing): nothing is read before the first writing of this tab or of another, unless a part holds it (`now`); with no `now` nobody holds it, every writer reads it as it writes. Such a name may also be written by a tab of the app as it was before it was said here: what it did not know of is laid under its writing again
  value(name: string): Loose;                                        // what stands there, as every tab comes to hold it (read, never changed)
  keep(name: string): boolean;                                       // false where the store refused it: what differs from what was held last is a change, written
  hear(name: string, now: string | null, was?: string | null): boolean | null;      // true: what is held changed; false: it did not; null: none of these names, or nothing to do. Every write of another tab, in the order the browser tells them
  over(name: string, text: string | null, old?: () => string | null): string | null | undefined;      // the text to write, where it is another (`way` alone); told before this tab writes a whole under one of these names by another way (Restore): a change of its own, later than all it replaces
  gone(name?: string | null): void;                                  // the name removed by another way
  settle(): void;                                                    // where it was not written again, that nothing stands there is a change too
  room(): boolean; refused(name: string): void; from(name: string, first: Of<Loose> | null): void; hand(name: string): Loose; holds(name: string): Loose;
  text(name: string): string | null;                                 // the text this tab knows the store to hold; null: the last write was refused
}

export function joinRules() {
  var own = Object.prototype.hasOwnProperty;
  function plain(v: Loose): boolean { return !!v && typeof v === "object" && !Array.isArray(v); }
  // the same value, whatever order a record's keys were written in (a key added later stands last, and after the next reading in its own place)
  function same(a: Loose, b: Loose): boolean { if (a === b) return true; if (a === undefined || b === undefined) return false; var x = JSON.stringify(a), y = JSON.stringify(b); return x === y || (x.length === y.length && alike(a, b)); }
  function alike(a: Loose, b: Loose): boolean {
    if (a === b) return true; if (typeof a !== "object" || typeof b !== "object" || !a || !b) return JSON.stringify(a) === JSON.stringify(b); var k: Loose, n = 0, m = 0;
    if (Array.isArray(a)) { if (!Array.isArray(b) || a.length !== b.length) return false; for (k = 0; k < a.length; k++) if (a[k] !== b[k] && !alike(a[k], b[k])) return false; return true; }
    if (Array.isArray(b)) return false; for (k in a) if (a[k] !== undefined) { n++; if (a[k] !== b[k] && (b[k] === undefined || !alike(a[k], b[k]))) return false; }
    for (k in b) if (b[k] !== undefined) m++; return n === m;
  }
  function set(l: string[]): Of<1> { var s: Of<1> = {}; l.forEach(function (x) { s[x] = 1; }); return s; }
  function names(l: Loose): boolean { return Array.isArray(l) && l.every(function (x: Loose) { return typeof x === "string" && x !== ""; }) && Object.keys(set(l)).length === l.length; }
  // whether a list is one of records, each known by its `id`, or (what is put away) by its `key`: the word they are known by, "" where they are not
  function records(l: Loose): string { return !Array.isArray(l) ? "" : ["id", "key"].filter(function (w) { return l.every(function (x: Loose) { return plain(x) && typeof x[w] === "string" && x[w] !== ""; }) && names(l.map(function (x: Loose) { return x[w]; })); })[0] || ""; }
  function order(b: string[], m: string[], t: string[], stays?: ((name: string, here: boolean) => boolean) | null): string[] {
    var B = set(b), M = set(m), T = set(t), all = function (x: string) { return own.call(B, x) && own.call(M, x) && own.call(T, x); }, was = b.filter(all).join(PART);
    var movedM = m.filter(all).join(PART) !== was, movedT = t.filter(all).join(PART) !== was;      // did a side put those that stand everywhere in another order
    var stands = function (x: string) { var inM = own.call(M, x), inT = own.call(T, x); return inM && inT ? true : inM || inT ? !own.call(B, x) || !!(stays && stays(x, inM)) : false; };
    // the order is that of the side that moved them; where neither did, or both, of the one whose list reads first: both tabs then come to the same order
    var mine = movedM !== movedT ? movedM : JSON.stringify(m) <= JSON.stringify(t), back = (mine ? m : t).filter(stands), other = mine ? t : m, at = set(back);
    other.forEach(function (x, i) {
      if (own.call(at, x) || !stands(x)) return; var j = i - 1, p = -1; while (j >= 0 && p < 0) { p = back.indexOf(other[j]); j--; }
      back.splice(p + 1, 0, x); at[x] = 1;
    });
    return back;
  }
  function three(b: Loose, m: Loose, t: Loose, said?: Said | null, at?: string): Loose {
    if (same(m, t) || same(t, b)) return m; if (same(m, b)) return t; at = at || "";
    if (m === undefined || t === undefined) { if (said) said.both = (said.both || 0) + 1; return m === undefined ? t : m; }      // one side took it away, the other changed it: it stays, as changed
    var one = !!said && !!said.one && said.one(at);                    // one value, never joined within (a filter kept with a view, a place on the page)
    if (!one && plain(m) && plain(t)) {
      var bb = plain(b) ? b : {}, out: Of<Loose> = {};
      Object.keys(m).concat(Object.keys(t).filter(function (k) { return !own.call(m, k); })).forEach(function (k) { var v = three(bb[k], m[k], t[k], said, at + "/" + k); if (v !== undefined) out[k] = v; });
      return out;
    }
    if (!one && records(m) && (records(m) === records(t) || !t.length || !m.length)) {
      var kw = m.length ? records(m) : records(t), bl = records(b) === kw ? b : [], by = function (l: Loose[]) { var o: Of<Loose> = {}; l.forEach(function (x) { o[x[kw]] = x; }); return o; }, Bm = by(bl), Mm = by(m), Tm = by(t), ids = function (l: Loose[]): string[] { return l.map(function (x) { return x[kw]; }); };
      return order(ids(bl), ids(m), ids(t), function (id, here) { return !same(here ? Mm[id] : Tm[id], Bm[id]); }).map(function (id) { return own.call(Mm, id) && own.call(Tm, id) ? three(Bm[id], Mm[id], Tm[id], said, at + "/" + id) : own.call(Mm, id) ? Mm[id] : Tm[id]; });
    }
    if (!one && names(m) && names(t)) return order(names(b) ? b : [], m, t, null);
    if (said) said.both = (said.both || 0) + 1; return m;
  }
  function pictures(b: Picture | null | undefined, m: Picture, t: Picture): { pic: Picture; both: number } {
    var said = { both: 0 }, p: Of<string> = {}, keys: Of<1> = {}, r: string, d: Loose, fixed = false, text = function (v: Loose): Loose { return v === undefined ? undefined : JSON.stringify(v); }, val = function (s: string | undefined): Loose { return s === undefined ? undefined : JSON.parse(s); };
    b = b || { p: {}, r: "" }; [b, m, t].forEach(function (x) { Object.keys(x.p).forEach(function (k) { keys[k] = 1; }); });
    if (m.r.charAt(0) === "!" || t.r.charAt(0) === "!" || b.r.charAt(0) === "!") return { pic: m, both: same(m, t) ? 0 : 1 };      // kept whole, its things not told apart: nothing to join by
    Object.keys(keys).forEach(function (k) { var x = b!.p[k], y = m.p[k], z = t.p[k], v = y === z || z === x ? y : y === x ? z : text(three(val(x), val(y), val(z), said)); if (v !== undefined) p[k] = v; });
    r = m.r === t.r || t.r === b.r ? m.r : m.r === b.r ? t.r : text(three(val(b.r || "{}"), val(m.r), val(t.r), said));
    d = JSON.parse(r);
    Object.keys(d).forEach(function (w) {
      var c = d[w]; if (!plain(c) || !Array.isArray(c.objs)) return; var seen: Of<1> = {}, l = c.objs.filter(function (id: string) { if (!own.call(p, w + "/" + id) || seen[id]) return false; seen[id] = 1; return true; });
      Object.keys(p).forEach(function (k) { if (k.indexOf(w + "/") === 0 && !seen[k.slice(w.length + 1)]) { l.push(k.slice(w.length + 1)); seen[k.slice(w.length + 1)] = 1; } });
      if (l.join(PART) !== c.objs.join(PART)) { c.objs = l; fixed = true; }
    });
    Object.keys(p).forEach(function (k) { var w = k.slice(0, k.indexOf("/")); if (!plain(d[w]) || !Array.isArray(d[w].objs)) delete p[k]; });      // a thing of a canvas that is gone
    return { pic: { p: p, r: fixed ? JSON.stringify(d) : r }, both: said.both };
  }
  function sameFile(a: Loose, b: Loose): boolean {
    a = a || null; b = b || null; if (a === b) return true; if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
    if (typeof a.src === "string" || typeof b.src === "string") return a.src === b.src && a.name === b.name;
    var x = a.raw, y = b.raw, i; if (x && y && typeof x.length === "number") { if (a.name !== b.name || x.length !== y.length) return false; for (i = 0; i < x.length; i++) if (x[i] !== y[i]) return false; return true; }
    return JSON.stringify(a) === JSON.stringify(b);
  }
  function sameFiles(a: Loose, b: Loose): boolean {
    var L = function (v: Loose): Loose[] { return Array.isArray(v) ? v : [v]; }; a = a || {}; b = b || {};
    return Object.keys(a).concat(Object.keys(b)).every(function (k) { if (k === "when" || k === "hero" || k === "template") return true; var x = L(a[k]), y = L(b[k]); for (var i = 0; i < Math.max(x.length, y.length); i++) if (!sameFile(x[i], y[i])) return false; return true; });
  }
  function files(b: Loose, m: Loose, t: Loose, o?: { most?: number } | null): FilesJoined {
    var MOST = (o && o.most) || 8, out: Of<Loose> = {}, moved: Of<Of<number>> = {}, full: Of<number[]> = {}, both = 0, seen: Of<1> = {}; b = b || {}; m = m || {}; t = t || {};
    Object.keys(m).concat(Object.keys(t)).forEach(function (k) {
      if (own.call(seen, k)) return; seen[k] = 1; if (k === "when") return;
      if (Array.isArray(b[k]) || Array.isArray(m[k]) || Array.isArray(t[k])) {
        var B = Array.isArray(b[k]) ? b[k] : [], M = Array.isArray(m[k]) ? m[k] : [], T = Array.isArray(t[k]) ? t[k] : [], L: Loose[] = [], wait: number[] = [], i, j: number, n = Math.max(M.length, T.length);
        for (i = 0; i < n; i++) {
          if (sameFile(M[i], T[i]) || sameFile(T[i], B[i])) L[i] = M[i] || null; else if (sameFile(M[i], B[i]) || !M[i]) L[i] = T[i] || null; else if (!T[i]) L[i] = M[i]; else { L[i] = T[i]; wait.push(i); }
        }
        wait.forEach(function (i) {
          for (j = 0; j < L.length; j++) if (sameFile(L[j], M[i])) break; if (j === L.length) for (j = 0; j < L.length && L[j]; j++);
          if (j < MOST) { L[j] = M[i]; (moved[k] = moved[k] || {})[i] = j; } else (full[k] = full[k] || []).push(i);
        });
        if (L.length) out[k] = L; return;
      }
      var v = sameFile(m[k], t[k]) || sameFile(t[k], b[k]) ? m[k] : sameFile(m[k], b[k]) ? t[k] : (both++, m[k] || t[k]); if (v) out[k] = v;
    });
    return { rec: out, moved: moved, full: full, both: both };
  }
  // what a change was, no larger than it must be: [before, after], a record of a list that stayed as its id alone, a name of a record that stayed left out
  function eq(a: Loose, b: Loose): boolean { return a === b || (a !== undefined && b !== undefined && alike(a, b)); }      // `same`, with no text made of either: for a list of many lines, compared at every writing
  function change(b: Loose, n: Loose): Change {
    if (records(b) && records(n) && (records(b) === records(n) || !b.length || !n.length)) {
      var kw = b.length ? records(b) : records(n), by: Of<Loose> = {}, had: Of<Loose> = {}, stub = function (o: Of<Loose>) { return function (x: Loose) { var s1: Of<Loose> = {}; s1[kw] = x[kw]; return own.call(o, x[kw]) && eq(o[x[kw]], x) ? s1 : x; }; }; b.forEach(function (x: Loose) { had[x[kw]] = x; }); n.forEach(function (x: Loose) { by[x[kw]] = x; });
      return [b.map(stub(by)), n.map(stub(had))];
    }
    if (plain(b) && plain(n)) { var x: Of<Loose> = {}, y: Of<Loose> = {}; Object.keys(b).forEach(function (k) { if (!eq(b[k], n[k])) x[k] = b[k]; }); Object.keys(n).forEach(function (k) { if (!eq(b[k], n[k])) y[k] = n[k]; }); return [x, y]; }
    return [b, n];
  }
  // WHAT A TAB SAYS OF A CHANGE HOLDS WHAT IS NEW, AND NO MORE: a change is a value before and after; in the small store, which is full at some five million letters, the two of a dashboard with
  // photos were more than the dashboard itself, and the fifth photo found no room. So it is written with what did not change left out (`PART`: the rest is as you have it) and with a large thing that went,
  // or was another, named by its sum (`GONE`); the tab that hears it completes it from what it holds, to the very pair it was. One it cannot complete is as one with no room for it: the whole says it. Both are signs nobody types (1 and 2, made from their numbers: written out, they would stand bare in the made script). The first stands between two names, too, where a list is read as one text
  var PART = String.fromCharCode(1), GONE = String.fromCharCode(2), LARGE = 1000;
  function sum(t: string): string { var a = 0x811c9dc5, b = 0x9747b28c, i, c: number; for (i = 0; i < t.length; i++) { c = t.charCodeAt(i); a = Math.imul(a ^ c, 16777619); b = Math.imul(b ^ c, 0x5bd1e995); b ^= b >>> 15; } return (a >>> 0).toString(36) + (b >>> 0).toString(36) + "." + t.length.toString(36); }
  function sorted(v: Loose): Loose { if (Array.isArray(v)) return v.map(sorted); if (!plain(v)) return v; var o: Of<Loose> = {}; Object.keys(v).sort().forEach(function (k) { o[k] = sorted(v[k]); }); return o; }      // one text of one value, whatever order its keys were written in
  function named(v: Loose, kw?: string): Loose { var t = JSON.stringify(v), o: Of<Loose>; if (!t || t.length < LARGE) return v; o = {}; if (kw) o[kw] = v[kw]; o[GONE] = sum(JSON.stringify(sorted(v))); return o; }
  function wire(d: Change, one: (at: string) => boolean): Change {
    function pair(b: Loose, n: Loose, at: string, top?: boolean): Change {
      var x: Of<Loose>, y: Of<Loose>, kw: string | false;
      if (!one(at) && plain(b) && plain(n)) {
        x = {}; y = {}; if (!top) x[PART] = y[PART] = 1;
        Object.keys(b).forEach(function (k) { if (eq(b[k], n[k])) return; if (!own.call(n, k)) { x[k] = named(b[k]); return; } var r = pair(b[k], n[k], at + "/" + k); x[k] = r[0]; y[k] = r[1]; }); Object.keys(n).forEach(function (k) { if (!own.call(b, k)) y[k] = n[k]; });
        return [x, y];
      }
      kw = !one(at) && records(b); if (kw && records(n) === kw) {
        var N: Of<Loose> = {}, B: Of<Loose> = {}, R: Of<Loose[]> = {}; n.forEach(function (v: Loose) { N[v[kw as string]] = v; }); b.forEach(function (v: Loose) { B[v[kw as string]] = v; });
        b.forEach(function (v: Loose) { var id = v[kw as string], s: Of<Loose>, r: Change; if (!own.call(N, id)) { R[id] = [named(v, kw as string)]; return; } if (eq(v, N[id])) { s = {}; s[kw as string] = id; if (!top) s[PART] = 1; R[id] = [s, s]; return; }      // (within a value every thing is named so that the value can stand whole again; a list of the top is a change's own, `change`)
          r = pair(v, N[id], at + "/" + id); if (plain(r[0])) r[0][kw as string] = id; if (plain(r[1])) r[1][kw as string] = id; R[id] = r; });
        return [b.map(function (v: Loose) { return R[v[kw as string]][0]; }), n.map(function (v: Loose) { return own.call(B, v[kw as string]) ? R[v[kw as string]][1] : v; })];
      }
      return [named(b), n];
    }
    var r = pair(d[0], d[1], "", true); if (d[2]) r.push(d[2]); return r;
  }
  // completed from what is held (`refs`: the same value as this tab has it, one after the other) -> the change, or null
  function whole(d: Change, refs: Loose[]): Change | null {
    var ok = true, at = function (R: Loose[], k: string): Loose[] { return R.map(function (r) { return plain(r) && own.call(r, k) ? r[k] : undefined; }); }, of = function (R: Loose[], kw: string, id: string): Loose[] { return R.map(function (r) { return Array.isArray(r) ? r.filter(function (v) { return plain(v) && v[kw] === id; })[0] : undefined; }); };
    function back(v: Loose, R: Loose[]): Loose { if (!plain(v) || !own.call(v, GONE)) return v; var r = R.filter(function (r) { return r !== undefined && sum(JSON.stringify(sorted(r))) === v[GONE]; })[0]; return r === undefined ? v : r; }      // held otherwise here: a value unlike any other, so this tab's own is a change of its own
    function pair(x: Loose, y: Loose, R: Loose[], top?: boolean): Change {
      if (plain(x) && plain(y) && (top || own.call(y, PART))) {
        var r = top ? null : R.filter(plain)[0], a: Of<Loose> = {}, b: Of<Loose> = {}; if (!top && !r) { ok = false; return [x, y]; }
        Object.keys(x).forEach(function (k) { if (k !== PART && !own.call(y, k)) a[k] = back(x[k], at(R, k)); }); Object.keys(y).forEach(function (k) { if (k === PART) return; if (!own.call(x, k)) { b[k] = y[k]; return; } var p = pair(x[k], y[k], at(R, k)); a[k] = p[0]; b[k] = p[1]; });
        if (r) Object.keys(r).forEach(function (k) { if (!own.call(x, k) && !own.call(y, k)) a[k] = b[k] = r[k]; }); return [a, b];
      }
      var kw = records(x); if (kw && (records(y) === kw)) {
        var Y: Of<Loose> = {}, Q: Of<Loose> = {}, gone: Of<1> = {}, bare = function (v: Loose) { return own.call(v, PART) && Object.keys(v).length === 2; }; y.forEach(function (v: Loose) { Y[v[kw]] = v; });
        x.forEach(function (v: Loose) { var id = v[kw]; if (bare(v) && own.call(Y, id) && bare(Y[id]) && !of(R, kw, id).filter(plain).length) gone[id] = 1; });      // unchanged there and taken away here: it is no part of the change
        x = x.filter(function (v: Loose) { return !own.call(gone, v[kw]); }).map(function (v: Loose) { var id = v[kw], p: Change; if (!own.call(Y, id)) return back(v, of(R, kw, id)); p = pair(v, Y[id], of(R, kw, id)); Q[id] = p[1]; return p[0]; });
        return [x, y.filter(function (v: Loose) { return !own.call(gone, v[kw]); }).map(function (v: Loose) { return own.call(Q, v[kw]) ? Q[v[kw]] : v; })];
      }
      return [back(x, R), y];
    }
    var r = pair(d[0], d[1], refs, true); if (d[2]) r.push(d[2]); return ok ? r : null;
  }
  function tabs(S: TabsStore): Tabs {
    var L: Of<Line> = {}, WAYS: Of<Held> = {}, ME = S.me, SEEN = 12, POOL: string[] = [], making = false;
    // a long text (a photo) is held once, however many changes name it
    function lean(v: Loose, t?: string | null): Loose {
      if (t !== undefined && (!t || t.length < 100000)) return v;      // (`t`: the text it is part of; a short one holds no photo)
      if (Array.isArray(v)) v.forEach(function (x, i) { v[i] = lean(x); }); else if (plain(v)) Object.keys(v).forEach(function (k) { v[k] = lean(v[k]); });
      else if (typeof v === "string" && v.length > LARGE) { for (var i = POOL.length - 1; i >= 0; i--) if (POOL[i].length === v.length && POOL[i] === v) return POOL[i]; POOL.push(v); if (POOL.length > 60) POOL.shift(); } return v;
    }
    function onlyOne(l: Line): (at: string) => boolean { return l.o.one || function () { return false; }; }
    // the store is full: what is said of the changes goes, never the work itself (every tab that listens has heard it, and one that has not takes the whole) -> whether there is more room now
    function room(): boolean {
      if (making) return false; making = true; var got = false, seen: Of<1> = {};
      try { Object.keys(L).concat(Object.keys(WAYS)).forEach(function (n) { if (seen[n]) return; seen[n] = 1; var k = S.mark(n), t = S.get(k), m: Loose = t && t.length > 300 ? mark(t) : null; if (!m || !Array.isArray(m[2])) return; m[2] = 1; try { S.set(k, JSON.stringify(m)); got = true; } catch (e) {} }); } finally { making = false; }
      return got;
    }
    // A writing the store refused for good was no writing: what this tab holds under the name is what stood before it, or the next writing would carry the refused thing again and be refused for it, and what a
    // person took away since would come back as if another tab had kept it. The other tabs heard of the change before the store was asked: that it is taken back is a change too, said to them
    function stood(l: Line): void { l.pre = { v: l.v, seen: l.seen, even: l.even, text: l.text }; l.did = null; }
    function refused(n: string): void {
      var l = own.call(L, n) ? L[n] : null, p = l && !l.busy ? l.pre : null, d: Change | null | undefined; if (!p) return; d = l!.did; l!.pre = l!.did = null;
      l!.v = l!.held = p.v; l!.seen = p.seen; l!.text = S.get(n); l!.even = p.even && l!.text === p.text; l!.no = false; if (d) say(l!, [d[1], d[0]].concat(d[2] ? [d[2]] : []) as Change, l!.text == null ? "" : l!.text!);
    }
    function read(t: string | null | undefined): Loose { try { return JSON.parse(t || "null"); } catch (e) { return null; } }
    function mark(t: string | null | undefined): Mark | null { var m = read(t); return Array.isArray(m) && m.length === 8 && plain(m[4]) ? m as Mark : null; }
    // a name's line; one of `way` is made as it is first asked for: before the first writing, or by the first word of another tab, so the app opens without reading it
    function line(n: string, text?: string | null): Line | null { if (!own.call(L, n) && own.call(WAYS, n)) open(n, text === undefined ? S.get(n) : text, WAYS[n]); return own.call(L, n) ? L[n] : null; }
    // A thing of such a name that is not there may be one that stands as it was made (`l.as`, told by `from`: a dashboard nobody arranged, or whose one change was taken back). Not there and as it was made are
    // one value: a change is joined with it as that, and a thing that comes to be as it was made again is not there
    function put(l: Line, v: Loose, d: Change): Loose {
      var A = d[2] ? Object.assign(l.as, d[2]) : l.as, b = d[0], n = d[1], K = plain(b) && plain(n) && plain(v) ? Object.keys(A).filter(function (k) { return own.call(b, k) || own.call(n, k); }) : [], as = function (o: Loose) { var x: Of<Loose> = Object.assign({}, o); K.forEach(function (k) { if (!own.call(x, k)) x[k] = A[k]; }); return x; }, r: Of<Loose>;
      if (!K.length) return three(b, n, v, { one: l.o.one }); r = Object.assign({}, three(as(b), as(n), as(v), { one: l.o.one })); K.forEach(function (k) { if (same(r[k], A[k])) delete r[k]; }); return r;
    }
    function saw(l: Line, tab: string, n: number): void { if (!(l.vv[tab] >= n)) l.vv[tab] = n; l.vq = l.vq.filter(function (x) { return x !== tab; }).concat([tab]); }
    // how far each tab's changes are in what is held, of those heard of last; a tab not sure that it heard all since it was opened (`young`) answers for its own alone
    function knows(l: Line): Of<number> { var o: Of<number> = {}; l.vq.slice(-SEEN).forEach(function (t) { if (!l.young || t === ME) o[t] = l.vv[t]; }); return o; }
    function log(l: Line, tab: string, n: number, d: Change, p?: number): void { l.log.push([tab, n, d, p || 0]); if (l.log.length > 80) l.log.shift(); }
    // (a value of `open` is said in full: a tab left open from an older build hears those names too, and knows no other form)
    // written: the mark [whose, the how manieth, the change (0: none, 1: no room for it), the whole's sum, what is in it, this tab's change before, is it young, when], then the whole
    function say(l: Line, d: Change | null, t: string): void {
      var had = l.vv[ME] || 0, m: Loose[]; l.n++;
      if (d) { lean(d, t); l.mine.push([l.n, d]); if (l.mine.length > 40) l.c = put(l, l.c, l.mine.shift()![1]); saw(l, ME, l.n); log(l, ME, l.n, d, had); }
      m = [ME, l.n, d ? (l.o.direct ? wire(d, onlyOne(l)) : d) : 0, sum(t), knows(l), had, l.young ? 1 : 0, S.now ? S.now() : 0];
      try { S.set(l.mark, JSON.stringify(m)); } catch (e) { m[2] = d ? 1 : 0; try { S.set(l.mark, JSON.stringify(m)); } catch (x) {} }      // no room for the change: the others take the whole
    }
    function write(l: Line, d: Change | null): boolean {
      var v = l.o.plain ? l.v : l.o.now!(), t = JSON.stringify(same(v, l.v) ? v : l.v), ok = true; say(l, d, t);
      l.busy = true; try { S.set(l.name, t); l.text = t; l.even = true; } catch (e) { ok = false; } l.busy = false; l.no = !ok; return ok;
    }
    // the whole written by another way in this tab (Restore, the example given, a workspace from a drive): a change of its own, made now, so later than all it replaces for every tab,
    // also where the text is one that stood before. What this tab holds in memory is as it was: only what it changes from here on is a change
    function over(n: string, text: string | null, old?: () => string | null): string | null | undefined {      // (`old`: the store's text in this moment, read once for all who ask)
      var l = line(n); if (!l || l.busy) return; stood(l); if (l.o.direct) return direct(l, text, old); l.away = false; var v = l.o.clean!(read(text)), d = same(v, l.v) ? null : change(l.v, v); l.v = v; l.did = d;
      say(l, d, text == null ? "" : text); l.text = text; l.no = false;
    }
    // of a name written by the store's own way: what the writer changed is held against what it read, the store's text in this moment or what the part held; that is laid on what stands, since a change of
    // another tab may have been heard of before the store shows it -> the text to write (undefined: as it is given)
    function direct(l: Line, text: string | null, old?: () => string | null): string | null | undefined {
      var there = old ? old() : S.get(l.name), sure = l.even && !l.away && there != null && there === l.text, was = sure || l.away || (l.o.plain && there == null) ? l.v : l.o.clean!(read(l.o.plain ? there : l.seen)), v = l.o.clean!(read(text)), v0 = v, first = l.first, d: Change | null; l.first = null; if (l.hand && !l.away) { was = l.v; sure = false; } l.hand = false; if (first && plain(was) && plain(v)) Object.keys(first).forEach(function (k) { l.as[k] = first![k]; if (own.call(was, k) === own.call(v, k)) return; sure = false; if (own.call(v, k)) { was = Object.assign({}, was); was[k] = first![k]; } else { v = Object.assign({}, v); v[k] = first![k]; } });
      d = (sure ? text === there : same(v, was)) ? null : change(was, v); var t = text; l.away = false; if (d && first) d[2] = first;
      if (!d && l.text === text && !l.no) return undefined; if (d && was === l.v && v === v0) l.v = v; else { if (d) l.v = put(l, l.v, d); if (text != null && !same(l.v, v0)) t = JSON.stringify(l.v); }      // (as a rule nothing was heard since: then what is written is what stands)
      l.did = d; l.held = l.v; say(l, d, t == null ? "" : t); l.text = t; l.no = false; l.even = true; l.seen = l.o.whole && t === text && text != null ? text : seenOf(l); return t === text ? undefined : t;
    }
    // what this tab holds under a name, for a part that changes one thing of it and writes the whole at once: read, never changed. The store itself may hold in that moment what another tab wrote before it heard
    // of this one's last change (a thing just deleted here stands there again), so such a part never reads the store -> null: nothing is held (the name was removed): the store is to be read
    function hand(n: string): Loose { var l = line(n); if (!l || l.away || !l.o.direct) return null; l.hand = true; return l.v; }
    function holds(n: string): Loose { var l = line(n); return l && !l.away && l.o.direct ? l.v : null; }      // the same, only to look at it
    // what the next writing of a name starts from, where nothing stands there yet: a thing as it was made, before anyone changed it, the same in every tab ({ key: value }); never said as a change. One that is taken away by
    // that writing stands as that again
    function from(n: string, first: Of<Loose> | null): void { var l = line(n); if (l) l.first = first; }
    function gone(n?: string | null): void { if (n != null) line(n); Object.keys(L).forEach(function (k) { if ((n == null || k === n) && !L[k].busy) L[k].away = true; }); }      // the name removed (every name): written anew a moment later (Restore), or gone for good (`settle`)
    function settle(): void { Object.keys(L).forEach(function (k) { var l = L[k], t: string; if (!l.away) return; l.away = false; if (S.get(k) != null) return; if (l.o.direct) { over(k, null); return; } t = JSON.stringify(l.o.clean!(null)); over(k, t); l.busy = true; try { S.set(k, t); } catch (e) {} l.busy = false; }); }
    // what is held from now on, with what this tab changed and has not written yet (a write refused) laid on it again
    function seenOf(l: Line): string | null { return l.o.plain ? null : JSON.stringify(l.o.now!()); }
    function take(l: Line): boolean {
      if (l.o.plain) { var had = l.held; l.held = l.v; return !same(had, l.v); }      // held by nobody: read from the store as it is needed
      var was = l.o.now!(), wt = JSON.stringify(was), more = wt === l.seen ? null : change(read(l.seen), was), v = l.v, to: Loose;
      if (l.o.hold) { to = l.o.hold(v, was); if (!same(to, v)) { l.due = change(v, to); l.v = v = to; } }
      to = more ? put(l, v, more) : v; l.o.take!(l.o.direct ? JSON.parse(JSON.stringify(to)) : to); l.seen = JSON.stringify(more ? l.o.held!(v) : l.o.now!()); return JSON.stringify(l.o.now!()) !== wt;
    }
    function due(l: Line): void { var d = l.due; l.due = null; if (d) write(l, d); }
    function fold(l: Line): void { l.v = l.mine.reduce(function (v, x) { return put(l, v, x[1]); }, l.c); }
    function keep(n: string): boolean {
      var l = line(n); if (!l) return false; var v = l.o.now!(), t = JSON.stringify(v); if (t === l.seen) return l.no ? write(l, null) : true;
      var d = change(read(l.seen), v); l.v = put(l, l.v, d); l.seen = t; return write(l, d);
    }
    function other(l: Line, d: Change): boolean { l.even = false; l.c = put(l, l.c, d); fold(l); var ch = take(l); due(l); return ch; }
    // (a name nobody holds, heard of for the first time: what stood there is not known here any more, so whoever draws it is told and looks for itself)
    function hear(name: string, now: string | null, was?: string | null): boolean | null {
      var first = Object.keys(WAYS).filter(function (k) { return WAYS[k].plain && !own.call(L, k) && (k === name || S.mark(k) === name); }).length > 0, got = heard(name, now, was); return first && got !== null ? true : got;
    }
    function heard(name: string, now: string | null, was?: string | null): boolean | null {
      var l: Line | null = null as Line | null, m: Loose, w: Mark | null, ch: boolean | null = null; Object.keys(WAYS).forEach(function (k) { if (S.mark(k) === name) line(k); }); Object.keys(L).forEach(function (k) { if (L[k].mark === name) l = L[k]; });
      if (l) {                                                           // a change of another tab, in its place in the one order: what this tab wrote before it goes under it, what it wrote since stays on top
        m = mark(now); w = mark(was); if (!m || m[0] === ME) return null; if (m[2] === 1 && l.vv[m[0]] >= m[1]) return null;      // (heard already, and shortened since: `room`)
        if (l.o.direct && Array.isArray(m[2])) { var d9 = whole(m[2] as Change, [l.v, l.c, l.as]) || whole(m[2] as Change, [l.v, l.c, l.as, l.o.clean!(read(l.text))]); m[2] = d9 ? lean(d9, l.text) : 1; }
        if (w && w[0] === ME) while (l.mine.length && l.mine[0][0] <= w[1]) l.c = put(l, l.c, l.mine.shift()![1]);
        hold(l.said, l.sq, m[3], m, 40);
        if (Array.isArray(m[2])) { saw(l, m[0], m[1]); log(l, m[0], m[1], m[2] as Change, m[5]); ch = other(l, m[2] as Change); } return ch;
      }
      l = line(name, was === undefined ? null : was); if (!l) return null; if (typeof now !== "string" || read(now) === null) return false;
      var s = sum(now), by = own.call(l.said, s) ? l.said[s] : null, nth = by ? l.sq.indexOf(s) : -1; if (nth >= 0) { l.sq.splice(nth, 1); if (l.sq.indexOf(s) < 0) delete l.said[s]; }      // a mark speaks of one writing: the same text written again later has a mark of its own, or none
      var theirs = l.o.clean!(read(now)), knew = l.text; l.text = now; l.even = false; ch = false;
      if (!by && l.o.direct) return unsaid(l, change(l.o.clean!(read(typeof was === "string" ? was : knew)), theirs), theirs);
      if (!by) return same(theirs, l.v) ? false : other(l, change(l.o.clean!(read(typeof was === "string" ? was : knew)), theirs));      // (a name removed and written anew: against what stood there last)      // written by who says nothing of it (Restore, the app of an earlier version)
      var vv = by[4], all = knows(l), gets = function (t: string, n: number) { return vv[t] >= n; }, lacks = Object.keys(all).some(function (t) { return !gets(t, all[t]); }), more = Object.keys(vv).some(function (t) { return !(l!.vv[t] >= vv[t]); }), differs = !same(theirs, l.v), first = by[0] < ME;
      // taken whole, with what it lacks laid on it: where it holds what this tab never heard, where this tab is young and the other is not, and where two tabs that heard the
      // same hold it otherwise (the one whose name reads first is right, for both)
      if (by[6] ? l.young && differs && first : more || l.young || (differs && !lacks && first)) {
        var left = l.log.filter(function (x) { return !gets(x[0], x[1]); }), at: Of<Logged> = {}; left.forEach(function (x) { if (!own.call(at, x[0])) at[x[0]] = x; });
        l.young = !!by[6] || Object.keys(at).some(function (t) { return t !== ME && at[t][3] > (vv[t] || 0); });      // a change of that tab between the two was never heard: the next whole brings it
        l.c = left.filter(function (x) { return x[0] !== ME; }).reduce(function (v, x) { return put(l!, v, x[2]); }, theirs); l.mine = left.filter(function (x) { return x[0] === ME; }).map(function (x) { return [x[1], x[2]] as [number, Change]; }); fold(l);
        Object.keys(vv).forEach(function (t) { saw(l!, t, Math.max(vv[t], l!.vv[t] || 0)); }); ch = take(l); due(l);
      } else if (differs) lacks = true; else l.even = true;
      if (lacks) write(l, null); return ch;
    }
    // written by the app as it was before it said anything of these names: a tab left open from then, which never heard what others made and has none of it in its whole. What it
    // changed is taken, and what was made since this tab began to listen is laid under it and written again: rather a thing back that was taken away there than one lost
    function unsaid(l: Line, d: Change, theirs: Loose): boolean {
      l.even = false;
      l.c = put(l, l.c, d); fold(l); l.v = l.log.reduce(function (v, x) { return three(x[2][0], v, x[2][1], { one: l.o.one }); }, l.v); l.c = l.v; l.mine = [];
      var ch = take(l); if (!same(l.v, theirs) || !same(l.o.clean!(read(S.get(l.name))), l.v)) write(l, null); return ch;      // (what this tab wrote meanwhile may stand after it)
    }
    function hold(m: Of<Mark>, q: string[], k: string, v: Mark, most: number): void { m[k] = v; q.push(k); if (q.length > most) { k = q.shift()!; if (q.indexOf(k) < 0) delete m[k]; } }
    function open(n: string, text: string | null, o: Held): void {
      o = Object.assign({ held: function (v: Loose) { return o.clean!(v); } }, o); var v = o.clean!(read(text)), by = S.mark(n), mt = S.get(by), m = mark(mt), sure = !m || m[3] === sum(text == null ? "" : text) || (!!S.now && S.now() - m![7] > 10000 && (m = null, true));      // a mark whose whole has not come yet: this tab was opened between the two (an old one: the whole was replaced since, by Restore)
      var l = L[n] = { name: n, mark: by, n: 0, o: o, v: v, c: v, mine: [], seen: o.plain ? null : JSON.stringify(o.now!()), text: text, held: v, vv: {}, vq: [], log: [], as: {}, said: {}, sq: [], even: true, young: !sure || !!(m && m[6]), no: false, due: null, busy: false, away: false };
      if (m && sure) Object.keys(m[4]).forEach(function (t) { saw(l, t, m![4][t]); }); else if (m) hold(l.said, l.sq, m[3], m, 40);      // its whole is on its way
    }
    // a value written whole by the store's own way, by one place or by many (`over` is told each): `o` as `open`'s, all of it optional. With no `now` nobody holds it
    function way(n: string, o?: Held | null): void { WAYS[n] = Object.assign({ clean: function (v: Loose) { return v == null ? {} : v; } }, o, { direct: true, plain: !(o && o.now) }); if (o && o.now) line(n); }      // (one that is held is opened at once: what the part held as the app began is what its first writing changed)
    return { open: open, way: way, value: function (n: string) { var l = line(n); return l ? l.v : null; }, keep: keep, hear: hear, over: over, gone: gone, settle: settle, room: room, refused: refused, from: from, hand: hand, holds: holds, text: function (n: string) { var l = line(n); return l && !l.no ? l.text : null; } };
  }
  return { three: three, wire: wire, whole: whole, order: order, pictures: pictures, files: files, sameFile: sameFile, sameFiles: sameFiles, same: same, change: change, tabs: tabs };
}
