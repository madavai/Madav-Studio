// The browser check of an empty start (piece 6 of the universal tool).
//
//   node tools/check-start.js <the empty build>
//   npm run check:start        builds the main company's own settings with no data (`build --company <the main settings> --empty`)
//                              and walks it
//
// Until step CL8 it also walked a company that lists its pages, the Organization pages in their empty form and a chargeback file
// loaded from nothing: those pages left the code (observation 461), so that half went with them. What it holds of things that stay:
// the home of a company with nothing yet, an old page's address leading home, the assistant from nothing, and the presentation file
// of a presentation made there. It names no company: what to expect is read from the page it walks.
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
let [emptyFile] = process.argv.slice(2);
if (!emptyFile) {                       // npm run check:start: the main company's settings, with no data
  const { execFileSync } = require("child_process"), root = path.join(__dirname, ".."), run = (a) => execFileSync("python3", ["-m", "engine"].concat(a), { cwd: root, stdio: "inherit" });
  const cfg = JSON.parse(fs.readFileSync(path.join(root, "portal.config.json"), "utf8"));
  fs.mkdirSync(path.join(root, ".start"), { recursive: true }); fs.writeFileSync(path.join(root, ".start", "start.config.json"), JSON.stringify(cfg, null, 2));
  run(["build", "--company", ".start/start.config.json", "--empty", "--out", ".start"]);
  emptyFile = path.join(root, ".start", "index.html");
}
const failures = [];
const check = (ok, name, detail) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (detail !== undefined ? "  (" + String(detail).slice(0, 600) + ")" : "")); if (!ok) failures.push(name); };
const blockOf = (raw, id) => { const m = new RegExp('<script[^>]*id="' + id + '"[^>]*>([\\s\\S]*?)</script>').exec(raw); try { return JSON.parse(m[1] || "{}"); } catch (e) { return {}; } };
const companyOf = (raw) => { const m = /company:\s*(\{.*?\}),\s*views:/.exec(raw); return m ? JSON.parse(m[1]) : {}; };

