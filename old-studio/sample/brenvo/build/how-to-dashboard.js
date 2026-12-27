// The Brenvo "How to" dashboard: the app's manual as a dashboard, made by clicks only (the owner: "if I don't know how to use it, I
// should be able to go to one of your dashboards, see it, and use it"). sales-orders.xlsx brought in through Bring your figures, named
// "How to"; one tab per family of charts, in the order of the chart window's gallery, and a last tab for the page itself. Every tile's
// title says what it shows as a feature; its note (three dots > Add a note) says where to set it, as a path of clicks. Built in parts
// (all-dashboards.js howto1..howto4), each on the last part's backup: build(page, { part }) makes that part's tabs.
const path = require("path");
const L = require("./lib.js");
const { make, shots, Y26, Q } = require("./dash.js");

const OUT = path.join(L.SHOW, "how-to");
const UNITS = "m0", REV = "m1", GP = "m4", LIST = "m5", DAYS = "m6";
const COUNTRY = "d1", REGION = "d2", CITY = "d3", CHANNEL = "d4", DEALER = "d5", TIER = "d6", LINE = "d7", PRODUCT = "d8", FRAME = "d10", CUSTOMER = "d12", PAYMENT = "d13";
const F26 = ["f.month", Y26], BIKE = [`f.${LINE}`, ["Bicycle"]], DEAL = [`f.${CHANNEL}`, ["Dealer"]];

// where each setting is, in the editing screen's panel (Edit > click the tile) and in the chart's window when it is added
const WHERE = {
  split: "Grouped by > Split into colours by", mode: "Grouped by > The parts stand", top: "Grouped by > Largest only", rank: "Grouped by > Rank",
  n: "Grouped by > Show", sort: "Grouped by > Order", drill: "Grouped by > Deeper (and a second dimension)", multi: "Grouped by > Small charts",
  slice: "Grouped by > A filter on the tile", f: "Filters of its own > Choose what to filter on", calc: "What it counts > Calculation",
  per: "What it counts > Divided by", uname: "What it counts > Its own name", unit: "What it counts > Its own unit", m2: "What it counts > the second measure",
  mz: "What it counts > The size of a bubble", more: "What it counts > One more (a further measure, its goal and Goal or Limit)",
  nf: "Numbers and dates > Figures as", dec: "Numbers and dates > Decimals", df: "Numbers and dates > Months as", align: "Numbers and dates > Text stands",
  nalign: "Numbers and dates > Figures stand", pas: "Numbers and dates > Show figures as", cf: "Numbers and dates > Highlight",
  lab: "Labels, legend and scale > Figures", leg: "Labels, legend and scale > Legend", grid: "Labels, legend and scale > Gridlines", sc: "Labels, legend and scale > Scale",
  target: "Targets and colours > Target or limit", limit: "Targets and colours > It is", amber: "Targets and colours > Amber from and Green from",
  trend: "Targets and colours > Trend", vs: "Targets and colours > Set against (after Upload data, a budget file)", what: "Targets and colours > What if, First slider, Second slider",
  say: "Targets and colours > In words", look: "Look > Look", tall: "Look > Height", cmp: "What it counts > Compare",
};
const FORM = { figure: "Big figure", columns: "Columns", bars: "Bars", line: "Line", area: "Area", pie: "Pie", ring: "Ring", treemap: "Tree map", table: "Table", map: "Map",
  heat: "Heat map", scatter: "Scatter", combo: "Columns and line", waterfall: "Waterfall", gauge: "Gauge", spark: "Figure and trend", mix: "Combined", pivot: "Pivot table",
  funnel: "Funnel", pareto: "Pareto", bullet: "Bullet", radar: "Radar", hist: "Histogram", whisker: "Box and whisker", sun: "Sunburst", bubble: "Bubble", slicer: "Slicer",
  timeline: "Timeline", score: "Scorecard", fcast: "Forecast to year end", bridge: "What changed",
  figs: "Figures in a row", lines: "Every line", keys: "List with columns", flow: "Started and stopped" };
const t = (form, m, by, title, set, o) => Object.assign({ form, m, by: by || [], title, set: set || [] }, o || {});

