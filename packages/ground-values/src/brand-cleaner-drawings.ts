// A drawing someone gives is read, never searched: an emblem, and a cover's or a closing slide's drawing as a design theme keeps it. It is a door from outside, so not one element,
// attribute or letter of a pattern is let through that is not listed here. The store reads an emblem by the same rule (old-studio/functions/api/store.js); the two are held word
// for word the same between the two marks below, but for the types: whoever changes one changes the other.
//   clean(svg)        an emblem, written again from what a drawing may hold; "" where there is none
//   drawing(inner)    what stands inside a cover's or a closing slide's drawing, written again
//   filesRule(rec)    a design theme's files: every emblem and every drawing in the record, cleaned where it stands
import type { Raw } from '@madav-studio/ground-figures';

type Names = Record<string, string>;
type Marks = Record<string, number>;
type Attr = [name: string, value: string];
interface Tag { end: number; close: boolean; self: boolean; name: string; attrs: Attr[] }
interface Rule { el?: Names; at?: Names; max?: number }

export function drawingsCleaner() {
  // ---- the emblem's rule: begin (the same rule as between the same two marks in old-studio/functions/api/store.js) ----
  // A drawing someone gives is read, never searched for bad words: it is read tag by tag and written again from the drawing
  // elements and attributes listed here, and from nothing else. So no script, no handler, no style sheet, no link, no picture
  // from elsewhere, no foreign content and nothing after the drawing's end can come through, whatever way it is spelt; an
  // address inside it may only name a part of the drawing itself (#id), and every id gets a mark of its own so that it can
  // never stand for a part of the app. Read once from left to right (a long text costs its length); what cannot be read to
  // its end is left out from there. The answer read again gives itself.
  var EM_MAX = 2200000, EM_DEEP = 40, EM_COUNT = 20000, EM_VAL = 200000, EM_EL: Names = {}, EM_AT: Names = {}, EM_CSS: Marks = {}, EM_TX: Marks = { text: 1, tspan: 1, title: 1, desc: 1 };
  ("svg g defs title desc path rect circle ellipse line polyline polygon text tspan linearGradient radialGradient stop clipPath mask use " +
    "filter feGaussianBlur feOffset feMerge feMergeNode feColorMatrix feFlood feComposite feBlend feDropShadow").split(" ").forEach(function (n) { EM_EL[n.toLowerCase()] = n; });
  ("fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset opacity " +
    "stop-color stop-opacity font-family font-size font-weight font-style text-anchor dominant-baseline letter-spacing word-spacing display visibility clip-path clip-rule " +
    "mask filter color paint-order vector-effect flood-color flood-opacity").split(" ").forEach(function (n) { EM_CSS[n] = 1; EM_AT[n] = n; });
  ("id class style x y x1 y1 x2 y2 cx cy r rx ry d points width height viewBox preserveAspectRatio transform offset gradientUnits gradientTransform spreadMethod fx fy fr " +
    "textLength lengthAdjust dx dy rotate href xlink:href xmlns xmlns:xlink version clipPathUnits maskUnits maskContentUnits filterUnits primitiveUnits stdDeviation in in2 result " +
    "values type mode operator k1 k2 k3 k4 color-interpolation-filters aria-hidden role focusable").split(" ").forEach(function (n) { EM_AT[n.toLowerCase()] = n; });
  function emId(id: string): string { return id.indexOf("emb-") === 0 ? id : "emb-" + id; }
  // a value that may name colours, lengths and the drawing's own parts: only the functions listed, an address only of the drawing's own
  function emFn(v: string): string | null {
    v = v.replace(/url\(\s*#([\w.-]+)\s*\)/g, function (m, id) { return "url(#" + emId(id) + ")"; });
    return v.replace(/url\(#[\w.-]+\)/g, "").replace(/(^|[^\w-])(rgb|rgba|hsl|hsla|var|translate|rotate|scale|matrix|skewX|skewY)\(/g, "$1").indexOf("(") >= 0 ? null : v;
  }
  function emVal(name: string, v: string): string | null {
    v = v.replace(/[\t\n\r ]+/g, " ").trim();
    if (v.length > EM_VAL || /[&<>"\\\u0000-\u001f\u007f]/.test(v)) return null;
    if (name === "href" || name === "xlink:href") return /^#[\w.-]+$/.test(v) ? "#" + emId(v.slice(1)) : null;
    if (name === "id") return /^[\w.-]+$/.test(v) ? emId(v) : null;
    if (name === "class") return /^[\w -]+$/.test(v) ? v : null;
    if (name === "xmlns") return v === "http://www.w3.org/2000/svg" ? v : null;
    if (name === "xmlns:xlink") return v === "http://www.w3.org/1999/xlink" ? v : null;
    if (name === "style") {
      var keep: string[] = [];
      v.split(";").forEach(function (d) {
        var c = d.indexOf(":"), p = c < 0 ? "" : d.slice(0, c).trim().toLowerCase(), x = c < 0 ? null : emFn(d.slice(c + 1).trim());
        if (EM_CSS[p] === 1 && x) keep.push(p + ":" + x);
      });
      return keep.length ? keep.join(";") : null;
    }
    return emFn(v);
  }
  // one tag from its "<": { end, close, self, name, attrs } or null when it does not end
  function emTag(s: string, i: number): Tag | null {
    var n = s.length, j = i + 1, close = s.charAt(j) === "/", a, c, q, e, nm, val, attrs: Attr[] = [];
    if (close) j++;
    a = j; while (j < n && /[A-Za-z0-9:._-]/.test(s.charAt(j))) j++;
    if (j === a || !/[A-Za-z]/.test(s.charAt(a))) return null;
    var name = s.slice(a, j);
    for (;;) {
      while (j < n && /\s/.test(s.charAt(j))) j++;
      if (j >= n) return null;
      c = s.charAt(j);
      if (c === ">") return { end: j + 1, close: close, self: false, name: name, attrs: attrs };
      if (c === "/") { if (s.charAt(j + 1) === ">") return { end: j + 2, close: close, self: true, name: name, attrs: attrs }; j++; continue; }
      a = j; while (j < n && !/[\s=>\/]/.test(s.charAt(j))) j++;
      if (j === a) { j++; continue; }
      nm = s.slice(a, j); val = "";
      while (j < n && /\s/.test(s.charAt(j))) j++;
      if (s.charAt(j) === "=") {
        j++; while (j < n && /\s/.test(s.charAt(j))) j++;
        q = s.charAt(j);
        if (q === '"' || q === "'") { e = s.indexOf(q, j + 1); if (e < 0) return null; val = s.slice(j + 1, e); j = e + 1; }
        else { a = j; while (j < n && !/[\s>]/.test(s.charAt(j))) j++; val = s.slice(a, j); }
      }
      if (attrs.length < 200) attrs.push([nm, val]);
    }
  }
  // past an element that has no place here, with all it holds: where it ends, or -1 when it does not
  function emSkip(s: string, i: number, lname: string): number {
    var re = new RegExp("<(/?)" + lname.replace(/[^a-z0-9]/g, "\\$&") + "(?=[\\s>/])", "gi"), deep = 1, m, t;
    re.lastIndex = i;
    while ((m = re.exec(s))) {
      t = emTag(s, m.index); if (!t) return -1;
      re.lastIndex = t.end;
      if (t.close) { if (--deep === 0) return t.end; } else if (!t.self) deep++;
    }
    return -1;
  }
  // `rule` (optional): other lists to read by, { el, at, max } (a cover's kept drawing: templates/brand.js, `drawing`)
  function emClean(svg: Raw, rule?: Rule): string {
    var EL = rule && rule.el || EM_EL, AT = rule && rule.at || EM_AT;
    svg = String(svg == null ? "" : svg); if (svg.length > (rule && rule.max || EM_MAX)) return "";
    var out: string[] = [], stack: Raw[] = [], i = 0, n = svg.length, count = 0, lt, e, t, ln, at, seen: Marks, k, an, v, top;
    while (i < n) {
      lt = svg.indexOf("<", i); top = stack.length ? stack[stack.length - 1] : "";
      if (top && EM_TX[top]) { t = svg.slice(i, lt < 0 ? n : lt).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ""); if (t) out.push(t); }
      if (lt < 0) break; i = lt;
      if (svg.substr(i, 4) === "<!--") { e = svg.indexOf("-->", i + 4); if (e < 0) break; i = e + 3; continue; }
      if (svg.substr(i, 9) === "<![CDATA[") { e = svg.indexOf("]]>", i + 9); if (e < 0) break; i = e + 3; continue; }
      if (svg.charAt(i + 1) === "!" || svg.charAt(i + 1) === "?") { e = svg.indexOf(">", i); if (e < 0) break; i = e + 1; continue; }
      t = emTag(svg, i); if (!t) break;
      i = t.end; ln = t.name.toLowerCase();
      if (t.close) {
        k = stack.lastIndexOf(ln);
        if (k >= 0) { while (stack.length > k) out.push("</" + EL[stack.pop()] + ">"); if (!stack.length) break; }
        continue;
      }
      if (!stack.length && ln !== "svg") continue;                    // nothing stands before the drawing
      if (!EL[ln] || stack.length >= EM_DEEP || count >= EM_COUNT) { if (!t.self) { i = emSkip(svg, i, ln); if (i < 0) break; } continue; }
      count++; at = ""; seen = {};
      for (k = 0; k < t.attrs.length; k++) {
        an = AT[t.attrs[k][0].toLowerCase()]; if (!an || seen[an]) continue;
        v = emVal(an.toLowerCase(), t.attrs[k][1]); if (v == null || v === "") continue;
        seen[an] = 1; at += " " + an + '="' + v + '"';
      }
      out.push("<" + EL[ln] + at + (t.self ? "/>" : ">"));
      if (!t.self) stack.push(ln); else if (!stack.length) break;
    }
    while (stack.length) out.push("</" + EL[stack.pop()] + ">");
    return out.join("");
  }
  // ---- the emblem's rule: end ----
  function clean(svg: unknown): string { return emClean(svg); }
  // A cover's or a closing slide's kept drawing: what the reader drew from a file is kept with a design theme, in a backup and in a drive's copy, so it is read again by the same
  // rule before it is put into a page, with the few elements and attributes a file's drawing is made of beside an emblem's: a picture by its part's name alone (its address is set
  // by the page, from the file's own bytes), a pattern, words along a path. The 48 drawings read last are remembered.
  var DR_EL: Names = {}, DR_AT: Names = {}, DR_MEMO: [inner: string, out: string][] = [], k0;
  for (k0 in EM_EL) DR_EL[k0] = EM_EL[k0];
  for (k0 in EM_AT) DR_AT[k0] = EM_AT[k0];
  "image pattern textPath".split(" ").forEach(function (n) { DR_EL[n.toLowerCase()] = n; });
  "data-part data-fr patternUnits patternContentUnits patternTransform xml:space".split(" ").forEach(function (n) { DR_AT[n.toLowerCase()] = n; });
  var DR_RULE = { el: DR_EL, at: DR_AT, max: 8000000 };
  function drawing(inner: Raw): string {
    inner = String(inner == null ? "" : inner);
    for (var i = 0; i < DR_MEMO.length; i++) if (DR_MEMO[i][0] === inner) return DR_MEMO[i][1];
    var out = emClean("<svg>" + inner + "</svg>", DR_RULE);
    out = out.indexOf("<svg>") === 0 ? out.slice(5, out.length - 6) : "";
    DR_MEMO.unshift([inner, out]); if (DR_MEMO.length > 48) DR_MEMO.pop();
    return out;
  }
  // What a document from someone else may hold of a design theme's files is read by the same rules as one's own before it is kept: every emblem by the emblem's rule, and every
  // drawing a cover or a closing keeps by the drawing rule, wherever it stands in the record, eight deep.
  function filesRule(rec: Raw): Raw {
    (function walk(v: Raw, d: number) {
      if (!v || typeof v !== "object" || d > 8) return;
      if (Array.isArray(v)) { if (v.length && typeof v[0] === "object") v.forEach(function (x: Raw) { walk(x, d + 1); }); return; }
      if (v.emblem && typeof v.emblem === "object" && typeof v.emblem.svg === "string") v.emblem.svg = clean(v.emblem.svg);
      if (v.screen && typeof v.screen === "object" && Array.isArray(v.screen.items)) v.screen.items.forEach(function (it: Raw) { if (it && typeof it === "object" && "svg" in it) it.svg = typeof it.svg === "string" ? drawing(it.svg) : ""; });
      Object.keys(v).forEach(function (k) { if (k !== "emblem" && k !== "screen") walk(v[k], d + 1); });
    })(rec, 0);
    return rec;
  }
  return { clean: clean, drawing: drawing, filesRule: filesRule };
}
