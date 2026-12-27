// "Annual performance review 2026" of Brenvo, made by hand as a user makes a presentation:
//   node sample/brenvo/build/annual-review.js [--shots] [--keep] [--only <slide> | --from <slide> --upto <slide>]
// The built page is opened (lib.js); the Sales page is shaped (sales-dashboard.js) and the Service and Finance files are brought in as a
// user brings them, each with the tile a slide shows added as the Add window adds it; a design theme "Brenvo" is made in Settings >
// Design themes; a presentation is made with New presentation, and every slide is written on the slide's editing screen with its chips,
// the panel's rows, the chart chooser, the spreadsheet window, the mouse and the keyboard. Only three slides hold a live chart (5, 10,
// 12); the others tell the year with shapes, connectors, steps, a table brought in from a spreadsheet, triggers and links. Nothing here
// writes the browser's storage or a canvas, and nothing puts markup or styles into the page.
// --shots: each slide as the show draws it (01..14, A1, A2), the editor, the show mid-build on slides 3 and 8 and the presenter window,
// in sample/brenvo/showcase/annual-review/; --keep: Settings > Back up, the presentation file (also a slide per step) and the PDF.
const path = require("path");
const fs = require("fs");
const L = require("./lib.js");
const E = require("./editor.js");
const SALES = require("./sales-dashboard.js");

let ARG = process.argv.slice(2); const has = (k) => ARG.includes(k), num = (k, d) => (has(k) ? +ARG[ARG.indexOf(k) + 1] : d);
const ONLY = num("--only", 0), FROM = ONLY || num("--from", 2), UPTO = ONLY || num("--upto", 14), WHOLE = FROM === 2 && UPTO === 14;
const OUT = path.join(L.SHOW, "annual-review"), TMP = process.env.SHOTS_TMP || OUT;
const wait = L.wait;
const Y26 = Array.from({ length: 12 }, (_, i) => "2026-" + String(i + 1).padStart(2, "0"));
const { BRAND, ACCENT, GREY, TINT } = E.COL, DEEP = "#0A3440", WHITE = "#FFFFFF", SAND = "#F4EFE6";
const DECK = "Annual performance review 2026";
let DBG_N = 0; const dbg = async (w) => { if (!process.env.DBG) return; fs.mkdirSync(process.env.DBG, { recursive: true }); await E.page.screenshot({ path: path.join(process.env.DBG, String(++DBG_N).padStart(2, "0") + "-" + w + ".png") }); };

// ---- what every slide has: its title typed, the link back to the agenda in the top right corner, its name, notes and transition
async function title(words) { await E.page.keyboard.type(words); await E.page.keyboard.press("Enter"); await wait(400); await E.none(); }
async function back(dark) {
  // a text in a rounded box (a click on a text acts where the slide is read or presented; on a shape it does not: see the report)
  await E.text(8.62, 0.16, 0.88, 0.26, "Agenda", { pt: 8, al: "center", an: "m", h: 1, c: dark ? WHITE : BRAND, box: dark ? { line: WHITE, rk: 40 } : { fill: TINT, rk: 40 } });
  await E.goSlide("Agenda"); await E.none();
}
async function close(name, notes, tr, dir) { await E.name(name); await E.notes(notes); await E.transition(tr || "fade", dir); }
// a text in the theme's heading face
const H = (o) => Object.assign({ fw: 600, font: "Poppins", c: BRAND }, o);

