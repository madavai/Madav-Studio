// What two tabs of the browser made of the same thing, joined (step HF6, point F418; decisions 6066 to 6069):
// node tools/check-join.mjs
// packages/ground-keeping/src/join.ts (PORTAL.join, made by the one line of templates/join.js) is pure: no page, no store, no clock. Read here alone it must take what one side alone changed from that side, join what
// both changed part by part (records key by key, lists of records by their ids, lists of names), never lose a thing either side made, keep a thing one
// side changed and the other took away, and come to the same answer on both sides wherever nothing had to give way. Each answer below was worked out by hand.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0, n = 0; const check = (ok, name, said) => { n++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const J = JSON.stringify, SRC = ["keeping-app-alone.js", "join.js"].map((f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8")).join("\n"), CODE = (SRC + "\n" + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-keeping", "src", "join.ts"), "utf8")).replace(/^\s*\/\/.*$/gm, "");
const W = {}; new Function("window", "globalThis", SRC)(W, W); const X = W.PORTAL.join, is = (got, want, name) => check(J(got) === J(want), name, J(got));

// 1. values only
check(!/\b(document|localStorage|indexedDB|querySelector|addEventListener|Date\.now|Math\.random|setTimeout)\b/.test(CODE), "the rule names no page, no store, no clock and no chance");
check(X && typeof X.three === "function" && typeof X.order === "function" && typeof X.pictures === "function", "PORTAL.join: three, order, pictures");

// 2. one side alone changed: that side's, whatever it is
is(X.three(1, 1, 2), 2, "only theirs changed: theirs");
is(X.three(1, 3, 1), 3, "only mine changed: mine");
is(X.three({ a: 1 }, { a: 1 }, undefined), undefined, "theirs took it away, mine left it alone: gone");
is(X.three(undefined, { a: 1 }, undefined), { a: 1 }, "mine made it: it stands");
is(X.three(undefined, undefined, [1, 2]), [1, 2], "theirs made it: it stands");
{ const said = { both: 0 }; is(X.three("a", "b", "c", said), "b", "words changed on both sides: mine"); check(said.both === 1, "and it is counted as one that gave way"); }
{ const said = { both: 0 }; is(X.three({ x: 1 }, undefined, { x: 2 }, said), { x: 2 }, "mine took it away, theirs changed it: it stays, as changed"); is(X.three({ x: 1 }, { x: 3 }, undefined, said), { x: 3 }, "theirs took it away, mine changed it: it stays, as changed"); check(said.both === 2, "both counted"); }

// 3. records, key by key
{ const said = { both: 0 };
  is(X.three({ x: 1, y: 1, f: { c: "red", w: 1 } }, { x: 2, y: 1, f: { c: "red", w: 1 } }, { x: 1, y: 1, f: { c: "blue", w: 1 }, t: "new" }, said), { x: 2, y: 1, f: { c: "blue", w: 1 }, t: "new" }, "a thing moved here and coloured there: moved and coloured, and what theirs added stands");
  check(said.both === 0, "nothing gave way");
  is(X.three({ x: 1, t: "old" }, { x: 1 }, { x: 5, t: "old" }, said), { x: 5 }, "a key taken away here and another changed there: both");
  is(X.three({ rows: [[1, 2]] }, { rows: [[1, 3]] }, { rows: [[9, 2]] }, said), { rows: [[1, 3]] }, "a list with no ids changed on both sides cannot be joined: mine"); check(said.both === 1, "and is counted"); }

// 4. names in order
is(X.order(["a", "b", "c"], ["a", "b", "c", "m"], ["a", "t", "b", "c"]), ["a", "t", "b", "c", "m"], "one added on each side: both stand, each after the one it follows");
is(X.order(["a", "b", "c"], ["a", "b", "c"], ["c", "a", "b"]), ["c", "a", "b"], "theirs put them in another order, mine moved nothing: theirs' order");
is(X.order(["a", "b", "c"], ["b", "a", "c", "m"], ["a", "b", "c", "t"]), ["b", "a", "c", "t", "m"], "mine moved them: mine's order, theirs' new one after the one it follows");
is(X.order(["a", "b", "c"], ["a", "c"], ["a", "b", "c", "t"]), ["a", "c", "t"], "one taken away here: gone");
is(X.order(["a", "b", "c"], ["a", "b", "c"], ["a", "c"]), ["a", "c"], "one taken away there: gone");
is(X.order(["a", "b"], ["a", "b"], ["a"], (x, here) => x === "b" && here), ["a", "b"], "taken away there, changed here: it stays");
is(X.order(["a", "b"], ["a"], ["a", "b"], (x, here) => x === "b" && !here), ["a", "b"], "taken away here, changed there: it stays");
is(X.order([], ["m"], ["t"]), ["t", "m"], "from nothing, one made on each side: both");
is(X.three(["s1", "s2"], ["s1", "s2", "s3"], ["s1", "s2", "s4"]), ["s1", "s2", "s4", "s3"], "the slides of a presentation, a new one in each tab: 2 become 4");

