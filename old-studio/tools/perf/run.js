// The audit's numbers again, in a few minutes, against the ceilings of baseline.json (docs/history/performance-audit.md).
//
//   node tools/perf/run.js            sizes, start, load (laptop and phone, one run each) and the work on a slow laptop: about 4 minutes
//   node tools/perf/run.js --soak 2   also memory after that many minutes of switching between pages (the audit ran 10)
//
// It builds nothing: build first (python3 -m engine build), so site/index.html is the page measured. Exits 1 when a number is above its ceiling.
const path = require("path"), fs = require("fs"), cp = require("child_process"), zlib = require("zlib");
const HERE = __dirname, ROOT = path.join(HERE, "..", ".."), B = JSON.parse(fs.readFileSync(path.join(HERE, "baseline.json"), "utf8"));
const soak = process.argv.indexOf("--soak") > 0 ? +process.argv[process.argv.indexOf("--soak") + 1] || 2 : 0;
const node = (args, env) => JSON.parse(cp.execFileSync(process.execPath, args, { cwd: ROOT, env: Object.assign({}, process.env, env || {}), stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 << 20 }).toString().trim().split("\n").pop());
const get = (o, k) => k.split(".").reduce((x, p) => (x == null ? x : x[p]), o);
const rows = []; const vs = (area, key, val) => { const lim = B[area][key]; const bad = key === "usedPctMin" ? val < lim : val > lim; rows.push([area, key, val, lim, bad ? "ABOVE" : "ok"]); };
const server = cp.spawn(process.execPath, [path.join(HERE, "serve.js"), path.dirname(require("../testpage.js").file()), "8800"], { stdio: "ignore" });
(async () => {
  try {
    await new Promise((r) => setTimeout(r, 800));
    const page = fs.readFileSync(require("../testpage.js").file());
    vs("size", "pageBytes", page.length); vs("size", "pageGzipBytes", zlib.gzipSync(page, { level: 6 }).length);
    const st = node([path.join(HERE, "start.js")]); vs("start", "scriptKBCompiled", st.total.kB); vs("start", "usedPctMin", st.usedPct);
    const ld = node([path.join(HERE, "load.js"), "", "1"]);
    for (const p of ["laptop", "phone"]) for (const k of Object.keys(B[p])) { const v = get(ld[p][0], k); if (v != null) vs(p, k, v); }
    const sl = node([path.join(HERE, "interact.js"), "slow"]);
    for (const k of Object.keys(B.slow)) { const v = get(sl, k); if (v != null) vs("slow", k, v); }
    if (soak) { const so = node([path.join(HERE, "soak.js"), String(soak)]); vs("soak", "end.heapMB", so.end.heapMB); }
  } finally { server.kill(); }
  const w = [8, 26, 12, 12, 6]; console.log(rows.map((r) => r.map((c, i) => String(c).padEnd(w[i])).join(" ")).join("\n"));
  process.exit(rows.some((r) => r[4] !== "ok") ? 1 : 0);
})();
