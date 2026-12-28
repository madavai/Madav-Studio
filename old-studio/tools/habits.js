// The habits people bring with them from a spreadsheet, pressed by a real mouse and real keys (step XH1): the list is values, tests/habits.json; this reads it and presses it.
//   run(page of tools/sheetview.js `open`, habits, o) -> [{ id, ok, said }]     (`said`: what was not as it must be after)
//   A sheet is named as it is on the screen: A1 its first heading, C2 a cell, "C" a letter, "3" a number. A press is one line:
//   "click C2", "dbl C2", "right C2", "drag A2 C4", each with "+Shift", "+Control" after it to hold a key;  "tap ...", "tap2 ...", "pull ... ...", "held ..." (a long press) by a finger
//     places: button <its words> | tile <its title> (on any page: `named`) | tile Sales by shop (any page: `named`) | C2 | col C | row 3 | corner | edge C | edge 3 (a divider) | square (the small one) | rim (the frame of what is chosen, at its left) | hid C (where a column is hidden before it) | under C3 (just over its lower line) | css <selector>; "by 60 0" as a drag's end
//   "key Control+d", "type words", "wheel 300 +Shift", "menu Words of a line", "act {...}" (an act of PORTAL.cells, to set the sheet up), "wait 200", "press <selector>" and "press2" (a button of the page beside the sheet, once or twice; "press @<selector>" one of the page itself), "at <selector>" (come to by the keys), "card <title>" (a card of the panel opened), "fold <title>" (its heading pressed, open or shut), "clip nothing" (the clipboard emptied)
//   "undo" one step of Undo, "offers off" and "offers on" (whether a word of the column is offered)
//   What must be true after (`want`): cells and raw (what a cell shows by the sheet's rules, what is typed in it), seen (what is drawn there, for a cell in view), box (what is chosen, as "C2:D4 F2"), cur, typing, narrow and wide (columns fitted or not), low and high (rows), rows, cols,
//   total (what stands under a column), tips (what a cell says on hover), wears (what a cell is drawn in: "on <its ground> in <its colour> bold right"), a cell's words also by a rule ("~^1 to 3$"),
//   words ({ selector: what it says }), by ({ selector: the cell it stands beside }),
//   ants (the moving line), note, foot (the line under the sheet), x (scrolled sideways), css: { selector: how many }
"use strict";
const AZ = (c) => (c > 25 ? AZ(Math.floor(c / 26) - 1) : "") + String.fromCharCode(65 + c % 26), NO = (s) => s.split("").reduce((n, x) => n * 26 + x.charCodeAt(0) - 64, 0) - 1, RC = (a) => { const m = /^([A-Z]+)(\d+)$/.exec(a); return m ? [m[2] - 1, NO(m[1])] : null; };
// the day and the time of the page's own clock put where the list says <today> and <now>
exports.dated = async (S, list) => { const d = await S.p.evaluate(() => { const d = new Date(), R = PORTAL.cells.rules; return [R.tdfmt(R.dayNo(d.getFullYear(), d.getMonth(), d.getDate()), "d"), ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2)]; }); return JSON.parse(JSON.stringify(list).replace("<today>", d[0]).replace("<now>", d[1])); };
// a thing of any page by what a person calls it, run in the page: "button <its words>" (a button, a line of a menu, a link, a tab), "tile <its title>" on a dashboard, "filter <a heading>" that column's filter in a sheet, "page" all that
// shows, else a selector -> { at: [x, y] its middle, brought into view, text: its words } or null
exports.named = (r, name) => {
  const all = (q) => [document, r].filter((x, i, l) => x && l.indexOf(x) === i).reduce((l, x) => [...x.querySelectorAll(q)].concat(l), []), on = (e) => e.getClientRects().length && getComputedStyle(e).visibility !== "hidden", say = (e) => (e.textContent || "").replace(/\s+/g, " ").trim();
  const m = /^(button|tile|filter) (.+)$/.exec(name), e = name === "page" ? r.querySelector("#app") || r.body || r.host : !m ? all(name).find(on)
    : m[1] === "filter" ? (SV.th(r).find((t) => t.text === m[2]) || {}).filt
    : m[1] === "tile" ? all("[data-wg]").find((e) => { const t = e.querySelector("h1, h2, h3, h4, .hd-t"); return on(e) && t && say(t) === m[2]; })
    : all('button, a, [role^="menuitem"], [role="tab"], [role="option"], [role="radio"]').find((e) => on(e) && (say(e.querySelector(".ot") || e) === m[2] || /* a line of a list without its count */ e.getAttribute("aria-label") === m[2]));
  if (!e) return null; if (name !== "page") e.scrollIntoView({ block: "center", behavior: "instant" }); const b = e.getBoundingClientRect(); return { at: [b.left + b.width / 2, b.top + b.height / 2], text: say(e) };
};
// the hand and the eye of one page, for the habits and for the points (tools/points.js): { press(line), see(want) }
exports.hand = async function (S, o) {
  const { p, DS, wait } = S, cdp = o && o.touch ? await S.cx.newCDPSession(p) : null;
  const spot = async (w) => {
    const k = w[0], a = w[1]; if (k === "under") { const e = await spot([a]); return [e[0], e[1] + 11]; }
    const q = RC(k) ? 'input[data-r="' + RC(k)[0] + '"][data-c="' + RC(k)[1] + '"]' : k === "col" ? 'th[data-col="' + NO(a) + '"] > span' : k === "row" ? 'th[data-row="' + (a - 1) + '"] > span' : k === "corner" ? ".gd-corner"
      : k === "edge" ? (/^\d/.test(a) ? 'th[data-row="' + (a - 1) + '"] .gd-rz' : 'th[data-col="' + NO(a) + '"] .gd-rz') : k === "square" ? ".gd-fh" : k === "rim" ? ".gd-lb .gd-fr .gd-mvl" : k === "hid" ? (/^\d/.test(a) ? 'th[data-row="' + (a - 1) + '"]' : 'th[data-col="' + NO(a) + '"]') : w.slice(1).join(" ");
    if (k === "button" || k === "tile" || k === "filter") { const b = await DS(exports.named, w.join(" ")); if (!b) throw new Error("not there: " + w.join(" ")); return b.at; }
    if (exports.PIVOT.test(w.join(" "))) { const b = await DS(exports.pivot, w.join(" ")); if (!b) throw new Error("not there: " + w.join(" ")); return b.at; }
    // (a point brings what it presses into view first, as a person does; a habit is written so that it stands in view; the line of filters under the bar always does, step FL3)
    const b = await DS((r, [q, far]) => { const deep = (root) => { for (const n of root.querySelectorAll("*")) if (n.shadowRoot && n.getClientRects().length) { const f = [...n.shadowRoot.querySelectorAll(q)].find((x) => x.getClientRects().length) || deep(n.shadowRoot); if (f) return f; } return null; };      /* (the editing screen's own root) */ const e = r.querySelector("#ds-fig-grid " + q) || r.querySelector(q) || document.querySelector(q) || deep(document); if (!e) return null; if (far && !(e.closest && e.closest(".gd-esc, .xp-pinl"))) { const b = e.getBoundingClientRect(); if (b.top < 64 || b.bottom > innerHeight) e.scrollIntoView({ block: "center", behavior: "instant" }); } const sc = far && e.closest && e.closest(".gd-esc"); if (sc) { const s = sc.getBoundingClientRect(), x = e.getBoundingClientRect(); if (x.right > s.right - 2) sc.scrollLeft += x.right - s.right + 24; else if (x.left < s.left + 50 && sc.scrollLeft && !e.closest("[data-row]")) sc.scrollLeft -= s.left + 50 - x.left; } const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height]; }, [q, !!(o && o.far)]); if (!b) throw new Error("not there: " + w.join(" "));
    return k === "rim" ? [b[0] + b[2] / 2, b[1] + 8] : k === "hid" ? (/^\d/.test(a) ? [b[0] + 12, b[1] + 1] : [b[0] + 1, b[1] + b[3] / 2]) : [b[0] + b[2] / 2, b[1] + b[3] / 2 - (cdp && k === "edge" && /^\d/.test(a) ? 5 : 0)];      // (a finger just over the line)
  };
  const touch = (type, x) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: x ? [{ x: x[0], y: x[1] }] : [] });
  const press = async (line) => {
    const keys = (line.match(/ \+(Shift|Control|Alt)/g) || []).map((k) => k.slice(2)), w = line.replace(/ \+(Shift|Control|Alt)/g, "").split(" "), k = w.shift(), rest = line.slice(k.length + 1);
    if (k === "type") { await p.keyboard.type(rest); return; } if (k === "key") { await p.keyboard.press(rest); await wait(70); return; } if (k === "offers") { await p.evaluate((on) => PORTAL.grid.guesses(on), w[0] === "on"); return; } if (k === "undo") { await p.evaluate(() => window.__sheet.undo()); await wait(60); return; } if (k === "wait") { await wait(+w[0]); return; }
    if (k === "act") { const ok = await p.evaluate((a) => window.__sheet.act(a), JSON.parse(rest)); if (!ok) throw new Error("no act: " + rest); await wait(60); return; }
    if (k === "menu") { const x = await p.evaluate((t) => { const nm = (e) => { const c = e.cloneNode(true); c.querySelectorAll("[aria-hidden=true]").forEach((x) => x.remove()); return c.textContent.trim(); }, e = [...document.querySelectorAll(".mn [role^=menuitem], .mn .mn-r")].find((e) => nm(e).indexOf(t) === 0 && (!e.classList.contains("mn-sub") || nm(e) === t)); /* a line that opens a second level is meant by its whole name alone (step RC1) */ if (!e) return null; e.scrollIntoView({ block: "nearest" }); const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, rest); if (!x && await p.evaluate((t) => { const nm = (e) => { const c = e.cloneNode(true); c.querySelectorAll("[aria-hidden=true]").forEach((x) => x.remove()); return c.textContent.trim(); }, has = () => [...document.querySelectorAll(".mn .mn-r:not(.mn-sub)")].some((e) => nm(e).indexOf(t) === 0); const into = (m, n) => { for (const b of [...m.querySelectorAll(".mn-sub")]) { b.click(); if (has()) return true; const q = document.getElementById(b.id + "-in"); if (q && n && into(q, n - 1)) return true; } return false; }; return [...document.querySelectorAll(".mn")].filter((m) => !/-in$/.test(m.id)).some((m) => into(m, 2)); }, rest)) { await wait(120); return press(line); }      /* it stands in a second level (step RC1) */ if (!x) throw new Error("no line of the menu: " + rest + " among " + (await p.evaluate(() => [...document.querySelectorAll(".mn .mn-r")].map((e) => e.textContent.trim()).slice(0, 12).join("|")))); await p.mouse.click(x[0], x[1]); await wait(200); return; }
    if (k === "card" || /^press2?$/.test(k)) await calm(); if (k === "card") { const f = await p.waitForFunction((t) => [...document.querySelectorAll("#ds-card-body .pn-fold")].find((e) => e.textContent.trim().indexOf(t) === 0), rest, { timeout: 5000 }); if (await f.evaluate((e) => e.getAttribute("aria-expanded") === "false")) { await f.asElement().click(); await wait(350); } return; }
    if (k === "at") { await p.focus(w[0]); return; } if (k === "clip") { await p.evaluate((t) => navigator.clipboard.writeText(t), rest === "nothing" ? "" : rest); return; }
    if (k === "fold") { await calm(); const f = await p.waitForFunction((t) => [...document.querySelectorAll("#ds-card-body .pn-fold")].find((e) => e.textContent.trim().indexOf(t) === 0), rest, { timeout: 5000 }); await f.asElement().click(); await wait(350); return; }
    if (k === "press" && w[0][0] === "@") { const x = await S.spot(w[0].slice(1)); await p.mouse.click(x[0], x[1], { delay: 20 }); await wait(120); return; }
    if (k === "press" || k === "press2") { for (let i = 0; i < (k === "press2" ? 2 : 1); i++) { await p.waitForSelector(w[0], { state: "attached", timeout: 5000 }); const fold = await p.evaluateHandle((q) => { const c = document.querySelector(q).closest(".pn-sec"); return c && c.querySelector(".pn-fold[aria-expanded=false]"); }, w[0]), head = fold.asElement(); if (head) { await head.click(); await wait(350); } /* its card is opened first */ const e = await p.$(w[0]); await e.scrollIntoViewIfNeeded(); await e.evaluate((n) => { const b = n.getBoundingClientRect(), on = n.getRootNode().elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); if (b.top < 64 && !(on && (n.contains(on) || on.contains(n)))) n.scrollIntoView({ block: "center", behavior: "instant" }); }); /* one that lies under the app's bar, the page scrolled, is brought out first, as a person does */ const b = await e.boundingBox(); if (b) await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2, { delay: 20 }); else throw new Error("not in view: " + w[0]); await wait(120); } return; }
    // a field or a part of a pivot dragged by a real mouse: "drag field Country to box Rows", "drag part Rows Country to box Columns", "... to nowhere" (out of every box)
    if (k === "drag" && exports.PIVOT.test(rest) && rest.indexOf(" to ") > 0) {
      const from = rest.slice(0, rest.indexOf(" to ")), to = rest.slice(rest.indexOf(" to ") + 4); if (to !== "nowhere") await spot(to.split(" ")); const a = await spot(("near " + from).split(" ")), z = to === "nowhere" ? [Math.max(60, a[0] - 560), a[1]] : await spot(("still " + to).split(" ")); if (/^part /.test(to)) z[1] -= 6;      // (onto a part: just over its middle, so that it lands before it)
      await p.mouse.move(a[0], a[1]); await p.mouse.down(); await p.mouse.move(a[0] + 9, a[1] + 9, { steps: 3 }); await p.mouse.move(z[0], z[1], { steps: 6 }); await wait(80); await p.mouse.up(); await wait(450); return;
    }
    for (const h of keys) await p.keyboard.down(h);
    try {
      if (k === "wheel") { await p.mouse.wheel(0, +w[0]); await wait(250); return; }
      const two = w[0] === "edge" || w[0] === "col" || w[0] === "row" || w[0] === "hid" || w[0] === "under" ? 2 : /^(css|button|tile|filter)$/.test(w[0]) || exports.PIVOT.test(w.join(" ")) ? (w[0] === "css" && w.indexOf("by") > 1 ? w.indexOf("by") : 99) : 1, a = await spot(w.slice(0, two)), b = w.slice(two), z = b.length ? (b[0] === "by" ? [a[0] + +b[1], a[1] + +b[2]] : await spot(b)) : null;
      if (k === "over") { await p.mouse.move(a[0] - 3, a[1] - 2); await p.mouse.move(a[0], a[1], { steps: 3 }); await wait(150); }      // the pointer rests there, nothing pressed
      else if (k === "click") { await p.mouse.move(a[0], a[1]); await p.mouse.down(); await wait(20); await p.mouse.up(); } else if (k === "dbl") await p.mouse.dblclick(a[0], a[1], { delay: 15 }); else if (k === "right") { await p.mouse.click(a[0], a[1], { button: "right" }); await wait(300); }
      else if (k === "drag") { await p.mouse.move(a[0], a[1]); await p.mouse.down(); await p.mouse.move((a[0] + z[0]) / 2, (a[1] + z[1]) / 2, { steps: 4 }); await p.mouse.move(z[0], z[1], { steps: 4 }); await wait(40); await p.mouse.up(); }
      else if (k === "tap") { await touch("touchStart", a); await wait(30); await touch("touchEnd"); await wait(90); }
      // two quick taps: the app tells them from two single ones by its clock (under 400 ms, templates/gridsheet.js). On a busy machine the second tap reaches the page later than that
      // (F513: 1 time in 90), so the page's clock stands still for the two taps but for the 120 ms a hand takes between them. Two slow taps are written "tap ...", "wait 500", "tap ..."
      else if (k === "tap2") {
        await p.evaluate(() => { const d = Date.now; window.__tap2 = { d, t: d.call(Date) }; Date.now = () => window.__tap2.t; });
        try { for (let i = 0; i < 2; i++) { if (i) await p.evaluate(() => { window.__tap2.t += 120; }); await touch("touchStart", a); await wait(30); await touch("touchEnd"); await wait(90); } }
        finally { await p.evaluate(() => { Date.now = window.__tap2.d; delete window.__tap2; }); }
      }
      else if (k === "held") { await touch("touchStart", a); await wait(750); await touch("touchEnd"); await wait(250); }      // a finger's long press (step PC1b)
      else if (k === "pull") { await touch("touchStart", a); for (let i = 1; i <= 6; i++) { await touch("touchMove", [a[0] + (z[0] - a[0]) * i / 6, a[1] + (z[1] - a[1]) * i / 6]); await wait(16); } await touch("touchEnd"); }
      else throw new Error("no such press: " + k);
    } finally { for (const h of keys.reverse()) await p.keyboard.up(h); }
    await wait(90);
  };
  // the panel at rest: it opens the card that fits a moment after a cell is chosen, and a press meanwhile would land beside its tile: every card where it stood for a while
  const calm = () => p.evaluate(() => new Promise((ok) => { let was = "", n = 0, all = 0; const look = () => { const now = [...document.querySelectorAll("#ds-card-body .pn-fold")].map((e) => Math.round(e.getBoundingClientRect().top)).join(); n = now && now === was ? n + 1 : 0; was = now; if (n >= 8 || ++all > 120) ok(); else setTimeout(look, 25); }; look(); }));
  const see = (want) => DS((r, want) => {
    const g = r.getElementById("ds-fig-grid"), api = window.__sheet, s = api.sheet(), X = PORTAL.cells, a = r.activeElement, NO = (t) => t.split("").reduce((n, x) => n * 26 + x.charCodeAt(0) - 64, 0) - 1, RC = (t) => { const m = /^([A-Z]+)(\d+)$/.exec(t); return [m[2] - 1, NO(m[1])]; }, AT = (r, c) => PORTAL.formula.addr(r, c), out = {};
    const map = (o, fn) => { const q = {}; Object.keys(o).forEach((k) => { const c = RC(k); q[k] = fn(c[0], c[1]); }); return q; }, ch = api.chosen();
    if (want.cells) out.cells = map(want.cells, (r, c) => (r < X.rows(s) && c < X.cols(s) ? String(X.shows(s, r, c)) : null)); if (want.raw) out.raw = map(want.raw, (r, c) => (r < X.rows(s) && c < X.cols(s) ? String(X.raw(s, r, c)) : null));
    if (want.box) out.box = [].concat(ch.box).map((b) => AT(b.r0, b.c0) + (b.r0 === b.r1 && b.c0 === b.c1 ? "" : ":" + AT(b.r1, b.c1))).join(" "); if (want.cur) out.cur = a && a.dataset && a.dataset.r ? AT(+a.dataset.r, +a.dataset.c) : a ? a.tagName + "#" + a.id : "";
    if ("typing" in want) out.typing = g.classList.contains("gd-typing"); if (want.val !== undefined) out.val = a && a.value; if ("rows" in want) out.rows = X.rows(s); if ("cols" in want) out.cols = X.cols(s); if ("ants" in want) out.ants = Math.min(1, g.querySelectorAll(".gd-ants").length);
    if (want.narrow) out.narrow = want.narrow.filter((k) => api.inches("col", NO(k)) < 2.45); if (want.wide) out.wide = want.wide.filter((k) => api.inches("col", NO(k)) >= 2.45); if (want.low) out.low = want.low.filter((k) => api.inches("row", k - 1) < 0.7); if (want.high) out.high = want.high.filter((k) => api.inches("row", k - 1) >= 0.7);
    if (want.note) out.note = g.querySelector(".gd-note").textContent; if (want.foot) out.foot = g.querySelector(".gd-tot").textContent; if ("x" in want) out.x = g.querySelector(".gd-esc").scrollLeft > 20 ? 1 : 0;
    if (want.total) { const l = [...(SV.foot(r) || { children: [] }).children].filter((d) => !d.classList.contains("gd-rn") && !d.classList.contains("gd-gap")); out.total = map(Object.fromEntries(Object.keys(want.total).map((k) => [k + 1, 1])), (y, c) => (l[c] ? l[c].textContent.trim() : "")); Object.keys(out.total).forEach((k) => { out.total[k.slice(0, -1)] = out.total[k]; delete out.total[k]; }); }
    if (want.seen) out.seen = map(want.seen, (y, c) => { const i = g.querySelector('input[data-r="' + y + '"][data-c="' + c + '"]'), v = i && i.closest("td, th, .gd-he").querySelector(".gd-v"); return !i ? null : v && v.getClientRects().length ? v.textContent.trim() : i.value || i.placeholder; });
    const seen = (q) => [...g.querySelectorAll(q), ...r.querySelectorAll(q), ...document.querySelectorAll(q)].find((e) => e.getClientRects().length);
    if (want.words) { out.words = {}; Object.keys(want.words).forEach((q) => { const e = seen(q); out.words[q] = e ? e.textContent.replace(/\s+/g, " ").trim() : null; }); }
    if (want.by) { out.by = {}; Object.keys(want.by).forEach((q) => { const e = seen(q), c = RC(want.by[q]), i = g.querySelector('input[data-r="' + c[0] + '"][data-c="' + c[1] + '"]'); if (!e || !i) { out.by[q] = null; return; } const a = e.getBoundingClientRect(), b = i.getBoundingClientRect(); out.by[q] = a.left < b.right + 60 && a.right > b.left - 60 && a.top < b.bottom + 60 && a.bottom > b.top - 60 ? want.by[q] : "far from it"; }); }
    if (want.tips) out.tips = map(want.tips, (y, c) => { const i = g.querySelector('input[data-r="' + y + '"][data-c="' + c + '"]'), td = i && i.closest("td, th"); return td ? [i, td, td.querySelector("[title]")].map((e) => (e && e.title) || "").join(" ").trim() : null; });
    if (want.wears) out.wears = map(want.wears, (y, c) => { const i = g.querySelector('input[data-r="' + y + '"][data-c="' + c + '"]'), td = i && i.closest("td, th"), v = td && (td.querySelector(".gd-v") || i); if (!td) return null; const bg = [i, v, td].map((e) => getComputedStyle(e).backgroundColor).find((x) => !/, 0\)$|transparent/.test(x)) || "none", t = getComputedStyle(v); return "on " + bg + " in " + t.color + (+t.fontWeight >= 600 ? " bold" : "") + (/right|end/.test(t.textAlign) || /end/.test(t.justifyContent) ? " right" : ""); });
    if (want.css) { out.css = {}; Object.keys(want.css).forEach((q) => { if (!/^\(shown\) /.test(q)) out.css[q] = (g.querySelectorAll(q).length || r.querySelectorAll(q).length || document.querySelectorAll(q).length); if (/^\(shown\) /.test(q)) out.css[q] = [...g.querySelectorAll(q.slice(8))].filter((e) => e.getClientRects().length && getComputedStyle(e).visibility !== "hidden").length; }); } if (want.focus) out.focus = (document.activeElement || {}).id; return out;
  }, want);
  return { press, see };
};
// what must be true after against what is: the names of what differs, a note, the line at the foot and words by a rule, the rest word for word
// (a cell's, a total's or a look's own words by a rule where they begin with "~")
exports.off = (want, got) => Object.keys(want).filter((k) => (k === "note" || k === "foot" ? !new RegExp(want[k]).test(got[k]) : /^(cells|seen|raw|total|wears|tips)$/.test(k) ? Object.keys(want[k]).some((c) => { const w = want[k][c], g = got[k][c]; return w[0] === "~" ? !new RegExp(w.slice(1)).test(g) : g !== w; }) : JSON.stringify(got[k]) !== JSON.stringify(want[k])));
exports.run = async function (S, list, o) {
  const { p, DS, wait } = S, out = [], J = JSON.stringify, { press, see } = await exports.hand(S, o);
  for (const H of list) {
    let said = "";
    try {
      await p.keyboard.press("Escape"); await p.keyboard.press("Escape"); await p.evaluate(() => { let n = 0; while (n++ < 200 && window.__sheet.undo()); }); if (!H.view) await p.evaluate(() => window.__sheet.pick({ cell: [0, 0] }));      // nothing chosen is left from the habit before
      await DS((r) => { const e = r.querySelector("#ds-fig-grid .gd-esc"); e.scrollLeft = 0; e.scrollTop = 0; });
      const then = await exports.dated(S, H.want);
      for (const l of (o && o.first || []).concat(H.first || [])) await press(l); for (const l of H.press) await press(l); await wait(H.wait || 60);
      const want0 = H.want, W = [then, await exports.dated(S, want0)], got = await see(W[1]), off = exports.off(W[0], got).filter((k) => exports.off(W[1], got).includes(k)); /* the minute may turn between the press and the look */ if (off.length) said = off.map((k) => k + ": " + J(got[k])).join("; ");
    } catch (e) { said = e.message.split("\n")[0]; }
    out.push({ id: H.id, ok: !said, said });
  }
  return out;
};
// every habit of the list, each group in a browser page of its own beside the others (what copies stands in one group, "Copying" with "Typing": the pages share one clipboard): those by a finger, those of the view (Edit not pressed), and those of a source that came from a file (`file`; the others are typed by hand, which is read another way), in theirs
//   all(open (tools/sheetview.js), browser, raw, errors, T (tests/habits.json), only?) -> [{ id, habit, ok, said }]
exports.all = async (open, browser, raw, errors, T, only) => {
  const by = [["Sizes", "Moving"], ["Choosing", "Lines"], ["Filling", "At the foot"], ["Looks", "The keys after an act"], ["Copying", "Typing"]], L = T.habits.filter((h) => !only || !only.length || only.includes(h.id) || only.includes(h.group)), sets = by.map((g) => L.filter((h) => !h.file && !h.touch && !h.view && g.includes(h.group))).concat([L.filter((h) => h.touch), L.filter((h) => h.view && !h.file), L.filter((h) => h.view && h.file), L.filter((h) => !h.view && h.file)]).filter((l) => l.length);
  const got = await Promise.all(sets.map(async (l) => {
    const S = await open(browser, raw, errors, "XH1", Object.assign({ viewport: { width: 1900, height: 950 } }, l[0].touch ? { hasTouch: true, isMobile: true } : {})), id = await S.make("Habits.csv", T.rows, !l[0].file); await S.go(id); if (!l[0].view) await S.edit();
    const out = await exports.run(S, l, { first: l[0].view || l[0].file ? [] : T.first, touch: !!l[0].touch }); await S.cx.close(); return out.map((o, i) => Object.assign({ habit: l[i].habit }, o));
  })); return [].concat(...got);
};

