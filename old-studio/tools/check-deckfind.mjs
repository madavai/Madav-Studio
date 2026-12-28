// Find and replace through a presentation (step PS1; templates/deckfind.js, PORTAL.deckfind.rules): node tools/check-deckfind.mjs (run by
// tests/test_deckfind.py). The pure rules alone: the texts of a presentation in their order, what is found and which one it is, a place and
// all of them written anew, a word's look kept, a formula's result and a live figure left as they are, nothing handed in changed.
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
globalThis.window = globalThis; window.addEventListener = () => {}; globalThis.document = {};
new Function(fs.readFileSync(path.join(ROOT, "templates", "deckfind.js"), "utf8"))();
const R = PORTAL.deckfind.rules, J = JSON.stringify; let bad = 0; const check = (ok, n, x) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + n + (ok ? "" : "  (" + J(x) + ")")); };
const D = () => ({ list: [
  { key: "cover-d1", objs: [{ id: "title", k: "title", t: "The Plan", x: 1, y: 1 }], note: "" },
  { key: "slide-a", title: "Our plan", lead: "A plan for all", note: "Say the plan twice: plan.", objs: [
    { id: "o2", k: "shape", t: "Planning", x: 1, y: 3 }, { id: "o1", k: "text", x: 1, y: 2, paras: [{ t: "A bold plan here", runs: [{ t: "A " }, { t: "bold pl", b: 1 }, { t: "an here" }] }, { t: "42 plans", runs: [{ t: "42", fg: { ck: "date" } }, { t: " plans" }] }] },
    { id: "o3", k: "text", x: 1, y: 1, hide: 1, paras: [{ t: "hidden plan" }] }, { id: "o4", k: "table", x: 1, y: 4, rows: [[{ t: "Plan" }, { t: "plan", fm: "=A1" }]] }] }] });
const d = D(), was = J(d), U = R.units(d), S = R.seek(d, "plan", {});
check(J(U.filter((u) => !u.off).map((u) => u.k)) === J(["title", "title", "lead", "text", "text", "text", "cell", "fm", "note"]) && U[4].t === "A bold plan here", "every text in reading order: the cover, the title, the subtitle, the texts from the top down, the table's cells, the notes last; a hidden thing marked", U);
check(S.count() === 10 && J(S.next(0, 0, 1, true)) === "[0,4]" && J(S.next(0, 4, 1)) === "[1,4]" && J(S.next(0, 4, -1)) === "[9,20]" && J(S.next(9, 20, 1)) === "[0,4]" && S.place(1, 4) === 2 && S.place(1, 0) === 0, "each place is counted, the next and the one before go round, and says which it is", [S.count(), S.cells()]);
check(R.seek(d, "Plan", { caps: true }).count() === 3 && R.seek(d, "zebra", {}).count() === 0 && R.seek(d, "", {}).count() === 0, "capitals matched where asked; a word that is nowhere is not found");
const one = R.act(d, { k: "replace", w: "plan", by: "idea", cells: [[4, 7]] });
check(one.list[1].objs[1].paras[0].t === "A bold idea here" && J(one.list[1].objs[1].paras[0].runs) === J([{ t: "A " }, { t: "bold idea", b: 1 }, { t: " here" }]) && J(R.replaced(d, one, [[4, 7]])) === J({ done: 1, fm: 0, left: 0 }), "one place written anew over two pieces of its text: the new word wears the look it began in", one.list[1].objs[1]);
const all = R.act(d, { k: "replace", w: "plan", by: "a longer plan", cells: S.cells() });
check(all.list[0].objs[0].t === "The a longer plan" && all.list[1].title === "Our a longer plan" && all.list[1].note === "Say the a longer plan twice: a longer plan." && all.list[1].objs[1].paras[1].t === "42 a longer plans" && all.list[1].objs[1].paras[1].runs[0].fg && all.list[1].objs[3].rows[0][1].t === "plan" && all.list[1].objs[2].paras[0].t === "hidden plan", "all of them at once, two in one note too, also where the new words hold the old one; a formula's result and a hidden thing stay", all.list[1]);
check(S.hidden() === 1 && R.act(d, { k: "replace", w: "plan", by: "x", cells: S.cells() }).list[1].objs.find((q) => q.id === "o3").paras[0].t === "hidden plan", "a word in a thing that is hidden is counted as hidden, and stays as it is");
check(J(R.replaced(d, all, S.cells())) === J({ done: 9, fm: 1, left: 0 }) && J(R.act(d, { k: "replace", w: "42", by: "7", cells: R.seek(d, "42", {}).cells() })) === was, "what was done and what stayed is counted; a live figure in a text is never written over", R.replaced(d, all, S.cells()));
check(J(d) === was, "nothing handed in is changed");
console.log(bad ? bad + " check(s) failed" : "all passed"); process.exit(bad ? 1 : 0);
