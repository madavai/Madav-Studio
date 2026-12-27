// "Brenvo 2026: the year, and what we ask for 2027", the premium executive deck (the owner, 19 and 20 December 2026; observation F1),
// made by hand as a user makes a presentation: every slide on the slide's editing screen with its insert bar (Text, Shape, Table,
// Chart, Blocks, Steps, Controller, Picture, Icon), the panel's cards, the chart window, the mouse and the keyboard. Each slide shows a
// different family of slide capabilities; every part is a thing of the app the owner can change on the editing screen.
//   node sample/brenvo/build/premium-deck.js [--only <n,n,...>]      a scratch deck of only those slides (to try them), with pictures
// From all-dashboards.js (part "premium"): main({ page }) makes the whole deck in that browser.
// The owner's choices (20 December 2026): "Light cover, real logo", "Restrained executive", "20 as planned".
const path = require("path");
const fs = require("fs");
const L = require("./lib.js");
const E = require("./editor.js");
const wait = L.wait;

// Brenvo's colours (the design theme Brenvo): the brand green, the accent blue, the deep green; words in a dark ink for contrast
const GREEN = "#33C74F", BLUE = "#3285F4", DEEP = "#155E2B", INK = "#14261C", GREY = "#55636B", MIST = "#EEF7F0", SKY = "#EAF2FE", LINE = "#D9E3DC", WHITE = "#FFFFFF";
const DECK = "Brenvo 2026: the year, and what we ask for 2027";
const OUT = path.join(L.SHOW, "premium-deck");
const BRAND = path.join(L.ROOT, "sample", "brenvo", "brand");
const Y26 = Array.from({ length: 12 }, (_, i) => "2026-" + String(i + 1).padStart(2, "0"));
// the Sales file's columns as its page keys them (sales-dashboard.js)
const UNITS = "m0", REV = "m1", GP = "m4", COUNTRY = "d1", CHANNEL = "d4", LINEC = "d7", PRODUCT = "d8";
const P = {};      // the pages, by name -> key
// every text is given its height (else a text of several lines is cut at its first line's height)
const TEXT = E.text; E.text = (x, y, w, h, words, o) => TEXT(x, y, w, h, words, Object.assign({ h: 1 }, o));
let SHOT = null;   // where pictures of the editing screen go (a scratch run)

const H = (o) => Object.assign({ fw: 600, font: "Poppins", c: DEEP }, o);
const BODY = (o) => Object.assign({ c: GREY }, o);
async function shot(name) { if (!SHOT) return; fs.mkdirSync(SHOT, { recursive: true }); await E.page.screenshot({ path: path.join(SHOT, name + ".png") }); }

// ---- what every slide has: a small label over the title (its section), the title, a hairline, the page number's place left to the theme
async function head(kicker, title) {
  await E.page.keyboard.type(title); await E.page.keyboard.press("Enter"); await wait(400); await E.none();
  await deepTitle();
  if (kicker) await E.text(0.5, 0.22, 6, 0.28, kicker.toUpperCase(), { pt: 9, fw: 600, c: "#1E7A34" });
}
async function close(name, notes, tr, dir) { await E.name(name); await E.notes(notes); await E.transition(tr || "fade", dir); }

// ---- a living block: the Blocks chip, its card, Place the block; its figures in the chart window as for a chart (lib.js steps); its
// place typed in Size and position
async function block(card, src, set, box, title) {
  await E.none();
  await E.click("#ed-tool-blk"); await wait(900);
  const c = E.page.locator('button.cz-c:has(> b:text-is("' + card + '"))').first();
  if (!(await c.count())) throw new Error("no block card " + card);
  await c.click(); await wait(400);
  await E.page.locator("button", { hasText: "Place the block" }).last().click(); await wait(1500);
  if (src) {
    await E.page.locator("#wg-f-from").selectOption({ value: P[src] }); await wait(1200);
    await L.steps(E.page, set || [], card);
    if (title != null) { await E.page.fill("#wg-f-title", title); await wait(200); }
    await E.page.locator("#wg-ok").click(); await wait(1800);
  }
  if (box) await E.box(box[0], box[1], box[2], box[3]);
}

