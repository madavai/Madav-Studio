// Cells copied from a spreadsheet, as the clipboard's own words hold them (a table of rows and cells, each with its look): read as text by fixed rules, never put into a page.
// Their values and their look come in; formulas and filters do not. What the sheet's and the workbook's rules answer is handed in (`PastedAsk`).
//   pasteTable(html)      -> { table, said } the table as the canvas keeps one and what came along, counted; null where the words hold none
//   cssDecl(text, into?)  -> what a style says, by its names; into: laid over these
//   hat(tag, name)        -> what an element's tag says under a name; "" where it does not

type Loose = Record<string, any>;
type Styles = Record<string, string>;
export interface PastedAsk {
  most(): number;                                                     // how many letters of a copy are read; asked, for the workbook's limits are read later
  LIMITS: { rows: number; cols: number }; FONT: RegExp;               // a table's own limits, and what may be a font's name
  xun(s: string): string;                                             // markup's signs as letters
  nfCode(code: string): Loose | null; figWords(v: number, nf: Loose | null): string;       // a file's number format as the app's own, and a figure as its words
  gridTable(grid: { rows: Loose[][]; cw: number[]; rh: number[] }): Loose;       // the one rule that makes a table of cells
  tnum(t: string): { v: number; pct?: unknown; pre?: unknown; suf?: unknown } | null; tdate(t: string): unknown; numSay(v: number): string; hundred(v: number): number;
  r2(x: number): number;
}
export interface Pasted { table: Loose; said: Record<string, number> }