const TABS = [
  { name: "Figures and gauges", part: 1, dash: 1, tiles: [
    t("figure", REV, [], "Big figure: millions, one decimal, a target and In words", [F26, ["nf", "mil"], ["dec", "1"], ["target", 150000000], ["say", true], ["size", "w4"]]),
    t("figure", REV, [], "Big figure: a calculation, the year on the year before", [["calc", "yoyp"], ["size", "w4"]]),
    t("figure", REV, [], "Big figure: divided by another measure, amber and green", [F26, ["per", UNITS], ["uname", "Revenue per unit"], ["unit", "EUR"], ["dec", "0"], ["amber", 700], ["green", 900], ["align", "c"], ["nalign", "c"], ["size", "w4"]]),
    t("figure", GP, [], "Big figure: what if, with two sliders", [F26, ["nf", "mil"], ["what", true], ["wa", UNITS], ["wb", LIST], ["size", "w4"]]),
    t("figure", REV, [], "Big figure: set against the budget", [F26, ["nf", "mil"], ["vs", "budget"], ["size", "w4"]]),
    t("figure", REV, [], "Big figure: a filter on the tile", [F26, ["nf", "mil"], ["slice", CHANNEL], ["size", "w4"]]),
    t("spark", UNITS, [], "Figure and trend: amber and green", [F26, ["amber", 36000], ["green", 40000], ["size", "w4"]]),
    t("gauge", REV, [], "Gauge: a target, In words, 3D", [F26, ["nf", "mil"], ["target", 150000000], ["say", true], ["look", "3d"], ["size", "w4"]]),
    t("bullet", DAYS, [], "Bullet: a limit (less is better) with amber and green", [F26, ["target", 14], ["limit", true], ["amber", 12], ["green", 10], ["dec", "1"], ["say", true], ["size", "w4"]]),
    t("fcast", REV, [], "Forecast to year end: millions, the plan as its target", [["nf", "mil"], ["target", 150000000], ["size", "w6"]]),
    t("gauge", REV, [], "Gauge: set against the budget", [F26, ["nf", "mil"], ["vs", "budget"], ["size", "w6"]]),
    t("score", REV, [], "Scorecard: three measures, each with its goal or limit", [F26, ["target", 150000000], ["more.add", GP], ["more.0.goal", 50000000], ["more.add", DAYS], ["more.1.goal", 14], ["more.1.low", true], ["size", "w12"]]),
  ] },
  { name: "Columns and bars", part: 1, dash: 1, tiles: [
    t("columns", REV, ["month"], "Columns by month: target, amber/green, trend, gridlines, fitted scale, In words", [F26, ["nf", "mil"], ["df", "mon"], ["target", 13000000], ["amber", 10000000], ["green", 13000000], ["trend", "3"], ["grid", true], ["sc", "fit"], ["say", true], ["size", "w12"], ["tall", "high"]]),
    t("columns", REV, ["month"], "Columns: set against the budget", [F26, ["nf", "mil"], ["df", "mon"], ["vs", "budget"], ["size", "w6"]]),
    t("columns", REV, ["month"], "Columns: what if, with two sliders", [F26, ["nf", "mil"], ["df", "mon"], ["what", true], ["wa", UNITS], ["wb", LIST], ["size", "w6"]]),
    t("columns", REV, [REGION], "Columns: split, stacked to 100%, legend above, figures off, 3D", [["split", CHANNEL], ["mode", "full"], ["leg", "a"], ["lab", false], ["look", "3d"], ["size", "w6"]]),
    t("columns", UNITS, [REGION], "Columns: side by side", [["split", CUSTOMER], ["mode", "side"], ["size", "w6"]]),
    t("columns", REV, [REGION, COUNTRY], "Columns: deeper (a click opens the countries), in A–Z order", [["drill", true], ["sort", "name"], ["nf", "mil"], ["size", "w6"]]),
    t("columns", REV, ["month"], "Columns: small charts, one per channel", [F26, ["multi", CHANNEL], ["df", "mon"], ["nf", "mil"], ["size", "w12"]]),
    t("bars", REV, [COUNTRY], "Bars: the ten largest, ranked, as a share of the total", [["top", 10], ["rank", true], ["calc", "share"], ["size", "w6"]]),
    t("bars", REV, [PRODUCT], "Bars: divided by units, amber and green, a filter on the tile", [BIKE, ["per", UNITS], ["uname", "Revenue per bicycle"], ["unit", "EUR"], ["dec", "0"], ["amber", 2500], ["green", 3500], ["slice", CHANNEL], ["size", "w6"]]),
    t("bars", UNITS, [CUSTOMER], "Bars: split, stacked to 100%, In words, 3D", [["split", PAYMENT], ["mode", "full"], ["say", true], ["look", "3d"], ["size", "w6"]]),
    t("bars", REV, [TIER], "Bars: what if, show five at a time", [DEAL, ["n", 5], ["what", true], ["wa", UNITS], ["wb", LIST], ["size", "w6"]]),
    t("bars", REV, ["month"], "Bars by month: set against the budget", [F26, ["vs", "budget"], ["nf", "mil"], ["df", "mon"], ["size", "w6"]]),
    t("bars", REV, [LINE, PRODUCT], "Bars: deeper, legend off, figures as thousands", [["drill", true], ["leg", "off"], ["nf", "k"], ["size", "w6"]]),
    t("combo", REV, ["month"], "Columns and line: two measures, a target, gridlines, 3D, tall", [["m2", UNITS], ["nf", "mil"], ["df", "monyy"], ["target", 13000000], ["grid", true], ["look", "3d"], ["tall", "high"], ["size", "w12"]]),
    t("mix", REV, ["month"], "Combined: a second measure as a line on its own scale", [["more.0.m", DAYS], ["more.0.as", "line"], ["more.0.axis", "r"], ["nf", "mil"], ["df", "monyy"], ["grid", true], ["tall", "high"], ["size", "w12"]]),
  ] },
  { name: "Lines and areas", part: 2, dash: 1, tiles: [
    t("line", REV, ["month"], "Line: a trend six months ahead, a target, gridlines, a fitted scale, In words", [["nf", "mil"], ["df", "monyy"], ["trend", "6"], ["target", 13000000], ["grid", true], ["sc", "fit"], ["say", true], ["tall", "high"], ["size", "w12"]]),
    t("line", REV, ["month"], "Line: split into colours, legend above, figures off", [F26, ["split", CHANNEL], ["leg", "a"], ["lab", false], ["df", "mon"], ["size", "w6"]]),
    t("line", REV, ["month"], "Line: set against the budget", [F26, ["vs", "budget"], ["nf", "mil"], ["df", "mon"], ["size", "w6"]]),
    t("line", REV, ["month"], "Line: what if, with two sliders", [F26, ["what", true], ["wa", UNITS], ["wb", LIST], ["nf", "mil"], ["df", "mon"], ["size", "w6"]]),
    t("line", REV, ["month"], "Line: small charts, one per region", [F26, ["multi", REGION], ["df", "mon"], ["nf", "mil"], ["size", "w6"]]),
    t("line", UNITS, [LINE, PRODUCT], "Line: deeper, in A–Z order, the five largest", [["drill", true], ["sort", "name"], ["top", 5], ["size", "w6"]]),
    t("area", UNITS, ["month"], "Area: split, stacked to 100%, legend above, 3D, tall", [BIKE, ["split", PRODUCT], ["mode", "full"], ["leg", "a"], ["look", "3d"], ["df", "monyy"], ["tall", "high"], ["size", "w12"]]),
    t("area", REV, ["month"], "Area: a trend, a target, gridlines, a fitted scale, set against the budget", [F26, ["trend", "3"], ["target", 13000000], ["grid", true], ["sc", "fit"], ["vs", "budget"], ["nf", "mil"], ["df", "mon"], ["size", "w6"]]),
    t("area", REV, ["month"], "Area: small charts, one per channel", [F26, ["multi", CHANNEL], ["df", "mon"], ["size", "w6"]]),
    t("area", REV, [REGION, COUNTRY], "Area: deeper, the five largest, In words", [["drill", true], ["top", 5], ["say", true], ["nf", "mil"], ["size", "w6"]]),
    t("timeline", REV, ["month"], "Timeline: a click on a month shows that month on every tile", [["nf", "k"], ["size", "w12"]]),
  ] },
  { name: "Pies and rings", part: 3, dash: 2, tiles: [
    t("pie", REV, [PAYMENT], "Pie: 3D, In words, a filter on the tile", [F26, ["look", "3d"], ["say", true], ["slice", CHANNEL], ["nf", "mil"], ["size", "w4"]]),
    t("pie", REV, [REGION, COUNTRY], "Pie: deeper, in A–Z order, legend off", [["drill", true], ["sort", "name"], ["leg", "off"], ["size", "w4"]]),
    t("ring", REV, [CHANNEL], "Ring: the fourth quarter, millions, In words", [["f.month", Q(2026, 4)], ["nf", "mil"], ["say", true], ["size", "w4"]]),
    t("ring", REV, [LINE, PRODUCT], "Ring: deeper, figures off, 3D", [["drill", true], ["lab", false], ["look", "3d"], ["size", "w4"]]),
    t("treemap", REV, [LINE, PRODUCT], "Tree map: two levels, millions, 3D, In words", [["nf", "mil"], ["look", "3d"], ["say", true], ["size", "w8"]]),
    t("treemap", UNITS, [REGION, COUNTRY], "Tree map: deeper, a filter on the tile", [["drill", true], ["slice", CHANNEL], ["size", "w4"]]),
    t("sun", UNITS, [PRODUCT, FRAME], "Sunburst: bicycles by model and frame size", [BIKE, ["size", "w12"]]),
  ] },
  { name: "Tables and pivots", part: 3, dash: 2, tiles: [
    t("table", REV, [DEALER], "Table: the twenty largest, ranked, amber and green, text and figures placed", [DEAL, F26, ["top", 20], ["rank", true], ["amber", 800000], ["green", 1200000], ["align", "l"], ["nalign", "c"], ["say", true], ["size", "w12"]]),
    t("table", REV, [PRODUCT], "Table: divided by units, eight at a time, A–Z, a filter on the tile", [["per", UNITS], ["uname", "Revenue per unit"], ["unit", "EUR"], ["dec", "0"], ["n", 8], ["sort", "name"], ["slice", CHANNEL], ["size", "w6"]]),
    t("table", REV, ["month"], "Table: set against the budget", [F26, ["vs", "budget"], ["nf", "mil"], ["df", "mon"], ["size", "w6"]]),
    t("table", REV, [TIER], "Table: what if, with two sliders", [DEAL, ["what", true], ["wa", UNITS], ["wb", LIST], ["size", "w6"]]),
    t("table", REV, [REGION], "Table: split into columns, one per channel", [["split", CHANNEL], ["size", "w6"]]),
    t("pivot", REV, [REGION], "Pivot table: shares of each row, a colour scale", [["split", CHANNEL], ["pas", "row"], ["cf", "scale"], ["nf", "k"], ["align", "l"], ["nalign", "c"], ["size", "w6"]]),
    t("pivot", UNITS, [LINE], "Pivot table: months across, data bars, the five largest", [F26, ["split", "month"], ["df", "mon"], ["cf", "bars"], ["pas", "col"], ["top", 5], ["size", "w12"]]),
    t("heat", REV, [COUNTRY], "Heat map: countries by month, the ten largest, thousands, In words", [F26, ["split", "month"], ["top", 10], ["nf", "k"], ["df", "mon"], ["say", true], ["size", "w12"]]),
    t("slicer", REV, [TIER], "Slicer: a click on a tier filters the page", [DEAL, ["size", "w12"], ["tall", "low"]]),
  ] },
  { name: "Flows", part: 4, dash: 2, tiles: [
    t("funnel", UNITS, [CHANNEL], "Funnel: amber and green, 3D, In words", [F26, ["amber", 5000], ["green", 10000], ["look", "3d"], ["say", true], ["size", "w6"]]),
    t("funnel", REV, [REGION, COUNTRY], "Funnel: the five largest, millions", [["top", 5], ["nf", "mil"], ["size", "w6"]]),
    t("waterfall", REV, [REGION], "Waterfall: region by region, 3D, tall, In words", [F26, ["nf", "mil"], ["look", "3d"], ["tall", "high"], ["say", true], ["size", "w6"]]),
    t("waterfall", REV, ["month"], "Waterfall: month on month", [F26, ["nf", "mil"], ["df", "mon"], ["size", "w6"]]),
    t("pareto", REV, [PRODUCT], "Pareto: the few that make most, the ten largest, tall, In words", [[`f.${LINE}`, ["Accessory"]], ["top", 10], ["tall", "high"], ["say", true], ["size", "w6"]]),
    t("pareto", REV, [LINE, PRODUCT], "Pareto: deeper, gridlines, 3D", [["drill", true], ["grid", true], ["look", "3d"], ["size", "w6"]]),
    t("bridge", REV, [PRODUCT], "What changed: from 2025 to 2026, product by product", [["cmp", "ytd"], ["nf", "mil"], ["size", "w12"]]),
    t("hist", REV, [DEALER], "Histogram: how dealers' revenue is spread, tall", [DEAL, ["tall", "high"], ["size", "w6"]]),
    t("whisker", DAYS, [CHANNEL, CITY], "Box and whisker: days to deliver, the spread in each channel, tall", [["tall", "high"], ["size", "w6"]]),
  ] },
  { name: "Maps and points", part: 4, dash: 2, tiles: [
    t("map", REV, [COUNTRY], "Map: revenue by country, millions, In words, 3D", [F26, ["nf", "mil"], ["say", true], ["look", "3d"], ["size", "w8"]]),
    t("map", UNITS, [COUNTRY], "Map: a filter on the tile, legend off", [["slice", CHANNEL], ["leg", "off"], ["size", "w4"]]),
    t("scatter", REV, [DEALER], "Scatter: each dealer, revenue against days to deliver, 3D", [DEAL, ["m2", DAYS], ["look", "3d"], ["size", "w6"]]),
    t("bubble", REV, [COUNTRY], "Bubble: each country, revenue, bicycles and gross profit (the size)", [["m2", UNITS], ["mz", GP], ["nf", "mil"], ["size", "w6"]]),
    t("radar", REV, [PRODUCT], "Radar: the four bicycles in the four regions, In words", [BIKE, ["split", REGION], ["say", true], ["size", "w6"]]),
    t("scatter", UNITS, [PRODUCT], "Scatter: each product, units against list price, figures off", [["m2", LIST], ["lab", false], ["size", "w6"]]),
  ] },
];
// the page itself: what is set on the page, not on a tile, each in a text of its own (the insert bar's Text) that says where it is
// a page holds up to 40 tiles (templates/views/lib/widgets/model.js:416, options.js:187): the manual is two dashboards, How to (figures,
// columns and bars, lines and areas) and How to, part 2 (pies, tables, flows, maps and this tab); each heading's words are one text
const NAMES = { 1: "How to", 2: "How to, part 2" };
const PAGE = [
  ["quote", "Two dashboards make the manual; each tile's note says where its settings are."],
  ["head", "Adding tiles, filters, tabs and views"],
  ["", "Adding a tile: Edit (the pencil on the top bar) > Chart on the insert bar > A new chart > Place the chart; the form chosen in the gallery, then each row. How to holds figures, gauges, columns, bars, lines and areas; How to, part 2 holds pies, rings, tables, pivots, flows, maps and this tab; a dashboard holds up to 40 tiles. Filters: the pills over the page (Month, Country, Region, Channel, Product line, Product): a pill opened, its values ticked, Done. A click on a bar, a slice or a month on any tile filters the whole page too; a second click lets go. Tabs: Edit > + Tab in the strip on the left, its name typed, Enter; a tile moves there with three dots > Move to a tab; a double click on a tab in the strip renames it. Saved views: the layers icon on the top bar > Name this view > Save what shows; the star makes a view the one the page opens with. This dashboard keeps two: Only 2026 and Both years."],
  ["head", "Alerts, sliders, words"],
  ["", "Needs attention: the triangle on the top bar counts the tiles off their target, their limit or their amber and green; it also holds About this data, the meaning of every measure and grouping. What if: Targets and colours > What if > Yes, then First slider and Second slider. In words: Targets and colours > In words > Yes."],
  ["head", "Downloads, slides and showing"],
  ["", "A tile: three dots > Download: its figures as a spreadsheet, the tile as a picture, the lines behind it. The page: Download on the top bar: as HTML, as PDF, as a presentation file. Three dots > Put on a slide: the tile, live, on a slide of a presentation. Three dots > Send to: Show on (live) or Copy to another dashboard. The screen icon on the top bar presents the page; the frame icon shows it full screen."],
];