// 5. lists of records, by their ids: a slide's things, the list of slides, the presentations
{ const base = [{ id: "a", x: 1 }, { id: "b", x: 1 }], mine = [{ id: "a", x: 1 }, { id: "b", x: 1 }, { id: "rect", x: 3 }], theirs = [{ id: "a", x: 1 }, { id: "b", x: 1 }, { id: "oval", x: 7 }], said = { both: 0 };
  is(X.three(base, mine, theirs, said).map((q) => q.id), ["a", "b", "rect", "oval"], "a rectangle drawn here and an oval drawn there: both stand");
  is(X.three(base, theirs, mine, said).map((q) => q.id), ["a", "b", "rect", "oval"], "and on the other side: the same things in the same order");
  is(X.three(base, [{ id: "a", x: 2 }, { id: "b", x: 1 }], [{ id: "a", x: 1 }, { id: "b", x: 9 }], said), [{ id: "a", x: 2 }, { id: "b", x: 9 }], "one thing moved here, another there: each as moved");
  is(X.three(base, [{ id: "a", x: 1 }], [{ id: "a", x: 1 }, { id: "b", x: 9 }], said), [{ id: "a", x: 1 }, { id: "b", x: 9 }], "a thing removed here and changed there stays, as changed");
  is(X.three(base, [{ id: "a", x: 1 }, { id: "b", x: 4 }], [{ id: "a", x: 1 }], said), [{ id: "a", x: 1 }, { id: "b", x: 4 }], "a thing removed there and changed here stays, as changed");
  is(X.three(base, [{ id: "a", x: 1 }], [{ id: "b", x: 1 }], said), [], "one removed here, the other there, neither changed: both gone");
  check(said.both === 0, "none of these had to give way");
  const decks = [{ id: "d", title: "Pack", slides: ["s1", "s2"], secs: [{ id: "e1", name: "Start", at: "s1" }] }];
  const d1 = [{ id: "d", title: "Pack", slides: ["s1", "s2", "s3"], secs: [{ id: "e1", name: "Start", at: "s1" }] }], d2 = [{ id: "d", title: "Board pack", slides: ["s1", "s4", "s2"], secs: [{ id: "e1", name: "Start", at: "s1" }, { id: "e2", name: "End", at: "s2" }] }];
  is(X.three(decks, d1, d2, said), [{ id: "d", title: "Board pack", slides: ["s1", "s4", "s2", "s3"], secs: [{ id: "e1", name: "Start", at: "s1" }, { id: "e2", name: "End", at: "s2" }] }], "a presentation: a slide made in each tab, renamed and a section added in one: all of it");
  is(X.three(decks, d2, d1, said)[0].slides, ["s1", "s4", "s2", "s3"], "and the other tab holds the same four slides in the same order");
  is(X.three(decks, decks, []), [], "the presentation deleted there, untouched here: gone");
  is(X.three(decks, d1, []), d1, "deleted there, a slide made in it here: it stays"); }
// a record's keys written in another order are the same record: one the other tab took away is gone, never kept as changed
{ const said = { both: 0 }, kept = [{ id: "a", title: "One", hide: 1, theme: "std" }, { id: "b", title: "Two", of: { a: 1, b: 2 } }], held = [{ id: "a", title: "One", theme: "std", hide: 1 }, { of: { b: 2, a: 1 }, id: "b", title: "Two" }];
  is(X.three(kept, held, [], said), [], "two records held with their keys in another order, both taken away there: gone");
  is(X.three(kept, held, [{ id: "a", title: "First", hide: 1, theme: "std" }, kept[1]], said).map((r) => r.title), ["First", "Two"], "and one renamed there takes its new name"); check(said.both === 0, "nothing gave way");
  check(X.same({ a: 1, b: [1, { c: 2, d: 3 }] }, { b: [1, { d: 3, c: 2 }], a: 1 }) && X.same({ a: 1, b: undefined }, { a: 1 }) && !X.same({ a: 1, b: 2 }, { a: 2, b: 1 }) && !X.same([1, 2], [2, 1]) && !X.same({ a: "12" }, { a: 1234 }) && !X.same(undefined, null), "same: by value, whatever the order of a record's keys; a list's order counts"); }

// 6. the two sides agree wherever nothing gave way
{ const cases = [[{ a: 1, l: ["x"] }, { a: 2, l: ["x", "m"] }, { a: 1, b: 3, l: ["t", "x"] }], [[{ id: "p", v: 1 }], [{ id: "p", v: 1 }, { id: "q", v: 2 }], [{ id: "p", v: 5 }]], [{ o: { a: 1, b: 1 } }, { o: { a: 2, b: 1 } }, { o: { a: 1, b: 2 } }]];
  const set = (v) => J(v, (k, x) => (x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort()) : x));
  check(cases.every(([b, m, t]) => { const s1 = { both: 0 }, s2 = { both: 0 }, x = X.three(b, m, t, s1), y = X.three(b, t, m, s2); return !s1.both && !s2.both && set(x) === set(y); }), "three cases joined from either side: the same value"); }

