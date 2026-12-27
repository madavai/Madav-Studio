// Spotlight while presenting (templates/spotlight.js, plan step Y3; the owner's observation 158, "Double click") against a stand-in
// browser: where it plays, the gesture (a double click spotlights, again or Escape puts it back, a single click still filters), the
// rectangle (to the middle, as large as the stage allows, never above the most), the way there eased by the motion engine's own
// curve (L1), and that the rules name no screen and no clock. Run by tests/test_spotlight.py.
//   node tools/check-spotlight.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra ? "  (" + extra + ")" : "")); };
const SRC = read("spotlight.js"), ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(read("motion.js"), ctx); vm.runInContext(SRC, ctx);
const S = ctx.window.PORTAL.spotlight, M = ctx.window.PORTAL.motion, J = (x) => JSON.stringify(x);

// 0. values only
check(!/\b(document|querySelector|addEventListener|getComputedStyle|getBoundingClientRect|requestAnimationFrame|Date|setTimeout|localStorage|Math\.random)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the rules name no page, no screen, no clock and no store: values only");
// 1. where it plays: read, presented, in a downloaded file; never on an editing screen, on a control, or where a double click is a tile's own
check(S.can({ mode: "read" }) && S.can({ mode: "show" }) && S.can({ mode: "file" }), "a dashboard or a slide read, presented or in a downloaded file: a double click spotlights");
check(!S.can({ mode: "edit" }) && !S.can({}) && !S.can(null) && !S.can({ mode: "moon" }), "an editing screen, or nothing said: never");
check(!S.can({ mode: "show", on: "control" }) && !S.can({ mode: "read", on: "own" }), "a field, a list or a head's button, or a table typed in place (its double click opens its panel): never");
// 2. the gesture (the owner's choice: double click; again, or Escape, puts it back; a single click still filters)
const n0 = S.next({ id: "" }, { k: "dbl", id: "wg:t1" });
check(n0.id === "wg:t1" && n0.act === "spot" && n0.eat, "a double click on a tile spotlights it", J(n0));
const n1 = S.next({ id: "wg:t1" }, { k: "dbl", id: "wg:t1" }), n1b = S.next({ id: "wg:t1" }, { k: "dbl", id: "" });
check(n1.id === "" && n1.act === "back" && n1b.act === "back", "a double click again (on it or on the dimmed rest) puts it back", J([n1, n1b]));
const e1 = S.next({ id: "wg:t1" }, { k: "esc" }), e0 = S.next({ id: "" }, { k: "esc" });
check(e1.act === "back" && e1.eat && e0.act === "" && !e0.eat, "Escape puts it back and is eaten (the show goes on); with nothing spotlit Escape is the page's own", J([e1, e0]));
const c1 = S.next({ id: "wg:t1" }, { k: "click", id: "wg:t1" }), c0 = S.next({ id: "" }, { k: "click", id: "wg:t1" });
check(c1.id === "wg:t1" && c1.act === "" && !c1.eat && c0.act === "" && !c0.eat, "a single click changes nothing here: it still filters, spotlit or not", J([c1, c0]));
check(S.next({ id: "wg:t1" }, { k: "veil" }).act === "back" && S.next({ id: "" }, { k: "veil" }).act === "", "a click on the dimmed rest puts it back");
check(S.next({ id: "cv:o1" }, { k: "gone" }).act === "drop" && S.next({ id: "" }, { k: "gone" }).act === "", "the page or the slide left: put back at once, with no motion");
check(S.next({ id: "" }, { k: "dbl", id: "" }).act === "" && S.next(null, null).act === "", "a double click on nothing, or nothing said: nothing");
// 3. the rectangle: to the middle, as large as FILL of the stage allows, never above MAX; a large tile made whole on the stage
const scr = { x: 0, y: 0, w: 1440, h: 900 }, t = S.target({ x: 491, y: 493, w: 933, h: 312 }, scr);
check(t.s === 1.32 && Math.abs(t.x + t.w / 2 - 720) <= 1 && Math.abs(t.y + t.h / 2 - 450) <= 1, "a wide chart tile on a laptop: enlarged by almost a third, its middle the screen's middle", J(t));
check(t.dx === Math.round(720 - (491 + 933 / 2)) && t.dy === Math.round(450 - (493 + 312 / 2)), "the move is the middle's to the stage's middle", J([t.dx, t.dy]));
check(t.w <= scr.w * S.FILL + 1 && t.h <= scr.h * S.FILL + 1 && (scr.w * S.FILL - t.w <= 0.01 * t.w || scr.h * S.FILL - t.h <= 0.01 * t.h), "it takes FILL of the stage in one direction and no more in the other", J([t.w, t.h]));
const small = S.target({ x: 10, y: 10, w: 120, h: 80 }, scr);
check(small.s === S.MAX && S.MAX === 3, "a small tile: never larger than three times", J(small));
const big = S.target({ x: 16, y: 300, w: 1408, h: 1091 }, scr);
check(big.s < 1 && big.h <= scr.h * S.FILL + 1 && big.y >= 0, "a tile taller than the screen: made whole on it", J(big));
const sl = { x: 284, y: 100, w: 960, h: 540 }, tt = S.target({ x: 300, y: 250, w: 480, h: 330 }, sl);
check(Math.abs(tt.x + tt.w / 2 - 764) <= 1 && Math.abs(tt.y + tt.h / 2 - 370) <= 1 && tt.x >= sl.x && tt.y >= sl.y && tt.x + tt.w <= sl.x + sl.w && tt.y + tt.h <= sl.y + sl.h, "a slide's chart: to the middle of the slide, whole inside it", J(tt));
check(J(S.target({ left: 491, top: 493, width: 933, height: 312 }, { left: 0, top: 0, width: 1440, height: 900 })) === J(t), "a rectangle as the browser writes it (left, top, width, height) reads the same");
check(J(S.target({ x: 0, y: 0, w: 0, h: 0 }, scr)) === J({ s: 1, dx: 0, dy: 0, x: 0, y: 0, w: 0, h: 0 }) && S.target(null, null).s === 1, "nothing to measure: it stays as it is");
// 4. the way there: L1's own easing, the dim with it; k 1 where it stands
const a0 = S.at(0, t, M.ease), a1 = S.at(1, t, M.ease), ah = S.at(0.5, t, M.ease), aq = S.at(0.25, t, M.ease);
check(a0.s === 1 && a0.dx === 0 && a0.dy === 0 && a0.dim === 0, "at the start: where the tile stands, nothing dimmed", J(a0));
check(Math.abs(a1.s - t.s) < 1e-9 && a1.dx === t.dx && a1.dy === t.dy && a1.dim === S.DIM, "at the end: the rectangle, the rest dimmed", J(a1));
check([0.1, 0.25, 0.5, 0.75, 0.9].every((k) => Math.abs(S.at(k, t, M.ease).dx - t.dx * M.ease("soft", k)) < 1e-9), "every step on the way is the motion engine's own soft curve (L1), never a curve of its own", J(aq));
check(Math.abs(ah.dx - t.dx / 2) < 1e-9 && aq.dx / t.dx < 0.25, "soft: slow out of the start, half way at the half", J([ah.dx, aq.dx]));
check(J(S.at(2, t, M.ease)) === J(a1) && J(S.at(-1, t, M.ease)) === J(a0), "k outside 0 to 1 stands at an end (reduced motion asks k 1 at once)");
check(S.MS === 360 && S.FILL > 0.5 && S.FILL < 1, "the way takes 360 ms; it fills most of the stage, never all of it", J([S.MS, S.FILL]));
console.log(bad ? bad + " check(s) failed" : "All checks passed"); process.exit(bad ? 1 : 0);
