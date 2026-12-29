    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: cpLit, cpPress
    uses head.js: E, P
    uses drawing.js: chOpts
    uses stepparts.js: ptNode
    uses panel.js: one1, paintPanel
    uses dashpanel.js: dAbout
    */
    // ---- a press on a part of a chart opens that part's card (step CP1a, point C4): its axis, a figure, a column or a slice, the legend, a line, its
    // title. The part under the pointer is said by PORTAL.chartCards.at, for a dashboard's tile and a slide's chart alike; its card opens in the
    // panel, the part is lit, and stays lit while its chart is the one chosen. Only here, where the reader edits: a reader's own press filters
    // `E.cpart`: { id, at }, the part in hand; nothing of it is kept
    function cpNow() { if (E.dash && !E.dt) { var A = dAbout(); return A ? { id: A.id, opts: A.opts } : null; } var q = one1(); return q && q.k === "chart" ? { id: q.id, opts: chOpts(q) } : null; }
    function cpPress(id, e, choose) {
      var CC = P.chartCards, N0 = E.dash ? null : cpNow(), node = N0 && !(N0.opts && N0.opts.cards) ? null : ptNode(id), at = CC && CC.at && node ? CC.at(node, e) : null; if (!at) { cpLight(null); return false; }
      if (choose) choose(); setTimeout(function () { cpOpen(id, at); }, 0); return true;
    }
    function cpOpen(id, at) {
      var N = E.shut ? null : cpNow(), O = N && N.id === id ? N.opts : null; if (!O || !O.cards) return;
      var has = function (c) { return O.cards.some(function (s) { return s.id === c; }); }, card = at.card !== "part" && has(at.card) ? at.card : "part", d = O.d;
      if (card === "part") P.chartCards.hand(d.id, at.card === "axis" ? "ax:0" : d.split ? "sp:0" : "vals:" + Math.max(0, d.form === "mix" && at.at >= 0 ? at.at : at.i || 0), at);
      var was = E.cpart, sec = function (c) { return document.getElementById("pn-sec-ch-" + c); }, shut = function (c) { var s = sec(c), b = s && s.querySelector(".pn-fold"); return !!b && b.getAttribute("aria-expanded") === "false"; };
      if (was && was.id !== id) cpLight(null); paintPanel(); if (!E.panel) return;
      if (was && was.id === id && was.mine && was.card !== card) E.panel.open("ch-" + was.card, false);      // the card the press before opened folds again
      E.cpart = { id: id, at: at, card: card, mine: was && was.id === id && was.card === card ? was.mine : shut(card) }; E.panel.open("ch-" + card, true); E.panel.paint();
      var c = sec(card); if (c) c.scrollIntoView({ block: "nearest" }); cpLit();
    }
    // the part lit, again after every drawing of its chart; put out when another thing is chosen
    function cpLight(x) { if (E.cpart || x) { var was = E.cpart; E.cpart = x; if (was && !x) { var n = ptNode(was.id); if (n && P.chartCards) P.chartCards.light(n, null); } } }
    function cpLit() {
      if (!E.cpart) return; clearTimeout(E.cpT); E.cpT = setTimeout(function () {
        var x = E.cpart, N = x && !E.shut ? cpNow() : null; if (!x) return; if (!N || N.id !== x.id) { cpLight(null); return; }
        var n = ptNode(x.id); if (n) P.chartCards.light(n, x.at);
      }, 90);
    }
