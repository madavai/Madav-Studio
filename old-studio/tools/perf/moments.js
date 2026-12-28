// What each moment loads, reads and keeps (the deep review, docs/history/performance-deep-review.md): at the start, and as each page of
// the portal is opened for the first time and again, how much the page read of its data blocks (JSON.parse by block), how much it read
// from this browser's storage, how many sizes it read, how long it was busy, and what it holds afterwards (elements, listeners, the
// stylesheet text copied into shadow roots, the JS memory).
//
//   node tools/perf/moments.js [laptop|slow|phone] [pages]     prints one JSON line; a row per moment to stderr
//   pages: how many pages to open after the home (all of them when not given); each row says who asked for the large reads (`asked`)
//
// Build first (python3 -m engine build) and serve (node tools/perf/serve.js).
const fs = require("fs"), path = require("path");
const { ROOT, URL0, chromium, SETTLE, open, homeReady, heap } = require("./lib.js");
const prof = process.argv[2] || "laptop";
// laid in the page before it loads: which data block each JSON.parse read (by the block's own length), storage read, sizes read
const WATCH = () => {
  const W = window.__mo = { parse: 0, parseBytes: 0, byBlock: {}, get: 0, getBytes: 0, set: 0, setBytes: 0, rect: 0, cs: 0, str: 0, strBytes: 0, blocks: null, who: {} };
  // who asked: the three callers of a large read, as "function:line" of the page (the script turns a line into its block's id)
  const who = (kind, n) => { const st = (new Error().stack || "").split("\n").slice(3, 6).map((x) => { const f = /at (\S+) \(/.exec(x), l = /:(\d+):\d+\)?$/.exec(x); return (f ? f[1] : "(top)") + ":" + (l ? l[1] : "?"); }).join(" < "); const e = W.who[kind + " " + st] || (W.who[kind + " " + st] = [0, 0]); e[0]++; e[1] += n; };
  const jp = JSON.parse, js = JSON.stringify;
  const sizes = () => { if (W.blocks) return W.blocks; const b = {}; document.querySelectorAll('script[type="application/json"]').forEach((s) => { if (s.id) (b[s.textContent.length] = b[s.textContent.length] || []).push(s.id); }); if (document.readyState !== "loading") W.blocks = b; return b; };
  JSON.parse = function (t) { const n = t ? String(t).length : 0; W.parse++; W.parseBytes += n; if (n > 4000) { const ids = sizes()[n]; const k = ids ? ids.join("|") : "(other " + (n > 100000 ? "large" : "small") + ")"; const e = W.byBlock[k] || (W.byBlock[k] = [0, 0]); e[0]++; e[1] += n; if (n >= 50000) who("parse " + k, n); } return jp.apply(JSON, arguments); };
  JSON.stringify = function () { const t = js.apply(JSON, arguments); W.str++; W.strBytes += t ? t.length : 0; if (t && t.length >= 50000) who("text", t.length); return t; };
  const S = Storage.prototype, gi = S.getItem, si = S.setItem;
  S.getItem = function (k) { const v = gi.call(this, k); W.get++; W.getBytes += v ? v.length : 0; if (v && v.length >= 2000) who("read " + k, v.length); return v; };
  S.setItem = function (k, v) { W.set++; W.setBytes += String(v).length; return si.call(this, k, v); };
  const gb = Element.prototype.getBoundingClientRect; Element.prototype.getBoundingClientRect = function () { W.rect++; return gb.call(this); };
  const gc = window.getComputedStyle; window.getComputedStyle = function () { W.cs++; return gc.apply(window, arguments); };
};
const HELD = () => { let styles = 0, styleBytes = 0, roots = 0, els = document.getElementsByTagName("*").length; const walk = (r) => { r.querySelectorAll("style").forEach((s) => { styles++; styleBytes += s.textContent.length; }); r.querySelectorAll("*").forEach((e) => { if (e.shadowRoot) { roots++; els += e.shadowRoot.querySelectorAll("*").length; walk(e.shadowRoot); } }); }; walk(document);
  let ls = 0; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); ls += k.length + localStorage.getItem(k).length; } } catch (e) {}
  return { elements: els, shadowRoots: roots, styles, styleKB: Math.round(styleBytes / 1024), localStorageKB: Math.round(ls / 1024) }; };