// 7. pictures of a document: a thing by its text, the rest, and the list made whole
{ const pic = (objs, rest) => ({ p: Object.fromEntries(objs.map((q) => ["slide/" + q.id, J(q)])), r: J(Object.assign({ v: 2, wear: "std" }, rest, { slide: Object.assign({}, (rest || {}).slide, { objs: objs.map((q) => q.id) }) })) });
  const A = { id: "a", k: "text", x: 1, t: "one" }, base = pic([A]), mine = pic([A, { id: "rect", k: "shape", x: 3 }]), theirs = pic([A, { id: "oval", k: "shape", x: 7 }]);
  const g = X.pictures(base, mine, theirs);
  is(JSON.parse(g.pic.r).slide.objs, ["a", "rect", "oval"], "a rectangle here, an oval there: the picture holds both, in one order"); check(g.both === 0 && g.pic.p["slide/oval"] === theirs.p["slide/oval"] && g.pic.p["slide/rect"] === mine.p["slide/rect"] && g.pic.p["slide/a"] === mine.p["slide/a"], "each thing as its side made it, the untouched one the very text mine has");
  const older = pic([{ id: "a", k: "text", x: 0, t: "one" }]), back = X.pictures(base, older, theirs);      // a step of Undo taken before: the other tab's work is laid under it
  is([JSON.parse(back.pic.r).slide.objs, JSON.parse(back.pic.p["slide/a"]).x], [["a", "oval"], 0], "an older picture of this tab with the other tab's oval laid under it: its own thing as it was then, and the oval");
  const moved = X.pictures(base, pic([{ id: "a", k: "text", x: 5, t: "one" }]), pic([{ id: "a", k: "text", x: 1, t: "two" }]));
  is([JSON.parse(moved.pic.p["slide/a"]), moved.both], [{ id: "a", k: "text", x: 5, t: "two" }, 0], "one thing moved here and typed in there: moved, with the new words");
  const gone = X.pictures(base, pic([]), pic([{ id: "a", k: "text", x: 1, t: "two" }]));
  is([JSON.parse(gone.pic.r).slide.objs, gone.both], [["a"], 1], "removed here and typed in there: it stays with the new words, counted");
  const gr = X.pictures(pic([A], { slide: { ground: { c: "#fff" } } }), pic([A], { slide: { ground: { c: "#000" } } }), pic([A, { id: "oval", k: "shape" }], { slide: { ground: { c: "#fff" } } }));
  is([JSON.parse(gr.pic.r).slide.ground, JSON.parse(gr.pic.r).slide.objs], [{ c: "#000" }, ["a", "oval"]], "the ground changed here, an oval drawn there: both");
  const whole = X.pictures({ p: {}, r: "!{}" }, { p: {}, r: "!{\"a\":1}" }, { p: {}, r: "!{\"a\":2}" });
  check(whole.pic.r === "!{\"a\":1}" && whole.both === 1, "a document kept whole cannot be joined: mine, counted"); }

// the files of a cover or a theme, by their places (step HF13)
{ const f = (n) => ({ name: n, src: "data:" + n }), names = (r) => (r.rec.spics || []).map((x) => (x ? x.name : "-")).join("");
  const add = X.files({ spics: [f("T")] }, { spics: [f("T"), f("A")] }, { spics: [f("T"), f("B")] }); is([names(add), add.moved, add.full], ["TBA", { spics: { 1: 2 } }, {}], "a picture added in each tab in one place: theirs keeps it, mine stands in the next, and it is said where");
  is(names(X.files({ spics: [f("T")] }, { spics: [f("A")] }, { spics: [f("B")] })), "BA", "one picture replaced in both: both files stand"); is(names(X.files({ spics: [f("T"), f("Q")] }, { spics: [f("T"), null] }, { spics: [f("T"), f("Q"), f("B")] })), "T-B", "taken off here, another added there: both");
  const twice = X.files({ spics: [f("T")] }, { spics: [f("T"), f("A"), f("C")] }, { spics: [f("T"), f("B"), f("A")] }); is([names(twice), twice.moved.spics[1]], ["TBAC", 2], "mine kept before and moved then: it is found where it stands, never twice");
  const seven = [1, 2, 3, 4, 5, 6, 7].map((i) => f(String(i))), full = X.files({ spics: seven }, { spics: seven.concat(f("A")) }, { spics: seven.concat(f("B")) }); is([names(full), full.full], ["1234567B", { spics: [7] }], "no place left: said, never put over the other's");
  is([X.files({ gpic: f("G") }, { gpic: f("G"), logo: f("L") }, { gpic: f("H"), when: "x" }).rec].map((r) => [r.gpic.name, r.logo.name, r.when]), [["H", "L", null]], "a file of its own name: each side's change; the stamp is no file");
  check(X.sameFile({ name: "a", raw: new Uint8Array([1, 2]), data: { x: 1 } }, { name: "a", raw: new Uint8Array([1, 2]), data: { x: 2 } }) && !X.sameFile({ name: "a", raw: new Uint8Array([1, 2]) }, { name: "a", raw: new Uint8Array([1, 3]) }), "a presentation file is known by its bytes"); }
