// Plan step PF12: the measures of a block of the engine (a dashboard made from a file; until step CL8 also the four Ops KPI blocks, which
// left the code with the built-in pages) asked through the engine's book of sums where they read the line's own record (a measure
// joined from another page, `ids`, never). This check holds that
// nothing changes on screen or in what is read: every tile's written words, its classes and the figures the page hands a reader
// (`assist.read()`), with the book, the lists made once and, since step SP3, the columns' way on and off (`PORTAL.ledger.on`, `lists`, `PORTAL.columns.on`), after opening and after a month's column clicked, clicked
// again, and the same twice more (the lines a filter lets through are the same list again, so their sums come from the book).
//   node tools/perf/joined-check.js [quick]   prints one JSON line { compared, differ: [...], differCount, kept }; exit 1 on a difference,
//                                             or when nothing was answered from the book where it must be (both dashboards)
//   Two dashboards made from a file: `file`, the sample's largest file brought in and made as a person does, and `walk`, the walk's own
//   small dashboard given to the browser (tools/walkdash.js; lib.js `WD`), where the blocks of the Ops KPI page stood until step CL8.
//   quick (run by tests/test_budgets.py): the same run since step CL8 (before: the file's dashboard and the block of CHRs, of five)
// Build first (python3 -m engine build). It serves the test page itself on a free port unless PERF_URL names a page already served.
const path = require("path"), http = require("http"), fs = require("fs"), SITE = path.dirname(require("../testpage.js").file());      // the page the checks walk (step NV1)
const server = process.env.PERF_URL ? null : http.createServer((q, r) => {
  let f = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (f.endsWith("/")) f += "index.html";
  const p = path.join(SITE, f); if (!p.startsWith(SITE) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "Content-Type": /\.html$/.test(p) ? "text/html; charset=utf-8" : /\.js$/.test(p) ? "text/javascript" : /\.json$/.test(p) ? "application/json" : "application/octet-stream" }); r.end(fs.readFileSync(p));
});
const go0 = (fn) => { if (!server) return fn(); server.listen(0, () => { process.env.PERF_URL = "http://localhost:" + server.address().port + "/index.html"; fn(); }); };
go0(() => { const { URL0, XLSX, chromium, SETTLE, homeReady, open, WD } = require("./lib.js");
const WHERE = ["file", "walk"];
// the page shown: its root, its engine, every tile as it reads and what a reader is handed (a dashboard's own id taken out of the text)
const READ = () => {
  const host = [...document.querySelectorAll("body *")].find((e) => e.shadowRoot && e.shadowRoot.querySelector("[data-wg]") && e.getBoundingClientRect().height > 0); if (!host) return null;
  const R = host.shadowRoot, L = PORTAL.kpiLive || { eng: {} }, k = Object.keys(L.eng).find((x) => L.eng[x] && L.eng[x].root === R) || location.hash.slice(1);
  const ids = /page-[a-z0-9]{6,12}/g, all = R.querySelectorAll("[data-wl]").length;
  if (all && L.eng[k] && L.eng[k].assist) L.eng[k].assist.read();      // what waits is drawn first
  const eng = L.eng[k], read = eng && eng.assist ? eng.assist.read() : null, s = eng && eng.sumsBook ? eng.sumsBook().counts : {};
  const tiles = [...R.querySelectorAll("[data-wg]")].map((n) => [[...n.classList].filter((c) => !/^(nt-|wg-sel$)/.test(c)).sort().join(" "), (n.innerText || "").replace(/\s+/g, " ").trim()]);
  return { tiles, read: JSON.stringify(read).replace(ids, "page"), kept: (s.asked || 0) - (s.made || 0) };
};
(async () => {
  const b = await chromium.launch(); const out = { compared: 0, differ: [], kept: {} };
  const same = (what, a, c) => { out.compared++; if (JSON.stringify(a) !== JSON.stringify(c)) out.differ.push({ what, on: JSON.stringify(a).slice(0, 200), off: JSON.stringify(c).slice(0, 200) }); };
  async function visit(where, on) {
    const o = await open(b, "laptop", { dash: where === "walk" }); const pg = o.pg, steps = [];
    await pg.goto(URL0 + "#home"); await SETTLE(pg, 0, homeReady);
    if (!on) await pg.evaluate(() => { PORTAL.ledger.on = false; PORTAL.ledger.lists = false; PORTAL.columns.on = false; });      // the book, the lists made once and the columns' way (step SP3: a block's sums run down its lines' columns), all off
    if (where === "file") {
      await pg.evaluate(() => PORTAL.shell.pages.bringSource()); await pg.waitForTimeout(500);
      await pg.click("#br-choose"); await pg.waitForSelector("#bi-file", { state: "attached" });
      await pg.setInputFiles("#bi-file", XLSX); await require("./lib.js").dashOf(pg, 60000);
      await pg.click("#br-next"); await pg.waitForSelector("#page-make"); await pg.click("#page-make");
    } else await pg.evaluate((k) => { location.hash = "#" + k; }, WD.key);
    await pg.waitForFunction(() => [...document.querySelectorAll("body *")].some((e) => e.shadowRoot && e.shadowRoot.querySelector("[data-wg]") && e.getBoundingClientRect().height > 0), null, { timeout: 60000 });
    await pg.waitForTimeout(2500); steps.push(["open", await pg.evaluate(READ)]);
    // a month's column (else any member's mark) clicked, the one lit clicked again, and the same twice more
    const find = (on) => pg.evaluate((on) => {
      const R = [...document.querySelectorAll("body *")].find((e) => e.shadowRoot && e.shadowRoot.querySelector("[data-wg]") && e.getBoundingClientRect().height > 0).shadowRoot;
      const vis = (x) => { const r = x.getBoundingClientRect(); return r.width > 4 && r.height > 4; };
      const e = on ? [...R.querySelectorAll("[data-wg] button.col.on, [data-wg] [data-mb].on")].filter(vis)[0] : ([...R.querySelectorAll("[data-wg] button.col")].filter(vis)[1] || [...R.querySelectorAll("[data-wg] [data-mb]")].filter(vis)[0]);
      if (!e) return null; e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.bottom - 3];
    }, on);
    for (const nm of ["filter", "unfilter", "filter2", "unfilter2"]) {
      const p = await find(/^un/.test(nm)); if (!p) { steps.push([nm, null]); continue; }
      await pg.mouse.click(p[0], p[1]); await pg.waitForTimeout(1500); steps.push([nm, await pg.evaluate(READ)]);
    }
    out.errors = (out.errors || []).concat(o.errors.slice(0, 2));
    await o.ctx.close(); return steps;
  }
  for (const w of WHERE) {
    const on = await visit(w, true), off = await visit(w, false);
    on.forEach(([nm, r], i) => {
      const f = off[i][1]; same(w + ":" + nm + ":found", !!r, !!f); if (!r || !f) return;
      same(w + ":" + nm + ":count", r.tiles.length, f.tiles.length);
      r.tiles.forEach((t, j) => same(w + ":" + nm + ":tile" + j, t, f.tiles[j]));
      same(w + ":" + nm + ":read", r.read, f.read);
    });
    out.kept[w] = on.map(([nm, r]) => r ? r.kept : null);
  }
  // the step's gain itself: a dashboard made from a file answers a filter put back from the book
  for (const w of WHERE) { const fk = out.kept[w] || []; if (!(fk[4] > fk[2])) out.differ.push({ what: "nothing answered from the book on the dashboard `" + w + "`", kept: out.kept }); }
  out.differCount = out.differ.length; out.differ = out.differ.slice(0, 20);
  console.log(JSON.stringify(out)); await b.close(); process.exit(out.differCount ? 1 : 0);
})().catch((e) => { console.log(JSON.stringify({ error: String(e && e.message || e) })); process.exit(2); });
});
