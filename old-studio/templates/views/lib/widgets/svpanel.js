  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: nothing
  offers on PORTAL: sviews.open
  uses on PORTAL sviews.js: sviews
  */
  // ---- the one panel Saved views (step EN3; observation 459, "Make panels one"), a dashboard's and a slide's; the rules are PORTAL.sviews':
  //   open(o)                 -> the card under its button. o { h, icon: the place's own makers; by, host: its button and the page it stands
  //                              in; title, note; views(): the rows, Standard first: [{ id, name, sub, on, star }]; show(i), save(name) (it
  //                              answers why it could not), name(i, name), drop(i), star(i): the acts, `i` -1 for Standard (no `star`: no
  //                              star is shown); again(): the place drawn again after one; say(words): where the place says a refusal, else
  //                              the panel says it; mid(redo): what the place adds under the list }.
  // "Save what shows" never writes over a view unasked (step FX26, decision 5871): where a saved view shows, or the name typed is one's, a
  // small card at the button offers Save as new beside Replace <name>; with neither nothing is asked. A row's `auto` is a view the page
  // keeps by itself, which already holds what shows: nothing is lost by saving it. `save(name, fresh, into)`: `fresh`, never over another; `into`, the
  // name of the view written over, which then goes by `name`: a name typed is never dropped (step SV2). A row's `given`: its name is the page's own (step WO1)
/*app<*/
(function () {
  var IC = { tick: ["M5 12.5l4.5 4.5L19 7.5"], star: ["M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.2-4.1 5.8-.8z"], keep: ["M5 4h11l3 3v13H5z", "M8 4v5h7V4", "M8 20v-6h8v6"], pen: ["M4 20h4L19 9l-4-4L4 16z", "M13.5 6.5l4 4"], bin: ["M5 7h14", "M9 7V4h6v3", "M7 7l1 13h8l1-13"] };
  function called(v) { return v.given ? PORTAL.shell.lang.t(v.name) : v.name; }      // `given`: the name the page gave its own view, in the reader's language wherever it is seen or offered (step WO1)
  PORTAL.sviews.open = function open(o, keep, why) {
    var h = o.h, m = null, tell = o.say || function (t) { why = t; }, said = o.say ? null : h("p", { cls: "wg-bnote", role: "status", text: why || "" });
    function redo(kept, w) { if (!kept) o.again(); open(o, true, w); }
    function mini(cls, icon, tip, fn) { var b = h("button", { type: "button", cls: "wg-vi " + cls, title: tip, "aria-label": tip }, [o.icon(icon)]); b.addEventListener("click", function (e) { e.stopPropagation(); fn(b); }); return b; }
    function row(v, x) {
      var i = x - 1, go = h("button", { type: "button", cls: "wg-vgo", title: "Show this view" }, [h("i", { cls: "wg-vtick", "aria-hidden": "true" }, [v.on ? o.icon(IC.tick) : null]), h("span", { cls: "wg-vt" }, [h("b", { text: called(v), translate: i < 0 ? null : "no" }), h("small", { text: v.sub })])]), kids = [go];
      go.addEventListener("click", function (e) { e.stopPropagation(); m.shut(); o.show(i); });
      if (o.star) { var st = mini("wg-vstar" + (v.star ? " on" : ""), IC.star, v.star ? "This page opens with this view" : "Open this page with this view", function () { o.star(i); redo(); }); st.setAttribute("aria-pressed", String(!!v.star)); kids.push(st); }
      if (i >= 0) {
        if (v.on) kids.push(mini("wg-vupd", IC.keep, "Save what shows to this view", function () { redo(false, o.save(called(v), false, v.name)); }));
        kids.push(mini("wg-vren", IC.pen, "Rename", function () {
          PORTAL.inplace.edit(go, { was: called(v), max: 40, cls: "wg-vname", label: "Name of the view",      // the one rule of naming in place (step EN4)
            keep: function (t) { o.name(i, t); return true; }, empty: function (w) { tell(w); },
            done: function () { setTimeout(function () { if (m.el.isConnected) redo(false, why); else o.again(); }, 0); } });      // the panel shut by the press that ended it stays shut
        }));
        kids.push(mini("wg-vdel", IC.bin, "Remove this view", function () { o.drop(i); redo(); }));
      }
      return h("div", { cls: "wg-svr" + (v.on ? " on" : ""), "data-id": v.id, "data-name": v.name }, kids);
    }
    var V = o.views(), nm = h("input", { type: "text", id: "wg-vname", maxlength: "40", placeholder: "Name this view", "aria-label": "Name of the view to save" }), sv = h("button", { type: "button", cls: "btn wg-ok", id: "wg-vsave", text: "Save what shows" });
    V.forEach(function (v, x) { if (x && v.on) nm.value = called(v); });
    function put(name, fresh, into) { var w = o.save(name, fresh, into); if (w && w !== true && said) said.textContent = w; else redo(); }
    sv.addEventListener("click", function (e) {
      e.stopPropagation(); var n = nm.value.replace(/\s+/g, " ").trim(), R = V.slice(1), over = R.filter(function (v) { return v.name.toLowerCase() === n.toLowerCase() || called(v).toLowerCase() === n.toLowerCase(); })[0] || R.filter(function (v) { return v.on; })[0];
      if (!n) { nm.focus(); return; } if (!over || (over.on && over.auto)) { if (over && n === called(over)) put(n, false, over.name); else put(n); return; }
      var ask = null, b = function (id, cls, words, fn) { var x = h("button", { type: "button", cls: "btn" + cls, id: id, title: words }, [h("span", { text: words })]); x.addEventListener("click", function (ev) { ev.stopPropagation(); ask.shut(); fn(); }); return x; };
      ask = PORTAL.menu.card({ by: sv, host: m.el, side: "end", id: "wg-vask", label: "Save what shows", cls: "wg-vask", kids: [h("div", { cls: "wg-prow" }, [
        b("wg-vfresh", " wg-ok", "Save as new", function () { put(PORTAL.sviews.named(R.map(called), n), true); }), b("wg-vover", "", "Replace " + PORTAL.sviews.quoted({ name: over.name, st: !over.given }), function () { put(n, false, over.name); })])] });
    });
    nm.addEventListener("keydown", function (e) { if (e.key === "Enter") sv.click(); });
    m = PORTAL.menu.card({ by: o.by, else: document.querySelector(".bar"), host: o.host, side: "end", again: keep, id: "wg-vp", label: "Saved views", cls: "wg-bpop app-only", focus: "none",
      kids: [h("b", { cls: "wg-bh", text: o.title }), h("div", { cls: "wg-vlist" }, V.map(row)), o.mid && o.mid(redo), h("div", { cls: "wg-vnew" }, [nm, sv]), said, h("p", { cls: "wg-bnote", text: o.note })] });
    if (m && !keep) nm.focus();
  };
})();
/*>app*/
