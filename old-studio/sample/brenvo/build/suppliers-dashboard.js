// The Suppliers dashboard of Brenvo, shaped by hand as a user shapes it: node sample/brenvo/build/suppliers-dashboard.js [--shots]
// The deliveries as they stood at the end of November 2026 (make-suppliers-earlier.py) brought in through New dashboard, named
// "Suppliers"; later the full file given with Newer file, every tile staying. A column of the user's own (Add a column: values grouped,
// the supplier countries put together as sourcing regions); the page linked with Production on the column both have (Link with
// another file), its figures counted here; a dashboard of the two made and, being a trial, removed again (Remove this page); the
// Sources window. Its story: the first battery supplier ran 9 to 20 days late from late April to June 2026, with 6% of cells
// rejected; a second battery supplier delivered from July.
const path = require("path");
const fs = require("fs");
const L = require("./lib.js");
const { make, shots, Y26, Q } = require("./dash.js");

const OUT = path.join(L.SHOW, "suppliers");
const ORDERED = "m0", DELIV = "m1", REJ = "m2", VALUE = "m3", LATE = "m4", LEAD = "m5";
const SUP = "d1", SCOUNTRY = "d2", GROUP = "d3", PART = "d4", PLANT = "d5", TRANSPORT = "d7", ONTIME = "d8", INSP = "d9";
const TABS = ["Batteries in 2026", "Every supplier"];
const EARLY = path.join(__dirname, "supplier-deliveries-to-november-2026.xlsx");
const EUROPE = ["Belgium", "Czechia", "Estonia", "Germany", "Italy", "Netherlands", "Poland", "Portugal", "Slovakia", "Spain"], ASIA = ["China", "Japan", "Taiwan", "Vietnam"];

