(function () {
  "use strict";

  /* ---------- pixel icons (hand-drawn SVG, crisp edges) ---------- */
  function svg(inner) {
    return '<svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">' + inner + "</svg>";
  }
  var ICONS = {
    folder: svg(
      '<path d="M2 6h10l3 4h15v16H2z" fill="#e8b93c" stroke="#000"/>' +
      '<path d="M2 10h28v16H2z" fill="#ffe27a" stroke="#000"/>' +
      '<path d="M3 11h26" stroke="#fff6c8"/><path d="M3 25h26" stroke="#c9962a"/>'
    ),
    computer: svg(
      '<rect x="4" y="3" width="24" height="19" fill="#d8d4c4" stroke="#000"/>' +
      '<rect x="7" y="6" width="18" height="13" fill="#008080" stroke="#000"/>' +
      '<rect x="10" y="9" width="12" height="8" fill="#c0c0c0" stroke="#000"/>' +
      '<rect x="10" y="9" width="12" height="3" fill="#000080"/>' +
      '<rect x="12" y="14" width="3" height="3" fill="#ffe27a" stroke="#000"/>' +
      '<rect x="17" y="14" width="3" height="3" fill="#7ad0ff" stroke="#000"/>' +
      '<rect x="13" y="22" width="6" height="3" fill="#b8b4a4" stroke="#000"/>' +
      '<rect x="7" y="25" width="18" height="3" fill="#d8d4c4" stroke="#000"/>' +
      '<rect x="23" y="20" width="2" height="1" fill="#2a2"/>'
    ),
    recycle: svg(
      '<path d="M7 9h18l-2 19H9z" fill="#e8e8e8" stroke="#000"/>' +
      '<path d="M7 9h18l-.4 4H7.4z" fill="#bdbdbd"/>' +
      '<path d="M12 13v12M16 13v12M20 13v12" stroke="#9a9a9a"/>' +
      '<path d="M5 9l3-4h16l3 4z" fill="#d8d4c4" stroke="#000"/>' +
      '<path d="M13 3h6v3h-6z" fill="#b8b4a4" stroke="#000"/>' +
      '<path d="M16 16l4 5h-3v4h-2v-4h-3z" fill="#1a8a4a" stroke="#064d24"/>'
    ),
    xiaobai: svg(
      '<rect x="6" y="4" width="20" height="18" rx="7" fill="#ffe9d2" stroke="#000"/>' +
      '<path d="M6 11a10 8 0 0 1 20 0l-2-1a14 6 0 0 0-16 0z" fill="#3a2a22"/>' +
      '<circle cx="8" cy="15" r="2" fill="#ffb7a5"/><circle cx="24" cy="15" r="2" fill="#ffb7a5"/>' +
      '<circle cx="12" cy="13" r="2.4" fill="#fff" stroke="#000"/><circle cx="20" cy="13" r="2.4" fill="#fff" stroke="#000"/>' +
      '<circle cx="12.5" cy="13.5" r="1.2" fill="#000"/><circle cx="20.5" cy="13.5" r="1.2" fill="#000"/>' +
      '<rect x="14" y="17" width="4" height="4" fill="#fff" stroke="#000"/><path d="M16 17v4" stroke="#000"/>' +
      '<path d="M7 30l3-8h12l3 8z" fill="#fff" stroke="#000"/>' +
      '<path d="M13 22h6l-3 4z" fill="#ffd9c2" stroke="#000"/>'
    ),
    countdown: svg(
      '<circle cx="16" cy="17" r="12" fill="#fff" stroke="#000" stroke-width="2"/>' +
      '<circle cx="16" cy="17" r="12" fill="none" stroke="#1084d0" stroke-width="3" stroke-dasharray="4 3"/>' +
      '<path d="M16 7v3M16 24v3M6 17h3M23 17h3" stroke="#000" stroke-width="2"/>' +
      '<path d="M16 17V10M16 17l5 3" stroke="#000" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M16 17l-4 6" stroke="#d22" stroke-width="1.6" stroke-linecap="round"/>' +
      '<circle cx="16" cy="17" r="1.8" fill="#000080"/>' +
      '<rect x="13" y="1" width="6" height="4" fill="#c0c0c0" stroke="#000"/>'
    ),
    tetris: svg(
      '<g stroke="#000">' +
      '<rect x="3" y="3" width="8" height="8" fill="#22c3d6"/><rect x="11" y="3" width="8" height="8" fill="#22c3d6"/><rect x="19" y="3" width="8" height="8" fill="#22c3d6"/><rect x="11" y="11" width="8" height="8" fill="#a04fd6"/>' +
      '<rect x="3" y="19" width="8" height="8" fill="#f2c531"/><rect x="11" y="19" width="8" height="8" fill="#f2c531"/><rect x="19" y="11" width="8" height="8" fill="#f2762e"/><rect x="19" y="19" width="8" height="8" fill="#3fae4a"/>' +
      '</g><g fill="rgba(255,255,255,.55)">' +
      '<rect x="4" y="4" width="6" height="2"/><rect x="12" y="4" width="6" height="2"/><rect x="20" y="4" width="6" height="2"/>' +
      '<rect x="12" y="12" width="6" height="2"/><rect x="4" y="20" width="6" height="2"/><rect x="12" y="20" width="6" height="2"/>' +
      '<rect x="20" y="12" width="6" height="2"/><rect x="20" y="20" width="6" height="2"/></g>'
    ),
    flag: svg(
      '<path d="M4 5c4-2 8 1 12 0v9c-4 1-8-2-12 0z" fill="#f25022"/>' +
      '<path d="M18 5c3-1 6 0 10-1v10c-4 1-7 0-10 1z" fill="#7fba00"/>' +
      '<path d="M4 16c4-2 8 1 12 0v9c-4 1-8-2-12 0z" fill="#00a4ef"/>' +
      '<path d="M18 16c3-1 6 0 10-1v10c-4 1-7 0-10 1z" fill="#ffb900"/>'
    ),
    speaker: svg(
      '<path d="M5 12h5l8-7v22l-8-7H5z" fill="#e8e8e8" stroke="#000"/>' +
      '<path d="M21 11a7 7 0 0 1 0 10M24 8a11 11 0 0 1 0 16" fill="none" stroke="#000080" stroke-width="2"/>'
    ),
    github: svg(
      '<circle cx="16" cy="16" r="13" fill="#24292f"/>' +
      '<path d="M10 8l-2-4 6 3M22 8l2-4-6 3" fill="#24292f"/>' +
      '<circle cx="12" cy="15" r="1.8" fill="#fff"/><circle cx="20" cy="15" r="1.8" fill="#fff"/>' +
      '<path d="M12 22c2 2 6 2 8 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>'
    ),
  };
  document.querySelectorAll("[data-icon]").forEach(function (el) {
    el.innerHTML = ICONS[el.getAttribute("data-icon")] || "";
  });

  var APPS = window.APPS || [];
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- app cards ---------- */
  var grid = $("grid");
  APPS.forEach(function (app, i) {
    var a = document.createElement("a");
    a.className = "card";
    a.href = app.href;
    a.innerHTML =
      '<span class="frame"><img src="' + app.img + '" alt="" width="1200" height="900"' +
      (i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + "></span>" +
      '<span class="row">' + (ICONS[app.icon] || "") +
      '<span class="name">' + app.name + '</span>' +
      '<span class="go">' + app.action + "</span></span>";
    a.addEventListener("pointerenter", function () { $("status-sel").textContent = app.name; });
    a.addEventListener("focus", function () { $("status-sel").textContent = app.name; });
    grid.appendChild(a);
  });
  $("status-count").textContent = APPS.length + " object(s)";

  /* ---------- desktop icons ---------- */
  var icons = $("icons");
  function dicon(icon, label, href, onClick) {
    var el = document.createElement(href ? "a" : "button");
    el.className = "dicon";
    if (href) el.href = href;
    else el.type = "button";
    el.innerHTML = ICONS[icon] + '<span class="lbl">' + label + "</span>";
    if (onClick) el.addEventListener("click", onClick);
    icons.appendChild(el);
    return el;
  }
  dicon("computer", "My Computer", null, function () { openMain(); });
  APPS.forEach(function (app) { dicon(app.icon, app.name, app.href); });
  dicon("recycle", "Recycle Bin", null, function () {
    openSmall("Recycle Bin", "recycle", "Empty.", false);
  });

  /* ---------- File menu + Start menu ---------- */
  var fileMenu = $("menu-file");
  APPS.forEach(function (app) {
    var a = document.createElement("a");
    a.href = app.href;
    a.setAttribute("role", "menuitem");
    a.innerHTML = ICONS[app.icon] + "<span>" + app.name + "</span>";
    fileMenu.appendChild(a);
  });
  fileMenu.insertAdjacentHTML("beforeend", '<div class="menu-sep"></div>');
  var gh = document.createElement("a");
  gh.href = "https://github.com/xiaomonsteer";
  gh.setAttribute("role", "menuitem");
  gh.innerHTML = ICONS.github + "<span>GitHub</span>";
  fileMenu.appendChild(gh);

  var startItems = $("start-items");
  APPS.forEach(function (app) {
    var a = document.createElement("a");
    a.href = app.href;
    a.innerHTML = ICONS[app.icon] + "<span>" + app.name + "</span>";
    startItems.appendChild(a);
  });
  startItems.insertAdjacentHTML("beforeend", '<div class="menu-sep"></div>');
  var gh2 = document.createElement("a");
  gh2.href = "https://github.com/xiaomonsteer";
  gh2.innerHTML = ICONS.github + "<span>GitHub</span>";
  startItems.appendChild(gh2);
  var myc = document.createElement("button");
  myc.type = "button";
  myc.innerHTML = ICONS.computer + "<span>My Computer</span>";
  myc.addEventListener("click", function () { closeStart(); openMain(); });
  startItems.appendChild(myc);

  /* ---------- menus open/close ---------- */
  var menuBtns = Array.prototype.slice.call(document.querySelectorAll(".menu-btn"));
  function closeMenus() {
    menuBtns.forEach(function (b) {
      b.setAttribute("aria-expanded", "false");
      b.nextElementSibling.classList.remove("open");
    });
  }
  menuBtns.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var was = btn.getAttribute("aria-expanded") === "true";
      closeMenus();
      if (!was) {
        btn.setAttribute("aria-expanded", "true");
        btn.nextElementSibling.classList.add("open");
      }
    });
    btn.addEventListener("pointerenter", function () {
      if (menuBtns.some(function (b) { return b.getAttribute("aria-expanded") === "true"; })) btn.click();
    });
  });
  document.querySelectorAll("[data-view]").forEach(function (b) {
    b.addEventListener("click", function () {
      grid.classList.toggle("small", b.getAttribute("data-view") === "small");
      closeMenus();
    });
  });
  $("menu-about").addEventListener("click", function () {
    closeMenus();
    openSmall("About", "computer", "xiaomonsteer", true);
  });

  /* ---------- start menu ---------- */
  var startBtn = $("start-btn"), startMenu = $("startmenu");
  function closeStart() {
    startMenu.hidden = true;
    startBtn.classList.remove("open");
    startBtn.setAttribute("aria-expanded", "false");
  }
  startBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    var open = startMenu.hidden;
    closeStart();
    if (open) {
      startMenu.hidden = false;
      startBtn.classList.add("open");
      startBtn.setAttribute("aria-expanded", "true");
    }
  });
  document.addEventListener("click", function (e) {
    if (!startMenu.contains(e.target)) closeStart();
    if (!e.target.closest(".menubar")) closeMenus();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeStart(); closeMenus(); }
  });

  /* ---------- main window state ---------- */
  var win = $("win-main"), taskBtn = $("task-main");
  function syncTask() {
    var hidden = win.classList.contains("minimized") || win.hidden;
    taskBtn.hidden = !!win.hidden;
    taskBtn.classList.toggle("active", !hidden);
  }
  function openMain() {
    win.hidden = false;
    win.classList.remove("minimized");
    win.classList.remove("inactive");
    syncTask();
  }
  win.querySelector('[data-win="min"]').addEventListener("click", function () {
    win.classList.add("minimized"); syncTask();
  });
  win.querySelector('[data-win="close"]').addEventListener("click", function () {
    win.hidden = true; syncTask();
  });
  var maxBtn = win.querySelector('[data-win="max"]');
  function toggleMax() {
    var max = win.classList.toggle("maximized");
    maxBtn.setAttribute("aria-label", max ? "Restore" : "Maximize");
    if (max) { win.style.left = win.style.top = ""; }
  }
  maxBtn.addEventListener("click", toggleMax);
  win.querySelector(".titlebar").addEventListener("dblclick", function (e) {
    if (!e.target.closest("button")) toggleMax();
  });
  taskBtn.addEventListener("click", function () {
    if (win.classList.contains("minimized")) openMain();
    else { win.classList.add("minimized"); syncTask(); }
  });
  syncTask();

  /* ---------- small window ---------- */
  var small = $("win-small");
  function openSmall(title, icon, text, showLink) {
    $("small-title").textContent = title;
    small.setAttribute("aria-label", title);
    $("small-ico").innerHTML = ICONS[icon];
    $("small-text").textContent = text;
    $("small-link").style.display = showLink ? "" : "none";
    small.hidden = false;
    win.classList.add("inactive");
  }
  small.querySelectorAll('[data-small="close"]').forEach(function (b) {
    b.addEventListener("click", function () {
      small.hidden = true;
      win.classList.remove("inactive");
    });
  });

  /* ---------- drag windows by titlebar ---------- */
  document.querySelectorAll(".window").forEach(function (w) {
    var bar = w.querySelector("[data-drag]");
    bar.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button") || w.classList.contains("maximized")) return;
      var r = w.getBoundingClientRect();
      var dx = e.clientX - r.left, dy = e.clientY - r.top;
      w.style.transform = "none";
      w.style.left = r.left + "px";
      w.style.top = r.top + "px";
      bar.setPointerCapture(e.pointerId);
      function move(ev) {
        var x = Math.min(Math.max(ev.clientX - dx, -r.width + 90), window.innerWidth - 60);
        var y = Math.min(Math.max(ev.clientY - dy, 0), window.innerHeight - 70);
        w.style.left = x + "px";
        w.style.top = y + "px";
      }
      function up() {
        bar.removeEventListener("pointermove", move);
        bar.removeEventListener("pointerup", up);
        bar.removeEventListener("pointercancel", up);
      }
      bar.addEventListener("pointermove", move);
      bar.addEventListener("pointerup", up);
      bar.addEventListener("pointercancel", up);
    });
  });

  /* ---------- clock ---------- */
  var clock = $("clock");
  function tick() {
    var d = new Date();
    var h = d.getHours(), m = String(d.getMinutes()).padStart(2, "0");
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    clock.textContent = h + ":" + m + " " + ap;
    clock.dateTime = d.toISOString();
  }
  tick();
  setInterval(tick, 10000);
})();
