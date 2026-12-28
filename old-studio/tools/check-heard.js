// An error of the page is a red in every check that walks the app (step HF1, the fault F323: at + and a figure a dashboard went blank, and
// what pressed it was not looked at): node tools/check-heard.js
// The walk (tools/check-served.js, a block alone by tools/check-block.js) hears every page of every browser it opens, also one a block gave no
// ear of its own, one of `browser.newPage` and a window a page opens; a point's press (tools/points.js) hears every page of its browser and
// names the error also where the press stopped. Each is run here as it is used: the walk with blocks of this check's own, whose pages throw,
// and the points on a copy of the test page that throws. A quiet page stays green. The one ear is tools/heard.js. Needs Node, Playwright and its browser (tests/test_heard.py).
"use strict";
const fs = require("fs"), path = require("path"), os = require("os"), cp = require("child_process");
const ROOT = path.join(__dirname, ".."), DIR = fs.mkdtempSync(path.join(os.tmpdir(), "heard-")), J = JSON.stringify;
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || said == null ? "" : "  (" + said + ")")); if (!ok) bad++; };
const run = (args, env) => { const r = cp.spawnSync("node", args, { cwd: ROOT, encoding: "utf8", env: Object.assign({}, process.env, env), timeout: 600000 }); return { code: r.status, out: String(r.stdout) + String(r.stderr) }; };
const THROW = (p, word) => "await " + p + ".evaluate((w) => { setTimeout(() => { throw new Error(w); }, 0); }, " + J(word) + "); await " + p + ".waitForTimeout(400);";

// ---- the walk: three blocks of this check's own, put before the walk's end
const WALK = fs.readFileSync(path.join(__dirname, "check-served.js"), "utf8"), END = "  // ---- the walk's end", OWN = [
  "  // ---- heard one: a page of a context, with no ear of its own",
  '  { const c = await browser.newContext({ viewport: { width: 400, height: 300 } }), p = await c.newPage(); await p.goto("about:blank"); ' + THROW("p", "heard-one") + ' check(true, "heard one: the block saw nothing wrong itself"); await c.close(); }',
  "  // ---- heard two: a page of the browser, and a window it opens",
  '  { const p = await browser.newPage(); await p.goto("about:blank"); const [w] = await Promise.all([p.context().waitForEvent("page"), p.evaluate(() => { window.open("about:blank"); })]); ' + THROW("w", "heard-two") + ' check(true, "heard two: the block saw nothing wrong itself"); await p.context().close(); }',
  "  // ---- heard three: a quiet page",
  '  { const c = await browser.newContext(), p = await c.newPage(); await p.goto("about:blank"); await p.waitForTimeout(200); check(true, "heard three: nothing wrong"); await c.close(); }',
  "  // ---- heard four: a seed script of the check's own reads the storage of the blank document a page starts with",
  '  { const c = await browser.newContext(); await c.addInitScript(() => { localStorage.getItem("heard"); }); const p = await c.newPage(); await p.goto("about:blank"); await p.waitForTimeout(300); check(true, "heard four: nothing wrong"); await c.close(); }',
  "  // ---- heard: the end"];
check(WALK.split(END).length === 2 && /check\(heard\.length === 0, "no error of the page on any page of the walk"/.test(WALK.split(END)[1]), "the whole walk ends on what every page said");
const src = path.join(DIR, "walk.js"); fs.writeFileSync(src, WALK.replace(END, OWN.join("\n") + "\n" + END));
const block = (i) => run(["tools/check-block.js", OWN[i].trim(), OWN[i + 2].trim()], { WALK_SRC: src });
{ const E = require("./heard.js"), refused = "Failed to read the 'localStorage' property from 'Window': Access is denied for this document.", err = (m, trail) => ({ message: m, stack: "SecurityError: " + m + "\n" + trail });
  check(E.own(err(refused, "    at <anonymous>:6:7\n    at <anonymous>:7:7")) && !E.own(err(refused, "    at read (https://portal.test/index.html:9:3)\n    at <anonymous>:1:1")) && !E.own(err(refused, "    at about:blank:4:2")) && !E.own(err("x is not defined", "    at <anonymous>:6:7")),
    "left out is one thing alone: the storage refused to a script with no address; the same from a page's own script, and any other error, is heard"); }
{ const a = block(0), b = block(2), c = block(4), d = block(6);
  check(d.code === 0 && /Block passed/.test(d.out), "a seed script of the check's own, refused the storage of a blank document, is no error of the app", d.out.slice(-300));
  check(a.code === 1 && /FAILED: an error of the page: heard-one/.test(a.out), "a block is red where a page it gave no ear throws", a.out.slice(-300));
  check(b.code === 1 && /FAILED: an error of the page: heard-two/.test(b.out), "and where a window opened by a page of the browser throws", b.out.slice(-300));
  check(c.code === 0 && /Block passed/.test(c.out), "a block whose pages are quiet passes", c.out.slice(-300)); }

// ---- a point's press: the test page, and a copy of it that throws as it opens
const raw = require("./whole.js").whole(require("./testpage.js").file()), at = raw.lastIndexOf("</body>"), page = path.join(DIR, "index.html"), list = path.join(DIR, "points.json");
fs.writeFileSync(page, raw.slice(0, at) + '<script>setTimeout(function () { throw new Error("heard-point"); }, 0);</script>' + raw.slice(at));
fs.writeFileSync(list, J({ files: {}, latest: [], points: [{ id: "H1", what: "a press that meets nothing wrong", state: "work", step: 0, press: ["go home"] }, { id: "H2", what: "a press that stops", state: "work", step: 0, press: ["go home", "click css #heard-not-there"] }] }));
const press = (pg) => { const r = run(["tools/points.js", "H", "--list", list, "--pics", path.join(DIR, "pics"), "--json"].concat(pg ? ["--page", pg] : [])); let v = {}; try { v = JSON.parse(r.out.trim().split("\n").pop()).points || {}; } catch (e) {} return { code: r.code, v, out: r.out }; };
{ const t = press(page), q = press(null), h1 = t.v.H1 || {}, h2 = t.v.H2 || {}, q1 = q.v.H1 || {};
  check(at > 0 && t.code === 1 && h1.ok === false && /^an error of the page: heard-point/.test(h1.said || ""), "a point whose press meets nothing wrong is red where the page throws", (h1.said || t.out).slice(-300));
  check(h2.ok === false && /stopped at line 2/.test(h2.said || "") && /an error of the page: heard-point/.test(h2.said || ""), "and where the press stops, the error of the page is named too", (h2.said || t.out).slice(-300));
  check(q1.ok === true && !q1.said, "on the page as it is built the same press is green", (q1.said || q.out).slice(-300)); }
fs.rmSync(DIR, { recursive: true, force: true });
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
