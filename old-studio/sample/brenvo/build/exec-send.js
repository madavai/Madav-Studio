// The Executive overview's first tab, "From the six dashboards", given the three tiles that did not arrive in the first run (fault 12, fixed
// on main by NF5): Production's defects (Show on, live), People's headcount and Marketing's orders for each euro (Copy to), each sent
// from its own tile's three dots > Send to; then each moved to the tab from its menu, and the headcount dragged by its title to the front.
const L = require("./lib.js");
const { make } = require("./dash.js");
const TAB = "From the six dashboards";
const byTitle = async (page, t) => page.evaluate((t) => { const x = PORTAL.shell.pages.list().filter((p) => p.title === t).pop(); return x ? "page-" + x.id : null; }, t);

async function run(page) {
  const key = await byTitle(page, "Executive overview");
  const send = async (from, title, how) => {
    const pk = await byTitle(page, from); await L.go(page, pk); await L.engine(page, pk);
    const id = await page.evaluate(({ pk, title }) => { const x = PORTAL.kpiLive.eng[pk].list().find((y) => y.name === title && y.kpi); return x ? x.kpi.id : null; }, { pk, title });
    if (!id) { L.CANNOT.push(["Executive overview", title, "not found on " + from]); return false; }
    const D = make(page, pk); await D.edit(false);
    // the tile's own tab: each tab of the page clicked until the tile shows
    const tabs = await page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.map((n) => n.getAttribute("data-tab")));
    for (const t of tabs) { if (await page.locator('[data-wg="' + id + '"]:visible').count()) break; await D.goTab(t); }
    const ok = await L.more(page, id, "send", (how === "show" ? "::" : "") + key);
    await page.waitForTimeout(800);
    console.log((how === "show" ? "Show on" : "Copy to"), "Executive overview:", title, ok);
    if (!ok) L.CANNOT.push(["Executive overview", title, (how === "show" ? "Show on" : "Copy to") + " offered no Executive overview"]);
    return ok;
  };
  await send("Production", "Defects per bicycle built, month by month", "show");
  await send("People", "Headcount, month by month: 1,077 to 1,185 in 2026", "copy");
  await send("Marketing", "Orders for each euro spent, by channel, 2026", "copy");
  // on the Executive overview: what came in on Main moved to the first tab
  await L.go(page, key); await L.engine(page, key);
  const D = make(page, key); await D.edit(false);
  const hasMain = await page.locator('.wg-tab[data-tab=""]').count();
  if (hasMain) await D.goTab("");
  const came = hasMain ? await L.shownIds(page) : [];
  console.log("came in on Main:", came.length);
  for (const id of came) { if (!(await L.more(page, id, "tab", TAB))) L.CANNOT.push(["Executive overview", "Move to a tab " + TAB, "no such row in the tile's menu"]); await page.waitForTimeout(500); }
  await D.goTab(TAB);
  const names = () => page.evaluate(() => { const o = []; const walk = (r) => { r.querySelectorAll("[data-wg]").forEach((n) => { if (n.offsetParent && !n.querySelector("[data-wg]")) { const h = n.querySelector("h3"); o.push([n.getAttribute("data-wg"), h ? h.textContent.trim() : ""]); } }); r.querySelectorAll("*").forEach((e) => { if (e.shadowRoot) walk(e.shadowRoot); }); }; walk(document); return o; });
  let now = await names(); console.log("on the tab:", now.map((x) => x[1]).join(" | "));
  // capabilities row 99, drag by its title: the headcount tile taken by its title and dropped on the first tile
  const hc = now.find((x) => /^Headcount/.test(x[1]));
  if (hc && now[0][0] !== hc[0]) {
    // the page in rows, while arranging (Edit): the title is an HTML drag (dragstart, dragover, drop), dropped at the first tile's left
    await D.edit(true); await D.goTab(TAB);
    await page.locator('[data-wg="' + now[0][0] + '"]').first().scrollIntoViewIfNeeded();
    await page.dragAndDrop('[data-wg="' + hc[0] + '"] .wg-qgrip', '[data-wg="' + now[0][0] + '"]:visible', { targetPosition: { x: 20, y: 30 } }).catch((e) => console.log("drag:", e.message.slice(0, 100)));
    await page.waitForTimeout(1200); await D.edit(false); await D.goTab(TAB);
    now = await names(); console.log("after the drag, first:", now[0] && now[0][1]);
    if (!now[0] || now[0][0] !== hc[0]) L.CANNOT.push(["Executive overview", "Drag by its title", "the headcount tile dragged by its title onto the first tile did not move there"]);
  }
  return key;
}
module.exports = { run };