// a title in the deep green (the theme's bright green reads pale on white): the title chosen, its colour in Typography
async function deepTitle() {
  const t = E.page.locator('#ed-over [data-role="title"], .ed-over .ed-o[data-ph="title"]').first();
  if (await t.count()) { await t.click(); await wait(300); await E.card("typo"); await E.colour("#ed-o-c", DEEP); await E.none(); return; }
  await E.clickAt(1.2, 0.6); await wait(300); await E.card("typo"); await E.colour("#ed-o-c", DEEP); await E.none();
}
// a text holding a live figure: its words typed, Insert a figure, the figure searched and chosen, then the rest of the words
async function liveText(x, y, w, h, before, search, pick, after, o) {
  o = o || {};
  await E.click("#ed-tool-text"); await E.click('#ed-menu [data-do="seed-text"]'); await wait(500);
  await E.page.keyboard.press("Control+A"); if (before) await E.page.keyboard.type(before); else await E.page.keyboard.press("Delete");
  await E.click("#ed-figin"); await wait(700);
  await E.page.fill("#ed-fig-q", search); await wait(600);
  const b = E.page.locator('#ed-menu button.mn-r', { hasText: pick }).first();
  if (!(await b.count())) { await E.page.keyboard.press("Escape"); throw new Error("no live figure " + pick); }
  await b.click(); await wait(600);
  if (after) await E.page.keyboard.type(after);
  await E.page.keyboard.press("Escape"); await wait(300);
  if (o.pt) { await E.card("typo"); await E.num("ed-o-pt", o.pt); }
  if (o.fw) { await E.card("typo"); await E.seg("ed-o-fw", o.fw); }
  if (o.font) { await E.card("typo"); await E.font("#ed-o-font", o.font); }
  if (o.c) { await E.card("typo"); await E.colour("#ed-o-c", o.c); }
  if (o.al) { await E.card("para"); await E.seg("ed-o-al", o.al); }
  await E.box(x, y, w, h);
}
// a live chart of a dashboard placed on the slide (E.chart), in the slide's colours
async function chart(src, title, x, y, w, h, newTitle) {
  await E.chart(P[src], title, x, y, w, h);
  if (newTitle) { await E.card("chart"); await E.field("#ed-ch-title", newTitle); }
}
async function fillShape(form, x, y, w, h, src, set, target) {
  await E.none(); await E.click("#ed-tool-shape"); await E.click('[data-do="shapes"]'); await wait(800);
  await E.page.locator('button.cz-c[data-sh="' + form.replace(/^sh-/, "") + '"]:visible').last().click(); await wait(300);
  await E.page.locator("button:visible", { hasText: /^\s*On\s*$/ }).last().click(); await wait(300);
  await E.page.locator("button", { hasText: "Place the shape" }).last().click(); await wait(900);
  await E.box(x, y, w, h);
  await E.card("shfig"); await E.click("#ed-o-kffrom"); await wait(1500);
  await E.page.locator("#wg-f-from").selectOption({ value: P[src] }); await wait(1200);
  await L.steps(E.page, set, "the fill");
  await E.page.fill("#wg-f-title", "Filled to"); await wait(200);
  await E.page.locator("#wg-ok").click(); await wait(1500);
  if (target != null) { await E.card("shfig"); await E.num("ed-o-kftg", target); }
  console.log("fill:", (await E.page.locator("#pn-bd-shfig").innerText().catch(() => "")).replace(/\s+/g, " ").slice(0, 300));
  console.log("fill ids:", await E.page.evaluate(() => [...document.querySelectorAll("#pn-bd-shfig [id], #pn-bd-shfig input")].map((x) => x.tagName + "#" + x.id + "=" + (x.value || "")).join(" ")));
}
// a step strip from the Steps gallery ("A strip of three steps"), its place typed, a step added in its card for each more name, the names
// typed; the things outside a step hidden; its numbers and colours
async function strip(x, y, w, names, o) {
  o = o || {};
  await E.none(); await E.click("#ed-tool-steps"); await wait(900);
  await E.page.locator("button.cz-c:visible", { hasText: "A strip of three steps" }).first().click(); await E.click("#ed-sg-make"); await wait(1200);
  await E.box(x, y, w, 0.36);
  for (let n = await E.page.locator("[id^=ed-stn-]").count(); n < names.length; n++) { await E.click("#pn-add-steps"); await wait(300); }
  for (let i = 0; i < names.length; i++) { const f = E.page.locator("#ed-stn-" + i); await f.fill(names[i]); await f.press("Enter"); await wait(150); }
  await E.card("out"); await E.seg("ed-sp-out", o.out || "hide").catch(() => {});
  if (o.num) { await E.card("steps"); await E.seg("ed-sp-num", o.num).catch(() => {}); }
  if (o.c) for (let i = 0; i < names.length; i++) { await E.click("#ed-stc-" + i); await E.card("stepc"); await E.colour("#ed-sp-c", o.c[i % o.c.length]); }
  return [x + 0.6, y + 0.18];
}
// a card: a rounded shape in a light ground with a thin line
async function card(x, y, w, h, fill, line) { await E.shape("roundRect", x, y, w, h, "", { fill: fill || WHITE, line: line || LINE }); }

// a picture brought in by the Picture chip (the Bring in window, "Drop a file here, or choose one"), placed and sized
async function picture(file, x, y, w, h) {
  await E.none();
  const chooser = E.page.waitForEvent("filechooser", { timeout: 6000 }).catch(() => null);
  await E.click("#ed-tool-pic");
  let fc = await chooser;
  if (!fc) { await E.page.locator("#bi-choose").waitFor({ state: "visible", timeout: 10000 }); [fc] = await Promise.all([E.page.waitForEvent("filechooser", { timeout: 20000 }), E.page.click("#bi-choose")]); }
  await fc.setFiles(file); await wait(2000);
  const go = E.page.locator(".pz-back .pz-go:visible").first(); if (await go.count()) { await go.click(); await wait(1500); }
  await E.box(x, y, w, h);
}
// a shape of the Shapes window chosen by its name (a ground, a band, a ready-made diagram), placed
async function shapeByName(name, x, y, w, h) {
  await E.none(); await E.click("#ed-tool-shape"); await E.click('[data-do="shapes"]'); await wait(800);
  await E.page.locator("button.cz-c:visible").filter({ hasText: name }).first().click(); await wait(300);
  await E.page.locator("button", { hasText: "Place the shape" }).last().click(); await wait(900);
  await E.box(x, y, w, h);
}
// the deck's own cover: a white ground, a deep green band on the left, the wordmark as a picture, the words in the deep green
async function cover() {
  await E.click("#ed-de-cover"); await wait(2500);
  // the cover's own words take the theme's white: they are left empty, and the words are texts of the cover in the deep green
  for (const f of ["#ed-w-title", "#ed-w-line2", "#ed-w-by"]) await E.field(f, "\u200B").catch(() => {});
  await E.none(); await E.card("endlook"); await E.colour("#ed-end-ground", WHITE).catch((e) => console.log("cover ground:", why(e)));
  // the theme's empty logo box taken off: the logo is the wordmark itself
  await E.clickAt(0.9, 0.6); await E.page.keyboard.press("Delete"); await wait(300); await E.none();
  try { await shapeByName("Side band", 0, 0, 0.35, 5.625); await E.card("look"); await E.colour("#ed-o-fill", DEEP); } catch (e) { console.log("side band:", why(e)); await E.page.keyboard.press("Escape"); }
  try { await picture(path.join(BRAND, "brenvo-wordmark.png"), 0.85, 0.6, 2.4, 0.6); } catch (e) { console.log("wordmark:", why(e)); await E.page.keyboard.press("Escape"); }
  await E.none();
  await E.text(0.85, 1.9, 8.2, 1.3, "2026: the year, and what we ask for 2027", H({ pt: 36, an: "b" }));
  await E.text(0.85, 3.3, 8.2, 0.45, "Executive review of the year, against 2025", { pt: 16, c: INK });
  await E.shape("rect", 0.88, 3.95, 0.9, 0.05, "", { fill: GREEN, line: GREEN });
  await E.text(0.85, 4.15, 8.2, 0.35, "Brenvo · Leadership team · 14 January 2027", { pt: 11, c: GREY });
  await E.none();
  await shot("cover");
}

