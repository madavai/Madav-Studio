// Controllers wired by a formula (group SC-I: plan row FX6): node tools/check-wired.mjs
// templates/wired.js (PORTAL.wired) is pure and works a formula out only by the tables' one formula reader (PORTAL.canvas.tcalc). It must
// keep a wiring as values, write and name a formula, set a result when an input moves, and set the input that gives way when the result
// moves, every value within its controller's range; the motion engine's one controller cleaner keeps it.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { load } from "./check-canvas.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "wired.js"), "utf8"), MADE = fs.readFileSync(path.join(ROOT, "templates", "wired-controllers-follow-formula.js"), "utf8"), RULES = fs.readFileSync(path.join(ROOT, "..", "packages", "ground-formulas", "src", "wired.ts"), "utf8");
const C = load();
new Function(MADE)(); new Function(SRC)();
new Function(fs.readFileSync(path.join(ROOT, "templates", "motion.js"), "utf8"))();
const Wd = globalThis.PORTAL.wired, M = globalThis.PORTAL.motion, J = JSON.stringify, calc = C.tcalc;
check(!/\b(document|localStorage|querySelector|addEventListener|Date|setTimeout|Math\.random|eval|Function)\b/.test((SRC + RULES + MADE).replace(/^\s*\/\/.*$/gm, "")), "the rule names no page, no screen, no store, no clock, no chance, and runs nothing as a script");
check(J(Wd.clean({ fm: " =A1*B1 ", in: ["p", "v", "p", "r"], gw: 1 }, ["p", "v", "r"], "r")) === J({ fm: "=A1*B1", in: ["p", "v"], gw: 1 }) && Wd.clean({ fm: "=A1*B1", in: ["p"] }) === undefined && Wd.clean({ fm: "A1*B1", in: ["p", "v"] }) === undefined && Wd.clean({ fm: "=A1;<b>", in: ["p", "v"] }) === undefined && Wd.clean({ fm: "=A1*B1", in: ["p", "v"], gw: 7 }).gw === 0, "clean: a formula as a cell keeps it, two to five inputs of the place (never the result), the one that gives way");
check(Wd.make("mul", 2) === "=A1*B1" && Wd.make("add", 3) === "=A1+B1+C1" && Wd.opOf("=A1 - B1", 2) === "sub" && Wd.opOf("=A1*B1+1", 2) === "", "make and opOf: the ready-made operations");
check(Wd.words("=A1*B1", ["Price", "Volume"]) === "Price × Volume" && Wd.words("=(A1+B1)/C1", ["a", "b", "c"]) === "(a + b) ÷ c", "words: the formula read out with the inputs' names");
const wf = { fm: "=A1*B1", in: ["p", "v"], gw: 1 };
check(Wd.value(wf, [12, 50], calc) === 600 && isNaN(Wd.value({ fm: "=A1/B1", in: ["p", "v"] }, [1, 0], calc)) && isNaN(Wd.value(wf, [1, 2], null)), "value: worked out by tcalc; an error is no number");
const ctls = [{ id: "p", ck: "slider", lo: 0, hi: 100, at: 12 }, { id: "v", ck: "slider", lo: 0, hi: 200, at: 50 }, { id: "r", ck: "slider", lo: 0, hi: 5000, at: 600, wf }];
check(J(Wd.follow(ctls, "p", 20, calc)) === J({ r: 1000 }) && J(Wd.follow(ctls, "v", 150, calc)) === J({ r: 1800 }), "follow: an input moved, the result follows by the formula");
check(J(Wd.follow(ctls, "p", 90, calc)) === J({ r: 4500 }) && J(Wd.follow(ctls, "v", 200, calc)) === J({ r: 2400 }) && J(Wd.follow([ctls[0], ctls[1], Object.assign({}, ctls[2], { hi: 1000 })], "p", 90, calc)) === J({ r: 1000 }), "follow: the result clamped to its range");
const back = Wd.follow(ctls, "r", 1200, calc);
check(Object.keys(back).length === 1 && Math.abs(back.v - 100) < 1e-4, "follow: the result moved, the input that gives way is found by halving its range", J(back));
const back2 = Wd.follow(ctls, "r", 99999, calc);
check(back2.v === 200, "follow: a result out of reach takes the input that gives way to its nearest end", J(back2));
const st = [{ id: "a", ck: "stepper", lo: 0, hi: 10, at: 2 }, { id: "b", ck: "stepper", lo: 0, hi: 10, at: 3 }, { id: "s", ck: "slider", lo: 0, hi: 20, at: 5, wf: { fm: "=A1+B1", in: ["a", "b"], gw: 0 } }];
check(J(Wd.follow(st, "s", 9.4, calc)) === J({ a: 6 }), "follow: a stepper gives way in whole numbers");
const mc = M.ctl({ ck: "slider", lo: 0, hi: 5000, at: 600, wf: { fm: "=A1*B1", in: ["p", "v"], gw: 1 } }), ml = M.ctl({ ck: "chips", list: ["a", "b"], wf: { fm: "=A1*B1", in: ["p", "v"] } });
check(mc && J(mc.wf) === J({ fm: "=A1*B1", in: ["p", "v"], gw: 1 }) && ml && ml.wf === undefined, "the motion engine's one controller cleaner keeps a wiring on a numeric controller alone");
console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
