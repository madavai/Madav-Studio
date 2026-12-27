// The People dashboards of Brenvo, shaped by hand as a user shapes them: node sample/brenvo/build/people-dashboard.js [--shots]
// One workbook with two sheets (make-people-workbook.py: a person a month, and a person a row) brought in through New dashboard;
// each sheet ticked becomes a dashboard of its own, named "People" and "People roster". On the roster a row is a person: its count
// is named by the file's "Person ID" column ("Persons"). Its story: Plant 2 grew from 216 to 303 people with a hiring wave in July
// and August 2026; 243 joined and 133 left; attrition fell from 16% to 12%.
const path = require("path");
const fs = require("fs");
const L = require("./lib.js");
const { make, shots, Y25, Y26, Q } = require("./dash.js");

const OUT = path.join(L.SHOW, "people");
const BOOK = path.join(__dirname, "people-2026.xlsx");
// People (a person a month)
const HC = "m0", JOINED = "m1", LEFT = "m2", TRAIN = "m3", SICK = "m4", OVER = "m5", SALARY = "m6", ENGAGE = "m7";
const SITE = "d1", COUNTRY = "d2", FUNC = "d3", TEAM = "d4", LEVEL = "d5", CONTRACT = "d6", GENDER = "d7", AGE = "d8";
const TABS = ["Who we are", "Joining and leaving", "Training and engagement"];

