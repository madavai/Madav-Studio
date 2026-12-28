# The data build's coordinator: its scripts and tries (written down 23 December 2026)

Put them into your own scratchpad and replace the folder `S` in each. They change nothing in the repository but `docs.sh`, which delivers the coordinator's documents. `main`, `rev` and `rev3` are worktrees of the repository beside them (`git worktree add --detach <S>/rev origin/main`).

- `quick.sh <worktree> <commit> <checks...>`: a fresh build of a head and its quick checks, side by side. Fetch first, one fetch at a time.
- `blocks.sh <worktree> "<start of a block's header>"...`: walk blocks side by side; at most four at once here.
- `units.sh <worktree>`: the whole unit suite in four parts (about 10 minutes); run it on `main` after two or three merges.
- `docs.sh "<title>"`: guards, commit, push, pull request of the documents; then merge with the exact commit it prints.
- The tries on the link's page (`<worktree>/.artifacts/dtc-portal.html`): each opens a data source from a file with a real mouse and ends with `errors []`: `try3` find and replace over formulas, `try5` a column's card and Cancel, `try9` a look kept after Save and coming back, `try12` the quick bar and its tile, `try14` the panel's guide (Find a setting), `bt2` a table on a slide with a formula. Run the six before the link is updated.

## quick.sh
```bash
# quick.sh <worktree> <ref> <checks...>: fresh build of the head, then the checks side by side
S=/tmp/claude-0/s/719576714540/scratchpad; cd $S/$1; git checkout -q -f --detach $2; shift 2
echo "$(git log --oneline -1) has-main=$(git merge-base --is-ancestor origin/main HEAD && echo yes || echo no)"
python3 -m engine build >/dev/null 2>&1; echo "dirty: $(git status --short | grep -v node_modules | wc -l)"
python3 -m engine build --test >/dev/null 2>&1
for c in "$@"; do ( case $c in tests.*) r=$(python3 -m unittest $c 2>&1 | tail -1);; tokens) r=$(python3 tools/tokens.py --check 2>&1 | tail -1);; *) r=$(node tools/$c.mjs 2>&1 | tail -1);; esac; echo "$c: $r" | cut -c1-160 ) & done; wait
```

## blocks.sh
```bash
# blocks.sh <worktree> <first comment>...: each walk block from its header to the next two-space header, side by side
S=/tmp/claude-0/s/719576714540/scratchpad; W=$1; cd $S/$1; shift; i=0
for h in "$@"; do i=$((i+1)); ( n=$(grep -nF "  // ---- $h" tools/check-served.js | grep -E '^[0-9]+:  // ---- ' | head -1 | cut -d: -f1); [ -z "$n" ] && echo "NOT FOUND $h" && exit
  a=$(sed -n "${n}p" tools/check-served.js | cut -c1-90); b=$(awk -v s=$n 'NR>s && /^  \/\/ ---- /{print substr($0,1,90); exit}' tools/check-served.js)
  SHOT_DIR=$S/shots timeout 560 node tools/check-block.js "$a" "$b" > $S/blk-$W-$i.log 2>&1; echo "$h: ok $(grep -c '^  ok' $S/blk-$W-$i.log), $(tail -1 $S/blk-$W-$i.log | cut -c1-80)"; grep FAIL $S/blk-$W-$i.log | cut -c1-300 ) & done; wait
```

