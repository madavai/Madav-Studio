// Documents of the home put away: Archive and Recently deleted (plan step S12b; the owner's observation 28e: "Both: Archive and Recently deleted").
// An archived one is kept for as long as the user likes; a deleted one for seven days, after which it is removed the next time the
// app is opened (this browser's own: there is no server). Each is kept whole, as values (`doc`: what its kind took out of what is
// kept, so nothing else of the app needs to know it is put away): { v: 1, archived: [{ key, kind, name, note, when, doc }],
// deleted: [the same] }, under `portal.shelf`. Here is the rule alone (what is kept, how many days are left, what is past
// them by a clock handed in); what a kind of document takes out and puts back is the shell's to say.
import type { SmallStore } from './small-store.ts';

type Loose = any;
export interface PutAway { key: string; kind: string; name: string; note: string; when: string; doc: Loose; days?: number }
export interface Shelf { v: number; archived: PutAway[]; deleted: PutAway[] }
export interface ShelfAsk {
  small(): SmallStore;                                                 // what this browser keeps as texts; it may be full or refused
  file: boolean;                                                       // a downloaded file: nothing is kept there and nothing read
  now(): number;                                                       // the clock, in milliseconds
  read(written: any): number;                                          // a written time in milliseconds, or no number
  written(ms: number): string;                                         // and back
  text(v: unknown, most: number): string;                              // a name made safe, at most so many letters
  placed: RegExp;                                                      // the key of a document that can be put away
}

export function documentsPutAway(ask: ShelfAsk) {
  var FILE = ask.file, text = ask.text, PLACED = ask.placed;
  var SHELF = "portal.shelf", DAYS = 7, DAYS_OF: Record<string, number> = { source: 30 }, DAY = 864e5;
  function shelfClean(v: Loose): Shelf {
    v = v && typeof v === "object" && !Array.isArray(v) ? v : {};
    var seen: Record<string, number> = {};
    function list(a: Loose): PutAway[] {
      return (Array.isArray(a) ? a : []).filter(function (x) { return x && typeof x === "object" && PLACED.test(String(x.key)) && !seen[x.key] && x.doc && typeof x.doc === "object" && !Array.isArray(x.doc) && (seen[x.key] = 1); })
        .map(function (x) { var t = ask.read(x.when), n = Math.floor(+x.days); return Object.assign({ key: String(x.key), kind: text(x.kind, 24), name: text(x.name, 120), note: text(x.note, 120), when: ask.written(isNaN(t) ? ask.now() : t), doc: x.doc }, n > 0 && n <= 365 ? { days: n } : null); });      // every one of them, however many: none leaves the list before its days are over (step VS1b); a date that cannot be read is now: the document is never lost for it
    }
    return { v: 1, archived: list(v.archived), deleted: list(v.deleted) };
  }
  function shelfDays(e: Loose): number { e = e || {}; return e.days || DAYS_OF[e.kind] || DAYS; }      // what holds figures of its own waits thirty days (step VS1, the point D79): a data source, and a dashboard that is one (`days`); every other document seven
  function kept(): Loose { var t; try { t = ask.small().getItem(SHELF); } catch (e) { t = null; } try { return JSON.parse(t!); } catch (e) { return null; } }
  var shelf = {
    days: DAYS, daysOf: function (kind: string) { return shelfDays({ kind: kind }); }, term: shelfDays,
    read: function (): Shelf { return shelfClean(FILE ? null : kept()); },
    // kept whole, or not at all: false when the browser refuses it (no room); an empty shelf leaves nothing behind
    keep: function (s: Loose): boolean {
      if (FILE) return false; s = shelfClean(s);
      try { if (s.archived.length || s.deleted.length) ask.small().setItem(SHELF, JSON.stringify(s)); else ask.small().removeItem(SHELF); return true; } catch (e) { return false; }
    },
    // how many days a deleted document still has (a day begun counts), by the clock handed in
    left: function (e: Loose, now?: Loose): number { var t = ask.read((e || {}).when); return isNaN(t) ? 0 : Math.max(0, Math.ceil((t + shelfDays(e) * DAY - (now == null ? ask.now() : +now)) / DAY)); },
    // what is past its seven days is removed: -> the entries that went (their kind then drops what a file kept for them)
    sweep: function (now?: Loose): PutAway[] {
      var s = shelf.read(), t = now == null ? ask.now() : +now, gone = s.deleted.filter(function (e) { return ask.read(e.when) + shelfDays(e) * DAY <= t; });
      if (!gone.length) return [];
      s.deleted = s.deleted.filter(function (e) { return gone.indexOf(e) < 0; });
      return shelf.keep(s) ? gone : [];
    }
  };
  return shelf;
}