// the workbook's two sheets ticked and named in the Bring your figures window -> [people key, roster key]
async function bringBook(page) {
  if (!fs.existsSync(BOOK)) require("child_process").execFileSync("python3", [path.join(__dirname, "make-people-workbook.py")]);
  await L.newDashboard(page);
  await page.setInputFiles("#page-file", BOOK);
  await page.waitForFunction(() => { const b = document.getElementById("page-make"); return b && !b.disabled; }, null, { timeout: 180000 });
  const names = page.locator(".pz-back [data-sheet] input[type=text]");
  await names.nth(0).fill("People"); await names.nth(1).fill("People roster");
  await page.click("#page-make");
  await page.waitForFunction(() => /^#page-/.test(location.hash), null, { timeout: 180000 }); await page.waitForTimeout(3000);
  // the dashboard that opens is the first sheet's; the roster is found by its name (the last page of that name: an earlier page may carry
  // the same title in a long sitting)
  return page.evaluate(() => { const l = PORTAL.shell.pages.list(); const f = (t) => (l.filter((p) => p.title === t).pop() || {}).id; const here = location.hash.slice(1), ro = "page-" + f("People roster"); return [here !== ro ? here : "page-" + f("People"), ro]; });
}

async function build(page, o) {
  o = o || {};
  const [key, roster] = await bringBook(page);
  console.log("two pages:", key, roster);
  await L.go(page, key);
  await L.engine(page, key);
  const D = make(page, key), { T, $ } = D;
  await D.gotIt();
  await D.clear();
  const DEC = (y) => [y + "-12"];

  // ---- Tab 1: Who we are, at the end of 2026
  const sun = await T({ form: "sun", m: HC, by: [SITE, FUNC], title: "People at the end of 2026, by site and function", set: [["f.month", DEC(2026)], ["size", "w6"], ["tall", "high"]] });
  await D.tab(TABS[0], sun);
  await T({ form: "pivot", m: HC, by: [SITE], split: "month", title: "Each site, December 2025 against December 2026", set: [["f.month", ["2025-12", "2026-12"]], ["df", "monyy"], ["top", 8], ["cf", "scale"], ["size", "w6"], ["tall", "high"]] });
  await T({ form: "pie", m: HC, by: [GENDER], title: "Women and men, December 2026", set: [["f.month", DEC(2026)], ["size", "w4"]] });
  await T({ form: "bars", m: HC, by: [AGE], title: "Age bands, December 2026", set: [["f.month", DEC(2026)], ["sort", "name"], ["size", "w4"]] });
  await T({ form: "ring", m: HC, by: [CONTRACT], title: "Contracts, December 2026", set: [["f.month", DEC(2026)], ["size", "w4"]] });
  // a table whose words and figures stand where they read best: text on the left, figures centred
  await T({ form: "table", m: HC, by: [FUNC], title: "Functions at the end of 2026", set: [["f.month", DEC(2026)], ["rank", true], ["align", "l"], ["nalign", "c"], ["cf", "bars"], ["size", "w12"]] });

  // ---- Tab 2: Joining and leaving
  await D.tab(TABS[1]);
  const move = await T({ form: "mix", base: "columns", m: JOINED, by: ["month"], title: "Joined and left, month by month", set: [["f.month", Y26], ["form", "mix"], ["more.0.m", LEFT], ["more.0.as", "columns"], ["more.0.axis", "l"], ["df", "mon"], ["size", "w8"], ["tall", "high"]] });
  await D.note(move, "July and August 2026: 85 people hired at Plant 2 to bring output back. 243 joined in 2026 and 133 left; attrition 12%, against 16% in 2025.");
  await T({ form: "figure", m: JOINED, title: "Joined in 2026", set: [["f.month", Y26], ["size", "w4"], ["say", true]] });
  await T({ form: "line", m: HC, by: ["month"], title: "Headcount, month by month: 1,077 to 1,185 in 2026", set: [["df", "monyy"], ["sc", "fit"], ["size", "w12"], ["tall", "low"]] });
  await T({ form: "columns", m: JOINED, by: [SITE], split: "month", title: "Who joined where, July to September 2026", set: [["f.month", Q(2026, 3)], ["df", "mon"], ["top", 5], ["size", "w6"]] });
  await T({ form: "figure", m: LEFT, title: "Left, 2026 against 2025", set: [["calc", "yoyp"], ["size", "w3"]] });
  await T({ form: "figure", m: HC, title: "Headcount, December 2026 on December 2025", set: [["f.month", ["2025-12", "2026-12"]], ["calc", "yoyp"], ["size", "w3"]] });

  // ---- Tab 3: Training and engagement
  await D.tab(TABS[2]);
  await T({ form: "bars", m: TRAIN, by: [FUNC], title: "Training hours by function, 2026", set: [["f.month", Y26], ["size", "w6"]] });
  await T({ form: "line", m: ENGAGE, by: ["month"], split: SITE, title: "Engagement score by site", set: [["top", 4], ["df", "monyy"], ["sc", "fit"], ["size", "w6"]] });
  await T({ form: "area", m: SICK, by: ["month"], title: "Sick days, month by month", set: [["df", "monyy"], ["size", "w6"]] });
  await T({ form: "bars", m: OVER, by: [SITE], title: "Overtime hours by site, 2026", set: [["f.month", Y26], ["top", 6], ["size", "w6"]] });

  // ---- the roster: a row is a person, counted as "Persons"
  await L.go(page, roster);
  await L.engine(page, roster);
  const R = make(page, roster);
  await R.gotIt(); await R.clear();
  const RSTATUS = "d13", RREASON = "d14", RSITE = "d2", RFUNC = "d4", RLEVEL = "d7", RCON = "d8", RTEN = "m1";
  const p1 = await R.T({ form: "ring", m: "rows", by: [RSTATUS], title: "Persons on the roster: still with us, or left", set: [["size", "w4"]] });
  await R.tab("The roster", p1);
  await R.T({ form: "bars", m: "rows", by: [RREASON], title: "Why people left", set: [[`f.${RSTATUS}`, ["Left"]], ["size", "w4"]] });
  await R.T({ form: "bars", m: RTEN, by: [RFUNC], title: "Years with Brenvo, on average, by function", set: [[`f.${RSTATUS}`, ["Active"]], ["dec", "1"], ["size", "w4"]] });
  await R.T({ form: "columns", m: "rows", by: ["month"], title: "Persons by the month they joined, 2025 and 2026", set: [["f.month", Y25.concat(Y26)], ["df", "monyy"], ["size", "w12"]] });
  await R.T({ form: "pivot", m: "rows", by: [RSITE], split: RLEVEL, title: "Persons still with us: site by level", set: [[`f.${RSTATUS}`, ["Active"]], ["cf", "scale"], ["size", "w12"]] });
  if (o.shots) await shots(R, path.join(OUT, "roster"), ["The roster"]);

  await L.go(page, key); await L.engine(page, key);
  await D.goTab(TABS[0]);
  if (o.shots) await shots(D, OUT, TABS);
  return [key, roster];
}
module.exports = { build, TABS };

if (require.main === module) (async () => {
  const { browser, page, errors } = await L.open({ width: 1500, height: 950 });
  await build(page, { shots: process.argv.includes("--shots") });
  console.log("errors:", errors.length ? errors : "none");
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
