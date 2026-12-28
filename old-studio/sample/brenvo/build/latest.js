// The example brought up to the latest main (the owner, 17 December 2026: "Main has moved a lot. Can you update the how-to, your
// dashboards, and presentation with the latest main?"). Nothing is made again: what the latest app changed is put right by clicks,
// and every picture and file of the showcase is taken again on it.
//   parts of all-dashboards.js: latestpage (the How to's words that the app outgrew), latestshots (every dashboard, every tab),
//   latestdeck (the annual review: each slide as the show draws it and in the editing screen, its presentation files and PDF)
const fs = require("fs");
const path = require("path");
const L = require("./lib.js");
const { make, shots, top, unfocus, slug } = require("./dash.js");

const byTitle = (page, t) => page.evaluate((t) => { const x = PORTAL.shell.pages.list().filter((p) => p.title === t).pop(); return x ? "page-" + x.id : null; }, t);
const words = (page, id) => page.evaluate((id) => { let o = ""; const walk = (r) => { r.querySelectorAll('[data-wg="' + id + '"]').forEach((n) => { if (n.offsetParent && !o) o = n.innerText; }); r.querySelectorAll("*").forEach((e) => { if (e.shadowRoot) walk(e.shadowRoot); }); }; walk(document); return o; }, id);

// The page: the editing screen has no tab strip on the left any more; a tab is added with + Tab beside the tabs over the page and
// renamed by a double click on its name (seen on the latest main). The paragraph is typed again on the text itself (a click opens it
// for typing; all its words chosen; the new words typed)
const OLD = "Tabs: Edit > + Tab in the strip on the left, its name typed, Enter; a tile moves there with three dots > Move to a tab; a double click on a tab in the strip renames it.";
const NEW = "Tabs: + Tab beside the tabs over the page, its name typed, Enter; a tile moves there with three dots > Move to a tab; a double click on a tab's name renames it.";
async function pageWords(page) {
  const key = await byTitle(page, "How to"); await L.go(page, key); await L.engine(page, key);
  const D = make(page, key);
  await D.edit(false); await D.goTab("The page");
  const ids = await L.shownIds(page);
  let tid = null, was = "";
  for (const id of ids) { const w = await words(page, id); if (w.indexOf("Tabs: Edit > + Tab") >= 0) { tid = id; was = w.trim(); } }
  if (!tid) { console.log("the tabs sentence is not on The page (already put right?)"); return; }
  const now = was.replace(OLD, NEW);
  if (now === was) { console.log("the sentence reads differently:", was.slice(0, 200)); return; }
  await D.edit(true); await D.goTab("The page");
  const b = await D.box(tid);
  await page.mouse.click(b.x + b.w / 2, b.y + b.h / 2); await page.waitForTimeout(500);      // the first click chooses it, the second opens it for typing
  await page.mouse.click(b.x + b.w / 2, b.y + b.h / 2); await page.waitForTimeout(500);
  await page.keyboard.press("Control+a"); await page.waitForTimeout(200);
  await page.keyboard.type(now, { delay: 1 });
  await page.keyboard.press("Escape"); await page.waitForTimeout(800);
  await D.edit(false); await D.goTab("The page");
  const after = (await words(page, tid)).trim();
  console.log(after === now ? "The page's tabs sentence put right" : "CHECK: the text now reads: " + after.slice(0, 300));
  if (after !== now) L.CANNOT.push(["How to", "The page's tabs sentence", "typed again but reads: " + after.slice(0, 200)]);
}

// every dashboard, every tab that holds tiles, into its folder (the first tab also dark and at phone width), the page opened again first
const FOLDERS = { Sales: "sales", Service: "service", Finance: "finance", Production: "production", Marketing: "marketing", Suppliers: "suppliers",
  People: "people", "People roster": "people/roster", "Finance by department": "finance/from-the-template", "Executive overview": "executive", "How to": "how-to" };
