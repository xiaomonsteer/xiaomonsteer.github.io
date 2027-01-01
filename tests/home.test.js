const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const apps = require(path.join(root, "js/apps.js"));
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("three apps, right links", () => {
  assert.equal(apps.length, 3);
  const byName = Object.fromEntries(apps.map((a) => [a.name, a]));
  assert.equal(byName.Xiaobai.href, "/xiaobai/");
  assert.equal(byName.Countdown.href, "/countdown/");
  assert.equal(byName.Tetris.href, "/tetris/");
});

test("preview images exist and are light", () => {
  for (const app of apps) {
    const p = path.join(root, app.img);
    assert.ok(fs.existsSync(p), app.img);
    const size = fs.statSync(p).size;
    assert.ok(size > 5000 && size < 150000, app.img + " " + size);
    const head = fs.readFileSync(p).subarray(0, 12).toString("latin1");
    assert.ok(head.startsWith("RIFF") && head.includes("WEBP"), app.img);
  }
});

test("page text stays minimal, no scammy words", () => {
  const text = html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = text.split(" ").filter(Boolean);
  assert.ok(words.length <= 14, "words: " + words.join(" "));
  const all = (html + JSON.stringify(apps)).toLowerCase();
  for (const bad of ["free", "won", "download", "limited", "prize", "click here", "winner"]) {
    assert.ok(!all.includes(bad), "banned word: " + bad);
  }
  assert.ok(!/[一-鿿]/.test(html), "no Chinese text");
});

test("favicon and assets referenced", () => {
  assert.ok(fs.existsSync(path.join(root, "favicon.svg")));
  assert.ok(html.includes("favicon.svg"));
  assert.ok(html.includes("css/style.css"));
  assert.ok(html.includes("js/apps.js"));
  assert.ok(html.includes("https://github.com/xiaomonsteer"));
});
