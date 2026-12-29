    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: phAbout, phBox, phLang, phPlace
    uses head.js: BLK, colon, E, el, IC, icon, P, T
    uses screen.js: say
    uses insert.js: addAt
    uses drawing.js: chEng, chPages, chPlace
    uses blocks.js: blkAdd, blkCan, blkSeed
    */
    // ---- the phrase box (plan step L6; the owner's observations 97, 156 and 157: "a phrase box read by fixed rules ('racing bars of cost
    // by CoE by month' picks a block and fills its slots)"; "the phrase box is one field inside the living blocks' gallery"; idea 1, "a
    // sentence box that suggests only the words it knows ... and shows what it will make before placing it"). One field at the top of the
    // Blocks gallery: as it is typed, a short list of the known words that continue it (the register's names and synonyms, the data's
    // measures, groupings, members and months), and under it the reading in chips, each changeable from a short list; what was not
    // understood is said. Enter or Place it places the block (or the chart) filled exactly as read, in one step of Undo, and opens nothing
    // more. Every rule is the reader's (PORTAL.phrase: words in, a reading out); the screen only hands it the data's names and draws.
    function phLang() { return P.shell && P.shell.lang && P.shell.lang.now ? P.shell.lang.now() : "en"; }
    // what the reader may make here: the living blocks of the gallery and the chart forms a slide's chart draws
    function phOnly() {
      return (P.register.reg.caps || []).filter(function (c) {
        if (c.kind === "living") return BLK.KINDS.indexOf(c.id.slice(7)) >= 0;
        return c.kind === "form" && ["form:text", "form:slicer", "form:timeline"].indexOf(c.id) < 0;      // a chart of figures, never a note or a filter
      }).map(function (c) { return c.id; });
    }
    // the data's own names, as the engine has them (its pages' measures, groupings with their members, months), in English and in the
    // language in use; read once a gallery
    function phAbout(k) { var e = chEng(k), A = null; if (!e || !e.about || !e.figs) return null; try { A = e.about({}, true); } catch (x) { A = null; } return A; }
    function phData() {
      var l = phLang(), out = [], seen = {};
      function nm(s) { var o = { en: String(s) }; if (l !== "en") o[l] = T(String(s)); return o; }
      function monNames(k) { var y = +k.slice(0, 4), m = +k.slice(5, 7), d = Date.UTC(y, m - 1, 15), n = []; if (!y || !m) return n;
        ["en", l].forEach(function (x) { ["long", "short"].forEach(function (f) { try { n.push(new Intl.DateTimeFormat(x, { month: f, timeZone: "UTC" }).format(d)); } catch (e) {} }); }); return n; }
      chPages().slice(0, 12).forEach(function (pg) {
        var A = phAbout(pg[0]); if (!A || !(A.measures || []).length || seen[pg[0]]) return; seen[pg[0]] = 1; var e = chEng(pg[0]), m0 = A.measures[0][0];
        out.push({ id: pg[0], name: pg[1], measures: A.measures.map(function (x) { return { k: x[0], n: nm(x[1]) }; }),
          dims: (A.dims || []).map(function (x) {
            var mem = [];
            if (x[0] !== "month") { try { mem = (e.about({ kpi: { form: "bars", m: m0, dims: [x[0]] } }).members || []).map(function (mb) { return Array.isArray(mb) ? { k: String(mb[0]), n: String(mb[1] != null ? mb[1] : mb[0]) } : { k: String(mb), n: String(mb) }; }); } catch (er) { mem = []; } }
            return { k: x[0], n: nm(x[1]), mem: mem };
          }),
          months: (A.months || []).map(function (k) { return { k: String(k), n: monNames(String(k)) }; }) });
      });
      return { pages: out };
    }
    // the description a reading gives: a living block's from its own wish, with what was read laid over it; a chart's from the reading
    function phKpi(R, kind, key) {
      var A = R.from ? phAbout(R.from) : null; if (!A) return null;
      var ms = (A.measures || []).map(function (x) { return x[0]; }), ds = (A.dims || []).map(function (x) { return x[0]; }), m = R.m && ms.indexOf(R.m) >= 0 ? R.m : ms[0], hasM = ds.indexOf("month") >= 0;
      var by = R.by.filter(function (k) { return ds.indexOf(k) >= 0; }), d;
      if (kind === "living") {
        d = BLK.wish(key, A) || { form: "bars", m: m, dims: [] }; d.m = m;
        if (key === "line") d.dims = hasM && (R.month || !by.length) ? ["month"] : by.length ? [by[0]] : d.dims;
        else if (by.length) d.dims = (key === "flow" || key === "tree") && by.length < 2 ? by.concat((d.dims || []).filter(function (k) { return by.indexOf(k) < 0; })).slice(0, 2) : by.slice(0, 2);
      } else {
        d = { form: key, m: m, dims: [] };
        if (R.month && hasM) { d.dims = ["month"]; if (by.length) d.split = by[0]; }
        else if (by.length) { d.dims = [by[0]]; if (by[1]) d.split = by[1]; }
        if (R.tg != null) d.target = R.tg;
      }
      var f = {}; Object.keys(R.f || {}).forEach(function (k) { if (ds.indexOf(k) >= 0) f[k] = R.f[k].slice(); }); if (R.per && R.per.keys.length && hasM) f.month = R.per.keys.slice();
      if (Object.keys(f).length) d.f = f;
      return d;
    }
    // the reading placed, filled exactly as read: one step of Undo; nothing more opens
    function phPlace(R, at) {
      if (!R || !R.ok || !blkCan()) return;
      var kind = R.block.id.split(":")[0], key = R.block.id.split(":")[1], cur = P.chooser.current(); if (cur) cur.close();
      if (kind === "living") {
        if (BLK.KINDS.indexOf(key) < 0) return;
        var d = phKpi(R, kind, key), seed = d ? { from: R.from, kpi: d } : blkSeed(key), ex = {};
        if (R.tg != null && BLK.TARGET[key]) ex.tg = R.tg; if (R.top != null && key === "race") ex.top = Math.max(BLK.LIM.top[0], Math.min(BLK.LIM.top[1], R.top));
        if (E.dash) { blkAdd(key, null, seed, ex); say("Placed as read: it plays as the dashboard opens. Its card changes anything."); return; }      // a tile of the dashboard (plan step LD1)
        addAt("blk", null, { bk: key, size: BLK.SIZE[key], at: at || null, blk: seed, ex: ex, said: "Placed as read: it plays in Preview. Its card changes anything." });
        return;
      }
      var from = R.from || ((chPages()[0] || [])[0]), R2 = R.from ? R : Object.assign({}, R, { from: from }), dk = from ? phKpi(R2, kind, key) : null;
      if (!dk) { say("No page has figures for a chart here."); return; }
      chPlace({ from: from, kpi: dk });
    }
    // the field's example (step CL8; the words of the old built-in pages, "cost by CoE", named nothing a person has): racing bars of the
    // first measure by the first grouping of the dashboard that is open (else of the first page a chart may read), over the months where
    // it has them, in the language in use; given only where the reader's own rule reads it whole, so what the field shows can be typed
    function phExample(l, reg) {
      var here = decodeURIComponent(location.hash.slice(1)), all = chPages(), k = (all.filter(function (p) { return p[0] === here; })[0] || all[0] || [])[0], A = k ? phAbout(k) : null;
      if (!A || !(A.measures || []).length) return "";
      function nm(s) { var o = { en: String(s) }; if (l !== "en") o[l] = T(String(s)); return o; }
      var ph = reg.phrase || {}, w = function (x) { return ((ph[l] || {})[x] || (ph.en || {})[x] || [])[0] || ""; }, cap = P.register.words("living:race", l, reg);
      var m = { k: A.measures[0][0], n: nm(A.measures[0][1]) }, ds = (A.dims || []).map(function (x) { return { k: x[0], n: nm(x[1]), mem: [] }; }), g = ds.filter(function (x) { return x.k !== "month"; })[0], mo = ds.filter(function (x) { return x.k === "month"; })[0];
      if (!cap || !g) return "";
      var text = [cap.name.toLowerCase(), w("of"), m.n[l] || m.n.en, w("by"), g.n[l] || g.n.en].concat(mo ? [w("by"), (mo.n[l] || mo.n.en).toLowerCase()] : []).join(" ");
      var R = P.phrase.read(text, { reg: reg, lang: l, data: { pages: [{ id: k, name: "", measures: [m], dims: ds, months: [] }] }, only: phOnly() });
      return R && R.ok && R.block && R.block.id === "living:race" && R.m === m.k && R.by[0] === g.k && !R.not.length ? text : "";
    }
    // the field, its short list of words, the reading in chips
    function phBox(at, told) {
      var l = phLang(), data = null, R = null, listFor = "", reg = P.register.reg;
      function opts() { if (!data) data = phData(); return { reg: reg, lang: l, data: data, only: phOnly() }; }
      var inp = el("input", { type: "text", id: "ed-ph-in", class: "ed-ph-in", maxlength: "160", autocomplete: "off", spellcheck: "false", role: "combobox", "aria-autocomplete": "list", "data-cz-first": "", "aria-expanded": "false", "aria-controls": "ed-ph-list",
        placeholder: T("Say it in a few words"), "aria-label": T("Say it in a few words") });
      var eg = phExample(l, reg); if (eg) inp.placeholder = T("For example:") + " " + eg;
      var go = el("button", { type: "button", class: "tb ed-ph-go", id: "ed-ph-go", disabled: "" }, [el("span", { text: T("Place it") })]);
      var pop = null;                                                 // the short list that stands open, the one menu (PORTAL.menu, step EN2)
      var chips = el("div", { class: "ed-ph-read", id: "ed-ph-read", role: "status", "aria-live": "polite" });
      var box = el("div", { class: "ed-phr", id: "ed-ph" }, [el("div", { class: "cz-find ed-ph-f" }, [icon(["M4 7h16", "M4 12h10", "M4 17h7"]), inp, go]), chips]);
      function shut() { if (pop) pop.shut(); }
      // a short list by what asked for it: the words that continue the field (which keeps the focus: the arrows light a word, Enter and Tab
      // take it), or a chip's choices
      function open(rows, from, kind) {
        shut(); if (!rows.length) return; var words = kind === "words";
        pop = PORTAL.menu.open({ by: from, host: box, gap: 4, cls: "ed-ph-pop", id: "ed-ph-list", role: "listbox", typed: words ? inp : null, shut: function () { pop = null; listFor = ""; },
          rows: rows.map(function (r, i) { return { role: "option", id: "ed-ph-o" + i, on: !!r.on, at: { "data-v": r.v == null ? "" : String(r.v) }, t: r.t, own: r.own, s: r.as, stay: true, fn: function () { r.fn(); } }; }) });
        listFor = kind; if (words) pop.el.addEventListener("mousedown", function (e) { e.preventDefault(); });      // a press on a word leaves the cursor in the field
      }
      var ROLE = { cap: "Block", measure: "Measure", dim: "Grouping", mem: "Member", mon: "Month" };
      var HS = [];
      function hint() {
        var hs = HS;
        if (!hs.length || document.activeElement !== inp) { if (listFor === "words") shut(); return; }
        open(hs.map(function (h) { return { t: h.t, own: h.as !== "cap", as: T(ROLE[h.as] || ""), fn: function () { take(h); } }; }), inp, "words");
      }
      function take(h) { var v = inp.value.slice(0, h.at) + h.t + " "; inp.value = v; inp.focus(); try { inp.setSelectionRange(v.length, v.length); } catch (e) {} shut(); readNow(); hint(); }
      function capName(id) { var w = P.register.words(id, l, reg); return w ? w.name : id; }
      function pageOf() { var d = opts().data; return R && R.from ? d.pages.filter(function (p) { return p.id === R.from; })[0] || null : null; }
      function lab(x) { return x ? x.n[l] || x.n.en : ""; }
      // the reading as typed; the last word still being typed (known words continue it) is not yet "not understood"
      function readNow() {
        R = inp.value.trim() ? P.phrase.read(inp.value, opts()) : null; HS = R ? P.phrase.hints(inp.value, opts()) : [];
        if (R && HS.length) { var ws = P.phrase.words(inp.value), lw = ws.length ? ws[ws.length - 1].t : ""; R.not = R.not.filter(function (w) { return w !== lw; }); }
        paint();
      }
      // the reading in chips: what it is, then its value; each opens its short list
      function chip(part, role, val, own, rows) {
        var b = el("button", { type: "button", class: "cz-c cz-chip ed-ph-c", "data-part": part, "aria-haspopup": "listbox" }, [el("i", { text: T(role) }), el("span", { text: val, translate: own ? "no" : null }), icon(IC.chev)]);
        b.setAttribute("aria-label", colon(T(role), val));
        b.addEventListener("click", function () { if (listFor === part) { shut(); return; } open(rows(), b, part); });
        return b;
      }
      function changed(fn) { return function () { fn(); shut(); paint(); var c = chips.querySelector("[data-part]"); if (c) c.focus(); }; }
      function paint() {
        chips.textContent = ""; go.disabled = !(R && R.ok);
        if (told) told(R);
        if (!R) return;
        var pg = pageOf(), dims = pg ? pg.dims.filter(function (x) { return x.k !== "month"; }) : [], hasM = !!pg && (pg.months || []).length > 1;
        if (R.block) {
          var cur = R.block.id, others = R.block.alts.concat(BLK.KINDS.map(function (k) { return "living:" + k; })).filter(function (id, i, a) { return id !== cur && a.indexOf(id) === i && phOnly().indexOf(id) >= 0; });
          chips.appendChild(chip("block", /^form:/.test(cur) ? "Chart" : "Block", capName(cur), true, function () {
            return [cur].concat(others).map(function (id) { return { t: capName(id), own: true, on: id === cur, fn: changed(function () { R.block = { id: id, alts: [cur].concat(R.block.alts).filter(function (x) { return x !== id; }), how: "named" }; R.ok = true; }) }; });
          }));
        }
        if (pg) {
          var mx = pg.measures.filter(function (x) { return x.k === R.m; })[0];
          chips.appendChild(chip("m", "Measure", mx ? lab(mx) : T("Its first measure"), !!mx, function () { return pg.measures.map(function (x) { return { t: lab(x), own: true, on: x.k === R.m, fn: changed(function () { R.m = x.k; }) }; }); }));
          var gl = R.by.length ? R.by : [""];
          gl.forEach(function (g, i) {
            var gx = dims.filter(function (x) { return x.k === g; })[0];
            chips.appendChild(chip("by" + i, "By", gx ? lab(gx) : T("As the block wishes"), !!gx, function () {
              return [{ t: T("As the block wishes"), on: !g, fn: changed(function () { R.by.splice(i, 1); }) }].concat(dims.map(function (x) { return { t: lab(x), own: true, on: x.k === g, fn: changed(function () { var b2 = R.by.slice(); b2[i] = x.k; R.by = b2.filter(function (y, j) { return y && b2.indexOf(y) === j; }); }) }; }));
            }));
          });
          if (hasM) chips.appendChild(chip("mo", "Over", R.month ? T("The months") : T("All months at once"), false, function () {
            return [{ t: T("The months"), on: R.month, fn: changed(function () { R.month = true; }) }, { t: T("All months at once"), on: !R.month, fn: changed(function () { R.month = false; }) }];
          }));
          if (hasM) {
            var ks = pg.months.map(function (x) { return x.k; }), years = ks.map(function (k) { return k.slice(0, 4); }).filter(function (y, i, a) { return a.indexOf(y) === i; });
            var perSaid = !R.per ? T("All months") : R.per.kind === "last" ? T("The last " + R.per.n + " months") : R.per.kind === "year" ? R.per.y : R.per.keys.map(function (k) { return (pg.months.filter(function (x) { return x.k === k; })[0] || { n: [k] }).n[l === "en" ? 0 : 2] || k; }).join(", ");
            chips.appendChild(chip("per", "When", perSaid, !!R.per && R.per.kind !== "last", function () {
              return [{ t: T("All months"), on: !R.per, fn: changed(function () { R.per = null; }) }].concat(years.map(function (y) { return { t: y, own: true, on: !!R.per && R.per.kind === "year" && R.per.y === y, fn: changed(function () { R.per = { kind: "year", y: y, keys: ks.filter(function (k) { return k.slice(0, 4) === y; }) }; }) }; }),
                [3, 6, 12].filter(function (n) { return n < ks.length; }).map(function (n) { return { t: T("The last " + n + " months"), on: !!R.per && R.per.kind === "last" && R.per.n === n, fn: changed(function () { R.per = { kind: "last", n: n, keys: ks.slice(-n) }; }) }; }));
            }));
          }
          Object.keys(R.f || {}).forEach(function (k) {
            var dx = dims.filter(function (x) { return x.k === k; })[0], mem = dx ? dx.mem : [], nmOf = function (v) { var mm = mem.filter(function (x) { return x.k === v; })[0]; return mm ? mm.n : v; };
            chips.appendChild(chip("f-" + k, "Only", R.f[k].map(nmOf).join(", "), true, function () {
              return [{ t: T("All of them"), fn: changed(function () { delete R.f[k]; }) }].concat(mem.slice(0, 12).map(function (x) { return { t: x.n, own: true, on: R.f[k].indexOf(x.k) >= 0, fn: changed(function () { R.f[k] = [x.k]; }) }; }));
            }));
          });
        }
        if (R.tg != null) chips.appendChild(chip("tg", "Target", String(R.tg), true, function () { return [{ t: String(R.tg), own: true, on: true, fn: changed(function () {}) }, { t: T("No target"), fn: changed(function () { R.tg = null; }) }]; }));
        if (R.top != null) chips.appendChild(chip("top", "Bars", String(R.top), true, function () { return [3, 5, 6, 8, 10, 12].map(function (n) { return { t: String(n), own: true, on: n === R.top, fn: changed(function () { R.top = n; }) }; }); }));
        var note = el("p", { class: "ed-ph-say" });
        if (R.not.length) note.appendChild(el("span", { class: "ed-ph-not" }, [el("span", { text: colon(T("Not understood"), "") }), el("b", { text: R.not.join(", "), translate: "no" })]));
        note.appendChild(el("span", { text: !R.block ? T("No block was named, so nothing would be placed.") : R.block.how === "suggested" ? T("No block was named: one is suggested from your words. Enter places it.") : T("Enter or Place it places it, filled as read.") }));
        chips.appendChild(note);
      }
      chips.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0; if (!d) return;
        e.preventDefault(); e.stopPropagation(); var cs = Array.prototype.slice.call(chips.querySelectorAll("[data-part]")), i = cs.indexOf(document.activeElement); if (cs.length) cs[Math.max(0, Math.min(cs.length - 1, i + d))].focus();
      });
      inp.addEventListener("input", function () { readNow(); hint(); });
      inp.addEventListener("focus", function () { if (!HS.length && inp.value.trim()) HS = P.phrase.hints(inp.value, opts()); hint(); });
      inp.addEventListener("blur", function () { setTimeout(function () { if (listFor === "words" && document.activeElement !== inp) shut(); }, 120); });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); shut(); if (R && R.ok) phPlace(R, at); else say(inp.value.trim() ? "No block was named, so nothing would be placed." : "Type a few words first."); }
      });
      go.addEventListener("click", function () { if (R && R.ok) phPlace(R, at); });
      return box;
    }
