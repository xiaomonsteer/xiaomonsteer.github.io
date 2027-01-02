// Build the deployable site: bundle+minify JS/CSS with content hashes,
// stamp index.html, generate sw.js with a precache manifest.
// Usage: node tools/build.mjs [--out dist]
// Source files stay readable; only the output dir is minified.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const outArg = process.argv.indexOf("--out");
const out = path.resolve(root, outArg >= 0 ? process.argv[outArg + 1] : "dist");

function esbuild(input, loader) {
  const args = ["--minify", "--target=es2019", "--charset=utf8",
    "--loader=" + loader];
  const bin = process.env.ESBUILD_BIN;
  const cmd = bin || "npx";
  const full = bin ? args : ["-y", "esbuild@0.28.2", ...args];
  const r = spawnSync(cmd, full, { input, maxBuffer: 32 * 1024 * 1024 });
  if (r.status !== 0) {
    process.stderr.write(r.stderr || "");
    throw new Error("esbuild failed (" + loader + ")");
  }
  return r.stdout; // Buffer
}
const hash10 = (buf) =>
  crypto.createHash("sha256").update(buf).digest("hex").slice(0, 10);
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

let html = read("index.html");

// JS: order comes from the source page's own script tags.
const scripts = [...html.matchAll(/<script src="(js\/[^"]+)"><\/script>/g)]
  .map((m) => m[1]);
if (scripts.length < 2) throw new Error("script tags not found in index.html");
const jsSource = scripts.map(read).join("\n;\n");
const jsMin = esbuild(jsSource, "js");
const jsName = "js/bundle." + hash10(jsMin) + ".js";

const cssMin = esbuild(read("css/style.css"), "css");
const cssName = "css/style." + hash10(cssMin) + ".css";

// Images copied as-is (already resized/compressed in img/).
const images = fs.readdirSync(path.join(root, "img"))
  .filter((f) => f.endsWith(".webp")).sort()
  .map((f) => "img/" + f);

// Version = hash of everything precached, so any change busts the SW cache.
const audio = fs.existsSync(path.join(root, "audio"))
  ? fs.readdirSync(path.join(root, "audio")).filter((f) => f.endsWith(".mp3"))
      .sort().map((f) => "audio/" + f)
  : [];
const version = hash10(Buffer.concat([
  jsMin, cssMin,
  ...images.map((p) => fs.readFileSync(path.join(root, p))),
  ...audio.map((p) => fs.readFileSync(path.join(root, p))),
  Buffer.from(html),
]));
const precache = ["./", cssName, jsName, ...images];

// index.html: hashed assets, deferred bundle in head, first card preloaded,
// favicon inlined (one less request), comments/indentation trimmed.
const favicon = "data:image/svg+xml," +
  encodeURIComponent(read("favicon.svg").replace(/\s+/g, " ").trim());
html = html
  .replace('href="favicon.svg"', 'href="' + favicon + '"')
  .replace('href="css/style.css"', 'href="' + cssName + '"')
  .replace(/<script src="js\/[^"]+"><\/script>\n?/g, "")
  .replace("</head>",
    '<meta name="build" content="' + version + '">\n' +
    '<link rel="preload" as="image" href="img/xiaobai.webp" fetchpriority="high">\n' +
    '<script defer src="' + jsName + '"></script>\n</head>')
  .replace(/<!--[\s\S]*?-->/g, "")
  .split("\n").map((l) => l.trim()).filter(Boolean).join("\n") + "\n";

const sw = read("tools/sw.js")
  .replaceAll("__VERSION__", version)
  .replaceAll("__PRECACHE__", JSON.stringify(precache));

fs.rmSync(out, { recursive: true, force: true });
for (const d of ["js", "css", "img", "audio"]) fs.mkdirSync(path.join(out, d), { recursive: true });
fs.writeFileSync(path.join(out, "index.html"), html);
fs.writeFileSync(path.join(out, jsName), jsMin);
fs.writeFileSync(path.join(out, cssName), cssMin);
fs.writeFileSync(path.join(out, "sw.js"), sw);
fs.copyFileSync(path.join(root, "favicon.svg"), path.join(out, "favicon.svg"));
for (const p of images) fs.copyFileSync(path.join(root, p), path.join(out, p));
for (const p of audio) fs.copyFileSync(path.join(root, p), path.join(out, p));

const kb = (n) => (n / 1024).toFixed(1) + "KB";
console.log("built", path.relative(root, out) || ".", "version", version);
console.log(" js ", scripts.length, "files", kb(Buffer.byteLength(jsSource)),
  "->", jsName, kb(jsMin.length));
console.log(" css", kb(Buffer.byteLength(read("css/style.css"))),
  "->", cssName, kb(cssMin.length));
console.log(" html", kb(Buffer.byteLength(read("index.html"))),
  "->", kb(Buffer.byteLength(html)));
console.log(" precache", precache.join(" "));
