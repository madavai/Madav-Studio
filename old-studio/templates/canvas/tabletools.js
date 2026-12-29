  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: chartPlain, cssDecl, csvText, hat, LFORMS, plain, sheet, tcsv, TF_OPEN, tfigs, tfind, tfMenu, tgroups, thash, tkeep, tlink, trepl, troom,
    tsheet, tshow, tspilt, tvals, tview, xfmt
  uses model.js: FONT, G, HEX, isObj, LIMITS, r2
  uses tables.js: colAZ, curSign, flOf, fmShift, FORMULA, numSay, tbody, tcalc, tcols, tcover, tdate, tdOf, tfig, thid, tnum, tres, TRULES, tsay,
    ttick
  uses sheetbook.js: BOOK, book, bookPeek, bookSheet, bookTable, bookUsed, boxOf, boxSay, figWords, gridTable, nfCode, xun
  */
  // ---- a table's filters (plan step N15a): which rows show, the table as it shows, a column's values and its groups. Their rules stand
  // in templates/cells.js (PORTAL.cells.rules, step TE1a); the canvas keeps the names, read from there
  var tshow = TRULES.tshow, tview = TRULES.tview, tgroups = TRULES.tgroups, tvals = TRULES.tvals;

  // ---- a chart's figures from a table (plan step S14's rule, made one rule here by step N15e; the owner's observation 84: "Chart beside,
  // kept linked: the table stays, a chart of its figures is placed beside it, a change of a figure changes the chart and a filter on the
  // table filters it"). Read from the table as it shows (`tview`: its filters, kept or for the moment, its hidden rows and columns left
  // out, a group's row of subtotals left out, every formula as its result): the rows under the header row and over the total row, each
  // figure read as it was typed (`tnum`, whatever its format), the header row's words the columns' names, a column written as currency a
  // measure of money in the company's currency (`o.cur`) and one written as a per cent with "%" (the reader's own rules for a column's
  // name). "Make it a chart" keeps these as figures of one's own; a linked chart draws them where the table stands, at each drawing.
  //   tfigs(q, { fl?, shut?, cur?, words? }) -> { names, kind ("f" figures | "w" words, a column each), cells (the names, then a row
  //   each, a figure as plain digits), figN (the columns of figures' names), first (the column that names the rows), cats (each row's
  //   name), series: [{ name, c (the column's place), v: [figures] }] } or null where the table holds no figure under its header row
  var LFORMS = ["columns", "bars", "line", "area", "pie"];
  function tfigs(q, o) {
    o = o || {};
    if (!isObj(q) || !Array.isArray(q.rows) || !q.rows.length) return null;
    var V = tview(q, o.fl, { shut: o.shut }), R = V.rows, n = R[0] ? R[0].length : 0, B = tbody(V), W = typeof o.words === "function" ? o.words : function (t) { return t; }, cur = o.cur || "";
    var body = [], i, j; for (i = B[0]; i < B[1]; i++) if (R[i] && !(V.sub && V.sub[i])) body.push(R[i]);
    var asSaid = function (c, t) { return t.pct || (c.nf && c.nf.k === "pct") ? TRULES.hundred(t.v) : t.v; };      // a column named in "%" says its figures in hundredths (25 for 25%), as a chart writes a measure of per cents (step TE1d)
    var names = [], kind = [];
    for (j = 0; j < n; j++) {
      var h0 = V.head ? String(R[0][j].t || "").replace(/\s+/g, " ").trim() : "", cs = body.map(function (r) { return r[j]; }).filter(function (c) { return /\S/.test(c.t || ""); });
      var fig = cs.length > 0 && cs.every(function (c) { return !!tfig(c); }), money = fig && cs.some(function (c) { return c.nf && (c.nf.k === "cur" || c.nf.k === "acc"); }), pct = fig && cs.some(function (c) { return (c.nf && c.nf.k === "pct") || (tfig(c) || {}).pct; });
      var nm = h0 || W("Column") + " " + (j + 1); if (names.indexOf(nm) >= 0) nm += " " + (j + 1);
      if (money && cur && nm.toUpperCase().indexOf(cur) < 0) nm += " (" + cur + ")"; if (pct && nm.indexOf("%") < 0) nm += " %";
      names.push(nm); kind.push(fig ? "f" : "w");
    }
    var figN = names.filter(function (x, k) { return kind[k] === "f"; }); if (!figN.length || !body.length) return null;
    var cells = [names].concat(body.map(function (r) { return r.map(function (c, k) { if (kind[k] !== "f") return String(c.t || "").replace(/\s+/g, " ").trim(); var t = tfig(c); return t ? String(asSaid(c, t)) : ""; }); }));
    var fc = kind.indexOf("w"), first = fc >= 0 ? names[fc] : names[0];
    var cats = body.map(function (r, k) { var t = fc >= 0 ? String(r[fc].t || "").replace(/\s+/g, " ").trim() : ""; return t || W("Row") + " " + (k + 1); });
    var series = []; kind.forEach(function (x, k) { if (x === "f" && k !== fc) series.push({ name: names[k], c: k, v: body.map(function (r) { var t = tfig(r[k]); return t ? asSaid(r[k], t) : 0; }) }); });
    var out = { names: names, kind: kind, cells: cells, figN: figN, first: first, cats: cats, series: series };
    (V.kd || []).forEach(function (r) { if (kind[r.c] === "f") (out.kinds = out.kinds || {})[names[r.c]] = r.k; }); return out;      // what a person says of a column's total goes with its figures (step R-Total-1)
  }

  // ---- a table's tools (plan step N15d; the owner's observation 84: "find and replace; download the table as a spreadsheet or CSV,
  // and link it to one of the user's data sources so it refreshes with a newer file"). Each is one rule here, naming no slide or theme,
  // read by the editing screen (and the renderer, for a link): what is kept stays values on the table.
  //   tfind(q, words)             -> the cells whose words hold `words` (any capitals; a formula's own letters where it has one): [[row, column]]
  //   trepl(q, words, by, at?)    -> `words` replaced by `by` in those cells (`at`: [row, column], that cell alone), in place: how many cells changed
  //   tcsv(q)                     -> the table as it shows, as text with commas (the rows and the columns that show; each cell as it is written; a tick TRUE or FALSE)
  //   tsheet(q, o)                -> the files of a workbook of one sheet ({ path: text }; o.name its sheet's name): every row in its place,
  //                                  figures as figures with their format, dates as days, ticks as TRUE or FALSE, formulas of the set as
  //                                  formulas with their results, rows hidden or filtered out and columns hidden hidden there too, the
  //                                  heading row and the first column frozen, merged cells, a column's list as the sheet's own list
  //   thash(cells)                -> a short mark of what a data set holds (the link's `h`: what the table last took from it)
  //   tlink(q, cells, same?)      -> the table with a data set's rows (`cells`: its names, then a row each): see `tlink`
  // find and replace: their rules stand in templates/cells.js (PORTAL.cells.rules, step TE1a)
  var tfind = TRULES.tfind, trepl = TRULES.trepl;
  // a cell of a file of lines that a spreadsheet would take for a formula (it begins with =, +, -, @ or a tab) is written as words,
  // with a leading apostrophe; a figure stays a figure (step SEC, the deep review's S12.5). One rule, `csvText`, for every such file
  function csvText(v) { v = String(v == null ? "" : v); return /^[=+\-@\t\r]/.test(v) && !/^[+-]?\d[\d.,]*(e[+-]?\d+)?%?$/i.test(v) ? "'" + v : v; }
  function tcsv(q) {
    var V = tview(q, undefined, { shut: [] }), SAY = tsay(V), cov = tcover(V), out = [];      // every group open: its rows are the table's
    V.rows.forEach(function (row, i) {
      if (V.sub && V.sub[i]) return;                                  // a group's row of subtotals is the screen's, not the table's
      out.push(row.map(function (c, j) {
        var a = cov[i][j], s = SAY[a[0]][a[1]], t = a[0] !== i || a[1] !== j ? "" : s.tick != null ? (s.tick ? "TRUE" : "FALSE") : csvText(s.t);
        return /[",\r\n]/.test(t) || /^\s|\s$/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
      }).join(","));
    });
    return out.join("\r\n") + "\r\n";
  }
  function xesc(v) { return String(v == null ? "" : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  // a cell's format as a spreadsheet writes one (its number format's code), from what is kept (`nf`)
  function xfmt(nf, o, d0) {
    if (!nf) return ""; if (nf.k === "text") return "@";
    var d = nf.d != null ? Math.max(0, Math.min(6, nf.d)) : nf.k === "acc" || nf.k === "sci" || (nf.k === "cur" && d0 == null) ? 2 : Math.min(6, d0 || 0), dec = d ? "." + new Array(d + 1).join("0") : "";
    if (nf.k === "date") return { d: "d mmm yyyy", n: "dd/mm/yyyy", m: "mmm yyyy", q: "mmm yyyy", t: "hh:mm", dt: "d mmm yyyy hh:mm", w: "ddd d mmm yyyy", l: "d mmmm yyyy", s: "hh:mm:ss" }[nf.p || "d"] || "d mmm yyyy";
    var quote = function (t) { return t ? '"' + t.replace(/"/g, '"\\""') + '"' : ""; }, sign = /^(cur|acc)$/.test(nf.k) || (nf.k === "short" && nf.cur) ? curSign(nf, o).trim() : "", whole0 = nf.th === 0 ? "0" : "#,##0";
    if (nf.k === "acc") { var ac = "_(" + quote(sign) + "* "; return ac + whole0 + dec + "_);" + ac + "(" + whole0 + dec + ");" + ac + '"\u2013"_);_(@_)'; }      // the sign at the left edge, the room of a bracket after a figure with none (step TE3b)
    var body = nf.k === "sci" ? "0" + dec + "E+00" : nf.k === "frac" ? "# " + (nf.p === "99" ? "??/??" : "?/" + nf.p) : nf.k === "dur" ? "[h]:mm" + (nf.p === "s" ? ":ss" : "") : nf.k === "own" ? quote(nf.pre || "") + whole0 + dec + quote(nf.suf || "") :
      quote(sign) + whole0 + (nf.k === "short" ? (nf.d != null ? dec : ".0") : dec) + (nf.k === "pct" ? "%" : "");
    var ng = nf.ng || "", neg = (/r/.test(ng) ? "[Red]" : "") + (/b/.test(ng) ? "(" + body + ")" : "-" + body);
    return ng ? body + ";" + neg : body;
  }
  function totalNf(nf, t) { var x = nf && nf.d == null && /^(num|cur|pct|own)$/.test(nf.k) ? tnum(t) : null; return x ? Object.assign({}, nf, { d: x.d }) : nf; }      // a total's form with the decimals its own words show
  function tsheet(q, o) {
    o = o || {};
    var T = tres(q), R = T.rows || [], n = R.length, m = n ? R[0].length : 0, cov = tcover(T), B = tbody(T), SAY = tsay(q, o), S = tshow(q), H = thid(q), W = tcols(Object.assign({}, q, { hc: [] }));
    var VW = tview(q, undefined, { shut: [] }), VS = tsay(VW);
    var DV = {}; (q.dv || []).forEach(function (r) { if (r.k !== "tick") DV[r.c] = r.v; });
    var fmts = [], xfs = [[0, 0]], xfOf = function (code, bold) { var id = 0; if (code) { id = fmts.indexOf(code); if (id < 0) { fmts.push(code); id = fmts.length - 1; } id += 164; } var k = -1; xfs.forEach(function (x, i) { if (x[0] === id && x[1] === (bold ? 1 : 0)) k = i; }); if (k < 0) { xfs.push([id, bold ? 1 : 0]); k = xfs.length - 1; } return k; };
    var addr = function (i, j) { return colAZ(j) + (i + 1); }, rows = [], merges = [], grows = false;
    // typed days go as days and a formula alive only where it says the same there (step DY1): the one rule of a data source's sheet (none in a downloaded page)
    var FD = (G.PORTAL.sources || {}).fileDays, isDay = function (c) { return !!c.nf && c.nf.k === "date" && tdOf(String(c.t || ""), c.nf.p); }, ONE = "1 Jan 2026", DAYF = ["d mmm yyyy", "d mmm yyyy hh:mm", "mmm yyyy", "yyyy-mm", "yyyy-m"];
    var DAY = FD ? FD({ n: B[1], m: m, from: B[0], raw: function (r, c) { var a = q.rows[r][c]; return typeof a.fm === "string" ? a.fm : isDay(a) ? ONE : String(a.t || ""); }, text: function (r, c) { return (q.rows[r][c].nf || {}).k === "text"; }, was: function (r, c) { return isDay(q.rows[r][c]) ? "" : q.rows[r][c].t; }, lies: function () { return null; },
      res: function (r, c) { if (q.rows[r][c].ff) return null; var a = R[r][c], d = isDay(a), x = d || tnum(a.t); return { v: x ? x.v : String(a.t || ""), t: d ? ONE : String(a.t || "") }; } }) : null;
    for (var i = 0; i < n; i++) {
      var cells = [], bold = (T.head && i === 0) || (T.total && n > 1 && i === n - 1);
      for (var j = 0; j < m; j++) {
        var a = cov[i][j]; if (a[0] !== i || a[1] !== j) continue;
        var c = R[i][j], said = SAY[i][j], st = 0, x = "", ref = addr(i, j), body = i >= B[0] && i < B[1];
        if ((c.cs || 1) > 1 || (c.rs || 1) > 1) merges.push(ref + ":" + addr(i + (c.rs || 1) - 1, j + (c.cs || 1) - 1));
        var src = q.rows[i][j], out1 = G.PORTAL.formula.out, ar = typeof src.fm === "string" && !src.ff && G.PORTAL.formula.fileMeta && G.PORTAL.formula.byCells(src, c.box, typeof c.err === "string" ? c.err : "") ? c.box || [1, 1] : null, dy = DAY && body && !(c.nf && c.nf.k === "text") ? (typeof src.fm === "string" ? DAY.of(String(c.t || "")) : DAY.cell(String(c.t || ""), j)) : null,
            fm = typeof src.fm === "string" && !src.ff && (!DAY || DAY.alive(src.fm, G.PORTAL.formula.newly(src))) ? (out1 ? out1(src.fm, ar && { n: n, a: B[0], z: B[1], cells: 1, fig: function () { return false; } }) || "" : src.fm.slice(1)) : "", t = String(c.t == null ? "" : c.t);
        if (said.tick != null && body) { st = xfOf("", bold); x = '<c r="' + ref + '" t="b"' + (st ? ' s="' + st + '"' : "") + "><v>" + (ttick(t) ? 1 : 0) + "</v></c>"; }
        else if (said.total && !/\S/.test(t)) {                       // the total row's cell left empty: its column's total, as a formula of the sheet's own
          var lk = R[B[0]] && R[B[0]][j] ? R[B[0]][j] : c; st = xfOf(xfmt(totalNf(c.nf || lk.nf, said.t), o), true);
          var vj = VW.oc.indexOf(j), vs = vj >= 0 && VS[VS.length - 1] ? VS[VS.length - 1][vj] : null;      // SUBTOTAL leaves out the rows hidden or filtered out, as the slide's total does
          x = '<c r="' + ref + '" s="' + st + '"><f>SUBTOTAL(' + (said.avg ? 101 : 109) + "," + addr(B[0], j) + ":" + addr(B[1] - 1, j) + ")</f><v>" + (vs && vs.total ? vs.fig : said.fig) + "</v></c>";
        }
        else if (!/\S/.test(t) && !fm) { st = xfOf("", bold); if (st) x = '<c r="' + ref + '" s="' + st + '"/>'; }
        else {
          var dx = c.nf && c.nf.k === "date" ? tdOf(t, c.nf.p) : dy, f = dx ? null : tfig({ t: t, nf: c.nf }), err = typeof c.err === "string" ? c.err : "";
          st = xfOf(dx ? (dx === dy ? DAYF[dy.d - 1] : xfmt(c.nf, o)) : f ? xfmt(TRULES.nfShown(c.nf, f), o, f.d) || (f.pct ? "0" + (f.d ? "." + new Array(f.d + 1).join("0") : "") + "%" : f.grp ? "#,##0" + (f.d ? "." + new Array(f.d + 1).join("0") : "") : "") : c.nf && c.nf.k === "text" ? "@" : "", bold);
          var sA = st ? ' s="' + st + '"' : "", cm = (ar = fm ? ar : null) ? ' cm="1"' : "", fx = fm ? (ar ? '<f t="array" ref="' + ref + (ar[0] * ar[1] > 1 ? ":" + addr(i + ar[0] - 1, j + ar[1] - 1) : "") + '">' : "<f>") + xesc(fm) + "</f>" : ""; if (ar) grows = true;
          sA += cm; if (err) x = '<c r="' + ref + '" t="e"' + sA + ">" + fx + "<v>" + xesc(err === "#CYCLE!" || err === "#ERROR!" ? "#VALUE!" : err) + "</v></c>";
          else if (dx) x = '<c r="' + ref + '"' + sA + ">" + fx + "<v>" + dx.v + "</v></c>";
          else if (f) x = '<c r="' + ref + '"' + sA + ">" + fx + "<v>" + f.v + "</v></c>";
          else if (fm) x = '<c r="' + ref + '" t="str"' + sA + ">" + fx + "<v>" + xesc(t) + "</v></c>";
          else x = '<c r="' + ref + '" t="inlineStr"' + sA + '><is><t xml:space="preserve">' + xesc(t) + "</t></is></c>";
        }
        if (x) cells.push(x);
      }
      var gone = (H.r[i] || (body && !S.rows[i])) ? ' hidden="1"' : "", tall = q.rh && q.rh[i] > 0 ? ' ht="' + Math.round(q.rh[i] * 72 * 100) / 100 + '" customHeight="1"' : "";
      rows.push('<row r="' + (i + 1) + '"' + gone + tall + ">" + cells.join("") + "</row>");
    }
    var cols = W.map(function (w, j) { var share = w > 0 ? w : q.w / Math.max(1, m); return '<col min="' + (j + 1) + '" max="' + (j + 1) + '" width="' + Math.max(4, Math.round(share * 96 / 7 * 100) / 100) + '" customWidth="1"' + (H.c[j] ? ' hidden="1"' : "") + "/>"; }).join("");
    var fr = q.fzr && T.head ? 1 : 0, fc = q.fzc ? 1 : 0, pane = fr || fc ? '<pane' + (fc ? ' xSplit="1"' : "") + (fr ? ' ySplit="1"' : "") + ' topLeftCell="' + addr(fr, fc) + '" activePane="' + (fr && fc ? "bottomRight" : fr ? "bottomLeft" : "topRight") + '" state="frozen"/>' : "";
    var dvs = Object.keys(DV).map(function (j) { var list = DV[j].map(function (v) { return v.replace(/[",]/g, " ").trim(); }).filter(Boolean).join(","); return list && list.length < 250 && B[1] > B[0] ? '<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="' + addr(B[0], +j) + ":" + addr(B[1] - 1, +j) + '"><formula1>"' + xesc(list) + '"</formula1></dataValidation>' : ""; }).filter(Boolean);
    var X0 = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", PK = "http://schemas.openxmlformats.org/package/2006/relationships";
    var name = String(o.name || q.nm || "Table").replace(/[\[\]:*?\/\\]/g, " ").replace(/\s+/g, " ").trim().slice(0, 31) || "Table";
    var sheet = X0 + '<worksheet xmlns="' + MAIN + '" xmlns:r="' + REL + '"><dimension ref="A1:' + addr(Math.max(0, n - 1), Math.max(0, m - 1)) + '"/><sheetViews><sheetView workbookViewId="0">' + pane + "</sheetView></sheetViews>" +
      '<sheetFormatPr defaultRowHeight="15"/><cols>' + cols + "</cols><sheetData>" + rows.join("") + "</sheetData>" +
      (q.fr && T.head && n > 1 ? '<autoFilter ref="A1:' + addr(Math.max(1, B[1] - 1), m - 1) + '"/>' : "") + (merges.length ? '<mergeCells count="' + merges.length + '">' + merges.map(function (r) { return '<mergeCell ref="' + r + '"/>'; }).join("") + "</mergeCells>" : "") +
      (dvs.length ? '<dataValidations count="' + dvs.length + '">' + dvs.join("") + "</dataValidations>" : "") + "</worksheet>";
    var styles = X0 + '<styleSheet xmlns="' + MAIN + '">' + (fmts.length ? '<numFmts count="' + fmts.length + '">' + fmts.map(function (f, i) { return '<numFmt numFmtId="' + (164 + i) + '" formatCode="' + xesc(f) + '"/>'; }).join("") + "</numFmts>" : "") +
      '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="' + xfs.length + '">' + xfs.map(function (x) { return '<xf numFmtId="' + x[0] + '" fontId="' + x[1] + '" fillId="0" borderId="0" xfId="0"' + (x[0] ? ' applyNumberFormat="1"' : "") + (x[1] ? ' applyFont="1"' : "") + "/>"; }).join("") + '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
    var files = {
      "[Content_Types].xml": X0 + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',
      "_rels/.rels": X0 + '<Relationships xmlns="' + PK + '"><Relationship Id="rId1" Type="' + REL + '/officeDocument" Target="xl/workbook.xml"/></Relationships>',
      "xl/workbook.xml": X0 + '<workbook xmlns="' + MAIN + '" xmlns:r="' + REL + '"><sheets><sheet name="' + xesc(name) + '" sheetId="1" r:id="rId1"/></sheets>' + (q.fr && T.head && n > 1 ? '<definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">\'' + xesc(name.replace(/'/g, "''")) + "'!$A$1:$" + colAZ(m - 1) + "$" + Math.max(2, B[1]) + "</definedName></definedNames>" : "") + '<calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>',
      "xl/_rels/workbook.xml.rels": X0 + '<Relationships xmlns="' + PK + '"><Relationship Id="rId1" Type="' + REL + '/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="' + REL + '/styles" Target="styles.xml"/></Relationships>',
      "xl/worksheets/sheet1.xml": sheet,
      "xl/styles.xml": styles
    };
    return grows ? G.PORTAL.formula.fileMeta(files) : files;
  }
  // a table's tools follow their rows and columns through a step of the editing screen (`tkeep`): its rule stands in templates/cells.js
  // (PORTAL.cells.rules, step TE1a)
  var tkeep = TRULES.tkeep;
  function thash(cells) { var s = JSON.stringify(Array.isArray(cells) ? cells : []), h = 5381; for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36) + (s.length % 1296).toString(36); }
  // a table linked to a data set (step N15d): the data set's names and rows come in under its header row. A column of the table whose
  // heading is a name of the data set (in any capitals) takes that column's words; a name the table does not have comes in as a column
  // at its right (twelve columns at the most); a column of the table's own (a heading the data set does not have: a formula, notes)
  // keeps its cells by their place, and a formula in it is carried down to a row that comes in (as the fill handle carries one). Its
  // rows are the data set's: a row typed by hand goes at the next refresh, the total row stays at the foot. A new row wears the look
  // of the last row before it. `cells`: the data set's names, then a row each (as PORTAL.shell.pages.figures gives them). `same`: the
  // Since step OE1 a column is the same column by its key: the table keeps which name each key had as it was last filled (`ln.c`), so a column renamed in the data set keeps its cells' look
  // and its place here and takes the new name (`cells.keys`, `cells.was`: PORTAL.shell.pages.linked); a heading the user typed another way is the table's own, as before
  // table itself is changed (the editing screen, inside one step of Undo, so references follow their cells), else a copy is given
  function tlink(q, cells, same) {
    if (!Array.isArray(cells) || !cells.length || !Array.isArray(cells[0])) return q;
    var t = same ? q : JSON.parse(JSON.stringify(q)), R = t.rows, names = cells[0].map(function (x) { return String(x == null ? "" : x).replace(/\s+/g, " ").trim(); });
    var data = cells.slice(1, LIMITS.rows), head0 = t.head ? R[0] : null, m0 = R[0].length, low = function (x) { return String(x || "").replace(/\s+/g, " ").trim().toLowerCase(); };
    var B = tbody(t), body = R.slice(B[0], B[1]), foot = t.total && R.length > 1 ? R[R.length - 1] : null;
    R.forEach(function (r) { r.forEach(function (c) { delete c.cs; delete c.rs; }); });
    // which column of the data set each column of the table takes (-1: its own), and the data set's names it has no column for
    var from = [], used = {}, keys = Array.isArray(cells.keys) ? cells.keys : [], was0 = Array.isArray(cells.was) ? cells.was : [], had = isObj(t.ln) && Array.isArray(t.ln.c) ? t.ln.c : [], at1 = function (hn, l) { for (var x = 0; x < l.length; x++) if (l[x] != null && low(l[x]) === hn && !used[x]) return x; return -1; };
    for (var j = 0; j < m0; j++) { var hn = head0 ? low(head0[j].t) : "", k = -1, p1 = hn && had.filter(function (y) { return low(y[1]) === hn; })[0]; if (p1) { k = keys.indexOf(p1[0]); if (used[k]) k = -1; } if (k < 0 && hn) k = at1(hn, names); if (k < 0 && hn && !had.length) k = at1(hn, was0); if (k >= 0) { used[k] = 1; if (low(names[k]) !== hn) { head0[j].t = names[k]; delete head0[j].runs; } } from.push(k); }
    // a column of its own left empty (and every column of a table with no heading of the data set's) gives way to the data set's
    var empty = function (j2) { return body.every(function (r) { return !/\S/.test(r[j2].t || "") && !r[j2].fm; }); };
    var keep = []; for (j = 0; j < m0; j++) if (from[j] >= 0 || !empty(j)) keep.push(j);
    var add = []; names.forEach(function (nm, x) { if (!used[x]) add.push(x); });
    var cols = keep.map(function (j2) { return { j: j2, k: from[j2] }; }).concat(add.map(function (x) { return { j: -1, k: x }; })).slice(0, LIMITS.cols);
    if (!cols.length) cols = [{ j: -1, k: 0 }];
    var look = body.length ? body[body.length - 1] : R[R.length - 1], blank = function (j2) { var c0 = j2 >= 0 && look[j2] ? look[j2] : {}, y = { t: "" }; if (c0.f) y.f = JSON.parse(JSON.stringify(c0.f)); if (c0.nf) y.nf = JSON.parse(JSON.stringify(c0.nf)); return y; };
    var nb = Math.max(1, Math.min(data.length, LIMITS.rows - 1 - (foot ? 1 : 0))), hf = head0 && head0.length ? head0[head0.length - 1].f : null;
    var rows = [];
    rows.push(cols.map(function (x) {                                // the header row: the table's own headings, a name of the data set where it has none
      if (head0 && x.j >= 0) { var h = head0[x.j]; if (x.k >= 0 && !/\S/.test(h.t || "")) h.t = names[x.k]; return h; }
      var y = { t: x.k >= 0 ? names[x.k] : "" }; if (hf) y.f = JSON.parse(JSON.stringify(hf)); return y;
    }));
    if (!head0 && !t.head) body = R.slice(0, foot ? R.length - 1 : R.length);
    var lastFm = {}; body.forEach(function (r, i) { cols.forEach(function (x, ci) { if (x.k < 0 && x.j >= 0 && typeof r[x.j].fm === "string" && !r[x.j].ff) lastFm[ci] = { fm: r[x.j].fm, i: i }; }); });
    for (var i = 0; i < nb; i++) {
      var src = data[i] || [], was = body[i] || null;
      rows.push(cols.map(function (x, ci) {
        var c = was && x.j >= 0 ? was[x.j] : blank(x.j);
        if (x.k >= 0) { c.t = String(src[x.k] == null ? "" : src[x.k]).slice(0, LIMITS.cell); if (c.nf && c.nf.h) c.t = TRULES.tper(c.t, c.nf); delete c.fm; delete c.ff; delete c.runs; }
        else if (!was && lastFm[ci]) c.fm = fmShift(lastFm[ci].fm, i - lastFm[ci].i, 0);
        return c;
      }));
    }
    if (foot) rows.push(cols.map(function (x) { return x.j >= 0 ? foot[x.j] : { t: "" }; }));
    if (!t.head) t.head = 1;
    // the column-wise rules follow their columns (a column of the table's own that gave way takes its rules with it)
    var to = function (j2) { for (var z = 0; z < cols.length; z++) if (cols[z].j === j2) return z; return -1; };
    ["cv", "fl", "dv", "kd"].forEach(function (k2) { if (!Array.isArray(t[k2])) return; t[k2] = t[k2].map(function (r) { var c2 = to(r.c); return c2 < 0 ? null : Object.assign({}, r, { c: c2 }); }).filter(Boolean); if (!t[k2].length) delete t[k2]; });
    if (t.kd) { t.kd = t.kd.filter(function (r) { return cols[r.c].k < 0; }); if (!t.kd.length) delete t.kd; }      // a column of the data set is what the data set says of it (step R-Total-1)
    if (Array.isArray(t.hc)) { t.hc = t.hc.map(to).filter(function (v) { return v >= 0; }); if (!t.hc.length) delete t.hc; }
    if (isObj(t.gb)) { var g2 = to(t.gb.c); if (g2 < 0) delete t.gb; else t.gb.c = g2; }
    if (Array.isArray(t.cw)) { var cw = cols.map(function (x) { return x.j >= 0 ? t.cw[x.j] || 0 : 0; }); if (cw.some(function (v) { return v > 0; })) t.cw = cw; else delete t.cw; }
    delete t.rh; delete t.hr;
    t.rows = rows;
    if (isObj(t.ln)) { t.ln.h = thash(cells); var c1 = cols.filter(function (x) { return x.k >= 0 && keys[x.k]; }).map(function (x) { return [keys[x.k], names[x.k]]; }); if (c1.length) t.ln.c = c1; else delete t.ln.c; }
    return t;
  }

  // a table that is only read says beside #SPILL! what is in the way (`q`: as it shows, its results its cells' words)
  function tspilt(q) {
    var t = G.PORTAL && G.PORTAL.shell && G.PORTAL.shell.lang && G.PORTAL.shell.lang.t || String;
    (q.rows || []).forEach(function (r) { r.forEach(function (c) { if (c.err === "#SPILL!" && c.t === c.err) { var w = FORMULA.spilt(c.q, t); if (w) c.t = c.err + " " + w; } }); }); return q;
  }
  // ---- an answer of several cells that has too few rows or columns under it (step FN2, 9658): the table grows by itself up to its limit wherever it is drawn anew, as one linked to a data set
  // does (its columns share its width, nothing else of the page moves). The rows go in at its foot, over its total row, and wear the look of the last row over them. Nothing typed is covered:
  // the very table where nothing is lacking, or where it would not reach (its cell then says what it needs). `same`: the table itself (the editing screen, inside one step of Undo)
  function troom(q, same) {
    var X = G.PORTAL && G.PORTAL.cells, R = (q && q.rows) || [], s, g, t, n = R.length, m, z, i, j; if (!n || !X || !X.act || !R.some(function (r) { return r.some(function (c) { return typeof c.fm === "string" && !c.ff && FORMULA.wide(c.fm); }); })) return q;
    if (!tcalc(q).some(function (r) { return r.some(function (x) { return !!x && !!x.v && x.v.e === "#SPILL!" && !!x.v.q && (x.v.q[0] === "room" || x.v.q[0] === "foot"); }); })) return q;
    s = X.sheet(q, [LIMITS.rows, LIMITS.cols]); g = X.act(s, { k: "room" }); if (g === s) return q; m = R[0].length; g = X.table(g); t = same ? q : JSON.parse(JSON.stringify(q)); z = q.total && n > 1 ? n - 1 : n;
    for (i = z; i < z + g.rows.length - n; i++) for (j = 0; j < m; j++) { var c0 = g.rows[z - 1][j], c = g.rows[i][j]; if (z > (q.head ? 1 : 0) && !c.f && !c.nf && !c.bd) { if (c0.f) c.f = JSON.parse(JSON.stringify(c0.f)); if (c0.nf) c.nf = JSON.parse(JSON.stringify(c0.nf)); } }
    t.rows = g.rows; ["cv", "fl", "dv", "kd", "hr", "gb", "rh"].forEach(function (k) { if (g[k] !== undefined) t[k] = g[k]; else delete t[k]; });
    if (Array.isArray(t.cw) && g.rows[0].length > m) { var cw = t.cw.slice(0, m), sum = 0; while (cw.length < g.rows[0].length) cw.push(cw[m - 1] || 0); cw.forEach(function (v) { sum += v; }); t.cw = cw.map(function (v) { return Math.round(v * Math.min(1, (t.w || sum) / (sum || 1)) * 1000) / 1000; }); }
    return t;
  }

  // ---- cells copied from a spreadsheet, as the clipboard's own words hold them (a table of rows and cells, each with its look):
  // read as text by fixed rules, never put into a page. Their values and their look come in; formulas and filters do not
  var CSS_NAMES = { black: "#000000", white: "#FFFFFF", red: "#FF0000", green: "#008000", blue: "#0000FF", yellow: "#FFFF00", gray: "#808080", grey: "#808080", silver: "#C0C0C0", orange: "#FFA500", purple: "#800080", navy: "#000080", teal: "#008080", maroon: "#800000", lime: "#00FF00", aqua: "#00FFFF", fuchsia: "#FF00FF", olive: "#808000" };
  function cssCol(v) {
    v = String(v || "").trim().toLowerCase(); var m;
    if ((m = /^#([0-9a-f]{3})$/.exec(v))) return ("#" + m[1].replace(/./g, "$&$&")).toUpperCase();
    if ((m = /^#([0-9a-f]{6})/.exec(v))) return "#" + m[1].toUpperCase();
    if ((m = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*([0-9.]+)\s*)?\)/.exec(v))) { if (m[4] !== undefined && +m[4] === 0) return ""; return "#" + [m[1], m[2], m[3]].map(function (x) { x = Math.min(255, +x); return (x < 16 ? "0" : "") + x.toString(16); }).join("").toUpperCase(); }
    return CSS_NAMES[v] || "";
  }
  function cssIn(v) { var m = /(-?\d*\.?\d+)\s*(pt|px|in|cm|mm)?/i.exec(String(v || "")); if (!m) return 0; var n = +m[1], u = (m[2] || "px").toLowerCase(); return u === "pt" ? n / 72 : u === "in" ? n : u === "cm" ? n / 2.54 : u === "mm" ? n / 25.4 : n / 96; }
  function cssDecl(text, into) {
    var out = into || {}, s = String(text || ""), i = 0, n = s.length, part = "", q = "", parts = [];
    for (; i < n; i++) { var ch = s.charAt(i); if (ch === "\\" && i + 1 < n) { part += ch + s.charAt(++i); continue; } if (q) { if (ch === q) q = ""; part += ch; continue; } if (ch === '"' || ch === "'") { q = ch; part += ch; continue; } if (ch === ";") { parts.push(part); part = ""; continue; } part += ch; }
    parts.push(part);
    parts.forEach(function (p) { var k = p.indexOf(":"); if (k < 1) return; var key = p.slice(0, k).trim().toLowerCase(); if (/^[a-z-]{1,40}$/.test(key)) out[key] = p.slice(k + 1).trim().replace(/\s*!important$/i, ""); });
    return out;
  }
  function hat(tag, k) { var m = new RegExp("(?:^|\\s)" + k + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>\"']+))", "i").exec(tag); return m ? xun(m[1] != null ? m[1] : m[2] != null ? m[2] : m[3]) : ""; }
  function cssEdge(v) {
    v = String(v || "").trim().toLowerCase(); if (!v || /^(none|0|hidden|initial|inherit|medium none)/.test(v) || /\bnone\b/.test(v)) return v ? 0 : undefined;
    var st = /\b(solid|dashed|dotted|double|hairline)\b/.exec(v); if (!st) return undefined;
    var wm = /(\d*\.?\d+)\s*(pt|px)/.exec(v), w = wm ? (wm[2] === "px" ? +wm[1] * 0.75 : +wm[1]) : /\bthick\b/.test(v) ? 2.25 : /\bmedium\b/.test(v) ? 1.5 : 1;
    var cm = /(#[0-9a-f]{3,6}|rgba?\([^)]*\))\s*$/.exec(v) || /\b([a-z]+)\s*$/.exec(v), col = cm ? cssCol(cm[1]) : "";
    var e = { c: col && col !== "#000000" ? col : "dark" }; w = Math.max(0.25, Math.min(6, Math.round(w * 4) / 4)); if (w >= 0.75 && w <= 1) w = 1; if (w !== 1) e.w = w; if (st[1] === "dashed") e.d = "dash"; else if (st[1] === "dotted") e.d = "dot";
    return e;
  }
  function pasteTable(html) {
    html = typeof html === "string" ? html.slice(0, BOOK.html) : ""; var lo = html.toLowerCase(), a = lo.indexOf("<table"), z = lo.lastIndexOf("</table"); if (a < 0) return null; if (z < a) z = html.length;
    // the looks the cells name (a sheet of styles, one rule a class), then each cell's own
    var rules = {}, base = {};
    html.replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, function (m0, css) {
      css.replace(/<!--|-->/g, " ").replace(/\/\*[\s\S]*?\*\//g, " ").replace(/([^{}]+)\{([^{}]*)\}/g, function (m1, sel, body) {
        sel.split(",").forEach(function (s) { s = s.trim().toLowerCase(); var cm = /^(?:td|th)?\.([\w-]{1,60})$/.exec(s); if (cm) rules[cm[1]] = cssDecl(body, rules[cm[1]]); else if (s === "td" || s === "th" || s === "table") cssDecl(body, base); });
        return "";
      });
      return "";
    });
    var body = html.slice(a, z), said = { rows: 0, cols: 0, live: 0, file: 0, other: 0, out: 0, merged: 0, filters: 0, lostF: 0, frozen: 0, hidR: 0, hidC: 0, lists: 0, rules: 0, lostR: 0, codes: 0, charts: 0, pivots: 0, macros: 0, links: 0, cutR: 0, cutC: 0, look: 0, pasted: 1 };
    var colsW = []; body.replace(/<col\b([^>]*)>/gi, function (m0, at) { var st = cssDecl(hat(at, "style")), w = st.width ? cssIn(st.width) : hat(at, "width") ? cssIn(hat(at, "width")) : 0, sp = Math.max(1, Math.min(60, parseInt(hat(at, "span"), 10) || 1)); while (sp-- > 0 && colsW.length < 200) colsW.push(w); return ""; });
    var grid = [], rh = [], under = {}, ri = -1, wide = 0, any = false, trRe = /<tr\b([^>]*)>([\s\S]*?)(?=<tr\b|<\/table|$)/gi, tm;
    while ((tm = trRe.exec(body)) && ri < 2000) {
      ri++; var trS = cssDecl(hat(tm[1], "style")), hh = trS.height ? cssIn(trS.height) : hat(tm[1], "height") ? cssIn(hat(tm[1], "height")) : 0, row = [], ci = 0, tdRe = /<t([dh])\b([^>]*)>([\s\S]*?)(?=<t[dh]\b|<\/tr|$)/gi, cm;
      while ((cm = tdRe.exec(tm[2])) && ci < 400) {
        while (under[ri + ":" + ci]) { row[ci] = { t: "" }; ci++; }
        var at = cm[2], inner = cm[3].replace(/<\/t[dh]\s*>[\s\S]*$/i, "").replace(/<(script|style)\b[\s\S]*?(?:<\/\1\s*>|$)/gi, ""), st = cssDecl("", Object.assign({}, base));
        hat(at, "class").split(/\s+/).forEach(function (cl) { var r = rules[cl.toLowerCase()]; if (r) Object.keys(r).forEach(function (k) { st[k] = r[k]; }); });
        cssDecl(hat(at, "style"), st);
        var text = xun(inner.replace(/<br\b[^>]*>/gi, "\n").replace(/<\/(?:p|div)\s*>/gi, "\n").replace(/<[^>]*>/g, "")).replace(/[ \t\r\f\u00a0]+/g, " ").replace(/ ?\n ?/g, "\n").trim();
        var q = { t: text }, f = {}, fw = String(st["font-weight"] || "").toLowerCase();
        if (cm[1].toLowerCase() === "h" || fw === "bold" || fw === "bolder" || +fw >= 600 || /^\s*(?:<(?:span|font|a|i|u|em)\b[^>]*>\s*)*<(b|strong)\b/i.test(inner)) f.b = 1;
        if (/italic/i.test(st["font-style"] || "") || /<(i|em)\b/i.test(inner)) f.i = 1;
        var deco = String(st["text-decoration"] || "") + " " + String(st["text-decoration-line"] || ""); if (/underline/i.test(deco) || /<u\b/i.test(inner)) f.u = 1; if (/line-through/i.test(deco) || /<(s|strike)\b/i.test(inner)) f.s = 1;
        var fc = /<font\b[^>]*\bcolor\s*=\s*["']?([^"'\s>]+)/i.exec(inner), col = cssCol(st.color) || (fc ? cssCol(fc[1]) : ""); if (col && col !== "#000000") f.c = col;
        var bg = cssCol(st["background-color"]) || cssCol(String(st.background || "").split(/\s+/)[0]) || cssCol(hat(at, "bgcolor")); if (bg) f.fill = bg;
        var al = String(st["text-align"] || hat(at, "align") || "").toLowerCase(); if (al === "left" || al === "right" || al === "center") f.al = al;
        var va = String(st["vertical-align"] || hat(at, "valign") || "").toLowerCase(); if (va === "top") f.an = "t"; else if (va === "middle") f.an = "m";
        var fs = st["font-size"] ? cssIn(st["font-size"]) * 72 : 0, fs0 = base["font-size"] ? cssIn(base["font-size"]) * 72 : 0; if (fs >= 3 && fs0 && Math.abs(fs - fs0) > 0.4) f.pt = Math.min(96, Math.round(fs * 2) / 2);
        var ff = String(st["font-family"] || "").split(",")[0].replace(/["']/g, "").trim(), ff0 = String(base["font-family"] || "").split(",")[0].replace(/["']/g, "").trim(); if (ff && ff0 && ff !== ff0 && FONT.test(ff)) f.font = ff;
        if (Object.keys(f).length) { q.f = f; }
        var bd = {}, all = st.border != null ? cssEdge(st.border) : undefined;
        [["t", "top"], ["r", "right"], ["b", "bottom"], ["l", "left"]].forEach(function (s) { var e = st["border-" + s[1]] != null ? cssEdge(st["border-" + s[1]]) : all; if (e) bd[s[0]] = e; });
        if (Object.keys(bd).length) q.bd = bd;
        // its figure and how it is written, where the spreadsheet said both (its own figure beside the words, its format's code)
        var code = String(st["mso-number-format"] || "").replace(/^["']|["']$/g, "").replace(/\\([0-9a-f]{4})/gi, function (all, x) { return String.fromCharCode(parseInt(x, 16)); }).replace(/\\(.)/g, "$1"), nf = code ? nfCode(code) : null, xm = /(?:^|\s)x:num\s*=\s*["']?(-?[0-9.]+(?:[eE][-+]?[0-9]+)?)/i.exec(at);
        if (xm && isFinite(+xm[1])) { q.t = figWords(+xm[1], nf); if (nf && nf.k) q.nf = nf; }
        else if (nf && nf.k && nf.k !== "date" && nf.k !== "text" && tnum(text) && !tnum(text).pre && !tnum(text).suf) { var tn = tnum(text); if (tn.pct === (nf.k === "pct")) { q.nf = nf; q.t = tn.pct ? numSay(TRULES.hundred(tn.v)) + "%" : numSay(tn.v); } }
        else if (nf && ((nf.k === "date" && tdate(text)) || nf.k === "text")) q.nf = nf;
        var cs = Math.max(1, Math.min(400, parseInt(hat(at, "colspan"), 10) || 1)), rs = Math.max(1, Math.min(2000, parseInt(hat(at, "rowspan"), 10) || 1));
        if (cs > 1) q.cs = cs; if (rs > 1) q.rs = rs; if (cs > 1 || rs > 1) said.merged++;
        for (var dr = 0; dr < rs; dr++) for (var dc = 0; dc < cs; dc++) if (dr || dc) under[(ri + dr) + ":" + (ci + dc)] = 1;
        if (q.f || q.bd) said.look = 1; if (/\S/.test(q.t)) any = true;
        row[ci] = q; ci += cs;
      }
      while (under[ri + ":" + ci]) { row[ci] = { t: "" }; ci++; }
      grid.push(row); rh.push(hh); wide = Math.max(wide, row.length);
    }
    while (grid.length && !grid[grid.length - 1].some(function (q) { return q && (/\S/.test(q.t) || q.f || q.bd); })) { grid.pop(); rh.pop(); }
    if (!grid.length || !wide || !any) return null;
    if (grid.length > LIMITS.rows) { said.cutR = grid.length - LIMITS.rows; grid = grid.slice(0, LIMITS.rows); rh = rh.slice(0, LIMITS.rows); }
    if (wide > LIMITS.cols) { said.cutC = wide - LIMITS.cols; wide = LIMITS.cols; }
    grid = grid.map(function (row) { var out = []; for (var j = 0; j < wide; j++) out.push(row[j] || { t: "" }); return out; });
    said.rows = grid.length; said.cols = wide;
    var cw = []; for (var j2 = 0; j2 < wide; j2++) cw.push(r2(Math.max(0.2, Math.min(6, colsW[j2] > 0 ? colsW[j2] : 0.67))));
    var t = gridTable({ rows: grid, cw: cw, rh: rh.map(function (v) { return v > 0.26 ? r2(Math.min(6, v)) : 0; }) });
    return { table: t, said: said };
  }
  var sheet = { book: book, used: bookUsed, peek: bookPeek, table: bookTable, paste: pasteTable, range: boxOf, say: boxSay, box: function (B, i) { var S = bookSheet(B, i); return S && S.box ? S.box.slice() : null; }, of: function (B, i) { var S = bookSheet(B, i); return S ? { big: S.big, more: S.more, charts: S.charts, pivots: S.pivots, cells: S.n } : null; }, LIMITS: BOOK };

  // the filter menu of a table's heading (step N15a; the mock's section 11): one menu of the screen's own, the house's menu rows, never a
  // dropdown. The editing screen and a slide read or presented open the same one. Its column's heading; where the screen can sort
  // (`o.sort`), A → Z and Z → A; Search values; Select all and the column's values, ticked where they show; By condition, where the
  // column holds figures: None, Greater than, Less than, Between, Top 10 (a short choice is a row of buttons); Clear this filter and
  // Apply. It keeps nothing: `o.done(fl)` is told the table's filters as they are to be (the column's own taken out when it shows
  // everything), `o.sort(down)` a sort asked. Escape shuts it, the focus back on what opened it (`o.from`).
  //   tfMenu({ q, c, fl?, from, x, y, done, sort?, doc?, host? }) -> the menu (appended to `host`, else the document's body; `.shut()` takes it away)
  var TF_OPEN = null;
  function tfMenu(o) {
    if (TF_OPEN) TF_OPEN.shut();
    var D = o.doc || G.document, q = o.q, c = o.c, F = (Array.isArray(o.fl) ? o.fl : q.fl || []).filter(isObj), mine = F.filter(function (f) { return f.c === c; })[0] || null;
    var vals = tvals(q, c, F), figs = vals.some(function (v) { return !!tnum(v.k); }), cov = tcover(q), hc = q.rows[0] ? q.rows[0][cov[0][c][1]] : null, name = String(hc && hc.t || "").trim();
    var tick = {}; vals.forEach(function (v) { tick["~" + v.t] = !mine || mine.k !== "v" || mine.v.indexOf(v.t) >= 0; });
    var kind = mine && mine.k !== "v" ? mine.k : "", A = mine && mine.a != null ? mine.a : "", Bv = mine && mine.b != null ? mine.b : "", per = TRULES.isPerCol(q, c), N = mine && mine.n ? mine.n : 10;
    var NS = "http://www.w3.org/2000/svg";
    function mk(tag, cls, txt) { var e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
    function svg(paths) { var s0 = D.createElementNS(NS, "svg"); s0.setAttribute("viewBox", "0 0 24 24"); s0.setAttribute("aria-hidden", "true"); paths.forEach(function (d) { var pa = D.createElementNS(NS, "path"); pa.setAttribute("d", d); s0.appendChild(pa); }); return s0; }
    function btn(cls, txt, fn, ic) { var b = mk("button", cls); b.type = "button"; if (ic) b.appendChild(svg(ic)); b.appendChild(mk("span", "", txt)); b.addEventListener("click", function (e) { e.stopPropagation(); fn(e); }); return b; }
    var M = mk("div", "pl-menu cv-tfm"); M.id = "cv-tfm"; M.setAttribute("role", "dialog"); M.setAttribute("aria-label", "Filter: " + (name || "Column")); M.setAttribute("data-c", String(c));
    var hd = mk("b", "cv-tfn", name || "Column"); hd.setAttribute("translate", "no"); M.appendChild(hd);
    if (typeof o.sort === "function") {
      var two = mk("div", "cv-tf2");
      two.appendChild(btn("cv-tfo", "A → Z", function () { shut(); o.sort(false); }, ["M4 7h9", "M4 12h6", "M4 17h3", "M17 5v14", "M14 16l3 3 3-3"]));
      two.appendChild(btn("cv-tfo", "Z → A", function () { shut(); o.sort(true); }, ["M4 7h3", "M4 12h6", "M4 17h9", "M17 5v14", "M14 16l3 3 3-3"]));
      two.firstChild.setAttribute("data-do", "az"); two.lastChild.setAttribute("data-do", "za"); M.appendChild(two);
    }
    var find = mk("input", "cv-tfs"); find.type = "search"; find.placeholder = "Search values"; find.setAttribute("aria-label", "Search values"); M.appendChild(find);
    var list = mk("div", "cv-tfl"); list.setAttribute("role", "group"); M.appendChild(list);
    var TICK = ["M5 12.5l4.5 4.5L19 7.5"];
    function row(label, on, fn, count, own) {
      var b = mk("button", "cv-tfv" + (on ? " on" : "")); b.type = "button"; b.setAttribute("role", "menuitemcheckbox"); b.setAttribute("aria-checked", String(on));
      var bx = mk("i", "cv-tfx"); bx.appendChild(svg(TICK)); b.appendChild(bx);
      var w = mk("span", "", label); if (own) w.setAttribute("translate", "no"); b.appendChild(w);
      if (count != null) b.appendChild(mk("small", "", String(count)));
      b.addEventListener("click", function (e) { e.stopPropagation(); fn(); });
      return b;
    }
    function seen() { var t = find.value.trim().toLowerCase(); return vals.filter(function (v) { return !t || (v.say || v.t).toLowerCase().indexOf(t) >= 0; }); }
    function paintList() {
      list.textContent = "";
      var vs = seen(), all = vs.length > 0 && vs.every(function (v) { return tick["~" + v.t]; }), fo = D.activeElement && list.contains(D.activeElement) ? D.activeElement : null, keep = fo ? fo.getAttribute("data-v") : null, keepAll = !!fo && fo.getAttribute("data-do") === "all";
      var sa = row("Select all", all, function () { vs.forEach(function (v) { tick["~" + v.t] = !all; }); kind = ""; paintList(); paintCond(); }); sa.setAttribute("data-do", "all"); list.appendChild(sa);
      vs.forEach(function (v) { var r = row(v.t ? v.say || v.t : "(Empty)", !!tick["~" + v.t], function () { tick["~" + v.t] = !tick["~" + v.t]; kind = ""; paintList(); paintCond(); }, v.n, !!v.t); r.setAttribute("data-v", v.t); list.appendChild(r); });
      if (!vs.length) list.appendChild(mk("small", "cv-tfe", "No value matches."));
      if (kind) list.classList.add("off"); else list.classList.remove("off");
      var again = keepAll ? list.querySelector('[data-do="all"]') : keep != null ? list.querySelector('[data-v="' + keep.replace(/["\\]/g, "\\$&") + '"]') : null; if (again) again.focus();
    }
    find.addEventListener("input", paintList);
    var cond = null, fa, fb, fn0;
    function paintCond() {
      if (!cond) return;
      Array.prototype.forEach.call(cond.querySelectorAll(".cv-tfk"), function (b) { var on = b.getAttribute("data-k") === kind; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); });
      fa.hidden = !(kind === "gt" || kind === "lt" || kind === "bt"); fb.hidden = kind !== "bt"; fn0.hidden = kind !== "top"; [fa, fb].forEach(function (i) { if (i.parentNode.className.indexOf("fig-in") >= 0) i.parentNode.hidden = i.hidden; });
    }
    if (figs) {
      cond = mk("div", "cv-tfc"); cond.appendChild(mk("small", "cv-tfh", "By condition"));
      var seg = mk("div", "cv-tfg"); seg.setAttribute("role", "group"); seg.setAttribute("aria-label", "By condition");
      [["", "None"], ["gt", "Greater than"], ["lt", "Less than"], ["bt", "Between"], ["top", "Top 10"]].forEach(function (k) {
        var b = btn("cv-tfk", k[1], function () { kind = k[0]; paintCond(); paintList(); var f = kind === "top" ? fn0 : kind ? fa : null; if (f) f.focus(); }); b.setAttribute("data-k", k[0]); seg.appendChild(b);
      });
      cond.appendChild(seg);
      var fields = mk("div", "cv-tff"), FG = G.PORTAL && G.PORTAL.ticks && G.PORTAL.ticks.figure ? G.PORTAL.ticks : null;
      var field = function (cls, lab, v) { var i = mk("input", "cv-tfi " + cls); i.type = "number"; i.step = "any"; i.setAttribute("aria-label", lab); i.placeholder = lab; if (v !== "" && v != null) i.value = String(v); fields.appendChild(cls !== "n" && FG ? FG.figure(i) : i); return i; };      // a figure typed as everywhere (step R-Typed, decision 10227)
      fa = field("a", "Figure", per && A !== "" ? TRULES.hundred(A) : A); fb = field("b", "And", per && Bv !== "" ? TRULES.hundred(Bv) : Bv); fn0 = field("n", "How many", N); fn0.min = "1"; fn0.step = "1";      // a column of per cents: its limits are typed in per cent (20 for 20%)
      cond.appendChild(fields); M.appendChild(cond);
    }
    var foot = mk("div", "cv-tft");
    var clr = btn("cv-tfo", "Clear this filter", function () { shut(); o.done(F.filter(function (f) { return f.c !== c; })); }); clr.setAttribute("data-do", "clear"); clr.disabled = !mine;
    var ok = btn("cv-tfo p", "Apply", function () { var f = made(); if (f === false) return; shut(); o.done(F.filter(function (x) { return x.c !== c; }).concat(f ? [f] : []).sort(function (a, b) { return a.c - b.c; })); }); ok.setAttribute("data-do", "apply");
    foot.appendChild(clr); foot.appendChild(ok); M.appendChild(foot);
    // the filter the menu says: a condition (its figures read), the values ticked (none: the column shows everything), or false where a figure is missing
    function made() {
      var rd = function (i) { var v = i._fig ? G.PORTAL.ticks.value(i) : parseFloat(i.value); return isFinite(v) ? v : null; };
      if (kind === "top") { var n0 = rd(fn0); if (n0 == null || n0 < 1) { fn0.focus(); return false; } return flOf({ c: c, k: "top", n: Math.round(n0) }, q.rows[0].length); }
      if (kind) { var a = rd(fa), b = rd(fb); if (per) { if (a != null) a /= 100; if (b != null) b /= 100; } if (a == null) { fa.focus(); return false; } if (kind === "bt" && b == null) { fb.focus(); return false; } return flOf({ c: c, k: kind, a: a, b: b }, q.rows[0].length); }
      var on = vals.filter(function (v) { return tick["~" + v.t]; }).map(function (v) { return v.t; });
      if (on.length === vals.length) return null;
      return { c: c, k: "v", v: on };
    }
    function shut() { if (TF_OPEN !== api) return; TF_OPEN = null; if (G.PORTAL && G.PORTAL.away) G.PORTAL.away.done(M); M.remove(); if (o.from) { o.from.setAttribute("aria-expanded", "false"); try { o.from.focus({ preventScroll: true }); } catch (e) {} } }
    M.addEventListener("keydown", function (e) {
      e.stopPropagation();
      if (e.key === "Escape") { e.preventDefault(); shut(); return; }
      if (e.key === "Enter" && e.target && e.target.tagName === "INPUT") { e.preventDefault(); ok.click(); return; }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        var bs = Array.prototype.slice.call(M.querySelectorAll("button:not(:disabled),input")).filter(function (x) { return !x.hidden && x.offsetParent !== null; }), i = bs.indexOf(D.activeElement);
        if (e.target && (e.target.type === "number" || e.target._fig)) return; e.preventDefault(); var to = bs[(i + (e.key === "ArrowDown" ? 1 : bs.length - 1)) % bs.length]; if (to) to.focus();
      }
    });
    ["click", "pointerdown", "pointerup", "wheel"].forEach(function (t) { M.addEventListener(t, function (e) { e.stopPropagation(); }); });
    paintList(); paintCond();
    (o.host || D.body).appendChild(M);
    var W = D.documentElement.clientWidth || 1024, H = D.documentElement.clientHeight || 768;
    M.style.left = Math.max(8, Math.min(W - M.offsetWidth - 8, o.x || 0)) + "px"; M.style.top = Math.max(8, Math.min(H - M.offsetHeight - 8, o.y || 0)) + "px";
    if (o.from) o.from.setAttribute("aria-expanded", "true");
    if (G.PORTAL && G.PORTAL.away) G.PORTAL.away.open(M, { by: o.from, shut: function () { shut(); } });      // a press elsewhere shuts it (observation 451)
    var first = list.querySelector("button"); if (first) first.focus({ preventScroll: true });
    var api = TF_OPEN = { el: M, shut: shut };
    return api;
  }

  // ---- a live chart's description (slides only): plain values, the engine's own `clean` reads it when it is drawn
  // the colours a chart's members wear, by their names, which are the reader's own words ("North bay"): a name as it is, a colour as six digits (step OP1: `plain` keeps the keys of a
  // description alone, so a member of two words lost its colour on a slide)
  function namedInks(c) { var o = {}; Object.keys(c).slice(0, 60).forEach(function (k) { if (k.length <= 200 && !/[\u0000-\u001f]/.test(k) && k !== "__proto__" && typeof c[k] === "string" && HEX.test(c[k])) o[k] = c[k].toUpperCase(); }); return o; }
  // a chart's description as a slide keeps it: `plain`, and what it keeps by a reader's own words as it is: the colours of its legend and of its parts, and its order by hand,
  // whose list for several groupings together stands under "*" (step CP1b)
  function chartPlain(k) {
    var o = plain(k, 0); ["colors", "pc"].forEach(function (x) { if (isObj(k[x])) o[x] = namedInks(k[x]); });
    if (isObj(k.hand) && Array.isArray(k.hand["*"])) { o.hand = isObj(o.hand) ? o.hand : {}; o.hand["*"] = plain(k.hand["*"], 1); } return o;
  }
  function plain(v, d) {
    if (v === null || typeof v === "boolean") return v;
    if (typeof v === "number") return isFinite(v) ? v : undefined;
    if (typeof v === "string") return v.slice(0, 600);
    if (d >= 6 || typeof v !== "object") return undefined;
    if (Array.isArray(v)) { var a = []; v.slice(0, 60).forEach(function (x) { x = plain(x, d + 1); if (x !== undefined) a.push(x); }); return a; }
    var o = {};
    Object.keys(v).slice(0, 60).forEach(function (k) { if (!/^[A-Za-z_$][\w$-]{0,39}$/.test(k) || k === "__proto__" || k === "constructor" || k === "prototype") return; var x = plain(v[k], d + 1); if (x !== undefined) o[k] = x; });
    return o;
  }

