// Plan step PF5 (the deep review's D3): a dashboard draws what changed and what is in view. This check holds that nothing changes on
// screen or in what is read: every tile's written words, its classes and the figures the page hands a reader (`assist.read()`: each
// tile's downloaded figures and what it shows) the same
//   1. drawn at once (PORTAL.lateTiles = false) and drawn late, on a laptop and at phone width, on the walk's own dashboard (step CL8:
//      "Walk sales", tools/walkdash.js; Chargeback, Projects and People until the built-in pages left the code),
//      read once every tile is drawn and read at once after opening (the reader draws what waits first);
//      and (plan step PF12) after a mark at the top is clicked: the tiles that stood below the fold drawn late, at their height;
//   2. on the editing screen, a tile's form and width changed and taken back, each tile drawn again against kept as it was.
//   node tools/perf/late-check.js [quick]  prints one JSON line { compared, differ: [...], differCount, late, kept }; exit 1 on a difference,
//                                          or when no tile was left for later where some must be (on a laptop and a phone: the
//                                          dashboard is over three screens long, and after a click at the top on a laptop)
//   quick (run by tests/test_budgets.py): the same run since step CL8, the one dashboard at both widths and the editing screen
//                                          (before it left out Projects, and Chargeback at phone width)
// Build first (python3 -m engine build).
// It serves the test page itself on a free port unless PERF_URL names a page already served.
const path = require("path"), http = require("http"), fs = require("fs"), SITE = path.dirname(require("../testpage.js").file());      // the page the checks walk (step NV1)
const server = process.env.PERF_URL ? null : http.createServer((q, r) => {
  let f = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (f.endsWith("/")) f += "index.html";
  const p = path.join(SITE, f); if (!p.startsWith(SITE) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "Content-Type": /\.html$/.test(p) ? "text/html; charset=utf-8" : /\.js$/.test(p) ? "text/javascript" : /\.json$/.test(p) ? "application/json" : "application/octet-stream" }); r.end(fs.readFileSync(p));
});
const go0 = (fn) => { if (!server) return fn(); server.listen(0, () => { process.env.PERF_URL = "http://localhost:" + server.address().port + "/index.html"; fn(); }); };
go0(() => { const { URL0, chromium, SETTLE, homeReady, open, WD, colAtTop } = require("./lib.js");
const PAGES = [WD.key];      // a dashboard made from a file, drawn in the host `sheet`
  // (step FX15) the page's board stands with a tile of its own: a function, never its text (as text it resolved at once and waited for nothing); one that never comes fails.
  // `early`: read in that very frame (`window.__first`), before a tile that waits is drawn by itself: what waits and what a reader is handed at once
  const ready = (pg, k, early) => pg.waitForFunction(([k, early]) => { const h = PORTAL.shell.hosts.sheet, R = h && h.shadowRoot, ok = !!(location.hash === "#" + k && R && !h.hidden && R.querySelector('.wg-grid [data-wg^="' + k + '-"]')); if (ok && early && !window.__first) window.__first = window.__READ(k); return ok; }, [k, !!early], { timeout: 120000, polling: "raf" });
// every tile as it reads: its id, classes (but the notices' and the choosing's), its words; and what a reader is handed
const READ = (k) => {
  const R = PORTAL.shell.hosts.sheet && PORTAL.shell.hosts.sheet.shadowRoot; if (!R) return null;
  const late = R.querySelectorAll("[data-wl]").length;
  const eng = PORTAL.kpiLive && PORTAL.kpiLive.eng[k], read = eng && eng.assist ? eng.assist.read() : null;
  const tiles = [...R.querySelectorAll("[data-wg]")].map((n) => [n.getAttribute("data-wg"), [...n.classList].filter((c) => !/^(nt-|wg-sel$)/.test(c)).sort().join(" "), (n.innerText || "").replace(/\s+/g, " ").trim()]);
  return { late, tiles, read: JSON.stringify(read) };
};
(async () => {
  const b = await chromium.launch(); const out = { compared: 0, differ: [], late: {}, kept: {} };
  const same = (what, a, c) => { out.compared++; if (JSON.stringify(a) !== JSON.stringify(c)) out.differ.push({ what, at: JSON.stringify(a).slice(0, 200), late: JSON.stringify(c).slice(0, 200) }); };
  async function visit(prof, late, k, early) {
    const o = await open(b, prof, { dash: true }); const pg = o.pg;
    await pg.goto(URL0 + "#home"); await SETTLE(pg, 0, homeReady); await pg.evaluate("window.__READ = " + READ.toString());
    // (step FX15) the notices are laid once a board, after its last late tile and once every figure is read: on a slowed phone later than
    // any fixed time, so a reading waits until they were laid over the very board that stands
    await pg.waitForFunction(() => !!(PORTAL.notice && PORTAL.notice.lay), null, { timeout: 120000 });
    await pg.evaluate(() => { const lay = PORTAL.notice.lay; PORTAL.notice.lay = function (g) { const n = lay.apply(this, arguments); window.__laid = g; return n; }; });
    const laid = () => pg.waitForFunction(() => { const R = PORTAL.shell.hosts.sheet.shadowRoot, g = R.querySelector(".wg-grid"); return !!g && window.__laid === g && !R.querySelector("[data-wl]"); }, null, { timeout: 120000 });
    if (!late) await pg.evaluate(() => { PORTAL.lateTiles = false; });
    await pg.evaluate((k) => { location.hash = "#" + k; }, k); await ready(pg, k, early);
    let first = null; if (early) first = await pg.evaluate(() => window.__first);      // read at once: what waits is drawn by the reading
    await pg.waitForTimeout(2500); await laid(); const r = await pg.evaluate(READ, k);
    // (plan step PF12) a mark at the top clicked, the reader at the top: the tiles that stood below the fold wait at their height;
    // read once they are drawn, and read at once after the click
    // (the click's own task is read in the task right after it, as budget.js reads `tileNow`: the tiles that wait, and what a reader is handed then)
    let fr = null, ff = null, fl = 0; const q = await pg.evaluate(colAtTop);
    if (q) {
      await pg.waitForTimeout(300);
      if (early) await pg.evaluate((k) => { window.__ff = null; addEventListener("click", () => setTimeout(() => { window.__ff = window.__READ(k); }, 0), { capture: true, once: true }); }, k);
      await pg.mouse.click(q[0], q[1]);
      if (early) { ff = await (await pg.waitForFunction(() => window.__ff, null, { timeout: 120000 })).jsonValue(); fl = ff.late; }
      await pg.waitForTimeout(2500); await laid(); fr = await pg.evaluate(READ, k);
    }
    await o.ctx.close(); return { first, r, fr, ff, fl };
  }
  for (const prof of ["laptop", "phone"]) for (const k of PAGES) {
    const a = await visit(prof, false, k), l = await visit(prof, true, k, true);
    out.late[prof + ":" + k] = l.first ? l.first.late : 0;
    for (const [i, t] of a.r.tiles.entries()) same(prof + ":" + k + ":tile:" + t[0], t, l.r.tiles[i]);
    same(prof + ":" + k + ":count", a.r.tiles.length, l.r.tiles.length);
    same(prof + ":" + k + ":read", a.r.read, l.r.read);
    same(prof + ":" + k + ":readAtOnce", a.r.read, l.first.read);
    out.late[prof + ":" + k + ":filter"] = l.fl;
    same(prof + ":" + k + ":filter:found", !!a.fr, !!l.fr);
    if (a.fr && l.fr) {
      for (const [i, t] of a.fr.tiles.entries()) same(prof + ":" + k + ":filter:tile:" + t[0], t, l.fr.tiles[i]);
      same(prof + ":" + k + ":filter:count", a.fr.tiles.length, l.fr.tiles.length);
      same(prof + ":" + k + ":filter:read", a.fr.read, l.fr.read);
      same(prof + ":" + k + ":filter:readAtOnce", a.fr.read, l.ff.read);
    }
  }
  // the editing screen: each step drawn whole against tiles kept
  async function edit(keep) {
    const o = await open(b, "laptop", { dash: true }); const pg = o.pg, steps = [];
    await pg.goto(URL0 + "#home"); await SETTLE(pg, 0, homeReady);
    if (!keep) await pg.evaluate(() => { PORTAL.lateTiles = false; });
    await pg.evaluate((k) => { location.hash = "#" + k; }, WD.key); await ready(pg, WD.key); await pg.waitForTimeout(1200);
    await pg.evaluate(() => document.getElementById("portal-edit").click());
    await pg.waitForFunction(() => { const e = [...document.querySelectorAll("#ed *")].find((x) => x.shadowRoot && x.shadowRoot.querySelector(".wg-board")); return !!(e && e.shadowRoot.querySelector("section.panel")); });
    await pg.waitForTimeout(1200);
    const RT = "[...document.querySelectorAll('#ed *')].find((e) => e.shadowRoot && e.shadowRoot.querySelector('.wg-board')).shadowRoot";
    const tiles = () => pg.evaluate("(() => { const R = " + RT + "; window.__kept = window.__kept || new WeakSet(); const out = [...R.querySelectorAll('[data-wg]')].map((n) => { const k = window.__kept.has(n); window.__kept.add(n); return [n.getAttribute('data-wg'), [...n.classList].filter((c) => !/^nt-/.test(c)).sort().join(' '), (n.innerText || '').replace(/\\s+/g, ' ').trim(), k]; }); return out; })()");
    await tiles();
    // a chart of columns (the walk's Sales by month; the third tile of Chargeback before step CL8), its head clicked: it is chosen
    const p = await pg.evaluate("(() => { const R = " + RT + ", t = R.querySelector('[data-wg].wg-columns:not(.wg-text)') || R.querySelectorAll('[data-wg]')[2], h = t.querySelector('.hd, .panel-head') || t; h.scrollIntoView({ block: 'center' }); const r = h.getBoundingClientRect(); return [r.left + 12, r.top + 10]; })()");
    await pg.mouse.click(p[0], p[1]); await pg.waitForTimeout(800); steps.push(["pick", await tiles()]);
    const act = async (name, fn) => { await pg.evaluate(fn); await pg.waitForTimeout(900); steps.push([name, await tiles()]); };
    await act("form", () => { const b = [...document.querySelectorAll("#ed-dt-form [data-v]")].find((x) => !x.classList.contains("on") && /^(Bars|Columns)$/.test((x.title || x.getAttribute("aria-label") || x.textContent).trim())); b.click(); });
    await act("width", () => { const b = [...document.querySelectorAll(".pn-tile")].find((x) => x.textContent.trim() === "6"); b.click(); });
    await act("undo", () => document.getElementById("ed-undo").click());
    await act("undo2", () => document.getElementById("ed-undo").click());
    await act("redo", () => { const b = document.getElementById("ed-redo"); if (b) b.click(); });
    await o.ctx.close(); return steps;
  }
  const whole = await edit(false), kept = await edit(true);
  for (const [i, [name, ts]] of whole.entries()) {
    out.kept[name] = kept[i][1].filter((t) => t[3]).length;
    same("edit:" + name + ":count", ts.length, kept[i][1].length);
    ts.forEach((t, j) => same("edit:" + name + ":" + t[0], t.slice(0, 3), (kept[i][1][j] || []).slice(0, 3)));
  }
  // the step's gain itself: a long page leaves tiles for later on a laptop and at phone width
  if (!out.late["laptop:" + WD.key] || !out.late["phone:" + WD.key]) out.differ.push({ what: "no tile was left for later on the dashboard", late: out.late });
  if (!out.late["laptop:" + WD.key + ":filter"]) out.differ.push({ what: "no tile waited after a click at the top of the dashboard (plan step PF12)", late: out.late });
  out.differCount = out.differ.length; out.differ = out.differ.slice(0, 20);
  console.log(JSON.stringify(out)); await b.close(); process.exit(out.differCount ? 1 : 0);
})().catch((e) => { console.log(JSON.stringify({ error: String(e && e.message || e) })); process.exit(2); });
});