async function allShots(page) {
  await page.reload(); await page.waitForTimeout(3000); const no = page.locator("#tour-no"); if (await no.isVisible().catch(() => false)) await no.click();
  for (const [title, dir] of Object.entries(FOLDERS)) {
    const key = await byTitle(page, title); if (!key) { console.log("no dashboard", title); continue; }
    await L.go(page, key); await L.engine(page, key);
    const D = make(page, key); await D.edit(false);
    const all = await page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.filter((n) => n.offsetParent).map((n) => n.getAttribute("data-tab")));
    const tabs = [];
    for (const t of all.length ? all : [""]) { if (t) await D.goTab(t); if ((await L.shownIds(page)).length) tabs.push(t); }
    const out = path.join(L.SHOW, dir);
    // the pictures of the tabs, taken again (the other pictures of the folder, each of one click, stay as they were)
    fs.readdirSync(out).filter((f) => /^\d-.*\.png$/.test(f)).forEach((f) => fs.unlinkSync(path.join(out, f)));
    await shots(D, out, tabs);
    console.log(title + ":", tabs.map((t) => t || "page").join(" | "));
  }
}

// the annual review on the latest app: the show slide by slide, slides 3 and 8 mid-build, each slide in the editing screen, the two
// presentation files and the PDF report, as annual-review.js made them
async function deck(page) {
  const OUT = path.join(L.SHOW, "annual-review"), wait = (ms) => page.waitForTimeout(ms);
  const key = await page.evaluate(() => { const d = PORTAL.shell.decks.list().find((x) => /Annual performance review/.test(x.title)); return d ? "deck-" + d.id : ""; });
  await page.setViewportSize({ width: 1920, height: 1080 }); await wait(1500);
  await L.go(page, key); await wait(2500);
  // each slide in the editing screen: its thumbnail in the slide strip clicked
  await L.edit(page, true); await wait(1500);
  const th = page.locator("#ed-strip li button.ed-th");
  const n = await th.count(); console.log("slides in the strip:", n);
  for (let i = 0; i < n; i++) { await th.nth(i).click(); await wait(1500); await page.mouse.move(1910, 1070); await wait(500); await page.screenshot({ path: path.join(OUT, "ed-" + String(i + 1).padStart(2, "0") + ".png") }); }
  if (n) { await th.nth(0).click(); await wait(1000); await page.screenshot({ path: path.join(OUT, "editor.png") }); }
  await L.edit(page, false); await wait(1200);
  // the show from the cover
  await page.click("#portal-present"); await wait(3000);
  const sig = () => page.evaluate(() => { const l = document.querySelector(".pz-label"); return (l ? l.textContent + "|" + l.title : "") + "|" + location.hash; });
  const names = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "A1"];
  for (let k = 0; k < names.length; k++) {
    await page.mouse.move(1900, 1070); await wait(4500);
    if (names[k] === "08") { await page.screenshot({ path: path.join(OUT, "show-build-08.png") }); await wait(14000); }
    if (names[k] === "04") { for (const q of [[3.76, 3.36], [6.16, 2.41]]) { await page.mouse.click(q[0] * 192, q[1] * 192); await wait(800); } await page.mouse.move(1900, 1070); await wait(800); }
    await page.screenshot({ path: path.join(OUT, names[k] + ".png") });
    if (names[k] === "03") { for (let j = 0; j < 3; j++) { await page.keyboard.press("ArrowRight"); await wait(1500); } await page.screenshot({ path: path.join(OUT, "show-build-03.png") }); }
    if (k === names.length - 1) break;
    const was = await sig(); let guard = 0;
    while ((await sig()) === was && guard++ < 9) { await page.keyboard.press("ArrowRight"); await wait(900); }
  }
  await page.keyboard.press("Escape"); await wait(1500);
  if ((await page.evaluate(() => location.hash.slice(1))) !== key) await L.go(page, key);
  // Download: the presentation file, a slide per step, the PDF report
  const close = async () => { const c = page.locator(".pz-back button", { hasText: /^Close$/ }).first(); if (await c.isVisible().catch(() => false)) await c.click(); await wait(600); };
  const down = async (to, steps) => {
    await page.click("#portal-save"); await wait(900);
    await page.click("#dl-as-deck"); await wait(300);
    if (steps) await page.click("#dl-steps-each").catch(() => console.log("no slide-per-step choice"));
    const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 300000 }), page.click("#dl-go")]);
    await dl.saveAs(to); console.log("presentation file:", path.basename(to), (fs.statSync(to).size / 1048576).toFixed(2) + " MB");
    await wait(1500); await close();
  };
  await down(path.join(OUT, "annual-review-2026.pptx"), false);
  await down(path.join(OUT, "annual-review-2026-a-slide-per-step.pptx"), true);
  await page.click("#portal-save"); await wait(900);
  await page.click("#dl-as-pdf"); await wait(300); await page.click("#dl-go");
  const rep = await page.waitForFunction(() => { const f = [...document.querySelectorAll("iframe")].find((x) => (x.getAttribute("srcdoc") || "").length > 1000); return f ? f.getAttribute("srcdoc") : null; }, null, { timeout: 300000, polling: 1000 });
  const pr = await page.context().newPage(); await pr.setContent(await rep.jsonValue(), { waitUntil: "load" }); await wait(2500);
  await pr.pdf({ path: path.join(OUT, "annual-review-2026.pdf"), landscape: true, printBackground: true, format: "A4" }); await pr.close();
  console.log("PDF report:", (fs.statSync(path.join(OUT, "annual-review-2026.pdf")).size / 1048576).toFixed(2) + " MB");
  await close();
  await page.setViewportSize({ width: 1500, height: 950 }); await wait(1000);
}
// slide 12's words, written against the old budget of 156.3 million (16 December's number check fixed the dashboards only): against the
// plan of 150 million the second quarter of 2026 reached 90.7% of its budget (36.8 against 40.6 million; finance.xlsx); the third and
// fourth were above it, so "closed the gap" holds. Each typed on the slide in its editing screen: a click chooses it, a second opens
// it for typing, all its words chosen and typed again
const SLIDE12 = [["Q2 revenue was 13% under budget", "Q2 revenue was 9% under budget"],
  ["The second quarter reached 87% of budget; the third and fourth closed the gap.", "The second quarter reached 91% of budget; the third and fourth closed the gap."]];
