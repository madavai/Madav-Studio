// Every chart type with every option on the How to (the owner, 16 December 2026: "all charts are covered, and all options are
// covered"; chosen "How to only"): each chart-type-and-option pair not yet shown (feature-matrix.md) gets a tile on the one How to,
// made by clicks only in the chart's window (Edit > Chart > A new chart), on the tab of its family, with its note "When to use it /
// Shows / How" in Brenvo's business context (three dots > Add a note). Options the window may not offer for a form are tried too, on
// the tile of that form: a refusal is the evidence for the consolidated list (not-offered.json, read by feature-matrix.js); the tile is
// kept with what the window did take, and its note says only that.
//   parts of all-dashboards.js: howtoall1 .. howtoall4 (tabs in turn), howtoallend (a text's own settings, the saved views saved again)
const fs = require("fs");
const path = require("path");
const L = require("./lib.js");
const { make, Y26 } = require("./dash.js");
const H = require("./how-to-dashboard.js");

const UNITS = "m0", REV = "m1", COST = "m3", GP = "m4", LIST = "m5", DAYS = "m6";
const COUNTRY = "d1", REGION = "d2", CHANNEL = "d4", DEALER = "d5", LINE = "d7", PRODUCT = "d8", PAYMENT = "d13";
const F26 = ["f.month", Y26], BIKE = [`f.${LINE}`, ["Bicycle"]], DEAL = [`f.${CHANNEL}`, ["Dealer"]];
const PER = (name) => [["per", UNITS], ["uname", name || "Revenue per unit"], ["unit", "EUR"], ["dec", "0"]];
const MARGIN = [["op", "pct"], ["mb", REV], ["uname", "Gross margin"]];
const AFTER = [["op", "sub"], ["mb", COST], ["uname", "Revenue after goods"]];
const t = (form, m, by, title, what, ctx, set, o) => Object.assign({ form, m, by: by || [], title, what, ctx, set: set || [] }, o || {});

