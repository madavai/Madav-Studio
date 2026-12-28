// The shared store of the app (Cloudflare Pages Function, served at /api/store behind Cloudflare Access).
// It keeps what the people who sign in share with each other: the actions and decisions, the activity trail, the company's
// settings (names, colours, logos, a theme's canvases) and the company's templates. Nothing else is kept here: no figures, no uploaded file.
//
// It needs one KV namespace bound to the Pages project under the name DTC_STORE (Cloudflare dashboard:
// Workers & Pages > the project > Settings > Bindings > Add > KV namespace). Without it the answer says so
// ({ store: false }) and the app goes on keeping these things in each browser, as before.
//
// One fixed rule joins what a browser sends with what is kept (nobody decides anything):
//   an action is known by its id; of two forms of it the one changed later stays (ch);
//   an action removed (gone: id -> when) stays removed unless it was changed after that;
//   a line of the trail is kept once (when, what, page), the newest 500;
//   who changed something is the address that signed in, never the one a browser says; when is never later than now.
// The page's shell (templates/shell.js, "the shared store") sends and takes these same shapes: change the two together.
//
// The company's settings (Settings > Design themes, the default theme) are shared the same way, under keys of their own: the
// names, the brand colours, the logo and the emblem. NEVER a figure: `company` below takes those fields and nothing else,
// whatever is sent. One rule: the settings saved last are everyone's (a save replaces the whole of them), and "back to the
// build's settings" is a save too. There is no slide template (plan step D2 of docs/plan-editor.md deleted it): a `tpl` sent by
// an older page is dropped, and the parts of one kept before are removed at the next save.
//   GET  /api/store                       ... also `company: { at, by, cleared }`: the stamp, to see whether to ask
//   GET  /api/store?company=settings      the settings (names, colours, logos, pictures, a theme's canvases: its look, cover, main page and closing)
//   GET  /api/store?company=template&at=<stamp>&part=<i>     one part of a file (a cover's or a closing slide's), as bytes
//   POST /api/store?company=template&at=<stamp>&part=<i>     one part, sent before the settings that name it
//   POST /api/store?company=settings      the settings, or { cleared: true }
// A design theme's further files are shared the same way (8 December 2026): its logos (`logos`, pictures only, eight at most,
// with `main`, which one is the main logo) go with the settings; the presentation file of a cover slide and of a closing slide
// of its own (`cover`, `closing`: { at, name, parts, size }) are kept in parts (a value of the store holds 25 MB at most) under
// the address the slide template once had (its key names are kept: nothing stored moves), each under its own stamp, sent before
// the settings that name them and removed when the settings name them no longer. Each browser reads such a file with the page's
// own reader, so nothing here is trusted as a drawing.
// Who may save them: an editor. The build writes the roles as they stand in the page (site/roles.json: SHA-256 of each
// address, never an address); with both lists empty everyone is an editor, as in the page. Where the roles cannot be
// read, a save is taken as before roles existed; once the host's two settings below are set, it is refused instead.
// Who is asking, and when (plan step PF0): `who` below says who (the sign-in's signed token once the host's two settings are
// set, the header until then); the actions and the trail are an editor's to save too; no stamp is later than now.
//
// The objects (step SC-store with DM1): where the host's per-object store is bound as STORE_OBJECTS (the Worker in objects/, bound by the
// owner: docs/access.md, "The store's objects"), the shared lists leave the one key: one object for the company (each action a row, saves
// one after the other, `since` answers only what changed, the latest 300 shown and older ones paged back by `before`, the trail
// only of what is shared) and one object for each person's own work (?mine=<kind>, ?mine=stamps, ?mine=trail; pictures by key in
// the file store STORE_FILES, ?pic=<key>; a dashboard's description and figures as the person's files, ?file=<key>, step DRV2). With no
// object binding every call is answered exactly as before, from the one key.
const KEY = "shared-v1", ACTS = 300, TRAIL = 500, BODY = 400000;

import { text, stamp, place, ahead, upTo, action, sharedLine, KINDS } from "../../objects/rules.js";
// `text`, `stamp`, `ahead`, `upTo` and `action` are one text with the objects' (objects/rules.js): the key's rule and the objects' rule never differ.
export function merge(kept, sent, by, now) {
  kept = kept && typeof kept === "object" ? kept : {}; sent = sent && typeof sent === "object" ? sent : {};
  const acts = {}, gone = {}, lim = ahead(now);
  [kept.gone, sent.gone].forEach((g) => { if (g && typeof g === "object") Object.keys(g).forEach((id) => { const t = upTo(g[id], now, lim); if (/^[a-z0-9]{4,16}$/.test(id) && t && (!gone[id] || t > gone[id])) gone[id] = t; }); });
  (Array.isArray(kept.actions) ? kept.actions : []).forEach((a) => { a = action(a, "", now, lim); if (a) acts[a.id] = a; });
  (Array.isArray(sent.actions) ? sent.actions : []).slice(0, ACTS).forEach((a) => {
    const was = a && acts[a.id]; a = action(a, by, now, lim); if (!a) return;
    if (!was) { a.by = by || a.by; acts[a.id] = a; } else if (a.ch > was.ch) { a.by = by || a.by; acts[a.id] = a; }
  });
  Object.keys(gone).forEach((id) => { if (acts[id] && acts[id].ch <= gone[id]) delete acts[id]; });
  const list = Object.keys(acts).map((id) => acts[id]).sort((a, b) => (a.ch < b.ch ? 1 : a.ch > b.ch ? -1 : a.id < b.id ? -1 : 1)).slice(0, ACTS);
  const goneIds = Object.keys(gone).sort((a, b) => (gone[a] < gone[b] ? 1 : -1)).slice(0, 600), goneOut = {}; goneIds.forEach((id) => { goneOut[id] = gone[id]; });
  const seen = {}, trail = [];
  const line = (t, mine) => {
    if (!t || typeof t !== "object") return; let at = stamp(t.at); const what = text(t.what, 160), page = text(t.page, 60); if (!at || !what) return;
    if (at > lim) { if (mine) return; at = now; }                   // a line from a time to come: not taken; one kept before is brought to now
    const k = at + "|" + what + "|" + page; if (seen[k]) return; seen[k] = 1; trail.push({ at, what, page, who: mine ? (by || text(t.who, 80)) : text(t.who, 80) });
  };
  (Array.isArray(kept.trail) ? kept.trail : []).forEach((t) => line(t, false));
  (Array.isArray(sent.trail) ? sent.trail : []).slice(0, 200).forEach((t) => line(t, true));
  trail.sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0));
  return { actions: list, gone: goneOut, trail: trail.slice(0, TRAIL), at: now };
}

// ---- the emblem's rule: begin (one text, the same in templates/brand.js and functions/api/store.js; plan step PF0) ----
// A drawing someone gives is read, never searched for bad words: it is read tag by tag and written again from the drawing
// elements and attributes listed here, and from nothing else. So no script, no handler, no style sheet, no link, no picture
// from elsewhere, no foreign content and nothing after the drawing's end can come through, whatever way it is spelt; an
// address inside it may only name a part of the drawing itself (#id), and every id gets a mark of its own so that it can
// never stand for a part of the app. Read once from left to right (a long text costs its length); what cannot be read to
// its end is left out from there. The answer read again gives itself.
var EM_MAX = 2200000, EM_DEEP = 40, EM_COUNT = 20000, EM_VAL = 200000, EM_EL = {}, EM_AT = {}, EM_CSS = {}, EM_TX = { text: 1, tspan: 1, title: 1, desc: 1 };
("svg g defs title desc path rect circle ellipse line polyline polygon text tspan linearGradient radialGradient stop clipPath mask use " +
  "filter feGaussianBlur feOffset feMerge feMergeNode feColorMatrix feFlood feComposite feBlend feDropShadow").split(" ").forEach(function (n) { EM_EL[n.toLowerCase()] = n; });
("fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset opacity " +
  "stop-color stop-opacity font-family font-size font-weight font-style text-anchor dominant-baseline letter-spacing word-spacing display visibility clip-path clip-rule " +
  "mask filter color paint-order vector-effect flood-color flood-opacity").split(" ").forEach(function (n) { EM_CSS[n] = 1; EM_AT[n] = n; });
("id class style x y x1 y1 x2 y2 cx cy r rx ry d points width height viewBox preserveAspectRatio transform offset gradientUnits gradientTransform spreadMethod fx fy fr " +
  "textLength lengthAdjust dx dy rotate href xlink:href xmlns xmlns:xlink version clipPathUnits maskUnits maskContentUnits filterUnits primitiveUnits stdDeviation in in2 result " +
  "values type mode operator k1 k2 k3 k4 color-interpolation-filters aria-hidden role focusable").split(" ").forEach(function (n) { EM_AT[n.toLowerCase()] = n; });
