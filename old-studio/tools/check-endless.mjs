// What moves without an end moves only while it is in view, and without laying the page out (observation 476, step SP4;
// templates/endless.js): node tools/check-endless.mjs (run by tests/test_endless.py; it needs a browser, as the walkthrough does, and
// says so and passes where there is none; the walkthrough's block "SP4" holds the same on the built page). On an empty page with the one
// watcher: an endless animation of a stylesheet, in a root of its own, on a pseudo-element, on a drawing's part and one a script began;
// out of view, back, the page put away and back; what has an end and what somebody else paused; a loop drawn frame by frame. Then every
// endless animation the app's stylesheets write, each moved on its own: none lays anything out.
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), require = createRequire(import.meta.url), T = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8");
let chromium = null; try { chromium = require("playwright").chromium; } catch (e) {}
if (!chromium) { console.log("skipped: no browser to move anything in (the walkthrough's block \"SP4\" holds it where there is one)"); process.exit(0); }
let bad = 0, n = 0; const ok = (c, m, said) => { n++; if (!c) { bad++; console.log("FAIL: " + m + (said !== undefined ? "  (" + JSON.stringify(said) + ")" : "")); } };
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 900, height: 600 } }), errs = []; page.on("pageerror", (e) => errs.push(e.message));
const wait = (ms) => page.waitForTimeout(ms);
await page.setContent(`<!doctype html><body style="margin:0"><style>@keyframes a{50%{transform:translateX(9px)}}.x{width:40px;height:40px;animation:a 4s linear infinite}.end{animation:a 60s linear 3}.ps::after{content:"";display:block;width:9px;height:9px;animation:a 4s linear infinite}
  #low{position:absolute;top:2000px;left:0}.sw:hover{animation:none}</style><div id="top"></div><div id="low"></div></body>`);
