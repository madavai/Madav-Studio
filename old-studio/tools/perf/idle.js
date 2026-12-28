// What the page does while nobody touches it (the deep review, docs/history/performance-deep-review.md): over five seconds of
// stillness on the home, a dashboard, a slide read, its editing screen with a living block chosen, and the show: the frames it asked
// for (requestAnimationFrame), the timers that fired, and the browser's own counters (script, layout and style time, layouts).
// A still page should ask for nothing; whatever it asks for here is spent on every open tab, battery included.
//
//   node tools/perf/idle.js [laptop|slow]      prints one JSON line; a row per place to stderr
//
// Build first (python3 -m engine build) and serve (node tools/perf/serve.js).
const { URL0, chromium, SETTLE, homeReady, dashReady, WD } = require("./lib.js");      // the dashboard: the walk's own (step CL8), Chargeback before
const K = require("./slidekit.js");
const prof = process.argv[2] || "laptop", SECS = 5;
const WATCH = () => {
  const I = window.__idle = { raf: 0, timeout: 0, interval: 0, by: {} };
  const tag = () => { const l = (new Error().stack || "").split("\n")[3] || ""; const m = /:(\d+):\d+\)?$/.exec(l); return m ? "line " + m[1] : "?"; };
  const r0 = window.requestAnimationFrame; window.requestAnimationFrame = function (f) { const w = tag(); return r0.call(window, function (t) { I.raf++; I.by["raf " + w] = (I.by["raf " + w] || 0) + 1; return f(t); }); };
  const t0 = window.setTimeout; window.setTimeout = function (f, ms) { if (typeof f !== "function") return t0.apply(window, arguments); const a = [].slice.call(arguments, 2), w = tag(); return t0.call(window, function () { I.timeout++; I.by["timeout " + w] = (I.by["timeout " + w] || 0) + 1; return f.apply(this, a); }, ms); };
  const i0 = window.setInterval; window.setInterval = function (f, ms) { if (typeof f !== "function") return i0.apply(window, arguments); const a = [].slice.call(arguments, 2), w = tag(); return i0.call(window, function () { I.interval++; I.by["interval " + w] = (I.by["interval " + w] || 0) + 1; return f.apply(this, a); }, ms); };
};
(async () => {
  const fs = require("fs"), path = require("path"), lines = fs.readFileSync(require("../testpage.js").file(), "utf8").split("\n");
  const starts = []; lines.forEach((l, i) => { const re = /<script([^>]*)>/g; let m; while ((m = re.exec(l))) { const id = /id="([^"]+)"/.exec(m[1]); starts.push([i, id ? id[1] : "line" + (i + 1)]); } });
  const idAt = (ln) => { let r = "?"; for (const [i, id] of starts) { if (i <= ln) r = id; else break; } return r; };
  const browser = await chromium.launch(); const o = await K.start(browser, prof, { dash: true }); const { pg, cdp } = o; await pg.addInitScript(WATCH); const R = { profile: prof, seconds: SECS, places: {} };
  await cdp.send("Performance.enable");
  const metrics = async () => { const m = await cdp.send("Performance.getMetrics"); const x = {}; m.metrics.forEach((y) => { x[y.name] = y.value; }); return x; };
  async function still(name) {
    await pg.waitForTimeout(2500);                                            // what the arrival itself started has ended
    const m0 = await metrics(), c0 = await pg.evaluate(() => JSON.parse(JSON.stringify(window.__idle)));
    await pg.waitForTimeout(SECS * 1000);
    const m1 = await metrics(), c1 = await pg.evaluate(() => JSON.parse(JSON.stringify(window.__idle)));
    const by = {}; Object.keys(c1.by).forEach((k) => { const n = c1.by[k] - (c0.by[k] || 0); if (n > 0) { const m = /^(\w+) line (\d+)$/.exec(k); const kk = m ? m[1] + " " + idAt(+m[2] - 1) : k; by[kk] = (by[kk] || 0) + n; } });
    const row = { frames: c1.raf - c0.raf, timeouts: c1.timeout - c0.timeout, intervals: c1.interval - c0.interval, scriptMs: Math.round((m1.ScriptDuration - m0.ScriptDuration) * 1000), taskMs: Math.round((m1.TaskDuration - m0.TaskDuration) * 1000),
      layoutMs: Math.round((m1.LayoutDuration - m0.LayoutDuration) * 1000), styleMs: Math.round((m1.RecalcStyleDuration - m0.RecalcStyleDuration) * 1000), layouts: m1.LayoutCount - m0.LayoutCount, styles: m1.RecalcStyleCount - m0.RecalcStyleCount, by };
    R.places[name] = row; console.error(prof, name, JSON.stringify(row));
  }
  await pg.goto(URL0 + "#home"); await SETTLE(pg, 0, homeReady);
  await still("home");
  await pg.evaluate((k) => { location.hash = "#" + k; }, WD.key); await SETTLE(pg, await pg.evaluate(() => performance.now()), dashReady());
  await still("dashboard");
  const D = await K.deck30(pg), sid = D.slides[1];
  await K.fill(pg, sid, [{ id: "oq000000", k: "shape", p: "rect", x: 0.5, y: 1.5, w: 2, h: 1, t: "A shape" }, { id: "oq000001", k: "text", x: 3, y: 1.5, w: 3, h: 1, paras: [{ t: "Some words" }] }]);
  await pg.evaluate((k) => { location.hash = "#slide-" + k; }, sid); await pg.waitForTimeout(1200);
  await still("slide read");
  await K.edit(pg, sid);
  await still("editing screen, nothing chosen");
  const T = K.tools(pg);
  await T.clickThing("oq000000");
  await still("editing screen, a shape chosen");
  try { await T.block(); await still("editing screen, a living block chosen"); } catch (e) { R.places["editing screen, a living block chosen"] = { error: String(e.message).split("\n")[0] }; }
  await K.done(pg);
  await still("slide read, with a living block");
  try {
    const keys = D.slides.map((s) => "slide-" + s);
    await pg.evaluate((k) => PORTAL.shell.present.deck(k, k[1]), keys); await pg.waitForTimeout(1500);
    await still("presenting the slide with a living block");
    await pg.keyboard.press("Escape");
  } catch (e) { R.places.presenting = { error: String(e.message).split("\n")[0] }; }
  await pg.evaluate(() => { location.hash = "#home"; }); await pg.waitForTimeout(1500);
  await still("home again, after all of it");
  R.errors = o.errors.slice(0, 8);
  console.log(JSON.stringify(R));
  await browser.close();
})();
