// A diagram grown from a shape (plan step SH5; templates/canvas/grow.js, PORTAL.canvas.grow): node tools/check-grow.mjs (run by
// tests/test_grow.py). The rule is pure: which sides of a shape are free, the site a line leaves from on a side, and where the next
// shape stands, half the shape's width (or height) away, or in the next free place further along that side when that place is taken
// ("Next free place": nothing placed moves).
import { load } from "./check-canvas.mjs";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const C = load(), G = C.grow, J = JSON.stringify;
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "canvas", "grow.js"), "utf8").replace(/^\s*\/\/.*$/gm, "");
check(typeof G === "function" && !/\b(document|window\.|localStorage|querySelector|addEventListener|Date|Math\.random|fetch)\b/.test(SRC), "the rule is the canvas's and pure: no page, no store, no clock, no chance");

// 1. a way out's side, and the site of a form on each side
check(G({ op: "side", out: [1, 0] }) === "r" && G({ op: "side", out: [0, -1] }) === "t" && G({ op: "side", out: [-0.9, 0.3] }) === "l" && G({ op: "side", out: [0.2, 1] }) === "b" && G({ op: "side", out: [0, 0] }) === null, "a way out leaves by the side its larger part points to");
const rect = { k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 1 }, rs = C.sites(rect);
check(["t", "l", "b", "r"].map((s) => G({ op: "site", sites: rs, side: s })).every((i) => i >= 0) && G({ op: "site", sites: rs, side: "r" }) !== G({ op: "site", sites: rs, side: "l" }), "a rectangle has a site on each side", J(rs));
const st = C.sites({ k: "shape", p: "star5", x: 0, y: 0, w: 1, h: 1 }), ss = G({ op: "sides", sites: st, joins: [] });
check(ss.length === 4 && ss.every((x) => x.free) && ss.filter((x) => x.site >= 0).length >= 3, "every side of a shape nothing is joined to is free, each with its own site where the form has one", J(ss));
const sr = G({ op: "site", sites: rs, side: "r" }), sj = G({ op: "sides", sites: rs, joins: [{ s: sr }, { d: 2 }] });
check(J(sj.map((x) => x.free)) === J([true, true, false, false]), "a side where a line is joined (at a site, or at the middle of a side) is not free", J(sj));
check(J(G({ op: "sides", sites: [], joins: [] }).map((x) => x.site)) === J([-1, -1, -1, -1]), "a box with no sites of its own: every side free, a line joins its middle");

// 2. the place: half the width away to the right, half the height away below
const B = { x: 1, y: 1, w: 2, h: 1 }, PG = { w: 13.33, h: 7.5 };
check(J(G({ op: "place", box: B, side: "r", others: [B], page: PG })) === J({ x: 4, y: 1, k: 1, j: 0 }), "to the right: half the shape's width away (2 wide: 1 inch of gap)", J(G({ op: "place", box: B, side: "r", others: [B], page: PG })));
check(J(G({ op: "place", box: B, side: "b", others: [B], page: PG })) === J({ x: 1, y: 2.5, k: 1, j: 0 }), "below: half the shape's height away");
check(G({ op: "place", box: { x: 5, y: 3, w: 1, h: 1 }, side: "l", others: [], page: PG }).x === 3.5 && G({ op: "place", box: { x: 5, y: 3, w: 1, h: 1 }, side: "t", others: [], page: PG }).y === 1.5, "to the left and above the same way");
// 3. the next free place: taken by another, the place further along; nothing handed in is moved
const O = [B, { x: 4, y: 0.2, w: 2, h: 0.3 }, { x: 4, y: 1.8, w: 2, h: 0.5 }], O0 = J(O), p3 = G({ op: "place", box: B, side: "r", others: O, page: PG });
check(J(p3) === J({ x: 7, y: 1, k: 2, j: 0 }) && J(O) === O0, "the place taken (things above and below its middle, the line's way clear): the next free place further along that side (k 2); the boxes handed in are untouched", J(p3));
const p5 = G({ op: "place", box: B, side: "r", others: [B, { x: 4, y: 1, w: 1, h: 1 }], page: PG });
check(J(p5) === J({ x: 4, y: 2.5, k: 1, j: 1 }), "the place taken by a shape in the way: not the place beyond it (its line would cross that shape) but the place beside, where the connector bends round", J(p5));
const p4 = G({ op: "place", box: B, side: "r", others: [B, { x: 3.5, y: 0, w: 10, h: 2.2 }], page: PG });
check(p4 && p4.j !== 0 && p4.x >= 4 && (p4.y >= 2.2 || p4.y + 1 <= 0), "the whole line out taken to the page's edge: a place beside that line, further along", J(p4));
check(G({ op: "place", box: { x: 11.5, y: 1, w: 1.5, h: 1 }, side: "r", others: [], page: PG }) === null && G({ op: "place", box: { x: 11.5, y: 1, w: 1.5, h: 1 }, side: "l", others: [], page: PG }).x === 9.25, "off the page counts as taken: a shape at the page's right edge has no place to its right, one to its left");
check(G({ op: "place", box: { x: 0, y: 0, w: 13.33, h: 7.5 }, side: "r", others: [], page: PG }) === null, "no room on the page: no place (nothing is placed)");
check(J(G({ op: "place", box: B, side: "r", others: O, page: PG })) === J(p3), "the same boxes always give the same place");
check(G({ op: "place", box: B, side: "x", page: PG }) === null && G({ op: "place", side: "r", page: PG }) === null && G({ op: "nothing" }) === null, "what is not a side, a box or an op gives nothing");
console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