const SLIDES = {
  // 2. The answer first: the year in five figures, each a live figure of its dashboard in a sentence
  2: async function () {
    await head("Summary", "2026: growth through a hard spring");
    const F = [["Revenue 2026", "Revenue", "Revenue 2026, million euros", " m", "euros, 18% above 2025 and past the plan of 150 m"],
      ["Bicycles sold", "Bicycles sold", "Bicycles sold in 2026", "", "7% more than in 2025; the flagship from March"],
      ["Gross profit", "Gross profit", "Gross profit in 2026", "", "34% of revenue, one point under 2025"],
      ["Defect rate", "Defects, Q4", "Defect rate, fourth quarter 2026", "%", "down from 5.7% in the second quarter"],
      ["Customer rating", "Rating", "Customer rating by month, 2026", "", "average in 2026; 3.9 in July, 4.4 again by September"]];
    for (let i = 0; i < 5; i++) {
      const x = 0.5 + i * 1.82;
      await card(x, 1.5, 1.66, 2.55, i ? WHITE : MIST, i ? LINE : MIST);
      await E.text(x + 0.15, 1.65, 1.4, 0.3, F[i][1].toUpperCase(), { pt: 8, fw: 600, c: GREY });
      try { await liveText(x + 0.12, 2.0, 1.45, 0.7, "", F[i][0], F[i][2], F[i][3], { pt: 22, fw: 600, font: "Poppins", c: DEEP }); }
      catch (e) { console.log("slide 2, live figure", F[i][0] + ":", why(e)); }
      await E.text(x + 0.15, 2.8, 1.4, 1.15, F[i][4], { pt: 11, c: GREY });
    }
    await E.text(0.5, 4.3, 9, 0.6, "Revenue passed the plan despite a supplier failure in the spring. We fixed the cause; 2027 needs four decisions from this room.", { pt: 14, c: INK });
    await shot("s02");
    await close("The year in five figures", "The answer first. Every figure here is live from its dashboard: filter the dashboard and the figure follows. Revenue beat the plan; the spring was the risk; the fixes held; we ask for four decisions at the end.", "fade");
  },
  // 3. Agenda: five cards, each a click to the slide its section opens with
  3: async function () {
    await head("", "What we will cover");
    const A = [["calendar", "01", "The year"], ["shopping-cart", "02", "Products and markets"], ["battery-low", "03", "The spring"], ["users", "04", "People and money"], ["flag", "05", "2027: our asks"]];
    for (let i = 0; i < 5; i++) {
      const x = 0.5 + i * 1.82;
      await card(x, 1.45, 1.66, 3.1, MIST, MIST);
      await E.icon(A[i][0], x + 0.2, 1.68, 0.4);
      await E.text(x + 1.0, 1.7, 0.5, 0.3, A[i][1], { pt: 11, fw: 600, al: "right", c: i === 4 ? BLUE : "#1E7A34" });
      await E.text(x + 0.12, 1.5, 1.42, 2.9, A[i][2], H({ pt: 15, an: "b", h: 1 }));
    }
    await shot("s03");
    await close("Agenda", "Five parts. A click on a card opens its part.", "fade");
  },
  // 4. The year as a road: a milestone a month, lighting up as the traveller passes
  4: async function () {
    await head("The year", "From the spring's low to September's record");
    await block("A road with milestones", "sales", [["m", REV], ["by", "month"], ["f.month", Y26], ["nf", "mil"]], [0.5, 1.25, 9, 3.4], "Revenue by month, May to December 2026");
    await shot("s04");
    await close("The year as a road", "Revenue month by month in 2026, as the road passes each month. May and June: the battery supplier. September: the best month of the year. December closes 13% above December 2025.", "push", "l");
  },
  // 5. Revenue against last year: the live Sales chart, played month by month, with two notes pinned to its points
  5: async function () {
    await head("The year", "Revenue grew in every quarter, the spring least");
    await chart("sales", "Revenue against the same month a year before", 0.5, 1.25, 6.4, 3.65, "Revenue by month, 2026 against 2025");
    await E.card("tplay"); await E.click("#ed-tp-on").catch((e) => console.log("play through time:", why(e)));
    await E.text(7.2, 1.4, 2.3, 0.7, "+17.7%", H({ pt: 34 }));
    await E.text(7.2, 2.2, 2.3, 1.2, "revenue in 2026 against 2025: 151.1 m euros. April to June barely moved; September made the year.", { pt: 11, c: GREY });
    await shot("s05");
    await close("Revenue", "Press play under the chart: 2026 grows month by month against 2025. The gap opens in March with the flagship, nearly closes in the spring, and widens from July.", "fade");
  },
  // 6. What changed, model by model: the live chart of the Sales dashboard
  6: async function () {
    await head("The year", "The flagship carried the growth");
    await chart("sales", "What changed from 2025 to 2026", 0.5, 1.25, 6.4, 3.65);
    await E.text(7.2, 1.4, 2.3, 0.4, "WHAT IT MEANS", { pt: 9, fw: 600, c: GREY });
    await E.text(7.2, 1.8, 2.3, 2.6, "A new model made 29.3 m in nine months. Touring and cargo gave some of their revenue to it: the range is now led by two bicycles, not three.", { pt: 13, c: INK });
    await shot("s06");
    await close("What changed", "Each bar is what a line added or lost from 2025 to 2026. The flagship is almost all of the growth.", "fade");
  },
  // 7. The podium: the top three products of 2026
  7: async function () {
    await head("Products and markets", "The flagship is already third");
    await block("A podium for the top three", "sales", [["m", REV], ["by", PRODUCT], ["f.month", Y26], ["nf", "mil"]], [0.5, 1.25, 5.6, 3.6], "Revenue 2026, the top three products");
    await E.text(6.5, 1.5, 3, 0.4, "IN ITS FIRST YEAR", { pt: 9, fw: 600, c: GREY });
    await E.text(6.5, 1.9, 3, 0.8, "29.3 m", H({ pt: 36 }));
    await E.text(6.5, 2.8, 3, 1.6, "from March to December, a fifth of the year's revenue. City and Touring still lead; the flagship will pass Touring in 2027 at this pace.", { pt: 12, c: GREY });
    await shot("s07");
    await close("Products", "The podium rises: third, second, first. The flagship took third place in its first nine months.", "fade");
  },
  // 8. Where we sell: a map whose countries swell with their revenue
  8: async function () {
    await head("Products and markets", "Two countries carry half of revenue");
    await chart("sales", "The ten largest countries, as a share of revenue", 0.5, 1.25, 6.2, 3.65);
    await E.text(7.0, 1.5, 2.5, 0.4, "NEW IN 2026", { pt: 9, fw: 600, c: GREY });
    await E.text(7.0, 1.9, 2.5, 1.4, "Poland and Portugal, our first sales outside the core markets.", { pt: 13, c: INK });
    await E.text(7.0, 3.1, 2.5, 1.2, "Every country grew between 9% and 17%.", { pt: 13, c: INK });
    await shot("s08");
    await close("Where we sell", "Each circle grows with its revenue. Germany and the Netherlands are half the business; Poland and Portugal are new this year.", "fade");
  },
  // 9. Channels: racing bars of revenue by channel, scrubbed by a slider
  9: async function () {
    await head("Products and markets", "Online grew fastest: +48%");
    await block("Racing bars", "sales", [["m", REV], ["by", CHANNEL], ["f.month", Y26], ["nf", "mil"]], [0.5, 1.2, 6.4, 2.75], "Revenue by channel, month by month in 2026");
    await E.card("motion");
    await E.click("#ed-mo-by"); await wait(300);
    { const r = E.page.locator("#ed-menu button, #ed-menu [role=menuitem]", { hasText: "A new slider" }).first(); if (await r.count()) await r.click(); else console.log("no A new slider:", (await E.page.locator("#ed-menu").innerText().catch(() => "")).slice(0, 200)); }
    await wait(800);
    await E.text(7.2, 1.4, 2.3, 0.4, "DRAG THE SLIDER", { pt: 9, fw: 600, c: GREY });
    await E.text(7.2, 1.8, 2.3, 2.6, "Dealers are still 57% of sales. Online passed 30% in the fourth quarter, and is our fastest road to the 2027 target.", { pt: 13, c: INK });
    await shot("s09");
    await close("Channels", "Drag the slider: the year month by month. Online overtakes showrooms in spring and keeps climbing.", "fade");
  },
  // 10. The second quarter: cause and effect, joined by connectors, built step by step
  10: async function () {
    await head("The spring", "One late supplier, May at 78% of plan");
    const B = [[0.95, 1.95, "One battery supplier, no second source"], [0.95, 3.05, "6.2% of cells rejected"], [0.95, 4.15, "Plant 2 short of staff"]];
    for (const b of B) { await E.shape("roundRect", b[0], b[1], 2.3, 0.62, b[2], { fill: MIST, line: MIST, words: DEEP }); await E.card("typo"); await E.num("ed-o-pt", 11); }
    await E.shape("roundRect", 4.0, 2.5, 2.2, 0.62, "Cells 9 to 20 days late", { fill: MIST, line: MIST, words: DEEP }); await E.card("typo"); await E.num("ed-o-pt", 11);
    await E.shape("roundRect", 7.0, 2.9, 2.5, 1.1, "May output: 78% of plan", { fill: DEEP, line: DEEP, words: WHITE });
    await E.card("typo"); await E.num("ed-o-pt", 14); await E.seg("ed-o-fw", 600);
    await E.icon("battery-low", 0.45, 2.06, 0.4, { animated: true });
    await E.line("arrow", 3.25, 2.26, 4.0, 2.81); await E.lineLook(GREY, 1.5);
    await E.line("arrow", 3.25, 3.36, 4.0, 2.81); await E.lineLook(GREY, 1.5);
    await E.line("arrow", 6.2, 2.81, 7.0, 3.45); await E.lineLook(BLUE, 2);
    await E.line("arrow", 3.25, 4.46, 7.0, 3.45); await E.lineLook(GREY, 1.5, "dash");
    await E.none();
    const at = await strip(0.5, 1.3, 9, ["Source", "Rejects", "Late", "Staff", "Output"], { num: "123", c: [DEEP, DEEP, DEEP, DEEP, BLUE] });
    const S8 = [[[2.1, 2.26], [0.65, 2.26]], [[2.1, 3.36], [3.4, 3.36]], [[5.1, 2.81]], [[2.1, 4.46], [4.0, 4.46]], [[8.0, 3.45], [6.6, 3.13]]];
    await E.stepsIn(at, 5, (j) => [].concat(...S8.slice(0, j + 1)));
    await shot("s10");
    await close("The second quarter", "Step through it as a chain: one source, rejected cells, late cells, too few hands at Plant 2, and May reached 78% of plan.", "cube");
  },
  // 11. What it cost: a table with formulas, its total worked out, and a chart drawn from it
  11: async function () {
    await head("The spring", "The spring cost 7.9 m");
    const rows = [["Million euros", "Amount"], ["Q2 revenue plan", "42.3"], ["Lost output, Q2", "-5.5"], ["Warranty claims, Q2 and Q3", "-2.4"], ["Above plan, Q3", "0.9"], ["Net", "=SUM(B2:B5)"]];
    await E.table(0.5, 1.4, 4.4, rows, {});
    await E.none();
    const tid = await E.page.evaluate(() => { const f = [...document.querySelectorAll("[data-cv]")].filter((x) => x.querySelector("table")); return f.length ? f[f.length - 1].getAttribute("data-cv") : ""; });
    try {
      await E.none(); await E.clickAt(1.0, 1.55); await wait(400);
      await E.click("#ed-hlchart"); await wait(1500);
      await E.box(5.3, 1.4, 4.2, 3.0);
      const f = E.page.locator('#pn-sec-chart button:has-text("Columns"), #pn-sec-lchart button:has-text("Columns")').first();
      if (await f.count()) { await f.click(); await wait(400); const w = E.page.locator("#ed-menu button, .ed-menu button, [role=menuitem]", { hasText: /Waterfall|Bridge/ }).first(); if (await w.count()) await w.click(); else { console.log("forms:", (await E.page.locator("#ed-menu").innerText().catch(() => "")).replace(/\s+/g, " ").slice(0, 300)); await E.page.keyboard.press("Escape"); } }
    } catch (e) { console.log("linked chart:", why(e)); }
    await E.none();
    await E.text(0.5, 4.3, 4.4, 0.6, "The net is a formula of the table: change a line and it follows, and so does the chart.", { pt: 10, c: GREY });
    await shot("s11");
    await close("What it cost", "Plan for the second quarter, what the late cells cost in output and in warranty claims, and what the third quarter won back above plan.", "fade");
  },
  // 12. How it was fixed: the slide moves from the spring's look to the autumn's (Looks)
  12: async function () {
    await head("The spring", "The fixes held: the rating is back");
    const R = [["One battery supplier", "A second supplier from July"], ["Defects at dealers: 5.7%", "Defects 1.7% in Q4"], ["Plant 2 short of staff", "85 hires at Plant 2"]];
    for (let i = 0; i < 3; i++) {
      const y = 1.5 + i * 1.0;
      await E.shape("roundRect", 0.5, y, 2.6, 0.75, R[i][0], { fill: "#F3F1EC", line: "#F3F1EC", words: GREY }); await E.card("typo"); await E.num("ed-o-pt", 12);
      await E.shape("roundRect", 3.5, y, 2.6, 0.75, R[i][1], { fill: DEEP, line: DEEP, words: WHITE }); await E.card("typo"); await E.num("ed-o-pt", 12);
    }
    await E.none();
    await chart("service", "Customer rating by month, 2026", 6.5, 1.5, 3.0, 2.75);
    await E.none();
    // the second look: the fixes slide over the causes
    await E.card("looks"); await E.click("#pn-add-looks"); await wait(600);
    for (let i = 0; i < 3; i++) { const y = 1.5 + i * 1.0; const a = await E.at(4.8, y + 0.37), b = await E.at(1.8, y + 0.37); await E.page.mouse.move(a[0], a[1]); await E.page.mouse.down(); await E.page.mouse.move(b[0], b[1], { steps: 10 }); await E.page.mouse.up(); await wait(400); }
    await E.none();
    await shot("s12");
    await close("How it was fixed", "First the spring's three causes, then the slide moves to their fixes. The rating fell to 3.9 in July and was back at 4.4 by September.", "fade");
  },
  // 13. People: a tree of the people by site and function that unfolds level by level
  13: async function () {
    await head("People and money", "Plant 2 grew; fewer people left");
    await block("A tree that unfolds", "people", [["m", "m0"], ["by", "d1"], ["f.month", ["2026-12"]]], [0.5, 1.25, 6.4, 3.65], "Headcount at the end of 2026, by site");
    await E.text(7.2, 1.4, 2.3, 0.4, "1,185 PEOPLE", { pt: 9, fw: 600, c: GREY });
    await E.text(7.2, 1.8, 2.3, 2.6, "108 more than a year before. Plant 2 hired 85 in July and August to recover output; fewer people left all year.", { pt: 13, c: INK });
    await shot("s13");
    await close("People", "The tree unfolds from the whole company to each site. Plant 2 is where the year's hiring went.", "fade");
  },
  // 14. Money: the live budget chart by quarter; a shape filled to the year's revenue against the plan
  14: async function () {
    await head("People and money", "The year closed above budget");
    await chart("finance", "Revenue against budget, by quarter", 0.5, 1.25, 6.2, 3.65);
    await E.text(7.0, 1.4, 2.5, 0.4, "REVENUE AGAINST THE PLAN", { pt: 9, fw: 600, c: GREY });
    try { await fillShape("sh-ellipse", 7.35, 1.85, 1.8, 1.8, "finance", [["m", "m1"], ["f.d2", ["Revenue"]], ["f.month", Y26]], 150000000); }
    catch (e) { console.log("fill to a figure:", why(e)); await E.page.keyboard.press("Escape"); }
    await E.text(7.0, 3.85, 2.5, 0.8, "Budget for the year: 150 m. Gross profit held at 34%.", { pt: 11, c: GREY });
    await shot("s14");
    await close("Money", "Quarters in order of time, actual against budget. The circle fills to the year's revenue against the plan of 150 million, live from Finance.", "fade");
  },
  // 15. What a point of price is worth: the what-if lever on revenue by line
  15: async function () {
    await head("People and money", "Every 5% on price is worth 7.5 m");
    await block("A what-if lever", "sales", [["m", REV], ["by", LINEC], ["f.month", Y26], ["nf", "mil"]], [0.5, 1.25, 6.4, 3.65], "Revenue 2026 by line, what if");
    await E.text(7.2, 1.4, 2.3, 0.4, "PULL THE LEVER", { pt: 9, fw: 600, c: GREY });
    await E.text(7.2, 1.8, 2.3, 2.6, "Every figure is worked out again; the real ones stay faint behind. It frames the price decision we ask for.", { pt: 13, c: INK });
    await shot("s15");
    await close("What if", "Drag the lever to plus or minus. At plus five per cent, 2026's revenue would have been about 7.5 million higher.", "fade");
  },
  // 16. Four decisions: cards with icons; a click on each shows its detail; each heading opens its dashboard
  16: async function () {
    await head("2027: our asks", "Four decisions we ask for today");
    const Q = [["battery-charging", "Contract the second supplier", "Two sources for every cell, from January.", "Suppliers"], ["laptop", "Fund online to 35%", "From 31% of sales: the fastest growing channel.", "Sales"], ["map-pin", "Open Poland and Portugal", "Dealers in both, on the 2026 pilots.", "Sales"], ["star", "Rating to 4.5", "Checks at source, service in two days.", "Service"]];
    for (let i = 0; i < 4; i++) {
      const x = 0.5 + i * 2.3;
      await card(x, 1.5, 2.1, 2.9, i ? WHITE : MIST, i ? LINE : MIST);
      await E.icon(Q[i][0], x + 0.22, 1.72, 0.42);
      await E.text(x + 0.2, 2.3, 1.75, 0.8, Q[i][1] + " →", H({ pt: 14 }));
      await E.leads(Q[i][3]).catch((e) => console.log("leads:", e.message.slice(0, 80)));
      await E.text(x + 0.2, 3.2, 1.75, 1.0, Q[i][2], { pt: 11, c: GREY });
    }
    await E.text(0.5, 4.55, 9, 0.4, "A click on a heading opens its dashboard.", { pt: 10, c: GREY });
    await shot("s16");
    await close("Decisions", "Four decisions, each tied to what 2026 taught us. We ask for an owner and a budget for each today.", "zoom");
  },
  // 17. The targets for 2027: three circles, each filled to 2026's figure against its 2027 target, live from the Targets page
  17: async function () {
    await head("2027: our asks", "Three targets for 2027");
    const T = [["Online share of sales, fourth quarter (%)", 35, "Online share of sales", "31% in Q4 2026; 35% in 2027"], ["Customer rating", 4.5, "Customer rating", "4.34 in 2026; 4.5 in 2027"], ["Battery deliveries on time (%)", 98, "Deliveries on time", "Battery cells: 82.4% in 2026; 98% in 2027"]];
    for (let i = 0; i < 3; i++) {
      const x = 0.7 + i * 3.05;
      await fillShape("sh-ellipse", x + 0.45, 1.55, 1.75, 1.75, "targets", [["m", "m0"], ["f.d0", [T[i][0]]]], T[i][1]);
      await E.text(x, 3.45, 2.65, 0.4, T[i][2], H({ pt: 14, al: "center" }));
      await E.text(x, 3.85, 2.65, 0.6, T[i][3], { pt: 11, c: GREY, al: "center" });
    }
    await shot("s17");
    await close("Targets", "Each circle fills to where we stood in 2026 against the target for 2027, live from the Targets page: change a target there and the circle follows.", "fade");
  },
  // 18. Thank you: the slide's own deep green ground, white words (high contrast)
  18: async function () {
    await head("", "Thank you");
    await E.none(); await E.card("slide"); await E.colour("#ed-sl-bg", DEEP);
    await deepTitleWhite();
    await E.text(0.5, 1.45, 9, 0.5, "Questions, and an owner for each decision", { pt: 18, c: WHITE });
    await E.text(0.5, 2.05, 9, 0.4, "Brenvo · Leadership team · 14 January 2027", { pt: 11, c: "#CFE8D5" });
    await shot("s18");
    await close("Thank you", "Thank the teams at Plant 2 and the service centre. Ask for an owner and a date for each of the four decisions.", "fade");
  },
  // A1. The appendix: a slide for a dashboard's tile (put here from the Sales dashboard by its menu, Put on a slide)
  19: async function () {
    await head("Appendix", "Revenue by line and product, live from Sales");
    await close("Appendix: products", "Put here from the Sales dashboard (its tile's menu, Put on a slide): the tile stays live and follows that page's figures.", "fade");
  },
  // A2. How the figures are made: a ready-made diagram
  20: async function () {
    await head("Appendix", "Where every figure in this deck comes from");
    await E.click("#ed-tool-shape"); await E.click('[data-do="shapes"]'); await wait(800);
    try {
      const fam = E.page.locator("button", { hasText: /^\s*Ready-made diagrams\s*$/ }).first(); if (await fam.count()) await fam.click(); await wait(500);
      await E.page.locator("button.cz-c:visible").filter({ hasText: "Process chain" }).first().click(); await wait(300);
      await E.page.locator("button", { hasText: "Place the shape" }).last().click(); await wait(900);
      await E.box(0.5, 1.6, 9, 1.4);
    } catch (e) { console.log("ready-made diagram:", why(e)); await E.page.keyboard.press("Escape"); }
    const W = [["Eight files", "Sales orders, marketing, production, supplier deliveries, service tickets, people, people by month, finance"], ["Twelve dashboards", "Each reads its file; nobody types a figure"], ["Live slides", "Every chart and figure here comes from a dashboard"], ["This deck", "Filter a dashboard and its slide follows"]];
    for (let i = 0; i < 4; i++) { await E.text(0.5 + i * 2.25, 3.2, 2.1, 0.35, W[i][0], H({ pt: 13 })); await E.text(0.5 + i * 2.25, 3.6, 2.1, 1.0, W[i][1], { pt: 10, c: GREY }); }
    await shot("s20");
    await close("Sources", "Eight files: sales orders, marketing, production, supplier deliveries, service tickets, people, people by month, finance. Each dashboard reads one; every chart in this deck is live from its dashboard.", "fade");
  },
};
async function deepTitleWhite() { await E.clickAt(1.2, 0.6); await wait(300); await E.card("typo"); await E.colour("#ed-o-c", WHITE); await E.none(); }