// the tiles, by the How to's tab; `what` starts the note's Shows, the options that took follow it
const TABS = [
  { name: "Figures and gauges", part: 1, tiles: [
    t("spark", REV, [], "Trend against budget", "2026 revenue and its months", "The finance lead wants the year's revenue, its path and the gap to the uploaded budget in one small tile; In words reads it out for the board.",
      [F26, ["nf", "mil"], ["vs", "budget"], ["vsup", "up"], ["say", true], ["look", "3d"], ["calc", "avg"], ["size", "w4"]]),
    t("spark", REV, [], "Trend per unit", "revenue per unit sold in 2026 and its months", "The sales head follows the average price of a unit sold, month by month, for one channel picked on the tile itself.",
      [F26, ...PER(), ["align", "l"], ["nalign", "l"], ["slice", CHANNEL], ["size", "w4"]]),
    t("gauge", REV, [], "Gauge of the average month", "the average 2026 month of revenue against a goal of 12.5 million", "Is a normal month big enough to reach the plan? The average month against a twelfth of it, for one channel picked on the tile.",
      [F26, ["calc", "avg"], ["nf", "mil"], ["dec", "1"], ["target", 12500000], ["slice", CHANNEL], ["size", "w4"]]),
    t("bullet", REV, [], "Bullet against budget", "2026 revenue against the uploaded budget", "One bar for the year's revenue against the budget: the compact budget check for a crowded page.",
      [F26, ["nf", "mil"], ["vs", "budget"], ["vsup", "up"], ["look", "3d"], ["calc", "avg"], ["size", "w4"]]),
    t("bullet", DAYS, [], "Bullet with its own filter", "days to deliver in 2026 against a limit of 14", "Customer care checks days to deliver against its 14-day limit for one channel at a time, picked on the tile.",
      [F26, ["target", 14], ["limit", true], ["dec", "1"], ["slice", CHANNEL], ["size", "w4"]]),
    t("score", REV, [], "Scorecard in millions", "2026 revenue, gross profit and cost of goods", "The quarterly review's money lines side by side in millions, for one channel picked on the tile.",
      [F26, ["more.add", GP], ["more.add", COST], ["nf", "mil"], ["dec", "1"], ["slice", CHANNEL], ["calc", "avg"], ["size", "w4"]]),
    t("score", GP, [], "Scorecard of margin", "gross profit as a percent of revenue against 35, with days to deliver against 14", "The finance lead's margin check: the share of revenue kept as gross profit against its goal, beside delivery days against their limit.",
      [F26, ...MARGIN, ["dec", "1"], ["target", 35], ["more.add", DAYS], ["more.0.goal", 14], ["more.0.low", true], ["size", "w6"]]),
    t("fcast", REV, [], "Forecast of online sales", "online revenue carried on to December", "The online head asks where online revenue will land by December; its own filter keeps the tile to online, a region is picked on the tile.",
      [[`f.${CHANNEL}`, ["Online"]], ["nf", "mil"], ["dec", "2"], ["slice", REGION], ["calc", "avg"], ["size", "w6"]]),
    t("fcast", GP, [], "Forecast of margin", "gross profit as a percent of revenue, carried on to December, against 35", "Will the year's gross margin end above its goal? The months so far carried on to December.",
      [...MARGIN, ["dec", "1"], ["target", 35], ["size", "w4"]], { whole: "Formula / divided by" }),
  ] },
  { name: "Columns and bars", part: 1, tiles: [
    t("columns", REV, [PRODUCT], "Columns, eight at a time", "revenue per unit, product by product", "The pricing team pages through the whole range, eight products at a time, without a crowded chart.",
      [...PER(), ["n", 8], ["size", "w6"]]),
    t("bars", GP, [COUNTRY], "Bars without figures", "gross profit by country, the ten largest", "For a slide where the order of the markets matters more than the amounts: no figures, the names set to the left.",
      [["top", 10], ["lab", false], ["align", "l"], ["size", "w6"]]),
    t("combo", REV, [COUNTRY], "Columns and line, A–Z", "revenue as columns and units as the line, by country in 2026", "The country managers read revenue and units side by side, eight countries at a time from A to Z, for one channel picked on the tile.",
      [F26, ["m2", UNITS], ["n", 8], ["sort", "name"], ["slice", CHANNEL], ["leg", "a"], ["say", true], ["calc", "share"], ["size", "w12"]]),
    t("combo", REV, [PRODUCT], "Price per unit and units", "revenue per unit as columns and units as the line, by product", "Do dearer products sell fewer? Price per unit as columns, units as the line, figures off so the two shapes speak.",
      [["m2", UNITS], ...PER(), ["lab", false], ["size", "w12"]]),
    t("mix", REV, [COUNTRY], "Combined, A–Z in 3D", "revenue with gross profit as a line, by country in 2026", "Revenue and gross profit by country in one drawing, eight at a time from A to Z, for one channel picked on the tile.",
      [F26, ["more.0.m", GP], ["more.0.as", "line"], ["n", 8], ["sort", "name"], ["slice", CHANNEL], ["leg", "a"], ["say", true], ["look", "3d"], ["calc", "share"], ["size", "w12"]]),
    t("mix", REV, [PRODUCT], "Price and delivery days", "revenue per unit with days to deliver as a line on the right scale, by product", "Do dearer products wait longer for delivery? Each measure on its own scale, product by product.",
      [["more.0.m", DAYS], ["more.0.as", "line"], ["more.0.axis", "r"], ...PER(), ["lab", false], ["size", "w12"]]),
  ] },
  { name: "Lines and areas", part: 2, tiles: [
    t("line", REV, ["month"], "Line with its own filter", "2026 revenue month by month", "A channel head reads the year for their own channel, picked on the tile, drawn in 3D for the showroom's screen.",
      [F26, ["slice", CHANNEL], ["look", "3d"], ["nf", "mil"], ["df", "mon"], ["size", "w6"]]),
    t("line", DAYS, [PRODUCT], "Line, five at a time", "days to deliver, product by product", "Customer care pages through the products five at a time to find the ones that keep buyers waiting.",
      [["n", 5], ["dec", "1"], ["size", "w6"]]),
    t("area", REV, ["month"], "Area as a running total", "2026 revenue added up month on month", "How the year builds up towards the plan: each month adds to the months before it, for one channel picked on the tile.",
      [F26, ["calc", "run"], ["nf", "mil"], ["dec", "1"], ["slice", CHANNEL], ["lab", false], ["df", "mon"], ["size", "w6"]]),
    t("area", REV, ["month"], "Area with what if", "2026 revenue month by month", "Before the 2027 plan the finance lead drags two sliders to see the year's shape with more units or another price.",
      [F26, ["what", true], ["wa", UNITS], ["wb", LIST], ["nf", "mil"], ["df", "mon"], ["size", "w6"]]),
    t("area", REV, [PRODUCT], "Area per unit, A–Z", "revenue per unit, product by product", "A price list as a shape: every product from A to Z, five at a time, for the pricing review.",
      [...PER(), ["n", 5], ["sort", "name"], ["size", "w12"]]),
  ] },
  { name: "Pies and rings", part: 2, tiles: [
    t("pie", REV, [REGION], "Pie of a formula", "revenue minus cost of goods, by region", "The finance lead works out profit by region with a formula, to check it against the file's own gross profit column.",
      [...AFTER, ["nf", "mil"], ["dec", "2"], ["calc", "share"], ["size", "w4"]]),
    t("pie", UNITS, [PAYMENT], "Pie without figures", "2026 units by payment", "How customers paid, as a clean shape for a slide: no figures, the legend names each slice.",
      [F26, ["lab", false], ["size", "w4"]]),
    t("ring", COST, [CHANNEL], "Ring, A–Z, own filter", "cost of goods by channel", "Operations sees where the cost of goods goes by channel, A to Z, for one region picked on the tile.",
      [...AFTER.map((x) => x), ["sort", "name"], ["slice", REGION], ["leg", "a"], ["nf", "mil"], ["dec", "2"], ["calc", "share"], ["size", "w4"]], { m: REV, what: "revenue minus cost of goods, by channel" }),
    t("treemap", REV, [PRODUCT], "Tree map of a formula", "revenue minus cost of goods, product by product", "The product team sees which products leave the most after their cost of goods, A to Z, the legend above.",
      [...AFTER, ["sort", "name"], ["leg", "a"], ["nf", "mil"], ["dec", "1"], ["calc", "share"], ["size", "w6"]]),
    t("treemap", UNITS, [REGION, COUNTRY], "Tree map without figures", "units by region and country", "Where Brenvo's bicycles and accessories go, as a picture of sizes alone: no figures, for a slide.",
      [["lab", false], ["size", "w6"]]),
    t("sun", REV, [LINE, PRODUCT], "Sunburst, five at a time", "revenue by product line and product", "The product team reads the range ring by ring, A to Z, for one channel picked on the tile.",
      [["n", 5], ["sort", "name"], ["slice", CHANNEL], ["leg", "a"], ["nf", "mil"], ["dec", "1"], ["calc", "share"], ["size", "w6"]]),
    t("sun", REV, [REGION, COUNTRY], "Sunburst of a formula", "revenue minus cost of goods, by region and country", "Profit after goods by region, then by country around it: where a market earns, not only sells.",
      [...AFTER, ["lab", false], ["size", "w6"]]),
    t("sun", UNITS, [REGION, COUNTRY], "Sunburst without figures", "units by region and country", "Where Brenvo's bicycles and accessories go, ring by ring, as a picture of sizes alone: no figures, for a slide.",
      [["lab", false], ["size", "w6"]], { part: 5 }),
  ] },
  { name: "Tables and pivots", part: 3, tiles: [
    t("table", REV, ["month"], "Table: on a year before", "each 2026 month's revenue against the same month of 2025, in percent", "The finance lead's minutes need each month's change on last year, exact to one decimal.",
      [F26, ["calc", "yoyp"], ["dec", "1"], ["df", "mon"], ["size", "w6"]]),
    t("pivot", REV, [PRODUCT], "Pivot per unit, A–Z", "revenue per unit by product and region", "The pricing team compares each product's price per unit across the regions, A to Z, for one channel picked on the tile.",
      [["split", REGION], ...PER(), ["n", 8], ["sort", "name"], ["slice", CHANNEL], ["calc", "share"], ["size", "w12"]]),
    t("heat", REV, [PRODUCT], "Heat map per unit, 3D", "revenue per unit by product and channel", "Which channel sells each product dearest? The colour shows where the price holds, for one region picked on the tile.",
      [["split", CHANNEL], ...PER(), ["n", 8], ["sort", "name"], ["slice", REGION], ["leg", "a"], ["look", "3d"], ["calc", "share"], ["size", "w12"]]),
    t("heat", UNITS, [COUNTRY], "Heat map without figures", "2026 units by country and month, the ten largest", "The season of each large market as colour alone: when each country peaks, to time the stock.",
      [F26, ["split", "month"], ["top", 10], ["lab", false], ["df", "mon"], ["size", "w12"]]),
    t("slicer", REV, [COUNTRY], "Slicer, A–Z", "the countries with their revenue", "A country manager clicks their country, eight at a time from A to Z, to filter the whole page to it.",
      [["n", 8], ["sort", "name"], ["nf", "mil"], ["dec", "1"], ["slice", CHANNEL], ["calc", "share"], ["size", "w12"], ["tall", "low"]]),
    t("slicer", GP, [LINE], "Slicer of margins", "the product lines with their gross profit as a percent of revenue", "A click on bicycles or accessories filters the page, each line showing its margin as it is clicked.",
      [...MARGIN, ["dec", "1"], ["size", "w12"], ["tall", "low"]]),
  ] },
  { name: "Flows", part: 3, tiles: [
    t("funnel", REV, [REGION, COUNTRY], "Funnel, A–Z", "revenue by region, a click opening its countries", "The regional managers start from the four regions, A to Z, and open one, for one channel picked on the tile.",
      [["drill", true], ["n", 8], ["sort", "name"], ["slice", CHANNEL], ["leg", "a"], ["nf", "mil"], ["dec", "1"], ["calc", "share"], ["size", "w6"]]),
    t("funnel", REV, [CHANNEL], "Funnel per unit", "revenue per unit by channel", "Which channel sells at the best price per unit? A funnel from the highest down, figures off for a slide.",
      [...PER(), ["lab", false], ["size", "w6"]]),
    t("pareto", REV, [DEALER], "Pareto, ten at a time", "dealers' revenue, the largest first, with the running share", "The dealer manager pages through the dealers ten at a time, in thousands, for one region picked on the tile.",
      [DEAL, ["n", 10], ["slice", REGION], ["leg", "a"], ["nf", "k"], ["dec", "1"], ["calc", "share"], ["size", "w6"]]),
    t("pareto", REV, [PRODUCT], "Pareto of a formula", "revenue minus cost of goods, product by product, A to Z", "The product team looks a product up from A to Z in the profit after goods; a Pareto reads best largest first.",
      [...AFTER, ["sort", "name"], ["lab", false], ["size", "w6"]]),
    t("waterfall", GP, [REGION], "Waterfall with gridlines", "2026 gross profit, region by region, to the total", "How each region adds to the year's gross profit, A to Z, gridlines to read the steps, for one channel picked on the tile.",
      [F26, ["sort", "name"], ["slice", CHANNEL], ["grid", true], ["leg", "a"], ["nf", "mil"], ["dec", "1"], ["calc", "share"], ["size", "w6"]]),
    t("waterfall", REV, [LINE], "Waterfall of a formula", "revenue minus cost of goods, by product line, to the total", "Bicycles and accessories each add their profit after goods to the year's total: for the annual review.",
      [...AFTER, ["lab", false], ["size", "w6"]]),
    t("bridge", REV, [COUNTRY], "What changed, by country", "bicycle revenue from 2025 to 2026, country by country", "The board asks which countries made the bicycle year grow; eight at a time, A to Z, for one channel picked on the tile.",
      [["cmp", "ytd"], BIKE, ["n", 8], ["sort", "name"], ["slice", CHANNEL], ["leg", "a"], ["nf", "mil"], ["dec", "1"], ["calc", "share"], ["size", "w12"]]),
    t("bridge", REV, [PRODUCT], "What changed in profit", "revenue minus cost of goods from 2025 to 2026, product by product", "Which products lifted the profit after goods, from the 2025 total to the 2026 total.",
      [["cmp", "ytd"], ...AFTER, ["lab", false], ["size", "w12"]]),
    t("funnel", UNITS, [REGION], "Funnel without figures", "units by region, the largest first", "For a slide on where volume comes from: the shape of the regions alone, no figures, the legend naming each.",
      [["lab", false], ["size", "w6"]], { part: 5 }),
    t("pareto", REV, [PRODUCT], "Pareto in A–Z order", "revenue product by product, A to Z, with the running share", "The product team looks a product up from A to Z; no figures, so the bars and the running share speak. A Pareto reads best largest first.",
      [["sort", "name"], ["lab", false], ["size", "w6"]], { part: 5 }),
    t("waterfall", REV, [LINE], "Waterfall without figures", "revenue by product line, step by step to the total", "Bicycles and accessories each add their part to the year's revenue: the steps alone, for a slide in the annual review.",
      [["lab", false], ["size", "w6"]], { part: 5 }),
    t("bridge", REV, [PRODUCT], "What changed, no figures", "revenue from 2025 to 2026, product by product", "Which products lifted the year, as the shape of the rises and falls alone, for the board's slide.",
      [["cmp", "ytd"], ["lab", false], ["size", "w12"]], { part: 5 }),
    t("hist", REV, [DEALER], "Histogram, own filter", "how dealers' revenue is spread", "The dealer manager checks one region at a time, picked on the tile: do a few dealers carry it, or many?",
      [DEAL, ["n", 8], ["sort", "name"], ["slice", REGION], ["grid", true], ["leg", "a"], ["nf", "k"], ["dec", "0"], ["calc", "share"], ["size", "w6"]]),
    t("hist", REV, [DEALER], "Histogram per unit", "how dealers' revenue per unit is spread", "Do most dealers sell near the list price, or do some discount deeply? The spread of price per unit.",
      [DEAL, ...PER(), ["lab", false], ["size", "w6"]]),
    t("whisker", REV, [REGION, COUNTRY], "Box and whisker, A–Z", "the spread of each region's countries", "How even each region's markets are, A to Z, in thousands, for one channel picked on the tile.",
      [["n", 5], ["sort", "name"], ["slice", CHANNEL], ["leg", "a"], ["nf", "k"], ["dec", "1"], ["calc", "share"], ["size", "w6"]]),
    t("whisker", REV, [CHANNEL, DEALER], "Box of price per unit", "the spread of price per unit within each channel", "Is the price per unit steady within a channel? A tall box is a channel that discounts unevenly.",
      [...PER(), ["lab", false], ["size", "w6"]]),
  ] },
  { name: "Maps and points", part: 4, tiles: [
    t("map", REV, [COUNTRY], "Map per bicycle", "revenue per bicycle, country by country", "Where does a bicycle sell dearest? The country managers compare their price per bicycle on the map.",
      [BIKE, ...PER("Revenue per bicycle"), ["sort", "name"], ["lab", false], ["calc", "share"], ["size", "w6"]]),
    t("scatter", REV, [DEALER], "Scatter per unit", "each dealer's revenue per unit against days to deliver", "Do dealers who sell at a better price deliver slower? One point per dealer, for one region picked on the tile.",
      [DEAL, ["m2", DAYS], ...PER(), ["nf", "cur"], ["sort", "name"], ["slice", REGION], ["leg", "a"], ["calc", "share"], ["size", "w6"]]),
    t("bubble", REV, [COUNTRY], "Bubble per unit", "each country's revenue per unit against units, sized by gross profit", "Which markets sell dear and many? Eight countries at a time, A to Z, for one channel picked on the tile.",
      [["m2", UNITS], ["mz", GP], ...PER(), ["n", 8], ["sort", "name"], ["slice", CHANNEL], ["lab", false], ["leg", "a"], ["calc", "share"], ["size", "w6"]]),
    t("radar", REV, [PRODUCT], "Radar, A–Z", "revenue of the four bicycles in the regions", "Which model is strong where, A to Z, in millions, for one channel picked on the tile.",
      [BIKE, ["split", REGION], ["n", 5], ["sort", "name"], ["slice", CHANNEL], ["leg", "a"], ["nf", "mil"], ["dec", "1"], ["calc", "share"], ["size", "w6"]]),
    t("radar", REV, [PRODUCT], "Radar per bicycle", "revenue per bicycle of the four models in the regions", "Does a model hold its price in every region? One shape per region, figures off.",
      [BIKE, ["split", REGION], ...PER("Revenue per bicycle"), ["lab", false], ["size", "w6"]]),
    t("timeline", GP, ["month"], "Timeline of margin", "gross profit as a percent of revenue, month by month in 2026", "In the monthly meeting a click on a month filters every tile, each month showing its margin, for one channel picked on the tile.",
      [F26, ...MARGIN, ["dec", "1"], ["slice", CHANNEL], ["n", 8], ["sort", "name"], ["calc", "share"], ["size", "w12"]]),
  ] },
];