// each tile's note, on the page as it reads: what it shows and where it is set. A tile whose id was not seen as it was added is found by
// its title (read from the page); a tile that has its note already is left as it is
async function notes(page, key, made, force) {
  const D = make(page, key);
  await D.edit(false);
  const list = await page.evaluate((k) => PORTAL.kpiLive.eng[k].list().filter((x) => x.kpi).map((x) => [x.kpi.id, x.name, !!x.kpi.memo]), key);
  for (const [id0, tl, tab] of made) {
    const hit = list.find((x) => x[0] === id0) || list.filter((x) => x[1] === tl.title).pop();
    if (!hit) { L.CANNOT.push(["How to", tl.title, "not on the page after Add (the chart window took it but no tile shows)"]); continue; }
    if (hit[2] && !force) continue;
    const id = hit[0];
    await D.goTab(tab);
    const keys = [...new Set(tl.set.map((s) => s[0].replace(/^f\..*/, "f").replace(/^more\..*/, "more").replace(/^w[ab]$/, "what").replace(/^green$/, "amber")).filter((k) => WHERE[k] && k !== "size"))];
    const note = (tl.full ? "Shows: " + tl.full + ". " : "") + "Add it: Edit > Chart > A new chart > " + FORM[tl.form] + (tl.by.length ? " > Grouped by: " + tl.by.length + (tl.by.length === 1 ? " dimension" : " dimensions") : "") + ". Set here: " + (keys.map((k) => WHERE[k]).join("; ") || "nothing more") + ". Later: Edit > click the tile, the same rows in the panel.";
    await D.note(id, note).catch((e) => L.CANNOT.push(["How to", "the note on " + tl.title, e.message.split("\n")[0].slice(0, 120)]));
  }
}

