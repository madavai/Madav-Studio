// The Service dashboard of Brenvo, shaped by hand as a user shapes it: node sample/brenvo/build/service-dashboard.js [--shots]
// service-tickets.xlsx brought in through New dashboard, named "Service" (or the page the annual review's script already brought in);
// the tiles it was built with removed; two tabs of tiles; a tile's form changed with its chart icon; a tile changed in its window
// (Change this KPI) and its figures taken from another page (Figures from); About this data read. Its story: battery faults reached
// riders in the summer of 2026: tickets peaked in July at 3,397 and the rating fell to 3.9, back to 4.4 by September.
const path = require("path");
const fs = require("fs");
const L = require("./lib.js");
const { make, shots, Y25, Y26, Q } = require("./dash.js");

const OUT = path.join(L.SHOW, "service");
const REPLY = "m0", RESOLVE = "m1", WARRANTY = "m2", PARTS = "m3", RATING = "m4", REOPEN = "m5";
const COUNTRY = "d1", REGION = "d2", CHANNEL = "d3", MODEL = "d4", ISSUE = "d5", PRIO = "d7", UNDERW = "d8", TEAM = "d10", WEEKDAY = "d12", HOUR = "d13";
const TABS = ["Riders in 2026", "Warranty and workshops"];

async function build(page, o) {
  o = o || {};
  let key = o.key;
  if (!key) key = await L.bring(page, "service-tickets.xlsx", { name: "Service", filters: ["Region", "Model", "Issue group", "Priority"] });
  else await L.go(page, key);
  await L.engine(page, key);
  const D = make(page, key), { T, $ } = D;
  await D.gotIt();
  await D.clear();
  const kept = await D.idOf("Customer rating by month, 2026");      // the tile the annual review shows, kept where it is

  // ---- Tab 1: Riders in 2026
  const hero = await T({ form: "columns", m: "rows", by: ["month"], split: ISSUE, title: "Tickets by month and issue: the summer of the battery", set: [["f.month", Y26], ["df", "mon"], ["size", "w12"], ["tall", "high"]] });
  await D.tab(TABS[0], hero);
  if (kept) await L.more(page, kept, "tab", TABS[0]).catch(() => {});
  await D.note(hero, "July 2026: 3,397 tickets, three times January. Battery faults from the spring batch reached riders in the summer; by October tickets were back to 1,561.");
  await T({ form: "slicer", base: "bars", m: "rows", by: [MODEL], title: "Model", set: [["size", "w12"], ["tall", "low"]] });
  await T({ form: "score", base: "figure", m: RATING, title: "Service in 2026 on one card", set: [["f.month", Y26], ["target", 4.5], ["form", "score"], ["more.add", RESOLVE], ["more.0.goal", 4], ["more.0.low", true], ["more.add", REPLY], ["more.1.goal", 8], ["more.1.low", true], ["size", "w12"]] });
  if (!kept) await T({ form: "line", m: RATING, by: ["month"], title: "Customer rating by month, 2026", set: [["f.month", Y26], ["df", "mon"], ["size", "w6"]] });
  const prio = await T({ form: "columns", m: "rows", by: ["month"], split: PRIO, title: "Tickets by priority, as a share of each month", set: [["f.month", Y26], ["mode", "full"], ["df", "mon"], ["size", "w6"]] });
  await T({ form: "whisker", base: "bars", m: RESOLVE, by: [PRIO, TEAM], title: "Days to resolve: the spread in each priority", set: [["f.month", Y26], ["size", "w12"]] });

  // ---- Tab 2: Warranty and workshops
  await D.tab(TABS[1]);
  const warr = await T({ form: "area", m: WARRANTY, by: ["month"], title: "Warranty cost, month by month", set: [["nf", "k"], ["df", "monyy"], ["size", "w8"]] });
  await T({ form: "figure", m: WARRANTY, title: "Warranty cost, July 2026", set: [["f.month", ["2026-07"]], ["nf", "k"], ["size", "w4"], ["say", true]] });
  await T({ form: "heat", m: "rows", by: [WEEKDAY], split: HOUR, title: "When tickets come: weekday by hour", set: [["f.month", Y26], ["size", "w6"]] });
  await T({ form: "pareto", m: WARRANTY, by: [ISSUE], title: "What warranty paid for, 2026", set: [["f.month", Y26], ["nf", "k"], ["size", "w6"]] });
  await T({ form: "pivot", m: "rows", by: [REGION], split: CHANNEL, title: "How tickets came in each region", set: [["f.month", Y26], ["pas", "row"], ["cf", "scale"], ["size", "w8"]] });
  await T({ form: "bars", m: REOPEN, by: [TEAM], title: "Tickets opened again, by team", set: [["f.month", Y26], ["size", "w4"]] });

  // ---- by hand: the warranty cost made columns with the chart icon in the tile's head (the forms that can show it)
  await D.edit(true); await D.goTab(TABS[1]);
  let asCols = false;
  if (warr) { await page.locator('[data-wg="' + warr + '"]:visible .wg-hform').first().click().catch(() => {}); await D.wait(500);
    const cb = page.locator('.wg-form[data-form="columns"]:visible, [role=menuitem][data-form="columns"]:visible, [data-v="columns"]:visible').first(); asCols = (await cb.count()) > 0; if (asCols) await cb.click(); await D.wait(800); }
  console.log("chart icon:", asCols);
  // ---- Change this chart: the priority shares' options in the editing screen's panel; Figures from…: where its figures come from
  await D.edit(true); await D.goTab(TABS[0]);
  if (prio && await L.more(page, prio, "change")) { await D.wait(1200); if (o.shots) await page.screenshot({ path: path.join(OUT, "change-this-chart.png") }); }
  await page.keyboard.press("Escape"); await D.wait(400);
  if (prio && await L.more(page, prio, "from")) {
    await D.wait(1500); if (o.shots) await page.screenshot({ path: path.join(OUT, "figures-from.png") });
    console.log("figures from: the sources offered:", (await page.locator("#ed-ch-from").innerText().catch(() => "")).replace(/\s+/g, " ").slice(0, 200));
    await page.locator("#ed-chart-win button", { hasText: /^Cancel$/ }).first().click().catch(() => page.keyboard.press("Escape")); await D.wait(500);
  }
  await D.edit(false);

  // ---- About this data
  if (o.shots) {
    fs.mkdirSync(OUT, { recursive: true });
    // on a page of KPIs it stands in Needs attention: what is off in the data, and the meaning of every measure and grouping
    await page.click("#portal-attn"); await D.wait(1200);
    await page.screenshot({ path: path.join(OUT, "about-this-data.png") });
    const db = page.locator("#wg-attn-dict"), dict = (await db.count()) > 0; if (dict) await db.click(); await D.wait(1200);
    if (dict) await page.screenshot({ path: path.join(OUT, "about-this-data-dictionary.png") });
    await page.keyboard.press("Escape"); await D.wait(500); await page.keyboard.press("Escape"); await D.wait(500);
  }
  await D.goTab(TABS[0]);
  if (o.shots) await shots(D, OUT, TABS);
  return key;
}
module.exports = { build, TABS };

if (require.main === module) (async () => {
  const { browser, page, errors } = await L.open({ width: 1500, height: 950 });
  await build(page, { shots: process.argv.includes("--shots") });
  console.log("errors:", errors.length ? errors : "none");
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
