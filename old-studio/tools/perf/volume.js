// Volume and speed, measured (plan step DA3p1 of docs/plan-data.md; the owner, 20 December 2026: "Super speed, maximum performance ...
// Give me a benchmark"; chosen 250,000 rows as the guarded speed on an ordinary laptop, never a ceiling). One made-up file of known
// shape (tools/perf/volume-files.js) is brought in as a person does, and everything a reader does with a data source is timed: bringing
// it in, its own page (opened cold, a scroll, a sort, the search, a column's filter, left and opened again), the acts on it (Column
// kinds, Add a column, Rename a column, Link with another file, Download, a newer file), the list Data sources with ten of them, and a
// dashboard drawn from it. Each case is printed as one JSON line: the slowest input to its next frame (the page's own event timing),
// the time until what was asked stands on the page (`total`), the longest task, and what the engines say they did (PORTAL.ledger.done:
// `profile`, `gridCol` a pass over the rows for one column, `gridOrder` an order worked out, `cube0` ...).
//
//   node tools/perf/volume.js [rows] [cols] [csv|xlsx] [laptop|slow] [--only=a,b] [--skip=a,b] [--profile=a,b] [--keep]
//   node tools/perf/volume.js matrix [quick]      every size, width, kind and profile, a run each in a process of its own
//
// rows 250000, cols 12, csv and laptop when left out. `--only` and `--skip` name groups: bring, page, acts, home, dash. `--profile`
// names cases: the three functions that cost the most in each are printed with it (the built page's own names). The files are made
// in a temporary folder and deleted (`--keep` leaves them and says where). Build first (python3 -m engine build --test is made by
// itself when stale). VOLUME_SAY=1 prints the page's own errors and what each click lands on; VOLUME_STACK=1 with CASE_MAX=<seconds>
// prints where the page stands when a case gets no answer. The slow profile slows the page four times; a file is read in a worker, which the browser does not slow, so on
// that profile the reading itself is as on the laptop. Never run by the unit tests: it takes minutes (the budgets on counts are
// tools/perf/budget.js).
const path = require("path"), http = require("http"), fs = require("fs"), os = require("os"), cp = require("child_process");
const F = require("./volume-files.js");
const ARGS = process.argv.slice(2), flag = (n) => { const a = ARGS.find((x) => x.startsWith("--" + n)); return a == null ? null : a.includes("=") ? a.split("=")[1].split(",") : []; };
const POS = ARGS.filter((x) => !x.startsWith("--"));

if (POS[0] === "matrix") {
  const quick = POS[1] === "quick", runs = [];
  for (const prof of ["laptop", "slow"]) {
    for (const cols of [12, 50]) for (const rows of quick ? [100000] : [100000, 250000, 500000, 1000000]) runs.push([rows, cols, "csv", prof]);
    for (const cols of [12, 50]) for (const rows of quick ? [] : [100000, 250000]) runs.push([rows, cols, "xlsx", prof, "--only=bring"]);
  }
  for (const r of runs) { const x = cp.spawnSync(process.execPath, [__filename].concat(r.map(String)), { stdio: ["ignore", "inherit", "inherit"], timeout: 3 * 3600 * 1000 }); if (x.status) console.log(JSON.stringify({ run: r.join(" "), stopped: x.status == null ? "no end after three hours" : "exit " + x.status })); }
  process.exit(0);
}

const ROWS = +POS[0] || 250000, COLS = +POS[1] || 12, KIND = POS[2] === "xlsx" ? "xlsx" : "csv", PROF = POS[3] === "slow" ? "slow" : "laptop";
const ONLY = flag("only"), SKIP = flag("skip") || [], PROFILE = flag("profile") || [], KEEP = !!flag("keep");
const want = (g) => (!ONLY || ONLY.indexOf(g) >= 0) && SKIP.indexOf(g) < 0;
const SITE = path.dirname(require("../testpage.js").file());
const server = http.createServer((q, r) => {
  let f = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (f.endsWith("/")) f += "index.html";
  const p = path.join(SITE, f); if (!p.startsWith(SITE) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "Content-Type": /\.html$/.test(p) ? "text/html; charset=utf-8" : "application/octet-stream" }); r.end(fs.readFileSync(p));
});
const TAG = { rows: ROWS, cols: COLS, kind: KIND, profile: PROF };
const say = (o) => console.log(JSON.stringify(Object.assign({}, o.case ? { case: o.case } : {}, TAG, o)));