## units.sh
```bash
# units.sh <worktree>: every unit test in four groups side by side (the two browser ones each apart), each group's log kept
S=/tmp/claude-0/s/719576714540/scratchpad; W=$1; cd $S/$1; ls tests/test_*.py | sed 's#/#.#;s#\.py##' > $S/mods-$W.txt
grep -v "test_budgets\|test_split" $S/mods-$W.txt | awk 'NR%2' > $S/m1-$W; grep -v "test_budgets\|test_split" $S/mods-$W.txt | awk 'NR%2==0' > $S/m2-$W; echo tests.test_split > $S/m3-$W; echo tests.test_budgets > $S/m4-$W
for k in 1 2 3 4; do python3 -m unittest $(cat $S/m$k-$W) > $S/unit-$W-$k.log 2>&1 & done; wait
for k in 1 2 3 4; do echo "group $k: $(grep '^Ran' $S/unit-$W-$k.log) $(tail -1 $S/unit-$W-$k.log)"; grep '^FAIL:\|^ERROR:' $S/unit-$W-$k.log; done; grep -o '"over":\[[^]]*\]' $S/unit-$W-4.log | head -2
```

## docs.sh
```bash
# docs.sh "<title>": guards, commit, push, pull request and merge of the documents branch
cd /home/user/DTCKit; T="$1"; L=https://claude.ai/code/session_01AxkzwaS5fEBkp1SgDSqFz3
git add docs; python3 -m unittest tests.test_rules tests.test_names tests.test_oldnames 2>&1 | tail -1 | grep -q "^OK" || { echo "GUARDS FAIL"; exit 1; }
git add docs && git commit -qm "$T

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: $L" && git push -q -f -u origin claude/data-coordinator-5 && n=$(gh api -X POST repos/dtckit/dtckit/pulls -f title="$T" -f head=claude/data-coordinator-5 -f base=main -f body="Documents only.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

$L" --jq '.number') && echo "$n $(git rev-parse HEAD)"
```

## try3.js
```js
// the sheet by hand: a file brought in, Edit, a click and typing, a range, a formula by clicks in the cell, a per cent, Undo
const { chromium } = require("playwright"), fs = require("fs");
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 1000 }, deviceScaleFactor: 2 }), errs = []; p.on("pageerror", (e) => errs.push(e.message)); await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body: fs.readFileSync(process.argv[2], "utf8") }));
  await p.goto("https://portal.test/index.html#home"); await p.waitForTimeout(2500); await p.evaluate(() => PORTAL.shell.pages.bringSource()); await p.waitForTimeout(500);
  const F = { name: "orders.csv", mimeType: "text/csv", buffer: Buffer.from("Region,Product,Units,Price\n" + Array.from({ length: 12 }, (_, i) => ["North", "South"][i % 2] + ",Lamp," + (i + 1) * 10 + "," + (i + 1.5)).join("\n")) }, inp = await p.$("#page-file");
  if (inp) await inp.setInputFiles(F); else { const [fc] = await Promise.all([p.waitForEvent("filechooser", { timeout: 8000 }), p.click('[data-way="up"], #bi-up, .bi-b')]); await fc.setFiles(F); }
  await p.waitForSelector("#page-make"); await p.click("#page-make"); await p.waitForTimeout(2500); await p.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-figures").click()); await p.waitForTimeout(1500);
  const at = (r, k) => p.evaluate(([r, k]) => { const q = PORTAL.shell.hosts.data.shadowRoot.querySelector('input[data-r="' + r + '"][data-c="' + k + '"]').getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }, [r, k]), val = (r, k) => p.evaluate(([r, k]) => PORTAL.shell.hosts.data.shadowRoot.querySelector('input[data-r="' + r + '"][data-c="' + k + '"]').value, [r, k]);
  const tot = () => p.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.querySelector(".gd-tot").textContent), click = async (r, k, o) => p.mouse.click(...(await at(r, k)), o), drag = async (a, z) => { await p.mouse.move(...(await at(...a))); await p.mouse.down(); await p.mouse.move(...(await at(...z)), { steps: 8 }); await p.mouse.up(); };
  const bar = () => p.evaluate(() => { const e = PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fb"); return e.hidden ? "shut" : [...e.querySelectorAll(".gf-n,.gf-said")].map((x) => x.textContent).join(" | "); });
  const cp = () => p.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fx-at").textContent), sr = (id) => p.evaluate((id) => PORTAL.shell.hosts.data.shadowRoot.getElementById(id).click(), id);
  await click(9, 3); await p.keyboard.type("=C2*2"); await p.keyboard.press("Enter"); await click(1, 0);
  await p.keyboard.press("Control+f"); await p.waitForTimeout(900); await p.keyboard.type("lamp"); await p.waitForTimeout(400); console.log("find:", await bar(), await cp());
  await p.keyboard.press("Enter"); await p.keyboard.press("Enter"); await p.waitForTimeout(100); console.log("two on:", await bar(), await cp()); await p.keyboard.press("Shift+Enter"); console.log("back:", await bar(), await cp());
  await p.keyboard.press("Control+h"); await p.waitForTimeout(100); await sr("ds-fb-by"); await p.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fb-by").focus()); await p.keyboard.type("Light"); await p.keyboard.press("Enter"); await p.waitForTimeout(200); console.log("one:", await bar(), await cp());
  await p.keyboard.press("Control+Enter"); await p.waitForTimeout(400); console.log("all:", await bar(), [await val(1, 1), await val(12, 1)]); await p.keyboard.press("Control+z"); await p.waitForTimeout(300); console.log("undo all:", await bar(), [await val(1, 1), await val(3, 1), await val(12, 1)]);
  await p.keyboard.press("Escape"); await p.waitForTimeout(100); console.log("escape:", await bar()); await p.keyboard.type("Typed"); await p.keyboard.press("Enter"); console.log("keys back on", await cp());
  await p.keyboard.press("Control+f"); await p.keyboard.type("20"); await p.waitForTimeout(300); console.log("20:", await bar()); await p.keyboard.press("Control+h"); await p.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fb-by").focus()); await p.keyboard.press("Control+a"); await p.keyboard.type("21"); await sr("ds-fb-all"); await p.waitForTimeout(400); console.log("formula kept:", await bar(), await val(9, 3), await val(2, 2));
  await p.screenshot({ path: "try3.png" }); console.log("errors", JSON.stringify(errs)); await b.close(); })();
```

