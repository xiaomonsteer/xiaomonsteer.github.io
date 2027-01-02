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
const Msn = require(path.join(root, "js/msn-core.js"));
const Net = require(path.join(root, "js/net-core.js"));
const Dial = require(path.join(root, "js/dial-core.js"));
const Aol = require(path.join(root, "js/aol-core.js"));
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
    "calc-expr", "calc-result", "note-text", "mine-board", "mine-face",
    "win-msn", "win-net", "win-dial", "win-aol", "tray-conn",
    "msn-signin", "msn-contacts", "net-grid", "dial-connect", "aol-signon-btn"]) {
    assert.ok(html.includes('id="' + id + '"'), "#" + id);
  }
  assert.ok(css.includes("#008080"), "teal desktop");
  assert.ok(css.includes("#c0c0c0"), "gray face");
  assert.ok(css.includes("#000080"), "navy titlebar");
  for (const label of ["My Computer", "Recycle Bin", "Calculator", "Notepad", "Minesweeper", "Paint", "MSN Messenger", "Network Neighborhood", "Dial-Up Networking", "AOL"]) {
    assert.ok(appJs.includes(label) || html.includes(label), label);
  }
  for (const icon of ["calculator", "notepad", "mine", "paint", "msn", "network", "dialup", "aol", "ext"]) {
    assert.ok(appJs.includes(icon + ":"), "icon " + icon);
  }
  // built-ins open as windows, never as new pages
  assert.ok(!html.includes('href="/calculator') && !html.includes('href="/notepad') &&
    !html.includes('href="/minesweeper') && !html.includes('href="/paint') &&
    !html.includes('href="/msn') && !html.includes('href="/aol'));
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
    "js/notepad-core.js", "js/mines.js", "js/paint-core.js", "js/msn-core.js",
    "js/net-core.js", "js/dial-core.js", "js/aol-core.js", "js/app.js"]) {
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

/* ---------- external-link badges ---------- */
test("external: sub-sites flagged, built-ins not", () => {
  for (const app of apps) assert.equal(app.external, true, app.name);
  assert.ok(appJs.includes("ext-badge"), "badge rendered");
  assert.ok(appJs.includes("(external link)"), "aria label");
  // built-in entries never pass external=true
  for (const win of ["win-calc", "win-note", "win-mine", "win-paint",
    "win-msn", "win-net", "win-dial", "win-aol"]) {
    assert.ok(!new RegExp('dicon\\("[^"]+", "[^"]+", null, function \\(\\) \\{ openWin\\("' + win + '"\\); \\}, true').test(appJs), win);
  }
});

/* ---------- MSN fixed lines ---------- */
test("msn: three contacts with signatures and status", () => {
  assert.deepEqual(Msn.CONTACTS.map((c) => c.name), ["小白女郎", "小花女郎", "小强帅哥"]);
  assert.equal(Msn.contact("xiaoqiang").status, "busy");
  assert.ok(Msn.contact("xiaoqiang").replyMs > 1, "busy replies slower");
  for (const c of Msn.CONTACTS) {
    assert.ok(c.signature.length > 3, c.id + " signature");
    assert.ok(Msn.LINES[c.id].fallback.length >= 10, c.id + " fallback >= 10");
    assert.ok(Msn.LINES[c.id].greeting.length >= 2, c.id + " greeting");
  }
});

test("msn: keyword topics hit, names beat the rest", () => {
  assert.equal(Msn.matchTopic("你好呀"), "hello");
  assert.equal(Msn.matchTopic("在吗"), "hello");
  assert.equal(Msn.matchTopic("吃饭了吗"), "food");
  assert.equal(Msn.matchTopic("好累啊"), "tired");
  assert.equal(Msn.matchTopic("哈哈哈"), "laugh");
  assert.equal(Msn.matchTopic("拜拜"), "bye");
  assert.equal(Msn.matchTopic("今天天气不错"), "weather");
  assert.equal(Msn.matchTopic("小花呢"), "name_xiaohua");
  assert.equal(Msn.matchTopic("你喜欢小强吗"), "name_xiaoqiang");
  assert.equal(Msn.matchTopic("随便聊聊"), "fallback");
  // asking xiaohua about xiaoqiang gets her coy lines
  const r = Msn.reply("xiaohua", "小强最近怎么样", "", () => 0);
  assert.equal(r.topic, "name_xiaoqiang");
  assert.ok(Msn.LINES.xiaohua.name_xiaoqiang.includes(r.text));
});

test("msn: fallback never repeats back to back", () => {
  for (const c of Msn.CONTACTS) {
    let last = "";
    for (let i = 0; i < 60; i++) {
      const r = Msn.reply(c.id, "嗯嗯嗯", last, () => 0.42);
      assert.notEqual(r.text, last, c.id + " repeat");
      last = r.text;
    }
  }
});

test("msn: nudge cooldown + group scripts", () => {
  assert.equal(Msn.canNudge(0, 1000), true);
  assert.equal(Msn.canNudge(1000, 1000 + Msn.NUDGE_COOLDOWN_MS - 1), false);
  assert.equal(Msn.canNudge(1000, 1000 + Msn.NUDGE_COOLDOWN_MS), true);
  for (let i = 0; i < Msn.GROUP_SCRIPTS.length; i++) {
    const script = Msn.groupScript(i);
    assert.equal(script.length, 3);
    assert.deepEqual(script.map((l) => l.from).sort(),
      ["xiaobai", "xiaohua", "xiaoqiang"]);
  }
  assert.deepEqual(Msn.groupScript(Msn.GROUP_SCRIPTS.length), Msn.groupScript(0));
});

/* ---------- Network Neighborhood ---------- */
test("net: three neighbors, exact names", () => {
  assert.deepEqual(Net.COMPUTERS.map((c) => c.name), ["大肚黄", "木子李", "小企鹅"]);
  assert.equal(Net.listChildren([]).length, 3);
  assert.equal(Net.addressText([]), "Entire Network");
  assert.equal(Net.addressText(["daduhuang"]), "\\\\大肚黄");
});

test("net: paths resolve, folders nest, bad paths null", () => {
  const pics = Net.findNode(["daduhuang", "foodpics"]);
  assert.equal(pics.type, "folder");
  assert.equal(pics.children.length, 3);
  assert.equal(Net.addressText(["daduhuang", "foodpics"]), "\\\\大肚黄\\好吃的照片");
  assert.deepEqual(Net.parentPath(["daduhuang", "foodpics"]), ["daduhuang"]);
  assert.deepEqual(Net.parentPath(["daduhuang"]), []);
  assert.equal(Net.findNode(["nope"]), null);
  assert.equal(Net.findNode(["daduhuang", "nope"]), null);
  // every computer has a txt, a folder, and content
  for (const pc of Net.COMPUTERS) {
    const types = pc.children.map((c) => c.type);
    assert.ok(types.includes("txt"), pc.id + " txt");
    assert.ok(types.includes("folder"), pc.id + " folder");
    for (const f of pc.children) {
      if (f.type === "txt") assert.ok(f.content.length > 20, f.name);
    }
  }
  const locked = Net.findNode(["daduhuang"]).children.find((c) => c.type === "locked");
  assert.ok(locked && locked.name.includes("绝密"), "locked diet plan");
});

/* ---------- Dial-Up state machine ---------- */
test("dial: connect flow, cancel, disconnect", () => {
  let s = "idle";
  s = Dial.transition(s, "connect"); assert.equal(s, "dialing");
  s = Dial.transition(s, "next"); assert.equal(s, "verifying");
  s = Dial.transition(s, "next"); assert.equal(s, "logging");
  s = Dial.transition(s, "next"); assert.equal(s, "connected");
  s = Dial.transition(s, "disconnect"); assert.equal(s, "idle");
  // cancel from any connecting state
  for (const from of ["dialing", "verifying", "logging"]) {
    assert.equal(Dial.transition(from, "cancel"), "idle");
    assert.equal(Dial.transition(from, "fail"), "idle");
    assert.equal(Dial.isConnecting(from), true);
  }
  assert.equal(Dial.isConnecting("connected"), false);
  // nonsense events keep state
  assert.equal(Dial.transition("idle", "next"), "idle");
  assert.equal(Dial.transition("connected", "connect"), "connected");
});

test("dial: speeds, labels, duration, DTMF", () => {
  assert.equal(Dial.pickSpeed(() => 0), 14400);
  assert.equal(Dial.pickSpeed(() => 0.999), 56000);
  assert.equal(Dial.speedLabel(56000), "56,000 bps");
  assert.equal(Dial.speedLabel(33600), "33,600 bps");
  assert.match(Dial.speedNote(14400), /14\.4k/);
  assert.equal(Dial.formatDuration(0), "0:00:00");
  assert.equal(Dial.formatDuration(3725), "1:02:05");
  assert.equal(Dial.formatBytes(1234567), "1,234,567");
  assert.deepEqual(Dial.dtmfTones("555-1995").length, 7);
  assert.deepEqual(Dial.dtmfTones("5")[0], [770, 1336]);
});

/* ---------- AOL keywords / mail / room ---------- */
test("aol: keyword routing", () => {
  assert.equal(Aol.routeKeyword("paint"), "win-paint");
  assert.equal(Aol.routeKeyword(" Paint "), "win-paint");
  assert.equal(Aol.routeKeyword("minesweeper"), "win-mine");
  assert.equal(Aol.routeKeyword("mail"), "aol-mail");
  assert.equal(Aol.routeKeyword("help"), "aol-help");
  assert.equal(Aol.routeKeyword("tetris"), "ext:/tetris/");
  assert.equal(Aol.routeKeyword("whatever"), null);
  assert.equal(Aol.routeKeyword(""), null);
});

test("aol: mail state read/delete/extra + replies", () => {
  const fresh = { read: {}, deleted: {}, extra: [] };
  assert.equal(Aol.visibleMails(fresh).length, 4);
  assert.equal(Aol.unreadCount(fresh), 3);
  const read = { read: { m1: true }, deleted: {}, extra: [] };
  assert.equal(Aol.unreadCount(read), 2);
  const del = { read: {}, deleted: { m1: true }, extra: [] };
  assert.equal(Aol.visibleMails(del).length, 3);
  const extra = { read: {}, deleted: {}, extra: [
    { id: "r1", from: "大肚黄", subject: "Re", body: "x", unread: true }] };
  assert.equal(Aol.visibleMails(extra)[0].id, "r1");
  assert.equal(Aol.unreadCount(extra), 4);
  for (const m of Aol.MAILS) {
    const rep = Aol.replyFor(m.from);
    assert.ok(rep.body.length > 10, m.from + " reply");
  }
});

test("aol: channels + chat room rotation", () => {
  assert.ok(Aol.CHANNELS.length >= 5);
  for (const ch of Aol.CHANNELS) {
    assert.ok(ch.stories.length >= 2, ch.id);
    for (const st of ch.stories) assert.ok(st.head.length > 10, ch.id);
  }
  assert.equal(Aol.roomLine(0).from, Aol.ROOM_LINES[0].from);
  assert.deepEqual(Aol.roomLine(Aol.ROOM_LINES.length), Aol.roomLine(0));
  assert.ok(Aol.roomReply(0).text.length > 0);
});

/* ---------- language rule: UI English, people content Chinese ---------- */
test("language: no Chinese in HTML UI or app.js UI strings", () => {
  assert.ok(!/[一-鿿]/.test(html), "html has no Chinese");
  // app.js: Chinese may only appear inside comments, never in strings.
  const noComments = appJs
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/^\s*\/\/.*$/gm, " ");
  assert.ok(!/[一-鿿]/.test(noComments), "app.js strings are English");
  // core modules hold the people content
  for (const f of ["js/msn-core.js", "js/net-core.js", "js/aol-core.js"]) {
    const src = fs.readFileSync(path.join(root, f), "utf8");
    assert.ok(/[一-鿿]/.test(src), f + " holds Chinese content");
  }
  const dialSrc = fs.readFileSync(path.join(root, "js/dial-core.js"), "utf8");
  assert.ok(!/[一-鿿]/.test(dialSrc.replace(/\/\*[\s\S]*?\*\//g, " ")),
    "dial core has no Chinese");
});

/* ---------- build, service worker, modem recording ---------- */
test("build: bundle script + sw template + hashed assets", () => {
  const build = fs.readFileSync(path.join(root, "tools/build.mjs"), "utf8");
  assert.ok(build.includes("esbuild@0.28.2"), "pinned esbuild");
  assert.ok(build.includes("bundle."), "hashed bundle name");
  assert.ok(build.includes('name="build"'), "build meta stamped");
  const sw = fs.readFileSync(path.join(root, "tools/sw.js"), "utf8");
  assert.ok(sw.includes("__PRECACHE__") && sw.includes("__VERSION__"));
  assert.ok(sw.includes("skipWaiting") && sw.includes("clients.claim"));
  assert.ok(sw.includes('req.mode === "navigate"'), "html network-first");
  assert.ok(appJs.includes('meta[name="build"]'), "sw registered on built site");
  assert.ok(appJs.includes('navigator.serviceWorker.register("sw.js")'));
});

test("modem recording: real file, lazy, credited", () => {
  const p = path.join(root, "audio/modem.mp3");
  assert.ok(fs.existsSync(p), "audio/modem.mp3 exists");
  const size = fs.statSync(p).size;
  assert.ok(size > 40000 && size < 200000, "modem.mp3 size " + size);
  const head = fs.readFileSync(p).subarray(0, 3).toString("latin1");
  assert.ok(head === "ID3" || head.charCodeAt(0) === 0xff, "mp3 header");
  // lazy: element in page with preload=none and no src; src set on Connect
  assert.ok(html.includes('<audio id="dial-audio" preload="none"></audio>'));
  assert.ok(appJs.includes('a.src = "audio/modem.mp3"'));
  const credits = fs.readFileSync(path.join(root, "CREDITS.md"), "utf8");
  assert.ok(credits.includes("William Termini"));
  assert.ok(credits.includes("public domain"));
  assert.ok(credits.includes("commons.wikimedia.org"));
});
