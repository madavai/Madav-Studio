// Made by tools/bridge.mjs from apps/bridge/src/carried/deckin-text-web-page.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-reading/src/deckin-text-web-page.ts
  function deckTexts(ask) {
    function said(words2) {
      var e = new Error(words2);
      e.words = words2;
      return e;
    }
    var MAXS = 60, MAXP = 24;
    function clip(t, n) {
      t = String(t || "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/[ \t ]+/g, " ").trim();
      return t.length > n ? t.slice(0, n - 1).trim() + "\u2026" : t;
    }
    function words(t) {
      return String(t || "").split(/\s+/).filter(Boolean).length;
    }
    function inline(t) {
      return clip(String(t).replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/(\*\*|__)(.+?)\1/g, "$2").replace(/(\*|_)([^*_]+?)\1/g, "$2").replace(/`([^`]+)`/g, "$1").replace(/<[^>]+>/g, ""), 400);
    }
    function markdown(text, name) {
      var deck = { name: name, slides: [], pics: 0, left: [], hidden: 0 }, s = null, para = [], list = null, table = null, quote = [];
      function slide(title) {
        if (deck.slides.length >= MAXS) {
          if (deck.left.indexOf("slides") < 0) deck.left.push("slides");
          s = { title: "", lead: "", blocks: [], notes: "", off: 1 };
          return;
        }
        s = { title: title, lead: "", blocks: [], notes: "" };
        deck.slides.push(s);
      }
      function cur() {
        if (!s) slide("");
        return s;
      }
      function flush() {
        if (para.length) {
          var t = inline(para.join(" "));
          if (t) cur().blocks.push({ t: "text", lines: [{ s: t, lvl: 0, bu: 0 }] });
          para = [];
        }
        if (list) {
          cur().blocks.push({ t: "text", lines: list });
          list = null;
        }
        if (table) {
          if (table.length) cur().blocks.push({ t: "table", rows: table });
          table = null;
        }
        if (quote.length) {
          cur().blocks.push({ t: "quote", s: inline(quote.join(" ")) });
          quote = [];
        }
      }
      String(text).replace(/\r\n?/g, "\n").replace(/^﻿/, "").replace(/^---\n[\s\S]*?\n---\n/, "").split("\n").forEach(function(raw) {
        var l = raw.replace(/\t/g, "    "), m;
        if (m = /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/.exec(l)) {
          flush();
          var lv = m[1].length, t = inline(m[2]);
          if (lv <= 2) {
            if (s && !s.title && !s.blocks.length) s.title = t;
            else slide(t);
          } else if (!cur().title) s.title = t;
          else s.blocks.push({ t: "head", s: t });
          return;
        }
        if (/^\s{0,3}([-*_])(\s*\1){2,}\s*$/.test(l)) {
          flush();
          if (s && (s.title || s.blocks.length)) slide("");
          return;
        }
        if (m = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(l)) {
          if (para.length || table || quote.length) {
            var keep = list;
            list = null;
            flush();
            list = keep;
          }
          list = list || [];
          list.push({ s: inline(m[3]), lvl: Math.min(4, Math.floor(m[1].length / 2)), bu: /\d/.test(m[2]) ? 2 : 1 });
          return;
        }
        if (/^\s*\|.*\|\s*$/.test(l)) {
          if (!table) {
            flush();
            table = [];
          }
          if (/^\s*\|[\s:|-]+\|\s*$/.test(l) && /-/.test(l)) return;
          table.push(l.trim().replace(/^\||\|$/g, "").split("|").map(function(c) {
            return inline(c);
          }));
          return;
        }
        if (m = /^\s*>\s?(.*)$/.exec(l)) {
          if (!quote.length) flush();
          quote.push(m[1]);
          return;
        }
        if (m = /!\[([^\]]*)\]\((data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+\/=]+)\)/.exec(l)) {
          flush();
          if (m[2].length <= 7e5) cur().blocks.push({ t: "pic", img: m[2] });
          return;
        }
        if (!l.trim()) {
          flush();
          return;
        }
        if (list && /^\s{2,}\S/.test(l)) {
          list[list.length - 1].s = clip(list[list.length - 1].s + " " + inline(l), 400);
          return;
        }
        if (list || table) flush();
        para.push(l.trim());
      });
      flush();
      deck.slides = deck.slides.filter(function(x) {
        return !x.off && (x.title || x.blocks.length);
      });
      if (!deck.slides.length) throw said("This file holds no text to make slides of.");
      return Promise.resolve(deck);
    }
    function html(text, name) {
      var doc = ask.markup(String(text)), deck = { name: clip((doc.title || "").trim(), 80) || name, slides: [], pics: 0, left: [], hidden: 0 }, s = null;
      function slide(title) {
        if (deck.slides.length >= MAXS) {
          if (deck.left.indexOf("slides") < 0) deck.left.push("slides");
          s = { title: "", lead: "", blocks: [], notes: "", off: 1 };
          return;
        }
        s = { title: title, lead: "", blocks: [], notes: "" };
        deck.slides.push(s);
      }
      function cur() {
        if (!s) slide("");
        return s;
      }
      function txt(n) {
        return clip(n.textContent, 400);
      }
      function items(n, lvl, out) {
        Array.prototype.forEach.call(n.children, function(li) {
          if (li.tagName !== "LI") return;
          var own = Array.prototype.filter.call(li.childNodes, function(c) {
            return !(c.nodeType === 1 && /^(UL|OL)$/.test(c.tagName));
          }).map(function(c) {
            return c.textContent;
          }).join(" ");
          if (clip(own, 400)) out.push({ s: clip(own, 400), lvl: Math.min(4, lvl), bu: n.tagName === "OL" ? 2 : 1 });
          Array.prototype.forEach.call(li.children, function(c) {
            if (/^(UL|OL)$/.test(c.tagName)) items(c, lvl + 1, out);
          });
        });
        return out;
      }
      function walk(n) {
        Array.prototype.forEach.call(n.children, function(c) {
          var t = c.tagName;
          if (/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|NAV|FOOTER|HEADER|IFRAME|OBJECT|SVG|FORM|BUTTON|SELECT|INPUT)$/.test(t)) return;
          if (t === "H1" || t === "H2") {
            var tt = txt(c);
            if (s && !s.title && !s.blocks.length) s.title = tt;
            else slide(tt);
            return;
          }
          if (/^H[3-6]$/.test(t)) {
            if (!cur().title) s.title = txt(c);
            else s.blocks.push({ t: "head", s: txt(c) });
            return;
          }
          if (t === "HR") {
            if (s && (s.title || s.blocks.length)) slide("");
            return;
          }
          if (t === "UL" || t === "OL") {
            var ls = items(c, 0, []);
            if (ls.length) cur().blocks.push({ t: "text", lines: ls });
            return;
          }
          if (t === "TABLE") {
            var rows = Array.prototype.map.call(c.querySelectorAll("tr"), function(tr) {
              return Array.prototype.map.call(tr.children, function(td) {
                return clip(td.textContent, 120);
              });
            }).filter(function(r) {
              return r.some(function(x) {
                return x;
              });
            });
            if (rows.length) cur().blocks.push({ t: "table", rows: rows });
            return;
          }
          if (t === "BLOCKQUOTE") {
            var q = txt(c);
            if (q) cur().blocks.push({ t: "quote", s: q });
            return;
          }
          if (t === "IMG") {
            var src = c.getAttribute("src") || "";
            if (/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(src) && src.length <= 7e5) cur().blocks.push({ t: "pic", img: src });
            return;
          }
          if (t === "P" || t === "PRE") {
            var im = c.querySelector("img");
            if (im && !txt(c)) {
              walk(c);
              return;
            }
            var p = txt(c);
            if (p) cur().blocks.push({ t: "text", lines: [{ s: p, lvl: 0, bu: 0 }] });
            return;
          }
          if (c.children.length) walk(c);
          else {
            var w = txt(c);
            if (w) cur().blocks.push({ t: "text", lines: [{ s: w, lvl: 0, bu: 0 }] });
          }
        });
      }
      if (doc.body) walk(doc.body);
      deck.slides = deck.slides.filter(function(x) {
        return !x.off && (x.title || x.blocks.length);
      });
      if (!deck.slides.length) throw said("This file holds no text to make slides of.");
      return Promise.resolve(deck);
    }
    var DECKS = /\.(pptx|potx|ppsx|pptm|potm|ppsm)$/i, OLD = /\.(ppt|pot|pps)$/i;
    function kindOf(name, bytes) {
      if (bytes.length > 3 && bytes[0] === 80 && bytes[1] === 75) return "pptx";
      var head = new TextDecoder("utf-8").decode(bytes.subarray(0, 4096)).replace(/^﻿/, "").trim().toLowerCase();
      if (/\.(html?|xhtml)$/i.test(name) || /^<(!doctype html|html|head|body|h1|h2|section|article|div|p)\b/.test(head)) return "html";
      if (/\.(md|markdown|mdown|txt)$/i.test(name) || /^#\s|\n#{1,2}\s/.test(head)) return "md";
      return "";
    }
    function isDeck(name, bytes) {
      if (DECKS.test(name) || OLD.test(name)) return true;
      var k = kindOf(name, bytes || new Uint8Array(0));
      if (k === "pptx") return false;
      if (k === "md") return true;
      if (k === "html") {
        try {
          var d = ask.markup(new TextDecoder("utf-8").decode(bytes));
          return !!d.querySelector("h1,h2,h3");
        } catch (e) {
          return false;
        }
      }
      return false;
    }
    return { said: said, clip: clip, words: words, markdown: markdown, html: html, kindOf: kindOf, isDeck: isDeck, DECKS: DECKS, OLD: OLD };
  }

  // apps/bridge/src/carried/deckin-text-web-page.ts
  var names = { cutDeckinTextWebPage: { deckTexts: deckTexts } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/deckin-text-web-page.ts", "carried": ["cutDeckinTextWebPage"], "dropped": [], "where": [] });
})();