## try5.js
```js
// view and Edit of one source, by hand: same picture, choosing, card, sort, filter, copy, typing said; phone; dark
const { chromium } = require("playwright"), fs = require("fs");
(async () => { const N = +(process.argv[3] || 400), b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, permissions: ["clipboard-read", "clipboard-write"] }), p = await c.newPage(), errs = []; p.on("pageerror", (e) => errs.push(e.message)); await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body: fs.readFileSync(process.argv[2], "utf8") }));
  await p.goto("https://portal.test/index.html#home"); await p.waitForTimeout(2500); await p.evaluate(() => PORTAL.shell.pages.bringSource()); await p.waitForTimeout(500);
  const F = { name: "orders.csv", mimeType: "text/csv", buffer: Buffer.from("Order,Region,Product,Date,Units,Price,Sales,Channel\n" + Array.from({ length: N }, (_, i) => ["SO-" + (10000 + i), ["North", "South", "East"][i % 3], ["Lamp", "Chair", "Desk, wide"][i % 3 ? i % 2 : 2].replace(",", ""), "2026-0" + (1 + i % 9) + "-15", (i * 7) % 90 + 10, (i % 13) + 1.5, ((i * 7) % 90 + 10) * ((i % 13) + 1.5), i % 2 ? "Web" : "Shop"].join(",")).join("\n")) };
  const inp = await p.$("#page-file"); if (inp) await inp.setInputFiles(F); else { const [fc] = await Promise.all([p.waitForEvent("filechooser", { timeout: 8000 }), p.click('[data-way="up"], #bi-up, .bi-b')]); await fc.setFiles(F); }
  await p.waitForSelector("#page-make", { timeout: 120000 }); const t0 = Date.now(); await p.click("#page-make"); await p.waitForFunction(() => { const r = PORTAL.shell.hosts.data && PORTAL.shell.hosts.data.shadowRoot; return r && r.querySelector("#ds-fig-grid tbody tr[data-at], .gd-t tbody tr"); }, null, { timeout: 120000 }); console.log("drawn after press ms", Date.now() - t0); await p.waitForTimeout(3500);
  const D = (f, a) => p.evaluate(([f, a]) => new Function("r", "a", "return (" + f + ")(r,a)")(PORTAL.shell.hosts.data.shadowRoot, a), [f.toString(), a]), at = (r, k) => D((r, a) => { const q = r.querySelector('input[data-r="' + a[0] + '"][data-c="' + a[1] + '"]').getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }, [r, k]);
  const click = async (r, k, o) => p.mouse.click(...(await at(r, k)), o), drag = async (a, z) => { await p.mouse.move(...(await at(...a))); await p.mouse.down(); await p.mouse.move(...(await at(...z)), { steps: 8 }); await p.mouse.up(); }, tot = () => D((r) => r.querySelector(".gd-tot").textContent), note = () => D((r) => r.querySelector("#ds-fig-grid .gd-note").textContent), pane = () => p.evaluate(() => { const e = document.getElementById("ds-card") || PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-card"); return e ? e.innerText.split("\n").slice(0, 4).join(" / ") : "none"; });
  const nums = () => D((r) => [...r.querySelectorAll("#ds-fig-grid tbody tr[data-at] th.gd-rn")].slice(0, 8).map((x) => x.textContent).join()), hb = (c, k) => D((r, a) => { const q = r.querySelector('input[data-r="0"][data-c="' + a[0] + '"]').closest("td").querySelector(a[1]).getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }, [c, k]);
  const btn = (id) => D((r, i) => { const q = r.getElementById(i).getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }, id), box = () => D((r) => { const q = r.querySelector("#ds-fig-grid .gd-esc").getBoundingClientRect(); return [q.x, q.y, q.width, q.height].map(Math.round).join(); });
  await p.screenshot({ path: "shots/te2d-view.png" }); console.log("view", await box(), await nums(), "pane", await pane());
  await p.mouse.click(...(await btn("ds-figures"))); await p.waitForTimeout(1500); await p.screenshot({ path: "shots/te2d-edit.png" }); console.log("edit", await box(), await nums(), "pane", await pane());
  await click(2, 4); await p.keyboard.type("999"); await p.keyboard.press("Enter"); await p.waitForTimeout(500); await p.mouse.click(...(await btn("ds-fig-save"))); await p.waitForTimeout(2500); console.log("saved", await box(), "cell", await D((r) => r.querySelector('input[data-r="2"][data-c="4"]').value));
  await drag([2, 4], [6, 6]); await p.waitForTimeout(300); console.log("chosen", await tot()); await p.keyboard.press("Control+c"); await p.waitForTimeout(200); console.log("copied", JSON.stringify((await p.evaluate(() => navigator.clipboard.readText())).slice(0, 60)));
  await p.keyboard.type("7"); await p.waitForTimeout(200); console.log("typing says:", await note(), "| cell", await D((r) => r.querySelector('input[data-r="2"][data-c="4"]').value));
  await p.mouse.click(...(await hb(6, ".gd-so"))); await p.waitForTimeout(500); console.log("sorted", await nums());
  await click(0, 6); await p.waitForTimeout(1200); console.log("heading pressed: pane", await pane()); await p.screenshot({ path: "shots/te2d-card.png" });
  await p.mouse.click(...(await btn("ds-figures")), { delay: 70 }); await p.waitForTimeout(1200); console.log("edit from a sorted view", await nums(), "pane", await pane()); await p.screenshot({ path: "shots/te2d-edit-card.png" }); await p.mouse.click(...(await btn("ds-fig-cancel"))); await p.waitForTimeout(800); console.log("cancelled", await nums(), await pane());
  await p.keyboard.press("Escape"); await p.evaluate(() => { document.documentElement.setAttribute("data-theme", "dark"); }); await p.setViewportSize({ width: 390, height: 800 }); await p.waitForTimeout(800); await p.screenshot({ path: "shots/te2d-phone.png" });
  console.log("errors", JSON.stringify(errs)); await b.close(); })().catch((e) => { console.log("STOP", e.message); process.exit(1); });
```

