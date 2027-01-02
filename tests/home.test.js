const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const apps = require(path.join(root, "js/apps.js"));
const Calc = require(path.join(root, "js/calc.js"));
const NC = require(path.join(root, "js/notepad-core.js"));
const Mines = require(path.join(root, "js/mines.js"));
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
    "grid", "startmenu", "start-btn", "task-btns", "clock",
    "calc-expr", "calc-result", "note-text", "mine-board", "mine-face"]) {
    assert.ok(html.includes('id="' + id + '"'), "#" + id);
  }
  assert.ok(css.includes("#008080"), "teal desktop");
  assert.ok(css.includes("#c0c0c0"), "gray face");
  assert.ok(css.includes("#000080"), "navy titlebar");
  for (const label of ["My Computer", "Recycle Bin", "Calculator", "Notepad", "Minesweeper"]) {
    assert.ok(appJs.includes(label) || html.includes(label), label);
  }
  for (const icon of ["calculator", "notepad", "mine"]) {
    assert.ok(appJs.includes(icon + ":"), "icon " + icon);
  }
  // built-ins open as windows, never as new pages
  assert.ok(!html.includes('href="/calculator') && !html.includes('href="/notepad') &&
    !html.includes('href="/minesweeper'));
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
    "js/notepad-core.js", "js/mines.js", "js/app.js"]) {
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
