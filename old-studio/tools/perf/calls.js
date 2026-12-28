// What an action runs, counted (the deep review, docs/history/performance-deep-review.md): between two moments, how many times each
// function of the page was called (the browser's own precise coverage with call counts), its own time (a CPU profile, 0.2 ms samples),
// and the page's counters of slidekit.js (text made and parsed, storage read and written, sizes read). It proves "the same work done
// twice" by a number, not by reading: one click on a dashboard calls the engine's `cube` n times, one nudge on a slide draws m things.
//
//   node tools/perf/calls.js [laptop|slow] [dashboard|edit|slide|chart|present|all]     prints one JSON line; the steps to stderr as they run
//
// Build first (python3 -m engine build) and serve (node tools/perf/serve.js). Each step: { calls: { name: n }, self: [[name, ms]],
// script, style, layout (ms), layouts, strKB, parseKB, readKB, storedKB, rects, nodes }.
const fs = require("fs"), path = require("path");
const { ROOT, URL0, chromium, SETTLE, homeReady } = require("./lib.js");
const K = require("./slidekit.js");
const prof = process.argv[2] || "laptop", WHAT = process.argv[3] || "all";
// the functions watched by name wherever they stand (the rest: the thirty called most)
const WATCH = ["cube", "own", "agg", "figs", "home", "keyFn", "drawStage", "drawAll", "drawPart", "redrawOne", "drawOver", "paintPanel", "paint", "paintStrip", "paintDeck", "miniNow", "snap", "keep", "save",
  "slEdKeep", "cvRead", "render", "refresh", "drawOne", "tile", "blkFigs", "blkFigsNow", "bkF", "marks", "ideas", "dupes", "fit", "barMeasure", "rulers", "idOver", "clean", "obj", "copy", "h", "boxStyle", "tlook", "tcalc", "geom", "palette", "tokens"];

