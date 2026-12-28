// A slide saved on its own in the browser's database, its pictures by key (plan step PF3b; docs/briefs/PF3b-build.md).
//
//   node tools/check-cvstore.js [site/index.html]
//
// In a browser: a presentation kept whole under `portal.canvas` (as every page before PF3b kept it) is carried into the database at
// the start, every slide the same values; a change writes that slide alone (and no picture again); a page reloaded at once, before
// the database committed, keeps the change (the journal); a backup lists the presentation and a backup made before restores; another
// tab hears a save; clearing the browser's storage empties it; a page with no database keeps it whole under its name, as before.
const { chromium } = require("playwright");
const path = require("path");
const file = path.resolve(process.argv[2] || path.join(__dirname, "..", "site", "index.html"));
const raw = require("./whole.js").whole(file);
const failures = []; let passed = 0;
const check = (ok, what, got) => { if (ok) passed++; else failures.push(what + (got === undefined ? "" : " -> " + got)); console.log((ok ? "ok   " : "FAIL ") + what + (ok || got === undefined ? "" : "\n     " + got)); };
const J = JSON.stringify;
const PIC = "data:image/png;base64," + "iVBORw0KGgo".repeat(60);      // a picture's text (long enough to be kept by key)
const now = new Date().toISOString();
const SLIDES = [{ id: "cvs001", title: "One", lead: "", when: now }, { id: "cvs002", title: "Two", lead: "", when: now }, { id: "cvs003", title: "Three", lead: "", when: now }];
const pic = (id) => ({ id, k: "pic", x: 1, y: 1, w: 3, h: 2, src: PIC });
const text = (id, t) => ({ id, k: "text", x: 0.6, y: 1.5, w: 4, h: 0.6, paras: [{ t }] });
const CANVAS = { v: 1, slides: { cvs001: { objs: [text("ocvs0001", "First"), pic("ocvs0002")] }, cvs002: { objs: [text("ocvs0003", "Second"), pic("ocvs0004")] }, cvs003: { objs: [text("ocvs0005", "Third")] } } };

