// Download a data source (step DA4g1): the time to make and write the spreadsheet file "With its values" for a made-up table of 12
// columns (a month, five groupings, six figures), at 50,000 and 250,000 rows by default, in the walk's browser. The cells are made by
// the one rule (PORTAL.sources.sheet) in slices of 25,000 rows, the screen given its turn between them, as the data source's page
// does; the file is written by the app's one writer (PORTAL.sheet) with a stand-in `offer` that keeps only the file's size. Measured:
// the cells (`cellsMs`), the writer (`writeMs`, one task), the whole (`totalMs`), the longest the screen waited (`longestMs`) and the size.
//
//   node tools/perf/download.js [rows | rowsxcolumns ...]        prints one JSON line a size (1000000x14: a million rows by 14 columns;
//                                                                columns past the twelfth are figures)
//   node tools/perf/download.js formulas [rows | rowsxcolumns ...]   (step DA4g2) "With its formulas": a handmade sheet (PORTAL.cells) of
//                                                                figures with its last column a formula a row (=B2*2 down), at 250,000 rows by 50
//                                                                columns by default, made by the way `sheet` of PORTAL.sources.sheet in slices of
//                                                                25,000 rows as the page does, then the one writer; `sheetMs` the sheet made from
//                                                                what a record keeps, the same measures besides
//
// Build first (python3 -m engine build --test). It serves the built page itself (tools/whole.js), as the walk does.
const { chromium } = require("playwright");
const raw = require("../whole.js").whole(require("../testpage.js").file());
const FORMULAS = process.argv[2] === "formulas"; if (FORMULAS) process.argv.splice(2, 1);
const SIZES = process.argv.slice(2).map((a) => { const m = /^(\d+)(?:x(\d+))?$/.exec(a); return m ? [+m[1], Math.max(12, +(m[2] || 12))] : null; }).filter((n) => n && n[0] > 0);
(async () => {
  const browser = await chromium.launch(), page = await (await browser.newContext()).newPage();
  await page.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw })); await page.goto("https://portal.test/index.html#home"); await page.waitForTimeout(2500);
  if (FORMULAS) {
    for (const [N, W] of SIZES.length ? SIZES.map(([n, w]) => [n, Math.max(w, 12)]) : [[250000, 50]]) {
      const r = await page.evaluate(async ([N, W]) => {
        const X = PORTAL.cells, rows = new Array(N + 1), fm = [];
        rows[0] = Array.from({ length: W }, (_, c) => "Column " + c);
        for (let i = 1; i <= N; i++) { const r = new Array(W); for (let c = 0; c < W - 1; c++) r[c] = String((i * 7 + c) % 1000); r[W - 1] = ""; rows[i] = r; fm.push([i, W - 1, "=B" + (i + 1) + "*2"]); }
        let longest = 0, last = performance.now(), on = true; const beat = () => { const t = performance.now(); longest = Math.max(longest, t - last); last = t; if (on) requestAnimationFrame(beat); }; requestAnimationFrame(beat);
        const t0 = performance.now(), sh = X.sheet({ rows, n: N + 1, cw: [], rh: {}, fm, f: [] }), t1 = performance.now(), out = []; let head = null, widths = null, from = 0, kept = 0;
        await new Promise((done) => { (function next() { const part = PORTAL.sources.sheet(null, { sheet: sh, from, to: from + 25000 }); if (!head) { head = part.head; widths = part.widths; } for (let j = 0; j < part.rows.length; j++) out.push(part.rows[j]); kept += part.said.results; from += 25000; if (from < part.said.rows) setTimeout(next, 0); else done(); })(); });
        const t2 = performance.now(); let size = 0;
        await PORTAL.sheet({ offer: (name, data) => { size = data.size || data.length || 0; return Promise.resolve(); } }, "perf", "perf", head, out, null, { widths });
        const t3 = performance.now(); await new Promise((f) => requestAnimationFrame(() => requestAnimationFrame(f))); on = false;
        return { way: "formulas", rows: N, cols: W, formulas: N, results: kept, sheetMs: Math.round(t1 - t0), cellsMs: Math.round(t2 - t1), writeMs: Math.round(t3 - t2), totalMs: Math.round(t3 - t1), longestMs: Math.round(longest), MB: Math.round(size / 1048576 * 10) / 10 };
      }, [N, W]);
      console.log(JSON.stringify(r));
    }
    await browser.close(); return;
  }
  for (const [N, W] of SIZES.length ? SIZES : [[50000, 12], [250000, 12]]) {
    const r = await page.evaluate(async ([N, W]) => {
      const d = { cols: [], dims: {}, sums: [], labels: {}, month: "c0", rows: new Array(N) };
      for (let c = 0; c < W; c++) { const k = "c" + c; d.cols.push(k); d.labels[k] = "Column " + c; if (c > 0 && c < 6) d.dims[k] = ["North", "South", "East", "West"]; else if (c >= 6) d.sums.push(k); }
      for (let i = 0; i < N; i++) d.rows[i] = ["2026-" + String(1 + (i % 12)).padStart(2, "0"), i % 4, (i + 1) % 4, i % 3, 1, 2, i, Math.round(i / 7 * 100) / 100, 3, 4.5, i % 100, 9].concat(W > 12 ? Array.from({ length: W - 12 }, (_, j) => (i + j) % 1000) : []);
      const list = d.rows.map((_, i) => i), SLICE = 25000;
      let longest = 0, last = performance.now(), on = true; const beat = () => { const t = performance.now(); longest = Math.max(longest, t - last); last = t; if (on) requestAnimationFrame(beat); }; requestAnimationFrame(beat);
      const t0 = performance.now(), rows = []; let head = null, from = 0;
      await new Promise((done) => { (function next() { const part = PORTAL.sources.sheet(d, { table: d, rows: list, from, to: from + SLICE }); head = part.head; for (let j = 0; j < part.rows.length; j++) rows.push(part.rows[j]); from += SLICE; if (from < N) setTimeout(next, 0); else done(); })(); });
      const t1 = performance.now(); let size = 0;
      await PORTAL.sheet({ offer: (name, data) => { size = data.size || data.length || 0; return Promise.resolve(); } }, "perf", "perf", head, rows);
      const t2 = performance.now(); await new Promise((f) => requestAnimationFrame(() => requestAnimationFrame(f))); on = false;
      return { rows: N, cols: W, cellsMs: Math.round(t1 - t0), writeMs: Math.round(t2 - t1), totalMs: Math.round(t2 - t0), longestMs: Math.round(longest), MB: Math.round(size / 1048576 * 10) / 10 };
    }, [N, W]);
    console.log(JSON.stringify(r));
  }
  await browser.close();
})();