async function build(page, o) {
  o = o || {};
  const part = o.part || 1;
  const dash = part === 5 ? 2 : TABS.filter((x) => x.part === part)[0].dash, fresh = part === 1 || part === 3;
  let key;
  if (fresh) {
    key = await L.bring(page, "sales-orders.xlsx", { name: NAMES[dash], filters: ["Country", "Region", "Channel", "Product line", "Product"] });
  } else {
    key = await byName(page, NAMES[dash]);
    await L.go(page, key);
  }
  await L.engine(page, key);
  const D = make(page, key), { T } = D;
  await D.gotIt();
  if (fresh) await D.clear();
  const made = [];
  for (const tab of TABS.filter((x) => x.part === part)) {
    await D.tab(tab.name);
    for (const tl of tab.tiles) {
      const id = await T(tl);
      console.log((id ? "made" : "LEFT OUT") + ":", tl.title);
      made.push([id, tl, tab.name]);
    }
  }
  if (part === 5) {
    await D.tab("The page");
    const paras = [];
    for (const [kind, words] of PAGE) { const tid = await D.text(words, kind || undefined); if (!kind && tid) paras.push(tid); }
    // a text comes half wide: Edit > click the text > Size and position > Width: 12, so no half of the page stands empty
    await D.edit(true);
    for (const tid of paras) {
      const bx = await D.box(tid); await page.mouse.click(bx.x + 6, bx.y + 6); await page.waitForTimeout(700);
      const seg = page.locator('#ed-dt-size [data-v="w12"]').first();
      const fold = page.locator('button.pn-fold[aria-controls="pn-bd-size"]').first();      // Size and position is folded: opened
      if ((await fold.count()) && (await fold.getAttribute("aria-expanded")) === "false") { await fold.click(); await page.waitForTimeout(500); }
      if (await seg.isVisible().catch(() => false)) { await seg.click(); await page.waitForTimeout(800); } else L.CANNOT.push(["How to", "a text's width", "the panel showed no Width row for the text"]);
      await page.keyboard.press("Escape"); await page.waitForTimeout(300);
    }
    await D.edit(false);
  }
  await notes(page, key, made);
  if (part === 5) {
    // two saved views of the page: 2026 alone, and both years (starred)
    await D.goTab("Pies and rings");
    await D.pill("month", Y26.map((m) => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m.slice(5) - 1] + " 2026"));
    await D.saveView("Only 2026");
    await D.unpill("month");
    await D.saveView("Both years"); await D.starView("Both years");
  }
  return key;
}
// every tile of the How to page, its note added where it has none
async function byName(page, t) { return page.evaluate((t) => { const x = PORTAL.shell.pages.list().filter((p) => p.title === t).pop(); return x ? "page-" + x.id : null; }, t); }
async function allNotes(page, key, dash) { const made = []; for (const tab of TABS.filter((x) => x.dash === dash)) for (const tl of tab.tiles) made.push([null, tl, tab.name]); await notes(page, key, made); }
// a title the window cut at 80 letters, and three tiles whose window refused one of their settings (what if on small charts, a share on a split table, deeper on a funnel): each
// renamed by its window (three dots > Change) to what it does show, and its note written again
const RENAMED = [["Columns by month: a target, amber and green, a trend, gridlines, a fitted scale,", "Columns by month: target, amber/green, trend, gridlines, fitted scale, In words"], ["Area: small charts, what if", "Area: small charts, one per channel"], ["Table: split into columns, a share of the total", "Table: split into columns, one per channel"], ["Funnel: deeper, the five largest, millions", "Funnel: the five largest, millions"]];
async function rename(page, key, dash) {
  const D = make(page, key);
  for (const [was, now] of RENAMED) {
    if (!TABS.some((t) => t.dash === dash && t.tiles.some((x) => x.title === now))) continue;
    await D.edit(false);
    const list = await page.evaluate((k) => PORTAL.kpiLive.eng[k].list().filter((x) => x.kpi).map((x) => [x.kpi.id, x.name]), key);
    const hit = list.filter((x) => x[1] === was).pop(), tab = TABS.find((t) => t.tiles.some((x) => x.title === now));
    if (!hit) { console.log("not found:", was); continue; }
    await D.goTab(tab.name);
    // three dots > Change: the editing screen, the tile chosen; its panel's Title row typed over
    await L.more(page, hit[0], "change"); await page.waitForTimeout(1500);
    const f = page.locator("#ed-dt-title");
    if (!(await f.isVisible())) { const sum = page.locator("details:has(#ed-dt-title) > summary").first(); if (await sum.count()) await sum.click(); await page.waitForTimeout(400); }
    await f.fill(now); await f.press("Enter"); await page.waitForTimeout(1200);
    await D.edit(false);
    console.log("renamed:", was, "->", now);
    await notes(page, key, [[null, tab.tiles.find((x) => x.title === now), tab.name]], true);
  }
}