function emId(id) { return id.indexOf("emb-") === 0 ? id : "emb-" + id; }
// a value that may name colours, lengths and the drawing's own parts: only the functions listed, an address only of the drawing's own
function emFn(v) {
  v = v.replace(/url\(\s*#([\w.-]+)\s*\)/g, function (m, id) { return "url(#" + emId(id) + ")"; });
  return v.replace(/url\(#[\w.-]+\)/g, "").replace(/(^|[^\w-])(rgb|rgba|hsl|hsla|var|translate|rotate|scale|matrix|skewX|skewY)\(/g, "$1").indexOf("(") >= 0 ? null : v;
}
function emVal(name, v) {
  v = v.replace(/[\t\n\r ]+/g, " ").trim();
  if (v.length > EM_VAL || /[&<>"\\\u0000-\u001f\u007f]/.test(v)) return null;
  if (name === "href" || name === "xlink:href") return /^#[\w.-]+$/.test(v) ? "#" + emId(v.slice(1)) : null;
  if (name === "id") return /^[\w.-]+$/.test(v) ? emId(v) : null;
  if (name === "class") return /^[\w -]+$/.test(v) ? v : null;
  if (name === "xmlns") return v === "http://www.w3.org/2000/svg" ? v : null;
  if (name === "xmlns:xlink") return v === "http://www.w3.org/1999/xlink" ? v : null;
  if (name === "style") {
    var keep = [];
    v.split(";").forEach(function (d) {
      var c = d.indexOf(":"), p = c < 0 ? "" : d.slice(0, c).trim().toLowerCase(), x = c < 0 ? null : emFn(d.slice(c + 1).trim());
      if (EM_CSS[p] === 1 && x) keep.push(p + ":" + x);
    });
    return keep.length ? keep.join(";") : null;
  }
  return emFn(v);
}
// one tag from its "<": { end, close, self, name, attrs } or null when it does not end
function emTag(s, i) {
  var n = s.length, j = i + 1, close = s.charAt(j) === "/", a, c, q, e, nm, val, attrs = [];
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
function emSkip(s, i, lname) {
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
function emClean(svg, rule) {
  var EL = rule && rule.el || EM_EL, AT = rule && rule.at || EM_AT;
  svg = String(svg == null ? "" : svg); if (svg.length > (rule && rule.max || EM_MAX)) return "";
  var out = [], stack = [], i = 0, n = svg.length, count = 0, lt, e, t, ln, at, seen, k, an, v, top;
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
export const emblem = emClean;

// ---- the logo's rule: begin (one text, the same in templates/filelook.js and functions/api/store.js; step TH-E) ----
// A logo someone gives (a page, an SVG drawing; observations 353 and 468) is read tag by tag and written again as one standalone SVG
// picture: its drawing with the page's own styles, its CSS and SVG animation kept; the elements listed here and nothing else, so no
// script, no event attribute, no embedded page and no address outside the file comes through, whatever way it is spelt. An address may
// name a part of the drawing (#id) or carry a picture or a font inside itself, a drawing inside it read by this same rule. The picture
// is shown by an <img>, which runs nothing. A page with several drawings gives its largest; one with none its first embedded picture.
// The answer read again gives itself.
var LG_MAX = 8 * 1048576, LG_EL = {}, LG_AT = {}, LG_MEMO = [], LG_TX = { text: 1, tspan: 1, textpath: 1, title: 1, desc: 1, a: 1 };
var LG_RAW = { script: 1, noscript: 1, template: 1, iframe: 1, object: 1, textarea: 1, title: 1, xmp: 1 };
var LG_CH = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0", copy: "\u00a9", reg: "\u00ae", trade: "\u2122", colon: ":", lpar: "(", rpar: ")", sol: "/", tab: " ", newline: " " };
("svg g defs symbol use title desc path rect circle ellipse line polyline polygon text tspan textPath image a switch style linearGradient radialGradient stop pattern " +
  "clipPath mask marker filter feBlend feColorMatrix feComponentTransfer feComposite feConvolveMatrix feDiffuseLighting feDisplacementMap feDistantLight feDropShadow " +
  "feFlood feFuncA feFuncB feFuncG feFuncR feGaussianBlur feImage feMerge feMergeNode feMorphology feOffset fePointLight feSpecularLighting feSpotLight feTile " +
  "feTurbulence animate animateTransform animateMotion mpath set").split(" ").forEach(function (n) { LG_EL[n.toLowerCase()] = n; });
("viewBox preserveAspectRatio gradientUnits gradientTransform spreadMethod patternUnits patternContentUnits patternTransform clipPathUnits maskUnits maskContentUnits " +
  "filterUnits primitiveUnits markerUnits markerWidth markerHeight refX refY textLength lengthAdjust startOffset pathLength stdDeviation baseFrequency numOctaves " +
  "stitchTiles tableValues kernelMatrix kernelUnitLength edgeMode targetX targetY preserveAlpha surfaceScale specularConstant specularExponent diffuseConstant " +
  "limitingConeAngle pointsAtX pointsAtY pointsAtZ xChannelSelector yChannelSelector attributeName attributeType repeatCount repeatDur calcMode keyTimes keySplines " +
  "keyPoints systemLanguage").split(" ").forEach(function (n) { LG_AT[n.toLowerCase()] = n; });
function lgText(v) {                                                 // a value as it reads: its references read, once
  return String(v).replace(/&(?:#x([0-9a-f]{1,6})|#(\d{1,7})|([a-z]{2,8}));?/gi, function (m, h, d, n) {
    if (n) { n = n.toLowerCase(); return Object.prototype.hasOwnProperty.call(LG_CH, n) ? LG_CH[n] : m; }
    var c = h ? parseInt(h, 16) : +d; return c > 0 && c < 0x110000 && (c < 0xd800 || c > 0xdfff) ? String.fromCodePoint(c) : "";
  }).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\ufffe\uffff]/g, "");
}
function lgEsc(v) { return v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
// a picture inside an address: PNG, JPEG, WebP and GIF as they are, a drawing read by this rule; anything else ""
function lgData(v, deep) {
  var i = v.indexOf(","), m = i > 0 && i < 200 ? /^\s*data:image\/(png|apng|jpe?g|webp|gif|svg\+xml)\s*((?:;[^;,]*)*)$/i.exec(v.slice(0, i)) : null; if (!m) return "";
  var k = m[1].toLowerCase(), b = v.slice(i + 1), t = "", r; if (/;\s*base64\s*$/i.test(m[2])) { b = b.replace(/\s+/g, ""); if (!/^[A-Za-z0-9+\/=]+$/.test(b)) return ""; } else if (k !== "svg+xml") return ""; else t = b;
  if (k !== "svg+xml") return "data:image/" + (k === "apng" ? "png" : k === "jpg" ? "jpeg" : k) + ";base64," + b;
  try { if (t) t = decodeURIComponent(t); else { t = atob(b); try { t = decodeURIComponent(escape(t)); } catch (e) {} } } catch (e) { return ""; }
  r = deep > 3 ? {} : lgRead(t, deep + 1); if (r.src) return r.src;
  return r.svg ? "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(r.svg))) : "";
}
// words of a style: every address the file's own, no function that fetches, no rule that brings another sheet in
function lgWords(t) {
  return t.replace(/(?:-webkit-)?image-set\s*\(|\b(?:url|src|image|element|expression|cross-fade)\s*\(/gi, "none(").replace(/\b(?:https?|ftp|file|wss?|javascript|vbscript|data)\s*:/gi, " ").replace(/\/\/[^\s"'()]*/g, " ");
}
function lgCss(t, deep) {
  t = t.replace(/<!\[CDATA\[|\]\]>|<!--|-->/g, " ").replace(/\/\*[\s\S]*?(?:\*\/|$)/g, " ").replace(/[\u0000-\u001f]+/g, " ")
    .replace(/\\(?:0{0,4}([46][1-9a-f]|[57][0-9a])\s?|([g-z]))/gi, function (m, h, c) { return c || String.fromCharCode(parseInt(h, 16)); })      // a letter written as an escape is that letter
    .replace(/@(?:import|namespace|charset)\b(?:"[^"]*"|'[^']*'|\([^)]*\)|[^;"'({}])*;?/gi, " ");
  var re = /\burl\(\s*(?:"([^"]*)"|'([^']*)'|([^"'()\s]*))\s*\)/gi, out = "", at = 0, m, v, d;
  while ((m = re.exec(t))) {
    v = (m[1] != null ? m[1] : m[2] != null ? m[2] : m[3] || "").trim(); out += lgWords(t.slice(at, m.index)); at = re.lastIndex;
    if (/^#[^\s"'()<>\\]+$/.test(v)) out += "url(" + v + ")";
    else if ((d = lgData(v, deep))) out += 'url("' + d + '")';
    else out += /^data:(?:font\/[\w.+-]+|application\/(?:x-)?font[\w.+-]*|application\/vnd\.ms-fontobject|application\/octet-stream)(?:;charset=[\w-]+)?;base64,[A-Za-z0-9+\/=]+$/i.test(v) ? 'url("' + v + '")' : "none";
  }
  return (out + lgWords(t.slice(at))).trim();
}
// one attribute -> [its name, its value], or null when it has no place
function lgAttr(ln, name, value, deep) {
  var n = name.toLowerCase(), v = lgText(value).replace(/\s+/g, " ");
  if (!/^[a-z_][\w.-]*(?::[\w.-]+)?$/.test(n) || /^on/.test(n) || /^(?:src|srcset|srcdoc|base|action|formaction|ping|data|target|download|xmlns|nonce)$/.test(n)) return null;
  if (n === "href" || n === "xlink:href") { v = v.trim(); if (!/^#[^\s"'()<>\\]+$/.test(v)) v = ln === "image" || ln === "feimage" ? lgData(v, deep) : ""; return v ? [n, v] : null; }
  if (n.indexOf(":") >= 0) return n === "xml:space" || n === "xml:lang" ? [n, v] : null;
  if (n === "style" || v.indexOf("(") >= 0) v = lgCss(v, deep);
  else if (/^\s*\/\/|(?:https?|ftp|file|wss?|javascript|vbscript|data)\s*:/i.test(v)) return null;
  return [LG_AT[n] || name, v];
}
// one tag from its "<": { end, close, self, name, attrs } or null when it does not end
function lgTag(s, i) {
  var n = s.length, j = i + 1, close = s.charAt(j) === "/", a, c, q, e, nm, val, attrs = []; if (close) j++;
  a = j; while (j < n && /[A-Za-z0-9:._-]/.test(s.charAt(j))) j++;
  if (j === a || !/[A-Za-z]/.test(s.charAt(a))) return null;
  var name = s.slice(a, j).toLowerCase();
  for (;;) {
    while (j < n && /\s/.test(s.charAt(j))) j++;
    if (j >= n) return null;
    c = s.charAt(j);
    if (c === ">") return { end: j + 1, close: close, self: false, name: name, attrs: attrs };
    if (c === "/") { if (s.charAt(j + 1) === ">") return { end: j + 2, close: close, self: true, name: name, attrs: attrs }; j++; continue; }
    a = j; j++; while (j < n && !/[\s=>\/]/.test(s.charAt(j))) j++;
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
function lgRead(text, deep) {                                         // -> { svg } or { src } (a page with only a picture) or { why }
  var s = String(text == null ? "" : text); if (s.length > LG_MAX) return { why: "This page is too large for a logo." };
  var n = s.length, i = 0, stack = [], out = null, root = null, best = null, css = [], first = "", skip = "", low = 0, lt, e, t, ln, k, at, seen, p, top; deep = deep || 0;
  function done() { while (stack.length) out.push("</" + LG_EL[stack.pop()] + ">"); var b = out.join(""); if (!best || b.length > best.body.length) best = { at: root, body: b }; out = null; }
  while (i < n) {
    lt = s.indexOf("<", i); top = stack.length ? stack[stack.length - 1] : "";
    if (!skip && top && LG_TX[top]) { t = lgText(s.slice(i, lt < 0 ? n : lt)); if (t) out.push(lgEsc(t)); }
    if (lt < 0) break; i = lt;
    if (s.substr(i, 4) === "<!--") { e = s.indexOf("-->", i + 4); if (e < 0) break; i = e + 3; continue; }
    if (s.substr(i, 9) === "<![CDATA[") { e = s.indexOf("]]>", i + 9); if (e < 0) break; if (!skip && top && LG_TX[top]) out.push(lgEsc(s.slice(i + 9, e).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ""))); i = e + 3; continue; }
    if (s.charAt(i + 1) === "!" || s.charAt(i + 1) === "?") { e = s.indexOf(">", i); if (e < 0) break; i = e + 1; continue; }
    t = lgTag(s, i); if (!t) { i++; continue; }
    i = t.end; ln = t.name;
    if (skip) { if (ln === skip) { if (t.close) { if (--low === 0) skip = ""; } else if (!t.self) low++; } continue; }
    if (t.close) {
      k = stack.lastIndexOf(ln);
      if (k >= 0) { while (stack.length > k) out.push("</" + LG_EL[stack.pop()] + ">"); if (!stack.length) done(); }
      continue;
    }
    if (ln === "style" || (LG_RAW[ln] && !(ln === "title" && out))) {   // words that are no tags, to the element's end
      if (t.self && out) continue;
      e = s.slice(i).search(new RegExp("</" + ln + "(?=[\\s>/])", "i")); if (e < 0) break;
      if (ln === "style") css.push(lgText(s.slice(i, i + e)));
      i += e; t = lgTag(s, i); if (!t) break; i = t.end; continue;
    }
    if (!out) {
      if (ln === "img" && !first) t.attrs.forEach(function (x) { if (!first && x[0].toLowerCase() === "src") first = lgData(lgText(x[1]), deep); });
      if (ln !== "svg") continue;
      out = []; root = {};
    }
    p = !LG_EL[ln]; at = []; seen = {};
    for (k = 0; !p && k < t.attrs.length; k++) {
      e = lgAttr(ln, t.attrs[k][0], t.attrs[k][1], deep); if (!e || seen[e[0]]) continue;
      seen[e[0]] = 1; at.push(e);
      if (e[0] === "attributeName" && /^\s*(?:on|(?:xlink:)?href)/i.test(e[1])) p = true;      // nothing moves an address or a handler
    }
    if (p) { if (!t.self) { skip = ln; low = 1; } continue; }
    if (!stack.length) at.forEach(function (x) { root[x[0]] = x[1]; });
    else out.push("<" + LG_EL[ln] + at.map(function (x) { return " " + x[0] + '="' + lgEsc(x[1]).replace(/"/g, "&quot;") + '"'; }).join("") + (t.self ? "/>" : ">"));
    if (!t.self) stack.push(ln); else if (!stack.length) done();
  }
  if (out) done();
  if (!best || !best.body.replace(/<\/svg>$/, "")) return first ? { src: first } : { why: "This page holds no drawing or picture to use as a logo." };
  // its own size: its width and height where both are plain lengths, else its viewBox's
  var r = best.at, vb = /^\s*[-\d.e]+[\s,]+[-\d.e]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*$/i.exec(r.viewBox || ""), px = /^\s*(\d*\.?\d+)(?:px)?\s*$/, w = px.exec(r.width || ""), h = px.exec(r.height || "");
  delete r.width; delete r.height; if (w && h) { r.width = w[1]; r.height = h[1]; } else if (vb) { r.width = vb[1]; r.height = vb[2]; }
  css = css.map(function (x) { return lgCss(x, deep); }).filter(Boolean).join("\n");
  return { svg: '<svg xmlns="http://www.w3.org/2000/svg"' + (/ xlink:href="/.test(best.body) ? ' xmlns:xlink="http://www.w3.org/1999/xlink"' : "") +
    Object.keys(r).map(function (k) { return " " + k + '="' + lgEsc(r[k]).replace(/"/g, "&quot;") + '"'; }).join("") + ">" + (css ? "<style>" + lgEsc(css) + "</style>" : "") + best.body };
}
// a logo's picture as it may be kept: a drawing read by the rule, any other picture as it is; "" when it is none
function lgSrc(src) {
  if (typeof src !== "string") return ""; if (!/^data:image\/svg/i.test(src)) return lgData(src, 0);
  for (var i = 0; i < LG_MEMO.length; i++) if (LG_MEMO[i][0] === src || LG_MEMO[i][1] === src) return LG_MEMO[i][1];
  var out = lgData(src, 0); LG_MEMO.push([src, out]); if (LG_MEMO.length > 24) LG_MEMO.shift(); return out;
}
// ---- the logo's rule: end ----
export const logo = lgSrc;
// a theme's logo as the store keeps and serves it: a picture (animated ones too, observation 468), a drawing written again by the logo's rule above
const logoKept = (l) => {
  if (!l || typeof l !== "object" || typeof l.src !== "string" || l.src.length > 4400000 || !/^data:image\/(svg\+xml|png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(l.src)) return "";
  const src = lgSrc(l.src); return src.length <= 4400000 ? src : "";
};

// ---- the company's settings
const CO = "company-v1", CO_AT = "company-at-v1", PART = 20 * 1048576, PARTS = 8, HEX = /^#[0-9A-Fa-f]{6}$/;
const SHADES = ["brand", "strong", "ink", "deep", "title", "titleOnDark"], NAMES = ["name", "short", "product", "productShort", "currency"];
const tplKey = (at, i) => "company-tpl|" + at + "|" + i;
const tplAt = (v) => (/^[0-9a-z]{6,24}$/.test(String(v || "")) ? String(v) : "");

// ---- the site's rule: begin (step DM2) ----
const SITE_ADDR = /^https:\/\/[A-Za-z0-9.-]{1,253}(?::\d{1,5})?(?:\/[^\s#?<>"'`\\]{0,240})?$/;
export function siteClean(v) {
  const o = {}; if (!v || typeof v !== "object" || Array.isArray(v)) return o;
  if ("address" in v) { const a = typeof v.address === "string" ? v.address.trim() : ""; o.address = a.length <= 300 && SITE_ADDR.test(a) ? a : ""; }
  return o;
}
// ---- the site's rule: end ----

export function basics(v) {
  if (!v || typeof v !== "object" || Array.isArray(v) || typeof v.brand !== "string" || !HEX.test(v.brand)) return null;
  const f = (x) => (typeof x === "string" && CV_FONT.test(x) ? x : "");
  return { brand: v.brand.toUpperCase(), heading: f(v.heading), body: f(v.body), lg: v.lg >= 0 && v.lg < 8 && v.lg === Math.floor(v.lg) ? v.lg : -1 };
}
// a design theme's sections Dashboards and Data while each sets its own (observation 430, step DT3): the strict copies of `dash` and
// `data` in templates/views/lib/widgets/dlook.js (PORTAL.dlook): change them together (tools/check-store.mjs)
export function dash(v) {
  if (!v || typeof v !== "object" || Array.isArray(v) || !v.colours || typeof v.colours !== "object" || Array.isArray(v.colours) || typeof v.colours.brand !== "string" || !HEX.test(v.colours.brand)) return null;
  const f = (x) => (typeof x === "string" && CV_FONT.test(x) ? x : ""), out = { colours: {}, heading: f(v.heading), body: f(v.body) };
  SHADES.forEach((k) => { if (typeof v.colours[k] === "string" && HEX.test(v.colours[k])) out.colours[k] = v.colours[k].toUpperCase(); });
  if (typeof v.r === "number" && isFinite(v.r)) out.r = Math.max(0, Math.min(32, Math.round(v.r)));
  if (v.border === 0 || v.border === 1) out.border = v.border;
  if (v.shadow === 0 || v.shadow === 1) out.shadow = v.shadow;
  return out;
}
export function data(v) {
  if (!v || typeof v !== "object" || Array.isArray(v)) return null;
  const h = (x) => (x === "theme" ? "theme" : typeof x === "string" && HEX.test(x) ? x.toUpperCase() : "");
  const out = { head: h(v.head), fig: h(v.fig), lines: v.lines === 0 ? 0 : 1 };
  ["tot", "bar"].forEach((k) => { if (typeof v[k] === "string" && HEX.test(v[k])) out[k] = v[k].toUpperCase(); });
  ["heading", "body"].forEach((k) => { if (typeof v[k] === "string" && CV_FONT.test(v[k])) out[k] = v[k]; });
  return out;
}
// a design theme's section Downloaded file (step DT4; the foot's words it sets since step TH-F): the strict copy of `fileKeep` in
// templates/filelook.js (with `footSet` and `footKeep`)
const FOOT_URL = /^(https:\/\/[^\s<>"'`]{3,300}|mailto:[^\s<>"'`@]{1,64}@[^\s<>"'`@]{1,200})$/, FOOT_SHAPES = ["globe", "people", "play", "chat", "camera", "mail", "link"];
const footWord = (v, n) => v.replace(/[\x00-\x1f<>{}]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
const footUrl = (v, mail) => { v = typeof v === "string" ? v.trim() : ""; return FOOT_URL.test(v) && (mail || v.indexOf("https://") === 0) ? v : ""; };
export function file(v) {
  if (!v || typeof v !== "object" || Array.isArray(v)) return null;
  const out = { band: v.band === 0 ? 0 : 1, name: v.name === 0 ? 0 : 1, foot: v.foot === 0 ? 0 : 1 };
  if (typeof v.about === "string") out.about = footWord(v.about, 240);
  if (typeof v.web === "string") out.web = footUrl(v.web, false);
  if (typeof v.rights === "string") out.rights = footWord(v.rights, 80);
  if (Array.isArray(v.links)) {
    out.links = [];
    v.links.forEach((x) => {
      if (out.links.length >= 6 || !x || typeof x !== "object") return;
      const name = typeof x.name === "string" ? footWord(x.name, 40) : "", url = footUrl(x.url, true);
      if (name && url) out.links.push({ name, url, shape: FOOT_SHAPES.indexOf(x.shape) >= 0 ? x.shape : "link" });
    });
  }
  return out;
}
// what the sections the core engine's table adds to a design theme keep while each sets its own (step DT5): the strict copy of
// `sectsKeep` in templates/core.js (PORTAL.core): { "<row id>": { "<key>": 0 to 99 | "#RRGGBB" } }; change the two together (tools/check-store.mjs)
export function sects(v) {
  const ID = /^[a-z][a-z0-9-]{0,29}$/, obj = (x) => !!x && typeof x === "object" && !Array.isArray(x), out = {};
  let n = 0;
  if (!obj(v)) return null;
  Object.keys(v).sort().forEach((id) => {
    const x = v[id], o = {};
    let m = 0;
    if (!ID.test(id) || !obj(x) || n >= 24) return;
    Object.keys(x).sort().forEach((k) => {
      const y = x[k];
      if (!ID.test(k) || m >= 8) return;
      if (typeof y === "number" && y === Math.floor(y) && y >= 0 && y <= 99) { o[k] = y; m++; } else if (typeof y === "string" && HEX.test(y)) { o[k] = y.toUpperCase(); m++; }
    });
    if (m) { out[id] = o; n++; }
  });
  return n ? out : null;
}
export function company(sent, by, now) {
  // what is kept of what was sent: names, words, the blocks of Ops KPIs, colours, a logo, an emblem, the ground's picture, a cover's and a closing slide's stamps, a theme's canvases. Nothing else has a place here
  // (a design theme never changes the app's look: no theme values and no font files are kept, and those sent are dropped).
  sent = sent && typeof sent === "object" ? sent : {};
  if (sent.cleared === true) return { at: now, by, cleared: true };
  const out = { at: now, by }, names = sent.names && typeof sent.names === "object" ? sent.names : {}, cols = sent.colours && typeof sent.colours === "object" ? sent.colours : null;
  NAMES.forEach((k) => { const v = text(names[k], 80); if (v) (out.names = out.names || {})[k] = v; });
  // the words of the company's trade: for each key a word, or { one, many } with { one, many } in French and Spanish; words only
  const tm = sent.terms && typeof sent.terms === "object" && !Array.isArray(sent.terms) ? sent.terms : null;
  if (tm) Object.keys(tm).slice(0, 24).forEach((k) => {
    if (!/^[A-Za-z]{1,24}$/.test(k)) return;
    const w = (v) => typeof v === "string" ? text(v.replace(/[<>{}]/g, " ").replace(/\s+/g, " ").trim(), 60) : "";      // a word: no markup, no placeholder
    const f = (v) => { if (typeof v === "string") v = { one: v }; if (!v || typeof v !== "object") return null; const one = w(v.one); if (!one) return null; const o = { one }; const many = w(v.many); if (many) o.many = many; return o; };
    const en = f(tm[k]) || {};                                   // a word in French or Spanish alone is kept too: the build's English stays under it
    ["fr", "es"].forEach((l) => { const x = tm[k] && typeof tm[k] === "object" ? f(tm[k][l]) : null; if (x) en[l] = x; });
    if (Object.keys(en).length) (out.terms = out.terms || {})[k] = en;
  });
  // Settings > Admin Control (plan step OL0): the surfaces each capability is switched off on, by its key in the core engine's one table.
  // The same rule as `clean` in templates/core.js and `admin` in engine/company.py: change the three together.
  if (sent.admin && typeof sent.admin === "object" && !Array.isArray(sent.admin)) {
    const ad = {}; let n = 0;
    Object.keys(sent.admin).sort().forEach((k) => {
      if (!/^[a-z][a-z0-9-]{0,29}$/.test(k) || n >= 80) return;
      const v = sent.admin[k], l = ["slides", "dashboards", "data"].filter((s) => Array.isArray(v) && v.indexOf(s) >= 0);
      if (l.length) { ad[k] = l; n++; }
    });
    if (n) out.admin = ad;
  }
  // The app's own web address (step DM2, Settings > Web address): `site` { address? }, only when an editor set it (present is set, also
  // when empty). The same rule as `site.clean` in templates/brand.js and `address` in engine/company.py: change them together
  // (tests/test_site.py).
  const st = siteClean(sent.site); if (Object.keys(st).length) out.site = st;
  // the blocks of Ops KPIs and the order of their tabs: the portal's own by their keys, and blocks of the company's own, each a
  // name, and for a join with the chargeback lines the ID it is joined on and the column that holds it. Words only: no figure,
  // no file (a block's figures are uploaded in each browser). The page applies the rules in full (templates/brand.js, ops).
  if (Array.isArray(sent.ops)) {
    const w = (v, n) => typeof v === "string" ? text(v.replace(/[<>{}]/g, " ").replace(/\s+/g, " ").trim(), n) : "";
    out.ops = sent.ops.slice(0, 16).map((v) => {
      if (typeof v === "string") return /^(team|projects|chrs|run)$/.test(v) ? v : null;
      if (!v || typeof v !== "object" || Array.isArray(v)) return null;
      const name = w(v.name, 40); if (!name) return null;
      const b = { name }, id = w(v.id, 24); if (/^[a-z0-9-]{1,24}$/.test(id)) b.id = id;
      if (v.join === "workId" || v.join === "personId") { b.join = v.join; const col = w(v.column, 60); if (col) b.column = col; }
      return b;
    }).filter(Boolean);
  }
  if (cols && HEX.test(String(cols.brand || ""))) { out.colours = {}; SHADES.forEach((k) => { if (HEX.test(String(cols[k] || ""))) out.colours[k] = String(cols[k]).toUpperCase(); }); }
  // a design theme's Basics while its slides set their own (observation 430, step DT1): the strict copy of `basics` in templates/brand.js
  const bs = basics(sent.basics); if (bs) out.basics = bs;
  const dh = dash(sent.dash); if (dh) out.dash = dh;
  const dt = data(sent.data); if (dt) out.data = dt;
  const fk = file(sent.file); if (fk) out.file = fk;
  const sk = sects(sent.sects); if (sk) out.sects = sk;
  // the default theme was chosen in Settings, so it dresses the app (observation 464; `dress` in templates/brand.js reads it): the mark alone
  if (sent.app === 1) out.app = 1;
  const logo = sent.logo, emblem = sent.emblem;
  // a design theme's logos: pictures only, eight at most, 12 MB in all; `main` says which one is the main logo
  if (Array.isArray(sent.logos)) {
    let room = 12000000;
    sent.logos.slice(0, 8).forEach((l) => {
      const src = logoKept(l); if (!src || src.length > room) return;
      room -= src.length; (out.logos = out.logos || []).push({ name: text(l.name, 120) || "Logo", src });
    });
    if (out.logos) out.main = Math.min(out.logos.length - 1, Math.max(0, Math.floor(+sent.main || 0)));
  }
  // the pictures shapes show on the theme's slides (item w): pictures only, eight at most, 12 MB in all, with their size in pixels
  if (Array.isArray(sent.spics)) {
    let room = 12000000;
    sent.spics.slice(0, 8).forEach((l) => {
      if (!l || typeof l !== "object" || typeof l.src !== "string" || l.src.length > 4400000 || l.src.length > room || !/^data:image\/(svg\+xml|png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(l.src)) { (out.spics = out.spics || []).push(null); return; }
      room -= l.src.length; (out.spics = out.spics || []).push({ name: text(l.name, 120) || "Picture", src: l.src, w: Math.max(1, Math.min(20000, Math.floor(+l.w || 1))), h: Math.max(1, Math.min(20000, Math.floor(+l.h || 1))) });
    });
    if (out.spics && !out.spics.some(Boolean)) delete out.spics;
  }
  // the picture on the ground of the theme's slides (item f of 8 December 2026): a picture only, 7 MB of text at most, with its size in pixels
  const gp = sent.gpic;
  if (gp && typeof gp === "object" && typeof gp.src === "string" && gp.src.length <= 7000000 && /^data:image\/(svg\+xml|png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(gp.src))
    out.gpic = { name: text(gp.name, 120) || "Picture", src: gp.src, w: Math.max(1, Math.min(20000, Math.floor(+gp.w || 1))), h: Math.max(1, Math.min(20000, Math.floor(+gp.h || 1))) };
  // a cover and a closing slide of the theme's own: each a presentation file kept in parts
  ["cover", "closing"].forEach((k) => {
    const f = sent[k];
    if (f && typeof f === "object" && tplAt(f.at) && f.parts >= 1 && f.parts <= PARTS && f.parts === Math.floor(f.parts)) out[k] = { at: tplAt(f.at), name: text(f.name, 120), parts: f.parts, size: Math.max(0, Math.floor(+f.size || 0)) };
  });
  const lgs = logoKept(logo); if (lgs) out.logo = { name: text(logo.name, 120), src: lgs };
  // an emblem: a drawing, kept as the emblem's rule above writes it again (never as it was sent); one that holds no drawing has no place
  if (emblem && typeof emblem === "object" && typeof emblem.svg === "string" && emblem.svg.length <= EM_MAX) { const svg = emClean(emblem.svg); if (svg) out.emblem = { name: text(emblem.name, 120), svg }; }
  // the theme's look and its three canvases (its cover, its main page, its closing slide; plan step S9 of docs/plan-editor.md): values
  // only, cleaned by the strict copy of the page's own rule (templates/canvas.js, `clean`: `canvas` below). A slide plan has no place
  // here since plan step D1 (its rule went with the old theme screen): one an older page sends is dropped; one kept before is carried
  // into canvases by each browser as it takes it
  const cv = canvas(sent.canvas); if (cv && (cv.look || cv.cover || cv.main || cv.closing)) out.canvas = cv;
  return out;
}
// a font's name as the page takes it (no markup, no quotes, no rule of CSS: templates/canvas.js, the same rule)
const CV_FONT = /^[^"\\;:<>{}()\/\u0000-\u001f]{1,60}$/;
// ---- a theme's canvases (docs/canvas-contract.md): the strict copy of the page's own rule for a theme (templates/canvas.js,
// clean(doc, "theme"): change the two together; tools/check-store.mjs runs both on one corpus and fails on any difference).
// Only what a theme's three canvases may hold: a slide's own (where it leads, a note, a picture of its own, a live chart, and since
// plan step S13a a table: "Tables on slides only") has no place here. The default theme is sent as `canvas` since plan step S9.
const CV_THEME = ["cover", "main", "closing"], CV_SPECIAL = ["cover", "closing"];
const CV_KINDS = {
  title: { where: CV_THEME, least: [0.8, 0.2], fixed: 1 }, subtitle: { where: CV_THEME, least: [0.8, 0.15], fixed: 1 },
  main: { where: ["main"], least: [1.5, 0.8], fixed: 1 }, num: { where: ["main"], least: [0.2, 0.1], fixed: 1 },
  logo: { where: CV_THEME, least: [0.3, 0.1] }, box: { where: ["main"], least: [0.3, 0.2] },
  shape: { where: CV_THEME, least: [0.05, 0.05] }, text: { where: CV_THEME, least: [0.05, 0.05] }, pic: { where: CV_THEME, least: [0.05, 0.05] },
  icon: { where: CV_THEME, least: [0.05, 0.05] }, art: { where: CV_SPECIAL, least: [0, 0] },
};
// the canvas's former icons (step S11c): each name, kept with no weight, is its Lucide twin at the weight it was drawn with (templates/icons.js
// OLD: the page's cleaner reads that table; this is its strict copy: change the two together)
const CV_OLD = { check: "check", cross: "x", plus: "plus", arrow: "arrow-right", star: "star", heart: "heart", home: "house", user: "user", people: "users",
  chart: "chart-column", trend: "trending-up", pie: "chart-pie", target: "target", flag: "flag", idea: "lightbulb", gear: "settings", globe: "globe",
  mail: "mail", phone: "phone", calendar: "calendar", clock: "clock-3", lock: "lock", shield: "shield-check", bolt: "zap", leaf: "leaf",
  coin: "circle-dollar-sign", cart: "shopping-cart", doc: "file-text", folder: "folder", chat: "message-square", pin: "map-pin", search: "search",
  link: "link", cloud: "cloud", trophy: "trophy", info: "info", warning: "triangle-exclamation-point" };
const CV_OBJS = 80, CV_FOBJS = 600, CV_PARAS = 60, CV_CHARS = 600, CV_PICS = 8, CV_LOGOS = 8, CV_RUNS = 800;
// one rule of colour names (plan step OL2): the canvas's names and a page's own (templates/canvas/model.js, PAGE_INKS)
const CV_NAMES = ["brand", "strong", "ink", "deep", "dark", "grey", "white", "panel", "title", "tx", "tx2", "s2", "s3", "warn", "bad"];
const CV_TOKENS = ["brand", "strong", "ink", "deep", "dark", "grey", "white", "panel"], CV_LINES = ["line", "arrow", "elbow", "curve"], CV_ENDS = ["tri", "arrow", "stealth", "oval", "diamond"];
// lines that stay joined (plan step S6c): each end of a line may name a thing of its own canvas and one of its four dots (`j1`, `j2`:
// { id, d }); an elbow or a curve keeps the way it takes (`way`). What may hold a line's end: a shape that is no line, a text, a picture,
// an icon, a table, a place for content and a live chart (templates/canvas.js, `joins`: the same rule; a chart stands on slides alone,
// which the store never keeps)
// Since round step R9 an end may name one of the thing's own connection sites instead (`s`), a line may take a way of four or five
// parts, and keeps where it bends (`bend`: lengths in inches, as many as its way has bends) and whether by hand (`hb`)
const CV_BENDS = ["elbow", "curve"], CV_WAYS = ["v", "hv", "vh", "h4", "v4", "h5", "v5"], CV_WAYN = { "": 1, v: 1, hv: 0, vh: 0, h4: 2, v4: 2, h5: 3, v5: 3 }, CV_SITE_MAX = 24, CV_JOINS = { shape: 1, text: 1, pic: 1, icon: 1, table: 1, box: 1, chart: 1 };
const CV_PRESETS = ["rect", "roundRect", "ellipse", "triangle", "diamond", "pentagon", "hexagon", "line", "arrow", "elbow", "curve",
  "rightArrow", "leftArrow", "upArrow", "downArrow", "leftRightArrow", "chevron", "homePlate", "star4", "star5", "star6", "star8",
  "wedgeRectCallout", "wedgeRoundRectCallout", "wedgeEllipseCallout", "cloudCallout", "leftBracket", "rightBracket", "bracketPair", "leftBrace", "rightBrace",
  // the rest of a presentation program's gallery, in the gallery's own order (plan step SH1)
  "snip1Rect", "snip2SameRect", "snip2DiagRect", "snipRoundRect", "round1Rect", "round2SameRect", "round2DiagRect", "rtTriangle",
  "parallelogram", "trapezoid", "heptagon", "octagon", "decagon", "dodecagon", "pie", "pieWedge", "chord", "teardrop", "frame",
  "halfFrame", "corner", "diagStripe", "plus", "plaque", "can", "cube", "bevel", "donut", "noSmoking", "blockArc", "foldedCorner",
  "smileyFace", "heart", "lightningBolt", "sun", "moon", "cloud", "arc", "bracePair", "funnel", "gear6", "gear9", "upDownArrow",
  "quadArrow", "leftRightUpArrow", "bentArrow", "uturnArrow", "leftUpArrow", "bentUpArrow", "curvedRightArrow", "curvedLeftArrow",
  "curvedUpArrow", "curvedDownArrow", "stripedRightArrow", "notchedRightArrow", "circularArrow", "leftCircularArrow", "swooshArrow",
  "rightArrowCallout", "leftArrowCallout", "upArrowCallout", "downArrowCallout", "leftRightArrowCallout", "upDownArrowCallout",
  "quadArrowCallout", "mathPlus", "mathMinus", "mathMultiply", "mathDivide", "mathEqual", "mathNotEqual", "flowChartProcess",
  "flowChartAlternateProcess", "flowChartDecision", "flowChartInputOutput", "flowChartPredefinedProcess", "flowChartInternalStorage",
  "flowChartDocument", "flowChartMultidocument", "flowChartTerminator", "flowChartPreparation", "flowChartManualInput", "flowChartManualOperation",
  "flowChartConnector", "flowChartOffpageConnector", "flowChartPunchedCard", "flowChartPunchedTape", "flowChartSummingJunction",
  "flowChartOr", "flowChartCollate", "flowChartSort", "flowChartExtract", "flowChartMerge", "flowChartOnlineStorage", "flowChartDelay",
  "flowChartMagneticTape", "flowChartMagneticDisk", "flowChartMagneticDrum", "flowChartDisplay", "flowChartOfflineStorage", "star7",
  "star10", "star12", "star16", "star24", "star32", "irregularSeal1", "irregularSeal2", "ribbon2", "ribbon", "ellipseRibbon2",
  "ellipseRibbon", "leftRightRibbon", "verticalScroll", "horizontalScroll", "wave", "doubleWave", "borderCallout1", "borderCallout2",
  "borderCallout3", "accentCallout1", "accentCallout2", "accentCallout3", "callout1", "callout2", "callout3", "accentBorderCallout1",
  "accentBorderCallout2", "accentBorderCallout3", "actionButtonBackPrevious", "actionButtonForwardNext", "actionButtonBeginning",
  "actionButtonEnd", "actionButtonHome", "actionButtonInformation", "actionButtonReturn", "actionButtonMovie", "actionButtonDocument",
  "actionButtonSound", "actionButtonHelp", "actionButtonBlank",
  "polyStar", "blob", "waveBand",
  "pebble", "squircle", "egg", "bean", "petal", "leaf", "flame", "flower", "clover", "pillShape", "roundTriangle", "roundHexagon", "curvedTriangle", "lens", "archShape", "slantCard", "cutCard", "leafCard", "sparkle", "softStar", "tag", "bookmark", "pennant", "ticket", "rosette", "burstSeal", "wavySeal", "thoughtBubble", "medal", "cornerSash", "shieldShape", "folderTab", "taperArrow", "ribbonArrow", "splitArrow", "softChevron", "doubleChevron", "dottedTrail", "spiral",
  "ringPart", "pieSlice", "pyramidLayer", "funnelSlice", "puzzlePiece", "honeycomb", "gearShape", "overlapShape", "mapPin", "milestoneFlag", "targetShape", "stairsShape", "layersShape", "phoneFrame", "browserWindow", "laptopFrame", "instantPhoto", "archFrame", "cornerMarks", "tornPaper", "tapeStrip", "markerStroke", "circleIt", "squiggle", "handArrow", "braceLabel", "measureMark", "spotMark", "tickStamp", "crossOut", "progressPill", "progressRing", "ratingStars", "batteryShape", "signalBars", "levelDots", "countdownShape", "toggleShape", "pulseShape",
  "stackDiscs", "prism", "pyramid", "cone", "ball", "podium", "liftCard", "foldRibbon", "solidArrow", "server", "personShape", "teamShape", "screenShape", "lockShape", "queue", "message", "timer", "building", "globeShape",
  "processChain", "cycle", "stepsGoal", "roadMap", "quadrant", "layerPyramid", "stageFunnel", "hubSpokes", "fishbone", "timeline", "threeCircles", "treeChart", "lanes",
  "dotGrid", "halftoneFade", "stripes", "gridLines", "confetti", "cornerRings", "waveHorizon", "mountainHorizon", "scallopEdge", "dividerLine", "sideBand", "softMesh", "brushStroke"];
// the further forms a shape read from a file may be, and its adjustments by their names (round step R6b)
const CV_FORMS = ["rtTriangle", "parallelogram", "trapezoid", "heptagon", "octagon", "decagon", "dodecagon", "upDownArrow", "notchedRightArrow", "star7", "star10", "star12", "star16", "star24", "star32",
  "cloud", "plus", "heart", "donut", "arc", "pie", "chord", "frame", "halfFrame", "snip1Rect", "snip2SameRect", "round1Rect", "teardrop",
  "chartPlus", "chartStar", "chartX", "cornerTabs", "leftRightCircularArrow", "nonIsoscelesTrapezoid", "plaqueTabs", "squareTabs"], CV_AV = /^adj[1-8]?$/;
const CV_ROLES = ["h", "b", "n", "v", "q", "by", "go"], CV_PLACES = ["title", "line2", "by", "contact"], CV_FITS = ["fill", "fit", "stretch", "tile"];
const CV_ID = /^o[a-z0-9]{7}$/, CV_SP = /^\d{1,9}$/, CV_IC = /^[a-z0-9]+(?:-[a-z0-9]+)*$/, CV_STAMP = /^[\w.:-]{1,40}$/, CV_MOVE = /^[a-z][A-Za-z0-9]{0,23}$/;
const CV_WORD_PT = 400;      // the largest a word of a text or a shape is written (step OP1)
const CV_F_NUM = { pt: [3, 96], lh: [0.7, 3], ls: [-5, 20], ind: [0, 4], sb: [0, 72], sa: [0, 72], fa: [0, 95], lw: [0, 12], pad: [0, 1], r: [0, 40], fw: [300, 700], op: [0, 100], lt: [0, 95], oa: [0, 95],
  cols: [1, 6], cgap: [0, 2], tga: [0, 359.99], tlw: [0.25, 6], hw: [0, 40], hs: [0, 99] };
const CV_F_ONE = { va: ["sup", "sub"], al: ["left", "center", "right", "justify"], an: ["t", "m", "b"], list: ["bullet", "number"], ld: ["solid", "dash", "dot"], fit: ["shrink", "grow", "none"],
  dir: ["h", "v90", "v270", "stk", "u45", "d45"], case: ["title", "upper"], grad: ["lin", "rad", "rect", "path"], bl: ["multiply", "screen", "overlay", "darken", "lighten"], cap: ["rnd", "sq"], wrap: ["none", "on"],
  fk: ["pic", "tex", "pat", "bg"], cmpd: ["dbl", "thickThin", "thinThick", "tri"], jn: ["rnd", "bev", "mit"], tfk: ["grad", "none"], warp: ["arch", "archdn", "circle"] };      // words on a curve (round step R6d)
// round step R11: a fill's picture (a theme's, by its place: a theme keeps no picture inside a format), texture or pattern by its
// name, a line's own gradient, an arrowhead's size at each end (templates/canvas.js: change the two together)
const CV_TEXTURES = ["paper", "canvas", "linen", "sand", "granite", "wood", "cork", "mesh"];
const CV_PATTERNS = ["pct10", "pct25", "pct50", "pct75", "ltHorz", "dkHorz", "ltVert", "dkVert", "ltDnDiag", "ltUpDiag", "dkDnDiag", "dkUpDiag", "smGrid", "lgGrid", "diagCross", "smCheck",
  "lgCheck", "dotGrid", "horzBrick", "diagBrick", "weave", "wave", "zigZag", "trellis", "plaid", "divot", "sphere", "shingle"];
const CV_HEAD_Z = /^[sml]{2}$/;
// a line's exact dash pattern, kept only while its kind still says it; a text's four insets in inches (round step R6c)
const CV_DASHES = ["sysDash", "sysDot", "dash", "dot", "lgDash", "dashDot", "lgDashDot", "sysDashDot", "lgDashDotDot", "sysDashDotDot"];
const cvDashKind = (dp) => (/dot/i.test(dp) && !/dash/i.test(dp) ? "dot" : "dash");
const CV_F_ON = ["b", "i", "u", "s", "sh", "ck"], CV_F_COL = ["c", "hl", "fill", "fill2", "ln", "tc2", "tln", "acc", "oth"], CV_FX = ["drop", "inner", "glow", "blur", "refl", "3d", "bgblur"];
// round step R12, effects (a strict copy of `fxOne` in templates/canvas.js: change the two together)
const CV_FX_KEYS = { drop: "x y b a c s sy kx", inner: "x y b a c", glow: "b a c", blur: "b", bgblur: "b", refl: "a s d b", "3d": "bv bw bh dz dc cw cc mat lit rx ry rz pv" };
const CV_FX_LIM = { x: [-50, 50], y: [-50, 50], b: [0, 100], a: [0, 100], s: [1, 200], sy: [1, 200], kx: [-80, 80], d: [0, 100], bw: [0, 100], bh: [0, 100], dz: [0, 200], cw: [0, 50], rx: [0, 359.9], ry: [0, 359.9], rz: [0, 359.9], pv: [0, 120] };
const CV_FX_NAME = {
  bv: ["circle", "relaxedInset", "cross", "coolSlant", "angle", "softRound", "convex", "slope", "divot", "riblet", "hardEdge", "artDeco"],
  mat: ["matte", "warmMatte", "plastic", "metal", "dkEdge", "softEdge", "flat", "softmetal", "clear", "powder"],
  lit: ["threePt", "balanced", "soft", "harsh", "flood", "contrast", "morning", "sunrise", "sunset", "chilly", "freezing", "flat", "twoPt", "glow", "brightRoom"] };
const CV_SIZES = ["title", "subtitle", "heading", "body", "small"], CV_FACES = ["heading", "body"];
const CV_TILE = { r: [0, 32], box: [0, 32], small: [0, 24], ctl: [20, 48], pad: [0, 40], gap: [0, 48] }, CV_TILES = ["r", "box", "small", "ends", "ctl", "shadow", "border", "pad", "gap"];
const cvObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const cvR2 = (x) => Math.round(x * 100) / 100;
const cvNum = (v, lo, hi) => (typeof v === "number" && isFinite(v) ? cvR2(Math.max(lo, Math.min(hi, v))) : undefined);
const cvWhole = (v, lo, hi) => (typeof v === "number" && isFinite(v) ? Math.round(Math.max(lo, Math.min(hi, v))) : undefined);
const cvOn = (v) => v === 1 || v === true;
const cvWords = (v, cap) => (typeof v === "string" ? v.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").slice(0, cap) : "");
const cvLine = (v, cap) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, cap) : "");
const cvColour = (c, none) => (typeof c !== "string" ? "" : HEX.test(c) ? c.toUpperCase() : CV_NAMES.indexOf(c) >= 0 ? c : none && c === "none" ? "none" : "");
const cvFont = (v) => (typeof v === "string" && CV_FONT.test(v.trim()) ? v.trim() : "");
const cvJoins = (q) => cvObj(q) && CV_JOINS[q.k] === 1 && !(q.k === "shape" && CV_LINES.indexOf(q.p) >= 0);
const cvJoinOf = (j) => (cvObj(j) && typeof j.id === "string" && CV_ID.test(j.id) && (j.d === 0 || j.d === 1 || j.d === 2 || j.d === 3) ? { id: j.id, d: j.d } : cvObj(j) && typeof j.id === "string" && CV_ID.test(j.id) && typeof j.s === "number" && j.s >= 0 && j.s < CV_SITE_MAX && Math.floor(j.s) === j.s ? { id: j.id, s: j.s } : null);
const cvBendOf = (b, way) => { const k = CV_WAYN[way || ""]; return Array.isArray(b) && k > 0 && b.length === k && b.every((v) => typeof v === "number" && isFinite(v)) ? b.map((v) => cvR2(Math.max(-60, Math.min(60, v)))) : null; };
function cvFmt(f) {
  if (!cvObj(f)) return null;
  const o = {}, ft = cvFont(f.font); if (ft) o.font = ft;
  Object.keys(CV_F_NUM).forEach((k) => { let v = f[k]; const L = CV_F_NUM[k]; if (typeof v !== "number" || !isFinite(v)) return; v = Math.max(L[0], Math.min(L[1], v)); o[k] = k === "ind" || k === "cols" || k === "hw" || k === "hs" ? Math.round(v) : k === "fw" ? Math.round(v / 100) * 100 : cvR2(v); });
  Object.keys(CV_F_ONE).forEach((k) => { if (CV_F_ONE[k].indexOf(f[k]) >= 0) o[k] = f[k]; });
  CV_F_ON.forEach((k) => { if (f[k] === 0 || f[k] === 1 || f[k] === true || f[k] === false) o[k] = f[k] ? 1 : 0; });
  CV_F_COL.forEach((k) => { const c = cvColour(f[k], true); if (c) o[k] = c; });
  if (!o.hw) { delete o.hw; delete o.hs; } else if (!o.hs) delete o.hs;      // the hand-drawn look (plan step SH6)
  if (f.fl === 1 || f.fl === -1) o.fl = f.fl;      // a dashed line's dashes flow the way it leads (1) or back (-1) (plan step SH9)
  if (Array.isArray(f.gs)) {                                         // a gradient's own stops and its angle (round step R6b)
    const gs = [];
    f.gs.slice(0, 8).forEach((st) => { if (!cvObj(st)) return; const c = cvColour(st.c), p = cvNum(st.p, 0, 100); if (!c || p === undefined) return; const x = { p, c }, a = cvWhole(st.a, 0, 100); if (a) x.a = a; gs.push(x); });
    const up = (v) => String(v || "").toUpperCase();                 // the stops stand only while the fill and the second colour say its first and last
    if (gs.length >= 2 && up(o.fill) === up(gs[0].c) && up(o.fill2) === up(gs[gs.length - 1].c)) { o.gs = gs; const ga = cvNum(f.ga, 0, 359.99); if (ga !== undefined && ga !== 90) o.ga = ga; }
  }
  if (typeof f.dp === "string" && CV_DASHES.indexOf(f.dp) >= 0 && (o.ld === "dash" || o.ld === "dot") && cvDashKind(f.dp) === o.ld) o.dp = f.dp;
  if (o.fk === "pic") {
    const fp = cvObj(f.fpic) ? f.fpic : {}, pq = {}, pi = cvWhole(fp.p, 0, CV_PICS - 1);
    if (pi !== undefined) pq.p = pi;
    if (cvOn(fp.tile)) { pq.tile = 1; const tw = cvNum(fp.tw, 0.1, 20), th = cvNum(fp.th, 0.1, 20); if (tw !== undefined && th !== undefined) { pq.tw = tw; pq.th = th; } }
    if (pq.p !== undefined) o.fpic = pq; else delete o.fk;
  }
  if (o.fk === "tex") { if (CV_TEXTURES.indexOf(f.tex) >= 0) o.tex = f.tex; else delete o.fk; }
  if (o.fk === "pat") { if (CV_PATTERNS.indexOf(f.pat) >= 0) o.pat = f.pat; else delete o.fk; }
  if (o.fk) { ["gs", "ga", "grad"].forEach((k) => { delete o[k]; }); if (o.fk !== "pat") delete o.fill2; }
  if (Array.isArray(f.lgs) && o.ln && o.ln !== "none") {
    const lg = [];
    f.lgs.slice(0, 8).forEach((st) => { if (!cvObj(st)) return; const c = cvColour(st.c), p = cvNum(st.p, 0, 100); if (!c || p === undefined) return; const x = { p, c }, a = cvWhole(st.a, 0, 100); if (a) x.a = a; lg.push(x); });
    lg.sort((a, b) => a.p - b.p);
    if (lg.length >= 2 && String(o.ln).toUpperCase() === String(lg[0].c).toUpperCase()) { o.lgs = lg; const lga = cvNum(f.lga, 0, 359.99); if (lga !== undefined && lga) o.lga = lga; }
  }
  if (Array.isArray(f.ins) && f.ins.length === 4 && f.ins.every((v) => typeof v === "number" && isFinite(v))) o.ins = f.ins.map((v) => cvR2(Math.max(0, Math.min(1, v))));
  // round step R13: the letters' own fill, outline and effects, and columns (the canvas's rule)
  if (o.tfk === "grad" && !(o.tc2 && o.tc2 !== "none")) delete o.tfk;
  if (o.tfk !== "grad") { delete o.tc2; delete o.tga; } else if (o.tga === 90) delete o.tga;
  if (!o.tln || o.tln === "none") { delete o.tln; delete o.tlw; }
  if (o.tfk === "none" && !o.tln) delete o.tfk;
  if (o.cols != null && o.cols < 2) delete o.cols; if (!o.cols) delete o.cgap;
  [["tfx", 3, ["drop", "glow", "refl"], 6], ["fx", 8, CV_FX, 16]].forEach(([key, most, kinds, look]) => {
    if (!Array.isArray(f[key])) return;
    const fx = [];
    f[key].slice(0, look).forEach((e) => {
      if (fx.length >= most || !cvObj(e) || kinds.indexOf(e.t) < 0 || fx.some((x) => x.t === e.t)) return;
      const q = { t: e.t };
      CV_FX_KEYS[e.t].split(" ").forEach((k) => {
        if (k === "c" || k === "dc" || k === "cc") { const c = cvColour(e[k]); if (c) q[k] = c; }
        else if (CV_FX_NAME[k]) { if (CV_FX_NAME[k].indexOf(e[k]) >= 0) q[k] = e[k]; }
        else { const v = cvNum(e[k], CV_FX_LIM[k][0], CV_FX_LIM[k][1]); if (v !== undefined) q[k] = v; }
      });
      if (q.t === "refl" && q.s > 100) q.s = 100;
      fx.push(q);
    });
    if (fx.length) o[key] = fx;
  });
  return Object.keys(o).length ? o : null;
}
// the web address words open (step OP1): the strict copy of `webOf` in templates/canvas/model.js
const CV_WEB = /^(https?:\/\/[^\s<>"'`\\{}|^]+\.[^\s<>"'`\\{}|^]+|https?:\/\/localhost[^\s<>"'`\\{}|^]*|mailto:[^\s<>"'`\\{}|^@]+@[^\s<>"'`\\{}|^@]+|tel:\+?[\d().-]{3,24})$/i;
function cvWeb(v) {
  if (typeof v !== "string") return ""; let t = v.trim(); if (!t || t.length > 1000) return "";
  if (/^www\.[^\s\/]+\.[a-z]{2,}/i.test(t) || /^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}(\/|$)/i.test(t)) t = "https://" + t; else if (/^[^\s@:\/]+@[^\s@\/]+\.[a-z]{2,}$/i.test(t)) t = "mailto:" + t;
  return CV_WEB.test(t) ? t : "";
}
function cvRunOf(r) {
  const o = {}; if ([300, 500, 600].includes(r.w)) o.b = r.w >= 600 ? 1 : 0;
  ["b", "i", "u", "s", "sup", "sub"].forEach((k) => { if ((r[k] === 1 || r[k] === 0) && !(k in o)) o[k] = r[k]; });
  ["u", "s", "sup", "sub"].forEach((k) => { if (!o[k]) delete o[k]; }); if (o.sup && o.sub) delete o.sub;
  const c = cvColour(r.c), hl = cvColour(r.hl, true), f = cvFont(r.f); if (c) o.c = c; if (hl) o.hl = hl; if (f) o.f = f;
  const sz = cvNum(r.sz, 3, CV_WORD_PT); if (sz !== undefined && r.sz > 0) o.sz = sz;
  if ([300, 500, 600].includes(r.w)) o.w = r.w; if (["upper", "title", "none"].includes(r.cs)) o.cs = r.cs; const ls = cvNum(r.ls, CV_F_NUM.ls[0], CV_F_NUM.ls[1]); if (ls !== undefined) o.ls = cvR2(ls);
  const wb = r.web && cvWeb(r.web); if (wb) o.web = wb;
  return o;
}
function cvRuns(R, text, cap) {
  if (!Array.isArray(R) || !R.length || R.length > CV_RUNS) return null;
  const cs = [];
  R.forEach((r) => { if (!cvObj(r) || typeof r.t !== "string") return; const t = cvWords(r.t, 100000), p = cvRunOf(r); for (let j = 0; j < t.length; j++) cs.push([t.charAt(j), p]); });
  if (cs.map((c) => c[0]).join("") !== text) return null;
  const out = []; let key = null;
  cs.slice(0, cap).forEach((c) => {
    const k = JSON.stringify(Object.keys(c[1]).sort().map((x) => [x, c[1][x]]));
    if (out.length && k === key) { out[out.length - 1].t += c[0]; return; }
    const r = {}; Object.keys(c[1]).forEach((x) => { r[x] = c[1][x]; }); r.t = c[0]; out.push(r); key = k;
  });
  return out.some((r) => Object.keys(r).length > 1) ? out : null;
}
// a paragraph's own place and mark (step OP1): the strict copy of `pfOf` and `markOf` in templates/canvas/model.js
const CV_PF = { l: [0, 20], i: [-10, 10], sb: [0, 144], sa: [0, 144], lh: [0.5, 4], pt: [3, CV_WORD_PT] }, CV_MARK_N = /^(\((?:1|a|A|i|I)\)|(?:1|a|A|i|I)[.)]?)$/;
function cvPf(v) {
  if (!cvObj(v)) return null; const o = {};
  Object.keys(CV_PF).forEach((k) => { const x = cvNum(v[k], CV_PF[k][0], CV_PF[k][1]); if (x !== undefined) o[k] = x; });
  if (CV_F_ONE.al.indexOf(v.al) >= 0) o.al = v.al;
  return Object.keys(o).length ? o : null;
}
function cvMark(v, role) {
  if (!cvObj(v) || (role !== "b" && role !== "n")) return null; const o = {};
  if (role === "b") { const s = cvWords(v.s, 8).replace(/[\s\u200b]/g, "").slice(0, 2); if (!s) return null; o.s = s; }
  else { if (typeof v.n !== "string" || !CV_MARK_N.test(v.n)) return null; o.n = v.n; const at = cvWhole(v.at, 1, 9999); if (at > 1) o.at = at; }
  const c = cvColour(v.c), z = cvWhole(v.z, 25, 400); if (c) o.c = c; if (z && z !== 100) o.z = z;
  return o;
}
function cvParas(list, cap) {
  if (!Array.isArray(list)) return null;
  const out = []; let left = cap;
  list.slice(0, CV_PARAS).forEach((q) => {
    if (!cvObj(q) || (left <= 0 && out.length)) return;
    const full = cvWords(q.t, 100000), t = full.slice(0, Math.max(0, left)), p = { t }, rn = cvRuns(q.runs, full, t.length);
    if (rn) p.runs = rn;
    if (CV_ROLES.indexOf(q.r) >= 0 && q.r !== "go") p.r = q.r;      // a link's pill needs somewhere to lead: a slide's own, never a theme's
    const pf = cvPf(q.pf), mk = cvMark(q.mk, p.r); if (pf) p.pf = pf; if (mk) p.mk = mk;
    if (p.r === "b" || (p.r === "n" && mk)) { const lv = cvWhole(q.lv, 0, 4); if (lv) p.lv = lv; }
    left -= t.length; out.push(p);
  });
  return out;
}
// a free form's outline (round step R14) and its curves (round step R15): the strict copy of `freeBoth` in templates/canvas.js
// with its faces (plan step SH10): `fs`, one entry a run, "" or a shade of the format (lighten, lighten less, darken, darken less)
const CV_FTAGS = ["lt", "ltl", "dk", "dkl"];
// any shape as a window (plan step SH8): the strict copy of `win.clean` in templates/canvas/window.js (a picture's window: a shape's form,
// its dials, or a free form's points; never a line or the plain rectangle)
function cvWin(v) {
  if (!cvObj(v) || typeof v.p !== "string") return undefined;
  if (v.p === "free") { const fb = cvFree(v.fp, v.fq); if (!fb) return undefined; const wf = { p: "free", fp: fb.fp }; if (fb.fq) wf.fq = fb.fq; return wf; }
  if ((CV_PRESETS.indexOf(v.p) < 0 && CV_FORMS.indexOf(v.p) < 0) || CV_LINES.indexOf(v.p) >= 0 || v.p === "rect") return undefined;
  const w = { p: v.p };
  if (cvObj(v.av)) { const av = {}; let nav = 0; Object.keys(v.av).sort().forEach((a) => { const x = v.av[a]; if (nav < 8 && CV_AV.test(a) && typeof x === "number" && isFinite(x)) { av[a] = Math.round(Math.max(-1000000, Math.min(1000000, x))); nav++; } }); if (nav) w.av = av; }
  return w;
}
function cvFree(v, w, s) {
  if (!Array.isArray(v)) return null;
  const out = [], oq = [], os = []; let left = 4000, any = false, shaded = false; const wq = Array.isArray(w) ? w : [], ws = Array.isArray(s) ? s : [];
  v.slice(0, 256).forEach((c, r) => {
    if (!Array.isArray(c) || c.length < 6 || c.length % 2 || c.length / 2 > left) return;
    for (let i = 0; i < c.length; i++) if (typeof c[i] !== "number" || !isFinite(c[i])) return;
    out.push(c.map((n) => Math.round(Math.max(0, Math.min(100000, n))))); left -= c.length / 2;
    const q = wq[r], m = c.length / 2;
    let ok = Array.isArray(q) && (q.length === 1 || q.length === 1 + 5 * m) && q.every((x) => typeof x === "number" && isFinite(x));
    if (ok && q.length === 1 && !q[0]) ok = false;
    if (ok) { any = true; oq.push(q.map((x, i) => i === 0 ? (x ? 1 : 0) : (i - 1) % 5 === 0 ? (x === 1 || x === 2 ? x : 0) : Math.round(Math.max(-1000000, Math.min(1100000, x))))); }
    else oq.push(0);
    const tg = CV_FTAGS.indexOf(ws[r]) >= 0 && !(Array.isArray(q) && q[0]) ? ws[r] : ""; os.push(tg); if (tg) shaded = true;
  });
  return out.length ? { fp: out, fq: any ? oq : null, fs: shaded ? os : null } : null;
}
function cvOne(o, where) {
  if (!cvObj(o) || typeof o.k !== "string" || !Object.prototype.hasOwnProperty.call(CV_KINDS, o.k)) return null;
  const K = CV_KINDS[o.k], k = o.k, sp = CV_SPECIAL.indexOf(where) >= 0;
  if (K.where.indexOf(where) < 0) return null;
  const q = { id: K.fixed ? k : typeof o.id === "string" && CV_ID.test(o.id) ? o.id : "", k }, ln = k === "shape" && CV_LINES.indexOf(o.p) >= 0, least = ln ? [0, 0] : K.least;
  const j1 = ln ? cvJoinOf(o.j1) : null, j2 = ln ? cvJoinOf(o.j2) : null;
  for (const f of ["x", "y", "w", "h"]) { const v = o[f]; if (typeof v !== "number" || !isFinite(v)) return null; q[f] = cvR2(f === "x" || f === "y" ? Math.max(-30, Math.min(60, v)) : Math.max(least[f === "w" ? 0 : 1], Math.min(60, v))); }
  if ((ln && !j1 && !j2 && q.w + q.h < 0.05) || (k === "art" && q.w + q.h < 0.01)) return null;      // a line with a joined end is kept, however short
  if (typeof o.rot === "number" && isFinite(o.rot)) { const rt = Math.round((((o.rot % 360) + 360) % 360) * 10) / 10; if (rt && rt < 360) q.rot = rt; }
  ["fh", "fv", "lock", "hide"].forEach((f) => { if (cvOn(o[f])) q[f] = 1; });
  if (typeof o.g === "number" && isFinite(o.g) && o.g >= 1) q.g = Math.min(999, Math.floor(o.g));
  const nm = cvLine(o.nm, 60); if (nm) q.nm = nm;                    // its own name (round step R16)
  const f = cvFmt(o.f); if (f) q.f = f;
  if (q.f && q.f.pt === 96 && o.f.pt > 96 && (k === "text" || k === "shape")) q.f.pt = cvR2(Math.min(CV_WORD_PT, o.f.pt));
  if (sp) {
    if (CV_PLACES.indexOf(o.role) >= 0) q.role = o.role;
    if (typeof o.sp === "string" && CV_SP.test(o.sp)) q.sp = o.sp;
  }
  if (k === "title" || k === "subtitle") { if (sp && typeof o.t === "string") q.t = cvWords(o.t, CV_CHARS); }
  else if (k === "num") {
    if (["n", "nof", "page"].indexOf(o.reads) >= 0) q.reads = o.reads;
    const st = cvWhole(o.start, 1, 99); if (st !== undefined) q.start = st;
    if (o.onc === 1 || o.onc === true) q.onc = 1;      // the cover counted and numbered, chosen (step PS1)
  }
  else if (k === "logo") { const lg = cvWhole(o.lg, -1, CV_LOGOS - 1); q.lg = lg === undefined ? -1 : lg; }
  else if (k === "shape") {
    if (o.p === "free") { const fp0 = cvFree(o.fp, o.fq, o.fs); if (!fp0) return null; q.fp = fp0.fp; if (fp0.fq) q.fq = fp0.fq; if (fp0.fs) q.fs = fp0.fs; }
    else if (CV_PRESETS.indexOf(o.p) < 0 && CV_FORMS.indexOf(o.p) < 0) return null;
    q.p = o.p;
    if (!ln && o.p !== "free" && cvObj(o.av)) { const av = {}; let nav = 0; Object.keys(o.av).sort().forEach((a) => { const v = o.av[a]; if (nav < 8 && CV_AV.test(a) && typeof v === "number" && isFinite(v)) { av[a] = Math.round(Math.max(-1000000, Math.min(1000000, v))); nav++; } }); if (nav) q.av = av; }
    if (ln) {
      ["a1", "a2"].forEach((e) => { if (CV_ENDS.indexOf(o[e]) >= 0) q[e] = o[e]; });
      ["z1", "z2"].forEach((e) => { if (CV_HEAD_Z.test(o[e] || "") && o[e] !== "mm") q[e] = o[e]; });
      if (j1) q.j1 = j1; if (j2) q.j2 = j2;
      if (CV_BENDS.indexOf(o.p) >= 0 && CV_WAYS.indexOf(o.way) >= 0) q.way = o.way;
      const bn = CV_BENDS.indexOf(o.p) >= 0 ? cvBendOf(o.bend, q.way) : null; if (bn) { q.bend = bn; if (o.hb === 1 || o.hb === true) q.hb = 1; }
    }
    else { const pp = cvParas(o.paras, CV_CHARS); if (pp && pp.length) q.paras = pp; else if (typeof o.t === "string") { const t = cvWords(o.t, CV_CHARS); if (t.trim()) q.t = t; } }
  }
  else if (k === "text") { q.paras = cvParas(o.paras, CV_CHARS) || []; if (/^(none|day|\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01]))$/.test(o.ft || "")) q.ft = o.ft; }      // `ft`: the footer's date (step PS1)
  else if (k === "pic") {
    const pi = cvWhole(o.p, 0, CV_PICS - 1); if (pi !== undefined) q.p = pi; else if (!q.sp) return null;      // a picture of an uploaded slide's own is its file's (round step R6b)
    if (["fill", "fit", "crop"].indexOf(o.fit) >= 0) q.fit = o.fit;
    if (Array.isArray(o.crop) && o.crop.length === 4) { const cr = o.crop.map((v) => cvNum(v, 0, 0.95)); if (cr.every((v) => v !== undefined) && cr[0] + cr[2] < 1 && cr[1] + cr[3] < 1) q.crop = cr; }
    const alt = cvLine(o.alt, 200); if (alt) q.alt = alt;
    const wn = cvWin(o.wn); if (wn) q.wn = wn;                         // any shape as a window (plan step SH8)
  }
  else if (k === "icon") {
    if (typeof o.ic !== "string" || o.ic.length > 48 || !CV_IC.test(o.ic)) return null;
    const iw = cvNum(o.iw, 0.5, 3), was = Object.prototype.hasOwnProperty.call(CV_OLD, o.ic) ? CV_OLD[o.ic] : undefined;
    if (iw === undefined && was) { q.ic = was; q.iw = 1.8; }
    else { q.ic = o.ic; if (iw !== undefined) q.iw = iw; }
    if (o.motion === "animated") { q.motion = "animated"; if (o.play === "hover") q.play = "hover"; }
  }
  else if (k === "art") {
    if (!q.sp) return null;
    const ap = cvWhole(o.p, 0, CV_PICS - 1); if (ap !== undefined) q.p = ap;      // the theme's picture that stands in the place of its own (round step R6)
  }
  return q;
}
function cvObjs(list, where) {
  const out = [], used = {}, fixed = {};
  // a cover's or a closing page's things of its file's own (`sp`) stand beside the 80 a page holds, up to 600 in all (round step R6)
  let own = 0; const ends = CV_SPECIAL.indexOf(where) >= 0;
  (Array.isArray(list) ? list.slice(0, ends ? CV_FOBJS : CV_OBJS) : []).forEach((o) => {
    const q = cvOne(o, where); if (!q) return;
    if (ends && !q.sp && ++own > CV_OBJS) return;
    if (CV_KINDS[q.k].fixed) { if (fixed[q.k]) return; fixed[q.k] = 1; }
    else if (q.id && !used[q.id]) used[q.id] = 1; else q.id = "";
    out.push(q);
  });
  let i = 0;
  out.forEach((q) => { if (q.id) return; let id; do { id = "o" + ("0000000" + (i++).toString(36)).slice(-7); } while (used[id]); used[id] = 1; q.id = id; });
  // a line's end stays joined only while the thing it names stands in the same list and may hold a line's end; a line joined to
  // nothing any more is a free line again, left out when it is no longer than a free line may be short
  const by = {}; out.forEach((q) => { by[q.id] = q; });
  return out.filter((q) => {
    if (!q.j1 && !q.j2) return true;
    ["j1", "j2"].forEach((e) => { const t = q[e] && Object.prototype.hasOwnProperty.call(by, q[e].id) ? by[q[e].id] : null; if (q[e] && !cvJoins(t)) delete q[e]; });
    return !!(q.j1 || q.j2) || q.w + q.h >= 0.05;
  });
}
// a ground's gradient, in its picture's place (observation 471; the canvas's `gradOf`): two to eight stops, linear at its angle or radial
function cvGrad(g) {
  if (!cvObj(g) || !Array.isArray(g.s)) return null;
  const s = [];
  g.s.slice(0, 8).forEach((st) => { if (!cvObj(st)) return; const c = cvColour(st.c), p = cvNum(st.p, 0, 100); if (!c || p === undefined) return; const x = { p, c }, a = cvWhole(st.a, 0, 100); if (a) x.a = a; s.push(x); });
  if (s.length < 2) return null;
  s.sort((a, b) => a.p - b.p);
  const o = { s }, a = cvWhole(g.a, 0, 359); if (g.k === "rad") o.k = "rad"; else if (a !== undefined && a !== 90) o.a = a;
  return o;
}
function cvGround(g0) {
  if (!cvObj(g0)) return null;
  const gd = {}, gc = cvColour(g0.c), gg = cvObj(g0.pic) ? cvGrad(g0.pic.g) : null; if (gg) gd.c = gg.s[0].c; else if (gc) gd.c = gc;
  if (gg) gd.pic = { g: gg };
  else if (cvObj(g0.pic)) { const a = cvNum(g0.pic.a, 0, 95), gp = cvWhole(g0.pic.p, 0, CV_PICS - 1); gd.pic = { fit: CV_FITS.indexOf(g0.pic.fit) >= 0 ? g0.pic.fit : "fill", a: a === undefined ? 0 : a }; if (gp !== undefined) gd.pic.p = gp; }
  return Object.keys(gd).length ? gd : null;
}
function cvMove(m) {
  if (!cvObj(m) || typeof m.m !== "string" || !CV_MOVE.test(m.m)) return null;
  const mv = { m: m.m }, ms = cvNum(m.s, 0.2, 3); if (typeof m.d === "string" && /^[a-z]$/.test(m.d)) mv.d = m.d; if (ms !== undefined) mv.s = Math.round(ms * 10) / 10;
  return mv;
}
// the ovals the house once drew on its cover and closing, taken off where they still stand exactly as drawn (step N12): a strict
// copy of `RINGS` in templates/canvas.js
const CV_RINGS = { cover: [{ id: "ocvring1", k: "shape", p: "ellipse", x: 6.01, y: -1.51, w: 6.61, h: 6.61, f: { fill: "none", ln: "brand", lw: 1, op: 55 } },
  { id: "ocvring2", k: "shape", p: "ellipse", x: 7.14, y: -0.38, w: 4.34, h: 4.34, f: { fill: "none", ln: "brand", lw: 1, op: 30 } },
  { id: "ocvdot01", k: "shape", p: "ellipse", x: 8.81, y: 3.83, w: 0.22, h: 0.22, f: { fill: "brand", ln: "none" } }],
  closing: [{ id: "oclring1", k: "shape", p: "ellipse", x: -2.01, y: 2.32, w: 5.31, h: 5.31, f: { fill: "none", ln: "brand", lw: 1, op: 55 } }] }, CV_RINGS_AS = {};
function cvUnringed(list, where) {
  const r = CV_RINGS[where]; if (!r || !list.length) return list;
  const as = CV_RINGS_AS[where] || (CV_RINGS_AS[where] = r.map((q) => JSON.stringify(cvOne(q, where))));
  return list.filter((q) => !(q && q.k === "shape" && q.p === "ellipse" && as.indexOf(JSON.stringify(q)) >= 0));
}
function cvCanvas(c, where) {
  if (!cvObj(c)) return null;
  const out = { objs: cvUnringed(cvObjs(c.objs, where), where) }, sp = CV_SPECIAL.indexOf(where) >= 0, gd = cvGround(c.ground);
  if (gd) out.ground = gd;
  if (sp) {
    if (c.made === "scratch" || c.made === "upload") out.made = c.made;
    if (cvObj(c.from)) {
      const fr = {}, nm = cvLine(c.from.name, 120); if (nm) fr.name = nm;
      if (typeof c.from.at === "string" && CV_STAMP.test(c.from.at)) fr.at = c.from.at;
      const sz = cvWhole(c.from.size, 0, 1e9); if (sz !== undefined) fr.size = sz;
      const an = cvWhole(c.from.anim, 0, 999); if (an !== undefined) fr.anim = an;
      if (typeof c.from.trans === "string" && CV_MOVE.test(c.from.trans)) fr.trans = c.from.trans;
      if (Array.isArray(c.from.fit) && c.from.fit.length === 2) { const fz = c.from.fit.map((v) => cvNum(v, 1, 100)); if (fz[0] !== undefined && fz[1] !== undefined) fr.fit = fz.map((v) => Math.round(v * 100) / 100); }      // the slide its things were fitted to (round step R5)
      if (c.from.own === 2 || c.from.own === 3) fr.own = c.from.own; else if (c.from.own === 1 || c.from.own === true) fr.own = 1;      // its file's things stand as the page's own kinds (round step R6b; 2: round step R6c; 3: R6d)
      if (Object.keys(fr).length) out.from = fr;
    }
    if (cvOn(c.changed)) out.changed = 1;
    if (cvOn(c.off)) out.off = 1;      // the theme has no such page: kept as it was, hidden (round step R5)
    const mv0 = cvMove(c.move); if (mv0) out.move = mv0;
    // the other way of making the page, kept while this one is in force (step S8): its objects, its ground, its transition
    if (cvObj(c.alt)) {
      const al = { objs: cvUnringed(cvObjs(c.alt.objs, where), where) }, ag = cvGround(c.alt.ground), am = cvMove(c.alt.move); if (ag) al.ground = ag; if (am) al.move = am;
      out.alt = al;
    }
  }
  return out;
}
function cvLook(l) {
  if (!cvObj(l)) return null;
  const o = {};
  if (l.size === "16:9" || l.size === "4:3") o.size = l.size;
  if (cvObj(l.sizes)) { const s = {}; CV_SIZES.forEach((k) => { const v = cvNum(l.sizes[k], 6, 96); if (v !== undefined) s[k] = v; }); if (Object.keys(s).length) o.sizes = s; }
  if (cvObj(l.fonts)) { const fn = {}; CV_FACES.forEach((k) => { const v = cvFont(l.fonts[k]); if (v) fn[k] = v; }); if (Object.keys(fn).length) o.fonts = fn; }
  if (cvObj(l.tiles)) {
    const t = {};
    CV_TILES.forEach((k) => { let v = l.tiles[k]; if (Object.prototype.hasOwnProperty.call(CV_TILE, k)) { v = cvNum(v, CV_TILE[k][0], CV_TILE[k][1]); if (v !== undefined) t[k] = v; } else if (k === "ends") { if (v === "round" || v === "box") t[k] = v; } else if (v === 0 || v === 1 || v === true || v === false) t[k] = v ? 1 : 0; });
    if (Object.keys(t).length) o.tiles = t;
  }
  if (cvOn(l.band)) o.band = 1;
  if (cvOn(l.house)) o.house = 1;
  return Object.keys(o).length ? o : null;
}
export function canvas(doc) {
  if (!cvObj(doc)) return null;
  const out = { v: 2 }, lk = cvLook(doc.look); if (lk) out.look = lk;
  CV_THEME.forEach((w) => { const c = cvCanvas(doc[w], w); if (c) out[w] = c; });
  return out;
}
const hex = (buf) => Array.from(new Uint8Array(buf)).map((b) => ("0" + b.toString(16)).slice(-2)).join("");
export async function editor(roles, by) {
  // the page's own rule (engine/build/roles.py, `who` in the shell): both lists empty, everyone is an editor
  if (!roles || typeof roles !== "object") return true;
  const eds = Array.isArray(roles.editors) ? roles.editors : [], vws = Array.isArray(roles.viewers) ? roles.viewers : [];
  if (!eds.length && !vws.length) return true;
  if (!by) return false;
  const d = hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(by.trim().toLowerCase())));
  return eds.indexOf(d) >= 0 || (vws.indexOf(d) < 0 && roles.others === "editor");
}
async function rolesOf(context) {
  try {
    const a = context.env && context.env.ASSETS; if (!a) return null;
    const r = await a.fetch(new URL("/roles.json", context.request.url)); if (!r.ok) return null;
    const j = await r.json(); return j && typeof j === "object" ? j : null;
  } catch (e) { return null; }
}
// ---- roles by the company's directory groups (step SC-sign, observation 340; engine/build/roles.py `served`). With groups the file
// beside the page is { by: "groups", claim, groups: { <SHA-256 of a group's name, lower case>: "editor" | "viewer" } }: no list of
// people. A person's groups are read from the verified token alone (`who`'s claims): the claim named, at the token's top or under
// `custom`, each entry a text or an object's `name` or `id`. An editor's group makes an editor; any other known group, no known
// group, or no verified token at all, a viewer: nobody is taken for an editor by a header.
const GR_MAX = 500;
function groupsOf(claims, claim) {
  if (!claims || typeof claims !== "object" || typeof claim !== "string" || !claim) return [];
  let v = Object.prototype.hasOwnProperty.call(claims, claim) ? claims[claim] : claims.custom && typeof claims.custom === "object" ? claims.custom[claim] : undefined;
  if (typeof v === "string") v = [v];
  if (!Array.isArray(v)) return [];
  const out = [];
  v.slice(0, GR_MAX).forEach((g) => {
    if (typeof g === "string") out.push(g);
    else if (g && typeof g === "object") ["name", "id"].forEach((k) => { if (typeof g[k] === "string") out.push(g[k]); });
  });
  return out.map((g) => g.trim().toLowerCase()).filter((g) => g && g.length <= 200);
}
// the one rule of a role, for a save and for the page's question (`?who=1`): "editor" or "viewer"
export async function roleOf(roles, w) {
  if (roles && typeof roles === "object" && roles.by === "groups") {
    if (!w || !w.set || !w.by) return "viewer";
    const map = roles.groups && typeof roles.groups === "object" ? roles.groups : {};
    for (const g of groupsOf(w.claims, roles.claim)) {
      const d = hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(g)));
      if (map[d] === "editor") return "editor";
    }
    return "viewer";
  }
  return (await editor(roles, w && w.by)) ? "editor" : "viewer";
}
// May this caller save? null when yes, else the refusal. Until the host's two settings are set (`w.set` false) a save is
// taken as before: roles that cannot be read refuse nobody. Once they are set, roles that cannot be read refuse every save
// and say why: nobody is taken for an editor because a file could not be read (plan step PF0). Roles by groups need the
// verified token: without the two settings every save is refused, in words (step SC-sign).
const NO_TOKEN = "Roles by the company's groups need the sign-in's signed token, and this address does not verify it yet (the settings ACCESS_TEAM_DOMAIN and ACCESS_AUD), so nothing is saved.";
async function maySave(context, w, why) {
  const roles = await rolesOf(context);
  if (w.set && !roles) return json({ ok: false, why: "The roles could not be read at this address (roles.json), so nothing is saved. The build writes that file: publish the app again." }, 503);
  if (roles && roles.by === "groups" && !w.set) return json({ ok: false, why: NO_TOKEN }, 503);
  return (await roleOf(roles, w)) === "editor" ? null : json({ ok: false, why }, 403);
}
const stampOf = (c) => (c && c.at ? { at: c.at, by: c.by || "", cleared: !!c.cleared } : null);

async function companyAsk(context, kv, by, what, w) {
  const { request } = context, url = new URL(request.url), get = request.method === "GET";
  if (what === "settings" && get) {
    let c = null; try { c = JSON.parse((await kv.get(CO)) || "null"); } catch (e) {}
    // an emblem kept before the emblem's rule (plan step PF0) is served by that rule too, never as it was kept
    if (c && typeof c === "object" && c.emblem) { const svg = typeof c.emblem.svg === "string" ? emClean(c.emblem.svg) : ""; if (svg) c.emblem = { name: text(c.emblem.name, 120), svg }; else delete c.emblem; }
    // a theme's logos kept before the logo's rule (step TH-E) are served by that rule too; one it cannot read keeps its place, empty
    if (c && typeof c === "object") { if (Array.isArray(c.logos)) c.logos = c.logos.map((l) => ({ name: text(l && l.name, 120), src: logoKept(l) })); if (c.logo) { const src = logoKept(c.logo); if (src) c.logo = { name: text(c.logo.name, 120), src }; else delete c.logo; } }
    return json({ ok: true, store: true, company: c });
  }
  if (what === "template" && get) {
    const at = tplAt(url.searchParams.get("at")), i = +url.searchParams.get("part");
    const v = at && i >= 0 && i < PARTS ? await kv.get(tplKey(at, i), "arrayBuffer") : null;
    return v ? new Response(v, { status: 200, headers: { "content-type": "application/octet-stream", "cache-control": "no-store", "x-content-type-options": "nosniff", "content-disposition": "attachment", "content-security-policy": "default-src 'none'; sandbox" } }) : json({ ok: false, why: "There is no such part of a file." }, 404);
  }
  if (request.method !== "POST") return json({ ok: false, why: "Only GET and POST are answered here." }, 405);
  const from = request.headers.get("origin"); if (from && from !== url.origin) return json({ ok: false, why: "Another site cannot write here." }, 403);
  const noC = await maySave(context, w, "Only an editor changes the company's settings."); if (noC) return noC;
  if (what === "template") {
    const at = tplAt(url.searchParams.get("at")), i = +url.searchParams.get("part");
    if (!at || !(i >= 0 && i < PARTS) || i !== Math.floor(i)) return json({ ok: false, why: "This part of a file has no place." }, 400);
    const b = await request.arrayBuffer(); if (!b.byteLength || b.byteLength > PART) return json({ ok: false, why: "A part of a file holds 20 MB at most." }, 413);
    await kv.put(tplKey(at, i), b); return json({ ok: true, store: true, part: i });
  }
  if (what !== "settings") return json({ ok: false, why: "Nothing is kept under that name." }, 400);
  let raw = ""; try { raw = await request.text(); } catch (e) {}
  if (raw.length > 16000000) return json({ ok: false, why: "Too much was sent at once." }, 413);
  let sent = null; try { sent = JSON.parse(raw); } catch (e) { return json({ ok: false, why: "What was sent could not be read." }, 400); }
  let was = null; try { was = JSON.parse((await kv.get(CO)) || "null"); } catch (e) {}
  const c = company(sent, by, new Date().toISOString());
  const FILES = [["cover", "The cover slide's file did not arrive whole. Save again."], ["closing", "The closing slide's file did not arrive whole. Save again."]];
  for (const [k, why] of FILES) if (c[k]) for (let i = 0; i < c[k].parts; i++) if ((await kv.get(tplKey(c[k].at, i), "arrayBuffer")) == null) return json({ ok: false, why }, 409);
  await kv.put(CO, JSON.stringify(c)); await kv.put(CO_AT, JSON.stringify(stampOf(c)));
  const still = FILES.map(([k]) => (c[k] ? c[k].at : "")).filter(Boolean);        // a file that is still named is not removed
  for (const k of ["cover", "closing", "tpl"]) if (was && was[k] && still.indexOf(was[k].at) < 0 && kv.delete) for (let i = 0; i < was[k].parts; i++) { try { await kv.delete(tplKey(was[k].at, i)); } catch (e) {} }      // `tpl`: a slide template kept before plan step D2
  return json({ ok: true, store: true, company: stampOf(c) });
}

// ---- the company's templates (piece 8 of the studio): presentations described in values (their slides' words and
// layouts), never a figure of anyone's data, shared with everyone who signs in. The list saved last is
// everyone's: a change sends the whole list. Each browser cleans what it takes by the gallery's own rules (templates/gallery.js).
//   GET  /api/store                       ... also `templates: { at, by, n }`: the stamp, to see whether to ask
//   GET  /api/store?templates=list        the list
//   POST /api/store?templates=save        { templates: [...] } (an editor's)
const TP = "templates-v1", TP_AT = "templates-at-v1", TP_MAX = 24, TP_BODY = 900000, TP_ONE = 60000;
export function templates(sent, by, now) {
  const list = sent && typeof sent === "object" && Array.isArray(sent.templates) ? sent.templates : [], out = [], seen = {};
  list.forEach((t) => {
    if (out.length >= TP_MAX || !t || typeof t !== "object" || Array.isArray(t) || (t.kind !== "portal.template" && t.kind !== "dtc-template")) return;
    const v = tvalues(t, 0);
    if (!v || typeof v.id !== "string" || !/^[a-z0-9-]{1,48}$/.test(v.id) || seen[v.id] || typeof v.name !== "string" || !v.name.trim()) return;
    if (v.for !== "deck") return;      // a presentation's alone (step NW1)
    delete v.from; delete v.shared; delete v.key;
    if (v.look && typeof v.look === "object") delete v.look.ground;      // a template brings no ground: its slides wear the theme chosen (templates/gallery.js, `clean`)
    if (JSON.stringify(v).length > TP_ONE) return;
    seen[v.id] = 1; out.push(v);
  });
  return { at: now, by, list: out };
}
// a template's values as they may be kept: texts (no control character), figures, true or false, lists and groups of them
function tvalues(v, depth) {
  if (typeof v === "string") return v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").slice(0, 1200);
  if (typeof v === "number") return isFinite(v) ? v : undefined;
  if (typeof v === "boolean") return v;
  if (Array.isArray(v)) return depth < 6 ? v.slice(0, 40).map((x) => tvalues(x, depth + 1)).filter((x) => x !== undefined) : undefined;
  if (v && typeof v === "object" && depth < 6) { const o = {}; Object.keys(v).slice(0, 40).forEach((k) => { const x = /^[A-Za-z]\w{0,23}$/.test(k) ? tvalues(v[k], depth + 1) : undefined; if (x !== undefined) o[k] = x; }); return o; }
  return undefined;
}
async function templatesAsk(context, kv, by, what, w) {
  const { request } = context, url = new URL(request.url);
  if (what === "list" && request.method === "GET") { let t = null; try { t = JSON.parse((await kv.get(TP)) || "null"); } catch (e) {} return json({ ok: true, store: true, templates: t }); }
  if (what !== "save") return json({ ok: false, why: "Nothing is kept under that name." }, 400);
  if (request.method !== "POST") return json({ ok: false, why: "Only GET and POST are answered here." }, 405);
  const from = request.headers.get("origin"); if (from && from !== url.origin) return json({ ok: false, why: "Another site cannot write here." }, 403);
  const noT = await maySave(context, w, "Only an editor changes the company's templates."); if (noT) return noT;
  let raw = ""; try { raw = await request.text(); } catch (e) {}
  if (raw.length > TP_BODY) return json({ ok: false, why: "Too much was sent at once." }, 413);
  let sent = null; try { sent = JSON.parse(raw); } catch (e) { return json({ ok: false, why: "What was sent could not be read." }, 400); }
  const t = templates(sent, by, new Date().toISOString()), st = { at: t.at, by: t.by, n: t.list.length };
  // a dashboard's template shared before step NW1 is offered nowhere, and no save deletes it: it is carried over as it is
  try { t.list = t.list.concat(((JSON.parse((await kv.get(TP)) || "null") || {}).list || []).filter((x) => x && x.for === "dashboard")); } catch (e) {}
  await kv.put(TP, JSON.stringify(t)); await kv.put(TP_AT, JSON.stringify(st));
  return json({ ok: true, store: true, templates: st });
}

// ---- who is asking: begin (one text, the same in functions/api/store.js and functions/api/assist.js; plan step PF0) ----
// The sign-in in front of this address hands each request a signed token (the header cf-access-jwt-assertion). Once the
// owner has set two plain settings of the Pages project, by name ACCESS_TEAM_DOMAIN (the sign-in's own address, as
// <team>.cloudflareaccess.com) and ACCESS_AUD (the application's audience tag; neither is a secret), the token is verified
// here (its signature against the sign-in's public keys, its audience, who issued it, its time) and the address is taken
// from it alone: a request without a sound token is refused, whatever its headers say. Until both are set the address is
// taken from the header cf-access-authenticated-user-email, as before this step.
const WHO_KEYS = { at: 0, from: "", keys: [] };
const whoBytes = (s) => { s = String(s).replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
const whoJson = (s) => JSON.parse(new TextDecoder().decode(whoBytes(s)));
function whoSet(env) {
  const team = String((env && env.ACCESS_TEAM_DOMAIN) || "").trim().toLowerCase().replace(/^https:\/\//, "").replace(/\/+$/, ""), aud = String((env && env.ACCESS_AUD) || "").trim();
  if (!team && !aud) return null;
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(team) && /^[A-Za-z0-9_-]{16,128}$/.test(aud) ? { team, aud } : { bad: true };
}
async function whoKeys(team, again) {
  const now = Date.now(), have = WHO_KEYS.from === team && WHO_KEYS.keys.length > 0;
  if (have && now - WHO_KEYS.at < (again ? 60000 : 3600000)) return WHO_KEYS.keys;      // kept an hour; asked again a minute later at the soonest
  const r = await fetch("https://" + team + "/cdn-cgi/access/certs"), j = r && r.ok ? await r.json() : null;
  const keys = j && Array.isArray(j.keys) ? j.keys.filter((k) => k && k.kty === "RSA" && typeof k.kid === "string" && typeof k.n === "string" && typeof k.e === "string") : [];
  if (keys.length) { WHO_KEYS.at = now; WHO_KEYS.from = team; WHO_KEYS.keys = keys; }
  return keys;
}
// -> { set: false, by } the two settings are not set: the header, as before
//    { set: true, by, claims }  the token is sound: its address, and what else it says (the groups of step SC-sign are read from
//                                  it by the store's `roleOf`, never by anything else)
//    { set: true, by: "", why }  refused, in words
export async function who(request, env) {
  const set = whoSet(env);
  if (!set) return { set: false, by: text(request.headers.get("cf-access-authenticated-user-email"), 80) };
  const no = (why) => ({ set: true, by: "", why });
  if (set.bad) return no("The sign-in's settings at this address could not be read.");
  try {
    const tok = String(request.headers.get("cf-access-jwt-assertion") || ""), p = tok.split(".");
    if (!tok) return no("No sign-in came with this request.");
    if (p.length !== 3 || tok.length > 8000) return no("The sign-in that came with this request could not be read.");
    const head = whoJson(p[0]), body = whoJson(p[1]);
    if (!head || head.alg !== "RS256" || typeof head.kid !== "string" || !body || typeof body !== "object") return no("The sign-in that came with this request could not be read.");
    let jwk = (await whoKeys(set.team, false)).find((k) => k.kid === head.kid);
    if (!jwk) jwk = (await whoKeys(set.team, true)).find((k) => k.kid === head.kid);
    if (!jwk) return no("The sign-in that came with this request is not this address's.");
    const key = await crypto.subtle.importKey("jwk", { kty: "RSA", n: jwk.n, e: jwk.e, alg: "RS256", ext: true }, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    if (!(await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, whoBytes(p[2]), new TextEncoder().encode(p[0] + "." + p[1])))) return no("The sign-in that came with this request is not this address's.");
    const now = Math.floor(Date.now() / 1000), aud = Array.isArray(body.aud) ? body.aud : [body.aud];
    if (aud.indexOf(set.aud) < 0 || body.iss !== "https://" + set.team) return no("The sign-in that came with this request is not this address's.");
    if (!(typeof body.exp === "number" && body.exp > now) || (body.nbf != null && !(body.nbf <= now + 60))) return no("The sign-in that came with this request has run out. Sign in again.");
    const by = typeof body.email === "string" ? text(body.email, 80) : "";
    return by ? { set: true, by, claims: body } : no("The sign-in that came with this request names no person.");
  } catch (e) { return no("The sign-in that came with this request could not be read."); }
}
// a page of another address (step SEC2): nothing of the store or the assistant answers it, a read neither. Its `Origin` is not this
// address's (a page in a locked frame says "null"), or the browser says the request came from another site (`sec-fetch-site`: a page of
// another address under the same name, a branch's preview, is "same-site"); a request typed in the address bar says "none"
export function foreign(request) {
  const from = request.headers.get("origin"), site = request.headers.get("sec-fetch-site");
  return (!!from && from !== new URL(request.url).origin) || site === "cross-site" || site === "same-site";
}
// ---- who is asking: end ----

// every answer says what it is and is read as nothing else (step SEC, the deep review's S10): a part of a file is bytes to fetch,
// never a page of this address
const json = (o, status) => new Response(JSON.stringify(o), { status: status || 200, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" } });

// ---- the objects (step SC-store with DM1): one object for the company, one for each person; see the head of this file ----
const objOf = (env, name) => { const ns = env.STORE_OBJECTS; return ns.get(ns.idFromName(name)); };
async function objCall(env, name, op, body) {
  const r = await objOf(env, name).fetch("https://objects.invalid/" + op, { method: "POST", body: JSON.stringify(body || {}) });
  return r.json();
}
const personOf = async (by) => (by ? "p-" + hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(by.trim().toLowerCase()))) : "");
// what the one key held is carried into the objects once, the first time they are bound (nothing lost; done again it changes
// nothing, since of two forms the later stays): the actions and what was removed into the company's object, the trail's shared
// lines there and each person's own lines into that person's object
const SEEDED = "objects-seeded";
async function seedOnce(env, kv) {
  if (await kv.get(SEEDED)) return;
  let kept = null; try { kept = JSON.parse((await kv.get(KEY)) || "null"); } catch (e) { kept = null; }
  const now = new Date().toISOString();
  if (kept && typeof kept === "object") {
    const lines = Array.isArray(kept.trail) ? kept.trail : [], own = {};
    lines.forEach((t) => { if (t && !sharedLine(t.what) && t.who) (own[t.who] = own[t.who] || []).push(t); });
    const acts = Array.isArray(kept.actions) ? kept.actions : [];
    for (let i = 0; i < Math.max(1, Math.ceil(acts.length / ACTS)); i++)
      await objCall(env, "company", "company.sync", { actions: acts.slice(i * ACTS, (i + 1) * ACTS), gone: i ? {} : kept.gone, trail: i ? [] : lines.filter((t) => t && sharedLine(t.what)).map((t) => Object.assign({}, t)), now, by: "", read: false });
    for (const w of Object.keys(own)) await objCall(env, await personOf(w), "person.trail", { lines: own[w], by: w, now });
  }
  // calls that come together before it is said each carry it and say so; the host takes one write a second to a key, and what it refuses
  // was just said by another (or the next call carries it again): never an answer refused for it (step FX18)
  try { await kv.put(SEEDED, now); } catch (e) {}
}
// the lists, with the company's settings and templates read as before (their few writes stay on the key)
async function objectsAsk(context, kv, by, w) {
  const { request, env } = context, url = new URL(request.url), now = new Date().toISOString();
  let stampC = null; try { stampC = JSON.parse((await kv.get(CO_AT)) || "null"); } catch (e) {}
  let stampT = null; try { stampT = JSON.parse((await kv.get(TP_AT)) || "null"); } catch (e) {}
  await seedOnce(env, kv);
  const since = url.searchParams.get("since") || "", before = url.searchParams.get("before") || "";
  let body = Object.assign({ read: true, since: stamp(since), now, by }, place(before));
  if (request.method === "POST") {
    const site = url.origin, from = request.headers.get("origin");
    if (from && from !== site) return json({ ok: false, why: "Another site cannot write here." }, 403);
    const noA = await maySave(context, w, "Only an editor changes the actions and the trail."); if (noA) return noA;
    let raw = ""; try { raw = await request.text(); } catch (e) {}
    if (raw.length > BODY) return json({ ok: false, why: "Too much was sent at once." }, 413);
    let sent = null; try { sent = JSON.parse(raw); } catch (e) { return json({ ok: false, why: "What was sent could not be read." }, 400); }
    sent = sent && typeof sent === "object" ? sent : {};
    const lines = Array.isArray(sent.trail) ? sent.trail : [], shared = lines.filter((t) => t && sharedLine(t.what)), own = lines.filter((t) => !(t && sharedLine(t.what)));
    if (own.length && by) await objCall(env, await personOf(by), "person.trail", { lines: own, by, now });
    body = { actions: sent.actions, gone: sent.gone, trail: shared, since: stamp(sent.since) || stamp(since), before: "", now, by };
  } else if (request.method !== "GET") return json({ ok: false, why: "Only GET and POST are answered here." }, 405);
  const r = await objCall(env, "company", "company.sync", body);
  let trail = r.trail;
  if (!r.delta && by && request.method === "GET") { const mt = await objCall(env, await personOf(by), "person.trail", {}); if (mt && Array.isArray(mt.trail)) trail = trail.concat(mt.trail).sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0)).slice(0, 200); }
  return json({ ok: true, store: true, objects: true, you: by, actions: r.actions, gone: r.gone, trail, at: r.at, more: !!r.more, delta: !!r.delta, company: stampC, templates: stampT });
}
// a person's own work: ?mine=stamps (when each kind was kept), ?mine=<kind> (GET it, POST { v, base }), ?mine=trail, and a picture by key
const PICS = { "image/png": 1, "image/jpeg": 1, "image/webp": 1, "image/gif": 1 }, PIC_MAX = 1500000, PIC_KEY = /^[A-Za-z0-9_.-]{1,80}$/;
// a person's files (step DRV2: a dashboard's description and its figures follow the person): ?file=<key>&part=<i> (GET it, POST its
// bytes, FILE_PART at most a part; a data set of 200,000 rows is a few such parts) and ?file=<key>&keep=<n> (POST: the parts from n on
// removed, 0 all of them), under the person in the file store STORE_FILES. ?mine=stamps says the two sizes, so the page holds no copy of them.
const FILE_PART = 8000000, FILE_PARTS = 64, FILE_KEY = /^[a-z]-[a-z0-9]{4,12}$/;
async function fileAsk(env, me, post, file, q, request) {
  if (!env.STORE_FILES) return json({ ok: true, store: true, file: false });
  if (!FILE_KEY.test(file)) return json({ ok: false, why: "That file's key could not be read." }, 400);
  const base = me + "/f/" + file + ".", whole = (v) => v !== null && /^\d{1,3}$/.test(v);
  if (post && q.get("keep") !== null) {
    const n = whole(q.get("keep")) ? +q.get("keep") : -1; if (n < 0 || n > FILE_PARTS) return json({ ok: false, why: "That many parts have no place." }, 400);
    const l = await env.STORE_FILES.list({ prefix: base });
    for (const o of l.objects || []) if (+o.key.slice(base.length) >= n) await env.STORE_FILES.delete(o.key);
    return json({ ok: true, store: true, file: true, key: file, parts: n });
  }
  const i = whole(q.get("part")) ? +q.get("part") : -1; if (i < 0 || i >= FILE_PARTS) return json({ ok: false, why: "This part of a file has no place." }, 400);
  if (!post) { const o = await env.STORE_FILES.get(base + i); if (!o) return json({ ok: false, why: "No such part." }, 404);
    return new Response(o.body, { headers: { "content-type": "application/octet-stream", "cache-control": "private, no-store", "x-content-type-options": "nosniff", "content-disposition": "attachment" } }); }
  const buf = await request.arrayBuffer(); if (!buf.byteLength || buf.byteLength > FILE_PART) return json({ ok: false, why: "A part of a file holds 8 MB at most." }, 413);
  await env.STORE_FILES.put(base + i, buf, { httpMetadata: { contentType: "application/octet-stream" } }); return json({ ok: true, store: true, file: true, key: file, part: i });
}
async function mineAsk(context, by, strict, mine, pic, file) {
  const { request, env } = context, post = request.method === "POST";
  if (!by) return json({ ok: true, store: true, mine: false });
  if (post) { const from = request.headers.get("origin"); if (from && from !== new URL(request.url).origin) return json({ ok: false, why: "Another site cannot write here." }, 403); }
  else if (request.method !== "GET") return json({ ok: false, why: "Only GET and POST are answered here." }, 405);
  const me = await personOf(by), now = new Date().toISOString();
  if (pic) {
    if (!env.STORE_FILES) return json({ ok: true, store: true, file: false });
    if (!PIC_KEY.test(pic)) return json({ ok: false, why: "That picture's key could not be read." }, 400);
    const key = me + "/" + pic;
    if (!post) { const o = await env.STORE_FILES.get(key); if (!o) return json({ ok: false, why: "No such picture." }, 404);
      return new Response(o.body, { headers: { "content-type": o.httpMetadata && o.httpMetadata.contentType || "application/octet-stream", "cache-control": "private, no-store", "x-content-type-options": "nosniff", "content-disposition": "attachment" } }); }
    const type = String(request.headers.get("content-type") || "").split(";")[0].trim().toLowerCase(); if (!PICS[type]) return json({ ok: false, why: "Only a png, jpeg, webp or gif picture is kept here." }, 415);
    const buf = await request.arrayBuffer(); if (buf.byteLength > PIC_MAX) return json({ ok: false, why: "That picture is too large to keep here." }, 413);
    await env.STORE_FILES.put(key, buf, { httpMetadata: { contentType: type } }); return json({ ok: true, store: true, file: true, key: pic });
  }
  if (file) return fileAsk(env, me, post, file, new URL(request.url).searchParams, request);
  if (mine === "stamps") return json({ ok: true, store: true, mine: true, stamps: await objCall(env, me, "person.stamps"), files: env.STORE_FILES ? { part: FILE_PART, parts: FILE_PARTS } : false });
  if (mine === "trail") return json(Object.assign({ store: true, mine: true }, await objCall(env, me, "person.trail", {})));
  if (KINDS.indexOf(mine) < 0) return json({ ok: false, why: "That kind is not kept here." }, 400);
  if (!post) return json(Object.assign({ store: true, mine: true }, await objCall(env, me, "person.get", { kind: mine })));
  let raw = ""; try { raw = await request.text(); } catch (e) {}
  if (raw.length > 1600000) return json({ ok: false, why: "That is too large to keep here." }, 413);
  let sent = null; try { sent = JSON.parse(raw); } catch (e) { return json({ ok: false, why: "What was sent could not be read." }, 400); }
  const r = await objCall(env, me, "person.put", { kind: mine, v: sent && sent.v, base: sent && sent.base, now });
  return json(Object.assign({ store: true, mine: true }, r), r.ok ? 200 : 413);
}

// the page's question, who am I (step SC-sign): GET /api/store?who=1 -> { ok, you, role, by: "groups" | "lists" }. Answered before
// the store's binding is looked at and without reading the store, so a page learns its role wherever the function runs; the page
// holds no list of people or groups (engine/build/roles.py `data`). Its role is the one rule a save is held to (`roleOf`).
async function whoAsk(context, w) {
  if (context.request.method !== "GET") return json({ ok: false, why: "Only GET is answered here." }, 405);
  if (w.set && !w.by) return json({ ok: false, why: w.why }, 401);
  const roles = await rolesOf(context), groups = !!(roles && roles.by === "groups");
  const role = (w.set && !roles) || (groups && !w.set) ? "viewer" : await roleOf(roles, w);
  return json({ ok: true, you: w.by || "", role, by: groups ? "groups" : "lists" });
}

export async function onRequest(context) {
  const { request, env } = context, kv = env && env.DTC_STORE;
  if (foreign(request)) return json({ ok: false, why: request.method === "GET" ? "Another site cannot read here." : "Another site cannot write here." }, 403);
  const asksWho = new URL(request.url).searchParams.get("who") === "1";
  if (!kv && !asksWho) return json({ ok: true, store: false });
  const w = await who(request, env), by = w.by;
  if (asksWho) return whoAsk(context, w);
  if (w.set && !by) return json({ ok: false, why: w.why }, 401);      // the token is asked for and is not sound: nothing is read or written
  const what = new URL(request.url).searchParams.get("company"), tw = new URL(request.url).searchParams.get("templates"), mine = new URL(request.url).searchParams.get("mine"), pic = new URL(request.url).searchParams.get("pic"), file = new URL(request.url).searchParams.get("file");
  if (what) return companyAsk(context, kv, by, what, w);
  if (tw) return templatesAsk(context, kv, by, tw, w);
  if (env.STORE_OBJECTS && (mine || pic || file)) return mineAsk(context, by, w.set, mine, pic, file);
  if (mine || pic || file) return json({ ok: true, store: true, mine: false });        // no object binding: a person's work stays in the browser
  if (env.STORE_OBJECTS) return objectsAsk(context, kv, by, w);
  let stamp = null; try { stamp = JSON.parse((await kv.get(CO_AT)) || "null"); } catch (e) {}
  let tstamp = null; try { tstamp = JSON.parse((await kv.get(TP_AT)) || "null"); } catch (e) {}
  let kept = null; try { kept = JSON.parse((await kv.get(KEY)) || "null"); } catch (e) { kept = null; }
  if (request.method === "GET") { const m = merge(kept, null, "", new Date().toISOString()); return json({ ok: true, store: true, you: by, actions: m.actions, gone: m.gone, trail: m.trail, company: stamp, templates: tstamp }); }
  if (request.method !== "POST") return json({ ok: false, why: "Only GET and POST are answered here." }, 405);
  const site = new URL(request.url).origin, from = request.headers.get("origin");
  if (from && from !== site) return json({ ok: false, why: "Another site cannot write here." }, 403);
  // the page sends nothing for a viewer (templates/shell/shared.js, shSend); the store holds the same rule (plan step PF0)
  const noA = await maySave(context, w, "Only an editor changes the actions and the trail."); if (noA) return noA;
  let raw = ""; try { raw = await request.text(); } catch (e) {}
  if (raw.length > BODY) return json({ ok: false, why: "Too much was sent at once." }, 413);
  let sent = null; try { sent = JSON.parse(raw); } catch (e) { return json({ ok: false, why: "What was sent could not be read." }, 400); }
  const m = merge(kept, sent, by, new Date().toISOString());
  await kv.put(KEY, JSON.stringify(m));
  return json({ ok: true, store: true, you: by, actions: m.actions, gone: m.gone, trail: m.trail, company: stamp, templates: tstamp });
}