export function pastedCells(ask: PastedAsk) {
  var LIMITS = ask.LIMITS, FONT = ask.FONT, xun = ask.xun, nfCode = ask.nfCode, figWords = ask.figWords, gridTable = ask.gridTable, tnum = ask.tnum, tdate = ask.tdate, numSay = ask.numSay, r2 = ask.r2;
  var CSS_NAMES: Record<string, string> = { black: "#000000", white: "#FFFFFF", red: "#FF0000", green: "#008000", blue: "#0000FF", yellow: "#FFFF00", gray: "#808080", grey: "#808080", silver: "#C0C0C0", orange: "#FFA500", purple: "#800080", navy: "#000080", teal: "#008080", maroon: "#800000", lime: "#00FF00", aqua: "#00FFFF", fuchsia: "#FF00FF", olive: "#808000" };
  function cssCol(v: string | undefined): string {
    v = String(v || "").trim().toLowerCase(); var m: RegExpExecArray | null;
    if ((m = /^#([0-9a-f]{3})$/.exec(v))) return ("#" + m[1].replace(/./g, "$&$&")).toUpperCase();
    if ((m = /^#([0-9a-f]{6})/.exec(v))) return "#" + m[1].toUpperCase();
    if ((m = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*([0-9.]+)\s*)?\)/.exec(v))) { if (m[4] !== undefined && +m[4] === 0) return ""; return "#" + [m[1], m[2], m[3]].map(function (x: any) { x = Math.min(255, +x); return (x < 16 ? "0" : "") + x.toString(16); }).join("").toUpperCase(); }
    return CSS_NAMES[v] || "";
  }
  function cssIn(v: string | undefined): number { var m = /(-?\d*\.?\d+)\s*(pt|px|in|cm|mm)?/i.exec(String(v || "")); if (!m) return 0; var n = +m[1], u = (m[2] || "px").toLowerCase(); return u === "pt" ? n / 72 : u === "in" ? n : u === "cm" ? n / 2.54 : u === "mm" ? n / 25.4 : n / 96; }
  function cssDecl(text: string, into?: Styles): Styles {
    var out = into || {}, s = String(text || ""), i = 0, n = s.length, part = "", q = "", parts: string[] = [];
    for (; i < n; i++) { var ch = s.charAt(i); if (ch === "\\" && i + 1 < n) { part += ch + s.charAt(++i); continue; } if (q) { if (ch === q) q = ""; part += ch; continue; } if (ch === '"' || ch === "'") { q = ch; part += ch; continue; } if (ch === ";") { parts.push(part); part = ""; continue; } part += ch; }
    parts.push(part);
    parts.forEach(function (p) { var k = p.indexOf(":"); if (k < 1) return; var key = p.slice(0, k).trim().toLowerCase(); if (/^[a-z-]{1,40}$/.test(key)) out[key] = p.slice(k + 1).trim().replace(/\s*!important$/i, ""); });
    return out;
  }
  function hat(tag: string, k: string): string { var m = new RegExp("(?:^|\\s)" + k + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>\"']+))", "i").exec(tag); return m ? xun(m[1] != null ? m[1] : m[2] != null ? m[2] : m[3]) : ""; }
  function cssEdge(v: string | undefined): Loose | 0 | undefined {
    v = String(v || "").trim().toLowerCase(); if (!v || /^(none|0|hidden|initial|inherit|medium none)/.test(v) || /\bnone\b/.test(v)) return v ? 0 : undefined;
    var st = /\b(solid|dashed|dotted|double|hairline)\b/.exec(v); if (!st) return undefined;
    var wm = /(\d*\.?\d+)\s*(pt|px)/.exec(v), w = wm ? (wm[2] === "px" ? +wm[1] * 0.75 : +wm[1]) : /\bthick\b/.test(v) ? 2.25 : /\bmedium\b/.test(v) ? 1.5 : 1;
    var cm = /(#[0-9a-f]{3,6}|rgba?\([^)]*\))\s*$/.exec(v) || /\b([a-z]+)\s*$/.exec(v), col = cm ? cssCol(cm[1]) : "";
    var e: Loose = { c: col && col !== "#000000" ? col : "dark" }; w = Math.max(0.25, Math.min(6, Math.round(w * 4) / 4)); if (w >= 0.75 && w <= 1) w = 1; if (w !== 1) e.w = w; if (st[1] === "dashed") e.d = "dash"; else if (st[1] === "dotted") e.d = "dot";
    return e;
  }
  function pasteTable(html: any): Pasted | null {
    html = typeof html === "string" ? html.slice(0, ask.most()) : ""; var lo = html.toLowerCase(), a = lo.indexOf("<table"), z = lo.lastIndexOf("</table"); if (a < 0) return null; if (z < a) z = html.length;
    // the looks the cells name (a sheet of styles, one rule a class), then each cell's own
    var rules: Record<string, Styles> = {}, base: Styles = {};
    html.replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, function (m0: string, css: string) {
      css.replace(/<!--|-->/g, " ").replace(/\/\*[\s\S]*?\*\//g, " ").replace(/([^{}]+)\{([^{}]*)\}/g, function (m1, sel: string, body: string) {
        sel.split(",").forEach(function (s: string) { s = s.trim().toLowerCase(); var cm = /^(?:td|th)?\.([\w-]{1,60})$/.exec(s); if (cm) rules[cm[1]] = cssDecl(body, rules[cm[1]]); else if (s === "td" || s === "th" || s === "table") cssDecl(body, base); });
        return "";
      });
      return "";
    });
    var body = html.slice(a, z), said: Record<string, number> = { rows: 0, cols: 0, live: 0, file: 0, other: 0, out: 0, merged: 0, filters: 0, lostF: 0, frozen: 0, hidR: 0, hidC: 0, lists: 0, rules: 0, lostR: 0, codes: 0, charts: 0, pivots: 0, macros: 0, links: 0, cutR: 0, cutC: 0, look: 0, pasted: 1 };
    var colsW: number[] = []; body.replace(/<col\b([^>]*)>/gi, function (m0: string, at: string) { var st = cssDecl(hat(at, "style")), w = st.width ? cssIn(st.width) : hat(at, "width") ? cssIn(hat(at, "width")) : 0, sp = Math.max(1, Math.min(60, parseInt(hat(at, "span"), 10) || 1)); while (sp-- > 0 && colsW.length < 200) colsW.push(w); return ""; });
    var grid: Loose[][] = [], rh: number[] = [], under: Record<string, number> = {}, ri = -1, wide = 0, any = false, trRe = /<tr\b([^>]*)>([\s\S]*?)(?=<tr\b|<\/table|$)/gi, tm: RegExpExecArray | null;
    while ((tm = trRe.exec(body)) && ri < 2000) {
      ri++; var trS = cssDecl(hat(tm[1], "style")), hh = trS.height ? cssIn(trS.height) : hat(tm[1], "height") ? cssIn(hat(tm[1], "height")) : 0, row: Loose[] = [], ci = 0, tdRe = /<t([dh])\b([^>]*)>([\s\S]*?)(?=<t[dh]\b|<\/tr|$)/gi, cm: RegExpExecArray | null;
      while ((cm = tdRe.exec(tm[2])) && ci < 400) {
        while (under[ri + ":" + ci]) { row[ci] = { t: "" }; ci++; }
        var at = cm[2], inner = cm[3].replace(/<\/t[dh]\s*>[\s\S]*$/i, "").replace(/<(script|style)\b[\s\S]*?(?:<\/\1\s*>|$)/gi, ""), st = cssDecl("", Object.assign({}, base));
        hat(at, "class").split(/\s+/).forEach(function (cl) { var r = rules[cl.toLowerCase()]; if (r) Object.keys(r).forEach(function (k) { st[k] = r[k]; }); });
        cssDecl(hat(at, "style"), st);
        var text = xun(inner.replace(/<br\b[^>]*>/gi, "\n").replace(/<\/(?:p|div)\s*>/gi, "\n").replace(/<[^>]*>/g, "")).replace(/[ \t\r\f\u00a0]+/g, " ").replace(/ ?\n ?/g, "\n").trim();
        var q: Loose = { t: text }, f: Loose = {}, fw = String(st["font-weight"] || "").toLowerCase();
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
        var bd: Loose = {}, all = st.border != null ? cssEdge(st.border) : undefined;
        [["t", "top"], ["r", "right"], ["b", "bottom"], ["l", "left"]].forEach(function (s) { var e = st["border-" + s[1]] != null ? cssEdge(st["border-" + s[1]]) : all; if (e) bd[s[0]] = e; });
        if (Object.keys(bd).length) q.bd = bd;
        // its figure and how it is written, where the spreadsheet said both (its own figure beside the words, its format's code)
        var code = String(st["mso-number-format"] || "").replace(/^["']|["']$/g, "").replace(/\\([0-9a-f]{4})/gi, function (all, x) { return String.fromCharCode(parseInt(x, 16)); }).replace(/\\(.)/g, "$1"), nf = code ? nfCode(code) : null, xm = /(?:^|\s)x:num\s*=\s*["']?(-?[0-9.]+(?:[eE][-+]?[0-9]+)?)/i.exec(at);
        if (xm && isFinite(+xm[1])) { q.t = figWords(+xm[1], nf); if (nf && nf.k) q.nf = nf; }
        else if (nf && nf.k && nf.k !== "date" && nf.k !== "text" && tnum(text) && !tnum(text)!.pre && !tnum(text)!.suf) { var tn = tnum(text)!; if (tn.pct === (nf.k === "pct")) { q.nf = nf; q.t = tn.pct ? numSay(ask.hundred(tn.v)) + "%" : numSay(tn.v); } }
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
    grid = grid.map(function (row) { var out: Loose[] = []; for (var j = 0; j < wide; j++) out.push(row[j] || { t: "" }); return out; });
    said.rows = grid.length; said.cols = wide;
    var cw: number[] = []; for (var j2 = 0; j2 < wide; j2++) cw.push(r2(Math.max(0.2, Math.min(6, colsW[j2] > 0 ? colsW[j2] : 0.67))));
    var t = gridTable({ rows: grid, cw: cw, rh: rh.map(function (v) { return v > 0.26 ? r2(Math.min(6, v)) : 0; }) });
    return { table: t, said: said };
  }
  return { pasteTable: pasteTable, cssDecl: cssDecl, hat: hat };
}