async function pages(page) {
  const l = await page.evaluate(() => PORTAL.shell.pages.list().map((p) => [p.title, p.id]));
  for (const [t, id] of l) P[{ Sales: "sales", Service: "service", Finance: "finance", Production: "production", Marketing: "marketing", Suppliers: "suppliers", People: "people", "Executive overview": "exec", "Targets for 2027": "targets", "People roster": "roster" }[t] || t] = "page-" + id;
}
async function newDeck(page) {
  await L.home(page);
  await page.locator("#docs-new").click(); await wait(400);
  await page.locator("#docs-new-deck").click(); await wait(1200);
  await page.click('#tp-win .tp-start[data-tp="blank:deck"]'); await page.click("#tp-make"); await wait(2500);
  { const b = page.locator("#portal-edit"); if (await b.isVisible().catch(() => false)) await b.click(); } await wait(2500);
}

const ORDER = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
// the sections, each opened at the slide its part starts with (by the slide's name)
const SECTIONS = [["The year in five figures", "Summary"], ["The year as a road", "The year"], ["Products", "Products and markets"], ["The second quarter", "The spring"], ["People", "People and money"], ["Decisions", "2027"], ["Appendix: products", "Appendix"]];
const AGENDA = ["The year as a road", "Products", "The second quarter", "People", "Decisions"];

