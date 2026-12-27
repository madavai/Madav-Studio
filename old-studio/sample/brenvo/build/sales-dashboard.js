// The Sales dashboard of the fictional company, shaped by hand as a user shapes it: node sample/brenvo/build/sales-dashboard.js
// [--shots] [--backup]
// The built page is opened (lib.js), sales-orders.xlsx brought in through New dashboard, named "Sales", its filters ticked;
// then columns of the user's own (Add a column), the automatic tiles removed, four tabs of tiles each described as the Add
// window and the pane describe them (Add a KPI: the gallery, the rows of the window, Add to the page), notes, a text typed on its tile,
// filters chosen in their pills, a comparison, two saved views, one starred. --shots writes the screenshots to
// sample/brenvo/showcase/sales/; --backup presses Settings > Back up and keeps the file as showcase/workspace-backup.json.
const path = require("path");
const fs = require("fs");
const L = require("./lib.js");
const { make, top } = require("./dash.js");

const SHOTS = process.argv.includes("--shots"), BACKUP = process.argv.includes("--backup");
const OUT = path.join(L.SHOW, "sales");
const MONTHS = (y) => Array.from({ length: 12 }, (_, i) => y + "-" + String(i + 1).padStart(2, "0"));
const Y26 = MONTHS(2026), Q4 = ["2026-10", "2026-11", "2026-12"];
// the file's columns as the page keys them (anyRead: groupings d0..., figures m0..., the month)
const UNITS = "m0", REV = "m1", DISC = "m2", GP = "m4", DAYS = "m6";
const COUNTRY = "d1", REGION = "d2", CITY = "d3", CHANNEL = "d4", DEALER = "d5", TIER = "d6", LINE = "d7", PRODUCT = "d8", BOUGHT = "d9", FRAME = "d10", CUSTOMER = "d12", PAYMENT = "d13";
const BIKES = ["City", "Touring", "Cargo", "Flagship"];

