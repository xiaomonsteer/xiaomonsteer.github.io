// Check homepage: screenshots desktop+mobile, overflow, errors, card links.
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
  const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 2 });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(600);
  const info = await page.evaluate(() => ({
    title: document.title,
    text: document.body.innerText.replace(/\s+/g, " ").trim(),
    cards: [...document.querySelectorAll("#grid .card")].map((a) => ({
      href: a.getAttribute("href"),
      name: a.querySelector(".name")?.textContent,
      imgOk: (() => { const i = a.querySelector("img"); return i && i.complete && i.naturalWidth > 0; })(),
    })),
    overflowX: document.documentElement.scrollWidth > window.innerWidth,
  }));
  console.log(name, JSON.stringify(info), "errors:", errors);
  if (info.overflowX || errors.length || info.cards.length !== 2 || !info.cards.every((c) => c.imgOk)) ok = false;
  await page.screenshot({ path: `${prefix}-${name}.png`, fullPage: name === "mobile" });
  await page.close();
}
await browser.close();
console.log(ok ? "CHECK OK" : "CHECK FAILED");
process.exit(ok ? 0 : 1);
