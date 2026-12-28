// Finance's "Revenue 2026 month by month, set against the plan of 150 million": its panel's Targets and colours > Against the budget >
// More is better (step NF5, fault 11), so the months above the plan are no longer red; the alert band read after.
const L = require("./lib.js");
const { make } = require("./dash.js");
const TITLE = "Revenue 2026 month by month, set against the plan of 150 million";

async function run(page) {
  const key = await page.evaluate(() => { const x = PORTAL.shell.pages.list().filter((p) => p.title === "Finance").pop(); return x ? "page-" + x.id : null; });
  await L.go(page, key); await L.engine(page, key);
  const D = make(page, key); await D.edit(false);
  const id = await page.evaluate(({ key, t }) => { const x = PORTAL.kpiLive.eng[key].list().find((y) => y.name === t && y.kpi); return x ? x.kpi.id : null; }, { key, t: TITLE });
  if (!id) { L.CANNOT.push(["Finance", TITLE, "not found"]); return; }
  const band = () => page.evaluate(() => { const o = []; const walk = (r) => { r.querySelectorAll(".wg-alerts, [class*=alert]").forEach((n) => { if (n.offsetParent && n.textContent.trim()) o.push(n.textContent.replace(/\s+/g, " ").trim()); }); r.querySelectorAll("*").forEach((e) => { if (e.shadowRoot) walk(e.shadowRoot); }); }; walk(document); return o[0] || ""; });
  console.log("alert band before:", (await band()).slice(0, 300));
  await L.more(page, id, "change"); await page.waitForTimeout(1500);      // three dots > Change: the editing screen, the tile chosen in its panel
  const up = page.locator('#ed-dt-o-vsup [data-v="up"]').first();
  const f = page.locator("#pn-sec-ch-aim button.pn-fold").first();      // Targets and colours folded: opened
  if ((await f.count()) && (await f.getAttribute("aria-expanded")) === "false") { await f.click(); await page.waitForTimeout(600); }
  if (await up.isVisible().catch(() => false)) { await up.click(); await page.waitForTimeout(1000); console.log("Against the budget: More is better"); }
  else L.CANNOT.push(["Finance", TITLE, "the panel showed no Against the budget row"]);
  await D.edit(false); await page.waitForTimeout(1200);
  console.log("alert band after:", (await band()).slice(0, 300));
  const vsup = await page.evaluate(({ key, id }) => { const x = PORTAL.kpiLive.eng[key].list().find((y) => y.kpi && y.kpi.id === id); return x ? x.kpi.vsup : null; }, { key, id });
  console.log("vsup now:", vsup);
}
module.exports = { run };
