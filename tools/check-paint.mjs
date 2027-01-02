// Check Paint: desktop doodle + touch gestures + wallpaper/gallery.
// Usage: node tools/check-paint.mjs <url> <outPrefix>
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
const near = (px, rgb, tol = 24) =>
  Math.abs(px[0] - rgb[0]) <= tol && Math.abs(px[1] - rgb[1]) <= tol &&
  Math.abs(px[2] - rgb[2]) <= tol;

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

  const iconLabels = await page.$$eval("#icons .dicon .lbl", (els) => els.map((e) => e.textContent));
  check("paint desktop icon", iconLabels.includes("Paint"), iconLabels.join("|"));
  await page.locator("#icons .dicon", { hasText: "Paint" }).click();
  await page.waitForTimeout(350);
  check("paint opens", await page.isVisible("#win-paint"));
  let st = await page.evaluate(() => window.__paint.state());
  check("paint default canvas", st.w === 800 && st.h === 600, JSON.stringify(st));
  check("11 tools", (await page.$$eval("#paint-tools .tool-btn", (e) => e.length)) === 11);
  check("28 swatches", (await page.$$eval("#paint-color-grid .swatch", (e) => e.length)) === 28);
  check("taskbar paint btn", await page.isVisible("#task-paint"));

  // maximize for drawing room, then art->screen helper
  await page.click('#win-paint [data-wm="max"]');
  await page.waitForTimeout(350);
  await page.evaluate(() => window.__paint.fit());
  await page.waitForTimeout(150);
  async function pt(x, y) {
    return page.evaluate(([ax, ay]) => {
      const r = document.getElementById("paint-canvas").getBoundingClientRect();
      const s = window.__paint.state();
      return { x: r.left + s.ox + ax * s.zoom, y: r.top + s.oy + ay * s.zoom };
    }, [x, y]);
  }
  async function drag(x0, y0, x1, y1, steps = 14) {
    const a = await pt(x0, y0), b = await pt(x1, y1);
    await page.mouse.move(a.x, a.y);
    await page.mouse.down();
    await page.mouse.move(b.x, b.y, { steps });
    await page.mouse.up();
    await page.waitForTimeout(60);
  }
  async function stroke(points) {
    const first = await pt(points[0][0], points[0][1]);
    await page.mouse.move(first.x, first.y);
    await page.mouse.down();
    for (const [x, y] of points.slice(1)) {
      const q = await pt(x, y);
      await page.mouse.move(q.x, q.y, { steps: 5 });
    }
    await page.mouse.up();
    await page.waitForTimeout(60);
  }
  async function clickArt(x, y) {
    const a = await pt(x, y);
    await page.mouse.click(a.x, a.y);
    await page.waitForTimeout(80);
  }
  const setTool = (t) => page.evaluate((tool) => window.__paint.setTool(tool), t);
  const setFg = (c) => page.evaluate((col) => window.__paint.setFg(col), c);
  const pixel = (x, y) => page.evaluate(([a, b]) => window.__paint.pixel(a, b), [x, y]);

  /* --- draw a little monster scene with real mouse input --- */
  await setFg("#99d9ea"); await setTool("fill");
  await clickArt(400, 80); // sky
  check("fill sky", near(await pixel(60, 60), [153, 217, 234]), JSON.stringify(await pixel(60, 60)));

  await setFg("#fff200"); await setTool("ellipse");
  await page.click('[data-shapefill="fill"]');
  await drag(648, 36, 764, 152); // sun
  check("ellipse sun", near(await pixel(706, 94), [255, 242, 0]), JSON.stringify(await pixel(706, 94)));

  await setFg("#22b14c"); await setTool("rect");
  await drag(0, 478, 800, 600); // grass
  check("rect grass", near(await pixel(60, 560), [34, 177, 76]));

  // clouds: white ellipses
  await setFg("#ffffff"); await setTool("ellipse");
  await drag(70, 60, 250, 120);
  await drag(130, 40, 300, 105);
  await drag(430, 55, 580, 110);

  // monster body + belly
  await setFg("#3fae4a"); await setTool("ellipse");
  await drag(272, 176, 536, 530);
  check("monster body", near(await pixel(404, 240), [63, 174, 74]), JSON.stringify(await pixel(404, 240)));
  await setFg("#c8ffb0");
  await drag(336, 336, 472, 508);

  // horns (thick brush strokes)
  await page.evaluate(() => window.__paint.setSize(16));
  await setFg("#8b4513"); await setTool("brush");
  await stroke([[330, 205], [300, 150], [268, 122]]);
  await stroke([[478, 205], [508, 150], [540, 122]]);

  // arms
  await setFg("#3fae4a");
  await page.evaluate(() => window.__paint.setSize(20));
  await stroke([[292, 340], [222, 392], [188, 448]]);
  await stroke([[516, 340], [586, 392], [620, 448]]);

  // eyes + pupils + sparkle
  await setFg("#ffffff"); await setTool("ellipse");
  await drag(326, 228, 388, 304);
  await drag(424, 228, 486, 304);
  await setFg("#000000");
  await drag(346, 254, 372, 286);
  await drag(444, 254, 470, 286);
  await setFg("#ffffff");
  await drag(352, 258, 362, 270);
  await drag(450, 258, 460, 270);

  // mouth arc + teeth
  await page.evaluate(() => window.__paint.setSize(9));
  await setFg("#a00f14"); await setTool("brush");
  const mouth = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    mouth.push([336 + t * 140, 330 + Math.sin(t * Math.PI) * 34]);
  }
  await stroke(mouth);
  await setFg("#ffffff"); await setTool("rect");
  await drag(366, 348, 388, 378);
  await drag(424, 348, 446, 378);

  // cheeks (airbrush) + flowers on grass
  await page.evaluate(() => window.__paint.setSize(14));
  await setFg("#ff9ecb"); await setTool("airbrush");
  await drag(300, 318, 336, 330, 8);
  await drag(478, 318, 514, 330, 8);
  await page.evaluate(() => window.__paint.setSize(8));
  for (const [x, c] of [[110, "#ed1c24"], [190, "#a349a4"], [640, "#ff7f27"], [712, "#ed1c24"]]) {
    await setFg(c); await setTool("ellipse");
    await drag(x, 516, x + 26, 542);
    await setFg("#fff200");
    await drag(x + 8, 524, x + 18, 534);
  }

  st = await page.evaluate(() => window.__paint.state());
  check("undo stack grows", st.undo >= 10, String(st.undo));
  check("dirty after drawing", st.dirty === true);

  // pick color from the sun
  await setTool("pick");
  await clickArt(706, 94);
  st = await page.evaluate(() => window.__paint.state());
  check("pick color", st.fg === "#fff200", st.fg);
  check("pick returns to prev tool", st.tool !== "pick", st.tool);

  // text tool
  await setFg("#000080");
  await page.evaluate(() => window.__paint.setSize(10));
  await setTool("text");
  await clickArt(52, 528);
  await page.waitForTimeout(150);
  await page.keyboard.type("hi!");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(150);
  const darkPx = await page.evaluate(() => {
    let n = 0;
    for (let y = 524; y < 575; y += 2)
      for (let x = 48; x < 170; x += 2) {
        const d = window.__paint.pixel(x, y);
        if (d[2] > 70 && d[0] < 60 && d[1] < 60) n++;
      }
    return n;
  });
  check("text committed", darkPx > 8, "darkPx=" + darkPx);

  // undo / redo buttons
  await page.click("#paint-undo");
  await page.waitForTimeout(120);
  check("undo button", (await page.evaluate(() => window.__paint.state())).redo === 1);
  await page.click("#paint-redo");
  await page.waitForTimeout(120);
  check("redo button", (await page.evaluate(() => window.__paint.state())).redo === 0);

  // zoom buttons
  const z0 = (await page.evaluate(() => window.__paint.state())).zoom;
  await page.click("#paint-zin");
  await page.waitForTimeout(100);
  const z1 = (await page.evaluate(() => window.__paint.state())).zoom;
  check("zoom in", z1 > z0, `${z0}->${z1}`);
  await page.click("#paint-zfit");
  await page.waitForTimeout(150);

  await page.screenshot({ path: `${prefix}-paint-desktop.png` });

  // save PNG download
  const dlPromise = page.waitForEvent("download", { timeout: 6000 });
  await page.locator("#win-paint .menu-btn").first().click();
  await page.locator('[data-paint="save"]').click();
  const dl = await dlPromise;
  check("save png download", dl.suggestedFilename().endsWith(".png"), dl.suggestedFilename());
  check("title clean after save",
    !(await page.textContent("#paint-title")).startsWith("*"),
    await page.textContent("#paint-title"));

  // gallery save + open
  await page.locator("#win-paint .menu-btn").first().click();
  await page.locator('[data-paint="gallery-save"]').click();
  await page.waitForTimeout(200);
  await page.fill("#paint-name", "Monster");
  await page.click("#paint-name-go");
  await page.waitForTimeout(250);
  st = await page.evaluate(() => window.__paint.state());
  check("gallery saved", st.gallery === 1, JSON.stringify(st));
  await page.locator("#win-paint .menu-btn").first().click();
  await page.locator('[data-paint="gallery"]').click();
  await page.waitForTimeout(300);
  check("gallery card shows",
    (await page.$$eval("#gallery-grid .pic-card", (e) => e.length)) === 1);
  await page.screenshot({ path: `${prefix}-paint-gallery.png` });
  await page.click("#gallery-close");
  await page.waitForTimeout(150);

  // wallpaper stretch, then look at the desktop
  await page.locator("#win-paint .menu-btn").first().click();
  await page.locator('[data-paint="wp-stretch"]').click();
  await page.waitForTimeout(300);
  check("wallpaper var set", await page.evaluate(() =>
    document.body.style.getPropertyValue("--wp-img").includes("data:image")));
  await page.click('#win-paint [data-wm="min"]');
  await page.waitForTimeout(150);
  const mainMin = await page.locator('#win-main [data-wm="min"]');
  if (await page.isVisible("#win-main")) await mainMin.click();
  await page.waitForTimeout(350);
  await page.screenshot({ path: `${prefix}-paint-wallpaper.png` });

  // reload: autosave + gallery + wallpaper survive
  await page.waitForTimeout(900);
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  check("wallpaper after reload", await page.evaluate(() =>
    document.body.style.getPropertyValue("--wp-img").includes("data:image")));
  await page.locator("#icons .dicon", { hasText: "Paint" }).click();
  await page.waitForTimeout(500);
  check("art restored after reload", near(await pixel(60, 60), [153, 217, 234]),
    JSON.stringify(await pixel(60, 60)));
  st = await page.evaluate(() => window.__paint.state());
  check("gallery after reload", st.gallery === 1);
  // remove wallpaper again
  await page.locator("#win-paint .menu-btn").first().click();
  await page.locator('[data-paint="wp-none"]').click();
  await page.waitForTimeout(200);
  check("wallpaper removed", await page.evaluate(() =>
    !document.body.style.getPropertyValue("--wp-img")));

  // regression: other apps + cards
  const cards = await page.$$eval("#grid .card", (els) => els.map((a) => a.getAttribute("href")));
  check("3 site cards", JSON.stringify(cards) === JSON.stringify(["/xiaobai/", "/countdown/", "/tetris/"]));
  await page.evaluate(() => document.getElementById("win-paint").hidden = true);
  await page.locator("#icons .dicon", { hasText: "Calculator" }).click();
  await page.waitForTimeout(200);
  check("calc still opens", await page.isVisible("#win-calc"));
  await page.locator("#icons .dicon", { hasText: "Minesweeper" }).click();
  await page.waitForTimeout(200);
  check("mine still opens", await page.isVisible("#win-mine"));

  check("desktop no overflowX", await page.evaluate(() =>
    document.documentElement.scrollWidth <= window.innerWidth));
  check("desktop no console errors", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

/* ================= mobile touch ================= */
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
  await page.locator("#icons .dicon", { hasText: "Paint" }).tap();
  await page.waitForTimeout(450);
  check("mobile paint opens", await page.isVisible("#win-paint"));
  const toolH = await page.evaluate(() =>
    document.querySelector("#paint-tools .tool-btn").getBoundingClientRect().height);
  check("mobile tool target >=44", toolH >= 44, String(toolH));
  const swW = await page.evaluate(() =>
    document.querySelector("#paint-color-grid .swatch").getBoundingClientRect().width);
  check("mobile swatch >=44", swW >= 44, String(swW));
  check("mobile no overflowX", await page.evaluate(() =>
    document.documentElement.scrollWidth <= window.innerWidth));

  const cdp = await ctx.newCDPSession(page);
  async function touch(type, points) {
    await cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: points.map((p, i) => ({ x: p[0], y: p[1], id: p[2] ?? i + 1 })),
    });
  }
  const box = await page.locator("#paint-canvas").boundingBox();
  check("mobile canvas has size", box.width > 300 && box.height > 250,
    `${Math.round(box.width)}x${Math.round(box.height)}`);
  const cx = box.x + box.width / 2, cy = box.y + box.height / 2;

  // single-finger stroke (red, thick) across the middle
  await page.evaluate(() => {
    window.__paint.setFg("#ed1c24");
    window.__paint.setSize(18);
    window.__paint.setTool("brush");
  });
  const undo0 = (await page.evaluate(() => window.__paint.state())).undo;
  await touch("touchStart", [[cx - 90, cy]]);
  for (let i = 1; i <= 10; i++) {
    await touch("touchMove", [[cx - 90 + i * 18, cy + Math.sin(i / 10 * Math.PI) * -26]]);
    await page.waitForTimeout(24);
  }
  await touch("touchEnd", []);
  await page.waitForTimeout(250);
  let st = await page.evaluate(() => window.__paint.state());
  check("touch stroke drawn", st.undo === undo0 + 1 && st.dirty, JSON.stringify(st));
  check("page did not scroll", await page.evaluate(() => window.scrollY === 0));
  const midPx = await page.evaluate(() => window.__paint.pixel(400, 241));
  check("touch stroke pixel red-ish", midPx[0] > 180 && midPx[1] < 90,
    JSON.stringify(midPx));

  // two-finger tap = undo
  await touch("touchStart", [[cx - 40, cy + 70, 1], [cx + 40, cy + 70, 2]]);
  await page.waitForTimeout(90);
  await touch("touchEnd", []);
  await page.waitForTimeout(300);
  st = await page.evaluate(() => window.__paint.state());
  check("two-finger tap undo", st.redo === 1, JSON.stringify(st));
  const midPx2 = await page.evaluate(() => window.__paint.pixel(400, 241));
  check("stroke gone after undo", midPx2[0] > 240 && midPx2[1] > 240,
    JSON.stringify(midPx2));

  // three-finger tap = redo
  await touch("touchStart", [[cx - 60, cy + 70, 1], [cx, cy + 70, 2], [cx + 60, cy + 70, 3]]);
  await page.waitForTimeout(90);
  await touch("touchEnd", []);
  await page.waitForTimeout(300);
  st = await page.evaluate(() => window.__paint.state());
  check("three-finger tap redo", st.redo === 0, JSON.stringify(st));

  // pinch zoom in
  const z0 = st.zoom;
  await touch("touchStart", [[cx - 35, cy, 1], [cx + 35, cy, 2]]);
  for (let i = 1; i <= 6; i++) {
    await touch("touchMove", [[cx - 35 - i * 14, cy, 1], [cx + 35 + i * 14, cy, 2]]);
    await page.waitForTimeout(30);
  }
  await touch("touchEnd", []);
  await page.waitForTimeout(250);
  st = await page.evaluate(() => window.__paint.state());
  check("pinch zoom in", st.zoom > z0 * 1.4, `${z0}->${st.zoom}`);
  await page.tap("#paint-zfit");
  await page.waitForTimeout(250);

  // rainbow doodle for the screenshot: finger arcs
  const colors = ["#ed1c24", "#ff7f27", "#fff200", "#22b14c", "#00a2e8", "#a349a4"];
  for (let c = 0; c < colors.length; c++) {
    await page.evaluate((col) => {
      window.__paint.setFg(col);
      window.__paint.setSize(15);
      window.__paint.setTool("brush");
    }, colors[c]);
    const r = 118 - c * 17;
    const pts = [];
    for (let i = 0; i <= 14; i++) {
      const a = Math.PI - (i / 14) * Math.PI;
      pts.push([cx + Math.cos(a) * r * 1.25, cy + 46 - Math.sin(a) * r]);
    }
    await touch("touchStart", [pts[0]]);
    for (const p of pts.slice(1)) {
      await touch("touchMove", [p]);
      await page.waitForTimeout(16);
    }
    await touch("touchEnd", []);
    await page.waitForTimeout(90);
  }
  // grass strip by touch-dragged filled rectangle
  await page.evaluate(() => { window.__paint.setFg("#22b14c"); window.__paint.setTool("rect"); });
  await page.tap('[data-shapefill="fill"]');
  await touch("touchStart", [[box.x + 14, box.y + box.height - 72]]);
  await touch("touchMove", [[box.x + box.width - 14, box.y + box.height - 44]]);
  await touch("touchEnd", []);
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${prefix}-paint-mobile.png` });
  check("mobile no console errors", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

await browser.close();
console.log(ok ? "CHECK OK" : "CHECK FAILED: " + fails.join(", "));
process.exit(ok ? 0 : 1);