## try9.js
```js
const { chromium } = require("playwright"), fs = require("fs");
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1440, height: 900 } }), errs = []; p.on("pageerror", (e) => errs.push(e.message)); await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body: fs.readFileSync(process.argv[2], "utf8") }));
  await p.goto("https://portal.test/index.html#home"); await p.waitForTimeout(2500); await p.evaluate(() => PORTAL.shell.pages.bringSource()); await p.waitForTimeout(500);
  const F = { name: "orders.csv", mimeType: "text/csv", buffer: Buffer.from("Region,Units,Price\n" + Array.from({ length: 30 }, (_, i) => ["North", "South"][i % 2] + "," + (i + 10) + "," + (i % 7 + 1.5)).join("\n")) }, inp = await p.$("#page-file"); if (inp) await inp.setInputFiles(F); else { const [fc] = await Promise.all([p.waitForEvent("filechooser", { timeout: 8000 }), p.click('[data-way="up"], #bi-up, .bi-b')]); await fc.setFiles(F); }
  await p.waitForSelector("#page-make"); await p.click("#page-make"); await p.waitForTimeout(3500);
  const D = (f, a) => p.evaluate(([f, a]) => new Function("r", "a", "return (" + f + ")(r,a)")(PORTAL.shell.hosts.data.shadowRoot, a), [f.toString(), a]), xy = (q) => D((r, q) => { const e = r.querySelector(q).getBoundingClientRect(); return [e.x + e.width / 2, e.y + e.height / 2]; }, q), cellq = (r, c) => 'input[data-r="' + r + '"][data-c="' + c + '"]';
  const see = (r, c) => D((r0, a) => { const i = r0.querySelector('input[data-r="' + a[0] + '"][data-c="' + a[1] + '"]'), td = i.closest("td"), v = td.querySelector(".gd-v"), s = getComputedStyle(v || i); return { words: v ? v.textContent : i.value, weight: s.fontWeight, fill: getComputedStyle(td).backgroundColor, mode: r0.querySelector("#ds-edit") ? "edit" : "view" }; }, [r, c]);
  console.log("before", JSON.stringify(await see(2, 1)));
  await p.mouse.click(...(await xy("#ds-figures")), { delay: 60 }); await p.waitForTimeout(1500);
  await p.mouse.click(...(await xy(cellq(2, 1)))); await p.keyboard.type("4321.5"); await p.keyboard.press("Enter"); await p.mouse.click(...(await xy(cellq(2, 1)))); await p.waitForTimeout(900); console.log("bold pressed:", await p.evaluate(() => { const e = [...document.querySelectorAll("#ds-card button")].find((x) => /^bold/i.test((x.title || "") + (x.getAttribute("aria-label") || ""))); if (e) e.click(); return e ? e.id || e.title : null; })); await p.waitForTimeout(400);
  const fillBtn = await p.evaluate(() => { const e = [...document.querySelectorAll("#ds-card button, #ds-card [role=button]")].find((x) => /fill/i.test((x.title || "") + (x.getAttribute("aria-label") || "") + x.id)); return e ? e.id || e.title : null; }); console.log("fill control:", fillBtn);
  await p.mouse.click(...(await xy(cellq(3, 0)))); await p.keyboard.type("West"); await p.keyboard.press("Enter"); await p.waitForTimeout(300); console.log("in edit", JSON.stringify(await see(2, 1)), JSON.stringify(await see(3, 0)));
  await p.mouse.click(...(await xy("#ds-fig-save")), { delay: 60 }); await p.waitForTimeout(3000); console.log("after save", JSON.stringify(await see(2, 1)), JSON.stringify(await see(3, 0)), "| said:", await D((r) => (r.querySelector("#ds-said") || {}).textContent));
  await p.evaluate(() => { location.hash = "#home"; }); await p.waitForTimeout(1200); await p.goBack(); await p.waitForTimeout(3000); console.log("left and came back", JSON.stringify(await see(2, 1)), JSON.stringify(await see(3, 0)));
  console.log("errors", JSON.stringify(errs)); await b.close(); })().catch((e) => { console.log("STOP", e.message.slice(0, 300)); process.exit(1); });
```

