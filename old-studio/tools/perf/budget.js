// The budgets on counts (plan step PF1; the deep review's D7, docs/history/performance-deep-review.md): times are noisy, counts are
// not. One run on the built page counts what an action runs (the browser's own precise coverage: every call of the page; since plan step PF11 the work by name as the engines count it, `PORTAL.ledger.did`) and
// what the ledger did (`PORTAL.ledger`: the engine's questions asked and answers made), then holds each count under its ceiling in
// tools/perf/budgets.json. Beside it, the ledger's exactness: every living block kind's figures and marks with the ledger on and off,
// number by number with `Object.is` (the owner's observation 276: "keeping data 100% accurate on numbers and quality").
//
//   node tools/perf/budget.js            prints one JSON line; exits 1 when a count is over its ceiling or a figure differs
//
// Since step CL8 (the built-in pages left the code) the dashboard measured is the walk's own small one, "Walk sales" (tools/walkdash.js,
// given to the browser before its page opens; lib.js `WD`): a living block added to a slide reads its figures, and the steps `dash.*`
// open it where they opened Chargeback before.
// Build first (python3 -m engine build). It serves the test page itself on a free port. Run by tests/test_budgets.py.
const path = require("path"), http = require("http"), fs = require("fs");
const ROOT = path.join(__dirname, "..", "..");
const SITE = path.dirname(require("../testpage.js").file());      // the page the checks walk (step NV1)
const server = http.createServer((q, r) => {
  let f = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (f.endsWith("/")) f += "index.html";
  const p = path.join(SITE, f); if (!p.startsWith(SITE) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "Content-Type": /\.html$/.test(p) ? "text/html; charset=utf-8" : /\.js$/.test(p) ? "text/javascript" : /\.json$/.test(p) ? "application/json" : "application/octet-stream" }); r.end(fs.readFileSync(p));
});

