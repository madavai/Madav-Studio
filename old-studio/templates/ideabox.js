// Ideas offered without annoying, on the screen (PORTAL.ideabox; plan step RG2 of docs/plan-editor.md, section 17; the owner's
// observations 156 and 157: "pick and choose, see the preview, and then cancel it out and continue the regular way. We have to make it a
// very, very nice user experience"; chosen: "Marker on tile", "Top 3, 'more' for the rest", the preview "On the real tile"). The one
// component both places ask: a dashboard's tile (the KPI engine's tile head) and a slide's thing (the editing screen). It draws the
// quiet marker ("✦ 3 ideas"), the short list beside what it stands on (the top 3, each one line with its reason, More ideas with the
// search, Not now), the thing's sentence in the list's head with a short list a word, and keeps on this device what was looked at
// and dismissed. It decides nothing: which ideas, their order and reasons, the search, what is kept are the pure rules' (PORTAL.ideas,
// templates/ideas.js); what an idea does to a tile or a thing, its preview and its one step of Undo are the place's own (`o.preview`,
// `o.revert`, `o.apply`). Never a window that blocks the page: no veil, Escape and a click away close it, the page under it stays live.
//
//   made(place)                 data was loaded into that place or a dashboard made from it: its tiles are offered ideas again
//   meet(place, ids)            the tiles or things that stand there now (the rule says which are new);  state(place, id);  mark(place, id, state)
//   shown(place, ids, o)        which carry the marker (o.one: a slide's newest alone)
//   marker(o) -> a button       o: { n, name, open(button) }
//   open(o)                     the list: o { place, id, name, rect() -> the tile's or thing's box on the screen now (a DOMRect-like),
//                               from() -> the marker now (the focus goes back to it), ideas() -> the ranked list, sentence() -> { lines } | null,
//                               choices(part) -> [{ id, ref?, t, on? }], choose(part, c) -> true when changed, preview(idea), revert(), apply(idea) }
//   close(), isOpen(), id()     shut it (what was previewed is taken back); whether it is open, and for which tile or thing
(function () {
  "use strict";
  var P = window.PORTAL = window.PORTAL || {}, KEY = "portal.ideas", MADE = "portal.ideas.made", kept = null, memo = {}, POP = null, NS = "http://www.w3.org/2000/svg";
  function T(s) { return P.shell && P.shell.lang && P.shell.lang.t ? P.shell.lang.t(s) : s; }
  function lang() { return P.shell && P.shell.lang && P.shell.lang.now ? P.shell.lang.now() : "en"; }
  function colon(a, b) { var L = P.shell && P.shell.lang, s = a + (lang() === "fr" ? " : " : ": ") + b; return L && L.said ? L.said(s) : s; }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag); Object.keys(attrs || {}).forEach(function (k) { var v = attrs[k]; if (v == null || v === false) return; if (k === "text") n.textContent = v; else n.setAttribute(k, v === true ? "" : v); });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); }); return n;
  }
  function icon(d) { var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "icon"); s.setAttribute("aria-hidden", "true"); (Array.isArray(d) ? d : [d]).forEach(function (x) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", x); s.appendChild(p); }); return s; }
  var IC = { find: ["M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14z", "M20 20l-3.5-3.5"], chev: "M6 9l6 6l6-6" };

  // ---- what is kept on this device: cleaned by the rule, never read raw
  function load() { if (kept) return kept; var raw = {}; try { raw = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { raw = {}; } kept = P.ideas.cleanKept(raw); return kept; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(kept)); } catch (e) {} }
  function madeList() { try { var l = JSON.parse(sessionStorage.getItem(MADE) || "[]"); return Array.isArray(l) ? l.filter(function (x) { return typeof x === "string"; }).slice(0, 40) : []; } catch (e) { return []; } }
  function made(place) { var l = madeList(); if (l.indexOf(place) < 0) l.push(String(place)); try { sessionStorage.setItem(MADE, JSON.stringify(l)); } catch (e) {} delete memo[place]; }
  function meet(place, ids) {
    ids = (ids || []).map(String); var sig = ids.join(","), l = madeList(), m = ids.length > 0 && l.indexOf(place) >= 0;
    if (!m && memo[place] === sig) return; memo[place] = sig;
    var was = JSON.stringify(load()), now = P.ideas.meet(kept, place, ids, m ? "made" : "");
    if (m) { l.splice(l.indexOf(place), 1); try { sessionStorage.setItem(MADE, JSON.stringify(l)); } catch (e) {} }
    if (JSON.stringify(now) !== was) { kept = now; save(); }
  }
  function state(place, id) { return P.ideas.stateOf(load(), place, id); }
  function mark(place, id, st) { kept = P.ideas.mark(load(), place, id, st); save(); }
  function shown(place, ids, o) { return P.ideas.shown(load(), place, ids, o); }

  // ---- the marker: small and quiet, a button of the house
  function label(n) { return "✦ " + T(n === 1 ? "1 idea" : n + " ideas"); }
  function marker(o) {
    var b = el("button", { type: "button", class: "idm", "aria-haspopup": "dialog", "aria-expanded": "false", title: T("Ideas for this: a click shows them, nothing changes until you apply one") }, [el("span", { text: label(o.n) })]);
    var L = P.shell && P.shell.lang, put = function () { b.firstChild.textContent = label(o.n); b.setAttribute("aria-label", colon(label(o.n).slice(2), (typeof o.name === "function" ? o.name() : o.name) || "")); }; if (L && L.told) L.told(b, put); else put();      // said again as the language changes (step LN1)
    ["pointerdown", "mousedown", "dblclick"].forEach(function (ev) { b.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    b.addEventListener("click", function (e) { e.stopPropagation(); e.preventDefault(); if (o.open) o.open(b); });
    return b;
  }

  // ---- the list beside the tile or thing
  function close(why) {
    var S = POP; if (!S) return; POP = null; clearTimeout(S.tm);
    if (S.pv) { S.pv = null; try { S.o.revert(); } catch (e) {} }
    document.removeEventListener("pointerdown", S.away, true); document.removeEventListener("keydown", S.key, true); window.removeEventListener("resize", S.lay); window.removeEventListener("scroll", S.lay, true);
    S.box.remove();
    if (why !== "applied" && why !== "off" && state(S.o.place, S.o.id) === "new") { mark(S.o.place, S.o.id, "seen"); if (S.o.gone) S.o.gone(); }      // looked at: the marker goes; the tile's own menu still offers them
    var f = S.o.from ? S.o.from() : null; if (f && why === "esc" && f.focus) f.focus();
  }
  function open(o) {
    if (POP) { var same = POP.o.place === o.place && POP.o.id === o.id; close(); if (same) return; }
    var S = { o: o, pv: null, tm: 0, more: false, q: "", lit: null, part: "", touch: false };
    var title = el("b", { class: "idb-t", text: "✦ " + T("Ideas") }), nm = el("span", { class: "idb-nm", translate: "no", text: o.name || "" });
    var x = el("button", { type: "button", class: "idb-x", "aria-label": T("Close") }, [icon(["M6 6l12 12", "M18 6L6 18"])]);
    var sen = el("div", { class: "idb-s", id: "idb-s" }), cho = el("div", { class: "idb-c", id: "idb-c", role: "listbox", hidden: true });
    var inp = el("input", { type: "text", id: "idb-q", maxlength: "80", autocomplete: "off", spellcheck: "false", placeholder: T("Search the ideas: slider, glow, map…"), "aria-label": T("Search the ideas") });
    var find = el("div", { class: "cz-find idb-find", hidden: true }, [icon(IC.find), inp]);
    var list = el("div", { class: "idb-l", id: "idb-l", role: "listbox", "aria-label": T("Ideas") }), not = el("p", { class: "idb-not", id: "idb-not", role: "status", hidden: true });
    var moreB = el("button", { type: "button", class: "mn-r idb-more", id: "idb-more" }), notNow = el("button", { type: "button", class: "mn-r idb-no", id: "idb-no" }, [el("span", { text: T("Not now") })]);
    var box = P.menu.box({ cls: "idb", id: "idb", role: "dialog" }, [el("div", { class: "idb-h" }, [title, nm, x]), sen, cho, find, list, not, el("div", { class: "idb-f" }, [moreB, notNow])]);
    box.setAttribute("aria-modal", "false"); box.setAttribute("aria-label", colon(T("Ideas"), o.name || ""));
    S.box = box;
    function ideas() { var l = []; try { l = o.ideas() || []; } catch (e) { l = []; } return l; }
    function unPrev() { clearTimeout(S.tm); if (S.pv) { S.pv = null; try { o.revert(); } catch (e) {} } }
    function prev(idea) { clearTimeout(S.tm); S.tm = setTimeout(function () { if (POP !== S || S.pv === idea.id) return; if (S.pv) { try { o.revert(); } catch (e) {} } S.pv = idea.id; try { o.preview(idea); } catch (e) { S.pv = null; } }, 140); }
    function leave() { clearTimeout(S.tm); S.tm = setTimeout(function () { if (POP === S) unPrev(); }, 120); }
    function take(idea) { unPrev(); var ok = false; try { ok = o.apply(idea) !== false; } catch (e) { ok = false; } if (ok) { mark(o.place, o.id, "seen"); close("applied"); if (o.gone) o.gone(); } }
    function row(idea) {
      var b = el("button", { type: "button", class: "mn-r idb-r", role: "option", "data-idea": idea.id, title: idea.why }, [el("span", { class: "idb-n", translate: "no", text: idea.name }), el("small", { translate: "no", text: idea.says || idea.why }), el("i", { class: "idb-ap", text: T("Apply") })]);
      b.addEventListener("pointerdown", function (e) { S.touch = e.pointerType === "touch" || e.pointerType === "pen"; });
      b.addEventListener("mouseenter", function () { prev(idea); }); b.addEventListener("focus", function () { prev(idea); });
      b.addEventListener("mouseleave", leave); b.addEventListener("blur", leave);
      // by mouse and keys one click applies; by touch (no hover) the first tap previews it on the tile, the second applies
      b.addEventListener("click", function () { if (S.touch && S.lit !== idea.id) { S.lit = idea.id; Array.prototype.forEach.call(list.children, function (r) { r.classList.toggle("idb-lit", r === b); }); prev(idea); return; } take(idea); });
      return b;
    }
    function paintList() {
      var all = ideas(), tr = P.ideas.top(all), rows = tr.top; not.hidden = true; not.textContent = "";
      if (S.more) {
        var f = P.ideas.find(S.q, all, { lang: lang() }); rows = f.list;
        if (S.q.trim() && f.not.length) { not.hidden = false; not.appendChild(el("span", { text: colon(T("Not understood"), "") })); not.appendChild(el("b", { translate: "no", text: f.not.join(", ") })); }
        else if (S.q.trim() && !rows.length) { not.hidden = false; not.textContent = T("No idea uses those words."); }
      }
      list.textContent = ""; rows.forEach(function (i) { list.appendChild(row(i)); });
      if (!all.length) { not.hidden = false; not.textContent = T("No more ideas for this one."); }
      find.hidden = !S.more; moreB.hidden = !tr.rest.length && !S.more;
      moreB.textContent = ""; moreB.appendChild(el("span", { text: S.more ? T("Fewer ideas") : T("More ideas") })); if (!S.more) moreB.appendChild(el("small", { text: String(tr.rest.length) }));
      moreB.setAttribute("aria-expanded", String(S.more));
    }
    // the sentence in the list's head: its words as chips, each with a short list (the register's sentence, or the tile's)
    function paintSen() {
      var s = null; try { s = o.sentence ? o.sentence() : null; } catch (e) { s = null; }
      sen.textContent = ""; cho.hidden = true; cho.textContent = ""; S.part = ""; sen.hidden = !s || !s.lines || !s.lines.length; if (sen.hidden) return;
      s.lines.forEach(function (ln, li) {
        var p = el("p", { class: "idb-sl", translate: "no" });
        ln.forEach(function (w) {
          if (!w.part || w.part === "thing") { p.appendChild(el("span", { text: w.t })); return; }      // the thing itself is no word to change
          var c = el("button", { type: "button", class: "idb-w", "data-part": w.part, "aria-haspopup": "listbox", "aria-expanded": "false", text: w.t });
          c.addEventListener("click", function () {
            if (S.part === w.part && !cho.hidden) { cho.hidden = true; S.part = ""; c.setAttribute("aria-expanded", "false"); lay(); return; }
            var cs = []; try { cs = o.choices(w.part) || []; } catch (e) { cs = []; }
            cho.textContent = ""; S.part = w.part; Array.prototype.forEach.call(sen.querySelectorAll(".idb-w"), function (b) { b.setAttribute("aria-expanded", String(b === c)); });
            cs.slice(0, 24).forEach(function (ch) {
              var on = ch.on || (ch.id === w.id && (ch.ref || "") === (w.ref || "")), r = el("button", { type: "button", class: "mn-r" + (on ? " mn-on" : ""), role: "option", "aria-selected": String(!!on), "data-c": ch.id }, [el("span", { translate: "no", text: ch.t })]);
              r.addEventListener("click", function () { if (on) { cho.hidden = true; S.part = ""; lay(); return; } unPrev(); var ok = false; try { ok = !!o.choose(w.part, ch); } catch (e) { ok = false; } if (ok && POP === S) { paintSen(); paintList(); lay(); var b2 = sen.querySelector('[data-part="' + w.part + '"]'); if (b2) b2.focus(); } });
              cho.appendChild(r);
            });
            if (!cs.length) cho.appendChild(el("p", { class: "idb-not", text: T("Nothing else fits here.") }));
            cho.hidden = false; lay(); var f0 = cho.querySelector(".mn-on") || cho.querySelector(".mn-r"); if (f0) f0.focus();
          });
          p.appendChild(c);
        });
        sen.appendChild(p);
      });
    }
    // beside the tile where there is room (right, then left), else under its marker; always whole on the screen
    function lay() {
      if (POP !== S) return; var r = null; try { r = o.rect(); } catch (e) { r = null; } if (!r) { close(); return; }
      var vw = document.documentElement.clientWidth, vh = window.innerHeight, w = Math.min(360, vw - 16); box.style.width = w + "px"; box.style.maxHeight = Math.max(160, vh - 16) + "px";
      var h = box.offsetHeight, m = null; try { m = o.from ? o.from() : null; } catch (e) { m = null; } var mr = m && m.isConnected ? m.getBoundingClientRect() : null, left, top;
      if (r.right + 8 + w <= vw - 8) { left = r.right + 8; top = r.top; }
      else if (r.left - 8 - w >= 8) { left = r.left - 8 - w; top = r.top; }
      else { left = (mr ? mr.right : r.right) - w; top = (mr ? mr.bottom : r.top + 40) + 6; }
      box.style.left = Math.round(Math.max(8, Math.min(vw - w - 8, left))) + "px"; box.style.top = Math.round(Math.max(8, Math.min(vh - h - 8, top))) + "px";
    }
    S.lay = lay;
    S.away = function (e) { var t = e.target, m = o.from ? o.from() : null; if (box.contains(t) || (m && (m === t || (m.contains && m.contains(t))))) return; var path = e.composedPath ? e.composedPath() : []; if (m && path.indexOf(m) >= 0) return; close("away"); };
    S.key = function (e) {
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); if (!cho.hidden) { cho.hidden = true; var c0 = sen.querySelector('[data-part="' + S.part + '"]'); S.part = ""; lay(); if (c0) c0.focus(); return; } close("esc"); return; }
      if (!box.contains(document.activeElement)) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        var host = cho.contains(document.activeElement) ? cho : box, bs = Array.prototype.filter.call(host.querySelectorAll(host === cho ? ".mn-r" : ".idb-r, .idb-more, .idb-no"), function (b) { return !b.hidden && b.offsetParent; }), i = bs.indexOf(document.activeElement);
        if (bs.length) { e.preventDefault(); e.stopPropagation(); bs[(i + (e.key === "ArrowDown" ? 1 : bs.length - 1) + (i < 0 && e.key === "ArrowUp" ? 1 : 0)) % bs.length].focus(); }
      } else if (document.activeElement !== inp || e.key.length > 1) e.stopPropagation();      // the keys typed here are the list's, never the slide's or the dashboard's
    };
    x.addEventListener("click", function () { close("esc"); });
    moreB.addEventListener("click", function () { S.more = !S.more; if (!S.more) { S.q = ""; inp.value = ""; } paintList(); lay(); if (S.more) inp.focus(); else moreB.focus(); });
    notNow.addEventListener("click", function () { mark(o.place, o.id, "off"); close("off"); if (o.gone) o.gone(); if (o.said) o.said(T("Ideas put away for this one. They stay in its own menu.")); });
    inp.addEventListener("input", function () { S.q = inp.value; unPrev(); paintList(); lay(); });
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); var f0 = list.querySelector(".idb-r"); if (f0) f0.focus(); } });
    ["pointerdown", "mousedown", "wheel"].forEach(function (ev) { box.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    document.body.appendChild(box); POP = S;
    paintSen(); paintList(); lay();
    document.addEventListener("pointerdown", S.away, true); document.addEventListener("keydown", S.key, true); window.addEventListener("resize", lay); window.addEventListener("scroll", lay, true);
    var m0 = o.from ? o.from() : null; if (m0) m0.setAttribute("aria-expanded", "true");
    box.tabIndex = -1; box.focus({ preventScroll: true });        // the keys are the list's at once; no idea is previewed until one is pointed at or reached by an arrow
  }
  P.ideabox = { made: made, meet: meet, state: state, mark: mark, shown: shown, marker: marker, label: label, open: open, close: function () { close("away"); },
    isOpen: function () { return !!POP; }, id: function () { return POP ? POP.o.id : ""; }, place: function () { return POP ? POP.o.place : ""; }, lay: function () { if (POP) POP.lay(); } };
})();
