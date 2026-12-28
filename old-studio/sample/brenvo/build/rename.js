// The fictional company's new name, Brenvo (the owner, 19 December 2026: "I just realized Norvelo is an already existing company";
// chosen: the name Brenvo, "Green lead, blue accent"). By clicks only, on what the backup names the old name with:
//   1. the design theme: Settings > Design themes > Manage themes…, its row's Rename, then Edit this theme: its name, its colours (brand
//      green #33C74F and accent blue #3285F4 from the owner's updated logos, a deep green for dark grounds), the words on its main page;
//   2. the deck "Annual performance review 2026": every slide of the strip, each text that names the old name typed again;
//   3. the How to: each note that names it (three dots > Change the note) and the text on "Put it on a website" typed again; both saved
//      views saved again;
//   4. People: the tile "Years with ..., on average, by function" named again (three dots > Change, its title).
// Read only by evaluate: the tiles' notes and words, to know what to type.
const L = require("./lib.js");
const E = require("./editor.js");
const NC = require("./newcaps.js");
const HA = require("./howto-all.js");
const { make } = require("./dash.js");

const OLD = /Norvelo/g, OLDCAPS = /NORVELO/g;
const swap = (s) => s.replace(OLD, "Brenvo").replace(OLDCAPS, "BRENVO");
const COLOURS = { brand: "#33C74F", ink: "#3285F4", deep: "#155E2B" };
const wait = (page, ms) => page.waitForTimeout(ms);
const byTitle = (page, t) => page.evaluate((t) => { const x = PORTAL.shell.pages.list().filter((p) => p.title === t).pop(); return x ? "page-" + x.id : null; }, t);

// every text on the editing screen's slide area (not the strip's thumbnails) that names the old name, typed again
async function retypeShown(page, where) {
  for (let round = 0; round < 6; round++) {
    const hit = await page.evaluate(() => {
      const all = [], walk = (r) => { r.querySelectorAll("*").forEach((n) => { if (n.classList && n.classList.contains("pz-tx") && /norvelo/i.test(n.textContent || "")) all.push(n); if (n.shadowRoot) walk(n.shadowRoot); }); };
      walk(document);
      const overs = []; const w2 = (r) => { r.querySelectorAll(".ed-over").forEach((n) => overs.push(n.getBoundingClientRect())); r.querySelectorAll("*").forEach((n) => { if (n.shadowRoot) w2(n.shadowRoot); }); }; w2(document);
      const area = overs.filter((o) => o.width > 600)[0]; if (!area) return null;
      for (const n of all) { const x = n.getBoundingClientRect(); if (x.width > 20 && x.left >= area.left - 2 && x.right <= area.right + 2 && x.top >= area.top - 2 && x.bottom <= area.bottom + 2) return { x: x.left, y: x.top, w: x.width, h: x.height, t: n.textContent }; }
      return null;
    });
    if (!hit) return;
    const now = swap(hit.t.replace(/\s+/g, " ").trim());
    await page.mouse.click(hit.x + Math.min(10, hit.w / 2), hit.y + hit.h / 2); await wait(page, 500);
    await page.mouse.click(hit.x + Math.min(10, hit.w / 2), hit.y + hit.h / 2); await wait(page, 500);
    await page.keyboard.press("Control+a"); await page.keyboard.type(now, { delay: 2 });
    await page.keyboard.press("Escape"); await wait(page, 400); await page.keyboard.press("Escape"); await wait(page, 700);
    console.log(where + ": " + now);
  }
  L.CANNOT.push(["the rename", where, "a text still names the old name after six tries"]);
}

async function theme(page) {
  E.page = page;
  await L.edit(page, false);
  await page.click("#portal-settings"); await wait(page, 400);
  await page.click("#set-company"); await wait(page, 300);
  await page.click("#set-company-manage"); await wait(page, 800);
  const row = page.locator("#th-win li.th-row", { hasText: /Norvelo/ }).first();
  if (!(await row.count())) { L.CANNOT.push(["the rename", "the design theme", "no theme named Norvelo in Manage themes"]); return; }
  await row.locator("button.th-ren").click(); await wait(page, 300);
  const inp = row.locator('input[type="text"]'); await inp.fill("Brenvo"); await inp.press("Enter"); await wait(page, 600);
  await page.locator("#th-win li.th-row", { hasText: /Brenvo/ }).first().locator("button.th-edit").click(); await wait(page, 3000);
  await E.field("#ed-title", "Brenvo");
  await E.colour("#ed-c-brand", COLOURS.brand);
  await E.colour("#ed-c-ink", COLOURS.ink);
  await E.colour("#ed-c-deep", COLOURS.deep);
  await E.none();
  await retypeShown(page, "the theme's main page");
  await page.click("#ed-done"); await wait(page, 1500);
  const left = page.locator("#th-win button", { hasText: /^Close$/ }).first(); if (await left.isVisible().catch(() => false)) { await left.click(); await wait(page, 500); }
  console.log("themes:", JSON.stringify(await page.evaluate(() => PORTAL.shell.themes.list())).slice(0, 300));
}

async function deck(page) {
  const key = await page.evaluate(() => { const d = PORTAL.shell.decks.list().find((x) => /Annual performance review/.test(x.title)); return d ? "deck-" + d.id : ""; });
  await page.setViewportSize({ width: 1920, height: 1080 }); await wait(page, 1200);
  await L.go(page, key); await L.edit(page, true); await wait(page, 1500);
  const n = await page.locator("#ed-strip li button.ed-th").count();
  for (let i = 0; i < n; i++) {
    const th = page.locator("#ed-strip li button.ed-th").nth(i); await th.scrollIntoViewIfNeeded(); await th.click(); await wait(page, 1300);
    const name = (await page.locator("#ed-strip li").nth(i).innerText().catch(() => "")).replace(/\s+/g, " ").trim().slice(0, 40);
    await retypeShown(page, "slide " + (i + 1) + " (" + name + ")");
  }
  await L.edit(page, false); await page.setViewportSize({ width: 1500, height: 950 }); await wait(page, 800);
}

