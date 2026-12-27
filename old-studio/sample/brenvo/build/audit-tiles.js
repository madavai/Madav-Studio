// The number check, read only: the showcase's backup put back in the app (Settings > Restore), then every tile of every saved view of
// every dashboard asked of its page's engine what it counts (`figs`: its measure in all, by month and by its first grouping, under the
// tile's own filters, never the page's). Nothing is written to the app.
//   SHOWCASE_STATE=<folder> APP_HTML=<main build> node sample/brenvo/build/audit-tiles.js -> <folder>/tiles.json
const path = require("path");
const fs = require("fs");
const L = require("./lib.js");
const STATE = process.env.SHOWCASE_STATE || path.join(require("os").tmpdir(), "brenvo-state");

(async () => {
  const B = JSON.parse(fs.readFileSync(path.join(L.SHOW, "workspace-backup.json"), "utf8"));
  const { browser, page, errors } = await L.open({ width: 1500, height: 950 });
  await L.restore(page, path.join(L.SHOW, "workspace-backup.json"));
  const out = [];
  const live = await page.evaluate(() => PORTAL.shell.pages.list().map((p) => "page-" + p.id));
  for (const key of Object.keys(B.arrangements)) {
    const A = B.arrangements[key];
    if (live.indexOf(key) < 0) { out.push({ page: A.page, key, gone: true }); continue; }
    await L.go(page, key); await L.engine(page, key);
    for (const v of A.views) {
      const r = await page.evaluate(({ key, items }) => {
        const e = PORTAL.kpiLive.eng[key], a = e.about({}, true);
        return items.map((it) => {
          if (it.type !== "kpi") return { id: it.id, type: it.type, text: it.text || it.title || "" };
          let f = null; try { f = e.figs({ kpi: it }); } catch (x) { f = { err: String(x) }; }
          return { id: it.id, f };
        }).concat([{ about: { m: a.measures, d: a.dims } }]);
      }, { key, items: v.items });
      out.push({ page: A.page, key, view: v.name, star: v.id === A.star, items: v.items, figs: r });
    }
  }
  fs.writeFileSync(path.join(STATE, "tiles.json"), JSON.stringify(out));
  console.log("pages:", out.length, "| errors:", errors.length ? errors.slice(0, 5) : "none");
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
