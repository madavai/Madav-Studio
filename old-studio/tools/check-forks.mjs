// A story that forks and steps with a condition on the data (group SC-I: plan rows FX3, FX4): node tools/check-forks.mjs
// templates/forks.js (PORTAL.forks) is pure. It must keep a fork's choices, a path's end and a step's condition as values, say the story's
// next step along forks, jumps and skipped steps, draw the map of the paths, name the steps of the paths not taken, and say why a step is
// in or out of the story.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "forks.js"), "utf8"), W = {};
new Function("window", "globalThis", SRC)(W, W);
const F = W.PORTAL.forks, J = JSON.stringify;
check(!/\b(document|localStorage|querySelector|addEventListener|Date|setTimeout|Math\.random)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the rule names no page, no screen, no store, no clock and no chance");
const ids = ["s1", "s2", "s3", "s4", "s5", "s6"];
check(J(F.fkClean([{ t: " Grow <b>", to: "s3" }, { t: "Save", to: "s5" }, { t: "x", to: "s9" }, { t: "dup", to: "s3" }], ids)) === J([{ t: "Grow b", to: "s3" }, { t: "Save", to: "s5" }]) && F.fkClean([{ t: "one", to: "s3" }], ids) === undefined && F.fkClean("s3") === undefined, "fkClean: two to four choices to steps of the strip, plain words; one choice is no fork");
check(F.fkClean([1, 2, 3, 4, 5, 6].map((i) => ({ t: "c" + i, to: "s" + i })), ids).length === 4, "fkClean: four choices at most");
check(F.nxClean("end") === "end" && F.nxClean("s4", ids) === "s4" && F.nxClean("s9", ids) === undefined && F.nxClean("<x>") === undefined, "nxClean: a step of the strip or the end");
const fg = { from: "spend", kpi: { m: "cost" } };
check(J(F.whClean({ fg, op: "gt", v: "1000" })) === J({ fg, op: "gt", v: 1000 }) && ["r", "a", "g"].every((o) => F.whClean({ fg, op: o }) === undefined) && F.whClean({ fg, op: "gt" }) === undefined && F.whClean({ fg, op: "eq", v: 1 }) === undefined && F.whClean({ op: "gt", v: 1 }) === undefined && F.whClean({ fg, op: "gt", v: 1 }, () => null) === undefined, "whClean: a figure, a known condition and its number (a rule kept by the figure's colour, until step CL7, is let go); the figures' own cleaner asked");
check(F.holds({ op: "gt", v: 10 }, { v: 12 }) === true && F.holds({ op: "gt", v: 10 }, { v: 10 }) === false && F.holds({ op: "ge", v: 10 }, { v: 10 }) === true && F.holds({ op: "lt", v: 10 }, { v: 3 }) === true && F.holds({ op: "le", v: 3 }, { v: 4 }) === false, "holds: above, below, at least, at most");
check(F.holds({ op: "r" }, { v: 5, c: "r" }) === null && F.holds({ op: "gt", v: 1 }, null) === null && F.holds({ op: "gt", v: 1 }, { v: "x" }) === null, "holds: a figure not at hand is not known; a rule by colour, kept before step CL7, is not known either (its step stays in the story)");
const sts = [{ id: "s1" }, { id: "s2", wh: { fg, op: "gt", v: 100 } }, { id: "s3", wh: { fg, op: "le", v: 60 } }, { id: "s4" }];
check(J(F.skipped(sts, () => ({ v: 50 }))) === J(["s2"]) && J(F.skipped(sts, () => ({ v: 150 }))) === J(["s3"]) && J(F.skipped(sts, () => null)) === "[]", "skipped: a step whose rule does not hold is out; one whose figure is not at hand stays in");
check(F.next(sts, null, ["s1"]) === "s2" && F.next(sts, "s1", ["s2", "s3"]) === "s4" && F.next(sts, "s4", []) === undefined, "next: in order, passing over the steps out of the story; after the last, the end");
const story = [{ id: "s1" }, { id: "s2", fk: [{ t: "Grow", to: "s3" }, { t: "Save", to: "s5" }] }, { id: "s3" }, { id: "s4", nx: "s6" }, { id: "s5" }, { id: "s6", nx: "end" }, { id: "s7" }];
check(F.next(story, "s2") === "s3" && F.next(story, "s4") === "s6" && F.next(story, "s5") === "s6" && F.next(story, "s6") === undefined && F.next(story, "s2", ["s3"]) === "s5" && F.next(story, "s4", ["s6"]) === "s7", "next: a fork's first choice, a path's jump, the end; a choice or a jump out of the story passed over");
const map = F.paths(story);
check(map.length === 1 && map[0].id === "s2" && map[0].join === "s6" && J(map[0].choices.map((c) => c.steps)) === J([["s3", "s4"], ["s5"]]), "paths: each choice's path up to where the paths meet again");
check(J(F.off(story, ["s1", "s2", "s5"])) === J(["s3", "s4"]) && J(F.off(story, ["s1", "s2", "s3"])) === J(["s5"]) && J(F.off(story, ["s1", "s2"])) === "[]" && J(F.off(story, ["s1"])) === "[]", "off: the steps of the paths not taken, once a choice is made");
const loop = [{ id: "s1", fk: [{ t: "A", to: "s2" }, { t: "B", to: "s3" }] }, { id: "s2", nx: "s1" }, { id: "s3", nx: "s2" }];
check(F.paths(loop).length === 1 && F.paths(loop)[0].choices.every((c) => c.steps.length <= 3), "paths: a path that comes round again stops there");
check(J(F.said({ op: "gt", v: 100 }, { v: 120 })) === J({ k: "in", op: "gt", v: 100 }) && F.said({ op: "gt", v: 100 }, { v: 20 }).k === "out" && F.said({ op: "gt", v: 100 }, null).k === "unknown", "said: in, out or not known, as values the screen puts in words");
console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
