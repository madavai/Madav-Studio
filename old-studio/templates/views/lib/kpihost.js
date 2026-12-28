// What the KPI engine (lib/widgets.js) needs from a page: a dashboard made from a file. The page hands over its table (dims,
// cols, rows: the same shape as every data file), its measures and its own filters; this host supplies the small parts the
// engine draws with (a select, a panel, a table, a tip, a pager) and returns the board. So a reader arranges every dashboard's
// KPIs the same way: the plus, the pencil, views, sharing.
//
//   var board = PORTAL.kpiHost({ root, ctx, key, title, table: { dims, C, M }, DIMS, measures, unit, first, panel,
//                                rows(), picked(dim, ix), choose(pairs), monthPicked(month), render(), rangeText(), register(api) })
//   board([{ id, name, size, draw }])  ->  the element with the block's KPIs
//
// PORTAL.sheet(ctx, file, title, head, rows): a workbook of one sheet, written in the page (texts as texts, figures as
// numbers, the first row frozen); where the page has no part that writes workbooks, the same as text with commas.
// Since step DA4g2 a cell may be { f, v }: a formula cell (`f` the file's formula text, `v` its result kept beside it; `d` its result is a day and is written as one, step SV1), and `o.widths`
// gives each column its width in inches (0: as it comes); a workbook with neither is written byte for byte as before.
(function () {
  // `chart`: the workbook also draws the figures as a chart of a spreadsheet's own, which follows the cells when they are changed:
  //   { kind: "col" | "bar" | "line" | "area" | "pie" | "ring", series: [columns of figures], stacked, full }; the first column names what is drawn.
  PORTAL.sheet = function (ctx, file, title, head, rows, chart, o) {
    // as text with commas, where the page writes no workbook or where it is asked for (`o.csv`, step OUT): a figure its digits, money with its sign, a per cent with its own, a day as 2026-02-15, which every
    // program reads as that day; words that begin as a formula does get an apostrophe before them (the canvas's one rule, `csvText`), so another person's words never run in the program that opens the file
    if (!PORTAL.zip || (o && o.csv)) {
      var q = function (v) {
        var S = PORTAL.sources, two = function (x) { return (x < 10 ? "0" : "") + x; }, x, d, digits = function (n) { return /e/.test(String(n)) ? n.toLocaleString("en-US", { useGrouping: false, maximumFractionDigits: 20 }) : String(n); }; if (typeof v === "number") return digits(v);
        if (v && v.nf && typeof v.v === "number" && S) return quoted(S.figWords(v.nf.k === "pct" ? +(v.v * 100).toPrecision(15) : v.v, v.nf));
        if (v && v.d && typeof v.v === "number") { x = new Date(Math.round((v.v - 25569) * 86400) * 1000); d = x.getUTCFullYear() + "-" + (v.d === 5 ? x.getUTCMonth() + 1 : two(x.getUTCMonth() + 1)); return v.d > 2 ? d : d + "-" + two(x.getUTCDate()) + (v.d === 2 ? " " + two(x.getUTCHours()) + ":" + two(x.getUTCMinutes()) + (x.getUTCSeconds() ? ":" + two(x.getUTCSeconds()) : "") : ""); }
        if (v && typeof v === "object") v = v.v && typeof v.v === "object" ? v.v.e : v.v; if (typeof v === "boolean") return v ? "TRUE" : "FALSE"; if (typeof v === "number") return digits(v);
        return quoted(PORTAL.canvas && PORTAL.canvas.csvText ? PORTAL.canvas.csvText(v) : String(v == null ? "" : v));
      }, quoted = function (v) { return /[",\r\n]|^\s|\s$/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
      return ctx.offer(file + ".csv", "\ufeff" + [head].concat(rows).map(function (r) { return r.map(q).join(","); }).join("\r\n"), "text/csv");
    }
    var esc = function (v) { return String(v == null ? "" : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
    var txt = function (v) { return '<c t="inlineStr"><is><t xml:space="preserve">' + esc(v) + "</t></is></c>"; }, num = function (v) { return "<c><v>" + (isFinite(v) ? v : 0) + "</v></c>"; };
    // a formula cell (step DA4g2): its formula and its result as the file keeps them (a figure, a truth, an error the file knows, else words)
    var FERR = { "#NULL!": 1, "#DIV/0!": 1, "#VALUE!": 1, "#REF!": 1, "#NAME?": 1, "#NUM!": 1, "#N/A": 1, "#SPILL!": 1, "#CALC!": 1 }, fms = 0, grows = false, days = 0, WORN = [["d\\ mmm\\ yyyy"], ["d\\ mmm\\ yyyy\\ hh:mm"], ["mmm\\ yyyy"]], wornAt = {};      // `WORN`: the forms its cells wear, a style each after the plain one: a day, a day with its hour, a month, then a column's own as they are met
    // a form of the panel's card Number as a file writes it (step IN2, part B): money with its sign, a per cent, an hour, a plain figure
    var formed = function (nf) {      // its decimals are said by who hands the cell (`nfShown` of the cells' rules)
      var k = JSON.stringify(nf); if (!wornAt[k]) { WORN.push([PORTAL.canvas.numFmt(nf)]); wornAt[k] = WORN.length; } return wornAt[k];
    };
    var coded = function (t) { if (!wornAt[t]) { WORN.push([t]); wornAt[t] = WORN.length; } return wornAt[t]; };      // a month in figures as it stands (step DY1)
    // `ar` (step FN2): how many rows and columns a formula fills from its own cell on (`r`, `c`: its place from 0, the headings' row the first): it stands there as one that fills them, whatever their number becomes
    var fm = function (v, r, c) { if (!v.ar || v.f == null) return fm1(v, ""); grows = true; var A = PORTAL.formula.addr; return fm1(v, ' t="array" ref="' + A(r, c) + (v.ar[0] * v.ar[1] > 1 ? ":" + A(r + v.ar[0] - 1, c + v.ar[1] - 1) : "") + '"').replace("<c", '<c cm="1"'); };
    var fm1 = function (v, way) { var x = v.v, f = v.f == null ? "" : "<f" + way + ">" + esc(v.f) + "</f>"; if (f) fms++; if (v.nf && typeof x === "number") { days++; return '<c s="' + formed(v.nf) + '">' + f + "<v>" + x + "</v></c>"; } if (v.d && typeof x === "number") { days++; return '<c s="' + (v.d > 3 ? coded(v.d > 4 ? "yyyy\\-m" : "yyyy\\-mm") : v.d) + '">' + f + "<v>" + x + "</v></c>"; } if (typeof x === "number") return "<c>" + f + "<v>" + (isFinite(x) ? x : 0) + "</v></c>"; if (typeof x === "boolean") return '<c t="b">' + f + "<v>" + (x ? 1 : 0) + "</v></c>";
      if (x && typeof x === "object" && FERR[x.e]) return '<c t="e">' + f + "<v>" + x.e + "</v></c>"; return '<c t="str">' + f + "<v>" + esc(x && typeof x === "object" ? x.e : x) + "</v></c>"; };
    // The sheet is written in pieces (step DA3p2d, decision 9148): a table of any size was one text before, which a browser refuses
    // past about half a billion characters ("Invalid string length" at 1,000,000 rows by 14 columns). Each piece of rows is made
    // into its bytes by itself and the bytes are joined once, the same bytes as the one text gave; a table past PIECE cells gives
    // the screen its turn between pieces (and then answers with a promise, as `ctx.offer` does).
    var enc = new TextEncoder(), PIECE = 250000, per = Math.max(1, Math.floor(PIECE / Math.max(1, head.length))), bits = [], size = 0;
    var put = function (t) { var u = enc.encode(t); bits.push(u); size += u.length; };
    var rowsOf = function (from) { var out = "", to = Math.min(rows.length, from + per), i; for (i = from; i < to; i++) out += "<row>" + rows[i].map(function (v, c) { return typeof v === "number" ? num(v) : v && typeof v === "object" ? fm(v, i + 1, c) : txt(v); }).join("") + "</row>"; put(out); };
    var X0 = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
    var files = {
      "[Content_Types].xml": X0 + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
      "_rels/.rels": X0 + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + REL + '/officeDocument" Target="xl/workbook.xml"/></Relationships>',
      "xl/workbook.xml": X0 + '<workbook xmlns="' + MAIN + '" xmlns:r="' + REL + '"><sheets><sheet name="' + esc(String(title).replace(/[\[\]:*?\/\\"']/g, " ")).slice(0, 30) + '" sheetId="1" r:id="rId1"/></sheets></workbook>',
      "xl/_rels/workbook.xml.rels": X0 + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + REL + '/worksheet" Target="worksheets/sheet1.xml"/></Relationships>',
      "xl/worksheets/sheet1.xml": null
    };
    var top = X0 + '<worksheet xmlns="' + MAIN + '"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetData>', end = "</sheetData></worksheet>", top0 = top;
    if (chart && rows.length && chart.series && chart.series.length) {
      var name = esc(String(title).replace(/[\[\]:*?\/\\"']/g, " ")).slice(0, 30), n = rows.length + 1, PAL = [PORTAL.company.colours.brand.slice(1), "42B4E6", PORTAL.company.colours.strong.slice(1), "E47F00", PORTAL.company.colours.deep.slice(1), "9FA0A4", "87D200", "219BFD", "B10043", "FFD100"];
      var colOf = function (i) { var t = ""; i++; while (i > 0) { t = String.fromCharCode(65 + (i - 1) % 26) + t; i = Math.floor((i - 1) / 26); } return t; }, ref = function (c, a, b) { return "'" + name + "'!$" + colOf(c) + "$" + a + (b ? ":$" + colOf(c) + "$" + b : ""); };
      var k = chart.kind, round = k === "pie" || k === "ring", fill = function (c) { return '<a:solidFill><a:srgbClr val="' + c + '"/></a:solidFill>'; };
      var sers = chart.series.slice(0, 10).map(function (c, i) {
        var tone = PAL[i % PAL.length], pts = round ? rows.map(function (_, j) { return '<c:dPt><c:idx val="' + j + '"/><c:bubble3D val="0"/><c:spPr>' + fill(PAL[j % PAL.length]) + "</c:spPr></c:dPt>"; }).join("") : "";
        return '<c:ser><c:idx val="' + i + '"/><c:order val="' + i + '"/><c:tx><c:strRef><c:f>' + ref(c, 1) + "</c:f></c:strRef></c:tx>" +
          (round ? "" : "<c:spPr>" + (k === "line" ? '<a:ln w="28575" cap="rnd">' + fill(tone) + '<a:round/></a:ln>' : fill(tone)) + "</c:spPr>") + (k === "line" ? '<c:marker><c:symbol val="circle"/><c:size val="6"/><c:spPr>' + fill(tone) + "</c:spPr></c:marker>" : "") + pts +
          "<c:cat><c:strRef><c:f>" + ref(0, 2, n) + "</c:f></c:strRef></c:cat><c:val><c:numRef><c:f>" + ref(c, 2, n) + "</c:f></c:numRef></c:val>" + (k === "line" ? '<c:smooth val="1"/>' : "") + "</c:ser>";
      }).join("");
      var group = chart.full ? "percentStacked" : chart.stacked ? "stacked" : k === "col" || k === "bar" ? "clustered" : "standard", ax = '<c:axId val="111"/><c:axId val="112"/>', flat = k === "bar";
      var plot = round ? "<c:" + (k === "ring" ? "doughnutChart" : "pieChart") + '><c:varyColors val="1"/>' + sers.replace(/<c:ser>[\s\S]*$/, function (all) { return all.split("</c:ser>")[0] + "</c:ser>"; }) + '<c:firstSliceAng val="0"/>' + (k === "ring" ? '<c:holeSize val="58"/>' : "") + "</c:" + (k === "ring" ? "doughnutChart" : "pieChart") + ">"
        : k === "line" ? '<c:lineChart><c:grouping val="standard"/><c:varyColors val="0"/>' + sers + '<c:marker val="1"/>' + ax + "</c:lineChart>"
        : k === "area" ? '<c:areaChart><c:grouping val="' + (group === "clustered" ? "standard" : group) + '"/><c:varyColors val="0"/>' + sers + ax + "</c:areaChart>"
        : '<c:barChart><c:barDir val="' + (flat ? "bar" : "col") + '"/><c:grouping val="' + group + '"/><c:varyColors val="0"/>' + sers + '<c:gapWidth val="55"/>' + (group === "clustered" ? "" : '<c:overlap val="100"/>') + ax + "</c:barChart>";
      var line = '<c:spPr><a:ln w="9525">' + fill("D9E0DC") + "</a:ln></c:spPr>", axes = round ? "" :
        '<c:catAx><c:axId val="111"/><c:scaling><c:orientation val="' + (flat ? "maxMin" : "minMax") + '"/></c:scaling><c:delete val="0"/><c:axPos val="' + (flat ? "l" : "b") + '"/><c:numFmt formatCode="General" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/>' + line + '<c:crossAx val="112"/><c:crosses val="autoZero"/><c:auto val="1"/><c:lblAlgn val="ctr"/><c:lblOffset val="100"/><c:noMultiLvlLbl val="0"/></c:catAx>' +
        '<c:valAx><c:axId val="112"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="' + (flat ? "b" : "l") + '"/><c:majorGridlines>' + line + '</c:majorGridlines><c:numFmt formatCode="' + (chart.full ? "0%" : "#,##0") + '" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/><c:spPr><a:ln><a:noFill/></a:ln></c:spPr><c:crossAx val="111"/><c:crosses val="' + (flat ? "max" : "autoZero") + '"/><c:crossBetween val="between"/></c:valAx>';
      var CH = "http://schemas.openxmlformats.org/drawingml/2006/chart", A = "http://schemas.openxmlformats.org/drawingml/2006/main", legend = round || chart.series.length > 1;
      files["xl/charts/chart1.xml"] = X0 + '<c:chartSpace xmlns:c="' + CH + '" xmlns:a="' + A + '" xmlns:r="' + REL + '"><c:roundedCorners val="0"/><c:chart><c:title><c:tx><c:rich><a:bodyPr/><a:p><a:pPr><a:defRPr sz="1400" b="0"/></a:pPr><a:r><a:rPr lang="en-GB" sz="1400" b="0"/><a:t>' + esc(title) + '</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title><c:autoTitleDeleted val="0"/><c:plotArea><c:layout/>' + plot + axes + "</c:plotArea>" +
        (legend ? '<c:legend><c:legendPos val="b"/><c:overlay val="0"/></c:legend>' : "") + '<c:plotVisOnly val="1"/><c:dispBlanksAs val="gap"/></c:chart></c:chartSpace>';
      var c0 = head.length + 1, r1 = Math.max(20, Math.min(34, rows.length + 4));
      files["xl/drawings/drawing1.xml"] = X0 + '<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="' + A + '"><xdr:twoCellAnchor><xdr:from><xdr:col>' + c0 + '</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>1</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:to><xdr:col>' + (c0 + 11) + '</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>' + r1 + '</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to>' +
        '<xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="2" name="Chart 1"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="' + CH + '"><c:chart xmlns:c="' + CH + '" xmlns:r="' + REL + '" r:id="rId1"/></a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:twoCellAnchor></xdr:wsDr>';
      files["xl/drawings/_rels/drawing1.xml.rels"] = X0 + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + REL + '/chart" Target="../charts/chart1.xml"/></Relationships>';
      files["xl/worksheets/_rels/sheet1.xml.rels"] = X0 + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + REL + '/drawing" Target="../drawings/drawing1.xml"/></Relationships>';
      top = top.replace('<worksheet xmlns="' + MAIN + '">', '<worksheet xmlns="' + MAIN + '" xmlns:r="' + REL + '">'); end = '</sheetData><drawing r:id="rId1"/></worksheet>';
      files["[Content_Types].xml"] = files["[Content_Types].xml"].replace("</Types>", '<Override PartName="/xl/drawings/drawing1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/><Override PartName="/xl/charts/chart1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/></Types>');
    }
    // the cells that stand merged in it (step FF2, `o.merges`, a further sheet's `merges`: [[row, column, rows, columns]], the head's row 0); none: nothing is written of them
    var merged = function (l) { var A = function (c) { var t = ""; for (c++; c > 0; c = Math.floor((c - 1) / 26)) t = String.fromCharCode(65 + (c - 1) % 26) + t; return t; }; return l && l.length ? '<mergeCells count="' + l.length + '">' + l.map(function (q) { return '<mergeCell ref="' + A(q[1]) + (q[0] + 1) + ":" + A(q[1] + q[3] - 1) + (q[0] + q[2]) + '"/>'; }).join("") + "</mergeCells>" : ""; };
    var done = function () {
      if (fms) files["xl/workbook.xml"] = files["xl/workbook.xml"].replace("</sheets></workbook>", '</sheets><calcPr fullCalcOnLoad="1"/></workbook>');      // a file with formulas is worked out again as it opens
      var whole = function () { var all = new Uint8Array(size), at = 0, i; for (i = 0; i < bits.length; i++) { all.set(bits[i], at); at += bits[i].length; bits[i] = null; } return all; };
      put(end.replace("</sheetData>", "</sheetData>" + merged(o && o.merges))); files["xl/worksheets/sheet1.xml"] = whole();
      // further sheets of the same workbook (step MS1a, `o.more`: [{ title, head, rows }], a data source's other tabs): each written as the
      // first is, under its own name, with no chart; a workbook of one sheet is written byte for byte as before
      (o && Array.isArray(o.more) ? o.more : []).forEach(function (s, k) {
        var n = k + 2, f; bits = []; size = 0; rows = s.rows; per = Math.max(1, Math.floor(PIECE / Math.max(1, s.head.length)));
        put(top0 + "<row>" + s.head.map(txt).join("") + "</row>"); for (f = 0; f < rows.length; f += per) rowsOf(f); put("</sheetData>" + merged(s.merges) + "</worksheet>");
        files["xl/worksheets/sheet" + n + ".xml"] = whole();
        files["[Content_Types].xml"] = files["[Content_Types].xml"].replace("</Types>", '<Override PartName="/xl/worksheets/sheet' + n + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>');
        files["xl/workbook.xml"] = files["xl/workbook.xml"].replace("</sheets>", '<sheet name="' + esc(String(s.title).replace(/[\[\]:*?\/\\"']/g, " ")).slice(0, 30) + '" sheetId="' + n + '" r:id="rId' + n + '"/></sheets>');
        files["xl/_rels/workbook.xml.rels"] = files["xl/_rels/workbook.xml.rels"].replace("</Relationships>", '<Relationship Id="rId' + n + '" Type="' + REL + '/worksheet" Target="worksheets/sheet' + n + '.xml"/></Relationships>');
      });
      if (grows) PORTAL.formula.fileMeta(files);
      if (days) {      // the one look a file holds, for a cell that is a day (steps SV1, IN2), on whichever sheet it stands
        files["[Content_Types].xml"] = files["[Content_Types].xml"].replace("</Types>", '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>');
        files["xl/_rels/workbook.xml.rels"] = files["xl/_rels/workbook.xml.rels"].replace("</Relationships>", '<Relationship Id="rIdS" Type="' + REL + '/styles" Target="styles.xml"/></Relationships>');
        files["xl/styles.xml"] = X0 + '<styleSheet xmlns="' + MAIN + '"><numFmts count="' + WORN.length + '">' + WORN.map(function (w, i) { return '<numFmt numFmtId="' + (164 + i) + '" formatCode="' + esc(w[0]).replace(/"/g, "&quot;") + '"/>'; }).join("") + '</numFmts><fonts count="1"><font><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="' + (WORN.length + 1) + '"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' + WORN.map(function (w, i) { return '<xf numFmtId="' + (164 + i) + '" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'; }).join("") + '</cellXfs></styleSheet>';
      }
      return ctx.offer(file + ".xlsx", PORTAL.zip(Object.keys(files), files), "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    };
    var cw = o && Array.isArray(o.widths) ? o.widths : [];      // a column's own width: inches as 96 px on screen, the file's width in characters of 7 px
    if (cw.some(function (w) { return w > 0; })) top = top.replace(/<sheetData>$/, "<cols>" + cw.map(function (w, i) { return w > 0 ? '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + Math.round(w * 96 / 7 * 100) / 100 + '" customWidth="1"/>' : ""; }).join("") + "</cols><sheetData>");
    put(top + "<row>" + head.map(txt).join("") + "</row>");
    if (rows.length <= per) { if (rows.length) rowsOf(0); return done(); }
    return new Promise(function (ok, no) {
      var from = 0;
      (function next() { try { rowsOf(from); from += per; if (from < rows.length) setTimeout(next, 0); else ok(done()); } catch (e) { no(e); } })();
    });
  };

  var SLOTS = {};
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], NS = "http://www.w3.org/2000/svg";
  function h(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) { if (attrs[k] == null) continue; if (k === "cls") e.className = attrs[k]; else if (k === "text") e.textContent = attrs[k]; else if (k === "style") e.style.cssText = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function icon(paths) {
    var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "icon"); s.setAttribute("aria-hidden", "true");
    paths.forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); }); return s;
  }
  function grouped(v) { return PORTAL.exact.plain(v); }      // a figure below one keeps its decimals: the one rule (step HF9, point F438)
  function avgText(v, pct) { return PORTAL.figures.said(v, grouped) + (pct ? "%" : ""); }
  function pct(v) { return PORTAL.exact.pct(v); }
  // Money in the currency of what is counted: its data's own when it names one, else the company's (PORTAL.sign); src is a
  // data file's source, or none
  function moneyIn(src) {
    var c = PORTAL.sign(src);
    return function (v) { var a = Math.abs(v), s = v < 0 ? "-" : ""; return a >= 1e6 ? s + c + (a / 1e6).toFixed(a >= 1e7 ? 1 : 2) + "M" : a >= 1e4 ? s + c + Math.round(a / 1e3) + "k" : a >= 1e3 ? s + c + (a / 1e3).toFixed(1) + "k" : s + c + grouped(a); };
  }
  function fullIn(src) { var c = PORTAL.sign(src); return function (v) { return (v < 0 ? "-" : "") + c + grouped(Math.abs(v)); }; }
  function mon(m) { return MON[+String(m).slice(5) - 1] || String(m) || "No month"; }      // the rows without a month (step VF2, F450)
  function monYear(m) { return m === "" ? mon(m) : mon(m) + " " + String(m).slice(0, 4); }

  PORTAL.kpiHost = function (o) {
    if (!PORTAL.widgets) return null;
    // One board per block, kept while the page is open: the block is drawn again and again (a tab, a filter), and each time
    // hands over its current functions.
    var S = SLOTS[o.key]; if (S) { S.o = o; return S.board; }
    S = SLOTS[o.key] = { o: o };
    var root = o.root, T = o.table, M = T.M || [], MI = {}, opts = {}, tables = {};
    M.forEach(function (m, i) { MI[m] = i; });
    var card = PORTAL.kpiHost.card(root), tipOn = card.on; S.tip = card.el;
    function pick(options, value, onPick, attrs) {
      var sel = h("select", attrs || {});
      options.forEach(function (x) { var op = h("option", { value: x[0], text: x[1] }); if (String(x[0]) === String(value)) op.selected = true; sel.appendChild(op); });
      sel.addEventListener("change", function () { onPick(sel.value); }); return sel;
    }
    function panel(cls, title, cap, body, controls) {
      return h("section", { cls: "panel " + (cls || "") }, [h("div", { cls: "panel-head" }, [h("div", {}, [h("h3", { text: title }), cap ? h("p", { cls: "cap", text: cap }) : null]), controls ? h("div", { cls: "ctl" }, controls) : null]), body]);
    }
    function opt(id) { return opts[id] || (opts[id] = { p: 0 }); }
    function pageOf(id, n, count) { var s = opt(id), pg = Math.max(0, Math.min(s.p, Math.ceil(count / n) - 1)); s.p = pg; return pg; }
    // which part of a tile's list shows (`p`: put there), its arrows' own place, a table's too; -> where it stood (step VF2, F643)
    function pageAt(id, p) { var t = tables[id], was = t && t.page ? t.page : opt(id).p; if (p !== undefined) { opt(id).p = p; if (t) t.page = p; } return was; }
    function pagerOf(id, pg, n, count) {
      var pages = Math.max(1, Math.ceil(count / n)); if (pages < 2) return null;
      var prev = h("button", { cls: "btn pg", type: "button", "aria-label": "Previous " + n, text: "‹" }), next = h("button", { cls: "btn pg", type: "button", "aria-label": "Next " + n, text: "›" });
      prev.disabled = pg === 0; next.disabled = pg >= pages - 1;
      prev.addEventListener("click", function () { opt(id).p = pg - 1; S.o.render(); }); next.addEventListener("click", function () { opt(id).p = pg + 1; S.o.render(); });
      return h("div", { cls: "pager rk-pager" }, [h("span", { cls: "count", text: grouped(pg * n + 1) + " to " + grouped(Math.min(count, pg * n + n)) + " of " + grouped(count) }), prev, next]);
    }
    // A table: a click on a heading sorts by it, the arrows lead to its next rows, a click on a name shows only that one.
    function table(id, t) {
      var w = t.turned ? t.turned() : null, sg, lost; lost = w && w.gone || ""; if (w && !t.cols.some(function (c) { return c.key === w[0]; })) w = null; else lost = ""; sg = w ? w.join("|") : "";      // (`turned`: the order pressed in this visit, kept by the engine: a saved view brings it back, step SV2)
      var st = tables[id]; if (!st || st.shape !== t.shape || (t.turned && st.sg !== sg)) st = tables[id] = { shape: t.shape, key: w ? w[0] : t.sort, dir: w ? w[1] : t.dir || -1, page: 0, sg: sg };
      var col = t.cols.filter(function (c) { return c.key === st.key; })[0] || (st.key === "" ? null : t.cols[0]), size = t.size || 12;      // (no column named: the rows as they are handed, in the data's order)
      var list = t.list.slice(); if (col) { var byN = col.sheet && PORTAL.names ? PORTAL.names.sorter(list.map(col.val), col.sheet) : null; list.sort(function (a, b) { var x = col.val(a), y = col.val(b); return (byN ? byN(x, y) : x < y ? -1 : x > y ? 1 : 0) * st.dir; }); }
      var pages = Math.max(1, Math.ceil(list.length / size)); st.page = Math.max(0, Math.min(st.page, pages - 1));
      var head = h("tr");
      t.cols.forEach(function (c) {
        var on = c.key === st.key, b = h("button", { type: "button", cls: "th", text: c.label + (on ? (st.dir < 0 ? " ↓" : " ↑") : "") });
        b.addEventListener("click", function () { if (st.key === c.key) st.dir = -st.dir; else { st.key = c.key; st.dir = c.num ? -1 : 1; } st.page = 0; if (t.turned) { t.turned([st.key, st.dir]); st.sg = st.key + "|" + st.dir; } S.o.render(); });
        head.appendChild(h("th", { scope: "col", cls: (c.num ? "r" : "") + (on ? " on" : ""), "aria-sort": on ? (st.dir < 0 ? "descending" : "ascending") : "none" }, [b]));
      });
      var body = h("tbody");
      list.slice(st.page * size, st.page * size + size).forEach(function (r) {
        var tr = h("tr", { cls: t.picked && t.picked(r) ? "picked" : "" });
        t.cols.forEach(function (c) {
          var td = h("td", { cls: (c.num ? "r" : "") + (c.cls ? " " + c.cls(r) : "") }), text = c.text ? c.text(r) : String(c.val(r)), fn = c.click && c.click(r);
          if (fn) { var b = h("button", { type: "button", cls: "cellb", text: text, title: "Show only " + text }); b.addEventListener("click", fn); if (fn.mk) b._mk = fn.mk; td.appendChild(b); } else td.textContent = text;      // (`mk`: what a right click on it offers)
          if (t.dress) t.dress(td, r, c); tr.appendChild(td);
        });
        body.appendChild(tr);
      });
      if (!list.length) body.appendChild(h("tr", {}, [h("td", { colspan: t.cols.length, cls: "muted", text: "Nothing matches." })]));
      // its Total row stands under the rows of every page of it, of all of them, and no heading sorts it (step GF1b)
      var end = t.total && list.length ? h("tfoot", {}, [h("tr", {}, t.cols.map(function (c, i) { if (i === (t.cols[0].key === "rank" ? 1 : 0)) return h("th", { scope: "row", text: t.total.words }); var tx = t.total.text(c, list), td = h("td", { cls: c.num ? "r" : "", text: tx }); return tx && t.total.how ? PORTAL.howmade.lay(td, t.total.how(c)) : td; }))]) : null;
      var prev = h("button", { cls: "btn pg", type: "button", "aria-label": "Previous page", text: "‹" }), next = h("button", { cls: "btn pg", type: "button", "aria-label": "Next page", text: "›" });
      prev.disabled = st.page === 0; next.disabled = st.page >= pages - 1;
      prev.addEventListener("click", function () { st.page--; S.o.render(); }); next.addEventListener("click", function () { st.page++; S.o.render(); });
      return (S.o.panel || panel)("lines " + (t.cls || ""), t.title, t.cap, h("div", {}, [h("div", { cls: "tbl-wrap" }, [h("table", { cls: "tbl" }, [h("thead", {}, [head]), body, end])]),
        h("div", { cls: "tbl-foot" }, [h("span", { cls: "muted", text: t.foot ? t.foot(list) : grouped(list.length) + " rows" }), lost ? h("span", { cls: "muted", text: "Its order by “" + lost + "” is not in this data." }) : null,
          h("div", { cls: "pager" }, [h("span", { cls: "count", text: list.length ? grouped(st.page * size + 1) + " to " + grouped(Math.min(list.length, (st.page + 1) * size)) + " of " + grouped(list.length) : "0" }), prev, next])])]));
    }
    function name(dim, ix) { var v = T.dims[dim] ? T.dims[dim][ix] : ix; return PORTAL.filters.called(v, T.dims[dim]); }
    var X = { h: h, icon: icon, C: T.C, D: { dims: T.dims, personIds: {} }, M: M, MI: MI, CUR: PORTAL.sign(o.money), pick: pick, panel: function (a, b, c, d, e) { return (S.o.panel || panel)(a, b, c, d, e); }, tipOn: tipOn, table: table,
      grouped: grouped, pct: pct, money: moneyIn(o.money), full: fullIn(o.money), mon: mon, monYear: monYear, name: name, label: name, picked: function (d, ix) { return S.o.picked(d, ix); } };
    S.board = PORTAL.widgets({ X: X, DIMS: o.DIMS, root: root, ctx: o.ctx, key: o.key, anew: true, kept: PORTAL.kpiHost.carried(o.ctx, o.key), title: o.title, measures: o.measures, unit: o.unit || {}, once: {}, first: o.first, monthName: o.monthName || "", called: o.called || null, day: o.day || null, summed: !!o.summed, levers: o.levers, country: o.country, render: function () { S.o.render(); },
      cur: function () { return { rows: S.o.rows(), every: S.o.every ? S.o.every() : null, without: S.o.without || null }; }, choose: function (pairs) { S.o.choose(pairs); }, monthPicked: function (i) { return !!(S.o.monthPicked && S.o.monthPicked(M[i])); }, monthsAsked: function () { return S.o.monthsAsked ? S.o.monthsAsked() : null; },
      pageOf: pageOf, pageAt: pageAt, pagerOf: pagerOf, rangeText: function () { return S.o.rangeText ? S.o.rangeText() : ""; }, sheet: function (file, title, head, rows, chart) { return PORTAL.sheet(o.ctx, file, title, head, rows, chart); }, register: function (api) { PORTAL.kpiHost.api[o.key] = api; if (PORTAL.kpiLiveOf().waking === o.key) return; if (o.view && PORTAL.shell.editor) PORTAL.shell.editor(o.view, api); else if (PORTAL.shell.refreshEdit) PORTAL.shell.refreshEdit(); } });
    return S.board;
  };
  // A downloaded file carries each page's and block's KPIs as its reader arranged them (the owner's choice, as on Chargeback):
  // the shell writes them into the front page's data block when it writes a file (`kpis`, by the key each is kept under), and a
  // file shows what it carries: the view its page opens with (the star). A page left standard carries nothing.
  PORTAL.kpiHost.layouts = function () {
    var out = {}, all = {};
    try { all = JSON.parse(localStorage.getItem("portal.widgets") || "{}") || {}; } catch (e) { all = {}; }
    Object.keys(all).forEach(function (k) {
      var a = all[k]; if (!a || typeof a !== "object") return;
      if (!Array.isArray(a.views)) { if (Array.isArray(a.items)) out[k] = { v: 1, items: a.items, seen: Array.isArray(a.seen) ? a.seen : [] }; return; }
      a.views.forEach(function (v) { if (v && typeof v === "object" && (a.v >= 3 ? !!v.id && v.id === a.star : v.name === a.cur) && Array.isArray(v.items)) { out[k] = { v: 1, items: v.items, seen: Array.isArray(v.seen) ? v.seen : [] }; if (PORTAL.dlook && PORTAL.dlook.clean(v.th)) out[k].th = PORTAL.dlook.clean(v.th); } });      // the theme it wears goes along (plan step U8)
    });
    return Object.keys(out).length ? out : null;
  };
  PORTAL.kpiHost.carried = function (ctx, key) {
    if (!document.documentElement.hasAttribute("data-file")) return null;
    try { var k = (ctx.data("fp-data") || {}).kpis; return k && typeof k === "object" && k[key] && typeof k[key] === "object" ? k[key] : null; } catch (e) { return null; }
  };
  // What a click on a member of a KPI does to a block's filters F ({ dim: { ix: 1 } }): every dimension of the member becomes a
  // filter on that one value; the same click again releases them. -> true when F changed
  PORTAL.kpiHost.choose = function (F, pairs) {
    var K = PORTAL.dctl; pairs = K.join(pairs); var same = pairs.every(function (p) { return K.only(F[p[0]], p[1]); });
    pairs.forEach(function (p) { if (same) delete F[p[0]]; else F[p[0]] = K.set(p[1]); });
    return true;
  };
  // A block of Operations KPIs, in a few words: its records, what each can be grouped by and what is counted.
  //   var K = PORTAL.kpiHost.block({ root, ctx, key, title, items, DIMS: [{ key, label, many }], names(dim), val(record, dim),
  //             month(record) -> "2026-03" (optional), measures: { k: { label, of(record) -> number, one, many, cur } or { label, distinct(record) -> id, one, many }
  //               or { label, ids(record) -> [id], worth(id) -> number, cur, note, span: the period or file it covers }: what is joined from another page on an ID, each ID counted once },
  //             first, F() -> the block's filters, monthPicked(month), choose(pairs) (optional), draw(), panel, rangeText() })
  //   K.show(records)  the records its filters let through, before each drawing;  K.board([...standard KPIs])
  var BLOCKS = {};
  PORTAL.kpiHost.block = function (o) {
    if (!PORTAL.widgets) return null;
    var B = BLOCKS[o.key], money = moneyIn(o.money), full = fullIn(o.money);         // o.money: the source whose currency the block's money is in
    if (!B) {
      B = BLOCKS[o.key] = { o: o, now: [] };
      var C = {}, dims = {}, n = o.DIMS.length, REC = n + (o.month ? 1 : 0), months = {};
      o.DIMS.forEach(function (d, i) { C[d.key] = i; dims[d.key] = o.names(d.key); });
      if (o.month) { C.month = n; o.items.forEach(function (rec) { var m = o.month(rec); if (m) months[m] = 1; }); (o.months || []).forEach(function (m) { months[m] = 1; }); }      // (a downloaded presentation says every month of the data, also one it holds no row of: F738)
      // a line: each grouping's value, its month, the record, then one plain column a figure that is added up (`FIG`, step SP3,
      // observation 476, cause 4): the very number the measure adds for that line, so its sum runs down the column like a built-in
      // page's (`colsum`, PORTAL.columns; widgets/lines.js `colsOf`), the same figure by Object.is as line by line
      var FIG = [];
      // its list of every line, made once per list of records and named where its holder says what the lines were made of (`o.lines`,
      // a page made from a file: views/sheet.js), so its answers are kept between visits under that name (PORTAL.keptAnswers.lines)
      B.all = function () {
        if (B.src === B.o.items) return; B.src = B.o.items; B.every = B.o.items.map(B.row);
        var KA = PORTAL.keptAnswers, nm = B.o.lines; if (nm && KA && KA.lines) KA.lines(nm.id, nm.made, B.every);
      };
      B.row = function (rec) { var r = B.o.DIMS.map(function (d) { return B.o.val(rec, d.key); }), j, m; if (B.o.month) r.push(B.o.month(rec) || ""); r.push(rec); for (j = 0; j < FIG.length; j++) { m = (B.o.measures && B.o.measures[FIG[j]]) || o.measures[FIG[j]]; r.push(m.of(rec) || 0); } return r; };
      var MEAS = {}, unit = {};
      Object.keys(o.measures).forEach(function (k) {
        var m = o.measures[k], words = function (v) { return grouped(v) + " " + (v === 1 ? m.one : m.many); }; unit[k] = m.one;
        function now() { return (B.o.measures && B.o.measures[k]) || m; }      // the block's measure as it is today: what it is joined to may have been replaced (a file uploaded)
        // how much of the joined source a figure of these lines covers, in words (point F349): each ID of the lines once, the rows of the source behind it counted (PORTAL.sources `covers`)
        var cover = function (rows) { var M = now(), S = PORTAL.sources, a = {}, n = 0, i; if (!M.seen || !S || !S.covers) return m.span || ""; for (i = 0; i < rows.length; i++) M.ids(rows[i][REC]).forEach(function (id) { a[id] = 1; }); Object.keys(a).forEach(function (id) { n += M.seen(id) || 0; }); return S.covers(n, M.whole(), M.of); };
        MEAS[k] = m.ids && m.avg ? { label: m.label, note: m.note, span: m.span, spanOf: cover, ids: true, ratio: true, avg: true, add: function (a, r) { a = a || {}; now().ids(r[REC]).forEach(function (id) { a[id] = 1; }); return a; },      // (step R-Total-3, F325) one its own source averages is averaged here, over the rows of that source that were found, each once
            val: function (a) { var t; if (a) Object.keys(a).forEach(function (id) { var w = now().worth(id); if (w) t = PORTAL.figures.mean(t, w); }); return PORTAL.figures.meanOf(t); }, fmt: function (v) { return avgText(v, m.pct); }, full: function (v) { return avgText(v, m.pct) + " on average"; } }
          : m.ids ? { label: m.label, cur: !!m.cur, note: m.note, span: m.span, spanOf: cover, ids: true, add: function (a, r) { a = a || {}; now().ids(r[REC]).forEach(function (id) { a[id] = 1; }); return a; },
            val: function (a) { var t = 0; if (a) Object.keys(a).forEach(function (id) { t = PORTAL.exact.add(t, now().worth(id) || 0); }); return t; }, fmt: m.cur ? money : grouped, full: m.cur ? full : words }
          : m.distinct ? { label: m.label, add: function (a, r) { a = a || {}; var v = now().distinct(r[REC]); if (v != null && v !== "") a[v] = 1; return a; }, val: function (a) { return a ? Object.keys(a).length : 0; }, fmt: grouped, full: words }
          // a share, a rate or a score is averaged over the records, never added up (a ratio: its groups do not add up to the whole);
          // an empty cell is no value: left out of the average and of its count, never 0 (PORTAL.figures, plan step NF1)
          // a division of one's own (step R-Total-3, F421): the total of what stands over the line by the total of what stands under it, `pair` a line's two figures, null where it has none
          : m.avg && m.over ? { label: m.label, ratio: true, avg: true, over: true, by: function () { return now().over; }, pair: function (r) { return now().pair(r[REC]); }, add: function (a, r) { return PORTAL.figures.over(a, now().pair(r[REC])); }, val: function (a) { return PORTAL.figures.overOf(a, now().over); },
              fmt: function (v) { return avgText(v, m.pct); }, full: function (v) { return avgText(v, m.pct); },
              each: m.each ? { of: function (r) { return PORTAL.figures.value(now().of(r[REC])); }, fmt: m.pct ? function (v) { return avgText(v, true); } : grouped, told: function (v) { return PORTAL.howmade.told(m, v, v == null ? "" : avgText(v, m.pct)); } } : undefined }      // (`each`: a row's own figure, written as one that is added up, and the total's words in a list of rows: PORTAL.figures.each)
          : m.avg ? { label: m.label, ratio: true, avg: true, add: function (a, r) { return PORTAL.figures.mean(a, now().of(r[REC])); }, val: PORTAL.figures.meanOf,
              fmt: function (v) { return avgText(v, m.pct); }, full: function (v) { return avgText(v, m.pct) + " on average"; } }
          : { label: m.label, sum: true, cur: !!m.cur, add: function (a, r) { return PORTAL.exact.add(a, now().of(r[REC]) || 0); }, val: function (a) { return a || 0; }, fmt: m.pct ? function (v) { return avgText(v, true); } : m.cur ? money : grouped, full: m.pct ? function (v) { return avgText(v, true); } : m.cur ? full : words };      // a share adds up and is written in per cent (step RF2)
        // a measure joined from another page (`ids`, each ID's worth read through what it is joined to today) is never a kept sum (plan
        // step PF4); one that reads the line's own record alone (`of`, `distinct`, an average) is asked through the engine's book like any
        // page's (plan step PF12): the same lines give the same sums
        MEAS[k].join = !!m.ids; if (m.mixed) MEAS[k].mixed = m.mixed;
        if (!m.ids && !m.distinct && typeof m.of === "function") MEAS[k].of = function (r) { return now().of(r[REC]); };      // a line's own figure as the file holds it, an empty cell no value: what a pivot's average, count and smallest read (step PT1)
        if (MEAS[k].sum && !m.ids && typeof m.of === "function") { MEAS[k].colsum = REC + 1 + FIG.length; FIG.push(k); }      // its plain column in a line (above)
      });
      B.board = PORTAL.kpiHost({ root: o.root, ctx: o.ctx, key: o.key, view: o.view, title: o.title, money: o.money, table: { dims: dims, C: C, M: Object.keys(months).sort() }, DIMS: o.DIMS.map(function (d) { return { key: d.key, label: d.label, many: d.many, sheet: d.sheet, mine: d.mine }; }),
        panel: function (a, b, c, d, e) { return PORTAL.kpiHost.own(B.o.panel(a, b, c, d, e), function () { return B.o.mine ? B.o.mine() : null; }); }, measures: MEAS, unit: unit, first: o.first, monthName: o.monthName, called: function () { return B.o.called || null; }, day: function (k) { var i = (B.o.days || {})[k]; return i == null ? null : function (r) { var v = r[REC] && r[REC][i]; return typeof v === "number" ? v : null; }; }, summed: o.summed, levers: o.levers, country: o.country, rows: function () { return B.now; }, every: function () { B.all(); return B.every; },
        without: function (dim) {      // the records under every filter of the block but those on a dimension, or on several: what a slicer of it offers, a tile with filters of its own counts (step FL1b)
          B.all();
          var no = [].concat(dim), pre = dim === "~rank" && B.o.before ? B.o.before() : null, F = (pre ? pre.F : B.o.F()) || {}, on = B.o.DIMS.map(function (d) { return d.key; }).filter(function (k) { return F[k] && Object.keys(F[k]).length; }), keys = on.filter(function (k) { return no.indexOf(k) < 0; }), mp = B.o.monthPicked, ms = "";
          if (mp && C.month != null) { ms = PORTAL.ledger.once(B.every, "months", function () { var at = {}; B.every.forEach(function (r) { if (r[C.month]) at[r[C.month]] = 1; }); return Object.keys(at).sort(); }).filter(function (m) { return mp(m); }).join(","); }
          if (!ms && F.month) ms = Object.keys(F.month).sort().join(",");      // the month picked is none of this source's (another one here has it): a filter all the same, under which none of its lines passes, but for a tile with a month of its own
          var X = (pre ? pre.X : B.o.X ? B.o.X() : null) || {}, xs = Object.keys(X).filter(function (k) { return no.indexOf(k) < 0 || (k === "month" && no.indexOf("~days") >= 0); }), X2 = {}; xs.forEach(function (k) { X2[k] = X[k]; });
          var months = ms && no.indexOf("month") < 0; if (!pre && keys.length === on.length && xs.length === Object.keys(X).length && !!months === !!ms) return B.now.length === B.every.length ? B.every : B.now;      // none of its filters stands on them: the lines as they are, and with no filter at all the list of every line, whose answers are kept already
          var sig = "without|" + (months ? ms : "") + "|" + keys.map(function (k) { return k + ":" + Object.keys(F[k]).filter(function (x) { return F[k][x]; }).sort().join(","); }).join(";") + "|" + JSON.stringify(X2);
          return PORTAL.ledger.once(B.every, sig, function () { return B.every.filter(function (r) { if (xs.length && !PORTAL.filters.inside(X2, function (m, x) { return B.o.amount(r[REC], m, x); })) return false; if (months && !mp(r[C.month])) return false; for (var i = 0; i < keys.length; i++) if (!F[keys[i]][r[C[keys[i]]]]) return false; return true; }); });
        },
        picked: function (dim, ix) { if (B.o.picks) return B.o.picks(dim, ix); var F = B.o.F(); return !!(F[dim] && F[dim][ix]); }, monthPicked: function (m) { return !!(B.o.monthPicked && B.o.monthPicked(m)); },
        monthsAsked: function () { var X = B.o.X && B.o.X(), f = (B.o.F() || {}).month; return !f || (X && X.month) ? null : Object.keys(f); },      // the months the page asks for, one this data does not have too; days are no months (step R-Filter-1, F670)
        choose: function (pairs) { if (B.o.choose) B.o.choose(pairs); else { PORTAL.kpiHost.choose(B.o.F(), pairs); B.o.draw(); } },
        render: function () { B.o.draw(); }, rangeText: function () { return B.o.rangeText ? B.o.rangeText() : ""; } });
    }
    B.o = o;
    // What a file of this block holds when it is downloaded as information with the small viewer (viewHtml in shell.js;
    // templates/viewer.js): the records its filters let through and no name beyond them, what they are grouped by, what is
    // counted, and a short list of what to show. A measure joined from another page goes along as figures (each ID's
    // worth), never as the join: the file cannot read or join anything.
    if (PORTAL.kpiHost.api[o.key]) PORTAL.kpiHost.api[o.key].records = function () { var o = B.o, at = o.DIMS.length + (o.month ? 1 : 0); return B.board && B.board.rows ? B.board.rows().map(function (l) { return l[at]; }) : []; };      // the records behind its count of lines (step FX13)
    // the groupings a tile names (every level of its path, its split, its own filter); and those that go into the dashboard's file for a
    // filter's sake alone, no tile naming them, by their labels: what the Download window says of it (step SF2), asked without making the file
    function grouped0(d) { return [].concat(d.dims || [], d.split || [], d.multi || [], Object.keys(d.f || {})); }
    if (PORTAL.kpiHost.api[o.key]) PORTAL.kpiHost.api[o.key].extra = function () {
      var o = B.o, T = {}, F = (o.F && o.F()) || {}, sn = {}; (o.filt ? o.filt() : o.DIMS).forEach(function (d) { sn[d.key] = 1; });
      (B.board && B.board.tiles ? B.board.tiles() : []).forEach(function (it) { var d = it.type === "kpi" ? it : B.board.chosen ? B.board.chosen(it.id) : null; if (d) grouped0(d.kind === "block" ? (d.bk && d.bk.kpi) || {} : d).forEach(function (k) { T[k] = 1; }); });
      var BR = o.bar ? o.bar() : null; if (BR) {      // no lines of its own: the filters of its one bar, over the columns of the sources its charts read (step VF2)
        var R = {}; B.board.tiles().forEach(function (it) { var E = it.type === "far" && it.kpi ? PORTAL.kpiLive.eng[it.from] : null; if (E && E.filt) E.filt(null).dims.forEach(function (x) { if (grouped0(it.kpi).indexOf(x.key) >= 0) R[String(x.label).toLowerCase()] = 1; }); });
        return BR.filter(function (d) { return d.dim !== "month" && !R[String(d.label).toLowerCase()]; }).map(function (d) { return d.label; });
      }
      return o.DIMS.filter(function (d) { return !T[d.key] && (sn[d.key] || F[d.key]); }).map(function (d) { return d.label; });
    };
    if (PORTAL.kpiHost.api[o.key]) PORTAL.kpiHost.api[o.key].fars = function () { return B.board && B.board.fars ? B.board.fars() : []; };
    if (PORTAL.kpiHost.api[o.key] && !PORTAL.kpiHost.api[o.key].viewer) PORTAL.kpiHost.api[o.key].viewer = function (probe, far) {      // `far` (step VF2, F496): this source's part of another dashboard's file: { tiles, rows, months } its charts there, the lines they are counted from under that dashboard's filters
      if (probe) return true;
      var VS = {}, vws = B.o.viewed && B.board && B.board.stepViews ? B.board.stepViews() : {}; Object.keys(vws).forEach(function (id) { VS[id] = B.o.viewed(vws[id]); });      // the view each step keeps, settled (step SW2, F707)
      var o = B.o, DIMS = o.DIMS, keys = DIMS.map(function (d) { return d.key; }), REC = keys.length + (o.month ? 1 : 0), RK = o.ranks && !far ? o.ranks() : null, rows = far ? far.rows : B.board && B.board.rows ? B.board.rows(RK ? "~rank" : "") : B.now, map = {}, dims = {}, mk = Object.keys(o.measures).filter(function (k) { return !o.measures[k].mixed; }), meas = {}, lists = {}, has = {};
      keys.forEach(function (k, i) {
        var used = {}, names = o.names(k) || []; map[k] = {}; dims[k] = []; rows.forEach(function (r) { used[r[i]] = 1; });
        Object.keys(used).sort(function (x, y) { return (+x) - (+y); }).forEach(function (ix) { map[k][ix] = dims[k].length; dims[k].push(names[ix] == null ? "" : names[ix]); });
      });
      mk.forEach(function (k) {
        var m = o.measures[k], base = { label: m.label, fmt: m.pct ? "pct" : m.cur ? "money" : "count", one: m.one || "", many: m.many || "" };
        if (m.ids) { base.ids = "m_" + k; base.worth = "w_" + k; if (m.span) base.note = m.span; lists[k] = { ix: {}, w: [] }; if (m.avg) { base.mean = 1; base.fmt = "avg"; if (m.pct) base.pct = 1; }
          if (m.seen && PORTAL.sources && PORTAL.sources.covers) { base.seen = "s_" + k; base.all = m.whole(); base.part = PORTAL.sources.covers("{n}", base.all, m.of); lists[k].s = []; } }      // what the file needs to say how much of the joined source its figure covers (point F349)
        else if (m.distinct) { base.distinct = "m_" + k; lists[k] = { ix: {}, n: 0 }; }
        else if (m.avg) { base.avg = "m_" + k; if (m.pct) base.pct = 1; base.fmt = "avg"; if (m.over) { base.two = ["o_" + k, "u_" + k]; base.over = m.over; if (m.each) base.each = 1; } }      // a rate: each row's own figure, averaged there over the rows that show (step VF1, F324)
        else { base.sum = "m_" + k; var hw = PORTAL.howmade.of(false, m.label, { money: m.cur }); if (hw) base.how = hw; }      // added up under a name that says a rate: its totals say so there too (step R-Total-2)
        meas[k] = base;
      });
      var fr = RK ? Object.keys(RK).filter(function (k) { return !RK[k].top; }) : [];
      // a figure a stock chart reads (step CP2a) keeps its empty cells empty: a lowest of nothing is no zero; so does the column a goal stands in (F157), and a filled map's figure: no figure is no 0 there (CP2b), nor in a table that averages, counts or colours (GF1b)
      var two9 = [], nil = {};      // the figures a pivot asks for beside the page's own (`use`)
      // (step R-Total-3, F421) a division of one's own takes its two figures of each line along, so that the file divides its two totals too
      mk.forEach(function (k) { var m = o.measures[k], at2 = function (i) { return function (rec) { var p = m.pair(rec); return p ? p[i] : null; }; }; if (meas[k].two) two9.push([meas[k].two[0], at2(0)], [meas[k].two[1], at2(1)]); });
      // a pivot goes as itself (point V22): the file works it out anew from its rows by the app's own rules and drawing (PORTAL.pivot, PORTAL.pivotDraw), so
      // that it orders and filters there as here. What it reads beside the file's columns: a figure's empty cells, a date's day (`y_`)
      // the tiles as they stand on the screen, and where each stands besides (`AT`, by names: the level gone down to, the order pressed on a table's heading, the colours put away; step VF2, F516)
      var AT = {}, E9 = PORTAL.kpiLive && PORTAL.kpiLive.eng ? PORTAL.kpiLive.eng[o.key] : null, tl = (far ? far.tiles : B.board && B.board.tiles ? B.board.tiles() : []).map(function (it) {
        if (it.type !== "kpi" || it.kind || it.form === "text" || !E9 || !E9.stand) return it; var s = E9.stand(it.id, it); AT[it.id] = s.v; return s.d; });
      var PVF = {}, pvc = two9; tl.forEach(function (it) { var p = it.type === "kpi" && it.form === "pivot" && it.pv ? pivotFile(it) : null; if (p) PVF[it.id] = p; });
      // a chart by its days or its weeks reads them beside the months, as a pivot does (step CP1b)
      tl.forEach(function (it) { Object.keys((it.type === "kpi" && it.pg) || {}).forEach(function (k) { if ((it.pg[k] === "w" || it.pg[k] === "d") && (o.days || {})[k] != null) dayOf(k); }); });
      function dayOf(k) { var i = o.days[k]; if (!pvc.some(function (c) { return c[0] === "y_" + k; })) pvc.push(["y_" + k, function (rec) { var v = rec[i]; return typeof v === "number" ? Math.floor(v) : null; }]); }
      function pivotFile(d) {
        var PV = PORTAL.pivot, pv = PV && PV.clean(d.pv), use = [], ok = !!pv && pv.v.length > 0, avg = {}, days = {};
        function figure(k) { var m = o.measures[k]; return !!m && k !== "rows" && !m.ids && !m.distinct && !m.mixed && typeof m.of === "function"; }
        function read(k) { if (!figure(k)) { ok = false; return; } var m = o.measures[k]; if (m.avg) avg[k] = { label: m.label, pct: m.pct ? 1 : undefined, avg: 1, over: m.over }; use.push(["", k]); }
        function plain(k) { if (mk.indexOf(k) < 0 || !meas[k].sum) ok = false; }
        if (!ok) return null;
        pv.r.concat(pv.c, pv.f).forEach(function (e) {
          var i = (o.days || {})[e.k]; if (e.k === "month" ? !o.month : !map[e.k]) read(e.k);
          else if ((e.g === "w" || e.g === "d") && i != null) { days[e.k] = 1; use.push(["y_" + e.k, function (rec) { var v = rec[i]; return typeof v === "number" ? Math.floor(v) : null; }]); }
        });
        pv.v.forEach(function (x) { if (x.k) { if (!map[x.k]) ok = false; } else if (x.op || x.per) { plain(x.m); plain(x.mb || x.per); } else if (x.m !== "rows") read(x.m); });
        if (!ok) return null;
        use.forEach(function (u) { if (!u[0]) nil[u[1]] = 1; else if (!pvc.some(function (c) { return c[0] === u[0]; })) pvc.push(u); });
        var m1 = pv.v.filter(function (x) { return x.m && meas[x.m]; })[0], first = pv.v.filter(function (x) { return x.m; })[0];
        return { kind: "kpi", form: "pivot", size: d.size, title: (B.board.title ? B.board.title(d) : d.title) || "", m: m1 && m1 === first ? m1.m : undefined, pv: pv, cf: d.cf || undefined, n: d.n || undefined, byName: d.sort === "name" ? 1 : undefined, date: o.monthName || undefined, avg: Object.keys(avg).length ? avg : undefined,
          df: d.df || undefined };
      }
      var out = rows.map(function (r) {
        var rec = r[REC], mo = o.month ? r[keys.length] || "" : "", line = [mo]; if (mo) has[mo] = 1;
        keys.forEach(function (k, i) { line.push(map[k][r[i]]); });
        mk.forEach(function (k) {
          var m = o.measures[k], L = lists[k];
          if (m.ids) line.push((m.ids(rec) || []).map(function (id) { if (!(id in L.ix)) { L.ix[id] = L.w.length; L.w.push(m.avg ? m.worth(id) || [0, 0] : +m.worth(id) || 0); if (L.s) L.s.push(+m.seen(id) || 0); } return L.ix[id]; }));
          else if (m.distinct) { var v = m.distinct(rec); line.push(v == null || v === "" ? -1 : (v in L.ix ? L.ix[v] : (L.ix[v] = L.n++))); }
          else if (PORTAL.figures.value(m.of(rec)) === null) line.push(null);      /* a blank stays one: the file tells it as the app does (F435) */ else line.push(+m.of(rec) || 0);
        });
        pvc.forEach(function (c) { line.push(c[1](rec)); });
        fr.forEach(function (k) { line.push(o.amount(rec, k)); });      // a figure that is ranked, as it is: an empty one no nought
        return line;
      });
      var MADE = {}, OVERS = function (it) { var o = {}; if (it.form !== "text") ["co", "tn", "tp", "mt"].forEach(function (k) { if (it[k]) o[k] = it[k]; }); return o; };      // what a chart wears over its figures: notes, then and now, play through time, matter (step VF2, F687)
      var F = (far ? null : RK ? o.before().F : o.F && o.F()) || {}, st = { months: far ? [] : Object.keys(has).sort().filter(function (m) { return !!(o.monthPicked && o.monthPicked(m)); }), F: {} };
      // months chosen on the page stay chosen in the file though it holds no other (step FX12); a page that names every month chose none
      if (st.months.length === Object.keys(has).length && !(o.month && o.items.some(function (rec) { var m = o.month(rec); return !!m && !o.monthPicked(m); }))) st.months = [];
      Object.keys(F).forEach(function (k) { if (!map[k]) return; var v = Object.keys(F[k]).map(function (ix) { return map[k][ix]; }).filter(function (x) { return x !== undefined; }); if (v.length) st.F[k] = v; });
      if (RK) st.rank = RK; if (o.ruled && !far) st.said = o.ruled(); var bare9 = !far && !rows.length && o.items.length > 0, far9 = bare9 && B.board && B.board.farTiles && B.board.farTiles().length > 0;      // `far9`: none of its own lines, and tiles of another source that may have some (step FL1b): each tile as the app draws it, its own saying that nothing is left
      if (bare9 && !far9) st.nil = (PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.t ? PORTAL.shell.lang.t("Nothing matches this combination: this file holds no rows.") : "Nothing matches this combination: this file holds no rows."); if ((st.said || []).length) st.held = (PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.t ? PORTAL.shell.lang.t("This file holds these rows alone.") : "This file holds these rows alone.");      // its filters that are rules, in words (step FL1)
      var list = DIMS.map(function (d) { var has1 = {}, q = { key: d.key, label: d.label, many: d.many, sheet: d.sheet }; if (d.mine) { (dims[d.key] || []).forEach(function (t) { has1["$" + t] = 1; }); q.mine = d.mine.filter(function (t) { return has1["$" + t] === 1; }); if (!q.mine.length) delete q.mine; } return q; }), m0 = o.first && meas[o.first] ? o.first : mk[0], months = Object.keys(has).sort(), years = {};
      months.forEach(function (m) { years[m.slice(0, 4)] = 1; });
      // The file holds the dashboard as it stands (step FX12; the owner's observations 98, 349 and 350: "Same view and animation"): its own
      // tiles, in their order, and nothing beside them. Only a block that still draws tiles of its own (Ops KPIs' standard tiles, whose
      // drawing no file holds) says its figures in the short list made here
      var panels = [], own = !!B.board && tl.every(function (it) { return it.type === "kpi" || it.type === "far" || !!(B.board.chosen && B.board.chosen(it.id)); });
      if (!own) {
        panels.push({ kind: "tiles", tiles: mk.slice(0, 6).map(function (k) { return { k: meas[k].label, calc: "total", m: k }; }) });
        if (Object.keys(years).length > 1) panels.push({ kind: "years", m: m0 });
        if (months.length > 1) panels.push({ kind: "trend", m: m0, split: "none" });
        // the groupings that say most first: one whose every record has a value of its own (an ID) says little as a list
        var spread = list.filter(function (d) { return dims[d.key].length > 1 && dims[d.key].length < Math.max(3, out.length * 0.8); });
        spread.slice(0, 4).forEach(function (d) { panels.push({ kind: "rank", size: "w6", by: d.key, m: m0 }); });
      }
      // a value as an average, a count ... as a chart is drawn by ("m0~avg", "d1~diff"; step CP1b): the file counts it from its rows by the same rule
      var wys = {}; function wayOf(k) {
        var x = /^(.+)~(avg|count|diff|min|max)$/.exec(String(k || "")), b = x && meas[x[1]], w = x && !b && !!map[x[1]], n = x && (x[2] === "count" || x[2] === "diff"); if (!x || !(w ? n : b && (b.sum || b.two))) return null; if (wys[k]) return wys[k];
        return (wys[k] = { label: PORTAL.figures.way(x[2]).name + (b || DIMS.filter(function (d) { return d.key === x[1]; })[0]).label, way: x[2], word: w ? x[1] : undefined, of: b ? b.sum || b.avg : undefined, fmt: n ? "count" : b.fmt, one: b ? b.one : "", many: b ? b.many : "" });
      }
      var asked = [], heldRows = null, FAR = {}, FT = [], BT = [], CAN = {}; if (far) own = true;
      tl.forEach(function (it) {
        // a standard tile the reader chose to see in another form goes in that form (the owner chose "chosen form in HTML files");
        // a standard tile shown as designed is the block's own drawing, whose figures the panels above already hold
        var d = it.type === "kpi" ? it : it.type !== "far" && B.board.chosen ? B.board.chosen(it.id) : null;
        if (!far && !Object.keys(VS).length && farOf(it)) return;      // (where a step keeps a view of its own, a chart of another source stands as the app drew it and says so there: that view is settled over this source's rows alone; steps SW2 and VF2)
        if (!d) { if (it.type === "far") still(it); return; } if (it.type === "kpi" && d.form !== "text" && B.board.worn) d = B.board.worn(d);      // with the number its controller gives it now (step VF2, F642)
        if (far9) { still(it); return; }
        if (it.type === "kpi" && it.kind === "block") {                // a living block goes as itself (step DF1, observation 349): the file draws and plays it as the app does
          var bq = B.board.block ? B.board.block(it) : null; if (!bq) return;
          var bm = bq.here && bq.bk.kpi && meas[bq.bk.kpi.m] ? bq.bk.kpi.m : "", bb = bm ? (bq.bk.kpi.dims || []).filter(function (k) { return k !== "month" && !!map[k]; })[0] || "" : "";
          var bp = { kind: "block", size: bq.size, title: bq.title, bk: bq.bk, fg: bq.fg || undefined, own: true, wg: it.id }, e9 = it.bk && it.bk.from && it.bk.from !== o.key ? PORTAL.kpiLive.eng[it.bk.from] : null, bd = bm && B.board.counts ? bq.bk.kpi : null, bc = bd ? B.board.counts(bd) : null;      // under filters of its own as a chart is (step VF1), else as it stands
          if (e9 && e9.filt) bp.of = { name: PORTAL.kpiLive.pages[it.bk.from] || "", cols: e9.filt(null).dims.map(function (x) { return String(x.label).toLowerCase(); }) };      // a block of another source keeps to its own view: the file says which filters do not reach it, as here
          if (bm && (!bd || owned(bp, bd, bc))) { asked.push(bm, bb); bp.m = bm; bp.by = bb || undefined; } else if (bm && !bd.ap && !bc.why) bp.stood = 1; BT.push({ p: bp, c: bc, by: [], month: true, own: !!bp.m, fg: bq.fg }); panels.push(bp); return;
        }
        // in its own form (PORTAL.filePanel in lib/widgets.js: one rule for every page); a measure the file cannot count stays out
        var at9 = AT[it.id] || {}, d0 = d, TM = function (x) { return B.board.timed ? B.board.timed(x) : x; } /* a date by its quarter, its week ... (step CP1b) */, FO = { m: function (k) { return meas[k] || wayOf(k) ? k : ""; }, made: function (d) {      // one measure by another: a measure of its own the page works out from the two (step VF2, F628)
          var M9 = it.type === "kpi" && B.board.made ? B.board.made(d) : null, k = M9 && meas[M9.a] && meas[M9.b] ? "=" + [M9.made, M9.a, M9.b, M9.label, M9.unit].join(" ") : ""; if (k) MADE[k] = M9; return k; }, dim: function (k) { return !!map[k]; }, months: months.length > 0, label: function (k) { return (meas[k] || wys[k] || MADE[k]).label; }, size: it.size || d.size, title: (it.type === "kpi" && B.board.title ? B.board.title(d) : d.title) || "",
          country: o.country }, pf = PVF[it.id] || null, deep = d.drill && (d.dims || []).length > 1 && d.dims.every(function (k) { return k === "month" ? months.length > 0 : !!map[k]; }) ? d.dims.map(function (k) { return PORTAL.filePanel(TM(Object.assign({}, d0, { dims: [k], drill: false })), FO); }) : null;
        // a chart that goes deeper by a click: each of its levels as a panel, the level it stands at first; the page goes down and up as the app does
        if (deep) { var dp = (at9.d || []).map(function (x) { var a = PORTAL.filters.away(x); return a === null ? x : a; }); if (!deep.every(Boolean)) { still(it); return; } d = Object.assign({}, d0, { dims: [d0.dims[dp.length]], drill: false }); }
        var fp = pf || (deep ? Object.assign({ dr: { dims: deep.map(function (q) { return q.by; }) /* (a date by its quarter: as it is drawn) */, path: dp, at: deep } }, deep[dp.length]) : PORTAL.filePanel(TM(d), FO));
        if (fp && at9.h) fp.hid = at9.h; if (fp && at9.o) fp.ord = at9.o;
        if (fp && !pf && it.type === "kpi" && d.form === "pivot" && d.pv && !PORTAL.filePlain(d, fp)) fp = null;      // a pivot the file cannot work out anew stands as it stood (step PT1b; the reviewer's F69): never another table under its name; where the file's filters narrow the page it says in words that it shows the whole
        if (fp && it.type === "kpi" && B.board.play && !play(fp, d0)) { still(it); return; }
        // its own filters (plan step OL1b; since step VF1 its rules and the members it leaves out too): the file counts the tile under them by the app's one rule
        // (PORTAL.filters.own). Where they ask for lines this file does not hold, the page's filter having left them out, the tile stands as the app drew it:
        // the lines are not put in, whoever gets the file could read them. One that stands apart is right so for ever; any other says that it does not follow
        // (a form that cannot show its figures says so in the app's words, whatever is pressed)
        var c9 = it.type === "kpi" && d.form !== "text" && B.board.counts ? B.board.counts(d0) : null; if (c9 && (c9.why || (fp && c9.cut) || (fp && !owned(fp, d, c9)))) { still(it, c9.why || d.ap || it.tn ? 1 : 0); return; }
        if (fp && it.type === "kpi" && fp.form !== "text" && PORTAL.fxTone) { var tone = PORTAL.fxTone(it); if (tone) fp.tone = tone; }      // its own chart colour and the others' (plan step OL1b)
        if (fp) {
          if (d.form !== "text") asked = asked.concat(d.m, d.op ? d.mb : d.per, d.m2, d.mz, d.sort === "by" ? d.sb : null, d.gk === "col" ? d.gm : null, d.hlo ? [d.hlo.h, d.hlo.l, d.hlo.o] : [], pf ? [].concat.apply([], pf.pv.r.concat(pf.pv.c, pf.pv.f, pf.pv.v).map(function (e) { return [e.k, e.m, e.mb, e.per]; })) : [], d.xm || [], (d.more || []).map(function (L) { return L && L.m; }), grouped0(d0));      // the columns it reads, every level of its path among them (PORTAL.filecut, `page`)
          fp.wg = it.id; if (it.type === "kpi") { fp.own = true; if (d.form !== "text") reads(fp, d, d0, pf, c9); } Object.assign(fp, OVERS(it)); if (fp.tp && c9 && !held(c9.whole)) { delete fp.tp; fp.notp = 1; } panels.push(fp);      // its play through time shows every row, whatever is filtered: where the file does not hold them the chart follows the filters without its handle, and says so
          if (it.type === "kpi" && (d.nf || (d.dec != null && d.dec !== ""))) fp.fmt = { nf: d.nf || "", dec: d.dec == null ? "" : d.dec };      // how its figures are written: the viewer's own words of it say them so (step FX13)
          if (it.type === "kpi" && d.form !== "text") PORTAL.fileWorn(d, fp);
          if (it.type === "kpi" && d.form !== "text" && ((pf ? !!(d.slice || d.say || (d.sk || []).length) : !PORTAL.filePlain(d, fp)) || alone(it, d, fp))) { var dr = far ? { html: "-" } : B.board.stands(it.id); if (dr) { fp.html = dr.html; fp.sheet = dr.sheet; } }
        } else still(it);
      });
      // the file holds the lines the board counts now, its filters and its controllers (step FX14: a tile it counts and one drawn by the app
      // say the same). A tile that counts otherwise opens on the app's drawing: one that compares two months of
      // its own where the file does not hold every line, one a controller drives by itself, every tile under a what-if of the cockpit
      function alone(it, d, fp) { B.all(); 
        return ((d.cmp === "pick" || (fp.gd && (fp.gd.k === "year" || fp.gd.cw !== "none"))) && rows.length < B.every.length) || !!(B.board.led && B.board.led(it.id)); }
      // a tile the file's viewer has no form for or cannot count (a chart of another dashboard, a calculation, an average, a controller, a
      // table) stands in the file as the app draws it now (`board.stands`), never left out (step FX12)
      // a chart of another source (step VF2, F496): counted in the file as here, from that source's own lines under this dashboard's filters by its columns' names
      // (PORTAL.kpiHost.overs); its place is held (`far`) until its source has said its part. One this file cannot count goes as the app draws it, as before
      function farOf(it) {
        var from = it.type === "far" ? it.from : "", kp = it.kpi, E = from ? PORTAL.kpiLive.eng[from] : null, A = from ? PORTAL.kpiHost.api[from] : null, id;
        if (!from || !kp || !E || !E.under || !A || !A.viewer || (B.board.led && B.board.led(it.id))) return false;
        id = from + (it.whl ? "|bare" : ""); (FAR[id] = FAR[id] || { from: from, bare: !!it.whl, tiles: [] }).tiles.push(Object.assign({}, kp, { co: undefined, tn: undefined, tp: undefined, mt: undefined }, OVERS(it), { id: it.id, type: "kpi", size: it.size, title: kp.title || it.name || "" }));
        panels.push({ far: it.id, it: it }); return true;
      }
      // what each counted chart reads (step VF2, the review's find 8086136570): the names it can show, the figures it adds up, and the rows its own filters let through; a compared month asks for the others
      function reads(fp, d, d0, pf, c) {
        var P9 = pf ? pf.pv.r.concat(pf.pv.c, pf.pv.f) : [], V9 = pf ? pf.pv.v : [], seen = {}, one = function (l) { seen = {}; return l.filter(function (k) { return k && !seen[k] && (seen[k] = 1); }); }, F9 = PORTAL.filters, rk = [];
        Object.keys((c && c.f) || {}).forEach(function (k) { var x = {}; x[k] = c.f[k]; if (F9.ranks(x)) rk.push(k, c.f[k].by); });
        var L = [d.m, d.op ? d.mb : d.per, d.m2, d.mz, d.sort === "by" ? d.sb : null, d.gk === "col" ? d.gm : null, d.lo ? d.lo[0] : null].concat(d.hlo ? [d.hlo.h, d.hlo.l, d.hlo.o] : [], d.xm || [], (d.more || []).map(function (l) { return l && l.m; }), V9.map(function (e) { return e.m; }), V9.map(function (e) { return e.mb || e.per; }), P9.map(function (e) { return e.k; }));
        FT.push({ p: fp, c: c, by: d0.dims || [], dims: one([].concat(d0.dims || [], d0.split || [], d0.multi || [], L /* (a field of words counted: step CP1b) */, P9.map(function (e) { return e.k; }), V9.map(function (e) { return e.k; })).filter(function (k) { return !!map[k]; })), figs: one(L.filter(function (k) { return !!meas[k]; })), rank: one(rk), pv: !!pf, day: Object.keys(d0.pg || {}).some(function (k) { return d0.pg[k] === "w" || d0.pg[k] === "d"; }),
          month: !!((fp.gd && (fp.gd.k === "year" || fp.gd.cw !== "none")) || d.cw || d.cmp || d.chg || d.calc || d.tn || d.gk === "year" || /^(bridge|fcast|flow|spark)$/.test(d.form)), back: rk.length > 0 || !!(d0.top && (d0.dims || []).length) || !!d0.lo });      // `back`: it holds names or rows back (the largest, too little): what it leaves out is nowhere on it
      }
      function rowsOf(t) { if (!t.rows) t.rows = t.c && t.c.pick ? t.c.pick(rows, !t.month) : rows; return t.rows; }
      // the names a tile can show in the page (step VF2): those of the rows its own filters let through, of every column its By offers there, a chart of several groupings by the words its marks have, and its months; the words that
      // are no member's (a measure's, All others) are always told. Every value a tile keeps under a name goes through it (PORTAL.names.handed), here and in a source's part (`cutFar`); a block of another source shows its figures' names
      function canOf(t, ks) {
        var can = null; return function (nm) {
          if (!can) {
            var L = ["All others"], G9 = PORTAL.filters, on = {}, l = rowsOf(t), mo = keys.length, two = t.by.length > 1, P9 = PORTAL.periods, raw = function (k, r) { return k === "month" ? r[mo] || "" : String((o.names(k) || [])[r[keys.indexOf(k)]]); },
              times = function (v) { P9.called(v).forEach(function (x) { L.push(x); }); },      // a date by its quarter, its week ... is named as such (step CP1b)
               say = function (k, r) { return k === "month" ? monYear(r[mo] || "") : G9.called((o.names(k) || [])[r[keys.indexOf(k)]], o.names(k)); }, J9 = {};
            Object.keys(o.measures).forEach(function (k) { L.push(o.measures[k].label); }); Object.keys(MADE).forEach(function (k) { L.push(MADE[k].label); }); Object.keys(wys).forEach(function (k) { L.push(wys[k].label); });
            ks.forEach(function (k) { if ((t.p.no || []).indexOf(k) >= 0) return; var i = keys.indexOf(k), all = o.names(k) || []; on = {}; l.forEach(function (r) { on[r[i]] = 1; }); Object.keys(on).forEach(function (ix) { var x = all[ix] == null ? "" : all[ix]; L.push(x, G9.called(x, all)); if (P9.holds([x])) times(x); }); });
            on = {}; l.forEach(function (r) { if (r[mo]) on[r[mo]] = 1; if (two) [say, raw].forEach(function (f) { J9[t.by.map(function (k) { return f(k, r); }).join(" \u00b7 ")] = 1; }); }); if (t.day || t.pv) { var D9 = {}; l.forEach(function (r) { pvc.forEach(function (c) { var n = c[1](r[REC]); if (n != null) D9[n] = 1; }); }); Object.keys(D9).forEach(function (n) { times(P9.day(+n)); }); } Object.keys(on).forEach(function (m) { L.push(m, monYear(m)); times(m); }); can = PORTAL.names.telling(L.concat(Object.keys(J9)));
          } return can(nm); };
      }
      function hand(p, can, dims) { var q = PORTAL.names.handed(p, { can: can, has: function (k, nm) { var l = dims[k]; return !l || l.indexOf(nm) >= 0 || l.some(function (x) { return PORTAL.filters.called(x, l) === nm; }); } }); Object.keys(p).forEach(function (k) { delete p[k]; }); return Object.assign(p, q); }
      function shownNames() { var N9 = {}; FT.forEach(function (t) { if (far && t.back) return; var ix = t.dims.map(function (k) { return keys.indexOf(k); }); rowsOf(t).forEach(function (r) { ix.forEach(function (i, j) { (N9[t.dims[j]] = N9[t.dims[j]] || {})[r[i]] = 1; }); }); }); return N9; }
      function shownBy() { var N9 = shownNames(), out = {}; DIMS.forEach(function (d) { if (!N9[d.key]) return; var all = o.names(d.key) || []; out[String(d.label).toLowerCase()] = [Object.keys(N9[d.key]).map(function (ix) { return all[ix] == null ? "" : all[ix]; }), d.sheet || 0]; }); return out; }
      // another source's part holds what its charts here can show and nothing for the rest: a name only where a chart, a filter offered here (`offer`) or a mark that can be pressed (`link`) says it, else
      // it is one without a name ("\u2026"); a figure only in the rows of a chart that reads it. A chart's own filter goes along as a mark on its rows (`t_`), never as what it leaves out; one that holds
      // names back (the largest, above average, too little) is counted only where the others show all it asks for, else it stands as the app drew it. -> the tiles that stand
      function cutFar(spec, cx) {
        var N9 = shownNames(), OK = {}, IX = {}, low = function (d) { return String(d.label).toLowerCase(); }, V = {}, gone = [], used = {}, tag = [], hid = false, L0 = 1 + keys.length;
        DIMS.forEach(function (d, i) {
          var l = low(d), all = o.names(d.key) || [], ok = OK[d.key] = Object.assign({}, N9[d.key]), at = {}; IX[d.key] = i; if (cx.offer[l]) spec.knows = (spec.knows || []).concat(l); if (!cx.offer[l] && !cx.link[l]) return;
          rows.forEach(function (r) { at[r[i]] = 1; }); Object.keys(at).forEach(function (ix) { var nm = all[ix] == null ? "" : all[ix]; if (!ok[ix] && (cx.offer[l] || cx.link[l].some(function (h) { return PORTAL.names.meet(h[0], nm, h[1], d.sheet || 0).length > 0; }))) ok[ix] = 1; });
        });
        function sees(k, l) { var i = IX[k], ok = OK[k]; return l.every(function (r) { return !!ok[r[i]]; }); }
        function holds(m, l) { var v = V[m]; return v === 1 || (!!v && l.every(function (r) { return v.has(r); })); }
        function give(m, l) { if (l === rows || V[m] === 1) { V[m] = 1; return; } var v = V[m] = V[m] || new Set(); l.forEach(function (r) { v.add(r); }); }
        FT.forEach(function (t) { if (!t.back) { t.figs.forEach(function (m) { give(m, rowsOf(t)); }); if (t.pv || t.day) give("~day", rowsOf(t)); } });
        var kept = FT.filter(function (t) { if (!t.back) return true; var l = rowsOf(t), ok = t.dims.concat(t.rank).every(function (k) { return !k || k === "month" || (map[k] ? sees(k, l) : holds(k, l)); }) && t.figs.every(function (m) { return holds(m, l); }); if (!ok) gone.push(t.p.wg); return ok; });
        spec.panels = spec.panels.filter(function (p) { return gone.indexOf(p.wg) < 0; }); spec.asked = []; kept.forEach(function (t) { t.dims.concat(t.figs, t.rank).forEach(function (k) { if (k && k !== "month" && !used[k]) { used[k] = 1; spec.asked.push(k); } }); });
        kept.forEach(function (t) {
          var l = rowsOf(t), f = {}, c = t.c, p = t.p, wide = c && c.pick ? c.pick(rows, false) : rows, no = [];
          // its Measure and By offer what can be shown of all its rows
          Object.keys(used).forEach(function (k) { if (map[k] ? !sees(k, l) : !holds(k, l)) no.push(k); }); if (no.length) p.no = no;
          if (!c || (!Object.keys(c.f).length && !p.xf)) return; Object.keys(c.f).forEach(function (k) { if (k === "month" || t.rank.indexOf(k) >= 0) f[k] = c.f[k]; });
          p.fk = Object.keys(c.f); p.sd = c.said.slice(); p.only = f; delete p.word; delete p.xf; if (wide.length === rows.length) return; p.fl = "t_" + tag.length; tag.push(new Set(wide));
        });
        var nm9 = {}; keys.forEach(function (k, i) { var to = {}, l = [], all = o.names(k) || [], some = false; rows.forEach(function (r) { var ix = r[i]; if (used[k] || cx.offer[low(DIMS[i])] || cx.link[low(DIMS[i])] ? OK[k][ix] : false) { if (to[ix] === undefined) to[ix] = -1; } else some = true; }); Object.keys(to).sort(function (x, y) { return (+x) - (+y); }).forEach(function (ix) { to[ix] = l.length; l.push(all[ix] == null ? "" : all[ix]); }); if (some) { l.push("\u2026"); hid = true; } nm9[k] = to; spec.dims[k] = l; });
        var days = pvc.length ? L0 + mk.length : 0, rest = {}, put = [], any = kept.some(function (t) { return rowsOf(t) === rows; }), inOne = any ? null : new Set(); if (inOne) kept.forEach(function (t) { rowsOf(t).forEach(function (r) { inOne.add(r); }); });
        spec.rows.forEach(function (line, n) {
          var r = rows[n], j; for (j = 0; j < keys.length; j++) { var to = nm9[keys[j]][r[j]]; line[1 + j] = to === undefined ? spec.dims[keys[j]].length - 1 : to; }
          mk.forEach(function (k, j9) { var v = V[k]; if (v !== 1 && !(v && v.has(r))) { line[L0 + j9] = o.measures[k].ids ? [] : o.measures[k].distinct ? -1 : null; hid = true; } });
          if (days && V["~day"] !== 1) for (j = 0; j < pvc.length; j++) if (!(V["~day"] && V["~day"].has(r))) line[days + j] = null;
          tag.forEach(function (T) { line.push(T.has(r) ? 1 : 0); });
          // a row no chart here can show says only what the filters offered here count: how many there are of each of their names
          if (inOne && !inOne.has(r)) { var k9 = JSON.stringify(line), w = rest[k9]; if (w) { w[w.length - 1]++; return; } line.push(1); rest[k9] = line; } else line.push(1); put.push(line);
        });
        spec.rows = put; tag.forEach(function (_, i) { spec.cols.push("t_" + i); }); spec.cols.push("~n"); if (hid) spec.every = Object.assign({}, spec.every, { hid: 1 });
        // what each of a joined figure's IDs is worth: of those that are left alone
        mk.forEach(function (k, j9) { if (!o.measures[k].ids || !lists[k]) return; var to = {}, W9 = [], S9 = lists[k].s ? [] : null; put.forEach(function (line) { line[L0 + j9] = line[L0 + j9].map(function (x) { if (to[x] === undefined) { to[x] = W9.length; W9.push(lists[k].w[x]); if (S9) S9.push(lists[k].s[x]); } return to[x]; }); }); spec["w_" + k] = W9; if (S9) spec["s_" + k] = S9; });
        kept.forEach(function (t) { t.can = canOf(t, Object.keys(used).filter(function (k) { return !!map[k]; })); hand(t.p, t.can, spec.dims); });
        if (Object.keys(wys).length || kept.some(function (t) { return t.pv || t.rank.length > 0 || /^(stock)$/.test(t.p.form || ""); })) spec.raw = 1; PORTAL.names.mined(spec.dimsAll, spec.dims); return gone;
      }
      function farPut() {
        var srcs = [], O = PORTAL.kpiHost.overs && PORTAL.kpiHost.overs[o.key], sp0 = O ? O.spec() : null, at = {};
        Object.keys(FAR).forEach(function (id) {
          var g = FAR[id], E = PORTAL.kpiLive.eng[g.from], sp = g.bare ? Object.assign({ by: {} }, sp0, { bare: 1 }) : sp0, s = null, by = Object.assign({}, (sp || {}).by), sm; delete by.month; sm = sp ? Object.assign({}, sp, { by: by }) : null;
          try { E.under(sp, function () { s = PORTAL.kpiHost.api[g.from].viewer(false, { tiles: g.tiles, rows: E.under(sp, E.lines), months: E.under(sm, E.lines) }); }); } catch (e) { s = null; }
          if (!s) return; s.name = PORTAL.kpiLive.pages[g.from] || s.title || ""; s.panels.forEach(function (p) { if (p.wg && p.kind !== "still") at[p.wg] = [srcs.length, p]; }); g.at = srcs.length; srcs.push(s);
        });
        // what this dashboard offers as a filter, and the names whose marks can be pressed on it or on any source's chart where it has that column
        var cx = { offer: {}, link: {} }, BR9 = o.bar ? o.bar() : null, sn9 = o.filt ? o.filt().map(function (d) { return d.key; }) : null, add9 = function (N9) { Object.keys(N9).forEach(function (l) { if (DIMS.some(function (d) { return String(d.label).toLowerCase() === l; })) (cx.link[l] = cx.link[l] || []).push(N9[l]); }); };
        if (BR9) BR9.forEach(function (d) { cx.offer[String(d.label).toLowerCase()] = 1; }); else DIMS.forEach(function (d) { if (!sn9 || sn9.indexOf(d.key) >= 0 || st.F[d.key] || (st.rank || {})[d.key]) cx.offer[String(d.label).toLowerCase()] = 1; });
        add9(shownBy()); srcs.forEach(function (s) { add9(s.shownBy()); }); srcs.forEach(function (s) { s.cutFar(cx).forEach(function (wg) { delete at[wg]; }); s.cans().forEach(function (x) { CAN[x[0]] = x[1]; }); delete s.shownBy; delete s.cutFar; delete s.cans; s.panels = []; });
        var was = panels; panels = []; was.forEach(function (p) { if (!p.far || !p.it) { panels.push(p); return; } var x = at[p.far]; if (!x) { var g = FAR[p.it.from + (p.it.whl ? "|bare" : "")], n0 = panels.length; still(p.it, p.it.kpi.ap || p.it.tn ? 1 : 0      /* then and now answers no filter in the app either; the walk goes to a month pressed, so it says that it stands */); if (panels.length > n0 && g && g.at != null) panels[n0].fs = g.at /* what is pressed on its own source would change it too */; return; } x[1].src = x[0]; x[1].wg = p.far; if (x[1].html) { var n = B.board.stands(p.far); if (n) { x[1].html = n.html; x[1].sheet = n.sheet; } else delete x[1].html; } panels.push(x[1]); });
        return srcs;
      }
      function still(it, ap) { if (far) return; var n = B.board.stands ? B.board.stands(it.id, true) : null; if (!n) return; var can = CAN[it.id] = PORTAL.names.telling(PORTAL.names.marked([n.html].concat(n.parts || []).join(" "))); panels.push(PORTAL.names.handed({ kind: "still", size: it.size, title: n.title, html: n.html, parts: n.parts, at: n.at, cut: n.cut, co: !it.tn && !it.mt && it.co || undefined, sheet: n.sheet, far: it.type === "far" ? 1 : undefined, ap: ap || undefined, wg: it.id }, { can: can, has: can })); }
      function held(l) { if (!heldRows) { heldRows = new Set(); rows.forEach(function (r) { heldRows.add(r); }); } return l.every(function (r) { return heldRows.has(r); }); }
      function owned(fp, d, c) {
        var f = c.f, ks = Object.keys(f), out = Object.keys(d.xf || {}).filter(function (k) { return !!map[k]; }), ok = !c.dead, ask = ks.concat(out);
        if (d.lo) { ok = ok && fig9(d.lo[0]) && (fp.kind === "kpi" ? /^(columns|line|area)$/.test(fp.form) && !fp.split && !fp.xm : /^(rank|trend|breakdown)$/.test(fp.kind) && (!fp.form || fp.form === "columns")); ask.push(d.lo[0]); }
        ks.forEach(function (k) {
          var v = f[k], r = PORTAL.filters.rule(v); if (r && v.top && v.by) { ok = ok && fig9(v.by); ask.push(v.by); }
          ok = ok && (r && PORTAL.filters.figure(v) ? fig9(k) : k === "month" ? months.length > 0 && !r && v.length > 0 : !!map[k]);
        });
        if (!ok) return false;
        if ((ask.length || c.for9) && !held(c.asks)) return false;
        asked = asked.concat(ask); if (d.lo) fp.lo = d.lo; if (ks.length) { fp.only = f; if (d.f && d.f.month && B.board.ntCut) fp.nc = B.board.ntCut(d); if (Object.keys(c.word).length) fp.word = c.word; if (d.ap) fp.ap = 1; }
        if (c.gone) fp.gone = c.gone;
        if (out.length) { fp.xf = {}; out.forEach(function (k) { fp.xf[k] = d.xf[k]; }); } return true;
      }
      function fig9(k) { return !!meas[k] && !!(meas[k].sum || meas[k].avg); }
      // the what-if's sliders go along (step FD3): its levers and where they stand (`what`). The viewer draws a tile of figures, months, a
      // ranking, columns, a line or an area by a grouping, a figure with its course and a table with them, as the app does.
      function play(fp, d) {
        var g = B.board.play(d), k = fp.kind === "tiles" ? "tiles" : fp.kind === "kpi" ? fp.form : fp.kind;
        if (g.what && { tiles: 1, figure: 1, trend: 1, rank: 1, breakdown: 1, columns: 1, line: 1, area: 1, spark: 1 }[k]) fp.what = g.what;
        if (g.wf) { if (!{ tiles: 1, figure: 1, trend: 1, rank: 1, breakdown: 1, columns: 1, line: 1, area: 1, spark: 1 }[k]) return false; fp.wf = g.wf; } return true;      // the page's own what-if stays on the tile whatever is pressed there; a drawing the file has no what-if for stands
      }
      var srcs = far ? [] : farPut();
      Object.keys(PVF).forEach(function (id) { var f = PVF[id].df; if (f && B.board.months) PVF[id].mn = B.board.months(f, months); delete PVF[id].df; });      // how a pivot writes its months, where it was told to
      var words = o.words || ["record", "records"];
      var every = { kind: "lines", title: "Every " + words[0], many: words[1], cap: "The lowest level, one " + words[0] + " each. A heading sorts; a value shows only its " + words[1] + ".",
        cols: [].concat(list.map(function (d) { return [d.key, d.label]; }), mk.filter(function (k) { return PORTAL.figures.each(meas[k]); }).map(function (k) { return ["m_" + k, meas[k].label, "sum", meas[k].fmt === "money" ? 1 : 0]; })) };
      if (!own) panels.push(every);      // on a dashboard the lines stand behind its count of lines, as in the app (`every`, step FX12)
      // the filters the page's line shows now (its plus and crosses), and one that is on (step FX12); every grouping where the page does not say
      var sn = o.filt ? o.filt().map(function (d) { return d.key; }) : null, fl0 = sn ? list.filter(function (d) { return sn.indexOf(d.key) >= 0 || !!st.F[d.key]; }) : list;
      var spec = { title: o.title, cur: PORTAL.sign(o.money), months: months, dims: dims, cols: ["month"].concat(keys, mk.map(function (k) { return "m_" + k; }), pvc.map(function (c) { return c[0]; }), fr.map(function (k) { return "r_" + k; })), rows: out, filters: fl0, dimsAll: list, meas: meas, state: st,
        none: "Showing everything.", words: words, panels: panels };
      var look = B.board && B.board.wear ? B.board.wear() : null, steps = B.board && B.board.steps ? B.board.steps(panels.map(function (p) { return p.wg || null; })) : null;      // its look and its strip, as values (plan step U11)
      if (B.board && B.board.ntOver) { var nt9 = mk.filter(function (k) { return !!meas[k]; }); spec.noted = { over: B.board.ntOver(nt9), grow: B.board.ntGrow(nt9) }; }      // the last period that is over, a date field and a measure each: the line under a chart speaks of none after it but what is high already, of the measures that can only grow (`grow`, step FF3)
      if (Object.keys(MADE).length) spec.made = MADE; if (Object.keys(wys).length) spec.ways = wys; if (own) { spec.every = every; spec.asked = asked.filter(Boolean); }
      if (o.span && o.span().length > months.length) spec.span = o.span().slice();      // every month of the data, where a filter leaves the file fewer: what a figure says it covers (step VF2, F416)
      if (far) { spec.filters = [];      /* its own page's filters are offered nowhere here: a column goes along for a chart that reads it or a filter of this dashboard (join9) */ var lk9 = {}; if (o.month) spec.mon = 1; if (o.month) far.months.forEach(function (r) { var m = r[keys.length]; if (m && !has[m]) lk9[m] = 1; }); if (Object.keys(lk9).length) spec.lacks = Object.keys(lk9).sort(); lists9(); spec.shownBy = shownBy; spec.cutFar = function (cx) { return cutFar(spec, cx); }; spec.cans = function () { return FT.filter(function (t) { return !!t.can; }).map(function (t) { return [t.p.wg, t.can]; }); }; return spec; }
      if (srcs.length) join9(spec, srcs);
      // what the dashboard's own tiles keep under a name, cut to the names each can show (step VF2), and the parts its steps point at; the view a step keeps goes along settled (`vw`, step SW2), never as it is written
      var ks9 = keys.filter(function (k) { return spec.asked && spec.asked.indexOf(k) >= 0 || spec.filters.some(function (f) { return f.key === k; }) || !!(spec.state.F || {})[k]; });
      var asks0 = panels.filter(function (p) { return p.only && !p.ap; }).map(function (p) { return p.only; });      // (every name they ask for, before the list below: which rows a step asks for is told by them)
      FT.forEach(function (t) { hand(t.p, CAN[t.p.wg] = canOf(t, ks9), spec.dims); });
      BT.forEach(function (t) { var F9 = t.fg || {}, l = (F9.rows || []).map(function (r) { return r.n; }).concat((F9.to || {}).names || [], (F9.to || {}).from || [], t.p.bk.st || []), can = PORTAL.names.telling(l), own9 = t.own ? canOf(t, ks9) : can; hand(t.p, CAN[t.p.wg] = function (nm) { return can(nm) || own9(nm); }, spec.dims); });
      if (o.stamp) spec.stamp = o.stamp(B.board);      // when its figures were last brought in, in the app's own words (step GF1)
      // the months the data has under the same filters and this file does not hold: a figure on last year says so there, never that there are none (F233)
      if (o.month && B.board && B.board.rows) { var lk = {}; B.board.rows("month").forEach(function (r) { var m = r[keys.length]; if (m && !has[m]) lk[m] = 1; }); if (Object.keys(lk).length) spec.lacks = Object.keys(lk).sort(); }
      if (!far && o.X && (o.X() || {}).month && o.rangeText) spec.days = o.rangeText();      // under a filter of days the figures say those days there too (step FL2)
      if (steps) { (steps.of || []).forEach(function (x, i) { if (x && x.pk) x.pk = PORTAL.names.parts(x.pk, CAN[panels[i].wg] || PORTAL.names.telling([])); }); ((steps.thing || {}).steps || []).forEach(function (x) { delete x.vw; }); }
      if (look) spec.look = look; if (steps) spec.steps = steps;
      // the views of its steps (step SW2, F707): each as the state of the file's filters it stands for, with the app's own answer. What ranks (the largest, above average) is worked out once, here, among the
      // rows of the view, and goes along as what it lets through (`an`: the members, and for a figure a mark on each row); every tile takes that answer, leaving out only the columns it filters by itself, as in
      // the app (`without`). A range is a mark on each row too, so a figure no tile shows stays out of the file. `an.q`: the question itself, where the file holds every row, for a filter pressed there afterwards
      if (steps && Object.keys(VS).length) {
        var IN9 = rows.length === o.items.length || typeof Set !== "function" ? null : new Set(rows.map(function (r) { return r[REC]; })), L9 = PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.t, marks = {}, nm9 = 0;
        var mark = function (k, x) {      // a column of marks: 1 where the row's figure lies within these ends
          var sig = k + "|" + [x.lo, x.hi, x.gt].join("|"), one = {}; if (marks[sig] === undefined) { marks[sig] = "~" + nm9++; spec.cols.push("r_" + marks[sig]); one[k] = x; out.forEach(function (l, i) { l.push(PORTAL.filters.inside(one, function (m) { return o.amount(rows[i][REC], m); }) ? 1 : 0); }); }
          return marks[sig];
        };
        var places = function (k, set) { return !map[k] ? [] : Object.keys(set).map(function (ix) { return map[k][ix]; }).filter(function (x) { return x !== undefined; }); };
        // the rows a step asks for: those it shows, and those a tile with filters of its own shows there, whose filters take the place of the view's on the same columns. One that is not in the file: the step cannot follow
        var ask9 = [{ no: {}, f: {} }].concat(asks0.map(function (f) { var no = {}; Object.keys(f).forEach(function (k) { no[k] = 1; }); return { no: no, f: f }; })), FL = PORTAL.filters;
        var word9 = function (rec, k) { var v = (o.names(k) || [])[o.val(rec, k)]; return v == null ? "" : String(v); };
        var asked9 = function (V, rec, a, loose) {      // `loose`: whatever its month, for what compares months, among the months the file has
          var k, X = {}, v; for (k in V.F) if (!a.no[k]) { if (k === "month") { if (loose ? !has[o.month(rec)] : !V.F[k][o.month(rec) || ""]) return false; } else if (!V.F[k][o.val(rec, k)]) return false; }
          for (k in V.X) if (!a.no[k]) X[k] = V.X[k]; if (!FL.inside(X, function (m) { return o.amount(rec, m); })) return false;
          for (k in a.f) { v = a.f[k]; if (FL.rule(v)) { if (v.top || v.most || v.over || v.last) continue; if (FL.figure(v)) { X = {}; X[k] = { lo: v.min === undefined ? -Infinity : v.min, hi: v.max === undefined ? Infinity : v.max }; if (!FL.inside(X, function (m) { return o.amount(rec, m); })) return false; } else if (!FL.fits(v, word9(rec, k))) return false; } else if (v.indexOf(k === "month" ? o.month(rec) : word9(rec, k)) < 0) return false; }
          return true;
        };
        steps.vw = {}; Object.keys(VS).forEach(function (id) {
          var V = VS[id], F9 = V.F0 || V.F, X9 = V.X0 || V.X || {}, one = { months: [], F: {} }, rk = o.ranks(V), said = o.ruled(V), an = { F: {}, X: {} };
          if (IN9 && o.items.some(function (rec) { return !IN9.has(rec) && ask9.some(function (a) { return asked9(V, rec, a) || (!!V.F.month && asked9(V, rec, a, true)); }); })) { steps.vw[id] = { gone: 1 }; return; }
          Object.keys(F9).forEach(function (k) {
            var v = k === "month" ? Object.keys(F9[k]).filter(function (m) { return has[m]; }).sort() : places(k, F9[k]);
            if (!v.length) one.none = 1; else if (k === "month") one.months = v; else one.F[k] = v;
          });
          Object.keys(X9).forEach(function (k) { one.X = one.X || {}; one.X[mark(k, X9[k])] = { lo: 1, of: k }; });
          if (rk) { Object.keys(rk).forEach(function (k) { if (rk[k].top) an.F[k] = places(k, V.F[k]); else an.X[mark(k, V.X[k])] = { lo: 1, of: k }; }); if (!IN9) an.q = rk; one.an = an; }
          if (said.length) one.said = said; steps.vw[id] = one;
        });
        var no9 = "This step’s own filters are not in this file: it was made with a filter on."; steps.no = L9 ? L9(no9) : no9;
      }
      var joins = B.board && B.board.joins ? B.board.joins(panels.map(function (p) { return p.wg || null; })) : null; if (joins) spec.joins = joins;      // its connectors, as values (plan step OL-3d)
      var more = B.board && B.board.fileMore ? B.board.fileMore(panels.map(function (p) { return p.wg || null; })) : null; if (more) Object.keys(more).forEach(function (k) { spec[k] = more[k]; });      // its tabs, what its eye list hides, each tile in words (step DF1)
      lists9(); return spec;
      function lists9() { mk.forEach(function (k) { if (lists[k] && lists[k].w) spec["w_" + k] = lists[k].w; if (lists[k] && lists[k].s) spec["s_" + k] = lists[k].s; }); }
    };
    // the parts of a file joined (step VF2, F496): what is filtered on one source and the others by the columns' names goes along in each; the names of a filter that only another source
    // has stand after the dashboard's own (`mine`: how many are its own), and the months only another has (`ownM`: its own); a dashboard with no lines of its own has its one bar's filters
    function join9(spec, srcs) {
      var o = B.o, low = function (d) { return String(d.label).toLowerCase(); }, L = {}, BR = o.bar ? o.bar() : null, st = spec.state;
      if (BR) {
        spec.dimsAll = []; spec.cols = ["month"]; spec.dims = {}; spec.rows = []; st.F = {}; st.said = []; delete st.held; delete st.nil; BR.forEach(function (d, i) { if (d.dim === "month") { L.month = 1; return; } var k = "f" + i; spec.cols.push(k); spec.dims[k] = []; spec.dimsAll.push({ key: k, label: d.label, many: d.many, sheet: d.sheet, mine: d.mine }); }); spec.filters = spec.dimsAll.slice();
      }
      // a mark of theirs pressed filters this dashboard where it has the column, and one of its own theirs. A column that goes along for such a press alone (`veil`) says the names that can
      // be pressed, those a chart or a filter shows; every other name of it is one without a name there
      var shows = function (s, k) { return s.asked.indexOf(k) >= 0; }, offered = function (k) { return !!st.F[k] || !!(st.rank || {})[k] || spec.filters.some(function (f) { return f.key === k; }); };
      var veil = function (X, d, held) {
        var c = X.cols.indexOf(d.key), l = X.dims[d.key], to = {}, out = []; l.forEach(function (nm, i) { if (nm === "" || held.some(function (h) { return PORTAL.names.meet(h[0], nm, h[1], d.sheet || 0).length > 0; })) { to[i] = out.length; out.push(nm); } });
        if (out.length === l.length) return; out.push("\u2026"); X.dims[d.key] = out; X.rows.forEach(function (r) { r[c] = to[r[c]] === undefined ? out.length - 1 : to[r[c]]; });
      };
      srcs.forEach(function (s) { s.dimsAll.forEach(function (d) { if (shows(s, d.key)) (L[low(d)] = L[low(d)] && L[low(d)].push ? L[low(d)] : []).push([s.dims[d.key], d.sheet || 0]); }); });
      spec.dimsAll.forEach(function (d) { if (!L[low(d)] || BR) return; if (!shows(spec, d.key) && !offered(d.key)) { veil(spec, d, L[low(d)]); (spec.every.cols || []).forEach(function (c, i, a) { if (c[0] === d.key) a.splice(i, 1); }); } spec.asked.push(d.key); });
      L = {}; spec.dimsAll.forEach(function (d) { if (BR || spec.asked.indexOf(d.key) >= 0 || spec.filters.indexOf(d) >= 0) L[low(d)] = d; });
      srcs.forEach(function (s) { s.dimsAll.forEach(function (d) {
        var h9 = L[low(d)]; if (!h9) return; if (!shows(s, d.key) && !BR && !offered(h9.key)) veil(s, d, [[spec.dims[h9.key], h9.sheet || 0]]); s.asked.push(d.key); var l = spec.dims[h9.key], n = spec.mine && spec.mine[h9.key] !== undefined ? spec.mine[h9.key] : l.length;
        s.dims[d.key].forEach(function (nm) { if (nm === "" || nm === "\u2026" || PORTAL.names.meet(l, nm, h9.sheet, d.sheet || 0).length) return; (spec.mine = spec.mine || {})[h9.key] = BR ? 1e9 : n; l.push(nm); }); }); });
      var own = {}, all = {}; spec.months.forEach(function (m) { own[m] = all[m] = 1; }); if (!BR || BR.some(function (d) { return d.dim === "month"; })) srcs.forEach(function (s) { s.months.forEach(function (m) { all[m] = 1; }); });
      if (Object.keys(all).length > spec.months.length) { if (!BR) spec.ownM = spec.months; spec.months = Object.keys(all).sort(); }
      // what is chosen, by its name: a name that only another source has too
      var pick = function (h9, nm) { var i = spec.dims[h9.key].indexOf(nm), l; if (i < 0) return; l = st.F[h9.key] = st.F[h9.key] || []; if (l.indexOf(i) < 0) l.push(i); };
      // a filter by a rule (all but these, begins with, a time that moves on) lets through names and months only another source has too: those its own rows hold
      if (!BR && o.rules) spec.dimsAll.forEach(function (d) { if (o.rules(d.key) && st.F[d.key] && !(st.rank || {})[d.key]) srcs.forEach(function (s) { s.dimsAll.forEach(function (y) { if (low(y) === low(d)) s.dims[y.key].forEach(function (nm) { if (nm !== "\u2026") pick(d, nm); }); }); }); });
      if (!BR && o.rules && o.rules("month") && st.months.length) st.months = Object.keys(all).filter(function (m) { return st.months.indexOf(m) >= 0 || srcs.some(function (s) { return s.months.indexOf(m) >= 0; }); }).sort();
      if (BR) BR.forEach(function (d) { if (!d.names.length) return; if (d.dim === "month") st.months = d.names.filter(function (m) { return all[m]; }); else d.names.forEach(function (nm) { pick(L[low(d)], nm); }); });
      else { var F0 = (o.ranks && o.ranks() ? o.before().F : o.F()) || {}, W0 = {}; (st.said || []).forEach(function (x) { W0[x[0]] = 1; }); Object.keys(F0).forEach(function (k) { var h9 = spec.dimsAll.filter(function (d) { return d.key === k; })[0], far1 = Object.keys(F0[k]).filter(function (v) { return k === "month" ? !own[v] : PORTAL.filters.away(v) !== null; }); if (!far1.length || (o.rules && o.rules(k))) return; st.said = (st.said || []).filter(function (x) { return x[0] !== k; }); if (k === "month") st.months = Object.keys(F0[k]).filter(function (m) { return all[m]; }).sort(); else if (h9) far1.forEach(function (v) { pick(h9, PORTAL.filters.away(v)); }); }); if (!(st.said || []).length) delete st.held; }
      PORTAL.names.mined(spec.dimsAll, spec.dims); spec.srcs = srcs;
    }
    // the records a drawing shows, as the block's lines (plan step PF12): each record's line is the one of every line (`B.every`, made
    // once per list of records), and the same records in the same order give the same list as a drawing before (the last four kept,
    // compared record by record), so a filter taken off again finds its sums in the engine's book
    function lines() { B.all(); if (B.at0 !== B.every) { B.at0 = B.every; B.at = typeof Map === "function" ? new Map() : null; B.past = []; if (B.at) B.every.forEach(function (r, i) { B.at.set(B.o.items[i], r); }); } return B.every; }
    // (`sig`, step SP3: the page's filters as one text. The list is then made once per list of every line and filters by the ledger's
    // `once`, as a built-in page's is, so it takes the lines' name and its sums are kept between visits too)
    function show(records, sig) {
      lines(); var past = B.past || (B.past = []), i, j, p;
      if (typeof sig === "string") { B.now = PORTAL.ledger.once(B.every, "page|" + sig, function () { return records.map(function (rec) { var r = B.at ? B.at.get(rec) : null; return r || B.row(rec); }); }); return; }
      for (i = 0; i < past.length; i++) { p = past[i][0]; if (p.length !== records.length) continue; for (j = 0; j < p.length && p[j] === records[j]; j++); if (j === p.length) { B.now = past[i][1]; if (i) { past.unshift(past.splice(i, 1)[0]); } return; } }
      B.now = records.map(function (rec) { var r = B.at ? B.at.get(rec) : null; return r || B.row(rec); });
      past.unshift([records.slice(), B.now]); if (past.length > 4) past.pop();
    }
    return { board: B.board, show: show };
  };
  // The one filter row and the one list of a filter, for every page with filters (the owner: "I don't want to rebuild this
  // every page by page"). A page says what its filters are and how to count what each still offers; how a filter looks
  // and behaves is here and nowhere else.
  //   PORTAL.kpiHost.pop(o)     the list of a filter: the one list of values to tick, PORTAL.ticks (templates/ticks.js, step EN5)
  //   PORTAL.kpiHost.filters({ dims: [{ key, label, many }], pre, F, open, q, name(dim, key), list(dim) -> [[key, figure]],
  //                            text(dim), lit(dim), pop(dim): for a filter kept another way (the months of lib/explore.js),
  //                            search(dim, list), press(dim), type(text), toggle(dim, key), clear(dim), done() })
  PORTAL.kpiHost.pop = function (o) { return PORTAL.ticks.box(o); };
  // The line that says what is filtered: a chip per value, which removes it; what a page filters besides its dimensions (a
  // month, a year) comes `before` or after (`more`) as [text, label, remove()]; with nothing filtered, the page's own sentence.
  //   PORTAL.kpiHost.chips({ F, label(dim), name(dim, key), toggle(dim, key), before, more, none, clear() })
  // `W`, `says(dim, rule)` (step FL1): a filter that is a rule is one chip, in words; pressed it is let go whole (`drop(dim)`)
  PORTAL.kpiHost.chips = function (o) {
    var line = h("div", { cls: "chips" }), any = false;
    function extra(x) { if (!x) return; any = true; var b = h("button", { cls: "chipx", type: "button", text: x[0] + "  ✕", "aria-label": x[1] }); b.addEventListener("click", x[2]); line.appendChild(b); }
    (o.before || []).forEach(extra);
    Object.keys(o.W || {}).forEach(function (k) { extra([o.label(k) + ": " + o.says(k, o.W[k]), "Remove the filter " + o.label(k), function () { o.drop(k); }]); });
    Object.keys(o.F).forEach(function (k) { if (!(o.W && o.W[k])) Object.keys(o.F[k]).forEach(function (ix) {
      any = true; var b = h("button", { cls: "chipx", type: "button", text: o.label(k) + ": " + o.name(k, ix) + "  ✕", "aria-label": "Remove filter " + o.label(k) + " " + o.name(k, ix) });
      b.addEventListener("click", function () { o.toggle(k, ix); }); line.appendChild(b);
    }); });
    (o.more || []).forEach(extra);
    if (!any) { line.classList.add("chips-none"); line.appendChild(h("span", { text: o.none })); return line; }      // on a phone it stands only when something is filtered (observation 358)
    var c = h("button", { cls: "chipx clear", type: "button", text: "Clear all" }); c.addEventListener("click", o.clear); line.appendChild(c);
    if (o.count) line.appendChild(h("span", { cls: "chipn", text: o.count }));      // how many lines are left: a filter counts lines, never groups (F179)
    return line;
  };
  // ---- The filters stay in sight (step FL3, the point B36; decision 10163). Once the page's own line of chips has gone under the bar, one thin
  // line stands there: a pill for each filter that is on, the row's own (`filters`, `pin`), so a press opens the engine's one list and × takes it
  // off; Clear all and the count beside them. It stands on the page at no height (sticky), its own place that of the page's chips (`look` lifts it over them): scrolled back by a jump it lies
  // there, under them (`.xp-line:has(+ .xp-pin)`), never over a tile, until the browser says that they are in sight, and takes no press. So nothing moves as it comes and goes, and what the
  // browser brings into view stands under it (`pinRoom`). `bar`: its pills; `after`: the page's own line; `held`: its list is open, so it stays
  //   PORTAL.kpiHost.pinned({ bar, after, count, clear(), held }) -> { el, look(): asked once the page stands }
  var PIN = null, PINL = null;
  function pinRoom(px) { document.documentElement.style.scrollPaddingTop = px ? "calc(var(--bar-h, 56px) + " + Math.round(px) + "px)" : ""; }
  window.addEventListener("hashchange", function () { pinRoom(0); });
  PORTAL.kpiHost.pinned = function (o) {
    var x = PINL ? PINL._x || 0 : 0; if (PIN) { PIN.disconnect(); PIN = null; } PINL = null; pinRoom(0); if (!o || !o.bar) return null;
    var cl = h("button", { cls: "chipx clear", type: "button", text: "Clear all" }); cl.addEventListener("click", o.clear);
    var line = h("div", { cls: "xp-pinl", role: "group", "aria-label": "Filters" }, [o.bar, cl, o.count ? h("span", { cls: "chipn", text: o.count }) : null]), el = h("div", { cls: "xp-pin" }, [line]);
    PINL = line; line._x = x; line.addEventListener("scroll", function () { if (line.isConnected) line._x = line.scrollLeft; });      // a phone's line swiped sideways stays where it was as the page is drawn again
    // where it stands: under the bar, or at the top of what scrolls the page (the editing screen's room)
    function room() { for (var n = el.parentNode; n; n = n.parentNode || n.host) if (n.nodeType === 1 && n !== document.body && n !== document.documentElement && /auto|scroll/.test(getComputedStyle(n).overflowY)) return n; return null; }
    function edge(r) { return r ? r.getBoundingClientRect().top : parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar-h")) || 56; }
    function on(v) { v = !!(v || o.held); el.classList.toggle("on", v); if (v && line._x) line.scrollLeft = line._x; pinRoom(v ? line.offsetHeight : 0); }
    return { el: el, look: function look(late) {
      if (!o.after.isConnected) { if (late !== true) requestAnimationFrame(function () { if (PINL === line) look(true); }); return; }      // a page drawn for the first time is put in its place once it is drawn
      var r = room(), y = edge(r), up = o.after.offsetHeight + (parseFloat(getComputedStyle(o.after).marginBottom) || 0) + (parseFloat(getComputedStyle(line).paddingTop) || 0); el.style.margin = -up + "px 0 " + up + "px"; el.style.top = r ? "0" : ""; on(o.after.getBoundingClientRect().bottom <= y + 1);
      if (!window.IntersectionObserver) return;
      PIN = new IntersectionObserver(function (l) { var x = l[l.length - 1]; if (el.isConnected) on(!x.isIntersecting && x.boundingClientRect.bottom <= y + 1); }, { rootMargin: "-" + Math.round(y) + "px 0px 0px 0px" }); PIN.observe(o.after);
    } };
  };
  // The head of a dashboard: what stands over the filters (its title) and the filters, at full width (the animated emblem that stood at
  // its right on the built-in pages, hidden since the owner's "remove the logo from the individual KPIs page", left with them: step CL8).
  // Plan step DT1 (the owner's observation 233): a dashboard's head is one row, the title first with its tabs beside it and the page's
  // actions (`acts`) at its right end; no way back over it
  // (the bar's Back and the trail do that).
  // whether a page's filter bar stands on a surface ("slides" | "dashboards"): the core engine's row `filt` (Settings > Admin Control), one
  // question for a slide's bar, a dashboard's and the built-in pages' (step AF-A, audit AU2 F5: the built-in pages drew theirs unasked)
  PORTAL.kpiHost.filtOn = function (where) { var C0 = PORTAL.core; return !C0 || !C0.tab || !C0.row("filt") || C0.allowed("filt", where === "slides" ? "slides" : "dashboards"); };
  // Observation 440: the title's row holds the title and the tools alone; the tabs stand on their own row under it (`tabsUp`, widgets/kpi.js).
  // Step FX21 (observation 488): first in the row stands the place of the bar's own tools (`PORTAL.shell.barDown`, as on the home and on a
  // slide: Edit, Present, Download, the eye list, Saved views, About this data, Actions); a row that is full goes on a second line
  // (observation 479), so no tool is ever hidden behind another. `acts` may be kept from drawing to drawing, so its place is made once
  PORTAL.kpiHost.head = function (over, filters, acts) {
    var row = acts ? h("div", { cls: "xp-titlerow" }, [over, acts]) : null, dn = acts ? acts.querySelector(":scope > .xp-dn") : null;
    if (acts && !dn) { dn = h("span", { cls: "xp-dn" }); acts.insertBefore(dn, acts.firstChild); }
    if (dn && PORTAL.shell && PORTAL.shell.barDown) PORTAL.shell.barDown(dn);
    return h("div", { cls: "xp-head hd" }, [h("div", { cls: "xp-headmain hd-m" }, [row || over, filters])]);
  };
  // A filter is a pill with its name inside it, as wide as its words (the owner chose it from the mock). The reader decides which
  // filters a page shows: a cross on each (under the pointer; after a long press on a touch screen) takes it away and releases its
  // values, a plus at the end adds any other grouping of the page's data (`all`). Which filters show belongs to the page's view
  // (`key`: the engine keeps it with the saved view; the standard view shows the standard set). Not in a downloaded file.
  PORTAL.kpiHost.shownOf = function (key, dims, all) {
    var L = PORTAL.kpiLive, by = {}, de = document.documentElement;
    if (!key || !L) return dims;
    L.shown = L.shown || {};
    if (L.shown[key] === undefined) {
      // before the engine has opened the page's view: what the view the page opens with says (the starred one, or one chosen from a slide's link)
      L.shown[key] = null;
      if (!de.hasAttribute("data-file") && PORTAL.saved && PORTAL.saved.can) {
        try {
          var k = JSON.parse(localStorage.getItem("portal.widgets") || "{}")[key], go = PORTAL.shell.bookmarks && PORTAL.shell.bookmarks.engine ? PORTAL.shell.bookmarks.engine(key) : null, id = go && go.vid ? go.vid : k && k.v >= 3 ? k.star : "";
          var v = k && Array.isArray(k.views) ? k.views.filter(function (x) { return x && id && x.id === id; })[0] : null;
          if (v && Array.isArray(v.shown)) L.shown[key] = v.shown.filter(function (x) { return typeof x === "string"; });
        } catch (e) {}
      }
    }
    var list = L.shown[key];
    if (!list) return dims;
    (all || dims).forEach(function (d) { by[d.key] = d; });
    return list.map(function (k) { return by[k]; }).filter(Boolean);
  };
  // ---- the Filters on a phone (observation 356, step PHN2; the owner's screenshots: a filter's list opened past the left edge with the
  // keyboard over it; chosen "One Filters sheet": "one 'Filters' button saying how many are on; a full-width sheet from below, each filter
  // a row whose list opens inside it; the keyboard only when Search is tapped"): at 640 and narrower the row of filters is one Filters
  // button with its count, which opens the one sheet (PORTAL.phoneSheet): a row a filter (its name, what is chosen, an arrow; its × where a
  // filter may be taken off), "Add a filter" where one may be added, and a filter's own list inside the sheet with a ‹ back to the
  // rows. Every choice is the page's own (`press`, `toggle`, `clear`, `done`, `set`), so the page draws itself again as before, and the
  // sheet stands again where it was (`FSH`, the list's place kept). A wider window's row is unchanged.
  var FSH = {}, PHONE = window.matchMedia ? window.matchMedia("(max-width:640px)") : null, COARSE = window.matchMedia ? window.matchMedia("(pointer:coarse)") : null;
  PORTAL.kpiHost.phone = function () { var q = PORTAL.phoneNav || PHONE; return !!(q && q.matches); };      // a phone, or a touch screen to 1366 (a tablet: observation 367)
  // the cursor goes into a filter's search after a redraw only where no keyboard of the screen covers the list (step PHN2: on a touch
  // screen the keyboard comes up when Search is tapped, never by itself)
  PORTAL.kpiHost.seek = function (q, n) { if (!q || (COARSE && COARSE.matches)) return; q.focus(); try { q.setSelectionRange(n, n); } catch (e) {} };
  window.addEventListener("hashchange", function () { Object.keys(FSH).forEach(function (k) { FSH[k].quiet(); delete FSH[k]; }); });
  // ---- a figure tapped on a touch screen (observation 356, step PHN3b; observation 450): the one rule of the cards over a mark
  // (`card`, below). A mouse and the keys keep the hover as before. A finger's tap on a mark that filters
  // filters at once, as a click does on a computer (the owner, 21 December 2026: "On iPad, when I click on the graph or on a tile, it
  // should behave like a computer ... No need to ask. Show only this"): no card first; the mark's figure stays written on the chart and
  // the page drawn again under the filter says it. A tap on a mark that does not filter opens its card (the page's own `.tip`, its
  // figures) inside the tile and below the bar (step PHN3b, chosen "Card in the tile"); a tap anywhere else, another key, a scroll or a
  // new address shuts it (the one rule `PORTAL.away`, observation 451); a second tap on the same mark shuts it too.
  //   PORTAL.kpiHost.tapCard(el, { tip, show(), hide(), lines })   el: the mark; lines: the card's lines as handed to `tipOn`
  var TAP = { el: null, off: null };
  function tapShut() { if (!TAP.el) return; var o = TAP.o; TAP.el = null; TAP.o = null; if (TAP.off) TAP.off(); TAP.off = null; if (PORTAL.away) PORTAL.away.done(o.tip); o.tip.classList.remove("tip-tap"); o.hide(); }
  PORTAL.kpiHost.tapOn = function () { return TAP.el; };      // the mark whose card a finger opened, else null
  PORTAL.kpiHost.tapCard = function (el, o) {
    var touched = false, act = (o.lines || []).some(function (l) { return /^Click to show only this/.test(l); });
    el.addEventListener("pointerdown", function (e) { touched = e.pointerType === "touch"; }, true);
    el.addEventListener("click", function (e) {
      if (!touched) return; touched = false;
      if (act && !el.disabled) { tapShut(); o.hide(); return; }      // a mark that filters: its own click filters at once (observation 450)
      e.stopImmediatePropagation(); e.preventDefault();
      if (TAP.el === el) { tapShut(); return; }
      tapShut(); o.show(); TAP.el = el; TAP.o = o;
      var tip = o.tip; tip.classList.add("tip-tap");
      // inside the tile, above the mark, never over the bar: where there is no room above it, at the top of the tile (below the bar),
      // never past the tile's foot
      var r = el.getBoundingClientRect(), tile = el.closest("[data-wg], .panel, .wg") || el.parentNode, tr = tile.getBoundingClientRect(), w = tip.offsetWidth, ht = tip.offsetHeight;
      var bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar-h")) || 60, safe = Math.max(8, bar + 8), floor = Math.max(safe, tr.top + 8);
      var top = Math.max(floor, r.top - ht - 8); if (top + ht > tr.bottom - 8) top = Math.max(floor, tr.bottom - ht - 8);
      tip.style.left = Math.max(Math.max(8, tr.left + 8), Math.min(Math.min(window.innerWidth, tr.right) - w - 8, r.left + r.width / 2 - w / 2)) + "px"; tip.style.top = top + "px";
      function gone() { tapShut(); }
      if (PORTAL.away) PORTAL.away.open(tip, { by: el, shut: tapShut });      // a tap elsewhere or on another key shuts it (observation 451)
      window.addEventListener("scroll", gone, true);
      TAP.off = function () { window.removeEventListener("scroll", gone, true); };
    }, true);
  };
  // ---- the card over a chart's mark (step EN11, row 21 of the engines' audit; the owner: "Just open it"): one function for every page
  // that shows one: a KPI page, a built-in page and the home. A mouse resting on a mark and the keys show its name and its figures; a
  // finger opens it in the tile (`tapCard`), and on the home not at all: a tap there opens the document at once (`finger: false`)
  //   PORTAL.kpiHost.card(root, { finger }) -> { el: the card, on(mark, title, lines), hide() }
  PORTAL.kpiHost.card = function (root, o) {
    var tip = h("div", { cls: "tip", hidden: "" }), finger = !(o && o.finger === false); root.appendChild(tip);
    function hide() { tip.hidden = true; }
    return { el: tip, hide: hide, on: function (el, title, lines) {
      // the title and a line are words, or a list of their parts, in turn: a name, a figure and the app's own words each a part by itself, so a name is never read as
      // a piece of a sentence ("Open", " ", "395 worth"). On the card each part is a text of its own; for a screen reader `tSays` (shell/speak.js) says them
      function says(l) { el._says = [title].concat(l); el.setAttribute("aria-label", plain(title) + ": " + l.map(plain).join(", ")); }
      function plain(x) { return Array.isArray(x) ? x.join("") : String(x); }
      function node(tag, x) { return h(tag, {}, [].concat(x).filter(function (p) { return p !== ""; }).map(function (p) { return document.createTextNode(p); })); }
      if (!el.hasAttribute("tabindex") && el.tagName !== "BUTTON") el.setAttribute("tabindex", "0");
      lines = lines.filter(Boolean); says(lines);
      // in Edit a press on a mark opens its card and filters nothing (step CP1a, C4): there the card says so, and never what the press no longer does
      function told() { var ed = el.closest && el.closest(".wg-edit") && PORTAL.core && PORTAL.core.allowed("chbox", "dashboards"); return ed ? lines.map(function (l) { return l === "Click to show only this" ? "Click to change it" : l; }) : lines; }
      function show() {
        if (!tip.isConnected) root.appendChild(tip);
        if (PORTAL.plot) PORTAL.plot.goes(tip, el, hide);      // (the home shows it before the engine is there)
        tip.textContent = ""; tip.appendChild(node("b", title)); var L = told(); L.forEach(function (l) { tip.appendChild(node("div", l)); }); says(L); tip.hidden = false;
        var r = el.getBoundingClientRect(), w = tip.offsetWidth;
        tip.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px"; tip.style.top = Math.max(8, r.top - tip.offsetHeight - 8) + "px";
      }
      el.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") show(); }); el.addEventListener("pointerleave", function (e) { if (e.pointerType !== "touch" && TAP.el !== el) hide(); });
      var by = ""; el.addEventListener("pointerdown", function (e) { by = e.pointerType; });      // the keys show it, a finger's own focus never does
      el.addEventListener("focus", function () { if (!TAP.el && by !== "touch") show(); }); el.addEventListener("blur", function () { by = ""; if (TAP.el !== el) hide(); });
      if (finger) PORTAL.kpiHost.tapCard(el, { tip: tip, show: show, hide: hide, lines: lines });      // a finger: the card in the tile (step PHN3b)
    } };
  };
  // a filter's own list: the values to tick and, where the place says how (`ways(d, list)`, step FL1), what stands over and under them
  function listBox(o, d) {
    var list = d.figure ? null : o.list(d), W = o.ways ? o.ways(d, list) : null;
    return PORTAL.kpiHost.pop({ many: d.many, qid: o.pre + "q", q: o.q, type: o.type, list: list, search: !!list && (o.search ? o.search(d, list) : list.length > 8), above: W && W.above, below: (W && W.below || []).concat(o.note ? o.note(d) : []),
      text: function (k) { return o.name(d.key, k); }, on: o.on ? function (k) { return o.on(d.key, k); } : function (k) { return !!(o.F[d.key] && o.F[d.key][k]); }, toggle: function (k) { o.toggle(d.key, k); }, clear: function () { o.clear(d); }, done: o.done });
  }
  // what stands outside its page (the phone's sheet), or belongs to several sources (a slide's row, a dashboard with no file), knows their words too: a column's own name is never the app's word of the same letters (step FL1b, F241)
  function ownAll(n) { return PORTAL.kpiHost.own(n, function () { return PORTAL.kpiHost.words(); }); }
  function phoneFilters(o, shown, all, can, set) {
    var id = (o.key || "page") + "|" + (o.pre || ""), was = FSH[id];
    var isOn = function (d) { var lit = o.lit ? o.lit(d) : null; return lit != null ? !!lit : !!(o.F[d.key] && Object.keys(o.F[d.key]).length); };
    var textOf = function (d) { var set0 = o.F[d.key] ? Object.keys(o.F[d.key]) : [], own = o.text ? o.text(d) : null; return own != null ? own : !set0.length ? "All" : set0.length === 1 ? o.name(d.key, set0[0]) : set0.length + " " + d.many; };
    var n = shown.filter(isOn).length, openD = o.open ? shown.concat(all).filter(function (d) { return d.key === o.open; })[0] : null;      // (also one with no pill in the row, opened from the line that stays in sight: step FL3)
    var btn = h("button", { type: "button", cls: "ddb fsum" + (n ? " on" : ""), id: o.pre + "dd-sum", "aria-haspopup": "dialog", "aria-expanded": "false", title: "Filters" }, [icon(["M4 5h16l-6 7v6l-4 2v-8z"]), h("span", { text: "Filters" }), n ? h("i", { cls: "fsum-n", text: String(n) }) : null]);
    var bar = h("div", { cls: "filters fl-phone" }, [btn]);
    // a page's own Filters stand on the phone's top row (observation 358): handed to the bar once drawn (`PORTAL.shell.barFilt` takes a
    // button of the page's head alone); a slide's (`o.set`), a tile's own and a downloaded file's keep their place
    if ((!o.set || o.inbar) && PORTAL.shell && PORTAL.shell.barFilt && !document.documentElement.hasAttribute("data-file")) {
      bar.classList.add("fl-inbar"); requestAnimationFrame(function () { if (btn.isConnected && !PORTAL.shell.barFilt(btn)) bar.classList.remove("fl-inbar"); });
    }
    var top = was ? was.el.querySelector(".bm-body").scrollTop : 0, same = was && was.at === (o.open || "");
    if (was) { was.quiet(); delete FSH[id]; }
    function rowsOf() {
      var may = can && !PORTAL.presenting(), box = PORTAL.menu.box({ cls: "fs-list", role: "" }), rest = all.filter(function (d) { return shown.indexOf(d) < 0 && !d.hidden; });
      shown.forEach(function (d) {
        var on = isOn(d), r = h("button", { type: "button", cls: "mn-r fs-row" + (on ? " on" : ""), "data-key": d.key }, [h("span", { cls: "fs-l", text: d.label }), h("small", { cls: "fs-v", text: textOf(d) }), icon(["M9 6l6 6-6 6"])]);
        r.addEventListener("click", function (e) { e.stopPropagation(); o.press(d); });
        if (!may) { box.appendChild(r); return; }
        var x = h("button", { type: "button", cls: "ib fs-x", title: "Remove this filter", "aria-label": "Remove the filter " + d.label }, [icon(["M7 7l10 10", "M17 7L7 17"])]);
        x.addEventListener("click", function (e) { e.stopPropagation(); if (o.set) { /* its keeper releases them */ } else if (o.drop) o.drop(d.key); else if (o.F[d.key]) delete o.F[d.key]; else if (on) o.clear(d); set(shown.filter(function (y) { return y !== d; })); });
        box.appendChild(h("div", { cls: "fs-line" }, [r, x]));
      });
      if (may && rest.length) {
        var add = h("button", { type: "button", cls: "mn-r fs-add", id: o.pre + "dd-add", "aria-expanded": "false" }, [icon(["M12 5v14", "M5 12h14"]), h("span", { text: "Add a filter" })]), more = h("div", { cls: "fs-more", hidden: "" });
        rest.forEach(function (d, i) { if (d.figure && (!i || !rest[i - 1].figure)) more.appendChild(h("div", { cls: "mn-h", text: "Figures" })); var b = h("button", { type: "button", cls: "mn-r", "data-key": d.key }, [h("span", { text: d.label })]); b.addEventListener("click", function (e) { e.stopPropagation(); if (o.opens) o.opens(d, true); /* its row, to be tapped: the notice at the foot would cover its list */ set(shown.concat([d])); }); more.appendChild(b); });
        add.addEventListener("click", function (e) { e.stopPropagation(); more.hidden = !more.hidden; add.setAttribute("aria-expanded", more.hidden ? "false" : "true"); });
        box.appendChild(add); box.appendChild(more);
      }
      return box;
    }
    function listOf(d) {
      return o.pop ? o.pop(d) : listBox(o, d);
    }
    function show(keep) {
      var sh = PORTAL.phoneSheet({ id: o.pre + "dd-sheet", name: openD ? openD.label : "Filters", label: openD ? openD.label : "Filters", body: openD ? listOf(openD) : rowsOf(),
        back: openD ? function () { o.press(openD); } : null,
        shut: function () { delete FSH[id]; btn.setAttribute("aria-expanded", "false"); if (openD) o.press(openD); } });
      sh.el.classList.add("fs-sheet"); ownAll(sh.el); FSH[id] = { el: sh.el, quiet: sh.quiet, at: o.open || "" }; btn.setAttribute("aria-expanded", "true");
      if (keep) sh.el.querySelector(".bm-body").scrollTop = top;
      var first = sh.el.querySelector(".bm-body button"); if (first && !keep && !(COARSE && COARSE.matches)) { try { first.focus({ preventScroll: true }); } catch (e) {} }      // a finger sees no row lit as if chosen
    }
    btn.addEventListener("click", function (e) { e.stopPropagation(); show(false); });
    if (was || openD) show(!!same);      // the page drew itself again while its sheet stood: it stands again, at the same place
    return bar;
  }
  // a filter's open list is shut by a press elsewhere, in the page or on the bar, or on another key (the one rule `PORTAL.away`, observation
  // 451): it goes at once; the page is told (`done`, which draws it again) once that press has ended, unless the press already drew the
  // page again (another filter's list opened, a click in the page)
  function awayList(list, btn, o, d) {
    if (!PORTAL.away || !list) return;
    function told() { if (btn.isConnected) { if (o.done) o.done(); else o.press(d); } }
    PORTAL.away.open(list, { by: btn, esc: function () {      // Escape: no press to wait for; the page drawn again, its button takes the focus again
      var r = btn.getRootNode(), id = btn.id; list.remove(); btn.setAttribute("aria-expanded", "false"); told(); var b = r.getElementById && r.getElementById(id); if (b) b.focus({ preventScroll: true });
    }, shut: function () {
      list.remove(); btn.setAttribute("aria-expanded", "false");
      var fin = function () { document.removeEventListener("click", fin); window.removeEventListener("pointerup", soon, true); clearTimeout(t); told(); };
      var soon = function () { clearTimeout(t); t = setTimeout(fin, 400); }, t = setTimeout(fin, 1500);
      document.addEventListener("click", fin); window.addEventListener("pointerup", soon, true);
    } });
  }
  PORTAL.kpiHost.filters = function (o) {
    // `o.set(list)` (step OL-3c): whoever asks keeps which filters show itself (a slide keeps them with the slide; `o.canSet`: here they
    // may be added and removed); without it they belong to the page's view, as before
    var bar = h("div", { cls: o.pin ? "xp-pinf" : "filters" }), de = document.documentElement, all = o.all || o.dims, shown = o.set ? o.dims : PORTAL.kpiHost.shownOf(o.key, o.dims, all);
    var can = o.set ? !!o.canSet : !!o.key && !!(PORTAL.saved && PORTAL.saved.can) && !de.hasAttribute("data-file");      // presented, the style puts + and × away (step FX22), the phone's sheet asks as it opens
    function set(list) {
      if (o.set) { o.set(list); return; }
      var std = o.dims.map(function (d) { return d.key; }).join("|"), now = list.map(function (d) { return d.key; }), L = PORTAL.kpiLive, eng = L && L.eng && L.eng[o.key];
      var val = now.join("|") === std ? null : now;
      if (eng && eng.shown) eng.shown(val); else { if (L) { L.shown = L.shown || {}; if (val) L.shown[o.key] = val; else delete L.shown[o.key]; } o.done(); }
    }
    if (!o.pin && PORTAL.kpiHost.phone() && PORTAL.phoneSheet) return phoneFilters(o, shown, all, can, set);      // a phone: one Filters button and its sheet (step PHN2); the line that stays in sight keeps its pills (`pin`, step FL3)
    shown.forEach(function (d) {
      var set0 = o.F[d.key] ? Object.keys(o.F[d.key]) : [], own = o.text ? o.text(d) : null, lit = o.lit ? o.lit(d) : null;      // a filter kept another way (the months) says its own text
      var text = own != null ? own : !set0.length ? "All" : set0.length === 1 ? o.name(d.key, set0[0]) : set0.length + " " + d.many, on = lit != null ? lit : set0.length;
      var btn = h("button", { type: "button", cls: "ddb" + (on ? " on" : ""), id: o.pre + "dd-" + d.key, "aria-haspopup": "listbox", "aria-expanded": o.open === d.key ? "true" : "false" }, [h("em", { cls: "ddl", text: d.label }), h("span", { text: text })]);
      var dd = h("div", { cls: "dd" }, [btn]), held = 0, long = false;
      btn.addEventListener("click", function (e) { e.stopPropagation(); if (long) { long = false; return; } o.press(d); });
      if (can) {
        var x = h("button", { type: "button", cls: "ddx", title: "Remove this filter", "aria-label": "Remove the filter " + d.label }, [icon(["M7 7l10 10", "M17 7L7 17"])]);
        x.addEventListener("click", function (e) {
          e.stopPropagation();
          if (o.set) { /* its keeper releases them */ } else if (o.drop) o.drop(d.key); else if (o.F[d.key]) delete o.F[d.key]; else if (on) o.clear(d);      // removing a filter releases its values
          set(shown.filter(function (y) { return y !== d; }));
        });
        dd.appendChild(x); dd.classList.add("has-x");
        btn.addEventListener("pointerdown", function (e) { if (e.pointerType !== "touch") return; clearTimeout(held); held = setTimeout(function () { long = true; Array.prototype.forEach.call(bar.querySelectorAll(".dd.x-on"), function (n) { n.classList.remove("x-on"); }); dd.classList.add("x-on"); }, 550); });
        ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) { btn.addEventListener(ev, function () { clearTimeout(held); }); });
      }
      if (o.open === d.key && o.pop) awayList(dd.appendChild(o.pop(d)), btn, o, d);
      else if (o.open === d.key) {
        awayList(dd.appendChild(listBox(o, d)), btn, o, d);
      }
      bar.appendChild(dd);
    });
    var rest = all.filter(function (d) { return shown.indexOf(d) < 0 && !d.hidden; });
    if (can && rest.length) {
      var plus = h("button", { type: "button", cls: "ddplus", id: o.pre + "dd-add", title: "Add a filter", "aria-label": "Add a filter", "aria-haspopup": "menu", "aria-expanded": "false" }, [icon(["M12 5v14", "M5 12h14"])]);
      var holder = h("div", { cls: "dd dd-add" }, [plus]);
      plus.addEventListener("click", function (e) {
        e.stopPropagation(); PORTAL.menu.open({ by: plus, host: holder, cls: "ddadd", line: "opt", label: "Add a filter", rows: rest.reduce(function (l, d, i) {
          if (d.figure && (!i || !rest[i - 1].figure)) l.push({ head: "Figures" }); l.push({ at: { "data-key": d.key }, t: d.label, fn: function () { if (o.opens) o.opens(d); set(shown.concat([d])); } }); return l; }, []) });
      });
      bar.appendChild(holder);
    }
    Promise.resolve().then(function () { var p = bar.querySelector(".pop"); if (p) fit(p); });
    return bar;
  };
  // ---- a slide's page filters (step OL-3c; the owner's observations 274, 275 and 288: "Build them, as switches", "Filter live while
  // presenting"): the page's own bar and line (`filters` and `chips` above), asked for a slide. Nothing is built again: a filter is a
  // grouping of a page whose charts stand on the slide; what is chosen lives in that page's view on the slide (the lens every chart,
  // block and figure of that page there is drawn under: lib/widgets `lens`, `filt`), so every one of them answers, and a click on a
  // mark and the bar are one thing, as on a dashboard. A chart with filters of its own is narrowed further, as a click on a mark narrows
  // it since S14 (decision 2900; on a dashboard such a tile counts under its own filters alone). A filter
  // also narrows the charts of another page on the slide that has a grouping of the same name (decision 2901). Kept with the slide as
  // values (`pf`, cleaned by PORTAL.canvas.pageFilt): which filters it offers and what is chosen to start with; what a reader or a
  // presenter chooses is the visit's (the views are let go with the slide, decision 2902). Allowed by the core engine's row `filt`.
  //   PORTAL.kpiHost.slideFilt({ pf(): the slide's kept filters, lenses(): the views in hand ({ page: lens }), objs(): its things,
  //     edit: on its editing screen (filters added and removed, what is chosen kept: keep(pf)), draw(): draw again, pre: ids' start })
  //   -> { on(): allowed here, start(): the kept choice put into the views (once a set of views, again when what is kept changed; `asIs()`: not now),
  //        bar(): the filter row or null, line(): what is filtered, each taken off by a click, or null, says(): the same in words,
  //        any(): the slide offers a filter of a page that is here, kept(): the views' choice kept (the editing screen, after a click on a mark) }
  var SF_DONE = typeof WeakMap === "function" ? new WeakMap() : null;
  PORTAL.kpiHost.period = function (all, on) { return PORTAL.filters.period(all, on, monYear); };      // the months chosen among the data's, in words
  // a filter's list grown by the names another source of the dashboard has and this list does not show (step FL1b): `l` [[member, lines]] of the first
  // source under the filters set now, `raw(member)` a member's name as kept, `find(name, sheet)` the member of the first source of that name (`sheet`: how the other's column is named, PORTAL.names.meet), or null where it has
  // no such name at all, `fls` what the others say of their filters (the engine's `filt`), `label` the column; each name with its lines there. A name the
  // first source has, and only has no line of just now, is its own member: never taken for one only the other has (the reviewer's finding 8)
  // a filter's list of a column with an order of one's own stands in it, the largest first no more (step FL2, D36)
  PORTAL.kpiHost.byOwn = function (list, d, raw) { if (!d.mine) return list; var c = PORTAL.names.sorter(list.map(function (x) { return String(raw(x[0])); }), d.mine), at = new Map(); list.forEach(function (x) { at.set(x, String(raw(x[0]))); }); return list.sort(function (a, b) { return c(at.get(a), at.get(b)); }); };
  PORTAL.kpiHost.alsoIn = function (l, raw, find, fls, label, month) {
    var seen = {}, more = []; l = l.map(function (x) { return x.slice(); }); l.forEach(function (x) { seen["$" + (PORTAL.filters.away(x[0]) || raw(x[0]))] = x; });
    fls.forEach(function (fl) { var d = fl.dims.filter(function (y) { return String(y.label).toLowerCase() === String(label).toLowerCase(); })[0]; if (d) fl.list(d.key).forEach(function (x) {
      var nm = fl.raw(d.key, x[0]), k; if (nm === "") return; var has = seen["$" + nm]; if (has) { if (!has[1]) has[1] = x[1]; return; }
      k = find(nm, d.sheet || 0); if (k != null && seen["$" + raw(k)]) { if (!seen["$" + raw(k)][1]) seen["$" + raw(k)][1] = x[1]; return; } more.push(seen["$" + nm] = [k == null ? (month ? nm : PORTAL.filters.AWAY + nm) : k, x[1]]); }); });
    l = l.concat(more); return month ? l.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; }) : l;
  };
  PORTAL.kpiHost.slideFilt = function (o) {
    var ST = { open: null, q: "" }, pre = o.pre || "sf-";
    function on() { return PORTAL.kpiHost.filtOn("slides"); }
    function eng(k) { var e = null; try { e = PORTAL.farWake ? PORTAL.farWake(k) : null; } catch (x) { e = null; } return e && e.filt && e.lens ? e : null; }
    function cutKey(k) { var i = String(k).lastIndexOf("|"); return [String(k).slice(0, i), String(k).slice(i + 1)]; }
    function pfNow() { var p = o.pf(); return p && Array.isArray(p.d) && p.d.length ? p : null; }
    // every page whose figures stand on the slide, with its view and what its engine says of its filters
    function pages() {
      var out = [], has = {}, Ls = o.lenses() || {};
      (o.objs() || []).forEach(function (q) { [q && q.from, q && q.kf && q.kf.from].forEach(function (k) {
        if (typeof k !== "string" || !k || has[k]) return; has[k] = 1; var e = eng(k); if (!e) return;
        var L = Ls[k] || (Ls[k] = e.lens()); if (!L.F) return; out.push({ pg: k, L: L, fl: e.filt(L) });
      }); });
      return out;
    }
    function dimOf(P, pg, dim) { var p = P.filter(function (x) { return x.pg === pg; })[0], d = p ? p.fl.dims.filter(function (y) { return y.key === dim; })[0] : null; return d ? { key: pg + "|" + dim, pg: pg, dim: dim, label: d.label, many: d.many, sheet: d.sheet || 0, L: p.L, fl: p.fl } : null; }
    function offered(P) { var p = pfNow(); return p ? p.d.map(function (x) { return dimOf(P, x[0], x[1]); }).filter(Boolean) : []; }
    // every grouping the slide's pages can be filtered by; one of the same name on two pages is one filter (the first page's)
    function every(P, offs) {
      var seen = {}, out = []; offs.forEach(function (d) { seen[d.label.toLowerCase()] = 1; out.push(d); });
      P.forEach(function (p) { p.fl.dims.forEach(function (y) { var n = String(y.label).toLowerCase(); if (seen[n]) return; seen[n] = 1; out.push(dimOf(P, p.pg, y.key)); }); });
      return out;
    }
    function mates(P, d) { var out = []; P.forEach(function (p) { if (p.pg === d.pg) return; var y = p.fl.dims.filter(function (z) { return String(z.label).toLowerCase() === d.label.toLowerCase(); })[0]; if (y) out.push({ pg: p.pg, L: p.L, dim: y.key }); }); return out; }
    function sync(P, d) { var names = d.L.names(d.dim); mates(P, d).forEach(function (m) { m.L.set(m.dim, names, true, d.sheet); }); }
    // what a filter's list offers: the first source's names, then those only another source here has, on a slide as on a dashboard (step FL1b)
    function offers(P, d) { var l = d.fl.list(d.dim); return P.length > 1 ? PORTAL.kpiHost.alsoIn(l, function (k) { return d.fl.raw(d.dim, k); }, function (nm, sheet) { return d.fl.find(d.dim, nm, sheet); }, P.filter(function (p) { return p.pg !== d.pg; }).map(function (p) { return p.fl; }), d.label, d.dim === "month") : l; }
    // of the names kept, those a source here has: one that is gone from them all is let go, one that a source still being read may have is kept (step FL1b)
    function known(P, d, names) { if ((o.objs() || []).some(function (q) { return q && q.from && reading(q.from); })) return names; var at = [{ fl: d.fl, dim: d.dim, own: 1 }].concat(mates(P, d).map(function (m) { return { fl: P.filter(function (p) { return p.pg === m.pg; })[0].fl, dim: m.dim }; })); return names.filter(function (n) { return at.some(function (x) { return x.fl.has(x.dim, n, x.own ? undefined : d.sheet); }); }); }
    // the rows of a page the slide keeps a filter of are still being read: what is kept of it is given when they are in, and is no change of the reader's (step FX18)
    function reading(pg) { var SP = PORTAL.shell && PORTAL.shell.pages, id = /^page-([a-z0-9]{4,12})$/.exec(pg); return !eng(pg) && !!id && !!(SP && SP.state) && SP.state(id[1]) === "reading"; }
    // what is kept is put into the views once a page (`seen`), as each page's rows are in: until step FX18 it counted as given for the whole
    // slide at its first drawing, so a slide opened right after a fresh load read unfiltered. A page that comes in later takes what stands
    // now: what the reader chose meanwhile in the same grouping of another page is the choice of both, never overwritten by the kept one
    function start() {
      var Ls = o.lenses(), p = pfNow(), sig = on() && p ? JSON.stringify(p) : "", was = Ls && SF_DONE ? SF_DONE.get(Ls) : null, same = !!was && was.sig === sig; if (!Ls || !SF_DONE || (same && (!sig || was.all))) return;
      // what the views were given before (another slide of the editing screen, the slide before an Undo) is let go first
      var put = same ? was.put : [], seen = same ? was.seen : {}; if (!same) { SF_DONE.set(Ls, { sig: sig, put: put, seen: seen }); ((was && was.put) || []).forEach(function (x) { try { x[0].drop(x[1]); } catch (e) {} }); } if (!sig) return;
      var P = pages(), late = {}; P.forEach(function (x) { if (!seen[x.pg]) late[x.pg] = 1; }); if (!Object.keys(late).length) return;
      offered(P).forEach(function (d) {
        var M = mates(P, d), one = p.f ? p.f[d.pg] : null, names = !one ? [] : d.dim === "month" ? one.months : (one.F || {})[d.dim];
        if (late[d.pg]) { var now = same ? M.filter(function (m) { return !late[m.pg] && m.L.names(m.dim).length; })[0] : null; var here9 = now ? now.L.names(now.dim) : known(P, d, names || []); if (!now && o.lost && (names || []).length > here9.length) o.lost(names.filter(function (n) { return here9.indexOf(n) < 0; }).map(function (n) { return d.dim === "month" ? monYear(n) : n; })); d.L.set(d.dim, here9, true); put.push([d.L, d.dim]); }
        else if (!M.some(function (m) { return late[m.pg]; })) return; else d.L.set(d.dim, known(P, d, d.L.names(d.dim)), true);
        sync(P, d); M.forEach(function (m) { if (late[d.pg] || late[m.pg]) put.push([m.L, m.dim]); });
      });
      Object.keys(late).forEach(function (k) { seen[k] = 1; });
    }
    function mark(list, all) { var Ls = o.lenses(), p = pfNow(), P = pages(), put = [], seen = {}; (list || offered(P)).forEach(function (d) { put.push([d.L, d.dim]); mates(P, d).forEach(function (m) { put.push([m.L, m.dim]); }); }); P.forEach(function (x) { seen[x.pg] = 1; }); if (SF_DONE && Ls) SF_DONE.set(Ls, { sig: on() && p ? JSON.stringify(p) : "", put: put, seen: seen, all: !!all }); }
    function chosen(list) { var f = {}; list.forEach(function (d) { var names = d.L.names(d.dim); if (!names.length) return; var x = f[d.pg] || (f[d.pg] = { months: [], F: {} }); if (d.dim === "month") x.months = names; else x.F[d.dim] = names; }); return f; }
    function keepAs(list) {
      if (!o.edit || typeof o.keep !== "function") return; var was = pfNow(), wait = was ? was.d.filter(function (x) { return reading(x[0]); }) : [], next = list.length || wait.length ? { d: list.map(function (d) { return [d.pg, d.dim]; }) } : null, f = chosen(list);
      if (wait.length) {                                             // what is kept of a page still being read stays kept, in its place
        var at = was.d.map(function (x) { return x.join("|"); }), pos = function (x) { var i = at.indexOf(x.join("|")); return i < 0 ? at.length : i; };
        next.d = next.d.concat(wait).sort(function (a, b) { return pos(a) - pos(b); }); wait.forEach(function (x) { if (was.f && was.f[x[0]]) f[x[0]] = was.f[x[0]]; });
        var g = {}; Object.keys(was.f || {}).concat(Object.keys(f)).forEach(function (k) { if (f[k]) g[k] = f[k]; }); f = g;
      }
      if (next && Object.keys(f).length) next.f = f;
      if (JSON.stringify(next) === JSON.stringify(was ? (was.f ? { d: was.d, f: was.f } : { d: was.d }) : null)) return;
      o.keep(next); mark();                                          // the views show it already
    }
    function parts() { var P = pages(), offs = offered(P), by = {}; offs.forEach(function (d) { by[d.key] = d; }); return { P: P, offs: offs, by: by }; }
    function view(X) { var F = {}; X.offs.forEach(function (d) { var s = d.L.F()[d.dim]; if (s && Object.keys(s).length) F[d.key] = s; }); return F; }
    function changed(X) { keepAs(X.offs); o.draw(); }
    function toggle(X, k, v) { var d = X.by[k]; if (!d) return; d.L.toggle(d.dim, v); sync(X.P, d); changed(X); }
    function bar() {
      if (!on()) return null; start();
      var X = parts(), all = o.edit ? every(X.P, X.offs) : X.offs; if (!all.length || (!o.edit && !X.offs.length)) return null;
      all.forEach(function (d) { X.by[d.key] = d; });
      var b = PORTAL.kpiHost.filters({ dims: X.offs, all: X.offs.length >= 8 ? X.offs : all, key: "", pre: pre, F: view(X), open: ST.pin && !PORTAL.kpiHost.phone() ? null : ST.open, q: ST.q,
        name: function (k, v) { var d = X.by[k]; return d ? d.fl.name(d.dim, v) : String(v); }, list: function (d) { return offers(X.P, d); },
        press: function (d) { ST.open = ST.open === d.key ? null : d.key; ST.pin = 0; ST.q = ""; o.draw(); }, type: function (v) { ST.q = v; },
        toggle: function (k, v) { toggle(X, k, v); }, clear: function (d) { d.L.drop(d.dim); sync(X.P, d); changed(X); }, done: function () { ST.open = null; ST.pin = 0; o.draw(); },
        note: o.note, inbar: !!o.wide, canSet: !!o.edit, set: function (list) {
          X.offs.forEach(function (d) { if (list.indexOf(d) < 0) { d.L.drop(d.dim); sync(X.P, d); } });
          if (ST.open && !list.some(function (d) { return d.key === ST.open; })) ST.open = null;
          keepAs(list); o.draw();
        } });
      ownAll(b); b.classList.add("sf-bar"); b.setAttribute("role", "group"); b.setAttribute("aria-label", o.said || "Page filters of this slide");
      if (ST.open) Promise.resolve().then(function () { PORTAL.kpiHost.seek(b.getRootNode().querySelector("#" + pre + (ST.pin ? "p-" : "") + "q"), ST.q.length); });
      return b;
    }
    // the line that stays in sight (step FL3): the filters of the row that are on, and the one whose list is open there; null where none is
    function pin() {
      if (!on()) return null; start(); var X = parts(), F = view(X), L = X.offs.filter(function (d) { return F[d.key] || (ST.pin && ST.open === d.key); }); if (!L.length) return null;
      return ownAll(PORTAL.kpiHost.filters({ pin: true, dims: L, all: L, key: "", pre: pre + "p-", F: F, open: ST.pin ? ST.open : null, q: ST.q,
        name: function (k, v) { var d = X.by[k]; return d ? d.fl.name(d.dim, v) : String(v); }, list: function (d) { return offers(X.P, d); },
        press: function (d) { var was = ST.open === d.key; ST.open = was ? null : d.key; ST.pin = was ? 0 : 1; ST.q = ""; o.draw(); }, type: function (v) { ST.q = v; },
        toggle: function (k, v) { toggle(X, k, v); }, clear: function (d) { d.L.drop(d.dim); sync(X.P, d); changed(X); }, done: function () { ST.open = null; ST.pin = 0; o.draw(); }, note: o.note,
        canSet: true, set: function (list) { L.forEach(function (d) { if (list.indexOf(d) < 0) { d.L.drop(d.dim); sync(X.P, d); if (ST.open === d.key) ST.open = null; } }); changed(X); } }));
    }
    function clearAll(X) { X.offs.forEach(function (d) { d.L.drop(d.dim); sync(X.P, d); }); changed(X); }
    function line() {
      if (!on()) return null; start(); var X = parts(), F = view(X); if (!Object.keys(F).length) return null;
      var l = PORTAL.kpiHost.chips({ F: F, label: function (k) { return X.by[k].label; }, name: function (k, v) { return X.by[k].fl.name(X.by[k].dim, v); }, toggle: function (k, v) { toggle(X, k, v); }, none: "",
        clear: function () { clearAll(X); } });
      l.classList.add("sf-line"); return ownAll(l);
    }
    function says() {
      if (!on()) return ""; start(); var X = parts(), F = view(X);
      return X.offs.filter(function (d) { return F[d.key]; }).map(function (d) { return d.label + ": " + Object.keys(F[d.key]).map(function (v) { return d.fl.name(d.dim, v); }).join(", "); }).join(" \u00b7 ");
    }
    function told() { if (!on()) return []; start(); var X = parts(), F = view(X); return X.offs.filter(function (d) { return F[d.key]; }).map(function (d) { var t = Object.keys(F[d.key]).map(function (v) { return d.fl.name(d.dim, v); }).join(", "); return ["~" + d.dim, d.label, t, t]; }); }
    // what is chosen by the column's name, and a press on a mark put on by it (step FL1b: a dashboard with no file of its own; false: no such filter in the row)
    function sheets() { return parts().offs.reduce(function (m, d) { if (d.sheet) m[d.label.toLowerCase()] = 1; return m; }, {}); }      // which of them are named as their sheet shows (PORTAL.names)
    function by() { if (!on()) return {}; start(); var X = parts(), out = {}; X.offs.forEach(function (d) { var n = d.L.names(d.dim); if (n.length) out[d.label.toLowerCase()] = n; }); return out; }
    function take(pairs) {
      if (!on()) return false; start(); var X = parts(), to = pairs.map(function (p) { var d = X.offs.filter(function (x) { return x.label.toLowerCase() === p[0]; })[0]; return d ? [d, [p[1]]] : null; }); if (!to.length || to.indexOf(null) >= 0) return false;
      to = to.filter(function (t, i) { var o = to.slice(0, i).filter(function (x) { return x[0] === t[0]; })[0]; if (o) o[1] = o[1].concat(t[1]); return !o; });      // several members of one column (a quarter: its months)
      var K = PORTAL.dctl, same = to.every(function (t) { return K.only(K.set(t[0].L.names(t[0].dim)), t[1]); });
      to.forEach(function (t) { [{ L: t[0].L, dim: t[0].dim }].concat(mates(X.P, t[0])).forEach(function (m, i) { m.L.set(m.dim, same ? [] : t[1], true, i ? t[0].sheet : undefined); }); }); changed(X); return true;
    }
    // its filters as values, for a downloaded page: each column with the names chosen (step VF2, F496)
    function row() { if (!on()) return []; start(); return parts().offs.map(function (d) { return { dim: d.dim, label: d.label, many: d.many, sheet: d.sheet, mine: d.mine, names: d.L.names(d.dim) }; }); }
    return { on: on, row: row, start: start, bar: bar, line: line, pin: pin, pinHeld: function () { return !!(ST.pin && ST.open); }, clear: function () { clearAll(parts()); }, says: says, told: told, label: function (k) { var c = cutKey(k), d = dimOf(pages(), c[0], c[1]); return d ? d.label : ""; }, has: function (k) { var c = cutKey(k); return reading(c[0]) || !!dimOf(pages(), c[0], c[1]); }, by: by, sheets: sheets, take: take, any: function () { return on() && !!pfNow() && offered(pages()).length > 0; /* a file that does not carry the page of its charts has nothing to filter */ }, open: function () { return !!ST.open; }, openD: function () { return ST.open ? parts().by[ST.open] || null : null; }, shut: function () { ST.open = null; ST.pin = 0; },
      kept: function () { if (on() && o.edit && pfNow()) { start(); keepAs(offered(pages())); } },
      asIs: function () { mark(null, true); },
      // the views no longer show what the slide keeps (a reader cleared or changed a filter): whoever holds them lets them go with the slide
      away: function () { var p = pfNow(); if (!on() || !p) return false; return JSON.stringify(chosen(offered(pages()))) !== JSON.stringify(p.f || {}); } };      // the views were just given a saved view: they stand as they are
  };
  // a list that opens under a pill stays whole inside the window
  function fit(p) { p.style.left = ""; var r = p.getBoundingClientRect(), over = r.right - (window.innerWidth - 8); if (over > 0) p.style.left = Math.round(-Math.min(over, Math.max(0, r.left - 8))) + "px"; }
  // A whole KPI page from a description: the way a new page is added. Nothing is built again for it: the head (title and
  // filters on the left, the emblem on the right), filters that narrow each other, the line that says what is filtered, saved
  // filters, clicks that filter the whole page, the standard KPIs, and everything a reader does with them (the plus, the
  // pencil, views, drag and drop, Share and Load, a download on each KPI) come from here and from lib/widgets.js.
  //   root.appendChild(PORTAL.kpiHost.page({ root, ctx, view: "<its view>", key: "<never changes>", title,
  //     data: { dims: { name: [values] }, cols: [names], rows: [[...]] }      a data file as the build writes it
  //       or items, names(dim), val(record, dim),
  //     DIMS: [{ key, label, many }]            what it can be filtered and grouped by
  //     month(record) -> "2026-03"              optional: then Month is a filter and a dimension too
  //     measures: { k: { label, of | distinct | ids + worth, one, many, cur } },
  //     standard: [{ id, name, size, kpi: { form, m, dims... } } or { id, name, draw(records) }]      optional
  //     head(): what stands over the filters, words: ["record", "records"] }))
  // ---- "Build it, then adjust" (piece 4 of the studio; the owner chose "a full dashboard"): what a page that brings no standard
  // list of its own opens with, by fixed rules, nobody decides anything. The same description always gives the same dashboard.
  //   o: { key, measures: { k: { label, avg } } in the page's order, dims: [{ key, label, n: values, late: a value of its own on
  //        most records }], months: how many months, rows: how many records }
  //   -> { lead: [measure keys, the one that leads first], items: [standard KPIs], why: [sentences: what was built and why] }
  // The figures that lead: a figure whose name says money first, then the others added up in the file's order, then one averaged,
  // then the count of records, four at most. The leading figure by month (columns, an area beyond two years of months). Each
  // grouping of six values or fewer as a ring, a longer one as bars of its largest ten. The leading figure by month split by the
  // first grouping of two to eight values, stacked. A grouping with a value of its own on most records (an ID) as a table, else
  // the first two groupings together. The tiles are laid on the twelve columns so that every row is full.
  var A_MONEY = /revenue|sales|amount|cost|spend|price|value|budget|turnover|income|profit|expense|invoice|charge|eur|usd|gbp|€|\$|£/i;
  // the roles a description gives (the same for the dashboard built at once and for a template's tiles): the figures that lead,
  // in their order, then the others (m0, m1...); the groupings of more than one value, those with a value of their own on most
  // records (an ID) apart (g0, g1... and id)
  function roles(o) {
    var M = o.measures, mk = Object.keys(M), sums = mk.filter(function (k) { return k !== "rows" && !M[k].avg && !M[k].ratio; });
    var money = sums.filter(function (k) { return A_MONEY.test(M[k].filed || M[k].label); }), lead = money.concat(sums.filter(function (k) { return money.indexOf(k) < 0; }));
    var things = M.rows && M.rows.things && !money.length;           // rows that are things (tickets) and no money: their count leads
    if (things) lead.unshift("rows");
    var avgs = mk.filter(function (k) { return M[k].avg; }), figs = lead.slice(0, 3);
    avgs.forEach(function (k, i) { if (figs.length < 4 && (i === 0 || things || !sums.length)) figs.push(k); });      // one averaged figure, more where nothing else leads
    if (M.rows && figs.length < 2 && !sums.length && figs.indexOf("rows") < 0) figs.push("rows");      // the count of rows, where it says something
    if (!figs.length) figs = mk.slice(0, 4);
    var m0 = lead[0] || figs[0], order = [m0];
    figs.concat(lead, mk).forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); });
    var dims = (o.dims || []).filter(function (d) { return d.n > 1; });
    return { M: M, mk: mk, sums: sums, money: money, lead: lead, things: things, figs: figs, m0: m0, order: order, months: o.months || 0, dims: dims,
      plain: dims.filter(function (d) { return !d.late; }), late: dims.filter(function (d) { return d.late; }) };
  }
  function low(t) { return PORTAL.inserts.low(t); }      // one rule (plan step U2)
  function auto(o) {
    var R = roles(o), M = R.M, mk = R.mk, money = R.money, lead = R.lead, things = R.things, figs = R.figs, m0 = R.m0, L = M[m0].label, key = o.key, items = [], why = [];
    var months = R.months, plain = R.plain, late = R.late;
    // each column's chart is the one rule of values PORTAL.inserts.column (plan step U2), read too by Add a chart
    var CO = { m0: m0, m0label: L, months: months };
    function kp(c) { var r = PORTAL.inserts.column(c, CO), d = { form: r.form, m: r.m }; if (r.dims.length) d.dims = r.dims; if (r.chg) d.chg = r.chg; if (r.top) d.top = r.top; return d; }
    figs.forEach(function (k) { items.push({ id: key + "-lead-" + k, name: M[k].label, kpi: kp({ k: k, label: M[k].label, kind: "m" }), fit: [3, 6], fig: 1 }); });
    why.push("The figures that lead: " + figs.map(function (k) { return M[k].label; }).join(", ") + (months > 1 ? ", each with its trend and the change on the month before" : "") + ".");
    if (money.length && figs[0] === money[0]) why.push(M[money[0]].label + " comes first: its name says money.");
    if (things) why.push(M.rows.label + " come first: each row is one, named by its " + M.rows.things + ".");
    if (months > 1) {
      var mk0 = kp({ k: "month", kind: "month" }), form = mk0.form;
      items.push({ id: key + "-month", name: PORTAL.inserts.column({ k: "month", kind: "month" }, CO).title, kpi: mk0, fit: [8, 12] });
      why.push(L + " by month: " + months + " months, as " + (form === "area" ? "an area" : "columns") + ".");
    }
    plain.slice(0, 4).forEach(function (d) {
      var dc = { k: d.key, label: d.label, kind: "dim", n: d.n }, ring = kp(dc).form === "ring";
      items.push({ id: key + "-by-" + d.key, name: PORTAL.inserts.column(dc, CO).title, kpi: kp(dc), fit: ring ? [4, 12] : [6, 12] });
      why.push(d.label + ": " + d.n + " values, as " + (ring ? "a ring" : "bars of the largest ten") + ".");
    });
    var st = months > 1 ? plain.filter(function (d) { return d.n >= 2 && d.n <= 8; })[0] : null;
    if (st) { items.push({ id: key + "-stack-" + st.key, name: L + " by month and " + low(st.label), kpi: { form: "columns", m: m0, dims: ["month"], split: st.key }, fit: [8, 12] });
      why.push(L + " by month and " + low(st.label) + ", stacked: the first grouping of eight values or fewer."); }
    var tk = late.length && !things ? [late[0]] : plain.slice(0, 2);      // a count of things by their own ID would be 1 on each line
    if (tk.length && ((late.length && !things) || plain.length > 1)) {
      items.push({ id: key + "-rows-" + tk.map(function (d) { return d.key; }).join("-"), name: L + " by " + tk.map(function (d) { return low(d.label); }).join(" and "), kpi: { form: "table", m: m0, dims: tk.map(function (d) { return d.key; }) }, fit: [12, 12] });
      why.push(late.length && !things ? late[0].label + ": a value of its own on most rows, as a table." : "Every " + low(tk[0].label) + " and " + low(tk[1].label) + " together, as a table.");
    }
    lay(items);
    return { lead: [m0].concat(mk.filter(function (k) { return k !== m0; })), items: items.map(function (it) { it.kpi.size = it.size; return { id: it.id, name: it.name, kpi: it.kpi }; }), why: why };
  }
  // the tiles laid in rows of twelve columns: as many as fit by their least width, then widened to fill the row, the figures evenly
  var WIDE = [3, 4, 5, 6, 7, 8, 12];
  function lay(items) {
    var row = [], all = [];
    items.forEach(function (it) { var used = row.reduce(function (a, x) { return a + x.fit[0]; }, 0); if (row.length && (used + it.fit[0] > 12 || !!row[0].fig !== !!it.fig && !(row.length === 1 && row[0].fig && !it.fig && it.fit[0] <= 8))) { all.push(row); row = []; } row.push(it); });
    if (row.length) all.push(row);
    all.forEach(function (r) {
      var best = null, bestSum = -1, bestOff = 1e9;
      (function walk(i, pick, sum) {
        if (sum > 12) return;
        if (i === r.length) { var off = 0; pick.forEach(function (w, j) { off += Math.abs(w - r[j].fit[0]); if (j && r[j].fit[0] === r[j - 1].fit[0]) off += Math.abs(w - pick[j - 1]) * 4; }); if (sum > bestSum || (sum === bestSum && off < bestOff)) { best = pick.slice(); bestSum = sum; bestOff = off; } return; }
        WIDE.forEach(function (w) { if (w >= r[i].fit[0] && w <= r[i].fit[1]) { pick.push(w); walk(i + 1, pick, sum + w); pick.pop(); } });
      })(0, [], 0);
      r.forEach(function (it, j) { it.size = "w" + (best ? best[j] : it.fit[0]); });
    });
  }
  PORTAL.kpiHost.auto = auto;
  // what a page says of a filter it had to let go: the values it named, three at most by name
  PORTAL.kpiHost.lostSaid = function (names) { var n = names.length, l = names.slice(0, 3).map(function (x) { return "\u201c" + x + "\u201d"; }).join(", ") + (n > 3 ? " and " + (n - 3) + " more" : ""); return "No longer filtered by " + l + ": " + (n === 1 ? "it is" : "they are") + " not in this data any more."; };
  // what a link (or what was left yesterday) asks for that this dashboard does not have, a sentence each (step FL3): [["tab" | "view" | "filter", its name]]
  PORTAL.kpiHost.missSaid = function (l) { return l.slice(0, 4).map(function (x) { return (x[0] === "tab" ? "The tab" : x[0] === "view" ? "The saved view" : "The filter") + " \u201c" + x[1] + "\u201d is not on this dashboard."; }).join(" "); };
  PORTAL.kpiHost.monYear = monYear;      // a month as a chart says it, asked by a home tile's small columns (step FX29)
  // ---- a dashboard template filled with the figures of a page (piece 8 of the studio, "Templates"): each tile of the template
  // names a chart's form over roles (templates/gallery.js); here the roles are the page's own, given by the same rules as the
  // dashboard built at once (`roles`), so the same figures and the same template always give the same dashboard. A tile whose
  // roles the figures cannot fill (a second grouping where there is one, months where there are none) is left out and said.
  //   o: as `auto`; t: a template, cleaned -> { lead, items, why } or null when nothing of it can be shown
  function fill(o, t) {
    if (!t || !t.tiles || !t.tiles.length) return null;
    var R = roles(o), M = R.M, items = [], left = 0, key = o.key, seen = {};
    var gs = R.months > 1 ? R.plain.filter(function (d) { return d.n >= 2 && d.n <= 8; })[0] : null;
    // a dashboard described by an assistant (piece 9, templates/assist.js) names the page's own columns: "k:<key>"
    function mOf(r) { if (/^k:/.test(String(r))) { var mk = String(r).slice(2); return M[mk] ? mk : null; } return R.order[+String(r || "m0").slice(1)] || null; }
    function gOf(r) {
      if (/^k:/.test(String(r))) { var gk = String(r).slice(2); if (gk === "month") return R.months > 1 ? { key: "month", label: "Month", month: 1 } : null; return R.dims.filter(function (d) { return d.key === gk; })[0] || null; }
      if (r === "month") return R.months > 1 ? { key: "month", label: "Month", month: 1 } : null;
      if (r === "id") return R.late[0] && !R.things ? R.late[0] : null;
      if (r === "gs") return gs;
      return R.plain[+String(r).slice(1)] || null;
    }
    t.tiles.forEach(function (x, i) {
      var m = mOf(x.m); if (!m) { left++; return; }
      var L = M[m].label, sum = !M[m].avg && !M[m].ratio, kpi = null, name = L, fit = [x.w, 12], fig = 0;
      if (x.form === "figure" || x.form === "spark") { kpi = x.form === "spark" && R.months > 1 ? { form: "spark", m: m } : { form: "figure", m: m }; if (kpi.form === "spark" && x.chg) kpi.chg = 1; fit = [x.w, 6]; fig = 1; }
      else if (x.form === "fcast") { if (R.months < 2 || !sum) { left++; return; } kpi = { form: "fcast", m: m }; name = L + " to the year's end"; }
      else if (x.form === "trend") { if (R.months < 2) { left++; return; } kpi = { form: R.months > 24 ? "area" : "columns", m: m, dims: ["month"] }; name = L + " by month"; }
      else if (x.dims === "rows") {                                   // the table of every line: by the ID, else the first two groupings
        var tk = R.late.length && !R.things ? [R.late[0]] : R.plain.slice(0, 2); if (!tk.length) { left++; return; }
        kpi = { form: "table", m: m, dims: tk.map(function (d) { return d.key; }) }; name = L + " by " + tk.map(function (d) { return low(d.label); }).join(" and ");
      } else {
        var ds = (x.dims || []).map(gOf); if (!ds.length || ds.some(function (d) { return !d; })) { left++; return; }
        var sp = x.split ? gOf(x.split) : null; if (sp && ds.some(function (d) { return d.key === sp.key; })) sp = null;
        var form = x.form;
        if (form === "by") form = !ds[0].month && ds[0].n <= 6 ? "ring" : "bars";
        if (form === "bridge" && (R.months < 2 || !sum || ds[0].month)) { left++; return; }
        if (/^(ring|pie|funnel|treemap|pareto)$/.test(form) && ds[0].month) { left++; return; }      // these forms are not drawn over months
        kpi = { form: form, m: m, dims: ds.map(function (d) { return d.key; }) };
        if (sp) kpi.split = sp.key;
        if (x.top) kpi.top = x.top; else if (form === "bars" && !ds[0].month && ds[0].n > 10) kpi.top = 10;
        name = form === "bridge" ? "What changed in " + low(L) + ", by " + low(ds[0].label) : L + " by " + ds.map(function (d) { return low(d.label); }).concat(sp ? [low(sp.label)] : []).join(" and ");
      }
      var sig = JSON.stringify(kpi); if (seen[sig]) { left++; return; } seen[sig] = 1;
      if (x.title) { name = x.title; kpi.title = x.title; }
      if (t.by === "keys") fit = [x.w, x.w];                          // a described dashboard keeps the widths it was given
      items.push({ id: key + "-t" + i + "-" + kpi.form, name: name, kpi: kpi, fit: fit, fig: fig });
    });
    if (!items.length) return null;
    lay(items);
    var why = [t.by === "keys" ? "Laid out as described: " + items.length + (items.length === 1 ? " tile" : " tiles") + ", each drawn from your figures." : "Laid out as the template \u201c" + t.name + "\u201d: " + items.length + (items.length === 1 ? " tile" : " tiles") + ", each filled with your figures by fixed rules."];
    if (left) why.push(left === 1 ? "One tile of the template was left out: these figures hold nothing it can show." : left + " tiles of the template were left out: these figures hold nothing they can show.");
    return { lead: R.order.slice(), items: items.map(function (it) { it.kpi.size = it.size; return { id: it.id, name: it.name, kpi: it.kpi }; }), why: why };
  }
  PORTAL.kpiHost.fill = fill;
  // ---- a dashboard of exactly the charts picked in the Charts step of Bring your figures (plan step U10): in the order given, each
  // checked against the figures (a measure or a grouping no longer there leaves its chart out, and says so), laid on the twelve columns
  // by `lay` with each chart's widths from the one rule PORTAL.inserts.picks.fit.
  //   o: as `auto`; list: [{ name, kpi }] -> { lead, items, why } or null when none of them can be drawn
  function picked(o, list) {
    if (!Array.isArray(list) || !list.length || !PORTAL.inserts || !PORTAL.inserts.picks) return null;
    var R = roles(o), M = R.M, PK = PORTAL.inserts.picks, keys = {}, items = [], left = 0, seen = {};
    (o.dims || []).forEach(function (d) { keys[d.key] = 1; }); if (R.months > 0) keys.month = 1;
    list.forEach(function (x, i) {
      var k = x && x.kpi ? PK.start([{ id: "p", name: x.name, kpi: x.kpi }])[0] : null; if (!k) { left++; return; }
      var kpi = k.kpi, ok = !!M[kpi.m] && (kpi.dims || []).every(function (d) { return keys[d]; }) && (!kpi.split || keys[kpi.split]);
      var s = PK.sig(kpi); if (!ok || seen[s]) { left++; return; } seen[s] = 1;
      var f = PK.fit(kpi); items.push({ id: o.key + "-p" + i + "-" + kpi.form, name: k.name || M[kpi.m].label, kpi: kpi, fit: [f[0], f[1]], fig: f[2] });
    });
    if (!items.length) return null;
    lay(items);
    var why = ["Laid out as you picked: " + items.length + (items.length === 1 ? " chart" : " charts") + ", in your order, each drawn from your figures."];
    if (left) why.push(left === 1 ? "One chart you picked was left out: these figures no longer hold what it shows." : left + " charts you picked were left out: these figures no longer hold what they show.");
    return { lead: R.order.slice(), items: items.map(function (it) { it.kpi.size = it.size; return { id: it.id, name: it.name, kpi: it.kpi }; }), why: why };
  }
  PORTAL.kpiHost.picked = picked;
  // A row that is one thing (a ticket, an order): a column named "... ID" (or number, no, ref, key, code) with a value of its own
  // on nine rows in ten. The count of rows is then named after that thing ("Ticket ID" -> Tickets) and can lead (auto, above).
  // d: a data set from a file (labels, dims, rows). The window that builds a dashboard and the dashboard itself both ask here.
  PORTAL.kpiHost.things = function (d) {
    var out = null;
    Object.keys(d.dims || {}).some(function (k) {
      var m = /^(.*?[a-z].*?)[\s_-]*(id|number|no\.?|nr|#|ref|key|code)$/i.exec((d.labels || {})[k] || "");
      if (!m || d.dims[k].length < d.rows.length * 0.9) return false;
      var one = m[1].trim(), many = /s$/i.test(one) ? one : /[^aeiou]y$/i.test(one) ? one.slice(0, -1) + "ies" : one + "s";
      out = { label: many.charAt(0).toUpperCase() + many.slice(1), one: PORTAL.exact.word(one), many: PORTAL.exact.word(many), things: d.labels[k] };
      return true;
    });
    return out;
  };
  // A data set read by the rules of a page from a file (anyRead in templates/ingest.js: labels, dims, cols, sums, avg, rows) as the
  // engine's description: what it is grouped by, in the file's order, a column with a value of its own on more than half the rows
  // (an ID) last; what is added up, in the file's order (a figure marked as averaged is averaged; a share kept as 0.12 shown as
  // 12%); then the rows, named after the thing a row is where it is one. A page from a file and a block of Ops KPIs of the
  // company's own (audit 4.1) are described by this one rule.
  // what a column's heading says its figures are (a per cent, money) is read off what its file calls it: a name a person gives it says nothing of that (step OE1)
  PORTAL.kpiHost.saysOf = function (d, k) { return String((d.filed && d.filed[k]) || d.labels[k]); };
  PORTAL.kpiHost.percent = function (d, k) { return (d.sums || d.avg || []).indexOf(k) >= 0 && /%|percent|\bpct\b/i.test(PORTAL.kpiHost.saysOf(d, k)); };
  // a share kept as 0.12 is shown as 12%: 100 for such a column, else 1 (a downloaded file says so itself, `hund`: its rows are added up)
  PORTAL.kpiHost.hundred = function (d, k) {
    if (d.hund) return d.hund[k] || 1; if (!PORTAL.kpiHost.percent(d, k)) return 1;
    var i = d.cols.indexOf(k), big = 0; d.rows.forEach(function (r) { big = Math.max(big, Math.abs(r[i])); }); return big <= 1.5 ? 100 : 1;
  };
  PORTAL.kpiHost.described = function (d) {
    var C = {}, MINE = d.mine || (d.look || {}).mine || {}; d.cols.forEach(function (n, i) { C[n] = i; });      // `mine`: an order of one's own of a grouping's values, kept with its column (step FL2, D36; PORTAL.names.by)
    var half = d.rows.length / 2, DIMS = Object.keys(d.dims).map(function (k, i) { var l = d.labels[k]; return { key: k, label: l, many: PORTAL.exact.word(l) + " values", late: d.dims[k].length > half ? 1 : 0, i: i, sheet: (d.face || {})[k] === 1 ? 1 : undefined, mine: MINE[k] }; })
      .sort(function (a, b) { return a.late - b.late || a.i - b.i; }).map(function (x) { return { key: x.key, label: x.label, many: x.many, sheet: x.sheet, mine: x.mine }; });      // `sheet`: a workbook's figures among its names are what the sheet shows (25%: step KN1, PORTAL.names)
    var measures = {};
    (d.sums || []).forEach(function (k) {
      var l = d.labels[k], i = C[k], avg = (d.avg || []).indexOf(k) >= 0, pct = PORTAL.kpiHost.percent(d, k), x = PORTAL.kpiHost.hundred(d, k);
      measures[k] = { label: l, of: x === 1 ? function (r) { return r[i]; } : function (r) { var v = r[i]; return v == null ? null : Array.isArray(v) ? [v[0] * x, v[1]] : v * x; }, one: PORTAL.exact.word(l), many: PORTAL.exact.word(l), avg: avg || undefined, pct: pct || undefined, mixed: ((d.mixed || {})[k] || {}).u, filed: d.filed && d.filed[k] || undefined };
      // a division of one's own (`d.over`, PORTAL.sources.derive): its two columns' figures of a line; a downloaded file's rows hold the two themselves ([over, under], PORTAL.filecut)
      var q = avg && (d.over || {})[k], ia, ib; if (q) { ia = q.a === undefined ? -1 : C[q.a]; ib = q.b === undefined ? -1 : C[q.b]; if (ia === undefined || ib === undefined) return; measures[k].over = q.n / q.m * x; if (q.each) measures[k].each = 1; measures[k].pair = ia < 0 ? function (r) { return Array.isArray(r[i]) ? r[i] : null; } : function (r) { var a = r[ia], b = r[ib]; return r[i] == null || a == null || !b ? null : [a, b]; }; }
    });
    // a downloaded file's figures added up say how many rows each stands for, and what a row is (`~n`, `thing`: PORTAL.filecut, step SF1)
    var w = C["~n"], one = w == null ? function () { return 1; } : function (r) { return r[w]; }, th = d.thing !== undefined ? d.thing : PORTAL.kpiHost.things(d);
    measures.rows = { label: "Rows", of: one, one: "row", many: "rows" };
    if (th) measures.rows = { label: th.label, of: one, one: th.one, many: th.many, things: th.things };
    return { DIMS: DIMS, measures: measures, C: C, month: C.month != null ? function (r) { return r[C.month]; } : null };
  };
  PORTAL.kpiHost.why = function (key) { return (PAGES[key] || {}).why || null; };      // what a page built at once was built from, in words
  var PAGES = {};
  // A page whose data was replaced in place: its block and its board are made again from the new data at its next drawing (both
  // know the names and months from their first drawing), and its filters are carried over by name
  PORTAL.kpiHost.renew = function (key) { var S = SLOTS[key]; if (S && S.tip) S.tip.remove(); delete SLOTS[key]; delete BLOCKS[key]; if (PAGES[key]) PAGES[key].renew = true; };
  // One filter state for every page of the engine (step AF-C, the audit's finding F10; the owner's observation 326, "Into the engine"):
  // a dashboard from a file (`page`, below) and the built-in pages (lib/explore.js) keep what is filtered in the same record of `PAGES`
  // and change it by the same rules; neither keeps a filter of its own beside it. F: { grouping: { value: 1 } }, the months under
  // "month" by their month ("2026-03"). The page says how its lines and names read (`a`, given again at each drawing):
  //   var ST = PORTAL.kpiHost.state(key, { of(line, grouping) -> value, name(grouping, value) -> its name, find(grouping, name) -> value or null })
  //   ST.pass(line, skip)   does the line pass every filter (but the one on `skip`)?
  //   ST.toggle(g, v)  ST.only(g, v) (that value alone; the same again releases it)  ST.choose(pairs) (a click on a mark)  ST.drop(g)  ST.none()
  //   ST.now(top) -> what is filtered by name, as a saved view keeps it ({ months, F }; `top`: the months in `months`, as the built-in
  //   ST.put(g, v)  a rule of PORTAL.filters or a list of names on a grouping or a figure (step FL1); the rules stand in ST.W, and what
  //   they let through today is worked out into ST.F (a grouping's members) and ST.X (a figure's ends) by ST.settle(io) before the lines are read
  //   pages' saved views always held them)   ST.use(saved)   a saved view put on (a name that is gone is left out; both places of the months are read)
  // the present month, "2026-03": where the data reaches past it, a filter's "This month" is this one (step FL1; PORTAL.filters has no clock)
  // today, "2026-03-05" (step FL2); newest(rows, at): the newest day `at(row)` answers of them, "" where none has one, worked out once a list
  PORTAL.kpiHost.today = function () { var d = new Date(), n = d.getDate(); return PORTAL.kpiHost.present() + "-" + (n < 10 ? "0" : "") + n; };
  PORTAL.kpiHost.newest = function (rows, at, key) { return PORTAL.ledger.once(rows, "newest|" + key, function () { var hi = -Infinity, i, v; for (i = 0; i < rows.length; i++) { v = at(rows[i]); if (v > hi && v != null) hi = v; } return hi === -Infinity ? "" : PORTAL.kpiHost.iso(hi); }); };
  PORTAL.kpiHost.iso = function (n) { var m = PORTAL.sources.monthIn(n), d = Math.floor(n) - PORTAL.sources.firstDay(m) + 1; return m + "-" + (d < 10 ? "0" : "") + d; };
  // the day of a line under two ends of days: its own, or, where its file gave a month alone, a day of that month only where all of it lies between them
  PORTAL.kpiHost.dayIn = function (d, m, x) { var e; if (typeof d === "number") return d; e = m && x ? PORTAL.filters.daysOf(m) : null; return e && e[0] >= x.lo && e[1] <= x.hi ? e[0] : null; };
  PORTAL.kpiHost.present = function () { var d = new Date(), m = d.getMonth() + 1; return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m; };
  PORTAL.kpiHost.state = function (key, a) {
    var ST = key === null ? { F: {}, W: {}, X: {} } : PAGES[key] || (PAGES[key] = { F: {}, W: {}, X: {}, open: null, q: "" }); if (a) ST.a = a;      // (asked with no `a`: the record as it stands, read only; `key` null: a record of the moment, no page's: a step's view, step SW2)
    if (ST.pass) return ST;
    var FL = PORTAL.filters, stOf = function (r, k) { return ST.a.of(r, k); };
    // a member's own name, the empty one "" (its words are "Not given")
    function nameOf(dim, k) { return dim === "month" ? String(k) : ST.a.raw ? ST.a.raw(dim, k) : ST.a.name(dim, k); }
    function put(dim, v) {
      delete ST.W[dim]; delete ST.X[dim]; delete ST.F[dim]; v = FL.clean(v); if (FL.rule(v)) { ST.W[dim] = v; return; }
      var set = {}; (v || []).forEach(function (nm) { var i = ST.a.find(dim, nm); if (i != null && i !== -1) set[i] = 1; }); if (Object.keys(set).length) ST.F[dim] = set;
    }
    ST.put = put;
    ST.kept = function (dim) { return ST.W[dim] || (ST.F[dim] ? Object.keys(ST.F[dim]).map(function (k) { return nameOf(dim, k); }) : null); };
    ST.on = function (dim, k) { var v = ST.W[dim]; return !v || (FL.timed(v) && !v.in) ? !!(ST.F[dim] && ST.F[dim][k]) : !!v.in && v.in.indexOf(nameOf(dim, k)) >= 0; };
    ST.settle = function (io) { if (!Object.keys(ST.W).length) { ST.X = {}; ST.F0 = null; ST.T = {}; ST.figs = false; return; } var s = FL.settle(ST.W, Object.assign({ F: ST.F, of: stOf }, io)); ST.F = s.F; ST.X = s.X; ST.F0 = s.F0; ST.X0 = s.X0; ST.T = s.T; ST.figs = Object.keys(s.X).length > 0; };      // `figs`: is there a filter on a figure? asked once, never a row, where there is none
    ST.inside = function (r) { return FL.inside(ST.X, function (m, x) { return ST.a.val(r, m, x); }); };
    ST.pass = function (r, skip) { return PORTAL.dctl.pass(ST.F, stOf, r, skip) && (!ST.figs || ST.inside(r)); };      // the one rule of a line that passes (step AF-G)
    ST.toggle = function (dim, k) {
      var v = ST.W[dim], nm, i; if (v || ST.not) {      // a value ticked beside a rule: one of its own; a month beside a ready choice makes it the months ticked
        if (v && FL.timed(v)) { nm = Object.keys(ST.F[dim] || {}).filter(function (x) { return x !== FL.NONE; }); i = nm.indexOf(String(k)); if (i >= 0) nm.splice(i, 1); else nm.push(String(k)); put(dim, nm); return; }
        v = JSON.parse(JSON.stringify(v || { in: ST.kept(dim) || [] })); v.in = v.in || []; nm = nameOf(dim, k); i = v.in.indexOf(nm); if (i >= 0) v.in.splice(i, 1); else v.in.push(nm); if (ST.not) v.not = 1; put(dim, v); return;
      }
      var s = ST.F[dim] || {}; if (s[k]) delete s[k]; else s[k] = 1; if (Object.keys(s).length) ST.F[dim] = s; else delete ST.F[dim]; };
    ST.only = function (dim, k) { delete ST.W[dim]; var s = ST.F[dim], ks = s ? Object.keys(s) : []; if (ks.length === 1 && s[k]) delete ST.F[dim]; else { ST.F[dim] = {}; ST.F[dim][k] = 1; } };
    // a click on a mark: that member alone, beside whatever rule stands on its grouping; the same click again lets it go and the rule stands as it was
    ST.choose = function (pairs) {
      var ruled = pairs.filter(function (p) { return ST.W[p[0]]; }); if (!ruled.length) return PORTAL.kpiHost.choose(ST.F, pairs);
      var K = PORTAL.dctl, named = function (p) { return [].concat(p[1]).map(function (k) { return nameOf(p[0], k); }); }; pairs = K.join(pairs);
      var same = pairs.every(function (p) { var v = ST.W[p[0]]; return v ? !v.not && !!v.in && K.only(K.set(v.in), named(p)) : K.only(ST.F[p[0]], p[1]); });
      pairs.forEach(function (p) { var v = JSON.parse(JSON.stringify(ST.W[p[0]] || {})); delete v.not; if (same) delete v.in; else v.in = named(p); put(p[0], v); });
      return true;
    };
    ST.drop = function (dim) { put(dim, null); };
    ST.none = function () { ST.F = {}; ST.W = {}; ST.X = {}; };
    ST.now = function (top) {
      var f = {}, ms = [];
      Object.keys(ST.F).forEach(function (k) { if (ST.W[k]) return; var v = Object.keys(ST.F[k]).map(function (x) { return nameOf(k, x); }); if (k === "month" && top) ms = v.sort(); else f[k] = v; });
      Object.keys(ST.W).forEach(function (k) { f[k] = JSON.parse(JSON.stringify(ST.W[k])); });
      return { months: ms, F: f };
    };
    ST.use = function (sv) {
      var F = {}; ST.none(); Object.keys((sv && sv.F) || {}).forEach(function (k) { F[k] = sv.F[k]; });
      if (sv && Array.isArray(sv.months) && sv.months.length && !F.month) F.month = sv.months;
      Object.keys(F).forEach(function (k) {
        if (FL.rule(F[k])) { if (!ST.a.knows || ST.a.knows(k, FL.clean(F[k]))) put(k, F[k]); return; }      // a rule holds whatever names the data has; only its column must be there
        var set = {}; if (!Array.isArray(F[k])) return;
        F[k].forEach(function (nm) { var v = ST.a.find(k, nm); if (v != null && v !== -1) set[v] = 1; else (ST.lost = ST.lost || []).push(String(nm)); });      // what a kept filter named and this data no longer holds: said, never let go in silence (step HF9, point F408)
        if (Object.keys(set).length) ST.F[k] = set;
      });
    };
    return ST;
  };
  // One handle of time (group FR-B, plan row F3): a dashboard presented lends its months and a way to put the handle's months on its one
  // filter state (`_cvTime` on its host, asked by the show, templates/present/time.js). What was filtered before is kept once and given
  // back when the handle lets go (`put(null)`): the visit's, nothing kept.
  //   PORTAL.kpiHost.timeLend(hostEl, ST, months() -> ["2026-03", ...], draw())
  PORTAL.kpiHost.timeLend = function (hostEl, ST, months, draw) {
    if (!hostEl || !ST) return;
    hostEl._cvTime = function () {
      var M = (months() || []).slice(); if (M.length < 2) return null;
      return { months: function () { return M; }, put: function (list) {
        if (Array.isArray(list)) { if (!ST._tmWas) ST._tmWas = { m: ST.F.month && !ST.W.month ? JSON.parse(JSON.stringify(ST.F.month)) : null, w: ST.W.month || null }; delete ST.W.month; var o = {}; list.forEach(function (m) { o[m] = 1; }); ST.F.month = o; }
        else if (ST._tmWas) { if (ST._tmWas.w) ST.put("month", ST._tmWas.w); else if (ST._tmWas.m) ST.F.month = ST._tmWas.m; else delete ST.F.month; ST._tmWas = null; }
        else return;
        draw();
      } };
    };
  };
  // The person's own words (step FX26, decision 5870): the one place where a value of the data becomes text. A page made from a file says
  // once what is written in its data as it is, its members, its columns' names and the units made of them (`mineOf`); every chart its
  // engine draws carries that to wherever it stands (a dashboard of another source, a slide, the show: `own`, on the tile the engine
  // makes), and so does the page itself (its filters, its chips, the card over a mark). The app's list of words then leaves them as they are
  // (PORTAL.shell.lang.own); a word of the app's in the same place ("Month", "Rows", "Not given") is translated as ever. A tile's typed
  // title is one of them where its tools name it (`_own`, widgets/kpi.js)
  PORTAL.kpiHost.own = function (nd, words) {
    var L = PORTAL.shell && PORTAL.shell.lang; if (!nd || !L || !L.own) return nd;
    return L.own(nd, function () { var W = words(); return { has: function (s) { return (!!nd._own && s === nd._own) || !!W && W.has(s); } }; });
  };
  // a chart's title a person typed: its place says so, and the app's list of words leaves it as written
  PORTAL.kpiHost.ownTitle = function (nd) { var t = nd.querySelector(":scope > .panel-head h3, :scope > .panel-head h4"); if (t) { t.setAttribute("translate", "no"); nd._own = t.textContent; } };
  // the words of a page's data, for a place that lists its columns or its figures without drawing them; with no key, of every page made in this visit
  PORTAL.kpiHost.words = function (key) {
    if (key) return (BLOCKS[key] && BLOCKS[key].o.mine) || function () { return null; };
    return { has: function (s) { return Object.keys(BLOCKS).some(function (k) { var m = BLOCKS[k].o.mine; return !!m && m().has(s); }); } };
  };
  PORTAL.kpiHost.ownData = function (nd, d) { var W = null, D = PORTAL.kpiHost.described; return PORTAL.kpiHost.own(nd, function () { return W || (W = mineOf(Object.assign({ title: d.title, names: function (k) { return d.dims[k]; } }, D(d)), (d.labels || {}).month)); }); };      // a place that shows a data set as it is read from a file
  function mineOf(o, day) {      // `day`: the column of days by its own name, where a person named it otherwise than Month
    var W = new Set(), put = function (s) { if (s != null && s !== "") W.add(String(s)); }, lab = function (l) { put(l); put(PORTAL.exact.word(l)); };
    put(o.title); o.DIMS.forEach(function (d) { lab(d.label); put(d.many); (o.names(d.key) || []).forEach(put); });
    Object.keys(o.measures).forEach(function (k) { var m = o.measures[k]; if (k === "rows" && !m.things) return; lab(m.label); put(m.one); put(m.many); });
    if (day && !/^month$/i.test(day)) lab(day); return W;
  }
  PORTAL.kpiHost.page = function (o) {
    if (!PORTAL.widgets) return h("div", { cls: "empty", text: "This page cannot be shown here." });
    var D = o.data, C = {};
    if (D) { D.cols.forEach(function (n, i) { C[n] = i; }); o.items = D.rows; o.names = function (dim) { return D.dims[dim] || []; }; o.val = function (r, dim) { return r[C[dim]]; }; }
    var W0 = null, mine = function () { return W0 || (W0 = mineOf(o)); };
    if (PORTAL.kpiLiveOf().waking !== o.key) PORTAL.kpiHost.own(o.root, mine);      // (a page made ready unseen has no root of its own)
    var ST = PORTAL.kpiHost.state(o.key, { of: function (r, dim) { return of(r, dim); }, name: function (dim, k) { return name(dim, k); }, find: function (dim, nm) { if (!DIM[dim]) return null; var i = ownOf(dim, nm); if (i != null) return i; if (dim === "month") return /^\d{4}-\d\d$/.test(nm) && mayBe() ? nm : null; return nm === "" ? o.names(dim).indexOf("Not given") : mayBe() ? PORTAL.filters.AWAY + nm : -1; },
      raw: function (dim, k) { if (dim === "month") return k == null ? "" : String(k); var a = PORTAL.filters.away(k), v = o.names(dim)[k]; return a !== null ? a : v == null ? "" : String(v); }, val: function (r, m, x) { return amount(r, m, x); }, knows: function (k, v) { return PORTAL.filters.figure(v) ? !!FIG[k] : !!DIM[k] && PORTAL.filters.timed(v) === (k === "month") && (!PORTAL.filters.daily(v) || dated1()); } });      // the one filter state (step AF-C)
    var DIMS = o.DIMS.slice(), DIM = {}, months = {}, words = o.words || ["record", "records"], SV = PORTAL.saved, skey = o.key;      // its filters are kept under its own key (step FX14)
    if (o.month) { o.items.forEach(function (r) { var m = o.month(r); if (m) months[m] = 1; }); DIMS.unshift({ key: "month", label: "Month", many: "months", month: true }); }
    DIMS.forEach(function (d) { DIM[d.key] = d; });
    var MS = Object.keys(months).sort();
    // the figures a filter may stand on (step FL1): those a line holds itself, never one joined from elsewhere or counted
    var FIGS = Object.keys(o.measures).filter(function (k) { var m = o.measures[k]; return k !== "rows" && !DIM[k] && typeof m.of === "function" && !m.ids && !m.distinct; }).map(function (k) { return { key: k, label: o.measures[k].label, many: o.measures[k].many, figure: true }; }), FIG = {};
    FIGS.forEach(function (d) { FIG[d.key] = d; });
    // the day of a line, where the page's date holds its days (step FL2, the point B25): what a filter from one day to another asks
    function dated1() { return !!(o.month && o.days && o.days.month != null); }
    function dayOf1(r) { var v = r[o.days.month]; return typeof v === "number" ? v : null; }
    function newest1() { return dated1() ? PORTAL.kpiHost.newest(o.items, dayOf1, "month") : ""; }
    function amount(r, m, x) { if (m === "month") return dated1() ? PORTAL.kpiHost.dayIn(dayOf1(r), o.month(r), x) : null; var v = FIG[m] ? o.measures[m].of(r) : null; return Array.isArray(v) ? (v[1] ? v[0] / v[1] : null) : typeof v === "number" ? v : null; }
    function byKey() { return Object.keys(o.measures).filter(function (x) { return FIG[x] && !o.measures[x].avg; })[0] || ""; }
    function byOf(k) { var ms = o.measures, m = ms[k] || ms[Object.keys(ms).filter(function (x) { return FIG[x] && !ms[x].avg; })[0]]; return m && !m.avg && typeof m.of === "function" ? m : null; }
    function settle(V) {
      (V || ST).settle({ months: function () { return MS; }, now: PORTAL.kpiHost.present(), top: newest1(), today: PORTAL.kpiHost.today(), names: function (k) { return o.names(k).map(function (v) { return v == null ? "" : String(v); }); }, rows: o.items, val: amount, by: function (k) { var m = byOf(k); return m ? function (r) { return m.of(r) || 0; } : function () { return 1; }; } });
    }
    // a rule in words: a time says its months too in its chip (`long`)
    function says(k, v, long, T) {
      var dy = PORTAL.filters.daily(v), sw = function (t) { return PORTAL.sources.dayWords(typeof t === "string" ? PORTAL.filters.dayNo(t) : t); }, sd = dy && v.last && !v.in && long ? PORTAL.filters.stretch(v, newest1(), PORTAL.kpiHost.today()) : null, s = !dy && v.last && !v.in && long ? PORTAL.filters.span(v, MS, PORTAL.kpiHost.present()) : null;
      return PORTAL.filters.says(v, { month: monYear, day: sw, old: dy && newest1() < PORTAL.kpiHost.today(), num: function (n) { return n.toLocaleString("en-US", { maximumFractionDigits: 6 }); }, by: function (m) { return FIG[m] ? FIG[m].label : ""; }, kept: (T || ST.T || {})[k] }) + (s ? " (" + monYear(s[0]) + (s[1] > s[0] ? " to " + monYear(s[1]) : "") + ")" : sd ? " (" + sw(sd[0]) + (sd[1] > sd[0] ? " to " + sw(sd[1]) : "") + ")" : "");
    }
    // figures that were changed in place (a data set of the reader's own): a filter that is on keeps the same names, whatever
    // place they have in the new list; a name that is gone is let go
    if (ST.renew && ST.nm && o.names) {
      var was = ST.nm, F2 = {};
      Object.keys(ST.F).forEach(function (k) { var set = {}; Object.keys(ST.F[k]).forEach(function (v) { var nm = k === "month" ? v : (was(k) || [])[v], i; if (!DIM[k]) { if (nm != null && nm !== "") (ST.lost = ST.lost || []).push(k === "month" ? monYear(nm) : String(nm)); } /* its column is gone (step HF9, point F408) */ else if (k === "month") { set[v] = 1; } else { if (PORTAL.filters.away(v) !== null) { set[v] = 1; return; } i = o.names(k).indexOf(nm); if (i >= 0) set[i] = 1; else if (nm != null) set[PORTAL.filters.AWAY + nm] = 1; /* gone from here: `tidyAway` asks whether another source has it */ } }); if (Object.keys(set).length) F2[k] = set; });
      ST.F = F2;
    }
    ST.renew = false; if (o.names) ST.nm = o.names;
    function of(r, dim) { return dim === "month" ? o.month(r) || "" : o.val(r, dim); }
    function name(dim, k) { if (dim === "month") return k ? monYear(k) : "Not given"; var l = o.names(dim), a = PORTAL.filters.away(k); return a !== null ? PORTAL.filters.called(a) : PORTAL.filters.called(l[k], l); }
    // ---- whose name a chosen name is (step FL1b; the reviewer's findings 6 and 8): asked of what each source has, never of what a list shows just now.
    // `ownOf`: this source's member of that name, or null; `others`: the other sources whose charts stand on this dashboard, as their engines say their
    // filters; `mayBe`: there may be such a source. `tidyAway`, before anything is counted: a chosen name this source does not have is only another's
    // (it stands behind AWAY); once this source has it (a newer file) it is its own member; one no source has is let go, never while one is being read
    // (`sheet` given: the name is another source's, met as it is drawn, by the figure where one of the two columns is named as its sheet shows: PORTAL.names.meet; a name kept here is this source's alone)
    function ownOf(dim, nm, sheet) { if (dim === "month") return months[nm] ? nm : null; var i = sheet === undefined || !PORTAL.names ? o.names(dim).indexOf(nm) : PORTAL.names.meet(o.names(dim), nm, (DIM[dim] || {}).sheet, sheet)[0]; return i === undefined || i < 0 ? null : i; }
    function mayBe() { return !K || !K.board || !K.board.farTiles || K.board.farTiles().length > 0; }
    function others() {
      var seen = {}, out = [], L = PORTAL.kpiLiveOf(), SP = PORTAL.shell && PORTAL.shell.pages; out.wait = false;
      (K && K.board && K.board.farTiles ? K.board.farTiles() : []).forEach(function (q) {
        if (seen[q.from]) return; seen[q.from] = 1; var e = L.eng[q.from] || null, id = /^page-([a-z0-9]{4,12})$/.exec(q.from); if (!e && !L.waking) { try { e = PORTAL.farWake(q.from); } catch (x) { e = null; } }
        if (e && e.filt) out.push(e.filt(null)); else if (L.waking || (id && SP && SP.state && SP.state(id[1]) === "reading")) out.wait = true;
      }); return out;
    }
    function tidyAway() {
      ST.wait9 = false; if (ST.trim) trimmed(); var AW = PORTAL.filters.away, of9 = Object.keys(ST.F).filter(function (k) { return DIM[k] && !ST.W[k] && Object.keys(ST.F[k]).some(function (v) { return k === "month" ? !months[v] : AW(v) !== null; }); }); if (!of9.length) return;
      var fls = others(); of9.forEach(function (k) {
        var set = {}; Object.keys(ST.F[k]).forEach(function (v) {
          var nm = k === "month" ? v : AW(v), i; if (nm === null) { set[v] = 1; return; } i = ownOf(k, nm); if (i != null) { set[i] = 1; return; }
          if (fls.some(function (fl) { var d = fl.dims.filter(function (y) { return String(y.label).toLowerCase() === String(DIM[k].label).toLowerCase(); })[0]; return !!d && fl.has(d.key, nm); })) set[v] = 1; else if (fls.wait) { set[v] = 1; ST.wait9 = true; } else (ST.lost = ST.lost || []).push(k === "month" ? monYear(nm) : nm);      // no source has it: let go, and said (step HF9, point F408)
        });
        if (Object.keys(set).length) ST.F[k] = set; else delete ST.F[k];
      });
    }
    // a filter that was on and names what this data no longer holds (its column gone with a newer file, or its value) is let go, and said as the page is drawn (step HF9, point F408), once `tidyAway` has asked whether another source of the page has it
    // the names a rule handed in ticks or leaves out ("all but Rome"), which no source has any more: taken out of it and said (step FL3)
    function trimmed() {
      var fls = null, wait = false; Object.keys(ST.W).forEach(function (k) {
        var v = ST.W[k], keep; if (!DIM[k] || !v.in) return; fls = fls || others(); if (fls.wait) { wait = true; return; }
        keep = v.in.filter(function (nm) { if (k === "month" ? months[nm] : nm === "" ? o.names(k).some(function (x) { return PORTAL.filters.bare(x) === ""; }) : ownOf(k, nm) != null) return true;
          if (fls.some(function (fl) { var d = fl.dims.filter(function (y) { return String(y.label).toLowerCase() === String(DIM[k].label).toLowerCase(); })[0]; return !!d && fl.has(d.key, nm); })) return true; (ST.lost = ST.lost || []).push(k === "month" ? monYear(nm) : nm); return false; });
        if (keep.length !== v.in.length) { v = JSON.parse(JSON.stringify(v)); if (keep.length) v.in = keep; else { delete v.in; delete v.not; } ST.put(k, v); }
      }); ST.trim = wait;
    }
    function sayLost() {
      var T = ST.tell || (ST.tell = { lost: [], miss: [], wait: 0 }); if (ST.lost) T.lost = T.lost.concat(ST.lost); if (ST.miss) T.miss = T.miss.concat(ST.miss); ST.lost = ST.miss = null; if ((!T.lost.length && !T.miss.length) || T.wait || !PORTAL.said || !PORTAL.said.say) return;
      T.wait = setTimeout(function () { var one = T.lost.filter(function (x, i, l) { return l.indexOf(x) === i; }), st9 = PORTAL.kpiLiveOf ? (PORTAL.kpiLiveOf().stayed || {})[o.key] : ""; ST.tell = null; PORTAL.said.say([one.length && typeof st9 === "string" ? st9 : "", one.length ? PORTAL.kpiHost.lostSaid(one) : "", PORTAL.kpiHost.missSaid(T.miss)].filter(Boolean).join(" "), { here: true, as: "dash" }); }, 900);      // with what the board said of its tiles, where both happened: one note
    }
    function values(dim) { return dim === "month" ? MS : o.names(dim).map(function (_, i) { return i; }); }
    function pass(r, skip) { return ST.pass(r, skip); }
    function toggle(dim, k) { ST.toggle(dim, k); draw(); }
    // a filter taken off the row of a dashboard with no file and brought back by Undo comes back as it stood
    function back9() {
      var G = ST.bgone, s = (PORTAL.kpiLive.shown || {})[o.key], now = Array.isArray(s) ? s : null; if (!G || (now && !G.d.every(function (k) { return now.indexOf(k) >= 0; }))) return;
      ST.bgone = null; ST.bf = ST.bf || {}; G.d.forEach(function (k) { var c = cut9(k), x = G.f[c[0]], y; if (!x) return; y = ST.bf[c[0]] || (ST.bf[c[0]] = { months: [], F: {} }); if (c[1] === "month") y.months = x.months || []; else if (x.F && x.F[c[1]]) y.F[c[1]] = x.F[c[1]]; }); FL9 = {};
    }
    function cut9(s) { var i = String(s).lastIndexOf("|"); return [String(s).slice(0, i), String(s).slice(i + 1)]; }
    function stateNow() {
      if (!o.none) return ST.now(false);
      var F = {}; Object.keys(ST.bf || {}).forEach(function (pg) { var x = ST.bf[pg]; if ((x.months || []).length) F[pg + "|month"] = x.months.slice(); Object.keys(x.F || {}).forEach(function (k) { F[pg + "|" + k] = x.F[k].slice(); }); }); return { months: [], F: F };      // a dashboard with no lines of its own: its charts' sources' (step FL1b)
    }
    function useSaved(sv) {
      if (!o.none) { ST.use(sv); return; }
      var f = {}, n = 0; Object.keys((sv && sv.F) || {}).forEach(function (k) { var c = cut9(k), l = sv.F[k], x; if (!c[0] || !Array.isArray(l) || !l.length) return; n++; x = f[c[0]] || (f[c[0]] = { months: [], F: {} }); if (c[1] === "month") x.months = l.map(String); else x.F[c[1]] = l.map(String); });
      ST.bf = n ? f : null; ST.bgone = null; FL9 = {};
    }
    if (!ST.init) {                                                  // the filters saved on this page, by name: a value that is gone is left out
      ST.init = true; if (SV && SV.carry) SV.carry(skey, function (k) { return !!DIM[k]; }); useSaved(SV && SV.first(skey)); ST.first9 = JSON.stringify(stateNow());
    }
    // ---- a view handed to the page as values: a link opened (step FL3, the point B35; PORTAL.viewlink). Its filters are put on before anything is counted, each on the column of its name; its tab, saved view and
    // controllers once the board stands (`landed`, the engine's `way`). What this dashboard does not have is said with what `tidyAway` finds gone
    var by9 = PORTAL.viewlink && PORTAL.kpiLiveOf().waking !== o.key ? PORTAL.viewlink.take(o.key) : null, go9 = by9 || (PORTAL.viewlink && PORTAL.kpiLiveOf().waking !== o.key ? leftOf() : null); if (by9) { ST.opened = ST.given9 = 1; ST.did9 = {}; } if (go9) handed(go9);
    // as it was left (step FL3, the point B34; PORTAL.leftAs): asked once, as the page is first opened in this visit; a chapter or a saved view chosen elsewhere, or a filter put on it from another page meanwhile, comes first
    function leftOf() {
      if (ST.opened) return null; ST.opened = 1; ST.did9 = {}; var B = PORTAL.shell && PORTAL.shell.bookmarks, C = PORTAL.chapters; if (!PORTAL.leftAs || (C && C.first && C.first(o.key)) || (B && B.engine && B.engine(o.key)) || ST.first9 !== JSON.stringify(stateNow())) { ST.given9 = PORTAL.leftAs ? 1 : 0; return null; } ST.given9 = 0;
      var l = PORTAL.leftAs.read(o.key); PORTAL.leftAs.stands(o.key, l); if (l) l.d.split("").forEach(function (k) { ST.did9[k] = 1; }); if (l && !ST.did9.f) { delete l.v.f; delete l.v.l; } return l && l.v;      // filters nobody changed by hand are the dashboard's own: it opens with those it has by now
    }
    // what a person changed here, kept for the next opening: a part of what shows (`f` its filters, `t` the tab, `w` the saved view, `c` the controllers) that is other than as the page
    // opened, or was left before; a filter pressed leaves a filter, never which view showed. A view chosen brings its filters; the "My view" the page makes by itself as a tile is moved or taken away is none, and says nothing of filters. Those a link, a chapter or another page gave the dashboard (`given9`) go along with the first thing changed here. Beside it a print of the dashboard's own arrangement: where that is
    // another by the next visit, its tab and view are not put over it (`wayPut`); worked out only as something is left, and once more as the page is (`going`). Not while the show's handle of time or a chapter holds the filters.
    // A step is only looked at (decision 10170): while the filters or the tab stand as a step laid them, the reader's own as they were before it are what is left; the first change by hand after it is the reader's again
    function readersOwn(v) {
      var S = PORTAL.kpiLiveOf().eng[o.key].way.laid(), m = ST.mine9, J = function (x) { return JSON.stringify([x]); }, w = Object.assign({}, v), own = function (k) { if (m[k] === undefined) delete w[k]; else w[k] = m[k]; };
      if (S && S.n !== ST.lay9) { ST.lay9 = S.n; ST.layF = S.on ? J(v.f) : null; if (S.on) ST.layT = J(v.t); }
      if (m && ST.layF) { if (J(v.f) === ST.layF) ["f", "l"].forEach(own); else ST.layF = null; }
      if (m && ST.layT) { if (J(v.t) === ST.layT) own("t"); else ST.layT = null; }
      return (ST.mine9 = w);
    }
    function leaveAs(going) {
      var C = PORTAL.chapters, c = C && C.now ? C.now() : null, E = PORTAL.kpiLiveOf().eng[o.key], t, v, p, d; if (!LEFT.on && PORTAL.unsaved) { LEFT.on = 1; PORTAL.unsaved.leaving(leftNow); } if (!PORTAL.leftAs || !ST.opened || ST._tmWas || (c && c.from === o.key) || PORTAL.kpiLiveOf().waking || !E || !E.way) return;
      v = readersOwn(linkOf(true).v); t = JSON.stringify(Object.assign({}, v, { n: "" })); d = ST.did9; var new9 = false; if (ST.base9 === undefined) ST.base9 = v;
      ["f", "t", "w", "c"].forEach(function (k) { if (JSON.stringify(v[k]) !== JSON.stringify(ST.base9[k])) d[k] = new9 = 1; }); if ((new9 && ST.given9) || (v.w !== ST.base9.w && !E.way.own())) d.f = 1; p = Object.keys(d).length && (going === true || t !== ST.left9) ? E.way.print() : ST.print9;
      if (Object.keys(d).length && ST.left9 !== undefined && (t !== ST.left9 || p !== ST.print9)) PORTAL.leftAs.keep(o.key, { v: v, p: p, d: Object.keys(d).join("") }, ST.hand9 !== PORTAL.leftAs.hand());
      ST.left9 = t; ST.print9 = p; ST.hand9 = PORTAL.leftAs.hand();
    }
    function handed(v) {
      var f = v.f ? v.f.F : {}, F = {}, lb = function (k) { return v.l && Object.prototype.hasOwnProperty.call(v.l, k) ? v.l[k] : ""; }; ST.open = null; ST.pin = 0; ST.gone = null; ST.miss = []; ST.row9 = o.none ? Object.keys(f).map(function (k) { return [k, lb(k)]; }) : null;
      Object.keys(f).forEach(function (k) {
        if (o.none) { F[k] = f[k]; return; } var l = lb(k), L = DIMS.concat(FIGS), at = L.filter(function (d) { return d.key === k && (!l || d.label === l); })[0] || (l && L.filter(function (d) { return d.label === l && !!d.figure === PORTAL.filters.figure(f[k]); })[0]);
        if (at) F[at.key] = f[k]; else ST.miss.push(["filter", l || k]);
      });
      if (v.f) { useSaved({ months: [], F: F }); ST.trim = true; } if (typeof v.t === "string") PORTAL.kpiLiveOf().tab[o.key] = v.t;      // (what was left says no filters where none were changed; its tab is set before the first drawing, so its tiles alone are drawn)
    }
    function landed(v) {
      var L = PORTAL.kpiLiveOf(), E = L.eng[o.key], r = E && E.way ? E.way.put(v) : { miss: [], again: false }, row; ST.miss = (ST.miss || []).concat(r.miss); if (r.old && ST.did9) { delete ST.did9.t; delete ST.did9.w; }
      if (BF && ST.row9 && ST.row9.length) {      // a dashboard with no file of its own shows the filters of its row alone: one the link has on joins it for this visit
        row = rowOf().map(function (x) { return x.join("|"); }); var add = ST.row9.filter(function (x) { return row.indexOf(x[0]) < 0; }), no = add.filter(function (x) { return !BF.has(x[0]); }); add = add.filter(function (x) { return no.indexOf(x) < 0; });
        no.forEach(function (x) { ST.miss.push(["filter", x[1] || cut9(x[0])[1]]); }); if (add.length) { (L.shown = L.shown || {})[o.key] = row.concat(add.map(function (x) { return x[0]; })); r.again = true; }
      }
      ST.row9 = null; if (r.again) draw(true); else sayLost();
    }
    // what shows, as a link takes it along: { v: the values, says: the filters in words, names: does it hold a name a person gave }
    function linkOf(own) {
      var f = stateNow(), E = PORTAL.kpiLiveOf().eng[o.key], w = E && E.way ? E.way.now(own) : {}, l = {}, L = PORTAL.shell && PORTAL.shell.lang, stand = w.cs || [], named = !!(w.t || w.n) || stand.some(function (x) { return x[1]; });
      Object.keys(f.F).forEach(function (k) { var d = DIM[k] || FIG[k], x = f.F[k]; l[k] = o.none ? BF.label(k) : d ? d.label : ""; if ((o.none ? cut9(k)[1] : k) !== "month" && (Array.isArray(x) || x.in || x.begin || x.hold || x.lack)) named = true; });
      var v9 = PORTAL.viewlink.clean({ f: f, l: l, t: w.t, w: w.w, n: w.n, c: w.c }); return own ? { v: v9 } : { v: v9, says: o.none ? BF.told().map(function (x) { return x[1] + ": " + x[2]; }) : onSaid(), stand: stand.map(function (x) { return L && L.t ? L.t(x[0], o.root) : x[0]; }), names: named };
    }
    var box = ST.box || (ST.box = h("div", { cls: "team kpg" }));
    function offered() { return o.shown ? DIMS.filter(function (d) { return d.month || o.shown.indexOf(d.key) >= 0; }) : DIMS; }
    // ---- what a filter reaches (step FL1b, points B30 and B31): a chart of another source stands under this dashboard's filters by the
    // column's name (PORTAL.kpiHost.overs, asked as such a tile is drawn); a filter's open list says how many tiles it reaches, and those
    // stand in a light frame while it is open, and for a moment after a press on a mark. A dashboard with no file of its own has the
    // slides' one bar over its charts' sources: the columns two sources share, else the first source's
    var BF = null, FL9 = {}, FLT = 0;
    // its row is kept as any dashboard's (which filters show: the view's `shown`; what is chosen: the view's filters), each named "<page>|<column>"
    function rowOf() {
      var s = (PORTAL.kpiLive.shown || {})[o.key]; if (Array.isArray(s)) return s.map(cut9);
      var at = {}, l = [], seen = {}; (K && K.board && K.board.farTiles ? K.board.farTiles() : []).forEach(function (q) { if (seen[q.from]) return; seen[q.from] = 1; var e = null; try { e = PORTAL.farWake(q.from); } catch (x) { e = null; } if (e && e.filt) e.filt(null).dims.forEach(function (d) { var n = String(d.label).toLowerCase(); if (at[n]) at[n].n++; else l.push(at[n] = { n: 1, d: [q.from, d.key] }); }); });
      var two = l.filter(function (x) { return x.n > 1; }); return (two.length ? two : l).slice(0, 5).map(function (x) { return x.d; });
    }
    if (o.none) BF = PORTAL.kpiHost.slideFilt({ edit: true, wide: true, pre: "kp-", said: "Filters", lost: function (l) { ST.lost = (ST.lost || []).concat(l); }, lenses: function () { return FL9; }, objs: function () { return K && K.board && K.board.farTiles ? K.board.farTiles() : []; }, draw: function () { draw(); }, note: note,
      keep: function (n) {
        var d = (n ? n.d : []).map(function (x) { return x.join("|"); }), was = rowOf().map(function (x) { return x.join("|"); }), E = PORTAL.kpiLive.eng[o.key], off = was.filter(function (x) { return d.indexOf(x) < 0; }), before = ST.bf || {}; ST.bf = n && n.f || null;
        ST.bgone = off.length ? { d: off, f: before } : null;      // taken off the row by its ×: its choice comes back with the notice's Undo, as on every dashboard
        if (d.join() !== was.join() && E && E.shown) E.shown(d);
      },
      pf: function () { var d = rowOf(); return d.length ? { d: d, f: ST.bf || undefined } : null; } });
    function reach(d) { return K && K.board && K.board.reach ? K.board.reach(String(d.label).toLowerCase(), BF ? "" : d.key) : null; }
    function note(d) { var r = reach(d); return r && r.of ? [h("p", { cls: "fl-reach", role: "status", text: r.n === r.of ? "Reaches every tile." : "Reaches " + r.n + " of " + r.of + " tiles. Not: " + r.not.slice(0, 4).join(", ") + (r.not.length > 4 ? " \u2026" : "") + "." })] : []; }
    function frames(ds) { var L = ds.map(reach).filter(function (r) { return r && r.of; }); if (!L.length) return; Array.prototype.forEach.call(box.querySelectorAll(".wg-grid > [data-wg]"), function (n) { var id = n.getAttribute("data-wg"); if (id in L[0].ids) n.setAttribute("data-rch", L.some(function (r) { return r.ids[id]; }) ? "1" : "0"); }); }
    function held9(d) { if (!d) return; frames([d]); setTimeout(function () { if (ST.open === d.key || (BF && BF.openD())) frames([d]); }, 600); }      // (a tile below the fold draws a moment later)
    function flash(ds) { frames(ds); setTimeout(function () { frames(ds); }, 120); clearTimeout(FLT); FLT = setTimeout(function () { Array.prototype.forEach.call(box.querySelectorAll("[data-rch]"), function (n) { if (!ST.open && !(BF && BF.open())) n.removeAttribute("data-rch"); }); }, 1200); }
    if (PORTAL.figs) PORTAL.figs.under = function (from, e, ask, bare) {      // a figure in words (PORTAL.figs.now) of another source, on the dashboard that shows
      var k = String(location.hash).slice(1).split(/[?\/]/)[0], O = PORTAL.kpiHost.overs[k], sp = O && k !== from && e.under ? O.spec() : null; if (bare && e.under) sp = Object.assign({ by: {} }, sp, { bare: 1 }); return sp ? e.under(sp, ask) : ask();
    };
    PORTAL.kpiHost.overs = PORTAL.kpiHost.overs || {}; PORTAL.kpiHost.overs[o.key] = {
      // the filters that are on, by their columns' names, for a tile of another source to say which of them do not reach it (`fig`: one on a figure; `says`: what it stands on; `month`: words of the app)
      on: function () {
        if (!filtOn()) return []; if (BF) return BF.told().map(function (x) { return { label: x[1], says: x[2], month: x[0] === "~month" }; });
        return DIMS.concat(FIGS).filter(function (d) { return ST.W[d.key] || ST.F[d.key]; }).map(function (d) { return { label: d.label, fig: !!d.figure, month: !!d.month, says: ST.W[d.key] ? says(d.key, ST.W[d.key]) : Object.keys(ST.F[d.key]).map(function (v) { return name(d.key, v); }).join(", ") }; });
      },
      // the rows of one of its sources came in: the bar of a dashboard with no file of its own may offer more, and is drawn again with the page
      came: function () { if (!box.isConnected) return false; if (!BF) { if (!ST.wait9) return false; draw(); return true; /* a chosen name waited for this source: is it one of its own? */ } var n = BF.any() ? 1 : 0, was = !!box.querySelector(".sf-bar, .fl-phone"); if (!n || was) return false; draw(); return true; },
      // under a filter of days, its very days (step FL2): never this week counted from another source's own newest day, nor the whole months it touches
      spec: function () {
        var daysNow = function () { var x = ST.X.month, v = {}; if (isFinite(x.lo)) v.from = PORTAL.kpiHost.iso(x.lo); if (isFinite(x.hi)) v.to = PORTAL.kpiHost.iso(x.hi); if (ST.W.month.in) v.in = ST.W.month.in.slice(); return v; };
        if (!filtOn()) return null; if (BF) return { by: BF.by(), sheet: BF.sheets(), take: function (l) { if (!BF.take(l)) return false; flash(l.map(function (p) { return { label: p[0], key: "" }; })); return true; } };
        var by = {}; DIMS.forEach(function (d) { var k = d.key, W = ST.W[k], F = ST.F[k]; if (W && ((!W.top && !d.month) || (d.month && ST.X.month))) by[String(d.label).toLowerCase()] = d.month ? daysNow() : W; else if (W || F) by[String(d.label).toLowerCase()] = Object.keys(F || {}).map(function (v) { return d.month ? v : ST.a.raw(k, v); }); });
        return { by: by, sheet: DIMS.reduce(function (m, d) { if (d.sheet) m[String(d.label).toLowerCase()] = 1; return m; }, {}), take: function (l) {
          var to = l.map(function (p) { var d = DIMS.filter(function (x) { return String(x.label).toLowerCase() === p[0]; })[0], v = !d ? null : p[2] === undefined || d.month ? ST.a.find(d.key, p[1]) : ownOf(d.key, p[1], p[2]); return v == null || v === -1 ? null : [d.key, v]; });
          if (!to.length || to.indexOf(null) >= 0) return false; ST.choose(to); draw(); flash(to.map(function (p) { return DIM[p[0]]; })); return true;
        } };
      }
    };
    function filters(at) {      // `at`: the filters of the line that stays in sight, else the row's own
      return PORTAL.kpiHost.filters({ pin: !!at, canSet: true, set: at ? function (l) { at.forEach(function (d) { if (l.indexOf(d) < 0) { ST.gone = null; ST.drop(d.key); if (ST.open === d.key) shut(); } }); draw(); } : null,
        note: note, dims: at || offered(), all: at || DIMS.concat(FIGS), key: o.key, pre: at ? "kp-p-" : "kp-", F: ST.F, open: at ? (ST.pin && !PORTAL.kpiHost.phone() ? ST.open : null) : ST.pin && !PORTAL.kpiHost.phone() ? null : ST.open, q: ST.q, name: name,
        text: function (d) { return ST.W[d.key] ? says(d.key, ST.W[d.key]) : null; }, lit: function (d) { return ST.W[d.key] ? true : null; }, on: ST.on, drop: function (k) { ST.gone = { k: k, v: ST.kept(k) }; ST.drop(k); }, ways: ways, opens: function (d, still) { shut(); ST.gone = null; if (!still) ST.open = d.key; },
        // only what the other filters leave is offered; a ticked value always stays, so it can be unticked
        list: function (d) {
          var tot = {}; o.items.forEach(function (r) { if (pass(r, d.key)) { var v = of(r, d.key); tot[v] = (tot[v] || 0) + 1; } });
          var list = values(d.key).map(function (v) { return [v, tot[v] || 0]; }).filter(function (x) { return x[1] > 0 || (ST.F[d.key] && ST.F[d.key][x[0]]); });
          if (!d.month) list.sort(function (a, b) { return b[1] - a[1] || a[0] - b[0]; }); PORTAL.kpiHost.byOwn(list, d, function (k) { return ST.a.raw(d.key, k); });
          var far = others(); return far.length ? PORTAL.kpiHost.alsoIn(list, function (k) { return ST.a.raw(d.key, k); }, function (nm, sheet) { return ownOf(d.key, nm, sheet); }, far, d.label, !!d.month) : list;
        },
        press: function (d) { var on = ST.open === d.key; shut(); ST.open = on ? null : d.key; ST.pin = at && !on ? 1 : 0; draw(); }, type: function (v) { ST.q = v; },
        toggle: toggle, clear: function (d) { ST.not = 0; ST.drop(d.key); draw(); }, done: function () { shut(); draw(); } });
    }
    // the filter's list as it shuts: what is typed and not yet put on is put on, and what it kept for itself is let go
    function shut() { var w = ST.wy; ST.wy = null; ST.shut = 1; try { if (w) w.flush(); } finally { ST.shut = 0; } ST.open = null; ST.pin = 0; ST.q = ""; ST.wk = null; ST.not = 0; }
    // rows of the panel in a filter's list wear the panel's own look, which stands on the document: they stand there, lent into the list by
    // a slot, as the cards of Create a chart do; on a phone the list is a sheet of the document already
    function lent(nodes, at, wide) {
      var host = o.root && o.root.host; if (!nodes.length || !host || (PORTAL.kpiHost.phone() && PORTAL.phoneSheet)) return nodes;
      var w = h("div", { cls: "fw", slot: "fw-" + at }, nodes); host.appendChild(w); return [h("slot", { name: "fw-" + at, cls: wide ? "fw-wide" : null })];
    }
    function unlent() { var host = o.root && o.root.host; if (host) Array.prototype.forEach.call(host.querySelectorAll(":scope > .fw"), function (n) { n.remove(); }); }
    // what stands over and under a filter's ticks: the ready choices of a time, the conditions of words, the ends of a figure
    function ways(d, list) {
      if (!PORTAL.filterways) { PORTAL.late.ask("shell-filterways", function () { if (ST.open && box.isConnected) draw(); }); return null; }
      ST.wk = ST.wk || {}; var K = ST.wk, m = byOf("");
      ST.wy = PORTAL.filterways.of({ id: "kp-w-", kind: d.month ? (dated1() ? "day" : "month") : d.figure ? "figure" : "word", keep: K, months: MS, now: d.month && dated1() ? PORTAL.kpiHost.today() : PORTAL.kpiHost.present(), top: d.month ? newest1() : "", day: function (t) { return PORTAL.sources.dayWords(PORTAL.filters.dayNo(t)); }, month: monYear, by: m ? m.label : words[1], empties: !d.month && !d.figure && o.names(d.key).some(function (n) { return PORTAL.filters.bare(n) === ""; }),
        get: function () { return ST.kept(d.key); }, put: function (v) { ST.not = K.not && !(PORTAL.filters.rule(v) && v.not) ? 1 : 0; ST.put(d.key, v); if (!ST.shut) draw(); }, root: function () { return document; } });
      return { above: lent(ST.wy.above, "a", d.month && dated1()), below: lent(ST.wy.below, "b") };
    }
    function chips(n) {
      return PORTAL.kpiHost.chips({ count: counted(n), F: ST.F, W: ST.W, says: function (k, v) { return says(k, v, true); }, drop: function (k) { ST.drop(k); draw(); }, label: function (k) { return (DIM[k] || FIG[k]).label; }, name: name, toggle: toggle,
        none: "Showing every " + words[0] + ".", clear: clearAll });
    }
    // the line that stays in sight once the chips have scrolled away (step FL3, the point B36): the filters that are on, and the one whose list is open there
    function pinned(n, after) {
      if (o.none ? !BF : !filtOn() && !Object.keys(ST.F).length && !Object.keys(ST.W).length) return null;
      var on = o.none ? null : DIMS.concat(FIGS).filter(function (d) { return ST.W[d.key] || ST.F[d.key] || (ST.pin && ST.open === d.key); });
      return PORTAL.kpiHost.pinned({ bar: o.none ? BF.pin() : on.length ? filters(on) : null, after: after, held: o.none ? BF.pinHeld() : !!(ST.pin && ST.open), count: o.none ? "" : counted(n), clear: o.none ? function () { BF.clear(); } : clearAll });
    }
    function counted(n) { return n < o.items.length ? n.toLocaleString("en-US") + " of " + o.items.length.toLocaleString("en-US") + " " + words[1] : ""; }
    function clearAll() { shut(); ST.gone = null; ST.none(); draw(); }
    // how many rows are left, once the board stands: what its controllers leave too, also where no filter is on (step FL3: a dashboard that comes back with a controller where it was left said "Showing every row.")
    function tally() {
      var l = K.board.rows ? K.board.rows() : null, t = l ? counted(l.length) : "", n = box.querySelector(":scope > .xp-line > .chips"), s = n && n.querySelector(":scope > span"), p = box.querySelector(".xp-pinl > .chipn"); if (!t || !n) return;
      if (n.classList.contains("chips-none")) { n.classList.remove("chips-none"); s.className = "chipn"; } if (s) s.textContent = t; else n.appendChild(h("span", { cls: "chipn", text: t })); if (p) p.textContent = t;
    }
    // the period its figures cover, as the pages of lib/explore.js say it: the months chosen where the page is filtered by month (step
    // FX13; until then a figure of October alone said "Jan 2026 to Oct 2026"), else every month of the data
    function periodSaid() {
      var x = ST.X.month, S = PORTAL.sources, lo, hi; if (!x || !MS.length) return PORTAL.kpiHost.period(MS, ST.F.month);
      lo = Math.max(x.lo, S.firstDay(MS[0])); hi = Math.min(Math.floor(x.hi), PORTAL.filters.dayNo(newest1())); return S.dayWords(lo) + (hi > lo ? " to " + S.dayWords(hi) : "");      // under a filter of days, those days (step FL2)
    }
    // what is filtered, as a presentation file's slide says it (step FX13): the chips' own words without the cross that takes one off, in
    // the language in use; it stands on that slide alone (styles/portal.css, `.xp-said`)
    function onSaid() {
      var L = PORTAL.shell && PORTAL.shell.lang, out = [], put = function (w) { var t = w + "  ✕"; out.push((L && L.t ? L.t(t, o.root) : t).replace(/\s*✕$/, "")); };
      Object.keys(ST.W).forEach(function (k) { put((DIM[k] || FIG[k]).label + ": " + says(k, ST.W[k], true)); }); Object.keys(ST.F).forEach(function (k) { if (!ST.W[k]) Object.keys(ST.F[k]).forEach(function (ix) { put(DIM[k].label + ": " + name(k, ix)); }); }); return out;
    }
    function filtSaid() {
      var out = onSaid(); return out.length ? h("p", { cls: "cap xp-said", translate: "no", "aria-hidden": "true", text: out.join(" \u00b7 ") }) : null;
    }
    var measures = o.measures, mk = Object.keys(measures), built = null, own = {};
    if (!o.standard) {      // a page from a file (observation 114): the map on its column of countries, the what-if's two sliders it picks
      own.country = PORTAL.atlas ? PORTAL.atlas.column(o.DIMS, o.names) : "";
      own.levers = "pick";
    }
    if (!o.standard) {      // with no standard list of its own, the page is built at once from its description (auto, above), or as its template says
      var desc = { key: o.key, measures: measures, months: MS.length, rows: o.items.length, dims: o.DIMS.map(function (d) { var n = (o.names(d.key) || []).length; return { key: d.key, label: d.label, n: n, late: PORTAL.inserts.late(n, o.items.length) }; }) };
      ST.R = roles(desc);
      // an empty dashboard (step OL-SD, decision 2700): a page with no column opens with no tile, nothing is built for it
      if (o.none) built = { items: [], lead: mk, why: [] };
      if (!built) built = o.charts ? picked(desc, o.charts) : null;      // the charts picked in Bring your figures (plan step U10), in their order
      if (!built) built = o.tpl ? fill(desc, o.tpl) : null;
      if (!built) { built = auto(desc); if (o.tpl) built.why.unshift("The template \u201c" + o.tpl.name + "\u201d found nothing it can show in these figures, so the dashboard was built by the standard rules."); }
      mk = built.lead; ST.why = built.why;
    }
    var K = PORTAL.kpiHost.block({ root: o.root, ctx: o.ctx, view: o.view, key: o.key, mine: mine, title: o.title, money: o.money, items: o.items, lines: o.lines, DIMS: o.DIMS, names: o.names, val: o.val, month: o.month, monthName: o.monthName, called: o.called, days: o.days, months: (o.table || {}).months, summed: o.summed, stamp: o.stamp, filt: function () { return PORTAL.kpiHost.shownOf(o.key, offered(), DIMS); }, measures: measures, levers: own.levers, country: own.country,
      first: o.first || (o.DIMS.length ? { form: "bars", m: mk[0], dims: [o.DIMS[0].key], size: "w6" } : { form: "columns", m: mk[0], dims: ["month"], size: "w6" }), F: function () { return ST.F; }, X: function () { return ST.X; },
      // a member is lit where it was pressed or ticked, never for passing a rule (step FL1)
      picks: function (dim, ix) { var v = ST.W[dim]; return v ? !v.not && !!v.in && ST.on(dim, ix) : !!(ST.F[dim] && ST.F[dim][ix]); }, ruled: function (V) {
        var R = V || ST, l = Object.keys(R.W).map(function (k) { return [k, (DIM[k] || FIG[k]).label, says(k, R.W[k], true, R.T), says(k, R.W[k], false, R.T)]; }); if (V) return l;
        // what the file's own lines cannot say (step FL1b): a name only another source has, and the filters of a dashboard with no lines of its own
        Object.keys(ST.F).forEach(function (k) { var ks = Object.keys(ST.F[k]); if (!ST.W[k] && ks.some(function (v) { return k === "month" ? !months[v] : PORTAL.filters.away(v) !== null; })) { var t = ks.map(function (v) { return name(k, v); }).join(", "); l.push([k, DIM[k].label, t, t]); } });
        return BF ? l.concat(BF.told()) : l;
      }, bar: BF ? function () { return BF.row(); } : null, rules: function (k) { return !!ST.W[k]; },
      // what ranks among the filters, for a downloaded page, which holds the rows before it and ranks them itself: { column: rule }, or null
      ranks: function (V) { var out = {}, n = 0, W = (V || ST).W; Object.keys(W).forEach(function (k) { var v = W[k]; if (v.top) { out[k] = { top: v.top, by: v.by && FIG[v.by] ? v.by : byKey() }; n++; } else if (v.most || v.over) { out[k] = v.most ? { most: v.most } : { over: 1 }; n++; } }); return n ? out : null; }, before: function () { return { F: ST.F0 || ST.F, X: ST.X0 || ST.X }; }, amount: amount,
      // a view a step keeps ({ months, F }), settled by the page's own rule beside the page's filters, for a downloaded page (step SW2, F707)
      viewed: function (f) { var V = PORTAL.kpiHost.state(null, ST.a); V.use(f); settle(V); return V; }, choose: function (pairs) { ST.choose(pairs); draw(); flash(pairs.map(function (p) { return DIM[p[0]]; }).filter(Boolean)); }, monthPicked: function (m) { return !!(ST.F.month && ST.F.month[m]); },
      draw: function () { draw(); }, panel: o.panel || function (cls, title, cap, body, controls) {
        return h("section", { cls: "panel " + (cls || "") }, [h("div", { cls: "panel-head" }, [h("div", {}, [h("h3", { text: title }), cap ? h("p", { cls: "cap", text: cap }) : null]), controls ? h("div", { cls: "ctl" }, controls) : null]), body]); },
      span: function () { return MS; }, rangeText: function () { return o.rangeText ? o.rangeText() : periodSaid(); } });
    // With no standard list of its own, a page opens with the standard set made from its description: a figure per measure,
    // the first measure by month where there are months, then by each of its first dimensions.
    function standard(rows) {
      if (o.standard) return o.standard.map(function (s) { return s.draw ? { id: s.id, name: s.name, size: s.size, draw: function () { return s.draw(rows); } } : s; });
      return built.items;
    }
    function filtOn() { return PORTAL.kpiHost.filtOn("dashboards"); }
    function filtText() { return Object.keys(ST.F).sort().map(function (k) { return k + ":" + Object.keys(ST.F[k]).sort().join(","); }).join(";") + Object.keys(ST.X).sort().map(function (k) { var x = ST.X[k]; return ";" + k + ">" + x.lo + ">" + x.hi + ">" + x.gt; }).join(""); }      // what is filtered, as one text: the same filters, the same list of lines (step SP3)
    // a draw asked while this page is drawing is left to the draw under way, which ends with the page whole (observation 360: a live tile
    // of another dashboard woke its page, which showed this page again; the page stood once per live tile, eight on a dashboard of seven).
    // A page that does not show is drawn when it shows (step SP2, observation 476, cause 9): made ready for a figure of it shown elsewhere
    // (`LIVE.waking`, PORTAL.farWake), or filtered there by a click on one of its charts, it takes in its lines and its arrangement alone
    // (`readyNow`), and the board is left to the page's own opening
    function draw(first) {
      if (ST.drawing) return;
      ST.drawing = true;
      try { if (PORTAL.kpiLiveOf().waking === o.key || (first !== true && !box.isConnected)) readyNow(); else drawNow(); } finally { ST.drawing = false; }
    }
    function setSaved(sv) { shut(); ST.gone = null; useSaved(sv); draw(); }      // (a view put on says its own filters: nothing taken off before comes back)
    function readyNow() {
      tidyAway(); settle();
      var rows = o.items.filter(function (r) { return pass(r); });
      if (SV && SV.can) SV.board[o.key] = { key: skey, now: stateNow(), redraw: function () { draw(); }, set: setSaved };      // its filters, as its line says them where it shows
      K.show(rows, filtText()); if (rows.length || !o.items.length) K.board.ready(standard(rows));
      if (!ST.opened && !ST.seen9) { ST.seen9 = 1; ST.first9 = JSON.stringify(stateNow()); }      // as it opens by itself, before anybody pressed anything on it from another page (`leftOf`)
    }
    function drawNow() {
      // a filter taken off the row by its × and brought back by Undo comes back as it stood (step FL1): the row says it is there again
      var G = ST.gone; if (G && G.v && G.out && PORTAL.kpiHost.shownOf(o.key, offered(), DIMS.concat(FIGS)).some(function (d) { return d.key === G.k; })) { if (!ST.kept(G.k)) ST.put(G.k, G.v); ST.gone = null; } else if (G) G.out = 1;
      tidyAway(); sayLost(); settle();
      var rows = o.items.filter(function (r) { return pass(r); }), y = window.scrollY, kids = [];
      // the page shown is taken away first (plan step PF12 tried keeping the old page until the new one stood; a tile's idea previewed then
      // lost its drawing). Where its tiles stand is said to the engine before that, so a board drawn again here draws the tiles in view in
      // this task and those that stood wholly below the fold a moment later, at the height they stood (step CL8: the wait of plan step
      // PF12, which the built-in pages had)
      if (K.board.stood) K.board.stood();
      var held = stay(y);
      box.textContent = ""; unlent();
      var B9 = null; if (BF) { back9(); K.show(rows, filtText()); B9 = K.board(standard(rows)); }      // its row of filters is read from its tiles: the board first (step FL1b)
      kids.push(PORTAL.kpiHost.head(o.head ? o.head() : null, filtOn() ? (BF ? BF.bar() : filters()) : null, o.acts || null));      // the page's filter bar, while Page filters is on (the core engine's row `filt`; plan step OL1): the chips of what is filtered stay
      kids.push(h("div", { cls: "xp-line" }, [o.none ? (BF && filtOn() ? BF.line() : null) : chips(rows.length), o.none ? null : filtSaid(), SV ? SV.line(h, skey, stateNow(), function () { draw(); }, setSaved, o.key) : null]));
      var pin = pinned(rows.length, kids[kids.length - 1]); if (pin) kids.push(pin.el);
      if (!BF) K.show(rows, filtText());      // also none: what is downloaded holds what the filters leave, never the rows drawn before
      if (!rows.length && o.items.length && !(K.board.farTiles && K.board.farTiles().length)) kids.push(h("div", { cls: "empty", text: "Nothing matches this combination. Remove a filter to see the " + words[1] + " again." }));
      else kids.push(B9 || K.board(standard(rows)));
      if (o.stamp) { var at9 = PORTAL.stamp.draw(o.stamp(K.board), "fig-at"); if (at9) kids.push(at9); }      // when its figures were last brought in, at its foot (step GF1)
      kids.forEach(function (k) { box.appendChild(k); });
      if (ST.open) PORTAL.kpiHost.seek(box.querySelector(ST.pin ? "#kp-p-q" : "#kp-q"), ST.q.length);
      held9(ST.open ? DIM[ST.open] || FIG[ST.open] : BF ? BF.openD() : null);
      if (!o.none && (rows.length || !o.items.length)) tally();
      window.scrollTo(0, y); if (pin) pin.look(); held(); if (BF) sayLost(); if (ST.leave) ST.leave();
    }
    // the page stays where it was scrolled to as it is drawn again (step FL3): its head stands taller until its tabs and tools are put in their places, its
    // tiles lower until their charts are, and the browser, which holds what is in sight as something over it changes its height, moved a phone's page 80 up at
    // every drawing. So until they stand the browser holds nothing and the page does: a mark pressed on a tile stays where it is in the window (the tile, where its
    // mark is gone), else the tiles do, with what the head has grown by for good (a second line of chips) given back. A page shorter for a moment is not
    // left at its end: it goes back as its charts come in, as far as it is long enough (F745). A hand that scrolls meanwhile has its way
    function stay(y) {
      var de = document.documentElement, H = PRESS && PRESS.box === box && y > 0 && box.isConnected ? PRESS : null, was = [], last = y, RO = null, until = 0;
      var tile = function () { return Array.prototype.filter.call(box.querySelectorAll("[data-wg]"), function (n) { return n.getAttribute("data-wg") === H.id; })[0] || null; };
      var mark = function () { var t = H.mb && tile(); return t ? Array.prototype.filter.call(t.querySelectorAll("[data-mb]"), function (n) { return n.getAttribute("data-mb") === H.mb && n.getClientRects().length; })[0] || null : null; };
      var of = [mark, tile, function () { return box.querySelector(".wg-grid"); }], top = function (n) { return n ? n.getBoundingClientRect().top : null; };
      if (y > 0 && box.isConnected) was = of.map(function (f, i) { var n = i < 2 && !H ? null : f(), r = n && n.getBoundingClientRect(); return !r || (i < 2 ? r.bottom < 0 || r.top > window.innerHeight : r.top > 0) ? null : r.top; });
      if (ST.held) ST.held(); de.style.overflowAnchor = "none"; clearTimeout(ST.still);
      function off() { if (RO) RO.disconnect(); RO = null; until = 0; ["wheel", "touchmove", "keydown", "pointerdown"].forEach(function (k) { window.removeEventListener(k, off, true); }); if (ST.held === off) ST.held = null; }
      function put() {
        if (!until || !box.isConnected) return; if (window.scrollY !== last && window.scrollY < de.scrollHeight - window.innerHeight - 1) { off(); return; }      // somebody else scrolled it: a field brought into sight
        var to = y, i, n; for (i = 0; i < 3; i++) if (was[i] != null && (n = top(of[i]())) != null) { to = window.scrollY + n - was[i]; break; }
        if (Math.abs(to - window.scrollY) >= 1) window.scrollTo(0, to); last = window.scrollY;
      }
      return function () {
        last = window.scrollY; until = 1; ST.held = off; ["wheel", "touchmove", "keydown", "pointerdown"].forEach(function (k) { window.addEventListener(k, off, { capture: true, passive: true }); });
        requestAnimationFrame(function () { put(); if (until && y > 0 && window.ResizeObserver) { RO = new ResizeObserver(put); RO.observe(box); } ST.still = setTimeout(function () { off(); de.style.overflowAnchor = ""; }, 600); });
      };
    }
    if (!ST.wired) {
      ST.wired = true;
      o.root.addEventListener("click", function () { if (ST.open && box.isConnected) { shut(); draw(); } });
    }
    ST.leave = null; draw(true); if (go9) { ST.left9 = ST.base9 = ST.mine9 = undefined; ST.layF = ST.layT = null; landed(go9); go9 = null; }
    if (PORTAL.kpiLiveOf().waking !== o.key) { ST.leave = leaveAs; LEFT.at = o.key; leaveAs(); }
    if (PORTAL.viewlink && PORTAL.kpiHost.api[o.key]) PORTAL.kpiHost.api[o.key].link = linkOf;
    if (PORTAL.kpiLiveOf().waking !== o.key) PORTAL.kpiHost.timeLend(o.root && o.root.host, ST, function () { return MS; }, draw);      // one handle of time while presented (plan row F3)
    box.board = K.board;      // what the page says of the tiles shown on it from elsewhere reads its arrangement (step OL-SD)
    return box;
  };
  // what was pressed last on a tile: the mark by its member's name, else the tile alone (`stay`); a press on the page beside its tiles, a filter's list, lets go of it, one in a menu that lies over the page does not
  var PRESS = null; function pressed(e) {
    var l = e.composedPath ? e.composedPath() : [], at = function (a) { return l.filter(function (n) { return n.getAttribute && n.getAttribute(a) != null; })[0]; }, t = at("data-wg"), m = at("data-mb"), b = l.filter(function (n) { return n.classList && n.classList.contains("kpg"); })[0];
    if (b) PRESS = t ? { box: b, id: t.getAttribute("data-wg"), mb: m ? m.getAttribute("data-mb") : "" } : null;
  }
  ["pointerdown", "keydown"].forEach(function (k) { window.addEventListener(k, pressed, true); });
  // a controller moves without the page being drawn: what shows is asked once more as the page is left (step FL3)
  var LEFT = { at: "", on: 0 }; function leftNow() { var P = PAGES[LEFT.at]; if (P && P.leave) P.leave(true); }
  window.addEventListener("hashchange", function () { leftNow(); LEFT.at = ""; }, true);
  PORTAL.kpiHost.api = {};                                           // each block's editor (the pencil, the plus), by its key
})();
