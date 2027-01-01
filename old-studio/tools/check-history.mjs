// One Undo (plan step OL3; the owner's observation 253: "one history per open document, the same on slides and dashboards"):
// node tools/check-history.mjs
// templates/history.js (PORTAL.history) is pure: no page, no screen. Read here alone it must keep a line of steps (fifty), take a burst
// of one key as one step, give a step back and again, cut Redo at a new step, keep a mark right when the oldest step falls out, give
// up everything since a mark and drop the last step. It also holds that the code keeps no second stack: the editing screen and the
// engine of a dashboard each make their line here and keep no array of steps of their own.
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8");
const script = (name) => execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", name], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 });
const J = JSON.stringify, SRC = read("templates", "history.js"), CODE = SRC.replace(/^\s*\/\/.*$/gm, "");
const W = {}; new Function("window", "globalThis", SRC)(W, W); const H = W.PORTAL.history;

// 1. values only
check(!/\b(document|localStorage|querySelector|addEventListener|getComputedStyle|Math\.random)\b/.test(CODE), "the rule names no page, no screen, no store and no chance");
check(H && typeof H.make === "function" && H.LIMIT === 50 && H.BURST === 900, "PORTAL.history.make; fifty steps; a burst is 900 ms");

// 2. a line: steps taken back and given again, in order; Redo cut by a new step
{
  const L = H.make(); let now = "a";
  const step = (to, o) => { const took = L.push(now, o); now = to; return took; };
  check(J(L.can()) === J({ undo: false, redo: false }) && L.undo("x") === null && L.redo("x") === null && L.top() === null && L.next() === null, "an empty line gives nothing back and nothing again");
  step("b"); step("c"); step("d");
  const u1 = L.undo(now); now = u1; const u2 = L.undo(() => now); now = u2;
  check(u1 === "c" && u2 === "b" && L.size() === 1 && J(L.can()) === J({ undo: true, redo: true }) && L.next() === "c", "Undo gives the states back, the last first; what stood is kept for Redo (a function is asked for it)", J([u1, u2, L.size()]));
  const r1 = L.redo(now); now = r1;
  check(r1 === "c" && L.size() === 2 && L.top() === "b", "Redo gives the step again", J([r1, L.size(), L.top()]));
  step("e");
  check(!L.can().redo && L.redo(now) === null && L.top() === "c", "a new step cuts Redo");
  L.undo(now); L.cut(); check(!L.can().redo, "Redo cut from outside (a change made elsewhere on the same line)");
  L.clear(); check(L.size() === 0 && !L.can().undo && !L.can().redo, "a line cleared is empty");
}

// 3. a burst: the same key within 900 ms is one step; another key, a later change, a calm line or a plain step is its own
{
  const L = H.make(), at = (t, k) => L.push("s" + t, { burst: k, now: t });
  const a = at(0, "f.fill"), b = at(500, "f.fill"), c = at(1300, "f.fill"), d = at(1400, "f.ln"), e = at(1500, "f.ln"), f = at(2500, "f.ln");
  check(a && !b && !c && d && !e && f && L.size() === 3, "a burst of one key is one step, and it lasts while its changes follow within 900 ms; another key is another step", J([a, b, c, d, e, f, L.size()]));
  L.push("x", { burst: "k", now: 5000 }); L.calm(); const g = L.push("y", { burst: "k", now: 5100 });
  L.push("p", { burst: "k", now: 6000 }); L.push("plain"); const h = L.push("q", { burst: "k", now: 6100 });
  L.push("m", { burst: "k", now: 9000 }); L.undo("n"); const i = L.push("o", { burst: "k", now: 9100 });
  check(g && h && i, "a calm line, a plain step between and a step taken back each end the burst", J([g, h, i]));
  let asked = 0; const L2 = H.make(); L2.push(() => { asked++; return "s"; }, { burst: "k", now: 0 }); L2.push(() => { asked++; return "t"; }, { burst: "k", now: 100 });
  check(asked === 1 && L2.top() === "s", "a state handed as a function is asked only when a step is taken", String(asked));
}

