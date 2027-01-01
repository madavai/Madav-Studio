  // ---- who is reading (the owner chose "roles and audit trail"). roles.json lists who is an editor and who a viewer, by the
  // address they sign in with at the web address; the page holds only the SHA-256 of each (engine/build/roles.py) and compares
  // it with that of the address Cloudflare Access says is signed in. An editor has every tool; a viewer reads, filters,
  // searches and downloads, with nothing to upload, edit or arrange. One fixed rule, nobody decides anything. This is a
  // convenience of the page, not a lock: a viewer still receives the page with its data. Not in a file, not in the artifact.
  var RO = {}, who = { role: "editor", name: "", known: false }, whoIn = Promise.resolve();
  try { RO = JSON.parse(document.getElementById("ro-data").textContent) || {}; } catch (e) { RO = {}; }
  function viewer() { return !!who && who.role === "viewer"; }      // also asked while the page is put together, before who reads is known
  function whoSet() { document.documentElement.toggleAttribute("data-viewer", viewer()); paintSec(); paintEdit(); paintUp(); }
  // By the company's directory groups (step SC-sign, observation 340): the block holds no list (`by: "groups"`); the page asks the
  // store who it is (`/api/store?who=1`) and takes its own role, the one rule every save is held to there (functions/api/store.js,
  // `roleOf`). Until it answers, and when it cannot, the page is a viewer: the store is the lock, the page only shows the tools.
  function whoHash(e) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(e)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return (b < 16 ? "0" : "") + b.toString(16); }).join(""); });
  }
  if (RO.on && !SNAP && !HOSTED && !FILE && location.protocol === "https:" && window.fetch && window.crypto && crypto.subtle && window.TextEncoder) {
    var byGroups = RO.by === "groups", whoLate = false;
    who.role = byGroups || RO.others === "viewer" ? "viewer" : "editor";         // until the sign-in is known, and when it cannot be read
    whoIn = Promise.race([
      byGroups ? fetch("/api/store?who=1", { credentials: "same-origin" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        var e = j && j.ok && typeof j.you === "string" ? j.you.trim().toLowerCase() : "";
        if (j && j.ok && (j.role === "editor" || j.role === "viewer")) who.role = j.role;
        if (!e) return;
        return whoHash(e).then(function (h) { who.name = e; who.known = true; signedAs(h); });
      }).then(function () { if (whoLate) whoSet(); }, function () {}) :
      fetch("/cdn-cgi/access/get-identity", { credentials: "same-origin" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        var e = j && typeof j.email === "string" ? j.email.trim().toLowerCase() : ""; if (!e) return;
        return whoHash(e).then(function (h) {
          who.name = e; who.known = true; signedAs(h);
          who.role = (RO.editors || []).indexOf(h) >= 0 ? "editor" : (RO.viewers || []).indexOf(h) >= 0 ? "viewer" : who.role;
        });
      }),
      new Promise(function (res) { setTimeout(res, 1200); })]).then(function () { whoLate = true; whoSet(); }, function () { whoLate = true; whoSet(); });      // an answer after the wait is shown when it comes
    whoSet();
  }
  // the offline copy belongs to the person signed in (step SEC, the deep review's S9): another person signed in on this computer
  // finds it cleared, and the worker clears it at sign-out. Only a hash of the address is kept, never the address
  function signedAs(h) {
    var was = ""; try { was = localStorage.getItem("portal.signed") || ""; localStorage.setItem("portal.signed", h); } catch (x) {}
    if (was && was !== h && window.caches) caches.keys().then(function (keys) { keys.forEach(function (k) { if (k.indexOf("portal-") === 0) caches.delete(k); }); }).catch(function () {});
  }
  PORTAL.shell.who = function () { return { role: who.role, name: who.name, known: who.known, on: !!RO.on }; };
  PORTAL.shell.viewer = viewer;
