// Check fake MSN / Network Neighborhood / Dial-Up / AOL + external badges.
// Usage: node tools/check-social.mjs <url> <outDir>
import { createRequire } from "node:module";
import fs from "node:fs";
const require = createRequire(
  process.env.PLAYWRIGHT_CORE_PATH ||
    process.env.HOME + "/workspace/playwright-test/package.json"
);
const { chromium } = require("playwright-core");
const [url, outDir] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({
  args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required"],
  executablePath:
    process.env.CHROME_PATH ||
    process.env.HOME +
      "/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell",
});
let ok = true;
const fails = [];
function check(name, cond, extra = "") {
  console.log(cond ? "PASS" : "FAIL", name, extra);
  if (!cond) { ok = false; fails.push(name); }
}
async function waitFor(page, fn, timeout = 12000, arg) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) {
    if (await page.evaluate(fn, arg)) return true;
    await page.waitForTimeout(200);
  }
  return false;
}
const clickIcon = (page, label) => page.evaluate((l) => {
  const el = [...document.querySelectorAll("#icons .dicon")]
    .find((e) => e.getAttribute("aria-label") === l);
  if (!el) return false;
  el.click();
  return true;
}, label);

/* ================= desktop ================= */
{
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  const audioReqs = [];
  page.on("request", (r) => { if (r.url().includes("modem.mp3")) audioReqs.push(r.url()); });
  await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
  check("modem audio lazy (not fetched on load)", audioReqs.length === 0,
    String(audioReqs.length));
  await page.waitForTimeout(600);

  const labels = await page.$$eval("#icons .dicon", (els) =>
    els.map((e) => e.getAttribute("aria-label")));
  check("desktop icons new apps",
    ["MSN Messenger", "Network Neighborhood", "Dial-Up Networking", "AOL"]
      .every((l) => labels.includes(l)), labels.join("|"));
  const badgeCount = await page.$$eval("#icons .ext-badge", (els) => els.length);
  const cardBadges = await page.$$eval("#grid .card .ext-badge", (els) => els.length);
  check("external badges desktop+cards", badgeCount === 3 && cardBadges === 3,
    `${badgeCount}/${cardBadges}`);
  await page.click("#start-btn");
  await page.waitForTimeout(250);
  const startExt = await page.$$eval("#start-items .menu-ext", (els) => els.length);
  check("external badges start menu (3 sites + GitHub)", startExt === 4, String(startExt));
  await page.keyboard.press("Escape");
  await page.screenshot({ path: outDir + "/win95-social-desktop.png" });

  /* ----- MSN: offline sign-in, contacts, chat, nudge, emoticon ----- */
  check("open MSN icon", await clickIcon(page, "MSN Messenger"));
  await page.waitForTimeout(300);
  check("msn login visible", await page.isVisible("#win-msn .msn-login"));
  await page.click("#msn-signin");
  await page.waitForTimeout(300);
  check("no-connection prompt", await page.isVisible("#msn-noconn"));
  await page.click("#msn-offline-go");
  check("msn list after offline", await waitFor(page, () =>
    !document.getElementById("msn-list").hidden && window.__social.msnSignedIn()));
  const contactNames = await page.$$eval("#msn-contacts .contact-name",
    (els) => els.map((e) => e.textContent));
  check("three contacts", ["小白女郎", "小花女郎", "小强帅哥"]
    .every((n) => contactNames.some((t) => t.includes(n))), contactNames.join("|"));
  await page.evaluate(() => {
    const w = document.getElementById("win-msn");
    w.style.left = "430px"; w.style.top = "60px"; w.style.transform = "none";
  });
  await page.waitForTimeout(200);
  await page.screenshot({ path: outDir + "/win95-msn-contacts.png" });

  await page.locator('#msn-contacts .contact[data-contact="xiaohua"]').click();
  await page.waitForTimeout(300);
  check("xiaohua chat opens", await page.isVisible("#win-chat-xiaohua"));
  await page.fill("#win-chat-xiaohua .chat-input", "小强最近怎么样呀");
  await page.click("#win-chat-xiaohua .chat-send");
  const gotReply = await waitFor(page, () =>
    window.__social.chatHistory("xiaohua") >= 2, 9000);
  check("xiaohua replies", gotReply);
  const replyText = await page.textContent("#win-chat-xiaohua .chat-msgs");
  check("reply is about xiaoqiang", /小强|他|企鹅|某人/.test(replyText), replyText.slice(0, 120));
  // emoticon insert + send
  await page.click('#win-chat-xiaohua [data-tool="emot"]');
  await page.waitForTimeout(200);
  await page.locator("#win-chat-xiaohua .emot-pop button").nth(1).click();
  const inputVal = await page.inputValue("#win-chat-xiaohua .chat-input");
  check("emoticon inserted", inputVal.includes(":D"), inputVal);
  await page.click("#win-chat-xiaohua .chat-send");
  await waitFor(page, () => window.__social.chatHistory("xiaohua") >= 4, 9000);
  const faceCount = await page.$$eval("#win-chat-xiaohua .msg .face-ico", (els) => els.length);
  check("emoticon rendered as face", faceCount >= 1, String(faceCount));
  // nudge
  await page.click('#win-chat-xiaohua [data-tool="nudge"]');
  await page.waitForTimeout(300);
  const sysText = await page.textContent("#win-chat-xiaohua .chat-msgs");
  check("nudge sys line", sysText.includes("You sent a nudge!"));
  await waitFor(page, () => window.__social.chatHistory("xiaohua") >= 6, 9000);
  // second nudge inside cooldown is refused politely
  await page.click('#win-chat-xiaohua [data-tool="nudge"]');
  await page.waitForTimeout(250);
  check("nudge cooldown", (await page.textContent("#win-chat-xiaohua .chat-msgs"))
    .includes("Wait a bit"));

  /* ----- group chat ----- */
  await page.evaluate(() => {
    document.querySelector('#msn-contacts .contact[data-contact="group"]').click();
  });
  await page.waitForTimeout(300);
  check("group chat opens", await page.isVisible("#win-chat-group"));
  await page.fill("#win-chat-group .chat-input", "大家都在吗");
  await page.click("#win-chat-group .chat-send");
  const groupOk = await waitFor(page, () =>
    window.__social.chatHistory("group") >= 4, 20000);
  check("group three replies", groupOk,
    String(await page.evaluate(() => window.__social.chatHistory("group"))));

  /* ----- open third chat, arrange, screenshot ----- */
  await page.evaluate(() => {
    document.querySelector('#msn-contacts .contact[data-contact="xiaobai"]').click();
  });
  await page.waitForTimeout(300);
  await page.fill("#win-chat-xiaobai .chat-input", "你好呀，今天摔跤了吗");
  await page.click("#win-chat-xiaobai .chat-send");
  await waitFor(page, () => window.__social.chatHistory("xiaobai") >= 2, 9000);
  await page.evaluate(() => {
    const place = (id, x, y) => {
      const w = document.getElementById(id);
      w.style.left = x + "px"; w.style.top = y + "px"; w.style.transform = "none";
    };
    place("win-msn", 150, 40);
    place("win-chat-xiaohua", 505, 55);
    place("win-chat-group", 940, 70);
    place("win-chat-xiaobai", 560, 470);
    document.getElementById("win-chat-xiaobai").style.zIndex = 999;
  });
  await page.waitForTimeout(300);
  await page.screenshot({ path: outDir + "/win95-msn-chats.png" });

  /* ----- dial gate: sign out, sign in, Dial, auto-login ----- */
  await page.evaluate(() => document.getElementById("msn-signout-btn").click());
  await page.waitForTimeout(300);
  check("signed out", await page.evaluate(() => !window.__social.msnSignedIn()));
  await page.evaluate(() => {
    const w = document.getElementById("win-msn");
    w.style.zIndex = 1000;
  });
  await page.click("#msn-signin");
  await page.waitForTimeout(300);
  check("prompt again", await page.isVisible("#msn-noconn"));
  await page.click("#msn-dial-go");
  await page.waitForTimeout(600);
  check("dial window connecting", await page.isVisible("#dial-progress"));
  const dialStatus = await page.textContent("#dial-status-text");
  check("dialing status text", /Dialing|Verifying|Logging/.test(dialStatus), dialStatus);
  await page.evaluate(() => {
    const w = document.getElementById("win-dial");
    w.style.left = "520px"; w.style.top = "300px"; w.style.transform = "none";
    w.style.zIndex = 1001;
  });
  await page.screenshot({ path: outDir + "/win95-dial-connecting.png" });
  const audioState = await page.evaluate(() => {
    const a = document.getElementById("dial-audio");
    return { src: a.getAttribute("src"), t: a.currentTime, dur: a.duration,
      paused: a.paused };
  });
  check("modem recording playing", audioState.src === "audio/modem.mp3" &&
    !audioState.paused && audioState.dur > 12 && audioState.dur < 16,
    JSON.stringify(audioState));
  check("modem audio fetched on connect", audioReqs.length >= 1,
    String(audioReqs.length));
  const connected = await waitFor(page, () =>
    window.__social.dialState() === "connected", 24000);
  check("dial connected", connected);
  check("tray icon visible", await page.isVisible("#tray-conn"));
  check("msn auto signed in after dial", await waitFor(page, () =>
    window.__social.msnSignedIn(), 6000));
  const speedText = await page.textContent("#dial-speed");
  check("speed shown", /Connected at [\d,]+ bps/.test(speedText), speedText);
  await page.waitForTimeout(1300);
  const dur = await page.textContent("#dial-duration");
  check("duration ticking", /^0:00:0[1-9]$/.test(dur), dur);
  await page.screenshot({ path: outDir + "/win95-dial-connected.png" });

  /* ----- Network Neighborhood ----- */
  await page.evaluate(() => {
    ["win-chat-xiaohua", "win-chat-group", "win-chat-xiaobai", "win-msn", "win-dial"]
      .forEach((id) => { const w = document.getElementById(id); if (w) w.hidden = true; });
  });
  check("open Network icon", await clickIcon(page, "Network Neighborhood"));
  await page.waitForTimeout(350);
  const pcNames = await page.$$eval("#net-grid .net-name", (els) => els.map((e) => e.textContent));
  check("three neighbor computers",
    JSON.stringify(pcNames) === JSON.stringify(["大肚黄", "木子李", "小企鹅"]),
    pcNames.join("|"));
  await page.evaluate(() => {
    const w = document.getElementById("win-net");
    w.style.left = "330px"; w.style.top = "80px"; w.style.transform = "none";
  });
  await page.waitForTimeout(200);
  await page.screenshot({ path: outDir + "/win95-net-neighbors.png" });
  await page.locator('#net-grid .net-item[data-net-id="daduhuang"]').dblclick();
  const inShare = await waitFor(page, () =>
    window.__social.netPath().join("/") === "daduhuang", 6000);
  check("open daduhuang share", inShare);
  const shareItems = await page.$$eval("#net-grid .net-name", (els) => els.map((e) => e.textContent));
  check("share files listed", shareItems.some((t) => t.includes("深夜食堂菜单")), shareItems.join("|"));
  await page.waitForTimeout(200);
  await page.screenshot({ path: outDir + "/win95-net-share.png" });
  // txt -> Notepad copy
  await page.locator('#net-grid .net-item[data-net-id="menu"]').dblclick();
  await page.waitForTimeout(400);
  check("txt opens in Notepad", await page.isVisible("#win-note"));
  const noteVal = await page.inputValue("#note-text");
  check("notepad has menu content", noteVal.includes("卤肉饭"), noteVal.slice(0, 40));
  await page.evaluate(() => { document.getElementById("win-note").hidden = true; });
  // locked file -> Access Denied
  await page.locator('#net-grid .net-item[data-net-id="diet"]').dblclick();
  await page.waitForTimeout(350);
  check("access denied box", await page.isVisible("#win-small") &&
    (await page.textContent("#small-text")).includes("Access denied"));
  await page.evaluate(() => { document.getElementById("win-small").hidden = true; });
  // image -> Paint
  await page.locator('#net-grid .net-item[data-net-id="foodpics"]').dblclick();
  await page.waitForTimeout(300);
  await page.locator('#net-grid .net-item[data-net-id="burger"]').dblclick();
  await page.waitForTimeout(700);
  check("image opens in Paint", await page.isVisible("#win-paint"));
  await page.evaluate(() => { document.getElementById("win-paint").hidden = true; });
  // back navigation + properties
  await page.click("#net-back");
  await page.waitForTimeout(250);
  await page.click("#net-back");
  await page.waitForTimeout(250);
  check("back to entire network", await page.evaluate(() =>
    window.__social.netPath().length === 0));
  await page.locator('#net-grid .net-item[data-net-id="xiaoqie"]').click();
  await page.click("#net-props");
  await page.waitForTimeout(300);
  check("properties box", (await page.textContent("#small-text")).includes("Fish: 999"));
  await page.evaluate(() => {
    document.getElementById("win-small").hidden = true;
    document.getElementById("win-net").hidden = true;
  });

  /* ----- AOL ----- */
  check("open AOL icon", await clickIcon(page, "AOL"));
  await page.waitForTimeout(350);
  check("aol sign-on visible", await page.isVisible("#aol-signon"));
  await page.click("#aol-signon-btn"); // already connected via dial
  const welcomed = await waitFor(page, () =>
    window.__social.aolSignedIn() && !document.getElementById("aol-main").hidden, 9000);
  check("aol welcome", welcomed);
  const welcomeText = await page.textContent("#aol-view");
  check("welcome + got mail", welcomeText.includes("Welcome") && welcomeText.includes("You've got mail!"));
  await page.evaluate(() => {
    const w = document.getElementById("win-aol");
    w.style.left = "270px"; w.style.top = "50px"; w.style.transform = "none";
  });
  await page.waitForTimeout(250);
  await page.screenshot({ path: outDir + "/win95-aol-welcome.png" });
  // mail: open, read, reply
  await page.click('[data-aolview="mail"]');
  await page.waitForTimeout(300);
  const mailRows = await page.$$eval("#aol-view .mail-row", (els) => els.length);
  check("mail list", mailRows >= 4, String(mailRows));
  await page.locator("#aol-view .mail-row").first().click();
  await page.waitForTimeout(300);
  check("mail read", (await page.textContent("#aol-view")).includes("卤肉饭"));
  await page.click("#mail-reply-btn");
  await page.fill("#mail-reply-text", "好，周末见，我带肚子去！");
  await page.click("#mail-send-btn");
  await page.waitForTimeout(400);
  check("reply sent toast", (await page.textContent("#win-aol")).includes("Mail sent!"));
  await page.screenshot({ path: outDir + "/win95-aol-mail.png" });
  // keyword -> Paint
  await page.fill("#aol-kw", "paint");
  await page.click("#aol-kw-go");
  await page.waitForTimeout(450);
  check("keyword paint opens Paint", await page.isVisible("#win-paint"));
  await page.evaluate(() => { document.getElementById("win-paint").hidden = true; });
  await page.fill("#aol-kw", "banana");
  await page.click("#aol-kw-go");
  await page.waitForTimeout(300);
  check("keyword not found", (await page.textContent("#aol-view")).includes("Keyword not found"));
  // chat room
  await page.click('[data-aolview="chat"]');
  await page.waitForTimeout(400);
  check("chat room seeded", (await page.$$eval("#room-msgs .room-msg", (els) => els.length)) >= 4);
  await page.fill("#room-input", "大家好，我是新来的");
  await page.click("#room-send");
  await page.waitForTimeout(400);
  check("room own message", (await page.textContent("#room-msgs")).includes("大家好，我是新来的"));
  await page.waitForTimeout(600);
  await page.screenshot({ path: outDir + "/win95-aol-chat.png" });
  // buddy list opens MSN chat
  await page.evaluate(() => {
    document.querySelector("#aol-buddy-list .contact").click();
  });
  await page.waitForTimeout(400);
  check("buddy opens msn chat", await page.isVisible("#win-chat-xiaobai"));

  /* ----- disconnect ----- */
  await page.evaluate(() => {
    const t = document.getElementById("tray-conn");
    t.click();
  });
  await page.waitForTimeout(350);
  check("tray opens dial status", await page.isVisible("#dial-connected"));
  await page.click("#dial-disconnect");
  await page.waitForTimeout(350);
  check("disconnected", await page.evaluate(() =>
    window.__social.dialState() === "idle" &&
    document.getElementById("tray-conn").hidden));

  /* ----- history survives reload ----- */
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  await clickIcon(page, "MSN Messenger");
  await page.waitForTimeout(300);
  await page.click("#msn-signin");
  await page.waitForTimeout(300);
  await page.click("#msn-offline-go");
  await waitFor(page, () => window.__social.msnSignedIn());
  await page.evaluate(() => {
    document.querySelector('#msn-contacts .contact[data-contact="xiaohua"]').click();
  });
  await page.waitForTimeout(400);
  const histAfter = await page.evaluate(() => window.__social.chatHistory("xiaohua"));
  check("chat history restored", histAfter >= 4, String(histAfter));

  check("no console errors", errors.length === 0, errors.join(" | ").slice(0, 300));
  await ctx.close();
}

