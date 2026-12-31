// Before and after the step, a step's own seconds and a note for the presenter, a dashboard's steps played by themselves (plan step ST4;
// the owner's observation 174: "S5 what came before and what comes after (trail, build up), S6 a step's own pace and a note for the
// presenter"), and the Steps and Controllers windows' cards (plan step SG1; observation 175: "like Living blocks with the preview, and then
// you select that"). Pure: the canvas's one step rule (`step`, the strip's cleaning), the dashboard's (PORTAL.dsteps), the file's notes
// pages (PORTAL.deckfile.notesText, notesPage, notesMaster) and the register's galleries (PORTAL.register.gallery), read here in Node with
// nothing of a browser. Run by tests/test_steps4.py.
//   node tools/check-steps4.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { load } from "./check-canvas.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra && !ok ? "  (" + extra + ")" : "")); };
globalThis.PORTAL = globalThis.PORTAL || {};
new Function("window", fs.readFileSync(path.join(ROOT, "templates", "homeplan.js"), "utf8"))(globalThis);
new Function(fs.readFileSync(path.join(ROOT, "templates", "motion.js"), "utf8"))();
const C = load(), J = (x) => JSON.stringify(x);
const W = path.join(ROOT, "templates", "views", "lib", "widgets");
new Function("PORTAL", fs.readFileSync(path.join(W, "tabs.js"), "utf8"))(globalThis.PORTAL);
new Function("PORTAL", fs.readFileSync(path.join(W, "dsteps.js"), "utf8"))(globalThis.PORTAL);
new Function(fs.readFileSync(path.join(ROOT, "templates", "deckfile.js"), "utf8"))();
new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "register-json-sentence-patterns-names.js"), "utf8"))(globalThis, globalThis);
new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "register-descriptions.js"), "utf8"))(globalThis, globalThis); new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "register.js"), "utf8"))(globalThis, globalThis);
const D = globalThis.PORTAL.dsteps, F = globalThis.PORTAL.deckfile, R = globalThis.PORTAL.register;

// 1. Trail and Build up: new words of the strip's `out`, answered by the one step rule
check(J(C.OUTS.slice(0, 5)) === J(["dim", "hide", "stay", "trail", "build"]) && C.TRAIL === 0.3, "five words of what the others do: Dimmed, Hidden, As they are, Trail, Build up (and, since plan step ST7, Spotlight after them); a trail's one faintness, 30 per cent");
const things = [{ id: "a", shows: ["s1"] }, { id: "b", shows: ["s2"] }, { id: "c", shows: ["s3"] }, { id: "d" }, { id: "e", shows: ["s1", "s3"] }, { id: "f", shows: ["s3"], en: 1 }];
const st = (at, out) => C.step({ order: ["s1", "s2", "s3"], things, at, out }).ways;
check(J(st("s2", "trail")) === J({ a: "faint", b: "lit", c: "hide", d: "", e: "faint", f: "hide" }), "Trail: a thing of a step already past is faint, one of a step to come not there yet, one in no step as it is; one between two of its steps stays faint", J(st("s2", "trail")));
check(J(st("s2", "build")) === J({ a: "", b: "lit", c: "hide", d: "", e: "", f: "hide" }), "Build up: what came before stands as it is, what comes after is not there yet", J(st("s2", "build")));
check(J(st("s1", "trail")) === J({ a: "lit", b: "hide", c: "hide", d: "", e: "lit", f: "hide" }) && J(st("s3", "build")) === J({ a: "", b: "", c: "lit", d: "", e: "lit", f: "lit" }), "the first step holds back everything after it; the last shows every step before it");
check(Object.values(st(null, "trail")).every((w) => w === "") && J(st("s2", "dim")) === J({ a: "dim", b: "lit", c: "dim", d: "", e: "dim", f: "hide" }), "no step chosen: everything as it is; Dimmed as before");
const S = (objs) => C.clean({ v: 1, slides: { st0001: { objs } } }, "slide").slides.st0001.objs;
const strip = (o) => Object.assign({ id: "o0000st1", k: "steps", x: 0, y: 0, w: 9, h: 0.45, steps: [{ id: "s1" }, { id: "s2" }] }, o);
check(S([strip({ out: "trail" })])[0].out === "trail" && S([strip({ out: "build" })])[0].out === "build" && !("out" in S([strip({ out: "dim" })])[0]) && !("out" in S([strip({ out: "wild" })])[0]), "the strip keeps Trail and Build up; Dimmed is not written; an unknown word is Dimmed");