// ---- a pivot table's own words (step PT1; the points V1 to V23), for the hand and the eye of any page it stands on: the editing screen of a
// dashboard or a slide, the page read, the show, a downloaded page. Run in the page: -> { at: its middle, brought into view, text } or null
//   "pivot"                    the pivot table that shows: its rows as words, a row "Germany | 324,120", rows parted by "; " (headings first)
//   "sentence"                 the one sentence over the boxes;   "boxes"  what stands where: "Filters: ; Columns: Way; Rows: Country, Shop; Values: Sales (EUR)"
//                              (another chart's boxes, step CP1a: Axis, Values, Split, Filters, Columns)
//   "field Country"            a tile of the card Fields;  "box Rows"  one of the four boxes;  "part Rows Country"  what stands in a box, by the start of its words
//   "group Germany"            the row of a group, where it opens and shuts;  "heading Sales (EUR)"  a heading's own button, which orders by it
//   "option Shop"              a name in the list of a filter that stands open (a chip's or a heading's), by its start
//   "figure Germany"           the last figure of the row that begins so (the total's row: "figure Total")
//   "title Sales by shop"      a tile's own title, by its start: a press there takes the tile in hand on the editing screen (its middle may be a mark, which filters)
//   "still ...", "near ..."    the same without bringing it into view, or brought in no further than needed (a drag brings its end into view, then its
//                              start as near as it is, and reads where the end stands then)
exports.PIVOT = /^(still |near )?(pivot$|sentence$|boxes$|(title|field|box|part|group|heading|figure|option) .)/;
exports.pivot = (r, name) => {
  const still = /^still /.test(name), near = /^near /.test(name); if (still) name = name.slice(6); if (near) name = name.slice(5);
  const on = (e) => e.getClientRects().length && getComputedStyle(e).visibility !== "hidden", say = (e) => (e.textContent || "").replace(/\s+/g, " ").trim(), found = [];
  const walk = (n, q) => { n.querySelectorAll(q).forEach((x) => found.push(x)); n.querySelectorAll("*").forEach((x) => { if (x.shadowRoot) walk(x.shadowRoot, q); }); }, all = (q) => { found.length = 0; walk(document, q); return found.filter(on); };
  const m = /^(title|field|box|part|group|heading|figure|option) (.+)$/.exec(name) || [0, name, ""], BOX = { Filters: "f", Columns: "c", Rows: "r", Values: "v" }, CB = { Filters: "filt", Values: "vals", Axis: "ax", Split: "sp", Columns: "cols" }, bx = (k) => ".fb-box:is([data-box=" + BOX[k] + "],[data-box=" + CB[k] + "])" /* a pivot's boxes, or another chart's (step CP1a) */, tbl = () => all("table.wg-pv").pop();      // (the show stands over the page read: the last that shows)
  const row = (tr) => [...tr.cells].map((c) => say(c)).join(" | ");
  let e = null, text = null;
  if (m[1] === "pivot") { e = tbl(); if (e) text = [...e.tHead.rows, ...[...e.tBodies[0].rows].filter((x) => !x.hidden && !x.classList.contains("wg-pvsp"))].map(row).join("; "); }
  else if (m[1] === "sentence") e = all('[id$="pv-say"], [id$="mv-say"]')[0];
  else if (m[1] === "title") e = all("[data-wg] :is(h1, h2, h3, h4, .hd-t)").find((x) => say(x).indexOf(m[2]) === 0);
  else if (m[1] === "boxes") { e = all('[id$="mv-boxes"]')[0]; if (e) text = [...e.querySelectorAll(".fb-box")].map((b) => (Object.keys(CB).find((k) => CB[k] === b.getAttribute("data-box")) || "") + ": " + [...b.querySelectorAll(".fb-chip")].map(say).join(", ")).join("; "); else e = all('[id$="pv-boxes"]')[0]; if (e && text == null) text = Object.keys(BOX).map((k) => k + ": " + [...e.querySelectorAll('[data-box="' + BOX[k] + '"] .fb-chip')].map(say).join(", ")).join("; "); }
  else if (m[1] === "field") e = all('[id$="pv-fields"] .pn-gt, [id$="mv-fields"] .pn-gt').find((x) => say(x.querySelector(".pn-gtw") || x) === m[2]);
  else if (m[1] === "box") e = all('[id$="pv-boxes"] ' + bx(m[2]) + ', [id$="mv-boxes"] ' + bx(m[2]))[0];
  else if (m[1] === "part") { const b = m[2].split(" ")[0], w = m[2].slice(b.length + 1); e = all('[id$="pv-boxes"] ' + bx(b) + ' .fb-chip, [id$="mv-boxes"] ' + bx(b) + ' .fb-chip').find((x) => say(x).indexOf(w) === 0); }
  else if (m[1] === "group") { const t = tbl(); e = t && [...t.querySelectorAll(".wg-tg")].find((x) => on(x) && say(x) === m[2]); }
  else if (m[1] === "heading") { const t = tbl(); e = t && [...t.tHead.querySelectorAll(".wg-pvs")].find((x) => on(x) && say(x.closest("th")).replace(/\s*·.*$/, "").indexOf(m[2]) === 0); }
  else if (m[1] === "option") e = all(".wg-pvfl [role=option]").find((x) => say(x).indexOf(m[2]) === 0);
  else if (m[1] === "figure") { const t = tbl(), tr = t && [...t.tBodies[0].rows].find((x) => !x.hidden && say(x.cells[0]) === m[2]); e = tr && tr.cells[tr.cells.length - 1]; }
  if (!e) return null; if (!still && m[1] !== "pivot") e.scrollIntoView({ block: near ? "nearest" : "center", behavior: "instant" }); const b = e.getBoundingClientRect();
  return { at: [b.left + b.width / 2, m[1] === "box" ? b.bottom - 12 : b.top + b.height / 2], text: text == null ? say(e) : text };      // (a box at its foot: what is dropped there stands last)
};
