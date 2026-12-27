// Load: first paint, the home usable, a dashboard usable; laptop and phone; first visit and repeat visit.
const lib = require("./lib.js"), { chromium, SETTLE, open, homeReady, viewReady, heap } = lib;
// The example beside the page (step NV1) is said to be given, as tools/check-split.mjs says it: adding it opens the page again in the middle
// of a measure. The app then lists no dashboard: that part is measured only where the page has the route (the test company's page).
const URL0 = process.argv[2] || lib.URL0, runs = +(process.argv[3] || 3);
(async () => {
  const browser = await chromium.launch(); const out = {};
  for (const prof of (process.env.PROFS || "laptop,phone").split(",")) {
    out[prof] = [];
    for (let i = 0; i < runs; i++) {
      const o = await open(browser, prof); const { pg, ctx } = o; const row = {};
      const v = await ctx.request.get(new URL("example/brenvo.v", URL0).href, { ignoreHTTPSErrors: true }).then((r) => r.ok() ? r.text() : "1", () => "1");
      await pg.addInitScript((x) => { try { localStorage.setItem("portal.example", x); } catch (e) {} }, JSON.stringify({ v: v.trim() }));
      await pg.goto(URL0 + "#home", { waitUntil: "commit" });
      const nav = async () => pg.evaluate(() => { const n = performance.getEntriesByType("navigation")[0]; const p = Object.fromEntries(performance.getEntriesByType("paint").map((x) => [x.name, Math.round(x.startTime)])); return { ttfb: Math.round(n.responseStart), downloaded: Math.round(n.responseEnd), domContentLoaded: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd), fcp: p["first-contentful-paint"], transferKB: Math.round(n.transferSize / 1024) }; });
      const s = await SETTLE(pg, 0, homeReady);
      row.first = Object.assign(await nav(), { homeReady: s.ready, homeUsable: s.usable, longTasks: s.longTasks, longest: s.longest, blocking: s.blocking });
      // a dashboard: the sample's chargeback (the largest data block)
      if (await pg.evaluate(() => !!PORTAL.shell.order && PORTAL.shell.order.indexOf("chargeback") >= 0)) {
      const t1 = await pg.evaluate(() => { const t = performance.now(); location.hash = "#chargeback"; return t; });
      const d = await SETTLE(pg, t1, viewReady("chargeback"));
      row.dashboard = d;
      const t2 = await pg.evaluate(() => { const t = performance.now(); location.hash = "#home"; return t; });
      row.backHome = await SETTLE(pg, t2, homeReady);
      }
      // repeat visit: same browser profile (service worker installed, HTTP cache with ETag)
      await pg.waitForTimeout(1500);
      row.sw = await pg.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.controller ? "controlling" : "none");
      await pg.goto("about:blank"); await pg.goto(URL0 + "#home", { waitUntil: "commit" });
      const s2 = await SETTLE(pg, 0, homeReady);
      row.repeat = Object.assign(await nav(), { homeReady: s2.ready, homeUsable: s2.usable, longTasks: s2.longTasks, longest: s2.longest, blocking: s2.blocking });
      if (i === 0) row.memoryHome = await heap(o.cdp);
      row.errors = o.errors.slice(0, 3);
      out[prof].push(row); console.error(prof, i, JSON.stringify(row));
      await ctx.close();
    }
  }
  console.log(JSON.stringify(out));
  await browser.close();
})();
