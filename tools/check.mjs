// Check Win95 homepage + built-in Calculator / Notepad / Minesweeper.
// Usage: node tools/check.mjs <url> <outPrefix>
import { createRequire } from "node:module";
const require = createRequire(
  process.env.PLAYWRIGHT_CORE_PATH ||
    process.env.HOME + "/workspace/playwright-test/package.json"
);
const { chromium } = require("playwright-core");
const [url, prefix] = process.argv.slice(2);
const browser = await chromium.launch({
  args: ["--no-sandbox"],
  executablePath:
    process.env.CHROME_PATH ||
    process.env.HOME +
      "/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell",
});
let ok = true;
const fails = [];
function check(name, cond, extra = "") {
  console.log((cond ? "PASS" : "FAIL"), name, extra);
  if (!cond) { ok = false; fails.push(name); }
}

/* ================= desktop ================= */
{
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2,
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(500);

  const cards = await page.$$eval("#grid .card", (els) => els.map((a) => a.getAttribute("href")));
  check("3 site cards", JSON.stringify(cards) === JSON.stringify(["/xiaobai/", "/countdown/", "/tetris/"]), cards.join());
  const iconLabels = await page.$$eval("#icons .dicon .lbl", (els) => els.map((e) => e.textContent));
  check("desktop icons", ["Calculator", "Notepad", "Minesweeper"].every((l) => iconLabels.includes(l)), iconLabels.join("|"));
  check("clock", /^\d{1,2}:\d{2} [AP]M$/.test(await page.textContent("#clock")));

  // open Calculator from desktop, Notepad from Start, Minesweeper from desktop
  await page.locator("#icons .dicon", { hasText: "Calculator" }).click();
  await page.waitForTimeout(200);
  check("calc opens", await page.isVisible("#win-calc"));
  await page.click("#start-btn");
  await page.waitForTimeout(200);
  const startLabels = await page.$$eval("#start-items > *", (els) => els.map((e) => e.textContent.trim()));
  check("start menu entries", ["Calculator", "Notepad", "Minesweeper"].every((l) => startLabels.includes(l)), startLabels.join("|"));
  await page.locator("#start-items button", { hasText: "Notepad" }).click();
  await page.waitForTimeout(200);
  await page.locator("#icons .dicon", { hasText: "Minesweeper" }).click();
  await page.waitForTimeout(300);
  check("three windows coexist",
    (await page.isVisible("#win-calc")) && (await page.isVisible("#win-note")) && (await page.isVisible("#win-mine")));
  const taskCount = await page.$$eval("#task-btns .task-btn:not([hidden])", (els) => els.length);
  check("taskbar buttons >=4", taskCount >= 4, String(taskCount));

  // focus / z-order: click calc title, calc active + note inactive
  await page.click("#win-calc .title-text");
  await page.waitForTimeout(120);
  check("focus calc", await page.evaluate(() =>
    !document.getElementById("win-calc").classList.contains("inactive") &&
    document.getElementById("win-note").classList.contains("inactive") &&
    document.getElementById("win-mine").classList.contains("inactive")));
  const zCalc = await page.evaluate(() => +document.getElementById("win-calc").style.zIndex);
  const zNote = await page.evaluate(() => +document.getElementById("win-note").style.zIndex);
  check("z-order", zCalc > zNote, `${zCalc}>${zNote}`);

  // calculator keyboard: 12+7*3 = 33
  await page.keyboard.type("12+7*3");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(120);
  check("calc 12+7*3=33", (await page.textContent("#calc-result")) === "33",
    await page.textContent("#calc-result"));
  // scientific mode + sin(30)=0.5 + history
  await page.locator("#win-calc .menu-btn").first().click();
  await page.locator('[data-calc="mode-sci"]').click();
  await page.waitForTimeout(150);
  check("calc scientific", await page.evaluate(() =>
    document.getElementById("win-calc").classList.contains("sci")));
  await page.click("#win-calc .title-text");
  await page.keyboard.type("sin(30)");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(120);
  check("calc sin(30)=0.5", (await page.textContent("#calc-result")) === "0.5",
    await page.textContent("#calc-result"));
  const hist = await page.$$eval("#hist-list .hist-item", (els) => els.length);
  check("calc history", hist >= 2, String(hist));
  // divide by zero error + recovery
  await page.keyboard.press("Escape");
  await page.keyboard.type("1/0");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(100);
  check("calc div0 error", (await page.textContent("#calc-result")).includes("zero"),
    await page.textContent("#calc-result"));
  await page.keyboard.type("5");
  check("calc error recovery", (await page.textContent("#calc-result")) === "5");
  // memory: 5 MS, C, MR -> 5, M indicator
  await page.locator("#calc-std .key", { hasText: /^MS$/ }).click();
  await page.keyboard.press("Escape");
  await page.locator("#calc-std .key", { hasText: /^MR$/ }).click();
  await page.waitForTimeout(100);
  check("calc memory", (await page.textContent("#calc-result")) === "5" &&
    (await page.textContent("#calc-mem")) === "M");

  // notepad: type, status, find/replace, autosave
  await page.click("#task-note");
  await page.waitForTimeout(150);
  await page.click("#note-text");
  await page.keyboard.type("hello win95\nhello notepad\nhello mines");
  await page.waitForTimeout(200);
  check("note status", (await page.textContent("#note-count")).includes("6 words"),
    await page.textContent("#note-count"));
  check("note dirty title", (await page.textContent("#note-title")).startsWith("*"),
    await page.textContent("#note-title"));
  await page.keyboard.press("Control+h");
  await page.waitForTimeout(150);
  await page.fill("#find-q", "hello");
  await page.fill("#find-r", "hi");
  await page.click("#find-all");
  await page.waitForTimeout(150);
  const noteVal = await page.inputValue("#note-text");
  check("note replace all", noteVal === "hi win95\nhi notepad\nhi mines", JSON.stringify(noteVal));
  check("note replace msg", (await page.textContent("#find-msg")).includes("3"));
  await page.click("#find-close");
  // undo brings hello back (one step for replace-all)
  await page.click("#note-text");
  await page.keyboard.press("Control+z");
  await page.waitForTimeout(150);
  check("note undo", (await page.inputValue("#note-text")).includes("hello win95"));
  await page.keyboard.press("Control+y");
  await page.waitForTimeout(150);
  check("note redo", (await page.inputValue("#note-text")).startsWith("hi win95"));
  // F5 time/date
  await page.keyboard.press("End");
  await page.keyboard.press("F5");
  await page.waitForTimeout(120);
  check("note F5", /\d{1,2}:\d{2} [AP]M \d+\/\d+\/\d{4}/.test(await page.inputValue("#note-text")));
  // download save
  const dlPromise = page.waitForEvent("download", { timeout: 5000 });
  await page.keyboard.press("Control+s");
  const dl = await dlPromise;
  check("note save download", dl.suggestedFilename().endsWith(".txt"), dl.suggestedFilename());
  check("note title clean after save", !(await page.textContent("#note-title")).startsWith("*"));

  // minesweeper: fixed layout win, then flag + difficulty
  await page.click("#task-mine");
  await page.waitForTimeout(150);
  await page.evaluate(() => window.__mine.setMines([0, 1, 2, 3, 4, 5, 6, 7, 8, 17]));
  await page.locator('[data-cell="80"]').click();
  await page.waitForTimeout(200);
  let ms = await page.evaluate(() => window.__mine.state());
  check("mine win flow", ms.won === true && ms.over === true, JSON.stringify(ms));
  await page.click("#mine-face"); // new game
  await page.waitForTimeout(150);
  ms = await page.evaluate(() => window.__mine.state());
  check("mine new game", ms.opened === 0 && ms.remaining === 10, JSON.stringify(ms));
  await page.locator('[data-cell="0"]').click({ button: "right" });
  await page.waitForTimeout(120);
  ms = await page.evaluate(() => window.__mine.state());
  check("mine right-click flag", ms.flags === 1 && ms.remaining === 9, JSON.stringify(ms));
  check("mine LED counter", (await page.textContent("#mine-count")) === "009");
  // first click safe + timer starts
  await page.click("#mine-face");
  await page.locator('[data-cell="40"]').click();
  await page.waitForTimeout(1300);
  ms = await page.evaluate(() => window.__mine.state());
  check("mine first click safe + timer", !ms.over && ms.opened > 0 && ms.seconds >= 1, JSON.stringify(ms));
  // expert difficulty
  await page.locator("#win-mine .menu-btn").first().click();
  await page.locator('[data-mine="expert"]').click();
  await page.waitForTimeout(250);
  const cellCount = await page.$$eval("#mine-board .cell", (els) => els.length);
  ms = await page.evaluate(() => window.__mine.state());
  check("mine expert 30x16/99", cellCount === 480 && ms.mines === 99, `${cellCount} ${JSON.stringify(ms)}`);
  check("mine expert LED", (await page.textContent("#mine-count")) === "099");
  // lose flow on beginner fixed layout
  await page.locator("#win-mine .menu-btn").first().click();
  await page.locator('[data-mine="beginner"]').click();
  await page.waitForTimeout(200);
  await page.evaluate(() => window.__mine.setMines([0, 10, 20, 30, 40, 50, 60, 70, 80, 5]));
  await page.locator('[data-cell="40"]').click();
  await page.waitForTimeout(200);
  ms = await page.evaluate(() => window.__mine.state());
  check("mine lose flow", ms.over && !ms.won, JSON.stringify(ms));
  check("mine boom cell", await page.evaluate(() =>
    !!document.querySelector("#mine-board .cell.boom")));

  // minimize / restore via taskbar; drag calc
  await page.click("#task-calc");
  await page.waitForTimeout(150);
  await page.click('#win-calc [data-wm="min"]');
  await page.waitForTimeout(120);
  check("calc minimized", !(await page.isVisible("#win-calc")));
  await page.click("#task-calc");
  await page.waitForTimeout(120);
  check("calc restored", await page.isVisible("#win-calc"));
  const before = await page.evaluate(() => document.getElementById("win-calc").getBoundingClientRect().left);
  const tb = await page.locator("#win-calc .titlebar").boundingBox();
  await page.mouse.move(tb.x + 80, tb.y + 12);
  await page.mouse.down();
  await page.mouse.move(tb.x + 180, tb.y + 60, { steps: 8 });
  await page.mouse.up();
  await page.waitForTimeout(120);
  const after = await page.evaluate(() => document.getElementById("win-calc").getBoundingClientRect().left);
  check("calc drag moves", Math.abs(after - before) > 50, `${before}->${after}`);

  // reload: notepad autosave + calc history survive
  await page.waitForTimeout(700);
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.locator("#icons .dicon", { hasText: "Notepad" }).click();
  await page.waitForTimeout(250);
  check("note restored after reload", (await page.inputValue("#note-text")).startsWith("hi win95"));
  await page.locator("#icons .dicon", { hasText: "Calculator" }).click();
  await page.waitForTimeout(250);
  const hist2 = await page.$$eval("#hist-list .hist-item", (els) => els.length);
  check("calc history after reload", hist2 >= 2, String(hist2));

  check("desktop no overflowX", await page.evaluate(() =>
    document.documentElement.scrollWidth <= window.innerWidth));
  check("desktop no console errors", errors.length === 0, errors.join(" | "));

  /* composed screenshots */
  await page.evaluate(() => {
    const note = document.getElementById("win-note");
    note.style.left = "640px"; note.style.top = "64px";
    note.style.width = "660px"; note.style.height = "520px";
    const calc = document.getElementById("win-calc");
    calc.style.left = "120px"; calc.style.top = "150px";
  });
  await page.click("#win-calc .title-text");
  await page.keyboard.press("Escape");
  await page.keyboard.type("sin(30)+sqrt(16)*3");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${prefix}-apps-desktop.png` });

  // mines in progress: intermediate, fixed mines, some flags + opened area
  await page.locator("#icons .dicon", { hasText: "Minesweeper" }).click();
  await page.waitForTimeout(200);
  await page.locator("#win-mine .menu-btn").first().click();
  await page.locator('[data-mine="intermediate"]').click();
  await page.waitForTimeout(250);
  await page.evaluate(() => {
    const mines = [0, 5, 11, 22, 37, 48, 55, 63, 70, 88, 91, 104, 117, 129, 140, 152,
      160, 171, 183, 195, 201, 214, 226, 233, 245, 250, 18, 29, 44, 59, 76, 99, 111,
      124, 136, 148, 166, 178, 190, 208];
    window.__mine.setMines(mines);
  });
  await page.locator('[data-cell="135"]').click();
  await page.locator('[data-cell="104"]').click({ button: "right" });
  await page.locator('[data-cell="117"]').click({ button: "right" });
  await page.locator('[data-cell="88"]').click({ button: "right" });
  await page.waitForTimeout(1400);
  await page.evaluate(() => {
    const m = document.getElementById("win-mine");
    m.style.left = "330px"; m.style.top = "70px";
    const note = document.getElementById("win-note");
    note.style.left = "860px"; note.style.top = "120px";
    note.style.width = "500px"; note.style.height = "440px";
    const calc = document.getElementById("win-calc");
    calc.style.left = "105px"; calc.style.top = "430px";
  });
  await page.click("#win-mine .title-text");
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${prefix}-mines-desktop.png` });
  await ctx.close();
}

