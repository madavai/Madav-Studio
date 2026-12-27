// Copy a data source (step DA4i): the time to copy a made-up table of 12 columns (a month, five groupings, six figures) in the walk's
// browser, both ways. "Another file source" (default 250,000 rows): the copy made by the one rule (PORTAL.sources.copy, `copyMs`) and kept
// in parts by the app's own store (PORTAL.ingest.keep, `keepMs`, as pgSave keeps it), the longest the screen waited (`longestMs`).
// "A free sheet" (4,999 rows, the sheet's limit with its headers' row): the cells written (`cellsMs`), read again by the one reader as
// typed figures are (PORTAL.ingest.any, `readMs`) and put under the original's keys (PORTAL.ingest.page.align, `alignMs`), then kept.
//
//   node tools/perf/copy.js [rows ...]        prints one JSON line a way and a size
//
// Build first (python3 -m engine build --test). It serves the built page itself (tools/whole.js), as the walk does.
const { chromium } = require("playwright");
const raw = require("../whole.js").whole(require("../testpage.js").file());
const SIZES = process.argv.slice(2).map(Number).filter((n) => n > 0);
(async () => {
  const browser = await chromium.launch(), page = await (await browser.newContext()).newPage();
  await page.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw })); await page.goto("https://portal.test/index.html#home"); await page.waitForTimeout(2500);
  for (const [N, as] of (SIZES.length ? SIZES.map((n) => [n, "file"]) : [[50000, "file"], [250000, "file"]]).concat([[4999, "sheet"]])) {
    const r = await page.evaluate(async (a) => {
      const N = a[0], as = a[1], d = { title: "Perf", source: { file: "perf.csv", rows: N }, cols: [], dims: {}, sums: [], labels: {}, month: "month", rows: new Array(N) };
      for (let c = 0; c < 12; c++) { const k = c === 0 ? "month" : c < 6 ? "d" + c : "m" + c; d.cols.push(k); d.labels[k] = c === 0 ? "Month" : "Column " + c; if (c > 0 && c < 6) d.dims[k] = ["North", "South", "East", "West"]; else if (c >= 6) d.sums.push(k); }
      for (let i = 0; i < N; i++) d.rows[i] = ["2026-" + String(1 + (i % 12)).padStart(2, "0"), i % 4, (i + 1) % 4, i % 3, 1, 2, i, Math.round(i / 7 * 100) / 100, 3, 4.5, i % 100, 9];
      let longest = 0, last = performance.now(), on = true; const beat = () => { const t = performance.now(); longest = Math.max(longest, t - last); last = t; if (on) requestAnimationFrame(beat); }; requestAnimationFrame(beat);
      const S = PORTAL.sources, IN = PORTAL.ingest, out = { way: as, rows: N, cols: 12 }, t0 = performance.now();
      let c = S.copy(d, as, { title: "Perf copy" }); const t1 = performance.now(); out[as === "sheet" ? "cellsMs" : "copyMs"] = Math.round(t1 - t0);
      if (as === "sheet") {
        const csv = c.typed.map((r) => r.map((x) => '"' + x.replace(/"/g, '""') + '"').join(",")).join("\n"), got = await IN.any("Typed figures.csv", new TextEncoder().encode(csv)), t2 = performance.now();
        const nd = IN.page.align(c, got.data).data, t3 = performance.now(); out.readMs = Math.round(t2 - t1); out.alignMs = Math.round(t3 - t2); out.same = nd.rows.length === N && nd.cols.join() === d.cols.join(); if (!out.same) out.cols2 = nd.rows.length + " " + nd.cols.join() + " " + nd.sums.join(); c = nd;
      }
      const t4 = performance.now(); await IN.keep({ data: c, name: "perf.csv", when: new Date().toISOString() }, "page:zzperfcp"); const t5 = performance.now(); await IN.forget("page:zzperfcp");
      await new Promise((f) => requestAnimationFrame(() => requestAnimationFrame(f))); on = false;
      out.keepMs = Math.round(t5 - t4); out.totalMs = Math.round(t5 - t0); out.longestMs = Math.round(longest); return out;
    }, [N, as]);
    console.log(JSON.stringify(r));
  }
  await browser.close();
})();
