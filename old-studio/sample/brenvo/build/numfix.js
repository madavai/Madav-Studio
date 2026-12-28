// The number check's fixes (number-check.md), by clicks only, on the last backup:
//  1-3 Finance and Finance by department: finance.xlsx brought in again with Newer file (its 2026 revenue budget now the plan of
//      150 million); Finance's note of "Revenue against budget, by quarter" written again with the new figures
//  4   Production: the defect rates divided by Units built, not Units planned (the panel's "The other measure" row)
//  5   Marketing: the tiles that count revenue for each euro spent named so (title and the measure's own name); the saved view
//      "Social only" saved again over its name
//  6-7 People: the note's 94 hires at Plant 2; the headcount title 1,085 to 1,185
//  8-9 Targets for 2027: Edit the figures, the online share named for the fourth quarter, the battery row on time instead
//  and the Executive overview's live tiles of those pages removed and shown again (a live tile keeps its settings of the day it was sent)
const path = require("path");
const L = require("./lib.js");
const { make } = require("./dash.js");

const FIN_NOTE = "The second quarter of 2026 reached 91% of its revenue budget: 36.8 million euros against 40.6. The third quarter was 3.1 million above it.";
const MKT = [["Orders for each euro spent, Q1 2026", "Revenue for each euro spent, Q1 2026"], ["Q2 2026", "Q2 2026"], ["Q4 2026", "Q4 2026"],
  ["Orders for each euro spent, by channel, 2026", "Revenue for each euro spent, by channel, 2026"]];
const HC = ["Headcount, month by month: 1,077 to 1,185 in 2026", "Headcount, month by month: 1,085 to 1,185 in 2026"];
const TARGETS = [[1, 0, "Online share of sales, fourth quarter (%)"], [3, 0, "Battery deliveries on time (%)"], [3, 1, "82.4"], [3, 2, "98"]];
const EXEC_TAB = "From the six dashboards";

const byTitle = (page, t) => page.evaluate((t) => { const x = PORTAL.shell.pages.list().filter((p) => p.title === t).pop(); return x ? "page-" + x.id : null; }, t);
const tiles = (page, key) => page.evaluate((key) => PORTAL.kpiLive.eng[key].list().filter((x) => x.kpi).map((x) => ({ id: x.kpi.id, name: x.name, k: x.kpi })), key);
const fold = async (page, sel) => { const f = page.locator("section.pn-sec:has(" + sel + ") button.pn-fold").first(); if ((await f.count()) && (await f.getAttribute("aria-expanded")) === "false") { await f.click(); await page.waitForTimeout(600); } return page.locator(sel).first(); };

// a tile of the page shown: each tab clicked until it shows (on the page as it reads, or in the editing screen)
async function show(page, D, id) {
  const tabs = [""].concat(await page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.map((n) => n.getAttribute("data-tab"))));
  for (const t of tabs) { if (await page.locator('[data-wg="' + id + '"]:visible').count()) return true; await D.goTab(t); }
  return !!(await page.locator('[data-wg="' + id + '"]:visible').count());
}
// three dots > Change: the editing screen, the tile chosen in its panel; `fn` works the panel; Escape, Done
async function change(page, D, id, what, fn) {
  await D.edit(false);
  if (!(await show(page, D, id))) { L.CANNOT.push([what, "not shown on any tab"]); return false; }
  if (!(await L.more(page, id, "change"))) { L.CANNOT.push([what, "its three dots offered no Change"]); return false; }
  await page.waitForTimeout(1500);
  await fn(); await page.keyboard.press("Escape"); await page.waitForTimeout(400); await D.edit(false);
  return true;
}
async function typeIn(page, sel, text, what) {
  const f = await fold(page, sel);
  if (!(await f.isVisible().catch(() => false))) { L.CANNOT.push([what, "the panel showed no " + sel]); return; }
  await f.fill(text); await f.press("Tab"); await page.waitForTimeout(900);
}
async function newer(page, key, file) {
  await L.go(page, key); await L.engine(page, key); const D = make(page, key); await D.edit(false);
  const [fc] = await Promise.all([page.waitForEvent("filechooser"), D.sheetTool("sheet-newer")]);
  await fc.setFiles(file); await D.wait(4000);
  await Promise.all([page.waitForEvent("load", { timeout: 60000 }).catch(() => {}), page.click("#upload-use")]);
  await D.wait(3000); await L.engine(page, key); await D.gotIt();
  return D;
}
const sumOf = (page, key, title) => page.evaluate(({ key, title }) => { const e = PORTAL.kpiLive.eng[key], x = e.list().find((y) => y.name === title && y.kpi); if (!x) return null; const f = e.figs({ kpi: x.kpi }); return f && f.all ? f.all.s : null; }, { key, title });

