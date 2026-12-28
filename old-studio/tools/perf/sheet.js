// A handmade sheet at volume, measured (step DA4a3 of docs/plan-data.md, Part A; the owner, 22 December 2026: "250,000 rows": a free
// sheet has no ceiling of its own, and at 250,000 rows by 50 columns every act must answer at once). A typed data source is made, its
// sheet opened as a person does (Edit the figures) and grown to the size asked by pastes of 50,000 rows; then every act of a sheet is
// timed where a person does it: a key in a cell, a formula put, the fill handle drawn to the last row, a row and a column put in and
// taken out, Undo and Redo, a scroll, Save, the sheet opened again, and the memory held. Each case is one JSON line: `total` the
// time until what was asked stands on the page, `longest` the longest task, `did` what the engines say they did (PORTAL.ledger.done)
// and `visits` the cells the sheet's rules visited (PORTAL.cells.visits). Sort is not a sheet's act (a sheet is typed in; a sort is
// the read mode's and a dashboard's), so it is not here.
//
//   node tools/perf/sheet.js [rows] [cols] [laptop|slow] [--skip=a,b] [--only=a,b]
//   node tools/perf/sheet.js matrix          5,000 by 200, 50,000 by 50, 250,000 by 12, 250,000 by 50, a run each in a process of its own
//
// rows 250000, cols 50 and laptop when left out. CASE_MAX=<seconds> a case may take (300). (The measures taken before the step's
// second part raised the limit a sheet then had, for the test alone, by a flag that went with the limit.) The figures are made by seed in
// the page and never kept. Never run by the unit tests: it takes minutes (the budgets on counts are tools/perf/budget.js, `sheet.*`).
const path = require("path"), http = require("http"), fs = require("fs"), cp = require("child_process");
const ARGS = process.argv.slice(2), flag = (n) => { const a = ARGS.find((x) => x.startsWith("--" + n)); return a == null ? null : a.includes("=") ? a.split("=")[1].split(",") : []; };
const POS = ARGS.filter((x) => !x.startsWith("--"));
if (POS[0] === "matrix") {
  for (const r of [[5000, 200], [50000, 50], [250000, 12], [250000, 50]]) {
    const x = cp.spawnSync(process.execPath, [__filename].concat(r.map(String), ARGS.filter((a) => a.startsWith("--"))), { stdio: ["ignore", "inherit", "inherit"], timeout: 3600 * 1000 });
    if (x.status) console.log(JSON.stringify({ run: r.join(" "), stopped: x.status == null ? "no end after an hour" : "exit " + x.status }));
  }
  process.exit(0);
}
const ROWS = +POS[0] || 250000, COLS = +POS[1] || 50, PROF = POS[2] === "slow" ? "slow" : "laptop", ONLY = flag("only"), SKIP = flag("skip") || [];
const want = (g) => (!ONLY || ONLY.indexOf(g) >= 0) && SKIP.indexOf(g) < 0, MAX = (+process.env.CASE_MAX || 300) * 1000;
const SITE = path.dirname(require("../testpage.js").file());
const server = http.createServer((q, r) => {
  let f = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (f.endsWith("/")) f += "index.html";
  const p = path.join(SITE, f); if (!p.startsWith(SITE) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "Content-Type": /\.html$/.test(p) ? "text/html; charset=utf-8" : "application/octet-stream" }); r.end(fs.readFileSync(p));
});
const TAG = { rows: ROWS, cols: COLS, profile: PROF };
const say = (o) => console.log(JSON.stringify(Object.assign({}, o.case ? { case: o.case } : {}, TAG, o)));

