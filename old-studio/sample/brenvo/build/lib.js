// The fictional company's showcase, made as a user makes it: the shared steps of every build script in this folder.
// The built page (site/index.html) is opened at a test address, as tools/check-served.js opens it; Math.random is seeded in an
// init script so the ids the app gives (a page, a tile, a slide) are the same on every run; a file is brought in through the
// window a user uses (New dashboard, Bring your figures); a page's engine is the object every click of its tiles goes through.
// Nothing here writes the browser's storage or puts markup or styles into the page.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "..", "..");
const FILES = path.join(ROOT, "sample", "brenvo", "files");
const SHOW = path.join(ROOT, "sample", "brenvo", "showcase");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// a browser with the built page at https://portal.test/index.html; `seed` makes Math.random repeat; `dark` starts in dark mode
async function open(o) {
  o = o || {};
  // the app: the branch's own build, or (APP_HTML) another build of it, such as the latest main's, served at the same address
  const raw = fs.readFileSync(process.env.APP_HTML || path.join(ROOT, "site", "index.html"), "utf8");
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: o.width || 1500, height: o.height || 950 }, deviceScaleFactor: o.scale || 1, acceptDownloads: true });
  await ctx.addInitScript((seed) => {
    // a seeded random (mulberry32): the app's ids come out the same on every run
    // each load of the page draws from its own point of the sequence (a reload, as Newer file and a dashboard of the two make, would
    // otherwise give the same ids again, and a new page would take an earlier page's id); the count of loads rides on window.name
    let n = 0; try { const m = /(?:^|;)seedloads:(\d+)/.exec(window.name || ""); n = m ? +m[1] : 0; window.name = "seedloads:" + (n + 1); } catch (e) {}
    let s = (seed + n * 104729) >>> 0;
    Math.random = function () { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }, o.seed || 20261213);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  // the files beside the page (main splits the app into index.html and js/... since 19 December 2026) are served from its folder
  const dir = path.dirname(process.env.APP_HTML || path.join(ROOT, "site", "index.html"));
  const TYPES = { ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".svg": "image/svg+xml", ".html": "text/html" };
  await page.route("https://portal.test/**", (r) => {
    const rel = decodeURIComponent(new URL(r.request().url()).pathname).replace(/^\/+/, ""), f = path.join(dir, rel);
    if (rel && rel !== "index.html" && f.startsWith(dir) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ contentType: TYPES[path.extname(f)] || "application/octet-stream", body: fs.readFileSync(f) });
    return r.fulfill({ contentType: "text/html", body: raw });
  });
  await page.goto("https://portal.test/index.html");
  await page.waitForTimeout(1500);
  // a first visit is offered the tour: "Not now"
  const no = page.locator("#tour-no"); if (await no.isVisible().catch(() => false)) { await no.click(); await page.waitForTimeout(300); }
  return { browser, ctx, page, errors };
}

// The home, by the mark in the bar; a document, by its card on the home
async function home(page) { await edit(page, false); await page.locator("#portal-brand").click(); await page.waitForTimeout(1200); }
// the editing screen of the page that shows (Edit in the top bar; Done leaves it)
async function editing(page) { return page.locator("#ed-done").isVisible().catch(() => false); }
async function edit(page, on) {
  const is = await editing(page); if (is === on) return;
  if (on) { await page.locator("#portal-edit").click(); await page.waitForSelector("#ed-done", { state: "visible", timeout: 30000 }); }
  else await page.locator("#ed-done").click();
  await page.waitForTimeout(1500);
}
async function go(page, key) {
  if ((await page.evaluate(() => location.hash.slice(1))) === key) return;
  await home(page);
  const card = page.locator('a[href="#' + key + '"]').first();
  if (!(await card.count())) throw new Error("no card on the home for " + key);
  await card.scrollIntoViewIfNeeded(); await card.click();
  await page.waitForFunction((k) => location.hash === "#" + k, key, { timeout: 30000 }); await page.waitForTimeout(2000);
}

