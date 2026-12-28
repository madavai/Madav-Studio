// Memory: ten minutes of switching between the home, the dashboards, a dashboard made from a file and a presentation (laptop).
// The dashboards: the walk's own two and their data source's page (step CL8; lib.js `WD`), the built-in pages before.
const { URL0, XLSX, deck, chromium, SETTLE, open, homeReady, heap, WD } = require("./lib.js");
const MIN = +(process.argv[2] || 10);
const DECK = deck();
(async () => {
  const browser = await chromium.launch(); const o = await open(browser, "laptop", { dash: 2 }); const { pg, cdp } = o; const out = { samples: [] };
  await pg.goto(URL0 + "#home"); await SETTLE(pg, 0, homeReady);
  await pg.evaluate(() => PORTAL.shell.pages.bringSource()); await pg.waitForTimeout(500);
  await pg.click("#br-choose"); await pg.waitForSelector("#bi-file", { state: "attached" }); await pg.setInputFiles("#bi-file", XLSX);      /* the one Bring in window (step OL-4) */ await require("./lib.js").dashOf(pg, 60000);
  await pg.click("#br-next"); await pg.waitForSelector("#page-make"); await pg.click("#page-make"); await pg.waitForFunction(() => /^#page-/.test(location.hash)); await pg.waitForTimeout(2000);
  const pageKey = await pg.evaluate(() => location.hash.slice(1));
  await pg.evaluate(() => { location.hash = "#home"; }); await pg.waitForTimeout(1500);
  const b64 = require("fs").readFileSync(DECK).toString("base64");
  await pg.evaluate((b) => { const u = Uint8Array.from(atob(b), (c) => c.charCodeAt(0)); PORTAL.shell.decks.bring(new File([u], "Annual review.pptx"), null); }, b64);
  await pg.waitForSelector("#dk-pretty"); await pg.click("#dk-pretty"); await pg.waitForSelector("#dk-make"); await pg.click("#dk-make"); await pg.waitForFunction(() => /^#slide-/.test(location.hash)); await pg.waitForTimeout(2000);
  const keys = (await pg.evaluate(() => { const s = location.hash.replace("#slide-", ""); return PORTAL.shell.decks.list().filter((d) => d.slides.indexOf(s) >= 0)[0].slides; })).map((s) => "slide-" + s);      // the presentation just made (the browser holds the walk's too)
  const route = ["home", WD.key, "data-" + WD.src, pageKey, WD.more, keys[1], WD.key, keys[4], WD.more];
  await pg.evaluate(() => { location.hash = "#home"; }); await pg.waitForTimeout(1500);
  out.start = await heap(cdp); const t0 = Date.now(); let cycles = 0, nextSample = 0;
  while (Date.now() - t0 < MIN * 60000) {
    for (const k of route) { await pg.evaluate((k) => { location.hash = "#" + k; }, k); await pg.waitForTimeout(700); }
    if (cycles % 3 === 0) { await pg.evaluate((k) => PORTAL.shell.present.deck(k, k[0]), keys); await pg.waitForTimeout(1000); for (let i = 0; i < 3; i++) { await pg.keyboard.press("ArrowRight"); await pg.waitForTimeout(400); } await pg.keyboard.press("Escape"); await pg.waitForTimeout(800); }
    if (cycles % 4 === 1) { await pg.evaluate((k) => { location.hash = "#" + k; }, pageKey); await pg.waitForTimeout(800); await pg.evaluate(() => document.getElementById("portal-edit").click()); await pg.waitForTimeout(1500); await pg.evaluate(() => { const b = document.getElementById("ed-done"); if (b) b.click(); }); await pg.waitForTimeout(800); }
    cycles++;
    if (Date.now() - t0 >= nextSample) { await pg.evaluate(() => { location.hash = "#home"; }); await pg.waitForTimeout(1200); const h = await heap(cdp); h.min = +((Date.now() - t0) / 60000).toFixed(1); h.cycles = cycles; out.samples.push(h); console.error(JSON.stringify(h)); nextSample += 60000; }
  }
  await pg.evaluate(() => { location.hash = "#home"; }); await pg.waitForTimeout(1500);
  out.end = await heap(cdp); out.cycles = cycles; out.errors = o.errors.slice(0, 5);
  out.storage = await pg.evaluate(() => { let t = 0; const per = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i), v = localStorage.getItem(k); t += (k.length + v.length) * 2; per[k] = v.length; } return { totalKB: Math.round(t / 1024), top: Object.entries(per).sort((a, b) => b[1] - a[1]).slice(0, 8) }; });
  console.log(JSON.stringify(out)); await browser.close();
})();
