// What a person keeps in this browser: the database of their own files and sources, and what was typed and not saved yet. One store, one way of writing each thing, for every page that keeps one.
// What is kept here opens the same for good: no name, no key and no form below is ever changed by a letter (`test/kept-store.test.ts` holds each, written out).
//   a record          <kind>|<path>                       a source by its head alone, `page:<id>|<path>`, and each part of its rows under `page:<id>#<n>|<path>`
//   typed, not saved  unsaved:<id>|<path>, its parts      `unsaved:<id>#<six figures>|<path>`; beside another window's, `unsaved:<id>~<mark>|<path>`
//   earlier versions  was:<kind>…|<path>                  the rule of the versions writes them, with what `versions` below gives it
// `browserStore` makes one store from what it is handed: a page makes one and keeps it, for it remembers what it read and wrote.
import type { SmallStore } from './small-store.ts';

type Raw = any;                                                      // what is kept, as the page gave it, and what a database hands back
type Loose = Record<string, any>;
type Kind = any;                                                     // the name of what is kept: "team", "hero", "page:<id>"; none given is "chargeback"
type Mode = 'readonly' | 'readwrite';
type Act = (st: Raw) => Raw;                                         // what is done in one transaction, and the question whose answer it ends with
type Then = (of: Raw[], v: string) => void;                          // told the lists of rows that were written, and the mark of that writing
type Save = Raw;                                                     // what a save says of itself (`keep`, below), and is told: `wait`, `late`
interface Cut { head: Raw; parts: Raw[] }
interface Key { key: string; kind: string; tail: string }
interface Head { id: string; head: Raw; live?: boolean }
interface Slot { k: string; t: Raw }
interface Opened { d: Raw; made: boolean }
interface Locks { query(): Promise<Raw>; request(name: string, act: () => unknown): Promise<unknown> }

// A small store whose names can be read one after the other.
export interface ListedStore extends SmallStore { readonly length: number; key(at: number): string | null }

// What the store asks of the page. Each question is asked every time it is needed, inside the very `try` that catches what a browser says to it; what is a plain value was so when the page began.
export interface StoreAsk {
  inArtifact: boolean;                                               // whether the page stands in an artifact, where every version has an address of its own: then one place holds for all of them
  path: string;                                                      // the path of this page's address
  open(name: string, stores: string[]): Promise<Opened>;             // the browser's database by its name; `made`: it was made just now
  unmake(name: string): unknown;                                     // and away with it
  between(from: string, to: string): Raw;                            // the keys from one to another
  small(): ListedStore;                                              // the browser's small store
  visit(): SmallStore;                                               // the one that ends with the visit
  locks(): Raw;                                                      // the browser's list of locks; nothing where it has none
  now(): number;
  chance(): number;                                                  // a number from nought to one, by chance
  read(when: Raw): number;                                           // a written time as a number
  pad(n: unknown, width: number): string;                            // a number with noughts before it
  beside: Raw;                                                       // see `settle`
  sources(): Raw;                                                    // how a source is cut and put together: `parts`, `pieces`, `whole`, `bulk`, `brief`, `briefOf`, `health`, `SHEET_LISTS`, `MAPS`
  versions(): Raw;                                                   // the rule of the earlier versions, `put` and `room`; nothing until it has come
  late(): Promise<unknown>;                                          // once it has come, where it comes later
  did(what: string): void;                                           // one more of this was done: for the page's count of its work
  touch(): void;                                                     // the work was changed: for whoever keeps a copy of it
}

