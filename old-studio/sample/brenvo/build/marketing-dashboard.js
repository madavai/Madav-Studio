// The Marketing dashboard of Brenvo, shaped by hand as a user shapes it: node sample/brenvo/build/marketing-dashboard.js [--shots]
// marketing.xlsx brought in through New dashboard, named "Marketing"; the tiles it was built with removed; the page made a free
// canvas (the top bar's layout switch) and every tile placed by the format ribbon's four figures (column, row, width, height);
// a statement, a text, a picture and a link of the user's own; the statement dressed with the format ribbon and its look given to
// the text with the format painter; a click on a mark filtering the whole page. Its story: the flagship's launch campaigns of the
// first quarter of 2026 brought 23 euros of orders for each euro spent; the spring spent most and brought least; the fourth
// quarter spent least and earned most for each euro.
const path = require("path");
const L = require("./lib.js");
const { make, shots, top, Y26, Q } = require("./dash.js");

const OUT = path.join(L.SHOW, "marketing");
const SPEND = "m0", IMPR = "m1", VISITS = "m2", LEADS = "m3", BOOKED = "m4", RIDES = "m5", ORDERS = "m6", REV = "m7";
const CAMP = "d0", CTYPE = "d1", CHANNEL = "d2", COUNTRY = "d3", MODEL = "d5", AUD = "d6", OBJ = "d7", AGENCY = "d8";
const TABS = ["What a euro brings", "Channels and campaigns"];
const PICTURE = path.join(L.SHOW, "annual-review", "01.png");

