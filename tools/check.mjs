// Check Win95 homepage: screenshots desktop+mobile, overflow, errors,
// 3 cards, desktop icons, start menu, clock, window controls.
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
for (const [name, vp] of [
  ["desktop", { width: 1440, height: 1000 }],
  ["mobile", { width: 390, height: 844 }],
]) {
  const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 2, hasTouch: name === "mobile" });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(600);
  const info = await page.evaluate(() => ({
    title: document.title,
    cards: [...document.querySelectorAll("#grid .card")].map((a) => ({
      href: a.getAttribute("href"),
      name: a.querySelector(".name")?.textContent,
      imgOk: (() => { const i = a.querySelector("img"); return i && i.complete && i.naturalWidth > 0; })(),
    })),
    deskLinks: [...document.querySelectorAll("#icons a.dicon")].map((a) => a.getAttribute("href")),
    clock: document.getElementById("clock").textContent,
    winVisible: getComputedStyle(document.getElementById("win-main")).display !== "none",
    overflowX: document.documentElement.scrollWidth > window.innerWidth,
  }));
  // Start menu opens with 3 apps + GitHub
  await page.click("#start-btn");
  await page.waitForTimeout(250);
  info.startLinks = await page.evaluate(() =>
    [...document.querySelectorAll("#start-items a")].map((a) => a.getAttribute("href"))
  );
  await page.screenshot({ path: `${prefix}-${name}-start.png` });
  await page.keyboard.press("Escape");
  // Minimize -> taskbar restores
  await page.click('[data-win="min"]');
  await page.waitForTimeout(150);
  info.minimized = await page.evaluate(() =>
    getComputedStyle(document.getElementById("win-main")).display === "none");
  await page.click("#task-main");
  await page.waitForTimeout(150);
  info.restored = await page.evaluate(() =>
    getComputedStyle(document.getElementById("win-main")).display !== "none");
  console.log(name, JSON.stringify(info), "errors:", errors);
  const want = ["/xiaobai/", "/countdown/", "/tetris/"];
  if (
    info.overflowX || errors.length || !info.winVisible || !info.minimized || !info.restored ||
    info.cards.length !== 3 || !info.cards.every((c) => c.imgOk) ||
    JSON.stringify(info.cards.map((c) => c.href)) !== JSON.stringify(want) ||
    JSON.stringify(info.deskLinks) !== JSON.stringify(want) ||
    !want.every((h) => info.startLinks.includes(h)) ||
    !/^\d{1,2}:\d{2} [AP]M$/.test(info.clock)
  ) ok = false;
  await page.screenshot({ path: `${prefix}-${name}.png` });
  await page.close();
}
await browser.close();
console.log(ok ? "CHECK OK" : "CHECK FAILED");
process.exit(ok ? 0 : 1);
