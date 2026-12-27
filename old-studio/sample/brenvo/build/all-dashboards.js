// Everything of Brenvo, as one user makes it, in short parts that each pick up where the last one stopped:
//   node sample/brenvo/build/all-dashboards.js <part> [--shots]      parts: review, production, marketing, suppliers, service, people,
//   finance, executive, final (or "all" for every part in turn)
// review: the annual review (annual-review.js: the Sales, Service and Finance pages it draws from, the design theme, the presentation)
// and the Sales screenshots; with --shots also the review's own files (its presentation files, its PDF, the show slide by slide). Each later part opens a fresh browser, puts back the last part's backup (Settings > Restore), makes its
// dashboard by clicks only, takes its screenshots and saves a new backup (Settings > Back up). final: the last backup is the
// showcase's workspace-backup.json. What could not be made by hand is gathered in the scratch folder (not-by-hand.json).
// APP_HTML: the build of the app to open (the latest main's); SHOWCASE_STATE: the scratch folder that carries the parts' backups.
const path = require("path");
const fs = require("fs");
const os = require("os");
const STATE = process.env.SHOWCASE_STATE || path.join(os.tmpdir(), "brenvo-state");
fs.mkdirSync(STATE, { recursive: true });
const L = require("./lib.js");
const { make, unfocus } = require("./dash.js");

const PARTS = ["review", "production", "marketing", "suppliers", "service", "people", "finance", "executive", "sections", "touchups", "howto1", "howto2", "howto3", "howto4", "howto5", "howtofix", "howtonotes", "howtotidy", "howtoctx1", "howtoctx2", "howtopage", "howtoview", "howtoshots", "howtoone", "howtoonedone", "execsend", "finmore", "themeclean", "wrapshots", "execfix", "execrev", "howtomore", "numfix", "numexec", "numrate", "numshots", "howtoall1", "howtoall2", "howtoall3", "howtoall4", "howtoall5", "howtoallend", "howtotext", "howtoviews", "howtodropped", "howtotruth", "howtoshots2", "latestpage", "latestshots", "deckwords", "latestdeck", "latesttext", "latestshots2", "latestdeck2", "newcaps", "newcapsshots", "todaywords", "todayshots", "todaydeck", "howtoforms", "howtoshapes", "howtoctl", "howtoread", "howtocapsend", "howtoopts", "rename", "rename2", "renameshots", "premium", "premium2", "final"];
const SHOTS = process.argv.includes("--shots");
const file = (n) => path.join(STATE, n);
const readJ = (n, d) => { try { return JSON.parse(fs.readFileSync(file(n), "utf8")); } catch (e) { return d; } };
const writeJ = (n, v) => fs.writeFileSync(file(n), JSON.stringify(v, null, 1));