// 4. fifty steps; a mark stays right when the oldest falls out; everything since a mark given up; the last step dropped
{
  const L = H.make(); for (let i = 0; i < 49; i++) L.push("s" + i);
  const m = L.mark(); L.push("typed-before"); L.push("s50"); L.push("s51");
  check(L.size() === 50 && L.since(m) === 3, "fifty steps are kept; a mark counts the steps since", J([L.size(), L.since(m)]));
  const s = L.back(m);
  check(s === "typed-before" && L.size() === 47 && !L.can().redo && L.since(m) === 0 && L.back(m) === null, "everything since a mark is given up and the state that stood there comes back, also after the oldest steps fell out", J([s, L.size()]));
  const d = L.drop(); check(d === "s48" && L.size() === 46 && !L.can().redo, "the last step dropped leaves no Redo", J([d, L.size()]));
  const S = H.make({ limit: 3 }); ["a", "b", "c", "d"].forEach((x) => S.push(x)); check(S.size() === 3 && S.undo("e") === "d" && S.undo("d") === "c" && S.undo("c") === "b" && S.undo("b") === null, "a line of another length keeps that many");
  let told = 0; const T = H.make({ change: () => { told++; } }); T.push("a"); T.undo("b"); T.redo("a"); T.cut(); T.clear(); check(told === 4, "whoever listens is told of each change of the line", String(told));
}

// 4b. what was just done has its Undo beside what is said of it (step EN9): the line a step was taken on a moment ago, by its document's own Undo
{
  let n = 0; const L = H.make({ back: () => { n++; } }), bare = H.make(), how = []; H.moved = (l, h) => { if (l === L) how.push(h); };
  L.push("a", { now: 1000 }); const a = H.just(1500), late = H.just(1801); if (a) a.back();
  check(a && a.line === L && n === 1 && late === null, "`just` names the line of a step taken within 800 ms, with its Undo; later it names none", J([!!a, n, late]));
  L.push("b", { now: 2000, burst: "k" }); L.push("c", { now: 2700, burst: "k" }); check(!!H.just(3400), "a burst's last change counts as the moment");
  L.undo("d"); check(H.just(3400) === null && J(how) === J(["push", "push", null]), "a step taken back is not something just done; whoever says it is told how the line moved", J(how));
  L.push("e", { now: 4000 }); bare.push("f", { now: 4100 }); const c = H.just(4200); check(c && c.line === L, "a line with no `back` offers no Undo");
  H.moved = null;
}

