  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: BOOK, book, bookPeek, bookSheet, bookTable, bookUsed, boxOf, boxSay, figWords, gridTable, nfCode, xun
  uses model.js: G, HEX, LIMITS, line, r2, words
  uses tables.js: colAZ, colNo, fmLex, fmSay, fmShift, FORMULA, NF_FR, numSay, refSay, SIDES, table, tdfmt, tdOf, tfig, tfmt, tnum, tput
  */
  // ---- a spreadsheet's table brought in whole. The reader is packages/ground-reading/src/sheetbook-workbook-read.ts: its sheets and cells, their look, formulas, filters and
  // rules, and a range of it, or cells copied from a spreadsheet, as the canvas's table. What stands here is a file's number format, which the reader asks for (`nfBook`),
  // and the lines that hand the reader what it asks of the canvas's rules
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
  var WORKBOOK = G.PORTAL.cutCellsTableRules.workbookRead({ BLACK: "#000000", LIMITS: LIMITS, HEX: HEX, SIDES: SIDES, nfBook: nfBook, fmLex: fmLex, fmSay: fmSay, fmShift: fmShift, refSay: refSay, colNo: colNo, colAZ: colAZ,
    formula: { bare: FORMULA.bare, placed: FORMULA.placed, single: FORMULA.single, before: FORMULA.before, tcalc: FORMULA.tcalc }, numSay: numSay, tnum: tnum, tfig: tfig, tfmt: tfmt, tdOf: tdOf, tdfmt: tdfmt, table: table, tput: tput,
    line: line, words: words, r2: r2 });
  var BOOK = WORKBOOK.BOOK, bookSheet = WORKBOOK.bookSheet;
  // tabletools.js is read before this file and takes these nine as it is read: each stands here as a function and hands the question on
  function xun(s) { return WORKBOOK.xun.apply(this, arguments); }
  function figWords(v, nf) { return WORKBOOK.figWords.apply(this, arguments); }
  function gridTable(grid) { return WORKBOOK.gridTable.apply(this, arguments); }
  function boxOf(s) { return WORKBOOK.boxOf.apply(this, arguments); }
  function boxSay(b) { return WORKBOOK.boxSay.apply(this, arguments); }
  function book(read, names) { return WORKBOOK.book.apply(this, arguments); }
  function bookUsed(B, i) { return WORKBOOK.bookUsed.apply(this, arguments); }
  function bookPeek(B, i, box) { return WORKBOOK.bookPeek.apply(this, arguments); }
  function bookTable(B, i, range) { return WORKBOOK.bookTable.apply(this, arguments); }