async function part(name) {
  const i = PARTS.indexOf(name); if (i < 0) throw new Error("no part " + name);
  const P = readJ("pages.json", {}), cannot = readJ("not-by-hand.json", []);
  if (name === "final") { const last = PARTS.slice(0, -1).reverse().find((x) => fs.existsSync(file("backup-" + x + ".json"))); fs.copyFileSync(file("backup-" + last + ".json"), path.join(L.SHOW, "workspace-backup.json")); console.log("workspace-backup.json from the last part"); return; }
  const { browser, page, errors } = await L.open({ width: name === "review" ? 1920 : 1500, height: name === "review" ? 1080 : 950, seed: 20261213 + i * 7919 });
  const before = L.MADE.n;
  try {
    if (name !== "review") await L.restore(page, file("backup-" + PARTS[i - 1] + ".json"));
    const byTitle = async (t) => { const l = await page.evaluate(() => PORTAL.shell.pages.list()); const x = l.filter((p) => p.title === t).pop(); return x ? "page-" + x.id : null; };
    if (name === "review") {
      const r = await require("./annual-review.js").main({ page, errors, flags: SHOTS ? ["--keep", "--shots"] : [] });
      Object.assign(P, { sales: r.pages.sales, service: r.pages.service, finance: r.pages.finance });
      await page.setViewportSize({ width: 1500, height: 950 }); await page.waitForTimeout(1500);
      if (SHOTS) {
        await L.go(page, P.sales); await L.engine(page, P.sales);
        const D = make(page, P.sales); await require("./sales-dashboard.js").shots(page, D.$);
        await D.goTab("The year"); await page.setViewportSize({ width: 390, height: 844 }); await page.waitForTimeout(2500); await unfocus(page);
        await page.screenshot({ path: path.join(L.SHOW, "sales", "1-the-year-phone.png"), fullPage: true });
        await page.setViewportSize({ width: 1500, height: 950 }); await page.waitForTimeout(1500);
      }
    } else if (name === "production") P.production = await require("./production-dashboard.js").build(page, { shots: SHOTS });
    else if (name === "marketing") P.marketing = await require("./marketing-dashboard.js").build(page, { shots: SHOTS });
    else if (name === "suppliers") P.suppliers = await require("./suppliers-dashboard.js").build(page, { shots: SHOTS, production: P.production || await byTitle("Production") });
    else if (name === "service") await require("./service-dashboard.js").build(page, { shots: SHOTS, key: P.service || await byTitle("Service") });
    else if (name === "people") [P.people, P.roster] = await require("./people-dashboard.js").build(page, { shots: SHOTS });
    else if (name === "finance") P.financeByDept = (await require("./finance-dashboard.js").build(page, { shots: SHOTS, key: P.finance || await byTitle("Finance") }))[1];
    else if (name === "sections") {      // the review's sections put right: one that started at the wrong slide removed and added again at its slide
      const deck = await page.evaluate(() => { const d = PORTAL.shell.decks.list().find((x) => /Annual performance review/.test(x.title)); return d ? "deck-" + d.id : ""; });
      await L.go(page, deck); await L.edit(page, true);
      const want = [["What sold", "What sold, where"], ["The second quarter", "The spring"], ["People", "People and money"], ["Priorities for 2027", "2027"]];
      const heads = async () => (await page.locator("#ed-strip .sec").allInnerTexts()).map((x) => x.replace(/\(\d+\)/, "").replace(/\s+/g, " ").trim());
      console.log("sections before:", (await heads()).join(" | "));
      for (const [, name] of want) {
        const h = page.locator("#ed-strip .sec", { hasText: name }).first();
        if (await h.count()) { await h.click({ button: "right" }); await page.waitForTimeout(400); await page.locator('[data-do="sec-remove"]:visible').first().click(); await page.waitForTimeout(600); }
      }
      for (const [at, name] of want) {
        const th = page.locator("#ed-strip li").filter({ has: page.locator(".ed-tn", { hasText: new RegExp("^\\s*" + at + "\\s*$") }) }).locator("button.ed-th").first();
        if (!(await th.count())) { L.CANNOT.push(["the annual review", "a section " + name, "no slide called " + at]); continue; }
        await th.click(); await page.waitForTimeout(1000);
        await page.click("#ed-ds-sec"); await page.waitForTimeout(400);
        await page.fill("#ed-sec-name", name); await page.press("#ed-sec-name", "Enter"); await page.waitForTimeout(700);
      }
      console.log("sections after:", (await heads()).join(" | "));
      if (SHOTS) await page.screenshot({ path: path.join(L.SHOW, "annual-review", "sections.png") });
      await L.edit(page, false);
    }
    else if (/^howto\d$/.test(name)) P.howto = await require("./how-to-dashboard.js").build(page, { part: +name.slice(5) });
    else if (name === "howtofix") { const H = require("./how-to-dashboard.js"); for (const d of [1, 2]) { const key = await byTitle(H.NAMES[d]); await L.go(page, key); await L.engine(page, key); await H.rename(page, key, d); } }
    else if (name === "howtotidy") { const H = require("./how-to-dashboard.js"); for (const d of [1, 2]) { const key = await byTitle(H.NAMES[d]); await L.go(page, key); await L.engine(page, key); await H.tidy(page, key, d); } }
    else if (name === "howtoctx1" || name === "howtoctx2") { const H = require("./how-to-dashboard.js"), d = +name.slice(-1), key = await byTitle(H.NAMES[d]); await L.go(page, key); await L.engine(page, key); await H.context(page, key, d); }
    else if (name === "howtoview") {      // the saved view "Only 2026" kept the tiles of the day it was saved: saved again over its name from the page as it is now, 2026 in the month pill
      const H = require("./how-to-dashboard.js"), key = await byTitle(H.NAMES[2]); await L.go(page, key); await L.engine(page, key);
      const D = make(page, key); await D.goView("Both years"); await page.waitForTimeout(1500); await D.goTab("Pies and rings");
      await D.pill("month", require("./dash.js").Y26.map((m) => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m.slice(5) - 1] + " 2026"));
      await D.saveView("Only 2026"); await D.unpill("month"); await D.goView("Both years"); await page.waitForTimeout(1000);
    }
    else if (name === "premium2") await require("./premium-deck.js").fix({ page, put: true });      // the deck put right where its pictures showed it
    else if (name === "premium") await require("./premium-deck.js").main({ page, errors, files: true });      // the premium executive deck (premium-deck.js), its pictures and files
    else if (name === "finmore") await require("./finance-more.js").run(page);
    else if (name === "numfix") await require("./numfix.js").run(page);      // the number check's fixes (number-check.md)
    else if (name === "numexec") await require("./numfix.js").exec(page);      // the Executive overview's live tiles shown again
    else if (name === "numrate") await require("./numfix.js").rate(page);      // Production's saved Defect rate kept again
    else if (name === "numshots") { await page.reload(); await page.waitForTimeout(3000); const no = page.locator("#tour-no"); if (await no.isVisible().catch(() => false)) await no.click(); await require("./numfix.js").pictures(page); }      // their screenshots, the page opened again first (no note or Undo in the pictures)
    else if (/^howtoall\d$/.test(name)) await require("./howto-all.js").run(page, +name.slice(8), STATE);      // every chart type with every option on the How to (howto-all.js)
    else if (name === "latestpage") { await require("./latest.js").pageWords(page); await require("./howto-all.js").views(page); }      // the example on the latest main (latest.js)
    else if (name === "todaywords") { await require("./latest.js").todayWords(page); await require("./howto-all.js").views(page); }      // main of 19 December (#434)
    else if (name === "todayshots") await require("./latest.js").allShots(page);
    else if (name === "todaydeck") await require("./latest.js").deck(page);
    else if (name === "howtoforms") await require("./howto-caps.js").forms(page, STATE);      // the four new chart forms (howto-caps.js)
    else if (name === "howtoshapes") await require("./howto-caps.js").shapes(page);      // shapes, icons and lines (howto-caps.js)
    else if (name === "howtoctl") await require("./howto-caps.js").ctl(page);      // controls, blocks, steps (howto-caps.js)
    else if (name === "howtoread") await require("./howto-caps.js").read(page);      // reading and presenting (howto-caps.js)
    else if (name === "renameshots") { await require("./latest.js").allShots(page); await require("./latest.js").deck(page); }      // every picture and the deck's files again after the rename (main #450)
    else if (name === "rename2") await require("./rename.js").rest(page);      // what the rename left (rename.js)
    else if (name === "rename") await require("./rename.js").run(page);      // the new name Brenvo typed again everywhere (rename.js)
    else if (name === "howtoopts") await require("./howto-caps.js").opts(page, STATE);      // the 9 options of the new forms never tried (howto-caps.js)
    else if (name === "howtocapsend") await require("./howto-caps.js").capsEnd(page);      // both saved views again, every picture (howto-caps.js)
    else if (name === "newcaps") await require("./newcaps.js").run(page);      // the capabilities new on main, on the How to (newcaps.js)
    else if (name === "newcapsshots") await require("./newcaps.js").pictures(page);
    else if (name === "latestshots2") await require("./latest.js").allShots(page);      // again on main #317
    else if (name === "latestdeck2") await require("./latest.js").deck(page);
    else if (name === "latestshots") await require("./latest.js").allShots(page);
    else if (name === "latesttext") await require("./latest.js").textNote(page, STATE);
    else if (name === "deckwords") await require("./latest.js").deckWords(page);
    else if (name === "latestdeck") await require("./latest.js").deck(page);
    else if (name === "howtoshots2") { await page.reload(); await page.waitForTimeout(3000); const no = page.locator("#tour-no"); if (await no.isVisible().catch(() => false)) await no.click(); await require("./howto-all.js").shots(page); }
    else if (name === "howtotruth") await require("./howto-all.js").truth(page, STATE);
    else if (name === "howtodropped") await require("./howto-all.js").dropped(page, STATE);
    else if (name === "howtoviews") await require("./howto-all.js").views(page);
    else if (name === "howtotext") await require("./howto-all.js").text(page, STATE);
    else if (name === "howtoallend") await require("./howto-all.js").end(page, STATE);
    else if (name === "themeclean") await require("./theme-clean.js").run(page);
    else if (name === "howtomore") {
      await require("./howto-more.js").run(page);
      if (SHOTS) {      // the page opened again (the browser's reload), so no note or Undo stands in the pictures; every tab, as the band shows on each
        await page.reload(); await page.waitForTimeout(3000); const no = page.locator("#tour-no"); if (await no.isVisible().catch(() => false)) await no.click();
        const H = require("./how-to-dashboard.js"), hk = await byTitle(H.NAMES[1]); await L.go(page, hk); await L.engine(page, hk);
        const tabs = await page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.filter((n) => n.offsetParent).map((n) => n.getAttribute("data-tab")).filter((t) => t));
        await require("./dash.js").shots(make(page, hk), path.join(L.SHOW, "how-to"), tabs);
      }
    }
    else if (name === "execrev") {
      await require("./exec-rev.js").run(page);
      if (SHOTS) {      // the page opened again (the browser's reload), so the Undo note of the removal is gone from the pictures
        await page.reload(); await page.waitForTimeout(3000); const no = page.locator("#tour-no"); if (await no.isVisible().catch(() => false)) await no.click();
        const ek = await byTitle("Executive overview"); await L.go(page, ek); await L.engine(page, ek);
        console.log("Undo showing before the pictures:", await page.getByText("Undo", { exact: true }).isVisible().catch(() => false));
        await require("./dash.js").shots(make(page, ek), path.join(L.SHOW, "executive"), require("./executive-dashboard.js").TABS);
      }
    }
    else if (name === "execfix") { await require("./exec-fix.js").run(page); if (SHOTS) { const ek = await byTitle("Executive overview"); await L.go(page, ek); await L.engine(page, ek); await require("./dash.js").shots(make(page, ek), path.join(L.SHOW, "executive"), require("./executive-dashboard.js").TABS); } }
    else if (name === "wrapshots") {      // the screenshots the last parts touched, taken again: the one How to (every tab), the Executive overview, Finance's first tab
      const tabsOf = () => page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.filter((n) => n.offsetParent).map((n) => n.getAttribute("data-tab")));
      const H = require("./how-to-dashboard.js"), hk = await byTitle(H.NAMES[1]); await L.go(page, hk); await L.engine(page, hk);
      const HD = make(page, hk); await HD.edit(false);
      const htabs = [];
      for (const t of await tabsOf()) { await HD.goTab(t); const n = (await L.shownIds(page)).length; console.log("How to, tab", JSON.stringify(t), n, "tiles"); if (n || t) htabs.push(t); }
      const HOW = path.join(L.SHOW, "how-to");
      fs.rmSync(path.join(HOW, "part-2"), { recursive: true, force: true });
      fs.readdirSync(HOW).filter((f) => /\.png$/.test(f)).forEach((f) => fs.unlinkSync(path.join(HOW, f)));
      await require("./dash.js").shots(HD, HOW, htabs);
      const ek = await byTitle("Executive overview"); await L.go(page, ek); await L.engine(page, ek);
      await require("./dash.js").shots(make(page, ek), path.join(L.SHOW, "executive"), require("./executive-dashboard.js").TABS);
      const fk = await byTitle("Finance"); await L.go(page, fk); await L.engine(page, fk);
      const FD = make(page, fk); await FD.edit(false); await FD.goTab("Against the budget");
      await require("./dash.js").top(page); await page.mouse.move(750, 5, { steps: 4 }); await unfocus(page); await page.waitForTimeout(1500);
      await page.screenshot({ path: path.join(L.SHOW, "finance", "1-against-the-budget.png"), fullPage: true });
    }
    else if (name === "execsend") await require("./exec-send.js").run(page);
    else if (name === "howtoonedone") await require("./how-to-dashboard.js").oneDone(page);
    else if (name === "howtoone") await require("./how-to-dashboard.js").club(page);
    else if (name === "howtopage") { const H = require("./how-to-dashboard.js"), key = await byTitle(H.NAMES[2]); await L.go(page, key); await L.engine(page, key); await H.pageContext(page, key); }
    else if (name === "howtonotes") { const H = require("./how-to-dashboard.js"); for (const d of [1, 2]) { const key = await byTitle(H.NAMES[d]); await L.go(page, key); await L.engine(page, key); await H.allNotes(page, key, d); } }
    else if (name === "howtoshots") {
      const H = require("./how-to-dashboard.js");
      for (const d of [1, 2]) {
        const key = await byTitle(H.NAMES[d]); await L.go(page, key); await L.engine(page, key);
        await require("./dash.js").shots(make(page, key), path.join(L.SHOW, "how-to", d === 1 ? "" : "part-2"), H.TABS.filter((x) => x.dash === d).map((x) => x.name).concat(d === 2 ? ["The page"] : []));
      }
    }
    else if (name === "touchups") {      // three small things put right on the last backup, nothing else
      // 1. Finance's "Revenue against budget, by quarter": its quarters in date order, the Order row of its panel set to By name
      const fin = await byTitle("Finance");
      await L.go(page, fin); await L.engine(page, fin);
      const tid = await page.evaluate((k) => { const x = PORTAL.kpiLive.eng[k].list().find((y) => y.name === "Revenue against budget, by quarter" && y.kpi); return x ? x.kpi.id : null; }, fin);
      const axis = async () => (await page.locator('[data-wg="' + tid + '"]:visible .axis span').allInnerTexts()).join(", ");
      await L.edit(page, true);
      const D = make(page, fin); await D.choose(tid); await page.waitForTimeout(1000);
      const by = page.locator('#ed-dt-o-sort [data-v="name"]').first();
      if (await by.count()) { if ((await by.getAttribute("aria-checked")) !== "true") await by.click(); await page.waitForTimeout(1200); console.log("order by name:", await axis()); }
      else cannot.push(["touchups", "Revenue against budget, by quarter", "sort = name", "no Order row in the panel"]);
      await page.keyboard.press("Escape"); await L.edit(page, false);
      if (SHOTS) { await D.goTab("Against the budget"); await page.screenshot({ path: path.join(L.SHOW, "finance", "1-against-the-budget.png"), fullPage: true }); }
      // 2. a revenue chart set against the budget: no row says that more is better, so months above the plan stay red (listed)
      cannot.push(["touchups", "Revenue 2026 month by month, set against the plan of 150 million", "months above the plan not red (more is better)", "no control: a chart set against the budget counts every month above it as over budget, in red (templates/views/lib/widgets/model.js 544-548, alertMany: num(q.v1[k]) > def._bud[k]); the window's \"A limit: less is better\" row is off without a target (options.js 274) and does not reach the budget's rule"]);
      // 3. the annual review's presentation files and PDF downloaded again, its sections now in order
      const deck = await page.evaluate(() => { const d = PORTAL.shell.decks.list().find((x) => /Annual performance review/.test(x.title)); return d ? "deck-" + d.id : ""; });
      await L.go(page, deck);
      const OUTR = path.join(L.SHOW, "annual-review");
      const down = async (to, steps) => {
        await page.click("#portal-save"); await page.waitForTimeout(900);
        await page.click("#dl-as-deck"); await page.waitForTimeout(300);
        if (steps) await page.click("#dl-steps-each").catch(() => console.log("no slide-per-step choice"));
        const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 300000 }), page.click("#dl-go")]);
        await dl.saveAs(to); console.log("presentation file:", path.basename(to), (fs.statSync(to).size / 1048576).toFixed(2) + " MB");
        await page.waitForTimeout(1500); const c = page.locator(".pz-back button", { hasText: /^Close$/ }).first(); if (await c.isVisible().catch(() => false)) await c.click();
      };
      await down(path.join(OUTR, "annual-review-2026.pptx"), false);
      await down(path.join(OUTR, "annual-review-2026-a-slide-per-step.pptx"), true);
      await page.click("#portal-save"); await page.waitForTimeout(900);
      await page.click("#dl-as-pdf"); await page.waitForTimeout(300); await page.click("#dl-go");
      await page.waitForFunction(() => [...document.querySelectorAll("iframe")].some((x) => (x.getAttribute("srcdoc") || "").length > 1000), null, { timeout: 300000, polling: 1000 });
      const html = await page.evaluate(() => [...document.querySelectorAll("iframe")].find((x) => (x.getAttribute("srcdoc") || "").length > 1000).getAttribute("srcdoc"));
      const pr = await page.context().newPage(); await pr.setContent(html, { waitUntil: "load" }); await pr.waitForTimeout(2500);
      await pr.pdf({ path: path.join(OUTR, "annual-review-2026.pdf"), landscape: true, printBackground: true, format: "A4" }); await pr.close();
      console.log("PDF report: annual-review-2026.pdf");
      const c = page.locator(".pz-back button", { hasText: /^Close$/ }).first(); if (await c.isVisible().catch(() => false)) await c.click();
    }
    else if (name === "executive") { const r = await require("./executive-dashboard.js").build(page, { shots: SHOTS, pages: P }); P.executive = r.key; P.targets = r.tkey; }
  } catch (e) { cannot.push(["(" + name + ")", "the part stopped", String(e.message || e).split("\n")[0].slice(0, 300)]); console.log("FAILED " + name + ":", String(e.stack || e).slice(0, 800)); }
  const n = await L.backup(page, file("backup-" + name + ".json"));
  console.log("dashboards:", (await page.evaluate(() => PORTAL.shell.pages.list().map((p) => p.title))).join(" | "), "| backup", (n / 1048576).toFixed(1) + " MB");
  writeJ("pages.json", P);
  writeJ("not-by-hand.json", cannot.filter((x) => x[0] !== name).concat(L.CANNOT.map((x) => [name].concat(x))));
  const made = readJ("made.json", {}); made[name] = L.MADE.n - before; writeJ("made.json", made);
  console.log("tiles made in the chart window:", L.MADE.n - before, "| not possible by hand:", L.CANNOT.length, "| errors:", errors.length ? errors : "none");
  await browser.close();
}

(async () => {
  const want = process.argv[2] || "all";
  for (const p of want === "all" ? PARTS : [want]) { console.log("\n==== " + p + " (" + new Date().toISOString().slice(11, 19) + ")"); await part(p); }
})().catch((e) => { console.error(e); process.exit(1); });
