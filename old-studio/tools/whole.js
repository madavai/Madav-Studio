// The built page as the one file (plan step PF6): at the web address site/index.html holds its scripts as files of their own
// (site/js/, engine/build/split.py `split`); a check that reads or serves the page reads it with them put back, byte for byte
// the one file (engine/build/split.py `whole`). A page that is one file already (the artifact, a download) is read as it is.
const fs = require("fs"), path = require("path");
const FILED = /<script id="([\w-]+)"((?: data-part)?) src="js\/([\w-]+\.[0-9a-f]{10}\.js)"(?: defer)?><\/script>/g;
function whole(file) {
  const dir = path.dirname(path.resolve(file));
  return fs.readFileSync(file, "utf8").replace(FILED, (m, id, part, n) => '<script id="' + id + '"' + part + ">" + fs.readFileSync(path.join(dir, "js", n), "utf8") + "</script>");
}
module.exports = { whole };
