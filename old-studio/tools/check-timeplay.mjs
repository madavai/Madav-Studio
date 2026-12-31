// Play through time, one handle of time and the presenter's remote (group FR-B): node tools/check-timeplay.mjs
// templates/timeplay.js (PORTAL.timePlay) is pure but for its drawing. Read here alone, it must clean what a chart keeps, give the months
// a frame shows ("up to" the month, or the month alone), place a month kept by the handle, and answer the remote by its own rule.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "timeplay.js"), "utf8"), W = {};
new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "timeplay-months-frame-shows.js"), "utf8") + SRC)(W, W);
const T = W.PORTAL.timePlay, J = JSON.stringify, pure = fs.readFileSync(path.join(ROOT, "..", "packages", "ground-counting", "src", "timeplay-months-frame-shows.ts"), "utf8") + SRC.slice(0, SRC.indexOf("// ---- the drawing"));
check(!/\b(document|localStorage|querySelector|addEventListener|Date|setTimeout|Math\.random)\b/.test(pure.replace(/^\s*\/\/.*$/gm, "")), "the pure rules name no page, no screen, no store, no clock and no chance");
check(J(T.clean(1)) === "{}" && J(T.clean({ s: 2, x: 1 })) === J({ s: 2 }) && J(T.clean({ s: 1 })) === "{}" && J(T.clean({ s: 7 })) === "{}" && T.clean("x") === null && T.clean(null) === null, "clean: a speed offered kept (the one used when none is said dropped); anything else dropped");
check(T.S0 === 1 && T.secs({}) === 1 && T.secs({ s: 0.5 }) === 0.5 && T.secs(null) === 1, "secs: about one second a month when none is said (the owner's choice, observation 158)");
const M = T.months(["2026-03", "2026-01", "x", "2026-02", "2026-01"]);
check(J(M) === J(["2026-01", "2026-02", "2026-03"]) && T.name("2026-02") === "Feb 2026", "months: in order, once each; a month's name");
check(J(T.frame(M, 1)) === J(["2026-01", "2026-02"]) && J(T.frame(M, 1, "one")) === J(["2026-02"]) && J(T.frame(M, 9)) === J(M) && T.frame(M, null) === null && T.frame([], 0) === null, "frame: up to the month (the bars grow, a ranking races), or the month alone; none: every month");
check(T.place(M, "2026-02") === 1 && T.place(M, "2026-05") === 2 && T.place(M, "2025-12") === 0 && T.place(M, null) === null, "place: a month kept by the handle stands on the last month not after it, on any slide's months");
const n = 3, S = (st, a, v) => T.next(st, a, n, v);
check(J(S({ i: null, on: false }, "play")) === J({ i: 0, on: true }) && J(S({ i: 1, on: true }, "play")) === J({ i: 1, on: false }) && J(S({ i: 1, on: false }, "play")) === J({ i: 1, on: true }) && J(S({ i: 2, on: false }, "play")) === J({ i: 0, on: true }), "play: from the first month, or on from where it paused; pressed while playing it pauses; at the end it starts again");
check(J(S({ i: 0, on: true }, "tick")) === J({ i: 1, on: true }) && J(S({ i: 1, on: true }, "tick")) === J({ i: 2, on: false }) && J(S({ i: 1, on: false }, "tick")) === J({ i: 1, on: false }), "tick: a month further while playing; the last month stops it there (it stands whole)");
check(J(S({ i: 2, on: true }, "replay")) === J({ i: 0, on: true }) && J(S({ i: 1, on: true }, "pause")) === J({ i: 1, on: false }), "replay from the first month; pause where it stands");
check(J(S({ i: null }, "back")) === J({ i: 1, on: false }) && J(S({ i: 0 }, "back")) === J({ i: 0, on: false }) && J(S({ i: null }, "fwd")) === J({ i: 2, on: false }) && J(S({ i: 2 }, "fwd")) === J({ i: 2, on: false }), "a month back and forward, stopped at the ends");
check(J(S({ i: 0, on: true }, "jump", 9)) === J({ i: 2, on: false }) && J(S({ i: 1, on: true }, "all")) === J({ i: null, on: false }) && J(T.next({}, "play", 0)) === J({ i: null, on: false }) && J(T.next({}, "play", 1)) === J({ i: 0, on: false }), "jump to a month; all months; no months, nothing; one month never plays");
check(T.keyOf("K") === "play" && T.keyOf("r") === "replay" && T.keyOf(",") === "back" && T.keyOf(".") === "fwd" && T.keyOf("j") === "jump" && T.keyOf("t") === "bar" && T.keyOf("p") === "" && T.keyOf("ArrowRight") === "", "the remote's keys: K, R, comma, full stop, J, T (none the show used before)");
console.log(bad ? "\n" + bad + " failed" : "\nall passed"); process.exit(bad ? 1 : 0);
