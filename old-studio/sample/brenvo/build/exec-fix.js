// The Executive overview's first tab put right: the two tiles sent there with Copy to (People's headcount, Marketing's orders for each
// euro) read "not in this data" on a page of pasted figures, so each is removed from its three dots and sent again from its own page
// with three dots > Send to… as live (Show on), as Production's defects were; then moved to the tab. "Revenue against budget, by
// quarter" there: its panel's Order row set to By name, the quarters in date order, as on Finance.
const L = require("./lib.js");
const { make } = require("./dash.js");
const TAB = "From the six dashboards";
const SENT = [["People", "Headcount, month by month: 1,077 to 1,185 in 2026"], ["Marketing", "Orders for each euro spent, by channel, 2026"]];
const byTitle = async (page, t) => page.evaluate((t) => { const x = PORTAL.shell.pages.list().filter((p) => p.title === t).pop(); return x ? "page-" + x.id : null; }, t);
// the tiles that show, read: [id, title, what the tile says when it cannot draw]
const shown = (page) => page.evaluate(() => { const o = []; const walk = (r) => { r.querySelectorAll("[data-wg]").forEach((n) => { if (n.offsetParent && !n.querySelector("[data-wg]")) { const h = n.querySelector("h3"); o.push([n.getAttribute("data-wg"), h ? h.textContent.trim() : "", (n.textContent.match(/not in this data[^.]*/) || [""])[0]]); } }); r.querySelectorAll("*").forEach((e) => { if (e.shadowRoot) walk(e.shadowRoot); }); }; walk(document); return o; });

async function run(page) {
  const key = await byTitle(page, "Executive overview");
  await L.go(page, key); await L.engine(page, key);
  const D = make(page, key); await D.edit(false); await D.goTab(TAB);
  // 1. the two broken copies removed from their three dots
  for (const [, title] of SENT) {
    const hit = (await shown(page)).find((x) => x[1] === title);
    if (!hit) { console.log("not on the tab:", title); continue; }
    console.log("on the tab:", title, hit[2] ? "(" + hit[2] + ")" : "");
    if (!(await L.more(page, hit[0], "remove"))) L.CANNOT.push(["Executive overview", title, "its three dots offered no Remove"]);
    await page.waitForTimeout(800);
  }
  // sent again, live, from their own pages: three dots > Send to… > the Executive overview under Show on
  for (const [from, title] of SENT) {
    const pk = await byTitle(page, from); await L.go(page, pk); await L.engine(page, pk);
    const id = await page.evaluate(({ pk, title }) => { const x = PORTAL.kpiLive.eng[pk].list().find((y) => y.name === title && y.kpi); return x ? x.kpi.id : null; }, { pk, title });
    if (!id) { L.CANNOT.push(["Executive overview", title, "not found on " + from]); continue; }
    const P = make(page, pk); await P.edit(false);
    const tabs = await page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.map((n) => n.getAttribute("data-tab")));
    for (const t of tabs) { if (await page.locator('[data-wg="' + id + '"]:visible').count()) break; await P.goTab(t); }
    const ok = await L.more(page, id, "send", "::" + key); await page.waitForTimeout(800);
    console.log("Show on Executive overview:", title, ok);
    if (!ok) L.CANNOT.push(["Executive overview", title, "Send to… offered no Show on for the Executive overview"]);
  }
  // on the Executive overview: what came in on Main moved to the first tab from its menu
  await L.go(page, key); await L.engine(page, key); await D.edit(false);
  if (await page.locator('.wg-tab[data-tab=""]').count()) {
    await D.goTab("");
    const came = await L.shownIds(page); console.log("came in on Main:", came.length);
    for (const id of came) { if (!(await L.more(page, id, "tab", TAB))) L.CANNOT.push(["Executive overview", "Move to a tab " + TAB, "no such row in the tile's menu"]); await page.waitForTimeout(500); }
  }
  await D.goTab(TAB);
  for (const [, title] of SENT) { const x = (await shown(page)).find((y) => y[1] === title); console.log(title, x ? (x[2] ? "BROKEN: " + x[2] : "draws") : "MISSING"); }
  // 2. "Revenue against budget, by quarter": the Order row of its panel, By name
  const rev = (await shown(page)).find((x) => x[1] === "Revenue against budget, by quarter");
  if (!rev) { L.CANNOT.push(["Executive overview", "Revenue against budget, by quarter", "not on the tab"]); return; }
  const axis = async () => (await page.locator('[data-wg="' + rev[0] + '"]:visible .axis span').allInnerTexts()).join(", ");
  console.log("quarters before:", await axis());
  await L.edit(page, true); await D.goTab(TAB); await D.choose(rev[0]); await page.waitForTimeout(1000);
  const by = page.locator('#ed-dt-o-sort [data-v="name"]').first();
  if (await by.count()) {
    if ((await by.getAttribute("aria-checked")) !== "true") { await by.click(); await page.waitForTimeout(1200); }
    console.log("Order: By name, checked", await by.getAttribute("aria-checked"));
  } else {
    const why = await page.locator("#ed-dt-o-sort, [id^=ed-dt-o-]").evaluateAll((l) => l.map((n) => n.id)).catch(() => []);
    console.log("no Order row for this tile; the panel's rows:", why.join(" "));
    L.CANNOT.push(["Executive overview", "Revenue against budget, by quarter", "sort = name", "the panel showed no Order row for this tile"]);
  }
  await page.keyboard.press("Escape"); await L.edit(page, false); await D.goTab(TAB);
  console.log("quarters after:", await axis());
}
module.exports = { run };