(async () => {
  const browser = await chromium.launch(); const o = await open(browser, prof); const { pg, cdp } = o; await pg.addInitScript(WATCH); const R = { profile: prof, moments: [] };
  const snap = () => pg.evaluate(() => { const W = window.__mo; return JSON.parse(JSON.stringify({ parse: W.parse, parseBytes: W.parseBytes, byBlock: W.byBlock, get: W.get, getBytes: W.getBytes, set: W.set, setBytes: W.setBytes, rect: W.rect, cs: W.cs, str: W.str, strBytes: W.strBytes, who: W.who })); });
  const lines = fs.readFileSync(require("../testpage.js").file(), "utf8").split("\n"), starts = [];
  lines.forEach((l, i) => { const re = /<script([^>]*)>/g; let m; while ((m = re.exec(l))) { const id = /id="([^"]+)"/.exec(m[1]); starts.push([i, id ? id[1] : "line" + (i + 1)]); } });
  const idAt = (ln) => { let r = "?"; for (const [i, id] of starts) { if (i <= ln) r = id; else break; } return r; };
  const named = (k) => k.replace(/([^\s<:]+):(\d+)/g, (x, f, l) => { const j = /\/js\/([\w-]+)\.[0-9a-f]{10}\.js$/.exec(f); return f + "@" + (j ? j[1] : idAt(+l - 1)); });      // a script file of its own (plan step PF6) by its name
  const asked = (a, b) => { const o = {}; Object.keys(b.who || {}).forEach((k) => { const x = (a.who || {})[k] || [0, 0], n = b.who[k][0] - x[0]; if (n) { const kk = named(k); const e = o[kk] || (o[kk] = [0, 0]); e[0] += n; e[1] += b.who[k][1] - x[1]; } }); return Object.entries(o).sort((x, y) => y[1][1] - x[1][1]).slice(0, 8).map(([k, v]) => v[0] + "x " + Math.round(v[1] / 1024) + "KB " + k); };
  const diff = (a, b) => { const by = {}; Object.keys(b.byBlock).forEach((k) => { const x = a.byBlock[k] || [0, 0], n = b.byBlock[k][0] - x[0]; if (n) by[k] = n + "x " + Math.round((b.byBlock[k][1] - x[1]) / 1024) + "KB"; });
    return { parsedKB: Math.round((b.parseBytes - a.parseBytes) / 1024), parsed: by, textMadeKB: Math.round((b.strBytes - a.strBytes) / 1024), storageReadKB: Math.round((b.getBytes - a.getBytes) / 1024), storageReads: b.get - a.get, storageWrittenKB: Math.round((b.setBytes - a.setBytes) / 1024), sizesRead: b.rect - a.rect, stylesRead: b.cs - a.cs, asked: asked(a, b) }; };
  const zero = { parse: 0, parseBytes: 0, byBlock: {}, get: 0, getBytes: 0, set: 0, setBytes: 0, rect: 0, cs: 0, str: 0, strBytes: 0, who: {} };
  async function moment(name, t0, ready, before) {
    const s = await SETTLE(pg, t0, ready, 1200, 60000), after = await snap(), held = await pg.evaluate(HELD), h = await heap(cdp);
    const row = Object.assign({ moment: name, usable: s.usable, longest: s.longest, blocking: s.blocking, longTasks: s.longTasks }, diff(before, after), held, { heapMB: h.heapMB, listeners: h.listeners });
    R.moments.push(row); console.error(JSON.stringify(row)); return after;
  }
  await pg.goto(URL0 + "#home", { waitUntil: "commit" });
  let at = await moment("start: the home", 0, homeReady, zero);
  const keys = await pg.evaluate(() => { const sx = JSON.parse(document.getElementById("sx-data").textContent); const out = []; (sx.sections || []).forEach((s) => { out.push(s.page || s.id); (s.tiles || []).forEach((t) => { if (t && t.page) out.push(t.page); }); }); return out.filter((k, i) => k && out.indexOf(k) === i); });
  const ready = (k) => new Function("const h = (PORTAL.shell.hosts || {})[location.hash.slice(1)] || [...document.querySelectorAll('.host')].find((x) => !x.hidden); return location.hash === '#" + k + "' && !!(h && h.shadowRoot && h.shadowRoot.childElementCount > 1 && h.getBoundingClientRect().height > 50);");
  for (const k of keys.slice(0, +process.argv[3] || keys.length)) {
    let t = await pg.evaluate((k) => { const t = performance.now(); location.hash = "#" + k; return t; }, k);
    at = await moment("first: " + k, t, ready(k), at);
    t = await pg.evaluate(() => { const t = performance.now(); location.hash = "#home"; return t; });
    at = await moment("home after " + k, t, homeReady, at);
    t = await pg.evaluate((k) => { const t = performance.now(); location.hash = "#" + k; return t; }, k);
    at = await moment("again: " + k, t, ready(k), at);
  }
  R.errors = o.errors.slice(0, 8);
  console.log(JSON.stringify(R));
  await browser.close();
})();
