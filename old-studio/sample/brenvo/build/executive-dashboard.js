// The Executive overview of Brenvo, made as a user makes it: node sample/brenvo/build/executive-dashboard.js [--shots]
// Home > New > Dashboard: the Templates screen, Blank dashboard, Bring your figures, and the year quarter by quarter pasted in (cells
// copied from a spreadsheet: revenue, bicycles built, defect rate, tickets, rating, headcount, 2025 and 2026, from the six files).
// A second, small data set typed in the same window ("Targets for 2027"). Then the other six dashboards each send it a tile from their
// menus (Show on: live; Copy to: a copy), and the page is finished by hand in the studio: Add Figure, Chart and Table with the pane,
// a heading, a figure and a table typed, Add a KPI (the plus), the tool strip (a chart dragged out on the page), the eight handles,
// a column dragged from the sources, Undo and Redo, a tile dragged by its title, the figures of the typed set edited where its
// table stands, and full screen. A file dropped on the home opens the same window. Screenshots in sample/brenvo/showcase/executive/.
// Nothing here writes the browser's storage or puts markup or styles into the page.
const path = require("path");
const fs = require("fs");
const L = require("./lib.js");
const { make, shots, top } = require("./dash.js");

const OUT = path.join(L.SHOW, "executive");
const TABS = ["From the six dashboards", "The year at a glance"];
// the year quarter by quarter, from the six files (sales-orders, production, service-tickets, people-by-month): what is pasted
const QUARTERS = [
  ["Year", "Quarter", "Revenue (m EUR)", "Bicycles built", "Defect rate (%)", "Tickets", "Customer rating", "Headcount at quarter end"],
  ["2025", "Q1", "19.46", "7832", "2.09", "3215", "4.48", "1068"],
  ["2025", "Q2", "35.73", "9823", "2.13", "4532", "4.51", "1081"],
  ["2025", "Q3", "44.77", "10683", "2.12", "4959", "4.48", "1081"],
  ["2025", "Q4", "28.38", "8757", "2.12", "4001", "4.47", "1077"],
  ["2026", "Q1", "21.82", "8253", "2.10", "3634", "4.51", "1091"],
  ["2026", "Q2", "36.82", "9472", "5.69", "5789", "4.43", "1095"],
  ["2026", "Q3", "55.47", "12391", "3.02", "8093", "4.09", "1181"],
  ["2026", "Q4", "36.97", "9393", "1.71", "4475", "4.53", "1185"],
];
// the targets typed in: the priorities of the annual review (slide 13)
const TARGETS = [["Priority", "2026", "Target 2027"], ["Online share of sales (%)", "31", "35"], ["Customer rating", "4.34", "4.5"], ["Battery suppliers on contract", "1", "2"]];

