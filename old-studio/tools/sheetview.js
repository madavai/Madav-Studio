// What a data source's page shows, as the walk reads it (step TE2d: the page is the one sheet, `#ds-fig-grid`, read and typed in alike): headings, rows, cells and the line of
// totals by their words, so that a check says what it means and never how a cell is drawn. `page` runs in the page (tools/check-served.js gives it to every browser); `SV` there:
//   SV.th(r)      the headings, in their order: { el, text, on (its card or its cells are chosen), sorted ("ascending" | "descending" | "none"), kind, sort, filt, icon, band, edge, num,
//                 name() a press on its name, as the mouse makes it }
//   SV.heads(r)   their words;  SV.at(r, words) the place of one (-1: none)
//   SV.rows(r)    the rows drawn, in their order: { el, at (its place, the first 0), no (its number in the sheet), cells: [{ el, text, num }], words: [...], text }
//   SV.n(r)       how many rows the sheet holds;  SV.foot(r) the line of totals or null, SV.total(r) its words;  SV.sc(r) what scrolls;  SV.chips(r) the filters in use, Clear all left out
//   SV.read(r), SV.edit(r)   whether the sheet stands read, or typed in;  SV.press(el, o) the mouse's press and click on an element
// `r` is the page's root (left out: the data page's own).
exports.page = function () {
  "use strict";
  if (window.SV) return;
  var root = function (r) { return r || window.PORTAL.shell.hosts.data.shadowRoot; }, all = function (e, q) { return Array.prototype.slice.call(e.querySelectorAll(q)); };
  var words = function (box) { var i = box.querySelector("input[data-r]"), v = box.querySelector(".gd-v"); return (v ? v.textContent : i ? i.value : box.textContent).trim(); };
  var press = function (el, o) {
    var b = el.getBoundingClientRect(), at = Object.assign({ bubbles: true, cancelable: true, composed: true, view: window, button: 0, buttons: 1, detail: 1, clientX: b.left + Math.min(b.width / 2, 40), clientY: b.top + b.height / 2 }, o || {});
    ["pointerdown", "mousedown", "pointerup", "mouseup", "click"].forEach(function (k) { el.dispatchEvent(new (/^pointer/.test(k) ? PointerEvent : MouseEvent)(k, k === "pointerup" || k === "mouseup" || k === "click" ? Object.assign({}, at, { buttons: 0 }) : at)); });
  };
  var SV = window.SV = {
    press: press,
    read: function (r) { return !!root(r).querySelector("#ds-grid #ds-fig-grid"); }, edit: function (r) { return !!root(r).querySelector("#ds-edit #ds-fig-grid"); },
    sc: function (r) { return root(r).querySelector("#ds-fig-grid .gd-esc"); },
    th: function (r) {
      var R = root(r); return all(R, "#ds-fig-grid .gd-he").map(function (e) {
        var i = e.querySelector("input"), c = i.getAttribute("data-c"), top = R.querySelector('#ds-fig-grid th[data-col="' + c + '"]');
        return { el: e, text: words(e), c: +c, on: !!top && top.classList.contains("on"), all: !!top && top.classList.contains("all"), sorted: e.getAttribute("aria-sort") || "none", num: e.classList.contains("num"), held: e.classList.contains("gd-stay"), top: top,
          icon: e.querySelector(".gd-k"), kind: (e.querySelector(".gd-k") || e).getAttribute("data-kind"), sort: e.querySelector(".gd-so"), filt: e.querySelector(".gd-f"), band: e.querySelector(".gd-b"), edge: top && top.querySelector(".gd-rz"), name: function () { press(i); } };
      });
    },
    heads: function (r) { return SV.th(r).map(function (t) { return t.text; }); },
    at: function (r, w) { return SV.heads(r).indexOf(w); },
    rows: function (r) {
      return all(root(r), "#ds-fig-grid tbody tr[data-at]:not(.gd-away)").map(function (e) {
        var cells = all(e, "td:not(.gd-gap)").map(function (d) { return { el: d, text: words(d), num: d.classList.contains("gd-nr") || d.classList.contains("num") }; }), w = cells.map(function (c) { return c.text; });
        return { el: e, at: +e.getAttribute("data-at"), no: +(e.querySelector(".gd-rn") || {}).textContent, cells: cells, words: w, text: w.join("") };
      });
    },
    n: function (r) { var t = root(r).querySelector("#ds-fig-grid table[aria-rowcount]"); return t ? +t.getAttribute("aria-rowcount") - 2 : -1; },
    foot: function (r) { return root(r).querySelector("#ds-fig-grid tfoot tr"); },
    total: function (r) { var f = SV.foot(r); return f ? all(f, "td").map(function (d) { return d.textContent.trim(); }).filter(Boolean).join(" ") : ""; },
    chips: function (r) { return all(root(r), "#ds-fig-grid .gd-flt .chipx:not(.clear)"); }
  };
};
// A data source's page in a browser of its own, for the blocks that work the sheet (step TE2d): `open(browser, raw, errors, name, context, seed)` -> what a person does there and what is seen
//   make(file, rows, typed) a source by itself -> its id;  go(id) its page, its rows in;  edit() Edit, until the cells can be typed in;  act(list) acts of PORTAL.cells on the sheet that stands
//   at(row, column), hd(column, "so" | "f" | "nm" | "k") where to press;  spot(q), click(q, o), press(key), drag(from, to) a finger's;  see() what stands on the screen (its rows in view);  card() the card at the right
//   pic(name) a picture of the page with where the sheet stands in it;  off(a, b, box) how many of its points differ, outside `box` (the cell in hand, whose frame has a corner to pull in Edit)
exports.open = async function (browser, raw, errors, name, context, seed) {
  const cx = await browser.newContext(Object.assign({ viewport: { width: 1500, height: 950 } }, context || {})); if (!(context && context.isMobile)) await cx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: "https://portal.test" });
  await cx.addInitScript((seed) => { try { localStorage.setItem("portal-normal", "1"); Object.keys(seed || {}).forEach((k) => { if (localStorage.getItem(k) == null) localStorage.setItem(k, seed[k]); }); } catch (e) {} window.claude = { use: (n) => Promise.resolve(n === "user" ? { canEdit: () => Promise.resolve(true) } : null) }; }, seed || null);
  const p = await cx.newPage(); p.on("pageerror", (e) => errors.push(name + ": " + e.message)); await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw })); await p.goto("https://portal.test/index.html#home");
  await p.waitForFunction(() => window.PORTAL && PORTAL.shell && PORTAL.shell.pages && PORTAL.shell.pages.make, null, { timeout: 40000 });
  await p.evaluate(() => { const g = PORTAL.grid, mine = function () { return (window.__sheet = g.apply(this, arguments)); }; PORTAL.grid = Object.assign(mine, g); });      // the sheet that stands, for `act`
  const wait = (ms) => p.waitForTimeout(ms), DS = (fn, a) => p.evaluate(([f, a]) => (new Function("r", "a", "return (" + f + ")(r, a)"))(PORTAL.shell.hosts.data.shadowRoot, a), [fn.toString(), a]);
  const at = (y, x) => 'input[data-r="' + y + '"][data-c="' + x + '"]', hd = (c, k) => '.gd-he:has(input[data-c="' + c + '"]) .gd-' + k;
  const spot = async (q) => { const x = await DS((r, q) => { const e = r.querySelector("#ds-fig-grid " + q) || r.querySelector(q); if (!e) return null; const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, q); if (!x) throw new Error(name + ": not there: " + q); return x; };
  return { cx, p, DS, wait, at, hd, spot,
    make: (file, rows, typed) => p.evaluate(([n, rows, typed]) => PORTAL.shell.pages.make(n, new TextEncoder().encode(rows.map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(",")).join("\n") + "\n"), n.replace(/\..*$/, ""), typed ? { typed: rows } : {}).then((m) => { const id = m.key.replace(/^page-/, ""), l = JSON.parse(localStorage.getItem("portal.pages")); l.find((x) => x.id === id).alone = true; localStorage.setItem("portal.pages", JSON.stringify(l)); return id; }), [file, rows, !!typed]),
    go: async (id) => { await p.evaluate(() => { location.hash = "#home"; }); await wait(150); await p.evaluate((i) => { location.hash = "#data-" + i; }, id); await p.waitForFunction(() => { const h = PORTAL.shell.hosts.data; return h && !h.hidden && h.shadowRoot && SV.read() && SV.rows().length; }, null, { timeout: 60000 }); await wait(context && context.isMobile ? 1200 : 300); },      // (on a phone a page slides in)
    edit: async () => { await DS((r) => r.getElementById("ds-figures").click()); await p.waitForFunction(() => SV.edit(), null, { timeout: 60000 }); await wait(300); },
    plain: async () => { await DS((r) => r.getElementById("ds-sort").click()); await p.waitForSelector("#srt-none"); await p.click("#srt-none"); await wait(250); await p.keyboard.press("Escape"); await wait(250); },      // the rows as they came: an order of the view stays until it is taken off (step FL2, D41)
    act: async (l) => { if (!(await DS(() => SV.edit()))) { await DS((r) => r.getElementById("ds-figures").click()); await wait(300); } const ok = await p.evaluate((l) => l.map((a) => window.__sheet.act(a)), l); await wait(200); return ok; },
    click: async (q, o) => { const x = await spot(q); await p.mouse.click(x[0], x[1], o); await wait(150); }, press: async (k) => { await p.keyboard.press(k); await wait(90); },
    drag: async (a, b) => { const c = await cx.newCDPSession(p), t = (type, x) => c.send("Input.dispatchTouchEvent", { type, touchPoints: x ? [{ x: x[0], y: x[1] }] : [] }); await t("touchStart", a); for (let i = 1; i <= 8; i++) { await t("touchMove", [a[0] + (b[0] - a[0]) * i / 8, a[1] + (b[1] - a[1]) * i / 8]); await wait(16); } await t("touchEnd"); await wait(500); },
    see: () => DS((r) => {
      const g = r.getElementById("ds-fig-grid"), sc = SV.sc(r), S = sc.getBoundingClientRect(), top0 = SV.th(r)[0].el.getBoundingClientRect().bottom, R = SV.rows(r).filter((x) => { const b = x.el.getBoundingClientRect(); return b.bottom > top0 + 2 && b.top < S.bottom - 34; }), cur = g.querySelector(".gd-cur"), b = cur && cur.getBoundingClientRect(), T = {}, nums = {}; g.querySelectorAll(".gd-tv").forEach((x) => { T[x.dataset.k] = x.querySelector("b").textContent; }); R.forEach((x) => { const t = x.el.getBoundingClientRect().top; if (t > S.top && t < S.bottom) nums[x.no] = Math.round(t * 10) / 10; });
      return { y: Math.round(sc.scrollTop), left: S.left, top: S.top, rows: R.map((x) => x.words), nums, col0: R.map((x) => x.words[0]), colOf: SV.th(r).map((t, c) => R.map((x) => x.words[c])), last: R.length ? R[R.length - 1].no : 0, typed: g.querySelectorAll("tbody input:not([readonly])").length, note: g.querySelector(".gd-note").textContent, sum: T.sum, frames: new Set([...g.querySelectorAll(".gd-fr[data-box]")].map((e) => e.dataset.box)).size,
        merged: [...g.querySelectorAll(".gd-mg")].map((e) => (e.querySelector(".gd-v") || {}).textContent || (e.querySelector("input") || {}).value || "").join("|"), fill: [...g.querySelectorAll("tbody td, tbody .gd-v")].some((e) => /255, 213, 79/.test(getComputedStyle(e).backgroundColor)), chips: SV.chips(r).map((c) => c.textContent.replace(/\s*[×✕]$/, "")), calm: g.classList.contains("gd-calm"), box: b ? [b.left, b.top, b.right, b.bottom] : null };
    }),
    card: () => p.evaluate(() => { const c = document.getElementById("ds-card"); if (!c || !c.getClientRects().length) return { on: false, name: "", secs: [], off: [] }; const w = c.querySelector("#ds-way"), t = (e) => (e ? e.textContent : "");
      return { on: true, name: t(c.querySelector("#ds-card-name,#ds-sheet-name")), way: w && !w.hidden ? t(w.querySelector(".on")) : "", secs: [...c.querySelectorAll(".pn-sec")].map((s) => t(s.querySelector(".pn-fold .pn-t, .pn-fold b, .pn-fold span"))), off: [...c.querySelectorAll("[aria-disabled=true],button:disabled,input:disabled")].map((b) => b.id || b.title) }; }),
    pic: async (nm) => { const s = await DS((r) => { const b = SV.sc(r).getBoundingClientRect(), f = SV.foot(r), t = f && f.firstChild.getBoundingClientRect(); /* its cells are what is held at the foot */ return [b.left + 2, b.top + 8, b.right - 2, (t ? t.top : b.bottom) - 1].map(Math.round); }); const buf = await p.screenshot(process.env.SHOT_DIR ? { path: process.env.SHOT_DIR + "/te2d-" + nm + ".png" } : {}); return { png: buf.toString("base64"), at: s }; },
    off: (a, b, box) => p.evaluate(async ([a, b, box]) => {
      const load = async (s) => { const i = new Image(); i.src = "data:image/png;base64," + s; await i.decode(); const c = document.createElement("canvas"); c.width = i.width; c.height = i.height; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(i, 0, 0); return [x, i.width / innerWidth]; };
      const [A, k] = await load(a.png), [B] = await load(b.png), l = Math.max(a.at[0], b.at[0]), t = Math.max(a.at[1], b.at[1]), w = Math.min(a.at[2], b.at[2]) - l, h = Math.min(a.at[3], b.at[3]) - t; if (a.at[0] !== b.at[0] || a.at[1] !== b.at[1]) return -1;
      const x = A.getImageData(l * k, t * k, w * k, h * k).data, y = B.getImageData(l * k, t * k, w * k, h * k).data; let n = 0;
      for (let i = 0; i < x.length; i += 4) { if (Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) < 24) continue; /* (the edge of a letter may be drawn a shade apart) */ const px = l + (i / 4 % (w * k)) / k, py = t + Math.floor(i / 4 / (w * k)) / k; if (box && px > box[0] - 7 && px < box[2] + 7 && py > box[1] - 7 && py < box[3] + 7) continue; n++; } return n;
    }, [a, b, box]) };
};
