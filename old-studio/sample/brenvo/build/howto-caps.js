// The dashboard capabilities new on main since #318, on the How to (the owner, 19 December 2026: "How to new capabilities"; the
// standing choice "Yes, each time": every capability a user can make by hand gets a How to tile with its business context and its
// clicks; chosen "Make where it lives": what belongs to the whole dashboard, its steps, looks and weather, is made on the How to
// itself and explained by a text; a reading tool that keeps nothing gets a text with its clicks). By clicks only, in parts:
//   howtoforms   the four new chart forms (Figures in a row, Every line, List with columns, Started and stopped) with their options,
//                on the tabs of their family, made in the chart window as howto-all.js makes tiles (its run, these tiles)
const L = require("./lib.js");
const HA = require("./howto-all.js");
const NC = require("./newcaps.js");
const { Y26, make } = require("./dash.js");

const UNITS = "m0", REV = "m1", COST = "m3", GP = "m4", DAYS = "m6";
const COUNTRY = "d1", REGION = "d2", CHANNEL = "d4", DEALER = "d5", LINE = "d7", PRODUCT = "d8";
const F26 = ["f.month", Y26], DEAL = [`f.${CHANNEL}`, ["Dealer"]], BIKE = [`f.${LINE}`, ["Bicycle"]];
const PER = (name) => [["per", UNITS], ["uname", name || "Revenue per unit"], ["unit", "EUR"], ["dec", "0"]];
const MARGIN = [["op", "pct"], ["mb", REV], ["uname", "Gross margin"]];
const t = (form, m, by, title, what, ctx, set, o) => Object.assign({ form, m, by: by || [], title, what, ctx, set: set || [] }, o || {});

// what the chart window takes for these forms but the chart does not draw (seen on main #436, pictures of the tiles of a first run):
// Figures in a row: its formula, Figures as, Decimals, the filter on the tile, the further measures (its figures are added in the
// panel, What it counts > One more: Add…); List with columns: Order by name, Figures as, its formula; Every line: its measure, its
// division and its calculation (every line shows the same columns); Started and stopped: its division, Figures off. They are kept
// out of the tiles below, so a note says only what shows, and listed as "nominal" in not-offered.json (NOMINAL).
const FORMS = [
  { name: "Figures and gauges", part: 1, tiles: [
    t("figs", REV, [], "Figures in a row", "2026 revenue in one row", "The managing director opens the meeting with one row of figures: the latest month and its change, the average month and the year.",
      [F26, ["calc", "avg"], ["size", "w12"]], { figs: ["The later month, with its change", "Average a member a month", "The total"] }),
  ] },
  { name: "Tables and pivots", part: 1, tiles: [
    t("keys", REV, [DEALER], "List with columns, dealers", "dealer revenue with each dealer's share, ten at a time", "The dealer manager pages through the dealer network, ten dealers at a time, for one region picked on the tile.",
      [DEAL, ["n", 10], ["slice", REGION], ["calc", "share"], ["size", "w6"]]),
    t("lines", REV, [], "Every line, bicycles", "every order line of bicycles in 2026, column by column", "When a figure looks odd, the controller reads the order lines behind it, for one channel picked on the tile.",
      [F26, BIKE, ["slice", CHANNEL], ["calc", "avg"], ["size", "w12"]]),
  ] },
  { name: "Lines and areas", part: 1, tiles: [
    t("flow", REV, [DEALER], "Dealers started and stopped", "how many dealers placed a first order and how many stopped, month by month", "The dealer manager sees each month how many dealers came in and how many went quiet, for one region picked on the tile.",
      [DEAL, ["slice", REGION], ["leg", "a"], ["calc", "run"], ["size", "w12"]]),
  ] },
];
const NOMINAL = [
  ["figs", "Figures in a row", ["Formula / divided by", "Figures as (K, M, currency)", "Decimals", "Filter on the tile"], "Figures in a row, margin / Figures in a row", "the window took it; the tile draws one figure of the measure itself, in full, with no picker on the tile"],
  ["keys", "List with columns", ["Order by name", "Figures as (K, M, currency)", "Formula / divided by"], "List with columns, dealers / margin", "the window took it; the list stays largest first, in full figures, the measure itself"],
  ["lines", "Every line", ["Formula / divided by"], "Every line, per unit", "the window took it; every line shows the same columns whatever the measure"],
  ["flow", "Started and stopped", ["Formula / divided by", "Figures off"], "Products started and stopped", "the window took it; the chart counts members started and stopped, its figures shown"],
];

