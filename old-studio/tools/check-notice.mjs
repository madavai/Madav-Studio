// The dashboard notices (group FR-N: plan row F21): node tools/check-notice.mjs
// templates/notice.js (PORTAL.notice) is pure but for its drawing. Read here alone, it must find the one thing a chart's months say (a
// spike or a dip, a record, a broken trend) or nothing, and say it in the register's frames. Health as behaviour (plan row BL2), which
// read a KPI's ranges, left the code with step CL7 (observation 477).
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "notice.js"), "utf8"), W = {};
new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "notice-sentence-language.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "notice-counts-spike-record.js"), "utf8") + SRC)(W, W);
const N = W.PORTAL.notice, J = JSON.stringify, pure = fs.readFileSync(path.join(ROOT, "..", "packages", "ground-counting", "src", "notice-counts-spike-record.ts"), "utf8") + SRC.slice(0, SRC.indexOf("// ---- the drawing"));
new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "register-json-sentence-patterns-names.js"), "utf8"))(W, W);
const REG = { frames: W.PORTAL.cutRegisterJsonSentencePatternsNames.REGISTER_FRAMES };
const months = (n) => Array.from({ length: n }, (_, i) => "2026-" + String(i + 1).padStart(2, "0"));
const F = (v) => ({ m: "Spend", months: months(v.length), names: months(v.length).map((k) => "M" + +k.slice(5)), tot: { v, s: v.map((x) => (x == null ? "" : "$" + x)) } });

check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random)\b/.test(pure.replace(/^\s*\/\/.*$/gm, "")), "the rules name no page, no screen, no store, no clock and no chance: values only");
const sp = N.find(F([100, 104, 98, 102, 101, 180])), dp = N.find(F([100, 104, 98, 102, 101, 40]));
check(sp && sp.kind === "spike" && sp.m === "M6" && sp.v === "$180" && Math.round(sp.p * 100) === 78 && sp.n === 5 && dp && dp.kind === "dip", "a spike and a dip: the last month far from the months before it", J([sp, dp]));
const hi = N.find(F([100, 90, 130, 110, 120, 135])), lo = N.find(F([100, 90, 130, 110, 120, 85]));
check(hi && hi.kind === "high" && hi.n === 6 && lo && lo.kind === "low", "a record high and low: the last month beyond every month before it", J([hi, lo]));
const bu = N.find(F([50, 60, 70, 80, 75])), bd = N.find(F([90, 80, 70, 60, 64]));
check(bu && bu.kind === "breakUp" && bu.n === 4 && bd && bd.kind === "breakDown", "a broken trend: three rises (or falls) and the last month against them", J([bu, bd]));
check(N.find(F([100, 101, 99, 100, 102])) === null && N.find(F([1, 2, 3])) === null && N.find(F([1, 2, 3, 4, null])) === null && N.find(null) === null && N.find({ months: [] }) === null, "nothing found where nothing stands out, with too few months, a last month missing or no figures");
check(J(N.find(F([100, 104, 98, 102, 101, 180]))) === J(sp), "the same figures always give the same notice");
const en = REG.frames.en, fr = REG.frames.fr;
check(N.say(sp, "Spend", { frames: en }) === "Spend: M6 jumped to $180, 78% above the average of the 5 months before." && /\u00a0%/.test(N.say(sp, "Spend", { frames: fr, lang: "fr" })), "said by the register's frames, in English and French", N.say(sp, "Spend", { frames: en }));
const keys = ["ntSpike", "ntDip", "ntHigh", "ntLow", "ntBreakUp", "ntBreakDown"];
check(["en", "fr", "es"].every((l) => keys.every((k) => typeof REG.frames[l][k] === "string" && REG.frames[l][k])) && keys.every((k) => N.FRAMES[k] === REG.frames.en[k]), "every frame in English, French and Spanish; the rule's own English is the register's");
check(N.KINDS.every((k) => N.MARK[k]), "every notice has its mark (reduced motion)");
check(!N.moods && !N.ruled && !N.MOODS && Object.keys(N.FRAMES).concat(Object.keys(REG.frames.en)).every((k) => !/^hl/.test(k)), "CL7: health as behaviour is out of the code: no rule, no behaviour, no frame of it");
console.log(bad ? "\n" + bad + " failed" : "\nall passed"); process.exit(bad ? 1 : 0);
