// A save's size and time on a 40-slide presentation with pictures (plan step PF3b; docs/briefs/PF3b-build.md). One build, two ways:
//   before   the browser's database taken away: the whole presentation written as one text under `portal.canvas` (as before PF3b)
//   after    the database: the slide that changed alone (and its journal), its pictures by key
// Each way: five changes of one text on one slide, each kept through the shell's own keep (PORTAL.shell.slides.keep); counted are the
// characters handed to the browser's small store and to the database (`writeKB`, two bytes a character, KB rounded up, the median change), the time of the
// keep itself (`keepMs`) and, after, until the database committed (`doneMs`).
//
//   node tools/perf/save.js            prints one JSON line; exits 1 when `save.one`'s writeKB is over its ceiling (tools/perf/budgets.json)
//
// Build first (python3 -m engine build). It serves the built page itself (tools/whole.js), as the walk does.
const path = require("path"), fs = require("fs");
const { chromium } = require("playwright");
const raw = require("../whole.js").whole(require("../testpage.js").file());
const CEIL = JSON.parse(fs.readFileSync(path.join(__dirname, "budgets.json"), "utf8"));
const N = 40, PICKB = 30;

// forty slides, each a title, a text and a picture of its own of about 30 KB
function seed() {
  const now = new Date().toISOString(), slides = [], canvas = { v: 1, slides: {} };
  for (let i = 0; i < N; i++) {
    const id = "sv" + String(i).padStart(4, "0"), n = String(i).padStart(4, "0");
    slides.push({ id, title: "Slide " + i, lead: "", when: now });
    const pic = "data:image/png;base64," + ("iVBORw0KGgo" + n).repeat(Math.ceil(PICKB * 1024 / 15)).slice(0, PICKB * 1024);
    canvas.slides[id] = { objs: [{ id: "ot" + n + "aa", k: "text", x: 0.6, y: 1.5, w: 6, h: 0.8, paras: [{ t: "What slide " + i + " says" }] }, { id: "op" + n + "aa", k: "pic", x: 1, y: 2.6, w: 4, h: 2.4, src: pic }] };
  }
  return { slides: JSON.stringify(slides), canvas: JSON.stringify(canvas) };
}
const COUNT = () => {
  const W = window.__sv = { ls: 0, db: 0 }, S = Storage.prototype, set0 = S.setItem;
  S.setItem = function (k, v) { if (this === window.localStorage) W.ls += String(k).length + String(v).length; return set0.apply(this, arguments); };
  if (window.IDBObjectStore) { const P = IDBObjectStore.prototype, put0 = P.put; P.put = function (v, k) { W.db += (typeof v === "string" ? v.length : 0) + String(k).length; return put0.apply(this, arguments); }; }
};
const NODB = () => { try { Object.defineProperty(window, "indexedDB", { value: undefined, configurable: true }); } catch (e) {} };
const med = (a) => a.slice().sort((x, y) => x - y)[a.length >> 1];

async function way(browser, db, s) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  if (!db) await ctx.addInitScript(NODB);
  await ctx.addInitScript((s) => { try { if (!localStorage.getItem("zz.sv")) { localStorage.setItem("zz.sv", "1"); localStorage.setItem("portal.slides", s.slides); localStorage.setItem("portal.canvas", s.canvas); } } catch (e) {} }, s);
  await ctx.addInitScript(COUNT);
  await ctx.route("http://portal.perf/**", (r) => r.fulfill({ contentType: "text/html", body: raw }));
  const pg = await ctx.newPage(), errs = []; pg.on("pageerror", (e) => errs.push(e.message));
  await pg.goto("http://portal.perf/index.html#slide-sv0007"); await pg.waitForTimeout(3000);
  await pg.reload(); await pg.waitForTimeout(3000);                // the second visit: the presentation where it now lives
  const kb = [], keep = [], done = [];
  for (let i = 0; i < 5; i++) {
    const r = await pg.evaluate((i) => new Promise((ok) => {
      window.__sv.ls = 0; window.__sv.db = 0; const mark0 = localStorage.getItem("portal.canvas-db");
      const c = PORTAL.shell.slides.canvas("sv0007"), objs = JSON.parse(JSON.stringify(c.objs)); objs[0].paras = [{ t: "Changed " + i }];
      const t0 = performance.now(); PORTAL.shell.slides.keep("sv0007", { objs }); const t1 = performance.now();
      const wait = () => { const m = localStorage.getItem("portal.canvas-db"); if (m === mark0 && performance.now() - t0 < 3000 && window.indexedDB) { setTimeout(wait, 1); return; } ok({ ls: window.__sv.ls, db: window.__sv.db, keep: t1 - t0, done: performance.now() - t0 }); };
      setTimeout(wait, 0);
    }), i);
    kb.push(Math.ceil((r.ls + r.db) * 2 / 1024)); keep.push(Math.round(r.keep * 10) / 10); done.push(Math.round(r.done * 10) / 10);
  }
  const size = await pg.evaluate(() => (localStorage.getItem("portal.canvas") || "").length);
  await ctx.close();
  return { writeKB: med(kb), keepMs: med(keep), doneMs: db ? med(done) : med(keep), presentationKB: Math.ceil(size * 2 / 1024), errors: errs.length };
}

(async () => {
  const browser = await chromium.launch(), s = seed();
  const before = await way(browser, false, s), after = await way(browser, true, s);
  await browser.close();
  const c = (CEIL.steps || {})["save.one"] || {}, over = [];
  Object.keys(c).forEach((k) => { if ((after[k] || 0) > c[k]) over.push("save.one: " + k + " " + after[k] + " > " + c[k]); });
  if (before.errors || after.errors) over.push("errors on the page");
  console.log(JSON.stringify({ slides: N, pictureKB: PICKB, before, after, over }));
  process.exit(over.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