// a setting's key -> the feature it shows in feature-matrix.md
const FEAT = { per: "Formula / divided by", op: "Formula / divided by", mb: "Formula / divided by", calc: "Calculation", n: "Show N at a time", sort: "Order by name",
  slice: "Filter on the tile", nf: "Figures as (K, M, currency)", dec: "Decimals", align: "Text stands", nalign: "Figures stand", lab: "Figures off",
  leg: "Legend above / off", grid: "Gridlines", vs: "Set against the budget", vsup: "Set against the budget", say: "In words", look: "3D", drill: "Deeper (drill)",
  what: "What if", wa: "What if", wb: "What if", top: "Largest only", target: "Target or limit", split: "Split into colours/columns" };
const featOf = (k) => /^f\./.test(k) ? "Filters of its own" : FEAT[k] || "";

// the note: When to use it, Shows (what took), How (the rows, by their section); within the panel's 400 characters
const WHERE = Object.assign({}, H.WHERE, { op: "What it counts > Formula", vsup: "Targets and colours > Against the budget", uname: "What it counts > Its own name", unit: "What it counts > Its own unit" });
const MNAME = { m0: "units", m1: "revenue", m2: "discount", m3: "cost of goods", m4: "gross profit", m5: "list price", m6: "days to deliver" };
const DNAME = { month: "month", d1: "country", d2: "region", d3: "city", d4: "channel", d5: "dealer", d6: "dealer tier", d7: "product line", d8: "product", d10: "frame size", d12: "customer type", d13: "payment" };
const CALCW = { avg: "the average month", run: "a running total", yoyp: "the change on a year before, in percent", share: "a share of the total" };
function phrases(k) {      // what took, said in words: k is the tile's own description as the engine keeps it (read only)
  const o = [];
  if (k.calc) o.push(CALCW[k.calc] || "a calculation");
  if (k.per) o.push("divided by " + MNAME[k.per] + (k.uname ? " (named " + k.uname + ")" : ""));
  if (k.op) o.push("a formula: " + MNAME[k.m] + ({ sub: " minus ", pct: " as a percent of ", mul: " times " }[k.op]) + MNAME[k.mb] + (k.uname ? " (named " + k.uname + ")" : ""));
  if (k.drill) o.push("deeper by a click");
  if (k.top) o.push("the " + k.top + " largest");
  if (k.n) o.push(k.n + " at a time");
  if (k.sort === "name") o.push("A–Z");
  const own = Object.keys(k.f || {}).filter((d) => d !== "month");
  if (own.length) o.push("a filter of its own (" + own.map((d) => (k.f[d] || []).join(", ")).join("; ") + ")");
  if (k.slice) o.push("a filter on the tile (" + DNAME[k.slice] + ")");
  if (k.nf) o.push({ mil: "millions", k: "thousands", cur: "currency", num: "numbers", acc: "accounting" }[k.nf]);
  if (k.dec !== "" && k.dec != null) o.push({ 0: "no decimals", 1: "one decimal", 2: "two decimals" }[k.dec]);
  if (k.align) o.push("text " + { l: "left", c: "centred", r: "right" }[k.align]);
  if (k.nalign) o.push("figures " + { l: "left", c: "centred", r: "right" }[k.nalign]);
  if (k.lab === "off") o.push("figures off");
  if (k.leg) o.push(k.leg === "off" ? "no legend" : "legend above");
  if (k.grid) o.push("gridlines");
  if (k.vs === "budget") o.push("set against the budget" + (k.vsup ? ", more is better" : ""));
  if (k.what) o.push("what if, two sliders");
  if (k.say) o.push("In words");
  if (k.look === "3d") o.push("3D");
  return o;
}
function noteOf(tl, k, took) {
  const keys = [...new Set(took.map((s) => s.replace(/^f\..*/, "f").replace(/^more\..*/, "more").replace(/^w[ab]$/, "what").replace(/^green$/, "amber").replace(/^mb$/, "op")).filter((x) => WHERE[x] && x !== "size" && x !== "df"))];
  const sec = [];
  keys.forEach((x) => { const [s, ...r] = WHERE[x].split(" > "); let row = r.join(" > ");
    row = { "Choose what to filter on": "", "Set against (after Upload data, a budget file)": "Set against", "One more (a further measure, its goal and Goal or Limit)": "One more", "What if, First slider, Second slider": "What if, two sliders" }[row] ?? row;
    const g = sec.find((y) => y[0] === s); if (g) g[1].push(row); else sec.push([s, [row]]); });
  const how = (secs) => "A new chart > " + H.FORM[tl.form] + (tl.by.length ? " > Grouped by: " + tl.by.length : "") + (secs.length ? "; then " + secs.map((g) => g[0] + (g[1].filter(Boolean).length ? ": " + g[1].filter(Boolean).join(", ") : "")).join("; ") : "") + ".";
  const shows = tl.what + (phrases(k).length ? ", " + phrases(k).join(", ") : "");
  let n = "When to use it: " + tl.ctx + " Shows: " + shows + ". How: " + how(sec);
  if (n.length > 400) n = "When to use it: " + tl.ctx + " Shows: " + shows + ". How: " + how(sec.map((g) => [g[0], []]));      // the sections alone
  if (n.length > 400) n = "When to use it: " + tl.ctx + " Shows: " + tl.what + ". How: " + how(sec.map((g) => [g[0], []]));
  return n;
}