// what is put away is known by its key: two documents deleted in two tabs in one moment are both on the shelf
{ const D = (key, n) => ({ key, when: "x", doc: { n } }), b = { v: 1, archived: [], deleted: [D("deck-a", 1)] }; is(X.three(b, { v: 1, archived: [], deleted: [D("page-m", 2), D("deck-a", 1)] }, { v: 1, archived: [D("deck-z", 9)], deleted: [D("deck-t", 3), D("deck-a", 1)] }).deleted.map((x) => x.key).sort(), ["deck-a", "deck-t", "page-m"], "two documents put away, one in each tab: both are there");
  const c = X.change([D("a", 1), D("b", 2)], [D("a", 1), D("c", 3)]); is(X.three(c[0], c[1], [D("a", 1), D("b", 2), D("t", 4)]).map((x) => x.key + x.doc.n).sort(), ["a1", "c3", "t4"], "and the change alone, told to another tab, does the same"); }
// one value is never joined within
{ const one = (at) => /^\/v\/[^/]+\/f$/.test(at); is(X.three({ v: [{ id: "a", f: null }] }, { v: [{ id: "a", f: { Shop: ["S"] }, n: 1 }] }, { v: [{ id: "a", f: { Shop: ["N"] }, m: 2 }] }, { one }), { v: [{ id: "a", f: { Shop: ["S"] }, n: 1, m: 2 }] }, "a view's filter set in both tabs: the later whole, never both members; the rest joined"); }