// short titles (the owner: a title shows whole at 1440 px in its tile, naming the one main feature); the full list stays in the note
const SHORT = {
 "Big figure: millions, one decimal, a target and In words": "Big figure in millions",
 "Big figure: a calculation, the year on the year before": "A calculation",
 "Big figure: divided by another measure, amber and green": "Divided by units",
 "Big figure: what if, with two sliders": "What if, two sliders",
 "Big figure: set against the budget": "Against the budget",
 "Big figure: a filter on the tile": "A filter on the tile",
 "Figure and trend: amber and green": "Figure and trend",
 "Gauge: a target, In words, 3D": "Gauge with a target",
 "Bullet: a limit (less is better) with amber and green": "Bullet with a limit",
 "Forecast to year end: millions, the plan as its target": "Forecast to year end",
 "Gauge: set against the budget": "Gauge against the budget",
 "Scorecard: three measures, each with its goal or limit": "Scorecard of three goals",
 "Columns by month: target, amber/green, trend, gridlines, fitted scale, In words": "Columns with a target",
 "Columns: set against the budget": "Columns against budget",
 "Columns: what if, with two sliders": "Columns with what if",
 "Columns: split, stacked to 100%, legend above, figures off, 3D": "Columns stacked to 100%",
 "Columns: side by side": "Columns side by side",
 "Columns: deeper (a click opens the countries), in A–Z order": "Columns that go deeper",
 "Columns: small charts, one per channel": "Columns as small charts",
 "Bars: the ten largest, ranked, as a share of the total": "Bars: the ten largest",
 "Bars: divided by units, amber and green, a filter on the tile": "Bars divided by units",
 "Bars: split, stacked to 100%, In words, 3D": "Bars stacked to 100%",
 "Bars: what if, show five at a time": "Bars with what if",
 "Bars by month: set against the budget": "Bars against budget",
 "Bars: deeper, legend off, figures as thousands": "Bars that go deeper",
 "Columns and line: two measures, a target, gridlines, 3D, tall": "Columns and line",
 "Combined: a second measure as a line on its own scale": "Line on its own scale",
 "Line: a trend six months ahead, a target, gridlines, a fitted scale, In words": "Line with a trend ahead",
 "Line: split into colours, legend above, figures off": "Line split into colours",
 "Line: set against the budget": "Line against budget",
 "Line: what if, with two sliders": "Line with what if",
 "Line: small charts, one per region": "Line as small charts",
 "Line: deeper, in A–Z order, the five largest": "Line that goes deeper",
 "Area: split, stacked to 100%, legend above, 3D, tall": "Area stacked to 100%",
 "Area: a trend, a target, gridlines, a fitted scale, set against the budget": "Area against budget",
 "Area: small charts, one per channel": "Area as small charts",
 "Area: deeper, the five largest, In words": "Area that goes deeper",
 "Timeline: a click on a month shows that month on every tile": "Timeline: a click filters",
 "Pie: 3D, In words, a filter on the tile": "Pie in 3D",
 "Pie: deeper, in A–Z order, legend off": "Pie that goes deeper",
 "Ring: the fourth quarter, millions, In words": "Ring in millions",
 "Ring: deeper, figures off, 3D": "Ring that goes deeper",
 "Tree map: two levels, millions, 3D, In words": "Tree map, two levels",
 "Tree map: deeper, a filter on the tile": "Tree map, deeper",
 "Sunburst: bicycles by model and frame size": "Sunburst of bicycles",
 "Table: the twenty largest, ranked, amber and green, text and figures placed": "Table: the twenty largest",
 "Table: divided by units, eight at a time, A–Z, a filter on the tile": "Table divided by units",
 "Table: set against the budget": "Table against budget",
 "Table: what if, with two sliders": "Table with what if",
 "Table: split into columns, one per channel": "Table split by channel",
 "Pivot table: shares of each row, a colour scale": "Pivot, a colour scale",
 "Pivot table: months across, data bars, the five largest": "Pivot with data bars",
 "Heat map: countries by month, the ten largest, thousands, In words": "Heat map by month",
 "Slicer: a click on a tier filters the page": "Slicer: a click filters",
 "Funnel: amber and green, 3D, In words": "Funnel, amber and green",
 "Funnel: the five largest, millions": "Funnel: the five largest",
 "Waterfall: region by region, 3D, tall, In words": "Waterfall by region",
 "Waterfall: month on month": "Waterfall by month",
 "Pareto: the few that make most, the ten largest, tall, In words": "Pareto: the ten largest",
 "What changed: from 2025 to 2026, product by product": "What changed, 2025 to 2026",
 "Histogram: how dealers' revenue is spread, tall": "Histogram of dealers",
 "Map: revenue by country, millions, In words, 3D": "Map in millions",
 "Map: a filter on the tile, legend off": "Map with its own filter",
 "Scatter: each dealer, revenue against days to deliver, 3D": "Scatter of dealers",
 "Bubble: each country, revenue, bicycles and gross profit (the size)": "Bubble: size is profit",
 "Radar: the four bicycles in the four regions, In words": "Radar of four bicycles",
 "Scatter: each product, units against list price, figures off": "Scatter of products"
};
// two tiles made again (the box first, then the Pareto, moved up past the histogram, what changed and the box): a Pareto whose top level has more than two values, and a box and whisker whose boxes have real spread
const REMADE = [
  ["Box and whisker: days to deliver, the spread in each channel, tall", "Flows", t("whisker", REV, [REGION, COUNTRY], "Box and whisker by region", [["tall", "high"], ["size", "w6"]], { full: "Box and whisker: revenue in each region, the spread of its months, tall" }), 0],
  ["Pareto: deeper, gridlines, 3D", "Flows", t("pareto", REV, [COUNTRY, CITY], "Pareto that goes deeper", [["drill", true], ["grid", true], ["look", "3d"], ["size", "w6"]], { full: "Pareto: country by country, a click goes deeper into the cities, gridlines, 3D" }), 3],
];
async function tidy(page, key, dash) {
  const D = make(page, key);
  const all = () => page.evaluate((k) => PORTAL.kpiLive.eng[k].list().filter((x) => x.kpi).map((x) => [x.kpi.id, x.name]), key);
  // the two remade: the old tile removed (three dots > Remove), the new one added in the chart window, moved up (three dots > Earlier)
  for (const [was, tab, tl, up] of REMADE) {
    if (dash !== 2) continue;
    await D.edit(false); await D.goTab(tab);
    const hit = (await all()).filter((x) => x[1] === was).pop();
    if (hit) { await L.more(page, hit[0], "remove"); await page.waitForTimeout(1000); console.log("removed:", was); }
    await D.goTab(tab);
    const id = await D.T(tl); console.log(id ? "made:" : "LEFT OUT:", tl.title);
    if (!id) continue;
    await D.edit(false); await D.goTab(tab);
    for (let k = 0; k < up; k++) { await L.more(page, id, "earlier"); await page.waitForTimeout(700); }
    await notes(page, key, [[id, tl, tab]], true);
  }
  // every other tile: its window's title row (three dots > Change > Title) typed short, its note written again with the full list first
  for (const tab of TABS.filter((x) => x.dash === dash)) for (const tl0 of tab.tiles) {
    const renamed = (RENAMED.find((r) => r[0] === tl0.title) || [])[1] || tl0.title, now = SHORT[renamed];
    if (!now) continue;
    await D.edit(false);
    const hit = (await all()).filter((x) => x[1] === renamed).pop();
    if (!hit) { console.log("not found:", renamed); continue; }
    await D.goTab(tab.name);
    await L.more(page, hit[0], "change"); await page.waitForTimeout(1500);
    const f = page.locator("#ed-dt-title");
    if (!(await f.isVisible().catch(() => false))) { const fl = page.locator("button.pn-fold:has-text('About'), button.pn-fold:has-text('Title')").first(); if (await fl.count()) await fl.click(); await page.waitForTimeout(400); }
    await f.fill(now); await f.press("Enter"); await page.waitForTimeout(1000);
    await D.edit(false);
    console.log("short:", now);
    await notes(page, key, [[hit[0], Object.assign({}, tl0, { title: now, full: renamed }), tab.name]], true);
  }
}