// 5. no second stack: the editing screen and a dashboard's engine each make their line here
{
  const ed = script("editor.js"), wg = script("views/lib/widgets.js") + script("../../packages/ground-words/src/plot-whether-less-measure.ts") + script("../../packages/ground-counting/src/ledger.ts") + script("views/lib/widgets-ledger-figure-asked-once.js") + script("../../packages/ground-counting/src/columns.ts") + script("views/lib/widgets-columns-lines-added.js") + script("../../packages/ground-counting/src/figures.ts") + script("views/lib/widgets-figures-rules-right.js") + script("../../packages/ground-counting/src/order.ts") + script("views/lib/widgets-order-members-stand.js") + script("views/lib/widgets-plot-whether-less-measure.js") + ["beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"].map((f) => script("../../packages/ground-counting/src/" + f + ".ts") + script("views/lib/widgets-" + f + ".js")).join("");
  check(/E\.line = LB\.line = LB\.line \|\| P\.history\.make\(\{ back: /.test(ed) && (ed.match(/P\.history\.make\(\{ back: /g) || []).length === 1 && !/E\.undo\b|E\.redo\b|E\.burstAt/.test(ed.replace(/E\.undoB|E\.redoB/g, "")), "the editing screen keeps one line made here (`E.line`; handed on where the slide in hand is opened afresh after a replacement, step PS1) and no array of steps");
  check(/LINE = PORTAL\.history\.make\(\{ back: /.test(wg) && !/\bundos\b|\bredos\b|\bfxLast\b/.test(wg), "a dashboard's engine keeps one line made here (`LINE`) and no array of steps");
  const sh = script("shell.js") + script("shell-keeping-rules.js");
  check(/HIST = \{ ctx: "", line: PORTAL\.history\.make\(\{ back: /.test(sh) && !/HIST\.(undo|redo)\b/.test(sh), "the shell's line of what is done with a presentation's slides is made here too");
  check(!/state\.hist\b/.test(wg), "the engine's older line, written and never read, is gone");
  const page = read("templates", "shell.html");
  check(page.indexOf('id="shell-history" data-part') > 0 && page.indexOf('id="shell-history"') < page.indexOf('id="view-lib-kpi"') && page.indexOf('id="shell-history"') < page.indexOf('id="shell-editor"'), "the page carries the rule before the engine and the editing screen, and a file of the portal carries it too");
}
// 5b. the words typed into a thing, let go (step FX30): their steps follow the step they are part of, count as one of the line's length, and what was taken back is on Redo
{
  const L = H.make({ limit: 3 }), W0 = H.make({ limit: 500 }); ["", "one ", "one two "].forEach((s) => W0.push(s)); let now = "one two three"; now = W0.undo(now); const A = W0.all();
  check(now === "one two " && J(A) === J({ undos: ["", "one "], redos: ["one two three"] }), "a line says the states it holds, as they lie", J(A));
  L.push("a"); L.push("before"); L.words(["w1", "w2", "w3", "w4", "w5", "w6"], ["r2", "r1"]); check(L.size() === 8 && L.next() === "r1", "a run of words lies on its step, however long", J(L.all()));
  let s = L.redo("now"); check(s === "r1" && L.redo(s) === "r2" && L.redo("r2") === null, "what was taken back is given again in order"); s = L.undo("r2"); s = L.undo(s); check(s === "now" && L.undo(s) === "w6" && L.redo("w6") === "now", "and taken back again");
  L.push("b"); check(L.all().undos[0] === "a", "three steps, words and all, are within a length of three"); L.push("c"); L.push("d"); check(J(L.all().undos) === J(["b", "c", "d"]), "the oldest step goes with the words that are part of it", J(L.all().undos));
  const E1 = H.make(); E1.words([], ["whole", "part"]); check(E1.size() === 0 && E1.next() === "part" && E1.redo("none") === "part" && E1.size() === 1, "words all taken back leave nothing to undo and all to give again");
  E1.words([], []); check(E1.next() === "whole", "nothing typed changes nothing");
}
// 6. a state as a list of changes (plan step OL-2p; the owner's observations 277 and 307): a picture shares the text of what did not
// change with the picture before it, `changed` names what differs, and no document keeps itself whole in a step
{
  const big = "x".repeat(200000), th = (o) => JSON.stringify(o);
  const a = H.picture({ "s/a": th({ id: "a", x: 1 }), "s/pic": th({ id: "pic", src: big }) }, th({ objs: ["a", "pic"] }));
  const b = H.picture({ "s/a": th({ id: "a", x: 2 }), "s/pic": th({ id: "pic", src: big }) }, th({ objs: ["a", "pic"] }), a);
  const ch = H.changed(a, b);
  check(J(ch) === J({ keys: ["s/a"], rest: false }) && J(H.changed(a, a)) === J({ keys: [], rest: false }), "between two pictures only the thing that changed is named, and the rest only when it differs", J(ch));
  const c = H.picture({ "s/pic": th({ id: "pic", src: big }), "s/n": th({ id: "n" }) }, th({ objs: ["pic", "n"] }), b), ch2 = H.changed(b, c);
  check(ch2.rest && ch2.keys.sort().join() === "s/a,s/n", "a thing removed and a thing added are both named, and the order (the rest) differs", J(ch2));
  // fifty steps of a slide that holds a picture: the picture's text is held once (the very same text in every step)
  const L = H.make(); let last = a; const pics = [a];
  for (let i = 0; i < 60; i++) { const n = H.picture({ "s/a": th({ id: "a", x: i }), "s/pic": th({ id: "pic", src: big }) }, th({ objs: ["a", "pic"] }), last); L.push(last); last = n; pics.push(n); }
  let own = 0, seen = new Set(); let s = L.undo(last); const steps = [s]; for (let i = 0; i < 49; i++) { const x = L.undo(s); if (!x) break; steps.push(x); s = x; }
  steps.forEach((st) => { Object.keys(st.p).forEach((k) => { if (!seen.has(st.p[k])) { seen.add(st.p[k]); own += st.p[k].length; } }); });
  check(steps.length === 50 && own < big.length + 50 * 200 && pics.every((x) => x.p["s/pic"] === a.p["s/pic"]), "fifty steps of a slide with a picture on it hold the picture's text once, and each step only what it changed", J([steps.length, own]));
  check(J(H.changed(null, a).keys.sort()) === J(["s/a", "s/pic"]) && H.changed(null, a).rest && H.picture({ k: 1 }, null).r === "", "no picture before: everything is named; a rest left out is empty");
  const ed = script("editor.js"), wg = script("views/lib/widgets.js") + script("../../packages/ground-words/src/plot-whether-less-measure.ts") + script("../../packages/ground-counting/src/ledger.ts") + script("views/lib/widgets-ledger-figure-asked-once.js") + script("../../packages/ground-counting/src/columns.ts") + script("views/lib/widgets-columns-lines-added.js") + script("../../packages/ground-counting/src/figures.ts") + script("views/lib/widgets-figures-rules-right.js") + script("../../packages/ground-counting/src/order.ts") + script("views/lib/widgets-order-members-stand.js") + script("views/lib/widgets-plot-whether-less-measure.js") + ["beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"].map((f) => script("../../packages/ground-counting/src/" + f + ".ts") + script("views/lib/widgets-" + f + ".js")).join(""), code = (t) => t.replace(/^\s*\/\/.*$/gm, "");
  check(/P\.history\.picture\(parts, JSON\.stringify\(lite\), before\)/.test(ed) && /E\.lastPic = picOf\(E\.doc, E\.lastPic\)/.test(ed) && !/doc: JSON\.stringify\(E\.doc\)/.test(ed) && !/E\.doc = JSON\.parse\(s\.doc\)/.test(ed), "the editing screen's state is a picture: no step keeps the whole document as one text");
  check(/PORTAL\.history\.picture\(parts, JSON\.stringify\(lite\), LASTPIC\)/.test(wg) && !/backTo\(JSON\.parse\(/.test(wg) && /backTo\(stateOf\(/.test(wg), "a dashboard's state is a picture too, given back as values by `stateOf`");
  check(/function drawPart\(also\)/.test(ed) && /refresh\(\{ quiet: o\.quiet, part: true \}\)/.test(ed) && /function restore\(s\) \{\s*docPut\(s\.pic\);/.test(ed) && /refresh\(\{ part: true \}\); keep\(\); return;/.test(code(ed)), "a change and a step taken back ask the stage for the part that changed (`drawPart`), which falls back to the whole redraw");
}
// a figure changed in the window Edit the figures is a step of the screen's one line (step HF9, point F440): the window hands the figures before and after to the
// place that asked, the editing screen puts them on its line as it puts a visit of the notes, and Undo and Redo read them in again by the rule that keeps them
{
  const win = read("templates", "views", "lib", "widgets", "window.js"), draw = read("templates", "editor", "drawing.js"), head = read("templates", "editor", "head.js");
  check(/done\(r, back \? g : JSON\.parse\(was\), back \? JSON\.parse\(was\) : g\)/.test(win), "the window Edit the figures hands the figures before and after to the place that asked");
  check(/e\.figures\(x\.from, wgRoot\(\), function \(r, was, now\)/.test(draw) && /pushUndo\(\{ fg: \{ from: x\.from, was: was, now: now \} \}\)/.test(draw), "a slide's chart puts them on the screen's line as one step");
  check(/if \(top && top\.fg\) \{ E\.line\.undo\(top\); fgStep\(top\.fg, "was"\)/.test(head) && /if \(top && top\.fg\) \{ E\.line\.redo\(top\); fgStep\(top\.fg, "now"\)/.test(head) && /pg\.retype\(id, s\[way\]\)/.test(head), "Undo reads the figures before in again, Redo the changed ones, by the rule that keeps them");
  const L = H.make({}), fg = { fg: { from: "page-x", was: [["a"]], now: [["b"]] } }; L.push({ pic: 1 }); L.push(fg);
  check(L.top() === fg && L.undo(fg) === fg && L.next() === fg && L.redo(fg) === fg && L.top() === fg && L.size() === 2, "the step is taken back and given again as itself, one step, the steps before it untouched");
}

console.log(bad ? "\n" + bad + " FAILED" : "\nAll of the one Undo's rules hold");
process.exit(bad ? 1 : 0);
