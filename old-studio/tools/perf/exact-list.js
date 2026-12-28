// The figures exact decimals change (plan step PF9; the deep review's D6; the owner's choice Q2 of section 17.1, "Exactly right": "the
// list first"). The engine of the walk's own dashboard (step CL8; tools/walkdash.js; Chargeback, Projects and People before) asked for every tile's sums twice: added as before, as 64-bit binary
// numbers one line after the other (`PORTAL.exact.on` false), and exactly (as whole ten-thousandths, `PORTAL.exact`). Nothing is kept
// between the two (`PORTAL.ledger.on` false). Every number is compared: the two must agree to the cent (else the check fails), and
// where a figure written in whole units (`grouped`: Math.round of its size) differs, it is listed with its page, tile, member, before
// and after. Members kept apart that change on an exact tie are listed apart (`ties`). Under no filter (what a page shows as it opens: the list) and under each member and each month and run of months (counted).
//
//   node tools/perf/exact-list.js [all|quick]       prints one JSON line; exits 1 when two ways differ by a cent or more
//
// Build first (python3 -m engine build). It serves site/ itself on a free port.
const path = require("path"), http = require("http"), fs = require("fs");
const ROOT = path.join(__dirname, "..", "..");
const SITE = path.dirname(require("../testpage.js").file());      // the page the checks walk (step NV1)
const WD = require("../walkdash.js");      // the walk's own small dashboard, given to the browser before its page opens
const QUICK = process.argv[2] !== "all";
const server = http.createServer((q, r) => {
  let f = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (f.endsWith("/")) f += "index.html";
  const p = path.join(SITE, f); if (!p.startsWith(SITE) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "Content-Type": /\.html$/.test(p) ? "text/html; charset=utf-8" : /\.js$/.test(p) ? "text/javascript" : "application/octet-stream" }); r.end(fs.readFileSync(p));
});
server.listen(0, async () => {
  const { chromium } = require("playwright");
  const URL0 = "http://localhost:" + server.address().port + "/index.html";
  let browser = null, out = { list: [], counts: {}, cents: [], numbers: 0, plain: 0, ms: 0 };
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
        const W = (v) => Math.round(Math.abs(v)) * (v < 0 ? -1 : 1);
        const list = [], ties = [], cents = [], whole = { amount: 0, hours: 0, other: 0 }, seen = {}; let nums = 0, answers = 0;
        const p0 = PORTAL.exact.counts.plain;
        const run = (exact, f, kp) => { PORTAL.exact.on = exact; PORTAL.ledger.on = false; try { return tiles.map((t) => E.sums(t, f, kp[0], kp[1])); } finally { PORTAL.exact.on = true; PORTAL.ledger.on = true; } };
        const nameOf = (t, i) => (t.std ? t.name || t.std : (t.kpi && t.kpi.title) || t.title || ("tile " + i));
        filters.forEach((f, fi) => [[0, 0], [10, 5]].forEach((kp) => {
          const A = run(false, f, kp), B = run(true, f, kp);
          tiles.forEach((t, i) => {
            const a = A[i], b = B[i]; if (!a || !b) return; answers++;
            // two members level to the cent: exactly they are a tie (the lower member first, the engine's rule), where binary sums
            // ranked them by noise; the members kept apart then differ, and so does "All others": listed as such, not as a cent
            const ks = (x) => JSON.stringify([(x.keys1 || []).slice().sort(), (x.keys2 || []).slice().sort()]);
            if (ks(a) !== ks(b)) { ties.push({ page: k, tile: nameOf(t, i), filter: f, keep: kp.join("/") }); return; }
            const m = (t.kpi && t.kpi.m) || (t.m) || "";
            const cmp = (x, y, where) => {
              if (typeof x !== "number" || typeof y !== "number") return; nums++;
              if (Math.abs(x - y) >= 0.005) { cents.push(k + " " + nameOf(t, i) + " " + where + ": " + x + " against " + y); return; }
              if (W(x) !== W(y)) {
                const at = k + "|" + nameOf(t, i) + "|" + where + "|" + JSON.stringify(f); if (seen[at]) return; seen[at] = 1;
                whole[/amount|cost/i.test(m + nameOf(t, i)) ? "amount" : /hour/i.test(m + nameOf(t, i)) ? "hours" : "other"]++;
                if (!fi) list.push({ page: k, tile: nameOf(t, i), measure: m, where, before: x, after: y, wholeBefore: W(x), wholeAfter: W(y), keep: kp.join("/") });
              }
            };
            // a member by its name (a person as "a person": the list names no one), a month by its key, the rest "All others"
            const d1 = (t.kpi && t.kpi.dims && t.kpi.dims.length === 1 ? t.kpi.dims[0] : "") || "", d2 = (t.kpi && t.kpi.split) || "";
            const nm = (dim, q) => q === "~" ? "All others" : !dim || dim === "month" ? q : dim === "person" ? "a person" : (mem.dims[dim] || [])[q] != null ? mem.dims[dim][q] : q;
            cmp(a.total, b.total, "the whole");
            Object.keys(a.v1 || {}).forEach((q) => cmp(a.v1[q], (b.v1 || {})[q], nm(d1, q)));
            Object.keys(a.v2 || {}).forEach((q) => cmp(a.v2[q], (b.v2 || {})[q], nm(d2, q)));
            Object.keys(a.cell || {}).forEach((q) => { const [x, y] = q.split("|"); cmp(a.cell[q], (b.cell || {})[q], nm(d1, x) + " · " + nm(d2, y)); });
          });
        }));
        return { tiles: tiles.length, filters: filters.length, answers, nums, list, ties, cents: cents.slice(0, 20), whole, plain: PORTAL.exact.counts.plain - p0 };
      }, [key, QUICK]);
      out.counts[key] = { tiles: got.tiles, filters: got.filters, answers: got.answers, wholeUnitChanges: got.whole };
      out.list = out.list.concat(got.list); out.ties = (out.ties || []).concat(got.ties); out.cents = out.cents.concat(got.cents); out.numbers += got.nums; out.plain += got.plain;
    }
    out.ms = Date.now() - t0;
  } catch (e) { out.error = String(e && e.message || e).split("\n")[0]; }
  if (browser) await browser.close(); server.close();
  console.log(JSON.stringify(out));
  process.exit(out.error || out.cents.length || !out.numbers ? 1 : 0);
});