async function build(page, o) {
  o = o || {};
  // the Production page the link needs: made by its own script when this one runs alone
  let prod = o.production;
  if (!prod) prod = await L.bring(page, "production.xlsx", { name: "Production" });
  if (!fs.existsSync(EARLY)) require("child_process").execFileSync("python3", [path.join(__dirname, "make-suppliers-earlier.py")]);
  const key = await L.bring(page, EARLY, { name: "Suppliers", filters: ["Supplier", "Part group", "Plant", "On time"] });
  await L.engine(page, key);
  const D = make(page, key), { T, $ } = D;
  await D.gotIt();
  // Column kinds, after the page is made: days late and the lead time are averages, not sums
  await D.sheetTool("sheet-kinds");
  const was = [];
  for (const c of ["Average days late", "Lead time in days"]) {
    const b = page.locator('#kinds-cols .br-col[data-col="' + c + '"] .br-sg[data-v="avg"]');
    if ((await b.getAttribute("aria-checked")) === "true" || /\bon\b/.test(await b.getAttribute("class"))) was.push(c); else await b.click();
  }
  if (await page.locator("#kinds-use").isEnabled()) { await page.click("#kinds-use"); await D.wait(3000); await L.engine(page, key); }
  else { console.log("column kinds: already averaged:", was.join(", ")); await D.btn("Cancel"); }
  await D.clear();

  // ---- a newer file: the full year, December included, as the month closes (before the tiles: a tile's own filter can only tick the
  // months the data holds)
  const [fc] = await Promise.all([page.waitForEvent("filechooser"), D.sheetTool("sheet-newer")]);
  await fc.setFiles(path.join(L.FILES, "supplier-deliveries.xlsx")); await D.wait(4000);
  if (process.env.DBG) await page.screenshot({ path: process.env.DBG + "/newer.png" });
  await Promise.all([page.waitForEvent("load", { timeout: 60000 }).catch(() => {}), page.click("#upload-use")]);
  await D.wait(3000); await L.engine(page, key); await D.gotIt(); await D.clear();
  console.log("rows after the newer file:", await $("return (r.textContent.match(/[\\d,]+ records|[\\d,]+ deliveries/i) || [''])[0];"));

  // ---- a column of the user's own: the supplier countries put together as sourcing regions
  await D.sheetTool("sheet-column");
  await page.fill("#col-name", "Sourcing region");
  await page.selectOption("#col-of", SCOUNTRY); await D.wait(400);
  for (const [name, list] of [["Europe", EUROPE], ["Asia", ASIA]]) {
    for (const c of list) await page.click('#col-vals .pt-val[data-v="' + c + '"]');
    await page.fill("#col-group", name); await page.click("#col-group-make"); await D.wait(300);
  }
  await page.click("#col-add"); await D.wait(3000); await L.engine(page, key);
  await D.clear();
  const A = await page.evaluate((k) => PORTAL.kpiLive.eng[k].about({}, true), key);
  const REGION = (A.dims.find((x) => x[1] === "Sourcing region") || [])[0];

  // ---- Tab 1: Batteries in 2026
  const bat = [`f.${GROUP}`, ["Battery"]];
  const late = await T({ form: "line", m: LATE, by: ["month"], split: SUP, title: "Days late, battery suppliers, month by month", set: [bat, ["f.month", Y26], ["df", "mon"], ["dec", "1"], ["size", "w8"], ["tall", "high"]] });
  await D.tab(TABS[0], late);
  await D.note(late, "The first battery supplier ran 9 to 20 days late from late April to June 2026. A second supplier delivered from July; both were on time by the autumn.");
  await T({ form: "bars", m: "rows", by: [ONTIME], title: "Deliveries on time, 2026", set: [["f.month", Y26], ["size", "w4"], ["tall", "high"]] });
  await T({ form: "line", m: REJ, by: ["month"], split: SUP, title: "Battery cells rejected, as a share of those delivered", set: [bat, ["f.month", Y26], ["mb", DELIV], ["op", "pct"], ["uname", "Rejected"], ["unit", "%"], ["dec", "1"], ["df", "mon"], ["size", "w8"]] });
  await T({ form: "figure", m: REJ, title: "Cells rejected, May and June 2026", set: [bat, ["f.month", ["2026-05", "2026-06"]], ["mb", DELIV], ["op", "pct"], ["uname", "Rejected"], ["unit", "%"], ["dec", "1"], ["target", 2], ["limit", true], ["size", "w4"], ["say", true]] });
  await T({ form: "whisker", base: "bars", m: LATE, by: [GROUP, SUP], title: "Days late: the spread in each part group, 2026", set: [["f.month", Y26], ["size", "w12"]] });

  // ---- Tab 2: Every supplier
  await D.tab(TABS[1]);
  await T({ form: "table", m: VALUE, by: [SUP], title: "The suppliers by value in 2026", set: [["f.month", Y26], ["top", 15], ["rank", true], ["nf", "k"], ["cf", "bars"], ["size", "w6"], ["tall", "high"]] });
  await T({ form: "treemap", m: VALUE, by: [GROUP, PART], title: "What was bought, by part group and part", set: [["f.month", Y26], ["nf", "mil"], ["size", "w6"], ["tall", "high"]] });
  if (REGION) await T({ form: "ring", m: VALUE, by: [REGION], title: "Bought in Europe and in Asia, 2026", set: [["f.month", Y26], ["nf", "mil"], ["size", "w4"]] });
  await T({ form: "bars", m: "rows", by: [INSP], title: "What inspection found, 2026", set: [["f.month", Y26], ["size", "w4"]] });
  await T({ form: "bars", m: LEAD, by: [TRANSPORT], title: "Lead time in days, by transport", set: [["f.month", Y26], ["dec", "1"], ["size", "w4"]] });
  await T({ form: "heat", m: LATE, by: [SUP], split: "month", title: "Days late, supplier by month, 2026", set: [["f.month", Y26], ["top", 12], ["dec", "1"], ["df", "mon"], ["size", "w12"]] });

  // ---- Link with another file: Production, on the plant both have; its figures counted here
  await D.sheetTool("sheet-link");
  const pv = await page.evaluate(() => [...document.querySelectorAll("#link-to option")].map((x) => [x.value, x.textContent]));
  const pr = pv.find((x) => x[1] === "Production"); if (pr) await page.selectOption("#link-to", pr[0]); await D.wait(400);
  const mine = await page.evaluate(() => [...document.querySelectorAll("#link-a option")].map((x) => [x.value, x.textContent]));
  const theirs = await page.evaluate(() => [...document.querySelectorAll("#link-b option")].map((x) => [x.value, x.textContent]));
  await page.selectOption("#link-a", mine.find((x) => x[1] === "Plant")[0]); await D.wait(300);
  await page.selectOption("#link-b", theirs.find((x) => x[1] === "Plant")[0]); await D.wait(300);
  console.log("link:", await page.evaluate(() => (document.querySelector(".pz-back .mt-msg") || {}).textContent));
  await page.click("#link-add"); await D.wait(3000); await L.engine(page, key);
  const A2 = await page.evaluate((k) => PORTAL.kpiLive.eng[k].about({}, true), key);
  const BUILT = (A2.measures.find((x) => /Units built/.test(x[1])) || [])[0];
  console.log("linked measures:", A2.measures.filter((x) => !/^m\d+$|^rows$|^fc/.test(x[0])).map((x) => x.join("=")).join(", "));
  if (BUILT) { await D.goTab(TABS[1]); await T({ form: "bars", m: VALUE, by: [PLANT], title: "Parts bought for each bicycle built, by plant", set: [["per", BUILT], ["uname", "Parts per bicycle"], ["unit", "EUR"], ["dec", "0"], ["size", "w12"], ["tall", "low"]] }); }

  // ---- a dashboard of the two, tried and removed again (Remove this page: click twice)
  await D.sheetTool("sheet-link");
  const pv2 = await page.evaluate(() => [...document.querySelectorAll("#link-to option")].map((x) => [x.value, x.textContent]));
  const pr2 = pv2.find((x) => x[1] === "Production"); if (pr2) await page.selectOption("#link-to", pr2[0]); await D.wait(300);
  await Promise.all([page.waitForEvent("load", { timeout: 60000 }).catch(() => {}), page.click("#link-new")]);
  await D.wait(4000);
  const two = await page.evaluate(() => location.hash.slice(1));
  console.log("a dashboard of the two:", two);
  if (o.shots) { await page.mouse.move(750, 5); await D.wait(2500); await page.screenshot({ path: path.join(OUT, "dashboard-of-the-two-made.png"), fullPage: false }).catch(() => {}); }
  if (/^page-/.test(two) && two !== key) {
    const R2 = "PORTAL.shell.hosts.sheet.shadowRoot";
    await page.waitForFunction((R) => { const r = eval(R); return r && r.getElementById("sheet-remove"); }, R2, { timeout: 60000 });
    await page.locator("#sheet-remove").click(); await D.wait(500);
    await page.locator("#sheet-remove").click(); await D.wait(3000);
    console.log("removed, now at:", await page.evaluate(() => location.hash));
  }
  await L.go(page, key); await L.engine(page, key);

  // ---- the Sources window
  if (o.shots) {
    require("fs").mkdirSync(OUT, { recursive: true });
    await D.sheetTool("sheet-sources"); await D.wait(800);
    await page.screenshot({ path: path.join(OUT, "sources.png") });
    await D.btn("Close").catch(() => page.keyboard.press("Escape"));
  }
  await D.clear();
  await D.goTab(TABS[0]);
  if (o.shots) await shots(D, OUT, TABS);
  return key;
}
module.exports = { build, TABS };

if (require.main === module) (async () => {
  const { browser, page, errors } = await L.open({ width: 1500, height: 950 });
  await build(page, { shots: process.argv.includes("--shots") });
  console.log("errors:", errors.length ? errors : "none");
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