await page.addScriptTag({ content: "window.PORTAL={};" + T("endless.js") });
await page.evaluate(() => {
  const put = (at) => { const h = document.createElement("div"), box = document.getElementById(at); h.innerHTML = '<div class="x"></div><div class="ps"></div><svg width="50" height="50"><g class="x"><circle cx="9" cy="9" r="5"/></g></svg><div class="end" style="width:9px;height:9px"></div>'; box.appendChild(h);
    const s = document.createElement("div"); box.appendChild(s); s.attachShadow({ mode: "open" }).innerHTML = "<style>@keyframes a{50%{transform:translateX(9px)}}.x{width:40px;height:40px;animation:a 4s linear infinite}</style><div class='x'></div>";
    const j = document.createElement("i"); j.style.cssText = "display:block;width:9px;height:9px"; box.appendChild(j); PORTAL.endless.take(j.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 4000, iterations: Infinity })); };
  put("top"); put("low");
  window.READ = (at) => { const box = document.getElementById(at), l = box.getAnimations({ subtree: true }).concat(...[...box.querySelectorAll("*")].filter((e) => e.shadowRoot).map((e) => e.shadowRoot.getAnimations())), e = (a) => a.effect.getComputedTiming().iterations === Infinity;
    return { on: l.filter((a) => e(a) && a.playState === "running").length, off: l.filter((a) => e(a) && a.playState === "paused").length, ends: l.filter((a) => !e(a)).map((a) => a.playState).join(), at: l.filter(e).map((a) => Math.round(a.currentTime)) }; };
  window.AWAY = (on) => { Object.defineProperty(document, "visibilityState", { configurable: true, get: () => (on ? "hidden" : "visible") }); document.dispatchEvent(new Event("visibilitychange")); };
});
await wait(300);
const read = (at) => page.evaluate((at) => READ(at), at), near = (a, b, ms) => a.length === b.length && a.every((x, i) => b[i] - x >= -1 && b[i] - x <= ms);
let hi = await read("top"), lo = await read("low");
ok(hi.on === 5 && hi.off === 0, "in view, every endless animation runs: a rule's, a pseudo-element's, a drawing's part, one in a root of its own, one a script began", hi);
ok(lo.on === 0 && lo.off === 5, "out of view, each of the five stands still", lo);
ok(hi.ends === "running" && lo.ends === "running", "what has an end is left alone, in view or not", [hi.ends, lo.ends]);
await wait(400); const lo2 = await read("low"); ok(near(lo.at, lo2.at, 1), "standing still, its clock stands", [lo.at, lo2.at]);
await page.evaluate(() => scrollTo(0, 1800)); await wait(150); const lo3 = await read("low"), hi3 = await read("top");
ok(lo3.on === 5 && near(lo2.at, lo3.at, 400), "in view again it goes on from where it stood", [lo2.at, lo3.at]); ok(hi3.on === 0 && hi3.off === 5, "and what left the view stands still", hi3);
await page.evaluate(() => AWAY(true)); await wait(50); const p1 = await read("low"); await wait(300); const p2 = await read("low");
ok(p1.on === 0 && p1.off === 5 && near(p1.at, p2.at, 1), "the page put away: everything stands still", [p1, p2.at]);
await page.evaluate(() => AWAY(false)); await wait(100); const p3 = await read("low"), h4 = await read("top");
ok(p3.on === 5 && near(p2.at, p3.at, 300) && h4.on === 0, "the page back: what is in view goes on from there, what is not still stands", [p2.at, p3.at, h4.on]);
// somebody else's pause wins: the watcher lets go on only what it paused itself
await page.evaluate(() => { document.querySelector("#low .x").getAnimations()[0].pause(); scrollTo(0, 0); }); await wait(120); await page.evaluate(() => scrollTo(0, 1800)); await wait(120); const q = await read("low");
ok(q.on === 4 && q.off === 1, "one that somebody else paused stays paused when it comes into view", q);
// a loop drawn frame by frame
await page.evaluate(() => { window.L = []; const d = document.createElement("div"); d.id = "lp"; d.style.cssText = "width:9px;height:9px"; document.getElementById("top").appendChild(d); scrollTo(0, 0); window.STOP = PORTAL.endless.loop(d, (ms) => { L.push(ms); }); }); await wait(300);
const l1 = await page.evaluate(() => [L.length, L[L.length - 1]]); await page.evaluate(() => scrollTo(0, 1800)); await wait(100); const l2 = await page.evaluate(() => [L.length, L[L.length - 1]]); await wait(400); const l3 = await page.evaluate(() => [L.length, L[L.length - 1]]);
ok(l1[0] > 5 && l2[0] === l3[0], "a loop draws its frames in view and none out of view", [l1, l2, l3]);
await page.evaluate(() => scrollTo(0, 0)); await wait(100); const l4 = await page.evaluate(() => [L.length, L[L.length - 1], Math.max(...L.slice(1).map((x, i) => x - L[i]))]);
ok(l4[0] > l3[0] && l4[1] - l3[1] < 250 && l4[2] < 200, "in view again it draws on from the moment it stood at", [l3, l4]);
await page.evaluate(() => { AWAY(true); }); await wait(300); await page.evaluate(() => { AWAY(false); }); await wait(100); const l5 = await page.evaluate(() => Math.max(...L.slice(1).map((x, i) => x - L[i])));
ok(l5 < 200, "the page put away and back: its clock did not run on", l5);
await page.evaluate(() => document.getElementById("lp").remove()); await wait(60); const l6 = await page.evaluate(() => L.length); await wait(200); ok((await page.evaluate(() => L.length)) === l6, "its thing gone from the page, it ends");
// a thing whose own movement takes it out of view: the PLACE it moves in says whether it runs, never where it is at this moment (the
// coordinator's review of step SP4). In a frame that cuts what leaves it, begun by a script and by a stylesheet; without a frame, over the
// window's edge, and up from below the fold; in a list that scrolls. Scrolled away with its frame, or its place, it stands still
// (the watcher stands on the page before anything that moves is laid, as in the app and in a file: laid first, what a stylesheet moves could
// begin before the watcher hears it)
await page.setContent(`<!doctype html><body style="margin:0;height:9000px"></body>`);
await page.addScriptTag({ content: "window.PORTAL={};" + T("endless.js") });
await page.evaluate((h) => { document.body.innerHTML = h; }, `<style>@keyframes over{from{translate:-120px 0}to{translate:460px 0}}@keyframes left{from{translate:-300px 0}to{translate:200px 0}}@keyframes up{from{translate:0 0}to{translate:0 -400px}}
  .fr{position:relative;width:400px;height:90px;overflow:hidden}.b{width:60px;height:60px}.over{animation:over .8s linear infinite}.left{animation:left .8s linear infinite}.up{position:absolute;top:760px;left:500px;animation:up .8s linear infinite}.sc{height:100px;width:200px;overflow:auto}</style>
  <div class="fr"><div class="b" id="js"></div></div><div class="fr"><div class="b over" id="css"></div></div><div class="b left" id="edge"></div><div class="b up" id="up"></div><div class="fr" style="width:200px"><div id="host"></div></div>
  <div class="sc"><div style="height:600px"></div><div class="b over" id="list"></div></div>`);
