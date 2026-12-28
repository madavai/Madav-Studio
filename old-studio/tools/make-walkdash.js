// The walk's own small dashboard and presentation (step CL4), made as a person makes them: a made-up file brought in as a data source, a
// dashboard made from it on the app's own page, a presentation of three slides beside it, and the browser's work read as the workspace
// document (`PORTAL.workspace.read`), the form the example is given in.
//
//   node tools/make-walkdash.js        -> tests/walk_dashboard.json (tools/walkdash.js reads it; written again only when what it holds changes)
//
// The file: a month (2026-01 to 2026-10), five groupings and three measures, 360 rows, every figure and name made up by fixed rules, so the
// same script gives the same rows. Its ids and times are fixed, so a block may name them.
const fs = require("fs"), path = require("path"), os = require("os");
const L = require("./perf/lib.js"), ROOT = path.join(__dirname, ".."), OUT = path.join(ROOT, "tests", "walk_dashboard.json");
const page = path.join(ROOT, "site", "index.html"), raw = require("./whole.js").whole(page), WHEN = "2026-11-02T08:00:00.000Z";

const SHOPS = ["Harbour shop", "Station shop", "Market shop", "Old town shop", "Airport shop", "Garden shop", "River shop", "Hill shop", "Bridge shop", "Park shop", "Corner shop", "Island shop"];
const LANDS = ["Germany", "Spain", "India", "Mexico", "Canada", "Poland", "Brazil"], WAYS = ["In the shop", "Online"];
const THINGS = ["Lamp", "Chair", "Table", "Shelf", "Rug", "Clock", "Mirror", "Vase", "Kettle", "Basket", "Blanket", "Pillow", "Stool", "Desk", "Frame", "Bowl", "Plate", "Candle", "Curtain", "Bench"];
const FIRST = ["Ada", "Ben", "Cleo", "Dan", "Eva", "Finn"], LAST = ["Ash", "Birch", "Cedar", "Dale", "Elm", "Fern"];
const SEASON = [1, 0.9, 1.15, 1.05, 1.3, 1.2, 0.8, 0.75, 1.1, 1.4], rows = [];      // no two months alike
for (let m = 0; m < 10; m++) for (let s = 0; s < 12; s++) for (let i = 0; i < 3; i++) {
  const n = m * 36 + s * 3 + i, hours = Math.round((40 + ((n * 37) % 97) + (12 - s) * 9) * SEASON[m]), rate = 24 + ((s * 5 + i * 7 + m) % 23);
  rows.push(["2026-" + String(m + 1).padStart(2, "0") + "-15", SHOPS[s], LANDS[(s * 3 + i) % 7], WAYS[(s + i + m) % 3 ? 0 : 1], THINGS[(n * 7 + s) % 20], FIRST[(s + i) % 6] + " " + LAST[(s * 2 + i + m) % 6], (hours * rate + 0.5 * (n % 2)).toFixed(2), hours, 3 + ((n * 11) % 17)]);
}
const CSV = "Month,Shop,Country,Way,Product,Seller,Sales (EUR),Hours,Units\n" + rows.map((r) => r.join(",")).join("\n") + "\n";
// the presentation: "any page" for a block that needs no more, a chart of the dashboard, and shapes
const SLIDES = [
  ["walksl01", "A plain slide", [{ id: "o0walk01", k: "text", x: 0.6, y: 1.6, w: 7, h: 1.6, paras: [{ t: "Words on a slide." }, { t: "A second line." }] }]],
  ["walksl02", "A slide with a chart", [{ id: "o0walk02", k: "chart", from: "page-walkdash", kpi: { id: "o0walk02", type: "kpi", form: "columns", m: "m0", dims: ["d0"], size: "w6", title: "Sales by shop" }, x: 0.6, y: 1.5, w: 7.5, h: 4.4 }]],
  ["walksl03", "A slide with shapes", [{ id: "o0walk03", k: "shape", p: "rect", x: 0.8, y: 1.8, w: 3, h: 2, f: { fill: "brand" } }, { id: "o0walk04", k: "shape", p: "ellipse", x: 5, y: 1.8, w: 3, h: 2, f: { fill: "brand" } }]],
];

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "portal-walkdash-")), csv = path.join(dir, "walk-sales.csv"); fs.writeFileSync(csv, CSV);
  const browser = await L.chromium.launch(), p = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage(), errors = []; p.on("pageerror", (e) => errors.push(e.message));
  await p.route("https://portal.test/**", (r) => /\/index\.html$/.test(new URL(r.request().url()).pathname) ? r.fulfill({ contentType: "text/html", body: raw }) : r.fulfill({ status: 404, body: "" }));
  await p.goto("https://portal.test/index.html#home"); await p.waitForFunction(() => window.PORTAL && PORTAL.shell && PORTAL.shell.pages && PORTAL.shell.pages.bringSource && PORTAL.shell.hosts.home);
  await p.evaluate(() => PORTAL.shell.pages.bringSource()); await p.waitForSelector("#br-choose");
  const [fc] = await Promise.all([p.waitForEvent("filechooser"), p.click("#br-choose")]); await fc.setFiles(csv);
  if (!(await L.dashOf(p))) throw new Error("the source could not be kept");
  await p.click("#br-next"); await p.waitForSelector(".br-card #page-make:not([disabled])"); await p.waitForTimeout(600); await p.click("#page-make");
  await p.waitForFunction(() => /^#page-/.test(location.hash) && !!PORTAL.shell.hosts.sheet.shadowRoot.querySelector("[data-wg]")); await p.waitForTimeout(1500);
  await p.evaluate(() => PORTAL.shell.hosts.sheet.shadowRoot.getElementById("sheet-built-ok").click());      // "Got it": what was built is said once
  const doc = await p.evaluate(async ([slides, when]) => {
    localStorage.setItem("portal.slides", JSON.stringify(slides.map((s) => ({ id: s[0], title: s[1], lead: "", when }))));
    localStorage.setItem("portal.canvas", JSON.stringify({ v: 1, slides: Object.fromEntries(slides.map((s) => [s[0], { objs: s[2] }])) }));
    localStorage.setItem("portal.decks", JSON.stringify([{ id: "walkdeck", title: "Walk slides", slides: slides.map((s) => s[0]), when }]));
    return PORTAL.workspace.read(); }, [SLIDES, WHEN]);
  await browser.close(); fs.rmSync(dir, { recursive: true });
  if (errors.length) throw new Error(errors.join(" | "));
  // only what is the dashboard's and the presentation's: never the browser's own settings, activity or suggestions
  const keep = ["kind", "v", "id", "made", "app", "pages", "datasets", "arrangements", "slides", "canvas", "decks", "more"], out = {}; keep.forEach((k) => { if (doc[k] != null) out[k] = doc[k]; });
  out.id = "walkdash"; out.made = WHEN; delete out.sections; for (const s of ["datasets", "arrangements"]) for (const k of Object.keys(out[s] || {})) if (!/^page[:-]/.test(k)) delete out[s][k];
  out.more = { "portal.built": out.more["portal.built"] };
  let text = JSON.stringify(out); const dash = doc.pages.filter((x) => x.of)[0], src = doc.pages.filter((x) => !x.of)[0];
  text = text.split(dash.id).join("walkdash").split(src.id).join("walkfile").replace(/"\d{4}-\d\d-\d\dT[\d:.]+Z"/g, JSON.stringify(WHEN));
  const last = JSON.parse(text), sets = last.datasets; last.datasets = {}; Object.keys(sets).sort().forEach((k) => { last.datasets[k] = sets[k]; }); text = JSON.stringify(last);      // in a fixed order: the app's own ids are drawn by chance
  fs.writeFileSync(OUT, text + "\n"); console.log("Wrote " + path.relative(ROOT, OUT) + " (" + Math.round(text.length / 1024) + " KB): " + rows.length + " rows");
})().catch((e) => { console.error(e); process.exit(1); });
