// What is kept that should have gone (the deep review, docs/history/performance-deep-review.md): one gesture repeated many times, and
// after n and after 2n rounds (the garbage collected each time) the JS memory, the elements, the listeners and the timers still alive.
// A gesture that leaves nothing behind reads the same after n and after 2n; one that leaks grows by the same amount again.
//
//   node tools/perf/leaks.js [rounds=20] [which,which]     prints one JSON line; a row per gesture to stderr
//   which: pick, nudge, editor, settings, present, gallery, pages, dashedit
//
// Build first (python3 -m engine build) and serve (node tools/perf/serve.js). Laptop speed (memory does not depend on the processor).
const { URL0, chromium, SETTLE, homeReady, dashReady, WD, heap } = require("./lib.js");      // the dashboards: the walk's own two (step CL8), the built-in pages before
const K = require("./slidekit.js");
const N = +(process.argv[2] || 20), ONLY = process.argv[3] ? process.argv[3].split(",") : null;
const WATCH = () => {
  const L = window.__lk = { intervals: {}, n: 0 };
  const i0 = window.setInterval, c0 = window.clearInterval;
  window.setInterval = function () { const id = i0.apply(window, arguments); L.intervals[id] = (new Error().stack || "").split("\n")[2] || "?"; return id; };
  window.clearInterval = function (id) { delete L.intervals[id]; return c0.apply(window, arguments); };
};
(async () => {
  const browser = await chromium.launch(); const o = await K.start(browser, "laptop", { dash: 2 }); const { pg, cdp } = o; await pg.addInitScript(WATCH); const R = { rounds: N, gestures: {} };
  const held = async () => { const h = await heap(cdp); const x = await pg.evaluate(() => { let styles = 0, roots = 0; const walk = (r) => { styles += r.querySelectorAll("style").length; r.querySelectorAll("*").forEach((e) => { if (e.shadowRoot) { roots++; walk(e.shadowRoot); } }); }; walk(document); let ls = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); ls += k.length + localStorage.getItem(k).length; } return { intervals: Object.keys(window.__lk.intervals).length, attached: document.getElementsByTagName("*").length, roots, styles, storageKB: Math.round(ls / 1024) }; }); return Object.assign(h, x); };
  async function gesture(name, round, before, after) {
    if (ONLY && ONLY.indexOf(name) < 0) return;
    const r = {};
    try {
      if (before) await before();
      for (let i = 0; i < 3; i++) await round(i);                               // what is made once and kept (a window's first drawing) is not a leak
      const a = await held(); for (let i = 0; i < N; i++) await round(i);
      const b = await held(); for (let i = 0; i < N; i++) await round(i);
      const c = await held();
      const per = (k) => [Math.round((b[k] - a[k]) / N * 100) / 100, Math.round((c[k] - b[k]) / N * 100) / 100];
      Object.assign(r, { heapMB: [a.heapMB, b.heapMB, c.heapMB], heapKBperRound: per("heapMB").map((x) => Math.round(x * 1024)), nodes: [a.nodes, b.nodes, c.nodes], nodesPerRound: per("nodes"), listeners: [a.listeners, b.listeners, c.listeners], listenersPerRound: per("listeners"),
        intervals: [a.intervals, b.intervals, c.intervals], documents: [a.documents, b.documents, c.documents], shadowRoots: [a.roots, b.roots, c.roots], styleElements: [a.styles, b.styles, c.styles], storageKB: [a.storageKB, b.storageKB, c.storageKB] });
      if (c.intervals > a.intervals) r.intervalsFrom = await pg.evaluate(() => Object.values(window.__lk.intervals).slice(-3));
      if (after) await after();
    } catch (e) { r.error = String(e.message).split("\n")[0]; }
    R.gestures[name] = r; console.error(name, JSON.stringify(r));
  }
  const wait = (ms) => pg.waitForTimeout(ms);
  await pg.goto(URL0 + "#home"); await SETTLE(pg, 0, homeReady);
  // every page of the portal in turn
  const keys = [WD.key, WD.more, "data-" + WD.src, "home"];      // the two dashboards, their data source's page, the home
  await gesture("pages", async () => { for (const k of keys) { await pg.evaluate((k) => { location.hash = "#" + k; }, k); await wait(250); } });
  await gesture("settings", async () => { await pg.click("#portal-settings"); await wait(200); await pg.keyboard.press("Escape"); await wait(200); await pg.evaluate(() => document.querySelectorAll(".pz-back").forEach((b) => { const x = b.querySelector("[data-close], .pz-x"); if (x) x.click(); })); await wait(100); });
  // a dashboard's editing screen opened and shut; a tile picked and let go
  await pg.evaluate((k) => { location.hash = "#" + k; }, WD.key); await SETTLE(pg, await pg.evaluate(() => performance.now()), dashReady());
  await gesture("dashedit", async () => { await pg.evaluate(() => document.getElementById("portal-edit").click()); await (await pg.waitForSelector("#ed-done")).dispose(); await wait(350); await pg.click("#ed-done"); await wait(350); });
  const D = await K.deck30(pg), sid = D.slides[1];
  await K.fill(pg, sid, [{ id: "oq000000", k: "shape", p: "rect", x: 0.5, y: 1.5, w: 2, h: 1, t: "A shape" }, { id: "oq000001", k: "text", x: 3, y: 1.5, w: 3, h: 1, paras: [{ t: "Some words" }] }, { id: "oq000002", k: "shape", p: "ellipse", x: 6.5, y: 1.5, w: 2, h: 1, t: "" }]);
  await gesture("editor", async () => { await K.edit(pg, sid); await wait(150); await K.done(pg); }, async () => { await pg.evaluate((k) => { location.hash = "#slide-" + k; }, sid); await wait(1200); });
  await K.edit(pg, sid); const T = K.tools(pg);
  await gesture("pick", async (i) => { await T.clickThing(i % 2 ? "oq000000" : "oq000001"); await wait(120); });
  await gesture("nudge", async (i) => { await pg.keyboard.press(i % 2 ? "ArrowRight" : "ArrowLeft"); await wait(60); }, async () => { await T.clickThing("oq000002"); await wait(200); }, async () => { await wait(600); });
  await gesture("gallery", async () => { await pg.click("#ed-tool-steps"); await (await pg.waitForSelector("#ed-sg-make")).dispose(); await wait(250); await pg.keyboard.press("Escape"); await wait(250); });
  await K.done(pg);
  const dk = D.slides.map((s) => "slide-" + s);
  await gesture("present", async () => { await pg.evaluate((k) => PORTAL.shell.present.deck(k, k[0]), dk); await wait(500); await pg.keyboard.press("ArrowRight"); await wait(250); await pg.keyboard.press("Escape"); await wait(500); });
  R.errors = o.errors.slice(0, 8);
  console.log(JSON.stringify(R));
  await browser.close();
})();