async function main(o) {
  o = o || {};
  const opened = o.page ? null : await L.open({ width: 1920, height: 1080 });
  const page = o.page || opened.page, browser = opened && opened.browser, errors = opened ? opened.errors : (o.errors || []);
  E.page = page;
  if (o.page) await page.setViewportSize({ width: 1920, height: 1080 });
  if (!o.page) await L.restore(page, o.backup);
  await pages(page);
  await newDeck(page);
  const only = o.only || ORDER, whole = !o.only;
  let first = true;
  for (const n of only) {
    if (n === 1) { try { await cover(); } catch (e) { console.log("cover stopped:", why(e)); await shot("fail-1"); } await page.locator("#ed-strip button.ed-th[data-slide]").first().click(); await wait(1500); continue; }
    if (!first) await E.slide(""); first = false;
    try { await SLIDES[n](); } catch (e) { console.log("slide " + n + " stopped:", why(e)); L.CANNOT.push(["the premium deck, slide " + n, "the slide as designed", why(e)]); await shot("fail-" + n); await page.keyboard.press("Escape").catch(() => {}); }
  }
  if (!whole) { if (process.env.DECK_EVAL) console.log("EVAL:", await page.evaluate(process.env.DECK_EVAL).catch((e) => e.message)); console.log("errors:", errors.length ? errors : "none"); if (browser) await browser.close(); return {}; }

  // the sections: each slide where a part starts chosen in the strip, Add section under the strip, its name typed
  for (const [at, name] of SECTIONS) {
    try {
      const th = page.locator("#ed-strip li").filter({ has: page.locator(".ed-tn", { hasText: new RegExp("^\\s*" + at + "\\s*$") }) }).locator("button.ed-th").first();
      if (!(await th.count())) { console.log("no slide called", at); continue; }
      await th.click(); await wait(1200);
      await E.click("#ed-ds-sec"); await wait(400);
      await page.fill("#ed-sec-name", name); await page.press("#ed-sec-name", "Enter"); await wait(700);
    } catch (e) { console.log("section " + name + ":", why(e)); L.CANNOT.push(["the premium deck", "the section " + name, why(e)]); await page.keyboard.press("Escape").catch(() => {}); }
  }
  console.log("sections:", (await page.locator("#ed-strip .sec").allInnerTexts().catch(() => [])).map((x) => x.replace(/\s+/g, " ").trim()).join(" | "));
  // the agenda's cards: each a click to the slide its part starts with
  try {
    const th = page.locator("#ed-strip li").filter({ has: page.locator(".ed-tn", { hasText: /^\s*Agenda\s*$/ }) }).locator("button.ed-th").first();
    await th.click(); await wait(2000);
    for (let i = 0; i < 5; i++) { await E.none(); await E.clickAt(0.5 + i * 1.82 + 0.83, 4.3); try { await E.goSlide(AGENDA[i]); } catch (e) { console.log("agenda link " + i + ":", why(e)); } }
    await E.none();
  } catch (e) { console.log("the agenda's links:", why(e)); }
  // the cover, then the presentation's name at the head of the screen
  try { await cover(); } catch (e) { console.log("cover stopped:", why(e)); L.CANNOT.push(["the premium deck", "the cover", why(e)]); }
  try { await E.field("#ed-ctx-name", DECK); } catch (e) { console.log("name:", why(e)); }
  await E.click("#ed-done"); await wait(2500);
  const deck = await page.evaluate((t) => { const d = PORTAL.shell.decks.list().find((x) => x.title === t) || PORTAL.shell.decks.list().slice(-1)[0]; return d ? d.id : ""; }, DECK);
  console.log("deck:", deck, await page.evaluate((id) => PORTAL.shell.decks.get(id).title, deck));
  await L.go(page, "deck-" + deck);
  // the closing page taken off on the page of slides: "Thank you" is a slide of the deck, the appendix after it
  const ct = page.locator('.so-tile[data-key^="closing-"]').first();
  if (await ct.count()) { await ct.click({ modifiers: ["Control"] }); await wait(400); await page.keyboard.press("Delete"); await wait(1000); }
  console.log("closing page taken off:", (await page.locator('.so-tile[data-key^="closing-"]').count()) === 0);
  await putOnSlide(page);
  await L.go(page, "deck-" + deck);
  console.log("slides:", await page.evaluate((id) => PORTAL.shell.decks.get(id).slides.length, deck));
  if (o.files) await files(page, deck);
  console.log("errors:", errors.length ? errors : "none");
  if (browser) await browser.close();
  return { deck };
}