(async () => {
  const raw = fs.readFileSync(require("../testpage.js").file(), "utf8"), lines = raw.split("\n");
  const starts = []; lines.forEach((l, i) => { const re = /<script([^>]*)>/g; let m; while ((m = re.exec(l))) { const id = /id="([^"]+)"/.exec(m[1]); starts.push([i, id ? id[1] : "line" + (i + 1)]); } });
  const idAt = (ln) => { let r = "?"; for (const [i, id] of starts) { if (i <= ln) r = id; else break; } return r; };
  const browser = await chromium.launch(); const o = await K.start(browser, prof); const { pg, cdp } = o; const R = { profile: prof, steps: {} };
  const where = {}; await cdp.send("Debugger.enable"); cdp.on("Debugger.scriptParsed", (e) => { where[e.scriptId] = /\/js\/([\w-]+)\.[0-9a-f]{10}\.js/.test(e.url || "") ? /\/js\/([\w-]+)\.[0-9a-f]{10}\.js/.exec(e.url)[1] : idAt(e.startLine); });
  await cdp.send("Debugger.setSkipAllPauses", { skip: true });
  await cdp.send("Performance.enable"); await cdp.send("Profiler.enable"); await cdp.send("Profiler.setSamplingInterval", { interval: 200 });
  await cdp.send("Profiler.startPreciseCoverage", { callCount: true, detailed: false, allowTriggeredUpdates: false });
  const metrics = async () => { const m = await cdp.send("Performance.getMetrics"); const x = {}; m.metrics.forEach((y) => { x[y.name] = y.value; }); return x; };
  const counters = () => pg.evaluate(() => Object.assign({}, window.__pf, { where: undefined, nodes: document.getElementsByTagName("*").length }));
  async function step(name, fn) {
    const r = {};
    try {
      await pg.waitForTimeout(400);
      await cdp.send("Profiler.takePreciseCoverage");                       // the counts start again from here
      const m0 = await metrics(), c0 = await counters(), t0 = await pg.evaluate(() => performance.now());
      await cdp.send("Profiler.start");
      await fn();
      const s = await K.settle(pg, t0);
      const { profile } = await cdp.send("Profiler.stop");
      const cov = await cdp.send("Profiler.takePreciseCoverage");
      const m1 = await metrics(), c1 = await counters();
      const by = {}; let total = 0;
      for (const sc of cov.result) { if (!/index\.html|\/js\/[\w-]+\.[0-9a-f]{10}\.js/.test(sc.url)) continue; const blk = where[sc.scriptId] || "?"; for (const f of sc.functions) { const n = f.ranges[0].count; if (!n || !f.functionName) continue; total += n; const k = f.functionName + "@" + blk; by[k] = (by[k] || 0) + n; } }
      const top = Object.entries(by).sort((a, b) => b[1] - a[1]);
      const calls = {}; top.slice(0, 30).forEach(([k, n]) => { calls[k] = n; });
      top.forEach(([k, n]) => { if (WATCH.indexOf(k.split("@")[0]) >= 0) calls[k] = n; });
      Object.assign(r, s, { calls, called: total, self: K.costly(profile, 12),
        script: Math.round((m1.ScriptDuration - m0.ScriptDuration) * 1000), style: Math.round((m1.RecalcStyleDuration - m0.RecalcStyleDuration) * 1000), layout: Math.round((m1.LayoutDuration - m0.LayoutDuration) * 1000),
        layouts: m1.LayoutCount - m0.LayoutCount, styles: m1.RecalcStyleCount - m0.RecalcStyleCount,
        strCalls: c1.str - c0.str, strKB: Math.round((c1.strBytes - c0.strBytes) / 102.4) / 10, parseCalls: c1.parse - c0.parse, parseKB: Math.round((c1.parseBytes - c0.parseBytes) / 102.4) / 10,
        stored: c1.set - c0.set, storedKB: Math.round((c1.setBytes - c0.setBytes) / 102.4) / 10, reads: c1.get - c0.get, readKB: Math.round((c1.getBytes - c0.getBytes) / 102.4) / 10, rects: c1.rect - c0.rect, nodes: c1.nodes - c0.nodes });
    } catch (e) { r.error = String(e.message).split("\n")[0]; }
    R.steps[name] = r;
    console.error(prof, name, JSON.stringify(Object.assign({}, r, { calls: undefined, self: undefined })), "\n   calls", JSON.stringify(r.calls), "\n   self", JSON.stringify(r.self));
  }
  const want = (k) => WHAT === "all" || WHAT.split(",").indexOf(k) >= 0;
  await pg.goto(URL0 + "#home"); await SETTLE(pg, 0, homeReady);
  const go = (k) => pg.evaluate((k) => { location.hash = "#" + k; }, k);
  // the page's board stands with a tile (step FX16): a function, never its text (as text it resolved at once and waited for nothing)
  const ready = (k) => pg.waitForFunction((k) => { const h = PORTAL.shell.hosts[k], R = h && h.shadowRoot; return !!(R && !h.hidden && R.querySelector(".wg-grid [data-wg]")); }, k, { timeout: 120000 });

  if (want("dashboard")) {
    // a dashboard of the portal opened for the first time, left and opened again, one of its marks clicked (a filter), the filter taken off
    await step("dashboard.open", async () => { await go("chargeback"); await ready("chargeback"); });
    await step("dashboard.home", async () => { await go("home"); });
    await step("dashboard.again", async () => { await go("chargeback"); await ready("chargeback"); });
    // a mark that filters: a member's own button of a chart (`data-mb`), the first that stands in view
    const mark = async () => pg.evaluate(() => { const r = PORTAL.shell.hosts.chargeback.shadowRoot; const els = [...r.querySelectorAll("[data-wg] [data-mb]")].filter((e) => { const b = e.getBoundingClientRect(); return b.width > 6 && b.height > 6; }); const e = els[0]; if (!e) return null; e.scrollIntoView({ block: "center" }); const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2, els.length]; });
    const p = await mark();
    if (p) { await step("dashboard.filter", () => pg.mouse.click(p[0], p[1])); await step("dashboard.unfilter", () => pg.mouse.click(p[0], p[1])); } else R.steps["dashboard.filter"] = { error: "no mark found" };
    // (plan step PF12) a mark at the top of the page clicked, the reader at the top: a month's column of the first chart, and again
    const top = async () => pg.evaluate(() => { window.scrollTo(0, 0); const r = PORTAL.shell.hosts.chargeback.shadowRoot; const e = [...r.querySelectorAll("[data-wg] button.col")].filter((x) => { const b = x.getBoundingClientRect(); return b.width > 4 && b.height > 4 && b.top > 0 && b.bottom < innerHeight; })[0]; if (!e) return null; const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.bottom - 3]; });
    const q = await top();
    if (q) { await step("dashboard.filterTop", () => pg.mouse.click(q[0], q[1])); await step("dashboard.unfilterTop", () => pg.mouse.click(q[0], q[1])); } else R.steps["dashboard.filterTop"] = { error: "no column found" };
    await step("dashboard.scroll", async () => { await pg.mouse.move(700, 500); for (let i = 0; i < 10; i++) { await pg.mouse.wheel(0, 400); await pg.waitForTimeout(60); } });
    R.tiles = await pg.evaluate(() => PORTAL.shell.hosts.chargeback.shadowRoot.querySelectorAll("section.panel").length);
    // the app loaded again, the home first and then the dashboard: a second visit (plan step PF4: the opening's answers kept in the
    // browser's database under the data's fingerprint)
    await pg.waitForTimeout(2500); await pg.goto(URL0 + "#home"); await pg.reload(); await SETTLE(pg, 0, homeReady); await pg.waitForTimeout(800);
    await step("dashboard.revisit", async () => { await go("chargeback"); await ready("chargeback"); });
  }
  if (want("edit") || want("editblock")) {
    // the same dashboard's editing screen: opened, a tile picked, its form changed, its width changed, Undo, Done
    await go("chargeback"); await ready("chargeback"); await pg.waitForTimeout(800);
    await step("edit.open", async () => { await pg.evaluate(() => document.getElementById("portal-edit").click()); await pg.waitForFunction(() => { const e = [...document.querySelectorAll("#ed *")].find((x) => x.shadowRoot && x.shadowRoot.querySelector(".wg-board")); return !!(e && e.shadowRoot.querySelector("section.panel")); }, null, { timeout: 30000 }); });
    const RT = "[...document.querySelectorAll('#ed *')].find((e) => e.shadowRoot && e.shadowRoot.querySelector('.wg-board')).shadowRoot";
    // the third tile, by its head (a tile is `[data-wg]`; its title an h4 since the tiles are ordinary charts, step OL-5)
    const p = await pg.evaluate("(() => { const t = " + RT + ".querySelectorAll('[data-wg]')[2], h = t.querySelector('.hd, .panel-head') || t, r = h.getBoundingClientRect(); return [r.left + 12, r.top + 10]; })()");
    await step("edit.pick", () => pg.mouse.click(p[0], p[1]));
    // the tile chosen dragged by its body, the drag taken back, the tile chosen again (plan step PF2)
    const mid = await pg.evaluate("(() => { const r = " + RT + ".querySelectorAll('[data-wg]')[2].getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()");
    await step("edit.drag", async () => { await pg.mouse.move(mid[0], mid[1]); await pg.mouse.down(); for (let i = 1; i <= 20; i++) await pg.mouse.move(mid[0] + 300 * i / 20, mid[1] + 120 * i / 20); await pg.mouse.up(); });
    await step("edit.dragUndo", () => pg.evaluate(() => { const b = document.getElementById("ed-undo"); if (b) b.click(); }));
    await step("edit.pickAgain", () => pg.mouse.click(p[0], p[1]));
    await step("edit.form", () => pg.evaluate(() => { const b = [...document.querySelectorAll("#ed-dt-form [data-v]")].find((x) => !x.classList.contains("on") && /^(Bars|Columns)$/.test((x.title || x.getAttribute("aria-label") || x.textContent).trim())); if (!b) throw new Error("no form to choose"); b.click(); }));
    await step("edit.width", () => pg.evaluate(() => { const b = [...document.querySelectorAll(".pn-tile")].find((x) => x.textContent.trim() === "6"); if (!b) throw new Error("no width 6"); b.click(); }));
    await step("edit.nudgeOther", async () => { const q = await pg.evaluate("(() => { const t = " + RT + ".querySelectorAll('[data-wg]')[1], h = t.querySelector('.hd, .panel-head') || t, r = h.getBoundingClientRect(); return [r.left + 12, r.top + 10]; })()"); await pg.mouse.click(q[0], q[1]); });
    await step("edit.undo", () => pg.evaluate(() => { const b = document.getElementById("ed-undo"); if (b) b.click(); }));
    // a living block added to the dashboard from the rail and taken back: asked by its own word (`editblock`), since it takes the
    // page's engine tens of seconds today (plan step PF2's measurement; the dashboards' engine is PF4's)
    if (WHAT.split(",").indexOf("editblock") >= 0) {
      await step("edit.addBlock", () => K.tools(pg).block());
      await step("edit.blockUndo", () => pg.evaluate(() => { const b = document.getElementById("ed-undo"); if (b) b.click(); }));
    }
    await step("edit.done", () => pg.click("#ed-done"));
  }
  if (want("slide") || want("present") || want("chart")) {
    const D = await K.deck30(pg), sid = D.slides[1];
    const things = []; for (let i = 0; i < 10; i++) { const c = i % 8, r = Math.floor(i / 8), id = "oq" + String(i).padStart(6, "0"); things.push(i % 3 === 1 ? { id, k: "text", x: 0.4 + c * 1.15, y: 1.4 + r * 0.75, w: 1.05, h: 0.6, paras: [{ t: "Item " + (i + 1) }] } : { id, k: "shape", p: "rect", x: 0.4 + c * 1.15, y: 1.4 + r * 0.75, w: 1.05, h: 0.6, t: "Step " + (i + 1) }); }
    await K.fill(pg, sid, things);
    if (want("slide")) {
      await step("slide.editOpen", () => K.edit(pg, sid));
      const T = K.tools(pg);
      await step("slide.pick", () => T.clickThing("oq000000"));
      await step("slide.nudge", () => pg.keyboard.press("ArrowRight"));
      await step("slide.drag", () => T.drag("oq000000", 160, 90));
      await step("slide.undo", () => pg.click("#ed-undo"));
      await step("slide.type", async () => { await T.type("oq000001", " word"); });      // a word typed in a text (plan step PF2), then the text left
      await step("slide.typeEnd", () => pg.keyboard.press("Escape"));
      await step("slide.pickOther", () => T.clickThing("oq000003"));
      await step("slide.pickBack", () => T.clickThing("oq000000"));
      await step("slide.pickOther2", () => T.clickThing("oq000003"));
      await step("slide.addTable", () => T.chip("table"));
      await step("slide.addBlock", () => T.block());
      await step("slide.blockNudge", () => pg.keyboard.press("ArrowRight"));
      await step("slide.blockUndo", () => pg.click("#ed-undo"));
      await step("slide.done", () => K.done(pg));
    }
    if (want("chart")) {
      // a chart on a slide among ten things (plan step PF2b: a chart's own drawing on the stage and its small copy): another thing
      // nudged beside it, the chart chosen and nudged, Undo
      const sid2 = D.slides[2], ch = things.map((q) => Object.assign({}, q, { id: q.id.replace("oq", "or") })).concat([{ id: "orchart1", k: "chart", x: 5, y: 3.2, w: 4.6, h: 3.2, from: "chargeback", kpi: { form: "columns", m: "amount", dims: ["coe"], title: "Amount by CoE" } }]);
      await K.fill(pg, sid2, ch);
      await step("chart.editOpen", () => K.edit(pg, sid2));
      const T = K.tools(pg);
      await step("chart.pickOther", () => T.clickThing("or000000"));
      await step("chart.nudgeOther", () => pg.keyboard.press("ArrowRight"));
      await step("chart.pick", () => T.clickThing("orchart1"));
      await step("chart.nudge", () => pg.keyboard.press("ArrowRight"));
      await step("chart.undo", () => pg.click("#ed-undo"));
      await step("chart.done", () => K.done(pg));
    }
    if (want("present")) {
      const keys = D.slides.map((s) => "slide-" + s);
      await step("present.start", async () => { await pg.evaluate((k) => PORTAL.shell.present.deck(k, k[0]), keys); await pg.waitForFunction(() => { const h = PORTAL.shell.hosts[location.hash.slice(1)]; return !!(h && h.shadowRoot && h.shadowRoot.querySelector(".slv-show")); }, null, { timeout: 30000 }); });
      await step("present.next", () => pg.keyboard.press("ArrowRight"));
      await step("present.next2", () => pg.keyboard.press("ArrowRight"));
      await step("present.back", () => pg.keyboard.press("ArrowLeft"));
      await step("present.end", () => pg.keyboard.press("Escape"));
    }
  }
  R.errors = o.errors.slice(0, 8);
  console.log(JSON.stringify(R));
  await browser.close();
})();