await page.evaluate(() => {
  const h = document.getElementById("host").attachShadow({ mode: "open" }); h.innerHTML = "<style>@keyframes over{from{translate:-120px 0}to{translate:460px 0}}.b{width:60px;height:60px;animation:over .8s linear infinite}</style><div class='b'></div>";
  const j = document.getElementById("js"); PORTAL.endless.take(j.animate([{ translate: "-120px 0" }, { translate: "460px 0" }], { duration: 800, iterations: Infinity }));
  window.X = { js: j, css: document.getElementById("css"), edge: document.getElementById("edge"), up: document.getElementById("up"), root: h.querySelector(".b"), list: document.getElementById("list") };
  window.XS = () => Object.fromEntries(Object.keys(X).map((k) => { const a = X[k].getAnimations()[0]; return [k, a.playState + " " + Math.round(a.currentTime)]; }));
});
await wait(2600); const x1 = await page.evaluate(() => XS()), runs = (o, k) => /^running/.test(o[k]), ms = (o, k) => +o[k].split(" ")[1];
ok(runs(x1, "js") && ms(x1, "js") > 2000, "a script's thing that crosses its frame runs on, however often it leaves it", x1); ok(runs(x1, "css") && ms(x1, "css") > 2000, "a stylesheet's too", x1); ok(runs(x1, "root") && ms(x1, "root") > 2000, "and one in a root of its own, its frame outside it", x1);
ok(runs(x1, "edge") && ms(x1, "edge") > 2000, "without a frame, one that goes over the window's edge comes back", x1); ok(runs(x1, "up") && ms(x1, "up") > 2000, "and one that rests below the fold and rises into view", x1);
ok(!runs(x1, "list"), "one further down a list that scrolls stands still", x1);
await page.evaluate(() => scrollTo(0, 4000)); await wait(200); const x2 = await page.evaluate(() => XS()); await wait(300); const x3 = await page.evaluate(() => XS());
ok(Object.keys(x2).every((k) => /^paused/.test(x2[k]) && x2[k] === x3[k]), "its frame or its place scrolled away, each stands still", [x2, x3]);
await page.evaluate(() => { scrollTo(0, 0); document.querySelector(".sc").scrollTop = 600; }); await wait(1500); const x4 = await page.evaluate(() => XS());
ok(Object.keys(x4).every((k) => runs(x4, k) && ms(x4, k) - ms(x3, k) > 900 && ms(x4, k) - ms(x3, k) < 1700), "back in view each goes on from where it stood, the one in the list too once it is scrolled to", [x3, x4]);
// every endless animation of the stylesheets, one after another: its frames as written, on a box and, where the rule is a drawing's, on a drawing's part
const css = ["shell.css", "styles/portal.css", "styles/gridedit.css"].map(T).join("\n").replace(/\/\*[\s\S]*?\*\//g, ""), names = new Set(), frames = {}, DRAWN = /^(fo|mark)-/;
for (const m of css.matchAll(/animation(?:-name)?:([^;}]+)/g)) if (/infinite/.test(m[1])) for (const w of m[1].split(/[\s,]+/)) names.add(w);
for (const m of css.matchAll(/@keyframes\s+([\w-]+)\s*(\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})/g)) frames[m[1]] = m[2];
const list = [...names].filter((x) => frames[x]).concat(Object.keys(frames).filter((x) => /^mark-/.test(x) && !names.has(x)));
ok(list.length >= 14 && list.some((x) => DRAWN.test(x)), "the stylesheets' endless animations are found (14 since step CL8: the shimmer of a page that waits and the Footprint page's pulse left with the built-in pages; 16 since step CL7)", list.length);
const pg = await browser.newPage({ viewport: { width: 900, height: 600 } }), cdp = await pg.context().newCDPSession(pg); await cdp.send("Performance.enable");
const lays = async () => (await cdp.send("Performance.getMetrics")).metrics.find((x) => x.name === "LayoutCount").value;
for (const k of list) {
  await pg.setContent("<!doctype html><style>@keyframes z" + frames[k] + ".z{animation:z .4s linear infinite}</style>" + (DRAWN.test(k) ? '<svg width="90" height="90"><g class="z"><circle cx="40" cy="40" r="9"/></g></svg>' : '<div class="z" style="width:60px;height:30px">Words</div>')); await pg.waitForTimeout(250);
  const a = await lays(); await pg.waitForTimeout(140); const d = (await lays()) - a; ok(d <= 1, k + " moves without a layout", d);
}
ok(errs.length === 0, "no script error", errs);
await browser.close();
console.log(bad ? bad + " of " + n + " failed" : "all passed (" + n + ")"); process.exit(bad ? 1 : 0);
