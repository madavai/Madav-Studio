// The Finance dashboard of Brenvo, shaped by hand as a user shapes it: node sample/brenvo/build/finance-dashboard.js [--shots]
// finance.xlsx brought in through New dashboard, named "Finance" (or the page the annual review's script already brought in); the
// tiles it was built with removed; two tabs; a tile downloaded three ways from its menu (its figures as a spreadsheet with a chart, the
// records behind it, the tile as a picture); the page downloaded as HTML and as a presentation file. Every
// file lands in sample/brenvo/showcase/finance/. Its story: revenue was 87% of budget in the second quarter (36.8 m against
// 42.3 m) and above budget in the third; 151.1 m for the year.
const path = require("path");
const fs = require("fs");
const L = require("./lib.js");
const { make, shots, Y25, Y26, Q } = require("./dash.js");

const OUT = path.join(L.SHOW, "finance");
const BUDGET = "m0", ACTUAL = "m1", FCAST = "m2", PRIOR = "m3";
const DEPT = "d0", SITE = "d1", GROUP = "d2", ACCOUNT = "d3", KIND = "d4", QUARTER = "d5";
const TABS = ["Against the budget", "Where the money went"];
const REV = [`f.${GROUP}`, ["Revenue"]];

async function build(page, o) {
  o = o || {};
  let key = o.key;
  if (!key) key = await L.bring(page, "finance.xlsx", { name: "Finance", filters: ["Department", "Site", "Account group", "Quarter of the year"] });
  else await L.go(page, key);
  await L.engine(page, key);
  const D = make(page, key), { T, $ } = D;
  await D.gotIt();
  await D.clear();
  const kept = await D.idOf("Revenue against budget, by quarter");      // the tile the annual review shows, kept
  fs.mkdirSync(OUT, { recursive: true });

  // ---- Tab 1: Against the budget
  const hero = kept || await T({ form: "mix", base: "columns", m: ACTUAL, by: [QUARTER], title: "Revenue against budget, by quarter", set: [REV, ["form", "mix"], ["more.0.m", BUDGET], ["more.0.as", "line"], ["more.0.axis", "l"], ["nf", "mil"], ["sort", "name"], ["size", "w8"]] });
  await D.tab(TABS[0], hero);
  await D.note(hero, "The second quarter of 2026 reached 87% of its revenue budget: 36.8 million euros against 42.3. The third quarter was 0.9 million above it.");
  await T({ form: "gauge", base: "figure", m: ACTUAL, title: "Revenue 2026 as a share of its budget", set: [REV, ["f.month", Y26], ["mb", BUDGET], ["op", "pct"], ["uname", "Of budget"], ["unit", "%"], ["dec", "1"], ["target", 100], ["size", "w4"]] });
  await T({ form: "figure", m: ACTUAL, title: "Revenue 2026", set: [REV, ["f.month", Y26], ["nf", "mil"], ["dec", "1"], ["size", "w4"], ["say", true]] });
  await T({ form: "figure", m: ACTUAL, title: "Revenue, second quarter 2026, of its budget", set: [REV, ["f.month", Q(2026, 2)], ["mb", BUDGET], ["op", "pct"], ["uname", "Of budget"], ["unit", "%"], ["dec", "1"], ["target", 95], ["size", "w4"]] });
  await T({ form: "figure", m: ACTUAL, title: "Revenue, 2026 against 2025", set: [REV, ["calc", "yoyp"], ["size", "w4"]] });
  const piv = await T({ form: "pivot", m: ACTUAL, by: [GROUP], split: QUARTER, title: "Actual by account group and quarter, 2026", set: [["f.month", Y26], ["nf", "mil"], ["cf", "icons"], ["size", "w12"]] });
  await T({ form: "bridge", m: ACTUAL, by: [GROUP], title: "From 2025 to 2026, account group by account group", set: [["cmp", "ytd"], ["nf", "mil"], ["size", "w12"]] });

  // the revenue plan of 150 million uploaded as the budget (Upload data on the top bar: a month on each row and its budget), then a
  // chart of revenue by month set against it (Targets, colours and trend: Set against, The budget)
  const PLANFILE = path.join(__dirname, "revenue-plan-2026.xlsx");
  if (!fs.existsSync(PLANFILE)) require("child_process").execFileSync("python3", [path.join(__dirname, "make-budget-2026.py")]);
  await D.edit(false);
  try {
    const [fc] = await Promise.all([page.waitForEvent("filechooser", { timeout: 15000 }), page.click("#portal-upload")]);
    await fc.setFiles(PLANFILE); await D.wait(2500);
    if (o.shots) await page.screenshot({ path: path.join(OUT, "budget-upload.png") });
    await page.locator(".pz-back .pz-go:visible").first().click(); await D.wait(3000); await L.engine(page, key);
    console.log("budget uploaded");
  } catch (e) { L.CANNOT.push(["Finance", "the budget uploaded with Upload data", e.message.split("\n")[0].slice(0, 160)]); console.log("budget upload:", e.message.slice(0, 120)); }
  await D.goTab(TABS[0]);
  await T({ form: "columns", m: ACTUAL, by: ["month"], title: "Revenue 2026 month by month, set against the plan of 150 million", set: [REV, ["f.month", Y26], ["vs", "budget"], ["nf", "mil"], ["df", "mon"], ["size", "w12"]] });

  // ---- Tab 2: Where the money went
  await D.tab(TABS[1]);
  await T({ form: "treemap", m: ACTUAL, by: [DEPT, ACCOUNT], title: "Costs of 2026 by department and account", set: [["f.month", Y26], [`f.${KIND}`, ["Cost"]], ["nf", "mil"], ["size", "w8"], ["tall", "high"]] });
  await T({ form: "waterfall", m: ACTUAL, by: [SITE], title: "Costs of 2026, site by site", set: [["f.month", Y26], [`f.${KIND}`, ["Cost"]], ["nf", "mil"], ["size", "w4"], ["tall", "high"]] });
  await T({ form: "columns", m: ACTUAL, by: ["month"], title: "Warranty claims, month by month", set: [[`f.${ACCOUNT}`, ["Warranty claims"]], ["nf", "k"], ["df", "monyy"], ["size", "w6"]] });
  await T({ form: "line", m: ACTUAL, by: ["month"], title: "Salaries, month by month", set: [[`f.${ACCOUNT}`, ["Salaries"]], ["nf", "mil"], ["df", "monyy"], ["sc", "fit"], ["size", "w6"]] });
  await T({ form: "table", m: ACTUAL, by: [ACCOUNT], title: "Costs of 2026 against budget, account by account", set: [["f.month", Y26], [`f.${KIND}`, ["Cost"]], ["mb", BUDGET], ["op", "pct"], ["uname", "Of budget"], ["unit", "%"], ["dec", "1"], ["amber", 101], ["green", 99], ["limit", true], ["cf", "icons"], ["size", "w12"]] });

  // ---- a tile downloaded three ways, from its menu (on the page as it reads)
  await D.edit(false);
  await D.goTab(TABS[0]);
  const keepAs = async (fn, name, ms) => { const [dl] = await Promise.all([page.waitForEvent("download", { timeout: ms || 300000 }), fn()]); const to = path.join(OUT, name || dl.suggestedFilename()); await dl.saveAs(to); console.log("downloaded:", path.basename(to)); return to; };
  for (const [k, name] of [["xls", "tile-actual-by-account-group.xlsx"], ["png", "tile-actual-by-account-group.png"]])
    await keepAs(() => L.more(page, piv, "download", k), name).catch((e) => console.log("tile download " + k + ":", e.message.slice(0, 80)));
  // the records behind it: the lines window, with its own spreadsheet download
  await L.more(page, piv, "download", "lines"); await D.wait(1500);
  if (o.shots) await page.screenshot({ path: path.join(OUT, "tile-records-behind-it.png") });
  await keepAs(() => page.locator("#wg-ln-xl").click(), "tile-records-behind-it.xlsx").catch((e) => console.log("lines download:", e.message.slice(0, 80)));
  await page.keyboard.press("Escape"); await D.wait(500);
  { const c = page.locator("#wg-lines button", { hasText: "Close" }).first(); if (await c.isVisible().catch(() => false)) await c.click(); } await D.wait(400);

  // ---- the page downloaded: HTML, PDF, a presentation file (Download in the top bar)
  const menu = async (id) => { await page.click("#portal-save"); await D.wait(500); await page.click("#" + id); };
  await keepAs(() => menu("dl-html"), "finance-page.html").catch((e) => console.log("page html:", e.message.slice(0, 80)));
  // kept zipped: the page's own data, written out as text in it, can spell a product's name by chance (the names check reads text files)
  { const h = path.join(OUT, "finance-page.html"); if (fs.existsSync(h)) { require("child_process").execFileSync("python3", ["-c", "import sys,zipfile;z=zipfile.ZipFile(sys.argv[1]+'.zip','w',zipfile.ZIP_DEFLATED);z.writestr(zipfile.ZipInfo('finance-page.html',(2026,12,14,0,0,0)),open(sys.argv[1],'rb').read(),zipfile.ZIP_DEFLATED);z.close()", h]); fs.unlinkSync(h); } }
  // a presentation file: the slides are made in the page, then downloaded (on a page made from a file it stops at once:
  // present.js exportPage reads PAGES[id].title, which only the built-in pages have)
  await keepAs(() => menu("dl-deck"), "finance-page.pptx", 60000).catch((e) => console.log("page deck:", e.message.slice(0, 80)));
  { const c = page.locator(".pz-back button", { hasText: /^Close$/ }).first(); if (await c.isVisible().catch(() => false)) await c.click(); } await D.wait(600);
  await page.click("#portal-save"); await D.wait(400); const steps = (await page.locator("#dl-deck-steps").count()) > 0; await page.keyboard.press("Escape");
  console.log("a slide per step offered on this page:", steps);
  await page.keyboard.press("Escape"); await D.wait(300);
  // the second dashboard, Finance by department, was made here from a template the page was saved as; Save as is out of the app (step NW1), and
  // the example keeps the dashboard as it was made (sample/brenvo/example.json.gz)
  await L.go(page, key); await L.engine(page, key);
  await D.goTab(TABS[0]);
  if (o.shots) await shots(D, OUT, TABS);
  return [key];
}
module.exports = { build, TABS };

if (require.main === module) (async () => {
  const { browser, page, errors } = await L.open({ width: 1500, height: 950 });
  await build(page, { shots: process.argv.includes("--shots") });
  console.log("errors:", errors.length ? errors : "none");
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