// the business context (the owner, 16 December 2026: Brenvo's case only, first in the note): the question a Brenvo manager asks
// and the decision the tile serves; no figure that the tile does not show. Keyed by the tile's short title.
const CTX = {
  "Big figure in millions": "The managing director's one number each month: 2026 revenue against the plan.",
  "A calculation": "The board asks whether Brenvo grew on last year; a calculation turns revenue into the change on 2025, with no second tile.",
  "Divided by units": "The sales head watches revenue per unit sold: does the flagship lift the average price? Amber and green say when it slips.",
  "What if, two sliders": "Before the 2027 plan, the finance lead tries more units or a higher list price and sees gross profit move, the data untouched.",
  "Against the budget": "The finance lead checks the year's revenue against the budget file as soon as it is uploaded: for a plan kept outside the data.",
  "A filter on the tile": "A country manager keeps one figure for their own market on a shared page, without filtering the whole page.",
  "Figure and trend": "The operations head wants units sold and their path over the months at a glance; pick it over a big figure when the path matters.",
  "Gauge with a target": "For the showroom's wall screen: how far revenue has come towards the plan, readable from across the room.",
  "Bullet with a limit": "Customer care watches days to deliver, where less is better: a bullet shows the value against its limit in one bar.",
  "Forecast to year end": "In autumn the managing director asks where the year will land: the months so far carried on to December, against the plan.",
  "Gauge against the budget": "The dial beside it, measured against the uploaded budget instead of a typed target, for the monthly finance meeting.",
  "Scorecard of three goals": "The quarterly review needs revenue, gross profit and delivery days together, each against its own goal: one tile instead of three.",
  "Columns with a target": "The sales head's 2026 months against the monthly goal: did the year recover?",
  "Columns against budget": "The finance lead sees which months of 2026 ran over or under the budget, one column each.",
  "Columns with what if": "The sales head tests what more units or a higher list price would have done to each month, before setting next year's goals.",
  "Columns stacked to 100%": "Is online winning share in every region? Stacked to 100%, each region shows its channel mix whatever its size.",
  "Columns side by side": "The dealer manager compares customer types within each region side by side, when amounts matter more than shares.",
  "Columns that go deeper": "The country managers start from the four regions and click one to open its countries: one tile for the whole team.",
  "Columns as small charts": "Each channel gets its own small chart of the 2026 months, so the online and dealer teams each read their own season.",
  "Bars: the ten largest": "Which ten countries bring most of Brenvo's revenue, and each one's share; bars read long names better than columns.",
  "Bars divided by units": "Revenue per bicycle by model: which model sells below its price band?",
  "Bars stacked to 100%": "Finance asks how each kind of customer pays; stacked to 100%, every bar shows its mix of payment methods.",
  "Bars with what if": "The dealer manager tests a price or volume change on revenue by dealer tier, five tiers at a time.",
  "Bars against budget": "The budget check of the columns, laid sideways, so each month's over or under reads in one line.",
  "Bars that go deeper": "The product team starts from bicycles against accessories and clicks into the products behind each.",
  "Columns and line": "Revenue as columns, units as a line: does Brenvo sell more bicycles, or dearer ones?",
  "Line on its own scale": "Revenue and days to deliver, each on its own scale: did the busy months slow deliveries? Two units, one tile.",
  "Line with a trend ahead": "Where is revenue heading? The line runs a trend six months past the data, against the monthly goal.",
  "Line split into colours": "The channel heads follow 2026 month by month, one coloured line each, to see when online took off.",
  "Line against budget": "Revenue against budget as a line, when the shape of the year matters more than any single month.",
  "Line with what if": "The finance lead drags two sliders to see how the 2026 line would have run with more units or another price.",
  "Line as small charts": "Each region on its own small line, so a dip in one region is not hidden by the others.",
  "Line that goes deeper": "Units by product line, a click into its five largest products: the product team checks where volume comes from.",
  "Area stacked to 100%": "Each model's share of bicycles sold by month: did the flagship take share after its March launch?",
  "Area against budget": "Revenue against budget as a filled area: when the year's volume is the point.",
  "Area as small charts": "One small area per channel, to compare the size and season of each channel side by side.",
  "Area that goes deeper": "Revenue by region, a click into its five largest countries, and the reading in words for those who do not read charts.",
  "Timeline: a click filters": "In the monthly meeting, a click on a month shows that month on every tile: the timeline is the page's month picker.",
  "Pie in 3D": "How did customers pay in 2026? With few slices, a pie answers at once.",
  "Pie that goes deeper": "Revenue by region, a click into its countries: for an overview where only the parts of one whole matter.",
  "Ring in millions": "The fourth quarter's revenue by channel: did online gain share? A ring keeps the total in its middle.",
  "Ring that goes deeper": "Revenue by product line, a click into its products: the ring when the total is the anchor.",
  "Tree map, two levels": "Product lines and their products in one picture, sized by revenue: a tree map fits many parts where a pie would crowd.",
  "Tree map, deeper": "Units by region, a click into countries, a channel picked on the tile: the operations head plans stock by market.",
  "Sunburst of bicycles": "Units of each bicycle model and, around it, its frame sizes: the plants plan which sizes to build.",
  "Table: the twenty largest": "The dealer manager ranks the twenty largest dealers, amber and green marking the weaker, to choose whom to visit.",
  "Table divided by units": "Revenue per unit for every product, eight rows at a time from A to Z: a list to look a product up.",
  "Table against budget": "The finance lead needs each month's exact figure against budget for the minutes, where a chart would round it.",
  "Table with what if": "Dealer revenue by tier with two sliders: the exact effect of a price or volume change, row by row.",
  "Table split by channel": "Each region's revenue in one column per channel: the exact figures behind a stacked chart, for the regional managers.",
  "Pivot, a colour scale": "Each region's channel mix as shares of its row, coloured from low to high: where is online still weak?",
  "Pivot with data bars": "Units by product line across the months of 2026, a bar in each cell: the season at a glance, with exact figures.",
  "Heat map by month": "The ten largest countries by month, coloured by revenue: when each market peaks, to time the campaigns.",
  "Slicer: a click filters": "A row of dealer tiers to click: in a dealer review the dealer manager filters the whole page to one tier.",
  "Funnel, amber and green": "Units by channel from the largest down, amber and green marking channels below their mark: where to push next.",
  "Funnel: the five largest": "Revenue by region from the largest down: a funnel when the narrowing itself is the message.",
  "Waterfall by region": "How each region adds up to the year's revenue, step by step to the total, for the annual review.",
  "Waterfall by month": "How revenue moved from one month to the next in 2026: which months rose, which fell, where the year ended.",
  "Pareto: the ten largest": "The sales head asks which few accessories bring most of their revenue, to decide which every showroom stocks.",
  "Pareto that goes deeper": "Which few countries bring most of the revenue, then a click into their cities: where the next showroom goes.",
  "What changed, 2025 to 2026": "The board asks what made the year grow: each product's rise or fall from the 2025 total to the 2026 total.",
  "Histogram of dealers": "How many dealers sell little and how many a lot: the dealer manager sees whether revenue rests on a few.",
  "Box and whisker by region": "How steady each region's revenue is over the months: a tall box is an uneven market, a short one a steady market.",
  "Map in millions": "2026 revenue country by country on a map, for the country managers' meeting, where place matters.",
  "Map with its own filter": "Units by country with a channel picked on the tile: where online sells and where the dealers do.",
  "Scatter of dealers": "Each dealer's revenue against days to deliver: do slow deliverers sell less? A scatter shows a link between two measures.",
  "Bubble: size is profit": "Each country's revenue against units, the bubble sized by gross profit: which markets are big but thin.",
  "Radar of four bicycles": "Each bicycle model's revenue in the four regions as one shape: which model is strong where.",
  "Scatter of products": "Units against list price for each product: do dearer products sell fewer? For the pricing review.",
};
// a note in three parts (When to use it, Shows, How); the panel's rows grouped by their section; "Later" once, on a dashboard's first tile
function noteOf(tl, full, first) {
  const keys = [...new Set(tl.set.map((s) => s[0].replace(/^f\..*/, "f").replace(/^more\..*/, "more").replace(/^w[ab]$/, "what").replace(/^green$/, "amber")).filter((k) => WHERE[k] && k !== "size"))];
  const sec = [];
  const SHORTROW = { "Choose what to filter on": "", "Amber from and Green from": "Amber, Green", "Set against (after Upload data, a budget file)": "Set against (a budget uploaded)",
    "Deeper (and a second dimension)": "Deeper", "One more (a further measure, its goal and Goal or Limit)": "One more", "What if, First slider, Second slider": "What if, two sliders" };
  keys.forEach((k) => { const [s, ...r] = WHERE[k].split(" > "), r0 = r.join(" > "), row = r0 in SHORTROW ? SHORTROW[r0] : r0; const g = sec.find((x) => x[0] === s); if (g) g[1].push(row); else sec.push([s, [row]]); });
  const how = (first ? "Edit > Chart > " : "") + "A new chart > " + FORM[tl.form] + (tl.by.length ? " > Grouped by: " + tl.by.length : "") + (sec.length ? "; then " + sec.map((g) => g[0] + (g[1].filter(Boolean).length ? ": " + g[1].filter(Boolean).join(", ") : "")).join("; ") : "") + ".";
  return "When to use it: " + CTX[tl.title] + " Shows: " + full.replace(/^[^:]{0,40}: /, "") + ". How: " + how + (first ? " Every How starts at Edit > Chart; to change a tile: Edit > click it." : "");
}
// every tile of one dashboard: its short title, its full list of features and its note
function ctxList(dash) {
  const out = [];
  for (const tab of TABS.filter((x) => x.dash === dash)) for (const tl0 of tab.tiles) {
    const rm = REMADE.find((r) => r[0] === tl0.title);
    if (rm) { out.push([tab.name, rm[2], rm[2].full]); continue; }
    const renamed = (RENAMED.find((r) => r[0] === tl0.title) || [])[1] || tl0.title;
    out.push([tab.name, Object.assign({}, tl0, { title: SHORT[renamed] }), renamed]);
  }
  return out.map(([tab, tl, full], i) => [tab, tl.title, noteOf(tl, full, i === 0)]);
}
async function context(page, key, dash) {
  const D = make(page, key);
  for (const [tab, title, note] of ctxList(dash)) {
    await D.edit(false);
    const hit = (await page.evaluate((k) => PORTAL.kpiLive.eng[k].list().filter((x) => x.kpi).map((x) => [x.kpi.id, x.name]), key)).filter((x) => x[1] === title).pop();
    if (!hit) { console.log("not found:", title); L.CANNOT.push(["How to", title, "no tile of this title for its note"]); continue; }
    await D.goTab(tab);
    await D.note(hit[0], note).catch((e) => L.CANNOT.push(["How to", "the note on " + title, e.message.split("\n")[0].slice(0, 120)]));
    console.log("note:", title, note.length);
  }
}

