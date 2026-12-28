// What every dashboard script of this folder shares, as a user works a dashboard made from a file: its tabs, notes, texts typed on
// their tiles, the filters' pills, Compare, saved views, the windows of the page's own tools (Add a column, Link with another
// file, Column kinds, Sources, Save as a template), and the screenshots (each tab light, the first dark and at phone width).
// Every click goes to a control a user sees; nothing here writes the browser's storage or puts markup into the page.
const path = require("path");
const fs = require("fs");
const L = require("./lib.js");

const MONTHS = (y) => Array.from({ length: 12 }, (_, i) => y + "-" + String(i + 1).padStart(2, "0"));
const Y25 = MONTHS(2025), Y26 = MONTHS(2026);
const Q = (y, q) => [1, 2, 3].map((i) => y + "-" + String((q - 1) * 3 + i).padStart(2, "0"));
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function make(page, key) {
  const R = L.ROOTJS;
  const $ = (js, arg) => page.evaluate(new Function("arg", "const r = " + R + "; " + js), arg);
  const D = { page, key, $, wait: (ms) => page.waitForTimeout(ms) };
  let first = true;

  // the words that say how the page was built: Got it
  D.gotIt = async () => { const b = page.locator("#sheet-built-ok"); if (await b.isVisible().catch(() => false)) await b.click(); await D.wait(400); };
  // the tiles the page was built with, removed from their menus (all, or all but those named)
  D.clear = async (keep) => {
    for (let k = 0; k < 4; k++) {
      const std = await page.evaluate((key) => PORTAL.kpiLive.eng[key].list().filter((x) => x.std).map((x) => [x.std, x.name]), key);
      const left = std.filter((x) => !(keep && keep.includes(x[1]))); if (!left.length) break;
      for (const [s] of left) { await L.more(page, s, "remove"); await D.wait(250); }
      await D.wait(600);
    }
  };
  D.T = (t) => L.tile(page, key, t);
  D.ids = () => page.evaluate((key) => PORTAL.kpiLive.eng[key].list().filter((x) => x.kpi).map((x) => [x.kpi.id, x.name]), key);
  D.idOf = async (title) => { const l = await D.ids(); const x = l.find((y) => y[1] === title); return x ? x[0] : null; };
  // the editing screen on or off (Edit, Done)
  D.edit = (on) => L.edit(page, on);
  // a tab: the editing screen's strip, "+ Tab", its name typed, Enter; then shown, so what is added next goes there
  D.tab = async (name, firstTile) => {
    await D.edit(true);
    if (await page.locator("#ed-dt-add").isVisible().catch(() => false)) {
      await page.locator("#ed-dt-add").click(); await D.wait(250);      // the strip's + Tab, its name typed
      await page.locator("#ed-dt-new").fill(name); await page.locator("#ed-dt-new").press("Enter"); await D.wait(600);
    } else {      // the latest app: the page's own "+ Tab" over the tiles, its name typed, Add the tab
      await page.locator("#wg-tabadd").first().click(); await D.wait(300);
      await page.locator(".wg-tpop .wg-tin").fill(name); await page.locator(".wg-tpop .wg-tin").press("Enter"); await D.wait(700);
    }
    if (firstTile) {      // a tile made before the tab was: moved there from its menu on the page (Move to a tab)
      await D.edit(false); await D.goTab("");
      if (!(await L.more(page, firstTile, "tab", name))) L.CANNOT.push(["(a tab)", "Move to a tab " + name, "the tile's menu offered no such tab"]);
      await D.wait(600);
    }
    await D.goTab(name);
  };
  D.nameTab = async (name) => { await page.locator(".wg-tpop .wg-tin").fill(name); await page.locator(".wg-tpop .wg-ok").click(); };
  D.goTab = async (name) => {
    const li = page.locator('li[data-tab="' + name + '"] .ed-th').first();
    if ((await L.editing(page)) && (await li.count())) await li.click();
    else { const b = page.locator('.wg-tab[data-tab="' + name + '"]').first(); if (await b.count()) await b.click(); }
    await D.wait(1500);
  };
  D.note = async (tid, text) => {
    await D.edit(false);      // a note is added on the page as it reads
    for (let k = 0; k < 3; k++) { await L.more(page, tid, "note"); await D.wait(400); if (await $("return !!r.querySelector('.wg-mpop .wg-mta');")) break; if (process.env.DBG) await page.screenshot({ path: process.env.DBG + "/note.png" }); await D.wait(800); }
    await page.locator(".wg-mpop .wg-mta").fill(text); await page.locator(".wg-mpop .wg-ok").click();
    await D.wait(400);
  };
  // a tile in the middle of the screen -> its box on the screen
  D.box = async (tid) => {
    const n = page.locator('[data-wg="' + tid + '"]:visible').first(); if (!(await n.count())) return null;
    await n.scrollIntoViewIfNeeded(); await D.wait(300);
    const b = await n.boundingBox(); return b ? { x: b.x, y: b.y, w: b.width, h: b.height } : null;
  };
  // a tile chosen: a click on its title (never on something of the tile that acts)
  D.choose = async (tid) => { const b = await D.box(tid); await page.mouse.click(b.x + 24, b.y + 22); await D.wait(500); return b; };
  // placing a tile by its column, row, width and height: the studio's format ribbon did it; the latest app has no such fields
  // (a tile is placed by dragging it on a free canvas), so the place is listed, not made
  D.place = async (tid, c, r, w, h) => { L.CANNOT.push(["(placing a tile)", "column " + c + ", row " + r + ", " + w + " wide, " + h + " high", "no field sets a tile's place in the latest app: it is dragged (templates/editor/dash.js)"]); };
  D.rbNum = async () => { throw new Error("the format ribbon is gone"); };
  D.rbBtn = async () => { throw new Error("the format ribbon is gone"); };
  // a text of the user's own: the editing screen's insert bar, Text (a table: Table), then written on the tile itself
  D.text = async (words, kind) => {
    await D.edit(true);
    const before = await L.shownIds(page);
    if (kind === "tableown") { await page.click("#ed-tool-table"); await D.wait(900); }
    else {      // the insert bar's Text opens its kinds: Text, Heading, List, Statement, Link
      const word = { quote: "Statement", head: "Heading", list: "List", link: "Link" }[kind] || "Text";
      await page.click("#ed-tool-text"); await D.wait(400);
      const it = page.locator("[role=menuitem]:visible, .mn-r:visible, .mn button:visible, [role=menu] button:visible", { hasText: new RegExp("^\\s*" + word + "\\s*$") }).first();
      if (!(await it.count())) { L.CANNOT.push(["(a text)", word, "the insert bar's Text offered no " + word]); await page.keyboard.press("Escape"); return null; }
      await it.click(); await D.wait(900);
    }
    let tid = (await L.shownIds(page)).find((x) => before.indexOf(x) < 0) || null;
    if (!tid) { await D.wait(1200); tid = (await L.shownIds(page)).find((x) => before.indexOf(x) < 0) || null; }
    if (!tid) { L.CANNOT.push(["(a text)", kind || "text", "the insert bar made no tile"]); return null; }
    if (kind === "tableown" || kind === "link" || !words) return tid;
    const b = await D.box(tid);
    await page.mouse.click(b.x + b.w / 2, b.y + b.h / 2); await D.wait(300);
    await page.mouse.click(b.x + b.w / 2, b.y + b.h / 2); await D.wait(300);
    await page.keyboard.type(words, { delay: 2 });
    await page.keyboard.press("Escape"); await D.wait(300);
    return tid;
  };
  // a filter chosen in its pill: the pill opened, its values ticked, Done; and cleared
  D.pill = async (k, labels) => {
    await page.locator("#kp-dd-" + k).click(); await D.wait(300);
    for (const t of labels) { const o = page.locator(".dd .pop .opt").filter({ has: page.locator(".ot", { hasText: new RegExp("^" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$") }) }).first(); if (await o.count()) await o.click(); }
    await page.locator(".dd .pop button", { hasText: /^Done$/ }).first().click();
    await D.wait(1200);
  };
  D.unpill = async (k) => {
    await page.locator("#kp-dd-" + k).click(); await D.wait(300);
    await page.locator(".dd .pop button", { hasText: /^Clear$/ }).first().click(); await D.wait(300);
    await page.locator(".dd .pop button", { hasText: /^Done$/ }).first().click(); await D.wait(1000);
  };
  D.months = (ms) => ms.map((m) => MON[+m.slice(5) - 1] + " " + m.slice(0, 4));
  D.compare = async (k) => {
    if (!(await page.locator("#portal-cmp").count())) { if (k) L.CANNOT.push(["(the top bar)", "Compare with " + k, "Compare is deleted from the latest app (U18, DTCKit/DTCKit#253): no control"]); return; }
    await page.click("#portal-cmp"); await D.wait(300); await page.locator('#wg-cp [data-k="' + k + '"]').first().click(); await D.wait(1200); };
  async function views(fn) { await D.edit(false); await page.click("#portal-views"); await D.wait(300); await fn(); await D.wait(500); if (await $("return !!r.querySelector('#wg-vp');")) { await page.click("#portal-views"); await D.wait(300); } }
  D.saveView = (name) => views(async () => { await page.locator("#wg-vname").fill(name); await page.locator("#wg-vsave").click(); });
  D.starView = (name) => views(() => page.locator('.wg-svr[data-name="' + name + '"] .wg-vstar').first().click());
  D.goView = (name) => views(() => page.locator('.wg-svr[data-name="' + name + '"] .wg-vgo').first().click());
  // a button of a window of the page's tools, by its words
  D.btn = async (words) => { await page.locator(".pz-back button", { hasText: words }).last().click(); await D.wait(500); };
  D.sheetTool = async (id) => { await page.locator("#" + id).click(); await D.wait(900); };
  // the studio (the making frame) on or off
  D.studio = (on) => D.edit(on);      // the studio is gone: its making is the editing screen
  return D;
}

// back to the top of the page, as the wheel takes it
async function top(page) { await page.mouse.move(700, 500); await page.mouse.wheel(0, -100000); await page.waitForTimeout(400); }

// no hint left standing for the picture: a chart's point shows its hint while it has the keyboard's focus, so the focus is let go
async function unfocus(page) {
  await page.mouse.click(4, 300); await page.waitForTimeout(150);      // a click on the page's empty edge
}

// each tab in the reading view (the studio folded away), light; the first also dark and at a phone's width
async function shots(D, out, tabs, o) {
  o = o || {};
  const page = D.page;
  fs.mkdirSync(out, { recursive: true });
  await D.studio(false);
  await page.mouse.move(750, 5, { steps: 8 });
  await D.wait(4000);
  for (let i = 0; i < tabs.length; i++) {
    if (tabs[i]) await D.goTab(tabs[i]);
    await D.wait(2000); await top(page); await page.mouse.move(750, 5, { steps: 4 }); await unfocus(page); await D.wait(800);
    const name = (i + 1) + "-" + slug(tabs[i] || "page");
    await page.screenshot({ path: path.join(out, name + ".png"), fullPage: true });
    if (i === 0) {
      await page.click("#portal-theme"); await D.wait(1500); await unfocus(page); await page.mouse.move(750, 5);
      await page.screenshot({ path: path.join(out, name + "-dark.png"), fullPage: true });
      await page.click("#portal-theme"); await D.wait(1000);
      const vp = page.viewportSize();
      await page.setViewportSize({ width: 390, height: 844 }); await D.wait(2500); await unfocus(page);
      await page.screenshot({ path: path.join(out, name + "-phone.png"), fullPage: true });
      await page.setViewportSize(vp); await D.wait(2000);
    }
  }
  if (tabs[0]) await D.goTab(tabs[0]);
}

module.exports = { make, shots, unfocus, top, MONTHS, Y25, Y26, Q, MON, slug };
