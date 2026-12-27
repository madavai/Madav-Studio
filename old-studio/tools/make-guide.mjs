// The guide document (plan step H1; observation 144): docs/guide/how-to.md, the manual's entries in English, written from the same
// values the app's ? shows (templates/help/manual.json through templates/help.js), so the document never drifts from the app.
//   node tools/make-guide.mjs           writes docs/guide/how-to.md
//   node tools/make-guide.mjs --check   fails when the document is not what the values give (run by tests/test_help.py)
import fs from "node:fs"; import path from "node:path"; import { ROOT, H, BOOK } from "./help-book.mjs";
const ON = { slide: "Slides", dashboard: "Dashboards", both: "Slides and dashboards" };
const PLACE = { preview: "Preview", present: "Presenting", html: "A downloaded HTML file", deck: "A presentation file", plain: "The PDF report" };
const HOW = { plays: "plays", finished: "stands finished", triggers: "clicks play, the rest stands finished" };
const T = (t) => H.text(t, "en"), out = [];
// a capability that works in several places is written once, under its home chapter (plan step HW3; observation 222): there it says
// where else it is listed and, where the clicks differ, the other place's own steps; the other chapter's part names it after its own
const SPOT = { slide: "On a slide", dashboard: "On a dashboard" }, RAIL = H.rail(BOOK), CH = (id) => BOOK.chapters.find((c) => c.id === id);
const at = (ch, part) => { const c = CH(ch), p = c && c.parts.find((x) => x.id === part); return c ? T(c.title) + (p ? ", " + T(p.title) : "") : ""; };
const stepsOut = (steps) => steps.forEach((s, i) => out.push((i + 1) + ". " + H.fill(T(s.do), s.things.map((x) => "**" + x + "**")) + " " + T(s.see)));
const guests = (ch, part) => ((RAIL.find((c) => c.id === ch) || { groups: [] }).groups.find((g) => g.id === part) || { rows: [] }).rows.filter((r) => r.guest).map((r) => r.e);
const alsoHere = (ch, part) => { const g = guests(ch, part); if (g.length) out.push("**Also here**, each written once in its own chapter: " + g.map((e) => "“" + T(e.title) + "” (" + at(e.ch, e.part) + ")").join("; ") + ".", ""); };
out.push("# How to: the user manual", "", "Every capability of the app with where it is found, how to click and an example. This document is written from the manual's own",
  "values by `node tools/make-guide.mjs`; never edit it by hand. **The app's ? (Help, at the right of the top bar) shows the same, with",
  "the demonstrations: each entry there plays its steps as a film, and Try it opens the real place.**", "");
H.shown(BOOK).forEach((c) => {
  out.push("## " + T(c.title), ""); if (c.about) out.push(T(c.about), "");
  // a part of this chapter that holds only entries written in another chapter is named here too
  const own = c.groups.map((g) => g.id), lent = ((RAIL.find((x) => x.id === c.id) || { groups: [] }).groups).filter((g) => own.indexOf(g.id) < 0);
  c.groups.concat(lent.map((g) => ({ id: g.id, title: g.title, about: g.about, entries: [] }))).forEach((g) => {
   if (g.title) { out.push("### " + T(g.title), ""); if (g.about) out.push(T(g.about), ""); }
   g.entries.forEach((e, i) => {
    out.push((g.title ? "#### " + (g.entries.length > 1 ? (i + 1) + ". " : "") : "### ") + T(e.title), "", T(e.sum), "", "- **Where**: " + T(e.where), "- **On**: " + ON[e.on]);
    if (e.listed) out.push("- **Also listed in**: " + e.listed.map((l) => at(l.ch, l.part)).join("; "));
    const w = H.works(e);
    out.push("", "**Steps**" + (w.pick ? " (" + SPOT[w.home].toLowerCase() + ")" : ""), ""); stepsOut(e.steps); out.push("");
    if (e.alt) Object.keys(e.alt).forEach((k) => { const a = e.alt[k]; out.push("**" + SPOT[k] + "**" + (a.where ? " (" + T(a.where) + ")" : ""), ""); stepsOut(a.steps); out.push(""); });
    if (e.example) out.push("**Example**: " + T(e.example), "");
    if (e.plays) out.push("**What plays where**: " + H.places.filter((k) => e.plays[k]).map((k) => PLACE[k] + ": " + HOW[e.plays[k]]).join("; ") + "." + (e.keeps ? " " + T(e.keeps) : ""), "");
    if (e.try) out.push("**Try it** (in the app): " + (e.try.place === "slide" ? "opens a practice slide in the editing screen and rings the next thing to click." : "shows where to click."), "");
   });
   alsoHere(c.id, g.id);
  });
});
const text = out.join("\n").replace(/\n+$/, "\n"), file = path.join(ROOT, "docs", "guide", "how-to.md");
if (process.argv.includes("--check")) {
  const now = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  if (now !== text) { console.log("docs/guide/how-to.md is not what the manual's values give: run node tools/make-guide.mjs"); process.exit(1); }
  console.log("The guide is the manual's values");
} else { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); console.log("Wrote docs/guide/how-to.md (" + text.length + " characters)"); }
