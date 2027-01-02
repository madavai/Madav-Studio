// A tile that lives anywhere (group FR-S: plan row F31; the owner's observation 163, the second round, Reach: "A tile that lives anywhere"
// (one live tile in a website or an internal page; needs the web address)). One chart of the app, alive on any other web page: the
// chart's description goes in the app's own address (`?tile=<code>`), values only (where its figures come from, what it shows, its name),
// and the app at its web address draws that one chart alone from the figures it holds now, by the KPI engine's one drawer
// (PORTAL.farNode), read again every thirty minutes while it is seen. A dashboard's chart tile and a slide's chart give the same code.
// Nobody decides anything: the same chart always gives the same address. Allowed by the core engine's row `anywhere`; a switch off
// removes the ways to make a code, never a tile already placed on a page (observation 333).
//
//   SIZES                      the sizes offered: [key, name, width, height] in pixels
//   clean(spec)                -> { from, kpi | std, name? } cleaned (values only; a kpi as plain values, 6000 characters at most), or null
//   code(spec)                 -> the description written for an address (base64url of its JSON), "" when it cannot be
//   read(code)                 -> the description read back and cleaned, or null
//   pack(value), unpack(text)  any value written for an address and read back (null: it cannot be); whoever reads cleans it by its own rule (a link to a view, PORTAL.viewlink)
//   here(search)               -> the code in an address's query (`tile=`), or ""
//   address(base, spec)       -> the address of the tile alone: base + "?tile=" + code
//   snippet(base, spec, size)  -> the code to paste in a web page: an iframe with its title, width and height, the words escaped
//   atWeb(o)                   -> o { protocol, file, inClaude } -> whether this is the app at its web address (https, not a file, not
//                                 inside the Claude app): only there can another page show the tile
//   baseOf(o)                  -> o { own, protocol, file, inClaude, origin, path } -> the address a code is built on: the app's own web
//                                 address set in the company's settings (step DM2), else the page's at its web address, else ""
// The page's part (after "// ---- the page"): PORTAL.anywhere.boot() shows the tile alone when the address asks for one;
// PORTAL.anywhere.open(spec, o) opens the window Put it on a website (the size, the code, Copy, Open it alone).
// tools/check-anywhere.mjs runs the pure rules in Node; tests/test_anywhere.py runs it.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  // the description cleaned, written into an address and read back: packages/ground-links/src/anywhere-description-cleaned-written.ts (step 54), reached through the bridge
  var TILE = G.PORTAL.cutAnywhereDescriptionCleanedWritten, SIZES = TILE.SIZES, clean = TILE.clean, pack = TILE.pack, unpack = TILE.unpack, code = TILE.code, read = TILE.read, here = TILE.here, address = TILE.address, snippet = TILE.snippet, atWeb = TILE.atWeb, baseOf = TILE.baseOf;

  // ---- the page
  var EVERY = 30 * 60 * 1000;
  function D() { return G.document; }
  function el(t, a, kids) { var n = D().createElement(t); Object.keys(a || {}).forEach(function (k) { if (a[k] == null) return; if (k === "text") n.textContent = a[k]; else n.setAttribute(k, a[k]); }); (kids || []).forEach(function (c) { if (c) n.appendChild(c); }); return n; }
  function T(s) { var P = G.PORTAL; return P.shell && P.shell.lang && P.shell.lang.t ? P.shell.lang.t(s) : s; }
  // the tile alone: the app's own page with nothing but the one chart, filling the window of the page that holds it
  function boot() {
    var d = D(); if (!d || d.documentElement.hasAttribute("data-file")) return false;
    var spec = read(here(G.location && G.location.search)); if (!spec) return false;
    var P = G.PORTAL, root = d.documentElement; root.setAttribute("data-anywhere", "");
    var host = el("div", { id: "aw-host" }), sr = host.attachShadow({ mode: "open" }), css = d.getElementById("css-portal"), st = el("style");
    st.textContent = css ? css.textContent : ""; sr.appendChild(st); d.body.appendChild(host);
    if (P.shell && P.shell.dress) P.shell.dress(sr); if (P.shell && P.shell.lang && P.shell.lang.root) P.shell.lang.root(sr);
    var box = el("div", { "class": "aw-one", role: "main" }); sr.appendChild(box);
    function draw() {
      box.textContent = ""; var n = null;
      try { n = P.farNode ? P.farNode({ id: "aw", type: "far", from: spec.from, kpi: spec.kpi, std: spec.std, name: spec.name }, draw) : null; } catch (e) { n = null; }
      box.appendChild(n || el("p", { "class": "aw-why", text: T("This chart cannot be shown here.") }));
    }
    var th = root.getAttribute("data-theme"); if (th) host.setAttribute("data-theme", th);
    setTimeout(draw, 0);
    // read again every thirty minutes while it is seen: the app's address is loaded afresh, so its newest figures stand
    var since = Date.now(); setInterval(function () { if (!d.hidden && Date.now() - since > EVERY) G.location.reload(); }, 60000);
    return true;
  }
  // the window Put it on a website: the size, the code to paste, Copy and Open it alone (only at the web address)
  var open1 = null;
  function open(spec, o) { var L = G.PORTAL.late; if (L) L.ask("shell-panel", function () { open0(spec, o); }); else open0(spec, o); }      // its row is the panel's, which comes after the shell (step EN8)
  function open0(spec, o) {
    o = o || {}; spec = clean(spec); var d = D(); if (!d) return null;
    if (open1) open1();
    var dd = D(), base = baseOf({ own: G.PORTAL.company && G.PORTAL.company.address || "", protocol: G.location ? G.location.protocol : "", file: dd && dd.documentElement.hasAttribute("data-file"), inClaude: !!(G.claude && G.claude.use), origin: G.location ? G.location.origin : "", path: G.location ? G.location.pathname : "" }), web = !!base, size = "m", last = d.activeElement;
    var codeBox = el("textarea", { id: "aw-code", "class": "aw-code", readonly: "", rows: "4", spellcheck: "false", "aria-label": T("The code to paste") });
    var rows = G.PORTAL.panel.rows([{ ctl: "seg", id: "aw-size", label: T("Size"), opts: SIZES.map(function (z) { return [z[0], T(z[1])]; }), get: function () { return size; }, set: function (v) { size = v; paint(); } }]);      // the panel's own row (step EN8)
    var openA = el("a", { "class": "tb", id: "aw-open", target: "_blank", rel: "noopener" }, [el("span", { text: T("Open it alone") })]);
    var copyB = el("button", { type: "button", "class": "tb pz-go", id: "aw-copy" }, [el("span", { text: T("Copy the code") })]);
    var note = el("p", { "class": "aw-note", id: "aw-note", role: "status" });
    function paint() {
      codeBox.value = web && spec ? snippet(base, spec, size) : "";
      if (web && spec) { openA.setAttribute("href", address(base, spec)); openA.removeAttribute("aria-disabled"); } else { openA.removeAttribute("href"); openA.setAttribute("aria-disabled", "true"); }
      copyB.disabled = !(web && spec);
      note.textContent = !spec ? T("This chart has no description another page can read.") : !web ? T("Only the app at its web address can be placed on another page: open the app there, then make the code.") : /^page-/.test(spec.from) ? T("Its figures come from a file loaded in this browser: another page shows them once that file is part of the app (its inbox or a connector).") : T("Paste the code where the page is written. Whoever opens that page and can sign in to the app sees this chart with the newest figures.");
    }
    var w = G.PORTAL.win.open({ id: "aw-win", cls: "aw-card", x: "aw-close", attrs: { tabindex: "-1" }, title: T("Put it on a website"), line: T("This chart, alive, on any web page or internal page of your company.") + (spec && spec.name ? " " + spec.name : ""),
      body: el("div", { "class": "aw-body" }, [rows.el, codeBox, note]), foot: [openA, copyB],
      closed: function () { open1 = null; try { if (last && last.focus) last.focus(); } catch (e) {} } });
    copyB.addEventListener("click", function () {
      var t = codeBox.value; if (!t) return;
      var done = function () { note.textContent = T("Copied: paste it where the page is written."); };
      try { if (G.navigator && G.navigator.clipboard) { G.navigator.clipboard.writeText(t).then(done, function () { codeBox.select(); }); return; } } catch (e) {}
      codeBox.select(); try { if (d.execCommand("copy")) done(); } catch (e) {}
    });
    codeBox.addEventListener("focus", function () { codeBox.select(); });
    paint(); w.el.focus();
    open1 = w.close; return { close: w.close, box: w.el };
  }
  G.PORTAL.anywhere = { SIZES: SIZES, clean: clean, pack: pack, unpack: unpack, code: code, read: read, here: here, address: address, snippet: snippet, atWeb: atWeb, baseOf: baseOf, boot: boot, open: open };
  if (G.document && G.document.readyState !== "loading") setTimeout(boot, 0); else if (G.document) G.document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 0); });
})();