server.listen(0, async () => {
  process.env.PERF_URL = "http://localhost:" + server.address().port + "/index.html";
  const { chromium, open, heap } = require("./lib.js");
  let browser = null, dead = "";
  try {
    browser = await chromium.launch({ args: ["--js-flags=--max-old-space-size=8192"] });
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.addInitScript(() => { try { localStorage.setItem("portal.example", "1"); localStorage.setItem("portal-normal", "1"); } catch (e) {} window.claude = { use: (n) => Promise.resolve(n === "user" ? { canEdit: () => Promise.resolve(true) } : null) }; });
    const o = await open(browser, PROF, { ctx }), { pg, cdp } = o;
    pg.on("crash", () => { dead = "the tab stopped (out of memory)"; });
    if (process.env.VOLUME_SAY) pg.on("console", (m) => { if (m.type() === "error") console.error("page: " + m.text().slice(0, 300)); });
    pg.setDefaultTimeout(MAX);
    const wait = (ms) => pg.waitForTimeout(ms);
    // one case: `fn` (in the page, given the data page's own root and `a`) does what a person does; it is over when `ready` (in the
    // page) answers and a frame has been drawn; then the long tasks since are read
    async function act(name, fn, a, ready) {
      if (dead) return null;
      try {
        const r = await Promise.race([pg.evaluate(async ([f, a, rd]) => {
          const root = PORTAL.shell.hosts.data.shadowRoot, frame = () => new Promise((z) => requestAnimationFrame(() => setTimeout(z, 0)));
          const d0 = Object.assign({}, PORTAL.ledger.done), v0 = PORTAL.cells.visits(), l0 = window.__lt.length, t0 = performance.now();
          await (new Function("root", "a", "return (" + f + ")(root, a)"))(root, a);
          if (rd) { const ok = new Function("root", "a", "return (" + rd + ")(root, a)"); while (!ok(root, a)) await new Promise((z) => setTimeout(z, 20)); }
          await frame(); const total = Math.round(performance.now() - t0);
          for (;;) { const n = window.__lt.length; await new Promise((z) => setTimeout(z, 400)); if (window.__lt.length === n) break; }
          const did = {}; Object.keys(PORTAL.ledger.done).forEach((k) => { const x = PORTAL.ledger.done[k] - (d0[k] || 0); if (x) did[k] = x; });
          return { total, longest: Math.round(window.__lt.slice(l0).reduce((m, x) => Math.max(m, x[1]), 0)), visits: PORTAL.cells.visits() - v0, did };
        }, [fn.toString(), a === undefined ? null : a, ready ? ready.toString() : ""]), new Promise((z, no) => setTimeout(() => no(new Error("no answer after " + MAX / 1000 + " s")), MAX))]);
        const out = Object.assign({ case: name }, r); say(out); return out;
      } catch (e) { const m = String((e && e.message) || e).split("\n")[0]; if (dead || /no answer after|crash|closed/i.test(m)) dead = dead || m; say({ case: name, stopped: dead || m }); return null; }
    }
    const mem = async (name) => { if (dead) return; try { const h = await heap(cdp); say({ case: name, heapMB: h.heapMB, nodes: h.nodes }); } catch (e) { say({ case: name, stopped: String(e.message).split("\n")[0] }); } };
    // the page's helpers, read by every case (kept on the window: a case is a function sent as its words)
    await pg.goto(process.env.PERF_URL + "#home"); await wait(2500);
    await pg.evaluate(() => {
      const root = () => PORTAL.shell.hosts.data.shadowRoot, g = () => root().getElementById("ds-fig-grid");
      window.SHT = {
        cell: (r, c) => g().querySelector('input[data-r="' + r + '"][data-c="' + c + '"]'),
        // a cell brought into view as a person scrolls to it, then clicked into
        to: async (r, c) => {
          const sc = g().querySelector(".gd-esc"); let e = window.SHT.cell(r, c);
          if (!e && root().activeElement && root().activeElement.blur) root().activeElement.blur();
          if (!e && c > 3) { sc.scrollLeft = c >= window.SHT.cols - 4 ? sc.scrollWidth : c * 96; await new Promise((z) => requestAnimationFrame(() => setTimeout(z, 30))); e = window.SHT.cell(r, c); }
          else if (!e) { sc.scrollLeft = 0; await new Promise((z) => requestAnimationFrame(() => setTimeout(z, 30))); e = window.SHT.cell(r, c); }
          for (let i = 0; i < 60 && !e; i++) {      // towards the row, by the rows that are elements now
            const rows = [...g().querySelectorAll("tbody tr[data-at]")], first = rows.length ? +rows[0].getAttribute("data-at") + 1 : 1;
            sc.scrollTop = Math.max(0, sc.scrollTop + (r - first - 6) * 34);
            await new Promise((z) => requestAnimationFrame(() => setTimeout(z, 30))); e = window.SHT.cell(r, c); }
          if (!e) throw new Error("cell " + r + "," + c + " is not reached"); e.focus(); return e;
        },
        n: () => window.SHT.rows || 0,
        type: (e, t) => { e.value = t; e.dispatchEvent(new InputEvent("input", { bubbles: true, data: t, inputType: "insertText" })); },
        key: (e, k) => e.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true })),
        paste: (e, text) => { const d = new DataTransfer(); d.setData("text/plain", text); e.dispatchEvent(new ClipboardEvent("paste", { clipboardData: d, bubbles: true, cancelable: true })); },
        menu: async (e, k) => { const q = e.getBoundingClientRect(); e.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: q.left + 5, clientY: q.top + 5, button: 2 })); let b = document.getElementById("ds-m-" + k); for (const u of document.querySelectorAll("#ds-m > .mn-sub")) { if (b) break; u.click(); b = document.getElementById("ds-m-" + k); } if (!b) throw new Error("no menu row " + k); if (b.disabled) throw new Error("the menu's row " + k + " is greyed"); b.click(); },
        // rows of made-up figures by seed: a name, then figures
        text: (rows, cols, seed) => { let s = seed >>> 0; const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s; }, out = [];
          for (let i = 0; i < rows; i++) { const line = ["Item " + (rnd() % 9000 + 1000)]; for (let j = 1; j < cols; j++) line.push(String(rnd() % 100000 / 100)); out.push(line.join("\t")); } return out.join("\n"); }
      };
    });
    const heads = []; for (let j = 0; j < COLS; j++) heads.push(j ? "Figure " + j : "Name");
    const id = await pg.evaluate((heads) => PORTAL.shell.pages.make("Typed figures.csv", new TextEncoder().encode(heads.join(",") + "\n" + heads.map((x, j) => (j ? "1" : "First")).join(",") + "\n"), "My figures", { typed: [heads, heads.map((x, j) => (j ? "1" : "First"))] }).then((m) => m.key.replace(/^page-/, "")), heads);
    await pg.evaluate((i) => { location.hash = "#data-" + i; }, id); await wait(1500);
    const up = (root) => !!root.querySelector("#ds-edit #ds-fig-grid input[data-r]"), down = (root) => !root.getElementById("ds-edit");      // (the view is the same sheet since step TE2d: `ds-edit` is what is typed in)
    await act("open.small", (root) => root.getElementById("ds-figures").click(), null, up);
    // grown to the size asked: pastes of 50,000 rows from the second row on
    const STEP = 50000; let at = 1, k = 0, first = null, last = null;
    while (at < ROWS && !dead) {
      const n = Math.min(STEP, ROWS - at);
      // (a later paste begins on the last row there is, which it writes again: a paste begins in a cell)
      const r = await act(k ? "paste." + (at + n) : "paste", async (root, a) => { const text = window.SHT.text(a[1], a[2], a[3]); window.SHT.rows = a[0] + a[1]; window.SHT.cols = a[2]; const e = await window.SHT.to(a[0], 0); window.SHT.paste(e, text); }, [k ? at - 1 : at, k ? n + 1 : n, COLS, k + 1]);
      if (!k) first = r; last = r; at += n; k++;
    }
    const size = await pg.evaluate(() => { const g = PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fig-grid"); return g ? g.querySelectorAll("tbody tr[data-at]").length : -1; });
    say({ case: "grown", elementsRows: size, pastes: k });
    await mem("memory.grown");
    if (want("acts")) {
      await act("scroll", async (root) => { const sc = root.querySelector("#ds-fig-grid .gd-esc"); sc.scrollTop = sc.scrollHeight / 2; await new Promise((z) => requestAnimationFrame(() => requestAnimationFrame(z))); });
      await act("key", async (root, a) => { const e = await window.SHT.to(a[0], 1); window.SHT.type(e, "7"); }, [Math.floor(ROWS / 2)]);
      await act("key.again", async (root, a) => { const e = window.SHT.cell(a[0], 1); window.SHT.type(e, "77"); }, [Math.floor(ROWS / 2)]);
      await act("formula.sum", async (root, a) => { const e = await window.SHT.to(1, a[1] - 2); window.SHT.type(e, "=SUM(B2:B" + a[0] + ")"); window.SHT.key(e, "Enter"); }, [ROWS, COLS]);
      await act("key.under.sum", async (root, a) => { const e = await window.SHT.to(3, 1); window.SHT.type(e, "5"); window.SHT.key(e, "Enter"); }, [ROWS]);
      await act("formula.put", async (root, a) => { const e = await window.SHT.to(1, a[1] - 1); window.SHT.type(e, "=B2*2"); window.SHT.key(e, "Enter"); await window.SHT.to(1, a[1] - 1); }, [ROWS, COLS]);
      await act("fill.down", async (root, a) => {
        const g = root.getElementById("ds-fig-grid"), sc = g.querySelector(".gd-esc"), fh = g.querySelector(".gd-fh"); if (!fh) throw new Error("no fill handle");
        fh.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true, button: 0 }));
        let e = null; for (let i = 0; i < 60 && !e; i++) { sc.scrollTop = sc.scrollHeight; await new Promise((z) => requestAnimationFrame(() => setTimeout(z, 30))); e = window.SHT.cell(a[0] - 1, a[1] - 1); }
        if (!e) throw new Error("the last row is not reached");
        e.dispatchEvent(new MouseEvent("mouseover", { bubbles: true })); window.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
      }, [ROWS, COLS]);
      await act("key.after.fill", async (root, a) => { const e = await window.SHT.to(a[0], 1); window.SHT.type(e, "9"); window.SHT.key(e, "Enter"); }, [Math.floor(ROWS / 2)]);
      await act("row.insert", async (root) => { const e = await window.SHT.to(5, 1); await window.SHT.menu(e, "irow"); });
      await act("row.delete", async (root) => { const e = await window.SHT.to(5, 1); await window.SHT.menu(e, "drow"); });
      await act("column.insert", async (root) => { const e = await window.SHT.to(5, 1); await window.SHT.menu(e, "icol"); });
      await act("column.delete", async (root) => { const e = await window.SHT.to(5, 1); await window.SHT.menu(e, "dcol"); });
      await act("undo", (root) => root.getElementById("ds-fig-undo").click());
      await act("redo", (root) => root.getElementById("ds-fig-redo").click());
      await act("column.fit", async (root) => { const g = root.getElementById("ds-fig-grid"), rz = g.querySelector('th[data-col="1"] .gd-rz'); rz.dispatchEvent(new MouseEvent("dblclick", { bubbles: true })); });
      await mem("memory.acts");
    }
    if (want("save")) {
      // what the page says while it saves, with when it said it: where a save's time goes
      await pg.evaluate(() => { const m = PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fig-msg"), t0 = performance.now(); window.__said = []; let last = "";
        new MutationObserver(() => { const t = m.textContent.replace(/ \d+%$/, ""); if (t !== last) { last = t; window.__said.push([t, Math.round(performance.now() - t0)]); } }).observe(m, { childList: true, characterData: true, subtree: true }); });
      await act("save", (root) => root.getElementById("ds-fig-save").click(), null, (root) => !root.getElementById("ds-edit") || (root.getElementById("ds-fig-save") && !root.getElementById("ds-fig-save").disabled && /\S/.test(root.getElementById("ds-fig-msg").textContent)));
      const msg = await pg.evaluate(() => { const r = PORTAL.shell.hosts.data.shadowRoot, m = r.getElementById("ds-fig-msg"); return r.getElementById("ds-edit") && m ? m.textContent : ""; }).catch(() => "");
      if (msg) { dead = "not saved; the app says: " + msg; say({ case: "save.said", stopped: dead }); }
      say({ case: "save.said", said: await pg.evaluate(() => window.__said || []).catch(() => []) });
      await wait(1500);
      await mem("memory.saved");
      await act("open", (root) => root.getElementById("ds-figures").click(), null, up);
      await mem("memory.open");
    }
    if (o.errors.length) say({ case: "errors", errors: o.errors.slice(0, 5) });
  } catch (e) { say({ stopped: dead || String((e && e.message) || e).split("\n")[0] }); }
  finally { if (browser) await Promise.race([browser.close().catch(() => {}), new Promise((z) => setTimeout(z, 5000))]); server.close(); process.exit(0); }
});
