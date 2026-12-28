// A presentation's own sections (templates/decksecs.js, plan step NF4; the owner's observation 150, fault 12) against a stand-in browser:
// the cleaner, the runs, add, rename, fold, move (a whole section and its slides), remove (its slides stay), remove with its slides, a
// slide put in a section, and the sections following the slides when they are moved, deleted or added another way.
// Run by tests/test_decksecs.py.
//   node tools/check-decksecs.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), SRC = fs.readFileSync(path.join(ROOT, "templates", "decksecs.js"), "utf8");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra ? "  (" + extra + ")" : "")); };
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(SRC, ctx);
const S = ctx.window.PORTAL.decksecs, J = (x) => JSON.stringify(x);
const runs = (secs, sl) => S.groups(secs, sl).map((g) => (g.id || "-") + ":" + g.slides.join(""));
const SL = ["a", "b", "c", "d", "e", "f", "g"];
const BASE = [{ id: "sec1", name: "Intro", at: "a" }, { id: "sec2", name: "Results", at: "c" }, { id: "sec3", name: "Next steps", at: "e" }];

// 1. the cleaner: plain names, a slide in at most one section, a section with no slide dropped, order by where they start
{
  const c = S.clean([{ id: "sec2", name: "  Results\n  now ", at: "c" }, { id: "sec1", name: "<b>Intro</b>", at: "a", fold: "yes" }, { id: "sec1", name: "again", at: "e" }, { id: "x", name: "bad id", at: "b" },
    { id: "sec4", name: "", at: "zz" }, { id: "sec5", name: "same start", at: "c" }, { id: "sec6", name: "x".repeat(90), at: "f" }, null, "text"], SL);
  check(J(c.map((s) => s.id)) === J(["sec1", "sec2", "sec6"]), "sorted by their first slide; a doubled id, a bad id, a section whose first slide is gone and a second one at the same slide dropped", J(c));
  check(c[0].name === " b Intro /b ".trim().replace(/\s+/g, " ") && c[1].name === "Results now" && c[2].name.length === 60, "names plain text: no markup, spaces folded, 60 characters at most", J(c.map((s) => s.name)));
  check(c[0].fold === 1 && !("fold" in c[1]), "fold is 1 or nothing");
  check(S.clean([{ id: "sec1", name: "   ", at: "a" }], SL)[0].name === "Untitled section", "an empty name is \"Untitled section\"");
  check(J(S.clean(null, SL)) === "[]" && J(S.clean(BASE, [])) === "[]", "nothing given, or no slide: no section");
  const many = []; for (let i = 0; i < 70; i++) many.push({ id: "s" + String(1000 + i), name: "n", at: "x" + i }); const sl70 = many.map((s) => s.at);
  check(S.clean(many, sl70).length === 50, "50 sections at most");
  check(J(S.clean(S.clean(BASE, SL), SL)) === J(S.clean(BASE, SL)), "cleaning twice changes nothing");
}
// 2. the runs: every slide in at most one section, in the presentation's order, the slides in none first
{
  check(J(runs(BASE, SL)) === J(["sec1:ab", "sec2:cd", "sec3:efg"]), "three sections hold every slide in order", J(runs(BASE, SL)));
  const late = [{ id: "sec2", name: "R", at: "c" }];
  check(J(runs(late, SL)) === J(["-:ab", "sec2:cdefg"]), "the slides before the first section stand in none, first", J(runs(late, SL)));
  check(S.of(BASE, SL, "d") === "sec2" && S.of(late, SL, "a") === "" && S.of(BASE, SL, "zz") === "", "the section of a slide, \"\" for none");
  const g = S.groups([{ id: "sec1", name: "Intro", at: "a", fold: 1 }], SL)[0];
  check(g.fold === 1 && g.slides.length === 7 && g.name === "Intro", "a run carries its name, its fold and its slides (its count when folded)");
}
// 3. add (before a slide), rename, fold
{
  const a = S.add(BASE, SL, "b", "Agenda");
  check(J(runs(a, SL)) === J(["sec1:a", runs(a, SL)[1], "sec2:cd", "sec3:efg"]) && /:b$/.test(runs(a, SL)[1]) && a[1].name === "Agenda", "a section added at a slide starts there and takes the slides up to the next section", J(runs(a, SL)));
  check(S.add(BASE, SL, "c", "Twice") === null && S.add(BASE, SL, "zz", "Gone") === null, "no section where one starts already, nor at a slide that is not there");
  check(S.add([], SL, "a", "")[0].name === "Untitled section" && /^[a-z0-9]{4,12}$/.test(S.add([], SL, "a", "")[0].id), "a new section unnamed is \"Untitled section\", with an id of its own");
  check(S.add(BASE, SL, "f", "X", "sec1")[2].id !== "sec1", "a new section never takes an id in use");
  const r = S.rename(BASE, "sec2", "  The results ");
  check(r[1].name === "The results" && BASE[1].name === "Results", "renamed, plain text; what was given is not changed");
  check(S.rename(BASE, "sec2", "Results") === null && S.rename(BASE, "nope", "x") === null, "the same name, or no such section: nothing to do");
  const f = S.fold(BASE, "sec3", true);
  check(f[2].fold === 1 && S.fold(f, "sec3", true) === null && !("fold" in S.fold(f, "sec3", false)[2]), "folded and unfolded; folded twice is nothing to do");
}
// 4. move: a whole section and its slides
{
  const up = S.move(BASE, SL, "sec3", -1);
  check(J(up.slides) === J(["a", "b", "e", "f", "g", "c", "d"]) && J(runs(up.secs, up.slides)) === J(["sec1:ab", "sec3:efg", "sec2:cd"]), "Move up: the section and all its slides go above the section before", J(runs(up.secs, up.slides)));
  const dn = S.move(BASE, SL, "sec1", 1);
  check(J(runs(dn.secs, dn.slides)) === J(["sec2:cd", "sec1:ab", "sec3:efg"]), "Move down: below the section after", J(runs(dn.secs, dn.slides)));
  check(S.move(BASE, SL, "sec1", -1) === null && S.move(BASE, SL, "sec3", 1) === null, "the first cannot move up, the last cannot move down");
  const to = S.moveTo(BASE, SL, "sec1", "");
  check(J(runs(to.secs, to.slides)) === J(["sec2:cd", "sec3:efg", "sec1:ab"]), "dragged to the end", J(runs(to.secs, to.slides)));
  const late = [{ id: "sec2", name: "R", at: "c" }, { id: "sec3", name: "N", at: "e" }], top = S.moveTo(late, SL, "sec3", "sec2");
  check(J(runs(top.secs, top.slides)) === J(["-:ab", "sec3:efg", "sec2:cd"]), "never above the slides in none: they keep the top", J(runs(top.secs, top.slides)));
  check(S.moveTo(BASE, SL, "sec2", "sec3") === null, "dropped where it stands: nothing to do");
}
// 5. remove: its slides stay, joining the section before or none; remove with its slides
{
  const r = S.remove(BASE, SL, "sec2");
  check(J(runs(r, SL)) === J(["sec1:abcd", "sec3:efg"]), "removed: its slides join the section before", J(runs(r, SL)));
  const r1 = S.remove(BASE, SL, "sec1");
  check(J(runs(r1, SL)) === J(["-:ab", "sec2:cd", "sec3:efg"]), "the first removed: its slides stand in none", J(runs(r1, SL)));
  const w = S.removeWith(BASE, SL, "sec2");
  check(J(w.slides) === J(["a", "b", "e", "f", "g"]) && J(w.gone) === J(["c", "d"]) && J(runs(w.secs, w.slides)) === J(["sec1:ab", "sec3:efg"]), "removed with its slides: they are named to go", J(w));
  check(S.remove(BASE, SL, "nope") === null && S.removeWith(BASE, SL, "") === null, "no such section: nothing to do");
}
// 6. a slide put in a section (the slide panel's Section)
{
  const p = S.put(BASE, SL, "a", "sec3");
  check(J(p.slides) === J(["b", "c", "d", "e", "f", "g", "a"]) && J(runs(p.secs, p.slides)) === J(["sec1:b", "sec2:cd", "sec3:efga"]), "put in a section: at its end; a section's first slide leaving: it starts at its next", J(runs(p.secs, p.slides)));
  const q = S.put(BASE, SL, "e", "sec1");
  check(J(runs(q.secs, q.slides)) === J(["sec1:abe", "sec2:cd", "sec3:fg"]), "into a section above", J(runs(q.secs, q.slides)));
  const n = S.put(BASE, SL, "d", "");
  check(J(runs(n.secs, n.slides)) === J(["-:d", "sec1:ab", "sec2:c", "sec3:efg"]), "into none: above the first heading", J(runs(n.secs, n.slides)));
  const one = [{ id: "sec1", name: "I", at: "a" }, { id: "sec2", name: "Only", at: "g" }], o = S.put(one, SL, "b", "sec1");
  check(o === null, "already in that section: nothing to do");
  const o2 = S.put(one, SL, "g", ""); check(J(runs(o2.secs, o2.slides)) === J(["-:g", "sec1:abcdef"]), "the only slide of a section leaves it: the section has no slide and goes", J(runs(o2.secs, o2.slides)));
  check(S.put(BASE, SL, "a", "nope") === null && S.put(BASE, SL, "zz", "sec1") === null, "no such section or slide: nothing to do");
}
// 7. the sections follow the slides changed another way (the strip's drag, Delete, New slide, Duplicate, Paste, Undo)
{
  const del = S.follow(BASE, SL, ["b", "c", "d", "e", "f", "g"]);
  check(J(runs(del, ["b", "c", "d", "e", "f", "g"])) === J(["sec1:b", "sec2:cd", "sec3:efg"]), "a section's first slide deleted: it starts at its next", J(del));
  const all = S.follow(BASE, SL, ["a", "b", "e", "f", "g"]);
  check(J(runs(all, ["a", "b", "e", "f", "g"])) === J(["sec1:ab", "sec3:efg"]), "every slide of a section deleted: the section goes");
  const drag = ["b", "c", "a", "d", "e", "f", "g"], dr = S.follow(BASE, SL, drag);
  check(J(runs(dr, drag)) === J(["sec1:b", "sec2:cad", "sec3:efg"]), "a slide dragged into another section joins it", J(runs(dr, drag)));
  const head = ["e", "a", "b", "c", "d", "f", "g"], hd = S.follow(BASE, SL, head);
  check(J(runs(hd, head)) === J(["-:e", "sec1:ab", "sec2:cd", "sec3:fg"]), "dragged above the first heading: in none", J(runs(hd, head)));
  const add = ["a", "b", "c", "d", "n", "e", "f", "g"], ad = S.follow(BASE, SL, add);
  check(J(runs(ad, add)) === J(["sec1:ab", "sec2:cdn", "sec3:efg"]), "a new slide joins the section of the slide before it", J(runs(ad, add)));
  check(J(S.follow(BASE, SL, SL)) === J(S.clean(BASE, SL)), "nothing changed: the same sections");
  const fd = S.follow([{ id: "sec1", name: "I", at: "a", fold: 1 }, { id: "sec2", name: "R", at: "c" }], SL, ["b", "c"]);
  check(fd[0].at === "b" && fd[0].fold === 1, "a section keeps its name and its fold when it follows");
}
// 8. pure: nothing given is changed, and the rule names no page, screen or element
{
  const b0 = J(BASE), sl0 = J(SL);
  S.add(BASE, SL, "b", "x"); S.move(BASE, SL, "sec3", -1); S.removeWith(BASE, SL, "sec2"); S.put(BASE, SL, "a", "sec3"); S.follow(BASE, SL, ["b"]); S.fold(BASE, "sec1", true); S.rename(BASE, "sec1", "y");
  check(J(BASE) === b0 && J(SL) === sl0, "what is given is never changed");
  check(!/document\.|localStorage|querySelector|addEventListener/.test(SRC), "the rule touches no page, no storage and no element");
}
console.log(bad ? "\n" + bad + " check(s) failed" : "\nAll checks passed");
process.exit(bad ? 1 : 0);