/* ================= mobile ================= */
{
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 2,
    hasTouch: true, isMobile: true,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(600);
  const overflow = await page.evaluate(() =>
    document.documentElement.scrollWidth - window.innerWidth);
  check("mobile no horizontal overflow", overflow <= 1, String(overflow));
  await clickIcon(page, "MSN Messenger");
  await page.waitForTimeout(350);
  await page.tap("#msn-signin");
  await page.waitForTimeout(300);
  await page.tap("#msn-offline-go");
  await waitFor(page, () => window.__social.msnSignedIn());
  await page.evaluate(() => {
    document.querySelector('#msn-contacts .contact[data-contact="xiaoqiang"]').click();
  });
  await page.waitForTimeout(400);
  check("mobile chat opens", await page.isVisible("#win-chat-xiaoqiang"));
  await page.fill("#win-chat-xiaoqiang .chat-input", "今天练腿了吗");
  await page.tap("#win-chat-xiaoqiang .chat-send");
  const mReply = await waitFor(page, () =>
    window.__social.chatHistory("xiaoqiang") >= 2, 12000);
  check("mobile reply (busy, slower)", mReply);
  await page.screenshot({ path: outDir + "/win95-msn-mobile.png" });
  await page.evaluate(() => {
    document.getElementById("win-chat-xiaoqiang").hidden = true;
    document.getElementById("win-msn").hidden = true;
  });
  await clickIcon(page, "Network Neighborhood");
  await page.waitForTimeout(350);
  await page.tap('#net-grid .net-item[data-net-id="muzili"]');
  const mShare = await waitFor(page, () =>
    window.__social.netPath().join("/") === "muzili", 6000);
  check("mobile tap opens share", mShare);
  await page.screenshot({ path: outDir + "/win95-net-mobile.png" });
  await page.evaluate(() => { document.getElementById("win-net").hidden = true; });
  await clickIcon(page, "AOL");
  await page.waitForTimeout(350);
  await page.tap("#aol-signon-btn");
  await page.waitForTimeout(300);
  await page.tap("#aol-offline-go");
  const mAol = await waitFor(page, () => window.__social.aolSignedIn(), 9000);
  check("mobile aol welcome", mAol);
  const overflow2 = await page.evaluate(() =>
    document.documentElement.scrollWidth - window.innerWidth);
  check("mobile aol no overflow", overflow2 <= 1, String(overflow2));
  await page.screenshot({ path: outDir + "/win95-aol-mobile.png" });
  check("mobile no console errors", errors.length === 0, errors.join(" | ").slice(0, 300));
  await ctx.close();
}

await browser.close();
console.log(ok ? "CHECK OK" : "CHECK FAILED: " + fails.join(", "));
process.exit(ok ? 0 : 1);
