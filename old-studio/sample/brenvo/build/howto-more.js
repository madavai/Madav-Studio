// The How to tiles set against the budget on revenue: each one's panel, Targets and colours > Against the budget > More is better (the
// owner chose "Set More is better"), and its note's How part says that step (within the app's 400 characters). Both saved views saved
// again from the page as it is now, as they were made: 2026 in the month pill for "Only 2026", none for "Both years" (the starred one).
const L = require("./lib.js");
const { make, Y26 } = require("./dash.js");
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const STEP = "Set against (a budget uploaded)", MORE = ", Against the budget: More is better";
// the note with the step said; a note past 400 characters says the same in fewer words
function noteOf(t) {
  let n = t.replace(STEP, STEP + MORE);
  if (n.length > 400) n = n.replace("Revenue against budget as a filled area: when the year's volume is the point.", "the year's revenue volume against budget, as a filled area.")
    .replace("Set against (a budget uploaded)", "Set against (a budget)").replace("a fitted scale, set against the budget.", "a fitted scale, the budget.");
  return n;
}
const band = (page) => page.evaluate(() => { const o = []; const walk = (r) => { r.querySelectorAll(".wg-alerts, [class*=alert]").forEach((n) => { if (n.offsetParent && n.textContent.trim()) o.push(n.textContent.replace(/\s+/g, " ").trim()); }); r.querySelectorAll("*").forEach((e) => { if (e.shadowRoot) walk(e.shadowRoot); }); }; walk(document); return o[0] || ""; });

async function run(page) {
  const key = await page.evaluate(() => { const x = PORTAL.shell.pages.list().filter((p) => p.title === "How to").pop(); return x ? "page-" + x.id : null; });
  await L.go(page, key); await L.engine(page, key);
  const D = make(page, key); await D.edit(false);
  console.log("alert band before:", await band(page));
  const list = await page.evaluate((k) => PORTAL.kpiLive.eng[k].list().filter((y) => y.kpi && y.kpi.vs === "budget").map((y) => [y.kpi.id, y.name, y.kpi.tab || "", y.kpi.memo || "", !!y.kpi.vsup]), key);
  console.log("set against the budget:", list.map((x) => x[1]).join(" | "));
  // each in the editing screen: its tab, the tile chosen by its title, then its panel (a small tile's three dots sit under its filter button)
  const open = async (sel) => { const f = page.locator("section.pn-sec:has(" + sel + ") button.pn-fold").first(); if ((await f.count()) && (await f.getAttribute("aria-expanded")) === "false") { await f.click(); await page.waitForTimeout(600); } return page.locator(sel).first(); };
  for (let [id, title, tab, memo, up0] of list) {
    await D.edit(false);      // its tab: each tab of the page clicked until the tile shows
    for (const t of [tab].concat(await page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.map((n) => n.getAttribute("data-tab"))))) { await D.goTab(t); if (await page.locator('[data-wg="' + id + '"]:visible').count()) { tab = t; break; } }
    await D.edit(true);
    if (!(await D.box(id))) await D.goTab(tab);
    if (!(await D.box(id))) { L.CANNOT.push(["How to", title, "not shown on its tab " + tab + " in the editing screen"]); console.log("not shown:", title, tab); continue; }
    await D.choose(id); await page.waitForTimeout(1200);
    if (!up0) {
      const up = await open('#ed-dt-o-vsup [data-v="up"]');
      if (await up.isVisible().catch(() => false)) { await up.click(); await page.waitForTimeout(1000); }
      else L.CANNOT.push(["How to", title, "the panel showed no Against the budget row"]);
    }
    const n = noteOf(memo);
    if (n.length > 400) L.CANNOT.push(["How to", title, "its note would be " + n.length + " characters"]);
    else if (n !== memo) {
      const m = await open("#ed-dt-memo");
      if (await m.isVisible().catch(() => false)) { await m.fill(n); await m.press("Tab"); await page.waitForTimeout(800); }
      else L.CANNOT.push(["How to", title, "the panel showed no Note row"]);
    }
    await page.keyboard.press("Escape"); await page.waitForTimeout(300);
    const now = await page.evaluate(({ k, id }) => { const y = PORTAL.kpiLive.eng[k].list().find((z) => z.kpi && z.kpi.id === id); return y ? [!!y.kpi.vsup, (y.kpi.memo || "").length, (y.kpi.memo || "").indexOf("More is better") >= 0] : null; }, { k: key, id });
    console.log(title, "| more is better:", now && now[0], "| note", now && now[1], "chars, says it:", now && now[2]);
  }
  await D.edit(false);
  // the two saved views saved again over their names, as they were made
  await D.edit(false); await D.goTab("Figures and gauges");
  await D.pill("month", Y26.map((m) => MON[+m.slice(5) - 1] + " 2026"));
  await D.saveView("Only 2026"); await D.unpill("month");
  await D.saveView("Both years");
  await page.click("#portal-views"); await page.waitForTimeout(500);
  const starred = await page.locator('.wg-svr[data-name="Both years"] .wg-vstar').first().getAttribute("aria-pressed").catch(() => null);
  await page.click("#portal-views"); await page.waitForTimeout(300);
  if (starred === "false") await D.starView("Both years");
  console.log("Both years starred before:", starred);
  await D.goView("Both years"); await page.waitForTimeout(1500);
  console.log("alert band after:", await band(page));
}
module.exports = { run };
