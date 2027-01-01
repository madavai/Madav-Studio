// Made by tools/bridge.mjs from apps/bridge/src/carried/pictures-brought-in.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-reading/src/pictures-brought-in.ts
  function pictureRules(ask) {
    var MB = 20, MEG = 1048576;
    var ENDS = { png: "png", apng: "png", jpg: "jpeg", jpeg: "jpeg", webp: "webp", gif: "gif", svg: "svg" };
    var TAKES = "PNG, JPEG, WebP, GIF or SVG", ACCEPT = ".png,.apng,.jpg,.jpeg,.webp,.gif,.svg,image/png,image/jpeg,image/webp,image/gif,image/svg+xml";
    var BAD = "This picture could not be shown: the file may be damaged.", LARGE = "This picture is too large to keep here. Choose a lighter one.";
    var OWN = /^data:image\/(png|jpeg|webp|gif|svg\+xml);base64,/;
    var KEEPS = {
      slide: { most: 1600 },
      // inside a slide, a dashboard's tile, a shape's fill
      slidelogo: { most: 1600, moves: 1, big: "This animated logo is too large to keep on one slide (500 KB at most). Put it in the theme's Basics, which takes up to 3 MB." },
      theme: { most: 2400, letters: 42e5, svg: 1 },
      // a theme's pictures
      ground: { most: 2400, letters: 7e6, svg: 1 },
      // a theme's background
      band: { most: 2400, letters: 42e5, svg: 1, moves: 1, big: "This moving picture is larger than 3 MB: it is kept whole so that it moves. Choose a lighter one." },
      // the band's, and a theme's logos
      icon: { most: 512, letters: 3e5 },
      block: { square: [96, 0.5], letters: 6e4 },
      // a member of a living block
      file: { most: 2400, moves: 1 },
      // a slide file's own, as the file has it
      deck: { most: 1280, as: "webp", q: 0.82 }
      // a presentation read into plain slides
    };
    function kind(f) {
      var n = String(f && f.name || ""), e = /\.([a-z0-9]+)$/i.exec(n), t = String(f && f.type || "").toLowerCase();
      return e && ENDS[e[1].toLowerCase()] || { "image/png": "png", "image/apng": "png", "image/jpeg": "jpeg", "image/jpg": "jpeg", "image/webp": "webp", "image/gif": "gif", "image/svg+xml": "svg" }[t] || "";
    }
    function heavy(f) {
      return f.size > MB * MEG ? "This file is larger than " + MB + " MB. Choose a lighter one." : "";
    }
    function why(f) {
      return !f ? "Choose a picture." : !kind(f) ? "This file does not fit here. This place takes: " + TAKES + "." : heavy(f);
    }
    function no(words) {
      return Promise.reject(new Error(words));
    }
    function text(f) {
      var page = /\.html?$/i.test(f && f.name || ""), w = f ? heavy(f) : "Choose a picture.";
      if (w) return no(w);
      return f.text().then(function(t) {
        var F = ask.logo(), r = F ? F(t) : { why: "This page could not be read." };
        if (r.why) throw new Error(page || !/holds no drawing/.test(r.why) ? r.why : "This file is not an SVG drawing.");
        var src = r.src || "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(r.svg)));
        if (!OWN.test(src)) throw new Error("This page could not be read as a logo.");
        return src;
      });
    }
    return { MB: MB, ACCEPT: ACCEPT, TAKES: TAKES, KEEPS: KEEPS, BAD: BAD, LARGE: LARGE, OWN: OWN, kind: kind, why: why, no: no, text: text };
  }

  // apps/bridge/src/carried/pictures-brought-in.ts
  var names = { cutPicturesBroughtIn: { pictureRules: pictureRules } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/pictures-brought-in.ts", "carried": ["cutPicturesBroughtIn"], "dropped": [], "where": [] });
})();
