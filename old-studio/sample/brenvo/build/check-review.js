// The review link checked before it is published, read only: the packed page (review-link.py's output) opened as the artifact will
// open it, its loader left to put the example back (about 30 seconds), then the dashboards, the decks and the How to's charts
// counted and the page's errors listed.
//   APP_HTML=<scratch>/review/index.html node sample/brenvo/build/check-review.js
const L = require("./lib.js");
(async () => {
  const { browser, page, errors } = await L.open({ width: 1440, height: 900 });
  await page.waitForTimeout(30000);
  const r = await page.evaluate(() => { const l = PORTAL.shell.pages.list(); const h = l.find((x) => x.title === "How to"); return { pages: l.map((p) => p.title), decks: PORTAL.shell.decks.list().map((d) => d.title), how: h && "page-" + h.id }; });
  console.log("dashboards:", r.pages.length, "|", r.pages.join(" | "));
  console.log("decks:", r.decks.join(" | "));
  if (r.how) { await page.evaluate((k) => { location.hash = k; }, r.how); await page.waitForTimeout(8000); console.log("How to charts:", await page.evaluate((k) => PORTAL.kpiLive.eng[k].list().filter((x) => x.kpi).length, r.how)); }
  console.log("page errors:", errors.length ? errors.slice(0, 5) : "none");
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