// the page's own texts: each one that explains a feature gains, at its end, when a Brenvo manager uses it (typed on the text itself)
const PAGE_CTX = [
  " When to use it: a country manager filters the page to their own market and saves it as a view, to open it that way every Monday.",
  " When to use it: before the monthly meeting the finance lead opens Needs attention to see which tiles are off target; In words gives the board the reading in sentences.",
  " When to use it: for the quarterly business review the sales head puts the live tiles on slides and presents them, then sends the page as a PDF to the dealers.",
];
async function pageContext(page, key) {
  const D = make(page, key);
  await D.edit(false); await D.goTab("The page");
  // the texts shown on this tab, in their order; a paragraph is a text with words of its own (a heading has a title only)
  const shown = await L.shownIds(page);
  const words = (ids) => page.evaluate((ids) => { const o = {}; const walk = (r) => { r.querySelectorAll("[data-wg]").forEach((n) => { const id = n.getAttribute("data-wg"); if (ids.indexOf(id) >= 0 && !n.querySelector("[data-wg]")) o[id] = String(n.innerText || ""); }); r.querySelectorAll("*").forEach((e) => { if (e.shadowRoot) walk(e.shadowRoot); }); }; walk(document); return ids.map((id) => o[id] || ""); }, ids);
  const said = await words(shown);
  const paras = shown.map((id, i) => [id, said[i]]).filter((x) => x[1].length > 200);
  console.log("texts shown:", shown.length, "paragraphs:", paras.length);
  for (let i = 0; i < paras.length && i < PAGE_CTX.length; i++) {
    if (paras[i][1].indexOf("When to use it:") >= 0) continue;
    await D.edit(true);
    const b = await D.box(paras[i][0]);
    await page.mouse.click(b.x + b.w / 2, b.y + b.h / 2); await D.wait(300);
    await page.mouse.click(b.x + b.w / 2, b.y + b.h / 2); await D.wait(300);
    await page.keyboard.press("Control+End"); await D.wait(150);
    await page.keyboard.type(PAGE_CTX[i], { delay: 2 });
    await page.keyboard.press("Escape"); await D.wait(500);
  }
  await D.edit(false);
  const after = await words(paras.map((x) => x[0]));
  after.forEach((t, i) => console.log("text", i, t.length, t.slice(-90)));
}

