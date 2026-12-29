  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: asPictures, exportDeck, legible, stoodSaid, xml, zip
  uses deck.js: addPage, all, changedOf, cols, el, endCols, endLook, endOf, F, FONT, here, icon, offEnd, open, PAGES, PV (set), PX, R, retake, RFAM,
    S, sec (set), secList, SH, SW, T, TFAM, tidySec, titleOf, upOf, worn, wornFiles, XE (set)
  uses mode.js: anPlay, dir (set), fileDraw, goRel, goTo, heads, KP, on, place, slideOf
  uses pages.js: countOf, coverOff, dashApp, dashOff, numBase, selfGround, specialBox
  uses paging.js: base, pgAt, pgGrid, pgShow, pgTab, plainOf, XP (set)
  uses show.js: arrive, calm, DIRS, flowKeep, groundOf, moveLay, noteKey, show, showKeep, start, TR, trDef, trEach, trEnd, trOf, TRS, trSecs
  uses map.js: mpFileOn
  uses shapes.js: bodyAttrs, boxesXml, brandOn, fillXml, fitXml, fmtOf, geomXml, HX, liftPlace, liftTiles, lnXml, paraAttrs, paraXml, plTiles,
    runAttrs, runKids, shapeEl, shXml, stepsOf, stop, transArt, transGal, unlift
  uses paper.js: calmed, kindOf, raster
  */
  // ---- export: the deck as a presentation file, the portal's own package (templates/deckfile.js)
  function xml(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function emu(inch) { return Math.round(inch * 914400); }
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  // A page drawn into a picture: its shadow tree and stylesheet are put in an SVG, which the browser draws on a canvas. With `node`, one
  // thing of a slide drawn from its canvas alone (a live chart: step S10b), at its own size, in the drawing that holds it.
  function picture(view, host, w, h, scale, node) {
    var css = (document.getElementById(S.styles[view]).textContent + (S.prefCss ? S.prefCss(true, view) : "")).replace(/:host\(([^)]*)\)/g, ".pz-host$1").replace(/:host/g, ".pz-host");
    var ser = new XMLSerializer(), body = "";
    var own = Array.prototype.map.call(host.shadowRoot.querySelectorAll("style:not([data-sh])"), function (st) { return st.textContent; }).concat((host.shadowRoot.__sh || []).filter(function (x) { return x[0] !== "view"; }).map(function (x) { return x[1]; }));      // its styles and the shared sheets it wears but the view's (plan step PF7)
    own.forEach(function (t) { if (t && t !== document.getElementById(S.styles[view]).textContent) css += t.replace(/:host\(([^)]*)\)/g, ".pz-host$1").replace(/:host/g, ".pz-host"); });      // what the shell lays into the view (a short choice as a row of buttons, its icons sized): without it they were drawn large and black
    // a copy to write down, a list showing its own value (a copy shows the first one unless the value is marked)
    function copy(n) {
      var c = n.cloneNode(true); if (!c.querySelectorAll) return c;
      var a = n.querySelectorAll("select"), b = c.querySelectorAll("select");
      for (var i = 0; i < a.length && i < b.length; i++) { Array.prototype.forEach.call(b[i].options, function (op, j) { if (j === a[i].selectedIndex) op.setAttribute("selected", ""); else op.removeAttribute("selected"); }); }
      return c;
    }
    if (node) { var wr = document.createElement("div"), cl = copy(node); wr.className = node.parentNode.className; wr.style.cssText = node.parentNode.style.cssText; wr.style.width = w + "px"; wr.style.height = h + "px"; wr.style.background = "none"; cl.style.left = cl.style.top = "0px"; wr.appendChild(cl); body = ser.serializeToString(wr); }
    else Array.prototype.forEach.call(host.shadowRoot.childNodes, function (n) { if (n.nodeName !== "STYLE") body += ser.serializeToString(copy(n)); });
    return raster(body, css, Object.assign({ "data-theme": "light", "data-present": "", "data-export": "" }, host.getAttribute("data-look") ? { "data-look": host.getAttribute("data-look") } : null, { style: "--pz-h:" + h + "px" }), w, h, scale);
  }
  // The show in the presentation file (the owner's choice): a content slide carries its ground as the slide's own background, and
  // its transition, direction and duration as the presentation format's own. The cover and the closing slide keep their own. A transition
  // a presentation program 2010 and later know is written for them, with a fade for anything older; no sound, no time per slide.
  var P14 = "http://schemas.microsoft.com/office/powerpoint/2010/main", P15 = "http://schemas.microsoft.com/office/powerpoint/2012/main";
  function fileGround(x, dm, g0) {
    var g = g0 === undefined ? groundOf() : g0; if (!g || g.own) return x;                // the theme's own ground is in the package's own slide
    var fill = g.b ? '<a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0"><a:srgbClr val="' + g.a.slice(1).toUpperCase() + '"/></a:gs><a:gs pos="100000"><a:srgbClr val="' + g.b.slice(1).toUpperCase() + '"/></a:gs></a:gsLst><a:lin ang="3900000" scaled="0"/></a:gradFill>'
      : '<a:solidFill><a:srgbClr val="' + g.a.slice(1).toUpperCase() + '"/></a:solidFill>';
    x = x.replace(/<p:bg>[\s\S]*?<\/p:bg>/, "").replace(/<p:cSld(?: [^>]*)?>/, function (m) { return m + "<p:bg><p:bgPr>" + fill + "<a:effectLst/></p:bgPr></p:bg>"; });      // the slide's own ground gives way: one ground a slide
    // On a dark ground what a closing slide of a theme's own file draws by itself would be lost (a logo, a legal line, icons; the
    // footer and the slide's number in the text colour). The slide then hides its layout's and master's shapes and carries copies of
    // them in their places (`dark`, read by templates/brand.js `marks` when the file was taken in), dressed by `dress`: whatever cannot
    // be read against the ground is white. The footer and the number stay the slide's own placeholders, white written on every run.
    var W = '<a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill>';
    if (g.dark && dm && /<p:sld /.test(x))
      x = x.replace(/<p:sld /, '<p:sld showMasterSp="0" ').replace(/(<p:spTree>[\s\S]*?<\/p:grpSpPr>)/, function (m) { return m + dm.xml; })
        .replace(/<p:sp>(?:(?!<\/p:sp>)[\s\S])*?<p:ph type="(?:ftr|sldNum)"[\s\S]*?<\/p:sp>/g, function (m) {
          return m.replace(/<a:solidFill><a:schemeClr val="tx1"\/><\/a:solidFill>/g, W).replace(/<a:rPr([^>]*?)\/>/g, "<a:rPr$1>" + W + "</a:rPr>").replace(/<a:rPr([^>\/]*)>(?!<a:solidFill>)/g, "<a:rPr$1>" + W);
        });
    return x;
  }
  // A file's own marks for a dark ground, by one rule that names no colour and no company: a colour whose contrast with the ground
  // is below 4.5 to 1 (what small text needs; against both ends of a gradient) becomes white; a picture and a
  // logo stay the file's own (step FX28).
  // (the rule itself is templates/canvas.js's, `legible`, which the canvas's own drawing reads too)
  function legible(hex, g) { return PORTAL.canvas.legible(hex, g); }
  function dress(d, g) {
    if (!d || !d.xml) return null;
    var x = d.xml.replace(/<a:srgbClr val="([0-9A-Fa-f]{6})"/g, function (m, hex) { return legible("#" + hex, g) ? m : '<a:srgbClr val="FFFFFF"'; }), rels = "";
    var IMG = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image";
    (d.pics || []).forEach(function (pic) { rels += '<Relationship Id="' + pic.id + '" Type="' + IMG + '" Target="../media/' + pic.part.split("/").pop() + '"/>'; });
    return { xml: x, rels: rels };
  }
  function fileMove(x, id) {
    var t = trOf(id), def = trDef(t.m), ds = DIRS[def[3]], d = ds ? (ds.some(function (o) { return o[0] === t.d; }) ? t.d : ds[0][0]) : "";
    if (t.m === "none") return x;
    if (t.m === "travel") return lookMorph(x, trSecs(t));              // things that travel (plan step F1): the format's own morph, its things named alike on both slides (PORTAL.travel.named)
    var side = { r: "l", l: "r", t: "d", b: "u" }[d] || "l", io = d === "o" ? "out" : "in", hv = d === "h" ? "horz" : "vert", ms = Math.round(trSecs(t) * 1000);
    var E = {                                                       // [the element, 14 or 15 when a presentation program 2010 or 2013 first knew it]
      "": ["<p:fade/>"], fade: ["<p:fade/>"], push: ['<p:push dir="' + side + '"/>'], wipe: ['<p:wipe dir="' + side + '"/>'], split: ['<p:split orient="' + hv + '" dir="out"/>'],
      reveal: ['<p14:reveal dir="' + side + '"/>', 14], shape: [d === "d" ? "<p:diamond/>" : "<p:circle/>"], uncover: ['<p:pull dir="' + side + '"/>'], cover: ['<p:cover dir="' + side + '"/>'], rise: ['<p14:pan dir="u"/>', 14],
      zoom: ['<p14:warp dir="' + io + '"/>', 14], flip: ['<p14:flip dir="' + side + '"/>', 14], cube: ['<p14:prism dir="' + side + '"/>', 14], doors: ['<p14:doors dir="' + hv + '"/>', 14], box: ['<p:zoom dir="in"/>'],
      clock: [d === "a" ? '<p14:wheelReverse spokes="1"/>' : '<p:wheel spokes="1"/>', d === "a" ? 14 : 0], blinds: ['<p:blinds dir="' + (d === "v" ? "vert" : "horz") + '"/>'], fall: ['<p15:prstTrans prst="fallOver"' + (d === "l" ? ' invX="1"' : "") + "/>", 15],
      gallery: ['<p14:gallery dir="' + side + '"/>', 14], "switch": ['<p14:switch dir="' + side + '"/>', 14], random: ["<p:random/>"], pan: ['<p14:pan dir="' + side + '"/>', 14], ferris: ['<p14:ferris dir="' + side + '"/>', 14],
      conveyor: ['<p14:conveyor dir="' + side + '"/>', 14], rotate: ['<p14:prism dir="' + side + '" isContent="1"/>', 14], orbit: ['<p14:prism dir="' + side + '" isContent="1" isInverted="1"/>', 14], fly: ['<p14:flythrough' + (d === "o" ? ' dir="out"' : "") + "/>", 14] }[t.m];
    var spd = ms <= 500 ? "fast" : ms <= 1000 ? "med" : "slow", old = E[1] ? "<p:fade/>" : E[0];
    var tr = '<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice xmlns:p14="' + P14 + '"' + (E[1] === 15 ? ' xmlns:p15="' + P15 + '" Requires="p15"' : ' Requires="p14"') + '><p:transition spd="' + spd + '" p14:dur="' + ms + '">' + E[0] + "</p:transition></mc:Choice>" +
      '<mc:Fallback><p:transition spd="' + spd + '">' + old + "</p:transition></mc:Fallback></mc:AlternateContent>";
    return x.indexOf("</p:clrMapOvr>") >= 0 ? x.replace("</p:clrMapOvr>", "</p:clrMapOvr>" + tr) : x.replace("</p:cSld>", "</p:cSld>" + tr);      // after the slide's colours, where it says them; else after its shapes
  }
  // a slide of a step after the first (plan step S14b): it comes in with a quick fade, the presentation format's own, after the slide's colours where it says them
  // a look after the first (plan step L3; mock section 3: "In a presentation file each look becomes a slide with the format's own morph
  // transition"): the slide comes in with the presentation format's own morph, by object, in the looks' own time; a presentation program
  // that does not know it fades. The things carry the same name from slide to slide ("!!" and their id: the format's way of saying two
  // shapes are the same thing), so each moves, grows, turns and changes colour to its next look
  var P159 = "http://schemas.microsoft.com/office/powerpoint/2015/09/main";
  function lookMorph(x, secs) {
    var ms = Math.round(Math.max(0.2, Math.min(6, +secs || 0.8)) * 1000), spd = ms <= 600 ? "fast" : ms <= 1200 ? "med" : "slow";
    var tr = '<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice xmlns:p159="' + P159 + '" Requires="p159"><p:transition spd="' + spd + '" xmlns:p14="' + P14 + '" p14:dur="' + ms + '"><p159:morph option="byObject"/></p:transition></mc:Choice>' +
      '<mc:Fallback><p:transition spd="' + spd + '"><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>';
    return x.indexOf("</p:clrMapOvr>") >= 0 ? x.replace("</p:clrMapOvr>", "</p:clrMapOvr>" + tr) : x.replace("</p:cSld>", "</p:cSld>" + tr);
  }
  // the steps that hold on the day of the download (plan step FX4; decision 3877): a slide's things as PORTAL.forks.held keeps them
  function heldOf(list) { var FK = PORTAL.forks, FG = PORTAL.figs; return FK && FG && typeof FG.val === "function" ? FK.held(list, FG.val) : list; }
  // how many slides a slide of one's own is in the file: one a step where asked, one a look where it has looks (PORTAL.looks.frames)
  function framesOf(id, each) {
    var m = /^slide-(.+)$/.exec(id || ""), SL = PORTAL.shell.slides, LK = PORTAL.looks, c = null; if (!m || !SL || !SL.canvas) return 1;
    try { c = SL.canvas(m[1]); } catch (e) { return 1; }
    var sp = c && Array.isArray(c.objs) ? heldOf(c.objs).filter(function (q) { return q && q.k === "steps"; })[0] : null, st = sp && Array.isArray(sp.steps) ? sp.steps : []; if (PORTAL.canvas.stepsHid(sp)) each = false;      // steps with no strip are the file's own presses, never a slide each (step PS1)
    if (PORTAL.camera && PORTAL.camera.has(st)) each = true;         // a slide whose steps keep a view: a slide a step (plan steps FX1, F1)
    return LK ? LK.frames(c && c.looks, st, each && st.length > 0).length : each && st.length ? st.length : 1;
  }
  // a recorded pace (plan step ST8): the slide moves on by itself after `ms`, the format's own rehearsed timing (`advTm`) on its transition
  function advOn(x, ms) {
    ms = Math.round(+ms || 0); if (!(ms > 0)) return x;
    if (/<p:transition\b/.test(x)) return x.replace(/<p:transition\b(?![^>]*advTm)/g, '<p:transition advTm="' + ms + '"');
    var tr = '<p:transition advTm="' + ms + '"/>'; return x.indexOf("</p:clrMapOvr>") >= 0 ? x.replace("</p:clrMapOvr>", "</p:clrMapOvr>" + tr) : x.replace("</p:cSld>", "</p:cSld>" + tr);
  }
  function stepFade(x) { var tr = '<p:transition spd="fast"><p:fade/></p:transition>'; return x.indexOf("</p:clrMapOvr>") >= 0 ? x.replace("</p:clrMapOvr>", "</p:clrMapOvr>" + tr) : x.replace("</p:cSld>", "</p:cSld>" + tr); }
  function textBox(ph, name, id, box, pt, text, ink, al, face, bold, f) {      // `f`: the area's own format (the format ribbon), as the presentation format's own properties
    var pa = paraAttrs(f, al); if (!ph && pa.indexOf("marL") < 0) pa += ' marL="0" indent="0"';
    var dress = f && (HX.test(f.fill || "") || HX.test(f.ln || "") || f.sh || f.r > 0), fc = f && f.font ? f.font : face;
    var bu = f && f.list ? paraXml({ list: f.list }) : ph ? "" : "<a:buNone/>";
    return '<p:sp><p:nvSpPr><p:cNvPr id="' + id + '" name="' + name + '"/>' + (ph ? '<p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph ' + ph + '/></p:nvPr>' : '<p:cNvSpPr txBox="1"/><p:nvPr/>') + '</p:nvSpPr>' +
      '<p:spPr><a:xfrm><a:off x="' + emu(box.x) + '" y="' + emu(box.y) + '"/><a:ext cx="' + emu(box.w) + '" cy="' + emu(box.h) + '"/></a:xfrm>' + (dress ? geomXml(f, box) + (fillXml(f) || "<a:noFill/>") + (lnXml(f) || "<a:ln><a:noFill/></a:ln>") + shXml(f) : ph ? "" : '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/>') + '</p:spPr>' +
      '<p:txBody><a:bodyPr' + (ph ? "" : ' wrap="square"') + bodyAttrs(f, "ctr") + ">" + fitXml(f) + '</a:bodyPr><a:lstStyle/><a:p><a:pPr' + pa + '><a:lnSpc><a:spcPct val="' + (f && f.lh != null ? Math.round(f.lh * 100000) : 95000) + '"/></a:lnSpc><a:spcBef><a:spcPts val="' + (f && f.sb != null ? Math.round(f.sb * 100) : 0) + '"/></a:spcBef><a:spcAft><a:spcPts val="' + (f && f.sa != null ? Math.round(f.sa * 100) : 0) + '"/></a:spcAft>' + bu + '</a:pPr>' +
      '<a:r><a:rPr lang="en-US" sz="' + Math.round(pt * 100) + '"' + (bold != null ? ' b="' + (bold ? 1 : 0) + '"' : "") + runAttrs(f) + ' dirty="0"' + (ink || fc || runKids(f) ? ">" + (ink ? '<a:solidFill><a:srgbClr val="' + ink + '"/></a:solidFill>' : "") + runKids(f) + (fc ? '<a:latin typeface="' + xml(fc) + '"/><a:ea typeface="' + xml(fc) + '"/><a:cs typeface="' + xml(fc) + '"/>' : "") + "</a:rPr>" : "/>") + "<a:t>" + xml(text) + "</a:t></a:r></a:p></p:txBody></p:sp>";
  }
  // the band behind the title that the theme's Main draws: a plain box, under the title
  function plShapes(C) {                                            // `C`: the slide's one counter of ids
    var P = F.plan || {}, out = "";
    [["band", P.band]].forEach(function (b) {
      var x = b[1]; if (!x || !/^#[0-9a-f]{6}$/i.test(x.c || "")) return;
      out += '<p:sp><p:nvSpPr><p:cNvPr id="' + C.next() + '" name="Plan ' + b[0] + '"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="' + emu(x.x) + '" y="' + emu(x.y) + '"/><a:ext cx="' + emu(x.w) + '" cy="' + emu(x.h) + '"/></a:xfrm>' +
        '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="' + x.c.slice(1).toUpperCase() + '"/></a:solidFill><a:ln><a:noFill/></a:ln></p:spPr></p:sp>';
    });
    return out;
  }
  // ---- what the theme's Main gives a slide in the presentation file (the owner, 8 December 2026, items f and i): the picture on the
  // ground as the content slides' own background and the page's number where the Main puts it.
  // a picture of the page's (a data address) as bytes a presentation program shows: PNG or JPEG as they are, anything else drawn once as PNG
  // (`logo`: a logo box's; one that moves is its still picture, the finished logo, and the download says so: step TH-E, observation 468)
  var stood = false;
  function picBytes(src, most, logo) {
    var LS = PORTAL.logoStill;
    if (logo && LS && LS.moves(src)) return LS.still(src).then(function (u) { if (!u) return null; stood = true; return picBytes(u); });
    return new Promise(function (ok) {
      var img = new Image();
      img.onerror = function () { ok(null); };
      img.onload = function () {
        var w = img.naturalWidth || 400, h = img.naturalHeight || 300, m = /^data:image\/(png|jpeg);base64,(.+)$/.exec(src);
        if (m) { var bin = atob(m[2]), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return ok({ bytes: u, ext: m[1] === "jpeg" ? "jpeg" : "png", w: w, h: h }); }
        try {
          var k = Math.min(4, (most || 2400) / Math.max(w, h)), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          c.toBlob(function (b) { if (!b) return ok(null); b.arrayBuffer().then(function (buf) { ok({ bytes: new Uint8Array(buf), ext: "png", w: w, h: h }); }, function () { ok(null); }); }, "image/png");
        } catch (e) { ok(null); }
      };
      img.src = src;
    });
  }
  // the page's number where the Main puts it, as a field a presentation program keeps counting
  function planNum(x, k, cnt, ink, face, id) {                     // `k`: the page's place among the deck's pages (from 0); `id`: its shape id, the slide's counter's next
    var NUM = (F.plan || {}).num; if (!NUM) return x;
    x = x.replace(/<p:sp>(?:(?!<\/p:sp>)[\s\S])*?<p:ph\b[^>]*type="sldNum"[\s\S]*?<\/p:sp>/g, "");
    if (NUM.off) return x;
    var NF = fmtOf("num") || {}, algn = paraAttrs(NF.al ? NF : null, F.subtitle.al), c = ink || (NF.c || NUM.c || "").replace("#", ""); face = NF.font || face;
    // the presentation format's own number of the slide (a field, `firstSlideNum` of the presentation makes it start where the theme says), and the
    // words round it where the number reads "Page 3" or "3 of 8"
    var ct = countOf(NIDS), rd = k < 0 ? ct.reads : NUM.reads, p = k < 0 ? ct.cover : numBase(NIDS) + k, rpr = '<a:rPr lang="en-US" sz="' + Math.round((NF.pt || NUM.pt) * 100) + '"' + (NF.b != null ? ' b="' + (NF.b ? 1 : 0) + '"' : "") + runAttrs(NF) + ' dirty="0">' +
      (c ? '<a:solidFill><a:srgbClr val="' + c + '"/></a:solidFill>' : "") + runKids(NF) + (face ? '<a:latin typeface="' + xml(face) + '"/>' : "") + "</a:rPr>";
    var run = function (s) { return "<a:r>" + rpr + "<a:t>" + xml(s) + "</a:t></a:r>"; };
    var fld = '<a:fld id="{8D2A8B6C-4F3E-4C1B-9E55-3A1F2B7C9D40}" type="slidenum">' + rpr + "<a:t>" + p + "</a:t></a:fld>";
    var words = rd === "page" ? run("Page ") + fld : rd === "nof" ? fld + run(" of " + (numBase(NIDS) + cnt - 1)) : fld;
    var sp = '<p:sp><p:nvSpPr><p:cNvPr id="' + id + '" name="Page number"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="' + emu(NUM.x) + '" y="' + emu(NUM.y) + '"/><a:ext cx="' + emu(NUM.w) + '" cy="' + emu(NUM.h) + '"/></a:xfrm>' + geomXml(NF, NUM) + (fillXml(NF) || "<a:noFill/>") + lnXml(NF) + shXml(NF) + '</p:spPr>' +
      '<p:txBody><a:bodyPr wrap="none"' + bodyAttrs(NF, "ctr") + ">" + fitXml(NF) + '</a:bodyPr><a:lstStyle/><a:p><a:pPr' + algn + '/>' + words + "</a:p></p:txBody></p:sp>";
    return x.replace(/(<p:spTree>[\s\S]*?<\/p:grpSpPr>)/, function (m) { return m + sp; });
  }
  // the number a presentation program gives the first slide (the cover): the theme's start where the cover counts, else the one before it
  function firstNum() { var N = (F.plan || {}).num; return N && !N.off ? Math.max(0, numBase(NIDS) - (coverOff() ? 0 : 1)) : 1; }
  // the cover's own number over what it draws, where the theme counts it (step PS1)
  function coverNum(x, cnt) {
    var N = (F.plan || {}).num; if (!N || N.off || !countOf(NIDS).cover) return x; var top = 1; x.replace(/<p:cNvPr id="(\d+)"/g, function (m, d) { top = Math.max(top, +d); return m; });
    var sp = planNum("<p:spTree><p:grpSpPr></p:grpSpPr></p:spTree>", -1, cnt, "", "", top + 1).replace(/^<p:spTree><p:grpSpPr><\/p:grpSpPr>|<\/p:spTree>$/g, ""); return x.replace("</p:spTree>", function () { return sp + "</p:spTree>"; });
  }
  // the ground's picture as the slide's own background (<p:bg> with a picture fill): Fill crops it to the slide, Fit leaves room
  // round it, Stretch takes the slide's shape, Tile repeats it; its transparency as the presentation format's own
  // (`G`, `sz`, `name`: another picture on another slide's ground, a slide of one's own wearing another theme: step S10b)
  function planPic(files, G, sz, name) {
    G = G || (F.plan || {}).pic;
    if (G && G.g) { var gx = PORTAL.deckfile.groundGrad(G.g, G.P); return Promise.resolve(gx ? { bg: gx, rel: "" } : null); }      // its gradient: the slide's own background, a real gradient (observation 471)
    if (!G || !G.src) return Promise.resolve(null);
    var rid = name ? "rId" + name.replace(/[^A-Za-z0-9]/g, "") + "Ground" : "rIdPlanGround";
    return picBytes(G.src, 2400).then(function (p) {
      if (!p) return null;
      name = (name || "plan") + "-ground." + p.ext; sz = sz || (F.plan && F.plan.size) || [F.w, F.h];
      var A = sz[0] / sz[1], P = p.w / p.h, q = function (v) { return Math.round(Math.max(0, v) * 100000); }, fill;
      files["ppt/media/" + name] = p.bytes;
      if (G.fit === "tile") fill = '<a:tile tx="0" ty="0" sx="100000" sy="100000" flip="none" algn="tl"/>';
      else if (G.fit === "fit") fill = '<a:stretch><a:fillRect' + (P > A ? ' t="' + q((1 - A / P) / 2) + '" b="' + q((1 - A / P) / 2) + '"' : ' l="' + q((1 - P / A) / 2) + '" r="' + q((1 - P / A) / 2) + '"') + "/></a:stretch>";
      else if (G.fit === "stretch") fill = "<a:stretch><a:fillRect/></a:stretch>";
      else fill = '<a:srcRect' + (P > A ? ' l="' + q((1 - A / P) / 2) + '" r="' + q((1 - A / P) / 2) + '"' : ' t="' + q((1 - P / A) / 2) + '" b="' + q((1 - P / A) / 2) + '"') + "/><a:stretch><a:fillRect/></a:stretch>";
      var a = Math.round((1 - (+G.a || 0) / 100) * 100000);
      return { bg: '<p:bg><p:bgPr><a:blipFill dpi="0" rotWithShape="1"><a:blip r:embed="' + rid + '">' + (a < 100000 ? '<a:alphaModFix amt="' + a + '"/>' : "") + "</a:blip>" + fill + "</a:blipFill><a:effectLst/></p:bgPr></p:bg>",
        rel: '<Relationship Id="' + rid + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/' + name + '"/>' };
    });
  }
  function withPic(x, gp) { if (!gp) return x; x = x.replace(/<p:bg>[\s\S]*?<\/p:bg>/, ""); return x.replace(/<p:cSld(?: [^>]*)?>/, function (m) { return m + gp.bg; }); }
  // What to say when a page could not be written as shapes and went in as a picture (it is named, so nobody finds out in a presentation program)
  // what a logo that moves is in the file (step TH-E, observation 468): said apart, so the reader's language has it whatever else is said
  function stoodSaid(r) { return r && r.logos ? "An animated logo is a still picture in this file: it shows the finished logo." : ""; }
  function asPictures(r) {
    var f = r && r.pictures || [], e = r && r.ends || [], out = "";
    if (f.length) out += " " + (f.length === 1 ? f[0] + " could not be made editable and is in the file as a picture." : f.length + " pages could not be made editable and are in the file as pictures: " + f.join(", ") + ".");
    (r && r.parts || []).forEach(function (t) { out += " On " + t + ", what could not be made editable is in the file as a picture."; });      // a live chart of a slide of one's own (step S10b)
    (r && r.left || []).forEach(function (t) { out += " On " + t + ", what could not be written is left out."; });
    (r && r.recs || []).forEach(function (t) { out += " On " + t + ", recipes on a click are the file's own triggers."; });      // a thing's recipes (step L2): the recipes' twin
    (r && r.moves || []).forEach(function (t) { out += " On " + t + ", what moves stands in its finished state."; });
    (r && r.frost || []).forEach(function (t) { out += " On " + t + ", glass is clear: its frost is not kept in a file."; });      // glass (plan step SH6)
    (r && r.wins || []).forEach(function (t) { out += " On " + t + ", what shows through a shape's window (a chart, a live object, a block) is a still picture."; });      // any shape as a window (plan step SH8)
    (r && r.filts || []).forEach(function (t) { out += " On " + t[0] + ", the charts are as filtered: " + t[1] + "."; });      // a slide's page filters (plan step OL-3c)
    (r && r.looks || []).forEach(function (t) { out += " On " + t + ", each look is a slide of its own, with the file's morph transition between them."; });
    if (r && r.map) out += " One endless canvas: each slide carries its neighbours on the map, and a last slide shows the whole map, with the file's morph between them.";      // plan step AL7b
    (r && r.cams || []).forEach(function (t) { out += " On " + t + ", each step is a slide of its own as its camera sees it, with the file's morph transition between them."; });      // the camera (plan steps FX1, F1)      // its looks (step L3)      // things that follow a driver (step L1): the motion engine's twin
    (r && r.clicks || []).forEach(function (t) { out += " On " + t + ", some clicks have no twin in a presentation file and are left out."; });      // a highlight, a step or a page a click leads to (step S14c)
    (r && r.spots || []).forEach(function (t) { out += " On " + t + ", the spotlight's light is laid only in a slide per step."; });      // a spotlight step (plan step ST7)
    (r && r.forks || []).forEach(function (t) { out += " On " + t + ", the story's choices are links between slides only in a slide per step; here its steps follow one another."; });      // a story that forks (plan step FX3)
    (r && r.points || []).forEach(function (t) { out += " On " + t + ", the parts a step points at are lit only in a slide per step."; });      // a step points at a part (plan step ST2)
    (r && r.views || []).forEach(function (t) { out += " On " + t + ", the filters a step puts on its charts are shown only in a slide per step."; });      // a step with a view of its own (step SW2)
    (r && r.scrolls || []).forEach(function (t) { out += " On " + t + ", the steps follow the scroll only where it is read in the app or its downloaded page; here they follow clicks."; });      // told by scrolling (plan row ST6)
    if (e.indexOf("cover") >= 0) out += " The cover is in the file as its own file has it: the changes made to it could not be written.";
    if (e.indexOf("closing") >= 0) out += " The closing slide is in the file as its own file has it: the changes made to it could not be written.";
    return out;
  }
  var NIDS = [];                                                     // the slides being written, for their numbers (step PS1)
  // a dashboard's presentation file: a slide for each of its pages, by the one rule of the show and the print (step HD1, B77), under its own name
  function dashDeck(id, meta, tell) {
    var host = S.hosts[R[id].view], tab = pgTab(host), name = plainOf(id), end = function () { XP = null; ["data-sheet", "data-pz-titled"].forEach(function (a) { host.removeAttribute(a); }); if (pgGrid(host)) PORTAL.dashfit.cut(pgGrid(host), null); pgShow(host, tab); };
    return S.dashPlan(id, tell).then(function (L) { XP = L; return exportDeck(Object.assign({}, meta, { title: name }), tell, L.map(function (p) { return p.id; })); }).then(function (r) { end(); return r; }, function (e) { end(); throw e; });
  }
  function exportDeck(meta, tell, pages) {
    if (pages && pages.length === 1 && kindOf(pages[0]) === "dash" && !XP) return dashDeck(pages[0], meta, tell);
    var ids = NIDS = pages || all(), gnd = groundOf(ids[0] || null);
    if (!(PORTAL.deckfile && PORTAL.deckfile.pkg)) return Promise.reject(new Error("the presentation file writer is not in this copy"));
    if (!ids.length) return Promise.reject(new Error("tick at least one page"));
    // the slides of one presentation of one's own, alone: the file opens with its own cover and ends with its own closing, unless it
    // deleted them (plan step S12d); `XE` stands while the file is written
    var xe = S.decks && S.decks.ends ? S.decks.ends.play(ids) : null, done = function (r) { XE = null; return r; }, fail = function (e) { XE = null; throw e; };
    XE = xe; stood = false;
    if (xe && (!meta.title || meta.auto)) meta = Object.assign({}, meta, { title: xe.says });      // its cover's own title, where none was asked for
    var ends0 = xe ? { cover: xe.cover && xe.cover.own, closing: xe.closing && xe.closing.own } : T.ends || null;
    // the portal's own package (templates/deckfile.js, `pkg`, plan step S3): one master, the layouts "Main" and "Blank", the theme's colours
    // and typefaces, and the house's own cover and closing slide (or the default design theme's) as the presentation format's own shapes
    tell("Writing the presentation's own parts…");
    var icons = PORTAL.icons && PORTAL.icons.ready ? PORTAL.icons.ready() : Promise.resolve();      // an icon's shapes are the one picker's: read once before they are written
    return icons.then(function () { return PORTAL.deckfile.pkg({ title: meta.title || PORTAL.company.product, colours: cols(), theme: worn(), files: wornFiles(), ground: gnd && !gnd.own ? gnd : null, bytes: picBytes, ends: ends0, byOwn: !!(xe && xe.by && !meta.by) })
      .then(function (K) {
        // a file of the theme's own (a cover or a closing slide uploaded, plan step S7) grafted onto the package (templates/brand.js,
        // the app's: a downloaded file without it writes the theme's own drawing in its place)
        ["cover", "closing"].forEach(function (w) { var u = upOf(w); if (u && PORTAL.brand && PORTAL.brand.graft) { try { K = PORTAL.brand.graft(K, u); } catch (e) {} } });
        ["cover", "closing"].forEach(function (w) { if (xe ? xe[w] && xe[w].off : offEnd(w)) K.slides[w] = null; });      // one the presentation deleted, or the theme has none of (round step R5), is not in its file
        return deckOf(K, meta, tell, ids, gnd);
      }); }).then(done, fail);
  }
  // a file of the theme's own made editable and changed (step S8): its own slide patched with its objects as they stand (templates/deckfile.js,
  // `patch`): moved, retyped and removed shapes, the timeline without what is gone, what was added. A patch that cannot be made leaves the
  // slide as its file has it, and the message says so
  var notPatched = [];
  function patchEnd(which, sl0, fu, gnd, files) {
    var E = endOf(which);
    return PORTAL.deckfile.patch(sl0.xml, { objs: E.objs, screen: fu.d, size: { w: SW / PX, h: SH / PX }, which: which, look: endLook(E), colours: endCols(E), ground: gnd && !gnd.own ? gnd : null, files: E.files, bytes: picBytes })
      .then(function (r) {
        if (r.said.length) { notPatched.push(which); if (window.console) console.warn("Presentation file: the " + which + " slide as its file has it: " + r.said.join("; ")); return { xml: sl0.xml, rels: sl0.rels }; }      // a patch made only in part is not written: the file's own slide, said
        r.media.forEach(function (m) { files["ppt/media/" + m.name] = m.bytes; }); return { xml: r.xml, rels: sl0.rels + r.rels };
      },
        function (e) { notPatched.push(which); if (window.console) console.warn("Presentation file: the " + which + " slide as its file has it", e); return { xml: sl0.xml, rels: sl0.rels }; });
  }
  // the transition a cover or a closing slide the theme designs comes in with, as the presentation format's own (a file's own keeps its own)
  function endMove(x, which) { var E = endOf(which); return E && E.move ? fileMove(x, "@" + which) : x; }
  // the deck written from the portal's own package (PORTAL.deckfile.pkg): the theme's Main draws its decoration on each slide (its shapes,
  // words, pictures and logo boxes as the presentation format's own shapes) and every shape of a slide takes its id from one counter, shared with the
  // page's shapes (PORTAL.deckfile.ids)
  function deckOf(K, meta, tell, ids, gnd) {
    var files = {}, sl = K.slides, n = 0, was = {}, flat = [], parts = [], left = [], clicks = [], points = [], spots = [], views = [], forks = [], scrolld = [], moves = [], recs = [], frost = [], wins = [], filts = [], lookd = [], camd = [], ink = gnd && gnd.dark && !gnd.own ? "FFFFFF" : "", deco = null; notPatched = [];
    var tvFile = (Array.isArray(ids) ? ids : []).some(function (x9) { try { return trOf(x9).m === "travel"; } catch (e) { return false; } });      // a slide of this file comes in with Travel (plan step F1)
    // a slide per step (plan step S14b): where each page stands among the file's pages, the further slides of a slide's steps counted
    var pageAt = [], extra = 0, fkAt = null;
    ids.forEach(function (id, j) { pageAt[j] = j + extra; extra += Math.max(0, framesOf(id, meta.steps === "each") - 1); });
    // one endless canvas (plan step AL7b): with the map on, the places' slides are held until all are written, then each carries its
    // neighbours on the plane and a last slide shows the whole map (counted among the pages after every place: nothing before it moves)
    var MPF = mapPlan(ids), held = [];
    if (MPF) extra += 1;
    function add(xmlText, rels, id, nid) {                          // `nid`: whose notes these are where the slide is a cover or a closing (step PS1)
      if (MPF && !MPF.flush && id && MPF.m.places[id]) { held.push([xmlText, rels, id]); return; }
      if (id && S.decks && S.decks.hidden && S.decks.hidden(id)) xmlText = xmlText.replace(/<p:sld\b/, '<p:sld show="0"');      // a hidden slide stays in the file, marked hidden as a presentation program marks it (plan step U15d)
      n++; var lv = liveIn(xmlText, rels, id, n); if (lv) { xmlText = lv.xml; rels += lv.rels; }      // a code to the live version (plan row F11)
      files["ppt/slides/slide" + n + ".xml"] = xmlText;
      var nt = nid ? notesOf(nid, 0) : id ? notesOf(id, (frameK[id] = (frameK[id] || 0) + 1) - 1) : "";      // its notes page (plan step ST4): the slide's notes and its steps' notes
      if (nt) { var NP = PORTAL.deckfile.notesPage(nt, "slide" + n + ".xml"); files["ppt/notesSlides/notesSlide" + n + ".xml"] = NP.xml; files["ppt/notesSlides/_rels/notesSlide" + n + ".xml.rels"] = NP.rels; noted.push(n);
        rels += '<Relationship Id="rIdNotes" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/notesSlide" Target="../notesSlides/notesSlide' + n + '.xml"/>'; }
      files["ppt/slides/_rels/slide" + n + ".xml.rels"] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + rels + "</Relationships>";
    }
    // a code to the live version on every still (plan row F11; the owner's observation 163): a slide of the file carries, in its first free corner
    // (PORTAL.livecode.corner over the boxes of its things, step FX27: never over a logo or a word), a small code a phone's camera reads (PORTAL.liveCode: the one rule's code of this page's live address, the core engine's row
    // `livecode`), a picture that is also the format's own link to the same address; none where the app has no live address.
    // A slide with no free corner goes without (`liveNo`): the cover and the closing then carry it, in a free corner of theirs (`liveEnds`)
    var liveNo = false;
    function boxesIn(xmlText, rels, under) {
      var out = [], tree = new DOMParser().parseFromString(xmlText, "application/xml").getElementsByTagName("p:spTree")[0], N = function (n, a) { return +(n && n.getAttribute(a)) || 0; };
      Array.prototype.forEach.call(tree ? tree.children : [], function (x) {
        var f = x.getElementsByTagName(x.tagName === "p:graphicFrame" ? "p:xfrm" : "a:xfrm")[0]; if (!f || /^p:(nvGrpSpPr|grpSpPr)$/.test(x.tagName)) return;
        var o = f.getElementsByTagName("a:off")[0], e = f.getElementsByTagName("a:ext")[0], a = N(f, "rot") / 60000 * Math.PI / 180, w = N(e, "cx"), h = N(e, "cy"), W = Math.abs(w * Math.cos(a)) + Math.abs(h * Math.sin(a)), H = Math.abs(w * Math.sin(a)) + Math.abs(h * Math.cos(a));
        var b = [N(o, "x") + (w - W) / 2, N(o, "y") + (h - H) / 2, W, H]; if (under && x.getElementsByTagName("p:ph").length) return;      // a layout's own placeholder shows nothing
        if (x.tagName === "p:pic" && x.querySelector('[name="Content"]')) b = [b[0], b[1], W * 0.97, H];      // a page written whole as one picture is no ground
        out.push(b);
      });
      var up = (under ? /Target="\.\.\/(slideMasters\/[^"]+)"/ : /Target="\.\.\/(slideLayouts\/[^"]+)"/).exec(rels || ""), at = up ? "ppt/" + up[1] : "", up2 = at && K.parts[at];      // what its layout, then its master, draws under it
      if (at && typeof up2 === "string") out = out.concat(boxesIn(up2, under ? "" : K.parts[at.replace(/[^\/]+$/, "_rels/$&.rels")] || "", true)); return out;
    }
    function liveIn(xmlText, rels, id, k) {
      var L = id && PORTAL.liveCode ? PORTAL.liveCode(String(id).charAt(0) === "@" ? "" : id) : null, png = L ? PORTAL.livecode.png(L.code, { scale: 4 }) : null;
      if (!png || xmlText.indexOf("</p:spTree>") < 0) return null;
      var E = 914400, z = Math.round(0.7 * E), m = Math.round(0.12 * E), c = PORTAL.livecode.corner(boxesIn(xmlText, rels), Math.round(SW / PX * E), Math.round(SH / PX * E), z, m), name = "live" + k + ".png";
      if (!c) { liveNo = true; return null; }
      files["ppt/media/" + name] = png;
      var pic = '<p:pic><p:nvPicPr><p:cNvPr id="31990" name="The live version" descr="' + xml(L.url) + '"><a:hlinkClick r:id="rIdLiveL"/></p:cNvPr><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr>' +
        '<p:blipFill><a:blip r:embed="rIdLiveP"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr><a:xfrm><a:off x="' + c[0] + '" y="' + c[1] + '"/><a:ext cx="' + z + '" cy="' + z + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>';
      return { xml: xmlText.replace(/<\/p:spTree>(?![\s\S]*<\/p:spTree>)/, pic + "</p:spTree>"), rels: imgRel("rIdLiveP", name) + '<Relationship Id="rIdLiveL" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="' + xml(L.url) + '" TargetMode="External"/>' };
    }
    function liveEnds() {
      if (liveNo) [sl.cover ? 1 : 0, sl.closing ? n : 0].forEach(function (k) {
        var p = "ppt/slides/slide" + k + ".xml", r = "ppt/slides/_rels/slide" + k + ".xml.rels", lv = k && files[p] ? liveIn(files[p], files[r], ids[0], k) : null;
        if (lv) { files[p] = lv.xml; files[r] = files[r].replace("</Relationships>", function () { return lv.rels + "</Relationships>"; }); }
      });
    }
    // a slide's notes for the presenter in the file (plan step ST4): the notes typed for it, then its steps' notes by step; with a slide
    // per step (as many slides as steps) each slide carries its own step's note
    var frameK = {}, noted = [];
    function notesOf(id, k) {
      if (!PORTAL.deckfile.notesText || !S.notes || !S.notes.files()) return "";      // the Download window's switch (step SF2)
      var own = ""; try { own = S.notes.get(noteKey(id)) || ""; } catch (e) {}
      var m = /^slide-(.+)$/.exec(id), SL = PORTAL.shell.slides, c = null; try { c = m && SL && SL.canvas ? SL.canvas(m[1]) : null; } catch (e) {}
      if (c && Array.isArray(c.objs)) c = Object.assign({}, c, { objs: heldOf(c.objs) });      // the steps that hold today (plan step FX4)
      var sp = c && Array.isArray(c.objs) ? c.objs.filter(function (q) { return q && q.k === "steps"; })[0] : null, st = sp && Array.isArray(sp.steps) ? sp.steps : [];
      var each = st.length > 1 && framesOf(id, meta.steps === "each") === st.length;
      if (k && !each) return "";
      return PORTAL.deckfile.notesText(k ? "" : own, st, each ? k : undefined);
    }
    // the cover: the house's or the one the theme designs (written by `pkg`), or a file of the theme's own grafted in its place; a file of
    // the theme's own made editable and changed (step S8): its own slide patched (templates/deckfile.js, `patch`)
    var byline = (meta.by ? "Presented by: " + meta.by + (meta.date ? "   |   " : "") : "") + (meta.date || ""), cvU = sl.cover ? changedOf("cover") : null;
    var lead = cvU ? patchEnd("cover", sl.cover, cvU, gnd, files).then(function (r) { add(coverNum(r.xml, ids.length + extra).replace("@@TITLE@@", xml(meta.title || PORTAL.company.product)).replace("@@BYLINE@@", xml(byline)), r.rels, "", "@cover"); }) : Promise.resolve();
    if (!cvU && sl.cover) add(endMove(coverNum(sl.cover.xml, ids.length + extra).replace("@@TITLE@@", xml(meta.title || PORTAL.company.product)).replace("@@BYLINE@@", xml(byline)), "cover"), sl.cover.rels, "", "@cover");
    // what a closing slide of a theme's own file draws by itself, dressed for a dark ground where the file gives it no picture of its own
    var dmE = null, darkG = !!(gnd && gnd.dark && !gnd.own), gpC = null;
    var chain = lead.then(function () { return darkG && sl.closing && sl.closing.plain ? dress(sl.closing.dark, gnd) : null; }).then(function (d) { dmE = d; return planPic(files); }).then(function (g) { gpC = g; });
    // the theme's Main around every page, written once (its pictures in the file once)
    chain = chain.then(function () {
      return PORTAL.deckfile.objects((F.plan || {}).objs || [], { theme: worn(), files: wornFiles(), colours: cols(), ground: gnd || selfGround(F.ground || "#FFFFFF"), which: "main", bytes: picBytes, name: "deco" }).then(function (d) { deco = d; d.media.forEach(function (m) { files["ppt/media/" + m.name] = m.bytes; }); });
    });
    function planned(x, C) { return withPic(planNum(x, n + held.length - 1, ids.length + extra, ink, RFAM, C.next()), gpC); }
    function imgRel(rid, name) { return '<Relationship Id="' + rid + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/' + name + '"/>'; }
    // ---- a slide of one's own drawn from its canvas (views/lib/slide.js; plan step S10b, section 7): written per object, the presentation format's own
    // shapes in inches, with no measuring of a page. Its theme's main page stands on the slide itself (its ground and picture, shapes, words
    // and logo boxes: one master serves every theme, so a slide of another theme wears its own, and a slide that hides its theme's number
    // or logo has none), its title is the layout's title placeholder (a real title for a presentation program's outline), its page number a presentation program's
    // own field, then its own things in their order; a table is the presentation format's own table (plan step S13a: its rows at the heights the
    // slide draws them, read here), a live chart is drawn as the page draws it, alone at its box (PORTAL.deckfile.draw), else that thing alone
    // as a picture, named. A ground chosen in the show stands instead of the slide's own, as on screen. A slide that cannot be written so
    // goes in whole as a picture, named, as a page does.
    function settled(host, o, tries) {                                // drawn and still: its live charts drawn by their pages, fitted into their places and grown in (slide.js redraws when a chart's page is ready)
      var X0 = host._cvExport(o); if (!X0) return Promise.reject(new Error("nothing to draw"));
      return wait(650).then(function () { var X = host._cvExport(o); return X && (X.layer === X0.layer || tries <= 0) ? X : settled(host, o, tries - 1); });
    }
    function ownSlide(id, i, view, host) {
      var o = { k: i, cnt: ids.length };
      return settled(host, o, 3).then(function (X) {
        X = Object.assign({}, X, { list: heldOf(X.list) });      // the steps that hold on the day of the download (plan step FX4)
        var Cv = PORTAL.canvas, g = X.ground || {}, hex = Cv.ink(g.c, X.palette) || "#FFFFFF", chosen = gnd && !gnd.own ? gnd : null, base = "Own" + (i + 1), pics = 0;
        var b0 = numBase(NIDS), Cn = PORTAL.deckfile.ids(2);
        // a slide wearing a theme of another shape than the deck's (4 : 3 in 16 : 9) stands in the middle of the deck's shape, as presenting
        // stands it (decision 279): every thing's place and size, its words' sizes and its lines in proportion
        var sz0 = Cv.size(X.look), mk = Math.min(F.w / sz0.w, F.h / sz0.h), mid = Math.abs(sz0.w - F.w) > 0.01 || Math.abs(sz0.h - F.h) > 0.01, mdx = (F.w - sz0.w * mk) / 2, mdy = (F.h - sz0.h * mk) / 2;
        if (mid) {
          var r2m = function (v) { return Math.round(v * 100) / 100; }, lk = JSON.parse(JSON.stringify(X.look)); Object.keys(lk.sizes || {}).forEach(function (k) { lk.sizes[k] = r2m(lk.sizes[k] * mk); });
          X = Object.assign({}, X, { look: lk, list: X.list.map(function (q0) {
            var q = JSON.parse(JSON.stringify(q0)); q.x = r2m(mdx + q.x * mk); q.y = r2m(mdy + q.y * mk); q.w = r2m(q.w * mk); q.h = r2m(q.h * mk);
            if (q.none) q.none = { x: mdx + q.none.x * mk, y: mdy + q.none.y * mk, w: q.none.w * mk, h: q.none.h * mk };
            if (q.f) { ["pt", "lw", "pad", "ls", "sb", "sa"].forEach(function (k) { if (typeof q.f[k] === "number") q.f[k] = r2m(q.f[k] * mk); }); }
            if (q.k === "table") ["cw", "rh", "cpad"].forEach(function (k) { if (Array.isArray(q[k])) q[k] = q[k].map(function (v) { return r2m(v * mk); }); });
            (q.paras || []).forEach(function (p) { (p.runs || []).forEach(function (r) { if (typeof r.sz === "number") r.sz = r2m(r.sz * mk); }); });
            return q;
          }) });
        }
        function drawn(q, ctr) {
          var node = X.layer.querySelector('[data-cv="' + q.id + '"]'); if (!node) return null;
          var tag = base + String(q.id).replace(/[^A-Za-z0-9]/g, ""), dk = mpK;
          var still = Cv.win && Cv.win.still(q);      // a chart or a block in a window (plan step SH8): a still picture cut to the window's form
          var piv = !still && q.k === "chart" && !!node.querySelector(".wg-pvb");      // a pivot table: a picture of it as it stands, what does not fit counted in a line (step PT1b; the reviewer's F68)
          return Promise.resolve().then(function () { if (still || piv) throw new Error("a still picture"); return PORTAL.deckfile.draw(node, { x: q.x, y: q.y, k: (mid ? mk : 1) * dk / X.px, ids: ctr, self: true }); }).then(function (d) {
            if (!d.shapes) throw new Error("nothing drawn");
            var xs = d.xml, rels = "", media = [];
            d.media.forEach(function (m, j) { var rid = "rId" + tag + "n" + (j + 1), nm2 = tag.toLowerCase() + "-" + (j + 1) + ".png"; xs = xs.split('r:embed="' + m.rid + '"').join('r:embed="' + rid + '"'); rels += imgRel(rid, nm2); media.push({ name: nm2, bytes: m.bytes }); });
            return { xml: xs, rels: rels, media: media };
          }).then(null, function (e) {
            if (window.console && !still && !piv) console.warn("Presentation file: " + id + ", its " + q.k + " as a picture", e);
            return picture(view, host, q.w / dk / (mid ? mk : 1) * X.px, q.h / dk / (mid ? mk : 1) * X.px, 2, node).then(function (png) {
              if (!still && !piv) pics++; var rid = "rId" + tag + "p", nm3 = tag.toLowerCase() + ".png", pid = ctr.next();
              return { xml: '<p:pic><p:nvPicPr><p:cNvPr id="' + pid + '" name="' + (q.k === "chart" ? "Chart " : q.k === "steps" ? "Steps " : "Page ") + pid + '"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="' + rid + '"/><a:stretch><a:fillRect/></a:stretch></p:blipFill>' +
                '<p:spPr><a:xfrm><a:off x="' + emu(q.x) + '" y="' + emu(q.y) + '"/><a:ext cx="' + emu(q.w) + '" cy="' + emu(q.h) + '"/></a:xfrm>' + (still ? PORTAL.deckfile.winGeom(q, q) : '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>') + '</p:spPr></p:pic>', rels: imgRel(rid, nm3), media: [{ name: nm3, bytes: png }] };
            });
          });
        }
        // a table's rows as the slide draws them (their heights in inches, each row once): the presentation format's own table takes them
        function rowsOf(q) {
          var node = X.layer.querySelector('[data-cv="' + q.id + '"]'), tb = node && node.querySelector("table"); if (!tb) return null;
          var w = tb.getBoundingClientRect().width; if (!(w > 0)) return null;
          return Array.prototype.map.call(tb.rows, function (tr) { return tr.getBoundingClientRect().height * q.w / w; });
        }
        // a table that shrinks its words to fit (plan step S13c): by cell, how much smaller the slide drew them (`data-k`)
        function fitsOf(q) {
          var node = X.layer.querySelector('[data-cv="' + q.id + '"]'), out = {};
          if (node) Array.prototype.forEach.call(node.querySelectorAll("[data-rc][data-k]"), function (td) { out[td.getAttribute("data-rc")] = +td.getAttribute("data-k") || 1; });
          return out;
        }
        var mpK = 1, mpN = MPF && MPF.m.places[id] ? MPF.m.places[id].n : 0, nm0 = {}; X.list.forEach(function (q) { nm0[q.id] = q.nm; });
        // a place of the map (plan step AL7b): every thing one name, "!!m<place>-<its id>", on its slides, its neighbours' and the whole map
        function mpName(list) { return !mpN ? list : list.map(function (q) { if (!q || q.k === "num") return q; var d = Object.assign({}, q), o = nm0[q.id]; d.nm = "!!m" + mpN + "-" + q.id + (o && !/^!!/.test(o) ? " " + o : ""); return d; }); }
        var gp0 = !chosen && g.pic ? g.pic : null, gsrc = gp0 ? (typeof gp0.src === "string" ? gp0.src : typeof gp0.p === "number" ? (X.files.spics || [])[gp0.p] : X.files.gpic) : "", sz = Cv.size(X.look);      // its own picture (kept inside the slide, step S12c), else its theme's
        // a slide per step (plan step S14b; decisions 570 and 583), as asked when downloading (`meta.steps` "each"): each step of the
        // slide's strip a slide of its own, in the strip's order: its things written as themselves, the others at 40 per cent of their
        // strength or left out, as the strip says (the rule's answer, PORTAL.canvas.step), the strip with that chip lit and a live chart
        // as the step shows it (laid on the drawing it is written from: stepShow); the first comes in with the slide's own transition, the
        // others with a quick fade. Else one slide, every step shown. The slides are added once all of them are written
        var sp = X.list.filter(function (q) { return q.k === "steps" && q.of !== "theme"; })[0], each9 = meta.steps === "each" && !Cv.stepsHid(sp), walk = each9 && sp && sp.steps && sp.steps.length ? sp.steps.map(function (s) { return s.id; }) : [null];
        var mine = X.list.filter(function (q) { return q.of !== "theme" && q.k !== "steps"; }).map(function (q) { return { id: q.id, shows: q.shows, g: q.g, ap: q.ap, ex: q.ap && q.se && q.se.out }; }), made = [], base0 = base;
        if (sp && sp.sc && scrolld.indexOf(titleOf(id)) < 0) scrolld.push(titleOf(id));      // told by scrolling (plan row ST6: "a presentation file no"): its steps follow clicks here
        // a slide per look (plan step L3): the slide's looks in their order, or, with a slide per step, each step in the look it shows
        // (the looks' own rule, PORTAL.looks.frames); every slide after the first comes in with the format's morph, its things named alike
        var LKX = PORTAL.looks, lks = LKX && X.looks && LKX.ids(X.looks).length > 1 ? X.looks : null, CAMX = PORTAL.camera, cams = CAMX && sp && sp.steps && CAMX.has(sp.steps) ? CAMX.stops(sp.steps) : null, fr = lks ? LKX.frames(lks, sp ? sp.steps : [], (each9 || !!cams) && !!sp && sp.steps.length > 0) : null;
        // the camera (plan steps FX1, F1; "in a file a slide per stop with morph"): a slide whose steps keep a view is written a slide a
        // step, each as its view sees it (PORTAL.camera.frame, the canvas's own scaling of a thing), its things named alike so the format's
        // morph moves and enlarges each from one stop to the next
        if (cams) { if (!fr) walk = sp.steps.map(function (s) { return s.id; }); if (camd.indexOf(titleOf(id)) < 0) camd.push(titleOf(id)); }
        function camSee(list, at) {
          if (!cams) return list; var v = CAMX.view(at ? cams[at] : null, X.list.filter(function (q) { return q.k !== "steps" && q.of !== "theme" && q.shows && q.shows.indexOf(at) >= 0; }), sz);
          var mine2 = list.filter(function (q) { return q.of !== "theme" && q.k !== "steps" && !/^ospot/.test(q.id); }), seen = CAMX.frame(mine2, v, sz, Cv.scaleObj), k2 = 0;
          return list.map(function (q) { if (mine2.indexOf(q) < 0) return q; var d = seen[k2++]; if (d === q) d = JSON.parse(JSON.stringify(q)); if (!/^!!/.test(d.nm || "")) d.nm = "!!" + (q.nm ? q.nm + " " : "") + q.id; return d; });
        }
        if (fr) { walk = fr.map(function (f) { return f.step || null; }); if (lookd.indexOf(titleOf(id)) < 0) lookd.push(titleOf(id)); }
        function inLook(j) { return !fr ? X.list : LKX.worn(X.list, lks, fr[j].look).map(function (q) { if (!LKX.can(q).length) return q; var d = JSON.parse(JSON.stringify(q)); d.nm = "!!" + (q.nm ? q.nm + " " : "") + q.id; return d; }); }
        // a step's own view (step SW2, F707): the slide is drawn again under it, by the slide's own rule, and its charts are read from that drawing
        var viewed = !!sp && (sp.steps || []).some(function (s) { return s.vw; });
        function oneStep(j) { return !viewed || !walk[j] ? stepOne(j) : settled(host, Object.assign({ at: walk[j] }, o), 3).then(function (V) { X.layer = V.layer; return stepOne(j); }); }
        function stepOne(j) {
          var XL = inLook(j), at = walk[j], order = sp ? sp.steps.map(function (s) { return s.id; }) : walk, rs = at ? Cv.step({ order: order, things: mine, at: at, out: sp.out, au: sp.steps.filter(function (s) { return s.au; }).map(function (s) { return s.id; }) }) : null, list = XL;
          if (sp) Cv.stepShow(X.layer, at, { now: true, file: true });
          if (rs) list = XL.filter(function (q) { return q.of === "theme" || rs.ways[q.id] !== "hide"; }).map(function (q) {
            if (q.pts && q.shows) { var pg9 = Cv.appears.groups(q.paras); q = JSON.parse(JSON.stringify(q)); q.paras = q.paras.filter(function (p, pi) { return pg9.some(function (g, gi) { return g.indexOf(pi) >= 0 && order.indexOf(q.shows[Math.min(gi, q.shows.length - 1)]) <= order.indexOf(at); }); }); }      // the points that have come (step PS1)
            if (q.of === "theme" || (rs.ways[q.id] !== "dim" && rs.ways[q.id] !== "faint") || q.k === "chart" || q.k === "steps") return q;      // a live chart is drawn as the step shows it
            var d = JSON.parse(JSON.stringify(q)); d.f = Object.assign({}, d.f || {}, { op: Math.round((q.f && q.f.op != null ? q.f.op : 100) * (rs.ways[q.id] === "faint" ? Cv.TRAIL : Cv.STEP_DIM)) }); return d;      // a trail's faintness (plan step ST4)
          });
          // a spotlight step (plan step ST7): the dark laid over the slide, the step's stop cut out of it (PORTAL.spotlight.hole), a free form on top
          if (at && sp.out === "spot" && PORTAL.spotlight) {
            var sst = sp.steps.filter(function (x) { return x.id === at; })[0] || {}, ssl = sst.sl || PORTAL.spotlight.seed(X.list.filter(function (q) { return q.k !== "steps" && q.shows && q.shows.indexOf(at) >= 0; }), sz), hl = PORTAL.spotlight.hole(ssl, sz, 48);
            var dk = hl ? Cv.obj({ id: "ospot" + ("00" + j).slice(-3), k: "shape", p: "free", x: 0, y: 0, w: sz.w, h: sz.h, fp: hl, f: { fill: "#000000", op: Math.round(PORTAL.spotlight.DARK * 100), ln: "none" } }, "slide") : null;
            if (dk) list = list.concat([dk]);
          }
          // a story that forks (plan step FX3; the mock's "File keeps: Fully, as the format's own links between slides"): with a slide per
          // step, the slide of a step that offers choices carries a button a choice, the format's own link to the slide of its step
          var sfk = at && sp ? (sp.steps.filter(function (x) { return x.id === at; })[0] || {}).fk : null;
          if (sfk && walk.length > 1) sfk.forEach(function (c, k) { var bw = Math.min(2.6, (sz.w - 1) / sfk.length - 0.2), b9 = Cv.obj({ id: "ofk" + ("0" + j).slice(-2) + k + "zz", k: "shape", p: "roundRect", x: 0.5 + k * (bw + 0.2), y: Math.max(0.2, sp.y - 0.6), w: bw, h: 0.45, paras: [{ t: c.t || ((sp.steps.filter(function (x) { return x.id === c.to; })[0] || {}).name) || "Choice " + (k + 1) }], f: { fill: "brand", pt: 12 }, on: { go: "slide", to: "zfk-" + c.to } }, "slide"); if (b9) list = list.concat([b9]); });
          else if (sfk && forks.indexOf(titleOf(id)) < 0) forks.push(titleOf(id));
          fkAt = { i: i, walk: walk };      // where a choice's step stands in this file (`slideFile`, "zfk-<step>")
          list = camSee(list, at);
          if (tvFile && PORTAL.travel && !fr && !cams) list = PORTAL.travel.named(list);      // things that travel (plan step F1): where a slide of this file comes in with Travel, a thing carries one name on every slide
          list = mpName(list);
          base = base0 + (at ? "s" + (j + 1) : fr ? "k" + (j + 1) : ""); Cn = PORTAL.deckfile.ids(2);
          return Promise.all([
            PORTAL.deckfile.objects(list, { ids: Cn, look: X.look, palette: X.palette, files: X.files, ground: chosen || selfGround(hex), bytes: picBytes, name: base, ph: { title: 'type="title"' }, num: { page: b0 + pageAt[i] + j, pages: b0 + ids.length + extra - 1, count: true }, drawn: drawn, rows: rowsOf, fits: fitsOf, link: slideFile, enter: !at && !fr }),
            gp0 && gp0.g ? planPic(files, { g: gp0.g, P: X.palette }) : gsrc ? planPic(files, { src: gsrc, fit: gp0.fit, a: gp0.a }, [sz.w, sz.h], base) : null
          ]).then(function (got) {
            var r = got[0], gp = got[1];
            r.media.forEach(function (m) { files["ppt/media/" + m.name] = m.bytes; });
            var x = sl.content.xml.replace(/<p:bg>[\s\S]*?<\/p:bg>/, "").replace("@@SHAPES@@", function () { return r.xml; });
            if (chosen) x = fileGround(x, null, gnd);
            else if (hex.toUpperCase() !== "#FFFFFF") x = x.replace(/<p:cSld(?: [^>]*)?>/, function (m) { return m + '<p:bg><p:bgPr><a:solidFill><a:srgbClr val="' + hex.slice(1).toUpperCase() + '"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>'; });
            if (r.timing) x = x.replace("</p:sld>", function () { return r.timing + "</p:sld>"; });      // what a click on a thing does (step S14c): the presentation format's own triggers, after the slide's transition
            var STT = PORTAL.stepTime, xm = j ? (fr || cams ? lookMorph(withPic(x, gp), fr ? lks.s : CAMX.GLIDE / 1000) : stepFade(withPic(x, gp))) : fileMove(withPic(x, gp), id);
            if (sp && sp.rp && STT) { var sst0 = at ? sp.steps.filter(function (s) { return s.id === at; })[0] : null; xm = advOn(xm, at ? ((sst0 && sst0.s) || sp.s || Cv.STEP_S[2]) * 1000 : STT.adv(sp)); }      // a recorded pace (plan step ST8): the format's rehearsed timings
            var own9 = PORTAL.shell.slides.get(String(id).replace(/^slide-/, "")), nm9 = own9 ? String(own9.name || own9.title || "").trim() : "";
            if (nm9 && !/<p:ph type="title"/.test(xm)) xm = xm.replace(/<p:cSld>/, function () { return '<p:cSld name="' + xml(nm9) + '">'; });      // a slide with no title of the theme's (one opened as its file had it, step OP1) says its name here, so it comes back by it
            made.push([xm, sl.content.rels + r.rels + (gp ? gp.rel : "")]);
            if (r.left.length && left.indexOf(titleOf(id)) < 0) left.push(titleOf(id));      // a thing that could not be written at all (a picture that is none)
            var trig = function (t) { return / triggers?\.$/.test(t); }, mv = (r.moved || []).concat(X.said || []);      // a recipe on a click written as the file's own trigger (step L2), said apart
            if (mv.some(trig) && recs.indexOf(titleOf(id)) < 0) recs.push(titleOf(id));
            if (mv.some(function (t) { return !trig(t); }) && moves.indexOf(titleOf(id)) < 0) moves.push(titleOf(id));      // what follows a driver stands finished (step L1), said once a slide
            if (X.filt && !j && !filts.some(function (t) { return t[0] === titleOf(id); })) filts.push([titleOf(id), X.filt]);      // its page filters (plan step OL-3c): the charts stand as filtered when the file was written, said with what was filtered
            if (r.frost && frost.indexOf(titleOf(id)) < 0) frost.push(titleOf(id));
            if (r.wins && wins.indexOf(titleOf(id)) < 0) wins.push(titleOf(id));      // a chart, a live object or a block in a window is a still picture there (plan step SH8), said once a slide      // a glass shape's frost has no twin (plan step SH6), said once a slide
            if (r.clicks && !j && clicks.indexOf(titleOf(id)) < 0) clicks.push(titleOf(id));      // a click with no twin in a presentation program (a highlight, a step, a page), said once a slide
            if (!j && walk.length < 2 && X.list.some(function (q) { return q.pk; }) && points.indexOf(titleOf(id)) < 0) points.push(titleOf(id));      // written whole, a part pointed at cannot be lit (plan step ST2)
            if (!j && walk.length < 2 && sp && sp.out === "spot" && spots.indexOf(titleOf(id)) < 0) spots.push(titleOf(id));      // written whole, the spotlight's stops are not kept (plan step ST7)
            if (!j && !walk[0] && viewed && views.indexOf(titleOf(id)) < 0) views.push(titleOf(id));      // written whole, its charts stand under no step's view (step SW2)
            return j + 1 < walk.length ? oneStep(j + 1) : null;
          });
        }
        // its place on the whole map (plan step AL7b): its things, every step shown, scaled into its box as the camera's `frame` does
        function mapPiece() {
          var P0 = MPF.m.places[id], Fm = { k: MPF.k, x: MPF.ox + P0.x * MPF.k, y: MPF.oy + P0.y * MPF.k };
          var list = mpName(X.list.filter(function (q) { return q.k !== "steps" && q.k !== "num" && !/^ospot|^ofk/.test(q.id); })).map(function (q) { return Cv.scaleObj(JSON.parse(JSON.stringify(q)), Fm); });
          var lkm = JSON.parse(JSON.stringify(X.look || {})); Object.keys(lkm.sizes || {}).forEach(function (k9) { lkm.sizes[k9] = Math.max(1, Math.round(lkm.sizes[k9] * MPF.k * 100) / 100); });      // its words' sizes in proportion, as a slide of another shape is
          mpK = MPF.k; base = "Map" + mpN;
          return PORTAL.deckfile.objects(list, { ids: MPF.ids, look: lkm, palette: X.palette, files: X.files, ground: chosen || selfGround(hex), bytes: picBytes, name: base, drawn: drawn, rows: rowsOf, fits: fitsOf }).then(function (r) {
            mpK = 1; r.media.forEach(function (m) { files["ppt/media/" + m.name] = m.bytes; }); MPF.pieces[id] = { xml: r.xml, rels: r.rels, hex: chosen ? chosen.a : hex };
          }, function (e) { mpK = 1; if (window.console) console.warn("Presentation file: " + id + " on the whole map", e); });
        }
        return oneStep(0).then(function () { return viewed && walk[0] ? settled(host, o, 3).then(function (V) { X.layer = V.layer; }) : null; }).then(function () {
          if (sp) Cv.stepShow(X.layer, null, { now: true });
          return mpN ? mapPiece() : null;
        }).then(function () {
          made.forEach(function (m) { add(m[0], m[1], id); });
          if (pics) parts.push(titleOf(id));
        }, function (e) { if (sp) Cv.stepShow(X.layer, null, { now: true }); throw e; });
      }).then(null, function (e) {                                     // the whole slide as a picture, named, as a page that cannot be shapes
        if (window.console) console.warn("Presentation file: " + id + " as a picture", e);
        var X = host._cvExport(o); if (!X) throw e;
        return picture(view, host, X.w * X.px, X.h * X.px, 2).then(function (png) {
          var name = "own" + (i + 1) + ".png", C = PORTAL.deckfile.ids(2); files["ppt/media/" + name] = png; flat.push(titleOf(id));
          if (MPF && MPF.m.places[id]) MPF.pages[id] = { media: name, box: { x: 0, y: 0, w: X.w, h: X.h } };      // its place on the whole map: the same picture
          add(fileMove(sl.content.xml.replace(/<p:bg>[\s\S]*?<\/p:bg>/, "").replace("@@SHAPES@@", '<p:pic><p:nvPicPr><p:cNvPr id="' + C.next() + '" name="Content" descr="' + xml(titleOf(id)) + '"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="rIdOwnPage"/><a:stretch><a:fillRect/></a:stretch></p:blipFill>' +
            '<p:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + emu(X.w) + '" cy="' + emu(X.h) + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>'), id), sl.content.rels + imgRel("rIdOwnPage", name));
        });
      });
    }
    function plannedRels() { return (gpC ? gpC.rel : "") + (deco ? deco.rels : ""); }
    // the slide an address is in this file (step S14c: a click that goes to a slide is its hyperlink there): the cover first where the
    // file has one, then each page where it stands (a slide per step counts its steps); "" where the file does not hold it
    // a fork's choice (plan step FX3) names its step as "zfk-<step>": the slide of that step of the page being written (`fkAt`)
    function slideFile(to) { var fm = /^zfk-(.+)$/.exec(to || ""); if (fm) { var k9 = fkAt ? fkAt.walk.indexOf(fm[1]) : -1; return k9 < 0 ? "" : "slide" + ((sl.cover ? 1 : 0) + pageAt[fkAt.i] + k9 + 1) + ".xml"; } var j = ids.indexOf(to); return j < 0 ? "" : "slide" + ((sl.cover ? 1 : 0) + pageAt[j] + 1) + ".xml"; }
    // ---- one endless canvas in the file (plan step AL7b; the owner's observation 176: "in a file the places as slides with morph"). The
    // places are the show's (PORTAL.camera.map: the slides that are no cover or closing, NF4's sections as districts), the slide's size in
    // inches. `mapPlan` decides once whether the file is a map (the value kept, mpFileOn; two places at least) and where the whole map
    // stands on its slide; `mapOut` writes the held places in order, each with its neighbours (PORTAL.deckfile.mapNames, beside) and
    // coming in with the format's morph, then the whole map
    function mapPlan(list) {
      var CAM = PORTAL.camera, D = PORTAL.deckfile; if (!CAM || !CAM.map || !D || !D.beside || typeof mpFileOn !== "function" || !mpFileOn(list)) return null;
      var pl = list.filter(function (x) { return x.charAt(0) !== "@"; }); if (pl.length < 2) return null;
      var m = CAM.map(pl, function (x) { try { return S.decks && S.decks.sec ? S.decks.sec(x) || "" : ""; } catch (e) { return ""; } }, { w: F.w, h: F.h });
      var A = { x: 0.4, y: 1, w: F.w - 0.8, h: F.h - 1.3 }, W = m.whole, k = Math.min(A.w / W.w, A.h / W.h);
      return { m: m, k: k, ox: A.x + (A.w - W.w * k) / 2, oy: A.y + (A.h - W.h * k) / 2, ids: PORTAL.deckfile.ids(2), pieces: {}, pages: {}, flush: false };
    }
    function mapUntr(x) { return x.replace(/<mc:AlternateContent\b[^>]*>(?:(?!<\/mc:AlternateContent>)[\s\S])*?<p:transition\b[\s\S]*?<\/mc:AlternateContent>/g, "").replace(/<p:transition\b[^>]*\/>|<p:transition\b[^>]*>[\s\S]*?<\/p:transition>/g, ""); }
    function mapOut() {
      var D = MPF.m, DF = PORTAL.deckfile, by = {}, order;
      held.forEach(function (h) { h[0] = DF.mapNames(h[0], "m" + D.places[h[2]].n); (by[h[2]] = by[h[2]] || []).push(h); });
      order = D.order.filter(function (x) { return !!by[x]; });
      MPF.flush = true;
      held.forEach(function (h) {
        var id = h[2], j = order.indexOf(id), P0 = D.places[id], others = [];
        [[order[j - 1], 1], [order[j + 1], 0]].forEach(function (nb) {
          if (!nb[0]) return; var L = by[nb[0]], src = nb[1] ? L[L.length - 1] : L[0], P1 = D.places[nb[0]], dx = P1.x - P0.x, dy = P1.y - P0.y;
          if (dx < -30 || dy < -30 || dx + P1.w > 60 || dy + P1.h > 60) return;      // where a thing may lie in a presentation file: further, it fades
          others.push({ xml: src[0], rels: src[1], dx: dx, dy: dy, tag: "m" + P1.n });
        });
        var B = DF.beside(h[0], h[1], others);
        add(by[id][0] === h ? lookMorph(mapUntr(B.xml), PORTAL.camera.GLIDE / 1000) : B.xml, B.rels, id);
      });
      // the whole map: its title, each place on a box of its slide's ground with its district's name over it, a slide of one's own as its
      // things, a page as one picture of its content and its title
      var C = MPF.ids, k = MPF.k, at = function (b, P) { return { x: Math.round((MPF.ox + (P.x + b.x) * k) * 100) / 100, y: Math.round((MPF.oy + (P.y + b.y) * k) * 100) / 100, w: Math.round(b.w * k * 100) / 100, h: Math.round(b.h * k * 100) / 100 }; };
      var back = [{ id: "title", k: "title", x: 0.4, y: 0.3, w: F.w - 0.8, h: 0.5, t: "The whole map" }], pics = "", rels = "";
      D.secs.forEach(function (d, j) { var b = at({ x: 0, y: 0, w: d.w, h: F.h * PORTAL.camera.MAP.HEAD }, d); back.push(PORTAL.canvas.obj({ id: "omapsec" + j, k: "text", x: b.x, y: b.y, w: b.w, h: b.h, paras: [{ t: d.name }], f: { pt: Math.max(6, Math.round(b.h * 72 * 0.45)), b: 1 } }, "slide")); });
      D.order.forEach(function (id) {
        var P = D.places[id], b = at({ x: 0, y: 0, w: P.w, h: P.h }, P), pg = MPF.pages[id], pc = MPF.pieces[id];
        back.push(PORTAL.canvas.obj({ id: "omapgd" + P.n, k: "shape", p: "rect", x: b.x, y: b.y, w: b.w, h: b.h, nm: "!!m" + P.n + "-ground", f: { fill: (pc && pc.hex) || (gnd && gnd.a) || F.ground || "#FFFFFF", ln: "#C8CDD3", lw: 0.5 } }, "slide"));
        if (pg && pg.title && pg.tbox) { var tb = at(pg.tbox, P); back.push(PORTAL.canvas.obj({ id: "omapti" + P.n, k: "text", x: tb.x, y: tb.y, w: tb.w, h: tb.h, nm: "!!m" + P.n + "-title", paras: [{ t: pg.title }], f: { pt: Math.max(4, Math.round(tb.h * 72 * 0.6)) } }, "slide")); }
        if (pg) { var pb = at(pg.box, P), rid = "rIdMapP" + P.n;
          pics += '<p:pic><p:nvPicPr><p:cNvPr id="' + C.next() + '" name="!!m' + P.n + '-page" descr="' + xml(titleOf(id)) + '"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="' + rid + '"/><a:stretch><a:fillRect/></a:stretch></p:blipFill>' +
            '<p:spPr><a:xfrm><a:off x="' + emu(pb.x) + '" y="' + emu(pb.y) + '"/><a:ext cx="' + emu(pb.w) + '" cy="' + emu(pb.h) + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>';
          rels += imgRel(rid, pg.media); }
        else if (pc) { pics += pc.xml; rels += pc.rels; }
      });
      return DF.objects(back, { ids: C, theme: worn(), files: wornFiles(), colours: cols(), ground: gnd || selfGround(F.ground || "#FFFFFF"), bytes: picBytes, name: "Whole", ph: { title: 'type="title"' } }).then(function (r) {
        r.media.forEach(function (m) { files["ppt/media/" + m.name] = m.bytes; });
        var x = fileGround(sl.content.xml.replace("@@SHAPES@@", function () { return r.xml + pics; }), null, gnd);
        add(lookMorph(x, PORTAL.camera.GLIDE / 1000), sl.content.rels + r.rels + rels, null);
      });
    }
    ids.forEach(function (id, i) {
      chain = chain.then(function () {
        tell("Drawing page " + (i + 1) + " of " + ids.length + ": " + titleOf(id) + "…");
        var pg = XP ? pgAt(id) : null, view = R[base(id)].view, isNew = !S.hosts[view], host = S.mount(view);
        if (!(view in was)) was[view] = { hidden: host.hidden, css: host.style.cssText, present: host.hasAttribute("data-present"), titled: host.hasAttribute("data-pz-titled"), theme: host.getAttribute("data-theme") };
        host.setAttribute("data-theme", gnd && gnd.dark ? "dark" : "light");      // a slide is white: the page is written in its light colours, whatever theme is showing; on a dark ground of the show, in its dark ones
        host.hidden = false; host.setAttribute("data-present", ""); host.setAttribute("data-export", ""); host.style.cssText = "position:fixed;left:-30000px;top:0;visibility:hidden;width:1600px";
        dashOff(host);                                                   // a dashboard that is showing as a slide: laid out for the file by the page's rule (it is framed again once the file is written)
        if (host.hasAttribute("data-canvas") && host._cvExport) { host._cvExport({ k: i, cnt: ids.length }); return wait(isNew ? 1300 : 250).then(function () { return ownSlide(id, i, view, host); }); }      // a slide of one's own: per object (step S10b)
        // a page of a dashboard: its tiles as they stand at the one width a presented dashboard is laid at, whole
        if (pg) {
          host.style.width = PORTAL.dashfit.W + "px"; host.setAttribute("data-sheet", ""); host.setAttribute("data-pz-titled", ""); host.setAttribute("data-pz-dash", ""); pgShow(host, pg.tab);
          return calmed(host).then(function () {
            var p = heads(titleOf(id), "", F.title.w, 1), a = { w: PORTAL.dashfit.W }, B, grid = pgGrid(host); p.box = p.tall || p.box; B = { w: p.box.w * PX, h: p.box.h * PX }; plTiles(host);
            if (grid) PORTAL.dashfit.cut(grid, pg.ids, pg.ids && PORTAL.dashfit.room(dashApp(host), grid, B)); host.dispatchEvent(new CustomEvent("pz-measure")); a.h = host.offsetHeight; a.k = Math.min(B.w / a.w, B.h / a.h); return asSlide([p, a]);
          });
        }
        S.redraw(view);
        return wait(isNew ? 1300 : 250).then(function () {
          plTiles(host);
          var lift = liftTiles(host); host._pzLifts = lift;                // the tiles that go into the boxes, out of the page's flow before it is fitted
          var p = place(id, host, F.title.w, 1.14), a = p.fit;                     // the full title width: the emblem is not on the exported slide
          window.dispatchEvent(new Event("resize"));                               // a view that lays itself out by script does so at the chosen width
          return wait(120).then(function () { host.style.transform = host._pzLifts && host._pzLifts.length ? "translate(0px,0px)" : "none"; host.style.left = "-30000px"; host.style.top = "0";      // a page that is showing as a slide was fitted to the screen again by that: it is measured unscaled
            a.h = host.offsetHeight || a.h; a.k = Math.min(p.box.w * PX / a.w, p.box.h * PX / a.h) * 0.999; return [p, a]; });
        }).then(asSlide);
        function asSlide(pa) {
          var p = pa[0], a = pa[1];
          var pw = a.w * a.k / PX, ph = a.h * a.k / PX, ox = p.box.x + (p.box.w - pw) / 2, oy = p.box.y + (a.loose ? (p.box.h - ph) / 2 : 0);
          if (host._pzLifts && host._pzLifts.length) liftPlace(host._pzLifts, { x: ox * PX, y: oy * PX }, a.k);      // each in its box, drawn as shapes with the page
          var titleBox = { x: F.title.x, y: F.title.y, w: F.title.w, h: p.high };
          // the title is the layout's own title placeholder (a real title for a presentation program's outline; `ph` of the frame); a page has no subtitle
          var face = TFAM;                                                 // the house theme's title font, named in the file
          var tph = F.title.ph == null ? 'type="title"' : F.title.ph;
          var C = PORTAL.deckfile.ids(deco ? deco.next : 2);                   // one counter of ids for the whole slide, after the theme's decoration
          var heads = plShapes(C) + boxesXml(C) + (deco ? deco.xml : "") + (F.title.off ? "" : textBox(tph, "Title", C.next(), titleBox, p.size / PX * 72, p.title, ink || (F.title.c || "").replace("#", ""), F.title.al, face, F.title.b, fmtOf("title")));
          // The page as shapes of its own (templates/deckfile.js), so that every box, circle, line and text can be changed in a presentation program
          // (the owner's rule). A page that cannot be written that way, for whatever reason, is put in as a picture instead and named.
          var editable = PORTAL.deckfile && !meta.picture ? Promise.resolve().then(function () { return PORTAL.deckfile.draw(host, { x: ox, y: oy, k: a.k / PX, id: 100, ids: C }); }).then(function (d) {
            if (!d.shapes) throw new Error("nothing to draw");
            var rels = sl.content.rels;
            d.media.forEach(function (m) { var nm = "page" + (i + 1) + "-" + m.name; files["ppt/media/" + nm] = m.bytes; rels += '<Relationship Id="' + m.rid + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/' + nm + '"/>'; });
            add(fileMove(planned(fileGround(sl.content.xml.replace("@@SHAPES@@", function () { return heads + d.xml; }), null, gnd), C), id), rels + plannedRels());
            return true;
          }).then(null, function (e) { flat.push(titleOf(id)); if (window.console) console.warn("Presentation file: " + id + " as a picture", e); return false; }) : Promise.resolve(false);
          // a page's place on the whole map (plan step AL7b): one picture of its content and its title
          function mapPage(name) { if (MPF && MPF.m.places[id]) MPF.pages[id] = { media: name, box: { x: ox, y: oy, w: pw, h: ph }, title: p.title, tbox: titleBox }; }
          return editable.then(function (done) {
          if (done) return MPF && MPF.m.places[id] ? picture(view, host, a.w, a.h, 1).then(function (png) { var nm = "map-page" + (i + 1) + ".png"; files["ppt/media/" + nm] = png; mapPage(nm); }, function () {}) : null;
          var scale = Math.min(3, Math.max(1, 300 * a.k / PX), Math.sqrt(14e6 / (a.w * a.h)));
          return picture(view, host, a.w, a.h, scale).then(function (png) {
            var name = "ppt/media/page" + (i + 1) + ".png";
            files[name] = png; mapPage("page" + (i + 1) + ".png");
            var shapes = heads +
              '<p:pic><p:nvPicPr><p:cNvPr id="' + C.next() + '" name="Content" descr="' + xml(p.title) + '"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr>' +
              '<p:blipFill><a:blip r:embed="rIdPage"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr><a:xfrm><a:off x="' + emu(p.box.x + (p.box.w - pw) / 2) + '" y="' + emu(p.box.y + (a.loose ? (p.box.h - ph) / 2 : 0)) + '"/><a:ext cx="' + emu(pw) + '" cy="' + emu(ph) + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>';
            add(fileMove(planned(fileGround(sl.content.xml.replace("@@SHAPES@@", shapes), null, gnd), C), id), plannedRels() + sl.content.rels + '<Relationship Id="rIdPage" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/page' + (i + 1) + '.png"/>');
          });
          });
        }
      });
    });
    if (MPF) chain = chain.then(mapOut);
    var clU = sl.closing ? changedOf("closing") : null;
    return chain.then(function () { return clU ? patchEnd("closing", sl.closing, clU, gnd, files) : null; }).then(function (ce) {
      if (ce) add(dmE ? fileGround(ce.xml, dmE, gnd) : ce.xml, ce.rels + (dmE ? dmE.rels : ""), "", "@closing");
      else if (sl.closing) add(endMove(dmE ? fileGround(sl.closing.xml, dmE, gnd) : sl.closing.xml, "closing"), sl.closing.rels + (dmE ? dmE.rels : ""), "", "@closing");
      liveEnds();
      // a presentation's own sections (plan step NF4): the format's own list of sections, every slide of the file in one; the cover in the
      // first, the closing in the last, a page's further slides (a slide per step) in its own; none when no slide stands in a section
      var runs = [], secXml = "", SEC = S.decks && S.decks.sec, named = SEC ? ids.filter(function (id) { return !!SEC(id); }).length : 0;
      if (named && PORTAL.deckfile.sections) {
        ids.forEach(function (id, j) { var nm = SEC(id) || "", w = (j + 1 < ids.length ? pageAt[j + 1] : n - (sl.cover ? 1 : 0) - (sl.closing ? 1 : 0)) - pageAt[j], last = runs[runs.length - 1]; if (last && last.name === nm) last.n += w; else runs.push({ name: nm, n: w }); });
        if (sl.cover && runs.length) runs[0].n++; if (sl.closing && runs.length) runs[runs.length - 1].n++;
        runs.forEach(function (r) { if (!r.name) r.name = meta.title || "Untitled section"; });      // the slides before the first section: a first section of the presentation's name
        secXml = PORTAL.deckfile.sections(runs);
      }
      var idList = "", relList = "", types = "";
      for (var k = 1; k <= n; k++) {
        idList += '<p:sldId id="' + (255 + k) + '" r:id="rIdSlide' + k + '"/>';
        relList += '<Relationship Id="rIdSlide' + k + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide' + k + '.xml"/>';
        types += '<Override PartName="/ppt/slides/slide' + k + '.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>';
      }
      if (noted.length) {                                             // the notes pages' master and its theme (plan step ST4)
        var NM = PORTAL.deckfile.notesMaster(); files["ppt/notesMasters/notesMaster1.xml"] = NM.xml; files["ppt/notesMasters/_rels/notesMaster1.xml.rels"] = NM.rels;
        types += '<Override PartName="/ppt/notesMasters/notesMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.notesMaster+xml"/><Override PartName="/ppt/theme/theme2.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>';
        noted.forEach(function (k) { types += '<Override PartName="/ppt/notesSlides/notesSlide' + k + '.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.notesSlide+xml"/>'; });
        relList += '<Relationship Id="rIdNotesMaster" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/notesMaster" Target="notesMasters/notesMaster1.xml"/>';
      }
      Object.keys(K.parts).forEach(function (path) {
        var v = K.parts[path];
        if (v instanceof Uint8Array) { files[path] = v; return; }      // a picture of the portal's own package, as it is
        if (typeof v !== "string") { var bin = atob(v.b64), u = new Uint8Array(bin.length); for (var j = 0; j < bin.length; j++) u[j] = bin.charCodeAt(j); files[path] = u; return; }
        files[path] = v.replace("@@SLIDE_IDS@@", idList).replace("@@SLIDE_RELS@@", relList).replace("@@SLIDE_TYPES@@", types);
        if (path === "ppt/presentation.xml" && firstNum() !== 1) files[path] = files[path].replace(/<p:presentation\b/, '<p:presentation firstSlideNum="' + firstNum() + '"');
        if (path === "ppt/presentation.xml" && noted.length) files[path] = files[path].replace("</p:sldMasterIdLst>", '</p:sldMasterIdLst><p:notesMasterIdLst><p:notesMasterId r:id="rIdNotesMaster"/></p:notesMasterIdLst>');
        if (path === "ppt/theme/theme1.xml" && noted.length) files["ppt/theme/theme2.xml"] = files[path];
        if (path === "ppt/presentation.xml" && secXml) files[path] = files[path].replace("</p:presentation>", function () { return secXml + "</p:presentation>"; });
      });
      tell("Putting the file together…");
      var order = ["[Content_Types].xml", "_rels/.rels"].concat(Object.keys(files).filter(function (f) { return f !== "[Content_Types].xml" && f !== "_rels/.rels"; }).sort());
      var blob = new Blob([zip(order, files)], { type: "application/vnd.openxmlformats-officedocument.presentationml.presentation" });
      var file = (meta.file || meta.title || PORTAL.company.productShort + " presentation").replace(/[^\w .-]+/g, "").trim().replace(/\s+/g, "-") || PORTAL.company.productShort + "-presentation";
      return S.offer(file + ".pptx", blob, "application/vnd.openxmlformats-officedocument.presentationml.presentation");
    }).then(function () { restore(); return { pictures: flat, parts: parts, left: left, clicks: clicks, points: points, spots: spots, views: views, forks: forks, scrolls: scrolld, moves: moves, recs: recs, frost: frost, wins: wins, filts: filts, looks: lookd, cams: camd, map: MPF ? 1 : 0, logos: stood ? 1 : 0, ends: notPatched.slice() }; }, function (e) { restore(); throw e; });
    function restore() {
      Object.keys(was).forEach(function (v) { var h = S.hosts[v]; unlift(h); h._pzLifts = null; h.hidden = was[v].hidden; h.style.cssText = was[v].css; h.removeAttribute("data-export"); if (was[v].theme === null) h.removeAttribute("data-theme"); else h.setAttribute("data-theme", was[v].theme); if (!was[v].present) h.removeAttribute("data-present"); if (!was[v].titled) h.removeAttribute("data-pz-titled"); h.removeAttribute("data-pz-dash"); h.dispatchEvent(new CustomEvent("pz-measure")); });
      S.reframe();
    }
  }
  // A zip file with its entries stored as they are (a presentation program reads it; nothing here needs compressing twice).
  var CRC = (function () { var t = [], c, n, k; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc(u) { var c = 0xFFFFFFFF; for (var i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(order, files) {
    var enc = new TextEncoder(), chunks = [], central = [], offset = 0;
    function head(sig, name, data, sum, extra) {
      var b = new Uint8Array(extra ? 46 + name.length : 30 + name.length), v = new DataView(b.buffer), p = 0;
      v.setUint32(p, sig, true); p += 4;
      if (extra) { v.setUint16(p, 20, true); p += 2; }
      v.setUint16(p, 20, true); p += 2; v.setUint16(p, 0x0800, true); p += 2; v.setUint16(p, 0, true); p += 2;
      v.setUint16(p, 0, true); p += 2; v.setUint16(p, 0x21, true); p += 2;                       // no time, 1 January 1980
      v.setUint32(p, sum, true); p += 4; v.setUint32(p, data.length, true); p += 4; v.setUint32(p, data.length, true); p += 4;
      v.setUint16(p, name.length, true); p += 2; v.setUint16(p, 0, true); p += 2;
      if (extra) { v.setUint16(p, 0, true); p += 2; v.setUint16(p, 0, true); p += 2; v.setUint16(p, 0, true); p += 2; v.setUint32(p, 0, true); p += 4; v.setUint32(p, extra.at, true); p += 4; }
      b.set(name, p); return b;
    }
    order.forEach(function (path) {
      var data = typeof files[path] === "string" ? enc.encode(files[path]) : files[path], name = enc.encode(path), sum = crc(data);
      var local = head(0x04034b50, name, data, sum, null);
      central.push(head(0x02014b50, name, data, sum, { at: offset }));
      chunks.push(local, data); offset += local.length + data.length;
    });
    var size = central.reduce(function (a, c) { return a + c.length; }, 0), end = new Uint8Array(22), v = new DataView(end.buffer);
    v.setUint32(0, 0x06054b50, true); v.setUint16(8, central.length, true); v.setUint16(10, central.length, true); v.setUint32(12, size, true); v.setUint32(16, offset, true);
    return new Blob(chunks.concat(central, [end]));
  }
  PORTAL.zip = zip;                                                 // also writes the spreadsheet file of a page's lines and of a slide's table (views/lib/kpihost.js, editor/tabletools.js)

  // Present: on a page, that page alone; on the front page or a section, the organizer to choose pages and their order.
  var btn = el("button", { class: "ib", type: "button", id: "portal-present", "aria-label": "Present", title: "Present: this page as a slide, this presentation, or choose from everything on the home" }, [icon(["M4 5h16v11H4z", "M12 16v4", "M8 20h8"])]);
  btn.addEventListener("click", function () {
    var h = here(), dk = S.decks && S.decks.of(h), from = dk && dk.indexOf(h) >= 0 ? h : /^closing-/.test(h) ? "@closing" : "@cover";
    if (dk && S.decks.shows) { var all0 = dk; dk = S.decks.shows(dk); if (from.charAt(0) !== "@" && dk.indexOf(from) < 0) from = all0.slice(all0.indexOf(from)).filter(function (k) { return dk.indexOf(k) >= 0; })[0] || "@closing"; }      // a hidden slide is skipped (plan step U15d): from the next one shown      // one of its slides: from that slide; its own page or its cover: from the cover (plan step S12d); its closing: from the closing
    // what Present offers here is the one table of Present and Download (plan step U9, PORTAL.barplan.offers): a dashboard and a slide alike
    var pr = PORTAL.barplan ? PORTAL.barplan.offers({ kind: S.bar ? S.bar.kind() : "", has: { page: S.isPage(h), deck: !!dk } }).present : dk ? "deck" : S.isPage(h) ? "page" : "choose";
    if (pr === "deck") { if (dk.length > 1) start(from, dk); else if (!dk.length && all0 && all0.length) S.say("Every slide of this presentation is hidden."); else if (dk.length && !S.isPage(h)) start(from, dk[0]); else if (dk.length && dk[0] !== h) start(0, dk[0]); else if (!S.isPage(h)) S.say("Nothing to present yet: this presentation has no slide."); else start(0, h); }
    else if (pr === "page") start(0, h); else open();
  });      // on a presentation's own page (plan step S12b): its slides, from the first; with none yet, that is said (never the portal's own pages in its place)
  S.tools.insertBefore(btn, S.tools.querySelector("#portal-save"));
  if (S.refreshEdit) S.refreshEdit();                              // the bar's plan places it (plan step U7)
  S.present = {
    // a cover or a closing slide of a design theme's own file ({ screen: { cover | closing: one()'s drawing }, parts }), drawn into a box
    // `width` pixels wide, for the editing screen; null when the slide cannot be drawn. With `play`, a
    // slide of its own plays its animations, every step by itself, and the box answers `replay()`.
    // `size` (the theme's slide, { w, h } in inches): a slide of another size stands scaled to fit it, centred (round step R5)
    thumb: function (t, which, width, title, play, size) {
      var d = t && t.screen && t.screen[which]; if (!d || !d.items) return null;
      var w = size ? size.w * PX : d.w * KP, h = size ? size.h * PX : d.h * KP, k = width / w, box = el("div", { class: "pz-special pz-thumb " + which, "aria-hidden": "true" }), frame = el("div", { class: "pz-thumbf" }, [box]); brandOn(box);
      box.style.cssText = "position:absolute;left:0;top:0;width:" + w + "px;height:" + h + "px;transform:scale(" + k + ");transform-origin:0 0";
      frame.style.cssText = "position:relative;overflow:hidden;width:" + width + "px;height:" + h * k + "px";
      slideOf(box, d, title || PORTAL.company.product, which === "cover" ? "Presented by: Your name   |   " + S.lang.day() : "", t.parts, size);
      var an = play && d.anim ? anPlay(box, d, { all: true }) : null;
      if (an) { an.seek(0); frame._an = an; frame.replay = function () { an.start(350); }; frame.replay(); }
      return frame;
    },
    // one shape of the theme's slides as a slide draws it (item w), for the slide plan's preview: `px` pixels to the inch
    shape: function (q, px, font) { return shapeEl(q, px, font || FONT); },
    // a slide of a theme's own file made editable (plan step S8), for the editing screen: { under(box, noGround), file(q) } (fileDraw)
    file: function (d, parts, size) { return d && d.items ? fileDraw(d, parts, size) : null; },
    // its animations played on a box drawn by the canvas's renderer: anPlay(box, { anim, w, h }, o)
    play: function (box, d, o) { return anPlay(box, d, o); },
    // a reader's own slide made or removed while the page is open: it joins or leaves the list of pages and the flow
    page: function (id, on) { if (on && R[id]) addPage(id); else delete PAGES[id]; if (sec) { sec = tidySec(sec.filter(function (p) { return PAGES[p.id]; })); } },
    open: open,
    // the presentation steps aside for a slide's editing screen: it ends where it is, its address kept (the screen's Back and Done read the slide again)
    aside: function () { if (on) stop(); },
    // whether a page is ticked into the flow of slides (the list of slides keeps it), for a slide's editing screen: on(id), set(id, on)
    flow: { on: function (id) { return secList().some(function (p) { return p.id === id && p.on; }); }, set: function (id, v) { var hit = false; secList().forEach(function (p) { if (p.id === id && p.on !== !!v) { p.on = !!v; hit = true; } }); if (hit) flowKeep(); },
      // the one order of the pages as slides, for a page of slides (plan step S12b): every page in its order (`ids`); a few of them given
      // another order among themselves, each keeping one of the places they held (`place`); one put right after another (`put`); and
      // the whole flow as it stands and given back (`snap`, `back`: Undo of what was done with slides)
      ids: function () { return secList().map(function (p) { return p.id; }); },
      place: function (keys) {
        var L = secList(), want = (keys || []).filter(function (k, i, a) { return a.indexOf(k) === i && L.some(function (p) { return p.id === k; }); }), slots = [], by = {};
        L.forEach(function (p, i) { if (want.indexOf(p.id) >= 0) { slots.push(i); by[p.id] = p; } });
        if (slots.length < 2) return false; var was = L.map(function (p) { return p.id; }).join();
        slots.forEach(function (at, j) { L[at] = by[want[j]]; });
        if (L.map(function (p) { return p.id; }).join() === was) return false; flowKeep(); return true;
      },
      put: function (id, after) { var L = secList(), i = -1, j = -1; L.forEach(function (p, k) { if (p.id === id) i = k; }); if (i < 0) return false; var me = L.splice(i, 1)[0]; L.forEach(function (p, k) { if (p.id === after) j = k; }); L.splice(j >= 0 ? j + 1 : L.length, 0, me); flowKeep(); return true; },
      snap: function () { return JSON.stringify(secList()); },
      // `t`: the flow on the side a step goes back to; `f`: the flow on the side it leaves. Only what the step changed is put back:
      // a page it brought or took away, a page it switched on or off, the order it gave. A page that came since, was switched since
      // or was put elsewhere since stays as it is now (with no `f`, the flow is given back whole)
      back: function (t, f) {
        try {
          var to = JSON.parse(t), from = f ? JSON.parse(f) : null;
          if (!from) { sec = tidySec(to, true); flowKeep(); return; }
          var now = secList(), toOn = {}, fromOn = {}, nowOn = {};
          to.forEach(function (p) { toOn[p.id] = p.on !== false; }); from.forEach(function (p) { fromOn[p.id] = p.on !== false; }); now.forEach(function (p) { nowOn[p.id] = p.on !== false; });
          var both = function (L) { return L.filter(function (p) { return p.id in toOn && p.id in fromOn; }).map(function (p) { return p.id; }).join(); };
          var lay = function (want, rest) { var out = want.slice(); rest.forEach(function (id, i) { if (out.indexOf(id) >= 0) return; var j = i - 1, at = -1; while (j >= 0 && at < 0) { at = out.indexOf(rest[j]); j--; } out.splice(at + 1, 0, id); }); return out; };
          var toIds = to.map(function (p) { return p.id; }), nowIds = now.map(function (p) { return p.id; });
          // the step gave the pages another order: that side's order, a page that came since after the one it follows now. Else the
          // order as it stands now, a page the step brings back after the one it followed on that side
          var order = both(to) !== both(from) ? lay(toIds, nowIds) : lay(nowIds.filter(function (id) { return !(id in toOn) || id in fromOn; }), toIds);
          sec = tidySec(order.map(function (id) { var mine = id in toOn && (!(id in fromOn) || toOn[id] !== fromOn[id] || !(id in nowOn)); return { id: id, on: mine ? toOn[id] : id in nowOn ? nowOn[id] : toOn[id] }; }), true);
          flowKeep();
        } catch (e) {}
      } },
    // the transitions, as the Transitions window keeps them (`portal.show`): offered in the slide's editing screen (its Slide panel
    // and a cover's or closing's), and named in the gallery of templates
    look: {
      moves: function () { return TR.map(function (t) { return { k: t[0], name: t[1], g: t[2] }; }); },
      // the directions a transition offers ([{ k, name }], none for one without a side) and the seconds it takes unless one says
      dirs: function (k) { var t = trDef(k); return t && DIRS[t[3]] ? DIRS[t[3]].map(function (d) { return { k: d[0], name: d[1] }; }) : []; }, secs: function (k) { return TRS[k] || 0.6; },
      art: transArt, gallery: transGal,
      trans: function (id) { return trOf(id); },
      // a slide's own transition whole (how it comes in, from where, in how long), or none of its own again: the slide's editing screen keeps it with the slide (plan step S11)
      setEach: function (id, e) { var was = JSON.stringify(show.each[id] || null), x = e ? trEach({ m: e.m, d: e.d || "", s: e.s || 0 }) : null; if (x) show.each[id] = x; else delete show.each[id]; if (JSON.stringify(show.each[id] || null) !== was) showKeep(); },
    },
    // a design theme's cover or closing page as the show draws it, for the theme's Preview (the editing screen's, observation 474, step
    // TH-G): `pv` { theme, ends, up, colours: what applyTheme lays over the slides, for any theme; cover: the cover's sample words },
    // `which` "cover" | "closing", `width` in pixels -> a frame, or null where the theme has none. Nothing is presented and no address
    // changes: the theme stands in the slides' place only while the page is drawn. A page the theme gives a transition or its file
    // animations answers `play()` (the show's own motion, every step by itself), `wait()` (hidden until it plays) and `rest()`
    sheet: function (pv, which, width) {
      if (on || !pv) return null;
      var frame = null;
      PV = { sl: { theme: pv.theme || undefined, ends: pv.ends || undefined, up: pv.up || undefined, colours: pv.colours || undefined }, cover: pv.cover };
      try {
        retake();
        if (!offEnd(which)) {
          var box = specialBox(which), k = width / SW, t = trEnd("@" + which), an = box._d && box._d.anim && !calm() ? anPlay(box, box._d, { all: true }) : null;
          brandOn(box); frame = el("div", { class: "pz-thumbf", "aria-hidden": "true" }, [el("div", { style: "position:absolute;left:0;top:0;width:" + SW + "px;height:" + SH + "px;transform:scale(" + k + ");transform-origin:0 0" }, [box])]);
          box.style.position = "absolute"; box.style.fontFamily = FONT;
          frame.style.cssText = "position:relative;overflow:hidden;width:" + width + "px;height:" + SH * k + "px;--pz-vw:" + SW / 100 + "px;--pz-vh:" + SH / 100 + "px";
          if (an || (t && t.m !== "none" && !calm())) {
            var secs = 0;
            frame.wait = function () { box.style.visibility = "hidden"; };
            frame.rest = function () { if (an) an.finish(); };
            frame.play = function () { var d0 = dir; box.style.visibility = ""; if (t) { dir = 1; moveLay(frame, t); arrive(box, frame); dir = d0; secs = t.m === "none" ? 0 : trSecs(t); } if (an) an.start(secs * 1000 || 350); };
          }
        }
      } finally { PV = null; retake(); }
      return frame;
    },
    // a presentation of several slides of the reader's own (piece 7): its slides in its order, from the one given
    deck: function (ids, at) { if (on || !ids || !ids.length) return; if (S.decks && S.decks.shows) { var all1 = ids; ids = S.decks.shows(ids); if (at && at.charAt(0) !== "@" && ids.indexOf(at) < 0) at = all1.slice(all1.indexOf(at)).filter(function (k) { return ids.indexOf(k) >= 0; })[0] || "@closing"; } if (!ids.length) { S.say("Every slide of this presentation is hidden."); return; } start(at === "@cover" || at === "@closing" ? at : Math.max(0, ids.indexOf(at)), ids.length > 1 ? ids : ids[0]); },
    download: function (pg) { open("download", pg); },      // `pg`: a page read by itself and its own kinds of file (step AF-E1)
    // how many steps a slide of one's own holds (plan step S14b): the page's Download menu asks it before offering a slide per step
    stepsOf: function (id) { return stepsOf(id); },
    // a click on a thing of a slide that goes to another slide (plan step S14c): while presenting, the presentation moves there when it
    // holds that slide (-> true); else whoever asked follows it as a link
    goTo: function (to) { return goTo(to); },
    goRel: function (to) { return goRel(to); },
    exportPage: function (id, o) {                                  // one page as a deck: cover, the page, closing slide (`o.steps`: "each", a slide per step); a list of pages (a presentation's slides) as one deck
      var list = Array.isArray(id) ? id.slice() : [id]; id = list[0];
      var today = S.lang.day();
      S.say("Creating the PowerPoint…");
      return exportDeck({ title: PORTAL.company.product, auto: true, by: "", date: today, file: PORTAL.company.productShort + " " + titleOf(id), steps: o && o.steps === "each" ? "each" : "one" }, function () {}, list)
        .then(function (r) { S.say(titleOf(id) + " downloaded as PowerPoint." + asPictures(r) + (stoodSaid(r) ? " " + stoodSaid(r) : "")); }, function (e) { S.say("Could not create the file: " + (e && e.message ? e.message : e)); });
    }
  };
})();
