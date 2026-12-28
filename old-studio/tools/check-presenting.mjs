// The show's two pure rules (templates/presenting.js; step SW1): where its two keys at the top stand clear of the slide's words
// (`PORTAL.clearSpot`), and whose a finger drawn across is (`PORTAL.swipe`), against a stand-in page. Run by tests/test_presenting.py.
//   node tools/check-presenting.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), g = { document: { documentElement: null } }; g.window = g; g.getComputedStyle = (n) => n.css || { touchAction: "auto", overflowX: "visible" };
vm.createContext(g); vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", "presenting.js"), "utf8"), g); const P = g.PORTAL, J = JSON.stringify;
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !extra ? "" : "  (" + extra + ")")); };

// 1. where the keys stand
const SZ = [[32, 8], [24, 4]], home = { x: 72, y: 61 }, room = { w: 1440, h: 900 }, W = (x, y, w, h) => ({ x, y, w, h }), spot = (o) => P.clearSpot(Object.assign({ home, n: 2, sizes: SZ, room, foot: 72 }, o));
const hits = (r, L) => L.some((q) => r.x < q.x + q.w && r.x + r.w > q.x && r.y < q.y + q.h && r.y + r.h > q.y);
{
  const a = spot({ words: [] }); check(a.x === 72 && a.y === 61 && !a.col && !a.on && a.w === 72 && a.h === 32, "with nothing under them they stand where they always stood, above the title and in line with it", J(a));
  const s = [W(72, 78, 85, 22), W(72, 110, 370, 50)], b = spot({ words: s }); check(!hits(b, s) && !b.on && b.size === 0 && b.x === 72 && Math.hypot(b.x - 72, b.y - 61) < 60, "a word there: the nearest free place, in line with the title still, as large as before", J(b));
  const top = [W(100, 0, 1340, 160)], c = spot({ words: top, home: { x: 104, y: 20 } }); check(c.col && !hits(c, top) && c.x + c.w <= 96, "the top full of words: in a column in the slide's margin", J(c));
  const tight = [W(0, 0, 1440, 40), W(0, 68, 1440, 832)], d = spot({ words: tight }); check(!hits(d, tight) === (d.size === 1) || d.on, "a band too low for them: small, or said to stand on words", J(d));
  const all = Array.from({ length: 30 }, (x, i) => W(0, i * 30, 1440, 22)), e = spot({ words: all }); check(e.on && e.size === 1 && e.w === 52 && e.h === 24, "no place at all: the smallest, and it says that it stands on words", J(e));
  const pic = [W(0, 0, 1440, 900)], f = spot({ words: s, things: pic }); check(!hits(f, s) && !f.on, "a picture behind everything: free of the words is enough", J(f));
  const h = spot({ words: s, things: [W(60, 0, 400, 74)] }); check(!hits(h, s) && !hits(h, [W(60, 0, 400, 74)]), "and clear of a picture too where there is such a place", J(h));
  check(spot({ words: s, was: b }) === b && spot({ words: [W(b.x, b.y, 10, 10)], was: b }) !== b && spot({ words: all, was: e }) !== e, "while its place is free it stays there; a word that comes there moves it", "");
  check(spot({ words: s, was: b, room: { w: 60, h: 900 } }) !== b, "a window made smaller asks anew");
  const t0 = Date.now(); for (let i = 0; i < 20; i++) spot({ words: all.concat(Array.from({ length: 300 }, (x, k) => W(k * 4, 500 + k, 30, 10))) }); check((Date.now() - t0) / 20 < 40, "330 words are asked in a few milliseconds", (Date.now() - t0) / 20 + " ms");
}
// 2. a finger across
{
  const node = () => { const F = {}; return { F, addEventListener: (k, f) => { F[k] = f; }, removeEventListener: (k) => { delete F[k]; } }; };
  const el = (o) => Object.assign({ nodeType: 1, matches: (q) => !!(o && o.is && q.split(",").includes(o.is)), clientWidth: 100, scrollWidth: 100 }, o);
  const draw = (pts, on, o) => { const n = node(), said = []; const off = P.swipe(n, { can: () => !(o && o.no), go: (by) => said.push(by) }), ev = (p, k) => ({ touches: k === "end" ? [] : [{}].concat(o && o.two ? [{}] : []), changedTouches: [{ clientX: p[0], clientY: p[1] }], composedPath: () => on || [el()], defaultPrevented: !!(o && o.taken) });
    n.F.touchstart(ev(pts[0])); pts.slice(1).forEach((p) => n.F.touchmove(ev(p))); if (o && o.cancel) n.F.touchcancel(); n.F.touchend(ev(pts[pts.length - 1], "end")); off(); return J(said) + Object.keys(n.F).length; };
  check(draw([[300, 400], [200, 402], [80, 405]]) === "[1]0" && draw([[80, 400], [300, 390]]) === "[-1]0", "to the left the next, to the right the one before; let go, nothing listens");
  check(draw([[300, 400], [270, 400]]) === "[]0" && draw([[300, 400], [290, 100]]) === "[]0" && draw([[300, 400], [230, 340]]) === "[]0", "a short one, one that goes up, one aslant: nobody's");
  check(draw([[300, 400], [80, 400]], [el({ is: "input" })]) === "[]0" && draw([[300, 400], [80, 400]], [el(), el({ is: "[role=slider]" })]) === "[]0", "a field and a slider keep it");
  check(draw([[300, 400], [80, 400]], [el(), el({ css: { touchAction: "none", overflowX: "visible" } })]) === "[]0", "whatever says a drag is its own (a pad, a wipe) keeps it");
  check(draw([[300, 400], [80, 400]], [el({ scrollWidth: 400, css: { touchAction: "auto", overflowX: "auto" } })]) === "[]0" && draw([[300, 400], [80, 400]], [el({ scrollWidth: 400, css: { touchAction: "auto", overflowX: "hidden" } })]) === "[1]0", "what scrolls sideways keeps it, what only hides its rest does not");
  check(draw([[300, 400], [80, 400]], null, { two: 1 }) === "[]0" && draw([[300, 400], [80, 400]], null, { taken: 1 }) === "[]0" && draw([[300, 400], [80, 400]], null, { cancel: 1 }) === "[]0" && draw([[300, 400], [80, 400]], null, { no: 1 }) === "[]0", "two fingers, one a thing took, one the browser took, and where the show says no: nobody's");
}
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