// ---- the slides
const SLIDES = {
  // 2. Agenda: five cards, each a link to the slide its part opens with
  2: async function () {
    await title("Agenda");
    // the screen a step larger while the cards are laid out, then fitted again
    await E.zoom(1); await E.fit();
    const A = [["calendar", "01", "The year"], ["shopping-cart", "02", "What sold, where"], ["battery-low", "03", "The spring"], ["users", "04", "People and money"], ["flag", "05", "2027"]];
    for (let i = 0; i < 5; i++) {
      const x = 0.5 + i * 1.83;
      await E.shape("roundRect", x, 1.45, 1.68, 3.2, "", { fill: i === 2 ? ACCENT : TINT, line: i === 2 ? ACCENT : TINT });
      await E.icon(A[i][0], x + 0.22, 1.7, 0.42);
      await E.text(x + 1.0, 1.72, 0.5, 0.3, A[i][1], { pt: 11, fw: 600, al: "right", c: i === 2 ? WHITE : ACCENT });
      // the card's words in a text as large as the card, at its foot: the link a click follows
      await E.text(x + 0.1, 1.5, 1.48, 3.0, A[i][2], H({ pt: 15, an: "b", h: 1, c: i === 2 ? WHITE : BRAND }));
    }
    await close("Agenda", "Five parts, in the order of the year. A click on a card goes to its part; every slide has a small link back here.", "rise");
  },
  // 3. 2026 in five figures: five cards with a shadow, revealed one by one by a strip of lettered steps in the accent colour
  3: async function () {
    await title("2026 in five figures"); await back();
    const F = [["151.1 m", "revenue in euros, 18% above 2025"], ["39,302", "bicycles sold, 7% more than 2025"], ["34%", "gross profit as a share of revenue"], ["1.7%", "defects in Q4, down from 5.7%"], ["12%", "attrition, down from 16%"]];
    for (let i = 0; i < 5; i++) {
      const x = 0.5 + i * 1.83;
      await E.shape("roundRect", x, 2.0, 1.68, 2.1, "", { fill: WHITE, line: TINT });
      await E.fx("drop");
      await E.text(x + 0.15, 2.3, 1.4, 0.6, F[i][0], H({ pt: 26, c: i === 3 ? ACCENT : BRAND }));
      await E.text(x + 0.15, 3.0, 1.4, 0.9, F[i][1], { pt: 11, c: GREY });
      await E.choose([[x + 0.84, 3.98], [x + 0.6, 2.55], [x + 0.6, 3.2]]); await E.group(); await E.none();
    }
    // the five cards chosen together: their tops aligned and spread evenly across (Arrange)
    await E.choose([0, 1, 2, 3, 4].map((i) => [0.5 + i * 1.83 + 0.84, 3.98])); await E.card("arrange"); await E.act("ed-ar-align", "atop"); await E.act("ed-ar-dist", "dh"); await E.none();
    await E.text(0.5, 4.45, 9, 0.4, "Revenue passed the plan of 150 m, despite a hard spring.", { pt: 14, c: BRAND });
    const at = await E.strip(0.5, 1.35, 9, ["Revenue", "Bicycles", "Margin", "Quality", "People"], { num: "abc", c: [ACCENT] });
    await E.stepsIn(at, 5, (j) => Array.from({ length: j + 1 }, (_, i) => [0.5 + i * 1.83 + 0.84, 3.98]));
    await close("2026 in five figures", "Five figures, one at a time. Revenue passed the plan of 150 million; margin held at 34%; quality is back under 2% after the spring; fewer people left.", "push", "l");
  },
  // 4. The year on a line: four quarter points joined by curved connectors; a click on a point shows its story
  4: async function () {
    await title("A strong start, a hard spring, a full recovery"); await back();
    const P = [[1.05, 2.35, "Q1", "+12%"], [3.45, 3.05, "Q2", "+3%"], [5.85, 2.1, "Q3", "+24%"], [8.25, 1.55, "Q4", "+30%"]], D = 0.62;
    for (let i = 0; i < 4; i++) {
      await E.shape("ellipse", P[i][0], P[i][1], D, D, "", { fill: i === 1 ? ACCENT : BRAND, line: WHITE });
      await E.fx("drop");
      await E.text(P[i][0], P[i][1], D, D, P[i][2], { pt: 12, fw: 600, al: "center", an: "m", h: 1, c: WHITE });
      await E.text(P[i][0] - 0.24, P[i][1] + D + 0.06, 1.1, 0.35, P[i][3], H({ pt: 14, al: "center", c: i === 1 ? ACCENT : BRAND }));
    }
    for (let i = 0; i < 3; i++) await E.line("curve", P[i][0] + D, P[i][1] + D / 2, P[i + 1][0], P[i + 1][1] + D / 2);
    await E.none();
    const S = ["The flagship reached dealers in March; test rides tripled.", "A battery supplier ran late: May output fell to 78% of plan.", "A second supplier and 85 hires at Plant 2. September was the best month.", "The flagship made a third of bicycle revenue; online passed 30%."];
    for (let i = 0; i < 4; i++) await E.text(0.5 + i * 2.3, 4.3, 2.1, 0.7, S[i], { pt: 11, c: GREY });
    await E.text(0.5, 1.3, 4, 0.3, "Click a quarter for its story", { pt: 10, c: GREY });
    for (let i = 0; i < 4; i++) await E.shows(P[i][0] + D / 2, P[i][1] + D / 2, [[0.5 + i * 2.3 + 0.5, 4.42]]);
    await close("The year on a line", "Growth by quarter against 2025. Click each quarter in turn: Q2 is the story of the year, and everything after it is the recovery.");
  },
  // 5. Revenue against last year: the live Sales chart in the slide's own colours, two callouts joined to the dip and the peak
  5: async function (P) {
    await title("Revenue grew in every quarter, the spring least"); await back();
    await E.chart(P.sales, "Revenue against the same month a year before", 0.5, 1.3, 6.6, 3.75);
    await E.card("chart"); await E.field("#ed-ch-title", "Revenue by month, 2026 against 2025");
    await E.card("ch-look"); await E.colour("#ed-ch-c1", BRAND);
    // an open ellipse round the second quarter's dip (May and June), a circle round September
    await E.shape("ellipse", 2.62, 4.3, 1.2, 0.5, "", { line: ACCENT }); await E.card("look"); await E.seg("ed-o-fk", "none"); await E.card("border"); await E.num("ed-o-lw", 2);
    await E.shape("ellipse", 4.82, 2.02, 0.5, 0.5, "", { line: BRAND }); await E.card("look"); await E.seg("ed-o-fk", "none"); await E.card("border"); await E.num("ed-o-lw", 2);
    await E.shape("roundRect", 2.75, 2.85, 1.7, 0.7, "Q2: +3% only, a late battery supplier", { fill: ACCENT, line: ACCENT, words: WHITE });
    await E.card("typo"); await E.num("ed-o-pt", 10);
    await E.shape("roundRect", 7.4, 1.6, 2.1, 0.7, "September: +37%, the best month", { fill: BRAND, line: BRAND, words: WHITE });
    await E.card("typo"); await E.num("ed-o-pt", 10);
    await E.line("elbow", 3.6, 3.55, 3.22, 4.3); await E.lineLook(ACCENT, 1.5);
    await E.line("elbow", 7.4, 1.95, 5.32, 2.27); await E.lineLook(BRAND, 1.5);
    await E.none();
    await E.text(7.4, 2.9, 2.1, 0.7, "+17.7%", H({ pt: 32 }));
    await E.text(7.4, 3.65, 2.1, 0.8, "revenue in 2026 against 2025: 151.1 m euros", { pt: 11, c: GREY });
    await close("Revenue", "Each pair is a month of 2026 against the same month of 2025. April to June barely moved; September made the year.");
  },
  // 6. What sold: a table brought in from a spreadsheet, sorted, filtered, formatted, with a formula column filled down; a chart from it
  6: async function () {
    await title("The flagship added 29.3 m in its first year"); await back();
    await dbg("s6-1");
    await E.none(); await E.card("slide");
    await dbg("s6-2");
    const [fc] = await Promise.all([E.page.waitForEvent("filechooser"), E.page.locator("#ed-sl-sheet-upload").click()]);
    await fc.setFiles(path.join(__dirname, "products-2025-2026.xlsx")); await wait(1500);
    await dbg("s6-4");
    await E.click("#ed-sheet-go"); await wait(1200);
    await dbg("s6-5");
    const id = await E.chosenId();
    await E.box(0.5, 1.3, 5.3, null);
    await dbg("s6-7");
    // every cell (the table's corner), its words smaller; the header row and banded rows
    await E.page.locator('[data-tt="mv"]').first().click(); await wait(300);
    await dbg("s6-9");
    await E.card("typo"); await E.num("ed-tb-pt", 10);
    await dbg("s6-10");
    await E.card("tstyle"); await E.click("#ed-tb-head"); await E.click("#ed-tb-band");
    await dbg("s6-11");
    // a column to the right of 2026, its heading and a formula in its first cell, filled down with the fill handle
    await E.cellClick(id, 0, 3); await E.card("cells"); await E.act("ed-tb-ins", "right"); await E.box(0.5, 1.3, 5.4, null);
    await dbg("s6-13");
    await E.cellClick(id, 0, 4); await E.bar("Change");
    await dbg("s6-14");
    await E.cellClick(id, 1, 4); await E.bar("=IFERROR(D2/C2-1,\"new\")");
    await dbg("s6-15");
    await E.cellClick(id, 1, 0); await E.cellClick(id, 1, 4); await E.fillTo(id, 10, 4);
    await dbg("s6-16");
    // formats: the figures with their thousands apart, the change as a percent, red below zero, arrows by value
    const down = async (n) => { for (let k = 0; k < n; k++) { await E.page.keyboard.press("Shift+ArrowDown"); await wait(80); } };
    await E.cellClick(id, 1, 2); await E.page.keyboard.press("Shift+ArrowRight"); await down(9); await E.card("tfig"); await E.seg("ed-tb-nf", "num");
    await dbg("s6-18");
    await E.cellClick(id, 1, 4); await down(9); await E.card("tfig"); await E.seg("ed-tb-nf", "pct"); await E.num("ed-tb-nd", 0); await E.seg("ed-tb-ng", "r");
    await dbg("s6-19");
    await E.seg("ed-tb-cv", "icons");
    await dbg("s6-20");
    // sorted by 2026, the largest first; a filter row, the accessories ticked off
    await E.cellClick(id, 1, 3); await E.card("tfig"); await E.act("ed-tb-sort", "down"); await wait(400);
    await dbg("s6-22");
    await E.card("tfilt"); await E.click("#ed-tb-fron"); await wait(400);
    await dbg("s6-23");
    await E.click("#ed-tfb-1"); await wait(300);
    await dbg("s6-24");
    await E.page.locator('#cv-tfm [data-v="Accessory"]').click(); await E.page.locator('#cv-tfm [data-do="apply"]').click(); await wait(500);
    await dbg("s6-25");
    // a chart drawn from the table beside it
    await E.cellClick(id, 2, 0); await E.card("tfig"); await E.click("#ed-tb-lchart"); await wait(900); await E.box(6.1, 1.3, 3.4, 3.6);
    await dbg("s6-27");
    await E.none();
    await E.text(0.5, 3.15, 5.4, 0.3, "Thousand euros; bicycles only, by the filter on Line.", { pt: 9, c: GREY });
    await E.text(0.5, 3.6, 5.4, 0.8, "New in 2026, the flagship made 29.3 m; touring and cargo gave some of it back.", { pt: 14, c: BRAND });
    await close("What sold", "Brought in from the sales workbook and sorted by 2026. The flagship made 29.3 million in its first year; cargo and touring gave some of it back.");
  },
  // 7. Where we sell: a two by two matrix of shapes, country bubbles sized by revenue (transparent, multiplied where they meet), channels
  7: async function () {
    await title("Every market grew; online grew fastest, +48%"); await back();
    // share on the across axis in two scales (up to 10%, then to 32%), growth up the side; the quarters split at 10% and 14%
    const X0 = 0.7, XS = 3.0, X1 = 6.1, Y0 = 1.5, Y1 = 4.8, r2 = (v) => Math.round(v * 100) / 100;
    const sx = (v) => (v <= 10 ? X0 + (v / 10) * (XS - X0) : XS + ((v - 10) / 22) * (X1 - XS)), sy = (g) => Y1 - ((g - 8) / 10) * (Y1 - Y0), YS = r2(sy(14));
    const Q = [[X0, Y0, XS - X0, YS - Y0, "Small, fast", TINT], [XS, Y0, X1 - XS, YS - Y0, "Large, fast", "#D3E3E6"], [X0, YS, XS - X0, Y1 - YS, "Small, slower", SAND], [XS, YS, X1 - XS, Y1 - YS, "Large, slower", TINT]];
    for (const q of Q) await E.shape("rect", r2(q[0]), r2(q[1]), r2(q[2]), r2(q[3]), "", { fill: q[5], line: WHITE });
    for (let k = 0; k < 4; k++) await E.text(r2(Q[k][0] + 0.08), k < 2 ? r2(YS - 0.3) : r2(YS + 0.06), 1.0, 0.25, Q[k][4].toUpperCase(), { pt: 8, fw: 600, c: GREY });
    await E.text(X0, Y1 + 0.04, X1 - X0, 0.25, "Share of revenue, 2026 → · each circle's size: its revenue", { pt: 9, c: GREY, al: "right" });
    await E.text(X0 - 0.2, Y0 - 0.28, 3, 0.25, "↑ Growth against 2025", { pt: 9, c: GREY });
    const C = [["DE", 43.7, 28.9, 15], ["NL", 30.7, 20.3, 15], ["FR", 13.3, 8.8, 17], ["BE", 10.4, 6.9, 16], ["UK", 8.8, 5.8, 13], ["AT", 6.7, 4.4, 9]];
    for (const c of C) {
      const d = r2(0.28 + Math.sqrt(c[1]) * 0.11);
      await E.shape("ellipse", r2(sx(c[2]) - d / 2), r2(sy(c[3]) - d / 2), d, d, c[0], { fill: c[0] === "AT" ? ACCENT : BRAND, line: WHITE, words: WHITE });
      await E.card("typo"); await E.num("ed-o-pt", d > 0.7 ? 11 : 9); await E.seg("ed-o-fw", 600);
      await E.opacity(80); await E.blend("multiply");
    }
    // the two new countries: open circles, and their words
    for (const [w, x] of [["PL", 0.82], ["PT", 1.24]]) { await E.shape("ellipse", x, 1.6, 0.38, 0.38, w, { line: ACCENT, words: ACCENT }); await E.card("look"); await E.seg("ed-o-fk", "none"); await E.card("typo"); await E.num("ed-o-pt", 7); await E.card("text"); for (const k of [0, 1]) { const f = E.page.locator("#ed-o-inslr input").nth(k); if (await f.count()) { await f.click({ clickCount: 3 }); await f.fill("0"); await f.press("Enter"); await wait(150); } } }
    await E.text(0.8, 1.95, 1.2, 0.25, "New in 2026", { pt: 8, c: ACCENT });
    const CH = [["handshake", "Dealers", "57% · +9%"], ["laptop", "Online", "27% · +48%"], ["store", "Showrooms", "8% · +9%"], ["truck", "Fleet", "7% · +8%"]];
    for (let i = 0; i < 4; i++) {
      const y = 1.5 + i * 0.85;
      await E.icon(CH[i][0], 6.6, y + 0.05, 0.42);
      await E.text(7.2, y, 2.3, 0.3, CH[i][1], H({ pt: 13, c: i === 1 ? ACCENT : BRAND }));
      await E.text(7.2, y + 0.32, 2.3, 0.3, CH[i][2], { pt: 11, c: GREY });
    }
    await close("Where we sell", "Every country grew between 9% and 17%: Germany and the Netherlands carry half of the business. Online grew fastest, almost half again.");
  },
  // 8. The second quarter: a cause and effect diagram, joined by straight, elbow and curved connectors; numbered steps played as a flow
  8: async function () {
    await title("One late supplier cut May output to 78% of plan"); await back();
    const B = [[0.95, 1.95, "One battery supplier, no second source"], [0.95, 3.05, "6.2% of cells rejected"], [0.95, 4.15, "Plant 2 short of staff"]];
    for (const b of B) { await E.shape("roundRect", b[0], b[1], 2.3, 0.62, b[2], { fill: TINT, line: TINT, words: BRAND }); await E.card("typo"); await E.num("ed-o-pt", 11); }
    await E.shape("roundRect", 4.0, 2.5, 2.2, 0.62, "Cells 9 to 20 days late", { fill: TINT, line: TINT, words: BRAND }); await E.card("typo"); await E.num("ed-o-pt", 11);
    await E.shape("homePlate", 7.0, 2.9, 2.5, 1.1, "May output: 78% of plan", { fill: ACCENT, line: ACCENT, words: WHITE });
    await E.card("typo"); await E.num("ed-o-pt", 14); await E.seg("ed-o-fw", 600);
    // its point made deeper with its yellow handle
    const ab = await E.page.locator(".ed-o.on .ed-adj").first().boundingBox().catch(() => null), ah = ab ? [ab.x + ab.width / 2, ab.y + ab.height / 2] : null; console.log("adjust handle:", !!ah);
    if (ah) { await E.page.mouse.move(ah[0], ah[1]); await E.page.mouse.down(); await E.page.mouse.move(ah[0] - 40, ah[1], { steps: 8 }); await E.page.mouse.up(); await wait(400); }
    await E.icon("battery-low", 0.45, 2.06, 0.4, { animated: true });
    // the connectors: straight, elbow, curved, each end on a thing's dot
    await E.line("arrow", 3.25, 2.26, 4.0, 2.81); await E.lineLook(BRAND, 1.5);
    await E.line("elbow", 3.25, 3.36, 4.0, 2.81); await E.lineLook(BRAND, 1.5);
    await E.line("curve", 6.2, 2.81, 7.0, 3.45); await E.lineLook(ACCENT, 2);
    await E.line("elbow", 3.25, 4.46, 7.0, 3.45); await E.lineLook(BRAND, 1.5, "dash");
    await E.none();
    // a hand-drawn mark under the cause that mattered most
    await E.click("#ed-tool-shape"); await E.click('[data-do="shapes"]'); await E.click('[data-do="sh-scribble"]');
    { const pts = []; for (let k = 0; k <= 22; k++) pts.push(await E.at(1.05 + k * 0.095, 2.67 + Math.sin(k / 2) * 0.03)); await E.page.mouse.move(pts[0][0], pts[0][1]); await E.page.mouse.down(); for (const p of pts) await E.page.mouse.move(p[0], p[1], { steps: 2 }); await E.page.mouse.up(); await wait(500); }
    await E.card("border"); await E.colour("#ed-o-ln", ACCENT); await E.num("ed-o-lw", 2.5); await E.none();
    const at = await E.strip(0.5, 1.35, 9, ["Source", "Rejects", "Late", "Staff", "Output"], { num: "123", c: [BRAND, BRAND, BRAND, BRAND, ACCENT] });
    const S8 = [[[2.1, 2.26], [0.65, 2.26], [2.0, 2.67], [3.62, 2.53]], [[2.1, 3.36], [3.4, 3.36]], [[5.1, 2.81]], [[2.1, 4.46], [4.0, 4.46]], [[8.0, 3.45], [6.6, 3.13]]];
    await E.stepsIn(at, 5, (j) => [].concat(...S8.slice(0, j + 1)));
    await E.none(); await E.clickAt(at[0], at[1]); await E.card("flow"); await E.click("#ed-sp-play"); await wait(7000); await E.none();
    await close("The second quarter", "Play it as a chain: one source, rejected cells, late cells, too few hands at Plant 2, and May reached 78% of plan.", "cube");
  },
  // 9. What it cost: a waterfall drawn with shapes from the plan to what was left, built step by step
  9: async function () {
    await title("The spring cost 7.9 m; Q3 won back 0.9 m"); await back();
    const k = 2.6 / 42.3, base = 4.55, V = [["Plan, Q2 revenue", 42.3, 0, BRAND], ["Lost output, Q2", -5.5, 42.3, ACCENT], ["Warranty claims, Q2 and Q3", -2.4, 36.8, ACCENT], ["Above plan, Q3", 0.9, 34.4, "#2E7D6B"], ["Net", 35.3, 0, BRAND]];
    const at9 = [];
    for (let i = 0; i < 5; i++) {
      const x = 0.8 + i * 1.75, v = V[i], lo = v[1] < 0 ? v[2] + v[1] : v[2], hi = v[1] < 0 ? v[2] : v[2] + v[1];
      const y = Math.round((base - hi * k) * 100) / 100, h = Math.max(0.06, Math.round((hi - lo) * k * 100) / 100);
      await E.shape("rect", x, y, 1.2, h, "", { fill: v[3], line: v[3] });
      await E.text(x - 0.1, y - 0.34, 1.4, 0.3, (v[1] > 0 && i && i < 4 ? "+" : "") + v[1].toFixed(1), H({ pt: 13, al: "center", c: v[3] }));
      await E.text(x - 0.15, base + 0.06, 1.5, 0.45, v[0], { pt: 9, c: GREY, al: "center" });
      // a dashed line at the level the next bar starts from
      const lvl = v[1] < 0 ? lo : hi, ly = Math.round((base - lvl * k) * 100) / 100;
      if (i < 4) { await E.shape("line", x + 1.2, ly, 0.55, 0.01); await E.lineLook(GREY, 0.75, "dash"); }
      at9.push([[x + 0.6, y + h / 2], [x + 0.6, y - 0.19], [x + 0.6, base + 0.2]].concat(i < 4 ? [[x + 1.47, ly]] : []));
    }
    await E.none();
    await E.shape("line", 0.6, base, 8.9, 0.01); await E.lineLook(GREY, 1); await E.none();
    await E.text(7.5, 1.72, 2, 0.25, "Million euros", { pt: 9, c: GREY, al: "right" });
    const at = await E.strip(0.5, 1.3, 9, ["Plan", "Lost output", "Warranty", "Recovery", "Net"], { num: "123" });
    await E.stepsIn(at, 5, (j) => { let out = []; for (let i = 0; i <= j; i++) out = out.concat(at9[i]); return out; });
    await close("What it cost", "In million euros. The plan for the second quarter, what the late cells cost in output and in warranty claims, and what the third quarter won back above plan.");
  },
  // 10. How it was fixed: before and after, side by side, joined by arrows; a small live chart of the rating
  10: async function (P) {
    await title("Two suppliers, checks at source: the rating is back"); await back();
    const R = [["One battery supplier", "A second supplier from July"], ["Defects found at dealers: 5.7%", "Defects 1.7% in Q4"], ["Plant 2 short of staff", "85 hires at Plant 2"]];
    await E.text(0.5, 1.3, 2.2, 0.3, "THE SPRING", { pt: 9, fw: 600, c: ACCENT });
    await E.text(3.2, 1.3, 2.2, 0.3, "THE AUTUMN", { pt: 9, fw: 600, c: BRAND });
    for (let i = 0; i < 3; i++) {
      const y = 1.7 + i * 1.05;
      await E.shape("roundRect", 0.5, y, 2.2, 0.75, R[i][0], { fill: SAND, line: SAND, words: GREY }); await E.card("typo"); await E.num("ed-o-pt", 11);
      await E.shape("roundRect", 3.2, y, 2.2, 0.75, R[i][1], { fill: BRAND, line: BRAND, words: WHITE }); await E.card("typo"); await E.num("ed-o-pt", 11);
      await E.line("arrow", 2.7, y + 0.375, 3.2, y + 0.375); await E.lineLook(ACCENT, 2);
    }
    await E.none();
    await E.chart(P.service, "Customer rating by month, 2026", 5.8, 1.6, 3.7, 2.9); await E.box(5.8, 1.6, 3.7, 2.9);
    await close("How it was fixed", "Each fix answers a cause of the spring. The rating fell to 3.9 in July and was back at 4.4 by September.");
  },
  // 11. People: a site chart joined by elbow connectors, each box with its headcount; a table with the fill handle, formulas, data bars
  11: async function () {
    await title("Plant 2 grew by 87 people; attrition fell to 12%"); await back();
    await E.shape("roundRect", 1.75, 1.4, 2.6, 0.62, "Head office and design · 262", { fill: BRAND, line: BRAND, words: WHITE }); await E.card("typo"); await E.num("ed-o-pt", 11);
    const S = [["Plant 1 Aveiro\n401", TINT, BRAND], ["Plant 2 Wrocław\n303 (+87)", ACCENT, WHITE], ["Service centre\n102", TINT, BRAND], ["Showrooms, offices\n117", TINT, BRAND]];
    for (let i = 0; i < 4; i++) { await E.shape("roundRect", 0.5 + i * 1.3, 2.75, 1.15, 0.8, S[i][0], { fill: S[i][1], line: S[i][1], words: S[i][2] }); await E.card("typo"); await E.num("ed-o-pt", 10); }
    await E.choose([0, 1, 2, 3].map((i) => [0.5 + i * 1.3 + 0.575, 3.45])); await E.card("arrange"); await E.act("ed-ar-align", "atop"); await E.act("ed-ar-dist", "dh"); await E.none();
    for (let i = 0; i < 4; i++) await E.line("elbow", 3.05, 2.02, 0.5 + i * 1.3 + 0.575, 2.75);
    await E.none();
    await E.text(0.5, 3.85, 5.1, 0.6, "1,185 people at the end of 2026, 108 more than a year before.", { pt: 12, c: GREY });
    // the table: Q1 typed and filled to Q4 by its fill handle; the net a formula filled down; data bars on Joined; a total row
    const rows = [["2026", "Joined", "Left", "Net"], ["Q1", "50", "33", "=B2-C2"], ["", "34", "31", ""], ["", "121", "37", ""], ["", "38", "32", ""]];
    await E.table(6.0, 1.4, 3.5, rows, {});
    const id = await E.page.evaluate(() => { const id = (location.hash.match(/slide-([a-z0-9]+)/) || [])[1]; return ""; });
    const tid = await E.page.evaluate(() => { const f = [...document.querySelectorAll("[data-cv]")].filter((x) => x.querySelector("table")); return f.length ? f[f.length - 1].getAttribute("data-cv") : ""; });
    await E.clickAt(6.2, 1.6); await E.cellClick(tid, 1, 0); await E.fillTo(tid, 4, 0);
    await E.cellClick(tid, 1, 3); await E.fillTo(tid, 4, 3);
    await E.cellClick(tid, 1, 1); await E.cellClick(tid, 4, 1, "Shift"); await E.card("tfig"); await E.seg("ed-tb-cv", "bars");
    await E.card("tfig"); await E.click("#ed-tb-totals");
    await E.none();
    await close("People", "Plant 2 hired 85 people in July and August to recover output. Fewer people left all year: attrition 12% against 16%.", "doors");
  },
  // 12. Money: the live budget chart by quarter, ordered by time on this slide; a gauge drawn in shapes
  12: async function (P) {
    await title("Q2 revenue was 13% under budget"); await back();
    await E.chart(P.finance, "Revenue against budget, by quarter", 0.5, 1.3, 6.3, 3.75);
    await E.page.evaluate(() => { const r = [...document.querySelectorAll("[id^=ed-ch-o-]")].map((x) => x.id); console.log(r.join(" ")); });
    await sortByName();
    await E.text(7.2, 1.45, 2.3, 0.3, "GROSS PROFIT SHARE", { pt: 9, fw: 600, c: GREY });
    await E.text(7.2, 1.8, 2.3, 0.8, "34%", H({ pt: 40 }));
    await E.shape("roundRect", 7.2, 2.9, 2.3, 0.24, "", { fill: TINT, line: TINT });
    await E.shape("roundRect", 7.2, 2.9, Math.round(2.3 * 0.34 / 0.5 * 100) / 100, 0.24, "", { fill: BRAND, line: BRAND });
    await E.shape("triangle", Math.round((7.2 + 2.3 * 0.35 / 0.5 - 0.09) * 100) / 100, 3.2, 0.18, 0.16, "", { fill: ACCENT, line: ACCENT });
    await E.text(7.2, 3.42, 2.3, 0.3, "2025: 35%", { pt: 9, c: ACCENT });
    await E.text(7.2, 2.62, 1, 0.25, "0%", { pt: 8, c: GREY }); await E.text(8.5, 2.62, 1, 0.25, "50%", { pt: 8, c: GREY, al: "right" });
    await E.text(7.2, 3.9, 2.3, 0.9, "The second quarter reached 87% of budget; the third and fourth closed the gap.", { pt: 10, c: GREY });
    await close("Money", "Quarters in order of time, actual against budget. Gross profit held at 34% of revenue, one point under 2025.");
  },
  // 13. Priorities for 2027: four cards on a step strip; each card's heading leads to its dashboard
  13: async function (P) {
    await title("Four priorities for 2027"); await back();
    const Q = [["battery-charging", "Two suppliers", "Keep the second supplier on contract.", P.service ? "Service" : ""], ["shopping-cart", "Online to 35%", "Grow online from 31% of sales.", "Sales"], ["map-pin", "New countries", "Build on Poland and Portugal.", "Sales"], ["star", "Rating to 4.5", "Back to where it was before the spring.", "Service"]];
    for (let i = 0; i < 4; i++) {
      const x = 0.5 + i * 2.3;
      await E.shape("roundRect", x, 1.95, 2.1, 1.95, "", { fill: TINT, line: TINT });
      await E.icon(Q[i][0], x + 0.22, 2.17, 0.42);
      await E.text(x + 0.2, 2.75, 1.75, 0.4, Q[i][1] + " →", H({ pt: 13 }));
      await E.leads(Q[i][3] || "Sales");
      await E.text(x + 0.2, 3.2, 1.75, 0.8, Q[i][2], { pt: 11, c: GREY });
      await E.choose([[x + 1.05, 3.8], [x + 0.43, 2.38], [x + 0.6, 2.95], [x + 0.6, 3.4]]); await E.group(); await E.none();
    }
    const at = await E.strip(0.5, 1.35, 9, ["Suppliers", "Online", "New countries", "Service"], { num: "123" });
    await E.stepsIn(at, 4, (j) => Array.from({ length: j + 1 }, (_, i) => [0.5 + i * 2.3 + 1.05, 3.8]));
    await close("Priorities for 2027", "Four priorities, each tied to what 2026 taught us; a click on a heading opens its dashboard. Owners and dates in the next meeting.", "zoom");
  },
  // 14. Thank you: the slide's own dark ground, the mark and the words
  14: async function () {
    await title("Thank you"); await back(true);
    await E.none(); await E.card("slide"); await E.colour("#ed-sl-bg", DEEP);
    await E.text(0.5, 1.45, 9, 0.5, "Questions, and an owner for each priority", { pt: 18, c: WHITE });
    await E.text(0.5, 2.05, 9, 0.4, "Brenvo · Leadership team · 14 January 2027", { pt: 11, c: "#9FB9BF" });
    await close("Thank you", "Thank the teams at Plant 2 and the service centre. Ask for an owner and a date for each of the four priorities.", "fade");
  },
};