// the Sales page shaped on a page already open (the annual review's script reuses it) -> its key
async function build(page, o) {
  o = o || {};

  // 1. New dashboard > Bring your figures: the file, its name, the groupings that are filters of the page
  const key = await L.bring(page, "sales-orders.xlsx", { name: "Sales", filters: ["Country", "Region", "Channel", "Product line", "Product"] });
  const id = key.slice(5);
  await L.engine(page, key);
  console.log("brought in:", key);
  const D = make(page, key), $ = D.$;

  // 2. "Got it" on the words that say how it was built at once
  await D.gotIt();

  // 3. No column of the user's own on this page: adding one (Add a column) makes the page's averaged figures (Days to deliver,
  // List price) added up and shows every grouping as a filter (an app finding, in the report)

  // 4. The tiles the page was built with, removed from its "more" menu
  const std = await page.evaluate((key) => PORTAL.kpiLive.eng[key].list().filter((x) => x.std).map((x) => x.std), key);
  for (const s of std) { await L.more(page, s, "remove"); await page.waitForTimeout(250); }

  const tab = (name, firstTile) => D.tab(name, firstTile), note = D.note, T = D.T, text = D.text;

  // ---- Tab 1: The year. A wide hero, four lead figures, then pairs of supporting tiles
  const hero = await T({ form: "mix", base: "columns", m: REV, by: ["month"], title: "Revenue and days to deliver, month by month", set: [
    ["form", "mix"], ["more.0.m", DAYS], ["more.0.as", "line"], ["more.0.axis", "r"], ["nf", "mil"], ["size", "w12"], ["tall", "high"], ["grid", true]] });
  await tab("The year", hero);
  await note(hero, "April to July 2026: a battery supplier delivered late. Days to deliver rose from 9 to almost 30 in May, and orders waited.");
  await text("2026 closed at 151 million euros of revenue: 18% above 2025 and just over the plan of 150 million. A late battery supplier held the second quarter back; September was the best month of the two years.", "quote");
  await T({ form: "gauge", base: "figure", m: REV, title: "Revenue 2026 against the plan", set: [["f.month", Y26], ["target", 150000000], ["nf", "mil"], ["size", "w3"]] });
  await T({ form: "spark", base: "figure", m: UNITS, title: "Bicycles sold in 2026", set: [["f.month", Y26], [`f.${LINE}`, ["Bicycle"]], ["amber", 36000], ["green", 40000], ["size", "w3"]] });
  await T({ form: "spark", base: "figure", m: GP, title: "Gross profit in 2026", set: [["f.month", Y26], ["nf", "mil"], ["what", true], ["size", "w3"]] });
  await T({ form: "bullet", base: "figure", m: DAYS, title: "Days to deliver in 2026", set: [["f.month", Y26], ["target", 14], ["limit", true], ["amber", 12], ["green", 10], ["dec", "1"], ["size", "w3"]] });
  await T({ form: "bridge", m: REV, by: [PRODUCT], title: "What changed from 2025 to 2026, product by product", set: [["cmp", "ytd"], ["size", "w8"]] });
  await T({ form: "line", m: DISC, by: ["month"], title: "Discount as a share of revenue, month by month in 2026", set: [["f.month", Y26], ["mb", REV], ["op", "pct"], ["uname", "Discount on revenue"], ["unit", "%"], ["dec", "1"], ["df", "mon"], ["lab", false], ["size", "w4"], ["say", true]] });
  await T({ form: "columns", m: REV, by: ["month"], title: "Revenue against the same month a year before", set: [["calc", "yoyp"], ["size", "w6"], ["say", true]] });
  await T({ form: "line", m: REV, by: ["month"], title: "Revenue year to date, against the year before", set: [["calc", "ytdy"], ["nf", "mil"], ["size", "w6"]] });
  await T({ form: "line", m: REV, by: ["month"], title: "Revenue, three-month moving average and its trend", set: [["calc", "ma3"], ["nf", "mil"], ["trend", "3"], ["df", "monyy"], ["size", "w12"], ["tall", "low"]] });

  // ---- Tab 2: Products
  await tab("Products");
  await T({ form: "area", m: UNITS, by: ["month"], split: PRODUCT, title: "Bicycles sold each month: the flagship from March 2026", set: [[`f.${LINE}`, ["Bicycle"]], ["df", "monyy"], ["size", "w12"], ["tall", "high"]] });
  await T({ form: "treemap", m: REV, by: [LINE, PRODUCT], title: "Revenue by product line and product", set: [["nf", "mil"], ["size", "w6"], ["tall", "high"]] });
  await T({ form: "sun", m: UNITS, by: [PRODUCT, FRAME], title: "Bicycles by model and frame size", set: [[`f.${LINE}`, ["Bicycle"]], ["size", "w6"], ["tall", "high"]] });
  await T({ form: "bars", m: REV, by: [REGION], split: PRODUCT, title: "Each bicycle's share of revenue, by region", set: [[`f.${LINE}`, ["Bicycle"]], ["mode", "full"], ["size", "w6"]] });
  await T({ form: "bars", m: REV, by: [PRODUCT], title: "Revenue per bicycle sold, by model", set: [[`f.${LINE}`, ["Bicycle"]], ["per", UNITS], ["uname", "Revenue per bicycle"], ["unit", "EUR"], ["dec", "0"], ["size", "w6"]] });
  await T({ form: "pareto", m: REV, by: [PRODUCT], title: "Accessories: the few that make most of the revenue", set: [[`f.${LINE}`, ["Accessory"]], ["size", "w6"]] });
  await T({ form: "bars", m: UNITS, by: [BOUGHT], title: "Accessories bought with each bicycle", set: [[`f.${LINE}`, ["Accessory"]], [`f.${BOUGHT}`, BIKES], ["size", "w6"]] });

  // ---- Tab 3: Countries and channels
  await tab("Countries and channels");
  await T({ form: "columns", m: REV, by: ["month"], split: CHANNEL, title: "Revenue by channel, month by month: online keeps growing", set: [["nf", "mil"], ["df", "monyy"], ["size", "w12"], ["tall", "high"]] });
  await T({ form: "ring", m: REV, by: [CHANNEL], title: "Channels in the fourth quarter of 2026", set: [["f.month", Q4], ["nf", "mil"], ["size", "w6"], ["tall", "high"]] });
  await T({ form: "bars", m: REV, by: [COUNTRY], title: "The ten largest countries, as a share of revenue", set: [["top", 10], ["calc", "share"], ["rank", true], ["size", "w6"], ["tall", "high"]] });
  await T({ form: "columns", m: REV, by: [REGION, COUNTRY, CITY], title: "Revenue by region: click to go to countries, then cities", set: [["drill", true], ["nf", "mil"], ["size", "w6"]] });
  await T({ form: "waterfall", m: REV, by: [REGION], title: "Revenue in 2026, region by region", set: [["f.month", Y26], ["nf", "mil"], ["size", "w6"]] });
  await T({ form: "heat", m: REV, by: [COUNTRY], split: "month", title: "Revenue by country, month by month in 2026", set: [["f.month", Y26], ["nf", "k"], ["size", "w12"]] });
  await T({ form: "pivot", m: REV, by: [REGION], split: CHANNEL, title: "Region by channel, as a share of each region", set: [["pas", "row"], ["cf", "scale"], ["size", "w4"]] });
  await T({ form: "map", m: REV, by: [COUNTRY], title: "Revenue 2026 by country, on the map", set: [["f.month", Y26], ["nf", "mil"], ["size", "w4"], ["tall", "high"]] });
  await T({ form: "columns", m: REV, by: ["month"], split: COUNTRY, title: "The two new countries, Poland and Portugal", set: [[`f.${COUNTRY}`, ["Poland", "Portugal"]], ["f.month", Y26], ["slice", CHANNEL], ["df", "mon"], ["size", "w4"]] });

  // ---- Tab 4: Dealers and customers
  await tab("Dealers and customers");
  await T({ form: "slicer", base: "bars", m: REV, by: [TIER], title: "Dealer tier", set: [[`f.${CHANNEL}`, ["Dealer"]], ["size", "w12"], ["tall", "low"]] });
  await T({ form: "pareto", m: REV, by: [DEALER], title: "Dealers: a fifth of them make most of the revenue", set: [[`f.${CHANNEL}`, ["Dealer"]], ["size", "w6"]] });
  await T({ form: "table", m: REV, by: [DEALER], title: "The twenty largest dealers in 2026", set: [[`f.${CHANNEL}`, ["Dealer"]], ["f.month", Y26], ["top", 20], ["rank", true], ["amber", 800000], ["green", 1200000], ["size", "w6"]] });
  await T({ form: "whisker", base: "bars", m: DAYS, by: [CHANNEL, CITY], title: "Days to deliver: the spread in each channel", set: [["size", "w6"]] });
  await T({ form: "hist", base: "bars", m: REV, by: [DEALER], title: "How dealers' revenue is spread", set: [[`f.${CHANNEL}`, ["Dealer"]], ["size", "w6"]] });
  await T({ form: "pie", m: REV, by: [PAYMENT], title: "How customers pay", set: [["look", "3d"], ["size", "w6"]] });
  await T({ form: "bars", m: REV, by: [CUSTOMER], split: PAYMENT, title: "Private and business customers, by payment", set: [["mode", "full"], ["size", "w6"]] });
  await T({ form: "bars", m: DISC, by: [TIER], title: "Discount as a share of revenue, by dealer tier", set: [[`f.${CHANNEL}`, ["Dealer"]], ["op", "pct"], ["mb", REV], ["uname", "Discount on revenue"], ["unit", "%"], ["dec", "1"], ["size", "w6"]] });
  await T({ form: "fcast", base: "figure", m: REV, title: "Revenue forecast to the end of the year", set: [["size", "w6"]] });
  await T({ form: "figure", m: REV, title: "Revenue 2026: what if more bicycles sold at a higher price", set: [["f.month", Y26], ["nf", "mil"], ["what", true], ["wa", UNITS], ["wb", "m5"], ["size", "w6"]] });
  await T({ form: "score", base: "figure", m: REV, title: "The year on one card", set: [["f.month", Y26], ["target", 150000000], ["form", "score"], ["more.add", GP], ["more.0.goal", 50000000], ["more.add", DAYS], ["more.1.goal", 14], ["more.1.low", true], ["size", "w12"]] });

  // ---- the page: back on the first tab, a filter chosen in its pill, the comparison, saved views
  await D.goTab("The year");
  await page.waitForTimeout(600);
  const pill = D.pill, unpill = D.unpill, compare = D.compare, saveView = D.saveView, starView = D.starView;

  // "2026 only": the months of 2026, compared with a year before
  await pill("month", Y26.map((m) => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m.slice(5) - 1] + " 2026"));
  await compare("year");
  await saveView("2026 only");
  // "Flagship": every month, the flagship alone
  await compare(""); await unpill("month");
  await pill(PRODUCT, ["Flagship"]);
  await saveView("Flagship");
  await unpill(PRODUCT);
  await saveView("Both years");
  await starView("Both years");
  await page.waitForTimeout(800);

  if (o.shots) await shots(page, $);
  return key;
}
module.exports = { build, shots };

