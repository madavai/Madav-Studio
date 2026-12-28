// The Production dashboard of Brenvo, shaped by hand as a user shapes it: node sample/brenvo/build/production-dashboard.js [--shots]
// production.xlsx brought in through New dashboard, named "Production"; the tiles it was built with removed; two columns of the
// user's own (Add a column: a figure in bands, a formula); a measure kept under its name; three tabs of tiles in rows of varied
// widths, each described as the Add window and the pane describe it; a tile widened and moved from its menu; a member's own colour
// chosen on a legend; notes. Its story: May 2026 reached 78% of plan when a battery supplier ran late; defects rose to 5.7% in
// the second quarter and fell to 1.7% in the fourth.
const path = require("path");
const L = require("./lib.js");
const { make, shots, Y26, Q } = require("./dash.js");

const OUT = path.join(L.SHOW, "production");
const PLAN = "m0", BUILT = "m1", FIRST = "m2", DEF = "m3", SCRAP = "m5", DOWN = "m6", OVER = "m7";
const PLANT = "d0", LINE = "d1", SHIFT = "d2", MODEL = "d3", STOP = "d6", DEFECT = "d7";
const TABS = ["Output against plan", "Quality", "Plants and lines"];

async function build(page, o) {
  o = o || {};
  const key = await L.bring(page, "production.xlsx", { name: "Production", filters: ["Plant", "Line", "Shift", "Model"] });
  await L.engine(page, key);
  const D = make(page, key), { T, $ } = D;
  await D.gotIt();
  await D.clear();

  // ---- two columns of the user's own, from the page's tools (Add a column)
  // a formula: Units short = Units planned less Units built, row by row
  await D.sheetTool("sheet-column");
  await page.click('#col-kind [data-v="calc"]'); await D.wait(200);
  await page.fill("#col-name", "Units short");
  await page.selectOption("#col-a", PLAN); await page.click('#col-op [data-v="-"]'); await page.selectOption("#col-b", BUILT);
  await page.click("#col-add"); await D.wait(3000); await L.engine(page, key);
  // a figure in bands: the hours a line stood still on a shift
  await D.sheetTool("sheet-column");
  await page.click('#col-kind [data-v="band"]'); await D.wait(200);
  await page.fill("#col-name", "Downtime band");
  await page.selectOption("#col-of", DOWN); await page.fill("#col-edges", "0.5, 2, 4");
  await page.click("#col-add"); await D.wait(3000); await L.engine(page, key);
  const A = await page.evaluate((k) => PORTAL.kpiLive.eng[k].about({}, true), key);
  const SHORT = (A.measures.find((x) => x[1] === "Units short") || [])[0], BAND = (A.dims.find((x) => x[1] === "Downtime band") || [])[0];
  console.log("own columns:", SHORT, BAND);

  // ---- Tab 1: Output against plan. Varied widths: a wide combination, a narrow gauge, small charts, a strip of figures
  const hero = await T({ form: "mix", base: "columns", m: BUILT, by: ["month"], title: "Bicycles built against plan, month by month", set: [
    ["f.month", Y26], ["form", "mix"], ["more.0.m", PLAN], ["more.0.as", "line"], ["more.0.axis", "l"], ["df", "mon"], ["size", "w8"]] });
  await D.tab(TABS[0], hero);
  await D.note(hero, "May 2026: 2,856 bicycles built against 3,661 planned, 78% of plan. A battery supplier delivered late from April to June.");
  await T({ form: "gauge", base: "figure", m: BUILT, title: "Built as a share of plan, 2026", set: [["f.month", Y26], ["op", "pct"], ["mb", PLAN], ["uname", "Built of plan"], ["unit", "%"], ["dec", "1"], ["target", 100], ["size", "w4"], ["tall", "high"]] });
  await T({ form: "figure", m: SHORT, title: "Bicycles short of plan, second quarter", set: [["f.month", Q(2026, 2)], ["nf", "num"], ["size", "w3"], ["say", true]] });
  await T({ form: "figure", m: DOWN, title: "Downtime hours, second quarter", set: [["f.month", Q(2026, 2)], ["size", "w3"], ["say", true]] });
  await T({ form: "figure", m: BUILT, title: "Bicycles built, 2026 against 2025", set: [["calc", "yoyp"], ["size", "w3"]] });
  await T({ form: "figure", m: OVER, title: "Overtime hours, 2026 against 2025", set: [["calc", "yoyp"], ["size", "w3"]] });
  await T({ form: "bars", m: SHORT, by: [MODEL], title: "Short of plan by model, 2026", set: [["f.month", Y26], ["size", "w4"], ["tall", "high"]] });
  const small = await T({ form: "columns", m: SHORT, by: ["month"], title: "Bicycles short of plan, each plant on its own", set: [["f.month", Y26], ["multi", PLANT], ["df", "mon"], ["size", "w6"], ["tall", "high"]] });
  await T({ form: "heat", m: BUILT, by: [LINE], split: "month", title: "Bicycles built, line by month", set: [["f.month", Y26], ["df", "mon"], ["size", "w12"]] });

  // ---- Tab 2: Quality. A measure kept under its name, then used by the tiles of the tab
  await D.tab(TABS[1]);
  const rate = await T({ form: "line", m: DEF, by: ["month"], title: "Defects per bicycle built, month by month", set: [["op", "pct"], ["mb", BUILT], ["uname", "Defect rate"], ["unit", "%"], ["dec", "1"], ["name", true], ["target", 3], ["limit", 1], ["df", "monyy"], ["size", "w12"], ["tall", "high"], ["trend", "line"]] });
  await D.note(rate, "Defects reached 5.7% of bicycles built in the second quarter of 2026, against 2.1% a year before; 1.7% in the fourth quarter.");
  for (const [q, t] of [[2, "Defect rate, second quarter 2026"], [4, "Defect rate, fourth quarter 2026"]])
    await T({ form: "bullet", base: "figure", m: DEF, title: t, set: [["m", "@0"], ["f.month", Q(2026, q)], ["target", 3], ["limit", true], ["amber", 2.5], ["green", 2], ["dec", "1"], ["size", "w4"]] });
  await T({ form: "figure", m: FIRST, title: "Passed first time, 2026", set: [["f.month", Y26], ["op", "pct"], ["mb", BUILT], ["uname", "First-time pass"], ["unit", "%"], ["dec", "1"], ["size", "w4"], ["say", true]] });
  // (a scatter of the lines, defects across bicycles built, draws every point on one upright line on a page from a file: see the report)
  await T({ form: "bars", m: DEF, by: [LINE], title: "Defect rate by line, 2026", set: [["m", "@0"], ["f.month", Y26], ["sort", "value"], ["dec", "1"], ["size", "w6"], ["tall", "high"]] });
  await T({ form: "bars", m: DEF, by: [DEFECT], title: "The main defects, largest first", set: [["f.month", Y26], ["n", 5], ["sort", "value"], ["size", "w6"], ["tall", "high"]] });
  const leg = await T({ form: "columns", m: FIRST, by: ["month"], split: PLANT, title: "Passed first time, by plant", set: [["f.month", Y26], ["lab", false], ["leg", "a"], ["sc", "fit"], ["df", "mon"], ["size", "w12"]] });

  // ---- Tab 3: Plants and lines. The columns of the user's own as groupings and measures
  await D.tab(TABS[2]);
  await T({ form: "scatter", m: DOWN, by: [LINE], title: "Each line in 2026: hours stood still against bicycles short of plan", set: [["f.month", Y26], ["m2", SHORT], ["size", "w12"]] });
  await T({ form: "pivot", m: BUILT, by: [PLANT], split: "month", title: "Each plant's year, month by month (a share of its year)", set: [["f.month", Y26], ["pas", "row"], ["cf", "scale"], ["df", "mon"], ["size", "w12"]] });
  if (BAND) await T({ form: "bars", m: "rows", by: [BAND], title: "Shifts by downtime, 2026", set: [["f.month", Y26], ["sort", "value"], ["size", "w4"]] });
  await T({ form: "ring", m: DOWN, by: [STOP], title: "Why the lines stood still, 2026", set: [["f.month", Y26], ["size", "w4"]] });
  await T({ form: "bars", m: OVER, by: [SHIFT], split: PLANT, title: "Overtime hours by shift and plant", set: [["f.month", Y26], ["size", "w4"]] });
  await T({ form: "table", m: BUILT, by: [LINE], title: "Lines in 2026: bicycles built", set: [["f.month", Y26], ["rank", true], ["cf", "bars"], ["size", "w12"]] });

  // ---- by hand on the page: the small charts made wider and moved one place earlier from the tile's menu; Plant 2 in the accent colour
  await D.goTab(TABS[0]);
  let w = false;
  if (small) { await page.locator('[data-wg="' + small + '"] .wg-more').first().click(); await D.wait(200); const b = page.locator('.wg-mmenu .wg-mwb[data-w="w8"]').first(); if (await b.count()) { await b.click(); w = true; } }
  await D.wait(600);
  const e = await L.more(page, small, "earlier"); await D.wait(600);
  console.log("width from the menu:", w, "earlier:", e);
  await D.goTab(TABS[1]);
  let sw = 0;
  if (leg) { const sp = page.locator('[data-wg="' + leg + '"] .legend span', { hasText: "Plant 2" }).first().locator(".wg-sw"); if (await sp.count()) { await sp.scrollIntoViewIfNeeded(); await sp.click(); sw = 1; } }
  await D.wait(500);
  if (sw) {
    await page.locator(".wg-pal button", { hasText: "Pick a colour" }).first().click(); await D.wait(500);
    await page.fill("#cw-hex", "#B8652F"); await page.click("#cw-ok"); await D.wait(800);
  }
  console.log("a member's own colour:", !!sw);
  await D.goTab(TABS[0]);
  await page.keyboard.press("Escape"); await page.mouse.click(700, 60); await D.wait(500);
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