## try12.js
```js
const { chromium } = require("playwright"), fs = require("fs");
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1440, height: 900 } }), errs = []; p.on("pageerror", (e) => errs.push(e.message)); await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body: fs.readFileSync(process.argv[2], "utf8") }));
  await p.goto("https://portal.test/index.html#home"); await p.waitForTimeout(2500); await p.evaluate(() => PORTAL.shell.pages.bringSource()); await p.waitForTimeout(500);
  const F = { name: "orders.csv", mimeType: "text/csv", buffer: Buffer.from("Region,Units,Price\n" + Array.from({ length: 30 }, (_, i) => ["North", "South"][i % 2] + "," + (i + 10) + "," + (i % 7 + 1.5)).join("\n")) }, inp = await p.$("#page-file"); if (inp) await inp.setInputFiles(F); else { const [fc] = await Promise.all([p.waitForEvent("filechooser", { timeout: 8000 }), p.click('[data-way="up"], #bi-up, .bi-b')]); await fc.setFiles(F); }
  await p.waitForSelector("#page-make"); await p.click("#page-make"); await p.waitForTimeout(3500);
  const D = (f, a) => p.evaluate(([f, a]) => new Function("r", "a", "return (" + f + ")(r,a)")(PORTAL.shell.hosts.data.shadowRoot, a), [f.toString(), a]), xy = (q) => D((r, q) => { const e = r.querySelector(q).getBoundingClientRect(); return [e.x + e.width / 2, e.y + e.height / 2]; }, q), cellq = (r, c) => 'input[data-r="' + r + '"][data-c="' + c + '"]';
  const see = (r, c) => D((r0, a) => { const i = r0.querySelector('input[data-r="' + a[0] + '"][data-c="' + a[1] + '"]'), td = i.closest("td"), v = td.querySelector(".gd-v"), s = getComputedStyle(v || i); return { words: v ? v.textContent : i.value, weight: s.fontWeight, fill: getComputedStyle(td).backgroundColor, mode: r0.querySelector("#ds-edit") ? "edit" : "view" }; }, [r, c]);
  console.log("before", JSON.stringify(await see(2, 1)));
  await p.mouse.click(...(await xy("#ds-figures")), { delay: 60 }); await p.waitForTimeout(1500);
  await p.mouse.click(...(await xy(cellq(3, 1)))); await p.waitForTimeout(1500);
  const box = (q) => p.evaluate((q) => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; }, q);
  console.log("bar", await box("#qb"), "holds:", await p.evaluate(() => [...document.querySelectorAll("#qb .qb-mid [data-of]")].map((x) => x.dataset.of).join(" "))); await p.screenshot({ path: "shots/pv5-hand.png" });
  await p.mouse.click(...(await p.evaluate(() => { const r = document.querySelector('#qb [data-q="f.b"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }))); await p.waitForTimeout(400); console.log("bold:", JSON.stringify(await see(3, 1)));
  const g = await box("#qb-grip"); await p.mouse.move(g[0] + 5, g[1] + 10); await p.mouse.down(); await p.mouse.move(g[0] + 60, g[1] + 200, { steps: 8 }); await p.mouse.move(g[0] + 120, g[1] + 380, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(300); console.log("dragged to", await box("#qb"));
  const x = await box("#qb-x"); await p.mouse.click(x[0] + 10, x[1] + 10); await p.waitForTimeout(400); console.log("tile", JSON.stringify(await D((r) => { const t = r.querySelector("#ds-quick"), q = (x) => { const e = r.querySelector(x).getBoundingClientRect(); return [Math.round(e.x), Math.round(e.y), Math.round(e.width), Math.round(e.height)]; }; return { on: t.classList.contains("on"), tile: q("#ds-quick"), undo: q("#ds-fig-undo"), save: q("#ds-fig-save"), edit: q("#ds-figures") }; }))); await p.mouse.move(700, 600); await p.waitForTimeout(400); await p.screenshot({ path: "shots/er1-small.png" }); await p.mouse.click(...(await xy("#ds-quick"))); await p.waitForTimeout(500); console.log("back", await box("#qb")); const ge = await box("#qb-gear"); await p.mouse.click(ge[0] + 10, ge[1] + 10); await p.waitForTimeout(600); await p.screenshot({ path: "shots/pv5-gear.png" });
  console.log("errors", JSON.stringify(errs)); await b.close(); })().catch((e) => { console.log("STOP", e.message.slice(0, 300)); process.exit(1); });
```

