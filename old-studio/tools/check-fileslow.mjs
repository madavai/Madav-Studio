// A page that is drawn before all of it has come (step HF11, point F588): node tools/check-fileslow.mjs [part of the parts: file, app]
// A presentation with a filled map on its first slide and on a later one, a map of bubbles, a pivot table, an icon and a shape is downloaded as
// a page (HTML) and sent as a slow line sends it: cut off before and in the middle of each block that stands after its shell. While it is held,
// nothing says that something is not part of the file; let go, every slide, the strip beside it, a cover and the show stand as in the file sent whole.
// The app itself the same: a slide and a dashboard that show such a map, opened first, the borders still to come.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url), { chromium } = require("playwright"), T = require("./testpage.js"), WD = require("./walkdash.js"), J = JSON.stringify;
const PARTS = process.argv.slice(2), only = (k) => !PARTS.length || PARTS.includes(k), PAGE = process.env.PAGE ? path.resolve(process.env.PAGE) : T.file(), app = fs.readFileSync(PAGE, "utf8");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const browser = await chromium.launch(), NONE = /not part of this file|has no data|undefined|NaN/;
// one address a sending: the text up to `at`, and the rest once it is let go
async function sent(text, at) {
  let go; const gate = new Promise((ok) => { go = ok; });
  const s = http.createServer(async (q, r) => { if (q.url.split("?")[0] !== "/") { r.writeHead(404); return r.end(); } r.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); if (at < 0) return r.end(text); r.write(text.slice(0, at)); await gate; r.end(text.slice(at)); });
  await new Promise((ok) => s.listen(0, "127.0.0.1", ok)); return { url: "http://localhost:" + s.address().port + "/", go, shut: () => { s.closeAllConnections(); s.close(); } };
}
// what stands in the window, through every root: the countries filled (`seen`: those a person sees), the lands, the bubbles, the icons and shapes drawn, the pivot's cells, and what it says
const SEE = () => { const o = { fills: 0, seen: 0, lands: 0, hubs: 0, svg: 0, cells: 0, says: "" }; const w = (r) => r.querySelectorAll("*").forEach((e) => { if (e.shadowRoot) w(e.shadowRoot); if (e.matches("path.wg-fc.has")) { o.fills++; const b = e.getBoundingClientRect(); if (b.width && b.left >= 0 && b.right <= innerWidth && b.top >= 0 && b.bottom <= innerHeight && e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) o.seen++; } if (e.matches(".wg-land")) o.lands++; if (e.matches(".wg-hub")) o.hubs++; if (e.matches("[data-cv] svg")) o.svg++; if (e.matches(".wg-pv td, .wg-pvt td, td")) o.cells++; if (!e.childElementCount && /^(P|SPAN|DIV)$/.test(e.nodeName) && /not part of this|on their way|has no data/.test(e.textContent)) o.says += e.textContent + " | "; }); w(document); return o; };
const calm = async (p, most) => { let a = "", b = J(await p.evaluate(SEE)); for (let i = 0; i < (most || 20); i++) { await p.waitForTimeout(250); a = b; b = J(await p.evaluate(SEE)); if (a === b && i > 1) break; } return JSON.parse(b); };
const SHOW = async (p, n) => { await p.waitForFunction(() => document.documentElement.hasAttribute("data-presenting") || !!document.querySelector("#pz-play"), null, { timeout: 15000 }); await p.waitForTimeout(600); for (let i = 0; i < n; i++) { await p.keyboard.press("ArrowRight"); await p.waitForTimeout(900); } };      // the file opens in the show, on its cover
const SEED = () => { try { if (localStorage.getItem("zz.slow")) return; localStorage.setItem("zz.slow", "1"); localStorage.setItem("portal.sample", "1"); localStorage.setItem("portal.example", '{"v":"1"}'); const now = "2026-12-25T10:00:00Z", get = (k, d) => JSON.parse(localStorage.getItem(k) || d), put = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const ch = (i, x, o) => ({ id: "ozslow0" + i, k: "chart", from: WD.key, x, y: 1.4, w: 4.4, h: 3.6, kpi: Object.assign({ m: WD.sales, dims: [WD.land], title: "Chart " + i }, o) }), C = get("portal.canvas", '{"v":1,"slides":{}}');
  C.slides.zslow1 = { objs: [ch(1, 0.4, { form: "fmap" }), ch(2, 5.1, { form: "map" })] };
  C.slides.zslow2 = { objs: [ch(3, 0.4, { form: "fmap" }), ch(4, 5.1, { form: "pivot" }), { id: "ozslow05", k: "shape", p: "star5", x: 0.4, y: 0.2, w: 0.8, h: 0.8, f: { fill: "#2266AA" } }] };
  put("portal.canvas", C); put("portal.slides", get("portal.slides", "[]").concat([{ id: "zslow1", title: "Maps", lead: "", when: now }, { id: "zslow2", title: "More", lead: "", when: now }]));
  put("portal.decks", get("portal.decks", "[]").concat([{ id: "zslowd", title: "Slow", slides: ["zslow1", "zslow2"], when: now }]));
  // a second dashboard whose tile shows the first one's map, and that first one with a map of its own
  const W = get("portal.widgets", "{}"), it = (id, o) => Object.assign({ id, type: "kpi", form: "fmap", m: WD.sales, dims: [WD.land], split: "", size: "w6", title: "A filled map" }, o), of = (l) => ({ v: 2, cur: "E", star: "e1", views: [{ id: "e1", name: "E", seen: l.map((x) => x.id).concat(WD.all), items: l }] });
  W[WD.key] = of([it("zslowt1")]); W[WD.more] = of([{ id: "zslowt2", type: "far", from: WD.key, size: "w6", name: "Far map", kpi: it("zslowt2") }, { id: "zslowt3", type: "far", from: WD.key, size: "w6", name: "Far map too", kpi: it("zslowt3") }]); put("portal.widgets", W);
} catch (e) {} };
try {
  const cx = await browser.newContext({ viewport: { width: 1300, height: 900 }, acceptDownloads: true, serviceWorkers: "block" }); await WD.give(cx, true); await cx.addInitScript(SEED);
  const four = async (Q, fn) => { const L = Q.slice(); await Promise.all([1, 2, 3, 4].map(async () => { while (L.length) await fn(L.shift()); })); };
  if (only("file")) {
    const p = await cx.newPage(); await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: app })); await p.goto("https://portal.test/index.html#deck-zslowd");
    await p.waitForFunction(() => window.PORTAL && PORTAL.shell && PORTAL.shell.present && PORTAL.panel, null, { timeout: 30000 }); await p.waitForTimeout(1200);
    await p.evaluate(() => PORTAL.shell.present.download()); await p.click("#dl-as-html"); const [d] = await Promise.all([p.waitForEvent("download", { timeout: 60000 }), p.click("#dl-go")]), FILE = fs.readFileSync(await d.path(), "utf8"); await p.close();
    if (process.env.KEEP) fs.writeFileSync(process.env.KEEP, FILE);
    const ids = [...FILE.matchAll(/<script(?: type="[^"]*")? id="([\w-]+)" data-part>/g)].map((m) => [m[1], m.index, m.index + m[0].length]), after = ids.slice(ids.findIndex((x) => x[0] === "shell-sketch"));
    const named = (/^<html[^>]* data-comes="([^"]*)"/m.exec(FILE) || ["", ""])[1]; check(named === after.map((x) => x[0]).join(" ") && /\bbo-data\b/.test(named), "the file names every block that stands after its shell, in their order", named);
    // `at`: before the block, or in the middle of its text; the first slide, the later one, the show
    const cuts = [["whole", -1]].concat(...after.map(([k, i, s]) => [["before " + k, i], ["half of " + k, s + ((FILE.indexOf("</script>", s) - s) >> 1)]])), base = {}, off = [], see = async ([name, at], hash, show) => {
      const S = await sent(FILE, at), c = await browser.newContext({ viewport: { width: 1300, height: 900 } }), q = await c.newPage(), er = []; q.on("pageerror", (e) => er.push(e.message));
      await q.goto(S.url + hash, { waitUntil: "commit" }); let held = null;
      if (at >= 0) { await q.waitForTimeout(700); held = await calm(q, 4); S.go(); } await q.waitForLoadState("load"); if (show) await SHOW(q, show); 
      // the file opens in the show, which holds back the strip behind it until it is left: the strip is read once the show is left, the show by what a person sees in it
      if (!show && !hash) { await q.waitForFunction(() => PORTAL.presenting(), null, { timeout: 20000 }); await q.keyboard.press("Escape"); await q.waitForFunction(() => !PORTAL.presenting(), null, { timeout: 20000 }); }
      const of = (x) => J(show ? [x.seen, x.says] : x), there = (x) => (at < 0 ? (show ? x.seen === 7 : x.fills >= (hash ? 7 : 21)) && !x.says : of(x) === base[hash + show]); let end = await calm(q); for (const until = Date.now() + 20000; !there(end) && Date.now() < until;) end = await calm(q, 4); await c.close(); S.shut();
      if (at < 0) { base[hash + show] = of(end); return end; } if (er.length || NONE.test(held.says) || of(end) !== base[hash + show]) off.push(name + (hash || " first") + (show ? " the show, slide " + show : "") + ": " + J([held.says, end, er])); };
    const [a, b, s, s2] = await Promise.all([see(cuts[0], "", 0), see(cuts[0], "#slide-zslow2", 0), see(cuts[0], "", 1), see(cuts[0], "", 2)]);
    check(a.fills === 21 && a.hubs === 14 && a.lands > 0 && b.fills >= 7 && b.cells > 5 && s.seen === 7 && s2.seen === 7 && ![a, b, s, s2].some((x) => x.says), "the file sent whole: the filled map stands on its first slide, on a later one opened by its address, in the small drawings of the strip and on both in the show; nothing is said to be missing", J([a, b, s, s2]));
    const late = cuts.slice(1), few = late.filter((x) => /bo-data|shell-(words|deckfile|panel|present)|ic-data/.test(x[0]));
    await four(late.map((c) => [c, ""]).concat(few.map((c) => [c, "#slide-zslow2"]), late.filter((x) => /bo-data/.test(x[0])).flatMap((c) => [[c, "", 1], [c, "", 2]])), ([c, h, w]) => see(c, h, w || 0));
    check(!off.length, "the file cut off before and in the middle of each of its " + after.length + " later blocks: nothing is said to be missing while it comes, and once it has every slide, the strip and the show stand as in the file sent whole", off.slice(0, 4).join(" ; ") + " (" + off.length + ")");
  }
  if (only("app")) await four([["a slide", "slide-zslow1", 7], ["a slide of a presentation, its strip", "slide-zslow2", 7], ["a dashboard's own map", WD.key, 7], ["two maps of another dashboard", WD.more, 14]], async ([name, hash, n]) => {
    const S = await sent(app, app.indexOf(' id="bo-data"') + 60000), q = await cx.newPage(), er = []; q.on("pageerror", (e) => er.push(e.message)); await q.goto(S.url + "#" + hash, { waitUntil: "commit" });
    const at = /^slide-/.test(hash); await q.waitForFunction(() => { const S = window.PORTAL && PORTAL.shell, h = S && S.shown && S.shown.host; return !!h && !!h.shadowRoot && /on their way/.test(h.shadowRoot.textContent); }, null, { timeout: 30000 }).catch(() => {}); const held = await calm(q, 4); S.go(); await q.waitForLoadState("load"); const end = await calm(q, 30); await q.close(); S.shut();
    check(/on their way/.test(held.says) && !held.fills && !NONE.test(held.says) && !end.says && end.fills >= n && (at || end.fills === n) && !er.length, "the app, " + name + ", opened before the borders have come: it says so, and is drawn when they have", J([held, end, er]));
  });
} finally { await browser.close(); }
if (bad) { console.log(bad + " failed"); process.exit(1); } console.log("A page still on its way: all as it should be"); process.exit(0);
