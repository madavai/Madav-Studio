// The capabilities new on main since #307, on the How to (the owner, 17 December 2026: "Add the new capabilities"; "Yes, each time":
// every capability a user can make by hand gets a How to tile with its business context and its clicks). A tab of their own,
// "Gathering and arranging", made by clicks only:
//   - Collect (a tile's three dots) on Sales and Service, then the basket's Add to this dashboard: two tiles collected and added
//   - Add a chart taking many: one chart of Production and one of Marketing ticked in one window, Live from their source, placed at once
//   - Change into a chart: a text of words, chosen, changed into the chart of this dashboard's column Channel, in its place
//   - a text with its Note line (the right pane's "A line under it")
//   - texts for what is set on the page, not on a tile: the eye list, the Standard saved view, Save as…, Download information only,
//     the Add pill
// Each chart's note says when to use it, what it shows and how (three dots > Add a note). Then both saved views saved again.
const path = require("path");
const L = require("./lib.js");
const { make, shots } = require("./dash.js");
const HA = require("./howto-all.js");

const TAB = "Gathering and arranging";
const byTitle = (page, t) => page.evaluate((t) => { const x = PORTAL.shell.pages.list().filter((p) => p.title === t).pop(); return x ? "page-" + x.id : null; }, t);
const idOf = (page, key, t) => page.evaluate(({ k, t }) => { const y = PORTAL.kpiLive.eng[k].list().filter((z) => z.kpi && z.name === t).pop(); return y ? y.kpi.id : null; }, { k: key, t });
const words = (page, id) => page.evaluate((id) => { let o = ""; const walk = (r) => { r.querySelectorAll('[data-wg="' + id + '"]').forEach((n) => { if (n.offsetParent && !o) o = n.innerText; }); r.querySelectorAll("*").forEach((e) => { if (e.shadowRoot) walk(e.shadowRoot); }); }; walk(document); return o; }, id);

const COLLECT = [["Sales", "Revenue 2026 against the plan"], ["Service", "Customer rating by month, 2026"]];
const MANY = [["Production", "Bicycles built against plan, month by month"], ["Marketing", "Spend and orders, month by month"]];
const NOTE = {
  collected: (what, from) => "When to use it: For the weekly meeting the managing director collects tiles while reading other dashboards, then adds them here in one go. Shows: " + what + ", collected on " + from + " and added here, drawn live by " + from + ". How: on " + from + ", the tile's three dots > Collect; here, the basket at the bottom right > Add to this dashboard.",
  many: (what, from) => "When to use it: The operations and marketing heads want the month's output and spend side by side: two charts of two dashboards, ticked in one window and placed at once. Shows: " + what + ", live from " + from + ". How: Edit > Chart > Production, its chart ticked; Marketing, its chart ticked; Live from their source > Place 2 charts.",
  into: "When to use it: A slot planned in words becomes the chart once it is decided: the analyst wrote where the channel mix would go, then changed the words into that chart, in their place and size. Shows: units sold by channel, from this dashboard's own column Channel. How: Edit > click the text > Change into a chart (the right pane's head) > Channel > Put it in its place.",
};
const LINE = ["A text with a line under it. When to use it: a statement for the board, with its source in small type beneath. How: Edit > Text on the insert bar, its words typed; then the right pane's Note, \"A line under it\".", "Source: Brenvo's sales orders, 2025 and 2026."];
const TEXTS = [
  "Everything on this dashboard (the eye list on the top bar). When to use it: before the monthly meeting the finance lead hides the tiles not needed today, without removing them, and puts the rest in the order of the talk. Shows: every tile, tab by tab, with up, down and an eye. How: the eye list on the top bar; up or down to move a tile, the eye to hide or show it, then Done.",
  "Saved views > Standard (As built). When to use it: after much changing, the analyst looks at the dashboard as its file first built it, without losing the views of their own. Shows: the dashboard as it was built from its file. How: the layers icon on the top bar > Standard; back with Both years.",
  "Save as… (the editing screen's top line). When to use it: the finance lead keeps this dashboard as a template for next year's, or one tab's layout to use again. How: Edit > Save as… > the whole as a template, or this tab as a layout. A template then stands under New.",
  "Download > This page, information only. When to use it: the board pack gets the page as it shows now, in a file with nothing to click and no program in it. How: Download on the top bar > This page, information only. Beside it: as HTML, as PDF, as a presentation file.",
  "Add, the pill at the foot of the page. When to use it: while reading, the sales head adds a text or a chart without looking for Edit first. Shows: the insert bar's choices: Text, Table, Chart, Blocks, Steps and Picture. How: Add at the foot of the page, then the kind.",
];

