// The walk's own small dashboard (step CL4): one dashboard made from a made-up file and one presentation of three slides, given to a
// browser of the walk before its page opens, so a block that needs "a dashboard" or "a slide" opens these and no built-in page. The
// document is `tests/walk_dashboard.json` (tools/make-walkdash.js writes it), a workspace document as the example is, read by the app's
// own rule (`PORTAL.workspace.apart`).
//
//   const c = await browser.newContext({ viewport, dash: true });      -> the browser holds them from its first page on
//   newContext({ dash: 2 })                                            -> a second dashboard too, "Walk hours" (`WD.more`)
//   await WD.open(p)                                                   -> the dashboard, its tiles drawn; WD.open(p, WD.slide) a slide
//
// `WD` holds the names, the same in a block and in the page (`window.WD`): `key` "page-walkdash" where a block said the page's name; `sales`,
// `hours`, `units` the measures; `shop` (12), `land` (7, countries), `way` (2), `thing` (20, products), `who` (36, sellers) the groupings, and "month";
// `total`, `trend`, `bars`, `bars2`, `lands`, `ways`, `stack` and `table` its own tiles (the first figure, by month, by shop, by product, by country, by way, by month and country, a table); `months` the months it holds, the first to the last.
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const WD = { key: "page-walkdash", id: "walkdash", src: "walkfile", title: "Walk sales", more: "page-walkmore", sales: "m0", hours: "m1", units: "m2", shop: "d0", land: "d1", way: "d2", thing: "d3", who: "d4",
  total: "page-walkdash-lead-m0", trend: "page-walkdash-month", bars: "page-walkdash-by-d0", bars2: "page-walkdash-by-d3", table: "page-walkdash-rows-d0-d1", lands: "page-walkdash-by-d1", ways: "page-walkdash-by-d2", stack: "page-walkdash-stack-d1",
  deck: "deck-walkdeck", slide: "slide-walksl01", chart: "slide-walksl02", shapes: "slide-walksl03" };
WD.all = ["lead-m0", "lead-m1", "lead-m2", "month", "by-d0", "by-d1", "by-d2", "by-d3", "stack-d1", "rows-d0-d1"].map((k) => WD.key + "-" + k);      // its ten tiles as its file made them (step CL5d): `seen` of an arrangement that shows none of them

// what the app keeps of the document: { local: { name: text }, kept: { name: record } }
const DOC = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "walk_dashboard.json"), "utf8")), DATA = DOC.datasets["page:" + WD.src].data;
WD.months = [...new Set(DATA.rows.map((r) => r[DATA.cols.indexOf("month")]))].sort();
// the members of a grouping, the one with the largest sales first
WD.top = (dim) => { const c = DATA.cols.indexOf(dim), m = DATA.cols.indexOf(WD.sales), s = {}; DATA.rows.forEach((r) => { s[r[c]] = (s[r[c]] || 0) + r[m]; }); return Object.keys(s).sort((x, y) => s[y] - s[x]).map((k) => DATA.dims[dim][k]); };
let apart = null;
function parts() {
  if (apart) return apart;
  const none = { getItem: () => null, setItem() {}, removeItem() {}, key: () => null, length: 0 }, g = { localStorage: none, Storage: function () {}, location: { hash: "" }, setTimeout, clearTimeout, document: { documentElement: { hasAttribute: () => false }, getElementById: () => null }, PORTAL: { company: {} } };
  g.Storage.prototype = none; vm.createContext(g); ["keeping-app-alone.js", "workspace.js"].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), g));
  const a = g.PORTAL.workspace.apart(DOC);
  return apart = JSON.parse(JSON.stringify({ local: a.local, kept: a.kept }));
}
// written once per browser and address, before the app reads what is kept (the app's own reading waits for this writing); the records also
// where a browser was handed another one's names alone (`storageState` carries no records) and the list still holds the dashboard
const SEED = (a) => { window.WD = a.WD; try {
  if (!localStorage.getItem("zz.walkdash")) { localStorage.setItem("zz.walkdash", "1");
    Object.keys(a.local).forEach((k) => { const was = localStorage.getItem(k); localStorage.setItem(k, was && k === "portal.pages" ? JSON.stringify(JSON.parse(was).concat(JSON.parse(a.local[k]))) : a.local[k]); }); }
  const here = (localStorage.getItem("portal.pages") || "").indexOf(a.WD.id) >= 0; if (!here) return;
  const q = indexedDB.open("portal.data", 1); q.onupgradeneeded = () => { q.result.createObjectStore("uploads"); };
  q.onsuccess = () => { const d = q.result, t = d.transaction("uploads", "readwrite"), st = t.objectStore("uploads"), end = "|" + (window.claude && window.claude.use ? "artifact" : location.pathname);
    Object.keys(a.kept).forEach((k) => { const g = st.get(k + end); g.onsuccess = () => { if (!g.result) st.put(a.kept[k], k + end); }; }); t.oncomplete = t.onerror = t.onabort = () => d.close(); };
} catch (e) {} };
// `two`: a second dashboard of the same file beside it, "Walk hours" (`WD.more`), for a block that goes from one to another
WD.give = (c, two) => {
  const a = Object.assign({ WD: JSON.parse(JSON.stringify(WD)) }, JSON.parse(JSON.stringify(parts())));
  if (two) { const l = JSON.parse(a.local["portal.pages"]), of = l.filter((x) => x.id === WD.id)[0], id = WD.more.slice(5);
    a.local["portal.pages"] = JSON.stringify(l.concat([Object.assign({}, of, { id, title: "Walk hours" })])); const k = a.kept["page:" + WD.id]; a.kept["page:" + id] = Object.assign({}, k, { data: Object.assign({}, k.data, { title: "Walk hours" }) }); a.local["portal.built"] = JSON.stringify({ [WD.id]: 1, [id]: 1 }); }
  return c.addInitScript(SEED, a); };
// a place of the walk's own opened and drawn: the dashboard's tiles, or a slide's things; the page is one a block has routed
WD.open = async (p, key, url) => {
  key = key || WD.key; const at = (url || (/^https?:/.test(p.url()) ? p.url().split("#")[0] : "https://portal.test/index.html")) + "#" + key;
  if (p.url().split("#")[0] === at.split("#")[0]) await p.evaluate((k) => { location.hash = "#" + k; }, key); else await p.goto(at);
  await p.waitForFunction((k) => { const S = window.PORTAL && PORTAL.shell, h = S && S.shown && S.shown.host, r = h && h.shadowRoot; return location.hash === "#" + k && !!r && (/^page-/.test(k) ? h === S.hosts.sheet && r.querySelectorAll("[data-wg]").length > 0 : !!r.querySelector("[data-cv]")); }, key, { timeout: 30000 });
  await p.waitForTimeout(600);
};
// the page a new chart or living block reads where the block names none: the first the app offers (a built-in page as long as the test page has one)
WD.first = (p) => p.evaluate(() => PORTAL.farPages()[0][0]);
module.exports = WD;
