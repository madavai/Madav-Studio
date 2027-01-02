// Made by tools/bridge.mjs from apps/bridge/src/carried/filelook-logo-cleaner.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(function() {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = function(x) { return (typeof x === "object" || typeof x === "function") && x !== null };
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error("The bridge (".concat(list.from, "): the old shared name is not there."));
    var offers = Object.keys(offered);
    for (var i = 0; i < offers.length; i += 1) {
      var name = offers[i];
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    var order = list.carried.slice().sort(function(a, b) { return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0) });
    for (var i2 = 0; i2 < order.length; i2 += 1) hang(shared, offered, list, order[i2]);
  }
  function hang(shared, offered, list, name) {
    if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === void 0) {
      throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is still asked for by an old script, and the moved part does not offer it.'));
    }
    var steps = name.split(".");
    var last = steps.pop();
    var holder = shared;
    for (var i = 0; i < steps.length; i += 1) {
      var next = holder[steps[i]];
      if (!isHolder(next) && list.where.includes(name)) return;
      if (!isHolder(next)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" cannot be hung, because "').concat(steps.slice(0, i + 1).join("."), '" is not there yet. What offers it must stand earlier in the page.'));
      }
      holder = next;
    }
    holder[last] = offered[name];
  }

  // packages/ground-values/src/filelook-logo-cleaner.ts
  function logoCleaner() {
    var LG_MAX = 8 * 1048576, LG_EL = {}, LG_AT = {}, LG_MEMO = [], LG_TX = { text: 1, tspan: 1, textpath: 1, title: 1, desc: 1, a: 1 };
    var LG_RAW = { script: 1, noscript: 1, template: 1, iframe: 1, object: 1, textarea: 1, title: 1, xmp: 1 };
    var LG_CH = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\xA0", copy: "\xA9", reg: "\xAE", trade: "\u2122", colon: ":", lpar: "(", rpar: ")", sol: "/", tab: " ", newline: " " };
    "svg g defs symbol use title desc path rect circle ellipse line polyline polygon text tspan textPath image a switch style linearGradient radialGradient stop pattern clipPath mask marker filter feBlend feColorMatrix feComponentTransfer feComposite feConvolveMatrix feDiffuseLighting feDisplacementMap feDistantLight feDropShadow feFlood feFuncA feFuncB feFuncG feFuncR feGaussianBlur feImage feMerge feMergeNode feMorphology feOffset fePointLight feSpecularLighting feSpotLight feTile feTurbulence animate animateTransform animateMotion mpath set".split(" ").forEach(function(n) {
      LG_EL[n.toLowerCase()] = n;
    });
    "viewBox preserveAspectRatio gradientUnits gradientTransform spreadMethod patternUnits patternContentUnits patternTransform clipPathUnits maskUnits maskContentUnits filterUnits primitiveUnits markerUnits markerWidth markerHeight refX refY textLength lengthAdjust startOffset pathLength stdDeviation baseFrequency numOctaves stitchTiles tableValues kernelMatrix kernelUnitLength edgeMode targetX targetY preserveAlpha surfaceScale specularConstant specularExponent diffuseConstant limitingConeAngle pointsAtX pointsAtY pointsAtZ xChannelSelector yChannelSelector attributeName attributeType repeatCount repeatDur calcMode keyTimes keySplines keyPoints systemLanguage".split(" ").forEach(function(n) {
      LG_AT[n.toLowerCase()] = n;
    });
    function lgText(v) {
      return String(v).replace(/&(?:#x([0-9a-f]{1,6})|#(\d{1,7})|([a-z]{2,8}));?/gi, function(m, h, d, n) {
        if (n) {
          n = n.toLowerCase();
          return Object.prototype.hasOwnProperty.call(LG_CH, n) ? LG_CH[n] : m;
        }
        var c = h ? parseInt(h, 16) : +d;
        return c > 0 && c < 1114112 && (c < 55296 || c > 57343) ? String.fromCodePoint(c) : "";
      }).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\ufffe\uffff]/g, "");
    }
    function lgEsc(v) {
      return v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    function lgData(v, deep) {
      var i = v.indexOf(","), m = i > 0 && i < 200 ? /^\s*data:image\/(png|apng|jpe?g|webp|gif|svg\+xml)\s*((?:;[^;,]*)*)$/i.exec(v.slice(0, i)) : null;
      if (!m) return "";
      var k = m[1].toLowerCase(), b = v.slice(i + 1), t = "", r;
      if (/;\s*base64\s*$/i.test(m[2])) {
        b = b.replace(/\s+/g, "");
        if (!/^[A-Za-z0-9+\/=]+$/.test(b)) return "";
      } else if (k !== "svg+xml") return "";
      else t = b;
      if (k !== "svg+xml") return "data:image/" + (k === "apng" ? "png" : k === "jpg" ? "jpeg" : k) + ";base64," + b;
      try {
        if (t) t = decodeURIComponent(t);
        else {
          t = atob(b);
          try {
            t = decodeURIComponent(escape(t));
          } catch (e) {
          }
        }
      } catch (e) {
        return "";
      }
      r = deep > 3 ? {} : lgRead(t, deep + 1);
      if (r.src) return r.src;
      return r.svg ? "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(r.svg))) : "";
    }
    function lgWords(t) {
      return t.replace(/(?:-webkit-)?image-set\s*\(|\b(?:url|src|image|element|expression|cross-fade)\s*\(/gi, "none(").replace(/\b(?:https?|ftp|file|wss?|javascript|vbscript|data)\s*:/gi, " ").replace(/\/\/[^\s"'()]*/g, " ");
    }
    function lgCss(t, deep) {
      t = t.replace(/<!\[CDATA\[|\]\]>|<!--|-->/g, " ").replace(/\/\*[\s\S]*?(?:\*\/|$)/g, " ").replace(/[\u0000-\u001f]+/g, " ").replace(/\\(?:0{0,4}([46][1-9a-f]|[57][0-9a])\s?|([g-z]))/gi, function(m2, h, c) {
        return c || String.fromCharCode(parseInt(h, 16));
      }).replace(/@(?:import|namespace|charset)\b(?:"[^"]*"|'[^']*'|\([^)]*\)|[^;"'({}])*;?/gi, " ");
      var re = /\burl\(\s*(?:"([^"]*)"|'([^']*)'|([^"'()\s]*))\s*\)/gi, out = "", at = 0, m, v, d;
      while (m = re.exec(t)) {
        v = (m[1] != null ? m[1] : m[2] != null ? m[2] : m[3] || "").trim();
        out += lgWords(t.slice(at, m.index));
        at = re.lastIndex;
        if (/^#[^\s"'()<>\\]+$/.test(v)) out += "url(" + v + ")";
        else if (d = lgData(v, deep)) out += 'url("' + d + '")';
        else out += /^data:(?:font\/[\w.+-]+|application\/(?:x-)?font[\w.+-]*|application\/vnd\.ms-fontobject|application\/octet-stream)(?:;charset=[\w-]+)?;base64,[A-Za-z0-9+\/=]+$/i.test(v) ? 'url("' + v + '")' : "none";
      }
      return (out + lgWords(t.slice(at))).trim();
    }
    function lgAttr(ln, name, value, deep) {
      var n = name.toLowerCase(), v = lgText(value).replace(/\s+/g, " ");
      if (!/^[a-z_][\w.-]*(?::[\w.-]+)?$/.test(n) || /^on/.test(n) || /^(?:src|srcset|srcdoc|base|action|formaction|ping|data|target|download|xmlns|nonce)$/.test(n)) return null;
      if (n === "href" || n === "xlink:href") {
        v = v.trim();
        if (!/^#[^\s"'()<>\\]+$/.test(v)) v = ln === "image" || ln === "feimage" ? lgData(v, deep) : "";
        return v ? [n, v] : null;
      }
      if (n.indexOf(":") >= 0) return n === "xml:space" || n === "xml:lang" ? [n, v] : null;
      if (n === "style" || v.indexOf("(") >= 0) v = lgCss(v, deep);
      else if (/^\s*\/\/|(?:https?|ftp|file|wss?|javascript|vbscript|data)\s*:/i.test(v)) return null;
      return [LG_AT[n] || name, v];
    }
    function lgTag(s, i) {
      var n = s.length, j = i + 1, close = s.charAt(j) === "/", a, c, q, e, nm, val, attrs = [];
      if (close) j++;
      a = j;
      while (j < n && /[A-Za-z0-9:._-]/.test(s.charAt(j))) j++;
      if (j === a || !/[A-Za-z]/.test(s.charAt(a))) return null;
      var name = s.slice(a, j).toLowerCase();
      for (; ; ) {
        while (j < n && /\s/.test(s.charAt(j))) j++;
        if (j >= n) return null;
        c = s.charAt(j);
        if (c === ">") return { end: j + 1, close: close, self: false, name: name, attrs: attrs };
        if (c === "/") {
          if (s.charAt(j + 1) === ">") return { end: j + 2, close: close, self: true, name: name, attrs: attrs };
          j++;
          continue;
        }
        a = j;
        j++;
        while (j < n && !/[\s=>\/]/.test(s.charAt(j))) j++;
        nm = s.slice(a, j);
        val = "";
        while (j < n && /\s/.test(s.charAt(j))) j++;
        if (s.charAt(j) === "=") {
          j++;
          while (j < n && /\s/.test(s.charAt(j))) j++;
          q = s.charAt(j);
          if (q === '"' || q === "'") {
            e = s.indexOf(q, j + 1);
            if (e < 0) return null;
            val = s.slice(j + 1, e);
            j = e + 1;
          } else {
            a = j;
            while (j < n && !/[\s>]/.test(s.charAt(j))) j++;
            val = s.slice(a, j);
          }
        }
        if (attrs.length < 200) attrs.push([nm, val]);
      }
    }
    function lgRead(text, deep) {
      var s = String(text == null ? "" : text);
      if (s.length > LG_MAX) return { why: "This page is too large for a logo." };
      var n = s.length, i = 0, stack = [], out = null, root = null, best = null, css = [], first = "", skip = "", low = 0, lt, e, t, ln, k, at, seen, p, top;
      deep = deep || 0;
      function done() {
        while (stack.length) out.push("</" + LG_EL[stack.pop()] + ">");
        var b = out.join("");
        if (!best || b.length > best.body.length) best = { at: root, body: b };
        out = null;
      }
      while (i < n) {
        lt = s.indexOf("<", i);
        top = stack.length ? stack[stack.length - 1] : "";
        if (!skip && top && LG_TX[top]) {
          t = lgText(s.slice(i, lt < 0 ? n : lt));
          if (t) out.push(lgEsc(t));
        }
        if (lt < 0) break;
        i = lt;
        if (s.substr(i, 4) === "<!--") {
          e = s.indexOf("-->", i + 4);
          if (e < 0) break;
          i = e + 3;
          continue;
        }
        if (s.substr(i, 9) === "<![CDATA[") {
          e = s.indexOf("]]>", i + 9);
          if (e < 0) break;
          if (!skip && top && LG_TX[top]) out.push(lgEsc(s.slice(i + 9, e).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")));
          i = e + 3;
          continue;
        }
        if (s.charAt(i + 1) === "!" || s.charAt(i + 1) === "?") {
          e = s.indexOf(">", i);
          if (e < 0) break;
          i = e + 1;
          continue;
        }
        t = lgTag(s, i);
        if (!t) {
          i++;
          continue;
        }
        i = t.end;
        ln = t.name;
        if (skip) {
          if (ln === skip) {
            if (t.close) {
              if (--low === 0) skip = "";
            } else if (!t.self) low++;
          }
          continue;
        }
        if (t.close) {
          k = stack.lastIndexOf(ln);
          if (k >= 0) {
            while (stack.length > k) out.push("</" + LG_EL[stack.pop()] + ">");
            if (!stack.length) done();
          }
          continue;
        }
        if (ln === "style" || LG_RAW[ln] && !(ln === "title" && out)) {
          if (t.self && out) continue;
          e = s.slice(i).search(new RegExp("</" + ln + "(?=[\\s>/])", "i"));
          if (e < 0) break;
          if (ln === "style") css.push(lgText(s.slice(i, i + e)));
          i += e;
          t = lgTag(s, i);
          if (!t) break;
          i = t.end;
          continue;
        }
        if (!out) {
          if (ln === "img" && !first) t.attrs.forEach(function(x) {
            if (!first && x[0].toLowerCase() === "src") first = lgData(lgText(x[1]), deep);
          });
          if (ln !== "svg") continue;
          out = [];
          root = {};
        }
        p = !LG_EL[ln];
        at = [];
        seen = {};
        for (k = 0; !p && k < t.attrs.length; k++) {
          e = lgAttr(ln, t.attrs[k][0], t.attrs[k][1], deep);
          if (!e || seen[e[0]]) continue;
          seen[e[0]] = 1;
          at.push(e);
          if (e[0] === "attributeName" && /^\s*(?:on|(?:xlink:)?href)/i.test(e[1])) p = true;
        }
        if (p) {
          if (!t.self) {
            skip = ln;
            low = 1;
          }
          continue;
        }
        if (!stack.length) at.forEach(function(x) {
          root[x[0]] = x[1];
        });
        else out.push("<" + LG_EL[ln] + at.map(function(x) {
          return " " + x[0] + '="' + lgEsc(x[1]).replace(/"/g, "&quot;") + '"';
        }).join("") + (t.self ? "/>" : ">"));
        if (!t.self) stack.push(ln);
        else if (!stack.length) done();
      }
      if (out) done();
      if (!best || !best.body.replace(/<\/svg>$/, "")) return first ? { src: first } : { why: "This page holds no drawing or picture to use as a logo." };
      var r = best.at, vb = /^\s*[-\d.e]+[\s,]+[-\d.e]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*$/i.exec(r.viewBox || ""), px = /^\s*(\d*\.?\d+)(?:px)?\s*$/, w = px.exec(r.width || ""), h = px.exec(r.height || "");
      delete r.width;
      delete r.height;
      if (w && h) {
        r.width = w[1];
        r.height = h[1];
      } else if (vb) {
        r.width = vb[1];
        r.height = vb[2];
      }
      css = css.map(function(x) {
        return lgCss(x, deep);
      }).filter(Boolean).join("\n");
      return { svg: '<svg xmlns="http://www.w3.org/2000/svg"' + (/ xlink:href="/.test(best.body) ? ' xmlns:xlink="http://www.w3.org/1999/xlink"' : "") + Object.keys(r).map(function(k2) {
        return " " + k2 + '="' + lgEsc(r[k2]).replace(/"/g, "&quot;") + '"';
      }).join("") + ">" + (css ? "<style>" + lgEsc(css) + "</style>" : "") + best.body };
    }
    function lgSrc(src) {
      if (typeof src !== "string") return "";
      if (!/^data:image\/svg/i.test(src)) return lgData(src, 0);
      for (var i = 0; i < LG_MEMO.length; i++) if (LG_MEMO[i][0] === src || LG_MEMO[i][1] === src) return LG_MEMO[i][1];
      var out = lgData(src, 0);
      LG_MEMO.push([src, out]);
      if (LG_MEMO.length > 24) LG_MEMO.shift();
      return out;
    }
    function htmlLogo(html) {
      return lgRead(html, 0);
    }
    function filesRule(rec) {
      (function walk(v, d) {
        if (!v || typeof v !== "object" || d > 8) return;
        if (typeof v.src === "string" && /^data:image\/svg/i.test(v.src)) v.src = lgSrc(v.src);
        Object.keys(v).forEach(function(k) {
          if (k !== "raw") walk(v[k], d + 1);
        });
      })(rec, 0);
      return rec;
    }
    return { htmlLogo: htmlLogo, logoSrc: lgSrc, filesRule: filesRule };
  }

  // apps/bridge/src/carried/filelook-logo-cleaner.ts
  var names = { cutFilelookLogoCleaner: { logoCleaner: logoCleaner } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/filelook-logo-cleaner.ts", "carried": ["cutFilelookLogoCleaner"], "dropped": [], "where": [] });
})();