// the deck's pictures as the show draws them, the presenter window, its presentation files and the PDF report (sample/brenvo/showcase/premium-deck/)
async function files(page, deck) {
  fs.mkdirSync(OUT, { recursive: true });
  await L.go(page, "deck-" + deck); await wait(1500);
  await page.click("#portal-present"); await wait(3500);
  const sig = () => page.evaluate(() => { const l = document.querySelector(".pz-label"); return (l ? l.textContent + "|" + l.title : "") + "|" + location.hash; });
  for (let k = 1; k <= 20; k++) {
    await page.mouse.move(1900, 1070); await wait(5000);
    const nm = k <= 18 ? String(k).padStart(2, "0") : "A" + (k - 18);
    await page.screenshot({ path: path.join(OUT, nm + ".png") });
    if (k === 20) break;
    const was = await sig(); let guard = 0;
    while ((await sig()) === was && guard++ < 12) { await page.keyboard.press("ArrowRight"); await wait(900); }
  }
  await page.keyboard.press("n").catch(() => {}); await wait(800);
  const pw = await Promise.all([page.context().waitForEvent("page", { timeout: 20000 }), page.click("#pz-presenter")]).then((r) => r[0]).catch(() => null);
  if (pw) { await pw.waitForLoadState().catch(() => {}); await wait(1500); await pw.screenshot({ path: path.join(OUT, "presenter.png") }).catch(() => {}); if (!pw.isClosed()) await pw.close(); }
  await page.keyboard.press("Escape"); await wait(1500);
  await L.go(page, "deck-" + deck); await wait(1500);
  const down = async (to, steps) => {
    await page.click("#portal-save"); await wait(900);
    await page.click("#dl-as-deck"); await wait(300);
    if (steps) await page.click("#dl-steps-each").catch(() => console.log("no slide-per-step choice"));
    const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 300000 }), page.click("#dl-go")]);
    await dl.saveAs(to); console.log("presentation file:", path.basename(to), (fs.statSync(to).size / 1048576).toFixed(2) + " MB");
    await wait(1500); { const c = page.locator(".pz-back button", { hasText: /^Close$/ }).first(); if (await c.isVisible().catch(() => false)) await c.click(); } await wait(600);
  };
  try { await down(path.join(OUT, "brenvo-2026-executive-review.pptx"), false); await down(path.join(OUT, "brenvo-2026-executive-review-a-slide-per-step.pptx"), true); } catch (e) { console.log("presentation file:", why(e)); }
  try {
    await page.click("#portal-save"); await wait(900); await page.click("#dl-as-pdf"); await wait(300); await page.click("#dl-go");
    const rep = await page.waitForFunction(() => { const f = [...document.querySelectorAll("iframe")].find((x) => x.srcdoc && x.style.opacity === "0"); return f ? f.srcdoc : null; }, null, { timeout: 300000 });
    const pr = await page.context().newPage(); await pr.setContent(await rep.jsonValue(), { waitUntil: "load" }); await wait(2500);
    const pdf = path.join(OUT, "brenvo-2026-executive-review.pdf"); await pr.pdf({ path: pdf, landscape: true, printBackground: true, format: "A4" }); await pr.close();
    console.log("PDF report:", (fs.statSync(pdf).size / 1048576).toFixed(2) + " MB");
    { const c = page.locator(".pz-back button", { hasText: /^Close$/ }).first(); if (await c.isVisible().catch(() => false)) await c.click(); } await wait(600);
  } catch (e) { console.log("PDF:", why(e)); }
}
// what stopped a click: the first line and the locator it waited for
function why(e) { const m = String(e.message || e), l = m.split("\n"); return (l[0] + " " + (l.find((x) => /waiting for/.test(x)) || "")).slice(0, 300); }
// Put on a slide: the Sales tile "Revenue by product line and product" onto the appendix slide, from the tile's menu (the menu names each
// slide by its title; the appendix slide's starts "Revenue by line and product")
async function putOnSlide(page) {
  await L.go(page, P.sales); await L.engine(page, P.sales);
  let put = "no tile";
  for (const tab of ["The year", "Products", "Countries and channels", "Dealers and customers"]) {
    await page.locator('[role="tab"]', { hasText: tab }).first().click().catch(() => {}); await wait(1500);
    const t = page.locator("[data-wg]:visible", { hasText: "Revenue by product line and product" }).first();
    if (!(await t.count())) continue;
    await t.scrollIntoViewIfNeeded().catch(() => {});
    await t.locator(".wg-more").first().click(); await wait(400);
    const b = page.getByText("Put on a slide", { exact: true }).first();
    if (!(await b.count())) { put = "no Put on a slide"; await page.keyboard.press("Escape"); break; }
    await b.click(); await wait(700);
    const row = page.getByText(/^\s*Revenue by line and product/).last();
    if (await row.count()) { await row.click(); put = "put"; } else put = "no row for the appendix slide";
    break;
  }
  console.log("put on a slide:", put); await wait(2500);
}

