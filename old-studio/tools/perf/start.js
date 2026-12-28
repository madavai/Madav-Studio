// What runs at start: per inline script, the time to compile and run it (a trace) and the share of its code used (coverage), laptop.
const fs = require("fs");
const lib = require("./lib.js"), { chromium, SETTLE, open, homeReady } = lib;
const URL0 = process.argv[2] || lib.URL0, FILE = process.argv[3] || require("../testpage.js").file();
(async () => {
  const raw = fs.readFileSync(FILE, "utf8"), lines = raw.split("\n");
  // the line each <script>/<style> opens on -> its id
  const starts = []; lines.forEach((l, i) => { const re = /<script([^>]*)>/g; let m; while ((m = re.exec(l))) { const id = /id="([^"]+)"/.exec(m[1]); starts.push([i, id ? id[1] : "(no id) line " + (i + 1)]); } });
  const idAt = (ln) => { let r = "?"; for (const [i, id] of starts) { if (i <= ln) r = id; else break; } return r; };
  const browser = await chromium.launch(); const o = await open(browser, "laptop"); const { pg } = o;
  await pg.coverage.startJSCoverage({ resetOnNavigation: false, reportAnonymousScripts: false });
  await browser.startTracing(pg, { categories: ["devtools.timeline", "v8", "disabled-by-default-devtools.timeline"] });
  await pg.goto(URL0 + "#home", { waitUntil: "commit" }); await SETTLE(pg, 0, homeReady);
  const trace = JSON.parse((await browser.stopTracing()).toString());
  const cov = await pg.coverage.stopJSCoverage();
  const per = {};
  const add = (id, k, v) => { per[id] = per[id] || { compileMs: 0, runMs: 0, bytes: 0, usedBytes: 0 }; per[id][k] += v; };
  for (const e of trace.traceEvents) {
    if (e.ph !== "X" || !e.args || !e.args.data) continue;
    const d = e.args.data; if (!d.url || !/index\.html|\/js\/[\w-]+\.[0-9a-f]{10}\.js/.test(d.url)) continue;
    const ln = d.lineNumber != null ? d.lineNumber : d.lineNumber0;
    if (ln == null) continue;
    const fid = /\/js\/([\w-]+)\.[0-9a-f]{10}\.js/.exec(d.url), id = fid ? fid[1] : idAt(ln - 1 >= 0 ? ln - 1 : 0);      // a script file of its own (plan step PF6) is named by its file
    if (e.name === "EvaluateScript") add(id, "runMs", e.dur / 1000);
    if (e.name === "v8.compile" || e.name === "CompileScript") add(id, "compileMs", e.dur / 1000);
  }
  for (const c of cov) {
    if (!/index\.html|\/js\/[\w-]+\.[0-9a-f]{10}\.js/.test(c.url)) continue;
    const fid = /\/js\/([\w-]+)\.[0-9a-f]{10}\.js/.exec(c.url), head = c.source.slice(0, 200), pos = fid ? 0 : raw.indexOf(head); const ln = raw.slice(0, pos).split("\n").length - 1; const id = fid ? fid[1] : idAt(ln);
    // used bytes: the ranges of functions called (the whole script's range minus those of functions never called)
    let unused = 0; for (const f of c.functions) for (const r of f.ranges) if (r.count === 0) unused += r.endOffset - r.startOffset;
    add(id, "bytes", c.source.length); add(id, "usedBytes", Math.max(0, c.source.length - unused));
  }
  const rows = Object.entries(per).map(([id, v]) => ({ id, compileMs: Math.round(v.compileMs), runMs: Math.round(v.runMs), kB: Math.round(v.bytes / 1024), usedPct: v.bytes ? Math.round(100 * v.usedBytes / v.bytes) : null })).sort((a, b) => b.runMs + b.compileMs - a.runMs - a.compileMs);
  const tot = rows.reduce((s, r) => ({ compileMs: s.compileMs + r.compileMs, runMs: s.runMs + r.runMs, kB: s.kB + r.kB }), { compileMs: 0, runMs: 0, kB: 0 });
  const used = Object.values(per).reduce((s, v) => s + v.usedBytes, 0), all = Object.values(per).reduce((s, v) => s + v.bytes, 0);
  // the main thread at start, by kind of work
  const main = {}; for (const e of trace.traceEvents) if (e.ph === "X" && ["ParseHTML", "EvaluateScript", "v8.compile", "FunctionCall", "Layout", "UpdateLayoutTree", "Paint", "ParseAuthorStyleSheet", "MajorGC", "MinorGC", "V8.GC_MARK_COMPACTOR"].includes(e.name)) main[e.name] = (main[e.name] || 0) + e.dur / 1000;
  console.log(JSON.stringify({ total: tot, usedPct: Math.round(100 * used / all), main: Object.fromEntries(Object.entries(main).map(([k, v]) => [k, Math.round(v)])), rows: rows.slice(0, 30) }));
  await browser.close();
})();