// the chart chosen ordered by name (its quarters in order of time): the Order row of its panel's options
async function sortByName() {
  const sg = E.page.locator("[id^=ed-ch-o-] [data-v=name], [id^=ed-ch-o-][data-v=name]").first(), ok = (await sg.count()) > 0; if (ok) await sg.click();
  if (!ok) {
    // a menu row: opened, then "By name" chosen
    const r = E.page.locator("button[id^=ed-ch-o-]", { hasText: /Largest first|By name|Nothing/ }).first(), b = (await r.count()) ? await r.getAttribute("id") : ""; if (b) await r.click();
    await wait(300);
    const bn = E.page.locator("button:visible, [role=menuitem]:visible, [role=option]:visible", { hasText: /^\s*By name\s*$/ }).first(); if (await bn.count()) await bn.click();
    console.log("order row:", b);
  }
  await wait(600);
}

// main(): standalone, a browser of its own, closed at the end; main({ page, flags }) from all-dashboards.js: that browser's page, left
// open, the deck made whole (the flags say only --keep or --shots) -> { pages, deck }
async function main(o) {
  o = o || {};
  if (o.flags) ARG = o.flags;
  const opened = o.page ? null : await L.open({ width: 1920, height: 1080 });
  const page = o.page || opened.page, browser = opened && opened.browser, errors = opened ? opened.errors : (o.errors || []);
  if (o.page) await page.setViewportSize({ width: 1920, height: 1080 });
  E.page = page;
  const pages = {};
  const need = (n) => FROM <= n && n <= UPTO;

  // ---- the dashboards the slides draw from
  if (need(5) || need(13) || WHOLE) pages.sales = await SALES.build(page);
  for (const [k, f, name, n] of [["service", "service-tickets.xlsx", "Service", 10], ["finance", "finance.xlsx", "Finance", 12]]) {
    if (!need(n) && !need(13) && !WHOLE) continue;
    pages[k] = await L.bring(page, f, { name });
    { const b = page.locator("#sheet-built-ok"); if (await b.isVisible().catch(() => false)) await b.click(); }
    await L.engine(page, pages[k]);
    console.log("brought in:", name, pages[k]);
  }
  const own = async (k, t) => { await L.go(page, pages[k]); await L.engine(page, pages[k]); await L.tile(page, pages[k], t); };
  if (pages.service) await own("service", { form: "line", m: "m4", by: ["month"], title: "Customer rating by month, 2026", set: [["f.month", Y26], ["df", "mon"], ["size", "w6"]] });
  if (pages.finance) await own("finance", { form: "mix", base: "columns", m: "m1", by: ["d5"], title: "Revenue against budget, by quarter", set: [["f.d2", ["Revenue"]], ["form", "mix"], ["more.0.m", "m0"], ["more.0.as", "line"], ["more.0.axis", "l"], ["nf", "mil"], ["size", "w8"]] });

  // ---- the design theme: Settings > Design themes > Manage themes… > New theme "Brenvo", its look on its editing screen
  await L.edit(page, false);
  await page.click("#portal-settings"); await wait(400);
  await page.click("#set-company"); await wait(300);
  await page.click("#set-company-manage"); await wait(500);
  await page.fill("#th-new-name", "Brenvo"); await page.click("#th-new"); await wait(3000);
  try {
await E.field("#ed-title", "Brenvo");
  await E.colour("#ed-c-brand", BRAND);
  await E.colour("#ed-c-ink", ACCENT);
  await E.colour("#ed-c-deep", DEEP);
  await E.click("#ed-default");
  await E.font("#ed-font-heading", "Poppins");
  // its main page: the empty logo box taken off, a wordmark typed in its place and a footer line
  await E.clickAt(9.05, 5.3); await page.keyboard.press("Delete"); await wait(300);
  await E.text(7.0, 5.13, 2.5, 0.3, "BRENVO", { pt: 10, fw: 600, font: "Poppins", al: "right", c: BRAND });
  await E.card("para"); await E.num("ed-o-ls", 3);
  await E.text(3.0, 5.13, 4.0, 0.3, "Brenvo · For internal use", { pt: 9, al: "center", c: GREY });
  } catch (e) { L.CANNOT.push(["the annual review", "the design theme Brenvo", "the deck script stopped here on the latest editing screen: " + e.message.split("\n")[0].slice(0, 140)]); console.log("the design theme Brenvo stopped:", e.message.split("\n")[0].slice(0, 140)); await page.keyboard.press("Escape").catch(() => {}); }
  await page.click("#ed-done"); await wait(1500);

  // ---- New presentation: Blank, in the default theme (Brenvo)
  await L.home(page);
  await page.locator("#docs-new").click(); await wait(400);
  await page.locator("#docs-new-deck").click(); await wait(1200);
  await page.click('#tp-win .tp-start[data-tp="blank:deck"]'); await page.click("#tp-make"); await wait(2500);
  { const b = page.locator("#portal-edit"); if (await b.isVisible().catch(() => false)) await b.click(); } await wait(2500);

  if (!WHOLE) {
    // a part of the deck: an agenda to link back to, then the slides asked for
    if (FROM > 2) { await SLIDES[2](pages); await E.slide(""); }
    for (let n = FROM; n <= UPTO; n++) { if (n > FROM) await E.slide(""); try { await SLIDES[n](pages); } catch (e) { await shot("fail-" + n); throw e; } await shot("ed-" + String(n).padStart(2, "0")); }
    if (has("--present")) {
      // the part presented from its first slide: each slide as the show draws it, a click on slide 4's second and third quarters
      await E.click("#ed-done"); await wait(2000);
      const dk = await page.evaluate(() => { const l = PORTAL.shell.decks.list(); return l[l.length - 1].id; });
      await L.go(page, "deck-" + dk);
      await page.click("#portal-present"); await wait(3000);
      for (let n = 1; n <= UPTO + 1; n++) {
        if (n > 2 && n < FROM) continue;
        await page.mouse.move(1900, 1070); await wait(3500);
        if (n === 4) { for (const q of [[3.76, 3.36], [6.16, 2.41]]) { await page.mouse.click(q[0] * 192, q[1] * 192); await wait(900); } }
        await page.screenshot({ path: path.join(TMP, "pz-" + n + ".png") });
        if (n === 4) { await page.mouse.click(9.06 * 192, 0.29 * 192); await wait(2000); console.log("the Agenda link leads to:", await page.evaluate(() => { const l = document.querySelector(".pz-label"); return l ? l.textContent : ""; })); await page.screenshot({ path: path.join(TMP, "pz-after-link.png") }); break; }
        await page.keyboard.press("PageDown"); await wait(1200);
      }
    }
    console.log("errors:", errors.length ? errors : "none"); if (browser) await browser.close(); return { pages };
  }
  for (let n = 2; n <= 14; n++) {
    if (n > 2) await E.slide("");
    try { await SLIDES[n](pages); } catch (e) { L.CANNOT.push(["the annual review, slide " + n, "the slide as designed", "the deck script stopped here on the latest editing screen: " + e.message.split("\n")[0].slice(0, 140)]); console.log("slide " + n + " stopped:", e.message.split("\n")[0].slice(0, 140)); await E.page.keyboard.press("Escape").catch(() => {}); }
    await shot("ed-" + String(n).padStart(2, "0"));
    if (n === 8) await shot("editor");
  }
  // the appendix: a slide to take a dashboard's tile
  try {
await E.slide("");
  await title("Appendix: what changed, product by product"); await back();
  await close("Appendix", "Put here from the Sales dashboard (its tile's menu, Put on a slide): the tile stays live and follows that page's figures.");
  } catch (e) { L.CANNOT.push(["the annual review", "the appendix slide", "the deck script stopped here on the latest editing screen: " + e.message.split("\n")[0].slice(0, 140)]); console.log("the appendix slide stopped:", e.message.split("\n")[0].slice(0, 140)); await page.keyboard.press("Escape").catch(() => {}); }

  // the presentation's own sections: each slide where a part starts opened in the strip, then Add section under the strip, its name typed
  try {
    for (const [at, name] of [["Agenda", "The year"], ["What sold", "What sold, where"], ["The second quarter", "The spring"], ["People", "People and money"], ["Priorities for 2027", "2027"]]) {
      const th = page.locator("#ed-strip li").filter({ has: page.locator(".ed-tn", { hasText: new RegExp("^\\s*" + at + "\\s*$") }) }).locator("button.ed-th").first();
      if (!(await th.count())) { L.CANNOT.push(["the annual review", "a section " + name, "no slide called " + at + " in the strip"]); continue; }
      await th.click(); await wait(1200);
      await E.click("#ed-ds-sec"); await wait(400);
      await page.fill("#ed-sec-name", name); await page.press("#ed-sec-name", "Enter"); await wait(700);
    }
    console.log("sections:", (await page.locator("#ed-strip .sec").allInnerTexts()).map((x) => x.replace(/\s+/g, " ").trim()).join(" | "));
  } catch (e) { L.CANNOT.push(["the annual review", "its five sections", e.message.split("\n")[0].slice(0, 160)]); console.log("sections stopped:", e.message.split("\n")[0].slice(0, 140)); }

  // the agenda's cards: each goes to the slide its part opens with
  try {
await page.locator("#ed-strip button.ed-th[data-slide]").nth(0).click(); await wait(2500);
  const TO = ["2026 in five figures", "What sold", "The second quarter", "People", "Priorities for 2027"];
  for (let i = 0; i < 5; i++) { await E.none(); await E.clickAt(0.5 + i * 1.83 + 0.84, 4.35); await E.goSlide(TO[i]); }
  } catch (e) { L.CANNOT.push(["the annual review", "the agenda's links", "the deck script stopped here on the latest editing screen: " + e.message.split("\n")[0].slice(0, 140)]); console.log("the agenda's links stopped:", e.message.split("\n")[0].slice(0, 140)); await page.keyboard.press("Escape").catch(() => {}); }
  await E.none();
  // the presentation's name (Rename in the strip), its own cover: words typed in its panel, its ground, a mark of two joined circles
  try {
await E.click("#ed-ds-ren"); await page.fill("#ed-ds-name", DECK); await page.press("#ed-ds-name", "Enter"); await wait(500);
  await E.click("#ed-de-cover"); await wait(2500);
  await E.field("#ed-w-title", DECK);
  await E.field("#ed-w-line2", "2026 quarter by quarter, against 2025");
  await E.field("#ed-w-by", "Brenvo · Leadership team · 14 January 2027");
  await E.none(); await E.card("endlook"); await E.colour("#ed-end-ground", BRAND).catch((e) => console.log("cover ground:", e.message.slice(0, 80)));
  await E.clickAt(1.0, 0.6); await page.keyboard.press("Delete"); await wait(300);
  await E.shape("ellipse", 0.5, 0.5, 0.36, 0.36, "", { fill: ACCENT, line: ACCENT });
  await E.shape("ellipse", 0.76, 0.5, 0.36, 0.36, "", { fill: ACCENT, line: ACCENT });
  await E.choose([[0.58, 0.68], [1.04, 0.68]]); await E.card("arrange"); await E.click("#ed-ar-merge-join"); await E.none();
  await E.text(1.3, 0.5, 2.5, 0.36, "BRENVO", { pt: 14, fw: 600, font: "Poppins", c: WHITE });
  await E.card("para"); await E.num("ed-o-ls", 4);
  } catch (e) { L.CANNOT.push(["the annual review", "the name and the cover", "the deck script stopped here on the latest editing screen: " + e.message.split("\n")[0].slice(0, 140)]); console.log("the name and the cover stopped:", e.message.split("\n")[0].slice(0, 140)); await page.keyboard.press("Escape").catch(() => {}); }
  await shot("ed-01");
  await E.click("#ed-done"); await wait(2000);
  const deck = await page.evaluate((t) => { const d = PORTAL.shell.decks.list().find((x) => x.title === t); return d ? d.id : ""; }, DECK);
  await L.go(page, "deck-" + deck);
  // the closing page deleted on the page of slides (its tile chosen, Delete): "Thank you" is a slide of the deck, the appendix after it
  const ct = page.locator('.so-tile[data-key^="closing-"]').first(), gone = (await ct.count()) > 0;
  if (gone) { await ct.click({ modifiers: ["Control"] }); await wait(400); await page.keyboard.press("Delete"); await wait(1000); }
  console.log("closing page deleted:", gone, await page.locator('.so-tile[data-key^="closing-"]').count() === 0);

  // ---- Put on a slide: a tile of the Sales page onto the appendix slide, from its menu
  await L.go(page, pages.sales); await L.engine(page, pages.sales);
  await page.locator('[role="tab"]', { hasText: "The year" }).first().click().catch(() => console.log("no tab The year")); await wait(1500);
  const tl = page.locator("[data-wg]", { hasText: "What changed from 2025 to 2026" }).first();
  let put = "no tile";
  if (await tl.count()) {
    const wid = await tl.getAttribute("data-wg");
    await L.more(page, wid, "slide"); await wait(500);
    const row = page.locator(".wg-mmenu .wg-mi2", { hasText: "Appendix" }).first();
    if (await row.count()) { const key = await row.getAttribute("data-key"); put = (await L.more(page, wid, "slide", key)) ? "put" : "the row did not take"; } else put = "no appendix row: " + (await page.locator(".wg-mmenu .wg-mi2").allTextContents()).join(" | ");
  }
  console.log("put on a slide:", put); await wait(2500);
  await L.go(page, "deck-" + deck);
  console.log("deck:", deck, (await page.evaluate((id) => PORTAL.shell.decks.get(id).slides.length, deck)) + " slides and its cover");

  if (has("--keep")) {
    fs.mkdirSync(OUT, { recursive: true });
    const down = async (to, steps) => {
      await page.click("#portal-save"); await wait(900);
      await page.click("#dl-as-deck"); await wait(300);
      if (steps) await page.click("#dl-steps-each").catch(() => console.log("no slide-per-step choice"));
      const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 300000 }), page.click("#dl-go")]);
      await dl.saveAs(to); console.log("presentation file:", to, (fs.statSync(to).size / 1048576).toFixed(2) + " MB");
      await wait(1500); { const c = page.locator(".pz-back button", { hasText: /^Close$/ }).first(); if (await c.isVisible().catch(() => false)) await c.click(); } await wait(600);
    };
    await down(path.join(OUT, "annual-review-2026.pptx"), false);
    await down(path.join(OUT, "annual-review-2026-a-slide-per-step.pptx"), true);
    // Download > PDF report: the report opens in the print window, saved there as PDF (the headless browser's own print to PDF)
    await page.click("#portal-save"); await wait(900);
    await page.click("#dl-as-pdf"); await wait(300);
    await page.click("#dl-go");
    const rep = await page.waitForFunction(() => { const f = [...document.querySelectorAll("iframe")].find((x) => x.srcdoc && x.style.opacity === "0"); return f ? f.srcdoc : null; }, null, { timeout: 300000 });
    const html = await rep.jsonValue();
    const pr = await page.context().newPage(); await pr.setContent(html, { waitUntil: "load" }); await wait(2500);
    const pdf = path.join(OUT, "annual-review-2026.pdf"); await pr.pdf({ path: pdf, landscape: true, printBackground: true, format: "A4" }); await pr.close();
    console.log("PDF report:", pdf, (fs.statSync(pdf).size / 1048576).toFixed(2) + " MB");
    { const c = page.locator(".pz-back button", { hasText: /^Close$/ }).first(); if (await c.isVisible().catch(() => false)) await c.click(); } await wait(600);
    const n = await L.backup(page, path.join(L.SHOW, "workspace-backup.json"));
    console.log("backup:", (n / 1048576).toFixed(1) + " MB");
  }

  if (has("--shots")) {
    // the show, from the cover: each slide as the show draws it; slides 3 and 8 mid-build; slide 4 after two quarters clicked
    await page.click("#portal-present"); await wait(3000);
    const sig = () => page.evaluate(() => { const l = document.querySelector(".pz-label"); return (l ? l.textContent + "|" + l.title : "") + "|" + location.hash; });
    const names = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "A1"];
    for (let k = 0; k < names.length; k++) {
      await page.mouse.move(1900, 1070); await wait(4500);
      // slide 8 plays its flow by itself: mid-way, then once it has played to the end
      if (names[k] === "08") { await page.screenshot({ path: path.join(TMP, "show-build-08.png") }); await wait(14000); }
      if (names[k] === "04") { for (const q of [[3.76, 3.36], [6.16, 2.41]]) { const r = { l: 0, t: 0, w: 1920 }; await page.mouse.click(r.l + q[0] * r.w / 10, r.t + q[1] * r.w / 10); await wait(800); } await page.mouse.move(1900, 1070); await wait(800); }
      await page.screenshot({ path: path.join(TMP, names[k] + ".png") });
      if (names[k] === "03") { await page.keyboard.press("ArrowRight"); await wait(1500); await page.keyboard.press("ArrowRight"); await wait(1500); await page.keyboard.press("ArrowRight"); await wait(1500); await page.screenshot({ path: path.join(TMP, "show-build-" + names[k] + ".png") }); }
      if (k === names.length - 1) break;
      const was = await sig(); let guard = 0;
      while ((await sig()) === was && guard++ < 9) { await page.keyboard.press("ArrowRight"); await wait(900); }
    }
    await page.keyboard.press("n"); await wait(800);
    const [pw] = await Promise.all([page.context().waitForEvent("page", { timeout: 20000 }), page.click("#pz-presenter")]);
    await pw.waitForLoadState().catch(() => {}); await wait(1500);
    await pw.screenshot({ path: path.join(TMP, "presenter.png") }).catch((e) => console.log("presenter window:", e.message));
    if (!pw.isClosed()) await pw.close(); await page.keyboard.press("Escape");
  }
  console.log("errors:", errors.length ? errors : "none");
  if (browser) await browser.close();
  return { pages, deck };

  async function shot(name) { fs.mkdirSync(TMP, { recursive: true }); await page.screenshot({ path: path.join(TMP, name + ".png") }); }
}
module.exports = { main };
if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