// a text of the insert bar: a new text reads "Your text" (main #317), so its words are chosen whole and typed over; checked after
async function text(page, D, tab, said) {
  await D.edit(true); await D.goTab(tab);
  const before = await L.shownIds(page);
  await page.click("#ed-tool-text"); await page.waitForTimeout(400);
  await page.locator("[role=menuitem]:visible, .mn button:visible, [role=menu] button:visible", { hasText: /^\s*Text\s*$/ }).first().click(); await page.waitForTimeout(1200);
  await page.waitForTimeout(800);
  const id = (await L.shownIds(page)).find((x) => before.indexOf(x) < 0); if (!id) { L.CANNOT.push(["How to", "a text", "the insert bar made no tile"]); return null; }
  return typeOn(page, D, id, said);
}
async function typeOn(page, D, id, said) {      // words typed on a text: chosen, opened for typing, all its words chosen, typed over
  for (let k = 0; k < 3; k++) {
    let b = await D.box(id);
    if (b.y > 500 || b.y < 80) { await page.mouse.move(700, 450); await page.mouse.wheel(0, b.y - 300); await page.waitForTimeout(600); const r = await page.locator('[data-wg="' + id + '"]:visible').first().boundingBox(); b = { x: r.x, y: r.y, w: r.width, h: r.height }; }      // clear of the insert bar at the foot
    const at = [b.x + 40, b.y + Math.min(26, b.h / 2)];      // its first line: a text beside a tall chart is as tall as it, its words at its top
    await page.mouse.click(at[0], at[1]); await page.waitForTimeout(500);
    await page.mouse.click(at[0], at[1]); await page.waitForTimeout(500);
    await page.keyboard.press("Control+a"); await page.keyboard.type(said, { delay: 1 }); await page.keyboard.press("Escape"); await page.waitForTimeout(1500);
    if ((await words(page, id)).replace(/\s+/g, " ").trim() === said) return id;
  }
  console.log("CHECK the text reads:", (await words(page, id)).slice(0, 120)); L.CANNOT.push(["How to", "a text", "typed but reads otherwise: " + said.slice(0, 60)]);
  return id;
}
async function closeWin(page) { const c = page.locator(".pz-back:visible button", { hasText: /^\s*(Cancel|Close)\s*$/ }).last(); if (await c.count()) await c.click(); await page.waitForTimeout(500); }
async function chip(page, name) {      // a source chip of Add a chart, by its name (its count beside it)
  const c = page.locator(".pz-back:visible button", { hasText: new RegExp("^\\s*" + name + "\\s*\\d*\\s*$") }).first();
  if (!(await c.count())) throw new Error("no source " + name + " in Add a chart");
  await c.click(); await page.waitForTimeout(900);
}
async function tick(page, title) {      // a chart card of the source shown, ticked
  const c = page.locator('.pz-back:visible button.cz-c[title="' + title.replace(/"/g, '\\"') + '"]').first();
  if (!(await c.count())) throw new Error("no chart " + title + " in this source");
  if ((await c.getAttribute("aria-checked")) !== "true") await c.click(); await page.waitForTimeout(500);
}

async function run(page) {
  const key = await byTitle(page, "How to");
  // 1. Collect on Sales and Service, while reading
  for (const [dash, title] of COLLECT) {
    const k = await byTitle(page, dash); await L.go(page, k); await L.engine(page, k);
    const D = make(page, k); await D.edit(false);
    const id = await idOf(page, k, title); if (!id) { L.CANNOT.push([dash, title, "no tile of this title"]); continue; }
    for (const t of await page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.map((n) => n.getAttribute("data-tab")))) { if (await page.locator('[data-wg="' + id + '"]:visible').count()) break; await D.goTab(t); }
    const ok = await L.more(page, id, "collect"); await page.waitForTimeout(800);
    console.log("collected:", dash, title, ok, "|", (await page.locator("#portal-basket").innerText().catch(() => "")).trim());
  }
  // 2. the How to: the new tab (+ Tab beside the tabs), the basket's Add to this dashboard
  await L.go(page, key); await L.engine(page, key);
  const D = make(page, key); await D.edit(false);
  if (!(await page.locator('.wg-tab[data-tab="' + TAB + '"]').count())) {
    await page.locator("#wg-tabadd").first().click(); await page.waitForTimeout(400);
    await page.locator(".wg-tpop .wg-tin").fill(TAB); await page.locator(".wg-tpop .wg-tin").press("Enter"); await page.waitForTimeout(900);
  }
  await D.goTab(TAB);
  let before = await L.shownIds(page);
  await page.click("#portal-basket"); await page.waitForTimeout(600); await page.click("#bk-here"); await page.waitForTimeout(2500);
  await D.edit(false);
  console.log("said:", (await page.evaluate(() => { const o = []; document.querySelectorAll("[role=status], .wg-said, #portal-said").forEach((n) => { if (n.offsetParent && n.textContent.trim()) o.push(n.textContent.trim()); }); return o.join(" | "); })).slice(0, 160));
  // the pieces land on a tab "Main" the basket makes (seen on main #318), not on the tab shown: each moved here with three dots > Move to a tab
  const tabsNow = await page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.map((n) => n.getAttribute("data-tab")));
  let added = [];
  for (const t of tabsNow) { if (t === TAB) continue; await D.goTab(t); const ids = await L.shownIds(page); const inTab = await page.evaluate(({ k, ids }) => ids.filter((id) => { const y = PORTAL.kpiLive.eng[k].list().find((z) => z.kpi && z.kpi.id === id); return !y || !y.kpi.tab || y.kpi.tab === "Main"; }), { k: key, ids }); if (t === "" || t === "Main") { added = inTab; break; } }
  for (const id of added) { const ok = await L.more(page, id, "tab", TAB); await page.waitForTimeout(700); if (!ok) L.CANNOT.push(["How to", "a collected tile", "Move to a tab offered no " + TAB]); }
  console.log("added from the basket:", added.length, "| the tabs now:", (await page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.map((n) => n.getAttribute("data-tab") + ":" + n.innerText.replace(/\s+/g, " ").trim()))).join(" | "));
  await D.goTab(TAB);
  if (await page.locator("#portal-basket").isVisible().catch(() => false)) { await page.click("#portal-basket"); await page.waitForTimeout(500); const e = page.locator("#bk-empty"); if (await e.isVisible().catch(() => false)) { await e.click(); await page.waitForTimeout(500); const again = page.locator(".pz-back:visible .pz-go").last(); if (await again.isVisible().catch(() => false)) await again.click(); } await page.keyboard.press("Escape"); }
  const made = [];
  for (const [i, id] of added.entries()) made.push([id, NOTE.collected(COLLECT[i] ? COLLECT[i][1].replace(/^./, (c) => c.toLowerCase()) : "a tile", COLLECT[i] ? COLLECT[i][0] : "another dashboard")]);
  // 3. Add a chart taking many: one of Production, one of Marketing, live, placed at once
  await D.edit(true); await D.goTab(TAB);
  before = await L.shownIds(page);
  await page.click("#ed-tool-chart"); await page.waitForTimeout(1200);
  try {
    for (const [dash, title] of MANY) { await chip(page, dash); await tick(page, title); }
    const live = page.locator(".pz-back:visible button", { hasText: /Live from their source/ }).first();
    if (await live.count()) { if ((await live.getAttribute("aria-checked")) === "false" || (await live.getAttribute("aria-pressed")) === "false") await live.click(); }
    const go = page.locator("#ed-chart-make"); console.log("the window's button:", (await go.innerText()).trim());
    await go.click(); await page.waitForTimeout(3000);
  } catch (e) { L.CANNOT.push(["How to", "Add a chart, many", String(e.message).split("\n")[0]]); console.log("many:", e.message.split("\n")[0]); await closeWin(page); }
  const placed = (await L.shownIds(page)).filter((x) => before.indexOf(x) < 0);
  console.log("placed at once:", placed.length);
  placed.forEach((id, i) => made.push([id, NOTE.many(MANY[i] ? MANY[i][1].replace(/^./, (c) => c.toLowerCase()) : "a chart", MANY[i] ? MANY[i][0] : "its source")]));
  // 4. a text changed into a chart: its words typed, the text chosen, Change into a chart, the column Channel, Put it in its place
  await D.edit(true); await D.goTab(TAB);
  const tid = await text(page, D, TAB, "The channel mix will stand here: revenue by channel, once the sales head has chosen how to show it.");
  if (tid) {
    await D.edit(true); const b = await D.box(tid); await page.mouse.click(b.x + 8, b.y + 8); await page.waitForTimeout(900);
    before = await L.shownIds(page);
    try {
      await page.click("#ed-hchart"); await page.waitForTimeout(1200);
      await chip(page, "How to");      // the window opens on the source last used: this dashboard's own columns chosen
      // the column's card: its visible words are its name alone (its preview's labels are in its text too, so they are read as shown)
      const cards = page.locator(".pz-back button.cz-c");
      const at = await cards.evaluateAll((ns) => ns.findIndex((n) => n.offsetParent && n.innerText.trim() === "Channel"));
      if (at < 0) throw new Error("no column Channel among this dashboard's columns");
      const col = cards.nth(at);
      await col.click(); await page.waitForTimeout(600);
      const go = page.locator("#ed-chart-make"); console.log("the window's button:", (await go.innerText()).trim());
      await go.click(); await page.waitForTimeout(2500);
    } catch (e) { L.CANNOT.push(["How to", "Change into a chart", String(e.message).split("\n")[0]]); console.log("into:", e.message.split("\n")[0]); await closeWin(page); }
    const now = (await L.shownIds(page)).filter((x) => before.indexOf(x) < 0);
    console.log("changed into a chart:", now.length, "| the text still there:", (await L.shownIds(page)).includes(tid));
    // the chart stands in the text's place and keeps its id: read from what the page now holds there
    const into = now[0] || (await page.evaluate(({ k, id }) => { const y = PORTAL.kpiLive.eng[k].list().find((z) => z.kpi && z.kpi.id === id); return y && y.kpi.form && y.kpi.form !== "text" ? id : null; }, { k: key, id: tid }));
    console.log("the text is now a chart:", !!into);
    if (into) made.push([into, NOTE.into]);
  }
  // 5. a text's Note line ("A line under it", the right pane's Leads to card): kept in the panel but shown nowhere when the page
  // reads (tried on main #318), so no tile is made of it; it goes to the list
  L.CANNOT.push(["How to", "a text's Note line", "Edit > the text > Leads to > Note (\"A line under it\"): kept in the panel, shown nowhere under the text when the page reads"]);
  // 6. the page's own tools, a text each
  for (const t of TEXTS) await text(page, D, TAB, t);
  // a text left reading "Your text" (the first one made after the change into a chart, seen on main #318): its words typed on it again
  await D.edit(true); await D.goTab(TAB);
  const have = []; for (const id of await L.shownIds(page)) have.push([id, (await words(page, id)).replace(/\s+/g, " ").trim()]);
  const left = TEXTS.filter((t) => !have.some((h) => h[1] === t));
  const blank = have.filter((h) => h[1] === "Your text").map((h) => h[0]);
  for (let i = 0; i < left.length && i < blank.length; i++) { await typeOn(page, D, blank[i], left[i]); console.log("typed again:", left[i].slice(0, 40), "|", (await words(page, blank[i])).slice(0, 40)); }
  // 7. the notes of the charts, on the page as it reads
  await D.edit(false); await D.goTab(TAB);
  for (const [id, note] of made) {
    if (note.length > 400) { console.log("NOTE TOO LONG", note.length); continue; }
    await D.note(id, note).catch((e) => L.CANNOT.push(["How to", "the note on " + id, String(e.message).split("\n")[0].slice(0, 140)]));
  }
  console.log("tiles on", TAB + ":", (await L.shownIds(page)).length);
  await HA.views(page);
}
async function pictures(page) {
  await page.reload(); await page.waitForTimeout(3000); const no = page.locator("#tour-no"); if (await no.isVisible().catch(() => false)) await no.click();
  const key = await byTitle(page, "How to"); await L.go(page, key); await L.engine(page, key);
  const D = make(page, key); const tabs = await page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.filter((n) => n.offsetParent).map((n) => n.getAttribute("data-tab")));
  const i = tabs.indexOf(TAB); if (i < 0) { console.log("no tab", TAB); return; }
  // another tab first: a tab with live tiles of other dashboards, drawn first on opening, stands once per live tile (an app fault,
  // seen on every main since #295); a second drawing stands once
  await D.goTab(TAB); await page.waitForTimeout(4000);      // its live tiles' sources loaded
  await D.goTab(tabs[0]); await page.waitForTimeout(1500);
  await D.goTab(TAB); await page.waitForTimeout(2500);
  const boards = await page.evaluate(() => { let n = 0; const walk = (r) => { r.querySelectorAll(".wg-board").forEach((x) => { if (x.offsetParent) n++; }); r.querySelectorAll("*").forEach((x) => { if (x.shadowRoot) walk(x.shadowRoot); }); }; walk(document); return n; });
  console.log("boards drawn on the tab:", boards);
  await require("./dash.js").top(page); await page.mouse.move(750, 5, { steps: 4 }); await require("./dash.js").unfocus(page); await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(L.SHOW, "how-to", (i + 1) + "-" + require("./dash.js").slug(TAB) + ".png"), fullPage: true });
}
module.exports = { run, pictures, TAB, text, typeOn };