server.listen(0, async () => {
  process.env.PERF_URL = "http://localhost:" + server.address().port + "/index.html";
  const { chromium, SETTLE, homeReady, WD, colAtTop } = require("./lib.js");
  const K = require("./slidekit.js");
  // every count a ceiling may name: the engines' own (PF11: `PORTAL.ledger.did`) and the ledgers' and the browser's
  const KNOWN = ["cellRule", "cellAsk", "readHere", "versPut", "versPart", "brief", "drawPart", "redrawOne", "drawStage", "drawOver", "paneFrame", "cube", "cube0", "figs0", "called", "asked", "made", "sums", "sumsAsked", "plain", "tileDraw", "tileNow", "strKB", "readKB", "gridCol", "gridOrder", "profile", "lookFit", "checkCol", "partPut", "headPut", "profileCol", "gridFoot", "partGet", "headGet", "sheetRows", "sheetAct", "sheetFit", "sheetFitRun", "sheetSum", "sheetRead", "sheetLook", "sheetFacts", "sheetKind", "sheetAim", "uses", "profileMore", "pivot"];
  const CEIL = JSON.parse(fs.readFileSync(path.join(__dirname, "budgets.json"), "utf8"));
  const R = { steps: {}, over: [], exact: null }; let browser = null;
  try {
    browser = await chromium.launch(); const o = await K.start(browser, "laptop", { dash: true }); const { pg, cdp } = o;
    // (step CH1, point F564) the times the app writes down stand in one minute for the whole run: the trail of changes writes one line a minute (templates/shell/shared.js `wrote`), so where
    // the clock's minute turned during a step, a second line was written and read, by chance. Only what now is written as is held, each a little later than the one before; what runs by the clock runs on
    await pg.addInitScript((minute) => { const iso = Date.prototype.toISOString; let n = 0; Date.prototype.toISOString = function () { return iso.call(Math.abs(Date.now() - this.getTime()) < 5000 ? new Date(minute + Math.min(n++, 59999)) : this); }; }, Math.floor(Date.now() / 60000) * 60000);
    await cdp.send("Profiler.enable"); await cdp.send("Profiler.startPreciseCoverage", { callCount: true, detailed: false, allowTriggeredUpdates: false });
    const made = () => pg.evaluate(() => { const L = PORTAL.kpiLive, out = { asked: 0, made: 0 }; Object.keys((L && L.eng) || {}).forEach((k) => { const e = L.eng[k]; const c = e && e.book ? e.book().counts : null; if (c) { out.asked += c.asked; out.made += c.made; } const s = e && e.sumsBook ? e.sumsBook().counts : null; if (s) { out.sumsAsked = (out.sumsAsked || 0) + s.asked; out.sums = (out.sums || 0) + s.made; } }); out.plain = PORTAL.exact ? PORTAL.exact.counts.plain : 0; out.done = Object.assign({}, (PORTAL.ledger && PORTAL.ledger.done) || {}); out.tiles = Object.keys((L && L.eng) || {}).reduce((n, k) => n + (L.eng[k] && L.eng[k].drawn ? L.eng[k].drawn() : 0), 0); return out; });
    const pf = () => pg.evaluate(() => ({ strBytes: window.__pf.strBytes, getBytes: window.__pf.getBytes }));
    async function step(name, fn) {
      await pg.waitForTimeout(400); await cdp.send("Profiler.takePreciseCoverage"); const m0 = await made(), p0 = await pf();
      // (plan step PF12) the tiles drawn in a click's own task: read in the task right after it
      await pg.evaluate(() => { window.__tn = null; addEventListener("click", () => setTimeout(() => { const L = PORTAL.kpiLive; window.__tn = Object.keys((L && L.eng) || {}).reduce((n, k) => n + (L.eng[k] && L.eng[k].drawn ? L.eng[k].drawn() : 0), 0); }, 0), { capture: true, once: true }); });
      await fn(); await K.settle(pg, await pg.evaluate(() => performance.now()));
      const tn = await pg.evaluate(() => { const v = window.__tn; window.__tn = null; return v; });
      const cov = await cdp.send("Profiler.takePreciseCoverage"), m1 = await made(), p1 = await pf(); let all = 0;
      for (const sc of cov.result) { if (!/index\.html|\/js\/[\w-]+\.[0-9a-f]{10}\.js/.test(sc.url)) continue; for (const f of sc.functions) { const n = f.ranges[0].count; if (!n) continue; all += n; } }
      // (plan step PF2) the text made, and what was read back from the browser's storage, in KB (slidekit.js's counters)
      // (plan step PF11) the work counted by the engines themselves (`PORTAL.ledger.did`), never by a function's name in the built page:
      // the shrinker (PF10) shortens inner names, so a count by name read 0 and passed without measuring
      const did = {}; Object.keys(m1.done).forEach((k) => { did[k] = m1.done[k] - (m0.done[k] || 0); });
      const got = Object.assign({}, did, { called: all, asked: m1.asked - m0.asked, made: m1.made - m0.made, sums: (m1.sums || 0) - (m0.sums || 0), plain: (m1.plain || 0) - (m0.plain || 0), tileDraw: (m1.tiles || 0) - (m0.tiles || 0), tileNow: tn == null ? 0 : tn - (m0.tiles || 0), sumsAsked: (m1.sumsAsked || 0) - (m0.sumsAsked || 0), strKB: Math.ceil((p1.strBytes - p0.strBytes) / 1024), readKB: Math.ceil((p1.getBytes - p0.getBytes) / 1024) });
      hold(name, got);
    }
    // a step's counts held under its ceilings, and the work it is known to do read as done
    function hold(name, got) {
      const c = CEIL.steps[name] || {}, said = {}, works = (CEIL.works || {})[name] || [];
      Object.keys(c).forEach((k) => {
        if (KNOWN.indexOf(k) < 0) { R.over.push(name + ": " + k + " is counted by nothing (a function's name reads 0 in the built page)"); return; }
        const v = got[k] || 0; said[k] = v; if (v > c[k]) R.over.push(name + ": " + k + " " + v + " > " + c[k]);
      });
      // a count of work the step is known to do must read more than 0: else it measures nothing
      works.forEach((k) => { if (!(got[k] > 0)) R.over.push(name + ": " + k + " reads " + (got[k] || 0) + ", where the step is known to do that work (it measures nothing)"); });
      R.steps[name] = said; console.error(name, JSON.stringify(said));
    }
    const D = await K.deck30(pg), sid = D.slides[1];
    const things = []; for (let i = 0; i < 10; i++) { const c = i % 8, r = Math.floor(i / 8), id = "oq" + String(i).padStart(6, "0"); things.push(i % 3 === 1 ? { id, k: "text", x: 0.4 + c * 1.15, y: 1.4 + r * 0.75, w: 1.05, h: 0.6, paras: [{ t: "Item " + (i + 1) }] } : { id, k: "shape", p: "rect", x: 0.4 + c * 1.15, y: 1.4 + r * 0.75, w: 1.05, h: 0.6, t: "Step " + (i + 1) }); }
    await K.fill(pg, sid, things); await K.edit(pg, sid); const T = K.tools(pg);
    await T.clickThing("oq000000");
    await step("slide.nudge", () => pg.keyboard.press("ArrowRight"));
    await step("slide.undo", () => pg.click("#ed-undo"));
    // (plan step PF2b) a thing chosen for the first time builds the cards that are open alone; a table added at the end and a thing
    // removed are drawn or taken away alone (the keyed stage): the whole slide is not drawn again (before a block stands on the
    // slide: a block's page filters draw the whole slide at a change, PF1's ceilings)
    await step("slide.pickFirst", () => T.clickThing("oq000006"));
    await step("slide.addTable", async () => { await T.chip("table"); await pg.waitForTimeout(300); await pg.keyboard.press("Escape"); await pg.keyboard.press("Escape"); });
    await T.clickThing("oq000005"); await pg.waitForTimeout(400);
    await step("slide.remove", () => pg.keyboard.press("Delete"));
    await T.clickThing("oq000000"); await pg.waitForTimeout(400);
    await step("slide.addBlock", () => T.block());
    await step("slide.blockNudge", () => pg.keyboard.press("ArrowRight"));
    await step("slide.blockUndo", () => pg.click("#ed-undo"));
    // a thing chosen, another, and the first again (plan step PF2): the pane built for a thing is kept and put back, never built twice
    await T.clickThing("oq000003"); await pg.waitForTimeout(500); await T.clickThing("oq000000");
    await step("slide.pickBack", () => T.clickThing("oq000003"));
    // the ledger's exactness: every block kind, several questions of the block's own page, a view with a click and without
    R.exact = await pg.evaluate(() => {
      const BL = PORTAL.blocks, C = PORTAL.canvas, LG = PORTAL.ledger, n = document.querySelector("#ed *") && [...document.querySelectorAll("#ed *")].map((x) => x.shadowRoot).filter(Boolean).map((r) => r.querySelector(".cv-blk")).filter(Boolean)[0];
      const q0 = n && n._blk && n._blk.q; if (!q0 || !q0.from || !q0.kpi) return { error: "no block with figures on the slide" };
      const e = PORTAL.farWake(q0.from), a = e.about({ kpi: q0.kpi }), ms = (a.measures || []).map((x) => x[0]).slice(0, 3), ds = (a.dims || []).map((x) => x[0]).filter((k) => k !== "month").slice(0, 3);
      const asks = [];
      ms.forEach((m) => { asks.push({ m, dims: [] }); asks.push({ m, dims: ["month"] }); ds.forEach((g) => asks.push({ m, dims: [g] })); if (ds[1]) asks.push({ m, dims: [ds[0], ds[1]] }); });
      const deq = (x, y) => { if (Array.isArray(x)) return Array.isArray(y) && x.length === y.length && x.every((v, i) => deq(v, y[i])); if (x && typeof x === "object") { if (!y || typeof y !== "object" || Array.isArray(y)) return false; const kx = Object.keys(x).sort(), ky = Object.keys(y).sort(); return deq(kx, ky) && kx.every((k) => deq(x[k], y[k])); } return Object.is(x, y); };
      const pick = ds[0] && e.filt ? (e.filt(null).list(ds[0])[0] || [])[0] : null, lensOf = (click) => { const L = e.lens(); if (click && pick != null) L.choose([[ds[0], pick]]); return L; };
      let n0 = 0, bad = []; const kinds = BL.KINDS.slice();
      asks.forEach((d0, ai) => [false, true].forEach((click) => {
        const kpi = Object.assign({}, q0.kpi, d0, { f: {} }), mx = ms.filter((m) => m !== d0.m).slice(0, 2);
        LG.on = false; const offF = e.figs({ kpi, mx }, lensOf(click)); LG.on = true;
        const on1 = e.figs({ kpi, mx }, lensOf(click)), on2 = e.figs({ kpi, mx }, lensOf(click));
        n0++; if (!deq(offF, on1) || !deq(offF, on2)) bad.push("figs " + JSON.stringify(d0) + (click ? " with a click" : ""));
        if (ai % 3) return;                                            // the marks of every kind: on a third of the questions (each kind's whole rule)
        kinds.forEach((k) => {
          const q = BL.retype(Object.assign({}, q0, { kpi, mx }), k) || Object.assign({}, q0, { bk: k, kpi, mx });
          LG.on = false; let mOff, mOn; try { mOff = BL.marks(q, C.blkFigs(q, { [q.from]: lensOf(click) }), { k: 1, at: 1 }); } catch (x) { mOff = "threw " + x.message; } LG.on = true;
          try { mOn = BL.marks(q, C.blkFigs(q, { [q.from]: lensOf(click) }), { k: 1, at: 1 }); } catch (x) { mOn = "threw " + x.message; }
          n0++; if (!deq(mOff, mOn)) bad.push(k + " " + JSON.stringify(d0) + (click ? " with a click" : ""));
        });
      }));
      LG.on = true; return { compared: n0, kinds: kinds.length, questions: asks.length * 2, differ: bad.slice(0, 20), differCount: bad.length };
    });
    if (!R.exact || R.exact.error || R.exact.differCount) R.over.push("exactness: " + JSON.stringify(R.exact));
    // a dashboard (plan step PF4; the deep review's D7: "opening a dashboard asks each different question once and reads each data block
    // once"): the walk's own dashboard opened (Chargeback until step CL8), a mark clicked (a filter) and clicked again, and on its editing screen a living block added and taken back.
    // `cube0`: the passes over the lines; `sums`: the sums worked out (asked again, an answer is the kept one)
    await pg.click("#ed-done").catch(() => {}); await pg.waitForTimeout(600);
    const go = (k) => pg.evaluate((k) => { location.hash = "#" + k; }, k);
    const ready = () => pg.waitForFunction((k) => { const h = PORTAL.shell.hosts && PORTAL.shell.hosts.sheet; return !!(location.hash === "#" + k && h && !h.hidden && h.shadowRoot && h.shadowRoot.querySelectorAll('section.panel[data-wg^="' + k + '-"]').length >= 4); }, WD.key, { timeout: 60000 });
    await step("dash.open", async () => { await go(WD.key); await ready(); });
    // (a member's mark, a bar: never a month's column, which `dash.filterTop` clicks after it and would then find answered in the book)
    const mark = await pg.evaluate(() => { const r = PORTAL.shell.hosts.sheet.shadowRoot; const vis = (x) => { const b = x.getBoundingClientRect(); return b.width > 6 && b.height > 6; }, e = [...r.querySelectorAll("[data-wg] [data-mb]:not(.col)")].filter(vis)[0] || [...r.querySelectorAll("[data-wg] [data-mb]")].filter(vis)[0]; if (!e) return null; e.scrollIntoView({ block: "center" }); const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; });
    // (clicked again where it now stands, lit: the line of what is filtered came over the tiles, so the place it was clicked at is no longer its own)
    const lit = () => pg.evaluate(() => { const r = PORTAL.shell.hosts.sheet.shadowRoot; const e = [...r.querySelectorAll("[data-wg] [data-mb].on")].filter((x) => { const b = x.getBoundingClientRect(); return b.width > 6 && b.height > 6; })[0]; if (!e) return null; e.scrollIntoView({ block: "center" }); const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; });
    if (mark) { await step("dash.filter", () => pg.mouse.click(mark[0], mark[1])); const again = await lit(); if (again) await step("dash.unfilter", () => pg.mouse.click(again[0], again[1])); else R.over.push("dash.unfilter: no mark lit"); } else R.over.push("dash.filter: no mark found " + await pg.evaluate(() => { const r = PORTAL.shell.hosts.sheet.shadowRoot; return JSON.stringify({ all: r.querySelectorAll("[data-wg] [data-mb]").length, wg: r.querySelectorAll("[data-wg]").length, late: r.querySelectorAll("[data-wl]").length, sy: scrollY, hid: PORTAL.shell.hosts.sheet.hidden, ih: innerHeight, ed: !!document.getElementById("ed"), rect: JSON.stringify(PORTAL.shell.hosts.sheet.getBoundingClientRect()) }); }));
    // (plan step PF12) a month's column at the top clicked, the reader at the top: the tiles that stood below the fold wait (drawn a moment
    // later, at their height), so the click's own task draws the tiles in view alone (`tileNow`); clicked again, the filter taken off
    // (the walk's chart by month stands across the fold at 900 pixels: the column is clicked where it is in view, lib.js `colAtTop`)
    const top = await pg.evaluate(colAtTop);
    if (top) { await pg.waitForTimeout(300); await step("dash.filterTop", () => pg.mouse.click(top[0], top[1])); const on = await pg.evaluate(() => { const r = PORTAL.shell.hosts.sheet.shadowRoot; const e = [...r.querySelectorAll("[data-wg] button.col.on")].filter((x) => { const b = x.getBoundingClientRect(); return b.width > 4 && b.height > 4; })[0]; if (!e) return null; e.scrollIntoView({ block: "center" }); const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.bottom - 3]; }); if (on) { await pg.waitForTimeout(300); await step("dash.unfilterTop", () => pg.mouse.click(on[0], on[1])); } else R.over.push("dash.unfilterTop: no column lit"); } else R.over.push("dash.filterTop: no column at the top of the dashboard");
    await pg.evaluate(() => document.getElementById("portal-edit").click());
    await pg.waitForFunction(() => { const e = [...document.querySelectorAll("#ed *")].find((x) => x.shadowRoot && x.shadowRoot.querySelector(".wg-board")); return !!(e && e.shadowRoot.querySelector("section.panel")); }, null, { timeout: 60000 });
    await step("dash.addBlock", () => K.tools(pg).block());
    await step("dash.blockUndo", () => pg.evaluate(() => { const b = document.getElementById("ed-undo"); if (b) b.click(); }));
    // (plan step PF5; the deep review's D3) one change on the editing screen draws the tile it changed alone (`tileDraw`, the tiles the
    // engines say they drew: since PF10 shortens a function's inner names, a count by name reads nothing there): a tile's form,
    // its width, and Undo; every other tile is kept as it stands (tools/perf/late-check.js holds that each reads the same)
    const RT = "[...document.querySelectorAll('#ed *')].find((e) => e.shadowRoot && e.shadowRoot.querySelector('.wg-board')).shadowRoot";
    // a chart of columns (the walk's Sales by month), its head scrolled into view and clicked: it is chosen
    const third = await pg.evaluate("(() => { const R = " + RT + ", t = R.querySelector('[data-wg].wg-columns:not(.wg-text)') || R.querySelectorAll('[data-wg]')[2], h = t.querySelector('.hd, .panel-head') || t; h.scrollIntoView({ block: 'center' }); const r = h.getBoundingClientRect(); return [r.left + 12, r.top + 10]; })()");
    await pg.mouse.click(third[0], third[1]); await pg.waitForTimeout(600);
    await step("dash.editForm", () => pg.evaluate(() => { const b = [...document.querySelectorAll("#ed-dt-form [data-v]")].find((x) => !x.classList.contains("on") && /^(Bars|Columns)$/.test((x.title || x.getAttribute("aria-label") || x.textContent).trim())); if (!b) throw new Error("no form to choose: " + [...document.querySelectorAll(".pn-tile")].map((x) => (x.title || x.getAttribute("aria-label") || x.textContent).trim() + (x.classList.contains("on") ? "*" : "")).join(",") + " | sel " + document.querySelectorAll(".pn-tile").length); b.click(); }));
    await step("dash.editWidth", () => pg.evaluate(() => { const b = [...document.querySelectorAll(".pn-tile")].find((x) => x.textContent.trim() === "6"); if (!b) throw new Error("no width 6"); b.click(); }));
    await step("dash.editUndo", () => pg.evaluate(() => { const b = document.getElementById("ed-undo"); if (b) b.click(); }));
    // (plan step PF12) a dashboard made from the sample's largest file: its measures read its own lines, so a filter put back again
    // finds its sums in the engine's book (`cube0` and `sums` 0); before, every measure of a file's page was read line by line each time
    await pg.click("#ed-done").catch(() => {}); await pg.waitForTimeout(600);
    await go("home"); await pg.waitForTimeout(1200);
    await pg.evaluate(() => PORTAL.shell.pages.bringSource()); await pg.waitForTimeout(500);
    await pg.click("#br-choose"); await pg.waitForSelector("#bi-file", { state: "attached" });
    await pg.setInputFiles("#bi-file", require("./lib.js").XLSX); await require("./lib.js").dashOf(pg, 60000);
    await pg.click("#br-next"); await pg.waitForSelector("#page-make"); await pg.click("#page-make");
    await pg.waitForFunction(() => /^#page-/.test(location.hash) && [...document.querySelectorAll("body *")].some((e) => e.shadowRoot && e.shadowRoot.querySelector("[data-wg]") && e.getBoundingClientRect().height > 0), null, { timeout: 60000 });
    await pg.waitForTimeout(2500);
    const col = (on) => pg.evaluate((on) => { const r = [...document.querySelectorAll("body *")].find((e) => e.shadowRoot && e.shadowRoot.querySelector("[data-wg]") && e.getBoundingClientRect().height > 0).shadowRoot; const e = [...r.querySelectorAll("[data-wg] button.col" + (on ? ".on" : ""))].filter((x) => { const b = x.getBoundingClientRect(); return b.width > 4 && b.height > 4; })[on ? 0 : 1]; if (!e) return null; e.scrollIntoView({ block: "center" }); const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.bottom - 3]; }, on);
    for (const [nm, on] of [["file.filter", false], ["file.unfilter", true], ["file.refilter", false]]) { const c = await col(on); if (!c) { R.over.push(nm + ": no column found"); break; } await pg.waitForTimeout(300); await step(nm, () => pg.mouse.click(c[0], c[1])); }
    // (plan step DA3p1; the owner, 20 December 2026: 250,000 rows the guarded speed) a data source of 250,000 rows and 12 columns
    // (tools/perf/volume-files.js, made in a temporary folder and deleted), brought in as a person does; on its own page nothing passes
    // over every row where it need not. `gridCol`: a pass over the rows for one column; `gridOrder`: the rows that show, worked out;
    // `profile`: the table's profile worked out; `called`: every call of the page (a pass over the rows is 250,000 and more)
    {
      const os = require("os"), F = require("./volume-files.js"), dir = fs.mkdtempSync(path.join(os.tmpdir(), "portal-budget-")), file = path.join(dir, "Orders.csv");
      try {
        await F.csv(file, 250000, 12, 1);
        await go("home"); await pg.waitForTimeout(1200);
        await pg.evaluate(() => PORTAL.shell.pages.bringSource()); await pg.waitForTimeout(500);
        await pg.click("#br-choose"); await pg.waitForSelector("#bi-file", { state: "attached" });
        await pg.setInputFiles("#bi-file", file); await require("./lib.js").dashOf(pg, 120000);
        await pg.click("#br-next"); await pg.waitForSelector("#page-make"); await pg.click("#page-make");
        await pg.waitForFunction(() => /^#page-/.test(location.hash) && PORTAL.shell.hosts.sheet && PORTAL.shell.hosts.sheet.shadowRoot.querySelector("[data-wg]"), null, { timeout: 120000 }); await pg.waitForTimeout(2500);
        const id = await pg.evaluate(() => { const h = location.hash.slice(6), p = JSON.parse(localStorage.getItem("portal.pages") || "[]").filter((x) => x.id === h)[0]; return (p && p.of) || h; });      // the data source the dashboard is drawn from (step DA3d3)
        // (step PT1; the owner, 23 December 2026: "the pivot table is not dynamic in our dashboards") a pivot on that dashboard: three fields
        // down (5 regions, 40 countries, 500 products), two across (the year, 8 channels), three values, over the 250,000 rows. `pivot`: a
        // working out of the pivot (PORTAL.pivot.work: one pass a level pair down the columns): one as it opens and one as a filter narrows its
        // lines, none at a shut, an order by a heading or a search, which walk no line (`called` far under the rows); `cube0` 0: no figure of it
        // is asked line by line of the engine
        let pvDrag = null;
        {
          const pkey = await pg.evaluate(() => location.hash.slice(1)), nm = await pg.evaluate((k) => { const a = PORTAL.kpiLive.eng[k].about({ kpi: { form: "bars" } }, true), by = {}; a.measures.concat(a.dims).forEach((x) => { by[x[1]] = x[0]; }); return by; }, pkey);
          const seen = await pg.evaluate(() => [...PORTAL.shell.hosts.sheet.shadowRoot.querySelectorAll("[data-wg]")].map((n) => n.getAttribute("data-wg")));
          const pv = { r: [{ k: nm.Region }, { k: nm.Country }, { k: nm.Product }], c: [{ k: "month", g: "y" }, { k: nm.Channel }], v: [{ m: nm.Revenue }, { m: nm.Units, ag: "avg" }, { m: nm.Revenue, as: "row" }], f: [], st: "shut" };
          await pg.addInitScript((a) => { try { if (sessionStorage.getItem("pt1-piv")) return; sessionStorage.setItem("pt1-piv", "1"); const w = JSON.parse(localStorage.getItem("portal.widgets") || "{}"); w[a[0]] = { v: 2, cur: "Pivot", views: [{ name: "Pivot", seen: a[1], items: [{ id: "bigpv", type: "kpi", form: "pivot", size: "w12", m: a[2].v[0].m, pv: a[2] }] }] }; localStorage.setItem("portal.widgets", JSON.stringify(w)); } catch (e) {} }, [pkey, seen, pv]);
          await go("home"); await pg.reload(); await pg.waitForTimeout(2500);
          const PVQ = (fn, a) => pg.evaluate(new Function("a", "const t = PORTAL.shell.hosts.sheet.shadowRoot.querySelector('[data-wg=bigpv]'); return (" + fn + ")(t, a);"), a);
          const t0 = Date.now(); await step("pivot.open", async () => { await go(pkey); await pg.waitForFunction(() => { const h = PORTAL.shell.hosts.sheet, t = h && h.shadowRoot.querySelector("[data-wg=bigpv] .wg-pv tbody tr.sum"); return !!t; }, null, { timeout: 120000 }); });
          const shape = await PVQ("(t) => [t.querySelectorAll('tbody tr').length, t.querySelectorAll('thead tr').length, t.querySelector('tr.sum td.tot').textContent]"); console.error("pivot at 250,000 rows:", JSON.stringify(shape), "opened in", Date.now() - t0, "ms with the page");
          if (!(shape[0] === 6 && shape[1] === 3)) R.over.push("pivot.open: the pivot did not draw its five regions and its total under three rows of headings: " + JSON.stringify(shape));
          await step("pivot.shut", async () => { await PVQ("(t) => t.querySelector('.wg-tg').click()"); await pg.waitForTimeout(400); });
          const open1 = await PVQ("(t) => t.querySelectorAll('tbody tr').length"); if (!(open1 > 6)) R.over.push("pivot.shut: a group did not open: " + open1);
          await step("pivot.all", async () => { await PVQ("(t) => t.querySelectorAll('.wg-pvoa')[0].click()"); await pg.waitForTimeout(600); });
          const all = await PVQ("(t) => [t.querySelectorAll('tbody tr:not(.wg-pvsp)').length, t.querySelectorAll('tbody tr.wg-pvsp').length]"); if (!(all[0] <= 200 && all[1] >= 1)) R.over.push("pivot.all: past 200 rows only the rows in view are elements: " + JSON.stringify(all));
          await step("pivot.order", async () => { await PVQ("(t) => t.querySelectorAll('thead .wg-pvs')[3].click()"); await pg.waitForTimeout(600); });
          await step("pivot.search", async () => { await PVQ("(t) => { const q = t.querySelector('.wg-pvq'); q.value = 'north'; q.dispatchEvent(new Event('input')); }"); await pg.waitForTimeout(600); });
          await PVQ("(t) => { const q = t.querySelector('.wg-pvq'); q.value = ''; q.dispatchEvent(new Event('input')); t.querySelectorAll('.wg-pvoa')[1].click(); }"); await pg.waitForTimeout(600);
          // how long the pivot takes to answer, on this machine at the laptop's pace (said, never held: times are noisy, counts are not)
          await pg.evaluate(() => { const w = PORTAL.pivot.work; window.__pv = { work: 0 }; PORTAL.pivot.work = function () { const t = performance.now(), r = w.apply(this, arguments); window.__pv.work = Math.round(performance.now() - t); return r; }; });
          let ms = 0; await step("pivot.filter", async () => { await PVQ("(t) => t.querySelector('thead .wg-pvfun').click()"); await pg.waitForTimeout(400); ms = await pg.evaluate(() => { const r = PORTAL.shell.hosts.sheet.shadowRoot, m = r.querySelector(".wg-pvfl") || document.querySelector(".wg-pvfl"), t = performance.now(); m.querySelector(".opt").click(); return Math.round(performance.now() - t); }); await pg.waitForFunction(() => PORTAL.shell.hosts.sheet.shadowRoot.querySelectorAll("[data-wg=bigpv] tbody tr").length === 2, null, { timeout: 60000 }); });
          console.error("pivot at 250,000 rows: a filter's press answered in", ms, "ms, the working out", await pg.evaluate(() => window.__pv.work), "ms"); await pg.keyboard.press("Escape");
          // a field dragged in the right panel (step PT1b), measured after every other step of this page (`pvDrag`, called at their end): the
          // editing screen keeps what it changes, which the steps between would read back from the store
          const pagesWas = await pg.evaluate(() => localStorage.getItem("portal.pages"));      // the list with the pivot's dashboard in it: the data steps leave their ten alone in it
          pvDrag = async () => {
            await pg.evaluate((s) => localStorage.setItem("portal.pages", s), pagesWas); await pg.goto("about:blank"); await pg.goto(process.env.PERF_URL + "#" + pkey); await pg.waitForFunction(() => { const h = window.PORTAL && PORTAL.shell && PORTAL.shell.hosts && PORTAL.shell.hosts.sheet, t = h && !h.hidden && h.shadowRoot && h.shadowRoot.querySelector("[data-wg=bigpv] .wg-pv tbody tr.sum"); return !!t; }, null, { timeout: 120000 }); await pg.waitForTimeout(800);
            await pg.evaluate(() => { if (window.__pv) return; const w = PORTAL.pivot.work; window.__pv = { work: 0 }; PORTAL.pivot.work = function () { const t = performance.now(), r = w.apply(this, arguments); window.__pv.work = Math.round(performance.now() - t); return r; }; });
            // a field dragged in the right panel (step PT1b): the pivot with one field across, then Channel dragged into Columns by a real mouse:
            // three rows, two columns, three values at 250,000 lines; one working out, the table drawn again once
            await pg.evaluate(() => document.getElementById("portal-edit").click()); await pg.waitForFunction(() => !!document.querySelector("#ed-dash > *") && !!document.querySelector("#ed-dash > *").shadowRoot.querySelector("[data-wg=bigpv] .wg-pv"), null, { timeout: 120000 }); await pg.waitForTimeout(800);
            const tl = await pg.evaluate(() => { const b = document.querySelector("#ed-dash > *").shadowRoot.querySelector("[data-wg=bigpv]").getBoundingClientRect(), d = document.getElementById("ed-dash").getBoundingClientRect(); return [b.left, Math.max(b.top, d.top)]; }); await pg.mouse.click(tl[0] + 5, tl[1] + 5); await pg.waitForSelector("#ed-dt-o-pv-boxes", { timeout: 60000 }); await pg.waitForTimeout(600);
            const PB = "#ed-dt-o-pv-", bx = async (sel) => { const e = await pg.$(sel); await e.scrollIntoViewIfNeeded(); await pg.waitForTimeout(80); return e.boundingBox(); }, heads = () => pg.evaluate(() => document.querySelector("#ed-dash > *").shadowRoot.querySelectorAll("[data-wg=bigpv] thead tr").length);
            const pull = async (from, to) => { if (to) await bx(to); let a = await bx(from); const b = to ? await bx(to) : null; a = await (await pg.$(from)).boundingBox(); await pg.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await pg.mouse.down(); await pg.mouse.move(a.x + a.width / 2 + 9, a.y + a.height / 2 + 9, { steps: 3 }); if (b) await pg.mouse.move(b.x + b.width / 2, b.y + b.height - 8, { steps: 5 }); else await pg.mouse.move(400, 500, { steps: 5 }); };
            await pg.evaluate(() => { const x = document.querySelector("#ed-dash > *").shadowRoot.querySelector("[data-wg=bigpv] .wg-pvfx"); if (x) x.click(); }); await pg.waitForTimeout(1500);      // a filter of the step before, if one stands, is no part of this one
            await pull(PB + 'boxes [data-box="c"] .fb-chip:nth-child(2)', null); await pg.mouse.up(); await pg.waitForFunction(() => document.querySelector("#ed-dash > *").shadowRoot.querySelectorAll("[data-wg=bigpv] thead tr").length === 2, null, { timeout: 60000 }); await pg.waitForTimeout(1200);
            // the shape the drag leads to must not have been worked out before (the last four workings are kept, so a field dragged back is answered from
            // them): Open all changes how it starts, which is part of what is kept, so three rows under two columns are worked out afresh at the drag
            await pg.evaluate(() => { document.querySelector("#ed-dash > *").shadowRoot.querySelector("[data-wg=bigpv] .wg-pvoa").click(); }); await pg.waitForTimeout(2500); await pg.evaluate(() => { window.__pv.work = 0; });
            let dms = 0; await step("pivot.drag", async () => { await pull(PB + 'fields [data-v="' + nm.Channel + '"]', PB + 'boxes [data-box="c"]'); const yr = await (await pg.$(PB + 'boxes [data-box="c"] .fb-chip')).boundingBox(); await pg.mouse.move(yr.x + yr.width / 2, yr.y + 3, { steps: 3 });      /* before the years: a pivot never worked out (a look alone works nothing out, so the same one again would measure nothing) */ const t = Date.now(); await pg.mouse.up(); await pg.waitForFunction(() => document.querySelector("#ed-dash > *").shadowRoot.querySelectorAll("[data-wg=bigpv] thead tr").length === 3, null, { timeout: 60000, polling: 16 }); dms = Date.now() - t; await pg.waitForTimeout(600); });
            if ((await heads()) !== 3) R.over.push("pivot.drag: Channel dragged into Columns did not stand across with the years");
            console.error("pivot at 250,000 rows, three rows, two columns, three values: a field dragged into Columns answered in", dms, "ms, the working out", await pg.evaluate(() => window.__pv.work), "ms"); await pg.click("#ed-done").catch(() => {}); await pg.waitForTimeout(800);
          };
        }
        const up = () => pg.waitForFunction(() => { const h = PORTAL.shell.hosts.data, r = h && !h.hidden ? h.shadowRoot : null; return !!(r && r.querySelector("#ds-fig-grid tbody tr[data-at]:not(.gd-away)")); }, null, { timeout: 60000 });
        const at = (sel) => pg.evaluate((sel) => { const e = PORTAL.shell.hosts.data.shadowRoot.querySelector(sel); if (!e) return null; e.scrollIntoView({ block: "nearest", inline: "nearest" }); const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, sel);
        const tap = async (sel) => { const p = await at(sel); if (!p) throw new Error("not on the data source's page: " + sel); await pg.mouse.click(p[0], p[1]); };
        const col = (t) => pg.evaluate((t) => [...PORTAL.shell.hosts.data.shadowRoot.querySelectorAll("#ds-fig-grid .gd-he input")].filter((x) => x.value.trim() === t).map((x) => +x.dataset.c)[0], t), H = (c) => '#ds-fig-grid .gd-he:has(input[data-c="' + c + '"])';
        await go("home"); await pg.reload(); await pg.waitForTimeout(2500);      // the data source's page was shown as the source was made (step DA3d3): opened afresh here, its first open is what is counted
        await step("data.open", async () => { await go("data-" + id); await up(); });
        await step("data.scroll", () => pg.evaluate(async () => { const sc = PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid .gd-esc"), f = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 30))); for (const s of [0.25, 0.5, 0.75, 1]) { sc.scrollTop = Math.round((sc.scrollHeight - sc.clientHeight) * s); await f(); } sc.scrollTop = 0; await f(); }));
        const rev = await col("Revenue"), reg = await col("Region");
        await step("data.sort", () => tap(H(rev) + " .gd-so"));
        await step("data.sortAgain", () => tap(H(rev) + " .gd-so"));
        await step("data.filterOpen", () => tap(H(reg) + " .gd-f"));
        await pg.keyboard.press("Escape"); await pg.waitForTimeout(200);
        await step("data.filterAgain", () => tap(H(reg) + " .gd-f"));
        await pg.keyboard.press("Escape"); await pg.waitForTimeout(200);
        // (step DA5a; since step CC1 a column's card alone lists checks) a column's card opened: what can be checked of it worked out before it is kept. `checkCol`: a pass over
        // the rows for one column's checks (read once, however many checks ask of it, and no other column); `profile` 1: the whole profile is
        // asked once for these rows, here (a column's filter asks its own column's facts alone, step DA3p2d); the grid is not worked out again
        await step("data.checks", async () => { await tap(H(1) + " input"); await pg.waitForSelector("#ds-card input[role=switch]", { timeout: 60000 }); });
        await pg.click("#ds-card-x"); await pg.waitForTimeout(300);
        await tap("#ds-find"); await step("data.search", () => pg.keyboard.press("n"));
        await step("data.searchNext", () => pg.keyboard.press("o"));
        // (step DA3p2c) a save on the source's page, as a person makes it (Rename a column), the search still on: the page is drawn again
        // in place. `partGet` 0: no part of any source is read back; `headGet` 0: the app is not opened again (an opening reads every
        // head); `partPut` 0 and `headPut` 1: no row changed, so the head is written alone (step DA3p2d); `gridOrder`: the grid drawn again and its search put back; a mark on `window` stands
        await pg.evaluate(() => { window.__stay = 1; PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-rename").click(); }); await pg.waitForSelector("#rn-col");
        await pg.evaluate(() => { const set = (i, v) => { const e = document.getElementById(i); e.value = v; e.dispatchEvent(new Event(e.tagName === "SELECT" ? "change" : "input", { bubbles: true })); }; set("rn-col", [...document.getElementById("rn-col").options].find((o) => o.textContent === "Rating").value); set("rn-name", "Score"); });
        await step("data.save", async () => { await pg.click("#rn-go"); await pg.waitForFunction(() => !document.querySelector(".pt-card") && [...PORTAL.shell.hosts.data.shadowRoot.querySelectorAll("#ds-fig-grid .gd-he input")].some((x) => x.value.trim() === "Score"), null, { timeout: 60000 }); });
        if (!(await pg.evaluate(() => window.__stay === 1 && PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-find").value === "no"))) R.over.push("data.save: the app was loaded again, or the search was lost");
        // (step DA4e1) the table worked as a look, at 250,000 rows with the search still on: a column sized by its edge, fitted by a
        // double click (the first 1,000 rows of one column read where they stand: `lookFit` 1, no column asked of the grid), moved by
        // its letter once chosen, hidden from its head's menu, and the rows made Compact. Each draws the head and the rows in view again and
        // nothing more: no order, no column, no profile; each is kept by writing the head alone (`headPut` 1, `partPut` 0).
        const edgeOf = (n, sel) => pg.evaluate((a) => { const e = PORTAL.shell.hosts.data.shadowRoot.querySelector(a[1] ? '#ds-fig-grid th[data-col="' + (a[0] - 1) + '"]' + a[1] : '#ds-fig-grid .gd-he:has(input[data-c="' + (a[0] - 1) + '"])'); const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2, b.left]; }, [n, sel || ""]);
        const pull = async (from, to) => { await pg.mouse.move(from[0], from[1]); await pg.mouse.down(); await pg.mouse.move((from[0] + to[0]) / 2, to[1], { steps: 3 }); await pg.mouse.move(to[0], to[1], { steps: 3 }); await pg.mouse.up(); await pg.waitForTimeout(500); };
        await pg.evaluate(() => { PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid .gd-esc").scrollLeft = 0; });
        await step("data.lookSize", async () => { const e = await edgeOf(2, " .gd-rz"); await pull(e, [e[0] + 60, e[1]]); });
        await step("data.lookFit", async () => { const e = await edgeOf(3, " .gd-rz"); await pg.mouse.dblclick(e[0], e[1]); await pg.waitForTimeout(500); });
        await step("data.lookMove", async () => { const a = await edgeOf(4); await pg.mouse.click(a[0], a[1]); await pg.waitForTimeout(300); const b = await at('#ds-fig-grid th[data-col="3"]'), c = await at('#ds-fig-grid th[data-col="0"]'); await pull(b, [c[0] - 40, c[1]]); await pg.keyboard.press("Escape"); });
        await step("data.lookHide", async () => { const a = await edgeOf(5); await pg.mouse.click(a[0], a[1], { button: "right" }); await pg.waitForSelector("#ds-lk-hide"); await pg.click("#ds-lk-hide"); await pg.waitForTimeout(500); });
        // (step DH2) the rows' size stands in a column's card: the card opened first, not measured, and shut after
        // a column's card opened (step DC1): what draws on the source is asked once, the profile as before (asked once a source, here by Checks), no row read
        await step("data.card", async () => { await tap(H(0) + " input"); await pg.waitForSelector("#ds-card #ds-c-facts"); await pg.waitForTimeout(500); });
        // (step DC2) what is dearer of a column's card: a figure's middle value, spread and far-off, worked out when About this column comes into
        // view (`profileMore` 1) and never again: the card opened again, the table scrolled and sorted beside it work nothing out
        const card = async (t) => { if (!(await pg.evaluate((t) => (document.getElementById("ds-card-name") || {}).textContent === t, t))) await tap(H(await col(t)) + " input"); await pg.waitForFunction((t) => (document.getElementById("ds-card-name") || {}).textContent === t, t); await pg.evaluate(() => { const b = document.getElementById("ds-c-more"); if (b && b.getAttribute("aria-expanded") === "false") b.click(); }); };
        await step("data.cardMore", async () => { await card("Revenue"); await pg.waitForSelector("#ds-p-spread", { timeout: 60000 }); });
        await step("data.cardAgain", async () => { await card("Region"); await card("Revenue"); await pg.waitForSelector("#ds-p-spread"); await pg.evaluate(async () => { const sc = PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid .gd-esc"); sc.scrollTop = 90000; await new Promise((r) => setTimeout(r, 200)); sc.scrollTop = 0; }); await pg.waitForTimeout(300); });
        await step("data.lookRows", async () => { await pg.evaluate(() => { const f = document.querySelector("#pn-sec-ds-c-rows .pn-fold[aria-expanded=false]"); if (f) f.click(); document.querySelector('#ds-rows [data-v="compact"]').click(); }); await pg.waitForTimeout(500); });
        await pg.click("#ds-card-x");
        if (!(await pg.evaluate((id) => { const l = PORTAL.shell.pages.data(id).look || {}; return !!(l.cw && l.order && l.hide && l.rows === "compact") && window.__stay === 1 && PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-find").value === "no"; }, id))) R.over.push("data.look*: the look was not kept whole, or the search was lost");
        await pg.evaluate((id) => PORTAL.shell.pages.look(id, null), id); await pg.waitForTimeout(400);      // the table as its file gives it, for the steps after
        // (step DA4i) Copy a data source as Another file source, then its page: the copy kept in parts, each written once and none
        // read back (`partPut`, `partGet`), the app not opened again (`headGet` 0), the profile not asked; its page's grid drawn once
        await step("data.copy", async () => { await pg.evaluate((id) => PORTAL.shell.pages.copy(id, "file"), id); await pg.waitForFunction((id) => { const h = PORTAL.shell.hosts.data, r = h && !h.hidden ? h.shadowRoot : null; return /^#data-/.test(location.hash) && location.hash !== "#data-" + id && !!(r && r.getElementById("ds-said") && r.querySelector("#ds-fig-grid tbody tr[data-at]:not(.gd-away)")); }, id, { timeout: 120000 }); });
        // (step TE2d) that copy is a draft: its page's sheet typed in where it stands, then left by Cancel: the same sheet, so only the rows in view are made elements again and nothing
        // is read down a column, put in order or added up anew
        await step("data.edit", async () => { await tap("#ds-figures"); await pg.waitForFunction(() => !!PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-edit #ds-fig-grid input[data-r]"), null, { timeout: 60000 }); });
        await step("data.editOut", async () => { await tap("#ds-fig-cancel"); await pg.waitForFunction(() => !!PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-grid #ds-fig-grid input[data-r]"), null, { timeout: 60000 }); });
        // (step DA3p2a; since step VS1 as a Save hands it over, beside the record as it stood) the source kept again with one cell changed: the part it stands in
        // is written, the one it replaces goes to the earlier version with a head (`versPart`, `versPut`), no other part is written and none is read back. (A save that hands over the very rows the store holds writes its head alone: `data.save`, measured first, since this
        // step writes rows the page does not hold, as another tab would.)
        // `partPut`: a part of a source written to the browser's store; `partGet`: one read from it (the store's own counts)
        await pg.evaluate((id) => PORTAL.ingest.kept("page:" + id).then((r) => { window.__was = r; window.__rec = Object.assign({}, r, { data: Object.assign({}, r.data, { rows: r.data.rows.map((x, i) => (i === 7 ? x.slice(0, -1).concat([-1]) : x)) }) }); }), id);
        await step("data.keep", () => pg.evaluate((id) => PORTAL.ingest.keep(window.__rec, "page:" + id, { was: window.__was, made: { k: "save" } }).then(() => { window.__rec = window.__was = null; }), id));
        // (step DA4a2) a handmade sheet at what was the sheet engine's limit until step DA4a3: typed figures opened as a sheet, then a paste that fills it to
        // 4,990 rows by 199 columns, the fill handle drawn over ten rows and a row put in. `sheetAct`: an act of PORTAL.cells taken by
        // the grid (one a gesture); `sheetRows`: a row made an element (only the rows in view and a few around them, never the 4,990)
        {
          const tid = await pg.evaluate(() => PORTAL.shell.pages.make("Typed figures.csv", new TextEncoder().encode("Region,Sales\nNorth,120\nSouth,95\n"), "Sheet at the limit", { typed: [["Region", "Sales"], ["North", "120"], ["South", "95"]] }).then((m) => m.key.replace(/^page-/, "")));
          await go("data-" + tid); await pg.waitForFunction(() => { const h = PORTAL.shell.hosts.data, r = h && !h.hidden ? h.shadowRoot : null; return !!(r && r.getElementById("ds-figures")); }, null, { timeout: 60000 });
          await pg.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-figures").click()); await pg.waitForTimeout(600);
          await step("sheet.paste", () => pg.evaluate(() => { const r = PORTAL.shell.hosts.data.shadowRoot, i = r.querySelector('#ds-fig-grid input[data-r="0"][data-c="0"]'), dt = new DataTransfer(), lines = [];
            for (let y = 0; y < 4990; y++) { const l = []; for (let x = 0; x < 199; x++) l.push(y ? String(y + x) : "c" + (x + 1)); lines.push(l.join("\t")); }
            i.focus(); dt.setData("text/plain", lines.join("\n")); i.dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true })); }));
          const cell = (y, x, q) => at(q || '#ds-fig-grid input[data-r="' + y + '"][data-c="' + x + '"]');
          const a0 = await cell(1, 0), a1 = await cell(2, 0); await pg.mouse.move(a0[0], a0[1]); await pg.mouse.down(); await pg.mouse.move(a1[0], a1[1], { steps: 3 }); await pg.mouse.up(); await pg.waitForTimeout(200);
          const fh = await cell(0, 0, "#ds-fig-grid .gd-fh"), a9 = await cell(11, 0);
          await step("sheet.fill", async () => { await pg.mouse.move(fh[0], fh[1]); await pg.mouse.down(); await pg.mouse.move(a9[0], a9[1], { steps: 4 }); await pg.mouse.up(); });
          const size = () => pg.evaluate(() => { const g = PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fig-grid"); return g.querySelectorAll("th[data-col]").length + " " + g.querySelector("tbody tr:last-child").getAttribute("data-at") + " " + g.querySelector('input[data-r="11"][data-c="0"]').value; });
          const s0 = await size(); await pg.mouse.click(a1[0], a1[1], { button: "right" }); await pg.click("#ds-m-insert"); await pg.waitForSelector("#ds-m-irow");
          await step("sheet.insert", () => pg.click("#ds-m-irow"));
          const rows = await pg.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid .gd-note").textContent);
          if (!/^199 /.test(s0) || !/ 11$/.test(s0)) R.over.push("sheet: the sheet of 4,990 rows is not 199 columns wide with its series filled (" + s0 + "; " + rows + ")");
          await pg.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fig-cancel").click()); await pg.waitForTimeout(300);
        }
        // (step DA4a3; the owner, 22 December 2026: "No ceiling, 250,000 fast") a handmade sheet of 250,000 rows by 50 columns, grown by
        // five pastes of 50,000 rows as tools/perf/sheet.js grows it: a key in a cell in its middle is one act and makes no row an
        // element; a row put in, a column put in and Undo are one act each and make again only the rows in view (never the 250,000);
        // a column measured for its width (`sheetFit`) reads a sheet's first rows alone, and only where a formula stands
        {
          const tid = await pg.evaluate(() => { const hd = Array.from({ length: 50 }, (x, j) => (j ? "Figure " + j : "Name")), one = hd.map((x, j) => (j ? "1" : "First")); return PORTAL.shell.pages.make("Typed figures.csv", new TextEncoder().encode(hd.join(",") + "\n" + one.join(",") + "\n"), "Sheet at volume", { typed: [hd, one] }).then((m) => m.key.replace(/^page-/, "")); });
          await go("data-" + tid); await pg.waitForFunction(() => { const h = PORTAL.shell.hosts.data, r = h && !h.hidden ? h.shadowRoot : null; return !!(r && r.getElementById("ds-figures")); }, null, { timeout: 60000 });
          await pg.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-figures").click()); await pg.waitForFunction(() => !!PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-edit #ds-fig-grid input[data-r]"), null, { timeout: 60000 });
          // a cell reached as a reader scrolls to it
          const reach = (y, x) => pg.evaluate(async ([y, x]) => { const r = PORTAL.shell.hosts.data.shadowRoot, g = r.getElementById("ds-fig-grid"), sc = g.querySelector(".gd-esc"), q = 'input[data-r="' + y + '"][data-c="' + x + '"]'; if (r.activeElement && r.activeElement.blur) r.activeElement.blur();
            for (let k = 0; k < 60 && !g.querySelector(q); k++) { const tr = g.querySelector("tbody tr[data-at]"), first = tr ? +tr.getAttribute("data-at") + 1 : 1; sc.scrollTop = Math.max(0, sc.scrollTop + (y - first - 6) * 34); await new Promise((z) => requestAnimationFrame(() => setTimeout(z, 40))); }
            const i = g.querySelector(q); if (i) i.focus(); return !!i; }, [y, x]);
          for (let k = 0; k < 5; k++) {
            await reach(k ? k * 50000 : 1, 0);
            await pg.evaluate(([k, n]) => { const r = PORTAL.shell.hosts.data.shadowRoot, i = r.activeElement, dt = new DataTransfer(), lines = []; let s = k + 1; const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s; };
              for (let y = 0; y < n; y++) { const l = ["Item " + (rnd() % 9000)]; for (let x = 1; x < 50; x++) l.push(String(rnd() % 100000 / 100)); lines.push(l.join("\t")); }
              dt.setData("text/plain", lines.join("\n")); i.dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true })); }, [k, k ? 50001 : 50000]);
            await pg.waitForTimeout(400);
          }
          const tall = await pg.evaluate(() => { const g = PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fig-grid"), sc = g.querySelector(".gd-esc"); return Math.round(sc.scrollHeight / 34); });
          if (!(tall > 249990 && tall < 250020)) R.over.push("sheet: the sheet at volume is not 250,000 rows (" + tall + ")");
          await reach(125000, 1);
          await step("sheet.volKey", () => pg.evaluate(() => { const i = PORTAL.shell.hosts.data.shadowRoot.activeElement; i.value = "7"; i.dispatchEvent(new InputEvent("input", { bubbles: true })); }));
          const menu = (k) => pg.evaluate((k) => { const i = PORTAL.shell.hosts.data.shadowRoot.activeElement, q = i.getBoundingClientRect(); i.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: q.left + 5, clientY: q.top + 5, button: 2 })); document.getElementById("ds-m-insert").click(); document.getElementById("ds-m-" + k).click(); }, k);
          await step("sheet.volInsert", () => menu("irow"));
          await reach(125000, 1); await step("sheet.volColumn", () => menu("icol"));
          await step("sheet.volUndo", () => pg.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fig-undo").click()));
          // (step XH1) the corner, then one divider pressed twice: every column fitted to all of its rows, read in runs of 20,000 cells (`sheetFitRun`), sized by one act, no row made an element before it
          await pg.evaluate(() => { const sc = PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid .gd-esc"); sc.scrollTop = 0; sc.scrollLeft = 0; }); await pg.waitForTimeout(500);
          const all0 = await at("#ds-fig-grid .gd-corner"); await pg.mouse.click(all0[0], all0[1]); const edge1 = await at('#ds-fig-grid th[data-col="1"] .gd-rz');
          await step("sheet.volFitAll", async () => { await pg.mouse.dblclick(edge1[0], edge1[1]); await pg.waitForFunction(() => !/^Fitting/.test(PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid .gd-note").textContent), null, { timeout: 120000 }); });
          await pg.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fig-undo").click());
          // (step TE2a) choosing there, with the mouse: a column chosen, letters and cells dragged across and a scroll with a column chosen make no
          // row an element and take no act; the totals are asked once a selection (`sheetSum`), a column read once in runs of 20,000 cells
          // (`sheetRead`), then for nothing, and never at a scroll; a column copied and pasted is one act and draws the rows in view
          await pg.evaluate(() => { const sc = PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid .gd-esc"); sc.scrollTop = 0; sc.scrollLeft = 0; }); await pg.waitForTimeout(500);
          const head = (c) => at('#ds-fig-grid th[data-col="' + c + '"]'), body = (y, x) => at('#ds-fig-grid input[data-r="' + y + '"][data-c="' + x + '"]'), added = () => pg.waitForFunction(() => { const t = PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid .gd-tot"); return !t.querySelector(".gd-tw"); }, null, { timeout: 60000 });
          const across = async (a, b) => { await pg.mouse.move(a[0], a[1]); await pg.mouse.down(); await pg.mouse.move(b[0], b[1], { steps: 6 }); await pg.mouse.up(); await added(); }, L2 = await head(2), L5 = await head(4), B2 = await body(3, 1), B5 = await body(8, 4);
          await step("sheet.volColumnChosen", async () => { await pg.mouse.click(L2[0], L2[1]); await added(); });
          await pg.mouse.click(B2[0], B2[1]); await step("sheet.volChosenAgain", async () => { await pg.mouse.click(L2[0], L2[1]); await added(); });
          await step("sheet.volScrollChosen", () => pg.evaluate(async () => { const sc = PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid .gd-esc"), f = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 30))); for (const y of [40000, 80000, 0]) { sc.scrollTop = y; await f(); } }));
          // (step FV1) a formula in hand shown over the sheet before it is kept: its answers asked for the rows in view alone (`sheetAim`), no act, no row made an element; a scroll asks those that come in
          const fx = (i) => pg.evaluate((i) => document.getElementById(i).click(), i); await pg.mouse.click(B2[0], B2[1]); await pg.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fx-go").click()); await pg.waitForSelector("#ds-card.fm-on"); await fx("ds-f-rows-share"); await pg.waitForSelector("#ds-f-mn");
          await step("sheet.volAim", () => pg.evaluate(() => { [...document.querySelectorAll("#ds-f-mn .mn-r")][4].click(); }));
          await step("sheet.volAimScroll", () => pg.evaluate(async () => { const sc = PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid .gd-esc"), f = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 30))); for (const y of [40000, 80000, 0]) { sc.scrollTop = y; await f(); } }));
          await fx("ds-fm-x"); await pg.waitForTimeout(200);
          await step("sheet.volCells", () => across(B2, B5));
          await step("sheet.volHeads", () => across(L2, L5));
          await pg.mouse.click(L2[0], L2[1]); await added();
          const clip = (k, t) => pg.evaluate(([k, t]) => { const i = PORTAL.shell.hosts.data.shadowRoot.activeElement, dt = new DataTransfer(); if (t != null) dt.setData("text/plain", t); i.dispatchEvent(new ClipboardEvent(k, { clipboardData: dt, bubbles: true, cancelable: true })); return dt.getData("text/plain"); }, [k, t]);
          const col = await clip("copy"); await pg.mouse.click(L5[0], L5[1]); await added();
          await step("sheet.volPasted", async () => { await clip("paste", col); await added(); });
          await pg.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fig-cancel").click()); await pg.waitForTimeout(300);
        }
        // (step TE2b) a sheet of 250,000 rows by 50 columns that wears a table's look, a format, three colours by value, wrapped words, a merged cell of 200,000 rows and
        // a column that stays; then 100,000 rows of it hidden and the rest grouped. A cell's look is asked where it comes into view alone (`sheetLook`), a column read once
        // for its facts, after its cells show (`sheetFacts`: runs of 20,000 values): never at a scroll, a key or on another column; a key asks no order of the rows again
        {
          await pg.evaluate(() => {
            const X = PORTAL.cells, N = 250000, R = Array.from({ length: N }, (z, r) => Array.from({ length: 50 }, (y, c) => (!r ? "Col " + c : c === 1 ? "Group " + Math.floor(r / 500) : c === 4 ? "Words that wrap over a line or two of a narrow column, row " + r : String((r * (c + 3)) % 9973)))), col = (c) => ({ r0: 1, r1: N - 1, c0: c, c1: c }); let s = X.sheet({ rows: R });
            const all = (s, l) => l.reduce((s, a) => X.act(s, a), s), plain = all(s, [{ k: "set", v: { head: 1, band: 1, st: "light", fzc: 1 } }, { k: "nf", box: col(2), nf: { k: "num", d: 2 } }, { k: "look", box: col(4), f: { wrap: "on" } }, { k: "size", what: "col", from: 4, to: 4, v: 2 }, { k: "cv", box: col(2), rule: { k: "bars" } }, { k: "cv", box: col(3), rule: { k: "scale" } }, { k: "cv", box: col(5), rule: { k: "top", n: 10 } }]);
            const h = document.createElement("div"); h.id = "zz-look"; h.style.cssText = "position:fixed;inset:0;z-index:9999;background:var(--bg)"; document.body.appendChild(h); const css = document.createElement("style"); css.textContent = "#zz-grid .gd-esc{max-height:760px}"; h.appendChild(css); const g = h.appendChild(document.createElement("div"));
            window.__look = { a: X.act(plain, { k: "merge", box: { r0: 10, r1: 200000, c0: 7, c1: 8 } }), b: all(plain, [{ k: "hide", what: "row", box: { r0: 1000, r1: 101000, c0: 0, c1: 0 } }, { k: "group", by: 1 }]), c: s, open: (k) => { g.textContent = ""; window.__g = PORTAL.grid(g, { mode: "edit", id: "zz-grid", sheet: window.__look[k], icon: () => document.createElement("i"), label: "Looks", note: "" }); window.__g.stand(); }, col };
          });
          const known = () => pg.evaluate(async () => { const L = PORTAL.ledger.done; let n = -1; while (n !== (L.sheetFacts || 0)) { n = L.sheetFacts || 0; await new Promise((z) => setTimeout(z, 300)); } }), put = (r, c, t) => pg.evaluate(([r, c, t]) => { window.__g.act({ k: "put", at: [r, c], t }); }, [r, c, t]);
          const roll = () => pg.evaluate(async () => { const sc = document.querySelector("#zz-grid .gd-esc"); for (const y of [4000, 3000000, 0]) { sc.scrollTop = y; await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 60))); } });
          await step("sheet.lookOpen", async () => { await pg.evaluate(() => window.__look.open("a")); await known(); });
          await step("sheet.lookScroll", roll);
          await step("sheet.lookKey", () => put(70000, 3, "7"));
          await step("sheet.lookRule", async () => { await pg.evaluate(() => { window.__g.act({ k: "cv", box: window.__look.col(9), rule: { k: "scale" } }); }); await known(); });
          await step("sheet.lookLines", async () => { await pg.evaluate(() => window.__look.open("b")); await known(); });
          await step("sheet.lookLinesScroll", roll);
          await step("sheet.lookLinesKey", () => put(150000, 3, "7"));
          // (step TE2c) the plain sheet with a filter that leaves out about half of its rows, scattered: pressed, `gridOrder` 2 (the rows the filter lets through, then the
          // list of the lines to draw); then neither a scroll, a cell put in the filter's own column nor a colour on a whole column asks for an order again, and each makes
          // the rows in view alone, never the 125,000 that show; a heading's arrow asks for the list of lines once
          await pg.evaluate(() => window.__look.open("c")); await pg.waitForTimeout(300);
          await step("sheet.filter", () => pg.evaluate(() => { window.__g.act({ k: "filter", c: 2, head: 1, f: { k: "bt", a: 5000 } }); }));
          await step("sheet.filterScroll", roll);
          await step("sheet.filterKey", async () => { const r = await pg.evaluate(() => +document.querySelectorAll("#zz-grid tbody .gd-rn")[3].textContent - 1); await put(r, 2, "7"); if (!(await pg.evaluate((r) => !!document.querySelector('#zz-grid input[data-r="' + r + '"][data-c="2"]'), r))) R.over.push("sheet.filterKey: the row typed in went from view"); });
          await step("sheet.filterColour", () => pg.evaluate(() => { window.__g.act({ k: "colour", box: window.__look.col(6), fill: "brand" }); }));
          await step("sheet.headSort", () => pg.evaluate(() => { document.querySelectorAll("#zz-grid .gd-he .gd-so")[3].click(); }));
          await pg.evaluate(() => { document.getElementById("zz-look").remove(); delete window.__g; delete window.__look; });
        }
        // the list Data sources: a tile says its source's rows and reads none
        await go("home"); await pg.waitForTimeout(1200);
        await step("data.list", () => pg.evaluate(() => { const k = PORTAL.shell.hosts.home.shadowRoot.getElementById("docs-kind"); k.value = "data"; k.dispatchEvent(new Event("change")); }));
        // (step DA3p2b) a source's rows read only when it is opened: with ten such sources kept (nine copies of its record, written
        // through the app's own store) the app opened afresh reads each head alone and no part (`headGet`, `partGet`: the store's own
        // counts over the whole opening); its page opened reads its parts once, and opened again none
        await pg.evaluate((id) => PORTAL.ingest.kept("page:" + id).then(async (rec) => { const l = JSON.parse(localStorage.getItem("portal.pages")), me = l.find((p) => p.id === id);
          const ten = [me]; for (let i = 1; i < 10; i++) { const nid = "zzbud" + String(i).padStart(3, "0"); await PORTAL.ingest.keep(rec, "page:" + nid); ten.push(Object.assign({}, me, { id: nid, title: me.title + " " + (i + 1) })); }
          void l; localStorage.setItem("portal.pages", JSON.stringify(ten)); }), id);      // the ten alone in the list: the sources the run made before (small ones are read whole at the start) are not this step's
        await pg.goto("about:blank"); await pg.goto(process.env.PERF_URL + "#home");
        await pg.waitForFunction(() => { const P = window.PORTAL && PORTAL.shell && PORTAL.shell.pages, h = PORTAL.shell && PORTAL.shell.hosts && PORTAL.shell.hosts.home; return !!(P && P.state && h && h.shadowRoot && h.shadowRoot.childElementCount) && JSON.parse(localStorage.getItem("portal.pages")).every((p) => P.data(p.id)); }, null, { timeout: 120000 });
        await pg.waitForTimeout(2500);
        hold("data.start", await pg.evaluate(() => { const d = PORTAL.ledger.done || {}; return { partGet: d.partGet || 0, headGet: d.headGet || 0, gridCol: d.gridCol || 0, profile: d.profile || 0 }; }));
        await step("data.page", async () => { await go("data-" + id); await up(); });
        await go("home"); await pg.waitForTimeout(800);
        await step("data.pageAgain", async () => { await go("data-" + id); await up(); });
        if (pvDrag) await pvDrag();
      } finally { fs.rmSync(dir, { recursive: true, force: true }); }
    }
    R.errors = o.errors.slice(0, 8);
  } catch (x) { R.over.push("the run stopped: " + String(x && x.message || x).split("\n")[0]); }
  if (browser) await browser.close(); server.close();
  console.log(JSON.stringify(R)); process.exit(R.over.length ? 1 : 0);
});
