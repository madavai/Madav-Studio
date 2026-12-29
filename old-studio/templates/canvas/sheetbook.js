  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: BOOK, book, bookPeek, bookSheet, bookTable, bookUsed, boxOf, boxSay, figWords, gridTable, nfCode, xun
  uses model.js: G, HEX, LIMITS, line, r2, words
  uses tables.js: colAZ, colNo, fmLex, fmSay, fmShift, FORMULA, NF_FR, numSay, refSay, SIDES, table, tdfmt, tdOf, tfig, tfmt, tnum, tput
  */
  // ---- a spreadsheet's table brought in whole (plan step N15f; the owner's observation 85: "a table with all formulas, design,
  // filters, and everything prepared in [a spreadsheet program] is uploaded here and/or copied and pasted here, and it works with all
  // the details"). The reader is the app's own: a workbook's parts are text, read here by fixed rules (nothing of the file is ever run,
  // no markup of it is ever put into a page), and ONE rule turns a sheet's range, or cells copied from a spreadsheet, into the canvas's
  // table: the same table steps N15a to N15e built, cleaned by `table` as every other. It names no slide and no theme.
  //   sheet.book(read, names) -> the workbook: { ok, why, sheets: [{ name, hidden }], macros, links }; `read(name)` gives a part's text
  //                              ("" where there is none), `names` the parts it holds. `why`: "none" (no sheet in it), "large"
  //   sheet.used(book, i)     -> the range proposed for sheet i, [r0, c0, r1, c1] (its used table), or null where it is empty
  //   sheet.peek(book, i, box)-> what that part of the sheet says, to draw it: [[{ t, fm?, fill?, c?, b? }]]
  //   sheet.table(book, i, range) -> { table, said }: the table of that range (sixty rows by twelve columns at the most), and what
  //                              came in and how: `said` { rows, cols, live, file, other, out, merged, filters, lostF, frozen, hidR,
  //                              hidC, lists, rules, lostR, charts, pivots, macros, links, cutR, cutC, look }
  //   sheet.paste(html)       -> the same from the cells a spreadsheet put on the clipboard (their values and their look; a
  //                              clipboard carries no formulas and no filters), or null where the words hold no table
  //   sheet.range(words), sheet.say(range) -> "B2:E9" read and written
  // What comes from a workbook: values, number formats (`nf`), fonts, fills, borders, merged cells, widths and heights, formulas (the
  // set worked out live; any other, one that points to another sheet or outside the range, with the result the file saved: `ff`),
  // filters (`fl`), frozen panes, hidden rows and columns, lists in cells (`dv`) and colour rules (`cv`); its own charts, pivot
  // tables, macros and links to other files are counted, so the screen can say they came as their values
  var BOOK = { text: 24e6, cells: 60000, rows: 5000, cols: 200, sheets: 60, html: 3e6 };
  function xun(s) {
    return String(s == null ? "" : s).replace(/&(#x[0-9a-fA-F]{1,6}|#[0-9]{1,7}|lt|gt|amp|quot|apos|nbsp);/g, function (m, k) {
      if (k === "lt") return "<"; if (k === "gt") return ">"; if (k === "amp") return "&"; if (k === "quot") return '"'; if (k === "apos") return "'"; if (k === "nbsp") return " ";
      var n = k.charAt(1) === "x" ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10); return n > 0 && n < 0x110000 && !(n >= 0xd800 && n < 0xe000) ? String.fromCodePoint(n) : "";
    });
  }
  function xat(tag, k) { var m = new RegExp("(?:^|\\s)" + k + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)')").exec(tag); return m ? xun(m[1] != null ? m[1] : m[2]) : ""; }
  function xeach(xml, name, fn, cap) {
    var re = new RegExp("<(?:[A-Za-z0-9]+:)?" + name + "(?=[\\s/>])([^>]*?)(?:/>|>([\\s\\S]*?)</(?:[A-Za-z0-9]+:)?" + name + ">)", "g"), m, n = 0;
    while ((m = re.exec(xml))) { if (fn(m[1] || "", m[2] || "", n) === false) break; if (++n >= (cap || 1e6)) break; }
  }
  function xin(xml, name) { var got = ""; xeach(xml, name, function (a, inner) { got = inner; return false; }); return got; }
  function xtext(inner) { var out = ""; xeach(String(inner).replace(/<(?:[A-Za-z0-9]+:)?rPh\b[\s\S]*?<\/(?:[A-Za-z0-9]+:)?rPh>/g, ""), "t", function (a, t) { out += t; }); return xun(out).replace(/_x([0-9A-Fa-f]{4})_/g, function (m, h) { var n = parseInt(h, 16); return n === 10 || n === 13 ? "\n" : n < 32 ? "" : String.fromCharCode(n); }); }
  // a range's words read ("B2:E9", "$B$2", any capitals) and written
  function boxOf(s) {
    var m = /^\s*\$?([A-Za-z]{1,3})\$?([0-9]{1,7})(?:\s*:\s*\$?([A-Za-z]{1,3})\$?([0-9]{1,7}))?\s*$/.exec(String(s == null ? "" : s)); if (!m || +m[2] < 1 || (m[4] && +m[4] < 1)) return null;
    var r0 = +m[2] - 1, c0 = colNo(m[1]), r1 = m[4] ? +m[4] - 1 : r0, c1 = m[3] ? colNo(m[3]) : c0;
    return [Math.min(r0, r1), Math.min(c0, c1), Math.max(r0, r1), Math.max(c0, c1)];
  }
  function boxSay(b) { return b ? colAZ(b[1]) + (b[0] + 1) + (b[2] !== b[0] || b[3] !== b[1] ? ":" + colAZ(b[3]) + (b[2] + 1) : "") : ""; }
  // a colour of a workbook: its own six figures, or one of its theme's twelve, lighter or darker by its tint; "" where none is said
  var BOOK_THEME = ["FFFFFF", "000000", "EEECE1", "1F497D", "4F81BD", "C0504D", "9BBB59", "8064A2", "4BACC6", "F79646", "0000FF", "800080"];
  function bookCol(tag, B) {
    if (!tag) return ""; var rgb = xat(tag, "rgb"), th = xat(tag, "theme"), hx = "";
    if (/^[0-9A-Fa-f]{8}$/.test(rgb)) hx = rgb.slice(2); else if (/^[0-9A-Fa-f]{6}$/.test(rgb)) hx = rgb;
    else if (/^[0-9]{1,2}$/.test(th) && +th < 12) hx = (B && B.theme && B.theme[+th]) || BOOK_THEME[+th];
    if (!hx) return "";
    var t = parseFloat(xat(tag, "tint")), c = [0, 2, 4].map(function (i) { var v = parseInt(hx.substr(i, 2), 16); if (isFinite(t) && t) v = t < 0 ? v * (1 + Math.max(-1, t)) : v + (255 - v) * Math.min(1, t); return Math.max(0, Math.min(255, Math.round(v))); });
    return "#" + c.map(function (v) { return (v < 16 ? "0" : "") + v.toString(16); }).join("").toUpperCase();
  }
  // how a figure is written, from a spreadsheet's own code for it ("#,##0.00;[Red](#,##0.00)", "0%", "d mmm yyyy"): the format kept
  // (`nf`), or { own: decimals } where the figure is written plainly to so many decimals, or null (as it stands)
  var NF_BUILT = { 1: "0", 2: "0.00", 3: "#,##0", 4: "#,##0.00", 9: "0%", 10: "0.00%", 11: "0.00E+00", 12: "# ?/?", 13: "# ??/??", 48: "0.0E+0", 49: "@", 14: "dd/mm/yyyy", 15: "d mmm yy", 16: "d mmm", 17: "mmm yy", 18: "h:mm", 19: "h:mm:ss", 20: "h:mm", 21: "h:mm:ss", 22: "dd/mm/yyyy h:mm",
    37: "#,##0;(#,##0)", 38: "#,##0;[Red](#,##0)", 39: "#,##0.00;(#,##0.00)", 40: "#,##0.00;[Red](#,##0.00)", 41: "#,##0;(#,##0)", 43: "#,##0.00;(#,##0.00)", 45: "mm:ss", 46: "[h]:mm:ss", 47: "mm:ss" };
  var NF_MONEY = { 5: [0, "b"], 6: [0, "rb"], 7: [2, "b"], 8: [2, "rb"], 42: [0], 44: [2] };      // the amounts of money a workbook writes in its reader's own currency
  var NF_NAMED = { "short date": "dd/mm/yyyy", "medium date": "d mmm yy", "long date": "d mmm yyyy", "short time": "h:mm", "medium time": "h:mm", "long time": "h:mm:ss", percent: "0.00%", fixed: "0.00", standard: "#,##0.00" };
  // `ask` (step RC1, a code typed by hand): `lost` names the part no form here has, and what a file's cell may let go in silence is named too
  function nfCode(code, ask) {
    var gone = function (t) { return { lost: ask ? String(t).trim() || code : 1 }; };
    code = String(code == null ? "" : code).trim(); if (NF_NAMED[code.toLowerCase()]) code = NF_NAMED[code.toLowerCase()];
    if (code === "@") return { k: "text" }; if (!code || /^general$/i.test(code) || code.length > 200) return null;
    var strip = function (t) { return String(t || "").replace(/"[^"]*"|\\.|[_*].|\[[^\]]*\]/g, ""); }, sec = code.replace(/"[^"]*"|\\./g, function (m) { return m.replace(/;/g, "\u0001"); }).split(";").map(function (t) { return t.replace(/\u0001/g, ";"); }), pos = sec[0], cm = /\[\$([^\]\-]*)(?:-[0-9A-Fa-f]+)?\]/.exec(pos), sign = cm ? cm[1].trim() : "";
    var quoted = (pos.match(/"[^"]*"/g) || []).join(" ").replace(/"/g, ""), bare = strip(pos);
    if (/\[h+\]/i.test(pos)) return /s/i.test(bare) ? { k: "dur", p: "s" } : { k: "dur" };
    if (/[dmyhs]/i.test(bare.replace(/AM\/PM|A\/P/gi, "")) && !/[0#]/.test(bare.replace(/\.0+/g, ""))) {
      var no = ask && (/AM\/PM|A\/P/i.exec(bare) || /\[[ms]+\]/i.exec(pos)); no = no || (ask && /[a-z]*[^dmyhs\d\s.,:\/\-]+[a-z]*/i.exec(bare)); if (no) return gone(no[0]);
      var D = /d/i.test(bare), Y = /y/i.test(bare), H = /[hs]/i.test(bare), M = /m/i.test(bare);
      return { k: "date", p: H && !D && !Y ? (/h.*s/i.test(bare) ? "s" : "t") : H ? "dt" : D ? (/ddd/i.test(bare) ? "w" : /mmmm/i.test(bare) ? "l" : /mmm/i.test(bare) ? "d" : "n") : M || Y ? "m" : "d" };
    }
    if (!/[0#?]/.test(bare)) return gone(code);
    var dm = /\.([0#?]+)/.exec(bare), d = dm ? Math.min(6, dm[1].length) : 0, neg = sec.length > 1 ? sec[1] : "", ng = (/\[red\]/i.test(neg) ? "r" : "") + (/\(/.test(strip(neg)) ? "b" : "");
    // the words before the figure's places and after them, as the code writes them (step TE3b); `lost`: what the code asks that no form here has (places
    // parted by words, noughts put before a figure, a condition, another lower figure of a fraction)
    var at = 0, had = false, lit = ["", ""], lost = (/\[[<>=][^\]]*\]/.exec(code.replace(/"[^"]*"/g, "")) || [""])[0], over = /\/\s*(\d+|[?#]+)/.exec(bare);
    pos.replace(/"([^"]*)"|\\(.)|[_*].|\[[^\]]*\]|([0#?.,]+)|([^])/g, function (all, q, e, places, x) { if (places) { if (had && at) lost = lost || lit[1]; at = 1; had = false; } else { var t = q != null ? q : e != null ? e : x || ""; if (t) { lit[at] += t; had = true; } } return ""; });
    var out = null, cur = "", th = /[0#?],[0#?]/.test(bare) ? undefined : 0;
    if (/[0#?]E[+\-]0/i.test(bare)) out = { k: "sci", d: d };
    else if (over) out = NF_FR.indexOf(over[1]) > 0 ? { k: "frac", p: over[1] } : /\d/.test(over[1]) ? gone("/" + over[1]) : { k: "frac", p: "99" };
    else if (/%/.test(bare)) out = { k: "pct", d: d };
    else {
      // an amount of money: a currency's three letters or its sign, in the format's own brackets, in quotes or by itself (the app's one list of signs)
      var S = G.PORTAL.SIGNS || {}, is = function (sg) { return [sign].concat(lit).some(function (t) { t = t.trim(); return t === sg || (t.indexOf(sg) >= 0 && /^[A-Z\s]*$/.test(t.replace(sg, "")) && !/[A-Za-z]/.test(sg)); }); };
      if (/^[A-Z]{3}$/.test(sign)) cur = sign;
      else Object.keys(S).forEach(function (k) { var sg = String(S[k]).trim(); if (!cur && sg && /^[A-Z]{3}$/.test(k) && is(sg)) cur = k; });
      if (!cur) { var cm2 = /(?:^|[^A-Za-z])([A-Z]{3})(?:$|[^A-Za-z])/.exec(quoted); if (cm2 && Object.prototype.hasOwnProperty.call(S, cm2[1])) cur = cm2[1]; }
      if (cur || sign) { out = { k: /\*\s/.test(pos) ? "acc" : "cur", d: d }; if (cur) out.cur = cur; if (th === 0) out.th = 0; if (out.k === "acc") return out; }
      else if (/[0#?],+(?:$|[^0#?,])/.test(bare.replace(/\s/g, ""))) out = { k: "short", d: d };
      else if (lost || /^[#,]*0[0,]*0/.test((/[0#?][0#?,]*/.exec(bare) || [""])[0].replace(/,/g, ""))) return gone(lost || /[0#?][0#?,]*/.exec(bare)[0]);
      else if (/[^\s()+\-]/.test(lit.join(""))) { out = { k: "own", d: d }; if (lit[0]) out.pre = lit[0]; if (lit[1]) out.suf = lit[1]; if (th === 0) out.th = 0; }
      else { out = { k: "num", d: d }; if (th === 0) out.th = 0; }
    }
    if (ng) out.ng = ng;
    var part = ask && !out.lost ? nfPart(code, sec, bare, out, lost, quoted, sign, cur) : ""; return part ? gone(part) : out;
  }
  // what a figure's code asks beside the form it reads to: a condition, a colour other than red (or red above zero), more than six decimals, words the form does not hold, a sign the app does not know, a way of its own for nought
  function nfPart(code, sec, bare, out, lost, quoted, sign, cur) {
    if (lost && (!/^(sci|frac)$/.test(out.k) || lost.charAt(0) === "[")) return lost; var hue = (code.replace(/"[^"]*"/g, "").match(/\[[A-Za-z]+ ?\d*\]/g) || []).filter(function (x) { return !/^\[h+\]$/i.test(x) && (!/^\[red\]$/i.test(x) || sec[0].indexOf(x) >= 0); })[0]; if (hue) return hue;
    var dm = /\.([0#?]{7,})/.exec(bare), own = function (t) { return (String(t || "").match(/"[^"]*"/g) || []).join(""); }; if (dm) return dm[0]; if (sign && !cur) return sign; if (sec.length > 2 && !sec[2].trim()) return ";;";
    if (cur && /[^\s"]/.test(quoted.replace(cur, "").replace(String((G.PORTAL.SIGNS || {})[cur] || "").trim(), ""))) return own(sec[0]);
    if (/^(pct|sci|frac|short)$/.test(out.k) && /[^\s"]/.test(quoted)) return own(sec[0]); if (sec[1] && own(sec[1]) !== own(sec[0])) return own(sec[1]) || own(sec[0]);
    return out.k !== "acc" && sec[2] && sec[2].trim() && sec[2] !== sec[0] ? sec[2] : "";
  }
  function nfBook(B, id) { var y = NF_MONEY[id]; if (y) return y[1] ? { k: "cur", d: y[0], ng: y[1] } : { k: "acc", d: y[0] }; return nfCode(B.nf[id] != null ? B.nf[id] : NF_BUILT[id] || ""); }
  // a figure of a file as the words a cell keeps, by its format: a day as its date, a per cent as one, else the figure itself
  function figWords(v, nf) {
    if (typeof v !== "number" || !isFinite(v)) return "";
    if (nf && nf.k === "date") return v >= 0 && v < 2958466 ? tdfmt(v, v < 1 ? (/:00$/.test(tdfmt(v, "s")) ? "t" : "s") : Math.abs(v - Math.round(v)) > 1e-9 ? "dt" : "d") : numSay(v);
    if (nf && nf.k === "pct") return numSay(v * 100) + "%";
    if (nf && nf.k === "dur" && Math.abs(v * 86400 - Math.round(v * 86400)) < 1e-3) return tfmt(v, { k: "dur", p: "s" }).replace(/(:\d\d):00$/, "$1");
    return numSay(v);
  }
  var BOOK_LINE = { hair: [0.25], thin: [1], medium: [1.5], thick: [2.25], "double": [2.25], dashed: [1, "dash"], mediumDashed: [1.5, "dash"], dashDot: [1, "dash"], mediumDashDot: [1.5, "dash"], dashDotDot: [1, "dash"], mediumDashDotDot: [1.5, "dash"], slantDashDot: [1.5, "dash"], dotted: [1, "dot"] };
  function book(read, names) {
    names = Array.isArray(names) ? names : [];
    var get = function (n) { var t; try { t = read(n); } catch (e) { t = ""; } return typeof t === "string" ? t : ""; }, has = function (n) { return names.indexOf(n) >= 0; };
    var B = { ok: false, why: "", sheets: [], macros: 0, links: 0, nf: {}, fonts: [], fills: [], borders: [], xf: [], dxf: [], shared: [], theme: null, read: get, has: has };
    var wb = get("xl/workbook.xml"), rels = get("xl/_rels/workbook.xml.rels"), rel = {};
    xeach(rels, "Relationship", function (a) { rel[xat(a, "Id")] = xat(a, "Target").replace(/^\/?(xl\/)?/, "xl/"); });
    xeach(xin(wb, "sheets"), "sheet", function (a) {
      var p = rel[xat(a, "r:id")]; if (!p || !/^xl\/worksheets\/[^\/]+\.xml$/.test(p) || !has(p)) return;      // a sheet of cells (a chart's own sheet is none)
      B.sheets.push({ name: line(words(xat(a, "name"), 200), 60) || "Sheet " + (B.sheets.length + 1), hidden: /^(hidden|veryHidden)$/.test(xat(a, "state")), path: p });
    }, BOOK.sheets);
    if (!B.sheets.length) names.filter(function (n) { return /^xl\/worksheets\/sheet[0-9]+\.xml$/.test(n); }).sort(function (a, b) { return parseInt(a.slice(19), 10) - parseInt(b.slice(19), 10); }).slice(0, BOOK.sheets).forEach(function (p, i) { B.sheets.push({ name: "Sheet " + (i + 1), hidden: false, path: p }); });
    if (!B.sheets.length) { B.why = "none"; return B; }
    B.macros = names.some(function (n) { return /vbaProject\.bin$/i.test(n); }) ? 1 : 0;
    B.links = names.filter(function (n) { return /^xl\/externalLinks\/[^\/]+\.xml$/.test(n); }).length;
    var th = get("xl/theme/theme1.xml"), scheme = th.length < BOOK.text ? xin(th, "clrScheme") : "";
    if (scheme) { var by = {}; ["dk1", "lt1", "dk2", "lt2", "accent1", "accent2", "accent3", "accent4", "accent5", "accent6", "hlink", "folHlink"].forEach(function (k) { var inner = xin(scheme, k), m = /lastClr="([0-9A-Fa-f]{6})"/.exec(inner) || /srgbClr[^>]*val="([0-9A-Fa-f]{6})"/.exec(inner); if (m) by[k] = m[1]; });
      B.theme = ["lt1", "dk1", "lt2", "dk2", "accent1", "accent2", "accent3", "accent4", "accent5", "accent6", "hlink", "folHlink"].map(function (k, i) { return by[k] || BOOK_THEME[i]; }); }
    var st = get("xl/styles.xml"); if (st.length > BOOK.text) st = "";
    xeach(xin(st, "numFmts"), "numFmt", function (a) { var id = +xat(a, "numFmtId"); if (id >= 0 && id < 100000) B.nf[id] = xat(a, "formatCode"); }, 4000);
    var fontOf = function (inner) {
      var o = {}, on = function (k) { var m = new RegExp("<(?:[A-Za-z0-9]+:)?" + k + "(?=[\\s/>])([^>]*)>").exec(inner); return !!m && !/val="(?:0|false|none)"/.test(m[1]); };
      if (on("b")) o.b = 1; if (on("i")) o.i = 1; if (on("u")) o.u = 1; if (on("strike")) o.s = 1;
      var sz = /<(?:[A-Za-z0-9]+:)?sz\b[^>]*val="([0-9.]+)"/.exec(inner), nm = /<(?:[A-Za-z0-9]+:)?(?:name|rFont)\b[^>]*val="([^"]*)"/.exec(inner), cl = /<(?:[A-Za-z0-9]+:)?color\b([^>]*)>/.exec(inner);
      if (sz && +sz[1] > 0) o.pt = +sz[1]; if (nm) o.font = xun(nm[1]); if (cl) o.c = bookCol(cl[1], B);
      return o;
    };
    var fillOf = function (inner, dx) {
      var pf = /<(?:[A-Za-z0-9]+:)?patternFill\b([^>]*)>/.exec(inner), fg = /<(?:[A-Za-z0-9]+:)?fgColor\b([^>]*)>/.exec(inner), bg = /<(?:[A-Za-z0-9]+:)?bgColor\b([^>]*)>/.exec(inner), kind = pf ? xat(pf[1], "patternType") : "";
      if (dx) return (bg && bookCol(bg[1], B)) || (fg && bookCol(fg[1], B)) || "";
      return kind === "solid" && fg ? bookCol(fg[1], B) : "";
    };
    xeach(xin(st, "fonts"), "font", function (a, inner) { B.fonts.push(fontOf(inner)); }, 4000);
    xeach(xin(st, "fills"), "fill", function (a, inner) { B.fills.push(fillOf(inner)); }, 4000);
    xeach(xin(st, "borders"), "border", function (a, inner) {
      var o = {}; [["l", "left"], ["r", "right"], ["t", "top"], ["b", "bottom"], ["l", "start"], ["r", "end"]].forEach(function (s) {
        xeach(inner, s[1], function (sa, si) { var L = BOOK_LINE[xat(sa, "style")]; if (!L) return false; var cl = /<(?:[A-Za-z0-9]+:)?color\b([^>]*)>/.exec(si), e = { c: (cl && bookCol(cl[1], B)) || "dark" }; if (e.c === "#000000") e.c = "dark"; if (L[0] !== 1) e.w = L[0]; if (L[1]) e.d = L[1]; o[s[0]] = e; return false; });
      });
      B.borders.push(o);
    }, 4000);
    xeach(xin(st, "cellXfs"), "xf", function (a, inner) {
      var al = /<(?:[A-Za-z0-9]+:)?alignment\b([^>]*)>/.exec(inner), x = { n: +xat(a, "numFmtId") || 0, f: +xat(a, "fontId") || 0, l: +xat(a, "fillId") || 0, b: +xat(a, "borderId") || 0 };
      if (al) { var h = xat(al[1], "horizontal"), v = xat(al[1], "vertical"); if (h === "left" || h === "right" || h === "center") x.al = h; else if (h === "centerContinuous") x.al = "center"; if (v === "top") x.an = "t"; else if (v === "center") x.an = "m"; }
      B.xf.push(x);
    }, 8000);
    xeach(xin(st, "dxfs"), "dxf", function (a, inner) { var f = fontOf(xin(inner, "font")); B.dxf.push(fillOf(xin(inner, "fill"), true) || f.c || ""); }, 4000);
    var ss = get("xl/sharedStrings.xml"); if (ss.length > BOOK.text) { B.why = "large"; return B; }
    xeach(ss, "si", function (a, inner) { B.shared.push(xtext(inner)); }, 400000);
    B.ok = true; return B;
  }
  // one sheet read: its cells (what each holds, its formula, its style), where they lie, and what the sheet says of itself
  function bookSheet(B, i) {
    var sh = B && B.sheets ? B.sheets[i] : null; if (!sh) return null; if (sh.S) return sh.S;
    var xml = B.read(sh.path), S = sh.S = { name: sh.name, cells: {}, n: 0, box: null, merges: [], cols: {}, rows: {}, fz: null, af: null, dv: [], cf: [], charts: 0, pivots: 0, more: false, big: false };
    if (xml.length > BOOK.text) { S.big = true; return S; }
    var dm = /<(?:[A-Za-z0-9]+:)?sheetData\b[^>]*>/.exec(xml), d0 = dm ? dm.index + dm[0].length : xml.length, d1 = dm ? xml.lastIndexOf("sheetData>") : xml.length; d1 = d1 > d0 ? xml.lastIndexOf("<", d1) : d0;
    var head = xml.slice(0, dm ? dm.index : 0), data = xml.slice(d0, d1), tail = xml.slice(d1), sharedF = {}, lastR = -1, box = [Infinity, Infinity, -1, -1];
    xeach(data, "row", function (a, inner) {
      var r = +xat(a, "r") - 1; if (!(r >= 0)) r = lastR + 1; lastR = r; if (r >= BOOK.rows) { S.more = true; return false; }
      var ht = +xat(a, "ht"), hid = xat(a, "hidden") === "1"; if (hid || (ht > 0 && xat(a, "customHeight") === "1")) S.rows[r] = { h: ht > 0 && xat(a, "customHeight") === "1" ? ht : 0, hid: hid };
      var c = -1, go = true;
      xeach(inner, "c", function (ca, body) {
        var ref = /^([A-Z]{1,3})[0-9]+$/.exec(xat(ca, "r")); c = ref ? colNo(ref[1]) : c + 1; if (c >= BOOK.cols) { S.more = true; return; }
        var t = xat(ca, "t") || "n", s = +xat(ca, "s") || 0, vm = /<(?:[A-Za-z0-9]+:)?v\b[^>]*>([\s\S]*?)<\/(?:[A-Za-z0-9]+:)?v>/.exec(body), raw = vm ? xun(vm[1]) : null, cell = {};
        var fm = /<(?:[A-Za-z0-9]+:)?f(?=[\s\/>])([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:[A-Za-z0-9]+:)?f>)/.exec(body);
        if (fm) {
          var ft = xat(fm[1], "t"), si = xat(fm[1], "si"), text = xun(fm[2] || "").replace(/\s+/g, " ").trim();
          if (ft === "shared" && si !== "") { if (text) { sharedF[si] = { f: text, r: r, c: c }; cell.f = text; } else if (sharedF[si]) cell.f = fmShift("=" + sharedF[si].f, r - sharedF[si].r, c - sharedF[si].c).slice(1); }
          else if (text) { cell.f = text; if (ft === "array" || ft === "dataTable") { var ab = /^([A-Z]{1,3})(\d+)(?::([A-Z]{1,3})(\d+))?$/.exec(xat(fm[1], "ref")); cell.arr = ft === "array" && ab ? (ab[3] ? [+ab[4] - +ab[2] + 1, colNo(ab[3]) - colNo(ab[1]) + 1] : [1, 1]) : 1; } }
        }
        if (t === "s") { cell.k = "s"; cell.v = raw !== null && /^[0-9]+$/.test(raw) && +raw < B.shared.length ? B.shared[+raw] : ""; }
        else if (t === "inlineStr") { cell.k = "s"; cell.v = xtext(body); }
        else if (t === "str") { cell.k = "s"; cell.v = raw || ""; }
        else if (t === "b") { cell.k = "b"; cell.v = raw === "1"; }
        else if (t === "e") { cell.k = "e"; cell.v = raw || "#VALUE!"; }
        else if (raw !== null && /^-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?$/.test(raw.trim())) { cell.k = "n"; cell.v = Number(raw); }
        else if (t === "d" && raw) { cell.k = "s"; cell.v = raw; }
        var holds = cell.f || (cell.k && cell.v !== "");
        if (!holds && !s) return;
        if (S.n >= BOOK.cells) { S.more = true; go = false; return false; }
        if (s) cell.s = s; S.cells[r + ":" + c] = cell; S.n++;
        if (holds) { box[0] = Math.min(box[0], r); box[1] = Math.min(box[1], c); box[2] = Math.max(box[2], r); box[3] = Math.max(box[3], c); }
      }, BOOK.cols + 1);
      return go;
    }, BOOK.rows + 1);
    if (box[2] >= 0) S.box = box;
    xeach(head, "col", function (a) { var lo = +xat(a, "min") - 1, hi = Math.min(+xat(a, "max") - 1, BOOK.cols), w = +xat(a, "width"), hid = xat(a, "hidden") === "1"; if (!(lo >= 0)) return; for (var c = lo; c <= hi; c++) S.cols[c] = { w: w > 0 ? w : 0, hid: hid }; }, 400);
    var pane = /<(?:[A-Za-z0-9]+:)?pane\b([^>]*)>/.exec(head); if (pane && /^frozen/.test(xat(pane[1], "state"))) S.fz = { r: Math.round(+xat(pane[1], "ySplit") || 0), c: Math.round(+xat(pane[1], "xSplit") || 0) };
    xeach(tail, "mergeCell", function (a) { var b = boxOf(xat(a, "ref")); if (b && (b[2] > b[0] || b[3] > b[1])) S.merges.push(b); }, 4000);
    var afOf = function (a, inner) {
      var b = boxOf(xat(a, "ref")); if (!b) return null; var af = { box: b, cols: [] };
      xeach(inner, "filterColumn", function (fa, fi) {
        var x = { c: b[1] + (+xat(fa, "colId") || 0), k: "x" }, fs = /<(?:[A-Za-z0-9]+:)?filters\b([^>]*)>/.exec(fi), top = /<(?:[A-Za-z0-9]+:)?top10\b([^>]*)>/.exec(fi), cu = /<(?:[A-Za-z0-9]+:)?customFilters\b([^>]*)>/.exec(fi);
        if (fs && !/dateGroupItem/.test(fi)) { x.k = "v"; x.v = []; x.blank = xat(fs[1], "blank") === "1"; xeach(fi, "filter", function (va) { x.v.push(xat(va, "val")); }, 2000); }
        else if (top && xat(top[1], "top") !== "0" && xat(top[1], "percent") !== "1") { x.k = "top"; x.n = Math.round(+xat(top[1], "val") || 10); }
        else if (cu) { x.k = "ops"; x.and = xat(cu[1], "and") === "1"; x.ops = []; xeach(fi, "customFilter", function (oa) { x.ops.push([xat(oa, "operator") || "equal", xat(oa, "val")]); }, 4); }
        af.cols.push(x);
      }, 400);
      return af;
    };
    xeach(tail, "autoFilter", function (a, inner) { S.af = afOf(a, inner); return false; });
    xeach(tail, "dataValidation", function (a, inner) {
      if (xat(a, "type") !== "list") return; var f1 = xun(xin(inner, "formula1")).trim(), boxes = xat(a, "sqref").split(/\s+/).map(boxOf).filter(Boolean); if (!f1 || !boxes.length) return;
      S.dv.push({ boxes: boxes, list: /^"[\s\S]*"$/.test(f1) ? f1.slice(1, -1).split(",") : null, from: boxOf(f1.replace(/^=/, "")) });
    }, 400);
    xeach(tail, "conditionalFormatting", function (a, inner) {
      var boxes = xat(a, "sqref").split(/\s+/).map(boxOf).filter(Boolean); if (!boxes.length) return;
      xeach(inner, "cfRule", function (ra, ri) {
        var fs = [], cols = []; xeach(ri, "formula", function (x, t) { fs.push(xun(t).trim()); }, 3); xeach(ri, "color", function (ca) { cols.push(bookCol(ca, B)); }, 6);
        var is = /<(?:[A-Za-z0-9]+:)?iconSet\b([^>]*)>/.exec(ri), dx = xat(ra, "dxfId");
        S.cf.push({ boxes: boxes, type: xat(ra, "type"), op: xat(ra, "operator"), f: fs, cols: cols.filter(Boolean), col: dx !== "" && B.dxf[+dx] ? B.dxf[+dx] : "", rank: +xat(ra, "rank") || 10, bottom: xat(ra, "bottom") === "1", pct: xat(ra, "percent") === "1", text: xat(ra, "text"), icons: is ? xat(is[1], "iconSet") || "3TrafficLights1" : "" });
      }, 40);
    }, 200);
    // what the sheet holds besides its cells: charts (its drawing's), pivot tables, a table of the file with a filter of its own
    var rp = sh.path.replace(/([^\/]+)$/, "_rels/$1.rels"), srel = B.has(rp) ? B.read(rp) : "";
    xeach(srel, "Relationship", function (a) {
      var ty = xat(a, "Type"), tg = xat(a, "Target"), full = /^\//.test(tg) ? tg.slice(1) : ("xl/worksheets/" + tg).replace(/[^\/]+\/\.\.\//g, "");
      if (/\/pivotTable$/.test(ty)) S.pivots++;
      else if (/\/drawing$/.test(ty)) { var dr = full.replace(/([^\/]+)$/, "_rels/$1.rels"); if (B.has(dr)) xeach(B.read(dr), "Relationship", function (da) { if (/\/chart(?:Ex)?$/.test(xat(da, "Type"))) S.charts++; }, 400); }
      else if (/\/table$/.test(ty) && !S.af && B.has(full)) { var tx = B.read(full); if (tx.length < 2e6) xeach(tx, "autoFilter", function (ta, ti) { S.af = afOf(ta, ti); return false; }); }
    }, 400);
    return S;
  }
  // the range proposed: of the sheet's runs of rows set apart by empty rows, the one its filter stands on, else the one that holds
  // the most cells; its columns those it uses
  function bookUsed(B, i) {
    var S = bookSheet(B, i); if (!S || !S.box) return null;
    var per = {}, k; for (k in S.cells) { var c = S.cells[k]; if (!(c.f || (c.k && c.v !== ""))) continue; var p = k.split(":"), r = +p[0], cc = +p[1]; var o = per[r] || (per[r] = { n: 0, lo: cc, hi: cc }); o.n++; o.lo = Math.min(o.lo, cc); o.hi = Math.max(o.hi, cc); }
    var runs = [], cur = null;
    for (var r2x = S.box[0]; r2x <= S.box[2]; r2x++) { var q = per[r2x]; if (!q) { cur = null; continue; } if (!cur) runs.push(cur = { r0: r2x, r1: r2x, n: 0, lo: q.lo, hi: q.hi }); cur.r1 = r2x; cur.n += q.n; cur.lo = Math.min(cur.lo, q.lo); cur.hi = Math.max(cur.hi, q.hi); }
    if (!runs.length) return null;
    var best = runs[0]; runs.forEach(function (x) { if (x.n > best.n) best = x; });
    if (S.af) runs.forEach(function (x) { if (S.af.box[0] >= x.r0 && S.af.box[0] <= x.r1) best = x; });
    return [best.r0, best.lo, best.r1, best.hi];
  }
  // one cell of a file as the cell a table keeps (its words by its format, its look), before the table's rule cleans it
  function bookCell(B, S, r, c, base) {
    var x = S.cells[r + ":" + c] || {}, st = B.xf[x.s || 0] || {}, nf = x.k === "n" || x.k === "s" || x.f ? nfBook(B, st.n || 0) : null, q = { t: "" };
    if (x.k === "s" && nf && nf.k !== "text") nf = null; if (nf && nf.lost && x.k === "n") q.lost = 1;
    if (x.k === "n") q.t = figWords(x.v, nf); else if (x.k === "b") q.t = x.v ? "TRUE" : "FALSE"; else if (x.k === "s" || x.k === "e") q.t = String(x.v == null ? "" : x.v);
    if (x.k === "b") q.tick = 1;
    if (nf && nf.k && (x.k === "n" || nf.k === "text" || (x.f && x.k !== "s"))) q.nf = nf;
    var f = {}, fo = B.fonts[st.f || 0] || {}, d0 = base || {};
    if (fo.b) f.b = 1; if (fo.i) f.i = 1; if (fo.u) f.u = 1; if (fo.s) f.s = 1;
    if (fo.c && fo.c !== "#000000") f.c = fo.c;
    if (fo.pt && d0.pt && fo.pt !== d0.pt) f.pt = Math.max(3, Math.min(96, fo.pt));
    if (fo.font && d0.font && fo.font !== d0.font) f.font = fo.font;
    var fill = B.fills[st.l || 0]; if (fill) f.fill = fill;
    if (st.al) f.al = st.al; if (st.an) f.an = st.an;
    if (Object.keys(f).length) q.f = f;
    var bd = B.borders[st.b || 0]; if (bd && Object.keys(bd).length) q.bd = bd;
    if (x.f) { q.fmx = x.f; if (x.arr) q.arr = x.arr; }
    return q;
  }
  // ONE rule from a grid of cells to the canvas's table (a sheet's range and pasted cells both end here). `grid`: { rows: [[cell]],
  // cw (inches), rh (inches), and what the table says of itself }. Where a cell of it has an edge of its own, every cell says its four
  // edges (none where it has none), so the table shows the look it came with and not a style's lines; a first row of words over rows
  // that hold more is the header row
  function gridTable(grid) {
    var R = grid.rows, n = R.length, m = n ? R[0].length : 0, lined = false, looked = false, i, j;
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) { if (R[i][j].bd) lined = true; if (R[i][j].bd || R[i][j].f) looked = true; }
    if (lined) for (i = 0; i < n; i++) for (j = 0; j < m; j++) { var bd = R[i][j].bd || {}, all = {}; SIDES.forEach(function (s) { all[s] = bd[s] || 0; }); R[i][j].bd = all; }
    var first = R[0] || [], wordy = n > 1 && first.some(function (c) { return /\S/.test(c.t || ""); }) && first.every(function (c) { return !c.fm && !(/\S/.test(c.t || "") && (c.nf && c.nf.k !== "text" || tfig(c))); });
    var o = { rows: R, pc: 1 };
    if (grid.head || wordy) { o.head = 1; if (looked) first.forEach(function (c) { if (!(c.f && c.f.b)) { c.f = c.f || {}; c.f.b = 0; } }); }      // a heading the file did not write bold stays as it was
    ["cw", "rh", "fr", "fl", "fzr", "fzc", "hr", "hc", "dv", "cv"].forEach(function (k) { if (grid[k] != null) o[k] = grid[k]; });
    var t = table(o), w = 0, h = 0;
    (t.cw || []).forEach(function (v, k) { if (!(t.hc && t.hc.indexOf(k) >= 0)) w += v; });
    t.rows.forEach(function (row, k) { h += t.rh && t.rh[k] > 0 ? t.rh[k] : 0.3; });
    tput(t);                                                         // its formulas' results as the app works them out
    t.k = "table"; t.w = r2(Math.max(0.6, Math.min(40, w || m * 0.9))); t.h = r2(Math.max(0.3, Math.min(40, h)));
    return t;
  }
  function bookTable(B, i, range) {
    var S = bookSheet(B, i); if (!S) return null;
    var b = Array.isArray(range) && range.length === 4 ? range.map(function (v) { return Math.max(0, Math.round(+v || 0)); }) : bookUsed(B, i); if (!b) return null;
    var r0 = Math.min(b[0], b[2]), c0 = Math.min(b[1], b[3]), r1 = Math.max(b[0], b[2]), c1 = Math.max(b[1], b[3]);
    var said = { rows: 0, cols: 0, live: 0, file: 0, other: 0, out: 0, merged: 0, filters: 0, lostF: 0, frozen: 0, hidR: 0, hidC: 0, lists: 0, rules: 0, lostR: 0, codes: 0, charts: S.charts, pivots: S.pivots, macros: B.macros, links: B.links, cutR: 0, cutC: 0, look: 0 };
    if (r1 - r0 + 1 > LIMITS.rows) { said.cutR = r1 - r0 + 1 - LIMITS.rows; r1 = r0 + LIMITS.rows - 1; }
    if (c1 - c0 + 1 > LIMITS.cols) { said.cutC = c1 - c0 + 1 - LIMITS.cols; c1 = c0 + LIMITS.cols - 1; }
    var n = r1 - r0 + 1, m = c1 - c0 + 1, base = B.fonts[0] || {}, rows = [], r, c;
    said.rows = n; said.cols = m; said.range = boxSay([r0, c0, r1, c1]);
    for (r = r0; r <= r1; r++) { var row = []; for (c = c0; c <= c1; c++) row.push(bookCell(B, S, r, c, base)); rows.push(row); }
    // its formulas: each reference said from the table's own first cell. One of the set whose references all lie in the range is
    // worked out live; any other keeps its own words and the result the file saved ("from the file")
    var grown = [];
    rows.forEach(function (row, r9) { row.forEach(function (q, c9) {
      if (q.f || q.bd) said.look = 1;
      if (!q.fmx) return; var src = FORMULA.bare("=" + q.fmx), T = fmLex(src), outside = false, far = !T || T.some(function (t) { return t.k === "sheet" || (t.k === "op" && t.v === "!"); }) || /\[/.test(src);
      var mv = function (t) { var rr = t.r - r0, cc = t.c - c0; if (rr < 0 || cc < 0 || rr >= n || cc >= m) { outside = true; return null; } return { r: rr, c: cc, ar: t.ar, ac: t.ac }; };
      var moved = far ? src : fmSay(src, function (t) { var x = mv(t); return x ? refSay(x) : null; }, function (a, z) { var x = mv(a), y = mv(z); return x && y ? refSay(x) + ":" + refSay(y) : null; });
      var liveF = !far && !outside && q.arr !== 1 && src.length <= LIMITS.fm && FORMULA.placed(moved);
      if (liveF && !q.arr) moved = FORMULA.single(moved); if (liveF && q.arr && r9 + q.arr[0] <= n && c9 + q.arr[1] <= m) { if (FORMULA.before(moved)) q.fa = 1; if (q.arr[0] * q.arr[1] > 1) grown.push([r9, c9, q.arr[0], q.arr[1]]); } else if (q.arr) liveF = false;
      if (liveF) { q.fm = moved; said.live++; }
      else { q.fm = src.slice(0, LIMITS.fm); q.ff = 1; if (far) said.other++; else if (outside) said.out++; else said.file++; }
      delete q.fmx; delete q.arr;
    }); });
    // (step FN2) a formula that fills several cells: its own only where the app's answer has the very size it has in the file; the figures its cells held are the answer's then. Else every figure stays as the file has it
    if (grown.length) {
      var were = grown.map(function (g) { var l = []; for (var i = 0; i < g[2]; i++) for (var j = 0; j < g[3]; j++) if (i || j) { var y = rows[g[0] + i][g[1] + j]; l.push([y, y.t]); y.t = ""; } return l; }), res = FORMULA.tcalc({ rows: rows, days: 1 });
      grown.forEach(function (g, i) { var x = res[g[0]][g[1]]; if (x && x.box && x.box[0] === g[2] && x.box[1] === g[3]) return; var y = rows[g[0]][g[1]]; y.ff = 1; delete y.fa; said.live--; said.file++; were[i].forEach(function (w) { w[0].t = w[1]; }); });
    }
    rows.forEach(function (row) { row.forEach(function (q) { if (q.lost) said.codes++; delete q.lost; }); });
    // merged cells that start in the range (one that reaches past it is cut at its edge by the table's rule)
    S.merges.forEach(function (g) { if (g[0] < r0 || g[0] > r1 || g[1] < c0 || g[1] > c1) return; var q = rows[g[0] - r0][g[1] - c0]; q.cs = g[3] - g[1] + 1; q.rs = g[2] - g[0] + 1; said.merged++; });
    var grid = { rows: rows, cw: [], rh: [] };
    for (c = c0; c <= c1; c++) { var cw = S.cols[c] && S.cols[c].w > 0 ? S.cols[c].w : 8.43; grid.cw.push(r2(Math.max(0.2, Math.min(6, Math.floor(cw * 7 + 5) / 96)))); }
    for (r = r0; r <= r1; r++) grid.rh.push(S.rows[r] && S.rows[r].h > 0 ? r2(Math.max(0.1, Math.min(6, S.rows[r].h / 72))) : 0);
    // its filter: the sheet's filter row where it is the range's first row; a column's filter as the table keeps one (the values it
    // shows, or a condition); one the table has no twin for leaves its rows hidden as the file had them
    var af = S.af && S.af.box[0] === r0 && S.af.box[1] <= c1 && S.af.box[3] >= c0 && n > 1 ? S.af : null, carried = false;
    if (af) {
      grid.head = 1; grid.fr = 1; grid.fl = []; carried = true;
      var past = Math.max(1, af.box[2] - r0 + 1);                     // the rows of the range under the filter's own (a row of totals): a filter of values goes on showing them, a condition cannot
      af.cols.forEach(function (x) {
        var j = x.c - c0; if (j < 0 || j >= m) { said.lostF++; return; } var fl = null;      // a filter on a column the range leaves out: its rows stay hidden
        if (x.k === "v") { var want = {}; x.v.forEach(function (v) { want["~" + String(v).trim().toLowerCase()] = 1; }); var seen = {}, vals = [];
          for (var k = 1; k < n; k++) { var q = rows[k][j], t = String(q.t || "").trim(), shown = q.nf && tfig(q) ? tfmt(tfig(q), q.nf) : t; if ((k >= past || (t === "" ? x.blank : want["~" + t.toLowerCase()] || want["~" + String(shown).trim().toLowerCase()])) && !seen["~" + t]) { seen["~" + t] = 1; vals.push(t); } }
          fl = { c: j, k: "v", v: vals }; }
        else if (past < n) fl = null;
        else if (x.k === "top") fl = { c: j, k: "top", n: x.n };
        else if (x.k === "ops") {
          var num1 = function (o) { var f = tnum(String(o[1])); return f ? f.v : null; }, a = x.ops[0] ? num1(x.ops[0]) : null, z = x.ops[1] ? num1(x.ops[1]) : null, o1 = x.ops[0] && x.ops[0][0], o2 = x.ops[1] && x.ops[1][0];
          if (x.ops.length === 1 && a !== null && /^greaterThan/.test(o1)) fl = { c: j, k: "gt", a: a };
          else if (x.ops.length === 1 && a !== null && /^lessThan/.test(o1)) fl = { c: j, k: "lt", a: a };
          else if (x.ops.length === 2 && x.and && a !== null && z !== null && /^greaterThan/.test(o1) && /^lessThan/.test(o2)) fl = { c: j, k: "bt", a: a, b: z };
        }
        if (fl) { grid.fl.push(fl); said.filters++; } else said.lostF++;
      });
      if (said.lostF) { grid.fl = []; said.lostF += said.filters; said.filters = 0; carried = false; }      // one filter the table cannot keep: the rows stay hidden as the file had them, no filter is half kept
    }
    var hr = [], hc = [];
    for (r = r0 + 1; r <= r1; r++) if (S.rows[r] && S.rows[r].hid && !(carried && af && r <= af.box[2])) hr.push(r - r0);
    for (c = c0; c <= c1; c++) if (S.cols[c] && S.cols[c].hid) hc.push(c - c0);
    if (hr.length) grid.hr = hr;
    if (hc.length && hc.length < m) grid.hc = hc;
    if (S.fz && S.fz.r === r0 + 1 && n > 1) { grid.head = 1; grid.fzr = 1; }
    if (S.fz && S.fz.c === c0 + 1 && m > 1) grid.fzc = 1;
    // lists in cells: a column of the range one list covers; ticks: a column whose cells under the first row are all true or false
    var whole1 = function (boxes) { var got = -1; boxes.forEach(function (x) { if (x[1] === x[3] && x[1] >= c0 && x[1] <= c1 && x[0] <= r1 && x[2] >= Math.min(r1, r0 + 1)) got = x[1] - c0; }); return got; };
    var dv = [], hadD = {};
    S.dv.forEach(function (x) {
      var j = whole1(x.boxes); if (j < 0 || hadD[j]) return; var list = x.list;
      if (!list && x.from) { list = []; for (var rr = x.from[0]; rr <= Math.min(x.from[2], x.from[0] + 60); rr++) for (var cc = x.from[1]; cc <= Math.min(x.from[3], x.from[1] + 60); cc++) { var y = S.cells[rr + ":" + cc]; if (y && y.k && y.v !== "") list.push(y.k === "n" ? numSay(y.v) : String(y.v)); } }
      if (list && list.length) { hadD[j] = 1; dv.push({ c: j, k: "list", v: list.map(function (v) { return String(v).trim(); }) }); }
    });
    for (c = 0; c < m; c++) { if (hadD[c] || n < 2) continue; var ticks = 0, other = 0; for (r = 1; r < n; r++) { if (rows[r][c].tick) ticks++; else if (/\S/.test(rows[r][c].t || "")) other++; } if (ticks && !other) dv.push({ c: c, k: "tick" }); }
    rows.forEach(function (row) { row.forEach(function (q) { delete q.tick; }); });
    if (dv.length) { grid.dv = dv; said.lists = dv.length; }
    // colour rules: one a column, as the table keeps them (a scale, bars, a colour by a rule, arrows or dots, top or bottom, duplicates)
    var cv = [], hadC = {};
    S.cf.forEach(function (x) {
      var j = whole1(x.boxes), rule = null, a = x.f[0] != null ? tnum(x.f[0]) : null, z = x.f[1] != null ? tnum(x.f[1]) : null, col = HEX.test(x.col) ? x.col : "";
      if (j >= 0 && !hadC[j]) {
        if (x.type === "colorScale") { rule = { c: j, k: "scale" }; col = x.cols[x.cols.length - 1] || ""; }
        else if (x.type === "dataBar") { rule = { c: j, k: "bars" }; col = x.cols[0] || ""; }
        else if (x.type === "iconSet") rule = { c: j, k: "icons", s: /arrow/i.test(x.icons) ? "arrows" : "dots" };
        else if (x.type === "duplicateValues") rule = { c: j, k: "dup" };
        else if (x.type === "top10" && !x.pct) { rule = { c: j, k: "top", n: x.rank }; if (x.bottom) rule.low = 1; }
        else if (x.type === "containsText" && x.text) rule = { c: j, k: "hi", op: "has", w: x.text };
        else if (x.type === "cellIs" && a && /^greaterThan/.test(x.op)) rule = { c: j, k: "hi", op: "gt", a: a.v };
        else if (x.type === "cellIs" && a && /^lessThan/.test(x.op)) rule = { c: j, k: "hi", op: "lt", a: a.v };
        else if (x.type === "cellIs" && a && z && x.op === "between") rule = { c: j, k: "hi", op: "bt", a: a.v, b: z.v };
      }
      if (rule) { if (col && rule.k !== "icons") rule.col = col; hadC[j] = 1; cv.push(rule); said.rules++; }
      else if (x.boxes.some(function (bx) { return bx[0] <= r1 && bx[2] >= r0 && bx[1] <= c1 && bx[3] >= c0; })) said.lostR++;
    });
    if (cv.length) grid.cv = cv;
    var t = gridTable(grid);
    said.frozen = (t.fzr ? 1 : 0) + (t.fzc ? 1 : 0); said.hidR = (t.hr || []).length; said.hidC = (t.hc || []).length; said.filters = t.fr ? said.filters : 0; said.fr = t.fr ? 1 : 0;
    t.nm = line(S.name, 60);
    return { table: t, said: said };
  }
  // what a part of a sheet says, to draw it small or in the window that picks a range: each cell's words as they show (a formula as its
  // own letters), its fill, its words' colour and whether they are bold
  function bookPeek(B, i, box) {
    var S = bookSheet(B, i), out = []; if (!S || !box) return out;
    for (var r = box[0]; r <= box[2]; r++) { var row = []; for (var c = box[1]; c <= box[3]; c++) {
      var q = bookCell(B, S, r, c, null), x = { t: q.fmx ? "=" + q.fmx : q.nf && q.nf.k === "date" && tdOf(q.t, q.nf.p) ? tdfmt(tdOf(q.t, q.nf.p).v, q.nf.p) : q.nf && tfig(q) ? tfmt(tfig(q), q.nf) : q.t };
      x.t = line(words(x.t, 200), 60); if (q.fmx) x.fm = 1; if (q.f && q.f.fill) x.fill = q.f.fill; if (q.f && q.f.c) x.c = q.f.c; if (q.f && q.f.b) x.b = 1;
      row.push(x);
    } out.push(row); }
    return out;
  }
