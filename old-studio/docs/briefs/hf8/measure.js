// HF8: where Save and Copy of a large data source spend their time. node measure.js <repo> <file> <laptop|slow> [acts=save,sheet,file,savesheet]
const path = require("path"), http = require("http"), fs = require("fs");
const REPO = process.argv[2], FILE = process.argv[3], PROF = process.argv[4] || "laptop", ACTS = (process.argv[5] || "save,sheet,file,savesheet").split(",");
const SITE = process.env.SITE || path.join(REPO, ".test");
const server = http.createServer((q, r) => { let f = decodeURIComponent(q.url.split("?")[0]); if (f.endsWith("/")) f += "index.html"; const p = path.join(SITE, f); if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); r.end(fs.readFileSync(p)); });
const say = (o) => console.log(JSON.stringify(o));
server.listen(0, async () => {
  process.env.PERF_URL = "http://localhost:" + server.address().port + "/index.html";
  const { chromium, open } = require(path.join(REPO, "tools/perf/lib.js"));
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => { try { localStorage.setItem("portal.example", "1"); } catch (e) {} window.claude = { use: (n) => Promise.resolve(n === "user" ? { canEdit: () => Promise.resolve(true) } : null) }; });
  const { pg, cdp, errors } = await open(browser, "laptop", { ctx });
  pg.setDefaultTimeout(1800000);
  if (process.env.SAY) pg.on("console", (m) => { if (m.type() === "error") console.error("page: " + m.text().slice(0, 300)); });
  await pg.goto(process.env.PERF_URL + "#home"); await pg.waitForTimeout(2500);
  // bring the file in as a person does
  const t00 = Date.now();
  await pg.evaluate(() => PORTAL.shell.pages.bringSource()); await pg.waitForTimeout(600);
  const fc = pg.waitForEvent("filechooser", { timeout: 30000 }); await pg.click("#br-choose");
  const w = await Promise.race([fc.then(() => null), pg.waitForSelector("#bringin #bi-choose, #bi-pop [data-way=\"up\"]", { state: "visible", timeout: 30000 }).then((h) => h, () => null)]); if (w) await w.click();
  await (await fc).setFiles(FILE);
  const seen = await pg.waitForFunction(() => { const big = document.getElementById("up-big-go"), nx = document.querySelector(".br-card #page-make"); return big ? "big" : nx && !nx.disabled && document.querySelector(".br-card .br-col") ? "read" : null; });
  if ((await seen.jsonValue()) === "big") { await pg.click("#up-big-go"); await pg.waitForFunction(() => { const nx = document.querySelector(".br-card #page-make"); return nx && !nx.disabled && document.querySelector(".br-card .br-col"); }); }
  await pg.click("#page-make"); await pg.waitForFunction(() => /^#data-/.test(location.hash) && !document.querySelector(".br-card"), null); await pg.waitForTimeout(4000);
  const id0 = (await pg.evaluate(() => location.hash)).slice(6);
  say({ brought: path.basename(FILE), s: (Date.now() - t00) / 1000, id: id0, rec: await pg.evaluate((i) => { const d = PORTAL.shell.pages.data(i); return { rows: d.rows.length, cols: d.cols.length, typed: Array.isArray(d.typed) ? d.typed.length : 0, sheet: d.sheet ? Object.keys(d.sheet).map((k) => k + ":" + (Array.isArray(d.sheet[k]) ? d.sheet[k].length : d.sheet[k])) : null, sums: d.sums.length, whole: !!(d.source && d.source.whole) }; }, id0) });
  if (PROF === "slow") await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  // spans: wall clock of what PORTAL lets us wrap
  await pg.evaluate(() => {
    const SP = window.__sp = {}; window.__said = [];
    const wrap = (o, k, name) => { const f = o && o[k]; if (typeof f !== "function") return; o[k] = function () { const t = performance.now(), s = SP[name] = SP[name] || { n: 0, ms: 0, first: t, last: t }; s.n++; if (s.depth) { return f.apply(this, arguments); } s.depth = 1; let r; try { r = f.apply(this, arguments); } catch (e) { s.depth = 0; s.ms += performance.now() - t; throw e; } s.depth = 0;
      if (r && typeof r.then === "function") { const a = SP[name + "~"] = SP[name + "~"] || { n: 0, ms: 0 }; a.n++; r.then(() => { a.ms += performance.now() - t; a.end = performance.now(); }, () => { a.ms += performance.now() - t; }); } s.ms += performance.now() - t; s.last = performance.now(); return r; }; Object.keys(f).forEach((q) => { o[k][q] = f[q]; }); };
    const P = PORTAL;
    ["copy", "cells", "edits", "alike", "readsOf", "readers", "parts", "bulk", "whole", "derive", "record", "column", "health", "brief", "formulas"].forEach((k) => wrap(P.sources, k, "sources." + k));
    ["said", "more", "sheet", "reaches", "values", "act", "lazy"].forEach((k) => wrap(P.cells, k, "cells." + k));
    ["any", "retyped", "copied", "keep", "kept", "head", "forget"].forEach((k) => wrap(P.ingest, k, "ingest." + k)); wrap(P.ingest.page, "align", "ingest.align");
    if (P.versions) ["made", "put", "rowKey", "changed", "match", "sorted", "keep", "recut"].forEach((k) => wrap(P.versions, k, "versions." + k));
    if (P.sheetface) Object.keys(P.sheetface).forEach((k) => wrap(P.sheetface, k, "sheetface." + k));
    if (P.profile) ["of", "quality", "one", "more"].forEach((k) => wrap(P.profile, k, "profile." + k));
    wrap(P, "dataAgain", "dataAgain");
  });
  const measure = async (name, act, ready, arg) => {
    await pg.evaluate(() => { for (const k in window.__sp) delete window.__sp[k]; window.__lt.length = 0; window.__gap = 0; window.__msgs = []; let last = performance.now(); window.__beat = true; const beat = () => { const t = performance.now(); window.__gap = Math.max(window.__gap, t - last); last = t; if (window.__beat) requestAnimationFrame(beat); }; requestAnimationFrame(beat);
      window.__mo = setInterval(() => { const r = PORTAL.shell.hosts.data.shadowRoot, m = r && r.querySelector(".ds-fig-msg"), c = document.getElementById("cp-line"), b = document.getElementById("cp-go"); const t = (m ? m.textContent : "") + (b ? " | window: " + (c ? c.textContent : "") + " [" + b.textContent + (b.disabled ? ", greyed" : "") + "]" : ""); if (t && window.__msgs[window.__msgs.length - 1] !== t) window.__msgs.push(t); }, 50); });
    await cdp.send("Profiler.enable"); await cdp.send("Profiler.setSamplingInterval", { interval: 1000 }); await cdp.send("Profiler.start");
    const t0 = await pg.evaluate(() => performance.now()); const T0 = Date.now();
    await act();
    const r = await pg.evaluate(async ([t0, rf, arg]) => {
      const ok = new Function("a", "return (" + rf + ")(a)"); let tr = null;
      for (;;) { let y = false; try { y = await ok(arg); } catch (e) {} if (y) { tr = performance.now(); break; } await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0))); }
      for (;;) { const n = window.__lt.length; await new Promise((r) => setTimeout(r, 800)); if (window.__lt.length === n) break; }
      window.__beat = false; clearInterval(window.__mo);
      const lts = window.__lt.filter((x) => x[0] + x[1] >= t0), lastEnd = lts.reduce((m, x) => Math.max(m, x[0] + x[1]), 0);
      const sp = {}; Object.keys(window.__sp).forEach((k) => { const s = window.__sp[k]; if (s.ms >= 5) sp[k] = Math.round(s.ms) + (s.n > 1 ? " (" + s.n + ")" : ""); });
      return { ready: Math.round(tr - t0), quiet: Math.round(Math.max(tr, lastEnd) - t0), longest: Math.round(lts.reduce((m, x) => Math.max(m, x[1]), 0)), longTasks: lts.length, blocked: Math.round(lts.reduce((s, x) => s + x[1], 0)), gap: Math.round(window.__gap), spans: sp, msgs: window.__msgs };
    }, [t0, ready.toString(), arg === undefined ? null : arg]);
    const p = (await cdp.send("Profiler.stop")).profile, self = {}, dt = p.timeDeltas, by = {}; p.nodes.forEach((n) => { by[n.id] = n; });
    p.samples.forEach((id, i) => { const n = by[id], c = n.callFrame, k = (c.functionName || "(anonymous)") + (c.url ? " @" + (c.lineNumber + 1) + ":" + (c.columnNumber + 1) : ""); self[k] = (self[k] || 0) + (dt[i] || 0); });
    const tot = Object.keys(self).filter((k) => !/^\((idle|program)\)/.test(k)).reduce((s, k) => s + self[k], 0);
    r.cpuMs = Math.round(tot / 1000); r.top = Object.keys(self).filter((k) => !/^\((idle|program)\)/.test(k)).sort((a, b) => self[b] - self[a]).slice(0, 14).map((k) => k + " " + Math.round(self[k] / 1000));
    say(Object.assign({ case: name, profile: PROF }, r)); return r;
  };
  const R = "PORTAL.shell.hosts.data.shadowRoot";
  const editCell = async () => {
    await pg.click("#ds-figures"); await pg.waitForFunction(() => { const r = PORTAL.shell.hosts.data.shadowRoot; return r.getElementById("ds-fig-save") && !r.getElementById("ds-fig-save").disabled; }); await pg.waitForTimeout(1500);
    const cell = await pg.$('#ds-fig-grid [data-r="3"][data-c="9"]'); await cell.click(); await pg.keyboard.type("17"); await pg.keyboard.press("Enter"); await pg.waitForTimeout(600);
  };
  const saved = () => { const r = PORTAL.shell.hosts.data.shadowRoot; return !!r.getElementById("ds-said") && !r.getElementById("ds-fig-save"); };
  const copied = (from) => /^#data-/.test(location.hash) && location.hash !== "#data-" + from && !document.getElementById("cp-go") && !!PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid [data-r]");
  // Copy… pressed: the window where the source is a file's (the way chosen), or the copy made at once (a typed source) -> true where the window stands
  const copyAs = async (as) => { await pg.click("#ds-copy"); const w = await pg.waitForFunction((from) => document.getElementById("cp-go") ? "win" : location.hash !== "#data-" + from ? "made" : null, id0); if ((await w.jsonValue()) !== "win") return false; await pg.click('#cp-as button:nth-of-type(' + (as === "sheet" ? 1 : 2) + ")"); await pg.waitForTimeout(400); return true; };
  try {
    for (const a of ACTS) {
      await pg.evaluate((i) => { if (location.hash !== "#data-" + i) location.hash = "#data-" + i; }, id0); await pg.waitForTimeout(3000);
      if (a === "save") { await editCell(); await measure("save (file's source, one cell changed)", () => pg.click("#ds-fig-save"), saved); }
      if (a === "probe") { await measure("probe: the reader's job on the page's own thread", () => pg.evaluate((i) => { const d = PORTAL.shell.pages.data(i), S = PORTAL.sources, c = S.cells(d), light = {}; Object.keys(d).forEach((q) => { if (q !== "rows" && q !== "dims" && q !== "typed" && q !== "sheet") light[q] = d[q]; }); const csv = c.map((r) => r.map((x) => '"' + x.replace(/"/g, '""') + '"').join(",")).join("\n"); window.__pr = 0; const map = { old: light, head: 0 }; if (d.month) map.month = d.labels[d.month]; if (d.kinds) map.kinds = d.kinds; const t = performance.now(); PORTAL.ingest.retyped("x.csv", new TextEncoder().encode(csv), map).then((r) => { window.__pr = Math.round(performance.now() - t); window.__prr = r.data.rows.length; }); }, id0), () => window.__pr > 0); say({ probeMs: await pg.evaluate(() => [window.__pr, window.__prr]) }); }
      if (a === "save2") { await editCell(); await measure("save again (one cell changed)", () => pg.click("#ds-fig-save"), saved); }
      if (a === "copynow") { await measure("copy: made at once (a typed source)", () => pg.click("#ds-copy"), copied, id0); }
      if (a === "sheet") { if (!(await copyAs("sheet"))) { say({ case: "copy: A free sheet", note: "no window: this source is copied at once", made: await pg.evaluate(() => location.hash) }); continue; } await measure("copy: A free sheet", () => pg.click("#cp-go"), copied, id0); }
      if (a === "file") { if (!(await copyAs("file"))) { say({ case: "copy: Another file source", note: "no window: copied at once" }); continue; } await measure("copy: Another file source", () => pg.click("#cp-go"), copied, id0); }
      if (a === "savesheet") {   // the free sheet copy, saved after one cell
        const l = await pg.evaluate(() => JSON.parse(localStorage.getItem("portal.pages") || "[]").filter((p) => p.file === "Typed figures.csv").map((p) => p.id)); if (!l.length) continue;
        await pg.evaluate((i) => { location.hash = "#data-" + i; }, l[l.length - 1]); await pg.waitForTimeout(4000);
        await editCell(); await measure("save (the free sheet copy, one cell changed)", () => pg.click("#ds-fig-save"), saved);
      }
    }
  } catch (e) { say({ stopped: String(e && e.stack || e).slice(0, 600) }); }
  if (errors.length) say({ errors: errors.slice(0, 5) });
  await browser.close(); server.close();
});