const keyOf = (page) => page.evaluate(() => { const x = PORTAL.shell.pages.list().filter((p) => p.title === "How to").pop(); return x ? "page-" + x.id : null; });
const kpiOf = (page, key, id) => page.evaluate(({ k, id }) => { const y = PORTAL.kpiLive.eng[k].list().find((z) => z.kpi && z.kpi.id === id); return y ? JSON.parse(JSON.stringify(y.kpi)) : null; }, { k: key, id });

// one part: its tabs' tiles made in the chart's window, each with its note; what the window refused written to the state folder
async function run(page, part, state, tabs) {      // tabs: another list of tabs and tiles (howto-caps.js), else this file's
  const TABS_ = tabs || TABS;
  const key = await keyOf(page); await L.go(page, key); await L.engine(page, key);
  const D = make(page, key);
  const refused = readJ(state, "not-offered.json", []), made = readJ(state, "howto-all.json", []);
  for (const tab of TABS_.filter((x) => x.part === part || x.tiles.some((y) => y.part === part))) {
    for (const tl of tab.tiles.filter((x) => (x.part || tab.part) === part)) {
      if (made.some((x) => x.title === tl.title)) { console.log("made before:", tl.title); continue; }
      await D.edit(true); await D.goTab(tab.name);
      const c0 = L.CANNOT.length;
      const id = await L.tile(page, key, tl);
      const said = L.CANNOT.slice(c0);      // [where, "k = v", why]
      const failed = said.map((x) => String(x[1]).split(" = ")[0]).filter((x) => x !== "the tile");
      said.forEach((x) => { const k = String(x[1]).split(" = ")[0], f = featOf(k); if (f) refused.push({ form: tl.form, type: H.FORM[tl.form], feature: f, setting: x[1], why: x[2], tile: tl.title }); });
      if (!id && (tl.whole || tl.set.some((x) => x[0] === "per" || x[0] === "op"))) said.filter((x) => x[1] === "the tile").forEach((x) => refused.push({ form: tl.form, type: H.FORM[tl.form], feature: tl.whole || "Formula / divided by", setting: "the tile", why: x[2], tile: tl.title }));
      if (!id) { console.log("LEFT OUT:", tl.title); writeJ(state, "not-offered.json", refused); made.push({ title: tl.title, tab: tab.name, id: null }); continue; }
      const k = await kpiOf(page, key, id);
      const took = tl.set.map((s) => s[0]).filter((x) => failed.indexOf(x) < 0 && !(x === "mb" && failed.indexOf("op") >= 0) && !((x === "uname" || x === "unit") && failed.indexOf("per") >= 0 && failed.indexOf("op") >= 0));
      const note = noteOf(tl, k || {}, took);
      await D.edit(false); await D.goTab(tab.name);
      await D.note(id, note).catch((e) => L.CANNOT.push(["How to", "the note on " + tl.title, String(e.message).split("\n")[0].slice(0, 140)]));
      const k2 = await kpiOf(page, key, id);
      console.log("made:", tl.title, "| refused:", failed.join(", ") || "none", "| note", note.length, k2 && k2.memo ? "kept" : "MISSING");
      made.push({ title: tl.title, tab: tab.name, id, form: tl.form, refused: failed, note });
      writeJ(state, "not-offered.json", refused); writeJ(state, "howto-all.json", made);
    }
  }
  const counts = {};
  for (const tab of TABS_.map((x) => x.name)) { await D.edit(false); await D.goTab(tab); counts[tab] = (await L.shownIds(page)).length; }
  console.log("tiles on each tab:", JSON.stringify(counts));
}
const readJ = (s, n, d) => { try { return JSON.parse(fs.readFileSync(path.join(s, n), "utf8")); } catch (e) { return d; } };
const writeJ = (s, n, v) => fs.writeFileSync(path.join(s, n), JSON.stringify(v, null, 1));