// 2. a step's own seconds and its note
const k2 = S([strip({ s: 3, steps: [{ id: "s1", s: 0.2, nt: "  Open <b>with</b>\u0007 the year  " }, { id: "s2", s: 6.04, nt: "x".repeat(900) }, { id: "s3", s: "a", nt: 5 }] })])[0];
check(k2.steps[0].s === 1 && k2.steps[1].s === 6 && !("s" in k2.steps[2]) && k2.s === 3, "a step's own seconds are kept within the strip's limits (1 to 60 since plan step ST8), a tenth at most; none said: the strip's", J(k2.steps));
check(/^Open\s+b\s+with\s+\/b\s+the year$/.test(k2.steps[0].nt), "a note is plain words: no markup, no control characters", J(k2.steps[0].nt));
check(k2.steps[1].nt.length === C.STEP_NT && !("nt" in k2.steps[2]), "a note holds 400 characters at most; one that is no words is not kept");

// 3. a dashboard's strip: Play the flow and its seconds kept, a step's own seconds and note, Trail and Build up
const arr = { items: [{ id: "t1", shows: ["sa"] }, { id: "t2", shows: ["sb"] }], steps: { steps: [{ id: "sa" }, { id: "sb" }] } };
// (since plan step AF-B a change is made on the strip handed as a thing, as the slide's code does, and kept by `keep`)
const chg = (x, fn) => { const q = D.thing(x); fn(q); return D.keep(x, q); };
const a1 = chg(arr, (q) => { q.play = 1; q.s = 4; }), a2 = chg(a1, (q) => { q.steps[1].s = 7; q.steps[0].nt = "Start here"; });
check(a1.steps.play === 1 && a1.steps.s === 4 && D.strip({ steps: [{ id: "sa" }], play: 1, s: 4 }).play === 1 && D.strip({ steps: [{ id: "sa" }], play: 1, s: 4 }).s === 4, "a dashboard's strip keeps Play the flow and its seconds (they were dropped before)", J(a1.steps));
check(a2.steps.steps[1].s === 7 && a2.steps.steps[0].nt === "Start here" && a2.steps.s === 4 && typeof D.secs === "undefined", "a dashboard's step keeps its own seconds and its note; how long a step stays is the one player's to say (plan step AF-B2: its own, else the strip's, else 2.5, read from the strip as drawn)", J(a2.steps));
check(chg(a2, (q) => { delete q.steps[1].s; }).steps.steps[1].s === undefined && chg(arr, (q) => { q.steps[0].html = 3; }) === arr, "a step's own seconds given back; a value the canvas does not know changes nothing");
check(chg(arr, (q) => { q.out = "trail"; }).steps.out === "trail" && chg(arr, (q) => { q.out = "build"; }).steps.out === "build" && J(D.show(chg(arr, (q) => { q.out = "trail"; }), "sb", "").ways) === J({ t1: "faint", t2: "lit" }), "a dashboard's tiles take Trail and Build up by the canvas's one rule", J(D.show(chg(arr, (q) => { q.out = "trail"; }), "sb", "").ways));
check(chg(a1, (q) => { delete q.play; }).steps.play === undefined && chg(arr, (q) => { q.s = 2.5; }).steps.s === undefined, "Play the flow switched off, the usual seconds: nothing written");