server.listen(0, async () => {
  const URL0 = process.env.PERF_URL = "http://localhost:" + server.address().port + "/index.html";
  const { chromium, open, heap } = require("./lib.js");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "portal-volume-")); let browser = null, dead = "";
  const made = async (name, seed) => { const f = path.join(dir, name + "." + KIND), t = Date.now(), b = await F[KIND](f, ROWS, COLS, seed); return { f, MB: +(b / 1048576).toFixed(1), s: +((Date.now() - t) / 1000).toFixed(1) }; };
  try {
    const A = await made("Orders", 1); say({ file: path.basename(A.f), fileMB: A.MB, madeIn: A.s });
    browser = await chromium.launch();
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
    await ctx.addInitScript(() => { try { localStorage.setItem("portal.example", "1"); } catch (e) {} });      // the example every browser is given is not this measure's: without this a fresh browser loads the app a second time
    const o = await open(browser, PROF, { ctx }), { pg, cdp } = o;
    pg.on("crash", () => { dead = "the tab stopped (out of memory)"; });
    if (process.env.VOLUME_SAY) pg.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") console.error("page: " + m.text().slice(0, 300)); });
    pg.setDefaultTimeout(1800000);
    const now = () => pg.evaluate(() => performance.now()), wait = (n) => pg.waitForTimeout(n);
    const done = () => pg.evaluate(() => Object.assign({}, (window.PORTAL && PORTAL.ledger && PORTAL.ledger.done) || {}));
    // the page's own measure of an act: from t0 until `ready` holds and no long task follows for `quiet` ms
    const settle = (t0, ready, arg, quiet) => pg.evaluate(async ([t0, rf, arg, quiet]) => {
      const ok = new Function("a", "return (" + rf + ")(a)"), start = performance.now(); let tr = null;
      for (;;) { let y = false; try { y = await ok(arg); } catch (e) {} if (y) { tr = performance.now(); break; } if (performance.now() - start > 1700000) break; await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0))); }
      for (;;) { const n = window.__lt.length; await new Promise((r) => setTimeout(r, quiet)); if (window.__lt.length === n) break; }
      const lts = window.__lt.filter((x) => x[0] + x[1] >= t0), evs = (window.__ev || []).filter((x) => x[1] >= t0 && x[3]);
      return { input: Math.round(evs.reduce((m, x) => Math.max(m, x[2]), 0)), total: tr == null ? null : Math.round(tr - t0), longest: Math.round(lts.reduce((m, x) => Math.max(m, x[1]), 0)), longTasks: lts.length };
    }, [t0, ready.toString(), arg === undefined ? null : arg, quiet || 500]);
    // the three functions that cost the most in a case (asked with --profile=<case>)
    const profiled = async (name, fn) => {
      if (PROFILE.indexOf(name) < 0) return [await fn(), null];
      await cdp.send("Profiler.enable"); await cdp.send("Profiler.setSamplingInterval", { interval: 500 }); await cdp.send("Profiler.start");
      const r = await fn(), p = (await cdp.send("Profiler.stop")).profile, self = {}, dt = p.timeDeltas, by = {}; p.nodes.forEach((n) => { by[n.id] = n; });
      p.samples.forEach((id, i) => { const n = by[id], c = n.callFrame, k = (c.functionName || "(anonymous)") + (c.url ? " @" + (c.lineNumber + 1) + ":" + (c.columnNumber + 1) : ""); self[k] = (self[k] || 0) + (dt[i] || 0); });
      return [r, Object.keys(self).filter((k) => !/^\((idle|program|garbage collector)\)/.test(k)).sort((a, b) => self[b] - self[a]).slice(0, 6).map((k) => k + " " + Math.round(self[k] / 1000) + " ms").concat(self["(garbage collector)"] ? ["(garbage collector) " + Math.round(self["(garbage collector)"] / 1000) + " ms"] : [])];
    };
    // a case that gives no answer in CASE_MAX seconds (600 when not set) ends the run: the page is busy and answers nothing more. With
    // VOLUME_STACK=1 the page is stopped where it stands and the functions it is in are printed (the built page's own names)
    const CASE_MAX = (+process.env.CASE_MAX || 600) * 1000;
    if (process.env.VOLUME_STACK) { await cdp.send("Debugger.enable"); cdp.on("Debugger.paused", async (e) => { try { const f = e.callFrames[0], src = (await cdp.send("Debugger.getScriptSource", { scriptId: f.location.scriptId })).scriptSource.split("\n")[f.location.lineNumber] || ""; console.log(JSON.stringify({ at: src.slice(Math.max(0, f.location.columnNumber - 200), f.location.columnNumber + 200), frames: e.callFrames.length })); } catch (x) {} console.log(JSON.stringify({ stack: e.callFrames.slice(0, 12).map((f) => (f.functionName || "(anonymous)") + " @" + (f.location.lineNumber + 1) + ":" + (f.location.columnNumber + 1)) })); cdp.send("Debugger.resume").catch(() => {}); }); }
    const within = (name, job) => { let t; return Promise.race([job, new Promise((ok, no) => { t = setTimeout(async () => { dead = "no answer after " + CASE_MAX / 1000 + " s (" + name + "): the page is busy"; if (process.env.VOLUME_STACK) { for (let i = 0; i < 3; i++) { cdp.send("Debugger.pause").catch(() => {}); await new Promise((r) => setTimeout(r, 1500)); } } no(new Error(dead)); }, CASE_MAX); })]).finally(() => clearTimeout(t)); };
    // one case: `act` does it (a person's click or keys), `ready` says in the page when what was asked stands there
    async function act(name, fn, ready, arg, more) {
      if (dead) return null;
      try {
        // a click's place is found before the clock starts (the element brought into view, the page settled): the time is the click's own
        const p = fn && fn.aim ? await spot.apply(null, fn.aim) : null; if (p) fn = () => pg.mouse.click(p[0], p[1]);
        const d0 = await done(), t0 = await now();
        const [r, top] = await within(name, profiled(name, async () => { await fn(); return settle(t0, ready, arg, more && more.quiet); }));
        const d1 = await done(), did = {}; Object.keys(d1).forEach((k) => { if (d1[k] - (d0[k] || 0)) did[k] = d1[k] - (d0[k] || 0); });
        const out = Object.assign({ case: name }, r, { did }, more && more.note ? { note: more.note } : {}, top ? { costliest: top } : {}); say(out); return out;
      } catch (e) { say({ case: name, stopped: dead || String((e && e.message) || e).split("\n")[0] }); return null; }
    }
    // a case that ends with the app loaded afresh (a save on a data source's page opens the page again, `pgAgain`): timed on the
    // machine's clock from the click until what was asked stands on the page; the long tasks and the engines' counts are the new load's
    async function actNav(name, fn, ready, arg, more) {
      if (dead) return null;
      try {
        const expr = "(() => { try { return !!(" + ready.toString() + ")(" + JSON.stringify(arg === undefined ? null : arg) + "); } catch (e) { return false; } })()", t = Date.now(), nav0 = await pg.evaluate(() => performance.timeOrigin), d0 = await pg.evaluate(() => Object.assign({}, PORTAL.ledger.done));
        await fn();
        for (;;) { try { await pg.waitForFunction(expr, null, { polling: 50 }); break; } catch (e) { if (dead || !/context was destroyed|navigat/i.test(e.message)) throw e; } }
        const total = Date.now() - t; let r = null;
        for (let i = 0; i < 5 && !r; i++) { try { r = await pg.evaluate(async ([q, o]) => { for (;;) { const n = window.__lt.length; await new Promise((z) => setTimeout(z, q)); if (window.__lt.length === n) break; } return { longest: Math.round(window.__lt.reduce((m, x) => Math.max(m, x[1]), 0)), longTasks: window.__lt.length, afresh: performance.timeOrigin !== o, did: Object.assign({}, PORTAL.ledger.done) }; }, [(more && more.quiet) || 800, nav0]); } catch (e) { if (!/context was destroyed|navigat/i.test(e.message)) throw e; } }
        const out = Object.assign({ case: name, total }, r && r.afresh ? { afresh: "the app is loaded afresh: every kept source is read again" } : {}, r ? { longest: r.longest, longTasks: r.longTasks, did: r.afresh ? r.did : Object.keys(r.did).reduce((o, k) => { if (r.did[k] - (d0[k] || 0)) o[k] = r.did[k] - (d0[k] || 0); return o; }, {}) } : {}, more && more.note ? { note: more.note } : {}); say(out); return out;
      } catch (e) { say({ case: name, stopped: dead || String((e && e.message) || e).split("\n")[0] }); return null; }
    }
    // an element of a view's own page, by its selector: its middle, for a person's click
    const at = (host, sel, nth) => pg.evaluate(([host, sel, nth]) => { const r = host ? PORTAL.shell.hosts[host].shadowRoot : document, e = [...r.querySelectorAll(sel)].filter((x) => x.getClientRects().length)[nth || 0]; if (!e) return null; e.scrollIntoView({ block: "nearest", inline: "nearest" }); const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, [host, sel, nth || 0]);
    // a person's click: the element brought into view, then found where it stands once the page has settled
    const spot = async (host, sel, nth) => { await at(host, sel, nth); await wait(250); const p = await at(host, sel, nth); if (!p) throw new Error("not on the page: " + sel); return p; };
    const aim = (host, sel, nth) => ({ aim: [host, sel, nth] });
    const click = async (host, sel, nth) => { const p = await spot(host, sel, nth); if (process.env.VOLUME_SAY) console.error("click " + sel + " at " + p + ": " + await pg.evaluate(([host, p]) => { let e = document.elementFromPoint(p[0], p[1]); while (e && e.shadowRoot && e.shadowRoot.elementFromPoint(p[0], p[1]) && e.shadowRoot.elementFromPoint(p[0], p[1]) !== e) e = e.shadowRoot.elementFromPoint(p[0], p[1]); return e ? e.tagName + "." + e.className + " " + (e.textContent || "").slice(0, 30) + " in " + (e.closest("th") ? e.closest("th").textContent : "") : "nothing"; }, [host, p])); await pg.mouse.click(p[0], p[1]); };
    const setv = (i, v) => pg.evaluate(([i, v]) => { const e = document.getElementById(i); e.value = v; e.dispatchEvent(new Event(e.tagName === "SELECT" ? "change" : "input", { bubbles: true })); }, [i, v]);
    const optOf = (i, t) => pg.evaluate(([i, t]) => { const e = document.getElementById(i), x = [...e.options].find((q) => q.textContent === t); return x ? x.value : null; }, [i, t]);
    const rowsUp = () => { const h = PORTAL.shell.hosts.data, r = h && !h.hidden ? h.shadowRoot : null; return !!(r && r.querySelector("#ds-fig-grid tbody tr[data-at]:not(.gd-away)") && r.getElementById("ds-count").textContent); };
    const dashUp = () => { const h = PORTAL.shell.hosts.sheet, r = h && !h.hidden ? h.shadowRoot : null; return !!(r && /^#page-/.test(location.hash) && r.querySelector("[data-wg]") && h.getBoundingClientRect().height > 50); };
    const chooser = async (how) => { const fc = pg.waitForEvent("filechooser", { timeout: 30000 }); await how(); const w = await Promise.race([fc.then(() => null), pg.waitForSelector("#bringin #bi-choose, #bi-pop [data-way=\"up\"]", { state: "visible", timeout: 30000 }).then((h) => h, () => null)]); if (w) { await w.click(); await w.dispose(); } return fc; };
    const mem = async () => { const h = await heap(cdp), st = await pg.evaluate(() => (navigator.storage && navigator.storage.estimate ? navigator.storage.estimate().then((e) => e.usage) : 0)); return { heapMB: h.heapMB, keptMB: +(st / 1048576).toFixed(1) }; };
    // a file brought in as a person does: chosen, read (the window that shows its columns), made (its dashboard drawn, the rows kept)
    async function bring(file, name) {
      await pg.evaluate(() => { location.hash = "#home"; }); await wait(1200);
      const fc = await chooser(() => pg.evaluate(() => PORTAL.shell.pages.bringSource()).then(() => pg.click("#br-choose")));
      const t0 = await now(); await fc.setFiles(file);
      let card = false; const seen = await pg.waitForFunction(() => { const big = document.getElementById("up-big-go"), nx = document.querySelector(".br-card #page-make"); return big ? "big" : nx && !nx.disabled && document.querySelector(".br-card .br-col") ? "read" : null; });
      if ((await seen.jsonValue()) === "big") { card = true; await pg.click("#up-big-go"); await pg.waitForFunction(() => { const nx = document.querySelector(".br-card #page-make"); return nx && !nx.disabled && document.querySelector(".br-card .br-col"); }); }
      const t1 = await now(); if (name) say({ case: name + ".read", total: Math.round(t1 - t0), note: card ? "the memory card showed; Read it anyway" : undefined });
      // the source is made and Make a dashboard asked of it (step DA3d3); a source too large to keep is said at once, in the app's card
      const keptIt = await require("./lib.js").dashOf(pg, 0);
      if (keptIt) { await wait(300); await pg.click("#br-next"); await pg.waitForSelector("#page-make", { state: "visible" }); await wait(300); }
      // made, or said not to be: the browser's store refuses a source too large to keep as one value, and the app says so in a card
      const ended = () => { const h = PORTAL.shell.hosts.sheet, r = h && !h.hidden ? h.shadowRoot : null, c = document.querySelector(".pz-card, .pt-card, .up-card"); return !!(r && /^#page-/.test(location.hash) && r.querySelector("[data-wg]") && h.getBoundingClientRect().height > 50) || !!(c && !document.getElementById("page-make") && /could not be kept/.test(c.textContent)); };
      if (!keptIt) { /* said already */ } else if (name) await act(name + ".make", () => pg.click("#page-make"), ended, null, { quiet: 800 }); else { await pg.click("#page-make"); await pg.waitForFunction(ended); await wait(800); }
      const not = await pg.evaluate(() => { const c = document.querySelector(".pz-card, .pt-card, .up-card"); return c && /could not be kept/.test(c.textContent) ? c.textContent : ""; });
      if (not) { dead = "the source was not kept; the app says: " + not.replace(/Close$/, "").replace(/could not be kept/, "could not be kept. "); say({ case: (name || "second source") + ".kept", stopped: dead }); return ""; }
      return (await pg.evaluate(() => location.hash)).slice(6);
    }

    await pg.goto(URL0 + "#home"); await wait(2500);
    // `did` the dashboard made of the file, `id` its data source, whose page and acts are measured (since step DA3d3 a dashboard draws from a source by itself
    // and has no page of its own under Data sources; mended in step TE2d: the page's cases waited for one that never came)
    const did = await bring(A.f, want("bring") ? "bring" : null), id = await pg.evaluate((i) => { const l = JSON.parse(localStorage.getItem("portal.pages") || "[]"), mine = l.filter((p) => p.alone); return mine.length ? mine[mine.length - 1].id : i; }, did);
    if (want("bring") && !dead) say(Object.assign({ case: "bring.memory" }, await mem(), await pg.evaluate((i) => { const d = PORTAL.shell.pages.data(i); return { rowsKept: d.rows.length, colsKept: d.cols.length }; }, id)));

    if ((want("page") || want("acts")) && !dead) {
      // ---- the data source's own page
      await pg.goto("about:blank"); const t = Date.now();
      try { await pg.goto(URL0 + "#data-" + id); const r = await settle(0, rowsUp, null, 800), d = await done(); if (want("page")) say(Object.assign({ case: "page.cold", note: "from the address typed to the first rows; `total` on the page's own clock, `wall` on the machine's", wall: Date.now() - t }, r, { did: d }, await mem())); } catch (e) { say({ case: "page.cold", stopped: dead || String(e.message).split("\n")[0] }); }
    }
    if (want("page") && !dead) {
      const seen = () => pg.evaluate(() => { const r = PORTAL.shell.hosts.data.shadowRoot, rs = [...r.querySelectorAll("#ds-fig-grid tbody tr[data-at]:not(.gd-away)")]; return { first: rs.length ? +rs[0].getAttribute("data-at") + 1 : 0, last: rs.length ? +rs[rs.length - 1].getAttribute("data-at") + 1 : 0, drawn: rs.length, count: r.getElementById("ds-count").textContent }; });
      // a scroll: the slowest frame while the rows of the middle, then of the end, are drawn
      for (const [nm, share] of [["page.scrollMid", 0.5], ["page.scrollEnd", 1]]) {
        try {
          const d0 = await done(), r = await pg.evaluate(async (share) => { const sc = PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid .gd-esc"); let last = performance.now(), worst = 0, n = 0, stop = false; const lt0 = window.__lt.length;
            const tick = (t) => { worst = Math.max(worst, t - last); last = t; n++; if (!stop) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
            const to = Math.round((sc.scrollHeight - sc.clientHeight) * share), from = sc.scrollTop; for (let i = 1; i <= 12; i++) { sc.scrollTop = from + (to - from) * i / 12; await new Promise((r) => requestAnimationFrame(r)); }
            await new Promise((r) => setTimeout(r, 400)); stop = true; return { slowestFrame: Math.round(worst), frames: n, longTasks: window.__lt.length - lt0, tall: sc.scrollHeight }; }, share);
          const d1 = await done(), did = {}; Object.keys(d1).forEach((k) => { if (d1[k] - (d0[k] || 0)) did[k] = d1[k] - (d0[k] || 0); });
          say(Object.assign({ case: nm }, r, { did }, await seen()));
        } catch (e) { say({ case: nm, stopped: dead || String(e.message).split("\n")[0] }); }
      }
      const head = (t) => pg.evaluate((t) => [...PORTAL.shell.hosts.data.shadowRoot.querySelectorAll("#ds-fig-grid .gd-he input")].filter((x) => x.value.trim() === t).map((x) => +x.dataset.c)[0], t);
      const sorted = (c) => { const th = PORTAL.shell.hosts.data.shadowRoot.querySelector('#ds-fig-grid .gd-he:has(input[data-c="' + c[0] + '"])'); return !!th && th.getAttribute("aria-sort") === c[1]; };
      const H = (c) => '#ds-fig-grid .gd-he:has(input[data-c="' + c + '"])';      // a heading of the page's one sheet, by its column (step TE2d)
      const cRev = await head("Revenue"), cCus = await head("Customer"), cReg = await head("Region");
      await act("page.sort", aim("data", H(cRev) + " .gd-so"), sorted, [cRev, "descending"], { note: "a figure's column, largest first" });
      await act("page.sortAgain", aim("data", H(cRev) + " .gd-so"), sorted, [cRev, "ascending"]);
      await act("page.sortText", aim("data", H(cCus) + " .gd-so"), sorted, [cCus, "ascending"], { note: "a column of names" });
      // the search: each key to its next frame, and the last key to the count settled
      const counted = (was) => PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-count").textContent !== was;
      const count = () => pg.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-count").textContent);
      await click("data", "#ds-find").catch(() => {});
      for (const [i, key] of ["n", "o", "r"].entries()) { const was = await count(); await act("page.search" + (i + 1), () => pg.keyboard.press(key), counted, was, { note: i === 2 ? "the last key, to the count settled" : "a key typed" }); }
      { const was = await count(); await act("page.searchClear", async () => { await pg.keyboard.press("Control+a"); await pg.keyboard.press("Backspace"); }, counted, was); }
      // a column's filter: opened (the profile asked once), one value chosen, the filter taken off; opened again (the profile is kept)
      const popUp = () => !!PORTAL.shell.hosts.data.shadowRoot.querySelector(".gd-pop .opts"), fsel = H(cReg) + " .gd-f";
      await pg.evaluate(() => { PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid .gd-esc").scrollLeft = 0; }); await wait(200);      // only the columns in view are elements: a wide sheet's heading is scrolled to first
      await act("page.filterOpen", aim("data", fsel), popUp, null, { note: "the profile of the whole table is asked here, once" });
      { const was = await count(); await act("page.filterPick", aim("data", ".gd-pop .opts .opt, .gd-pop .opts label, .gd-pop .opts button"), counted, was); }
      { const was = await count(); await act("page.filterClear", aim("data", "#ds-fig-grid .gd-flt .chipx.clear, #ds-fig-grid .gd-flt .clear"), counted, was); }
      await act("page.filterOpenAgain", aim("data", fsel), popUp); await pg.keyboard.press("Escape"); await wait(200);
      // left and opened again, the app still open
      await pg.evaluate(() => { location.hash = "#home"; }); await wait(1500);
      await act("page.again", () => pg.evaluate((i) => { location.hash = "#data-" + i; }, id), rowsUp, null, { note: "from the home, the app still open" });
    }
    if (want("acts") && !dead) {
      // ---- the acts on it
      const B = await made("Stores", 2); const idB = await bring(B.f, null);      // a second source of the same size, to link with
      await pg.evaluate((i) => { location.hash = "#data-" + i; }, id); await pg.waitForFunction(rowsUp); await wait(800);
      const shut = async () => { await wait(300); await pg.evaluate(() => { const c = [...document.querySelectorAll(".pt-card button, .pz-card button, .mt-card button")].find((b) => /^(Cancel|Close)$/.test(b.textContent.trim())); if (c) c.click(); }); await wait(400); };
      const heads = (t) => { const h = PORTAL.shell.hosts.data, r = h && !h.hidden ? h.shadowRoot : null; return !!r && [...r.querySelectorAll("#ds-fig-grid .gd-he input")].some((x) => x.value.trim() === t) && !document.querySelector(".pt-card"); };
      await act("acts.kinds", aim("data", "#ds-kinds"), () => !!document.querySelector("#kinds-cols [data-col]"), null, { note: "Column kinds opened" }); await shut();
      await act("acts.columnOpen", aim("data", "#ds-column"), () => !!document.getElementById("col-of"), null, { note: "Add a column opened" });
      try {
        await setv("col-name", "Zone"); await setv("col-of", await optOf("col-of", "Region")); await wait(400);
        await pg.evaluate(() => { [...document.querySelectorAll(".pt-val")].filter((b) => /^(North|South)$/.test(b.dataset.v)).forEach((b) => b.click()); });
        await setv("col-group", "Upper"); await pg.click("#col-group-make"); await wait(200); await pg.evaluate(() => { const b = document.querySelector('#col-rest [data-v="Other"]'); if (b) b.click(); });
        await actNav("acts.columnSave", () => pg.click("#col-add"), heads, "Zone", { quiet: 1200, note: "a group of Region's values, saved: to the page drawn with it" });
      } catch (e) { say({ case: "acts.columnSave", stopped: dead || String(e.message).split("\n")[0] }); await shut(); }
      await act("acts.renameOpen", aim("data", "#ds-rename"), () => !!document.getElementById("rn-col"), null, { note: "Rename a column opened" });
      try { await setv("rn-col", await optOf("rn-col", "Rating")); await setv("rn-name", "Score"); await actNav("acts.renameSave", () => pg.click("#rn-go"), heads, "Score", { quiet: 1200 }); } catch (e) { say({ case: "acts.renameSave", stopped: dead || String(e.message).split("\n")[0] }); await shut(); }
      await act("acts.linkOpen", aim("data", "#ds-link"), () => { const c = document.querySelector(".pt-card"), m = c && c.querySelector(".mt-msg"); return !!(document.getElementById("link-on") && m && m.textContent); }, null, { note: "Link with another file opened against a source of the same size" });
      try {
        const on = await optOf("link-on", "Product"); if (on != null) { const t0 = await now(); await setv("link-on", on); const r = await settle(t0, () => /Product/.test(document.querySelector(".pt-card .mt-msg").textContent), null, 500); say(Object.assign({ case: "acts.linkColumn", note: "another column chosen to link on (Product, 500 values)" }, r)); }
        const off = await pg.evaluate(() => document.getElementById("link-add").disabled);
        if (off) { say({ case: "acts.linkAdd", stopped: "the link is not offered: " + await pg.evaluate(() => document.querySelector(".pt-card .mt-msg").textContent) }); await shut(); }
        else await actNav("acts.linkAdd", () => pg.click("#link-add"), () => { const h = PORTAL.shell.hosts.data, o = h.shadowRoot.getElementById("ds-own"); return !!o && /Linked/.test(o.textContent) && !document.querySelector(".pt-card") && !!h.shadowRoot.querySelector(".gd-t tbody tr:not(.gd-sp)"); }, null, { quiet: 1200 });
      } catch (e) { say({ case: "acts.linkAdd", stopped: dead || String(e.message).split("\n")[0] }); await shut(); }
      // Download, "With its values"
      await act("acts.downloadOpen", aim("data", "#ds-download"), () => !!document.querySelector(".pz-card #dl-go"), null, { note: "the Download window opened" });
      try {
        await pg.evaluate(() => { const b = document.getElementById("dl-as-values"); if (b) b.click(); });
        if (process.env.VOLUME_SAY) await pg.evaluate(() => { const w = PORTAL.sheet, s = PORTAL.sources.sheet; PORTAL.sheet = function () { try { return Promise.resolve(w.apply(this, arguments)).then(null, (e) => { console.error("sheet rejected: " + (e && (e.stack || e.message || e.name)) + " / " + String(e)); throw e; }); } catch (e) { console.error("sheet threw: " + (e && e.stack)); throw e; } }; PORTAL.sources.sheet = function () { try { return s.apply(this, arguments); } catch (e) { console.error("sources.sheet threw: " + (e && e.stack)); throw e; } }; }); const t0 = await now(), dl = pg.waitForEvent("download", { timeout: 1800000 }); await pg.click("#dl-go");
        const bad = pg.waitForFunction(() => { const g = document.getElementById("dl-go"), st = document.querySelector(".pz-state"); return g && !g.disabled && st && st.textContent && !/Done/.test(st.textContent) ? st.textContent : null; }, null, { polling: 500, timeout: 1800000 }).then((h) => h.jsonValue().then((t) => { throw new Error("the window says: " + t); })); bad.catch(() => {});
        await Promise.race([dl, bad]);
        const file = await dl, t1 = await now(), p = path.join(dir, "down.xlsx"); await file.saveAs(p); const r = await settle(t0, () => true, null, 500);
        say(Object.assign({ case: "acts.download", note: "With its values: to the file handed to the browser", fileMB: +(fs.statSync(p).size / 1048576).toFixed(1) }, r, { total: Math.round(t1 - t0) })); fs.unlinkSync(p); await shut();
      } catch (e) { say({ case: "acts.download", stopped: dead || String(e.message).split("\n")[0] }); await shut(); }
      // a newer file of the same size, by Upload: read and aligned (the window that offers it), then used and saved
      try {
        const N = await made("Orders newer", 3), fc = await chooser(() => click("data", "#ds-newer")), t0 = await now(); await fc.setFiles(N.f);
        const seen = await pg.waitForFunction(() => (document.getElementById("up-big-go") ? "big" : document.getElementById("upload-use") ? "read" : null));
        if ((await seen.jsonValue()) === "big") { await pg.click("#up-big-go"); await pg.waitForSelector("#upload-use"); }
        say({ case: "acts.newerRead", total: Math.round((await now()) - t0), note: "a newer file of the same size: read and set beside the one kept" });
        await pg.evaluate(() => { window.__head = PORTAL.shell.hosts.data.shadowRoot.querySelector(".ds-head"); });      // the page drawn afresh has a new head (step DH1: no line of facts to compare)
        await actNav("acts.newerUse", () => pg.click("#upload-use"), () => { const h = PORTAL.shell.hosts.data, r = h && !h.hidden ? h.shadowRoot : null; return !!r && !document.getElementById("upload-use") && !window.__head.isConnected && !!r.querySelector(".gd-t tbody tr:not(.gd-sp)"); }, null, { quiet: 1500, note: "used: aligned, saved and the page drawn afresh" });
        fs.unlinkSync(N.f);
      } catch (e) { say({ case: "acts.newerUse", stopped: dead || String(e.message).split("\n")[0] }); }
      say(Object.assign({ case: "acts.memory", note: "two sources of this size kept" }, await mem().catch(() => ({}))));
      void idB;
    }
    if (want("dash") && !dead) {
      // ---- a dashboard drawn from it
      await pg.evaluate(() => { location.hash = "#home"; }); await wait(1500);
      await act("dash.open", () => pg.evaluate((i) => { location.hash = "#page-" + i; }, did), dashUp, null, { quiet: 1200, note: "its tiles drawn" });
      const figs = () => pg.evaluate(() => [...PORTAL.shell.hosts.sheet.shadowRoot.querySelectorAll(".wg-fig")].map((f) => f.textContent).join("|"));
      const changed = (was) => [...PORTAL.shell.hosts.sheet.shadowRoot.querySelectorAll(".wg-fig")].map((f) => f.textContent).join("|") !== was;
      try {
        await click("sheet", ".filters .ddb"); await wait(500); const was = await figs();
        await act("dash.filter", aim("sheet", ".pop .opt"), changed, was, { quiet: 800, note: "one value of the first page filter chosen" });
        await pg.keyboard.press("Escape"); await wait(300); const was2 = await figs();
        await act("dash.unfilter", aim("sheet", ".filters .ddx, .chips .clear, .chipx.clear"), changed, was2, { quiet: 800 });
      } catch (e) { say({ case: "dash.filter", stopped: dead || String(e.message).split("\n")[0] }); }
      await act("dash.rows", () => pg.evaluate(() => { const r = PORTAL.shell.hosts.sheet.shadowRoot; r.querySelector("[data-wg] .wg-more").click(); r.querySelector('.wg-mmenu [data-do="download"]').click(); r.querySelector('.wg-mmenu .wg-mi2[data-key="lines"]').click(); }), () => !!PORTAL.shell.hosts.sheet.shadowRoot.querySelector(".wg-lnwin .gd-t tbody tr:not(.gd-sp)"), null, { note: "the rows window opened from a chart's three dots" });
      await pg.keyboard.press("Escape"); await wait(400);
      await act("dash.about", () => pg.evaluate(() => { document.getElementById("portal-data").click(); PORTAL.shell.hosts.sheet.shadowRoot.querySelector(".wg-ab-tab[data-tab=dict]").click(); }), () => !!PORTAL.shell.hosts.sheet.shadowRoot.querySelector(".wg-ab"), null, { note: "About this data opened from the bar (what each measure and grouping means)" });
      await act("dash.aboutQuality", () => pg.evaluate(() => { PORTAL.shell.hosts.sheet.shadowRoot.querySelector(".wg-ab-tab[data-tab=quality]").click(); }), () => !!PORTAL.shell.hosts.sheet.shadowRoot.querySelector(".wg-ab-row, .wg-ab-fine"), null, { note: "its Quality: the profile of the whole table" });
      await pg.keyboard.press("Escape"); await wait(300);
    }
    if (want("home") && !dead) {
      // ---- the list Data sources with this source and nine more of the same size: the nine are copies of its kept record, written
      // through the app's own store (not timed), then the app is opened afresh on the home and the list is asked for
      try {
        const n = await pg.evaluate(async (id) => { const rec = await PORTAL.ingest.kept("page:" + id), l = JSON.parse(localStorage.getItem("portal.pages")), me = l.find((p) => p.id === id); let k = 0;
          for (let i = l.length; i < 10; i++) { const nid = "zzvol" + String(i).padStart(3, "0"); await PORTAL.ingest.keep(rec, "page:" + nid); l.push(Object.assign({}, me, { id: nid, title: me.title + " " + (i + 1) })); k++; }
          localStorage.setItem("portal.pages", JSON.stringify(l)); return l.length; }, id);
        await pg.goto("about:blank"); const t = Date.now(); await pg.goto(URL0 + "#home");
        const r = await settle(0, () => { const h = PORTAL.shell.hosts.home; return !!(h && h.shadowRoot && h.shadowRoot.childElementCount && h.getBoundingClientRect().height > 50) && !!PORTAL.shell.pages.data && JSON.parse(localStorage.getItem("portal.pages")).every((p) => PORTAL.shell.pages.data(p.id)); }, null, 1000);
        say(Object.assign({ case: "home.cold", sources: n, note: "the app opened on the home, until every source is in memory (its head alone since step DA3p2b: its rows are read when it is opened)", wall: Date.now() - t }, r, { did: await done() }, await mem()));
        const tiles = () => { const r = PORTAL.shell.hosts.home.shadowRoot, k = r.getElementById("docs-kind"); return !!k && k.value === "data" && r.querySelectorAll("#docs-grid > .doc-cell").length > 0; };
        await pg.evaluate(() => { window.__pfRead = 0; const g = Storage.prototype.getItem; Storage.prototype.getItem = function (k) { const v = g.call(this, k); window.__pfRead += v ? v.length : 0; return v; }; });
        await act("home.list", () => pg.evaluate(() => { const k = PORTAL.shell.hosts.home.shadowRoot.getElementById("docs-kind"); k.value = "data"; k.dispatchEvent(new Event("change")); }), tiles, null, { quiet: 800, note: "Data sources chosen on the home: ten tiles" });
        say({ case: "home.listRead", readKB: Math.round((await pg.evaluate(() => window.__pfRead)) / 1024), tiles: await pg.evaluate(() => PORTAL.shell.hosts.home.shadowRoot.querySelectorAll("#docs-grid > .doc-cell").length) });
      } catch (e) { say({ case: "home.list", stopped: dead || String(e.message).split("\n")[0] }); }
    }
    if (o.errors.length) say({ case: "errors", errors: o.errors.slice(0, 6) });
    if (dead) say({ case: "end", stopped: dead });
  } catch (x) { say({ case: "run", stopped: dead || String((x && x.message) || x).split("\n")[0] }); }
  if (browser) await Promise.race([browser.close().catch(() => {}), new Promise((r) => setTimeout(r, 15000))]); server.close();
  if (KEEP) console.error("files kept in " + dir); else fs.rmSync(dir, { recursive: true, force: true });
  process.exit(0);
});