(async () => {
  const browser = await chromium.launch(), errors = [];
  const open = async (raw, opt) => {
    const c = await browser.newContext({ viewport: (opt && opt.viewport) || { width: 1440, height: 900 }, acceptDownloads: true });
    await c.addInitScript((o) => { try { if (o.theme) localStorage.setItem("portal-theme", o.theme); } catch (e) {} }, opt || {});
    const p = await c.newPage(); p.on("pageerror", (e) => errors.push(e.message));
    await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw }));
    p.go = async (h) => { await p.goto("https://portal.test/index.html#" + h); await p.waitForTimeout(900); };
    return p;
  };
  const shown = (p) => p.evaluate(() => Object.values(PORTAL.shell.hosts).filter((x) => x.getClientRects().length).map((x) => x.getAttribute("data-view")).join("+"));

  // ---- an empty start: the home of a company with nothing yet
  {
    const raw = fs.readFileSync(emptyFile, "utf8"), fp = blockOf(raw, "fp-data"), co = companyOf(raw);
    check(fp.source && fp.source.kind === "none" && !fp.chargeback && !fp.org && !Object.keys(blockOf(raw, "sx-data")).length && !/id="(cb|lt|vi|ov)-data"/.test(raw),
      "empty start: the build writes no figure, no section and no page of its own into the page (step CL8)", JSON.stringify(fp.source));
    const p = await open(raw, {});
    await p.go("home"); await p.waitForTimeout(1200);
    const front = await p.evaluate(() => { const r = PORTAL.shell.hosts.home.shadowRoot, d = r.getElementById("fr-docs"); return { cells: r.querySelectorAll(".doc-cell").length, doors: r.querySelectorAll(".door, .kp-i, .ld-set").length, said: d ? d.innerText.replace(/\n+/g, " | ") : "", name: (r.querySelector(".titles") || {}).innerText || "", make: !!r.getElementById("docs-new"), routes: Object.keys(PORTAL.shell.routes).filter((k) => !/^(home|data-)/.test(k)), wide: document.documentElement.scrollWidth > innerWidth + 1 }; });
    check(front.cells === 0 && front.doors === 0 && /Nothing here yet\. Press New to start/.test(front.said) && !/sections\.json|undefined|NaN|python|engine /.test(front.said) && front.name.indexOf(co.product || co.productShort || "") >= 0 && front.make && !front.routes.length && !front.wide,
      "empty start: the home shows the product's name, no section, no page and not one figure, says calmly that there is no document yet and offers New", JSON.stringify(front));
    await p.evaluate(() => PORTAL.shell.hosts.home.shadowRoot.getElementById("docs-new").click()); await p.waitForTimeout(400);
    const news = await p.evaluate(() => [...PORTAL.shell.hosts.home.shadowRoot.querySelectorAll(".docs-newmenu [id]")].map((b) => b.id));
    await p.keyboard.press("Escape");
    check(news.indexOf("docs-new-deck") >= 0 && news.some((k) => /src/.test(k)), "empty start: New offers a presentation and a data source to begin with", news.join(","));
    // an address of a page that left the code leads to the home, calmly (a link kept from before step CL8)
    const lands = [];
    for (const id of ["vision", "leadership", "organization", "chargeback", "projects", "people", "operational-kpis", "doc-chargeback"]) { await p.go(id); lands.push(await shown(p) + ":" + await p.evaluate((k) => !!PORTAL.shell.routes[k], id)); }
    check(lands.every((v) => v === "home:false"), "empty start: the address of a built-in page, which left the code, leads to the home and names no page", lands.join(","));
    await p.context().close();
    // in the dark, and on a phone
    const s = await open(raw, { theme: "dark" }); await s.go("home"); await s.waitForTimeout(800);
    check(await s.evaluate(() => document.documentElement.dataset.theme) === "dark" && await shown(s) === "home", "empty start: the home opens in the dark theme too");
    await s.context().close();
    const ph = await open(raw, { viewport: { width: 390, height: 800 } }); await ph.go("home"); await ph.waitForTimeout(800);
    check(!(await ph.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), "empty start: on a phone the home does not scroll sideways");
    await ph.context().close();
  }

  // ---- the assistant on an empty start (piece 9): its panel opens and says no assistant answers yet, a presentation described
  //      is drawn from nothing, and a tile asked where no dashboard is open is refused in words
  {
    const raw = fs.readFileSync(emptyFile, "utf8"), p = await open(raw, {});
    await p.go("home"); await p.waitForTimeout(1000);
    await p.evaluate(() => document.getElementById("portal-assist").click()); await p.waitForTimeout(1500);
    const pane = await p.evaluate(() => ({ shown: getComputedStyle(document.getElementById("assist")).display !== "none", sugs: document.querySelectorAll("#as-sugs .as-sug").length, none: document.getElementById("assist").hasAttribute("data-none"), hello: (document.querySelector("#assist .as-hello") || {}).textContent || "", big: !!document.querySelector("#assist .as-hello .as-big img, #assist .as-hello .as-orb") }));
    const read = await p.evaluate(() => PORTAL.assist.read());
    p.evaluate(() => PORTAL.assist.draw({ make: "deck", title: "A first deck", slides: [{ title: "Who we are", parts: [{ kind: "list", text: "One\nTwo" }] }, { title: "Next", parts: [{ kind: "steps", text: "Agree\nStart" }] }] })).catch(() => {});
    await p.waitForTimeout(900);
    await p.evaluate(() => [...document.querySelectorAll("#assist .as-card")].pop().querySelector(".as-draw").click()); await p.waitForTimeout(1800);
    const deck = await p.evaluate(() => ({ hash: location.hash, n: PORTAL.shell.decks.list().filter((d) => d.title === "A first deck").length }));
    await p.go("home"); await p.waitForTimeout(600);
    const tile = await p.evaluate(() => PORTAL.assist.draw({ make: "tile", tile: { form: "columns", m: "Amount", by: ["Country"] } }));      // with no dashboard open there is nothing to add a tile to
    check(pane.shown && pane.sugs === 3 && pane.none && pane.hello.trim() === "" && pane.big && read.kind === "home" && Array.isArray(read.documents) && /^#slide-/.test(deck.hash) && deck.n === 1 && tile.made === false && !!tile.why,
      "empty start: the assistant's panel opens with no assistant answering and, since AS1, no line about it (only the big mark), a presentation described is drawn from nothing, and a tile asked where no dashboard is open is refused in words", JSON.stringify({ pane, kind: read.kind, deck, tile }));
    // the presentation made from nothing downloads as a presentation file: the portal's own package (templates/deckfile.js), whole as a
    // presentation program wants it (tools/check-deckfile.mjs), and LibreOffice opens it, one page a slide
    const first = await p.evaluate(() => { const d = PORTAL.shell.decks.list().filter((x) => x.title === "A first deck")[0]; return d ? "deck-" + d.id : ""; });
    await p.go(first); await p.waitForTimeout(1200); await p.click("#portal-save"); await p.waitForTimeout(500);
    const offered = await p.evaluate(() => !!document.getElementById("dl-as-deck"));
    let saved = null, said = "";
    try {
      const [d] = await Promise.all([p.waitForEvent("download", { timeout: 180000 }), (async () => { await p.click("#dl-as-deck"); await p.click("#dl-go"); })()]);      // the one Download window (step AF-E1)
      saved = path.join(require("os").tmpdir(), "portal-start-" + Date.now() + ".pptx"); await d.saveAs(saved);
    } catch (e) { said = e.message; }
    if (saved) {
      const { spawnSync } = require("child_process"), r = spawnSync("node", [path.join(__dirname, "check-deckfile.mjs"), saved, "--render"], { encoding: "utf8", timeout: 600000 });
      const verdict = (r.stdout + r.stderr).trim().replace(/\s+/g, " "); if (process.env.KEEP_DECK) fs.copyFileSync(saved, process.env.KEEP_DECK); fs.unlinkSync(saved);
      check(r.status === 0, "empty start: the presentation's file is the portal's own package, whole as a presentation program wants it, and LibreOffice opens it, one page a slide", verdict);
    } else check(false, "empty start: the presentation's file is downloaded", "not downloaded: " + said);
    check(offered, "empty start: the Download window offers a presentation program");
    await p.context().close();
  }

  check(!errors.length, "no script errors", errors.slice(0, 5).join(" | "));
  await browser.close();
  console.log(failures.length ? failures.length + " check(s) failed" : "All checks passed");
  process.exit(failures.length ? 1 : 0);
})();
