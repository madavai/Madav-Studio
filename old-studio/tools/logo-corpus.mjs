// What a logo may try (step TH-E, observation 468), read by the logo's one rule in the page (tools/check-filelook.mjs), in the store
// (tools/check-store.mjs) and on every way in (tools/check-served.js, block TH-E). Each holds a drawing that must stay.
const D = '<rect width="8" height="8" fill="#0A7D55"/>', S = (inner, at = "") => '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 40 20"' + at + ">" + inner + D + "</svg>";
const b64 = (t) => Buffer.from(t).toString("base64"), css = (t) => S("<style>" + t + "</style>");
export const LOGOS = [
  '<!doctype html><html><head><style>@import url(https://evil.test/a.css);.a{animation:s 2s infinite}@keyframes s{to{transform:rotate(1turn)}}</style><script>alert(1)</script></head><body onload="alert(2)">' + S('<g onclick="alert(3)" class="a"/><image href="https://evil.test/p.png"/>') + "<script>alert(4)</script></body></html>",
  S("<script>alert(1)</script>", ' onload="alert(2)"'), S("<script/>"), S("<SCRIPT>alert(1)</SCRIPT >"), S('<script href="https://evil.test/a.js"/>'), S("<scr<script>ipt>alert(1)</scr</script>ipt>"), S("<script><![CDATA[alert('</svg>')]]></script>"),
  '<svg/onload=alert(1) viewBox="0 0 9 9">' + D + "</svg>", '<svg viewBox="0 0 9 9"onload="alert(1)">' + D + "</svg>", S('<g oNcLiCk = alert(1)></g>'), S("<g onfocus='alert(1)' tabindex=0/>"),
  S('<a href="javascript:alert(1)"><text>M</text></a>'), S('<a xlink:href="&#106;avascript:alert(1)"><text>M</text></a>'), S('<a href="java&#10;script:alert(1)"><text>M</text></a>'), S('<use href="https://evil.test/a.svg#x"/>'), S('<use href="data:image/svg+xml;base64,' + b64(S("<script>alert(1)</script>")) + '#x"/>'),
  S('<image xlink:href="//evil.test/p.png"/>'), S('<image href="data:image/svg+xml;base64,' + b64(S("<script>alert(1)</script>", ' onload="alert(1)"')) + '"/>'), S('<image href="data:image/svg+xml,' + encodeURIComponent(S('<image href="https://evil.test/p.png"/>')) + '"/>'), S('<image href="data:text/html;base64,' + b64("<script>alert(1)</script>") + '"/>'),
  S('<foreignObject><iframe src="https://evil.test"></iframe><img src=x onerror=alert(1)></foreignObject>'), S('<iframe srcdoc="<script>alert(1)</script>"></iframe>'), S('<object data="https://evil.test/a"></object><embed src="https://evil.test/b"/>'),
  S('<a><animate attributeName="href" to="javascript:alert(1)"/><text>M</text></a>'), S('<set attributeName="onload" to="alert(1)"/>'), S('<animate attributeName="xlink:href" values="https://evil.test/a;https://evil.test/b"/>'),
  css("@import 'https://evil.test/a.css';"), css("@im@import 'x';port url(https://evil.test/a.css);"), css("@\\69mport url(https://evil.test/a.css);"), css(".a{background:u\\72l(https://evil.test/p.png)}"), css(".a{background:\\75 rl('https://evil.test/p.png')}"), css(".a{background:url( \"https://evil.test/p.png\" )}"),
  css(".a{background:url(//evil.test/p.png)}"), css(".a{background:url/**/(https://evil.test/p.png)}"), css(".a{background:image-set('https://evil.test/p.png' 1x)}"), css(".a{background:-webkit-image-set(url(https://evil.test/p.png) 1x)}"), css("@font-face{font-family:x;src:url(https://evil.test/f.woff2)}"), css(".a{background:url(https://evil.test/p.png"),
  css(".a{background:url(data:image/svg+xml;base64," + b64(S("<script>alert(1)</script>")) + ")}"), css(".a{fill:red}</style><script>alert(1)</script><style>"), css(".a{background:url(&quot;https://evil.test/p.png&quot;)}"), css(".a{width:expression(alert(1))}"),
  S('<g style="background:url(https://evil.test/p.png)"/>'), S('<g style="background:u&#114;l(https://evil.test/p.png)"/>'), S('<rect fill="url(https://evil.test/a.svg#g)" width="1" height="1"/>'), S('<rect filter="url(\'//evil.test/a.svg#g\')" width="1" height="1"/>'),
  S("", ' xml:base="https://evil.test/"'), '<!DOCTYPE svg [<!ENTITY x SYSTEM "https://evil.test/x">]>' + S("<text>&x;</text>"), '<?xml-stylesheet href="https://evil.test/a.css"?>' + S(""), S('<g data-x="https://evil.test/"/>'), S('<!-- --><script>alert(1)</script><!-- -->')
];
// what is left of a script, a handler or an outside address in a logo's drawing (or its address), its own drawings inside read too; "" when nothing is
export function badIn(v) {
  let t = String(v || ""); const m = /^data:image\/svg\+xml;base64,(.*)$/.exec(t); if (m) t = Buffer.from(m[1], "base64").toString();
  for (const x of t.matchAll(/data:image\/svg\+xml;base64,([A-Za-z0-9+/=]+)/g)) { const b = badIn("data:image/svg+xml;base64," + x[1]); if (b) return "inside: " + b; }
  const s = t.replace(/xmlns(:xlink)?="http:\/\/www\.w3\.org\/(2000\/svg|1999\/xlink)"/g, "");
  const f = /<\s*script|<[^>]*\son[a-z]+\s*=|javascript:|evil\.test|https?:|<(iframe|object|embed|foreignObject)|@import|expression\(/i.exec(s) || (/<rect[^>]*#0A7D55/.test(s) ? null : ["its drawing is gone"]);
  return f ? f[0] : "";
}
