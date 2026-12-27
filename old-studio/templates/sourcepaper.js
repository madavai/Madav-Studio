// A data source on paper (step OUT, the point D83): every row, the headings on each page, the columns fitted to the width, the page's number, upright or across, and a preview first.
//
// Where a page ends is worked out here and never left to the browser: each cell's words are broken into lines by the widths of their letters, so how many pages it takes is known before one of them
// is drawn, at any number of rows, and a page never cuts a line. A row keeps together on its page; one taller than a page goes on to the next.
//   plan(o)            o: { head: [words], n: rows, at(i) -> [words of row i], nums: [is a column of figures], wide: across, notes: [sentences], letters(t, bold) the width of words at one point }
//                      -> { W, H, pt, cols: [widths], pages: [[[row, first line, lines], ...], ...], lines, small }: `pages` what stands on each, `small` where the words had to be made small to fit
//   planned(o, wait)   the same in slices, a promise; `wait(fn)` between two
//   page(o, p, i)      the markup of page i;  sheet(o, p, from, to, css)  the whole document of those pages
//   open(o)            the preview: { name, h, tells(), read(way) }
PORTAL.srcpaper = (function () {
  "use strict";
  var P = PORTAL, SIZES = [9.5, 8.5, 7.5, 6.5, 5.5], PX = 96 / 72, PADX = 8, PADY = 4, HEAD = 34, FOOT = 26, RUN = 4000, SOME = 2000;
  // the room of a sheet both usual papers have: upright 717 by 976, across 976 by 717
  function room(wide) { return wide ? { W: 976, H: 717 } : { W: 717, H: 976 }; }
  function xml(t) { return String(t == null ? "" : t).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  // words in lines no wider than `w`: at a space where there is one, inside a word only where the word alone is wider
  function broken(t, w, letters) {
    var out = []; t = String(t == null ? "" : t); if (t.indexOf("\n") < 0 && letters(t) <= w) return [t];
    t.split("\n").forEach(function (para) {
      if (letters(para) <= w) { out.push(para); return; } var line = "";
      para.split(/(\s+)/).forEach(function (bit) {
        if (letters(line + bit.replace(/\s+$/, "")) <= w) { line += bit; return; } if (/^\s/.test(bit)) { out.push(line); line = ""; return; } if (line.trim()) out.push(line.replace(/\s+$/, "")); line = "";
        for (var i = 0, a = Array.from(bit), room1 = 0, x; i < a.length; i++) { x = letters(a[i]); if (line && room1 + x > w) { out.push(line); line = ""; room1 = 0; } line += a[i]; room1 += x; }
      });
      out.push(line.replace(/\s+$/, ""));
    });
    return out;
  }
  // how wide each column stands: as wide as its words where all of them fit, else words are given fewer letters a line and figures never, then the whole is written smaller
  function widths(o, full, most) {
    var R = room(o.wide), m = full.length, i, k, need, W = R.W, w, gap = 2 * PADX, sum = function (l) { return l.reduce(function (a, b) { return a + b; }, 0); };
    for (i = 0; i < SIZES.length; i++) {
      k = SIZES[i] * PX * 1.02; need = full.map(function (x, c) { return Math.ceil((o.nums[c] ? x : Math.min(x, Math.max(most[c], 7))) * k) + gap; });
      if (sum(need) <= W || i === SIZES.length - 1) break;
    }
    var spare = W - sum(need), want = full.map(function (x, c) { return Math.max(0, Math.ceil(x * k) + gap - need[c]); }), all = sum(want);
    if (spare < 0) w = need.map(function (x) { return Math.max(gap + SIZES[i] * PX, x * W / sum(need)); });      // more columns than a page holds even so: each its share, its words on more lines, nothing cut
    else w = need.map(function (x, c) { return x + (all > spare ? want[c] * spare / all : want[c]); });
    if (sum(w) > W) w = w.map(function (x) { return x * W / sum(w); }); return { pt: SIZES[i], w: w.map(function (x) { return Math.floor(x * 100) / 100; }), small: i === SIZES.length - 1, tight: spare < 0, m: m };
  }
  function planned(o, wait) {
    var m = o.head.length, full = o.head.map(function (t) { return o.letters(String(t), true); }), most = o.head.map(longest), i = 0, out = null;
    function longest(t) { var a = 0; String(t).split(/\s+/).forEach(function (x) { a = Math.max(a, o.letters(x)); }); return Math.min(a, 12); }
    // every row is looked at for how wide its words are, then once more for its lines
    function measured() {
      return runs(function (r) { var l = o.at(r); for (var c = 0; c < m; c++) { var t = l[c]; if (!t) continue; var x = t.indexOf("\n") < 0 ? o.letters(t) : Math.max.apply(null, t.split("\n").map(function (y) { return o.letters(y); })); if (x > full[c]) full[c] = x; if (!o.nums[c] && r < SOME && x > most[c]) most[c] = Math.max(most[c], longest(t)); } });
    }
    function runs(one) { return new Promise(function (done, fail) { i = 0; (function on() { try { for (var z = Math.min(o.n, i + RUN); i < z; i++) one(i); if (i < o.n && !(o.stopped && o.stopped())) wait(on); else done(); } catch (e) { fail(e); } })(); }); }
    return measured().then(function () {
      var F = widths(o, full, most), R = room(o.wide), k = F.pt * PX * 1.02, lh = Math.round(F.pt * PX * 1.35), inside = F.w.map(function (x) { return (x - 2 * PADX) / k; }), bold = function (t) { return o.letters(t, true); };
      out = { W: R.W, H: R.H, pt: F.pt, lh: lh, cols: F.w, inside: inside, small: F.small, tight: F.tight, pages: [], heads: o.head.map(function (t, c) { return broken(t, inside[c], bold); }) };
      out.headed = Math.max.apply(null, out.heads.map(function (l) { return l.length; }).concat([1])); var top = out.headed * lh + 2 * PADY + 2, body = R.H - HEAD - FOOT - top, first = body - o.notes.length * 18 - (o.notes.length ? 8 : 0), left = first, page = [];
      out.most = Math.max(1, Math.floor((body - 2 * PADY - 1) / lh));
      function turn() { out.pages.push(page); page = []; left = body; }
      return runs(function (r) {
        var l = o.at(r), many = 1, c, from = 0, h, t; for (c = 0; c < m; c++) { t = l[c]; if (t && (t.length > 1) && (t.indexOf("\n") >= 0 || o.letters(t) > inside[c])) many = Math.max(many, broken(t, inside[c], o.letters).length); }
        h = many * lh + 2 * PADY + 1; if (h > left && h <= body && page.length) turn();
        while (h > left) { var fit = Math.floor((left - 2 * PADY - 1) / lh); if (fit < 1) { if (!page.length) fit = 1; else { turn(); continue; } } fit = Math.min(fit, many - from); page.push([r, from, fit]); from += fit; h = (many - from) * lh + 2 * PADY + 1; if (from >= many) return void (left = 0); turn(); }
        page.push([r, from, many - from]); left -= h;
      }).then(function () { if (page.length || !out.pages.length) turn(); return out; });
    });
  }
  function page(o, p, i) {
    var say = o.t || String, cell = function (tag, lines, c) { return "<" + tag + (o.nums[c] ? ' class="n"' : "") + ">" + lines.map(xml).join("\n") + "</" + tag + ">"; };
    return '<section class="pp pph so-p"><div class="pph-in" style="width:' + p.W + "px;height:" + p.H + 'px"><div class="pph-head"><b translate="no">' + xml(o.name) + "</b><span>" + xml(o.date || "") + "</span></div>" +
      (i === 0 && o.notes.length ? '<div class="so-n">' + o.notes.map(function (t) { return "<p>" + t + "</p>"; }).join("") + "</div>" : "") +
      '<table class="so-t" style="font-size:' + p.pt * PX + "px;line-height:" + p.lh + "px;width:" + p.cols.reduce(function (a, b) { return a + b; }, 0) + 'px"><colgroup>' + p.cols.map(function (w) { return '<col style="width:' + w + 'px">'; }).join("") + "</colgroup><thead><tr>" +
      p.heads.map(function (l, c) { return cell("th", l, c); }).join("") + "</tr></thead><tbody>" +
      p.pages[i].map(function (q) { return "<tr" + (o.total && q[0] === o.n - 1 ? ' class="z"' : "") + ">" + o.at(q[0]).map(function (t, c) { return cell("td", broken(t, p.inside[c], o.letters).slice(q[1], q[1] + q[2]), c); }).join("") + "</tr>"; }).join("") +
      '</tbody></table><div class="pph-foot"><span>' + xml(say("Page " + String(i + 1).replace(/\B(?=(\d{3})+$)/g, ",") + " of " + String(p.pages.length).replace(/\B(?=(\d{3})+$)/g, ","))) + "</span></div></div></section>";
  }
  function css(o) { return document.getElementById("shell-style").textContent + "@page{size:" + (o.wide ? "landscape" : "portrait") + ";margin:0}"; }
  // the pages from..to as one document that runs nothing; made a run at a time
  function sheet(o, p, from, to, wait) {
    var L = [], i = from; return new Promise(function (done, fail) { (function on() { try { for (var z = Math.min(to + 1, i + 40); i < z; i++) L.push(page(o, p, i)); if (i <= to) { if (o.told) o.told(i - from, to - from + 1); if (o.stopped && o.stopped()) return void fail(Object.assign(new Error(""), { name: "AbortError" })); wait(on); } else done(whole(o, L.join("\n"))); } catch (e) { fail(e); } })(); });
  }
  function whole(o, body, seen) { var D = document.documentElement; return '<!doctype html>\n<html lang="' + xml(D.lang || "en") + '"' + (seen ? "" : ' data-report="1"') + ' data-theme="light">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + xml(o.name) + "</title>\n<style>" + css(o) + '</style>\n</head>\n<body class="pp-doc">\n<main>\n' + body + "\n</main>\n</body>\n</html>\n"; }
  // how wide words stand at a letter's height of one, letter by letter, each letter measured once as the pages write it (`.so-t`: no pairs, no joined letters, one cut of the face at every size)
  function letters() {
    var box = document.createElement("div"), W = [new Map(), new Map()], ALL = "0123456789 abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ.,:;-+%$/()'\"&"; box.className = "so-ruler"; box.style.fontSize = "100px"; box.setAttribute("aria-hidden", "true");
    function measure(list, b) {
      var many = 20; box.textContent = ""; var L = list.map(function (ch) { var s = document.createElement("span"); s.textContent = new Array(many + 1).join(ch); if (b) s.style.fontWeight = "600"; box.appendChild(s); return s; }); document.body.appendChild(box);
      L.forEach(function (s, i) { W[b].set(list[i], s.getBoundingClientRect().width / many / 100); }); box.remove();
    }
    measure(ALL.split(""), 0); measure(ALL.split(""), 1);
    function of(ch, b) { var M = W[b], x = M.get(ch); if (x === undefined) { measure([ch], b); x = M.get(ch); } return x; }
    return function (t, b) { var a = 0, i, n = t.length, k; b = b ? 1 : 0; for (i = 0; i < n; i++) { k = t.charCodeAt(i); if (k >= 0xd800 && k < 0xdc00 && i + 1 < n) { a += of(t.slice(i, i + 2), b); i++; } else a += of(t.charAt(i), b); } return a; };
  }
  // ---- the preview: a window with a page as it will stand, which side of the paper, which pages, and Print
  function open(o) {
    var h = o.h, tr = P.shell.lang.t, side = 0, at = 0, plan = null, job = 0, now = null, busy = false, range = [1, 1], num = function (n) { return n.toLocaleString("en-US"); }, gone = false;
    var frame = h("iframe", { cls: "so-frame", sandbox: "allow-same-origin", tabindex: "-1", title: "The page as it will be printed" }), stage = h("div", { cls: "so-stage" }, [frame]), said = h("span", { cls: "pz-state", "aria-live": "polite" }), told = h("p", { cls: "so-many", id: "pr-many", "aria-live": "polite" }), notes = h("div", { cls: "so-said so-few", id: "pr-notes" });
    var key = function (id, label, d, by) { var b = h("button", { type: "button", cls: "ib", id: id, title: label, "aria-label": label }, [P.icons.node({ name: d, weight: 1.9 })]); b.addEventListener("click", function () { go(at + by); }); return b; }, back = key("pr-back", "The page before", "chevron-left", -1), next = key("pr-next", "The next page", "chevron-right", 1), where = h("span", { id: "pr-at" });
    var form = P.panel.rows([{ ctl: "seg", id: "pr-side", label: "The paper stands", opts: [["", "Upright"], ["wide", "On its side"]], get: function () { return side ? "wide" : ""; }, set: function (v) { side = v ? 1 : 0; make(); } },
      { ctl: "num", id: "pr-from", label: "From page", min: 1, max: 1e6, step: 1, dec: 0, when: function () { return !!plan && plan.pages.length > 1; }, get: function () { return range[0]; }, set: function (v) { ranged(0, v); } },
      { ctl: "num", id: "pr-to", label: "To page", min: 1, max: 1e6, step: 1, dec: 0, when: function () { return !!plan && plan.pages.length > 1; }, get: function () { return range[1]; }, set: function (v) { ranged(1, v); } }]);
    var shut = h("button", { type: "button", cls: "tb", text: "Close" }), print = h("button", { type: "button", cls: "tb pz-go", id: "pr-go", text: "Print the pages" });
    function ranged(i, v) { var n = plan ? plan.pages.length : 1; v = Math.min(n, Math.max(1, Math.round(+v || 1))); range[i] = v; if (range[0] > range[1]) range[1 - i] = v; go(range[i] - 1); }
    function many() { return range[1] - range[0] + 1; }
    function paint() {
      var n = plan ? plan.pages.length : 0; form.paint(); back.disabled = !n || at < 1; next.disabled = !n || at >= n - 1; print.disabled = !n || busy; where.textContent = n ? "Page " + num(at + 1) + " of " + num(n) : "";
      told.textContent = !n ? "Counting the pages\u2026" : (many() < n ? num(many()) + " of " : "") + num(n) + (n === 1 ? " page" : " pages"); notes.textContent = ""; o.tells().concat(plan && plan.tight ? [{ k: "tight", t: "So many columns stand very narrow. Hide some first, or turn the paper on its side." }] : plan && plan.small ? [{ k: "small", t: "The words are small, so that every column fits." }] : []).concat(plan && many() > 500 ? [{ k: "much", t: "So many pages keep the browser busy for a while. From page and To page make fewer." }] : []).forEach(function (x) { notes.appendChild(o.line(x)); });
    }
    function show() { if (!plan) return; frame.style.width = plan.W + 40 + "px"; frame.style.height = plan.H + 40 + "px"; frame.srcdoc = whole(now, page(now, plan, at), true); fit(); }
    function fit() { if (!plan) return; var k = Math.min(1, (stage.clientWidth - 24) / (plan.W + 40), (stage.clientHeight - 24) / (plan.H + 40)); frame.style.transform = "translate(-50%,-50%) scale(" + k + ")"; }
    function go(i) { if (!plan) return; at = Math.max(0, Math.min(plan.pages.length - 1, i)); paint(); show(); }
    function make() {
      var mine = ++job; plan = null; paint(); return o.read().then(function (t) {
        var x = Object.assign({ wide: !!side, name: o.name, date: P.shell.lang.day(), t: tr, letters: letters(), stopped: function () { return gone || mine !== job; } }, t); return planned(x, later).then(function (p) { if (x.stopped()) return; now = x; plan = p; range = [1, p.pages.length]; at = 0; paint(); show(); });
      }).catch(function (e) { said.textContent = "Could not count the pages: " + (e && e.message || e); });
    }
    function later(fn) { setTimeout(fn, 0); }
    print.addEventListener("click", function () {
      if (!plan || busy) return; busy = true; paint(); var x = Object.assign({}, now, { stopped: function () { return gone; }, told: function (i, n) { said.textContent = tr("Making the pages\u2026") + " " + Math.floor(i / n * 100) + "%"; } }); said.textContent = "Making the pages\u2026";
      sheet(x, plan, range[0] - 1, range[1] - 1, later).then(function (text) { return P.shell.printText(text, o.name); }).then(function (how) { said.textContent = how === "file" ? "Done. Open the report and print it, or save it as PDF." : ""; }, function (e) { if (!gone) said.textContent = e && e.message ? "Could not create the file: " + e.message : ""; }).then(function () { busy = false; if (!gone) paint(); });
    });
    var w = P.win.open({ cls: "so-win", id: "pr-win", title: "Print", line: h("p", { cls: "pz-pg" }, [h("b", { translate: "no", text: o.name })]), said: said, foot: [shut, print], closed: function () { gone = true; job++; if (ro) ro.disconnect(); if (o.closed) o.closed(); },
      body: h("div", { cls: "so-print" }, [stage, h("div", { cls: "so-turn" }, [back, where, next]), h("div", { cls: "so-side" }, [form.el, told, notes])]) }), ro = window.ResizeObserver ? new ResizeObserver(fit) : null;
    shut.addEventListener("click", function () { w.close(); }); if (ro) ro.observe(stage); make(); print.focus(); return w;
  }
  return { planned: planned, page: page, sheet: sheet, broken: broken, open: open };
})();
PORTAL.shell.lang.more([
  ["The page as it will be printed", "La page telle qu’elle sera imprimée", "La página tal como se imprimirá"], ["The page before", "La page précédente", "La página anterior"], ["The next page", "La page suivante", "La página siguiente"],
  ["The paper stands", "Sens du papier", "Posición del papel"], ["Upright", "Portrait", "Vertical"], ["On its side", "Paysage", "Horizontal"], ["From page", "De la page", "Desde la página"], ["To page", "À la page", "Hasta la página"],
  ["Done. Open the report and print it, or save it as PDF.", "Terminé. Ouvrez le rapport et imprimez-le, ou enregistrez-le en PDF.", "Listo. Abra el informe e imprímalo, o guárdelo como PDF."],
  ["Print the pages", "Imprimer les pages", "Imprimir las páginas"], ["Counting the pages\u2026", "Comptage des pages\u2026", "Contando las páginas\u2026"], ["Making the pages\u2026", "Création des pages\u2026", "Creando las páginas\u2026"],
  ["So many columns stand very narrow. Hide some first, or turn the paper on its side.", "Tant de colonnes sont très étroites. Masquez-en d’abord, ou choisissez Paysage.", "Tantas columnas quedan muy estrechas. Oculte antes algunas, o ponga el papel en horizontal."],
  ["So many pages keep the browser busy for a while. From page and To page make fewer.", "Autant de pages occupent le navigateur un moment. De la page et À la page en font moins.", "Tantas páginas ocupan el navegador un rato. Desde la página y Hasta la página hacen menos."],
  ["The words are small, so that every column fits.", "Les mots sont petits, pour que chaque colonne tienne.", "Las palabras son pequeñas, para que quepan todas las columnas."]
], [
  [/^Page ([\d,]+) of ([\d,]+)$/, ["Page $1 sur $2", "Página $1 de $2"]], [/^([\d,]+) pages?$/, ["$1 pages", "$1 páginas"]], [/^([\d,]+) of ([\d,]+) pages$/, ["$1 sur $2 pages", "$1 de $2 páginas"]],
  [/^Could not count the pages: (.+)$/, ["Les pages n’ont pas pu être comptées : $1", "No se pudieron contar las páginas: $1"]]
]);