export function browserStore(ask: StoreAsk) {
  // The older name of the database: what stands there is carried over once, and then it goes (`carry`)
  var DB = "portal.data", OLD_DB = "dtc-portal-data", STORE = "uploads", DBP: Promise<Raw> | null = null;
  // Whose records these are, the end of every key: this address's, or the one place of an artifact
  var IN_ART = ask.inArtifact, TAIL = "|" + (IN_ART ? "artifact" : ask.path);
  function keyOf(kind: Kind): string { return (kind || "chargeback") + TAIL; }
  // A source is kept in parts, for a browser takes no value of any size: its head under its own key, each part under a key no kind takes. Nobody outside knows: `kept` and `everything` give a
  // record whole, `keep` and `restore` cut it, `forget` takes the parts with it. A record kept whole before there were parts reads as it is, and is cut the next time it is kept
  var PARTED = /^page:/, PART_KEY = /^(page:[^#|]+)#(\d+)$/;
  // A record as it is written. With a source's head go its short summary and the count of its checks, for a list that shows it without its rows
  function cutFor(kind: Kind, record: Raw): Cut {
    var S = ask.sources(); if (!(S && S.parts && PARTED.test(kind || ""))) return { head: record, parts: [] };
    var whole = record && record.data && Array.isArray(record.data.rows), t = S.brief && whole ? S.brief(record.data) : null;
    var hl = S.health && whole ? S.health(record.data) : null;
    if (t || hl || (whole && record.health)) { var r2: Loose = {}; Object.keys(record).forEach(function (k) { if (k !== "health" && (k !== "tile" || !t)) r2[k] = record[k]; }); if (t) r2.tile = t; if (hl) r2.health = hl; record = r2; }
    return S.parts(record);
  }
  function piecesOf(kind: Kind, head: Raw): number { var S = ask.sources(); return S && S.pieces && PARTED.test(kind || "") ? S.pieces(head) : 0; }
  // A save that changes no row writes the head alone. That is decided here, never by who saves: the lists of rows are the very ones this page read or wrote as that kind's parts (`HELD`, held
  // weakly), and the head in the store still has the mark of that writing (`rows.v`). Another window that wrote since has left another mark: then all of it is written
  var HELD = typeof WeakMap === "function" ? new WeakMap() : null;
  function heldAs(kind: Kind, of: Raw[], v: string): void { if (HELD && v && of.length) HELD.set(of[0], { kind: kind, of: of, v: v }); }
  // How a head says its record is cut: where it differs from the head to write, everything is written
  function cutsOf(head: Raw): string {
    var d = (head && head.data) || {}, m = function (c: Raw) { return c && typeof c === "object" && !Array.isArray(c) ? [c.n, c.parts] : null; }, dm = d.dims && typeof d.dims === "object" ? d.dims : {};
    return JSON.stringify(([m(d.rows), Object.keys(dm).map(function (g) { return m(dm[g]) && ([g] as Raw[]).concat(m(dm[g])); }).filter(Boolean), m(d.typed)] as Raw[]).concat((["rows"] as Raw[]).concat(ask.sources().SHEET_LISTS).map(function (k: Raw) { return m(d.sheet && d.sheet[k]); })).concat(ask.sources().MAPS.map(function (x: Raw) { var o = d[x] && typeof d[x] === "object" ? d[x] : {}; return Object.keys(o).map(function (g) { return m(o[g]) && ([g] as Raw[]).concat(m(o[g])); }).filter(Boolean); })));
  }
  function markOf(head: Raw): string { var r = head && head.data && head.data.rows; return (r && typeof r.v === "string" && r.v) || ""; }
  // A source with earlier versions is written by their rule, for it shares its parts with them. The head is asked first, so no part that a version still names is written over: where that rule
  // has not come yet nothing is written, and `o.wait` says so
  function putParted(st: Raw, kind: Kind, record: Raw, then: Then, o: Save): void {
    if (!PARTED.test(kind || "")) { putPlain(st, kind, record, then); return; }
    if (o.made && ask.versions()) { ask.versions().put(st, VT, kind, record, o, then); return; }
    var q = st.get(keyOf(kind)); q.onsuccess = function () { var h = q.result, r = h && h.data && h.data.rows; if (!(h && h.made) && !(r && r.names)) putPlain(st, kind, record, then); else if (ask.versions()) ask.versions().put(st, VT, kind, record, o, then); else o.wait = true; };
  }
  var VT = { get tail() { return TAIL; }, key: keyOf, cut: cutFor, mark: markOf, held: function (rows: Raw): string { var h = HELD && HELD.get(rows); return h ? h.v : ""; }, did: ask.did, drop: dropParts, tx: function (mode: Mode, fn: Act, once?: boolean) { return tx(mode, fn, once); } };
  // Whose writing a record in hand is: the `when` it was read or written with, held weakly by its data, and the last writing of each kind this window made. What another window wrote since is
  // never written over by a copy that is behind
  var WHENS = typeof WeakMap === "function" ? new WeakMap() : null, WROTE: Loose = {}, BEHIND = "behind";
  // The kinds whose last reading failed ("none": the browser opened no database). Not read is never taken for empty: nobody writes over such a record or takes it away until it has been read
  var LOST: Loose = {}, NOTREAD = "This has not been read yet. It is still kept, and nothing was changed.";
  function unreadOf(kind: Kind): Error | null { return !LOST[kind] || PARTED.test(kind || "") ? null : new Error(LOST[kind] === "none" ? "This browser does not let the page keep files here (a private window, or storage switched off or full)." : NOTREAD); }
  function whenHeld(v: Raw): Raw { if (WHENS && v && v.data && typeof v.data === "object") WHENS.set(v.data, String(v.when || "")); return v; }
  function isBehind(kind: Kind, h: Raw, data: Raw): boolean { var w = WHENS && data ? WHENS.get(data) : undefined; return !!h && w !== undefined && String(h.when || "") !== w && String(h.when || "") !== WROTE[kind]; }
  // The browser's other windows are told that a record of files was kept: which kind, and a word they have not heard
  function tellAll(kind: Kind): void { try { ask.small().setItem("portal.records-by", kind + " " + ask.chance().toString(36).slice(2, 10)); } catch (e) {} }
  function versed(): Promise<unknown> { return ask.versions() ? Promise.resolve() : ask.late(); }
  function putPlain(st: Raw, kind: Kind, record: Raw, then?: Then): void {
    var c = cutFor(kind, record), parted = PARTED.test(kind || ""), S = ask.sources(), of = parted && S && S.bulk ? S.bulk(record) : [], h = HELD && of.length ? HELD.get(of[0]) : null;
    var all = function () {
      var v = c.parts.length ? ask.now().toString(36) + ask.chance().toString(36).slice(2, 8) : "";
      if (v) c.head.data.rows.v = v;
      st.put(c.head, keyOf(kind)); c.parts.forEach(function (p, i) { st.put(p, kind + "#" + i + TAIL); ask.did("partPut"); });
      if (parted) dropParts(st, kind, c.parts.length);
      if (then) then(of, v);
    };
    if (!(h && h.kind === kind && of.length === h.of.length && of.every(function (l: Raw, i: number) { return l === h.of[i]; }))) return all();
    var q = st.get(keyOf(kind));
    q.onsuccess = function () {
      var was = q.result; if (markOf(was) !== h.v || cutsOf(was) !== cutsOf(c.head)) return all();
      c.head.data.rows.v = h.v; st.put(c.head, keyOf(kind)); ask.did("headPut");
    };
  }
  function dropParts(st: Raw, kind: Kind, from: number): void {
    var q = st.getAllKeys(ask.between(kind + "#", kind + "#\uffff"));
    q.onsuccess = function () { (q.result || []).forEach(function (k: Raw) { var s = splitKey(k), m = s && PART_KEY.exec(s.kind); if (m && s!.tail === TAIL && m[1] === kind && +m[2]! >= from) st["delete"](k); }); };
  }
  function opened(name: string): Promise<Opened> { return ask.open(name, [STORE]); }
  // The older database into this one, once: only into one that was made just now, and the older one goes when all of it stands here
  function carry(d: Raw): Promise<void> {
    return opened(OLD_DB).then(function (o) {
      var old = o.d;
      if (o.made) { old.close(); try { ask.unmake(OLD_DB); } catch (e) {} return; }
      return new Promise<void>(function (ok) {
        var all: [Raw, Raw][] = [], t = old.transaction(STORE, "readonly"), c = t.objectStore(STORE).openCursor();
        c.onsuccess = function () { var r = c.result; if (r) { all.push([r.key, r.value]); r["continue"](); } };
        t.oncomplete = function () {
          old.close(); if (!all.length) { try { ask.unmake(OLD_DB); } catch (e) {} ok(); return; }
          var w = d.transaction(STORE, "readwrite"), ws = w.objectStore(STORE);
          all.forEach(function (x) { ws.put(x[1], x[0]); });
          w.oncomplete = function () { try { ask.unmake(OLD_DB); } catch (e) {} ok(); }; w.onerror = w.onabort = function () { ok(); };
        };
        t.onerror = t.onabort = function () { try { old.close(); } catch (e) {} ok(); };
      });
    }, function () {});
  }
  function splitKey(k: Raw): Key | null { k = String(k); var i = k.lastIndexOf("|"); return i < 0 ? null : { key: k, kind: k.slice(0, i), tail: k.slice(i) }; }
  // In an artifact, where each version has an address of its own: a kind whose newest copy stands under an address is moved to the one place, its parts with it. An older copy stays where it is and
  // is never taken away unread; it goes when the person takes that kind away, or puts a backup back
  function follow(d: Raw): Promise<void> {
    if (!IN_ART) return Promise.resolve();
    return new Promise<void>(function (ok) {
      var t: Raw, any = false; try { t = d.transaction(STORE, "readwrite"); } catch (e) { ok(); return; }
      var st = t.objectStore(STORE), q = st.getAllKeys();
      q.onsuccess = function () {
        var at: Record<string, string[]> = {}, away: Loose = {};
        (q.result || []).map(splitKey).forEach(function (s: Key | null) { if (!s || PART_KEY.test(s.kind)) return; (at[s.kind] = at[s.kind] || []).push(s.tail); if (s.tail !== TAIL) away[s.kind] = 1; });
        Object.keys(away).forEach(function (kind) {
          var tails = at[kind]!.sort(function (a, b) { return ((b === TAIL) as Raw) - ((a === TAIL) as Raw); }), best: Raw = null, from = "", when = -1, n = 0;
          tails.forEach(function (tail: string) { var g = st.get(kind + tail); g.onsuccess = function () {
            var v = g.result, s = v && typeof v === "object" ? ask.read(v.when) || 0 : 0; if (v != null && s > when) { when = s; best = v; from = tail; }
            if (++n < tails.length || best == null || from === TAIL) return;
            any = true; st.put(best, kind + TAIL); st["delete"](kind + from); dropParts(st, kind, piecesOf(kind, best));
            for (var i = 0; i < piecesOf(kind, best); i++) (function (i: number) { var pg = st.get(kind + "#" + i + from); pg.onsuccess = function () { if (pg.result != null) { st.put(pg.result, kind + "#" + i + TAIL); st["delete"](kind + "#" + i + from); } }; })(i);
          }; });
        });
      };
      t.oncomplete = function () { if (any) moved(); ok(); }; t.onerror = t.onabort = function () { ok(); };
    });
  }
  // The keys a person's own taking away reaches: in an artifact also a copy under an address, so that what was taken away never comes back
  function mineKey(s: Key | null): boolean { return !!s && (IN_ART || s.tail === TAIL); }
  function db(): Promise<Raw> {
    if (DBP) return DBP;
    DBP = opened(DB).then(function (o) { return o.made ? carry(o.d).then(function () { return o.d; }) : o.d; }).then(function (d) { return follow(d).then(function () { return d; }, function () { return d; }); }).then(null, function (e: Raw) { try { e.none = true; } catch (x) {} throw e; });
    DBP.then(function (d) { d.onversionchange = function () { d.close(); DBP = null; }; }, function () { DBP = null; });
    return DBP;
  }
  function moved(): void { try { ask.touch(); } catch (e) {} }
  function tx(mode: Mode, fn: Act, once?: boolean): Promise<Raw> {
    // No room: the oldest earlier versions make some, whatever is being kept
    return tx1(mode, fn).then(null, function (e: Raw) {
      if (once || mode !== "readwrite" || !e || e.name !== "QuotaExceededError") throw e;
      return versed().then(function () { return ask.versions() ? ask.versions().room() : 0; }).then(null, function () { return 0; }).then(function (n: number) { if (!n) throw e; return tx(mode, fn); });
    });
  }
  function tx1(mode: Mode, fn: Act): Promise<Raw> {
    return db().then(function (d) {
      return new Promise(function (ok, no) {
        var t = d.transaction(STORE, mode), q = fn(t.objectStore(STORE));
        t.oncomplete = function () { ok(q && q.result); }; t.onerror = t.onabort = function () { no(t.error); };
      });
    });
  }
return {
    // What was typed and not saved yet, beside the records and none of them: no backup, no list and no other device has it. A head, and the acts in parts after each other.
    // Each window keeps its own: the head's `by` is its mark, which it holds in the browser's list of locks as long as it is open. What an open window keeps is never given to another one nor written over.
    // What a page writes as it goes away stands in the small store too, at once, for the browser may not finish the rest; it is put in its place before anything is read again
    unsaved: (function () {
      var OLD = "portal.unsaved", SLOT = "unsaved.last.", ROOM = "unsaved.room", TAB = "unsaved.window", WIN = ask.chance().toString(36).slice(2, 10), MINE: string[] = [], AT: Record<string, string> = {}, BY: Loose = {}, held = false, more = 0, all = function (k: string) { return ask.between(k + "#", k + "#\uffff"); };
      try { MINE = String(ask.visit().getItem(TAB) || "").split(",").filter(Boolean); } catch (e) {}
      function locks(): Locks | null { try { var L = ask.locks(); return L && L.query ? L : null; } catch (e) { return null; } }
      // From the first thing kept or asked for on: this window's mark, and room beside the store for its last words
      function hold(): void {
        if (held) return; held = true; var L = locks(); if (L) L.request(SLOT + WIN, function () { return new Promise(function () {}); })["catch"](function () {});
        try { ask.visit().setItem(TAB, MINE.concat(WIN).slice(-8).join(",")); } catch (e) {} spare();
      }
      function spare(): boolean { try { if (ask.small().getItem(ROOM) == null) ask.small().setItem(ROOM, new Array(65537).join(" ")); return true; } catch (e) { return false; } }
      function open(): Promise<Loose> { var L = locks(); return L ? L.query().then(function (q) { var o: Loose = {}; q.held.forEach(function (x: { name: string }) { if (x.name.indexOf(SLOT) === 0) o[x.name.slice(SLOT.length)] = 1; }); delete o[WIN]; return o; }, function () { return {}; }) : Promise.resolve({}); }
      // What a page that goes away writes, a slot for each window and each thing; where there is no room for it, that it was lost
      function atOnce(id: string, v?: Raw): void {
        var k = SLOT + WIN + "." + id, set = function (x: Raw) { try { ask.small().setItem(k, JSON.stringify(x)); return true; } catch (e) { return false; } };
        try { if (!v) { if (ask.small().getItem(k) != null) ask.small().removeItem(k); return; } if (set(v)) return; ask.small().removeItem(ROOM); if (!set(v)) set(Object.assign({}, v, { lost: 1, acts: [], keep: v.keep, head: Object.assign({}, v.head, { lost: 1, bar: undefined }) })); } catch (e) {}
      }
      function slots(): Slot[] { var out: Slot[] = []; try { for (var i = 0; i < ask.small().length; i++) { var k = ask.small().key(i) as string; if (k !== OLD && k.indexOf(SLOT) !== 0) continue; var v = JSON.parse(ask.small().getItem(k) || "null"); out.push({ k: k, t: v && v.id && v.head && Array.isArray(v.acts) ? v : null }); } } catch (e) {} return out; }
      function every(): Promise<Head[]> {
        var out: Head[] = []; return tx("readonly", function (s) {
          var c = s.openCursor(ask.between("unsaved:", "unsaved:\uffff")); c.onsuccess = function () { var r = c.result, k = r && String(r.key); if (!r) return; if (k.slice(-TAIL.length) === TAIL && k.indexOf("#") < 0) out.push({ id: k.slice(8, -TAIL.length), head: r.value }); r["continue"](); }; return null;
        }).then(function () { return open(); }).then(function (o) { out.forEach(function (x) { x.live = !!o[x.head.by]; }); return out.sort(function (a, b) { return a.head.when < b.head.when ? 1 : -1; }); });
      }
      // What this window goes on with: its own first, else the newest a closed window left. Of a thing that is another one since (`base`), only what stands under its very name
      function pick(l: Head[], id: string, base: Raw, mine: string[]): Head | null {
        l = l.filter(function (x) { return !x.live && (x.id === id || x.id.indexOf(id + "~") === 0); }); if (!l.length) return null; var b = typeof base === "function" ? base() : base, rank = function (x: Head) { return mine.lastIndexOf(x.head.by); };
        return l.filter(function (x) { return b == null || x.head.base === b; }).sort(function (x, y) { return rank(y) - rank(x); })[0] || l.filter(function (x) { return x.id === id; })[0] || null;
      }
      function find(id: string, base: Raw): Promise<Head | null> { return first().then(every).then(function (l) { var x = pick(l, id, base, MINE.concat(WIN)); if (x) { AT[id] = x.id; BY[id] = x.head.by; } else delete AT[id]; return x; }); }
      function write(rid: string, head: Raw, keep: number, acts: Raw[], was?: Raw, token?: string): Promise<boolean> {
        var ok = true; return tx("readwrite", function (s) {
          var k = "unsaved:" + rid, on = !!(acts && acts.length), q = s.get(k + TAIL); q.onsuccess = function () {
            var r = q.result, theirs = r && r.by !== head.by && !(was && (r.by || "-") === was);
            // After whatever is kept there: written as the page went away, before that was known
            if (keep < 0) { if (r && r.token === token) return; var c0 = s.count(all(k)); c0.onsuccess = function () { if (on) s.put(acts, k + "#" + ask.pad(r ? c0.result : 0, 6) + TAIL); s.put(Object.assign({}, head, { token: token }), k + TAIL); }; return; }
            if (theirs || (keep && !r)) { ok = false; return; }
            if (on) { s.put(acts, k + "#" + ask.pad(keep, 6) + TAIL); ask.did("unsavedPut"); } s.put(head, k + TAIL); s["delete"](ask.between(k + "#" + ask.pad(keep + (on ? 1 : 0), 6), k + "#\uffff"));
          }; return null;
        }).then(function () { return ok; });
      }
      function nextTo(id: string, by: string): string { return id + "~" + by + (more++ ? "." + more : ""); }
      function apart(rid: string): Promise<unknown> {
        return tx("readwrite", function (s) {
          var k = "unsaved:" + rid, q = s.get(k + TAIL); if (rid.indexOf("~") > 0) return null; q.onsuccess = function () {
            if (!q.result) return; var to = k + "~" + String(q.result.when).replace(/[^0-9]/g, ""), c = s.openCursor(all(k)); s.put(q.result, to + TAIL); s["delete"](k + TAIL);
            c.onsuccess = function () { var r = c.result, key = r && String(r.key); if (!r) return; if (key.slice(-TAIL.length) === TAIL) { s.put(r.value, to + key.slice(k.length)); r["delete"](); } r["continue"](); };
          }; return null;
        });
      }
      // One slot into the store. An old fault is carried here as it was: where another window stands under the very name, `beside` is asked, which is the reader's rule of a sheet's pivot tables, and `nextTo`
      // is meant. It stops with an error that is passed over, so the slot waits until that window is gone. It is written down for after the move
      function settle(x: Slot): Promise<unknown> {
        var t = x.t, id = t && String(t.id), rid = t && String(t.at || t.id), gone = function () { try { ask.small().removeItem(x.k); } catch (e) {} }; if (!t) { gone(); return Promise.resolve(); }
        return (t.keep < 0 ? every().then(function (l) {
          var p = pick(l, id, t.head.base, t.mine || []); if (p && p.head.base === t.head.base) return write(p.id, t.head, -1, t.acts, "", x.k + t.head.when); return write(l.some(function (y) { return y.id === id; }) ? ask.beside(id, t.head.by || "0") : id, t.head, 0, t.acts);
        }) : write(rid, t.head, t.keep | 0, t.acts, t.was).then(function (on) { return on || t.keep ? on : write(nextTo(id, t.head.by || "0"), t.head, 0, t.acts); })).then(gone, function () {});
      }
      // One window at a time puts away what closed ones wrote as they went
      function first(): Promise<unknown> { var go = function () { return slots().reduce(function (p: Promise<unknown>, x) { return p.then(function () { return settle(x); }); }, Promise.resolve()); }, L = locks(); if (!slots().length) return Promise.resolve(); return L ? L.request(SLOT + "put", go).then(null, function () {}) : go(); }
      return { settle: first, room: function () { hold(); return spare(); },
        heads: function () { return first().then(every).then(null, function () { return []; }); },
        // What was kept of a thing that is another one since, put away under a name of its own, so nothing typed later is written over it
        aside: function (id: string): Promise<unknown> { var rid = AT[id] || id; delete AT[id]; return first().then(function () { return apart(rid); }).then(null, function () {}); },
        // The head and at most one part, and those past it go. `keep`: how many parts stand before it, -1 after all that are there. `going`: the page goes away. `was`: whose parts it took over.
        // False where another window's stands there: the next one goes beside it, whole
        put: function (id: string, head: Raw, keep: number, acts: Raw[], going?: unknown, was?: Raw): Promise<boolean> {
          hold(); head = Object.assign({}, head, { by: WIN }); atOnce(id, going ? { id: id, at: AT[id], head: head, keep: keep, acts: acts || [], was: was, mine: MINE } : null); if (keep < 0) return Promise.resolve(true);
          return write(AT[id] || id, head, keep, acts, was).then(function (on) { if (!on) AT[id] = nextTo(id, WIN); return on; });
        },
        head: function (id: string, base?: Raw): Promise<Raw> { return find(id, base).then(function (x) { return x && x.head; }, function () { return null; }); },
        get: function (id: string, base?: Raw): Promise<{ head: Raw; parts: Raw[] } | null> {
          var parts: Raw[] = [], x: Head | null; hold(); return find(id, base).then(function (y) { x = y; return x && tx("readonly", function (s) {
            var c = s.openCursor(all("unsaved:" + x!.id)); c.onsuccess = function () { var r = c.result; if (!r) return; if (String(r.key).slice(-TAIL.length) === TAIL) parts.push(r.value); r["continue"](); }; return null;
          }); }).then(function () { return x ? { head: x.head, parts: parts } : null; }, function () { return null; });
        },
        // Let go: what this window keeps, or with `all1` everything of that thing. Never what another window keeps there
        drop: function (id: string, all1?: unknown): Promise<unknown> { var rid = AT[id] || id, by = AT[id] ? BY[id] : WIN; delete AT[id]; atOnce(id); return tx("readwrite", function (s) {
            var k = "unsaved:" + rid, q = s.get(k + TAIL), away = function (x: string) { s["delete"](all(x)); s["delete"](x + TAIL); }; if (all1) { s["delete"](ask.between("unsaved:" + id + "~", "unsaved:" + id + "~\uffff")); away("unsaved:" + id); return null; }
            q.onsuccess = function () { if (q.result && (q.result.by === WIN || q.result.by === by)) away(k); }; return null;
          }).then(null, function () {}); }
      };
    })(),
    // Everything kept for this copy of the page by its kind, each once and whole, for a backup; and all of it put back in the place of what stands
    everything: function (): Promise<Loose> {
      return db().then(function (d) {
        return new Promise<Loose>(function (ok, no) {
          var out: Loose = {}, tail = TAIL, t = d.transaction(STORE, "readonly"), q = t.objectStore(STORE).openCursor();
          var parts: Record<string, Raw[]> = {};
          q.onsuccess = function () { var c = q.result; if (!c) return; var k = String(c.key); if (k.slice(-tail.length) === tail) { k = k.slice(0, -tail.length); var m = PART_KEY.exec(k); if (m) (parts[m[1]!] = parts[m[1]!] || [])[+m[2]!] = c.value; else if (!/^(unsaved|was):/.test(k)) out[k] = c.value; } c.continue(); };
          t.oncomplete = function () { Object.keys(out).forEach(function (k) { if (piecesOf(k, out[k])) out[k] = ask.sources().whole(out[k], parts[k] || []); }); ok(out); }; t.onerror = t.onabort = function () { no(t.error); };
        });
      });
    },
    restore: function (all: Loose): Promise<unknown> {
      return tx("readwrite", function (st) {
        var q = st.getAllKeys();
        q.onsuccess = function () {
          (q.result || []).forEach(function (k: Raw) { if (mineKey(splitKey(k))) st["delete"](k); });
          Object.keys(all).forEach(function (k) { var c = cutFor(k, all[k]); st.put(c.head, keyOf(k)); c.parts.forEach(function (p, i) { st.put(p, k + "#" + i + TAIL); ask.did("partPut"); }); });
        };
        return null;
      });
    },
    // What the rule of the earlier versions keeps with
    versions: VT,
    // `sure`: it fails where the record could not be read, instead of the nothing that says none is kept
    kept: function (kind?: Kind, sure?: unknown): Promise<Raw> {
      var parts: Raw[] = [];
      return tx("readonly", function (s) {
        var q = s.get(keyOf(kind));
        q.onsuccess = function () { for (var n = piecesOf(kind, q.result), i = 0; i < n; i++) (function (i: number) { var g = s.get(kind + "#" + i + TAIL); g.onsuccess = function () { parts[i] = g.result; ask.did("partGet"); }; })(i); };
        return q;
      }).then(function (v) { if (!v) return null; if (!piecesOf(kind, v)) return whenHeld(v); var w = ask.sources().whole(v, parts); heldAs(kind, ask.sources().bulk ? ask.sources().bulk(w) : [], markOf(v)); return whenHeld(w); }).then(function (v) { delete LOST[kind]; return v; }, function (e) { LOST[kind] = e && e.none ? "none" : 1; if (sure) throw e || new Error(NOTREAD); return null; });
    },
    NOTREAD: NOTREAD, unread: function (kind?: Kind): boolean { return !!unreadOf(kind); },
    // The mark of the writing a list of rows was read from or written by
    mark: function (rows?: Raw): string { var h = HELD && rows && typeof rows === "object" ? HELD.get(rows) : null; return h ? h.v : ""; },
    // A record's head alone: a source's rows stay where they are until its page is opened
    head: function (kind?: Kind): Promise<Raw> {
      return tx("readonly", function (s) { ask.did("headGet"); return s.get(keyOf(kind)); }).then(function (v) { return v == null ? null : whenHeld(v); }, function () { return null; });
    },
    // Whether another window kept this kind since the record in hand was read or written
    behind: function (kind: Kind, data: Raw): Promise<boolean> { return tx("readonly", function (s) { ask.did("headGet"); return s.get(keyOf(kind)); }).then(function (h) { return isBehind(kind, h, data); }, function () { return false; }); },
    BEHIND: BEHIND,
    // A source kept before it had a summary, or a count of its checks: these beside its head, and nothing else
    tile: function (kind: Kind, t: Raw, hl?: Raw): Promise<Raw> {
      if (!PARTED.test(kind || "") || !(t || hl)) return Promise.resolve(null);
      return tx("readwrite", function (s) { var q = s.get(keyOf(kind)); q.onsuccess = function () { var h = q.result, ch = false; if (h && typeof h === "object" && h.data) { if (t && !(ask.sources() && ask.sources().briefOf(h.tile))) { h.tile = t; ch = true; } if (hl && !h.health) { h.health = hl; ch = true; } if (ch) s.put(h, keyOf(kind)); } }; return null; }).then(null, function () { return null; });
    },
    // The rules its formulas are worked out by now, in its head and nothing else
    marked: function (kind: Kind, mark: Raw, data?: Raw): Promise<Raw> {
      return tx("readwrite", function (s) { var q = s.get(keyOf(kind)); q.onsuccess = function () { var h = q.result; if (h && h.data && h.data.source && !isBehind(kind, h, data)) { h.data = Object.assign({}, h.data, { source: Object.assign({}, h.data.source, { ruled: mark }) }); s.put(h, keyOf(kind)); } }; return null; }).then(null, function () { return null; });
    },
    // `o.made` what the save did, so what stood before it joins the earlier versions; `o.on` the data the record was made from: where another window wrote since, nothing is written and it fails with `BEHIND`;
    // `o.join` what is to stand in the place of what stands, asked in the very transaction that writes, so no other window comes between
    keep: function (record: Raw, kind?: Kind, o?: Raw): Promise<Raw> {
      if (piecesOf(kind, record)) return Promise.reject(new Error("A data source's rows are not read yet: nothing was kept."));
      var no = unreadOf(kind); if (no) return Promise.reject(no);
      var held: [Raw[], string] | null = null; o = o || {};
      if (o.join) return tx("readwrite", function (s) { var q = s.get(keyOf(kind)); q.onsuccess = function () { record = o.join(q.result || null); if (record) s.put(record, keyOf(kind)); else s["delete"](keyOf(kind)); }; return null; }).then(function () { moved(); tellAll(kind); return record; });
      var go = function (): Promise<Raw> { return tx("readwrite", function (s) {
        var put = function () { putParted(s, kind, record, function (of: Raw[], v: string) { held = [of, v]; }, o); }; o.wait = o.late = false; if (!o.on) { put(); return null; }
        var q = s.get(keyOf(kind)); q.onsuccess = function () { if (isBehind(kind, q.result, o.on)) o.late = true; else put(); }; return null;
      }).then(function (v) { if (o.late) throw new Error(BEHIND); if (!o.wait) { whenHeld(record); if (PARTED.test(kind || "")) WROTE[kind] = String((record && record.when) || ""); } if (o.wait) return versed().then(function () { if (!ask.versions()) throw new Error("kept"); return go(); }); if (held) heldAs(kind, held[0], held[1]); moved(); return v; }); };
      return o.made ? versed().then(go) : go();
    },
    // Taken away: its parts and its earlier versions with it
    forget: function (kind?: Kind): Promise<Raw> {
      var no = unreadOf(kind); if (no) return Promise.reject(no);
      return tx("readwrite", function (s) {
        if (PARTED.test(kind || "")) { dropParts(s, kind, 0); var w = "was:" + kind, qw = s.getAllKeys(ask.between(w, w + "\uffff")); qw.onsuccess = function () { (qw.result || []).forEach(function (k: Raw) { var x = splitKey(k); if (mineKey(x) && x!.kind.split(/[~#]/)[0] === w) s["delete"](k); }); }; }
        if (IN_ART) { var q = s.getAllKeys(), own = keyOf(kind).slice(0, -TAIL.length); q.onsuccess = function () { (q.result || []).forEach(function (k: Raw) { var x = splitKey(k), m = x && PART_KEY.exec(x.kind); if (x && (m ? m[1] : x.kind) === own) s["delete"](k); }); }; }
        return s["delete"](keyOf(kind));
      }).then(function (v) { moved(); return v; });
    }
  };
}