// part premium2: the deck put right where its pictures showed it (the rating chart over the fix cards on "How it was fixed"; the tile
// on the appendix slide, its size), then the pictures and files again. o.put: the tile is put on the appendix slide first (when the
// part premium could not)
async function fix(o) {
  const page = o.page; E.page = page;
  await page.setViewportSize({ width: 1920, height: 1080 });
  await pages(page);
  const deck = await page.evaluate((t) => { const d = PORTAL.shell.decks.list().find((x) => x.title === t); return d ? d.id : ""; }, DECK);
  if (o.put) await putOnSlide(page);
  await L.go(page, "deck-" + deck); await wait(1500);
  await L.edit(page, true); await wait(2000);
  const go = async (name) => { const th = page.locator("#ed-strip li").filter({ has: page.locator(".ed-tn", { hasText: new RegExp("^\\s*" + name + "\\s*$") }) }).locator("button.ed-th").first(); await th.click(); await wait(2500); };
  try { await go("How it was fixed"); await E.none(); await E.clickAt(8.0, 1.75); await wait(400); await E.box(6.6, 1.5, 2.9, 2.75); await E.none(); } catch (e) { console.log("the rating chart:", why(e)); }
  try { await go("Appendix: products"); await E.none(); await E.clickAt(5, 3); await wait(400); if (await page.locator("#ed-wh-w").count()) await E.box(0.5, 1.25, 9, 3.65); await E.none(); } catch (e) { console.log("the appendix tile:", why(e)); }
  await shot("fix");
  await E.click("#ed-done"); await wait(2000);
  await files(page, deck);
}
module.exports = { main, SLIDES, fix };
if (require.main === module) {
  const a = process.argv.slice(2), i = a.indexOf("--only");
  SHOT = process.env.DECK_SHOTS || null;
  main({ only: i >= 0 ? a[i + 1].split(",").map(Number) : null, backup: process.env.DECK_BACKUP, files: a.includes("--files") }).catch((e) => { console.error(e); process.exit(1); });
}
