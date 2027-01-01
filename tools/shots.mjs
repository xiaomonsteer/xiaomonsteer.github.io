// Real screenshots of the two apps for the homepage cards.
// Usage: node tools/shots.mjs <tetrisUrl> <countdownUrl> <outDir>
import { createRequire } from "node:module";
const require = createRequire(
  process.env.PLAYWRIGHT_CORE_PATH ||
    process.env.HOME + "/workspace/playwright-test/package.json"
);
const { chromium } = require("playwright-core");

const [tetrisUrl, countdownUrl, outDir] = process.argv.slice(2);
const browser = await chromium.launch({
  args: ["--no-sandbox"],
  executablePath:
    process.env.CHROME_PATH ||
    process.env.HOME +
      "/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell",
});

// --- Tetris: mid-game, pieces stacked across the board ---
{
  const page = await browser.newPage({
    viewport: { width: 900, height: 1150 },
    deviceScaleFactor: 2,
  });
  await page.goto(tetrisUrl, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  await page.click("#overlay-btn");
  await page.waitForTimeout(500);
  const moves = [
    ["ArrowLeft", "ArrowLeft", "ArrowLeft", "ArrowUp"],
    ["ArrowRight", "ArrowRight", "ArrowRight"],
    ["ArrowLeft"],
    ["ArrowRight", "ArrowUp"],
    [],
    ["ArrowLeft", "ArrowLeft", "ArrowUp"],
    ["ArrowRight", "ArrowRight"],
    ["ArrowLeft", "ArrowLeft", "ArrowLeft", "ArrowLeft"],
    ["ArrowRight", "ArrowRight", "ArrowRight", "ArrowRight", "ArrowUp"],
    ["ArrowLeft", "ArrowLeft"],
    ["ArrowRight"],
    ["ArrowUp"],
  ];
  for (const seq of moves) {
    for (const k of seq) await page.keyboard.press(k);
    await page.keyboard.press("Space");
    await page.waitForTimeout(220);
  }
  await page.waitForTimeout(900);
  await page.screenshot({ path: outDir + "/tetris-raw.png" });
  console.log("tetris state:", JSON.stringify(await page.evaluate(() => window.__tetris.snapshot())));
  await page.close();
}

// --- Countdown: aurora style, running, fullscreen feel (controls hidden) ---
{
  const page = await browser.newPage({
    viewport: { width: 1280, height: 960 },
    deviceScaleFactor: 2,
  });
  await page.addInitScript(() => {
    localStorage.setItem("cd.theme", "aurora");
    localStorage.setItem("cd.duration", "754000"); // 12:34
  });
  await page.goto(countdownUrl, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  await page.click("#fullbtn"); // Full -> controls auto-hide
  await page.waitForTimeout(3400);
  await page.screenshot({ path: outDir + "/countdown-raw.png" });
  await page.close();
}

await browser.close();
console.log("shots done");
