const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const apps = require(path.join(root, "js/apps.js"));
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "css/style.css"), "utf8");
const appJs = fs.readFileSync(path.join(root, "js/app.js"), "utf8");

test("three apps, right links, icons", () => {
  assert.equal(apps.length, 3);
  const byName = Object.fromEntries(apps.map((a) => [a.name, a]));
  assert.equal(byName.Xiaobai.href, "/xiaobai/");
  assert.equal(byName.Countdown.href, "/countdown/");
  assert.equal(byName.Tetris.href, "/tetris/");
  for (const app of apps) {
    assert.ok(app.icon, app.name + " icon");
    assert.ok(appJs.includes(app.icon + ":"), "icon drawn: " + app.icon);
    assert.ok(html.includes('href="' + app.href + '"'), "noscript link " + app.href);
  }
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

test("win95 shell present: desktop, window, taskbar, start, clock", () => {
  for (const id of ["desktop", "icons", "win-main", "grid", "startmenu", "start-btn", "task-main", "clock"]) {
    assert.ok(html.includes('id="' + id + '"'), "#" + id);
  }
  assert.ok(css.includes("#008080"), "teal desktop");
  assert.ok(css.includes("#c0c0c0"), "gray face");
  assert.ok(css.includes("#000080"), "navy titlebar");
  assert.ok(appJs.includes("My Computer") && appJs.includes("Recycle Bin"));
});

test("page text stays minimal, no scammy words", () => {
  const text = html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = text.split(" ").filter(Boolean);
  assert.ok(words.length <= 34, "words: " + words.join(" "));
  const all = (html + appJs + JSON.stringify(apps)).toLowerCase();
  for (const bad of ["free", "won", "download", "limited", "prize", "click here", "winner", "virus", "warning"]) {
    assert.ok(!all.includes(bad), "banned word: " + bad);
  }
  assert.ok(!/[一-鿿]/.test(html), "no Chinese text");
});

test("favicon and assets referenced, relative paths", () => {
  assert.ok(fs.existsSync(path.join(root, "favicon.svg")));
  assert.ok(html.includes("favicon.svg"));
  assert.ok(html.includes("css/style.css"));
  assert.ok(html.includes("js/apps.js"));
  assert.ok(html.includes("https://github.com/xiaomonsteer"));
  assert.ok(!/(?:src|href)="\/(?!xiaobai|countdown|tetris)/.test(html), "no absolute asset paths");
});