## try14.js
```js
// PV2 by hand: the card that fits, used lately, find a setting
const { chromium } = require("playwright"), fs = require("fs");
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }), errs = []; p.on("pageerror", (e) => errs.push(e.message)); await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body: fs.readFileSync(process.argv[2], "utf8") }));
  await p.goto("https://portal.test/index.html#home"); await p.waitForTimeout(2500); await p.evaluate(() => PORTAL.shell.pages.bringSource()); await p.waitForTimeout(500);
  const F = { name: "orders.csv", mimeType: "text/csv", buffer: Buffer.from("Region,Units,Price\n" + Array.from({ length: 30 }, (_, i) => ["North", "South"][i % 2] + "," + (i + 10) + "," + (i % 7 + 1.5)).join("\n")) }, inp = await p.$("#page-file"); if (inp) await inp.setInputFiles(F); else { const [fc] = await Promise.all([p.waitForEvent("filechooser", { timeout: 8000 }), p.click('[data-way="up"], #bi-up, .bi-b')]); await fc.setFiles(F); }
  await p.waitForSelector("#page-make"); await p.click("#page-make"); await p.waitForTimeout(3500);
  const D = (f, a) => p.evaluate(([f, a]) => new Function("r", "a", "return (" + f + ")(r,a)")(PORTAL.shell.hosts.data.shadowRoot, a), [f.toString(), a]), xy = (q) => D((r, q) => { const e = r.querySelector(q).getBoundingClientRect(); return [e.x + e.width / 2, e.y + e.height / 2]; }, q), cell = (r, c) => 'input[data-r="' + r + '"][data-c="' + c + '"]';
  const st = () => p.evaluate(() => ({ why: (document.querySelector(".tg-why") || {}).textContent, open: [...document.querySelectorAll(".pn-sec.open:not([hidden])")].map((x) => x.dataset.sec), late: [...document.querySelectorAll(".tg-chip:not([hidden])")].map((x) => x.textContent) }));
  await p.mouse.click(...(await xy("#ds-figures")), { delay: 60 }); await p.waitForTimeout(1500);
  await p.mouse.click(...(await xy(cell(3, 1)))); await p.waitForTimeout(900); console.log("figure", JSON.stringify(await st()));
  await p.mouse.click(...(await xy(cell(4, 0)))); await p.waitForTimeout(900); console.log("words", JSON.stringify(await st()));
  await p.click('#pn-x, [id$="-f.b"], [id$="-st-f.b"]').catch(() => {}); const bold = await p.evaluate(() => { const e = [...document.querySelectorAll(".pn-gt")].filter((x) => x.textContent === "Bold")[0].getBoundingClientRect(); return [e.x + 20, e.y + 20]; }); await p.mouse.click(...bold); await p.waitForTimeout(500); console.log("bold used", JSON.stringify(await st()));
  await p.mouse.click(...(await xy(cell(6, 0)))); await p.waitForTimeout(700); await p.screenshot({ path: "shots/pv2-late.png" });
  const chip = await p.$(".tg-chip"); await chip.click(); await p.waitForTimeout(400); console.log("chip put bold", await D((r) => getComputedStyle(r.querySelector('input[data-r="6"][data-c="0"]').closest("td").querySelector(".gd-v") || r.querySelector('input[data-r="6"][data-c="0"]')).fontWeight));
  await p.click(".tg-find"); await p.keyboard.type("border"); await p.waitForTimeout(400); console.log("found", await p.evaluate(() => document.querySelector(".tg-n").textContent)); await p.screenshot({ path: "shots/pv2-find.png" }); await p.keyboard.press("Enter"); await p.waitForTimeout(500); console.log("lit", await p.evaluate(() => (document.querySelector(".tg-lit") || {}).textContent));
  console.log("errors", JSON.stringify(errs)); await b.close(); })().catch((e) => { console.log("STOP", e.message.slice(0, 300)); process.exit(1); });
```