async function run(page) {
  // ---- 1-3 Finance and Finance by department: the newer file
  const fin = await byTitle(page, "Finance"), fbd = await byTitle(page, "Finance by department");
  console.log("Finance, revenue 2026 as a share of its budget, before:", await sumOf(page, fin, "Revenue 2026 as a share of its budget").catch(() => "?"));
  let D = await newer(page, fin, path.join(L.FILES, "finance.xlsx"));
  console.log("after the newer file:", await sumOf(page, fin, "Revenue 2026 as a share of its budget"), "| Q2 of its budget:", await sumOf(page, fin, "Revenue, second quarter 2026, of its budget"));
  const q = (await tiles(page, fin)).find((x) => x.name === "Revenue against budget, by quarter");
  if (q) await change(page, D, q.id, "Finance: the quarter's note", () => typeIn(page, "#ed-dt-memo", FIN_NOTE, "Finance: the quarter's note"));
  console.log("Finance note now:", ((await tiles(page, fin)).find((x) => x.name === "Revenue against budget, by quarter") || { k: {} }).k.memo);
  await newer(page, fbd, path.join(L.FILES, "finance.xlsx"));
  console.log("Finance by department: newer file in");

  // ---- 4 Production: the defect rates divided by Units built
  const pro = await byTitle(page, "Production"); await L.go(page, pro); await L.engine(page, pro); D = make(page, pro);
  for (const t of (await tiles(page, pro)).filter((x) => x.k.op === "pct" && x.k.m === "m3" && x.k.mb === "m0")) {
    await change(page, D, t.id, "Production: " + t.name, async () => {
      const b = await fold(page, "#ed-dt-o-mb");
      if (!(await b.isVisible().catch(() => false))) { L.CANNOT.push(["Production: " + t.name, "no The other measure row"]); return; }
      await b.click(); await page.waitForTimeout(500);
      const o = page.locator("[role=option]:visible, [role=menuitemradio]:visible, [role=menuitem]:visible, .mn-r:visible", { hasText: /^\s*Units built\s*$/ }).first();
      if (await o.count()) { await o.click(); await page.waitForTimeout(1200); }
      else { if (process.env.DBG) await page.screenshot({ path: process.env.DBG + "/mb.png" }); L.CANNOT.push(["Production: " + t.name, "the measure list offered no Units built"]); await page.keyboard.press("Escape"); }
    });
    const now = (await tiles(page, pro)).find((x) => x.id === t.id);
    console.log("Production:", t.name, "| divided by", now && now.k.mb, "| shows", await sumOf(page, pro, t.name));
  }

  // ---- 5 Marketing: revenue for each euro spent
  const mkt = await byTitle(page, "Marketing"); await L.go(page, mkt); await L.engine(page, mkt); D = make(page, mkt);
  for (const [was, now] of MKT) {
    const t = (await tiles(page, mkt)).find((x) => x.name === was && x.k.per === "m0"); if (!t) { console.log("Marketing: not found", was); continue; }
    await change(page, D, t.id, "Marketing: " + was, async () => {
      if (now !== was) await typeIn(page, "#ed-dt-title", now, "Marketing: " + was);
      await typeIn(page, "#ed-dt-o-uname", "Revenue for a euro", "Marketing: " + was);
    });
    const x = (await tiles(page, mkt)).find((y) => y.id === t.id); console.log("Marketing:", x && x.name, "|", x && x.k.uname);
  }
  await D.edit(false); await D.goTab("What a euro brings");
  await D.pill("d2", ["Social"]); await D.saveView("Social only"); await D.unpill("d2"); await D.goView("Both years");
  console.log("Marketing: Social only saved again, back on Both years");

  // ---- 6-7 People
  const ppl = await byTitle(page, "People"); await L.go(page, ppl); await L.engine(page, ppl); D = make(page, ppl);
  const jl = (await tiles(page, ppl)).find((x) => x.name === "Joined and left, month by month");
  if (jl) await change(page, D, jl.id, "People: the note", () => typeIn(page, "#ed-dt-memo", jl.k.memo.replace("85 people hired", "94 people hired"), "People: the note"));
  const hc = (await tiles(page, ppl)).find((x) => x.name === HC[0]);
  if (hc) await change(page, D, hc.id, "People: the headcount title", () => typeIn(page, "#ed-dt-title", HC[1], "People: the headcount title"));
  console.log("People:", (await tiles(page, ppl)).filter((x) => /Joined and left|^Headcount, month/.test(x.name)).map((x) => x.name + " :: " + (x.k.memo || "")).join(" | "));

  // ---- 8-9 Targets for 2027: Edit the figures
  const tg = await byTitle(page, "Targets for 2027"); await L.go(page, tg); await L.engine(page, tg); D = make(page, tg); await D.edit(false);
  await D.sheetTool("sheet-figures"); await page.waitForTimeout(1000);
  for (const [r, c, v] of TARGETS) {
    const cell = page.locator('input[data-r="' + r + '"][data-c="' + c + '"]').last();
    if (!(await cell.count())) { L.CANNOT.push(["Targets for 2027", "row " + r + " column " + c, "no such cell in Edit the figures"]); continue; }
    await cell.click({ clickCount: 3 }); await page.keyboard.press("Control+A"); await page.keyboard.type(v); await page.waitForTimeout(300);
  }
  if (process.env.DBG) await page.screenshot({ path: process.env.DBG + "/targets.png" });
  await page.getByRole("button", { name: "Save the figures" }).click({ timeout: 5000 }).catch((e) => L.CANNOT.push(["Targets for 2027", "Save the figures", e.message.slice(0, 80)]));
  await page.waitForTimeout(2000); await L.engine(page, tg);
  console.log("Targets:", JSON.stringify(await page.evaluate((k) => { const e = PORTAL.kpiLive.eng[k], x = e.list().find((y) => y.kpi); const f = e.figs({ kpi: Object.assign({}, x.kpi, { m: "m0" }) }); return f && f.rows ? f.rows.map((r) => r.n + " " + r.s.join("/")) : f; }, tg)));

}