// one How to (the owner: "club both how-tos into one document"; step NF5: 40 tiles per tab): part 2's tiles sent whole to How to
// with three dots > Send to > Copy to (they land on its tab Main, notes and sizes kept), then each moved to its own tab there; the
// page tab's texts (no three dots off the editing screen) typed again on How to
const MOVED = ["Pies and rings", "Tables and pivots", "Flows", "Maps and points", "The page"];
async function club(page) {
  const k1 = await byName(page, NAMES[1]), k2 = await byName(page, NAMES[2]);
  await L.go(page, k2); await L.engine(page, k2);
  const D2 = make(page, k2), sent = [];
  for (const tab of MOVED.filter((t) => t !== "The page")) {
    await D2.edit(false); await D2.goTab(tab);
    const ids = await L.shownIds(page);
    for (const id of ids) {
      const ok = await L.more(page, id, "send", k1); await page.waitForTimeout(500);
      const said = await page.evaluate(() => { const o = []; const walk = (r) => { r.querySelectorAll(".wg-said, [role=status]").forEach((n) => { if (n.offsetParent && n.textContent.trim()) o.push(n.textContent.trim()); }); r.querySelectorAll("*").forEach((e) => { if (e.shadowRoot) walk(e.shadowRoot); }); }; walk(document); return o.join(" | "); });
      if (!ok || !/copied to/.test(said)) L.CANNOT.push(["How to", tab + " " + id, "Send to > Copy to did not take: " + said.slice(0, 140)]);
      sent.push([tab, id, ok && /copied to/.test(said)]);
    }
    console.log("sent from", tab, ids.length);
  }
  // on How to: the five tabs made in the strip, then every tile that came in on Main moved to its tab, in the order it was sent
  await L.go(page, k1); await L.engine(page, k1);
  const D1 = make(page, k1);
  for (const tab of MOVED) await D1.tab(tab);
  await D1.edit(false); await D1.goTab("");
  const came = await L.shownIds(page);
  console.log("came in on Main:", came.length, "sent:", sent.filter((x) => x[2]).length);
  const want = sent.filter((x) => x[2]);
  for (let i = 0; i < came.length && i < want.length; i++) {
    if (!(await L.more(page, came[i], "tab", want[i][0]))) L.CANNOT.push(["How to", "Move to a tab " + want[i][0], "the tile's menu offered no such tab"]);
    await page.waitForTimeout(500);
  }
  await makePage(page, k1);
  for (const tab of MOVED) { await D1.goTab(tab); console.log("tab", tab, (await L.shownIds(page)).length); }
  return [k1, k2];
}

// the page tab of the one How to, typed again on it: the statement and the first text say one dashboard, each text ends with its use
const ONE_PAGE = PAGE.map(([k, w]) => [k, k === "quote" ? "The app's manual: each tile's note says when to use it, what it shows and how." : w.replace(" How to holds figures, gauges, columns, bars, lines and areas; How to, part 2 holds pies, rings, tables, pivots, flows, maps and this tab; a dashboard holds up to 40 tiles.", " Each tab holds up to 40 tiles.")]);
async function makePage(page, key) {
  const D = make(page, key);
  await D.edit(true); await D.goTab("The page");
  const paras = []; let n = 0;
  for (const [kind, words] of ONE_PAGE) { const tid = await D.text(kind ? words : words + PAGE_CTX[n++], kind || undefined); if (!kind && tid) paras.push(tid); }
  await D.edit(true);
  for (const tid of paras) {      // Edit > click the text > Size and position > Width: 12
    const bx = await D.box(tid); await page.mouse.click(bx.x + 6, bx.y + 6); await page.waitForTimeout(700);
    const seg = page.locator('#ed-dt-size [data-v="w12"]').first(), fold = page.locator('button.pn-fold[aria-controls="pn-bd-size"]').first();
    if ((await fold.count()) && (await fold.getAttribute("aria-expanded")) === "false") { await fold.click(); await page.waitForTimeout(500); }
    if (await seg.isVisible().catch(() => false)) { await seg.click(); await page.waitForTimeout(800); } else L.CANNOT.push(["How to", "a text's width", "the panel showed no Width row for the text"]);
    await page.keyboard.press("Escape"); await page.waitForTimeout(300);
  }
  await D.edit(false);
  console.log("page texts:", paras.length, "paragraphs of", ONE_PAGE.length);
}

// the one How to finished: the second dashboard's first note loses the line said once on the first tile; the two saved views saved again
// from the one page (2026 in the month pill; both years, starred); then How to, part 2 removed with its own Remove this page (two clicks)
async function oneDone(page) {
  const k1 = await byName(page, NAMES[1]); await L.go(page, k1); await L.engine(page, k1);
  const D = make(page, k1), [tab, title, note] = ctxList(2)[0], fresh = note.replace(" Every How starts at Edit > Chart; to change a tile: Edit > click it.", "");
  await D.edit(false); await D.goTab(tab);
  const hit = (await page.evaluate((k) => PORTAL.kpiLive.eng[k].list().filter((x) => x.kpi).map((x) => [x.kpi.id, x.name]), k1)).filter((x) => x[1] === title).pop();
  if (hit) await D.note(hit[0], fresh); else L.CANNOT.push(["How to", title, "not found for its note"]);
  await D.goTab("Figures and gauges");
  await D.pill("month", Y26.map((m) => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m.slice(5) - 1] + " 2026"));
  await D.saveView("Only 2026"); await D.unpill("month");
  await D.saveView("Both years"); await D.starView("Both years");
  const k2 = await byName(page, NAMES[2]);
  if (k2) {
    await L.go(page, k2); await page.waitForTimeout(1200);
    await page.locator("#sheet-remove").click(); await page.waitForTimeout(400);
    await page.locator("#sheet-remove").click(); await page.waitForTimeout(1500);
  }
  console.log("dashboards now:", (await page.evaluate(() => PORTAL.shell.pages.list().map((p) => p.title))).join(" | "));
}
module.exports = { WHERE, FORM, oneDone, makePage, club, MOVED, pageContext, context, ctxList, CTX, tidy, SHORT, rename, build, TABS, NAMES, allNotes, byName };