if (require.main === module) (async () => {
  const { browser, page, errors } = await L.open({ scale: SHOTS ? 2 : 1 });
  const key = await build(page, { shots: SHOTS });
  // what the page keeps, read (never written) to say whether a second run gives the same dashboard
  const kept = await page.evaluate((key) => { const all = JSON.parse(localStorage.getItem("portal.widgets") || "{}")[key]; return all ? { star: all.star, views: all.views.map((v) => ({ id: v.id, name: v.name, items: v.items, f: v.f || null, tab: v.tab || "", cmp: v.cmp || null })) } : null; }, key);
  // a tile's id is made of the clock (widgets.js newId), so the signature leaves ids out: the same tiles, options, tabs and views
  const noIds = JSON.stringify(kept.views.map((v) => ({ name: v.name, f: v.f, tab: v.tab, cmp: v.cmp, star: v.id === kept.star, items: v.items.map((it) => { const c = Object.assign({}, it); delete c.id; return c; }) })));
  const sig = require("crypto").createHash("sha256").update(noIds).digest("hex").slice(0, 16);
  console.log("views:", kept.views.map((v) => v.name + (v.id === kept.star ? " (starred)" : "")).join(", "), "| signature", sig);
  if (BACKUP) { const to = path.join(L.SHOW, "workspace-backup.json"); const n = await L.backup(page, to); console.log("backup:", to, (n / 1048576).toFixed(1) + " MB"); }
  console.log("tiles:", await page.evaluate((key) => PORTAL.kpiLive.eng[key].list().length, key), "errors:", errors.length ? errors : "none");
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });

