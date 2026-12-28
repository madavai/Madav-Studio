// A tile's place on a dashboard as values (plan step U4): node tools/check-places.mjs
// The rules of templates/views/lib/widgets/places.js (PORTAL.places) are pure: no page, no screen. Read here as the one part they are,
// beside the canvas's one rule of lining up (PORTAL.canvas.snap, read from templates/canvas/guides.js as its own block), they must turn a
// place into a box in pixels and back (a round trip, with "Snap to columns" on and off), keep tiles from lying on each other, nudge,
// and say and change rows or canvas.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "widgets", "places.js"), "utf8");
const P = {}; new Function("PORTAL", SRC)(P);
const L = P.places, J = JSON.stringify;
check(!/\b(document|window|localStorage|querySelector|addEventListener|getComputedStyle)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the part names no page, no screen and no store: values only");
// the canvas's snap, read from its own part (between its comment and the line that hands it out)
const GU = fs.readFileSync(path.join(ROOT, "templates", "canvas", "guides.js"), "utf8");
const sb = GU.slice(GU.indexOf("  var SNAP_AX ="), GU.indexOf("  G.PORTAL.canvas.snap = snap;"));
const snap = new Function("isObj", sb + "\nreturn snap;")((o) => !!o && typeof o === "object" && !Array.isArray(o));

// a place kept, made safe
check(J(L.clean([1, 1, 6, 4])) === J([1, 1, 6, 4]) && J(L.clean([2.3, 1.1, 4.2, 2])) === J([2.25, 1, 4.25, 2]), "a place is kept to quarters", J(L.clean([2.3, 1.1, 4.2, 2])));
check(L.clean([0, 1, 6, 4]) === null && L.clean([8, 1, 6, 4]) === null && L.clean([1, 1, 1.5, 4]) === null && L.clean([1, 1, 6, 0.5]) === null && L.clean("x") === null && L.clean([1, 1, 6]) === null, "outside the twelve columns, narrower than two, lower than a row, or not a place: none");
check(L.fine([{ at: [1, 1, 6, 4] }, { at: [7, 1, 6, 4] }]) === 1 && L.fine([{ at: [1, 1, 6, 4] }, { at: [7.25, 1, 5.75, 4] }]) === 4 && L.fine([]) === 1, "a dashboard is drawn four times finer only when one place is not whole");
check(J(L.span([3, 2, 4, 5], 1)) === J({ col: "3 / span 4", row: "2 / span 5" }) && J(L.span([3, 2, 4, 5], 4)) === J({ col: "9 / span 16", row: "5 / span 20" }) && J(L.span([1.25, 1, 2.5, 1], 4)) === J({ col: "2 / span 10", row: "1 / span 4" }), "a place's lines on the grid, whole and four times finer");

// a grid measured: 1200 px wide, gaps 16, rows of 56 (one row grown to 120)
const W = 1200, gap = 16, rg = 16, pitch = (W + gap) / 12;
const st1 = []; let acc = 0; for (let i = 0; i < 60; i++) { st1.push(acc); acc += (i === 2 ? 120 : 56) + rg; }
const G1 = { pitch, gap, rg, st: st1, f: 1, rowh: 56 };
const b = L.box([2, 1, 6, 2], G1);
check(Math.abs(b.x - pitch) < 1e-9 && Math.abs(b.w - (6 * pitch - gap)) < 1e-9 && b.y === 0 && b.h === 56 * 2 + rg, "a place as a box: its column times the pitch, its width less one gap, its rows down to the next less one gap", J(b));
check(L.box([1, 3, 4, 1], G1).h === 120, "a row grown by what it holds is as high as it grew");
let trips = 0, fails = [];
for (const a of [[1, 1, 6, 4], [7, 1, 6, 4], [3, 3, 2, 1], [11, 40, 2, 3], [1, 2, 12, 6]]) { const back = L.at(L.box(a, G1), G1, { step: 1 }); if (J(back) === J(a)) trips++; else fails.push(J(a) + "->" + J(back)); }
check(trips === 5, "Snap to columns on: a place to a box and back is the same place", fails.join(" "));
const st4 = []; acc = 0; for (let i = 0; i < 240; i++) { st4.push(acc); acc += (56 + rg) / 4 - rg + rg; }
const G4 = { pitch, gap, rg, st: st4, f: 4, rowh: 56 };
trips = 0; fails = [];
for (const a of [[1.25, 1, 6, 4], [7, 1.75, 5.5, 4.25], [3.5, 3.25, 2.25, 1], [1, 1, 12, 1]]) { const back = L.at(L.box(a, G4), G4, { step: 0.25 }); if (J(back) === J(a)) trips++; else fails.push(J(a) + "->" + J(back)); }
check(trips === 4, "Snap to columns off: a place kept to quarters goes to a box and back the same", fails.join(" "));
check(Math.abs(L.box([1, 1, 6, 4], G4).h - L.box([1, 1, 6, 4], { pitch, gap, rg, st: st4.filter((_, i) => i % 4 === 0), f: 1, rowh: 56 }).h) < 1e-9, "a whole place stands as high on the finer grid as on the whole one");
const nb = L.box([2, 2, 4, 2], G1);
check(J(L.at({ x: nb.x + 30, y: nb.y + 20, w: nb.w, h: nb.h }, G1, { step: 1, keep: [4, 2] })) === J([2, 2, 4, 2]) && J(L.at({ x: nb.x + 70, y: nb.y, w: nb.w, h: nb.h }, G1, { step: 1, keep: [4, 2] })) === J([3, 2, 4, 2]), "on: a box moved less than half a column stays, more lands on the next column");
check(J(L.at({ x: nb.x + 30, y: nb.y, w: nb.w, h: nb.h }, G1, { step: 0.25, keep: [4, 2] })) === J([2.25, 2, 4, 2]), "off: the same box moved lands on the quarter");
check(J(L.at({ x: nb.x, y: nb.y, w: nb.w + 3 * pitch, h: nb.h }, G1, { step: 1, edges: "e" })) === J([2, 2, 7, 2]) && J(L.at({ x: nb.x - 400, y: nb.y, w: nb.w + 400, h: nb.h }, G1, { step: 1, edges: "w" })) === J([1, 2, 5, 2]), "sized by a side: the side that does not move stays; never past the first column");
check(J(L.at({ x: nb.x + 3.6 * pitch, y: nb.y, w: 0, h: nb.h }, G1, { step: 1, edges: "w" })) === J([4, 2, 2, 2]), "sized to nothing: two columns, from the side that stays");
check(J(L.at({ x: 2000, y: -50, w: nb.w, h: nb.h }, G1, { step: 1, keep: [4, 2] })) === J([9, 1, 4, 2]), "a box past the edge lands inside the twelve columns and the first row");

// tiles never lie on each other: what a moved tile lands on moves down
const list = [{ id: "a", at: [1, 1, 6, 4] }, { id: "b", at: [7, 1, 6, 4] }, { id: "c", at: [1, 5, 12, 2] }];
const s1 = L.settle(list, "b", [4, 1, 6, 4]), by = (l, id) => l.filter((x) => x.id === id)[0].at;
check(J(by(s1, "b")) === J([4, 1, 6, 4]) && J(by(s1, "a")) === J([1, 5, 6, 4]) && J(by(s1, "c")) === J([1, 9, 12, 2]), "moved over a tile: that tile moves down, and what it then lands on too", J(s1));
check(J(list[0].at) === J([1, 1, 6, 4]), "the list given is left as it was");
const s2 = L.settle(list, "b", [4, 1, 6, 4], true);
check(J(by(s2, "a")) === J([1, 1, 6, 4]) && s2.filter((x) => x.id === "b")[0].over === 1, "laid over: it pushes nothing");
const s3 = L.settle([{ id: "a", at: [1, 1, 6, 4] }, { id: "b", at: [6.75, 1, 6, 4] }], "a", [1, 1, 6, 4]);
check(J(by(s3, "b")) === J([6.75, 5, 6, 4]), "a quarter's overlap is an overlap");
const noHit = (l) => l.every((x, i) => l.every((y, j) => i >= j || x.over || y.over || !(x.at[0] < y.at[0] + y.at[2] && y.at[0] < x.at[0] + x.at[2] && x.at[1] < y.at[1] + y.at[3] && y.at[1] < x.at[1] + x.at[3])));
check(noHit(s1) && noHit(s3), "after a move no two tiles lie on each other");

// arrows, rows or canvas
check(J(L.nudge([2, 3, 4, 2], "r", 1)) === J([3, 3, 4, 2]) && J(L.nudge([2, 3, 4, 2], "u", 0.25)) === J([2, 2.75, 4, 2]) && J(L.nudge([9, 1, 4, 2], "r", 1)) === J([9, 1, 4, 2]) && J(L.nudge([1, 1, 4, 2], "u", 1)) === J([1, 1, 4, 2]), "an arrow: a step that way, never out of the columns or above the first row");
check(L.way([{ id: "a" }, { id: "b" }]) === "rows" && L.way([{ id: "a" }, { id: "b", at: [1, 1, 6, 4] }]) === "canvas", "rows or canvas: a canvas once one tile has a place");
const rows = L.toRows([{ id: "a", at: [7, 1, 6, 4] }, { id: "b", at: [1, 1, 6, 4], over: 1 }, { id: "c", at: [1, 5, 6, 2] }]);
check(rows.map((x) => x.id).join() === "b,a,c" && rows.every((x) => !x.at && !x.over) && L.way(rows) === "rows", "back to rows: in the order they stood, every place let go", J(rows));
const cv = L.toCanvas([{ id: "a", size: "w6" }, { id: "b" }], { a: [1, 1, 6, 4], b: [7, 1, 6, 4] });
check(J(cv) === J([{ id: "a", size: "w6", at: [1, 1, 6, 4] }, { id: "b", at: [7, 1, 6, 4] }]) && L.way(cv) === "canvas", "to a canvas: each tile where it stood on the screen");

// the canvas's one rule on these boxes: guides, equal gaps, same size
const A = [L.box([1, 1, 4, 2], G1), L.box([9, 1, 4, 2], G1)];
const mv = snap({ op: "move", box: { x: L.box([5, 1, 4, 2], G1).x + 3, y: 2, w: A[0].w, h: A[0].h }, others: A, frames: [{ x: 0, y: 0, w: W, h: 800 }], reach: 6 });
check(Math.abs(mv.x - L.box([5, 1, 4, 2], G1).x) < 1e-6 && mv.y === 0, "the canvas's rule pulls a tile in reach onto the line and into the even gap", J([mv.x, mv.y, mv.by]));
check(mv.guides.some((g) => g.axis === "y" && g.at === 0) && mv.gaps.length === 2, "it says the line the tops share and the two equal gaps");
const sz = snap({ op: "size", edges: "e", box: { x: 0, y: 300, w: A[0].w + 4, h: 100 }, others: A, reach: 6 });
check(Math.abs(sz.w - A[0].w) < 1e-9 && sz.sizes.some((s) => s.axis === "w" && s.of.length === 2), "sized near another tile's width: it takes that width and says which tiles share it", J(sz.sizes));
check(J(L.at({ x: sz.x, y: 300, w: sz.w, h: 100 }, G1, { step: 1, edges: "e" }).slice(2, 3)) === J([4]), "and lands on that many columns");

// where one press of the insert bar lands (plan step U15f, observation 136): the first free place, row by row, column by column
check(J(L.free([], [6, 4])) === J([1, 1, 6, 4]), "one press on an empty tab: the top left, at the kind's own size");
check(J(L.free([{ at: [1, 1, 6, 4] }], [6, 4])) === J([7, 1, 6, 4]), "beside the first tile where the row has room");
check(J(L.free([{ at: [1, 1, 6, 4] }, { at: [7, 1, 6, 2] }], [6, 4])) === J([7, 3, 6, 4]), "under a shorter tile where it fits there first");
check(J(L.free([{ at: [1, 1, 12, 3] }, { at: [3, 4, 8, 2] }], [4, 2])) === J([1, 6, 4, 2]), "never over a tile: the first row with room", J(L.free([{ at: [1, 1, 12, 3] }, { at: [3, 4, 8, 2] }], [4, 2])));
check(J(L.free([{ at: "x" }, null, { at: [1, 1, 12, 2] }], [40, 0])) === J([1, 3, 12, 4]) && L.clean(L.free([], [4, 2])) !== null, "what it is given made safe: a place kept wrong is no tile, a size inside the twelve columns, none its default", J(L.free([{ at: "x" }, null, { at: [1, 1, 12, 2] }], [40, 0])));

// the tiles close up by themselves (step FX23, observation 490): the tile in hand keeps its place, the others fill the holes in reading order
const CL = (list, id, a) => Object.fromEntries(L.close(list.map(([i, at, o]) => Object.assign({ id: i, at }, o || {})), id, a).map((o) => [o.id, o.at]));
const three = [["a", [1, 1, 12, 5]], ["b", [1, 6, 6, 4]], ["c", [7, 6, 6, 4]], ["d", [1, 10, 12, 3]]];
check(J(CL(three, "a", [1, 1, 4, 5])) === J({ a: [1, 1, 4, 5], b: [5, 1, 6, 4], c: [5, 5, 6, 4], d: [1, 9, 12, 3] }), "a wide tile made a third: the next tile comes up beside it, those after it close in", J(CL(three, "a", [1, 1, 4, 5])));
check(J(CL(three, "a", [1, 10, 12, 5])) === J({ a: [1, 8, 12, 5], b: [1, 1, 6, 4], c: [7, 1, 6, 4], d: [1, 5, 12, 3] }), "a tile dragged below others, on the last one: they come up, no band is left over it or under it", J(CL(three, "a", [1, 10, 12, 5])));
const two = [["a", [1, 1, 12, 2]], ["b", [1, 3, 12, 8]]];
check(J(CL(two, "a", [1, 7, 12, 2])) === J({ a: [1, 9, 12, 2], b: [1, 1, 12, 8] }) && J(CL(two, "a", [1, 4, 12, 2])) === J({ a: [1, 1, 12, 2], b: [1, 3, 12, 8] }), "let go past the middle of a tile it stands under it, before the middle over it", J([CL(two, "a", [1, 7, 12, 2]), CL(two, "a", [1, 4, 12, 2])]));
check(J(CL(three.filter((x) => x[0] !== "b"), "")) === J({ a: [1, 1, 12, 5], c: [1, 6, 6, 4], d: [1, 10, 12, 3] }), "a tile deleted in the middle: the next takes its place");
check(J(CL([["a", [1, 1, 6, 4]], ["b", [1, 30, 6, 4]]], "")) === J({ a: [1, 1, 6, 4], b: [7, 1, 6, 4] }), "a band is not left, wherever it came from");
check(J(CL([["a", [1, 1, 4, 5]], ["h", [1, 6, 12, 1], { wide: 1 }], ["b", [1, 7, 4, 4]]], "a", [1, 1, 4, 5])) === J({ a: [1, 1, 4, 5], h: [1, 6, 12, 1], b: [1, 7, 4, 4] }), "a head as wide as the page keeps its place in the order: what stands under it stays under it");
check(J(CL([["a", [1, 1, 4, 5]], ["w", [1, 6, 12, 3]], ["b", [1, 9, 4, 4]]], "a", [1, 1, 4, 5])) === J({ a: [1, 1, 4, 5], w: [1, 6, 12, 3], b: [5, 1, 4, 4] }), "a chart as wide as the page is passed by a tile that fits the hole it does not");
check(J(CL([["a", [1, 1, 6, 4]], ["n", [2, 2, 3, 1], { over: 1 }], ["b", [1, 5, 6, 4]]], "b", [1, 1, 6, 4]).n) === J([8, 2, 3, 1]), "a tile laid over another goes with the one it lies on", J(CL([["a", [1, 1, 6, 4]], ["n", [2, 2, 3, 1], { over: 1 }], ["b", [1, 5, 6, 4]]], "b", [1, 1, 6, 4])));
check(J(CL([["n", [1, 1, 6, 4]], ["a", [7, 1, 6, 4]], ["b", [1, 5, 6, 4]]].map((x) => (x[0] === "n" ? [x[0], x[1], { over: 1 }] : x)), "n", [2, 6, 6, 4])) === J({ n: [7, 2, 6, 4], a: [1, 1, 6, 4], b: [7, 1, 6, 4] }), "a tile let go over another goes with it as its own room closes up");
check(J(CL([["a", [1, 1, 3, 4]], ["b", [4, 1, 3, 4]], ["c", [7, 1, 3, 4]], ["n", [4, 2, 6, 4]]], "n", [4, 2, 6, 4])) === J({ a: [1, 1, 3, 4], b: [10, 1, 3, 4], c: [1, 5, 3, 4], n: [4, 1, 6, 4] }), "a new tile let go over a row before its middle stands in that row, the row's others round it", J(CL([["a", [1, 1, 3, 4]], ["b", [4, 1, 3, 4]], ["c", [7, 1, 3, 4]], ["n", [4, 2, 6, 4]]], "n", [4, 2, 6, 4])));
{ // whatever is done, on made-up dashboards: the sizes stay, none on another, no band, no hole a following tile fits, the head's order kept
  let seed = 7, wrong = []; const rnd = (n) => (seed = (seed * 16807) % 2147483647) % n, hit = (p, q) => p[0] < q[0] + q[2] && q[0] < p[0] + p[2] && p[1] < q[1] + q[3] && q[1] < p[1] + p[3];
  for (let k = 0; k < 400; k++) {
    const n = 2 + rnd(12), S = [3, 4, 6, 8, 12]; let row = 1; const T = []; for (let i = 0; i < n; i++) { const w = S[rnd(5)], t = { id: "t" + i, at: [1 + rnd(13 - w), row, w, 1 + rnd(7)] }; if (w === 12 && rnd(2)) t.wide = 1; row += t.at[3] + rnd(3); T.push(t); }
    const me = T[rnd(n)], a = [1 + rnd(13 - me.at[2]), 1 + rnd(row), me.at[2], 1 + rnd(7)], R = L.close(T, me.id, a), by = Object.fromEntries(R.map((o) => [o.id, o.at])), all = R.map((o) => o.at), end = Math.max(...all.map((x) => x[1] + x[3]));
    if (T.some((t) => t !== me && (by[t.id][2] !== t.at[2] || by[t.id][3] !== t.at[3])) || by[me.id][0] !== a[0]) wrong.push("size " + k);
    if (all.some((p, i) => all.some((q, j) => i < j && hit(p, q)))) wrong.push("over " + k);
    for (let r = 1; r < end; r++) if (!all.some((p) => p[1] <= r && r < p[1] + p[3])) wrong.push("band " + k);
    const W = T.filter((t) => t.wide && t !== me).map((t) => by[t.id][1]), read = (o) => o[1] * 100 + o[0];
    for (const t of T) if (t !== me && !t.wide) { const p = by[t.id]; for (let r = 1; r < p[1]; r++) for (let c = 1; c + p[2] <= 13; c++) { const b = [c, r, p[2], p[3]]; if (!all.some((q) => q !== p && hit(b, q)) && !hit(b, p) && !T.some((x) => x.wide && by[x.id][1] >= r && by[x.id][1] < p[1])) wrong.push("hole " + k + " " + t.id + J([b, me.id, T.map((x) => [x.id, x.wide || 0].concat(by[x.id]).join())])); } }
    const heads = T.filter((t) => t.wide && t !== me); if (heads.some((t, i) => i && by[t.id][1] < by[heads[i - 1].id][1])) wrong.push("heads " + k);
  }
  check(!wrong.length, "400 made-up dashboards, one tile in each moved and made higher or lower: the others keep their sizes, none on another, no empty band, no hole a following tile fits, the heads in their order", wrong.slice(0, 6).join(" | ") + " of " + wrong.length);
}
check(J(L.fill([{ id: "a", w: 4 }, { id: "b", w: 12 }, { id: "c", w: 6 }, { id: "d", w: 2 }], "")) === J(["a", "c", "d", "b"]), "in rows: a tile that fits the room beside another comes up into it", J(L.fill([{ id: "a", w: 4 }, { id: "b", w: 12 }, { id: "c", w: 6 }, { id: "d", w: 2 }], "")));
check(J(L.fill([{ id: "a", w: 4 }, { id: "b", w: 12, wide: 1 }, { id: "c", w: 6 }], "")) === J(["a", "b", "c"]) && J(L.fill([{ id: "a", w: 6 }, { id: "b", w: 8 }, { id: "c", w: 6 }], "c")) === J(["a", "b", "c"]), "in rows: nothing passes a head, and the tile in hand is not pulled up past another");
check(J(L.close([], "x")) === "[]" && J(L.close([{ id: "a", at: "x" }, null], "a", [1, 1, 4, 4])) === "[]", "what is no tile is left out");

// a tile shown again stands where it stood (step WK-A; the owner on step FX23): what a hide keeps, and what the eye pressed again puts back
{
  const rows0 = [{ id: "a", w: 4 }, { id: "b", w: 4 }, { id: "c", w: 4 }, { id: "m", w: 12 }, { id: "d", w: 4 }, { id: "e", w: 8 }];
  const hid = (l, id) => l.map((x) => (x.id === id ? Object.assign({}, x, { hide: 1 }) : x)), by = (l) => Object.fromEntries(l.map((x) => [x.id, x]));
  // in rows: "a" hidden, the others close up by the one rule (`fill`): "d", a third wide, comes up into the freed place
  const vis = hid(rows0, "a").filter((x) => !x.hide), ord = L.fill(vis, ""), rows1 = (() => { let i = 0; const h = hid(rows0, "a"); return h.map((x) => (x.hide ? x : by(h)[ord[i++]])); })();
  const k = L.stood(rows0, rows1);
  check(J(ord) === J(["b", "c", "d", "m", "e"]) && /^[0-9a-f]{16}$/.test(k.n) && J(k.o) === J([0, 1, 2, 4, 3, 5]) && k.a === undefined, "a hide in rows keeps the order as it stood, as numbers, and one short word for how the tiles stand after it", J(k));
  check(J(L.back(k, rows1).map((x) => x.id)) === J(rows0.map((x) => x.id)), "the eye pressed again: the tiles in the order they stood before the hide", J(L.back(k, rows1)));
  check(L.back(k, rows1.slice().reverse()) === null && L.back(k, rows1.map((x) => (x.id === "e" ? Object.assign({}, x, { w: 6 }) : x))) === null && L.back(k, rows1.concat([{ id: "z", w: 4 }])) === null && L.back(k, rows1.filter((x) => x.id !== "m")) === null
    && L.back(k, hid(rows1, "b")) === null && L.back(k, rows0) === null && L.back(null, rows1) === null && L.back({ n: k.n, o: [0, 0, 1, 2, 3, 4] }, rows1) === null,
    "where a tile was moved, made wider, added, deleted, hidden or shown in between, nothing is put back: they close up as ever");
  // on a canvas of places: the places come back too, a tile laid over others with them
  const can0 = [{ id: "a", w: 6, at: [1, 1, 6, 4] }, { id: "b", w: 6, at: [7, 1, 6, 4] }, { id: "n", w: 3, at: [8, 2, 3, 1], over: 1 }, { id: "c", w: 12, at: [1, 5, 12, 3] }];
  const can1 = [{ id: "a", w: 6, at: [1, 1, 6, 4], hide: 1 }, { id: "b", w: 6, at: [1, 1, 6, 4] }, { id: "n", w: 3, at: [2, 2, 3, 1], over: 1 }, { id: "c", w: 12, at: [1, 5, 12, 3] }], kc = L.stood(can0, can1);
  check(J(L.back(kc, can1)) === J([{ id: "a", at: [1, 1, 6, 4] }, { id: "b", at: [7, 1, 6, 4] }, { id: "n", at: [8, 2, 3, 1], over: 1 }, { id: "c", at: [1, 5, 12, 3] }]) && L.back(kc, can1.map((x) => (x.id === "c" ? Object.assign({}, x, { at: [1, 6, 12, 3] }) : x))) === null,
    "on a canvas the places as they stood come back, a tile laid over others with them; a place changed in between and nothing is put back", J(L.back(kc, can1)));
  check(L.stand(rows0) !== L.stand(rows1) && L.stand(rows1) === L.stand(JSON.parse(J(rows1))) && L.stood(rows0, rows1.slice(1)) === null && L.stood([], []) === null, "how tiles stand is one word, the same for the same standing; two lists of other tiles keep nothing");
  // what a dashboard keeps of it, made safe against the tiles there are
  const items = rows1.map((x) => ({ id: x.id, hide: x.hide })), raw = { a: k, b: k, zz: k, m: "x", constructor: k };
  check(J(L.kept(raw, items)) === J({ a: { n: k.n, o: k.o } }) && L.kept({ a: { n: "nothing", o: k.o } }, items) === null && L.kept({ a: { n: k.n, o: [0, 1, 2] } }, items) === null && L.kept({ a: { n: k.n, o: [0, 1, 2, 3, 4, 9] } }, items) === null && L.kept([k], items) === null && L.kept(null, items) === null
    && J(L.kept({ a: Object.assign({ x: "<b>" }, kc) }, can1)) === J({ a: kc }), "kept only for a tile that is there and hidden, with a full order of its tab; what is no such value is left out, and nothing but the values is kept", J(L.kept(raw, items)));
  check(L.kept({ a: k }, items.concat([{ id: "t", tab: "Two" }])) !== null && L.kept({ a: k }, items.concat([{ id: "t" }])) === null, "a tile added to its tab since: what was kept no longer fits it and goes; one added to another tab changes nothing");
}

// several tiles in hand (step PC1b, the points B9, B10 and B14): each keeps the place it is given, the others make room; whole rows of widths
{
  const all = [{ id: "a", at: [1, 1, 6, 4] }, { id: "b", at: [7, 1, 6, 4] }, { id: "c", at: [1, 5, 6, 4] }, { id: "d", at: [7, 5, 6, 4] }], put = { a: [1, 5, 6, 4], b: [7, 5, 6, 4] }, at = (l) => Object.fromEntries(l.map((x) => [x.id, x.at]));
  const s = at(L.settle(all, ["a", "b"], put)), c = at(L.close(all, ["a", "b"], put));
  const lie = (m) => Object.keys(m).some((x) => Object.keys(m).some((y) => x < y && m[x][0] < m[y][0] + m[y][2] && m[y][0] < m[x][0] + m[x][2] && m[x][1] < m[y][1] + m[y][3] && m[y][1] < m[x][1] + m[x][3]));
  check(J([s.a, s.b]) === J([put.a, put.b]) && !lie(s), "two tiles put down together keep their places, and none lies on another", J(s));
  check(J([c.a, c.b]) === J([put.a, put.b]) && J([c.c, c.d]) === J([[1, 1, 6, 4], [7, 1, 6, 4]]) && !lie(c), "the others close up into the places the two left", J(c));
  check(J([1, 2, 3, 4, 5, 6].map((n) => L.shares(n))) === J([[[12]], [[6, 6]], [[4, 4, 4]], [[3, 3, 3, 3]], [[3, 3, 2, 2, 2]], [[2, 2, 2, 2, 2, 2]]]) && [7, 9, 13, 40].every((n) => { const r = L.shares(n); return r.flat().length === n && r.every((l) => l.reduce((x, y) => x + y, 0) === 12 && Math.min(...l) >= 2); }),
    "Fill the row: every row of widths comes to the page's twelve columns, none narrower than two, more than six on rows of their own", J(L.shares(7)));
  check(J(L.nudge([1, 1, 6, 4], "r", 3)) === J([4, 1, 6, 4]) && J(L.nudge([1, 1, 6, 4], "r", 1)) === J([2, 1, 6, 4]) && J(L.nudge([1, 1, 6, 4], "r", 0.25)) === J([1.25, 1, 6, 4]), "an arrow moves one column, a quarter where nothing snaps, three with Shift", J(L.nudge([1, 1, 6, 4], "r", 3)));
}
console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
