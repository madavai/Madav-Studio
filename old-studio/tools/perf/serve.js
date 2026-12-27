// A plain host for the measurements: gzip when the browser asks, an ETag so a repeat visit can be answered 304.
const http = require("http"), fs = require("fs"), path = require("path"), zlib = require("zlib"), crypto = require("crypto");
const root = path.resolve(process.argv[2] || path.join(__dirname, "..", "..", "site")), port = +process.argv[3] || 8800, cache = {};
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png" };
// H2=1: over HTTP/2 with a certificate made for the run (the host serves HTTP/2: many files on one connection); the kit's browser
// then takes the certificate (lib.js, PERF_URL https://)
const handler = (q, r) => { if (process.env.LOG) console.log(q.method, q.url, q.headers["if-none-match"] ? "INM" : "-", q.headers["service-worker"] || "", q.headers["accept-encoding"] || "");
  let f = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (f.endsWith("/")) f += "index.html";
  const p = path.join(root, f); if (!p.startsWith(root) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); }
  if (!cache[p]) { const b = fs.readFileSync(p); cache[p] = { b, z: zlib.gzipSync(b, { level: 6 }), tag: '"' + crypto.createHash("md5").update(b).digest("hex") + '"' }; }
  // the page's script files are named after their text and kept a year, as the host's headers say (site/_headers, plan step PF6)
  const c = cache[p], h = { "Content-Type": types[path.extname(p)] || "application/octet-stream", ETag: c.tag, "Cache-Control": /^\/js\//.test(f) ? "private, max-age=31536000, immutable" : "no-cache" };
  if (q.headers["if-none-match"] === c.tag) { if (process.env.LOG) console.log("  -> 304"); r.writeHead(304, h); return r.end(); }
  const gz = /gzip/.test(q.headers["accept-encoding"] || "") && process.env.NOGZ !== "1";
  if (gz) h["Content-Encoding"] = "gzip";
  r.writeHead(200, h); r.end(gz ? c.z : c.b);
};
if (process.env.H2 === "1") {
  const os = require("os"), cp = require("child_process"), dir = fs.mkdtempSync(path.join(os.tmpdir(), "perf-h2-"));
  cp.execFileSync("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-subj", "/CN=localhost", "-days", "2", "-keyout", path.join(dir, "k.pem"), "-out", path.join(dir, "c.pem")], { stdio: "ignore" });
  require("http2").createSecureServer({ key: fs.readFileSync(path.join(dir, "k.pem")), cert: fs.readFileSync(path.join(dir, "c.pem")), allowHTTP1: true }, handler).listen(port, () => console.log("serving over HTTP/2", root, port));
} else http.createServer(handler).listen(port, () => console.log("serving", root, port));
