// Stickers (plan step TD4): node tools/check-stickers.mjs
// templates/stickers.js (PORTAL.stickers) is pure: read here alone, a sticker must set only the engine's own values and peel them back,
// a calculation's sticker must take the place of another, what a description wears must hold only while its values hold, a sticker's
// own reason must be said where it cannot stick, and a refusal of the page's own rule (`put`) must stop it; every sticker is a line of
// the register with what data it needs.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), W = {}, SRC = read("stickers.js");
new Function("window", "globalThis", SRC)(W, W); new Function("window", "globalThis", read("register-json-sentence-patterns-names.js"))(W, W); new Function("window", "globalThis", read("register-descriptions.js"))(W, W); new Function("window", "globalThis", read("register.js"))(W, W);
const S = W.PORTAL.stickers, J = JSON.stringify, RAW = JSON.parse(read("register.json"));
check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random|setTimeout)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the rule names no page, no screen, no store, no clock and no chance");
check(J(S.IDS) === J(["ly", "top", "share", "run"]), "four stickers, in the tray's order (Per person left with the built-in pages, step CL8; Against the budget with the Budget, step BU1)");
const ENG = ["calc", "top", "rank"];
check(S.IDS.every((id) => S.sets(id).concat(S.offs(id)).every((x) => ENG.indexOf(x[0]) >= 0)), "a sticker sets only the engine's own values (calc, top, rank) and its peel the same");
check(J(S.sets("per")) === J([]) && J(S.sets("ly")) === J([["calc", "yoy"]]) && J(S.sets("top")) === J([["top", 3], ["rank", true]]) && J(S.sets("bud")) === J([]), "what each sets: last year (yoy), top 3 with rank; one that left (Per person, step CL8; Against the budget, step BU1) nothing");
// a stand-in of the page's own rule: values set; a calculation refused on a pie; `sk` kept by the rule's keep, as the engine's clean does
const X = { month: true };
const put = (d, k, v) => { const o = JSON.parse(JSON.stringify(d)); o[k] = v; if (o.form === "pie" && o.calc) return { why: "This calculation does not fit this chart." }; o.sk = S.keep(o.sk, o, X); return { d: o }; };
const col = { form: "columns", m: "amount", dims: ["coe"], calc: "", per: "", top: 0 }, mon = { form: "line", m: "amount", dims: ["month"], calc: "" };
const a = S.drop(col, "share", X, put);
check(a.d && a.d.calc === "share" && J(a.d.sk) === J(["share"]), "drop: Share of the total sets the engine's own calculation, and the chart wears it", J(a));
const b = S.drop(a.d, "top", X, put);
check(b.d && b.d.top === 3 && b.d.rank === true && J(b.d.sk) === J(["share", "top"]), "drop: Top 3 beside it, in the order dropped", J(b));
const c1 = S.drop(mon, "run", X, put), c2 = S.drop(c1.d, "ly", X, put);
check(c1.d.calc === "run" && c2.d.calc === "yoy" && c2.took === "run" && J(c2.d.sk) === J(["ly"]), "a calculation's sticker takes the place of the other (Against last year after Running total)", J(c2));
check(S.drop(b.d, "top", X, put).same === true, "a sticker dropped again on a chart wearing it changes nothing");
const p = S.peel(b.d, "share", X, put);
check(p.d && p.d.calc === "" && J(p.d.sk) === J(["top"]) && p.d.top === 3, "peel: only what that sticker set is set back", J(p));
check(J(S.keep(["top", "share", "top", "x", "ly"], { top: 3, calc: "share" }, X)) === J(["top", "share"]), "keep: known, once each, in order, and only while its values hold (a calculation changed in the panel takes it off)");
// what the sticker Per person made and a person still has (step CL8): the chart keeps its "Divided by", the mark is let go as it is read
check(J(S.keep(["per", "top"], { top: 3, per: "people" })) === J(["top"]) && S.own(col, "per", X) === "This sticker is not known here." && S.drop(col, "per", X, put).why === "This sticker is not known here.", "a chart kept with the sticker Per person reads calmly: its mark goes, nothing else; the sticker itself is not known");
check(J(S.keep(["bud", "top"], { top: 3, vs: "budget" })) === J(["top"]) && S.own(col, "bud", X) === "This sticker is not known here." && S.drop(col, "bud", X, put).why === "This sticker is not known here.", "so does one kept with the sticker Against the budget (step BU1)");
check(/by month, or one figure/.test(S.own(col, "ly", X)) && /no months/.test(S.own(mon, "ly", {})) && S.own(mon, "ly", X) === "" && S.own({ form: "figure", m: "amount", dims: [] }, "ly", X) === "", "own: against last year needs months and a chart by month or one figure");
const M1 = { month: true, have: ["2026-01", "2026-02", "2026-12"] }, M2 = { month: true, have: ["2025-02", "2026-01", "2026-02"] }, M3 = { month: true, have: ["2024-05", "2025-05", "2026-01"] }, one = { form: "figure", m: "amount", dims: [] };
check(/there is none here/.test(S.own(mon, "ly", M1)) && /there is none here/.test(S.own(one, "ly", M1)) && /there is none here/.test(S.own(mon, "ly", { month: true, have: [] })) && S.own(mon, "ly", M2) === "" && S.own(one, "ly", M2) === "" && S.own(mon, "ly", M3) === "" && /there is none here/.test(S.own(one, "ly", M3)) && S.drop(mon, "ly", M1, put).why === S.own(mon, "ly", M1) && S.own(mon, "run", M1) === "", "F136: against last year needs a month and the same month a year before among those the chart counts (one figure: of its latest year); twelve months of one year have none, and the others stick as before");
check(/by month/.test(S.own(col, "run", X)) && /other than the month/.test(S.own(mon, "top", X)) && /other than the month/.test(S.own(mon, "share", X)), "own: a running total by month; top 3 and a share by another grouping");
check(S.drop({ form: "pie", m: "amount", dims: ["coe"] }, "share", X, put).why === "This calculation does not fit this chart.", "a refusal of the page's own rule stops the sticker, its words said");
check(/goes on a chart/.test(S.own({ form: "text", kind: "block" }, "top", X)) && S.drop(col, "top", X, null).why, "no sticker on a text or a block; none without the page's rule");
// the register: a line per sticker, kind sticker, with what it needs
const reg = W.PORTAL.register.take(RAW), lines = reg.caps.filter((c) => c.kind === "sticker");
check(J(lines.map((c) => c.id)) === J(S.IDS.map((k) => "sticker:" + k)), "each sticker is a line of the register (sticker:<id>), no more and no fewer", J(lines.map((c) => c.id)));
check(lines.every((c) => c.needs && (c.needs.data || []).length && c.words.fr.name && c.words.es.name && c.step === "TD4") && !reg.data.people, "each line says the data it needs, in three languages, step TD4; the data kind people left with the sticker that asked for it");
check(S.name("ly", "fr", reg) === lines[0].words.fr.name && S.name("top", "en", reg) === "Top 3", "a sticker's name is its line's");
console.log(bad ? "\n" + bad + " failed" : "\nall passed");
process.exit(bad ? 1 : 0);