// 8. a value every tab holds and writes whole (`tabs`): two and three tabs that write at once, over a stand-in browser that tells every writing late and out of step (each tab's writings in
// their order, one order for all, what stood before each). Many rounds by a fixed seed: what was made is counted against what is kept, in every tab and in the store
{ const rnd = (s) => () => { s = Math.imul(s ^ (s >>> 15), 1 | s); s ^= s + Math.imul(s ^ (s >>> 7), 61 | s); return ((s ^ (s >>> 14)) >>> 0) / 4294967296; }, copy = (v) => JSON.parse(J(v));
  const round = (seed, many, acts, how) => {
    const r = rnd(seed), store = { list: J([{ id: "a", v: 0, names: ["n"] }, { id: "b", v: 0, names: [] }]) }, all = [], made = [], named = [], gone = {}, changed = {}; let id = 0, left = acts, turns = 0;
    const open = () => { const t = { out: [], in: [], v: JSON.parse(store.list) }, first = !all.length; t.T = X.tabs({ me: "t" + all.length + Math.floor(r() * 1e6), mark: (n) => n + "-by", get: (k) => (k in store ? store[k] : null),
      set: (k, x) => { if (how === "full" && first && k !== "list" && Array.isArray(JSON.parse(x)[2])) throw new Error("full"); t.out.push([k, x]); } }); t.T.open("list", store.list, { now: () => t.v, clean: (v) => (Array.isArray(v) ? v : []), take: (v) => { t.v = copy(v); } }); all.push(t); };
    for (let i = 0; i < many; i++) open();
    const act = (t) => { const z = r(), q = t.v[Math.floor(r() * t.v.length)];
      if (z < 0.45 || !q) { const n = { id: "x" + id++, v: 0, names: [] }; t.v.splice(Math.floor(r() * (t.v.length + 1)), 0, n); made.push(n.id); } else if (z < 0.6) { gone[q.id] = 1; t.v.splice(t.v.indexOf(q), 1); } else if (z < 0.75) { q.v = ++id; changed[q.id] = 1; }
      else if (z < 0.9) { q.names.push("m" + id); named.push([q.id, "m" + id++]); changed[q.id] = 1; } else { t.v.splice(t.v.indexOf(q), 1); t.v.splice(Math.floor(r() * (t.v.length + 1)), 0, q); } t.T.keep("list"); };
    while (turns++ < 9000) { const can = []; all.forEach((t) => { if (t.out.length) can.push(() => { const [k, x] = t.out.shift(), was = k in store ? store[k] : null; if (was === x) return; store[k] = x; all.forEach((o) => { if (o !== t) o.in.push([k, x, was]); }); }); if (t.in.length) can.push(() => t.T.hear(...t.in.shift())); if (left > 0 && r() < 0.35) can.push(() => { left--; act(t); if (how === "opened" && left === acts >> 1) open(); }); });
      if (can.length) can[Math.floor(r() * can.length)](); else if (left <= 0) break; }
    const end = JSON.parse(store.list), has = (i) => end.filter((q) => q.id === i)[0];
    return turns >= 9000 ? "never still" : all.some((t) => !X.same(t.v, end)) ? "a tab holds another list than the store" : made.some((i) => !gone[i] && !has(i)) ? "one made is lost" : named.some(([i, m]) => !gone[i] && !has(i).names.includes(m)) ? "a name in one is lost" : Object.keys(gone).some((i) => !changed[i] && has(i)) ? "one deleted is back" : new Set(end.map((q) => q.id)).size !== end.length ? "one stands twice" : ""; };
  const rounds = (many, acts, how, n) => { const l = []; for (let s = 1; s <= n; s++) { const w = round(s * 7919 + many, many, acts, how); if (w) l.push(s + ": " + w); } check(!l.length, n + " rounds of " + many + " tabs, " + acts + " changes at once" + (how === "opened" ? ", another tab opened meanwhile" : how === "full" ? ", one without room to say what it changed" : "") + ": every tab and the store hold the same list, nothing made is lost, nothing deleted is back", l.length + " wrong, " + l.slice(0, 3).join(" ; ")); };
  rounds(2, 2, "", 400); rounds(2, 6, "", 400); rounds(3, 6, "", 200); rounds(2, 20, "", 80); rounds(2, 6, "opened", 200); rounds(3, 6, "opened", 100); rounds(2, 6, "full", 200);
  // a whole written by another way (Restore): a change of its own, later than all it replaces, for every tab, also where its text stood before; with writings on their way too, all come to one list
  const back = (seed, busy) => { const r = rnd(seed), store = { list: J([{ id: "a", v: 0 }, { id: "b", v: 0 }, { id: "c", v: 0 }]) }, all = [], keep = [store.list]; for (let i = 0; i < 3; i++) { const t = { out: [], in: [], v: JSON.parse(store.list) }; t.T = X.tabs({ me: "t" + i + Math.floor(r() * 1e6), mark: (n) => n + "-by", get: (k) => (k in store ? store[k] : null), set: (k, x) => t.out.push([k, x]) }); t.T.open("list", store.list, { now: () => t.v, clean: (v) => (Array.isArray(v) ? v : []), take: (v) => { t.v = copy(v); } }); all.push(t); }
    const step = () => { const can = []; all.forEach((t) => { if (t.out.length) can.push(() => { const [k, x] = t.out.shift(), was = k in store ? store[k] : null; if (was === x) return; if (x === null) delete store[k]; else store[k] = x; all.forEach((o) => { if (o !== t) o.in.push([k, x, was]); }); }); if (t.in.length) can.push(() => t.T.hear(...t.in.shift())); }); if (!can.length) return false; can[Math.floor(r() * can.length)](); return true; };
    const still = () => { let n = 0; while (step()) if (n++ > 6000) return false; return true; }, change = () => { const t = all[Math.floor(r() * 3)]; if (r() < 0.5 && t.v.length > 1) t.v.splice(Math.floor(r() * t.v.length), 1); else t.v.push({ id: "n" + Math.floor(r() * 1e9), v: 1 }); t.T.keep("list"); };
    for (let i = 0; i < 5; i++) { change(); if (!still()) return "never still"; keep.push(store.list); } if (busy) { change(); change(); for (let i = 0; i < 4; i++) step(); }
    const text = keep[Math.floor(r() * 5)], t = all[Math.floor(r() * 3)], by = r() < 0.5; if (by) { t.T.gone("list"); t.out.push(["list", null]); } t.T.over("list", text); t.out.push(["list", text]); if (by) t.T.settle(); if (!still()) return "never still";      // removed first and written anew, as Restore does, or written over
    return all.some((o) => o !== t && !X.same(o.v, JSON.parse(store.list))) ? "a tab holds another list than the store" : !busy && !X.same(JSON.parse(store.list), JSON.parse(text)) ? "what was given back is not what stands" : ""; };
  for (const busy of [false, true]) { const l = []; for (let s = 1; s <= 200; s++) { const w = back(s * 104729, busy); if (w) l.push(s + ": " + w); } check(!l.length, "200 rounds of three tabs, an earlier list given back in one of them by another way" + (busy ? " while others write" : "") + ": " + (busy ? "every tab and the store hold the same list" : "it stands in every tab and in the store, whatever was changed before it"), l.length + " wrong, " + l.slice(0, 3).join(" ; ")); }
  // a value written by the store's own way (`way`; step HF13): nobody says anything of its own, the seam tells each writing (`over`) and nothing is read before the first. Two and three tabs, each reading what
  // stands and writing it whole; one of them may be the app as it was before, which hears nothing and says nothing
  const whole = (seed, many, acts, holds, old) => { const r = rnd(seed), store = { m: J({ a: { v: 0 }, b: { v: 0 } }) }, all = [], made = {}, gone = {}; let id = 0, left = acts, turns = 0;
    for (let i = 0; i < many; i++) { const t = { out: [], in: [], see: Object.assign({}, store), old: old && !i }; t.set = (k, x) => { t.see[k] = x; t.out.push([k, x]); }; t.T = t.old ? { hear: () => null, over() {} } : X.tabs({ me: "t" + i + Math.floor(r() * 1e6), mark: (n) => n + "-by", get: (k) => (k in t.see ? t.see[k] : null), set: (k, x) => t.set(k, x) }); t.v = JSON.parse(store.m); if (!t.old) t.T.way("m", holds ? { now: () => t.v, clean: (v) => v || {}, take: (v) => { t.v = v; } } : {}); all.push(t); }
    const act = (t) => { const v = holds || t.old ? t.v : JSON.parse(t.see.m), ks = Object.keys(v), z = r(); if (z < 0.6 || !ks.length) { const k = "x" + id++; v[k] = { v: 1 }; made[k] = t.old ? 2 : 1; } else if (z < 0.75 && !old) { const k = ks[Math.floor(r() * ks.length)]; gone[k] = 1; delete v[k]; } else v[ks[Math.floor(r() * ks.length)]] = { v: ++id }; const x = J(v), y = t.T.over("m", x); t.set("m", y === undefined ? x : y); };
    while (turns++ < 9000) { const can = []; all.forEach((t) => { if (t.out.length) can.push(() => { const [k, x] = t.out.shift(), was = k in store ? store[k] : null; if (was === x) return; store[k] = x; all.forEach((o) => { if (o !== t) o.in.push([k, x, was]); }); }); if (t.in.length) can.push(() => { const e = t.in.shift(); if (!t.out.some((o) => o[0] === e[0])) t.see[e[0]] = e[1]; t.T.hear(...e); }); if (left > 0 && r() < 0.35) can.push(() => { left--; act(t); }); }); if (can.length) can[Math.floor(r() * can.length)](); else if (left <= 0) break; }
    const end = JSON.parse(store.m); return turns >= 9000 ? "never still" : !old && holds && all.some((t) => !X.same(t.v, end)) ? "a tab holds another than the store" : Object.keys(made).some((k) => !gone[k] && !(k in end)) ? "one made is lost" : ""; };
  for (const [many, acts, holds, old] of [[2, 2, 0], [2, 8, 0], [3, 8, 0], [2, 8, 1], [3, 8, 1], [2, 8, 0, 1], [3, 8, 1, 1]]) { const l = []; for (let s = 1; s <= 200; s++) { const w = whole(s * 7919 + many * 31 + acts, many, acts, holds, old); if (w) l.push(s + ": " + w); } check(!l.length, "200 rounds of " + many + " tabs that write one table whole, " + acts + " changes, " + (holds ? "each holding it" : "each reading it as it writes") + (old ? ", one of them the app as it was before" : "") + ": nothing made is lost", l.length + " wrong, " + l.slice(0, 3).join(" ; ")); }
  // what is written by who says nothing of it (Restore, the app of an earlier version) is taken as what it changed; a refused writing is said and tried again
  const st = {}, mk = (me, no) => { const t = { v: [{ id: "a", v: 1 }] }; t.T = X.tabs({ me, mark: (n) => n + "-by", get: () => null, set: (k, x) => { if (t.no) throw new Error("full"); st[k] = x; } }); t.T.open("l", J(t.v), { now: () => t.v, clean: (v) => v || [], take: (v) => { t.v = copy(v); } }); return t; }, one = mk("one");
  one.v.push({ id: "b", v: 1 }); one.T.keep("l"); one.T.hear("l", J([{ id: "a", v: 2 }]), J([{ id: "a", v: 1 }])); is(one.v, [{ id: "a", v: 2 }, { id: "b", v: 1 }], "a list written over this tab's by who knows nothing of it: its change taken, this tab's own thing stands");
  { const two = mk("two"); two.v.push({ id: "b", v: 1 }); two.T.keep("l"); two.T.hear("l", null, st.l); two.T.hear("l", J([{ id: "b", v: 1 }]), null); is(two.v, [{ id: "b", v: 1 }], "a list removed and written anew without one thing (Restore in another tab): that thing goes"); }
  one.no = 1; one.v.push({ id: "c", v: 1 }); check(one.T.keep("l") === false && one.T.text("l") === null, "a writing the store refuses is said"); one.no = 0; check(one.T.keep("l") === true && /"c"/.test(st.l) && one.T.text("l") === st.l, "and tried again with the next"); }