// New dashboard as the home offers it: New > Dashboard, Blank dashboard, Bring your figures (the window that takes the file)
async function newDashboard(page) {
  await home(page);
  await page.locator("#docs-new").click(); await page.waitForTimeout(400);
  await page.locator("#docs-new-dash").click(); await page.waitForTimeout(1200);
  await page.locator('#tp-win .tp-start[data-tp="blank:dashboard"]').click(); await page.waitForTimeout(300);
  await page.locator("#tp-make").click(); await page.waitForTimeout(700);
  await page.locator("#dn-file").click(); await page.waitForTimeout(700);
}
// New dashboard > Bring your figures with a file of the showcase, named and with the filters a user ticks, then Make it.
// -> the page's key ("page-<id>")
async function bring(page, file, o) {
  o = o || {};
  await newDashboard(page);
  await page.setInputFiles("#page-file", path.isAbsolute(file) ? file : path.join(FILES, file));
  await page.waitForFunction(() => { const b = document.getElementById("page-make") || document.getElementById("br-next"); return b && !b.disabled; }, null, { timeout: 180000 });
  if (o.name) await page.fill(".br-name input", o.name);
  if (o.filters) {
    // the column's "Filter" tick, as a user ticks it: on for the ones named, off for the others
    const rows = page.locator("#page-filters .br-col");
    for (let i = 0, n = await rows.count(); i < n; i++) {
      const r = rows.nth(i), c = r.locator("input[type=checkbox]"); if (!(await c.count())) continue;
      const on = o.filters.indexOf(await r.getAttribute("data-col")) >= 0;
      if ((await c.isChecked()) !== on) await c.click();
    }
  }
  // the newer app asks in two steps: the columns, then "Next: Charts" and the charts it will make
  const next = page.locator("#br-next"); if (await next.isVisible().catch(() => false)) { await next.click(); await page.waitForTimeout(1500); }
  await page.click("#page-make");
  await page.waitForFunction(() => /^#page-/.test(location.hash), null, { timeout: 120000 });
  await page.waitForTimeout(2500);
  return page.evaluate(() => location.hash.slice(1));
}

// the page's shadow root, and its engine (read only: what the page holds; nothing is put through it)
const ROOTJS = "PORTAL.shell.hosts.sheet.shadowRoot";
async function engine(page, key) {
  await page.waitForFunction((k) => !!(PORTAL.kpiLive && PORTAL.kpiLive.eng[k] && PORTAL.kpiLive.eng[k].list), key, { timeout: 60000 });
}

// What could not be made by a visible control: [where, what, why]
const CANNOT = [];

// one row of the open KPI window or docked pane, by its key, set through what shows: a dropdown, the row of buttons the shell
// draws for a short dropdown, a row of buttons, a field. Its group is opened first when folded.
const BOOL = { say: 1, what: 1, rank: 1, drill: 1, limit: 1, grid: 1 };
async function pick(page, k, v) {
  let val = v === true ? "1" : v === false ? (k === "lab" ? "off" : "0") : String(v);
  if (k === "lab" && val === "1") val = "";
  const vis = page.locator("#wg-f-" + k + ":visible");
  const el = (await vis.count()) ? vis.last() : page.locator("#wg-f-" + k).last();
  if (!(await el.count())) throw new Error("no control for “" + k + "” here");
  if (!(await el.isVisible()) && !(await el.evaluate((n) => n.classList.contains("sel-off")))) {
    const sum = page.locator("details.wg-grp:has(#wg-f-" + k + ") > summary").first();
    if (await sum.count()) { await sum.click(); await page.waitForTimeout(250); }
  }
  const tag = await el.evaluate((n) => n.tagName + (n.classList.contains("sel-off") ? ":off" : ""));
  if (/^(SELECT|INPUT)/.test(tag) && await el.isDisabled()) throw new Error("“" + k + "” is off for this chart in the window");
  if (tag === "SELECT:off") {
    const i = await el.evaluate((n, v) => [...n.options].findIndex((o) => o.value === v), val);
    if (i < 0) throw new Error("“" + k + "” has no choice " + val);
    const b = page.locator("#wg-f-" + k + " + .sel-seg > button").nth(i);
    if (!(await b.isVisible())) { const sum = page.locator("details.wg-grp:has(#wg-f-" + k + ") > summary").first(); if (await sum.count()) { await sum.click(); await page.waitForTimeout(250); } }
    if (await b.isDisabled()) throw new Error("“" + k + "” is off for this chart in the window");
    if (!(await b.getAttribute("class")).includes(" on")) await b.click({ timeout: 5000 });
  } else if (tag === "SELECT") {
    const has = await el.evaluate((n, v) => [...n.options].some((o) => o.value === v), val);
    if (!has) throw new Error("“" + k + "” offers no choice " + val + " (it offers " + (await el.evaluate((n) => [...n.options].map((o) => o.value).join(", "))) + ")");
    await el.selectOption({ value: val });
  } else if (tag === "INPUT") { await el.fill(val); await el.press("Tab"); }
  else {
    const b = page.locator("#wg-f-" + k + ' [data-v="' + val + '"]').first();
    if (!(await b.count())) throw new Error("“" + k + "” has no button " + val);
    if (await b.isDisabled()) throw new Error("“" + k + "” is off for this chart in the window");
    await b.click({ timeout: 5000 });
  }
  await page.waitForTimeout(300);
}
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// a filter of the tile's own: what to filter on, then each value ticked from the list (searched), then Done
async function filterIn(page, dim, values) {
  await pick(page, "fdim", dim);
  for (const v of values) {
    const label = dim === "month" ? MON[+v.slice(5) - 1] + " " + v.slice(0, 4) : String(v);
    await page.fill("#wg-f-fq", label); await page.waitForTimeout(200);
    const o = page.locator(".wg-opts .opt").filter({ has: page.locator(".ot", { hasText: new RegExp("^" + label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$") }) }).first();
    if (!(await o.count())) throw new Error("no value " + label + " to filter on");
    if ((await o.getAttribute("aria-selected")) !== "true") await o.click();
    await page.waitForTimeout(120);
  }
  await page.fill("#wg-f-fq", "");
  await page.click("#wg-f-fdone"); await page.waitForTimeout(250);
}
// a further measure's row (a combination's measure drawn as columns, line or area on the left or right scale; a scorecard's goal and
// whether it is a limit)
async function layer(page, n, f, v) {
  const row = page.locator("div.wg-more > .wg-layer").nth(n);
  for (let i = 0; i < 10 && !(await row.count()); i++) await page.waitForTimeout(300);
  if (!(await row.count())) throw new Error("no row for measure " + (n + 2) + " (" + (await page.locator("div.wg-more > .wg-layer").count()) + " rows)");
  if (!(await row.isVisible())) { const sum = page.locator("details.wg-grp:has(div.wg-more > .wg-layer) > summary").first(); if (await sum.count()) { await sum.click(); await page.waitForTimeout(250); } }
  await row.scrollIntoViewIfNeeded().catch(() => {});
  if (f === "goal") { const g = row.locator(".wg-goal"); await g.fill(String(v)); await g.press("Tab"); }
  else { const val = f === "low" ? (v ? "1" : "0") : String(v); const b = row.locator('[data-v="' + val + '"]').first(); if (!(await b.count())) throw new Error("no " + f + " " + val + " in the row of measure " + (n + 2)); if ((await b.getAttribute("aria-checked")) !== "true") { await b.scrollIntoViewIfNeeded().catch(() => {}); await b.click({ timeout: 4000 }).catch(() => { SYNTH.n++; return b.dispatchEvent("click"); }); } }
  await page.waitForTimeout(300);
}
// the steps of a tile, set in the window in the order a user goes through it
async function steps(page, set, where) {
  const order = (set || []).slice().sort((a, b) => (a[0] === "mb") - (b[0] === "mb"));
  for (const [k, v] of order) {
    try {
      if (k === "form") { await page.locator('.wg-form[data-form="' + v + '"]:visible').first().click({ timeout: 5000 }); await page.waitForTimeout(500); }
      else if (/^f\./.test(k)) await filterIn(page, k.slice(2), v);
      else if (/^more\.\d+\.m$/.test(k) && await page.locator("div.wg-more > .wg-layer").nth(+k.split(".")[1]).count()) {      // its row is there already: its measure chosen in it
        await page.locator("div.wg-more > .wg-layer").nth(+k.split(".")[1]).locator("select").first().selectOption({ value: String(v) }); await page.waitForTimeout(400);
      }
      else if (k === "more.add" || /^more\.\d+\.m$/.test(k)) {
        const n0 = await page.locator("div.wg-more > .wg-layer").count();
        await pick(page, "more", v); await page.waitForTimeout(400);
        if ((await page.locator("div.wg-more > .wg-layer").count()) <= n0) { await page.locator("#wg-f-more").first().selectOption({ value: "" }).catch(() => {}); await pick(page, "more", v); await page.waitForTimeout(400); }
      }
      else if (/^more\.\d+\./.test(k)) await layer(page, +k.split(".")[1], k.split(".")[2], v);
      else if (k === "split") await pick(page, "by2", v);      // Split into colours by
      else if (k === "name") { await page.click("#wg-f-name"); await page.waitForTimeout(300); }
      else await pick(page, k, v);
    } catch (e) { CANNOT.push([where, k + " = " + JSON.stringify(v), String(e.message).split("\n")[0].slice(0, 160)]); console.log("by hand, not possible:", where, k, JSON.stringify(v), "-", String(e.message).split("\n")[0].slice(0, 120)); }
  }
}
// the tiles the page shows, read: their ids
async function shownIds(page) { return page.evaluate(() => { const o = new Set(); const walk = (r) => { r.querySelectorAll("[data-wg]").forEach((n) => { if (!n.querySelector("[data-wg]") && n.offsetParent) o.add(n.getAttribute("data-wg")); }); r.querySelectorAll("*").forEach((n) => { if (n.shadowRoot) walk(n.shadowRoot); }); }; walk(document); return [...o]; }); }

// a tile made as a user makes it in the latest app: Edit (the editing screen), the insert bar's Chart, "A new chart", Place the chart;
// in the chart's window its form from the gallery, the measure, the groupings, the split, the largest only, the title, then each option
// in its row; "Add". -> its id, or null when the window would not take it (said and listed in CANNOT)
async function tile(page, key, t) {
  const where = (t.title || t.form);
  await edit(page, true);
  const before = await shownIds(page);
  await page.click("#ed-tool-chart"); await page.waitForTimeout(900);
  await page.locator("#ed-ch-what").getByText("A new chart", { exact: true }).first().click(); await page.waitForTimeout(300);
  await page.click("#ed-chart-make"); await page.waitForSelector("#wg-ok", { state: "visible", timeout: 20000 }); await page.waitForTimeout(500);
  const base = [["form", t.form], ["m", t.m]];
  (t.by || []).forEach((d, i) => base.push([i ? "add" : "by", d]));
  if (t.split) base.push(["by2", t.split]);
  if (t.top) base.push(["top", t.top]);
  await steps(page, base.concat((t.set || []).filter((x) => !(x[0] === "form" && x[1] === t.form))), where);
  await page.fill("#wg-f-title", t.title || ""); await page.waitForTimeout(300);
  const ok = page.locator("#wg-ok");
  if (await ok.isDisabled()) {
    const why = await page.locator(".wg-msg").first().textContent().catch(() => "");
    CANNOT.push([where, "the tile", "the window's Add stays off: " + why]); console.log("by hand, not possible:", where, "-", why);
    await page.click("#wg-cancel"); await page.waitForTimeout(400);
    return null;
  }
  await ok.click(); await page.waitForTimeout(t.slow || 900);
  const id = (await shownIds(page)).find((x) => before.indexOf(x) < 0) || null;
  MADE.n++;
  return id;
}
const MADE = { n: 0 }, SYNTH = { n: 0 };      // SYNTH: clicks the pointer could not land (a row still moving), sent to the same button as its click event

// a tile's "more" menu, as a user opens it: act ("tab", "note", "remove"...), and the line under it chosen by its key
async function more(page, id, act, key) {
  const t = page.locator('[data-wg="' + id + '"]:visible').first(); if (!(await t.count())) return false;
  await t.scrollIntoViewIfNeeded({ timeout: 6000 }).catch(async () => {      // a tile that keeps moving (an animated chart): scrolled to by the wheel
    for (let k = 0; k < 8; k++) { const b = await t.boundingBox(); if (!b || (b.y > 80 && b.y < 600)) break; await page.mouse.move(700, 450); await page.mouse.wheel(0, b.y - 300); await page.waitForTimeout(500); }
  });
  const dots = t.locator(".wg-more").first();
  await dots.click({ timeout: 8000 }).catch(async () => { await page.keyboard.press("Escape"); await page.mouse.move(5, 300); await page.waitForTimeout(500); await dots.click({ timeout: 8000 }).catch(async () => { SYNTH.n++; await dots.click({ force: true }); }); });      // a tile that never stands still: the click sent without waiting for it to stand
  await page.waitForTimeout(200);
  const b = page.locator('.wg-mmenu [data-do="' + act + '"]').first();
  if (!(await b.count())) { await page.keyboard.press("Escape"); return false; }
  await b.click({ timeout: 8000 }).catch(async () => { SYNTH.n++; await b.click({ force: true }); }); await page.waitForTimeout(150);
  if (key == null) return true;
  const k = page.locator('.wg-mmenu .wg-mlist .wg-mi2[data-key="' + key + '"]').first();
  if (!(await k.count())) { await page.keyboard.press("Escape"); return false; }
  await k.click(); return true;
}

// Settings > Restore: a backup put back (it replaces what this browser keeps), the page read again
async function restore(page, file) {
  await edit(page, false);
  await page.click("#portal-settings"); await page.waitForTimeout(300);
  // Settings > Restore: a file chooser at once (until main of 18 December 2026), or the Bring in window, where "Drop a file here,
  // or choose one" opens it (since)
  const chooser = page.waitForEvent("filechooser", { timeout: 6000 }).catch(() => null);
  await page.click("#set-restore");
  let fc = await chooser;
  if (!fc) { await page.locator("#bi-choose").waitFor({ state: "visible", timeout: 10000 }); [fc] = await Promise.all([page.waitForEvent("filechooser", { timeout: 20000 }), page.click("#bi-choose")]); }
  await fc.setFiles(file); await page.waitForTimeout(1500);
  const go = page.locator(".pz-back .pz-go:visible").first();
  if (await go.count()) await Promise.all([page.waitForEvent("load", { timeout: 60000 }).catch(() => {}), go.click()]);
  await page.waitForTimeout(3000);
  const no = page.locator("#tour-no"); if (await no.isVisible().catch(() => false)) await no.click();
}

// Settings > Back up, saved where it is asked
async function backup(page, to) {
  await edit(page, false);
  await page.click("#portal-settings"); await page.waitForTimeout(300);
  const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 180000 }), page.click("#set-backup")]);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  await dl.saveAs(to);
  await page.keyboard.press("Escape");
  return fs.statSync(to).size;
}

module.exports = { open, home, go, edit, editing, restore, newDashboard, bring, engine, tile, steps, pick, filterIn, more, backup, wait, ROOT, FILES, SHOW, ROOTJS, CANNOT, MADE, SYNTH, shownIds };
