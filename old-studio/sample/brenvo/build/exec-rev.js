// The Executive overview's "Revenue against budget, by quarter" shown live with Finance's settings of today (its quarters in date
// order, Order: By name since the touch-ups): the old live tile removed from its three dots, the tile sent again from Finance with
// three dots > Send to… > Show on, moved to the first tab, then back to its old place (second) with three dots > Move earlier.
// The screenshots are taken after the page is opened again, so no Undo note stands in them.
const L = require("./lib.js");
const { make } = require("./dash.js");
const TAB = "From the six dashboards", TITLE = "Revenue against budget, by quarter", AFTER = "Targets for 2027";
const byTitle = async (page, t) => page.evaluate((t) => { const x = PORTAL.shell.pages.list().filter((p) => p.title === t).pop(); return x ? "page-" + x.id : null; }, t);
const shown = (page) => page.evaluate(() => { const o = []; const walk = (r) => { r.querySelectorAll("[data-wg]").forEach((n) => { if (n.offsetParent && !n.querySelector("[data-wg]")) { const h = n.querySelector("h3"); o.push([n.getAttribute("data-wg"), h ? h.textContent.trim() : ""]); } }); r.querySelectorAll("*").forEach((e) => { if (e.shadowRoot) walk(e.shadowRoot); }); }; walk(document); return o; });

async function run(page) {
  const key = await byTitle(page, "Executive overview");
  await L.go(page, key); await L.engine(page, key);
  const D = make(page, key); await D.edit(false); await D.goTab(TAB);
  const old = (await shown(page)).find((x) => x[1] === TITLE);
  if (old) { if (!(await L.more(page, old[0], "remove"))) L.CANNOT.push(["Executive overview", TITLE, "its three dots offered no Remove"]); await page.waitForTimeout(800); }
  // sent again from Finance, live
  const fk = await byTitle(page, "Finance"); await L.go(page, fk); await L.engine(page, fk);
  const id = await page.evaluate(({ fk, t }) => { const x = PORTAL.kpiLive.eng[fk].list().find((y) => y.name === t && y.kpi); return x ? x.kpi.id : null; }, { fk, t: TITLE });
  if (!id) { L.CANNOT.push(["Executive overview", TITLE, "not found on Finance"]); return; }
  const F = make(page, fk); await F.edit(false);
  for (const t of await page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.map((n) => n.getAttribute("data-tab")))) { if (await page.locator('[data-wg="' + id + '"]:visible').count()) break; await F.goTab(t); }
  const ok = await L.more(page, id, "send", "::" + key); await page.waitForTimeout(800);
  console.log("Show on Executive overview:", ok);
  if (!ok) { L.CANNOT.push(["Executive overview", TITLE, "Send to… offered no Show on for the Executive overview"]); return; }
  // on the Executive overview: from Main to the first tab, then earlier until it stands after Targets for 2027
  await L.go(page, key); await L.engine(page, key); await D.edit(false);
  if (await page.locator('.wg-tab[data-tab=""]').count()) { await D.goTab(""); for (const x of await L.shownIds(page)) { await L.more(page, x, "tab", TAB); await page.waitForTimeout(500); } }
  await D.goTab(TAB);
  for (let k = 0; k < 10; k++) {
    const now = await shown(page), i = now.findIndex((x) => x[1] === TITLE), j = now.findIndex((x) => x[1] === AFTER);
    if (i < 0 || i <= j + 1) break;
    if (!(await L.more(page, now[i][0], "earlier"))) { L.CANNOT.push(["Executive overview", TITLE, "its three dots offered no Move earlier"]); break; }
    await page.waitForTimeout(900);
  }
  const now = await shown(page); console.log("on the tab:", now.map((x) => x[1]).join(" | "));
  const rev = now.find((x) => x[1] === TITLE);
  console.log("quarters:", rev ? (await page.locator('[data-wg="' + rev[0] + '"]:visible .axis span').allInnerTexts()).join(", ") : "MISSING");
}
module.exports = { run };
