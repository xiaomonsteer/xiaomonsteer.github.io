const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const apps = require(path.join(root, "js/apps.js"));
const Calc = require(path.join(root, "js/calc.js"));
const NC = require(path.join(root, "js/notepad-core.js"));
const Mines = require(path.join(root, "js/mines.js"));
const Paint = require(path.join(root, "js/paint-core.js"));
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

test("win95 shell + built-in apps present", () => {
  for (const id of ["desktop", "icons", "win-main", "win-calc", "win-note", "win-mine",
    "grid", "startmenu", "start-btn", "task-btns", "clock", "win-paint", "paint-canvas",
    "calc-expr", "calc-result", "note-text", "mine-board", "mine-face"]) {
    assert.ok(html.includes('id="' + id + '"'), "#" + id);
  }
  assert.ok(css.includes("#008080"), "teal desktop");
  assert.ok(css.includes("#c0c0c0"), "gray face");
  assert.ok(css.includes("#000080"), "navy titlebar");
  for (const label of ["My Computer", "Recycle Bin", "Calculator", "Notepad", "Minesweeper", "Paint"]) {
    assert.ok(appJs.includes(label) || html.includes(label), label);
  }
  for (const icon of ["calculator", "notepad", "mine", "paint"]) {
    assert.ok(appJs.includes(icon + ":"), "icon " + icon);
  }
  // built-ins open as windows, never as new pages
  assert.ok(!html.includes('href="/calculator') && !html.includes('href="/notepad') &&
    !html.includes('href="/minesweeper') && !html.includes('href="/paint'));
});