## bt2.js
```js
const { chromium } = require("playwright"), fs = require("fs");
(async () => { const body = fs.readFileSync(process.argv[2], "utf8"), b = await chromium.launch(), p = await (await b.newContext({ acceptDownloads: true })).newPage();
  await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body })); await p.goto("https://portal.test/index.html#home"); await p.waitForTimeout(3000);
  const id = await p.evaluate(() => { const s = PORTAL.shell.slides.practice("Costs", { objs: [{ id: "tb01", k: "table", x: 1, y: 2, w: 6, h: 2, rows: [[{ t: "Month" }, { t: "Cost" }], [{ t: "January" }, { t: "12" }], [{ t: "12 December 2026" }, { t: "", fm: "=B2*2" }]], head: true }] }, "Review"); return typeof s === "string" ? s : s.id || JSON.stringify(s); });
  console.log("slide", id); const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 60000 }), p.evaluate((i) => PORTAL.shell.saveHtml(["slide-" + String(i).replace(/^slide-/, "")], {}), id)]);
  const whole = fs.readFileSync(await dl.path(), "utf8"), w = await b.newPage(), errs = []; w.on("pageerror", (e) => errs.push(e.message));
  await w.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body: whole })); await w.goto("https://portal.test/index.html"); await w.waitForTimeout(3500);
  const text = await w.evaluate(() => { let o = ""; const go = (n) => { if (n.shadowRoot) go(n.shadowRoot); n.childNodes.forEach((x) => x.nodeType === 3 ? o += x.nodeValue + " " : /^(SCRIPT|STYLE)$/.test(x.nodeName) ? 0 : go(x)); }; go(document.body); return o; });
  console.log("errors", JSON.stringify(errs), "table shown", /January/.test(text), "formula", /\b24\b/.test(text)); await b.close(); })();
```

## The scripts of the fifth coordinator (24 December 2026)
Kept in `docs/briefs/dive/scripts/`; the paths at their top are this container's, a new session sets its own.
- `faults.py <json>`: faults onto the list and the tracker. `move.py "<ids>|<state>|<words>" "work:<row>|<words>"`: points from one state of the tracker to another.
- `land.sh <pr> <sha8> "<title>"`: merges a clean pull request at that head, builds the link's page and runs three quick tries. `landed.py <pr> "<ids>" "<what>" "<try>" "<version>"`: writes the merge into
  the tracker, the list and the status page (each id needs its line in `track.json`, "try", first). `ends.py` after it. `docsmerge.sh "<title>"`: the documents' own merge.
- A step passes: its branch in a worktree of its own, `python3 -m engine build --test`, then `node tools/points.js <id> --list <own list> --pics <folder>`: a press of one's own with answers worked out beforehand.
- The cheapest merges: one merge at a time, each branch joins once when it is called; a whole suite counts for the code it ran on, after a join only the checks of the files that met.