// 9. what a tab says of a change (`wire`) holds what is new and no more, and whoever hears it has the very change again (`whole`); a full store never refuses the work for it (HF13's review)
{ const rnd = (s) => () => { s = Math.imul(s ^ (s >>> 15), 1 | s); s ^= s + Math.imul(s ^ (s >>> 7), 61 | s); return ((s ^ (s >>> 14)) >>> 0) / 4294967296; }, long = (i) => ("photo " + i + " ").repeat(300), copy = (v) => JSON.parse(J(v)), one = (at) => /\/f$/.test(at); const off = [];
  for (let q = 1; q <= 3000; q++) { const r = rnd(q * 104729), val = (d) => { const z = r(); return z < .25 ? Math.floor(r() * 5) : z < .4 ? "w" + Math.floor(r() * 5) : z < .5 ? long(Math.floor(r() * 4)) : z < .6 ? null : d > 2 ? "" : z < .75 ? Array.from({ length: Math.floor(r() * 4) }, (_, i) => ({ id: "i" + i, v: val(d + 1), w: val(d + 1) })) : z < .85 ? ["a", "b", "c"].slice(0, Math.floor(r() * 4)) : { f: val(d + 1), g: val(d + 1), h: val(d + 1) }; };
    const b = r() < .5 ? { p: val(0), q: val(0), s: val(0) } : Array.from({ length: 5 }, (_, i) => ({ id: "t" + i, a: val(1), f: val(1), o: { c: val(2), d: long(i) } })), n = copy(b);
    const touch = (v, d) => { if (Array.isArray(v)) { const z = r(); if (z < .2 && v.length) v.splice(Math.floor(r() * v.length), 1); else if (z < .4) v.push(v.length && typeof v[0] === "string" ? "new" + d : { id: "n" + d + Math.floor(r() * 9), v: long(9) }); else if (v.length && v[0] && typeof v[0] === "object") touch(v[Math.floor(r() * v.length)], d + 1); } else if (v && typeof v === "object") { const k = Object.keys(v).filter((x) => x !== "id"), w = k[Math.floor(r() * k.length)]; if (w === undefined) return; const z = r(); if (z < .15) delete v[w]; else if (z < .3) v["x" + d] = val(1); else if (z < .6 || !v[w] || typeof v[w] !== "object") v[w] = val(1); else touch(v[w], d + 1); } };
    for (let i = 0; i < 3; i++) touch(n, i); const d = X.change(b, n), w = copy(X.wire(copy(d), one)), back = X.whole(w, [copy(b)]); if (!back || !X.same(back[0], d[0]) || !X.same(back[1], d[1])) { off.push(q); continue; }
    if (!X.same(X.three(back[0], back[1], copy(b)), X.three(d[0], d[1], copy(b)))) off.push("three " + q); }
  check(!off.length, "3000 changes by chance, said and heard: the very change again", J(off.slice(0, 5)));
  const tile = (i, t) => ({ id: "t" + i, title: t || "T" + i, ob: { src: long(i) + long(i) } }), page = (l) => ({ p: { views: [{ id: "v", items: l }] } }), size = (b, n) => J(X.wire(X.change(b, n), () => false)).length, five = [0, 1, 2, 3, 4].map((i) => tile(i));
  const sizes = [size(page(five), page(five.map((t, i) => (i === 2 ? tile(2, "Other") : t)))), size(page(five), page(five.slice(1))), size(page(five), page(five.concat(tile(5))))]; check(sizes[0] < 400 && sizes[1] < 400 && sizes[2] < J(tile(5)).length + 400 && J(page(five)).length > 20000, "a tile renamed, one taken away, one added: what is said is what is new, never the page", J(sizes));
  check(X.whole(copy(X.wire(X.change(page(five), page(five.map((t, i) => (i ? t : tile(0, "Other"))))), () => false)), [page(five.slice(1))]) === null, "what cannot be completed is never put in in part: the whole says it");
  const w3 = copy(X.wire(X.change(page(five), page(five.map((t, i) => (i ? t : tile(0, "Other"))))), () => false)), less = page(five.slice(0, 4)), b3 = X.whole(w3, [less]); is(X.three(b3[0], b3[1], less).p.views[0].items.map((t) => t.title), ["Other", "T1", "T2", "T3"], "a tile taken away here, another renamed there: it stays away, the new name stands");
  is(X.three(b3[0], b3[1], {}).p.views[0].items.map((t) => [t.title, (t.ob || {}).src === long(+t.id.slice(1)) + long(+t.id.slice(1))]), [["Other", true], ["T1", true], ["T2", true], ["T3", true]], "the page deleted here, a tile of it renamed there: the page stays, every tile of it whole");
  // two first changes of a thing as it was made, each in its own tab before it hears of the other: in every order the browser may tell them
  { const off2 = [], made = page([0, 1, 2].map((i) => tile(i))).p; for (let q = 1; q <= 400; q++) { const r = rnd(q * 7907), st = {}, all = []; for (let i = 0; i < 2; i++) { const t = { out: [], in: [], see: {} }; t.T = X.tabs({ me: "t" + i + q, mark: (n) => n + "-by", get: (k) => (k in t.see ? t.see[k] : null), set: (k, x) => { t.see[k] = x; t.out.push([k, x]); } }); t.T.way("l", {}); all.push(t); }
      let left = [0, 1]; const go = (t, i) => { const v = { p: copy(made) }; v.p.views[0].items[i].title = "Mine " + i; if (!("l" in t.see)) t.T.from("l", { p: copy(made) }); else { const o = JSON.parse(t.see.l); o.p.views[0].items[i].title = "Mine " + i; v.p = o.p; } const x = J(v), w = t.T.over("l", x); t.see.l = w === undefined ? x : w; t.out.push(["l", t.see.l]); };
      for (let turns = 0; turns < 400; turns++) { const can = []; all.forEach((t, i) => { if (t.out.length) can.push(() => { const [k, x] = t.out.shift(), was = k in st ? st[k] : null; if (was === x) return; st[k] = x; all.forEach((o) => { if (o !== t) o.in.push([k, x, was]); }); }); if (t.in.length) can.push(() => { const e = t.in.shift(); t.see[e[0]] = e[1]; t.T.hear(...e); }); if (left.includes(i)) can.push(() => { left = left.filter((x) => x !== i); go(t, i); }); }); if (!can.length) break; can[Math.floor(r() * can.length)](); }
      const names = (v) => (v && v.p ? v.p.views[0].items.map((x) => x.title).join() : "none"), got = [names(JSON.parse(st.l || "null")), ...all.map((t) => names(t.T.value("l")))]; if (got.some((x) => x !== "Mine 0,Mine 1,T2")) off2.push([q, got]); }
    check(!off2.length, "400 times two first changes, told in any order: both stand", J(off2.slice(0, 4))); }
  // the same where the one first change is taken back, so that the thing stands as it was made and its record goes, while the other tab changes it: what was taken back stays away, the other's stands
  { const off3 = [], made = page([0, 1, 2].map((i) => tile(i))).p; for (let q = 1; q <= 600; q++) { const r = rnd(q * 6151), st = {}, all = []; for (let i = 0; i < 2; i++) { const t = { out: [], in: [], see: {} }; t.T = X.tabs({ me: "t" + (q % 2 ? i : 1 - i) + q, mark: (n) => n + "-by", get: (k) => (k in t.see ? t.see[k] : null), set: (k, x) => { t.see[k] = x; t.out.push([k, x]); } }); t.T.way("l", {}); all.push(t); }
      // a part as a dashboard is: it changes what the rule holds; a record like the thing as made is no record
      const put = (t, i, title) => { const held = t.T.hand("l") || {}, v = Object.assign({}, held), p = copy(held.p || made); if (!held.p) t.T.from("l", { p: copy(made) }); p.views[0].items[i].title = title; if (X.same(p, made)) { t.T.from("l", { p: copy(made) }); delete v.p; } else v.p = p; const x = J(v), w = t.T.over("l", x); t.see.l = w === undefined ? x : w; t.out.push(["l", t.see.l]); };
      const acts = [[() => put(all[0], 0, "Mine 0"), () => put(all[0], 0, "T0")], [() => put(all[1], 1, "Mine 1")]];
      for (let turns = 0; turns < 600; turns++) { const can = []; all.forEach((t, i) => { if (t.out.length) can.push(() => { const [k, x] = t.out.shift(), was = k in st ? st[k] : null; if (was === x) return; st[k] = x; all.forEach((o) => { if (o !== t) o.in.push([k, x, was]); }); }); if (t.in.length) can.push(() => { const e = t.in.shift(); t.see[e[0]] = e[1]; t.T.hear(...e); }); if (acts[i].length) can.push(() => acts[i].shift()()); }); if (!can.length) break; can[Math.floor(r() * can.length)](); }
      const names = (v) => (v && v.p ? v.p.views[0].items.map((x) => x.title).join() : "none"), got = [names(JSON.parse(st.l || "null")), ...all.map((t) => names(t.T.value("l")))]; if (got.some((x) => x !== "T0,Mine 1,T2")) off3.push([q, got]); }
    check(!off3.length, "600 times a first change taken back while the other tab changes the thing: it stays away, the other's stands", off3.length + " " + J(off3.slice(0, 4))); }
  const st = {}, most = 9000, set = (k, x) => { const all = Object.keys(st).reduce((m, i) => m + (i === k ? 0 : st[i].length), 0) + x.length; if (all > most) throw new Error("full"); st[k] = x; }, T = X.tabs({ me: "a", get: (k) => (k in st ? st[k] : null), mark: (k) => k + "-by", set }); T.way("l", {});
  const put = (v) => { const t = J(v), w = T.over("l", t); try { set("l", w === undefined ? t : w); } catch (e) { if (T.room()) { set("l", w === undefined ? t : w); return "again"; } throw e; } return "at once"; };
  // a writing refused for good was none: what comes after it is kept, and the other tab, which heard of it, hears that it is taken back
  { const st2 = {}, ev = [], big = 6000, set2 = (k, x) => { if (Object.keys(st2).reduce((m, i) => m + (i === k ? 0 : st2[i].length), 0) + x.length > big) throw new Error("full"); ev.push([k, x, k in st2 ? st2[k] : null]); st2[k] = x; }, mk2 = (me) => { const T = X.tabs({ me, get: (k) => (k in st2 ? st2[k] : null), mark: (k) => k + "-by", set: set2 }); T.way("l", {}); return T; }, A = mk2("a"), B = mk2("b");
    const put2 = (v) => { const x = J(v), w = A.over("l", x), t = w === undefined ? x : w; try { set2("l", t); } catch (e) { if (A.room()) try { set2("l", t); return true; } catch (z) {} A.refused("l"); return false; } return true; }, hear2 = () => { while (ev.length) B.hear(...ev.shift()); }, val = (T) => copy(T.hand("l"));
    put2({ a: "one" }); hear2(); const no = put2(Object.assign(val(A), { photo: "p".repeat(7000) })); hear2(); const held = [Object.keys(val(A)), Object.keys(val(B))], yes = put2(Object.assign(val(A), { b: "two" })); hear2();
    check(X.same([no, held, yes, JSON.parse(st2.l), val(A), val(B)], [false, [["a"], ["a"]], true, { a: "one", b: "two" }, { a: "one", b: "two" }, { a: "one", b: "two" }]), "a writing refused for good holds up nothing: the next is kept, in both tabs"); }
  let said = ""; try { put({ a: "x".repeat(1000) }); said = put({ a: "x".repeat(1000), b: "y".repeat(3600) }) + ", " + put({ a: "x".repeat(1000), b: "y".repeat(3600), c: "z".repeat(3000) }); } catch (e) { said = "refused"; } check(/again$/.test(said) && J(JSON.parse(st["l-by"])[2]) === "1" && JSON.parse(st.l).c.length === 3000, "no room for both: what is said of the change goes, the work is kept", J([said, st.l && st.l.length, st["l-by"] && st["l-by"].length])); }

console.log(bad ? bad + " of " + n + " FAILED" : "All " + n + " rules of joining two tabs' work hold");
process.exit(bad ? 1 : 0);
