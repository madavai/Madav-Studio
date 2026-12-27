// The fault sent to section 17's coordinator on 19 December 2026, checked again on any build, read only: a dashboard with live
// tiles of other dashboards draws a tab once per live tile on its first drawing. The showcase's backup put back (Settings >
// Restore), the Executive overview opened (7 live tiles: 8 boards while the fault stands, 1 when it is fixed), then the How to's
// tab "Gathering and arranging" (4 live tiles).
//   APP_HTML=<scratch>/today/site/index.html node sample/brenvo/build/check-repeat.js
const path = require("path");
const L = require("./lib.js");
const { make } = require("./dash.js");
const boards = (page) => page.evaluate(() => { let n = 0; const walk = (r) => { r.querySelectorAll(".wg-board").forEach((x) => { if (x.offsetParent) n++; }); r.querySelectorAll("*").forEach((x) => { if (x.shadowRoot) walk(x.shadowRoot); }); }; walk(document); return n; });
(async () => {
  const { browser, page } = await L.open({});
  await L.restore(page, path.join(L.SHOW, "workspace-backup.json"));
  const key = (t) => page.evaluate((t) => "page-" + PORTAL.shell.pages.list().find((p) => p.title === t).id, t);
  const ek = await key("Executive overview"); await L.go(page, ek); await L.engine(page, ek); await page.waitForTimeout(3000);
  console.log("Executive overview, first drawing: boards", await boards(page), "| page height", await page.evaluate(() => document.documentElement.scrollHeight));
  const hk = await key("How to"); await L.go(page, hk); await L.engine(page, hk); const D = make(page, hk);
  await D.goTab("Gathering and arranging"); await page.waitForTimeout(3000);
  console.log("How to, Gathering and arranging, first visit: boards", await boards(page));
  console.log(await boards(page) > 1 ? "the fault stands" : "drawn once");
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