// a row of figures: the tile chosen on the editing screen (a click in its body), What it counts opened, One more: Add… and a kind
async function figsAdd(page, D, id, kinds) {
  await D.edit(true);
  const b = await D.box(id); await page.mouse.click(b.x + b.w / 2, b.y + 90); await page.waitForTimeout(1200);
  const fold = page.locator('button.pn-fold[aria-controls="pn-bd-ch-what"]').first();
  if ((await fold.getAttribute("aria-expanded")) !== "true") { await fold.click(); await page.waitForTimeout(600); }
  for (const k of kinds) {
    const add = page.locator("#ed-dt-o-figs-add").first(); await add.scrollIntoViewIfNeeded(); await add.click(); await page.waitForTimeout(600);
    const it = page.locator("button:visible", { hasText: new RegExp("^\\s*" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*$") }).first();
    if (!(await it.count())) { L.CANNOT.push(["How to", "Figures in a row", "One more offered no " + k]); await page.keyboard.press("Escape"); continue; }
    await it.click(); await page.waitForTimeout(1200);
  }
  await page.keyboard.press("Escape"); await D.edit(false);
}

async function forms(page, state) {
  const fs = require("fs"), path = require("path");
  await HA.run(page, 1, state, FORMS);
  const key = await page.evaluate(() => { const x = PORTAL.shell.pages.list().filter((p) => p.title === "How to").pop(); return "page-" + x.id; });
  const D = make(page, key);
  for (const tab of FORMS) for (const tl of tab.tiles.filter((x) => x.figs)) {
    const id = await page.evaluate(({ k, n }) => { const y = PORTAL.kpiLive.eng[k].list().find((z) => z.kpi && z.name === n); return y ? y.kpi.id : null; }, { k: key, n: tl.title });
    if (!id) continue;
    await D.edit(false); await D.goTab(tab.name); await figsAdd(page, D, id, tl.figs);
    const note = "When to use it: " + tl.ctx + " Shows: " + tl.what + ": December with its change on November, the average month, the total. How: A new chart > Figures in a row; then Edit > click the tile > What it counts > One more: Add… > a figure, for each.";
    await D.note(id, note.length > 400 ? note.slice(0, 397) + "..." : note); console.log("figures added:", tl.figs.length, "| note", note.length);
  }
  const f = path.join(state, "not-offered.json"), refused = JSON.parse(fs.readFileSync(f, "utf8"));
  for (const [form, type, feats, tile, why] of NOMINAL) for (const feature of feats) if (!refused.some((r) => r.form === form && r.feature === feature)) refused.push({ form, type, feature, setting: "kept", why, tile, nominal: true });
  fs.writeFileSync(f, JSON.stringify(refused, null, 1));
}

module.exports = { forms, FORMS };

// ---- howtoshapes: a tab "Shapes, icons and lines": a shape that fills to a figure, a shape turned, an icon still, an icon moving,
// an arrow joining two tiles; each beside a text that says when to use it, what it shows and how (a shape or an icon has no note)
const SHAPES_TAB = "Shapes, icons and lines";
const SAY = {
  fill: "A shape that fills to a figure. When to use it: the sales head shows the online share of sales at a glance: 31% in the fourth quarter of 2026. Shows: an oval filled like a glass to 31%, typed. How: Edit > Shape > Oval; then Properties > Fills to a figure > on, Filled (%) 31; Choose the figures ties it to a live figure instead.",
  turn: "A shape turned. When to use it: an arrow that leans up says growth on a page for the board. Shows: a right arrow turned to 330 degrees, so it points up inside its tile; the tile itself never turns. How: Edit > Shape > Right arrow; then Properties > Size and position > Rotate: 330.",
  still: "An icon as a tile, still. When to use it: a bicycle beside the sales figures tells a new reader what the tiles are about. Shows: the icon of a person cycling. How: Edit > Icon > search \"cycling\" > Static > Add; Properties > Icon changes it, its colour and how it moves.",
  moving: "An icon that moves. When to use it: a truck moving gently beside the deliveries draws the eye to what is on its way. Shows: the icon truck, animated. How: Edit > Icon > search \"truck\" > Animated > Add.",
  line: "A line joining two tiles. When to use it: an arrow from the truck to the bicycle tells the reader which one feeds the other, and it stays joined when tiles move. How: Edit > Shape > Arrow; click the first tile's head, then the head of the tile it leads to; Properties sets its colour, width and ends.",
};
const paneIds = (page) => L.shownIds(page);
async function newThing(page, act) { const before = await L.shownIds(page); await act(); await page.waitForTimeout(1500); return (await L.shownIds(page)).filter((x) => before.indexOf(x) < 0)[0] || null; }
async function card(page, name) {      // a card of the right pane opened by its head
  const h = page.locator("button.pn-fold:visible", { hasText: new RegExp("^\\s*" + name) }).first();
  if (!(await h.count())) throw new Error("no card " + name);
  if ((await h.getAttribute("aria-expanded")) !== "true") { await h.click(); await page.waitForTimeout(600); }
  return h;
}
async function shapeOf(page, label) {
  await page.click("#ed-tool-shape"); await page.waitForTimeout(800);
  await page.locator('button[aria-label="' + label + '"]:visible, button[title="' + label + '"]:visible').first().click(); await page.waitForTimeout(1200);
}
async function icon(page, word, style) {
  await page.click("#ed-tool-icon"); await page.waitForTimeout(1000);
  const q = page.locator('input[placeholder^="Search icons"]:visible').first(); await q.fill(word); await page.waitForTimeout(1200);
  const it = page.locator("#icp button:visible", { hasText: new RegExp("^\\s*" + word) }).first();
  if (!(await it.count())) { const seen = (await page.locator("#icp button:visible").allInnerTexts()).map((x) => x.trim()).filter(Boolean).slice(0, 30).join(", "); await page.locator("#icp button", { hasText: /^\s*Cancel\s*$/ }).first().click(); throw new Error("no icon " + word + " (seen: " + seen + ")"); }
  await it.click(); await page.waitForTimeout(500);
  await page.locator("button:visible", { hasText: new RegExp("^\\s*" + style + "\\s*$") }).first().click(); await page.waitForTimeout(400);
  await page.locator("button:visible", { hasText: /^\s*Add\s*$/ }).last().click(); await page.waitForTimeout(1500);
}
async function shapes(page) {
  const key = await page.evaluate(() => { const x = PORTAL.shell.pages.list().filter((p) => p.title === "How to").pop(); return "page-" + x.id; });
  await L.go(page, key); await L.engine(page, key);
  const D = make(page, key);
  if (!(await page.locator('.wg-tab[data-tab="' + SHAPES_TAB + '"]').count())) await D.tab(SHAPES_TAB);
  await D.edit(true); await D.goTab(SHAPES_TAB);
  const made = {};
  const step = async (k, fn) => { try { made[k] = await fn(); console.log(k, "->", made[k]); } catch (e) { L.CANNOT.push(["How to", k, String(e.message).split("\n")[0].slice(0, 160)]); console.log(k, "FAILED", String(e.message).split("\n")[0]); await page.keyboard.press("Escape"); } };
  // 1. an oval that fills to a figure
  await step("fill", async () => { const id = await newThing(page, () => shapeOf(page, "Oval")); await card(page, "Fills to a figure");
    const sec = page.locator('section.pn-sec:has(button.pn-fold:has-text("Fills to a figure"))').first();
    console.log("fills controls:", JSON.stringify(await sec.evaluate((n) => [...n.querySelectorAll("button, input, select, [role=switch]")].filter((x) => x.offsetParent).map((x) => x.tagName + "|" + (x.id || "") + "|" + (x.getAttribute("role") || "") + "|" + (x.getAttribute("aria-label") || x.innerText || "").replace(/\s+/g, " ").slice(0, 40)))));
    const sw = sec.locator("[role=switch]:visible, input[type=checkbox]:visible").first();
    if (await sw.count()) { await sw.click(); await page.waitForTimeout(1000); } else throw new Error("no switch in Fills to a figure");
    const ins = sec.locator("input:visible"); const labs = await sec.evaluate((n) => [...n.querySelectorAll("input")].filter((x) => x.offsetParent).map((x) => (x.id || "") + "|" + (x.getAttribute("aria-label") || "") + "|" + x.type));
    console.log("fills inputs:", labs.join(", "));
    const pct = sec.locator('input[aria-label*="Filled"]:visible, input[type=number]:visible').first();
    if (!(await pct.count())) throw new Error("no Filled (%) field");
    await pct.fill("31"); await pct.press("Enter"); await page.waitForTimeout(900);
    console.log("fills after:", (await sec.innerText()).replace(/\s+/g, " ").slice(0, 300));
    return id; });
  await page.keyboard.press("Escape"); await page.waitForTimeout(400);
  await NC.text(page, D, SHAPES_TAB, SAY.fill);
  // 2. an arrow turned
  await step("turn", async () => { const id = await newThing(page, () => shapeOf(page, "Right arrow")); await card(page, "Size and position");
    const sec = page.locator('section.pn-sec:has(button.pn-fold:has-text("Size and position"))').first();
    console.log("size card:", (await sec.innerText()).replace(/\s+/g, " ").slice(0, 300));
    const r = sec.locator("input:visible").filter({ has: page.locator("xpath=.") }); const rows = sec.locator('div:has(> :text("Rotate")) input:visible, label:has-text("Rotate") input:visible');
    const inp = (await rows.count()) ? rows.first() : sec.locator("input:visible").last();
    await inp.fill("330"); await inp.press("Enter"); await page.waitForTimeout(900); return id; });
  await page.keyboard.press("Escape"); await page.waitForTimeout(400);
  await NC.text(page, D, SHAPES_TAB, SAY.turn);
  // 3. 4. icons, still and moving
  await step("still", () => newThing(page, () => icon(page, "person-cycling", "Static")));
  await NC.text(page, D, SHAPES_TAB, SAY.still);
  await step("moving", () => newThing(page, () => icon(page, "truck", "Animated")));
  await NC.text(page, D, SHAPES_TAB, SAY.moving);
  // 5. an arrow from the truck to the bicycle
  await step("line", async () => {
    await page.click("#ed-tool-shape"); await page.waitForTimeout(800);
    await page.locator('button[aria-label="Arrow"]:visible, button[title="Arrow"]:visible').first().click(); await page.waitForTimeout(800);
    for (const k of ["moving", "still"]) { const b = await D.box(made[k]); await page.mouse.click(b.x + 20, b.y + 12); await page.waitForTimeout(900); }
    return "joined"; });
  await page.keyboard.press("Escape"); await page.waitForTimeout(400);
  await NC.text(page, D, SHAPES_TAB, SAY.line);
  await D.edit(false); await D.goTab(SHAPES_TAB);
  console.log("tiles on", SHAPES_TAB + ":", (await L.shownIds(page)).length);
  await page.screenshot({ path: require("path").join(process.env.SHOWCASE_STATE || "/tmp", "shapes-tab.png"), fullPage: true });
}
module.exports.shapes = shapes;

// ---- howtoctl: a tab "Controls, blocks, steps": a controller that drives the month of the tab, three charts that act when
// read (a sticker, a drag for a what-if, a board to decide at), a living block, a text a click on which shows or hides the board, and
// what belongs to the whole How to, made where it lives (the owner's "Make where it lives"): its steps strip, two looks named Board
// and Team, the weather of the business; each beside a text that says when to use it, what it shows and how
const CTL_TAB = "Controls, blocks, steps";      // a tab's name is cut at 24 characters (kpi.js, max: 24)
const CTL_SAY = {
  ctl: "A controller. When to use it: in the monthly review the sales head slides through the months and the racing bars follow. Shows: a slider that drives the living block alone; Drives: Month would move every tile of the tab. How: Edit > Controller > Slider > Place it; its card Controller > Drives: Nothing by itself; the block's card Motion > + > Slider.",
  block: "A living block. When to use it: to open a meeting, racing bars show the countries overtaking each other in units sold. Shows: Racing bars of units by country, at the month the slider stands at. How: Edit > Blocks > Racing bars > Place the block; its card Block sets the measure, the grouping, the speed and the style.",
  steps: "Steps on a dashboard. When to use it: the sales head walks the board through the How to one point at a time. Shows: the strip of steps over the tiles, found by the app from what stands out. How: Edit > Steps > Steps > Place it; click the strip, then Steps from > The remarkable; Done, then walk the steps with the right arrow.",
  looks: "Looks for different audiences. When to use it: the same dashboard for the board (charts only) and for the team (everything). Shows: Board and Team beside the tabs; a click glides the tiles. How: Edit, nothing chosen > Looks > Add a look; Name it: Board or Team; in the look in hand hide tiles with their eye in Everything on this dashboard (Board hides the texts here).",
  sky: "The weather of the business. When to use it: a glance tells the management team whether the month is calm or stormy. Shows: a sky over the tiles, its clouds and rain from how many charts are out of range (11 here, on purpose). How: Edit, nothing chosen > the card Dashboard > The weather of the business: on > Done.",
  click: "Click here: the board to decide at is lit. When to use it: the chair turns the meeting to the board when the decisions start. Shows: a click on this text lights the board; Shows, Hides, Shows or hides and Goes are the other choices. How: Edit > choose this text > When … then > On click: Highlights; click the board's head; Done in the card.",
};
const CTL_CHARTS = {
  sticker: { form: "columns", m: REV, by: [REGION], title: "A sticker: share of the total", set: [["size", "w6"]],
    note: "When to use it: the regional managers ask what share of revenue each region brings, without a new chart. Shows: revenue by region as shares of the total, the sticker under the title. How: point at a chart > + Sticker > Share of the total (or drag a sticker onto a chart; The whole page for every chart that takes it); its cross peels it off." },
  whatif: { form: "columns", m: REV, by: [CHANNEL], title: "Drag a column: what if", set: [["size", "w6"]],
    note: "When to use it: the sales head asks what the year would be if the dealer channel sold 10% more. Shows: revenue by channel; press a column and drag it up or down: a dashed mark gives its per cent, the real column stays. How: Edit > click the chart's title > Targets and colours > A drag on a mark: What if; Done." },
  board: { form: "bars", m: REV, by: [PRODUCT], title: "A board to decide at", set: [BIKE, ["size", "w12"]],
    note: "When to use it: the management team decides bicycle by bicycle what to keep, grow or cut for 2027. Shows: revenue by bicycle as cards in three columns, Keep, Grow and Cut, their totals following. How: Edit > click the chart's title > Targets and colours > A board to decide at: on; its columns and rules can be renamed; read, press or drag a card." },
};
async function unchoose(page) {      // nothing chosen: Escape; a window left open is said and closed
  const w = page.locator(".pz-back:visible");
  if (await w.count()) { console.log("a window was open:", (await w.first().innerText()).replace(/\s+/g, " ").slice(0, 200)); await page.screenshot({ path: require("path").join(process.env.SHOWCASE_STATE || "/tmp", "open-window.png") }); const c = w.locator("button", { hasText: /^\s*(Cancel|Close)\s*$/ }).last(); if (await c.count()) await c.click(); else await w.locator("button.ib[aria-label=Close]").first().click().catch(() => {}); await page.waitForTimeout(600); }
  await page.keyboard.press("Escape"); await page.waitForTimeout(500); }
async function cardSec(page, name) { const h = await card(page, name); return page.locator('section.pn-sec:has(button.pn-fold[aria-controls="' + (await h.getAttribute("aria-controls")) + '"])').first(); }
async function ctl(page) {
  const key = await page.evaluate(() => { const x = PORTAL.shell.pages.list().filter((p) => p.title === "How to").pop(); return "page-" + x.id; });
  await L.go(page, key); await L.engine(page, key);
  const D = make(page, key);
  if (!(await page.locator('.wg-tab[data-tab="' + CTL_TAB + '"]').count())) await D.tab(CTL_TAB);
  await D.edit(true); await D.goTab(CTL_TAB);
  const made = {};
  const step = async (k, fn) => { try { made[k] = await fn(); console.log(k, "->", made[k]); } catch (e) { L.CANNOT.push(["How to", k, String(e.message).split("\n")[0].slice(0, 160)]); console.log(k, "FAILED", String(e.message).split("\n").filter((x) => !/waiting|retrying|scrolling|stable/.test(x)).slice(0, 4).join(" | ")); await page.screenshot({ path: require("path").join(process.env.SHOWCASE_STATE || "/tmp", "failed-" + k + ".png") }); await unchoose(page); } };
  // 1. a controller: Slider, which drives the month
  await step("ctl", async () => { const id = await newThing(page, async () => { await page.click("#ed-tool-ctl"); await page.waitForTimeout(1200);
      await page.locator("button.cz-c:visible", { hasText: /Slider/ }).first().click(); await page.waitForTimeout(500); await page.click("#ed-sg-make"); await page.waitForTimeout(1500); });
    await page.click("#ed-mc-dv"); await page.waitForTimeout(600);
    const items = (await page.locator("[role=menuitem]:visible, [role=menuitemradio]:visible, .mn button:visible").allInnerTexts()).map((x) => x.replace(/\s+/g, " ").trim()); console.log("drives offers:", items.join(" / "));
    await page.locator("[role=menuitem]:visible, [role=menuitemradio]:visible, .mn button:visible", { hasText: /^\s*Nothing/ }).first().click(); await page.waitForTimeout(800);
    const sec = await cardSec(page, "Controller"); console.log("controller card:", (await sec.innerText()).replace(/\s+/g, " ").slice(0, 200)); return id; });
  await unchoose(page); await NC.text(page, D, CTL_TAB, CTL_SAY.ctl);
  // 2. 3. 4. three charts from the chart window, then what each does when read
  for (const k of ["sticker", "whatif", "board"]) await step(k, async () => { await D.edit(true); await D.goTab(CTL_TAB); const id = await L.tile(page, key, CTL_CHARTS[k]); if (!id) throw new Error("the chart window made no tile"); return id; });
  await step("whatif-drag", async () => { await D.edit(true); await D.goTab(CTL_TAB); await D.choose(made.whatif); const sec = await cardSec(page, "Targets and colours");
    await sec.locator('[data-key="o.hd"] button[data-v="what"]').first().click(); await page.waitForTimeout(900); return (await sec.innerText()).replace(/\s+/g, " ").slice(0, 160); });
  await unchoose(page);
  await step("board-on", async () => { await D.edit(true); await D.goTab(CTL_TAB); await D.choose(made.board); const sec = await cardSec(page, "Targets and colours");
    console.log("board's card:", (await sec.innerText()).replace(/\s+/g, " ").slice(0, 400));
    const sw = sec.locator('[data-key="o.bd"] input').first();
    if (!(await sw.count())) throw new Error("no row A board to decide at in Targets and colours"); await sw.click({ force: true });
    await page.waitForTimeout(1200); return (await sec.innerText()).replace(/\s+/g, " ").slice(0, 200); });
  await unchoose(page);
  await D.edit(false); await D.goTab(CTL_TAB);      // the charts' notes, on the page as it reads (before a click can hide the board)
  for (const k of ["sticker", "whatif", "board"]) if (made[k]) await D.note(made[k], CTL_CHARTS[k].note).catch((e) => L.CANNOT.push(["How to", "the note on " + k, String(e.message).split("\n")[0].slice(0, 140)]));
  // 5. a living block: Racing bars
  await step("block", async () => newThing(page, async () => { await D.edit(true); await D.goTab(CTL_TAB); await page.click("#ed-tool-blk"); await page.waitForTimeout(1500);
    await page.locator("button.cz-c:visible", { hasText: /Racing bars/ }).first().click(); await page.waitForTimeout(500); await page.click("#ed-blk-make"); await page.waitForTimeout(2500);
    if (await page.locator("#wg-cancel:visible").count()) await page.click("#wg-cancel"); }));
  await unchoose(page);
  await step("block-follows", async () => { await D.edit(true); await D.goTab(CTL_TAB); await D.choose(made.block); await page.waitForTimeout(800);
    const plus = page.locator('section.pn-sec:has(h3.pn-st:text-is("Motion")) button[id^="pn-add"]').first(); await plus.scrollIntoViewIfNeeded(); await plus.click(); await page.waitForTimeout(800);
    console.log("driven by offers:", (await page.locator("#ed-menu button").allInnerTexts()).map((x) => x.replace(/\s+/g, " ").trim()).join(" / "));
    await page.locator("#ed-menu button", { hasText: /^\s*Slider\s*$/ }).first().click(); await page.waitForTimeout(1000);
    return (await page.locator('section.pn-sec:has(h3.pn-st:text-is("Motion"))').first().innerText()).replace(/\s+/g, " ").slice(0, 200); });
  await unchoose(page); await NC.text(page, D, CTL_TAB, CTL_SAY.block);
  // 6. the text a click on which shows or hides the board
  await step("click", async () => { const id = await NC.text(page, D, CTL_TAB, CTL_SAY.click); await D.edit(true); await D.choose(id); const sec = await cardSec(page, "When");
    console.log("when card:", (await sec.innerText()).replace(/\s+/g, " ").slice(0, 300));
    await sec.locator('#ed-on-do button[data-v="highlight"]').first().click(); await page.waitForTimeout(800);
    const b = await D.box(made.board); await page.mouse.click(b.x + 30, b.y + 14); await page.waitForTimeout(800);
    console.log("when card after:", (await sec.innerText()).replace(/\s+/g, " ").slice(0, 300));
    const done = sec.locator("button:visible", { hasText: /^\s*Done\s*$/ }).first(); if (await done.count()) { await done.click(); await page.waitForTimeout(700); }
    return id; });
  await unchoose(page);
  // 7. the steps strip, found from what stands out
  await step("steps", async () => { const id = await newThing(page, async () => { await D.edit(true); await D.goTab(CTL_TAB); await page.click("#ed-tool-steps"); await page.waitForTimeout(1500);
      await page.locator("button.cz-c:visible", { hasText: /A strip of three steps/ }).first().click(); await page.waitForTimeout(500); await page.click("#ed-sg-make"); await page.waitForTimeout(2500); });
    console.log("after steps, heads:", (await page.locator("button.pn-fold:visible").allInnerTexts()).map((x) => x.replace(/\s+/g, " ")).join(" | "));
    const sec = await cardSec(page, "Steps"); console.log("steps card:", (await sec.innerText()).replace(/\s+/g, " ").slice(0, 400));
    await page.locator('#ed-sp-by button[data-v="rem"]').first().click(); await page.waitForTimeout(2000);
    console.log("steps card after:", (await sec.innerText()).replace(/\s+/g, " ").slice(0, 300)); return id || "strip"; });
  await unchoose(page); await NC.text(page, D, CTL_TAB, CTL_SAY.steps);
  // 8. the weather of the business, for the whole How to
  await step("sky", async () => { await D.edit(true); await unchoose(page); const sec = await cardSec(page, "Dashboard"); const sw = sec.locator("#ed-dt-wx");
    if (!(await sw.isChecked())) await sw.click({ force: true }); await page.waitForTimeout(1200); return await sw.isChecked(); });
  await NC.text(page, D, CTL_TAB, CTL_SAY.sky);
  // 9. two looks, Team (everything) and Board (this tab's texts hidden)
  await step("looks", async () => { await D.edit(true); await unchoose(page); await page.click("#pn-add-looks"); await page.waitForTimeout(1500);
    await page.click("#ed-lk-in-0"); await page.waitForTimeout(600); await page.click("#ed-lk-name-1"); await page.waitForTimeout(600);      // the first look: Team
    await page.click("#ed-lk-in-1"); await page.waitForTimeout(600); await page.click("#ed-lk-name-0"); await page.waitForTimeout(600);      // the second, in hand: Board
    const sec = await cardSec(page, "Looks"); return (await sec.innerText()).replace(/\s+/g, " ").slice(0, 200); });
  await NC.text(page, D, CTL_TAB, CTL_SAY.looks);
  // the look Board: this tab's six texts hidden with their eye in Everything on this dashboard, so Board shows the charts alone
  await step("board-look", async () => { await D.edit(true); await D.goTab(CTL_TAB); await unchoose(page); await card(page, "Looks");
    await page.click("#ed-lk-in-1"); await page.waitForTimeout(700); await page.click("#ed-dt-all"); await page.waitForTimeout(1200);
    const hid = [];
    for (const w of ["A controller.", "A living block.", "Click here: the board", "Steps on a dashboard.", "The weather of the business."]) {      // the text on looks stays in both
      const row = page.locator("*:has(> button[aria-label='Hide'])", { hasText: w }).last();
      if (!(await row.count())) { L.CANNOT.push(["How to", "the look Board", "no row in Everything on this dashboard for " + w]); continue; }
      await row.scrollIntoViewIfNeeded(); await row.locator("> button[aria-label='Hide']").click(); await page.waitForTimeout(600); hid.push(w);
    }
    await D.edit(false); await D.edit(true); await D.goTab(CTL_TAB); await unchoose(page); await card(page, "Looks"); await page.click("#ed-lk-in-0"); await page.waitForTimeout(700);      // Team in hand again
    return "hidden in Board: " + hid.length; });
  const hidAll = await page.evaluate((k) => PORTAL.kpiLive.eng[k].list().filter((x) => x.kpi && x.kpi.hide).map((x) => x.name.slice(0, 40)), key).catch(() => []);
  if (hidAll.length) { console.log("HIDDEN FROM THE WHOLE DASHBOARD:", hidAll.join(" | ")); L.CANNOT.push(["How to", "the look Board", "an eye hid from the whole dashboard: " + hidAll.join(" | ")]); }
  await D.edit(false); await D.goTab(CTL_TAB);
  // the sticker, put on as a reader puts it
  await step("sticker-on", async () => { const b = await D.box(made.sticker); await page.mouse.move(b.x + b.w / 2, b.y + b.h / 2); await page.waitForTimeout(500);
    await page.locator('[data-wg="' + made.sticker + '"] button:visible', { hasText: /Sticker/ }).first().click(); await page.waitForTimeout(700);
    await page.locator("button:visible", { hasText: /^\s*Share of the total\s*$/ }).first().click(); await page.waitForTimeout(1500);
    return (await page.locator('[data-wg="' + made.sticker + '"]').first().innerText()).replace(/\s+/g, " ").slice(0, 160); });
  console.log("made:", JSON.stringify(made));
  console.log("tiles on", CTL_TAB + ":", (await L.shownIds(page)).length);
  await page.screenshot({ path: require("path").join(process.env.SHOWCASE_STATE || "/tmp", "ctl-tab.png"), fullPage: true });
}
module.exports.ctl = ctl;

// ---- howtoread: a tab "Reading and presenting": the tools that act while the How to is read or presented and keep nothing, so a text
// each says when to use it, what it shows and its clicks (the owner's "Make where it lives": a reading tool that keeps nothing gets a
// text with its clicks)
const READ_TAB = "Reading and presenting";
const READ_SAY = [
  "Spotlight a tile. When to use it: in the review the sales head brings one chart to the front while talking about it. Shows: the tile enlarged in the middle, the rest dimmed, its figures live; a click still filters. How: double click a tile (tap twice on a touch screen); double click again, Escape or a click on the dimmed rest puts it back.",
  "A lens over a chart. When to use it: the controller sees the same revenue another way without changing the page. Shows: a circle that follows the pointer and draws the chart under it as a table, against the year before or the budget; its rim says which. How: A lens on the title's row > As a table (or another way); move the pointer over a chart.",
  "Dive into a chart. When to use it: the regional manager follows a figure down to the lines behind it. Shows: the chart large on a stage; each click zooms into a member, then its months, then every order line; a trail names each step. How: Dive in on the title's row > choose a chart > click a mark, and again.",
  "Follow one thing. When to use it: the dealer manager walks the whole page for one dealer or one country. Shows: every chart for that member alone, through the page's own filter, a band telling its story. How: Follow one thing on the title's row > a member; Stop following puts the filters back as they were.",
  "Review with comments. When to use it: the finance team questions a figure before the board meeting. Shows: a numbered pin on the tile and a side list of comments, replies and resolved ones; kept in this browser only. How: Review on the top bar > Choose a tile > click a tile; write, Comment; reply and press Enter; tick to resolve.",
  "Play the dashboard. When to use it: on a screen in the showroom the How to presents itself. Shows: one step or tile lit after another, a sentence above the tiles saying it. How: Play this dashboard among the page's tools at the right of the title's row; Stop, Escape or a step chosen ends it.",
  "Read it to me. When to use it: before a meeting the page goes into the invitation in a few sentences. Shows: a paragraph made by fixed rules: what the page shows, its filters, each tile in words, what is out of range. How: Read it to me beside Play; Copy takes the paragraph; change a filter and open it again for the page as it stands.",
  "Tell it as a story. When to use it: the managing director wants slides from this page for the board. Shows: a new presentation by fixed rules, a headline, a slide a chart with its sentence, what changed, what needs attention; its charts stay live. How: Tell it as a story beside Read it to me > The whole story (or the month in five slides, or what needs attention).",
  "Present the dashboard. When to use it: the dashboard on the meeting-room screen. Shows: the page as one slide that fills any screen; the Right arrow moves a screenful down, then to the next slide. How: Present on the top bar; Time on the bar below (or T) moves every chart to one month; Escape leaves, nothing changed.",
  "Where a figure comes from. When to use it: someone asks where 151.1M comes from. Shows: over each chart a card with its figure, how it is worked out, its file, its rows and the filters in force; let go and the page is clean. How: press and hold on the page, away from a button (or hold W), read or presented.",
  "The Hand. When to use it: arranging a page full of texts without one starting to type. Shows: Hand lit on the bar at the foot; a click only chooses and a drag moves. How: Edit > Hand on the insert bar; Hand again or Escape to type again.",
];
async function read(page) {
  const key = await page.evaluate(() => { const x = PORTAL.shell.pages.list().filter((p) => p.title === "How to").pop(); return "page-" + x.id; });
  await L.go(page, key); await L.engine(page, key);
  const D = make(page, key);
  if (!(await page.locator('.wg-tab[data-tab="' + READ_TAB + '"]').count())) await D.tab(READ_TAB);
  await D.edit(true); await D.goTab(READ_TAB);
  for (const said of READ_SAY) { if (said.length > 400) throw new Error("over 400: " + said.slice(0, 40)); await NC.text(page, D, READ_TAB, said); await page.keyboard.press("Escape"); await page.waitForTimeout(300); }
  await D.edit(false); await D.goTab(READ_TAB);
  console.log("tiles on", READ_TAB + ":", (await L.shownIds(page)).length);
}
module.exports.read = read;
module.exports.READ_SAY = READ_SAY;

// ---- howtocapsend: both saved views saved again (a saved view keeps the tiles of the day it was saved), then every tab's picture
// again in the page's order (the first also dark and at phone width), the old pictures removed
async function capsEnd(page) {
  const fs = require("fs"), path = require("path");
  await HA.views(page);
  const key = await page.evaluate(() => { const x = PORTAL.shell.pages.list().filter((p) => p.title === "How to").pop(); return "page-" + x.id; });
  await L.go(page, key); await L.engine(page, key);
  const tabs = await page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.map((n) => n.getAttribute("data-tab")).filter(Boolean));
  console.log("tabs:", tabs.length, tabs.join(" | "));
  const HOW = path.join(L.SHOW, "how-to");
  fs.readdirSync(HOW).filter((f) => /\.png$/.test(f)).forEach((f) => fs.unlinkSync(path.join(HOW, f)));
  await require("./dash.js").shots(make(page, key), HOW, tabs);
}
module.exports.capsEnd = capsEnd;

// ---- howtoopts: the 9 chart-and-option pairs of the new forms never tried in the window (Every line: Figures as, Decimals; List with
// columns: Decimals, Figures off, Legend; Started and stopped: Show N, Order by name, Figures as, Decimals), each tried on a How to tile
// of its family by clicks. OPTS_TRY are the tiles of the first run (HOWTO_OPTS=try), whose pictures say what is drawn; OPTS are the
// tiles kept (only what is drawn), and OPTS_NOMINAL what the window took and the chart did not draw (written into not-offered.json).
const OPTS_TRY = [
  { name: "Tables and pivots", part: 1, tiles: [
    t("lines", REV, [], "Every line, in thousands", "every order line of bicycles in 2026", "try", [F26, BIKE, ["nf", "k"], ["dec", "1"], ["size", "w12"]]),
    t("keys", REV, [DEALER], "List with columns, decimals", "dealer revenue", "try", [DEAL, ["n", 10], ["dec", "1"], ["lab", false], ["leg", "off"], ["size", "w6"]]),
  ] },
  { name: "Lines and areas", part: 1, tiles: [
    t("flow", REV, [PRODUCT], "Products started and stopped, A–Z", "products started and stopped", "try", [["n", 5], ["sort", "name"], ["nf", "k"], ["dec", "1"], ["size", "w12"]]),
  ] },
];
// the first run on main #450 (20 December 2026), read from its pictures: none of the nine is drawn, so no tile is kept
const OPTS = [];
const OPTS_NOMINAL = [
  ["lines", "Every line", ["Figures as (K, M, currency)", "Decimals"], "Every line, in thousands", "the window took it; every line shows its figures in full, with their own two decimals (80975.86)"],
  ["keys", "List with columns", ["Decimals", "Figures off", "Legend above / off"], "List with columns, decimals", "the window took it; the list shows whole figures and its share column whatever is set, and has no legend to show or hide"],
  ["flow", "Started and stopped", ["Show N at a time", "Order by name", "Figures as (K, M, currency)", "Decimals"], "Products started and stopped, A–Z", "the window took it; the chart draws months, not its members, and counts them in whole numbers (+1)"],
];
async function opts(page, state) {
  const fs = require("fs"), path = require("path");
  const tabs = process.env.HOWTO_OPTS === "try" ? OPTS_TRY : OPTS;
  await HA.run(page, 1, state, tabs);
  const key = await page.evaluate(() => { const x = PORTAL.shell.pages.list().filter((p) => p.title === "How to").pop(); return "page-" + x.id; });
  const D = make(page, key); const out = path.join(state, "opts"); fs.mkdirSync(out, { recursive: true });
  for (const tab of tabs) for (const tl of tab.tiles) {
    const y = await page.evaluate(({ k, n }) => { const z = PORTAL.kpiLive.eng[k].list().find((q) => q.kpi && q.name === n); return z ? JSON.parse(JSON.stringify(z.kpi)) : null; }, { k: key, n: tl.title });
    if (!y) { console.log("no tile", tl.title); continue; }
    await D.edit(false); await D.goTab(tab.name); await page.waitForTimeout(1500);
    const n = page.locator('[data-wg="' + y.id + '"]:visible').first(); await n.scrollIntoViewIfNeeded(); await page.waitForTimeout(800);
    await n.screenshot({ path: path.join(out, tl.title.replace(/[^A-Za-z]+/g, "-") + ".png") });
    console.log("kept:", tl.title, JSON.stringify({ nf: y.nf, dec: y.dec, lab: y.lab, leg: y.leg, n: y.n, sort: y.sort }));
    console.log("drawn:", (await n.innerText()).replace(/\s+/g, " ").slice(0, 600));
  }
  if (process.env.HOWTO_OPTS === "try") return;
  const f = path.join(state, "not-offered.json"), refused = JSON.parse(fs.readFileSync(f, "utf8"));
  for (const [form, type, feats, tile, why] of OPTS_NOMINAL) for (const feature of feats) if (!refused.some((r) => r.form === form && r.feature === feature)) refused.push({ form, type, feature, setting: "kept", why, tile, nominal: true });
  fs.writeFileSync(f, JSON.stringify(refused, null, 1));
}
module.exports.opts = opts;
