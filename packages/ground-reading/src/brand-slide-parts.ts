// What a slide of a presentation file stands on: its parts and how they name each other, the slides in the presentation's own order, a slide's layout, master and theme with its
// colours, what its layout and master draw on it by themselves, and the places of a cover's title and of the one who presents. Rules on what a part or a place is, never on its name.
import type { fileOpened, Loose, Mark, Opened, Raw } from './brand-file-opened.ts';

export interface PartsAsk {
  fixed(x: number, nd: number): string;              // a number written with so many places, as the canvas writes it
  PLAIN: string;                                     // the six letters of white, as the format writes a colour: the ground where a theme names none
}

export function slideParts(file: ReturnType<typeof fileOpened>, ask: PartsAsk) {
  var A = file.A, EMU = file.EMU, PRES = file.PRES, said = file.said;
  var fixed = ask.fixed, PLAIN = ask.PLAIN;
  function round(x: number, nd?: number): number { return Number(fixed(x, nd || 0)); }
  function int(v: Raw): number { var k = parseInt(v, 10); if (isNaN(k)) throw new Error("not a number: " + v); return k; }
  function esc(t: string): string { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  // ---- a presentation file's parts ----------------------------------------------------------------------------------------------
  function rels(text: string): string[] { return text.match(/<Relationship\b[^>]*?\/>/g) || []; }
  function dirname(p: string): string { var i = p.lastIndexOf("/"); return i < 0 ? "" : p.slice(0, i).replace(/\/+$/, "") || (p.charAt(0) === "/" ? "/" : ""); }
  function basename(p: string): string { return p.slice(p.lastIndexOf("/") + 1); }
  function normpath(p: string): string {
    if (p === "") return ".";
    var abs = p.charAt(0) === "/", out: Raw = [];
    p.split("/").forEach(function (c) {
      if (c === "" || c === ".") return;
      if (c !== ".." || (!abs && !out.length) || (out.length && out[out.length - 1] === "..")) out.push(c);
      else if (out.length) out.pop();
    });
    var s = out.join("/"); return (abs ? "/" : "") + s || (abs ? "/" : ".");
  }
  function join(a: string, b: string): string { return b.charAt(0) === "/" || a === "" ? b : a.replace(/\/?$/, "/") + b; }
  function relsOf(part: string): string { return dirname(part) + "/_rels/" + basename(part) + ".rels"; }
  function attr(rel: string, name: string): string { var m = new RegExp("\\b" + name + "=(?:\"([^\"]*)\"|'([^']*)')").exec(rel); return m ? m[1] || m[2] || "" : ""; }      // between double quotes or single ones, as the format allows
  function target(part: string, rel: string): string { return normpath(join(dirname(part), attr(rel, "Target"))).replace(/^\//, ""); }      // written from the root (a part named by its whole path) by some programs: the same part
  function inches(v: Raw): number { return round(int(v) / EMU, 4); }
  function words(e: Mark): string { return e.iter(A + "t").map(function (t) { return t.text || ""; }).join(""); }

  // The slides in the order the presentation itself gives them, whatever their files are called
  function order(z: Opened): string[] {
    var out = [], pres = z.read(PRES), r = relsOf(PRES);
    if (z.has(r)) {
      var by: Raw = {}; rels(z.read(r)).forEach(function (rel) { if (attr(rel, "TargetMode") !== "External") by[attr(rel, "Id")] = target(PRES, rel); });
      var lst = /<p:sldIdLst>([\s\S]*?)<\/p:sldIdLst>/.exec(pres), re = /<p:sldId\b[^>]*?r:id="([^"]+)"/g, m;
      while ((m = re.exec(lst ? lst[1] : ""))) if (by[m[1]] && z.has(by[m[1]]) && out.indexOf(by[m[1]]) < 0) out.push(by[m[1]]);
    }
    if (!out.length) {
      var num = function (p: Raw) { var k = /(\d+)\.xml$/.exec(p); return k ? int(k[1]) : 0; };
      out = z.names.filter(function (p) { return /^ppt\/slides\/[^/]+\.xml$/.test(p); }).sort(function (a, b) { return num(a) - num(b) || (a < b ? -1 : a > b ? 1 : 0); });
    }
    return out;
  }
  // what a slide's layout and master draw on it by themselves, apart from their placeholders, in paint order
  function spots(z: Opened, slide: string): Raw[][] {
    var c = chain(z, slide), lay = c[0], master = c[1], colour = c[2], ltext = z.read(lay), back = colour.bg1 || PLAIN, out: Raw = [];
    var list = (/<p:sldLayout\b[^>]*showMasterSp="0"/.test(ltext) ? [] : [master]).concat([lay]);
    list.forEach(function (part) {
      var rs: Raw = {}; if (z.has(relsOf(part))) rels(z.read(relsOf(part))).forEach(function (r) { rs[attr(r, "Id")] = r; });
      top(z.read(part)).forEach(function (shape) {
        if (shape.indexOf("<p:ph") >= 0) return;
        shape = shape.replace(/<a:hlink(?:Click|Hover)\b[^>]*?(?:\/>|>[\s\S]*?<\/a:hlink(?:Click|Hover)>)/g, "");
        shape = shape.replace(/<a:schemeClr val="(\w+)"(\/?)>/g, function (m, v, s) { return v in colour ? '<a:srgbClr val="' + colour[v] + '"' + s + ">" : m; });
        if (shape.indexOf("<a:schemeClr") < 0) shape = shape.split("</a:schemeClr>").join("</a:srgbClr>");
        var box: Raw = emu(shape), head = shape.indexOf("</p:spPr>") >= 0 ? shape.slice(0, shape.indexOf("</p:spPr>")) : "";
        if (shape.indexOf("<p:sp>") === 0 && box && !/<a:t>[^<]*\S[^<]*<\/a:t>/.test(shape) && head.indexOf("<a:ln><a:noFill/></a:ln>") >= 0 &&
            head.indexOf('<a:solidFill><a:srgbClr val="' + back + '"/></a:solidFill>') >= 0) {
          out = out.filter(function (f: Raw) { return !(f[1] && box[0] <= f[1][0] && box[1] <= f[1][1] && f[1][2] <= box[2] && f[1][3] <= box[3]); });
          return;
        }
        out.push([shape, box, part, rs]);
      });
    });
    return out;
  }
  function sizeOf(z: Opened): number[] { var m: Raw = /<p:sldSz\b[^>]*?cx="(\d+)"[^>]*?cy="(\d+)"/.exec(z.read(PRES)); return [int(m[1]), int(m[2])]; }
  var XMLHEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  // the shapes standing directly in a slide's, a layout's or a master's tree, each as its own text, in paint order
  function top(xml: string): string[] {
    var a = xml.indexOf("<p:spTree>"); if (a < 0) return [];
    var tree = xml.slice(a, xml.indexOf("</p:spTree>")), out = [], depth = 0, start = 0, re = /<(\/?)p:(sp|grpSp|pic|cxnSp|graphicFrame)>/g, m;
    while ((m = re.exec(tree))) {
      if (m[1]) { depth -= 1; if (depth === 0) out.push(tree.slice(start, m.index + m[0].length)); }
      else { if (depth === 0) start = m.index; depth += 1; }
    }
    return out;
  }
  function emu(shape: string): number[] | null {
    var off = /<a:off x="(-?\d+)" y="(-?\d+)"\/>/.exec(shape), ext = /<a:ext cx="(\d+)" cy="(\d+)"\/>/.exec(shape);
    if (!off || !ext) return null;
    return [int(off[1]), int(off[2]), int(off[1]) + int(ext[1]), int(off[2]) + int(ext[2])];
  }
  function layoutOf(z: Opened, slide: string): string | null { var r = rels(z.read(relsOf(slide))).filter(function (x) { return /\/slideLayout$/.test(attr(x, "Type")); })[0]; return r ? target(slide, r) : null; }
  function first(list: string[], what: string): string { if (!list.length) throw new Error("no " + what); return list[0]; }
  function chain(z: Opened, slide: string): [string, string, Record<string, string>] {
    var lay = layoutOf(z, slide);
    if (!lay || !z.has(lay)) throw said("A slide of this file has no layout. Save it again as .pptx and choose that file.");
    var master = target(lay, first(rels(z.read(relsOf(lay))).filter(function (r) { return /\/slideMaster$/.test(attr(r, "Type")); }), "master"));
    var theme = target(master, first(rels(z.read(relsOf(master))).filter(function (r) { return /\/theme$/.test(attr(r, "Type")); }), "theme"));
    var scheme: Raw = {}, m, re = /<a:(dk1|lt1|dk2|lt2|accent\d|hlink|folHlink)><a:(?:srgbClr val|sysClr val="\w+" lastClr)="([0-9A-Fa-f]{6})"/g, tt = z.read(theme);
    while ((m = re.exec(tt))) scheme[m[1]] = m[2].toUpperCase();
    var cmap = /<p:clrMap ([^>]*)\/>/.exec(z.read(master)), names: Raw = {}, re2 = /(\w+)="(\w+)"/g;
    if (cmap) while ((m = re2.exec(cmap[1]))) names[m[1]] = m[2];
    var colour: Raw = {}; Object.keys(scheme).forEach(function (k) { colour[k] = scheme[k]; });
    Object.keys(names).forEach(function (k) { if (names[k] in scheme) colour[k] = scheme[names[k]]; });
    return [lay, master, colour];
  }
  function plain(z: Opened, slide: string): boolean {
    var c = chain(z, slide), list = [slide, c[0], c[1]];
    for (var i = 0; i < list.length; i++) { var bg = /<p:bg>[\s\S]*?<\/p:bg>/.exec(z.read(list[i])); if (bg) return bg[0].indexOf("blipFill") < 0; }
    return true;
  }
  function marks(z: Opened, slide: string, start: number): { xml: string; pics: Loose[] } {
    var found = spots(z, slide);
    var out: Raw = [], pics: Raw = [], id = start, k = 0;
    found.forEach(function (f) {
      var shape = f[0], part = f[2], rs = f[3], seen: Raw = {}, used = [], m, re = /\br:(\w+)="([^"]+)"/g, ok = true;
      while ((m = re.exec(shape))) if (!seen[m[1] + "\u0000" + m[2]]) { seen[m[1] + "\u0000" + m[2]] = 1; used.push([m[1], m[2]]); }
      used.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0; });
      for (var i = 0; i < used.length; i++) {
        var rel = rs[used[i][1]];
        if (used[i][0] !== "embed" || !rel || attr(rel, "TargetMode") === "External" || !/\/image$/.test(attr(rel, "Type"))) { ok = false; break; }
      }
      if (!ok) return;
      used.forEach(function (u) {
        k += 1; var nid = "rIdMark" + (start + k);
        shape = shape.split('r:embed="' + u[1] + '"').join('r:embed="' + nid + '"');
        pics.push({ id: nid, part: target(part, rs[u[1]]) });
      });
      out.push(shape.replace(/(<p:cNvPr id=")\d+(")/g, function (m0: Raw, a: Raw, b: Raw) { return id < start + 480 ? a + (id++) + b : m0; }));
    });
    return { xml: out.join(""), pics: pics };
  }
  // the cover as a pattern: the title placeholder takes @@TITLE@@ and the first other text placeholder the file leaves empty
  // takes @@BYLINE@@, found by what a placeholder is, never by its index or its name
  var EMPTY_P = /(<a:p>(?:<a:pPr[^>]*\/>|<a:pPr[^>]*>[\s\S]*?<\/a:pPr>)?)(<a:endParaRPr[^>]*\/>|<a:endParaRPr[^>]*>[\s\S]*?<\/a:endParaRPr>)?/;
  function typed(end: string | undefined, words: string): string {                                      // words typed into an empty paragraph, as a presentation program writes them: its end properties become the run's
    return "<a:r>" + (end ? end.replace("<a:endParaRPr", "<a:rPr").replace("</a:endParaRPr>", "</a:rPr>") : '<a:rPr lang="en-US" dirty="0"/>') + "<a:t>" + words + "</a:t></a:r>";
  }
  function roles(cover: string): string {
    var title = false, by = false, seen: Raw = { empty: null, subTitle: null, body: null }, at = -1;
    var wordsIn = function (sp: Raw) { return (sp.match(/<a:t>([^<]*)<\/a:t>/g) || []).map(function (t: Raw) { return t.replace(/^<a:t>|<\/a:t>$/g, ""); }).join("").trim(); };
    (cover.match(/<p:sp>[\s\S]*?<\/p:sp>/g) || []).forEach(function (sp, i) {
      var ph = /<p:ph\b([^>]*)\/?>/.exec(sp); if (!ph) return;
      var kind: Raw = /type="([^"]+)"/.exec(ph[1]); kind = kind ? kind[1] : "body";
      if (kind !== "body" && kind !== "subTitle") return;
      var key = wordsIn(sp) ? kind : "empty"; if (seen[key] === null) seen[key] = i;
    });
    var pick = seen.empty !== null ? seen.empty : seen.subTitle !== null ? seen.subTitle : seen.body;
    return cover.replace(/<p:sp>[\s\S]*?<\/p:sp>/g, function (sp) {
      at++;
      var ph = /<p:ph\b([^>]*)\/?>/.exec(sp); if (!ph) return sp;
      var kind: Raw = /type="([^"]+)"/.exec(ph[1]); kind = kind ? kind[1] : "body";
      var w = (sp.match(/<a:t>([^<]*)<\/a:t>/g) || []).map(function (t) { return t.replace(/^<a:t>|<\/a:t>$/g, ""); }).join("").trim(), hit = false;
      if ((kind === "title" || kind === "ctrTitle") && !title) {
        if (w) {
          sp = sp.replace(/(<a:t>)[^<]*(<\/a:t>)/, function (m, a, b) { hit = true; return a + "@@TITLE@@" + b; });
          sp = sp.replace(/(@@TITLE@@<\/a:t><\/a:r>)(?:<a:r>[\s\S]*?<\/a:r>)+/, "$1");
        } else sp = sp.replace(EMPTY_P, function (m, a, e) { hit = true; return a + typed(e, "@@TITLE@@"); });
        title = hit;
      } else if (at === pick && !by) {
        if (w) {                                                    // sample words give way: the first run with words keeps its look and takes the line; the rest goes
          var paras: Raw = sp.match(/<a:p>[\s\S]*?<\/a:p>|<a:p\/>/g) || [], keep = paras.filter(function (p: Raw) { return /<a:t>[^<]*\S[^<]*<\/a:t>/.test(p); })[0];
          var nw = keep.replace(/(<a:t>)[^<]*\S[^<]*(<\/a:t>)/, function (m: Raw, a: Raw, b: Raw) { hit = true; return a + "@@BYLINE@@" + b; });
          nw = nw.replace(/(@@BYLINE@@<\/a:t><\/a:r>)(?:\s*<a:(?:r|br|fld)\b[\s\S]*?<\/a:(?:r|br|fld)>|\s*<a:br\/>)+/, "$1");
          nw = nw.replace(/(<a:p>(?:<a:pPr[^>]*\/>|<a:pPr[^>]*>[\s\S]*?<\/a:pPr>)?)[\s\S]*?(<a:r>(?:(?!<\/a:r>)[\s\S])*@@BYLINE@@)/, "$1$2");
          var i0 = sp.indexOf(paras[0]), last = paras[paras.length - 1], i1 = sp.lastIndexOf(last) + last.length;
          sp = sp.slice(0, i0) + nw + sp.slice(i1);
        } else sp = sp.replace(EMPTY_P, function (m, a, e) { hit = true; return a + typed(e, "@@BYLINE@@"); });
        by = hit;
      }
      return sp;
    });
  }
  return { round: round, int: int, esc: esc, rels: rels, dirname: dirname, basename: basename, join: join, relsOf: relsOf, attr: attr, target: target, inches: inches, words: words, order: order, sizeOf: sizeOf, first: first, chain: chain, plain: plain, marks: marks, roles: roles, XMLHEAD: XMLHEAD };
}