// each tab in the reading view (the studio folded away), light; the first tab dark too
async function shots(page, $) {
  fs.mkdirSync(OUT, { recursive: true });
  const studioOn = await page.evaluate(() => document.documentElement.hasAttribute("data-studio"));
  if (studioOn) { await page.click("#portal-studio"); await page.waitForTimeout(600); }
  await page.mouse.move(750, 5, { steps: 8 });      // no hint left under the pointer
  await page.waitForTimeout(5000);      // what the bar and the page's line said fades first
  const tabs = ["The year", "Products", "Countries and channels", "Dealers and customers"];
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  for (let i = 0; i < tabs.length; i++) {
    await page.locator('.wg-tab[data-tab="' + tabs[i] + '"]').first().click();
    await page.waitForTimeout(2500);
    await top(page);
    await page.screenshot({ path: path.join(OUT, (i + 1) + "-" + slug(tabs[i]) + ".png"), fullPage: true });
    if (i === 0) {
      await page.click("#portal-theme"); await page.waitForTimeout(1500);
      await page.screenshot({ path: path.join(OUT, "1-" + slug(tabs[0]) + "-dark.png"), fullPage: true });
      await page.click("#portal-theme"); await page.waitForTimeout(1000);
    }
  }
  // the view "2026 only" (the months of 2026, compared with a year before), on the first tab
  await page.locator('.wg-tab[data-tab="' + tabs[0] + '"]').first().click();
  await page.click("#portal-views"); await page.waitForTimeout(300);
  await page.locator('.wg-svr[data-name="2026 only"] .wg-vgo').first().click();
  await page.waitForTimeout(2500); await page.mouse.move(750, 5, { steps: 8 }); await page.waitForTimeout(4500);
  await page.screenshot({ path: path.join(OUT, "1-the-year-view-2026-only.png"), fullPage: true });
  await page.click("#portal-views"); await page.waitForTimeout(300);
  await page.locator('.wg-svr[data-name="Both years"] .wg-vgo').first().click();
  await page.waitForTimeout(1500);
}
