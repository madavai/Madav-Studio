// The measuring kit of the performance audit (docs/history/performance-audit.md): one browser, three profiles, the page's own
// long tasks and slow inputs, and how much memory and how many elements it holds. Read by the scripts of this folder; run.js runs them.
const PW = require("playwright");
// a page served over HTTP/2 with the run's own certificate (serve.js H2=1): the browser takes it
const chromium = { launch: (o) => PW.chromium.launch(Object.assign({}, o, /^https:/.test(process.env.PERF_URL || "") ? { args: ((o && o.args) || []).concat(["--ignore-certificate-errors"]) } : {})) };
const path = require("path"), os = require("os"), fs = require("fs"), cp = require("child_process");
const ROOT = path.join(__dirname, "..", "..");
const URL0 = process.env.PERF_URL || "http://localhost:8800/index.html";
const XLSX = path.join(ROOT, "sample", "made-up", "inbox", "chargeback", "2026.xlsx");      // the sample's largest file
// The dashboard these tools measure (step CL8: the built-in pages left the code, so no tool opens one): the walk's own small dashboard,
// "Walk sales" (tools/walkdash.js, step CL4; the document tests/walk_dashboard.json), a dashboard made from a file: ten tiles, three
// measures, five groupings and ten months, drawn in the host `sheet` under the address "#" + WD.key. `open(browser, prof, { dash: true })`
// gives it to the browser before its page opens, as the walk's `newContext({ dash: true })` does (`dash: 2`: "Walk hours" beside it,
// `WD.more`); `dashReady(key)`: it shows with tiles of its own (for SETTLE, in the page);
// `colAtTop`: in the page, a month's column that stands in view with the reader at the top -> where to click it, or null
const WD = require("../walkdash.js");
const dashReady = (k) => new Function("const S = PORTAL.shell, h = S && S.hosts && S.hosts.sheet, r = h && h.shadowRoot; return !!(location.hash === '#" + (k || WD.key) + "' && r && !h.hidden && r.querySelector('[data-wg^=\"" + (k || WD.key) + "-\"]') && h.getBoundingClientRect().height > 50);");
const colAtTop = () => { scrollTo(0, 0); const R = PORTAL.shell.hosts.sheet.shadowRoot; const e = [...R.querySelectorAll("[data-wg] button.col")].filter((x) => { const b = x.getBoundingClientRect(); return b.width > 4 && b.height > 4 && b.top > 0 && b.top < innerHeight - 40; })[0]; if (!e) return null; const b = e.getBoundingClientRect(); return [b.left + b.width / 2, Math.min(b.bottom - 3, innerHeight - 20)]; };
// the ten-slide presentation the walkthrough brings in (tools/make-deck.py), made once into a folder of its own
function deck() {
  const dir = path.join(os.tmpdir(), "portal-perf-deck"), f = path.join(dir, "Annual review.pptx");
  if (!fs.existsSync(f)) { fs.mkdirSync(dir, { recursive: true }); for (const py of ["python3", "python"]) { try { cp.execFileSync(py, [path.join(ROOT, "tools", "make-deck.py"), dir], { stdio: "ignore" }); break; } catch (e) {} } }
  return f;
}
const INIT = () => {
  window.__lt = [];
  try { new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push([e.startTime, e.duration]); }).observe({ type: "longtask", buffered: true }); } catch (e) {}
  window.__ev = [];
  try { new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__ev.push([e.name, e.startTime, e.duration, e.interactionId || 0]); }).observe({ type: "event", durationThreshold: 16, buffered: true }); } catch (e) {}
};
// laid in the page before it loads: frames and timers asked for, timers alive, data parsed
const WATCH = () => {
  const W = window.__st = { raf: 0, fired: 0, alive: {}, parse: 0 };
  const r0 = window.requestAnimationFrame; window.requestAnimationFrame = function (f) { return r0.call(window, function (t) { W.raf++; return f(t); }); };
  const t0 = window.setTimeout; window.setTimeout = function () { const x = [].slice.call(arguments), f = x[0]; if (typeof f !== "function") return t0.apply(window, x); const a = x.slice(2); x[0] = function () { W.fired++; return f.apply(this, a); }; return t0.apply(window, x); };
  const i0 = window.setInterval, c0 = window.clearInterval; window.setInterval = function () { const x = [].slice.call(arguments), f = x[0]; if (typeof f !== "function") return i0.apply(window, x); const a = x.slice(2); x[0] = function () { W.fired++; return f.apply(this, a); }; const id = i0.apply(window, x); W.alive[id] = 1; return id; };
  window.clearInterval = function (id) { delete W.alive[id]; return c0.apply(window, arguments); };
  const jp = JSON.parse; JSON.parse = function (t) { W.parse += t ? String(t).length : 0; return jp.apply(JSON, arguments); };
};
// in the page: wait until `ready()` and then until quietMs pass with no long task; times relative to t0 (performance.now())
const SETTLE = async (pg, t0, readyFn, quietMs = 1500, maxMs = 120000) => pg.evaluate(async ([t0, rf, quiet, max]) => {
  const ready = new Function("return (" + rf + ")()");
  let tr = null; const start = performance.now();
  while (performance.now() - start < max) { let ok = false; try { ok = ready(); } catch (e) {} if (ok) { tr = performance.now(); break; } await new Promise((r) => setTimeout(r, 25)); }
  for (;;) { const n = window.__lt.length; await new Promise((r) => setTimeout(r, quiet)); if (window.__lt.length === n) break; if (performance.now() - start > max) break; }
  const lts = window.__lt.filter((x) => x[0] >= t0);
  const lastEnd = lts.reduce((m, x) => Math.max(m, x[0] + x[1]), 0);
  const evs = (window.__ev || []).filter((x) => x[1] >= t0 && x[3]);
  return { input: Math.round(evs.reduce((m, x) => Math.max(m, x[2]), 0)), ready: tr == null ? null : Math.round(tr - t0), usable: Math.round(Math.max(tr || 0, lastEnd) - t0), longTasks: lts.length, longest: Math.round(lts.reduce((m, x) => Math.max(m, x[1]), 0)), blocking: Math.round(lts.reduce((s, x) => s + Math.max(0, x[1] - 50), 0)) };
}, [t0, readyFn.toString(), quietMs, maxMs]);
const PROFILES = {
  laptop: { ctx: { viewport: { width: 1440, height: 900 } }, cpu: 1, net: null },
  slow: { ctx: { viewport: { width: 1440, height: 900 } }, cpu: 4, net: null },
  phone: { ctx: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }, cpu: 4, net: { offline: false, latency: 150, downloadThroughput: 10e6 / 8, uploadThroughput: 3e6 / 8 } },
};
async function open(browser, prof, opts = {}) {
  const P = PROFILES[prof]; const ctx = opts.ctx || await browser.newContext(P.ctx);
  if (opts.dash) await WD.give(ctx, opts.dash === 2);      // the walk's own small dashboard, before the page opens (step CL8)
  const pg = await ctx.newPage(); await pg.addInitScript(INIT);
  const cdp = await ctx.newCDPSession(pg);
  if (P.cpu > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: P.cpu });
  if (P.net) { await cdp.send("Network.enable"); await cdp.send("Network.emulateNetworkConditions", P.net); }
  const errors = []; pg.on("pageerror", (e) => errors.push(e.message));
  return { ctx, pg, cdp, errors };
}
const homeReady = () => { const h = PORTAL.shell && PORTAL.shell.hosts && PORTAL.shell.hosts.home; return !!(h && h.shadowRoot && h.shadowRoot.childElementCount && h.getBoundingClientRect().height > 50 && location.hash === "#home"); };
const viewReady = (k) => new Function("const h = PORTAL.shell.hosts['" + k + "']; return !!(h && h.shadowRoot && h.shadowRoot.childElementCount > 1 && h.getBoundingClientRect().height > 50);");
async function heap(cdp) {
  await cdp.send("HeapProfiler.enable"); await cdp.send("HeapProfiler.collectGarbage"); await cdp.send("HeapProfiler.collectGarbage");
  await cdp.send("Performance.enable"); const m = await cdp.send("Performance.getMetrics"); const g = (n) => (m.metrics.find((x) => x.name === n) || {}).value;
  return { heapMB: +(g("JSHeapUsedSize") / 1048576).toFixed(1), nodes: g("Nodes"), listeners: g("JSEventListeners"), documents: g("Documents") };
}
// Data first, strict (step DA3d3 of docs/plan-data.md): a file makes a data source, and a dashboard is made from a source that exists.
// `fromSource(page, id)`: a dashboard asked of a data source on the dashboards' side (step DH2: a data source's page makes none): New
// dashboard's start window, the source's card under From your data, Create; the window Make a dashboard opens on its charts. Without
// `id`, the source whose page shows
async function fromSource(page, id) {
  id = id || (await page.evaluate(() => location.hash.replace("#data-", ""))); await page.evaluate(() => PORTAL.shell.documents.newDashboard());
  const card = '.cz-c[data-tp="src:' + id + '"]'; await page.waitForSelector(card, { timeout: 60000 }); await page.click(card); await page.click("#tp-make");
}
// `fileRead`: the window New data source has read its file (in the page). `dashOf(pg, ms)`, once it has: Make the data source, its
// page, then the source picked in New dashboard, and the window Make a dashboard stands on its Columns step, Next: Charts ready. -> false where the source
// could not be kept (the app's card says so)
const fileRead = () => { const b = document.querySelector(".br-card #page-make"); return !!b && !b.disabled && !!document.querySelector(".br-card .br-col"); };
async function dashOf(pg, ms) {
  const t = { timeout: ms == null ? 60000 : ms };
  await pg.waitForFunction(fileRead, null, t); await pg.click("#page-make");
  const at = await pg.waitForFunction(() => { const c = document.querySelector(".pz-card, .pt-card, .up-card"); return c && !document.getElementById("page-make") && /could not be kept/.test(c.textContent) ? "not" : /^#data-/.test(location.hash) && !document.querySelector(".br-card") && PORTAL.shell.hosts.data && PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid") ? "page" : null; }, null, t);
  if ((await at.jsonValue()) === "not") return false;
  await pg.waitForTimeout(400); await fromSource(pg);
  await pg.waitForSelector(".br-card #br-picks", t); await pg.waitForTimeout(300); await pg.click("#br-prev");      // it opens on its charts; Columns and filters is the way back
  await pg.waitForFunction(() => { const x = document.getElementById("br-next"); return x && !x.disabled; }, null, t); await pg.waitForTimeout(300);
  return true;
}
module.exports = { ROOT, URL0, XLSX, WD, dashReady, colAtTop, deck, chromium, WATCH, SETTLE, PROFILES, open, homeReady, viewReady, heap, fileRead, fromSource, dashOf };