async function build(page, o) {
  o = o || {};
  const P = o.pages || {};
  fs.mkdirSync(OUT, { recursive: true });
  const wait = (ms) => page.waitForTimeout(ms);
  const dbg = async (n) => { if (process.env.DBG) await page.screenshot({ path: path.join(process.env.DBG, "ex-" + n + ".png") }); };
  const home = (id) => page.locator("#" + id).click();

  // ---- a file dropped on the home: the window opens with it (then Cancel; the same figures are pasted below)
  await L.home(page); await wait(600);
  const csv = QUARTERS.map((r) => r.join(",")).join("\n");
  // the file dragged over the home and let go, as the browser hands a dropped file to the page (Playwright's dispatchEvent with a file)
  const dt = await page.evaluateHandle((csv) => { const d = new DataTransfer(); d.items.add(new File([csv], "brenvo-quarters.csv", { type: "text/csv" })); return d; }, csv);
  const homeHost = page.locator('.host[data-view="home"]').first();
  await homeHost.dispatchEvent("dragenter", { dataTransfer: dt }); await homeHost.dispatchEvent("dragover", { dataTransfer: dt }); await wait(400);
  const dropped = await page.locator(".docs-drop").first().isVisible().catch(() => false);
  if (o.shots) await page.screenshot({ path: path.join(OUT, "home-file-over.png") });
  await homeHost.dispatchEvent("drop", { dataTransfer: dt });
  await page.waitForFunction(() => { const b = document.getElementById("page-make") || document.getElementById("br-next"); return b && !b.disabled; }, null, { timeout: 60000 }).catch(() => {});
  await wait(800);
  const fromDrop = await page.evaluate(() => !!(document.getElementById("page-make") || document.getElementById("br-next")));
  console.log("file dropped on the home: the veil showed", dropped, "| the window read it", fromDrop);
  if (o.shots) await page.screenshot({ path: path.join(OUT, "home-file-dropped.png") });
  await page.locator(".pz-back button", { hasText: "Cancel" }).last().click().catch(() => page.keyboard.press("Escape")); await wait(600);

  // ---- New > Dashboard: the Templates screen, Blank dashboard, Bring your figures, Paste
  await home("docs-new"); await wait(400);
  await home("docs-new-dash"); await wait(1500);
  if (o.shots) await page.screenshot({ path: path.join(OUT, "new-dashboard-templates.png") });
  await page.click('#tp-win .tp-start[data-tp="blank:dashboard"]'); await wait(300);
  await page.click("#tp-make"); await wait(800);
  if (o.shots) await page.screenshot({ path: path.join(OUT, "new-dashboard-blank.png") });
  await page.click("#dn-file"); await wait(800);
  await page.click('#br-how [data-v="paste"]'); await wait(400);
  await page.fill("#br-paste", QUARTERS.map((r) => r.join("\t")).join("\n"));
  await page.waitForFunction(() => { const b = document.getElementById("page-make") || document.getElementById("br-next"); return b && !b.disabled; }, null, { timeout: 60000 });
  await wait(600);
  // the kinds of the columns: the year and the quarter group; the rates, the rating and the headcount are averaged
  const kind = async (col, v) => { const b = page.locator('#page-filters .br-col[data-col="' + col + '"] .br-sg[data-v="' + v + '"]').first(); if (!(await b.count())) return "none"; if (/\bon\b/.test(await b.getAttribute("class"))) return "was"; await b.click(); await wait(900); return "set"; };
  console.log("kinds:", [await kind("Year", "dim"), await kind("Quarter", "dim"), await kind("Defect rate (%)", "avg"), await kind("Customer rating", "avg"), await kind("Headcount at quarter end", "avg")].join(" "));
  await page.fill("#page-name", "Executive overview");
  if (o.shots) await page.screenshot({ path: path.join(OUT, "pasted-cells.png") });
  if (await page.locator("#br-next").isVisible().catch(() => false)) { await page.click("#br-next"); await wait(1200); }
  await page.click("#page-make");
  await page.waitForFunction(() => /^#page-/.test(location.hash), null, { timeout: 120000 }); await wait(2500);
  const key = await page.evaluate(() => location.hash.slice(1));
  await L.engine(page, key);
  const D = make(page, key), { T, $ } = D;
  await D.gotIt();
  const about = await page.evaluate((k) => PORTAL.kpiLive.eng[k].about({}, true), key);
  const M = {}, G = {};
  (about.measures || []).forEach((x) => { M[x[1]] = x[0]; });
  (about.dims || []).forEach((x) => { G[x[1]] = x[0]; });
  console.log("measures:", JSON.stringify(M), "groupings:", JSON.stringify(G));
  await D.clear();

  // ---- Targets for 2027: Bring > Type in, a small grid typed cell by cell (a row added with + Row); a mistake left in to edit later
  await L.newDashboard(page);
  await page.click('#br-how [data-v="type"]'); await wait(500);
  const typed = TARGETS.map((r) => r.slice()); typed[3][1] = "2";      // typed wrong; corrected below in Edit the figures
  const gridIn = (r, c) => page.locator('.pz-back .wg-grid-ed input[data-r="' + r + '"][data-c="' + c + '"]').first();
  for (let r = 0; r < typed.length; r++) {
    if (!(await gridIn(r, 0).count())) { await page.locator(".pz-back .wg-grid-ed .wg-ged-add").first().click(); await wait(300); }
    for (let c = 0; c < typed[r].length; c++) { await gridIn(r, c).click(); await page.keyboard.type(typed[r][c], { delay: 5 }); }
  }
  await page.waitForFunction(() => { const b = document.getElementById("page-make") || document.getElementById("br-next"); return b && !b.disabled; }, null, { timeout: 60000 });
  await wait(700);
  console.log("typed kinds:", await kind("Priority", "dim"));
  await page.fill("#page-name", "Targets for 2027");
  if (o.shots) await page.screenshot({ path: path.join(OUT, "typed-figures.png") });
  if (await page.locator("#br-next").isVisible().catch(() => false)) { await page.click("#br-next"); await wait(1200); }
  await page.click("#page-make");
  await page.waitForFunction((k) => /^#page-/.test(location.hash) && location.hash !== "#" + k, key, { timeout: 120000 }); await wait(2500);
  const tkey = await page.evaluate(() => location.hash.slice(1));
  await L.engine(page, tkey);
  const TD = make(page, tkey); await TD.gotIt(); await TD.clear();
  const tab = await TD.T({ form: "table", m: (await page.evaluate((k) => PORTAL.kpiLive.eng[k].about({}, true).measures.map((x) => x[0]), tkey))[0], by: ["d0"], split: "", title: "Targets for 2027", set: [["size", "w6"]] }).catch((e) => { console.log("targets table:", e.message); return null; });

  // ---- the tiles the six dashboards send: Show on (live) or Copy to (a copy of its own), from each tile's menu
  const send = async (pk, title, how) => {
    if (!pk) { console.log("no page for", title); return; }
    await L.go(page, pk); await L.engine(page, pk);
    const id = await page.evaluate(({ pk, title }) => { const x = PORTAL.kpiLive.eng[pk].list().find((y) => y.name === title && y.kpi); return x ? x.kpi.id : null; }, { pk, title });
    if (!id) { console.log("not found to send:", title); return; }
    const k = how === "show" ? "::" + key : key;
    const ok = await L.more(page, id, "send", k);
    console.log((how === "show" ? "Show on" : "Copy to") + " Executive overview:", title, ok); await wait(700);
  };
  if (tab) await send(tkey, "Targets for 2027", "show");
  await send(P.finance, "Revenue against budget, by quarter", "show");
  await send(P.production, "Defects per bicycle built, month by month", "show");
  await send(P.suppliers, "Days late, battery suppliers, month by month", "show");
  await send(P.service, "Customer rating by month, 2026", "show");
  await send(P.people, "Headcount, month by month: 1,077 to 1,185 in 2026", "copy");
  await send(P.marketing, "Orders for each euro spent, by channel, 2026", "copy");

  // ---- back on the Executive overview: what came goes on a tab of its own, the first
  await L.go(page, key); await L.engine(page, key);
  await D.clear();
  // the tiles as the page shows them: each one's id and title
  const shown = () => $("return [...r.querySelectorAll('[data-wg]')].filter((n) => n.parentNode && n.parentNode.closest && !n.parentNode.closest('[data-wg]')).map((n) => ({ id: n.getAttribute('data-wg'), name: ((n.querySelector('.panel-head h3, .panel-head h4, .k') || {}).textContent || '').trim() }));");
  const items = await shown();
  console.log("on the page now:", JSON.stringify(items));
  const sentIds = items.map((x) => x.id).filter(Boolean);
  if (sentIds.length) {
    await D.tab(TABS[0]); await D.edit(false); await D.goTab("");      // the tab made in the strip, then each tile moved there from its menu
    for (const id of sentIds) { if (!(await L.more(page, id, "tab", TABS[0]))) L.CANNOT.push(["Executive overview", "Move to a tab " + TABS[0], "no such row in the tile's menu"]); await wait(400); }
    await D.goTab(TABS[0]);
    // Edit the figures: the typed set's grid, where its table stands; the third row's 2026 put right
    const tt = (items.find((x) => x.name === "Targets for 2027") || {}).id;
    if (tt && await L.more(page, tt, "figures")) {
      await wait(1000);
      const cell = page.locator('input[data-r="3"][data-c="1"]').last();
      if (await cell.count()) { await cell.click({ clickCount: 3 }); await page.keyboard.type("1"); await wait(400); }
      if (o.shots) await page.screenshot({ path: path.join(OUT, "edit-the-figures.png") });
      await page.getByRole("button", { name: "Save the figures" }).click({ timeout: 5000 }).then(() => console.log("figures edited: the third row's 2026 is 1"), (e) => console.log("save the figures:", e.message.slice(0, 80)));
      await wait(1500);
    } else console.log("Edit the figures: not offered");
    // drag by its title (the page in rows): the headcount tile taken before the first
    const hc = (items.find((x) => /^Headcount/.test(x.name)) || {}).id, first = sentIds[0];
    if (hc && first && hc !== first) {
      await D.box(first);
      await page.dragAndDrop('[data-wg="' + hc + '"] .wg-qgrip', '[data-wg="' + first + '"]:visible', { targetPosition: { x: 20, y: 30 } }).catch((e) => console.log("drag by title:", e.message.slice(0, 80)));
      await wait(1000);
      console.log("dragged by its title, first now:", (await shown())[0].name);
    }
  }
  // ---- tab 2: The year at a glance, made in the editing screen (Edit): the strip's + Tab, the insert bar's Text, Chart and Table
  await D.tab(TABS[1]);
  const tryIt = async (what, fn) => { try { return await fn(); } catch (e) { console.log(what + ":", e.message.split("\n")[0].slice(0, 120)); L.CANNOT.push(["Executive overview", what, e.message.split("\n")[0].slice(0, 160)]); return null; } };
  const head = await D.text("2026: a hard spring, a strong autumn", "head");
  const f1 = await T({ form: "figure", m: M["Revenue (m EUR)"], title: "Revenue 2026, million euros", set: [["f.d0", ["2026"]], ["dec", "1"], ["size", "w4"]] });
  const fo = await D.text("4.53 — customer rating in the fourth quarter of 2026, back above 2025 (4.47) after 4.09 in the summer");
  const c1 = await T({ form: "columns", m: M["Revenue (m EUR)"], by: [G.Quarter], split: G.Year, title: "Revenue by quarter, 2026 beside 2025", set: [["mode", "side"], ["sort", "name"], ["size", "w6"]] });
  const t1 = await T({ form: "table", m: M["Bicycles built"], by: [G.Quarter], split: G.Year, title: "Bicycles built, quarter by quarter", set: [["sort", "name"], ["size", "w6"]] });
  const kpiId = await T({ form: "line", m: M["Defect rate (%)"], by: [G.Quarter], split: G.Year, title: "Defect rate by quarter, 2026 against 2025", set: [["sort", "name"], ["size", "w6"]] });
  const drawn = await T({ form: "line", m: M.Tickets, by: [G.Quarter], split: G.Year, title: "Tickets by quarter: the summer of 2026", set: [["sort", "name"], ["size", "w6"]] });
  // Add a chart > One of its columns: Headcount at quarter end, a chart of it (what dragging a column from the studio's sources made)
  const col = await tryIt("a chart of one of its columns", async () => {
    await D.edit(true); const before = await L.shownIds(page);
    await page.click("#ed-tool-chart"); await wait(900);
    await page.locator("#ed-ch-col").getByText("Headcount at quarter end", { exact: false }).first().click(); await wait(400);
    await page.click("#ed-chart-make"); await wait(1500);
    if (await page.locator("#wg-ok").isVisible().catch(() => false)) { await page.fill("#wg-f-title", "Headcount at the end of each quarter"); await page.click("#wg-ok"); await wait(900); }
    return (await L.shownIds(page)).find((x) => before.indexOf(x) < 0) || null;
  });
  console.log("a chart of one of its columns:", col);
  // the insert bar's Table: the four priorities of 2027 and the dashboard that follows each
  const PRI = [["Priority for 2027", "Followed on", "Its figure"], ["Two battery suppliers", "Suppliers", "Days late"], ["Online to 35% of sales", "Sales", "Online share"], ["New countries", "Sales", "Poland and Portugal"], ["Customer rating to 4.5", "Service", "Rating"]];
  const to = await D.text("", "tableown");
  await tryIt("typing the table of priorities", async () => {
    const tb = await D.box(to); await page.mouse.dblclick(tb.x + 40, tb.y + 40); await wait(500);
    for (let r = 0; r < PRI.length; r++) for (let c = 0; c < PRI[r].length; c++) { await page.keyboard.type(PRI[r][c], { delay: 2 }); await page.keyboard.press("Tab"); await wait(60); }
    await page.keyboard.press("Escape"); await wait(400);
  });
  if (o.shots) await page.screenshot({ path: path.join(OUT, "editing-screen.png") });
  // Undo and Redo in the editing screen's bar: the table taken back and put again
  await tryIt("undo and redo", async () => { const n0 = (await L.shownIds(page)).length; await page.click("#ed-undo"); await wait(900); const n1 = (await L.shownIds(page)).length; await page.click("#ed-redo"); await wait(900); const n2 = (await L.shownIds(page)).length; console.log("undo / redo, tiles:", n0, n1, n2); });
  // the eight handles: a tile chosen on the editing screen, its right edge pulled wider
  await tryIt("the handles of a chosen tile", async () => {
    const hb = await D.box(drawn); await page.mouse.click(hb.x + 24, hb.y + 22); await wait(500);
    const h = page.locator('[data-wg="' + drawn + '"]:visible .wg-hd-e').first();
    if (!(await h.count())) throw new Error("no handles on a chosen tile in the dashboard's layout in rows (templates/views/lib/widgets/hand.js: handles show on a free canvas)");
    const q = await h.boundingBox(); await page.mouse.move(q.x + 3, q.y + 3); await page.mouse.down(); await page.mouse.move(q.x + 200, q.y + 3, { steps: 10 }); await page.mouse.up(); await wait(800);
    const hb2 = await D.box(drawn); console.log("handle pulled:", Math.round(hb.w), "->", Math.round(hb2.w));
    if (o.shots) await page.screenshot({ path: path.join(OUT, "handles.png") });
  });
  await D.edit(false);
  // ---- the year at a glance, full screen
  await D.goTab(TABS[1]); await D.studio(false);
  await page.click("#portal-full"); await wait(1500);
  if (o.shots) await page.screenshot({ path: path.join(OUT, "full-screen.png") });
  await page.keyboard.press("Escape"); await wait(800);
  if (await page.evaluate(() => !!document.fullscreenElement || document.documentElement.hasAttribute("data-full"))) { await page.click("#portal-full").catch(() => {}); await wait(600); }

  if (o.shots) await shots(D, OUT, TABS);
  return { key, tkey };
}
module.exports = { build, TABS };

if (require.main === module) (async () => {
  const { browser, page, errors } = await L.open({ width: 1500, height: 950 });
  // alone: Finance and Service brought in, each with the tile it sends
  const pages = {};
  if (process.argv.includes("--with")) {
    pages.finance = await L.bring(page, "finance.xlsx", { name: "Finance" }); await L.engine(page, pages.finance);
    await L.tile(page, pages.finance, { form: "mix", base: "columns", m: "m1", by: ["d5"], title: "Revenue against budget, by quarter", set: [["f.d2", ["Revenue"]], ["form", "mix"], ["more.0.m", "m0"], ["more.0.as", "line"], ["more.0.axis", "l"], ["nf", "mil"], ["size", "w8"]] });
  }
  await build(page, { shots: process.argv.includes("--shots"), pages });
  console.log("errors:", errors.length ? errors : "none");
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
