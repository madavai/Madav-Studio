// Every figure the same (plan step PF4; the deep review's part 4.5, docs/history/performance-deep-review.md; the owner's observation 276:
// "keeping data 100% accurate on numbers and quality. No compromise on data quality"). The engine of the walk's own dashboard (step CL8:
// "Walk sales", tools/walkdash.js, a dashboard made from a file; Chargeback, Projects and People until the built-in pages left the code)
// asked for every tile's sums twice, the new way (the lines as columns, `PORTAL.columns`, and the sums kept in the engine's book) and the
// old way (line by line, nothing kept: `PORTAL.columns.on` and `PORTAL.ledger.on` false), under no filter, each member of each grouping
// alone, each month and each run of months, each tile with nothing kept apart and with its largest 10 and 5 kept apart (the rest as
// "~"). Every key, its order and every number are compared, numbers by Object.is. The lists of lines a filter lets through are made
// once for both ways (`PORTAL.ledger.lists`): the same lines in the same order either way, so the check is of the sums.
// Since plan step PF9 (way B, the owner's "Exactly right") both ways add exactly, as whole ten-thousandths (`PORTAL.exact`): the old way
// line by line by `PORTAL.exact.add`, the new way down the columns as whole numbers; every number is compared against that exact sum by
// Object.is, and no addition may have fallen back to binary adding (`PORTAL.exact.counts.plain`: the kept figures are all decimals of
// at most four places). tools/check-exact.mjs holds the rule itself against whole-number sums in every order; tools/perf/exact-list.js
// lists the figures that changed against the binary sums of before.
//
//   node tools/perf/columns-check.js [all|quick]     prints one JSON line; exits 1 when one figure differs
//
// The walk's figures are whole numbers and halves (360 rows): no order of adding can change such a sum, where the test company's
// cents could; the rule on decimals itself is held by tools/check-exact.mjs on figures of its own.
// Build first (python3 -m engine build). It serves the test page itself on a free port. Run by tests/test_columns.py (every member since
// step CL8: the dashboard is small; `quick`: every tenth member).
const path = require("path"), http = require("http"), fs = require("fs");
const ROOT = path.join(__dirname, "..", "..");
const SITE = path.dirname(require("../testpage.js").file());      // the page the checks walk (step NV1)
const WD = require("../walkdash.js");      // the walk's own small dashboard (step CL4), given to the browser before its page opens
const QUICK = process.argv[2] === "quick";
const server = http.createServer((q, r) => {
  let f = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (f.endsWith("/")) f += "index.html";
  const p = path.join(SITE, f); if (!p.startsWith(SITE) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "Content-Type": /\.html$/.test(p) ? "text/html; charset=utf-8" : "application/octet-stream" }); r.end(fs.readFileSync(p));
});
server.listen(0, async () => {
  const { chromium } = require("playwright");
  const URL0 = "http://localhost:" + server.address().port + "/index.html";
  let browser = null, out = { pages: {}, answers: 0, numbers: 0, differ: [], ms: 0 };
  try {
    browser = await chromium.launch(); const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); await WD.give(ctx); const pg = await ctx.newPage();
    const t0 = Date.now();
    for (const key of [WD.key]) {
      await pg.goto(URL0 + "#" + key);
      await pg.waitForFunction((k) => { const L = window.PORTAL && PORTAL.kpiLive, e = L && L.eng && L.eng[k]; return !!(e && e.sums && e.list && e.list().length); }, key, { timeout: 60000 });
      const got = await pg.evaluate(([k, quick]) => {
        const E = PORTAL.kpiLive.eng[k], tiles = E.list(), mem = E.members(), filters = [null];
        Object.keys(mem.dims).forEach((d) => mem.dims[d].forEach((nm, i) => { if (!quick || i % 10 === 0) { const F = {}; F[d] = [nm]; filters.push({ F }); } }));
        mem.months.forEach((m) => filters.push({ months: [m] }));
        for (let a = 0; a < mem.months.length; a++) for (let b = a + 1; b < mem.months.length; b++) filters.push({ months: mem.months.slice(a, b + 1) });
        const keeps = [[0, 0], [10, 5]], diff = []; let n = 0, nums = 0;
        function same(x, y, at) {
          if (typeof x === "number" || typeof y === "number") { nums++; if (!Object.is(x, y)) diff.push(at + ": " + x + " against " + y); return; }
          if (Array.isArray(x)) { if (!Array.isArray(y) || x.length !== y.length) { diff.push(at + ": a list of " + (x && x.length) + " against " + (y && y.length)); return; } x.forEach((v, i) => same(v, y[i], at + "[" + i + "]")); return; }
          if (x && typeof x === "object") { const kx = Object.keys(x), ky = y && typeof y === "object" ? Object.keys(y) : []; if (kx.join("\u0001") !== ky.join("\u0001")) { diff.push(at + ": its keys or their order differ"); return; } kx.forEach((q) => same(x[q], y[q], at + "." + q)); return; }
          if (x !== y) diff.push(at + ": " + x + " against " + y);
        }
        const c0 = PORTAL.columns.counts.sums, p0 = PORTAL.exact.counts.plain;
        const run = (on, f, kp) => { PORTAL.columns.on = on; PORTAL.ledger.on = on; try { return tiles.map((t) => E.sums(t, f, kp[0], kp[1])); } finally { PORTAL.columns.on = true; PORTAL.ledger.on = true; } };
        filters.forEach((f) => keeps.forEach((kp) => {
          const oldA = run(false, f, kp), newA = run(true, f, kp), newB = run(true, f, kp);      // the new way twice: the second is the kept answer
          tiles.forEach((t, i) => { if (diff.length > 20) return; const at = k + " " + (t.std || (t.kpi && t.kpi.title) || i) + " " + JSON.stringify(f) + " keep " + kp; same(oldA[i], newA[i], at); same(oldA[i], newB[i], at + " (kept)"); n += 1; });
        }));
        if (PORTAL.exact.counts.plain !== p0) diff.push(k + ": " + (PORTAL.exact.counts.plain - p0) + " additions were not exact");
        return { tiles: tiles.length, filters: filters.length, answers: n, numbers: nums, diff, cols: PORTAL.columns.counts.sums - c0 };
      }, [key, QUICK]);
      out.pages[key] = { tiles: got.tiles, filters: got.filters, answers: got.answers, byColumns: got.cols };
      out.answers += got.answers; out.numbers += got.numbers; out.differ = out.differ.concat(got.diff);
    }
    // a second visit (plan step PF4: a page's answers kept in the browser's database under its data's fingerprint): answers made on one
    // visit are read back on the next, and each is the same as the old way makes it, by Object.is
    const ASK = ([k, step]) => {
      const E = PORTAL.kpiLive.eng[k], tiles = E.list(), mem = E.members(), fs = [];
      Object.keys(mem.dims).forEach((d) => mem.dims[d].slice(0, 12).forEach((nm) => { const F = {}; F[d] = [nm]; fs.push({ F }); }));
      if (step === "make") { fs.forEach((f) => tiles.forEach((t) => E.sums(t, f, 10, 5))); return { n: fs.length * tiles.length }; }
      const c0 = E.sumsBook().counts.kept, diff = []; let n = 0;
      const same = (x, y) => JSON.stringify(x, (q, v) => (typeof v === "number" ? (Object.is(v, -0) ? "-0" : v !== v ? "NaN" : v) : v)) === JSON.stringify(y, (q, v) => (typeof v === "number" ? (Object.is(v, -0) ? "-0" : v !== v ? "NaN" : v) : v));
      fs.forEach((f) => {
        const got = tiles.map((t) => E.sums(t, f, 10, 5));
        PORTAL.columns.on = false; PORTAL.ledger.on = false; const old = tiles.map((t) => E.sums(t, f, 10, 5)); PORTAL.columns.on = true; PORTAL.ledger.on = true;
        got.forEach((g, i) => { n++; if (!same(g, old[i])) diff.push("kept " + k + " " + JSON.stringify(f) + " tile " + i); });
      });
      return { n, kept: E.sumsBook().counts.kept - c0, diff };
    };
    // (step CL8) a file's lines have a name, and so answers kept between visits, once the app's own store has written their rows
    // (views/sheet.js `linesOf`: the store's mark of that writing); the walk's dashboard is handed to the browser's database as it is,
    // so its source is kept once through the store here, as a file brought in is, and the page opened again
    const lines = (n) => pg.waitForFunction(([k, n]) => { const L = window.PORTAL && PORTAL.kpiLive, e = L && L.eng && L.eng[k], nm = e && e.print && PORTAL.ledger.name ? PORTAL.ledger.name(e.print()) : "", s = nm ? PORTAL.keptAnswers.state(nm.split(":")[0]) : null; return !!(s && s.ready && s.n >= n && e.sums && e.list().length); }, [WD.key, n], { timeout: 60000 });
    await pg.evaluate((id) => PORTAL.ingest.kept("page:" + id).then((r) => PORTAL.ingest.keep(Object.assign({}, r, { data: Object.assign({}, r.data, { rows: r.data.rows.slice() }) }), "page:" + id)), WD.src);
    await pg.reload(); await pg.evaluate((k) => { location.hash = "#" + k; }, WD.key); await lines(0);
    await pg.evaluate(ASK, [WD.key, "make"]); await pg.waitForTimeout(2500);      // saved after 1.5 s
    await pg.reload(); await pg.evaluate((k) => { location.hash = "#" + k; }, WD.key); await lines(1);
    const again = await pg.evaluate(ASK, [WD.key, "check"]);
    out.again = { answers: again.n, read: again.kept }; out.differ = out.differ.concat(again.diff);
    if (!again.kept) out.differ.push("no answer was read back from the browser's database on the second visit");
    out.ms = Date.now() - t0;
  } catch (e) { out.error = String(e && e.message || e).split("\n")[0]; }
  if (browser) await browser.close(); server.close();
  console.log(JSON.stringify(out));
  process.exit(out.error || out.differ.length || !out.answers || Object.keys(out.pages).some((k) => !out.pages[k].byColumns) ? 1 : 0);
});