// the end: the two remaining pairs of a text (Text stands, a note) tried on a text of its own on The page; both saved views saved
// again from the page as it is now (a saved view keeps the tiles of the day it was saved), as they were made
async function end(page, state) {
  const key = await keyOf(page); await L.go(page, key); await L.engine(page, key);
  const D = make(page, key), refused = readJ(state, "not-offered.json", []);
  await D.edit(true); await D.goTab("The page");
  // a text from the chart window: Edit > Chart > A new chart > Text, Text stands: Left
  const c0 = L.CANNOT.length;
  const tl = { form: "text", m: REV, by: [], title: "A text from the chart window", set: [["align", "c"], ["size", "w12"]] };
  const id = await L.tile(page, key, tl);
  L.CANNOT.slice(c0).forEach((x) => refused.push({ form: "text", type: "Text", feature: String(x[1]).startsWith("align") ? "Text stands" : "Text", setting: x[1], why: x[2], tile: tl.title }));
  console.log("text from the chart window:", id);
  if (!id) {      // the insert bar's text, then its panel: a row for Text stands, a row for a note
    const tid = await D.text("Words on a page of figures: a heading for a group of tiles, or a sentence that says what to read first.");
    await D.edit(true); const b = tid && await D.box(tid);
    if (b) { await page.mouse.click(b.x + 6, b.y + 6); await page.waitForTimeout(800); }
    const rows = await page.locator("[id^=ed-dt-]:visible").evaluateAll((ns) => ns.map((n) => n.id));
    console.log("a text's panel rows:", rows.join(" "));
    if (!rows.includes("ed-dt-memo")) refused.push({ form: "text", type: "Text", feature: "Note on the tile", setting: "Note", why: "a text's panel (Edit > click the text) has no Note row; its three dots off the editing screen are not shown", tile: "a text on The page" });
    if (!rows.some((r) => /align/.test(r))) refused.push({ form: "text", type: "Text", feature: "Text stands", setting: "Text stands", why: "a text's panel has Paragraph > Align (the words), no Text stands row", tile: "a text on The page" });
    await page.keyboard.press("Escape");
    if (tid) { await D.edit(false); const ok = await L.more(page, tid, "remove"); console.log("the trial text removed:", ok); }
  }
  writeJ(state, "not-offered.json", refused);
  await D.edit(false); await D.goTab("Figures and gauges");
  await D.pill("month", Y26.map((m) => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m.slice(5) - 1] + " 2026"));
  await D.saveView("Only 2026"); await D.unpill("month");
  await D.saveView("Both years");
  await page.click("#portal-views"); await page.waitForTimeout(500);
  const starred = await page.locator('.wg-svr[data-name="Both years"] .wg-vstar').first().getAttribute("aria-pressed").catch(() => null);
  await page.click("#portal-views"); await page.waitForTimeout(300);
  if (starred === "false") await D.starView("Both years");
  await D.goView("Both years"); await page.waitForTimeout(1500);
  const counts = {};
  for (const tab of TABS.map((x) => x.name).concat(["The page"])) { await D.goTab(tab); counts[tab] = (await L.shownIds(page)).length; }
  console.log("Both years, tiles on each tab:", JSON.stringify(counts));
  // the How to's screenshots taken again: every tab (the first also dark and at phone width), after the page is opened again (no note or Undo standing)
  await page.reload(); await page.waitForTimeout(3000); const no = page.locator("#tour-no"); if (await no.isVisible().catch(() => false)) await no.click();
  await L.go(page, key); await L.engine(page, key);
  const HOW = path.join(L.SHOW, "how-to");
  fs.readdirSync(HOW).filter((f) => /\.png$/.test(f)).forEach((f) => fs.unlinkSync(path.join(HOW, f)));
  await require("./dash.js").shots(make(page, key), HOW, TABS.map((x) => x.name).concat(["The page"]));
}