// a tile of the page shown: each tab clicked until it shows
async function show(page, D, id) {
  const tabs = [""].concat(await page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.map((n) => n.getAttribute("data-tab"))));
  for (const t of tabs) { if (await page.locator('[data-wg="' + id + '"]:visible').count()) return true; await D.goTab(t); await wait(page, 600); }
  return !!(await page.locator('[data-wg="' + id + '"]:visible').count());
}
const named = (page, key) => page.evaluate((key) => PORTAL.kpiLive.eng[key].list().map((x) => ({ id: x.kpi ? x.kpi.id : x.id, name: x.name || "", memo: x.kpi && x.kpi.memo || "", words: x.ob && x.ob.paras ? x.ob.paras.map((p) => p.t || "").join("\n") : "" })).filter((x) => /norvelo/i.test(x.name + x.memo + x.words)), key);

async function howto(page) {
  const key = await byTitle(page, "How to"); await L.go(page, key); await L.engine(page, key);
  const D = make(page, key);
  for (const x of await named(page, key)) {
    await D.edit(false);
    if (!(await show(page, D, x.id))) { L.CANNOT.push(["the rename", "How to: " + (x.name || x.id), "not shown on any tab"]); continue; }
    if (/norvelo/i.test(x.memo)) { await D.note(x.id, swap(x.memo)); console.log("How to, note:", x.name); }
    if (/norvelo/i.test(x.words)) { await D.edit(true); await show(page, D, x.id); await NC.typeOn(page, D, x.id, swap(x.words.replace(/\s+/g, " ").trim())); await D.edit(false); console.log("How to, text:", x.words.slice(0, 50)); }
  }
  await howtoTexts(page, key, D);
  const left = await named(page, key); console.log("How to tiles still naming the old name:", left.length);
  await HA.views(page);
}
async function howtoTexts(page, key, D) {
  // the texts, found by what they show (their words are not in the engine's list): each tab, each text tile that shows the old name
  await D.edit(true);
  const tabs = await page.locator(".wg-tab[data-tab]").evaluateAll((ns) => ns.map((n) => n.getAttribute("data-tab")));
  for (const tab of tabs) {
    await D.goTab(tab); await wait(page, 900);
    const ids = await page.locator("[data-wg]:visible").evaluateAll((ns) => ns.filter((n) => n.classList.contains("wg-text") && /norvelo/i.test(n.innerText || "")).map((n) => [n.getAttribute("data-wg"), n.innerText]));
    for (const [id, said] of ids) {      // chosen by a first click (the right pane opens and the text moves), measured again, opened by a second click
      const now = swap(said.replace(/\s+/g, " ").trim()), t = page.locator('[data-wg="' + id + '"] .pz-tx').first();
      await t.scrollIntoViewIfNeeded(); await wait(page, 500);
      let b = await t.boundingBox(); await page.mouse.click(b.x + 40, b.y + 10); await wait(page, 800);
      await t.scrollIntoViewIfNeeded(); await wait(page, 500);
      b = await t.boundingBox(); await page.mouse.click(b.x + 40, b.y + 10); await wait(page, 600);
      await page.keyboard.press("Control+a"); await page.keyboard.type(now, { delay: 1 }); await page.keyboard.press("Escape"); await wait(page, 1500);
      const reads = (await t.innerText()).replace(/\s+/g, " ").trim();
      console.log("How to, text on " + tab + ":", reads === now ? "typed" : "CHECK, reads: " + reads.slice(0, 120));
      if (/norvelo/i.test(reads)) L.CANNOT.push(["the rename", "How to: a text on " + tab, "still reads the old name"]);
    }
  }
  await D.edit(false);
}

async function people(page) { for (const t of ["People", "People roster"]) await retitle(page, t); }
async function retitle(page, title) {
  const key = await byTitle(page, title); await L.go(page, key); await L.engine(page, key);
  const D = make(page, key);
  for (const x of await named(page, key)) {
    await D.edit(false);
    if (!(await show(page, D, x.id))) { L.CANNOT.push(["the rename", "People: " + x.name, "not shown on any tab"]); continue; }
    if (!(await L.more(page, x.id, "change"))) { L.CANNOT.push(["the rename", "People: " + x.name, "its three dots offered no Change"]); continue; }
    await wait(page, 1500);
    const f = page.locator("section.pn-sec:has(#ed-dt-title) button.pn-fold").first();
    if ((await f.count()) && (await f.getAttribute("aria-expanded")) === "false") { await f.click(); await wait(page, 600); }
    const t = page.locator("#ed-dt-title").first(); await t.fill(swap(x.name)); await t.press("Tab"); await wait(page, 900);
    await page.keyboard.press("Escape"); await wait(page, 400); await D.edit(false);
    if (/norvelo/i.test(x.memo)) await D.note(x.id, swap(x.memo));
    console.log(title + ":", swap(x.name));
  }
}

async function run(page) {
  await theme(page);
  await deck(page);
  await howto(page);
  await people(page);
}
// rename2: what the first run left (the How to's text on "Put it on a website", found by its class; the roster's tile), a short part
async function rest(page) {
  const key = await byTitle(page, "How to"); await L.go(page, key); await L.engine(page, key);
  await howtoTexts(page, key, make(page, key)); await HA.views(page);
  await retitle(page, "People roster");
  console.log("could not:", JSON.stringify(L.CANNOT));
}
module.exports = { run, rest, theme, deck, howto, people, COLOURS };