// the Executive overview's live tiles of Finance, People and Marketing removed (each by its three dots) and shown again from its own
// page (three dots > Send to… > Show on), moved to the first tab, the quarters put in date order again (as exec-fix.js did)
const shownTiles = (page) => page.evaluate(() => { const o = []; const walk = (r) => { r.querySelectorAll("[data-wg]").forEach((n) => { if (n.offsetParent && !n.querySelector("[data-wg]")) { const h = n.querySelector("h3"); o.push([n.getAttribute("data-wg"), h ? h.textContent.trim() : ""]); } }); r.querySelectorAll("*").forEach((e) => { if (e.shadowRoot) walk(e.shadowRoot); }); }; walk(document); return o; });
async function exec(page) {
  const fin = await byTitle(page, "Finance"), ppl = await byTitle(page, "People"), mkt = await byTitle(page, "Marketing");
  // ---- the Executive overview: the live tiles of Finance, People and Marketing shown again
  const ex = await byTitle(page, "Executive overview"); let D;
  const SENT = [["Finance", fin, "Revenue against budget, by quarter", "Revenue against budget, by quarter"], ["People", ppl, HC[0], HC[1]],
    ["Marketing", mkt, MKT[3][0], MKT[3][1]]];
  await L.go(page, ex); await L.engine(page, ex); D = make(page, ex); await D.edit(false); await D.goTab(EXEC_TAB);
  for (const [, , was] of SENT) {
    const hit = (await shownTiles(page)).find((x) => x[1] === was), id = hit && hit[0];
    if (!id || !(await L.more(page, id, "remove"))) { L.CANNOT.push(["Executive overview", was, "not removed"]); continue; }
    await page.waitForTimeout(800); console.log("Executive overview: removed", was);
  }
  for (const [from, pk, , now] of SENT) {
    await page.keyboard.press("Escape"); await page.waitForTimeout(300); await L.go(page, pk); await L.engine(page, pk); const P = make(page, pk); await P.edit(false);
    const t = (await tiles(page, pk)).find((x) => x.name === now); if (!t) { L.CANNOT.push(["Executive overview", now, "not found on " + from]); continue; }
    await show(page, P, t.id);
    const ok = await L.more(page, t.id, "send", "::" + ex); await page.waitForTimeout(800); console.log("Show on Executive overview:", now, ok);
  }
  await L.go(page, ex); await L.engine(page, ex); D = make(page, ex); await D.edit(false);
  if (await page.locator('.wg-tab[data-tab=""]').count()) {
    await D.goTab("");
    for (const id of await L.shownIds(page)) { if (!(await L.more(page, id, "tab", EXEC_TAB))) L.CANNOT.push(["Executive overview", "Move to a tab " + EXEC_TAB, "no such row"]); await page.waitForTimeout(500); }
  }
  await D.goTab(EXEC_TAB);
  const rev = ((await shownTiles(page)).find((x) => x[1] === "Revenue against budget, by quarter") || [])[0];
  if (rev) {
    await L.edit(page, true); await D.goTab(EXEC_TAB); await D.choose(rev); await page.waitForTimeout(1000);
    const by = page.locator('#ed-dt-o-sort [data-v="name"]').first();
    if (await by.count()) { if ((await by.getAttribute("aria-checked")) !== "true") { await by.click(); await page.waitForTimeout(1200); } console.log("Executive overview: quarters by name"); }
    else L.CANNOT.push(["Executive overview", "Revenue against budget, by quarter", "sort = name", "the panel showed no Order row for a live tile"]);
    await page.keyboard.press("Escape"); await L.edit(page, false);
  }
  console.log("Executive overview, first tab:", (await shownTiles(page)).map((x) => x[1]).join(" | "));
}
// Production's saved measure "Defect rate" kept again from a tile that now divides by Units built (the panel's Named measure:
// Keep it, under the tile's own name), so a user who picks "My measure: Defect rate" gets the same rate as the tiles
async function rate(page) {
  const pro = await byTitle(page, "Production"); await L.go(page, pro); await L.engine(page, pro); const D = make(page, pro);
  const t = (await tiles(page, pro)).find((x) => x.name === "Defect rate, second quarter 2026");
  await change(page, D, t.id, "Production: Defect rate kept", async () => {
    const k = await fold(page, "#ed-dt-o-name");
    if ((await k.innerText()).trim() === "Keep it") { await k.click(); await page.waitForTimeout(1000); console.log("Named measure: kept"); }
    else L.CANNOT.push(["Production: Defect rate kept", "the Named measure row did not offer Keep it"]);
  });
}
// the screenshots of the dashboards the fixes touched, taken again (each tab; the first dark and at phone width)
async function pictures(page) {
  const { shots } = require("./dash.js");
  for (const [title, dir] of [["Finance", "finance"], ["Production", "production"], ["Marketing", "marketing"], ["People", "people"], ["Executive overview", "executive"]]) {
    const k = await byTitle(page, title); await L.go(page, k); await L.engine(page, k); const D = make(page, k); await D.edit(false);
    const tabs = await page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.filter((n) => n.offsetParent).map((n) => n.getAttribute("data-tab")).filter((t) => t));
    await shots(D, path.join(L.SHOW, dir), tabs); console.log("pictures:", title, tabs.join(", "));
  }
}
module.exports = { run, exec, rate, pictures };