async function build(page, o) {
  o = o || {};
  const key = await L.bring(page, "marketing.xlsx", { name: "Marketing", filters: ["Campaign type", "Channel", "Country", "Model"] });
  await L.engine(page, key);
  const D = make(page, key), { T, $ } = D;
  await D.gotIt();
  await D.clear();
  const ROI = (t) => Object.assign({ form: "figure", m: REV, set: [] }, t);

  // ---- Tab 1: What a euro brings
  const combo = await T({ form: "combo", base: "columns", m: SPEND, by: ["month"], title: "Spend and orders, month by month", set: [["m2", ORDERS], ["form", "combo"], ["nf", "k"], ["df", "monyy"], ["size", "w8"]] });
  await D.tab(TABS[0], combo);
  await D.note(combo, "March 2026: the flagship's launch, the largest campaign of the two years. The spring spent most and sold least; the autumn bought back the year.");
  await T({ form: "timeline", m: SPEND, by: ["month"], title: "The months: a click shows one", set: [["size", "w12"], ["nf", "k"]] });
  await T(ROI({ title: "Orders for each euro spent, Q1 2026", set: [["f.month", Q(2026, 1)], ["per", SPEND], ["uname", "Orders for a euro"], ["unit", "EUR"], ["dec", "1"], ["size", "w4"], ["say", true]] }));
  await T(ROI({ title: "Q2 2026", set: [["f.month", Q(2026, 2)], ["per", SPEND], ["uname", "Orders for a euro"], ["unit", "EUR"], ["dec", "1"], ["size", "w4"]] }));
  await T(ROI({ title: "Q4 2026", set: [["f.month", Q(2026, 4)], ["per", SPEND], ["uname", "Orders for a euro"], ["unit", "EUR"], ["dec", "1"], ["size", "w4"]] }));
  await T({ form: "ring", m: REV, by: [OBJ], title: "Orders' revenue by what a campaign was for", set: [["f.month", Y26], ["nf", "mil"], ["size", "w4"]] });
  const funnel = await T({ form: "funnel", m: ORDERS, by: [CHANNEL], title: "Orders by channel, 2026, largest first", set: [["f.month", Y26], ["size", "w6"]] });
  await T({ form: "bars", m: REV, by: [CAMP], title: "The campaigns that sold most, 2026", set: [["f.month", Y26], ["top", 8], ["nf", "mil"], ["size", "w6"]] });

  // ---- Tab 2: Channels and campaigns
  await D.tab(TABS[1]);
  await T({ form: "columns", m: BOOKED, by: ["month"], split: MODEL, title: "Test rides booked, by model: the flagship from March", set: [["f.month", Y26], ["df", "mon"], ["size", "w12"], ["tall", "high"]] });
  await T({ form: "ring", m: SPEND, by: [CHANNEL], title: "Where the money went, 2026", set: [["f.month", Y26], ["nf", "k"], ["size", "w4"]] });
  await T({ form: "bars", m: REV, by: [CHANNEL], title: "Orders for each euro spent, by channel, 2026", set: [["f.month", Y26], ["per", SPEND], ["uname", "Orders for a euro"], ["unit", "EUR"], ["dec", "1"], ["size", "w4"]] });
  await T({ form: "bubble", m: SPEND, by: [CAMP], title: "Each campaign of 2026: what it cost, the orders it brought, its revenue (the size)", set: [["f.month", Y26], ["m2", ORDERS], ["mz", REV], ["nf", "k"], ["size", "w12"], ["tall", "high"]] });
  await T({ form: "treemap", m: SPEND, by: [AGENCY], title: "Spend by agency, 2026", set: [["f.month", Y26], ["nf", "k"], ["size", "w4"]] });
  await T({ form: "pivot", m: REV, by: [CTYPE], split: CHANNEL, title: "Orders' revenue by kind of campaign and channel, 2026", set: [["f.month", Y26], ["nf", "k"], ["cf", "scale"], ["size", "w12"]] });

  // ---- the editing screen: the first tab laid out as a free canvas (the panel's Layout); a statement and a line of its own typed in
  // the insert bar's Text tiles. The studio's picture and link tiles, its format ribbon (size, bold, centre) and placing a tile by figures
  // are not in the latest app: listed, not made
  await D.edit(true); await D.goTab(TABS[0]);
  await page.keyboard.press("Escape"); await D.wait(400);
  const lay = page.locator('#ed-dt-lay [data-v="canvas"]').first();
  if (await lay.count()) { await lay.click(); await D.wait(1500); } else L.CANNOT.push(["Marketing", "Layout: free canvas", "no Layout row in the dashboard's panel"]);
  await D.text("Each euro of the flagship's launch brought 23 euros of orders. The spring spent most and brought least; the fourth quarter spent least and earned most for each euro.", "quote");
  await D.text("Read the figures with the month strip: a click on a month shows that month on every tile of this page.");
  L.CANNOT.push(["Marketing", "a picture tile (the annual review's cover)", "the studio's Picture is gone; a dashboard's insert bar offers Text (Text, Heading, List, Statement, Link), Table, Chart, Steps (templates/editor/screen.js 103–111, PORTAL.inserts.bar)"]);
  // a link of one's own (the insert bar's Text > Link) to the Sales dashboard
  const link = await D.text("", "link");
  if (link) {
    try {
      const v = await page.locator("#wg-p-to").first().evaluate((n) => { const o = [...n.options].find((x) => /^Sales$/.test(x.textContent)); return o ? o.value : ""; });
      await page.fill("#wg-p-title", "Revenue that followed: the Sales dashboard"); await page.press("#wg-p-title", "Tab");
      if (v) await page.locator("#wg-p-to").first().selectOption(v); await D.wait(500);
      const done = page.locator("#wg-dock-done"); if (await done.isVisible().catch(() => false)) await done.click();
    } catch (e) { L.CANNOT.push(["Marketing", "the link's words and page", e.message.split("\n")[0].slice(0, 160)]); }
  }
  L.CANNOT.push(["Marketing", "the statement dressed with the format ribbon (size, bold, centre) and the brush", "the studio's format ribbon is gone with the studio (D5)"]);
  await D.edit(false);

  // a click on a mark filters the whole page: Social on the funnel, kept as a view, then let go
  const mark = () => page.locator('[data-wg="' + funnel + '"]:visible').getByText("Social", { exact: true }).first();
  let hit = false;
  try { await mark().scrollIntoViewIfNeeded(); await mark().click(); hit = true; } catch (e) { console.log("no mark:", e.message.slice(0, 80)); }
  await D.wait(1500); console.log("click to filter:", hit, await $("return (r.textContent.match(/Showing[^.]*\\./) || [''])[0];"));
  if (hit) { await D.saveView("Social only"); await mark().click(); await D.wait(1200); }
  await D.saveView("Both years"); await D.starView("Both years");
  if (o.shots) {
    await shots(D, OUT, TABS);
    if (hit) {
      await mark().scrollIntoViewIfNeeded(); await mark().click();
      await D.wait(2000); await page.mouse.move(750, 5); await D.wait(1500); await top(page);
      await page.screenshot({ path: path.join(OUT, "1-what-a-euro-brings-click-social.png"), fullPage: true });
      await mark().click(); await D.wait(1200);
    }
  }
  return key;
}
module.exports = { build, TABS };

if (require.main === module) (async () => {
  const { browser, page, errors } = await L.open({ width: 1500, height: 950 });
  await build(page, { shots: process.argv.includes("--shots") });
  console.log("errors:", errors.length ? errors : "none");
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