/* ================= mobile ================= */
{
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(500);
  await page.locator("#icons .dicon", { hasText: "Calculator" }).tap();
  await page.waitForTimeout(250);
  check("mobile calc opens", await page.isVisible("#win-calc"));
  for (const k of ["7", "+", "8", "="]) {
    await page.locator("#calc-std .key", { hasText: new RegExp("^" + k.replace("+", "\\+") + "$") }).tap();
    await page.waitForTimeout(80);
  }
  check("mobile calc 7+8=15", (await page.textContent("#calc-result")) === "15",
    await page.textContent("#calc-result"));
  await page.locator("#icons .dicon", { hasText: "Minesweeper" }).tap();
  await page.waitForTimeout(300);
  check("mobile mine opens", await page.isVisible("#win-mine"));
  // expert board scrolls inside, page does not overflow
  await page.locator("#win-mine .menu-btn").first().tap();
  await page.locator('[data-mine="expert"]').tap();
  await page.waitForTimeout(300);
  const scrollable = await page.evaluate(() => {
    const s = document.querySelector(".mine-scroll");
    return s.scrollWidth > s.clientWidth;
  });
  check("mobile expert board scrolls", scrollable);
  // flag mode tap flags a cell
  await page.tap("#mine-flagmode");
  await page.locator('[data-cell="0"]').tap();
  await page.waitForTimeout(200);
  const ms = await page.evaluate(() => window.__mine.state());
  check("mobile flag mode", ms.flags === 1, JSON.stringify(ms));
  check("mobile no overflowX", await page.evaluate(() =>
    document.documentElement.scrollWidth <= window.innerWidth));
  check("mobile no console errors", errors.length === 0, errors.join(" | "));
  await page.screenshot({ path: `${prefix}-apps-mobile.png` });
  await ctx.close();
}

await browser.close();
console.log(ok ? "CHECK OK" : "CHECK FAILED: " + fails.join(", "));
process.exit(ok ? 0 : 1);