// 4. the notes pages of a presentation file
const t1 = F.notesText("Welcome everyone.", [{ name: "The year", nt: "Open with the year" }, { nt: "" }, { name: "", nt: "Close on the plan" }]);
check(t1 === "Welcome everyone.\n\nStep 1 · The year: Open with the year\n\nStep 3: Close on the plan", "a slide's notes page: the slide's notes, then each step's note by step, in order", J(t1));
check(F.notesText("", [{ nt: "One" }, { nt: "Two" }], 1) === "Step 2: Two" && F.notesText("", [], undefined) === "" && F.notesText(null, null) === "", "a slide per step: that step's note alone; nothing to say: nothing");
const np = F.notesPage("A < B & C\n\nNext", "slide4.xml"), nm = F.notesMaster();
check(/<p:notes\b/.test(np.xml) && /<a:t>A &lt; B &amp; C<\/a:t>/.test(np.xml) && (np.xml.match(/<a:p>/g) || []).length === 3 && /type="body" idx="1"/.test(np.xml) && /type="sldImg"/.test(np.xml) && /Target="\.\.\/slides\/slide4\.xml"/.test(np.rels) && /notesMaster1\.xml/.test(np.rels),
  "a notes page is the format's own: the slide's picture, the notes' body a paragraph a line, its words escaped, joined to its slide and the notes master", np.xml.slice(0, 300));
check(/<p:notesMaster\b/.test(nm.xml) && /<p:clrMap /.test(nm.xml) && /theme2\.xml/.test(nm.rels), "one notes master with its colour map and a theme of its own");

// 5. the galleries' cards, made from the register alone
const reg = R.take(JSON.parse(fs.readFileSync(path.join(ROOT, "templates", "register.json"), "utf8")));
const gs = R.gallery(reg, "steps", "en"), gc = R.gallery(reg, "controllers", "fr");
check(gs[0].id === "block:steps" && gs.filter((c) => c.kind === "enter").length === 8 && J(gs.filter((c) => c.kind === "follow").map((c) => c.key)) === J(["after", "lap", "together"]) && J(gs.filter((c) => c.kind === "out").map((c) => c.key)) === J(["dim", "hide", "stay", "trail", "build", "spot"]) && J(gs.filter((c) => c.kind === "pace").map((c) => c.key)) === J(["secs", "note", "play"]),
  "the Steps window's cards: the plain strip first, the eight entrances, the three ways of following, before and after (Trail, Build up among them; Spotlight since plan step ST7), a step's seconds, its note, Play by itself", J(gs.map((c) => c.id)));
check(J(gc.map((c) => c.key)) === J(["slider", "dial", "play", "chips", "switch", "stepper", "range", "drop", "list", "pad", "knob"]) && gc[4].name === "Bascule Comparer" && gc[5].line && gc[0].name === "Curseur" && gs.every((c) => c.name && c.line && c.preview && c.preview.beats.length) && gs.filter((c) => c.id === "out:trail")[0].line === "A trail keeps the path faint and holds back what is next.",
  "the Controllers window's eleven cards (a Compare switch and a Stepper since plan step CT2; a range, a dropdown, a list since CT3; a pad and a knob since CT6), in the language asked; every card a name, a line and a preview; Trail says the owner's words");
const more = R.take({ caps: reg.caps.concat([{ id: "look:later", kind: "look", words: { en: { name: "Later", line: "Comes later." }, fr: { name: "Plus tard" }, es: { name: "Más tarde" } }, preview: { on: "slide", beats: [{ t: 0, a: "show" }] }, gal: "steps" }]) });
check(R.gallery(more, "steps", "en").slice(-1)[0].id === "look:later" && !R.gallery(more, "controllers").some((c) => c.id === "look:later") && R.gallery(reg, "nothing").length === 0, "a capability described later with `gal` is a card of that window with no code changed; an unknown window has none");
check(R.clean({ id: "out:x", kind: "out", words: { en: { name: "X", line: "<b>a</b>" }, fr: { name: "X" }, es: { name: "X" } }, gal: "everywhere" }).gal === undefined, "a description names only a window there is");

console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
