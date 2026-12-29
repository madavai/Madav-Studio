  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: lang
  uses head.js: hosts
  uses views.js: I18N_SRC
  uses slides.js: FILE, tabKept, TABS, tabText
  */
  // ---- languages (the owner ticked "languages"): English, French and Spanish (the owner removed Portuguese), chosen in Settings and kept in the
  // browser (portal.lang). What is translated is the portal's own interface: the bar, the windows, the names of filters, measures
  // and charts, the months. **One fixed word list, no model**: a text is translated only when it stands in the list word for
  // word (or fits one of its patterns, such as "Download <name>"), so a name from the data, a figure or a text the owner wrote on
  // a page is never touched. The pages keep drawing in English; a watcher on each page puts the listed words into the language
  // as they appear and remembers the English (I18N_SRC), so switching back restores every word. A new text of the interface is
  // added to WORDS; one that is missing simply stays English. Figures keep their English form (1,234.50).
  var LANG_KEY = "portal.lang", LANGS = [["en", "English"], ["fr", "Français"], ["es", "Español"]], LX = { fr: 1, es: 2 }, lang = "en", DICT = {}, SPOKEN = Object.create(null), watched = [];
  var MONS = { Jan: ["janv.", "ene"], Feb: ["févr.", "feb"], Mar: ["mars", "mar"], Apr: ["avr.", "abr"], May: ["mai", "may"], Jun: ["juin", "jun"], Jul: ["juil.", "jul"], Aug: ["août", "ago"], Sep: ["sept.", "sep"], Oct: ["oct.", "oct"], Nov: ["nov.", "nov"], Dec: ["déc.", "dic"] };
  ["janvier enero", "février febrero", "mars marzo", "avril abril", "mai mayo", "juin junio", "juillet julio", "août agosto", "septembre septiembre", "octobre octubre", "novembre noviembre", "décembre diciembre"].forEach(function (x, i) {
    MONS["January February March April May June July August September October November December".split(" ")[i]] = x.split(" ");
  });
  // the list and its frames come after the first screen (step SZ1): shell/languages.js, the script `shell-words`, hands them in by `give`
  var WORDS = [], PATS = [], NT = 0, moreT = 0;      // moreT: what stands is spoken once more after the words parts hand in later (`more`)
  var TO = { fr: "à", es: "a" };
  // The company's own words (Settings > Your company, "Words of your trade"): an entry or a frame of the lists above that names
  // the trade writes {coe}, {chr+}... and is read in the company's words, in English and in the language chosen.
  function TW(t, l) { return t && t.indexOf("{") >= 0 ? PORTAL.words(t, l) : t; }
  // A text is looked up whole, then as parts joined by " · " (each part through the list), then against the patterns. A pattern
  // puts the parts it holds through the list too (up to four levels down), so "CHRs deployed, Jan to Nov 2026" is the frame
  // "<caption>, <period>" round two entries. Its third element: true, at least one part translated; "all", every part that has
  // words in it translated (a name from the data never stands in English inside a French frame); "m", one form per language with
  // the months put in; "name", its part is a name, as is every part between quotation marks: the list's own word for it, else as it is
  // written, never a frame laid on it ("Renamed: Discount, month par mois", step FX20); "own", or in quotation marks, its part is what a
  // person named (a dashboard "Overview", step FX26): as it is written, but for the few names the app gives itself (`GIVEN`) and its own templates'. A number: that part alone is what a person named ("The version of 3 août, 10:20 is back: Region"). A pattern that does not fit leaves the text to the next one. Fixed rules only, no model.
  // several sentences in one text (a tile's notes, step FX15): each through the list by itself, and only where every one of them is known
  var SAID = /\. (?=[A-Z\uE000-\uE0FF]|\d+ values? (?:of its filter|it leaves out) )/g;      // (how many values are not in this data begins with its figure, step R-Filter-1)
  function tSaid(s) {
    if (s.length > 900 || s.search(SAID) < 0) return null;
    var out = []; return s.replace(SAID, ".\n").split("\n").every(function (x) { var t = tOne(x, 1); out.push(t); return t != null; }) ? out.join(" ") : null;
  }
  var MONTH1 = /^(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?:uary|ruary|ch|il|e|y|ust|tember|ober|ember)?\b/;      // a month is written small in French and Spanish, but where it begins a sentence ("déc. 1,212", step LN1)
  function tEnd(s, out) {
    out = out.replace(/([^.])\.\.(?!\.)/g, "$1.");                         // "jusqu'en nov.." -> "nov."
    return /^[A-Z]/.test(s) && /^[a-zà-ÿ]/.test(out) && (/\.$/.test(s) || !MONTH1.test(s)) ? out.charAt(0).toUpperCase() + out.slice(1) : out;   // a sentence starts with a capital
  }
  // the person's own words (step FX26, decision 5870): a place that draws data (the engine: kpihost.js) says once whose words stand in it,
  // `PORTAL.shell.lang.own(node, words)`: `words()` gives what stands there as it is written, a Set of the members, the columns' names and
  // the names typed. Under that node such a word is never put through the app's list, whole or as a part of a frame: in a frame it counts
  // as known, so "Goal by month" is "Goal par mois". The nearest place counts (a chart of another page brings its own words); an element
  // that carries translate="yes" holds the app's own words again, whatever a column is called
  var OWNS = typeof WeakMap === "function" ? new WeakMap() : null, WHOSE = null;
  function ownAt(at) { for (var n = at; n && OWNS; n = n.parentNode || n.host) { if (n.nodeType === 1 && n.getAttribute("translate") === "yes") return null; var w = OWNS.get(n); if (w && (!w.self || n === at)) return w; } return null; }
  function inOwn(w, fn) { var was = WHOSE; WHOSE = w ? w() : null; try { return fn(); } finally { WHOSE = was; } }
  // the names the app gives a thing until a person names it: these alone are the app's own words where a name stands
  var GIVEN = /^(?:Main|Standard|Your documents|(?:New|Blank|Untitled|My) (?:slide|slides|presentation|dashboard|folder|section|theme|data source|figures|view|shape)|Slide)(?: \d+)?$/;
  // what a tile keeps by a filter of its own, a column and its values, one or several (step FL1b): "Only Region: North · Month: Jan 2025, whatever the page's filters say.".
  // Every part by itself, the app's words ("Month", "3 months", "all but") put through the list and a person's own as they are written; never left in English for holding
  // none of the app's
  var ONLY = /^Only ([^:]+: .+?)(, whatever the page's filters say)?(\.?)$/, ONLYS = { fr: ["Seulement ", " : ", ", quels que soient les filtres de la page"], es: ["Solo ", ": ", ", digan lo que digan los filtros de la página"] };
  function mine2(v) { return !!WHOSE && (hers(v) || v.split(", ").some(function (x, i, l) { return i > 0 && hers(l.slice(0, i).join(", ")) && hers(l.slice(i).join(", ")); })); }      // one name, or two beside each other, a comma in either
  function tOnly(s, depth) {
    var m = ONLY.exec(s), w = ONLYS[lang]; if (!m || !w) return null;
    var parts = m[1].split(" \u00b7 ").map(function (b) { var i = b.indexOf(": "); return i < 0 ? null : [b.slice(0, i), b.slice(i + 2)]; }); if (parts.some(function (p) { return !p; })) return null;
    if (s.search(SAID) >= 0 && !parts.every(function (p) { return p[1].search(SAID) < 0 || mine2(p[1]); })) return null;      // two sentences, but for a name that holds a full stop ("St. Ives")
    var say = function (x) { var t = tOne(x, depth + 1); return t == null ? x : t; };
    var val = function (v) {      // "3 months", "3 region values", "3 chosen": how many it keeps; else each of its names, else the whole of it
      var n = /^([\d,]+) (months|chosen|(?:.+ )?values)$/.exec(v), l = v.split(", ").map(function (x) { return tOne(x, depth + 1); }), t;
      if (n) return n[1] + " " + { fr: ["mois", "choisis", "valeurs"], es: ["meses", "elegidos", "valores"] }[lang][n[2] === "months" ? 0 : n[2] === "chosen" ? 1 : 2];
      if (l.every(function (x) { return x != null; })) return l.join(", "); t = tOne(v, depth + 1); return t != null ? t : v.split(", ").map(say).join(", ");
    };
    return w[0] + parts.map(function (p) { return say(p[0]) + w[1] + (mine2(p[1]) ? p[1] : val(p[1])); }).join(" \u00b7 ") + (m[2] ? w[2] : "") + m[3];
  }
  // a sentence of the app's own that is read only where it stands (`PLACED` of shell/languages.js, each with its place): `AT`, the place in hand, none for a
  // hover, a name or a part of a sentence. So no frame of a scale is ever laid on a name that reads like it, wherever the name is shown (step WO1)
  var PLACED = [], PLACES = "", AT = null;
  function inPlace(n, fn) { var was = AT; AT = n && PLACES && n.matches && n.matches(PLACES) ? n : null; try { return fn(); } finally { AT = was; } }
  function tPlaced(s, depth) {
    for (var i = 0, p, m; i < PLACED.length; i++) {
      p = PLACED[i]; m = p[0].exec(s); if (!m || !AT.matches(p[2])) continue;
      return tEnd(s, inPlace(null, function () { return p[1][LX[lang] - 1].replace(/\$(\d)/g, function (_, n) { var t = tOne(m[+n], depth + 1); return t != null ? t : m[+n]; }); }));
    }
    return null;
  }
  // a person's name of several words is one thing to every frame: before a sentence is looked up each such name in it is held by one sign no text holds (`names`), and written back as
  // it was once the sentence is said (`tHeld`). So no frame cuts through one, wherever it stands and however many there are: "Choose the colour of Sales by month" is "Choisir la couleur
  // de Sales by month", "Sales by month by month" is "Sales by month par mois" (steps HF11 and LN1, F580, F624)
  var HELD = /[\uE000-\uE0FF]/g, HOLDS = /^[\uE000-\uE0FF]$/, HEDGE = /^[“‘«("']+|[”’»)"'.,;:!?…]+$/g;
  function hers(x) { return !!WHOSE && (HOLDS.test(x) || WHOSE.has(x)); }
  function named(x) { return WHOSE.has(x) && !(/ values$/.test(x) && WHOSE.has(x.slice(0, -7))); }      // a name a person gave; "country values" is the app's word on one, "country"
  function names(s) {
    if (s.length > 900 || s.search(HELD) >= 0) return null; var w = s.split(" "), n = w.length, out = [], held = [], i = 0, j, x, y; if (n < 2) return null;
    for (; i < n; i++) {
      for (j = Math.min(n, i + 24); j > i + 1; j--) { x = w.slice(i, j).join(" "); y = named(x) ? x : x.replace(HEDGE, ""); if (y.indexOf(" ") > 0 && named(y)) break; }
      if (j > i + 1 && held.length < 200) { out.push(x.replace(y, function () { return String.fromCharCode(0xE000 + held.push(y) - 1); })); i = j - 1; } else out.push(w[i]);
    }
    return held.length ? { s: out.join(" "), of: held } : null;
  }
  function tHeld(h) { var t = tOne(h.s); return t == null ? null : t.replace(HELD, function (c) { return h.of[c.charCodeAt(0) - 0xE000]; }); }
  function tOne(s, depth) {
    var here = AT ? tPlaced(s, depth || 0) : null; if (here != null) return here;
    if (hers(s)) return s;
    if (WHOSE) { var of = /^(.+) [^\sA-Za-z]*\d[^\sA-Za-z]*$/.exec(s); if (of && hers(of[1])) return s; }      // a column's name with its figure ("Open 10"): never the frame of a button (F217)
    if (WHOSE) { var un = /^[^\sA-Za-z]*\d[^\sA-Za-z]* (.+)$/.exec(s); if (un && (HOLDS.test(un[1]) || named(un[1]))) return s; }      // a figure with what is counted, by a column's name ("395 sales by month", step HF11)
    if (Object.prototype.hasOwnProperty.call(DICT, s)) return DICT[s];
    if (WHOSE && !depth && s.indexOf(" ") > 0) { var held = names(s); if (held) return tHeld(held); }
    if (!depth && SPOKEN[s] === 1) return null;      // said in the reader's language already by whoever drew it: never a frame laid on it ("Part du total" became "Total Part du", step WO1)
    depth = depth || 0; var only = s.charCodeAt(0) === 79 ? tOnly(s, depth) : null; if (only != null) return only;
    if ((s.length > 170 && !long(s)) || depth > 6) return depth ? null : tSaid(s);
    if (s.indexOf(" · ") > 0) {
      var any0 = false, bits = s.split(" · ").map(function (b) { var t = tOne(b, depth + 1); if (t != null) any0 = true; return t != null ? t : b; });
      if (any0 || !/\.$/.test(s)) return any0 ? bits.join(" · ") : null;      // a note may hold the parts of a filter
    }
    for (var i = 0; i < PATS.length; i++) {
      if (i === NT && s.search(SAID) >= 0) return depth ? null : tSaid(s);
      var m = PATS[i][0].exec(s); if (!m) continue; var f = PATS[i][1], ix = LX[lang] - 1, need = PATS[i][2];
      if (typeof f === "string" || need === "m") {
        var tpl = TW(typeof f === "string" ? f : f[ix], lang), one = tpl.replace(/m(\d)/g, function (_, n) { return MONS[m[+n]][ix]; }).replace(/\$(\d)/g, function (_, n) { return m[+n]; });
        return typeof f === "string" ? one.replace(" to ", " " + TO[lang] + " ") : /\.$/.test(s) ? tEnd(s, one) : one;
      }
      var any = false, all = true, out = TW(f[ix], lang).replace(/\$(\d)/g, function (_, n, at, fr9) {
        var c = m[+n] == null ? "" : m[+n], nm = need === "name", mine = need === "own" || need === +n || (/«\s?$/.test(fr9.slice(0, at)) && !/the template \S*$/.test(s.slice(0, s.indexOf(c)))), inner = hers(c) ? c : mine && !GIVEN.test(c) ? null : nm || mine ? given(c) : depth >= 6 ? null : tOne(c, depth + 1);
        if (inner != null) any = true; else if (/[A-Za-z]{2}/.test(c)) all = false;
        return inner != null ? inner : c;
      });
      if ((need === true && !any) || (need === "all" && !all)) continue;     // not this frame: try the next one
      return tEnd(s, out);
    }
    return /\.$/.test(s) && Object.prototype.hasOwnProperty.call(DICT, s.slice(0, -1)) ? DICT[s.slice(0, -1)] + "." : null;      // a name of the list as a sentence of a note
  }
  // a name of the list, and the view a dashboard keeps by itself, with its number ("My view 2", step WO1)
  function given(c) { var h = Object.prototype.hasOwnProperty, m = h.call(DICT, c) ? null : /^(My view)( \d+)$/.exec(c); return h.call(DICT, c) ? DICT[c] : m && h.call(DICT, m[1]) ? DICT[m[1]] + m[2] : null; }
  // a line of several parts in a place of the app's own is read part by part however long its figures make it (a forecast's, step WO1)
  function long(s) { return !!AT && s.length <= 900 && s.indexOf(" · ") > 0; }
  function tFull(s) { var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s), t = m[2] ? tOne(m[2]) : null; return t == null ? null : m[1] + t + m[3]; }
  var TATTR = ["title", "aria-label", "placeholder"];
  function trText(n) { inOwn(lang === "en" ? null : ownAt(n), function () { inPlace(lang === "en" ? null : n.parentElement, function () { trText0(n); }); }); }
  function trAttr(e, a) { if (e.getAttribute) inOwn(lang === "en" ? null : ownAt(e), function () { trAttr0(e, a); }); }
  function trText0(n) {
    var cur = n.nodeValue, en = I18N_SRC.get(n);
    if (en != null && n._tr === cur) { if (lang === "en") { I18N_SRC.delete(n); n._tr = null; n.nodeValue = en; return; } var t0 = tFull(en); if (t0 == null) { I18N_SRC.delete(n); n._tr = null; n.nodeValue = en; } else if (t0 !== cur) { n._tr = t0; n.nodeValue = t0; } return; }
    I18N_SRC.delete(n); n._tr = null; if (lang === "en" || !cur || (cur.length > 170 && !long(cur) && cur.search(SAID) < 0 && !Object.prototype.hasOwnProperty.call(DICT, cur.trim()))) return;      // a long text only when the list has it word for word
    var t = tFull(cur); if (t != null && t !== cur) { I18N_SRC.set(n, cur); n._tr = t; n.nodeValue = t; }
  }
  // what a mark of a chart says to a screen reader is put together of its name and its lines (`_says`, PORTAL.kpiHost.card): each part through the list by
  // itself, as the card over the mark says them, never one frame laid over all of it (step HF11, F580)
  function tSays(e, a, s) {
    var w = a === "aria-label" && e._says, any = false, flat = function (x) { return Array.isArray(x) ? x.join("") : String(x); }; if (!w || flat(w[0]) + ": " + w.slice(1).map(flat).join(", ") !== s) return s.length > 170 && s.search(SAID) < 0 && !Object.prototype.hasOwnProperty.call(DICT, s) ? null : tOne(s);
    var say = function (x) { return [].concat(x).map(function (p) { var t = tFull(String(p)); if (t != null && t !== p) any = true; return t == null ? p : t; }).join(""); };
    var out = say(w[0]) + (lang === "fr" ? "\u00a0: " : ": ") + w.slice(1).map(say).join(", "); return any ? out : null;
  }
  function trAttr0(e, a) {
    var cur = e.getAttribute(a); if (cur == null) return; var keep = e._en || (e._en = {}), was = keep[a];
    if (was && was[1] === cur) { if (lang === "en") { delete keep[a]; e.setAttribute(a, was[0]); return; } var t0 = tSays(e, a, was[0].trim()); if (t0 == null) { delete keep[a]; e.setAttribute(a, was[0]); } else if (t0 !== cur) { was[1] = t0; e.setAttribute(a, t0); } return; }
    delete keep[a]; if (lang === "en") return;
    var t = tSays(e, a, cur.trim()); if (t != null && t !== cur) { keep[a] = [cur, t]; e.setAttribute(a, t); }
  }
  function trTree(node) {
    if (node.nodeType === 3) { var pe = node.parentNode; if (!pe || !/^(SCRIPT|STYLE|TEXTAREA)$/.test(pe.nodeName)) trText(node); return; }
    if (node.nodeType !== 1 && node.nodeType !== 11) return;
    if (node.nodeType === 1) { if (/^(SCRIPT|STYLE)$/.test(node.nodeName) || node.isContentEditable || node.getAttribute("translate") === "no") return; for (var i = 0; i < TATTR.length; i++) if (node.hasAttribute(TATTR[i])) trAttr(node, TATTR[i]); if (node.nodeName === "TEXTAREA") return; }      // a field of text: its hint, never what is written in it
    for (var c = node.firstChild; c; c = c.nextSibling) trTree(c);
  }
  // a node that changes or comes inside the user's own words (translate="no") or inside words being written (contenteditable) is left
  // as it is, as trTree leaves them when it walks down to them: words typed on a canvas in French are never turned into other words
  function held(n) { var e = n && n.parentElement; return !!e && (e.isContentEditable || !!(e.closest && e.closest('[translate="no"]'))); }
  function watch(rootNode) {
    if (!rootNode || watched.indexOf(rootNode) >= 0) return; watched.push(rootNode);
    new MutationObserver(function (list) {
      if (lang === "en") return;
      for (var i = 0; i < list.length; i++) { var r = list[i]; if (r.type === "characterData") { if (!held(r.target)) trTree(r.target); } else if (r.type === "attributes") { if (r.target.getAttribute("translate") !== "no" && !held(r.target)) trAttr(r.target, r.attributeName); } else for (var j = 0; j < r.addedNodes.length; j++) if (!held(r.addedNodes[j])) trTree(r.addedNodes[j]); }
    }).observe(rootNode, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: TATTR });
  }
  function speak1(w) { var t = TW(w[LX[lang]], lang); DICT[TW(w[0], "en")] = t; SPOKEN[t] = 1; }
  function dictNow() { DICT = {}; SPOKEN = Object.create(null); SPN = 0; if (LX[lang]) WORDS.forEach(speak1); }
  // what a screen was given in the reader's language (`t`), or put together itself with a name in it ("Mesure : Sales by month"), is said: no frame is laid on it again as
  // the watcher meets it (step LN1). A few thousand at the most: then the list begins anew
  var SPN = 0; function said(s) { s = String(s); if (lang === "en" || SPOKEN[s] === 1) return s; if (++SPN > 6000) { var l = {}; Object.keys(DICT).forEach(function (k) { l[DICT[k]] = 1; }); SPOKEN = Object.assign(Object.create(null), l); SPN = 1; } SPOKEN[s] = 1; return s; }
  // a sentence a place says itself in the reader's language (a chart's notice, its month and its figure in it) hands how: it is said now, and again as the language is changed (F566)
  function told(n, say) { n._told = say; n.setAttribute("data-told", ""); say(); return n; }
  function toldAgain(r) { if (r && r.querySelectorAll) Array.prototype.forEach.call(r.querySelectorAll("[data-told]"), function (n) { if (n._told) try { n._told(); } catch (e) {} }); }
  // a drawing copied node by node keeps whose words stand in it, and what each text says in English
  function like(copy, of) {
    var w = OWNS && OWNS.get(of), en = of.nodeType === 3 ? I18N_SRC.get(of) : null, a, b; if (w) OWNS.set(copy, w); if (en != null && of._tr === copy.nodeValue) { I18N_SRC.set(copy, en); copy._tr = of._tr; } if (of._en) copy._en = JSON.parse(JSON.stringify(of._en)); if (of._says) copy._says = of._says;
    for (a = copy.firstChild, b = of.firstChild; a && b; a = a.nextSibling, b = b.nextSibling) like(a, b); return copy;
  }
  // the lists have come: before what a part read earlier handed in (`more`, in the one file); a language chosen or kept before is spoken now
  function langGive(words, frames, nt, placed) { PLACED = placed || []; PLACES = PLACED.map(function (p) { return p[2]; }).join(","); WORDS = words.concat(WORDS); PATS = frames.concat(PATS); NT = nt; BYL = {}; if (lang === "en") return; dictNow(); watched.forEach(function (r) { toldAgain(r); trTree(r); }); }      // (what a place said itself before the words had come is said again with them: a chart's notice kept "Oct", step FF3)
  function langSet(l, quiet) {
    if (!LX[l] && l !== "en") l = "en"; lang = l; dictNow();
    document.documentElement.setAttribute("lang", l);
    if (!quiet) try { if (l === "en") localStorage.removeItem(LANG_KEY); else localStorage.setItem(LANG_KEY, l); } catch (e) {}
    watch(document.body); Object.keys(hosts).forEach(function (k) { if (hosts[k].shadowRoot) watch(hosts[k].shadowRoot); });
    watched.forEach(function (r) { toldAgain(r); trTree(r); });
  }
  // a word of the list in any of the three languages, whatever the language in use (plan step SH2: a shape's names handed to the
  // shape reader in English, French and Spanish); a word the list does not hold is given back as it is
  var BYL = {};
  function wordIn(s, l) { s = String(s); if (!LX[l]) return s; if (!BYL[l]) { BYL[l] = {}; WORDS.forEach(function (w) { BYL[l][TW(w[0], "en")] = TW(w[LX[l]], l); }); } return Object.prototype.hasOwnProperty.call(BYL[l], s) ? BYL[l][s] : s; }
  // a day in the reader's language, as a cover, a footer and About write it ("24 décembre 2026"): one maker (F251). `d`: a day, none: today
  function dayOf(d) { return (d || new Date()).toLocaleDateString({ fr: "fr-FR", es: "es-ES" }[lang] || "en-GB", { day: "numeric", month: "long", year: "numeric" }); }
  PORTAL.shell.lang = { list: LANGS, give: langGive, now: function () { return lang; }, day: dayOf, set: langSet, root: function (r) { if (lang !== "en") { watch(r); trTree(r); } }, own: function (n, words) { if (OWNS && n) OWNS.set(n, words); return n; },
    // where a thing's name stands (a dashboard called "Overview"), one or a list of them, alone or in a sentence, on hover too; a name the app gave by itself is the app's word.
    // `self`: on the thing itself alone, not on what stands in it (a panel that says its column's name to a screen reader)
    named: function (n, name, self) { var l = [].concat(name).map(String).filter(function (x) { return x && !GIVEN.test(x); }); return !l.length ? n : (function () { var w = function () { return { has: function (s) { return l.indexOf(s) >= 0; } }; }; w.self = !!self; return PORTAL.shell.lang.own(n, w); })(); },
    t: function (s, at) { return lang === "en" ? s : inOwn(at === true ? function () { return PORTAL.kpiHost && PORTAL.kpiHost.words ? PORTAL.kpiHost.words() : null; } : at ? ownAt(at) : null, function () { var r = tFull(String(s)); return r == null ? s : said(r); }); }, word: wordIn, said: said, say: function (s, names) { var l = [].concat(names).map(String); return lang === "en" ? s : inOwn(function () { return { has: function (x) { return l.indexOf(x) >= 0 && !GIVEN.test(x); } }; }, function () { var r = tFull(String(s)); return r == null ? s : said(r); }); },      // `say`: a sentence with a person's names in it, said now
      told: told, like: like, plain: function (n) { var c = n && n.firstChild, e = c && I18N_SRC.get(c); return e != null && c._tr === c.nodeValue ? e : n ? n.textContent : ""; },      // `at`: where it will stand, so the person's own words in it stay; true: a word that may be a column's or a member's, wherever it is listed
    more: function (l, frames) { l.forEach(function (w) { WORDS.push(w); if (LX[lang]) speak1(w); }); if (frames) PATS = PATS.concat(frames); BYL = {}; if (lang !== "en" && !moreT) moreT = setTimeout(function () { moreT = 0; watched.forEach(trTree); }, 0); } };      // the words of a part read after the first screen, handed in as it is read (step TE3)
  try { var l0 = FILE ? "" : localStorage.getItem(LANG_KEY); if (LX[l0]) { langSet(l0, true); if (PORTAL.late.due("shell-words")) { document.documentElement.setAttribute("data-unsaid", ""); PORTAL.late.of("shell-words").then(function () { document.documentElement.removeAttribute("data-unsaid"); }); } } else if (l0) localStorage.removeItem(LANG_KEY); } catch (e) {}   // a language no longer offered (Portuguese) is English again
  // Notes for the speaker, one text per page: kept in this browser, carried by a file, shown while presenting (present.js)
  var NT_KEY = "portal.notes", notes = {};
  try { var nt0 = FILE ? (JSON.parse(document.getElementById("fp-data").textContent || "{}").notes) : JSON.parse(localStorage.getItem(NT_KEY) || "{}"); if (nt0 && typeof nt0 === "object") Object.keys(nt0).slice(0, 200).forEach(function (k) { if (typeof nt0[k] === "string" && nt0[k].trim()) notes[k] = nt0[k].slice(0, 4000); }); } catch (e) {}
  // both are held by every tab and joined as another tab changes them, by their places (step HF6, point F418; decision 6067)
  function tabWords(key, most, now, take) { var clean = function (v) { var o = {}; if (v && typeof v === "object" && !Array.isArray(v)) Object.keys(v).slice(0, 200).forEach(function (k) { if (typeof v[k] === "string" && v[k].trim()) o[k] = v[k].slice(0, most); }); return o; }; if (!FILE) tabKept(key, tabText(key), { now: now, clean: clean, take: function (v) { take(clean(v)); } }); }
  tabWords(NT_KEY, 4000, function () { return notes; }, function (v) { notes = v; });
  PORTAL.shell.notes = { get: function (id) { return notes[id] || ""; }, all: function () { return JSON.parse(JSON.stringify(notes)); }, can: function () { return !FILE; },
    set: function (id, text) { text = String(text || "").slice(0, 4000); if (text.trim()) notes[id] = text; else delete notes[id]; if (!FILE) TABS.keep(NT_KEY); },
    // whether they go into a downloaded page and a presentation file (step SF2): off until switched on in the Download window, then as this device had it; asked by every writer
    files: function (v) { try { if (v === true) localStorage.setItem("portal.file-notes", "1"); else if (v === false) localStorage.removeItem("portal.file-notes"); return localStorage.getItem("portal.file-notes") === "1"; } catch (e) { return false; } } };
  // The story: a caption per page that everyone sees under its slide (present.js): kept in this browser, carried by a file
  var ST_KEY = "portal.story", story = {};
  try { var st0 = FILE ? (JSON.parse(document.getElementById("fp-data").textContent || "{}").story) : JSON.parse(localStorage.getItem(ST_KEY) || "{}"); if (st0 && typeof st0 === "object") Object.keys(st0).slice(0, 200).forEach(function (k) { if (typeof st0[k] === "string" && st0[k].trim()) story[k] = st0[k].slice(0, 300); }); } catch (e) {}
  tabWords(ST_KEY, 300, function () { return story; }, function (v) { story = v; });
  PORTAL.shell.story = { get: function (id) { return story[id] || ""; }, all: function () { return JSON.parse(JSON.stringify(story)); }, can: function () { return !FILE && !(PORTAL.shell.viewer && PORTAL.shell.viewer()); },
    set: function (id, text) { text = String(text || "").replace(/\s+/g, " ").slice(0, 300); if (text.trim()) story[id] = text; else delete story[id]; if (!FILE) TABS.keep(ST_KEY); } };
