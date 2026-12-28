// The example for main (the owner, 20 December 2026: "Replace the old presentation with the new presentation"): a backup of the whole
// example with the annual review taken off by clicks, as a user deletes a presentation on the home (its card's three dots > Delete,
// then Archived and recently deleted > Delete now), then Settings > Back up. The annual review itself stays on the branch claude/fictional-data (showcase/workspace-backup.json keeps both).
//   SHOWCASE_STATE=<state> APP_HTML=<app> node sample/brenvo/build/main-example.js <backup in> <backup out>
// then: python3 tools/make-example.py <backup out>   (on a branch from main)
const L = require("./lib.js");
const OLD = "Annual performance review 2026";
(async () => {
  const [, , input, output] = process.argv;
  const { browser, page, errors } = await L.open({ width: 1500, height: 950 });
  await L.restore(page, input);
  await L.home(page); await L.wait(1500);
  const card = page.locator("[data-key]", { hasText: OLD }).filter({ has: page.locator("button[aria-haspopup]") }).last();
  console.log("cards:", await card.count());
  await card.hover(); await L.wait(300);
  await card.locator("button[aria-haspopup]").last().click(); await L.wait(500);
  await page.locator('[data-do="delete"]:visible').first().click(); await L.wait(1500);
  // and removed for good from Recently deleted (the home's Archived and recently deleted, its row's Delete now), so no browser's bin
  // receives it with the example
  await page.click("#docs-shelf"); await L.wait(800);
  await page.locator('.sh-row', { hasText: OLD }).locator('[data-do="now"]').first().click(); await L.wait(400);
  await page.click("#sh-now-go"); await L.wait(1200);
  console.log("in the bin now:", await page.locator(".sh-row", { hasText: OLD }).count());
  for (const c of [page.locator('[aria-label="Close"]:visible'), page.locator("button:visible", { hasText: /^\s*(Close|Done)\s*$/ })]) if (await c.count()) { await c.last().click(); await L.wait(600); break; }
  await page.keyboard.press("Escape"); await L.wait(500);
  const left = await page.evaluate(() => PORTAL.shell.decks.list().map((d) => d.title));
  console.log("decks now:", left.join(" | "));
  const n = await L.backup(page, output);
  console.log("backup:", (n / 1048576).toFixed(1) + " MB", "errors:", errors.length ? errors : "none");
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
