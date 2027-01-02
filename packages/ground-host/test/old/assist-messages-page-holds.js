  // ---- the page that holds the app: messages from the origins listed, answered to that origin alone
  var waits = {};
  function hostOk(o) { return HOSTS.indexOf(o) >= 0; }
  G.addEventListener("message", function (e) {
    if (!hostOk(e.origin) || !e.data || typeof e.data !== "object" || e.data.type !== "portal.assist") return;
    var m = e.data, src = e.source, org = e.origin, id = one(m.id, 40);
    function reply(o) { try { o.type = "portal.assist"; if (id) o.id = id; src.postMessage(o, org); } catch (x) {} }
    if (!can()) { reply({ op: m.op, ok: false, why: "Nothing can be drawn or read in this copy of the portal." }); return; }
    if (m.op === "hello") { host = { origin: org, name: one(m.name, 40) || "Madav.ai", answers: !!m.answers, post: function (o) { o.type = "portal.assist"; try { src.postMessage(o, org); } catch (x) {} } }; if (host.answers) { probed = null; who = null; } reply({ op: "hello", ok: true, v: 1, ops: ["read", "sources", "source", "draw", "open"] }); if (isOpen) probe(); return; }
    if (m.op === "read") { Promise.resolve(K.read()).then(function (r) { reply({ op: "read", ok: true, result: r }); }); return; }
    if (m.op === "sources") { Promise.resolve(K.sources()).then(function (r) { reply({ op: "sources", ok: true, result: r }); }); return; }
    if (m.op === "source") { Promise.resolve(K.source(one(m.source, 12), Math.max(1, Math.min(200, Math.round(+m.rows) || 50)))).then(function (r) { reply({ op: "source", ok: !!r, result: r || null }); }); return; }
    if (m.op === "draw") { offer(m.description, "host").then(function (r) { reply({ op: "draw", ok: !!r.made, result: r }); }); return; }
    if (m.op === "open") { open(); reply({ op: "open", ok: true }); return; }
    if (m.op === "answer" && waits[id]) { waits[id](m); return; }
  });
  function hello0() { if (!HOSTS.length || G.parent === G) return; HOSTS.forEach(function (o) { try { G.parent.postMessage({ type: "portal.assist", op: "ready", v: 1 }, o); } catch (e) {} }); }
