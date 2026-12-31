  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: lang
  uses head.js: hosts
  uses views.js: I18N_SRC
  uses slides.js: FILE
  */
  // ---- languages (the owner ticked "languages"): English, French and Spanish (the owner removed Portuguese), chosen in Settings and kept in the
  // browser (portal.lang). What is translated is the portal's own interface: the bar, the windows, the names of filters, measures
  // and charts, the months. **One fixed word list, no model**: a text is translated only when it stands in the list word for
  // word (or fits one of its patterns, such as "Download <name>"), so a name from the data, a figure or a text the owner wrote on
  // a page is never touched. The pages keep drawing in English; a watcher on each page puts the listed words into the language
  // as they appear and remembers the English (I18N_SRC), so switching back restores every word. A new text of the interface is
  // added to WORDS; one that is missing simply stays English. Figures keep their English form (1,234.50).
  // How a text is said (the list, its frames, how a sentence is taken apart) stands in shell-speak-rules.js (step 37); what is asked of it here goes through the bridge. It is
  // handed the language in use and the company's own words (Settings > Your company, "Words of your trade"); here stand the pages: which text is where, and whose words it is
  var HOWSAID = PORTAL.cutShellSpeakRules, LANG_KEY = "portal.lang", LANGS = HOWSAID.LANGUAGES, LX = HOWSAID.LANGUAGE_AT, lang = "en", watched = [], moreT = 0;      // moreT: what stands is spoken once more after the words parts hand in later (`more`)
  var SPEAK = HOWSAID.speaker({ now: function () { return lang; }, words: function (t, l) { return PORTAL.words(t, l); } });
  // the list and its frames come after the first screen (step SZ1): shell/languages.js, the script `shell-words`, hands them in by `give` (shell-words.js)
  // the person's own words (step FX26, decision 5870): a place that draws data (the engine: kpihost.js) says once whose words stand in it,
  // `PORTAL.shell.lang.own(node, words)`: `words()` gives what stands there as it is written, a Set of the members, the columns' names and
  // the names typed. Under that node such a word is never put through the app's list, whole or as a part of a frame: in a frame it counts
  // as known, so "Goal by month" is "Goal par mois". The nearest place counts (a chart of another page brings its own words); an element
  // that carries translate="yes" holds the app's own words again, whatever a column is called
  var OWNS = typeof WeakMap === "function" ? new WeakMap() : null;
  function ownAt(at) { for (var n = at; n && OWNS; n = n.parentNode || n.host) { if (n.nodeType === 1 && n.getAttribute("translate") === "yes") return null; var w = OWNS.get(n); if (w && (!w.self || n === at)) return w; } return null; }
  var TATTR = ["title", "aria-label", "placeholder"];
  function trText(n) { SPEAK.own(lang === "en" ? null : ownAt(n), function () { SPEAK.at(lang === "en" ? null : n.parentElement, function () { trText0(n); }); }); }
  function trAttr(e, a) { if (e.getAttribute) SPEAK.own(lang === "en" ? null : ownAt(e), function () { trAttr0(e, a); }); }
  function trText0(n) {
    var cur = n.nodeValue, en = I18N_SRC.get(n);
    if (en != null && n._tr === cur) { if (lang === "en") { I18N_SRC.delete(n); n._tr = null; n.nodeValue = en; return; } var t0 = SPEAK.say(en); if (t0 == null) { I18N_SRC.delete(n); n._tr = null; n.nodeValue = en; } else if (t0 !== cur) { n._tr = t0; n.nodeValue = t0; } return; }
    I18N_SRC.delete(n); n._tr = null; if (lang === "en" || !cur || SPEAK.skips(cur)) return;      // a long text only when the list has it word for word
    var t = SPEAK.say(cur); if (t != null && t !== cur) { I18N_SRC.set(n, cur); n._tr = t; n.nodeValue = t; }
  }
  // what a mark of a chart says to a screen reader is put together of its name and its lines (`_says`, PORTAL.kpiHost.card): each part through the list by
  // itself, as the card over the mark says them, never one frame laid over all of it (step HF11, F580)
  function tSays(e, a, s) {
    var w = a === "aria-label" && e._says, any = false, flat = function (x) { return Array.isArray(x) ? x.join("") : String(x); }; if (!w || flat(w[0]) + ": " + w.slice(1).map(flat).join(", ") !== s) return SPEAK.hover(s);
    var say = function (x) { return [].concat(x).map(function (p) { var t = SPEAK.say(String(p)); if (t != null && t !== p) any = true; return t == null ? p : t; }).join(""); };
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
  // a sentence a place says itself in the reader's language (a chart's notice, its month and its figure in it) hands how: it is said now, and again as the language is changed (F566)
  function told(n, say) { n._told = say; n.setAttribute("data-told", ""); say(); return n; }
  function toldAgain(r) { if (r && r.querySelectorAll) Array.prototype.forEach.call(r.querySelectorAll("[data-told]"), function (n) { if (n._told) try { n._told(); } catch (e) {} }); }
  // a drawing copied node by node keeps whose words stand in it, and what each text says in English
  function like(copy, of) {
    var w = OWNS && OWNS.get(of), en = of.nodeType === 3 ? I18N_SRC.get(of) : null, a, b; if (w) OWNS.set(copy, w); if (en != null && of._tr === copy.nodeValue) { I18N_SRC.set(copy, en); copy._tr = of._tr; } if (of._en) copy._en = JSON.parse(JSON.stringify(of._en)); if (of._says) copy._says = of._says;
    for (a = copy.firstChild, b = of.firstChild; a && b; a = a.nextSibling, b = b.nextSibling) like(a, b); return copy;
  }
  // the lists have come: before what a part read earlier handed in (`more`, in the one file); a language chosen or kept before is spoken now
  function langGive(words, frames, nt, placed) { SPEAK.take(words, frames, nt, placed); if (lang === "en") return; SPEAK.again(); watched.forEach(function (r) { toldAgain(r); trTree(r); }); }      // (what a place said itself before the words had come is said again with them: a chart's notice kept "Oct", step FF3)
  function langSet(l, quiet) {
    if (!LX[l] && l !== "en") l = "en"; lang = l; SPEAK.again();
    document.documentElement.setAttribute("lang", l);
    if (!quiet) try { if (l === "en") localStorage.removeItem(LANG_KEY); else localStorage.setItem(LANG_KEY, l); } catch (e) {}
    watch(document.body); Object.keys(hosts).forEach(function (k) { if (hosts[k].shadowRoot) watch(hosts[k].shadowRoot); });
    watched.forEach(function (r) { toldAgain(r); trTree(r); });
  }
  // a day in the reader's language, as a cover, a footer and About write it ("24 décembre 2026"): one maker (F251). `d`: a day, none: today
  function dayOf(d) { return HOWSAID.longDay(d || new Date(), lang); }
  PORTAL.shell.lang = { list: LANGS, give: langGive, now: function () { return lang; }, day: dayOf, set: langSet, root: function (r) { if (lang !== "en") { watch(r); trTree(r); } }, own: function (n, words) { if (OWNS && n) OWNS.set(n, words); return n; },
    // where a thing's name stands (a dashboard called "Overview"), one or a list of them, alone or in a sentence, on hover too; a name the app gave by itself is the app's word.
    // `self`: on the thing itself alone, not on what stands in it (a panel that says its column's name to a screen reader)
    named: function (n, name, self) { var l = [].concat(name).map(String).filter(function (x) { return x && !SPEAK.given(x); }); return !l.length ? n : (function () { var w = function () { return { has: function (s) { return l.indexOf(s) >= 0; } }; }; w.self = !!self; return PORTAL.shell.lang.own(n, w); })(); },
    t: function (s, at) { return lang === "en" ? s : SPEAK.own(at === true ? function () { return PORTAL.kpiHost && PORTAL.kpiHost.words ? PORTAL.kpiHost.words() : null; } : at ? ownAt(at) : null, function () { var r = SPEAK.say(String(s)); return r == null ? s : SPEAK.said(r); }); }, word: SPEAK.word, said: SPEAK.said, say: function (s, names) { var l = [].concat(names).map(String); return lang === "en" ? s : SPEAK.own(function () { return { has: function (x) { return l.indexOf(x) >= 0 && !SPEAK.given(x); } }; }, function () { var r = SPEAK.say(String(s)); return r == null ? s : SPEAK.said(r); }); },      // `say`: a sentence with a person's names in it, said now
      told: told, like: like, plain: function (n) { var c = n && n.firstChild, e = c && I18N_SRC.get(c); return e != null && c._tr === c.nodeValue ? e : n ? n.textContent : ""; },      // `at`: where it will stand, so the person's own words in it stay; true: a word that may be a column's or a member's, wherever it is listed
    more: function (l, frames) { SPEAK.more(l, frames); if (lang !== "en" && !moreT) moreT = setTimeout(function () { moreT = 0; watched.forEach(trTree); }, 0); } };      // the words of a part read after the first screen, handed in as it is read (step TE3)
  try { var l0 = FILE ? "" : localStorage.getItem(LANG_KEY); if (LX[l0]) { langSet(l0, true); if (PORTAL.late.due("shell-words")) { document.documentElement.setAttribute("data-unsaid", ""); PORTAL.late.of("shell-words").then(function () { document.documentElement.removeAttribute("data-unsaid"); }); } } else if (l0) localStorage.removeItem(LANG_KEY); } catch (e) {}   // a language no longer offered (Portuguese) is English again
