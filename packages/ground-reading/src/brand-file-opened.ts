// A presentation file opened: its packed parts unpacked, each of them read as text or as a tree of marks, whole or damaged. A part that is not whole is named (`torn`), never
// passed over in silence. A file is read by its published format alone; nothing of it is ever run. It is unpacked with what a browser, a worker and Node all have.
export type Raw = any;                               // a value as a file has it, or a record of the app: only the rule that reads it knows which
export type Loose = Record<string, any>;             // a record by its fields

// One mark of such a text with all it holds: its name and its values' names with the place they come from written out, `{namespace}name`.
export interface Mark {
  tag: string; attrib: Record<string, string>; kids: Mark[]; text: string | null; open?: boolean;      // `open`: it does not close as it began
  get(k: string): any;                               // a value of its own, null where it has none
  find(path: string): any; findall(path: string): Mark[]; iter(tag?: string): Mark[];
}
// The opened file: its parts by their path.
export interface Opened {
  names: string[]; torn: Record<string, number>; mend?: number; listed?: boolean;
  has(name: string): boolean; bytes(name: string): Uint8Array; read(name: string): string; tree(name: string): Mark;
}

// Nothing but the maker stands at the top of this file: a short name there (`A`, `P`, `R`) would make the bundler write other names into scripts that have nothing to do with it.
export function fileOpened() {
  // where the names of the format's marks come from, and its measures: how many of its smallest parts an inch and a point have
  var A = "{http://schemas.openxmlformats.org/drawingml/2006/main}", P = "{http://schemas.openxmlformats.org/presentationml/2006/main}",
    R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}", EMU = 914400.0, PT = 12700.0;
  var PRES = "ppt/presentation.xml";
  // ---- a file that is no presentation file, said in words
  var NOT_DECK = "This file is not a PowerPoint file (.pptx): it could not be opened. Save it as .pptx and choose that file.";
  function said(message: string): Error { var e: Raw = new Error(message); e.words = true; return e; }
  // ---- the packed file, every entry read at once
  // `rest(bytes)`: given by a reader that takes a damaged file too: what can be read of a part cut off or damaged. The answer's `torn` then names each part
  // that is not whole (its bytes, its length or its check sum are not what the file says of it; `tree` adds one whose text does not close), and none is ever passed over. Without it such a file is refused
  var SUMS: Int32Array | null = null;
  function sumOf(b: Uint8Array): number { if (!SUMS) { SUMS = new Int32Array(256); for (var n0 = 0; n0 < 256; n0++) { var c = n0; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; SUMS[n0] = c; } } var s = -1; for (var i = 0; i < b.length; i++) s = SUMS[(s ^ b[i]) & 255] ^ (s >>> 8); return (s ^ -1) >>> 0; }
  function unzip(b: Uint8Array, rest?: (raw: Uint8Array, full: number) => Uint8Array): Promise<Opened> {
    if (typeof DecompressionStream === "undefined") return Promise.reject(said("This browser cannot open a PowerPoint file. Use a recent version of Edge, Chrome, Firefox or Safari."));
    var v = new DataView(b.buffer, b.byteOffset, b.byteLength), end = -1, i, list: Raw = [];
    try {
      for (i = b.length - 22; i >= 0 && i >= b.length - 66000; i--) if (v.getUint32(i, true) === 0x06054b50) { end = i; break; }
      if (end < 0) throw 0;
      var count = v.getUint16(end + 10, true), at = v.getUint32(end + 16, true);
      for (i = 0; i < count; i++) {
        if (v.getUint32(at, true) !== 0x02014b50) throw 0;
        var len = v.getUint16(at + 28, true);
        list.push({ name: new TextDecoder("utf-8").decode(b.subarray(at + 46, at + 46 + len)), method: v.getUint16(at + 10, true), size: v.getUint32(at + 20, true), sum: v.getUint32(at + 16, true), full: v.getUint32(at + 24, true), local: v.getUint32(at + 42, true) });
        at += 46 + len + v.getUint16(at + 30, true) + v.getUint16(at + 32, true);
      }
    } catch (e) { return Promise.reject(said(NOT_DECK)); }
    var files: Raw = {}, torn: Raw = {};
    function soft(f: Raw): Promise<void> | null {                                                // a part of a file that may be damaged: whole, or what can be read of it, and named
      var raw: Raw = new Uint8Array(0); try { if (v.getUint32(f.local, true) !== 0x04034b50) throw 0; var at = f.local + 30 + v.getUint16(f.local + 26, true) + v.getUint16(f.local + 28, true); raw = b.subarray(at, at + f.size); } catch (e) { torn[f.name] = 1; files[f.name] = raw; return null; }
      function keep(a: Uint8Array) { files[f.name] = a; if ((a.length !== f.full && f.full !== 0xFFFFFFFF) || (f.sum && sumOf(a) !== f.sum)) torn[f.name] = 1; }
      if (f.method === 0) { keep(raw); return null; } if (f.method !== 8) { torn[f.name] = 1; files[f.name] = new Uint8Array(0); return null; }
      return new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer().then(function (a: ArrayBuffer) { keep(new Uint8Array(a)); }, function () { if (!f.sum) torn[f.name] = 1; keep(rest!(raw, f.full)); });
    }
    return Promise.all(list.map(function (f: Raw) {
      if (rest) return soft(f); var start = f.local + 30 + v.getUint16(f.local + 26, true) + v.getUint16(f.local + 28, true), raw: Raw = b.subarray(start, start + f.size);
      if (f.method === 0) { files[f.name] = raw; return null; }
      if (f.method !== 8) return Promise.reject(said(NOT_DECK));
      return new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer().then(function (a: ArrayBuffer) { files[f.name] = new Uint8Array(a); });
    })).then(function (): Opened {
      var dec = new TextDecoder("utf-8", { ignoreBOM: true }), texts: Raw = {}, trees: Raw = {}, again: Raw = {};
      return {
        names: list.map(function (f: Raw) { return f.name; }), torn: torn,
        has: function (name) { return Object.prototype.hasOwnProperty.call(files, name); },
        bytes: function (name) { if (!this.has(name)) throw new Error("There is no item named '" + name + "' in the archive"); return files[name]; },
        read: function (name) { if (!(name in texts)) { texts[name] = dec.decode(this.bytes(name)); if (torn[name]) texts[name] = texts[name].replace(/\uFFFD+$/, ""); } return texts[name]; },      // a letter cut in two is no letter
  // read once, however many slides ask; `mend`: a text that does not close as it began read the other way, its broken marks mended
        tree: function (name) {
          var t = trees[name], text = t && !(this.mend && torn[name]) ? "" : this.read(name); if (t === undefined) { try { t = parse(text); } catch (e) { t = null; } trees[name] = t; if (!t || t.open) torn[name] = 1; }
          return t && !(this.mend && torn[name]) ? t : again[name] || (again[name] = parse(text, 1));
        }
      };
    }, function (e) { throw e && e.words ? e : said(NOT_DECK); });
  }
  function b64(bytes: Uint8Array): string {
    var s = "", i; for (i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000) as Raw);
    return btoa(s);
  }

  // ---- a text of marks read: each mark and each of its values by `{namespace}name`, and the text it holds
  var NAMED: Raw = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
  function unent(t: string): string { return t.replace(/&([#]x[0-9a-fA-F]+|#[0-9]+|amp|lt|gt|quot|apos);/g, function (m, e) { return e.charAt(0) === "#" ? String.fromCodePoint(e.charAt(1) === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : NAMED[e]; }); }
  var SPOILT = /<([^\w\s<>]?)([A-Za-z][\w.-]*:?[\w.-]*)([^<>]*)>?/g;      // a mark with a sign in it that does not belong there: before its name (a closing one's own is broken), after it, or its end missing
  function El(this: Mark, tag: string, attrib: Record<string, string>) { this.tag = tag; this.attrib = attrib; this.kids = []; this.text = null; }
  El.prototype.get = function (this: Mark, k: string) { return Object.prototype.hasOwnProperty.call(this.attrib, k) ? this.attrib[k] : null; };
  function steps(path: string): string[] { return path.match(/(\{[^}]*\})?[^/{]+/g) || []; }
  El.prototype.findall = function (this: Mark, path: string): Mark[] {
    var deep = path.indexOf(".//") === 0, st = steps(deep ? path.slice(3) : path), cur = [this];
    st.forEach(function (tag, i) {
      var next: Raw = [];
      cur.forEach(function (e) {
        if (deep && i === 0) e.iter(tag).forEach(function (d) { if (d !== e) next.push(d); });
        else e.kids.forEach(function (k) { if (k.tag === tag) next.push(k); });
      });
      cur = next;
    });
    return cur;
  };
  El.prototype.find = function (this: Mark, path: string): Mark | null { var r = this.findall(path); return r.length ? r[0] : null; };
  El.prototype.iter = function (this: Mark, tag?: string): Mark[] { var out = []; (function walk(e) { if (!tag || e.tag === tag) out.push(e); e.kids.forEach(walk); })(this); return out; };
  // A text that is damaged is read on past the damage: what cannot be a mark is passed over (`open` says so). `mend`: read so that a broken mark spoils as little as can be: one whose name still
  // stands is that mark, with those of its values that can be read; a closing one closes the last of its name, or, where nothing of its name stands open, what it is the broken name of
  function like(a: string, b: string): boolean { if (Math.abs(a.length - b.length) > 1) return false; var same = 0; for (var i = 0; i < Math.min(a.length, b.length); i++) if (a.charAt(i) === b.charAt(i)) same++; return same * 2 > a.length || same >= a.length - 1; }
  // the marks a slide's words, places and tables stand in, by their published names: a mark that is none of them but for one letter is that one; and where their names come from
  var MARKS = ("p:sld p:sldLayout p:sldMaster p:notes p:cSld p:spTree p:sp p:pic p:cxnSp p:grpSp p:graphicFrame p:nvSpPr p:nvPicPr p:nvGrpSpPr p:nvCxnSpPr p:nvGraphicFramePr p:cNvPr p:cNvSpPr p:cNvPicPr p:nvPr p:ph p:spPr p:grpSpPr p:txBody p:xfrm p:blipFill p:style " +
    "a:xfrm a:off a:ext a:chOff a:chExt a:prstGeom a:avLst a:bodyPr a:lstStyle a:p a:pPr a:r a:rPr a:t a:br a:fld a:endParaRPr a:solidFill a:schemeClr a:srgbClr a:graphic a:graphicData a:tbl a:tblPr a:tblGrid a:gridCol a:tr a:tc a:tcPr a:txBody a:blip a:stretch a:fillRect a:ln a:noFill").split(" "), HOMES: Raw = null;
  function named(name: string): string {
    if (MARKS.indexOf(name) >= 0) return name;
    var l = MARKS.filter(function (k) { if (k.length !== name.length || k.length < 4) return false; var off = 0; for (var i = 0; i < k.length; i++) if (k.charAt(i) !== name.charAt(i)) off++; return off === 1; }); return l.length === 1 ? l[0] : name;
  }
  function parse(text: string, mend?: number): Mark {
    text = text.replace(/\r\n?/g, "\n"); HOMES = HOMES || { a: A.slice(1, -1), p: P.slice(1, -1), r: R.slice(1, -1) };
    var root = null, stack: Raw = [], names = [], next = 0, open = false, scopes = [Object.assign({ xml: "http://www.w3.org/XML/1998/namespace" }, mend ? HOMES : {})], re = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[([\s\S]*?)\]\]>|<!DOCTYPE[^>]*>|<(\/?)([^\s/>]+)((?:\s+[^\s=]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g, m;
    function addText(t: string) { var top = stack[stack.length - 1]; if (top && !top.kids.length) top.text = (top.text || "") + t; }
    while ((m = re.exec(text))) {
      if (m.index !== next) open = true;                              // signs that are no part of such a text: it is damaged there
      if (mend && (m.index !== next || (m[3] !== undefined && !/^[A-Za-z][\w:.-]*$/.test(m[3])))) { SPOILT.lastIndex = Math.min(next, m.index); var sp = SPOILT.exec(text); if (sp && sp.index <= m.index) { re.lastIndex = SPOILT.lastIndex; m = [sp[0], undefined, sp[1], sp[2], sp[3], /\/$/.test(sp[3]) ? "/" : "", undefined]; } }
      next = re.lastIndex;
      if (m[6] !== undefined) { addText(unent(m[6])); continue; }
      if (m[1] !== undefined) { addText(m[1]); continue; }
      if (m[3] === undefined) continue;
      if (mend && m[3].indexOf(":") > 0) m[3] = named(m[3]);
      if (m[2]) {
        if (names[names.length - 1] !== m[3]) open = true;
        if (mend) { var n0 = names.lastIndexOf(m[3]); if (n0 < 0 && names.length && like(names[names.length - 1], m[3])) n0 = names.length - 1; if (n0 < 0) continue; stack.length = names.length = n0; scopes.length = n0 + 1; continue; }
        stack.pop(); names.pop(); scopes.pop(); continue;
      }
      var attrs: Raw = {}, raw = [], am, AR = /([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, scope = Object.create(scopes[scopes.length - 1]);
      while ((am = AR.exec(m[4] || ""))) {
        var k = am[1], val = unent((am[2] !== undefined ? am[2] : am[3]).replace(/[\t\n]/g, " "));
        if (k === "xmlns") scope[""] = val; else if (k.indexOf("xmlns:") === 0) scope[k.slice(6)] = mend && HOMES[k.slice(6)] && like(HOMES[k.slice(6)], val) ? HOMES[k.slice(6)] : val; else raw.push([k, val]);
      }
      var qn = function (name: Raw, isTag: Raw) { var c = name.indexOf(":"); if (c < 0) return isTag && scope[""] ? "{" + scope[""] + "}" + name : name; var ns = scope[name.slice(0, c)]; return ns !== undefined ? "{" + ns + "}" + name.slice(c + 1) : name; };
      raw.forEach(function (a) { attrs[qn(a[0], false)] = a[1]; });
      var e: Mark = new (El as Raw)(qn(m[3], true), attrs);
      if (stack.length) stack[stack.length - 1].kids.push(e); else if (!root) root = e;
      if (!m[5]) { stack.push(e); names.push(m[3]); scopes.push(scope); }
    }
    if (!root) throw new Error("no element found");
    if (open || stack.length || next !== text.length) root.open = true; return root;      // `open`: it does not close as it began: cut off, or damaged inside
  }
  return { unzip: unzip, b64: b64, parse: parse, El: El, said: said, A: A, P: P, R: R, EMU: EMU, PT: PT, PRES: PRES, NOT_DECK: NOT_DECK };
}