// the notes as they would read if every setting took (a dry run, no browser): their lengths
if (require.main === module) {
  for (const tab of TABS) for (const tl of tab.tiles) {
    const k = {}; tl.set.forEach(([a, v]) => { if (/^f\./.test(a)) { k.f = k.f || {}; k.f[a.slice(2)] = v; } else if (a === "lab") k.lab = v ? "" : "off"; else if (a === "vsup") k.vsup = true; else k[a] = v; }); k.m = tl.m;
    const n = noteOf(tl, k, tl.set.map((s) => s[0])); console.log(n.length, tl.title.length, tl.title, n.length > 400 ? "OVER" : "");
  }
}
// the text made in the chart's window: its window offers a title and Text stands, no row for its words, and its panel no Title row
// (templates/views/lib/widgets/kpi.js:119 draws its title and words, not its Text stands). The first, made with a working title, is
// removed (three dots > Remove from this page) and made again with its title; its note (three dots > Add a note) says what it is for
const TEXT = { was: "A text from the chart window", title: "A title from the chart window",
  note: "When to use it: The sales head heads a group of charts with a title of its own. Shows: a text made in the chart window, centred: a title only, as the window has no row for its words (for words, use Text on the insert bar). How: A new chart > Text; then Numbers and dates: Text stands." };
async function text(page, state) {
  const key = await keyOf(page); await L.go(page, key); await L.engine(page, key);
  const D = make(page, key), refused = readJ(state, "not-offered.json", []);
  const find = (t) => page.evaluate(({ k, t }) => { const y = PORTAL.kpiLive.eng[k].list().filter((z) => z.kpi && z.name === t).pop(); return y ? y.kpi.id : null; }, { k: key, t });
  await D.edit(false); await D.goTab("The page");
  const old = await find(TEXT.was);
  if (old) { console.log("removed:", await L.more(page, old, "remove")); await page.waitForTimeout(1000); }
  let id = await find(TEXT.title);
  if (!id) { await D.edit(true); await D.goTab("The page"); id = await L.tile(page, key, { form: "text", by: [], title: TEXT.title, set: [["align", "c"], ["size", "w12"]] }); }
  await D.edit(false); await D.goTab("The page");
  await D.note(id, TEXT.note).catch((e) => console.log("note:", e.message));
  const k = await kpiOf(page, key, id);
  console.log("text tile:", k && k.title, "| align", k && k.align, "| note", k && (k.memo || "").length);
  if (!refused.some((x) => x.form === "text" && x.feature === "Text stands")) refused.push({ form: "text", type: "Text", feature: "Text stands", setting: "align = c", why: "taken by the window, but nothing shows it: a text from the chart window draws its title alone (templates/views/lib/widgets/kpi.js:119, not its align); the window has no row for its words and its panel no Title row", tile: TEXT.title, nominal: true });
  writeJ(state, "not-offered.json", refused);
  await page.reload(); await page.waitForTimeout(3000); const no = page.locator("#tour-no"); if (await no.isVisible().catch(() => false)) await no.click();
  await L.go(page, key); await L.engine(page, key); await D.edit(false); await D.goTab("The page");
  await require("./dash.js").top(page); await page.mouse.move(750, 5, { steps: 4 }); await require("./dash.js").unfocus(page); await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(L.SHOW, "how-to", "8-the-page.png"), fullPage: true });
}
// both saved views saved again, as they were made (2026 in the month pill for "Only 2026"; none for "Both years", the starred one)
async function views(page) {
  const key = await keyOf(page); await L.go(page, key); await L.engine(page, key);
  const D = make(page, key);
  await D.edit(false); await D.goTab("Figures and gauges");
  await D.pill("month", Y26.map((m) => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m.slice(5) - 1] + " 2026"));
  await D.saveView("Only 2026"); await D.unpill("month"); await D.saveView("Both years");
  await D.goView("Only 2026"); await page.waitForTimeout(1500); await D.goTab("The page");
  const a = (await L.shownIds(page)).length;
  await D.goView("Both years"); await page.waitForTimeout(1500); await D.goTab("The page");
  console.log("The page, Only 2026:", a, "tiles; Both years:", (await L.shownIds(page)).length);
}
// two tiles whose window took "Order: By name" and kept Largest first (a funnel, a Pareto): each renamed to what it shows (three dots >
// Change > Title) and its note written again; then both saved views again, and the Flows tab's screenshot
const DROPPED = [
  ["Funnel, A–Z", "Funnel, eight at a time", "When to use it: The regional managers read revenue from the largest region down, eight at a time, for one channel picked on the tile. Shows: revenue by region, 8 at a time, a filter on the tile (channel), legend above, millions, one decimal. How: A new chart > Funnel > Grouped by: 2; then Grouped by: Show, A filter on the tile; Numbers and dates: Figures as, Decimals; Labels, legend and scale: Legend."],
  ["Pareto in A–Z order", "Pareto without figures", "When to use it: The product team sees which few products make most of the revenue, as bars and the running share alone, for a slide. Shows: revenue product by product, the largest first, with the running share, figures off. How: A new chart > Pareto > Grouped by: 1; then Labels, legend and scale: Figures."],
];
async function dropped(page, state) {
  const key = await keyOf(page); await L.go(page, key); await L.engine(page, key);
  const D = make(page, key), refused = readJ(state, "not-offered.json", []);
  for (const [was, now, note] of DROPPED) {
    const id = await page.evaluate(({ k, t }) => { const y = PORTAL.kpiLive.eng[k].list().filter((z) => z.kpi && z.name === t).pop(); return y ? y.kpi.id : null; }, { k: key, t: was });
    if (!id) { console.log("not found:", was); continue; }
    await D.edit(false); await D.goTab("Flows");
    await L.more(page, id, "change"); await page.waitForTimeout(1500);
    const f = page.locator("#ed-dt-title");
    if (!(await f.isVisible().catch(() => false))) { const fl = page.locator("button.pn-fold:has-text('Chart')").first(); if (await fl.count()) await fl.click(); await page.waitForTimeout(400); }
    await f.fill(now); await f.press("Enter"); await page.waitForTimeout(1000);
    await D.edit(false); await D.goTab("Flows");
    await D.note(id, note);
    const k = await kpiOf(page, key, id); console.log("renamed:", k.title, "| sort", k.sort, "| note", (k.memo || "").length);
    const form = k.form;
    if (!refused.some((x) => x.form === form && x.feature === "Order by name")) refused.push({ form, type: H.FORM[form], feature: "Order by name", setting: "sort = name", why: "the window shows Order: By name and takes the click, but the tile keeps Largest first (sort value) without a word", tile: was });
  }
  writeJ(state, "not-offered.json", refused);
  await views(page);
  await page.reload(); await page.waitForTimeout(3000); const no = page.locator("#tour-no"); if (await no.isVisible().catch(() => false)) await no.click();
  await L.go(page, key); await L.engine(page, key); await D.edit(false); await D.goTab("Flows");
  await require("./dash.js").top(page); await page.mouse.move(750, 5, { steps: 4 }); await require("./dash.js").unfocus(page); await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(L.SHOW, "how-to", "6-flows.png"), fullPage: true });
}
module.exports = { run, end, text, views, dropped, TABS, noteOf };

