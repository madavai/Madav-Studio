// The small card of "Copy a link to this view" (step FL3, the point B35; decision 10166): one press on the button copies the link, and the card that opens under it says what it
// opens with, which names go along in it, and holds the address for whoever wants to copy it by hand. The rule of the link is PORTAL.viewlink; what shows is the page's (`link`).
//   PORTAL.linkcard(by, key, host)     by: the button; key: the dashboard ("page-<id>"); host: the root it stands in
(function () {
  "use strict";
  function h(tag, a, kids) { var n = document.createElement(tag); Object.keys(a || {}).forEach(function (k) { if (a[k] == null) return; if (k === "text") n.textContent = a[k]; else n.setAttribute(k === "cls" ? "class" : k, a[k]); }); (kids || []).forEach(function (c) { if (c) n.appendChild(c); }); return n; }
  PORTAL.linkcard = function (by, key, host) {
    var A = PORTAL.kpiHost.api[key], s = A && A.link ? A.link() : null, V = PORTAL.viewlink, to = s ? V.address(V.here(), key, s.v) : ""; if (!s) return null;
    var said = h("p", { cls: "wg-bnote", role: "status", id: "lk-said" }), field = h("input", { type: "text", readonly: "", id: "lk-to", "aria-label": "The link" }), cp = h("button", { type: "button", cls: "btn wg-ok", id: "lk-copy" }, [h("span", { text: "Copy" })]);
    var line = function (a, b) { return b ? h("div", { cls: "lk-row" }, [h("span", { text: a }), h("b", { text: b, translate: a === "Filters" || a === "Controllers" ? null : "no" })]) : null; };
    field.value = to; if (!to) { cp.disabled = true; field.hidden = true; }
    function copy() {
      if (!to) return; var ok = function () { said.textContent = "The link is copied."; }, no = function () { said.textContent = "This browser did not let the page copy: choose the link and copy it by hand."; field.focus(); field.select(); };
      try { navigator.clipboard.writeText(to).then(ok, no); } catch (e) { no(); }
    }
    cp.addEventListener("click", function (e) { e.stopPropagation(); copy(); }); field.addEventListener("focus", function () { field.select(); });
    var m = PORTAL.menu.card({ by: by, else: document.querySelector(".bar"), host: host, side: "end", id: "lk-card", label: "Copy a link to this view", cls: "wg-bpop app-only", focus: "none", kids: [
      h("b", { cls: "wg-bh", text: "Copy a link to this view" }), said,
      line("Filters", s.says.join(" \u00b7 ")), line("Controllers", s.stand.join(" \u00b7 ")), line("Tab", s.v && s.v.t), line("Saved view", s.v && s.v.n), to && !s.says.length && !s.stand.length ? h("p", { cls: "wg-bnote", text: "It opens this page with no filter." }) : null,
      to && s.names ? h("p", { cls: "wg-bnote", id: "lk-names", text: "These names go along in the link. They are written in code, not hidden: whoever has the link can read them." }) : null,
      to ? h("div", { cls: "wg-prow lk-go" }, [field, cp]) : null,
      to ? h("p", { cls: "wg-bnote", text: "It opens where this dashboard is: in this browser, or in one that has it too." }) : null] });
    if (!to) said.textContent = "Too many names are chosen for a link. Save what shows as a view instead."; else if (m) copy();
    return m;
  };
})();