test("visible text: simple English, no scammy words", () => {
  const text = html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
  for (const bad of ["free", "won", "limited", "prize", "click here", "winner", "virus", "warning"]) {
    assert.ok(!text.includes(bad), "banned word: " + bad);
  }
  assert.ok(!/[一-鿿]/.test(html), "no Chinese text");
  assert.ok(!/\beval\s*\(|new Function/.test(appJs), "no eval");
});

test("favicon and assets referenced, relative paths", () => {
  assert.ok(fs.existsSync(path.join(root, "favicon.svg")));
  for (const ref of ["favicon.svg", "css/style.css", "js/apps.js", "js/calc.js",
    "js/notepad-core.js", "js/mines.js", "js/paint-core.js", "js/app.js"]) {
    assert.ok(html.includes(ref), ref);
    assert.ok(fs.existsSync(path.join(root, ref)), ref + " exists");
  }
  assert.ok(html.includes("https://github.com/xiaomonsteer"));
  assert.ok(!/(?:src|href)="\/(?!xiaobai|countdown|tetris)/.test(html), "no absolute asset paths");
});

/* ---------- calculator engine ---------- */
test("calc: precedence, parens, powers, postfix", () => {
  assert.equal(Calc.evaluate("2+3*4"), 14);
  assert.equal(Calc.evaluate("(2+3)*4"), 20);
  assert.equal(Calc.evaluate("2^3^2"), 512);
  assert.equal(Calc.evaluate("-2^2"), -4);
  assert.equal(Calc.evaluate("2^-2"), 0.25);
  assert.equal(Calc.evaluate("3!+50%*200"), 106);
  assert.equal(Calc.evaluate("10/4"), 2.5);
  assert.ok(Math.abs(Calc.evaluate("2pi") - 2 * Math.PI) < 1e-12);
  assert.equal(Calc.evaluate("3(1+2)"), 9);
  assert.equal(Calc.evaluate("(1+2)(3+4)"), 21);
});

test("calc: functions, deg/rad", () => {
  assert.ok(Math.abs(Calc.evaluate("sin(30)") - 0.5) < 1e-12);
  assert.ok(Math.abs(Calc.evaluate("sin(30)", { deg: false }) - Math.sin(30)) < 1e-12);
  assert.ok(Math.abs(Calc.evaluate("asin(0.5)") - 30) < 1e-9);
  assert.equal(Calc.evaluate("sqrt(9)+log(1000)+ln(e)"), 7);
  assert.equal(Calc.evaluate("abs(-5)"), 5);
  assert.ok(Math.abs(Calc.evaluate("0.5!") - Math.sqrt(Math.PI) / 2) < 1e-9);
});

test("calc: errors are clean", () => {
  assert.throws(() => Calc.evaluate("1/0"), /divide by zero/);
  assert.throws(() => Calc.evaluate("sqrt(-1)"), /Invalid/);
  assert.throws(() => Calc.evaluate("ln(0)"), /Invalid/);
  assert.throws(() => Calc.evaluate("2+"), /Incomplete|Unexpected/);
  assert.throws(() => Calc.evaluate(""), /Empty/);
  assert.throws(() => Calc.evaluate("(-1)!"), /Factorial/);
});

test("calc: formatting", () => {
  assert.equal(Calc.formatNumber(1234567.891), "1,234,567.891");
  assert.equal(Calc.formatNumber(0.1 + 0.2), "0.3");
  assert.equal(Calc.formatNumber(-42), "-42");
  assert.equal(Calc.formatNumber(0), "0");
  assert.match(Calc.formatNumber(1e20), /e\+20/);
  assert.equal(Calc.formatNumber(1 / 3), "0.333333333333");
});

/* ---------- notepad core ---------- */
test("notepad: find / replace / stats / names", () => {
  assert.equal(NC.findNext("Hello hello", "hello", 1, false), 6);
  assert.equal(NC.findNext("Hello hello", "hello", 1, true), 6);
  assert.equal(NC.findNext("Hello", "hello", 0, true), -1);
  assert.equal(NC.findNext("abcabc", "abc", 4, true), 0); // wraps
  assert.deepEqual(NC.replaceAll("Aa aa AA", "aa", "b", false), { text: "b b b", count: 3 });
  assert.deepEqual(NC.replaceAll("aaa", "a", "bb", true), { text: "bbbbbb", count: 3 });
  assert.deepEqual(NC.stats("a b\nc"), { chars: 5, words: 3, lines: 2 });
  assert.deepEqual(NC.lineCol("ab\ncd", 4), { line: 2, col: 2 });
  assert.equal(NC.sanitizeFilename("my notes"), "my notes.txt");
  assert.equal(NC.sanitizeFilename("a/b:c"), "a-b-c.txt");
  assert.equal(NC.sanitizeFilename(""), "Untitled.txt");
  assert.equal(NC.sanitizeFilename("x.md"), "x.md");
  assert.equal(NC.timeDate(new Date(2027, 0, 1, 21, 41)), "9:41 PM 1/1/2027");
});

/* ---------- minesweeper logic ---------- */
test("mines: first click always safe, neighbours too", () => {
  for (let t = 0; t < 300; t++) {
    const g = Mines.createGame(9, 9, 10);
    Mines.reveal(g, 40);
    assert.equal(g.cells[40].mine, false);
    for (const j of Mines.neighbors(9, 9, 40)) assert.equal(g.cells[j].mine, false);
    assert.equal(g.cells.filter((c) => c.mine).length, 10);
  }
});

test("mines: flood reveal and win", () => {
  const g = Mines.createGame(3, 3, 1);
  Mines.setMines(g, [0]);
  Mines.reveal(g, 8);
  assert.equal(g.opened, 8);
  assert.equal(g.won, true);
  assert.equal(g.flags, 1); // auto-flagged
  assert.equal(Mines.remaining(g), 0);
});

test("mines: hitting a mine loses", () => {
  const g = Mines.createGame(9, 9, 10);
  Mines.setMines(g, [0, 10, 20, 30, 40, 50, 60, 70, 80, 5]);
  const r = Mines.reveal(g, 40);
  assert.equal(r.hit, true);
  assert.equal(g.over, true);
  assert.equal(g.won, false);
  assert.equal(g.cells[40].boom, true);
});

test("mines: flags, marks cycle, counter can go negative", () => {
  const g = Mines.createGame(9, 9, 10);
  Mines.setMines(g, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  assert.equal(Mines.cycleFlag(g, 20, true), 1);
  assert.equal(Mines.cycleFlag(g, 20, true), 2);
  assert.equal(Mines.cycleFlag(g, 20, true), 0);
  assert.equal(Mines.cycleFlag(g, 20, false), 1);
  assert.equal(Mines.cycleFlag(g, 20, false), 0);
  for (let i = 20; i < 32; i++) Mines.cycleFlag(g, i, false);
  assert.equal(Mines.remaining(g), -2);
});

test("mines: chord opens neighbours, wrong flag chord booms", () => {
  let g = Mines.createGame(3, 3, 1);
  Mines.setMines(g, [0]);
  Mines.reveal(g, 4);
  assert.equal(g.cells[4].n, 1);
  Mines.cycleFlag(g, 0, false);
  Mines.chord(g, 4);
  assert.equal(g.won, true);

  g = Mines.createGame(3, 3, 1);
  Mines.setMines(g, [0]);
  Mines.reveal(g, 4);
  Mines.cycleFlag(g, 1, false); // wrong flag
  const r = Mines.chord(g, 4);
  assert.equal(r.hit, true);
  assert.equal(g.won, false);
});

test("mines: numbers around a mine", () => {
  const g = Mines.createGame(9, 9, 1);
  Mines.setMines(g, [40]);
  for (const j of Mines.neighbors(9, 9, 40)) assert.equal(g.cells[j].n, 1);
  assert.equal(g.cells[0].n, 0);
});

/* ---------- paint core ---------- */
test("paint: color conversion", () => {
  assert.deepEqual(Paint.hexToRgb("#ed1c24"), { r: 237, g: 28, b: 36 });
  assert.deepEqual(Paint.hexToRgb("00a2e8"), { r: 0, g: 162, b: 232 });
  assert.equal(Paint.hexToRgb("nope"), null);
  assert.equal(Paint.rgbToHex(237, 28, 36), "#ed1c24");
  assert.equal(Paint.rgbToHex(300, -5, 128), "#ff0080");
  assert.equal(Paint.normalizeHex("#ABCDEF"), "#abcdef");
  assert.equal(Paint.normalizeHex("junk", "#123456"), "#123456");
});

test("paint: flood fill respects walls and tolerance", () => {
  // 4x3 white, black wall column x=1
  const w = 4, h = 3;
  const data = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) { data.set([255, 255, 255, 255], i * 4); }
  for (let y = 0; y < h; y++) data.set([0, 0, 0, 255], (y * w + 1) * 4);
  const filled = Paint.floodFill(data, w, h, 0, 0, { r: 255, g: 0, b: 0 }, 32);
  assert.equal(filled, 3); // only left column
  assert.equal(data[0], 255); assert.equal(data[1], 0);
  const right = Paint.floodFill(data, w, h, 3, 2, { r: 0, g: 0, b: 255 }, 32);
  assert.equal(right, 6); // two right columns
  // same color again = no-op, out of bounds = 0
  assert.equal(Paint.floodFill(data, w, h, 3, 2, { r: 0, g: 0, b: 255 }, 32), 0);
  assert.equal(Paint.floodFill(data, w, h, -1, 0, { r: 0, g: 0, b: 0 }, 32), 0);
  // tolerance bridges near colors
  const d2 = new Uint8ClampedArray([250, 250, 250, 255, 240, 240, 240, 255]);
  assert.equal(Paint.floodFill(d2, 2, 1, 0, 0, { r: 0, g: 0, b: 0 }, 32), 2);
  const d3 = new Uint8ClampedArray([250, 250, 250, 255, 200, 200, 200, 255]);
  assert.equal(Paint.floodFill(d3, 2, 1, 0, 0, { r: 0, g: 0, b: 0 }, 32), 1);
});

test("paint: canvas size clamp + fit + zoom", () => {
  assert.deepEqual(Paint.clampCanvasSize(800, 600), { w: 800, h: 600 });
  assert.deepEqual(Paint.clampCanvasSize(99999, 10), { w: 2048, h: 16 });
  const big = Paint.clampCanvasSize(2048, 2048);
  assert.ok(big.w * big.h <= Paint.MAX_PIXELS, JSON.stringify(big));
  assert.deepEqual(Paint.clampCanvasSize("x", null), { w: 800, h: 600 });
  assert.deepEqual(Paint.fitSize(800, 600, 400, 400, 1), { w: 400, h: 300, scale: 0.5 });
  assert.equal(Paint.fitSize(100, 100, 800, 800, 1).scale, 1);
  assert.equal(Paint.clampZoom(100), 8);
  assert.equal(Paint.clampZoom(0.01), 0.25);
});

test("paint: wallpaper modes", () => {
  assert.deepEqual(Paint.wallpaperStyle("tile"),
    { size: "auto", repeat: "repeat", position: "0 0" });
  assert.equal(Paint.wallpaperStyle("center").repeat, "no-repeat");
  assert.equal(Paint.wallpaperStyle("stretch").size, "100% 100%");
  assert.equal(Paint.wallpaperStyle("bogus").size, "100% 100%");
});

test("paint: gallery caps count and bytes, no mutation", () => {
  const item = (id, kb) => ({ id, name: id, img: "data:image/webp;base64," + "A".repeat(kb * 1365) });
  let list = [];
  for (let i = 0; i < 10; i++) {
    const r = Paint.galleryAdd(list, item("p" + i, 1));
    assert.equal(r.error, null);
    list = r.list;
  }
  assert.equal(list.length, 10);
  const full = Paint.galleryAdd(list, item("p10", 1));
  assert.match(full.error, /full/);
  assert.equal(full.list.length, 10);
  // replacing same id does not count as new
  const rep = Paint.galleryAdd(list, item("p0", 1));
  assert.equal(rep.error, null);
  assert.equal(rep.list.length, 10);
  // byte cap
  const huge = Paint.galleryAdd([], item("big", 4000));
  assert.match(huge.error, /storage full/);
  assert.equal(huge.list.length, 0);
  assert.ok(Paint.dataUrlBytes("data:image/png;base64," + "A".repeat(400)) === 300);
});

test("paint: recent colors + stroke smoothing + widths", () => {
  assert.deepEqual(Paint.pushRecent(["#ff0000", "#00ff00"], "#00FF00", 8),
    ["#00ff00", "#ff0000"]);
  assert.equal(Paint.pushRecent([], "#123456", 8).length, 1);
  const pts = [{ x: 0, y: 0 }, { x: 0.2, y: 0 }, { x: 5, y: 0 }, { x: 5.2, y: 0 }, { x: 9, y: 0 }];
  assert.deepEqual(Paint.filterPoints(pts, 1).map((p) => p.x), [0, 5, 9]);
  // pen pressure widens, touch speed thins, mouse fixed
  assert.ok(Paint.strokeWidth(10, "pen", 1, 0) > Paint.strokeWidth(10, "pen", 0.1, 0));
  assert.ok(Paint.strokeWidth(10, "touch", 0.5, 4000) < Paint.strokeWidth(10, "touch", 0.5, 0));
  assert.equal(Paint.strokeWidth(10, "mouse", 0.5, 9999), 10);
  assert.ok(Paint.strokeWidth(1, "pen", 0, 0) >= 0.6);
});