// what the screenshots and the drawn labels showed (17 December 2026): settings the window took that the drawing does not follow
// (Order: By name drawn largest first; Show N at a time not applied, or not to be seen with fewer groups than N). Each such pair is
// written down as taken, nothing drawn (not-offered.json, nominal); each tile whose note or title promised it is renamed (three dots >
// Change > Title) and its note written again to say only what shows; the table of the change on a year before, whose own 2026 filter
// left it no year before, is removed and made again without that filter
const NOMINAL = [
  ["treemap", "Order by name", "Tree map of a formula", "Order: By name kept; the tiles are drawn largest first (City, Touring, Cargo...)"],
  ["sun", "Order by name", "Sunburst, five at a time", "Order: By name kept; drawn largest first (Bicycle before Accessory)"],
  ["sun", "Show N at a time", "Sunburst, five at a time", "Show: 5 at a time kept; every part is drawn, no pager"],
  ["slicer", "Show N at a time", "Slicer, A–Z", "Show: 8 at a time kept; all 14 countries are drawn, no pager"],
  ["bridge", "Order by name", "What changed, by country", "Order: By name kept; the changes are drawn largest first (Germany, Netherlands, Poland...)"],
  ["bridge", "Show N at a time", "What changed, by country", "Show: 8 at a time kept; six countries and \"8 others\" are drawn"],
  ["hist", "Order by name", "Histogram, own filter", "Order: By name kept; a histogram draws its bins by value, nothing to order"],
  ["hist", "Show N at a time", "Histogram, own filter", "Show: 8 at a time kept; all ten bins are drawn"],
  ["whisker", "Order by name", "Box and whisker, A–Z", "Order: By name kept; the boxes are drawn largest first (DACH before Benelux and France)"],
  ["whisker", "Show N at a time", "Box and whisker, A–Z", "Show: 5 at a time kept; not seen with four regions (no pager)"],
  ["map", "Order by name", "Map per bicycle", "Order: By name kept; a map has no order to see"],
  ["scatter", "Order by name", "Scatter per unit", "Order: By name kept; a scatter has no order to see"],
  ["bubble", "Order by name", "Bubble per unit", "Order: By name kept; bubbles have no order to see"],
  ["bubble", "Show N at a time", "Bubble per unit", "Show: 8 at a time kept; every country is drawn"],
  ["radar", "Show N at a time", "Radar, A–Z", "Show: 5 at a time kept; not seen with four bicycles (no pager)"],
  ["funnel", "Show N at a time", "Funnel, A–Z", "Show: 8 at a time kept; not seen with four regions (no pager)"],
];
const TRUTH = [
  ["Tree map of a formula", null, "When to use it: The product team sees which products leave the most after their cost of goods. Shows: revenue minus cost of goods, product by product, a formula (named Revenue after goods), legend above, millions, one decimal. How: A new chart > Tree map > Grouped by: 1; then What it counts: Formula, Its own name; Labels, legend and scale: Legend; Numbers and dates: Figures as, Decimals."],
  ["Sunburst, five at a time", "Sunburst, own filter", "When to use it: The product team reads the range ring by ring, for one channel picked on the tile. Shows: revenue by product line and product, a filter on the tile (channel), legend above, millions, one decimal. How: A new chart > Sunburst > Grouped by: 2; then Grouped by: A filter on the tile; Labels, legend and scale: Legend; Numbers and dates: Figures as, Decimals."],
  ["Slicer, A–Z", null, "When to use it: A country manager clicks their country, listed from A to Z, to filter the whole page to it, for one channel picked on the tile. Shows: the countries with their revenue, A–Z, a filter on the tile (channel), millions, one decimal. How: A new chart > Slicer > Grouped by: 1; then Grouped by: Order, A filter on the tile; Numbers and dates: Figures as, Decimals."],
  ["What changed, by country", null, "When to use it: The board asks which countries made the bicycle year grow, for one channel picked on the tile. Shows: bicycle revenue, 2025 to 2026, largest changes first, a filter of its own (Bicycle), a filter on the tile, legend above, millions, one decimal. How: A new chart > What changed > Grouped by: 1; then Filters of its own; Grouped by; Labels, legend and scale; Numbers and dates."],
  ["Histogram, own filter", null, "When to use it: The dealer manager checks one region at a time, picked on the tile: do a few dealers carry it, or many? Shows: how dealers' revenue is spread, a filter on the tile (region), gridlines, thousands, no decimals. How: A new chart > Histogram > Grouped by: 1; then Filters of its own; Grouped by: A filter on the tile; Labels, legend and scale; Numbers and dates."],
  ["Box and whisker, A–Z", "Box and whisker, own filter", "When to use it: How even each region's markets are, in thousands, for one channel picked on the tile. Shows: the spread of each region's countries, a filter on the tile (channel), legend above, thousands, one decimal. How: A new chart > Box and whisker > Grouped by: 2; then Grouped by: A filter on the tile; Labels, legend and scale: Legend; Numbers and dates: Figures as, Decimals."],
  ["Map per bicycle", null, "When to use it: Where does a bicycle sell dearest? The country managers compare their price per bicycle on the map. Shows: revenue per bicycle by country, divided by units (named Revenue per bicycle), no decimals, figures off. How: A new chart > Map > Grouped by: 1; then Filters of its own; What it counts: Divided by, Its own name; Numbers and dates: Decimals; Labels, legend and scale: Figures."],
  ["Scatter per unit", null, "When to use it: Do dealers who sell at a better price deliver slower? One point per dealer, for one region picked on the tile. Shows: revenue per unit against days to deliver, currency, no decimals, a filter on the tile, legend above. How: A new chart > Scatter > Grouped by: 1; then What it counts: Divided by; Numbers and dates; Grouped by: A filter on the tile; Labels, legend and scale."],
  ["Bubble per unit", null, "When to use it: Which markets sell dear and many? One bubble per country, for one channel picked on the tile. Shows: revenue per unit against units, sized by gross profit, no decimals, a filter on the tile, figures off, legend above. How: A new chart > Bubble > Grouped by: 1; then What it counts: Divided by; Numbers and dates; Grouped by: A filter on the tile; Labels, legend and scale."],
  ["Radar, A–Z", null, "When to use it: Which model is strong where, A to Z, for one channel picked on the tile. Shows: revenue of the four bicycles in the regions, A–Z, a filter on the tile, millions, one decimal, legend above. How: A new chart > Radar > Grouped by: 1; then Filters of its own; Grouped by: Split into colours by, Order, A filter on the tile; Numbers and dates; Labels, legend and scale."],
  ["Funnel, eight at a time", "Funnel with its own filter", "When to use it: The regional managers read revenue from the largest region down, for one channel picked on the tile. Shows: revenue by region, a filter on the tile (channel), legend above, millions, one decimal. How: A new chart > Funnel > Grouped by: 2; then Grouped by: A filter on the tile; Numbers and dates: Figures as, Decimals; Labels, legend and scale: Legend."],
];
const YOY = { was: "Table: on a year before", tile: t("table", REV, ["month"], "Table: on a year before", "each month's revenue against the same month a year before, in percent", "The finance lead's minutes need each month's change on last year, exact to one decimal.", [["calc", "yoyp"], ["dec", "1"], ["df", "mon"], ["size", "w6"]]) };
async function truth(page, state) {
  const key = await keyOf(page); await L.go(page, key); await L.engine(page, key);
  const D = make(page, key), refused = readJ(state, "not-offered.json", []);
  const find = (tt) => page.evaluate(({ k, tt }) => { const y = PORTAL.kpiLive.eng[k].list().filter((z) => z.kpi && z.name === tt).pop(); return y ? [y.kpi.id, y.kpi.tab || ""] : null; }, { k: key, tt });
  const tabOf = (tt) => (TABS.find((x) => x.tiles.some((y) => y.title === tt)) || {}).name || "Flows";
  for (const [form, feature, tile, why] of NOMINAL) if (!refused.some((x) => x.form === form && x.feature === feature)) refused.push({ form, type: H.FORM[form], feature, setting: feature, why: "taken by the window, nothing drawn: " + why, tile, nominal: true });
  writeJ(state, "not-offered.json", refused);
  for (const [was, now, note] of TRUTH) {
    if (note.length > 400) { console.log("NOTE TOO LONG", was, note.length); continue; }
    const hit = await find(was); if (!hit) { console.log("not found:", was); continue; }
    const tab = tabOf(was === "Funnel, eight at a time" ? "Funnel, A–Z" : was);
    if (now) {
      await D.edit(false); await D.goTab(tab);
      await L.more(page, hit[0], "change"); await page.waitForTimeout(1500);
      const f = page.locator("#ed-dt-title"); await f.fill(now); await f.press("Enter"); await page.waitForTimeout(1000);
    }
    await D.edit(false); await D.goTab(tab);
    await D.note(hit[0], note);
    const k = await kpiOf(page, key, hit[0]); console.log("put right:", k.title, "| note", (k.memo || "").length);
  }
  // the change on a year before: removed, made again with no filter of its own, its note
  const old = await find(YOY.was);
  const oldK = old && await kpiOf(page, key, old[0]); if (oldK && !(oldK.f || {}).month) { console.log("table already without its filter"); await views(page); return; }
  await D.edit(false); await D.goTab("Tables and pivots");
  if (old) { await L.more(page, old[0], "remove"); await page.waitForTimeout(1000); }
  await D.edit(true); await D.goTab("Tables and pivots");
  const id = await L.tile(page, key, YOY.tile);
  const k = await kpiOf(page, key, id), note = noteOf(YOY.tile, k, YOY.tile.set.map((x) => x[0]));
  await D.edit(false); await D.goTab("Tables and pivots"); await D.note(id, note);
  const said = await page.evaluate((id) => { let o = ""; const walk = (r) => { r.querySelectorAll('[data-wg="' + id + '"]').forEach((n) => { if (n.offsetParent && !o) o = n.innerText; }); r.querySelectorAll("*").forEach((e) => { if (e.shadowRoot) walk(e.shadowRoot); }); }; walk(document); return o; }, id);
  console.log("table remade:", said.replace(/\s+/g, " ").slice(0, 300));
  await views(page);
}
module.exports.truth = truth;
// the How to's screenshots, every tab (the first also dark and at phone width), the page opened again first
module.exports.shots = async function (page) {
  const key = await keyOf(page); await L.go(page, key); await L.engine(page, key);
  const HOW = path.join(L.SHOW, "how-to");
  fs.readdirSync(HOW).filter((f) => /\.png$/.test(f)).forEach((f) => fs.unlinkSync(path.join(HOW, f)));
  await require("./dash.js").shots(make(page, key), HOW, TABS.map((x) => x.name).concat(["The page"]));
};