async function deckWords(page) {
  const key = await page.evaluate(() => { const d = PORTAL.shell.decks.list().find((x) => /Annual performance review/.test(x.title)); return d ? "deck-" + d.id : ""; });
  await page.setViewportSize({ width: 1920, height: 1080 }); await page.waitForTimeout(1200);
  await L.go(page, key); await L.edit(page, true); await page.waitForTimeout(1500);
  // the slide named "Money" in the strip (the show counts it as 12, the cover being 1)
  await page.locator("#ed-strip li").filter({ has: page.locator(".ed-tn", { hasText: /^\s*Money\s*$/ }) }).locator("button.ed-th").first().click(); await page.waitForTimeout(1500);
  for (const [was, now] of SLIDE12) {
    // the text as the canvas draws it (read only): of the copies that hold these words (the strip's thumbnail, a layer of the page
    // behind), the one that lies whole inside the editing screen's slide area
    const b = await page.evaluate((was) => {
      const all = [], walk = (r) => { r.querySelectorAll("*").forEach((n) => { if (n.classList && n.classList.contains("pz-tx") && (n.textContent || "").indexOf(was) >= 0) all.push(n); if (n.shadowRoot) walk(n.shadowRoot); }); };
      walk(document);
      const overs = []; const w2 = (r) => { r.querySelectorAll(".ed-over").forEach((n) => overs.push(n.getBoundingClientRect())); r.querySelectorAll("*").forEach((n) => { if (n.shadowRoot) w2(n.shadowRoot); }); }; w2(document);
      const area = overs.filter((o) => o.width > 600)[0]; if (!area) return null;
      const hit = all.map((n) => n.getBoundingClientRect()).find((x) => x.width > 200 && x.left >= area.left - 2 && x.right <= area.right + 2 && x.top >= area.top - 2 && x.bottom <= area.bottom + 2);
      return hit ? { x: hit.left, y: hit.top, width: hit.width, height: hit.height } : null;
    }, was);
    if (!b) { console.log("not on the slide:", was); continue; }
    await page.mouse.click(b.x + 10, b.y + b.height / 2); await page.waitForTimeout(500);
    await page.mouse.click(b.x + 10, b.y + b.height / 2); await page.waitForTimeout(500);
    await page.keyboard.press("Control+a"); await page.keyboard.type(now, { delay: 2 });
    await page.keyboard.press("Escape"); await page.waitForTimeout(400); await page.keyboard.press("Escape"); await page.waitForTimeout(600);
    await page.mouse.click(960, 1050); await page.waitForTimeout(800);
    const ok = await page.locator(".pz-tx", { hasText: now }).count();
    console.log(ok ? "slide 12: " + now : "CHECK slide 12, not found after typing: " + now);
    if (!ok) L.CANNOT.push(["the annual review", "slide 12", "typed but not found: " + now]);
  }
  await L.edit(page, false); await page.setViewportSize({ width: 1500, height: 950 }); await page.waitForTimeout(800);
}
// the text made in the chart window: since main #316 (OL-2, words and pictures as one) the app keeps it as a text box, and its Text
// stands as the box's own alignment (its paragraphs centred, seen on #317): the pair is drawn, so it leaves the list of what is kept but
// not drawn (feature-matrix.js reads the box's alignment too); its note still says what shows. The page's picture taken again
async function textNote(page, state) {
  const key = await byTitle(page, "How to"); await L.go(page, key); await L.engine(page, key);
  const f = path.join(state, "not-offered.json"), r = JSON.parse(fs.readFileSync(f, "utf8"));
  fs.writeFileSync(f, JSON.stringify(r.filter((x) => !(x.form === "text" && x.feature === "Text stands")), null, 1));
  await page.reload(); await page.waitForTimeout(3000); const no = page.locator("#tour-no"); if (await no.isVisible().catch(() => false)) await no.click();
  await L.go(page, key); await L.engine(page, key); const D = make(page, key); await D.edit(false); await D.goTab("The page");
  await top(page); await page.mouse.move(750, 5, { steps: 4 }); await unfocus(page); await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(L.SHOW, "how-to", "8-the-page.png"), fullPage: true });
}
// main of 19 December 2026 (#434): Download no longer offers "This page, information only", and the Add pill offers ten kinds. The
// How to's two texts that said otherwise are typed again on the texts themselves (Edit; a click chooses the text, a second opens it
// for typing; all its words chosen and typed over): the first now teaches "Put it on a website" (a tile's three dots, new on main)
const TODAY = [
  ["Download > This page, information only.", "Put it on a website (a tile's three dots). When to use it: the dealer portal shows Brenvo's revenue against the plan, live, beside the dealers' own news. Shows: one chart, alive, on any web page, with the newest figures. How: a tile's three dots > Put it on a website; its code pasted into the web page. It needs the app's web address."],
  ["Add, the pill at the foot of the page.", "Add, the pill at the foot of the page. When to use it: while reading, the sales head adds a text or a chart without looking for Edit first. Shows: the insert bar's choices: Text, Shape, Table, Chart, Blocks, Steps, Controller, Picture, Icon and Hand. How: Add at the foot of the page, then the kind."],
];
async function todayWords(page) {
  const key = await byTitle(page, "How to"); await L.go(page, key); await L.engine(page, key);
  const D = make(page, key), TAB = "Gathering and arranging";
  for (const [starts, now] of TODAY) {
    await D.edit(false); await D.goTab(TAB);
    let id = null; for (const x of await L.shownIds(page)) if ((await words(page, x)).replace(/\s+/g, " ").trim().indexOf(starts) === 0) id = x;
    if (!id) { console.log("no text starting:", starts); continue; }
    await D.edit(true); await D.goTab(TAB);
    let ok = false;
    for (let k = 0; k < 3 && !ok; k++) {
      let b = await D.box(id);
      if (b.y > 500 || b.y < 80) { await page.mouse.move(700, 450); await page.mouse.wheel(0, b.y - 300); await page.waitForTimeout(600); const r = await page.locator('[data-wg="' + id + '"]:visible').first().boundingBox(); b = { x: r.x, y: r.y, w: r.width, h: r.height }; }
      await page.mouse.click(b.x + 40, b.y + Math.min(26, b.h / 2)); await page.waitForTimeout(900);
      // the first click opens the right pane, which narrows the canvas and moves the text: measured again before the second click
      const r2 = await page.locator('[data-wg="' + id + '"]:visible').first().boundingBox();
      await page.mouse.click(r2.x + 40, r2.y + Math.min(26, r2.height / 2)); await page.waitForTimeout(600);
      await page.keyboard.press("Control+a"); await page.keyboard.type(now, { delay: 1 }); await page.keyboard.press("Escape"); await page.waitForTimeout(1500);
      ok = (await words(page, id)).replace(/\s+/g, " ").trim() === now;
    }
    console.log(ok ? "typed: " + now.slice(0, 50) : "CHECK: " + (await words(page, id)).slice(0, 120));
    if (!ok) L.CANNOT.push(["How to", "a text", "typed but reads otherwise: " + now.slice(0, 60)]);
  }
  await D.edit(false);
}
module.exports = { pageWords, allShots, deck, deckWords, textNote, todayWords };