// what the database holds, read in the page
const DB = (p) => p.evaluate(() => new Promise((ok) => {
  const q = indexedDB.open("portal-canvas", 1);
  q.onupgradeneeded = () => { q.result.createObjectStore("slides"); q.result.createObjectStore("pics"); };
  q.onsuccess = () => { const d = q.result, out = { slides: {}, pics: [] }, tx = d.transaction(["slides", "pics"], "readonly");
    const sk = tx.objectStore("slides").getAllKeys(), sv = tx.objectStore("slides").getAll(), pk = tx.objectStore("pics").getAllKeys();
    tx.oncomplete = () => { sk.result.forEach((k, i) => { out.slides[k] = sv.result[i]; }); out.pics = pk.result; d.close(); ok(out); }; };
  q.onerror = () => ok(null);
}));
const KEPT = (p) => p.evaluate(() => ({ canvas: JSON.parse(localStorage.getItem("portal.canvas") || "null"), raw: (() => { const n = "portal.canvas"; for (let i = 0; i < localStorage.length; i++) if (localStorage.key(i) === n) return true; return false; })(), mark: localStorage.getItem("portal.canvas-db"), jour: localStorage.getItem("portal.canvas-new") }));
const objs = (c, id) => ((c && c.slides && c.slides[id]) || { objs: [] }).objs;

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript((s) => { try { if (!localStorage.getItem("zz.cvs")) { localStorage.setItem("zz.cvs", "1"); localStorage.setItem("portal.slides", s.slides); localStorage.setItem("portal.canvas", s.canvas); } } catch (e) {} }, { slides: J(SLIDES), canvas: J(CANVAS) });
  // the puts the database is handed, counted in the page
  await ctx.addInitScript(() => { const P = IDBObjectStore.prototype, put0 = P.put; window.__puts = []; P.put = function (v, k) { window.__puts.push([this.name, String(k), typeof v === "string" ? v.length : 0]); return put0.apply(this, arguments); }; });
  await ctx.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw }));
  const errs = []; const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
  await p.goto("https://portal.test/index.html#slide-cvs001"); await p.waitForTimeout(2500);

  // 1. carried at the start
  const d1 = await DB(p), k1 = await KEPT(p);
  const shown = await p.evaluate(() => PORTAL.shell.slides.canvas("cvs001").objs.map((q) => q.k).join("+"));
  check(Object.keys(d1.slides).sort().join() === "cvs001,cvs002,cvs003" && d1.pics.length === 1 && !k1.raw && !!k1.mark,
    "1a. carried at the start: each slide under its own name in the database, the picture of two slides kept once, the name removed from the small store, the marker written", J({ slides: Object.keys(d1.slides), pics: d1.pics.length, raw: k1.raw, mark: k1.mark }));
  check(J(objs(k1.canvas, "cvs001")) === J(CANVAS.slides.cvs001.objs.map((q) => Object.assign({}, q))) || (objs(k1.canvas, "cvs001").length === 2 && objs(k1.canvas, "cvs001")[1].src === PIC && objs(k1.canvas, "cvs002")[1].src === PIC && objs(k1.canvas, "cvs003")[0].paras[0].t === "Third"),
    "1b. every slide the same values after the move: reading the name gives the presentation whole, its pictures inside", J(k1.canvas).slice(0, 300));
  check(shown === "text+pic" && !/data:/.test(d1.slides.cvs001) && /\\u0001pic:/.test(d1.slides.cvs001), "1c. the slide shows what it held; in the database its picture stands by key", shown + " " + d1.slides.cvs001);

  // 2. one change writes one slide
  await p.evaluate(() => { window.__puts = []; });
  const kept = await p.evaluate(() => { const c = PORTAL.shell.slides.canvas("cvs002"); const objs = JSON.parse(JSON.stringify(c.objs)); objs[0].paras = [{ t: "Second, changed" }]; return PORTAL.shell.slides.keep("cvs002", { objs }); });
  await p.waitForTimeout(400);
  const puts = await p.evaluate(() => window.__puts), d2 = await DB(p), k2 = await KEPT(p);
  check(kept !== false && puts.length === 1 && puts[0][0] === "slides" && puts[0][1] === "cvs002" && puts[0][2] < 600 && /changed/.test(d2.slides.cvs002) && d2.slides.cvs001 === d1.slides.cvs001 && !k2.jour,
    "2. a change writes that slide alone, its picture by key (no picture written again), and the journal goes once the database committed", J({ puts, jour: k2.jour }));

  // 3. a change and a reload at once: the journal keeps it
  await p.evaluate(() => { const c = PORTAL.shell.slides.canvas("cvs003"); const objs = JSON.parse(JSON.stringify(c.objs)); objs[0].paras = [{ t: "Third, at once" }]; PORTAL.shell.slides.keep("cvs003", { objs }); location.reload(); });
  await p.waitForTimeout(2500);
  const k3 = await KEPT(p), d3 = await DB(p);
  check(objs(k3.canvas, "cvs003")[0].paras[0].t === "Third, at once" && objs(k3.canvas, "cvs002")[0].paras[0].t === "Second, changed" && /at once/.test(d3.slides.cvs003) && objs(k3.canvas, "cvs001")[1].src === PIC && objs(k3.canvas, "cvs002")[1].src === PIC && d3.pics.length === 1 && !k3.raw && !k3.jour,
    "3. a page reloaded at once after a change keeps it (written first in the journal, laid over at the start, then in the database)", J({ t: objs(k3.canvas, "cvs003")[0], jour: k3.jour }));
  const first = await p.evaluate(() => { const h = PORTAL.shell.hosts["slide-cvs001"]; return h && h.shadowRoot ? h.shadowRoot.querySelectorAll('[data-cv]').length : -1; });
  check(first >= 2, "3b. the first page drawn after the database answered shows the slide's things (nothing drawn empty)", first);

  // 4. the backup lists it; a backup made before restores
  const bk = await p.evaluate(() => PORTAL.workspace.read().then((d) => d));
  const hasCv = J(bk).indexOf("Second, changed") >= 0 && J(bk).indexOf("iVBORw0KGgo") >= 0;
  check(hasCv, "4a. a backup lists the presentation (its pictures inside) though the name is no longer in the small store");
  const old = JSON.parse(J(bk)); const oldCv = J(CANVAS);
  (function put(o) { for (const k in o) { if (o[k] && typeof o[k] === "object") { if (o[k].slides && o[k].slides.cvs002) o[k] = JSON.parse(oldCv); else put(o[k]); } else if (typeof o[k] === "string" && o[k].indexOf('"cvs002"') >= 0 && o[k].indexOf("slides") >= 0) o[k] = oldCv; } })(old);
  await p.evaluate((d) => PORTAL.workspace.write(d).then(() => location.reload()), old);
  await p.waitForTimeout(2500);
  const k4 = await KEPT(p), d4 = await DB(p);
  check(objs(k4.canvas, "cvs002")[0].paras[0].t === "Second" && objs(k4.canvas, "cvs003")[0].paras[0].t === "Third" && /"Second"/.test(d4.slides.cvs002) && !k4.raw,
    "4b. a backup made before the move restores: its slides in the database, as they were", J(objs(k4.canvas, "cvs002")[0]));

  // 5. another tab hears a save
  const q = await ctx.newPage(); await q.goto("https://portal.test/index.html#slide-cvs001"); await q.waitForTimeout(2000);
  await q.evaluate(() => { const c = PORTAL.shell.slides.canvas("cvs001"); const objs = JSON.parse(JSON.stringify(c.objs)); objs[0].paras = [{ t: "From the other tab" }]; PORTAL.shell.slides.keep("cvs001", { objs }); });
  await p.waitForTimeout(800);
  const heard = await p.evaluate(() => PORTAL.shell.slides.canvas("cvs001").objs[0].paras[0].t);
  check(heard === "From the other tab", "5. another tab's save is heard: the slide that differs is read again", heard);
  await q.close();

  // 6. clearing the browser's storage empties it
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem("zz.cvs", "1"); location.reload(); });
  await p.waitForTimeout(2500);
  const k6 = await KEPT(p), d6 = await DB(p);
  check(k6.canvas && !Object.keys(k6.canvas.slides || {}).length && !Object.keys(d6.slides).length && !d6.pics.length, "6. clearing the browser's storage empties the presentation, the database too", J({ c: k6.canvas, d: Object.keys(d6.slides) }));

  // 7. no database: the whole presentation under its name, as before
  const nx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await nx.addInitScript((s) => { try { Object.defineProperty(window, "indexedDB", { value: undefined, configurable: true }); if (!localStorage.getItem("portal.slides")) { localStorage.setItem("portal.slides", s.slides); localStorage.setItem("portal.canvas", s.canvas); } } catch (e) {} }, { slides: J(SLIDES), canvas: J(CANVAS) });
  await nx.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw }));
  const n = await nx.newPage(); n.on("pageerror", (e) => errs.push(e.message));
  await n.goto("https://portal.test/index.html#slide-cvs001"); await n.waitForTimeout(2500);
  await n.evaluate(() => { const c = PORTAL.shell.slides.canvas("cvs002"); const objs = JSON.parse(JSON.stringify(c.objs)); objs[0].paras = [{ t: "No database" }]; PORTAL.shell.slides.keep("cvs002", { objs }); });
  await n.reload(); await n.waitForTimeout(2500);
  const k7 = await KEPT(n);
  check(k7.raw && !k7.mark && objs(k7.canvas, "cvs002")[0].paras[0].t === "No database" && objs(k7.canvas, "cvs001")[1].src === PIC, "7. a page with no database keeps the whole presentation under its name, as before", J({ raw: k7.raw, mark: k7.mark }));
  await nx.close();

  check(!errs.length, "no error on the pages", errs.join(" | "));
  await browser.close();
  console.log(failures.length ? "FAILED: " + failures.length + " of " + (passed + failures.length) : "All " + passed + " checks passed");
  process.exit(failures.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
