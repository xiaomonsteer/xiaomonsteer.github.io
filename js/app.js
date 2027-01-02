(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };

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
    calculator: svg(
      '<rect x="6" y="2" width="20" height="28" fill="#d8d4c4" stroke="#000"/>' +
      '<rect x="9" y="5" width="14" height="6" fill="#e8f4e4" stroke="#000"/>' +
      '<path d="M12 8h8" stroke="#2a6a2a" stroke-width="2"/>' +
      '<g stroke="#000">' +
      '<rect x="9" y="14" width="4" height="3" fill="#d22"/><rect x="14" y="14" width="4" height="3" fill="#fff"/><rect x="19" y="14" width="4" height="3" fill="#fff"/>' +
      '<rect x="9" y="18" width="4" height="3" fill="#fff"/><rect x="14" y="18" width="4" height="3" fill="#fff"/><rect x="19" y="18" width="4" height="3" fill="#1084d0"/>' +
      '<rect x="9" y="22" width="4" height="3" fill="#fff"/><rect x="14" y="22" width="4" height="3" fill="#fff"/><rect x="19" y="22" width="4" height="3" fill="#1084d0"/>' +
      '<rect x="9" y="26" width="9" height="3" fill="#fff"/><rect x="19" y="26" width="4" height="3" fill="#d22"/></g>'
    ),
    notepad: svg(
      '<path d="M7 2h14l5 5v23H7z" fill="#fff" stroke="#000"/>' +
      '<path d="M21 2v5h5" fill="#d8d4c4" stroke="#000"/>' +
      '<rect x="7" y="2" width="14" height="5" fill="#1084d0"/>' +
      '<path d="M10 12h13M10 16h13M10 20h9M10 24h11" stroke="#7aa7d9" stroke-width="2"/>' +
      '<path d="M22 30l-1-6 5-5 2 2-5 5z" fill="#f2c531" stroke="#000"/>'
    ),
    mine: svg(
      '<g stroke="#000" stroke-width="2.4" stroke-linecap="round">' +
      '<path d="M16 3v26M3 16h26M7 7l18 18M25 7L7 25"/></g>' +
      '<circle cx="16" cy="16" r="9" fill="#222" stroke="#000"/>' +
      '<circle cx="12.5" cy="12.5" r="2.6" fill="#fff"/>' +
      '<circle cx="12" cy="12" r="1.2" fill="#eee"/>'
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
  document.querySelectorAll("span[data-icon]").forEach(function (el) {
    el.innerHTML = ICONS[el.getAttribute("data-icon")] || "";
  });

  var APPS = window.APPS || [];

  /* ================= window manager ================= */
  var wins = {};       // id -> {el, taskBtn, opened, prevRect}
  var zTop = 10, activeId = null, cascadeN = 0;
  var taskBtns = $("task-btns");

  function isActive(id) { return activeId === id; }
  function syncWM() {
    Object.keys(wins).forEach(function (id) {
      var w = wins[id];
      var visible = !w.el.hidden && !w.el.classList.contains("minimized");
      w.el.classList.toggle("inactive", !(visible && activeId === id));
      w.taskBtn.hidden = !!w.el.hidden;
      w.taskBtn.classList.toggle("active", visible && activeId === id);
    });
  }
  function focusWin(id) {
    var w = wins[id];
    if (!w || w.el.hidden || w.el.classList.contains("minimized")) return;
    activeId = id;
    w.el.style.zIndex = ++zTop;
    syncWM();
  }
  function focusTopmost() {
    var best = null, bestZ = -1;
    Object.keys(wins).forEach(function (id) {
      var w = wins[id];
      if (!w.el.hidden && !w.el.classList.contains("minimized")) {
        var z = parseInt(w.el.style.zIndex || "10", 10);
        if (z > bestZ) { bestZ = z; best = id; }
      }
    });
    activeId = best;
    syncWM();
  }
  function openWin(id) {
    var w = wins[id];
    if (!w) return;
    var first = !w.opened;
    w.opened = true;
    w.el.hidden = false;
    w.el.classList.remove("minimized");
    if (first && w.el.hasAttribute("data-cascade") && window.innerWidth > 720) {
      var off = (cascadeN++ % 4) * 30;
      var r = w.el.getBoundingClientRect();
      w.el.style.transform = "none";
      w.el.style.left = Math.max(96, r.left + off) + "px";
      w.el.style.top = Math.max(8, r.top + off) + "px";
    }
    focusWin(id);
    if (w.onOpen) w.onOpen();
  }
  function closeWin(id) {
    var w = wins[id];
    w.el.hidden = true;
    w.el.classList.remove("minimized");
    if (activeId === id) focusTopmost(); else syncWM();
  }
  function minimizeWin(id) {
    wins[id].el.classList.add("minimized");
    if (activeId === id) focusTopmost(); else syncWM();
  }
  function toggleMax(id) {
    var w = wins[id], el = w.el;
    var btn = el.querySelector('[data-wm="max"]');
    if (el.classList.contains("maximized")) {
      el.classList.remove("maximized");
      if (w.prevRect) {
        el.style.left = w.prevRect.left; el.style.top = w.prevRect.top;
        el.style.width = w.prevRect.width; el.style.height = w.prevRect.height;
        el.style.transform = w.prevRect.transform;
      }
      if (btn) btn.setAttribute("aria-label", "Maximize");
    } else {
      w.prevRect = {
        left: el.style.left, top: el.style.top,
        width: el.style.width, height: el.style.height,
        transform: el.style.transform,
      };
      el.classList.add("maximized");
      if (btn) btn.setAttribute("aria-label", "Restore");
    }
    focusWin(id);
  }
  function setWinTitle(id, title, icon) {
    var w = wins[id];
    if (!w) return;
    if (title) {
      w.el.setAttribute("data-title", title);
      w.taskBtn.querySelector(".task-label").textContent = title;
    }
    if (icon) w.taskBtn.querySelector(".task-ico").innerHTML = ICONS[icon] || "";
  }

  function registerWin(id, opts) {
    opts = opts || {};
    var el = $(id);
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "task-btn";
    btn.id = "task-" + id.replace("win-", "");
    btn.innerHTML = '<span class="task-ico">' + (ICONS[el.getAttribute("data-icon")] || "") +
      '</span><span class="task-label">' + el.getAttribute("data-title") + "</span>";
    btn.addEventListener("click", function () {
      if (el.classList.contains("minimized")) openWin(id);
      else if (activeId === id) minimizeWin(id);
      else focusWin(id);
    });
    taskBtns.appendChild(btn);
    wins[id] = { el: el, taskBtn: btn, opened: !el.hidden, onOpen: opts.onOpen, prevRect: null };

    el.addEventListener("pointerdown", function () { focusWin(id); }, true);
    el.querySelectorAll("[data-wm]").forEach(function (b) {
      b.addEventListener("click", function () {
        var act = b.getAttribute("data-wm");
        if (act === "min") minimizeWin(id);
        else if (act === "max") toggleMax(id);
        else if (act === "close") closeWin(id);
      });
    });
    var bar = el.querySelector("[data-drag]");
    bar.addEventListener("dblclick", function (e) {
      if (!e.target.closest("button")) toggleMax(id);
    });
    bar.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button") || el.classList.contains("maximized")) return;
      var r = el.getBoundingClientRect();
      var dx = e.clientX - r.left, dy = e.clientY - r.top;
      el.style.transform = "none";
      el.style.left = r.left + "px";
      el.style.top = r.top + "px";
      try { bar.setPointerCapture(e.pointerId); } catch (err) {}
      function move(ev) {
        var x = Math.min(Math.max(ev.clientX - dx, -r.width + 90), window.innerWidth - 60);
        var y = Math.min(Math.max(ev.clientY - dy, 0), window.innerHeight - 70);
        el.style.left = x + "px";
        el.style.top = y + "px";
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
    if (opts.resizable) {
      ["e", "s", "se"].forEach(function (dir) {
        var h = document.createElement("div");
        h.className = "rz rz-" + dir;
        h.setAttribute("aria-hidden", "true");
        el.appendChild(h);
        h.addEventListener("pointerdown", function (e) {
          if (el.classList.contains("maximized")) return;
          e.preventDefault();
          focusWin(id);
          var r = el.getBoundingClientRect();
          var sx = e.clientX, sy = e.clientY;
          el.style.transform = "none";
          el.style.left = r.left + "px";
          el.style.top = r.top + "px";
          try { h.setPointerCapture(e.pointerId); } catch (err) {}
          function move(ev) {
            if (dir.indexOf("e") >= 0)
              el.style.width = Math.max(opts.minW || 300, Math.min(r.width + ev.clientX - sx, window.innerWidth - r.left)) + "px";
            if (dir.indexOf("s") >= 0)
              el.style.height = Math.max(opts.minH || 240, Math.min(r.height + ev.clientY - sy, window.innerHeight - 40 - r.top)) + "px";
          }
          function up() {
            h.removeEventListener("pointermove", move);
            h.removeEventListener("pointerup", up);
            h.removeEventListener("pointercancel", up);
          }
          h.addEventListener("pointermove", move);
          h.addEventListener("pointerup", up);
          h.addEventListener("pointercancel", up);
        });
      });
    }
  }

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
  dicon("computer", "My Computer", null, function () { openWin("win-main"); });
  APPS.forEach(function (app) { dicon(app.icon, app.name, app.href); });
  dicon("calculator", "Calculator", null, function () { openWin("win-calc"); });
  dicon("notepad", "Notepad", null, function () { openWin("win-note"); });
  dicon("mine", "Minesweeper", null, function () { openWin("win-mine"); });
  dicon("recycle", "Recycle Bin", null, function () {
    openSmall("Recycle Bin", "recycle", "Empty.", false);
  });

  /* ---------- menus: File / Start ---------- */
  function menuLink(parent, icon, label, href) {
    var a = document.createElement("a");
    a.href = href;
    a.setAttribute("role", "menuitem");
    a.innerHTML = ICONS[icon] + "<span>" + label + "</span>";
    parent.appendChild(a);
    return a;
  }
  function menuBtn(parent, icon, label, onClick) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "menuitem");
    b.innerHTML = ICONS[icon] + "<span>" + label + "</span>";
    b.addEventListener("click", onClick);
    parent.appendChild(b);
    return b;
  }
  var fileMenu = $("menu-file");
  APPS.forEach(function (app) { menuLink(fileMenu, app.icon, app.name, app.href); });
  fileMenu.insertAdjacentHTML("beforeend", '<div class="menu-sep"></div>');
  menuBtn(fileMenu, "calculator", "Calculator", function () { openWin("win-calc"); });
  menuBtn(fileMenu, "notepad", "Notepad", function () { openWin("win-note"); });
  menuBtn(fileMenu, "mine", "Minesweeper", function () { openWin("win-mine"); });
  fileMenu.insertAdjacentHTML("beforeend", '<div class="menu-sep"></div>');
  menuLink(fileMenu, "github", "GitHub", "https://github.com/xiaomonsteer");

  var startItems = $("start-items");
  APPS.forEach(function (app) { menuLink(startItems, app.icon, app.name, app.href); });
  startItems.insertAdjacentHTML("beforeend", '<div class="menu-sep"></div>');
  menuBtn(startItems, "calculator", "Calculator", function () { closeStart(); openWin("win-calc"); });
  menuBtn(startItems, "notepad", "Notepad", function () { closeStart(); openWin("win-note"); });
  menuBtn(startItems, "mine", "Minesweeper", function () { closeStart(); openWin("win-mine"); });
  menuLink(startItems, "github", "GitHub", "https://github.com/xiaomonsteer");
  menuBtn(startItems, "computer", "My Computer", function () { closeStart(); openWin("win-main"); });

  /* ---------- menu open/close (all windows) ---------- */
  var menuBtns = Array.prototype.slice.call(document.querySelectorAll(".menu-btn"));
  function anyMenuOpen() {
    return menuBtns.some(function (b) { return b.getAttribute("aria-expanded") === "true"; });
  }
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
      if (anyMenuOpen()) btn.click();
    });
  });
  document.querySelectorAll("[data-view]").forEach(function (b) {
    b.addEventListener("click", function () {
      grid.classList.toggle("small", b.getAttribute("data-view") === "small");
    });
  });
  $("menu-about").addEventListener("click", function () {
    openSmall("About", "computer", "xiaomonsteer", true);
  });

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
    else if (e.target.closest(".menu-pop")) setTimeout(closeMenus, 0);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && (anyMenuOpen() || !startMenu.hidden)) {
      closeStart(); closeMenus();
      e.stopPropagation();
    }
  }, true);
  // Click bare desktop: no window is active (gray title bars).
  $("desktop").addEventListener("pointerdown", function (e) {
    if (e.target === $("desktop") || e.target === icons) {
      activeId = null;
      syncWM();
    }
  });

  /* ---------- small window ---------- */
  function openSmall(title, icon, text, showLink) {
    $("small-title").textContent = title;
    $("win-small").setAttribute("aria-label", title);
    $("small-title-ico").innerHTML = ICONS[icon];
    $("small-ico").innerHTML = ICONS[icon];
    $("small-text").textContent = text;
    $("small-link").style.display = showLink ? "" : "none";
    setWinTitle("win-small", title, icon);
    openWin("win-small");
  }

  /* ================= Calculator ================= */
  var Calc = window.CalcEngine;
  var calcWin = $("win-calc");
  var calc = {
    expr: "", evaluated: false, error: "", ans: null,
    memory: 0, history: [], mode: "std", showHist: false,
    deg: true, inv: false,
  };
  try {
    var savedCalc = JSON.parse(localStorage.getItem("xms.calc") || "null");
    if (savedCalc) {
      calc.mode = savedCalc.mode === "sci" ? "sci" : "std";
      calc.showHist = !!savedCalc.showHist;
      calc.deg = savedCalc.deg !== false;
      calc.memory = +savedCalc.memory || 0;
      if (Array.isArray(savedCalc.history)) calc.history = savedCalc.history.slice(0, 40);
    }
  } catch (e) {}
  function persistCalc() {
    try {
      localStorage.setItem("xms.calc", JSON.stringify({
        mode: calc.mode, showHist: calc.showHist, deg: calc.deg,
        memory: calc.memory, history: calc.history.slice(0, 40),
      }));
    } catch (e) {}
  }
  function prettyExpr(s) {
    return s.replace(/\*/g, "×").replace(/\//g, "÷").replace(/-/g, "−")
      .replace(/pi/g, "π").replace(/sqrt\(/g, "√(")
      .replace(/asin\(/g, "sin⁻¹(").replace(/acos\(/g, "cos⁻¹(").replace(/atan\(/g, "tan⁻¹(");
  }
  function rawNum(v) {
    // plain machine-readable form for chaining / copy
    return String(Number(v.toPrecision(15)));
  }
  function currentValue() {
    if (calc.evaluated && calc.ans !== null) return calc.ans;
    if (!calc.expr) return 0;
    return Calc.evaluate(calc.expr, { deg: calc.deg });
  }
  function renderCalc() {
    var exprEl = $("calc-expr"), resEl = $("calc-result");
    $("calc-mem").textContent = calc.memory !== 0 ? "M" : "";
    $("calc-deg").textContent = calc.mode === "sci" ? (calc.deg ? "DEG" : "RAD") : "";
    resEl.classList.toggle("err", !!calc.error);
    if (calc.error) {
      exprEl.textContent = prettyExpr(calc.expr);
      resEl.textContent = calc.error;
      return;
    }
    if (calc.evaluated) {
      exprEl.textContent = prettyExpr(calc.expr) + " =";
      resEl.textContent = Calc.formatNumber(calc.ans);
      return;
    }
    exprEl.textContent = prettyExpr(calc.expr);
    if (!calc.expr) { resEl.textContent = "0"; return; }
    try {
      resEl.textContent = Calc.formatNumber(Calc.evaluate(calc.expr, { deg: calc.deg }));
    } catch (e) {
      var m = /(\d+\.?\d*|\.\d+)$/.exec(calc.expr);
      resEl.textContent = m ? Calc.formatNumber(parseFloat(m[0])) : "0";
    }
  }
  function renderHistory() {
    var list = $("hist-list");
    list.innerHTML = "";
    if (!calc.history.length) {
      list.innerHTML = '<div class="hist-empty">No history</div>';
      return;
    }
    calc.history.forEach(function (h) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "hist-item";
      b.innerHTML = '<span class="he"></span><span class="hr"></span>';
      b.querySelector(".he").textContent = prettyExpr(h.expr) + " =";
      b.querySelector(".hr").textContent = Calc.formatNumber(h.result);
      b.addEventListener("click", function () {
        calc.expr = rawNum(h.result);
        calc.evaluated = false; calc.error = "";
        renderCalc();
      });
      list.appendChild(b);
    });
  }
  function syncCalcMode() {
    calcWin.classList.toggle("sci", calc.mode === "sci");
    calcWin.classList.toggle("hist", calc.showHist);
    document.querySelector('[data-check="std"]').textContent = calc.mode === "std" ? "✓" : "";
    document.querySelector('[data-check="sci"]').textContent = calc.mode === "sci" ? "✓" : "";
    document.querySelector('[data-check="hist"]').textContent = calc.showHist ? "✓" : "";
    renderCalc();
  }
  var CHUNK = /(asin\(|acos\(|atan\(|sin\(|cos\(|tan\(|ln\(|log\(|sqrt\(|abs\(|pi|\d+\.?\d*|\.\d+|.)$/;
  function calcInsert(tok, kind) {
    // kind: "num" digit/dot/const, "fn" function/open, "op", "post" postfix
    if (calc.error) { calc.expr = ""; calc.error = ""; calc.evaluated = false; }
    if (calc.evaluated) {
      if (kind === "op" || kind === "post") calc.expr = rawNum(calc.ans);
      else calc.expr = "";
      calc.evaluated = false;
    }
    if (kind === "op") {
      if (!calc.expr) {
        if (tok === "-") calc.expr = "-";
        renderCalc(); return;
      }
      if (/[+\-*/^(]$/.test(calc.expr)) {
        if (tok === "-" && !calc.expr.endsWith("-")) calc.expr += tok;
        else calc.expr = calc.expr.slice(0, -1) + tok;
      } else calc.expr += tok;
    } else if (kind === "post") {
      if (/[\d)!%]$/.test(calc.expr) || calc.expr.endsWith("pi") || calc.expr.endsWith("e"))
        calc.expr += tok;
    } else if (tok === ")") {
      var open = (calc.expr.match(/\(/g) || []).length;
      var shut = (calc.expr.match(/\)/g) || []).length;
      if (open > shut && /[\d)!%]$/.test(calc.expr)) calc.expr += tok;
    } else if (tok === ".") {
      var tail = /(\d*\.?\d*)$/.exec(calc.expr)[1];
      if (tail.indexOf(".") < 0) calc.expr += /[\d]$/.test(calc.expr) ? "." : "0.";
    } else {
      calc.expr += tok;
    }
    renderCalc();
  }
  function calcEquals() {
    if (!calc.expr || calc.error) return;
    var expr = calc.expr;
    // auto-close open parens, Win95-style forgiving
    var open = (expr.match(/\(/g) || []).length - (expr.match(/\)/g) || []).length;
    while (open-- > 0) expr += ")";
    try {
      var v = Calc.evaluate(expr, { deg: calc.deg });
      calc.ans = v;
      calc.expr = expr;
      calc.evaluated = true;
      calc.error = "";
      calc.history.unshift({ expr: expr, result: v });
      calc.history = calc.history.slice(0, 40);
      renderHistory();
      persistCalc();
    } catch (e) {
      calc.error = e.message || "Error";
    }
    renderCalc();
  }
  function calcClear(all) {
    if (all) { calc.expr = ""; calc.evaluated = false; }
    else if (calc.evaluated || calc.error) { calc.expr = ""; calc.evaluated = false; }
    else calc.expr = calc.expr.replace(CHUNK, "");
    calc.error = "";
    renderCalc();
  }
  function calcBack() {
    if (calc.evaluated || calc.error) { calcClear(true); return; }
    var m = /(asin\(|acos\(|atan\(|sin\(|cos\(|tan\(|ln\(|log\(|sqrt\(|abs\(|pi)$/.exec(calc.expr);
    calc.expr = m ? calc.expr.slice(0, -m[0].length) : calc.expr.slice(0, -1);
    renderCalc();
  }
  function calcNegate() {
    if (calc.error) return;
    if (calc.evaluated) {
      calc.ans = -calc.ans;
      calc.expr = rawNum(calc.ans);
      calc.evaluated = false;
      renderCalc(); return;
    }
    var m = /(\d+\.?\d*|\.\d+)$/.exec(calc.expr);
    if (m) {
      var before = calc.expr.slice(0, -m[0].length);
      if (before.endsWith("-") && (before.length === 1 || /[+\-*/^(]$/.test(before.slice(0, -1))))
        calc.expr = before.slice(0, -1) + m[0];
      else calc.expr = before + "-" + m[0];
    } else if (calc.expr) {
      calc.expr = calc.expr.startsWith("-(") && calc.expr.endsWith(")")
        ? calc.expr.slice(2, -1) : "-(" + calc.expr + ")";
    } else calc.expr = "-";
    renderCalc();
  }
  function calcReciprocal() {
    if (calc.error) return;
    var base = calc.evaluated ? rawNum(calc.ans) : calc.expr;
    if (!base) return;
    calc.expr = "1/(" + base + ")";
    calc.evaluated = false;
    calcEquals();
  }
  function calcMemory(act) {
    try {
      if (act === "MC") calc.memory = 0;
      else if (act === "MR") {
        if (calc.evaluated || calc.error) { calc.expr = ""; calc.evaluated = false; calc.error = ""; }
        calc.expr += rawNum(calc.memory);
      }
      else if (act === "MS") calc.memory = currentValue();
      else if (act === "M+") calc.memory += currentValue();
      else if (act === "M-") calc.memory -= currentValue();
    } catch (e) { calc.error = e.message; }
    persistCalc();
    renderCalc();
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText)
      return navigator.clipboard.writeText(text).catch(function () {});
    var ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    ta.remove();
    return Promise.resolve();
  }
  function calcCopy() {
    try { copyText(rawNum(currentValue())); } catch (e) {}
  }
  function calcPaste() {
    if (!navigator.clipboard || !navigator.clipboard.readText) return;
    navigator.clipboard.readText().then(function (t) {
      var clean = String(t || "").replace(/[^0-9.+\-*/^()!%a-zπ√×÷ ]/gi, "").trim();
      if (!clean) return;
      calc.expr = clean.replace(/×/g, "*").replace(/÷/g, "/").replace(/π/g, "pi").replace(/√/g, "sqrt");
      calc.evaluated = false; calc.error = "";
      renderCalc();
    }).catch(function () {});
  }

  // keypad construction
  function makeKey(parent, label, cls, onPress, keyId) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "btn95 key " + (cls || "");
    b.textContent = label;
    if (keyId) b.setAttribute("data-key", keyId);
    b.addEventListener("click", function () { onPress(); });
    parent.appendChild(b);
    return b;
  }
  var stdPad = $("calc-std"), sciPad = $("calc-sci");
  ["MC", "MR", "MS", "M+", "M-"].forEach(function (m) {
    makeKey(stdPad, m, "mem", function () { calcMemory(m); });
  });
  makeKey(stdPad, "⌫", "op", calcBack, "Backspace");
  makeKey(stdPad, "CE", "op", function () { calcClear(false); }, "Delete");
  makeKey(stdPad, "C", "op", function () { calcClear(true); }, "Escape");
  makeKey(stdPad, "(", "fn", function () { calcInsert("(", "fn"); }, "(");
  makeKey(stdPad, ")", "fn", function () { calcInsert(")", "fn"); }, ")");
  var stdRows = [
    ["7", "8", "9", "÷", "%"],
    ["4", "5", "6", "×", "√"],
    ["1", "2", "3", "−", "1/x"],
    ["±", "0", ".", "+", "="],
  ];
  stdRows.forEach(function (row) {
    row.forEach(function (label) {
      if (/^\d$/.test(label))
        makeKey(stdPad, label, "num", function () { calcInsert(label, "num"); }, label);
      else if (label === ".")
        makeKey(stdPad, label, "num", function () { calcInsert(".", "num"); }, ".");
      else if (label === "÷")
        makeKey(stdPad, label, "op", function () { calcInsert("/", "op"); }, "/");
      else if (label === "×")
        makeKey(stdPad, label, "op", function () { calcInsert("*", "op"); }, "*");
      else if (label === "−")
        makeKey(stdPad, label, "op", function () { calcInsert("-", "op"); }, "-");
      else if (label === "+")
        makeKey(stdPad, label, "op", function () { calcInsert("+", "op"); }, "+");
      else if (label === "%")
        makeKey(stdPad, label, "fn", function () { calcInsert("%", "post"); }, "%");
      else if (label === "√")
        makeKey(stdPad, label, "fn", function () { calcInsert("sqrt(", "fn"); });
      else if (label === "1/x")
        makeKey(stdPad, label, "fn", calcReciprocal);
      else if (label === "±")
        makeKey(stdPad, label, "fn", calcNegate);
      else if (label === "=")
        makeKey(stdPad, label, "eq", calcEquals, "Enter");
    });
  });
  // scientific pad; Inv swaps trig/log labels
  var invKeys = [];
  function sciKey(label, invLabel, fn, invFn) {
    var b = makeKey(sciPad, label, "fn", function () {
      (calc.inv && invFn ? invFn : fn)();
    });
    if (invLabel) invKeys.push({ b: b, label: label, invLabel: invLabel });
    return b;
  }
  var degKey = makeKey(sciPad, calc.deg ? "Deg" : "Rad", "fn", function () {
    calc.deg = !calc.deg;
    degKey.textContent = calc.deg ? "Deg" : "Rad";
    persistCalc(); renderCalc();
  });
  var invKey = makeKey(sciPad, "Inv", "fn", function () {
    calc.inv = !calc.inv;
    invKey.classList.toggle("on", calc.inv);
    invKeys.forEach(function (k) { k.b.textContent = calc.inv ? k.invLabel : k.label; });
  });
  makeKey(sciPad, "π", "fn", function () { calcInsert("pi", "num"); });
  makeKey(sciPad, "e", "fn", function () { calcInsert("e", "num"); });
  sciKey("sin", "sin⁻¹", function () { calcInsert("sin(", "fn"); }, function () { calcInsert("asin(", "fn"); });
  sciKey("cos", "cos⁻¹", function () { calcInsert("cos(", "fn"); }, function () { calcInsert("acos(", "fn"); });
  sciKey("tan", "tan⁻¹", function () { calcInsert("tan(", "fn"); }, function () { calcInsert("atan(", "fn"); });
  sciKey("ln", "eˣ", function () { calcInsert("ln(", "fn"); }, function () { calcInsert("e^(", "fn"); });
  sciKey("log", "10ˣ", function () { calcInsert("log(", "fn"); }, function () { calcInsert("10^(", "fn"); });
  makeKey(sciPad, "x²", "fn", function () { calcInsert("^2", "post"); });
  makeKey(sciPad, "x^y", "fn", function () { calcInsert("^", "op"); }, "^");
  makeKey(sciPad, "n!", "fn", function () { calcInsert("!", "post"); }, "!");
  makeKey(sciPad, "(", "fn", function () { calcInsert("(", "fn"); });
  makeKey(sciPad, ")", "fn", function () { calcInsert(")", "fn"); });
  makeKey(sciPad, "abs", "fn", function () { calcInsert("abs(", "fn"); });
  makeKey(sciPad, "Ans", "fn", function () {
    if (calc.ans !== null) calcInsert(rawNum(calc.ans), "num");
  });
  makeKey(sciPad, "Rand", "fn", function () {
    calcInsert(String(Math.random().toFixed(6)), "num");
  });
  makeKey(sciPad, "Copy", "fn", calcCopy);
  makeKey(sciPad, "eˣ", "fn", function () { calcInsert("e^(", "fn"); });
  makeKey(sciPad, "10ˣ", "fn", function () { calcInsert("10^(", "fn"); });

  document.querySelectorAll("[data-calc]").forEach(function (b) {
    b.addEventListener("click", function () {
      var act = b.getAttribute("data-calc");
      if (act === "mode-std") { calc.mode = "std"; }
      else if (act === "mode-sci") { calc.mode = "sci"; calc.showHist = true; }
      else if (act === "history") { calc.showHist = !calc.showHist; }
      else if (act === "copy") { calcCopy(); return; }
      else if (act === "paste") { calcPaste(); return; }
      else if (act === "clear-history") {
        calc.history = []; renderHistory(); persistCalc(); return;
      }
      else if (act === "about") {
        openSmall("About", "calculator", "Calculator\nKeys work too.", false);
        return;
      }
      persistCalc();
      syncCalcMode();
    });
  });

  // keyboard: only while Calculator is the active window
  document.addEventListener("keydown", function (e) {
    if (!isActive("win-calc")) return;
    var t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT")) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "c") { calcCopy(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "v") { calcPaste(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key;
    var handled = true;
    if (/^\d$/.test(k)) calcInsert(k, "num");
    else if (k === ".") calcInsert(".", "num");
    else if (k === "+" || k === "-" || k === "*" || k === "/" || k === "^") calcInsert(k, "op");
    else if (k === "(") calcInsert("(", "fn");
    else if (k === ")") calcInsert(")", "fn");
    else if (k === "%" || k === "!") calcInsert(k, "post");
    else if (/^[a-z]$/i.test(k)) calcInsert(k.toLowerCase(), "fn");
    else if (k === "Enter" || k === "=") calcEquals();
    else if (k === "Backspace") calcBack();
    else if (k === "Delete") calcClear(false);
    else if (k === "Escape") { if (!anyMenuOpen()) calcClear(true); }
    else handled = false;
    if (handled) {
      e.preventDefault();
      var btn = calcWin.querySelector('[data-key="' + (k === "=" ? "Enter" : k) + '"]');
      if (btn) {
        btn.classList.add("pressed");
        setTimeout(function () { btn.classList.remove("pressed"); }, 110);
      }
    }
  });
  renderHistory();
  syncCalcMode();

  /* ================= Notepad ================= */
  var NC = window.NotepadCore;
  var noteWin = $("win-note"), noteText = $("note-text");
  var note = {
    filename: "Untitled.txt", baseline: "", wrap: true,
    font: 15, statusOn: true,
  };
  try {
    var savedNote = JSON.parse(localStorage.getItem("xms.note") || "null");
    if (savedNote) {
      note.filename = NC.sanitizeFilename(savedNote.filename || "Untitled.txt");
      note.baseline = typeof savedNote.baseline === "string" ? savedNote.baseline : "";
      note.wrap = savedNote.wrap !== false;
      note.font = Math.min(24, Math.max(11, +savedNote.font || 15));
      note.statusOn = savedNote.statusOn !== false;
      if (typeof savedNote.text === "string") noteText.value = savedNote.text;
    }
  } catch (e) {}
  var undoStack = [], redoStack = [], undoTimer = null, saveTimer = null;
  function noteDirty() { return noteText.value !== note.baseline; }
  function persistNote() {
    try {
      localStorage.setItem("xms.note", JSON.stringify({
        text: noteText.value, filename: note.filename, baseline: note.baseline,
        wrap: note.wrap, font: note.font, statusOn: note.statusOn,
      }));
    } catch (e) {}
  }
  function syncNoteTitle() {
    var name = note.filename.replace(/\.txt$/i, "");
    $("note-title").textContent = (noteDirty() ? "*" : "") + name + " - Notepad";
    setWinTitle("win-note", (noteDirty() ? "*" : "") + name + " - Notepad");
  }
  function syncNoteStatus() {
    var pos = NC.lineCol(noteText.value, noteText.selectionStart || 0);
    var st = NC.stats(noteText.value);
    $("note-pos").textContent = "Ln " + pos.line + ", Col " + pos.col;
    $("note-count").textContent = st.words + " words, " + st.chars + " chars";
    syncNoteTitle();
  }
  function syncNoteView() {
    noteText.classList.toggle("nowrap", !note.wrap);
    noteText.wrap = note.wrap ? "soft" : "off";
    noteText.style.fontSize = note.font + "px";
    $("note-status").style.display = note.statusOn ? "" : "none";
    document.querySelector('[data-check="wrap"]').textContent = note.wrap ? "✓" : "";
    document.querySelector('[data-check="status"]').textContent = note.statusOn ? "✓" : "";
  }
  function snapshot() {
    return { text: noteText.value, s: noteText.selectionStart, e: noteText.selectionEnd };
  }
  function pushUndo() {
    var snap = snapshot();
    var top = undoStack[undoStack.length - 1];
    if (top && top.text === snap.text) return;
    undoStack.push(snap);
    if (undoStack.length > 100) undoStack.shift();
    redoStack = [];
  }
  function applySnap(snap) {
    noteText.value = snap.text;
    noteText.focus();
    try { noteText.setSelectionRange(snap.s, snap.e); } catch (e) {}
    afterNoteEdit(false);
  }
  function afterNoteEdit(recordUndo) {
    if (recordUndo) {
      clearTimeout(undoTimer);
      undoTimer = setTimeout(pushUndo, 500);
    }
    syncNoteStatus();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      persistNote();
      $("note-saved").textContent = "Auto-saved";
    }, 400);
  }
  noteText.addEventListener("input", function () { afterNoteEdit(true); });
  ["keyup", "click", "select"].forEach(function (ev) {
    noteText.addEventListener(ev, syncNoteStatus);
  });
  document.addEventListener("selectionchange", function () {
    if (document.activeElement === noteText) syncNoteStatus();
  });
  // seed undo with restored text
  pushUndo();

  function insertAtCursor(text) {
    pushUndo();
    var s = noteText.selectionStart, e = noteText.selectionEnd;
    noteText.setRangeText(text, s, e, "end");
    noteText.focus();
    afterNoteEdit(false);
    pushUndo();
  }
  function downloadNote() {
    var blob = new Blob([noteText.value], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = note.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    note.baseline = noteText.value;
    persistNote();
    syncNoteStatus();
    $("note-saved").textContent = "Saved";
  }
  var pendingAction = null;
  function confirmIfDirty(action) {
    if (!noteDirty()) { action(); return; }
    pendingAction = action;
    $("confirm-text").textContent = "Save changes to " + note.filename + "?";
    $("note-confirm").hidden = false;
  }
  $("confirm-save").addEventListener("click", function () {
    $("note-confirm").hidden = true;
    downloadNote();
    if (pendingAction) pendingAction();
    pendingAction = null;
  });
  $("confirm-no").addEventListener("click", function () {
    $("note-confirm").hidden = true;
    if (pendingAction) pendingAction();
    pendingAction = null;
  });
  $("confirm-cancel").addEventListener("click", function () {
    $("note-confirm").hidden = true;
    pendingAction = null;
  });
  function newNote() {
    confirmIfDirty(function () {
      pushUndo();
      noteText.value = "";
      note.filename = "Untitled.txt";
      note.baseline = "";
      undoStack = []; redoStack = []; pushUndo();
      persistNote();
      syncNoteStatus();
      $("note-saved").textContent = "Ready";
      noteText.focus();
    });
  }
  function openNoteFile(file) {
    if (!file) return;
    file.text().then(function (text) {
      confirmIfDirty(function () {
        noteText.value = text;
        note.filename = NC.sanitizeFilename(file.name);
        note.baseline = text;
        undoStack = []; redoStack = []; pushUndo();
        persistNote();
        syncNoteStatus();
        $("note-saved").textContent = "Opened";
        noteText.focus();
      });
    }).catch(function () {});
  }
  $("note-file").addEventListener("change", function (e) {
    openNoteFile(e.target.files[0]);
    e.target.value = "";
  });

  /* find / replace */
  var findBar = $("note-findbar");
  function showFind(withReplace) {
    findBar.hidden = false;
    $("replace-wrap").style.display = withReplace ? "" : "none";
    $("find-rep").style.display = withReplace ? "" : "none";
    $("find-all").style.display = withReplace ? "" : "none";
    $("find-msg").textContent = "";
    var sel = noteText.value.slice(noteText.selectionStart, noteText.selectionEnd);
    if (sel && sel.length < 80 && sel.indexOf("\n") < 0) $("find-q").value = sel;
    $("find-q").focus();
    $("find-q").select();
  }
  function findNextUI() {
    var q = $("find-q").value;
    if (!q) return -1;
    var from = noteText.selectionEnd || 0;
    var idx = NC.findNext(noteText.value, q, from, $("find-case").checked);
    if (idx < 0) {
      $("find-msg").textContent = "Not found";
      return -1;
    }
    $("find-msg").textContent = "";
    noteText.focus();
    noteText.setSelectionRange(idx, idx + q.length);
    syncNoteStatus();
    return idx;
  }
  $("find-next").addEventListener("click", findNextUI);
  $("find-close").addEventListener("click", function () {
    findBar.hidden = true;
    noteText.focus();
  });
  $("find-rep").addEventListener("click", function () {
    var q = $("find-q").value, r = $("find-r").value;
    if (!q) return;
    var sel = noteText.value.slice(noteText.selectionStart, noteText.selectionEnd);
    var match = $("find-case").checked ? sel === q : sel.toLowerCase() === q.toLowerCase();
    if (match) {
      pushUndo();
      noteText.setRangeText(r, noteText.selectionStart, noteText.selectionEnd, "end");
      afterNoteEdit(false);
      pushUndo();
    }
    findNextUI();
  });
  $("find-all").addEventListener("click", function () {
    var q = $("find-q").value, r = $("find-r").value;
    if (!q) return;
    var res = NC.replaceAll(noteText.value, q, r, $("find-case").checked);
    if (res.count) {
      pushUndo();
      var pos = noteText.selectionStart;
      noteText.value = res.text;
      try { noteText.setSelectionRange(pos, pos); } catch (e) {}
      afterNoteEdit(false);
      pushUndo();
    }
    $("find-msg").textContent = res.count + " replaced";
  });
  ["find-q", "find-r"].forEach(function (id) {
    $(id).addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); findNextUI(); }
      if (e.key === "Escape") { findBar.hidden = true; noteText.focus(); }
    });
  });

  /* save-as bar */
  $("save-go").addEventListener("click", function () {
    note.filename = NC.sanitizeFilename($("save-name").value);
    $("note-savebar").hidden = true;
    downloadNote();
    noteText.focus();
  });
  $("save-cancel").addEventListener("click", function () {
    $("note-savebar").hidden = true;
    noteText.focus();
  });
  $("save-name").addEventListener("keydown", function (e) {
    if (e.key === "Enter") $("save-go").click();
    if (e.key === "Escape") $("save-cancel").click();
  });

  function noteAction(act) {
    if (act === "new") newNote();
    else if (act === "open") $("note-file").click();
    else if (act === "save") downloadNote();
    else if (act === "saveas") {
      $("note-savebar").hidden = false;
      $("save-name").value = note.filename;
      $("save-name").focus();
      $("save-name").select();
    }
    else if (act === "undo") {
      if (undoStack.length > 1) {
        redoStack.push(undoStack.pop());
        applySnap(undoStack[undoStack.length - 1]);
      }
    }
    else if (act === "redo") {
      if (redoStack.length) {
        var snap = redoStack.pop();
        undoStack.push(snap);
        applySnap(snap);
      }
    }
    else if (act === "cut" || act === "copy") {
      var sel = noteText.value.slice(noteText.selectionStart, noteText.selectionEnd);
      if (sel) copyText(sel);
      if (act === "cut" && sel) insertAtCursor("");
      noteText.focus();
    }
    else if (act === "paste") {
      if (navigator.clipboard && navigator.clipboard.readText) {
        navigator.clipboard.readText().then(function (t) {
          if (t) insertAtCursor(t);
        }).catch(function () { noteText.focus(); });
      } else noteText.focus();
    }
    else if (act === "all") { noteText.focus(); noteText.select(); syncNoteStatus(); }
    else if (act === "timedate") insertAtCursor(NC.timeDate(new Date()));
    else if (act === "find") showFind(false);
    else if (act === "replace") showFind(true);
    else if (act === "wrap") { note.wrap = !note.wrap; syncNoteView(); persistNote(); }
    else if (act === "status") { note.statusOn = !note.statusOn; syncNoteView(); persistNote(); }
    else if (act === "font-plus") { note.font = Math.min(24, note.font + 1); syncNoteView(); persistNote(); }
    else if (act === "font-minus") { note.font = Math.max(11, note.font - 1); syncNoteView(); persistNote(); }
    else if (act === "about") {
      openSmall("About", "notepad", "Notepad\nText stays on this device.", false);
    }
  }
  document.querySelectorAll("[data-note]").forEach(function (b) {
    b.addEventListener("click", function () { noteAction(b.getAttribute("data-note")); });
  });

  // Notepad keys: only while Notepad is the active window
  document.addEventListener("keydown", function (e) {
    if (!isActive("win-note")) return;
    var mod = e.ctrlKey || e.metaKey;
    var k = e.key.toLowerCase();
    if (e.key === "F5") { e.preventDefault(); noteAction("timedate"); return; }
    if (e.key === "Tab" && document.activeElement === noteText) {
      e.preventDefault();
      insertAtCursor("\t");
      return;
    }
    if (!mod) return;
    var map = { s: "save", o: "open", n: "new", f: "find", h: "replace", z: "undo", y: "redo" };
    if (map[k]) {
      // let find-bar inputs keep their own keys except save/find toggles
      e.preventDefault();
      noteAction(map[k]);
    }
  });
  syncNoteView();
  syncNoteStatus();
  if (noteText.value) $("note-saved").textContent = "Restored";

  /* ================= Minesweeper ================= */
  var Mines = window.Mines;
  var LEVELS = {
    beginner: { w: 9, h: 9, mines: 10, label: "Beginner" },
    intermediate: { w: 16, h: 16, mines: 40, label: "Intermediate" },
    expert: { w: 30, h: 16, mines: 99, label: "Expert" },
  };
  var mine = {
    level: "beginner", marks: true, flagMode: false,
    custom: { w: 20, h: 14, mines: 60 },
    best: {}, game: null, seconds: 0, timer: null, startedAt: 0,
  };
  try {
    var savedMine = JSON.parse(localStorage.getItem("xms.mine") || "null");
    if (savedMine) {
      if (LEVELS[savedMine.level] || savedMine.level === "custom") mine.level = savedMine.level;
      mine.marks = savedMine.marks !== false;
      if (savedMine.custom) mine.custom = savedMine.custom;
      if (savedMine.best) mine.best = savedMine.best;
    }
  } catch (e) {}
  function persistMine() {
    try {
      localStorage.setItem("xms.mine", JSON.stringify({
        level: mine.level, marks: mine.marks, custom: mine.custom, best: mine.best,
      }));
    } catch (e) {}
  }
  function faceSVG(kind) {
    var eyes, mouth, extra = "";
    if (kind === "ooh") {
      eyes = '<circle cx="11" cy="13" r="1.8" fill="#000"/><circle cx="21" cy="13" r="1.8" fill="#000"/>';
      mouth = '<circle cx="16" cy="21" r="3" fill="#7b3b00" stroke="#000"/>';
    } else if (kind === "dead") {
      eyes = '<path d="M8 10l6 6M14 10l-6 6M18 10l6 6M24 10l-6 6" stroke="#000" stroke-width="2"/>';
      mouth = '<path d="M10 24c3-3 9-3 12 0" stroke="#000" stroke-width="2" fill="none"/>';
    } else if (kind === "cool") {
      eyes = "";
      extra = '<path d="M4 11h24l-2 6H18l-2-3-2 3H6z" fill="#111"/><path d="M6 12h7M19 12h7" stroke="#7ad0ff" stroke-width="1.6"/>';
      mouth = '<path d="M10 21c3 3 9 3 12 0" stroke="#000" stroke-width="2" fill="none"/>';
    } else {
      eyes = '<circle cx="11" cy="13" r="1.8" fill="#000"/><circle cx="21" cy="13" r="1.8" fill="#000"/>';
      mouth = '<path d="M10 20c3 4 9 4 12 0" stroke="#000" stroke-width="2" fill="none"/>';
    }
    return '<svg viewBox="0 0 32 32" aria-hidden="true">' +
      '<circle cx="16" cy="16" r="14" fill="#ffe135" stroke="#000" stroke-width="1.6"/>' +
      '<circle cx="11" cy="10" r="4" fill="rgba(255,255,255,.45)"/>' +
      eyes + extra + mouth + "</svg>";
  }
  var MINE_SVG = '<svg viewBox="0 0 32 32" aria-hidden="true">' +
    '<g stroke="#000" stroke-width="2.6" stroke-linecap="round">' +
    '<path d="M16 3v26M3 16h26M7 7l18 18M25 7L7 25"/></g>' +
    '<circle cx="16" cy="16" r="9" fill="#222" stroke="#000"/>' +
    '<circle cx="12.5" cy="12.5" r="2.6" fill="#fff"/></svg>';
  var FLAG_SVG = '<svg viewBox="0 0 32 32" aria-hidden="true">' +
    '<path d="M9 28V5" stroke="#000" stroke-width="2.4"/>' +
    '<path d="M9 5l13 5-13 5z" fill="#ff2020" stroke="#7b0000"/>' +
    '<path d="M4 28h12l-2-3H6z" fill="#222"/></svg>';
  var WRONG_SVG = MINE_SVG.replace("</svg>",
    '<path d="M4 4l24 24M28 4L4 28" stroke="#ff2020" stroke-width="3.4"/></svg>');

  function led(n) {
    n = Math.max(-99, Math.min(999, n));
    if (n < 0) return "-" + String(-n).padStart(2, "0");
    return String(n).padStart(3, "0");
  }
  function levelCfg() {
    return mine.level === "custom"
      ? { w: mine.custom.w, h: mine.custom.h, mines: mine.custom.mines, label: "Custom" }
      : LEVELS[mine.level];
  }
  function stopTimer() {
    if (mine.timer) { clearInterval(mine.timer); mine.timer = null; }
  }
  function startTimer() {
    if (mine.timer) return;
    mine.startedAt = Date.now() - mine.seconds * 1000;
    mine.timer = setInterval(function () {
      mine.seconds = Math.min(999, Math.floor((Date.now() - mine.startedAt) / 1000));
      $("mine-time").textContent = led(mine.seconds);
      if (mine.seconds >= 999) stopTimer();
    }, 200);
  }
  function syncMineMenu() {
    ["beginner", "intermediate", "expert", "custom"].forEach(function (lv) {
      document.querySelector('[data-check="lv-' + lv + '"]').textContent =
        mine.level === lv ? "✓" : "";
    });
    document.querySelector('[data-check="marks"]').textContent = mine.marks ? "✓" : "";
  }
  function renderMine(face) {
    var g = mine.game;
    $("mine-count").textContent = led(Mines.remaining(g));
    $("mine-time").textContent = led(mine.seconds);
    $("mine-face").innerHTML = faceSVG(face ||
      (g.over ? (g.won ? "cool" : "dead") : "smile"));
    var board = $("mine-board");
    board.style.gridTemplateColumns = "repeat(" + g.w + ", var(--cell))";
    var html = "";
    g.cells.forEach(function (c, i) {
      var cls = "cell", inner = "";
      if (g.over && !g.won) {
        // reveal all mines; wrong flags crossed
        if (c.mine && c.flag === 1) { inner = FLAG_SVG; }
        else if (c.mine) { cls += " open" + (c.boom ? " boom" : ""); inner = MINE_SVG; }
        else if (c.flag === 1) { cls += " open"; inner = WRONG_SVG; }
        else if (c.open) { cls += " open"; if (c.n) inner = '<span class="n' + c.n + '">' + c.n + "</span>"; }
        else if (c.flag === 2) inner = '<span class="q">?</span>';
      } else if (c.open) {
        cls += " open";
        if (c.mine) inner = MINE_SVG;
        else if (c.n) inner = '<span class="n' + c.n + '">' + c.n + "</span>";
      } else if (c.flag === 1) inner = FLAG_SVG;
      else if (c.flag === 2) inner = '<span class="q">?</span>';
      html += '<button type="button" class="' + cls + '" data-cell="' + i +
        '" role="gridcell" aria-label="cell ' + (i + 1) + '">' + inner + "</button>";
    });
    board.innerHTML = html;
  }
  function newMineGame() {
    var cfg = levelCfg();
    stopTimer();
    mine.seconds = 0;
    mine.game = Mines.createGame(cfg.w, cfg.h, cfg.mines);
    $("mine-status").textContent = cfg.label + " · " + cfg.mines + " mines";
    syncMineMenu();
    renderMine("smile");
    // keep window on screen after a size change
    var el = $("win-mine");
    if (!el.hidden && window.innerWidth > 720) {
      requestAnimationFrame(function () {
        var r = el.getBoundingClientRect();
        if (r.right > window.innerWidth) el.style.left = Math.max(96, window.innerWidth - r.width - 8) + "px";
        if (r.bottom > window.innerHeight - 40) el.style.top = Math.max(8, window.innerHeight - 40 - r.height) + "px";
      });
    }
  }
  function mineAfterMove() {
    var g = mine.game;
    if (g.over) {
      stopTimer();
      if (g.won) {
        var cfg = levelCfg();
        var msg = "You win! " + mine.seconds + "s";
        if (mine.level !== "custom") {
          if (!mine.best[mine.level] || mine.seconds < mine.best[mine.level]) {
            mine.best[mine.level] = mine.seconds;
            msg += " · Best!";
            persistMine();
          }
        }
        $("mine-status").textContent = msg;
      } else {
        $("mine-status").textContent = "Boom. " + cfgLabel() + " again?";
      }
    }
    renderMine();
  }
  function cfgLabel() { return levelCfg().label; }
  function mineReveal(idx) {
    var g = mine.game;
    if (g.over) return;
    Mines.reveal(g, idx);
    if (g.opened > 0 && !g.over) startTimer();
    mineAfterMove();
  }
  function mineFlag(idx) {
    if (mine.game.over) return;
    Mines.cycleFlag(mine.game, idx, mine.marks);
    renderMine();
  }
  function mineChord(idx) {
    var g = mine.game;
    if (g.over) return;
    Mines.chord(g, idx);
    if (g.opened > 0 && !g.over) startTimer();
    mineAfterMove();
  }

  var board = $("mine-board");
  var press = null; // {idx, x, y, longTimer, longDone, chorded}
  board.addEventListener("contextmenu", function (e) {
    e.preventDefault();
    var cell = e.target.closest("[data-cell]");
    if (cell) mineFlag(+cell.getAttribute("data-cell"));
  });
  board.addEventListener("pointerdown", function (e) {
    var cell = e.target.closest("[data-cell]");
    if (!cell || mine.game.over) return;
    var idx = +cell.getAttribute("data-cell");
    if (e.button === 2) return; // contextmenu handles flag
    if (e.button === 1 || e.buttons === 3) { e.preventDefault(); mineChord(idx); return; }
    press = { idx: idx, x: e.clientX, y: e.clientY, longDone: false, timer: null };
    renderMine("ooh");
    var c = mine.game.cells[idx];
    if (!c.open && c.flag !== 1) cell.classList.add("pressed");
    if (c.open && c.n) {
      Mines.neighbors(mine.game.w, mine.game.h, idx).forEach(function (j) {
        var n = board.querySelector('[data-cell="' + j + '"]');
        if (n && !mine.game.cells[j].open && mine.game.cells[j].flag !== 1)
          n.classList.add("pressed");
      });
    }
    if (e.pointerType === "touch" && !mine.flagMode) {
      press.timer = setTimeout(function () {
        if (!press) return;
        press.longDone = true;
        mineFlag(idx);
        if (navigator.vibrate) navigator.vibrate(15);
      }, 420);
    }
  });
  board.addEventListener("pointermove", function (e) {
    if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 12) {
      clearTimeout(press.timer);
      press.timer = null;
    }
  });
  board.addEventListener("pointerup", function (e) {
    if (!press) return;
    var p = press;
    press = null;
    clearTimeout(p.timer);
    var cell = e.target.closest("[data-cell]");
    var idx = cell ? +cell.getAttribute("data-cell") : p.idx;
    if (p.longDone) { renderMine(); return; }
    if (idx !== p.idx) { renderMine(); return; }
    if (mine.flagMode) { mineFlag(idx); return; }
    var c = mine.game.cells[idx];
    if (c.open && c.n) mineChord(idx);
    else mineReveal(idx);
  });
  board.addEventListener("pointercancel", function () {
    if (press) clearTimeout(press.timer);
    press = null;
    renderMine();
  });
  $("mine-face").addEventListener("click", newMineGame);
  $("mine-flagmode").addEventListener("click", function () {
    mine.flagMode = !mine.flagMode;
    this.classList.toggle("on", mine.flagMode);
    this.setAttribute("aria-pressed", String(mine.flagMode));
  });
  document.querySelectorAll("[data-mine]").forEach(function (b) {
    b.addEventListener("click", function () {
      var act = b.getAttribute("data-mine");
      if (act === "new") newMineGame();
      else if (LEVELS[act]) { mine.level = act; persistMine(); newMineGame(); }
      else if (act === "custom") {
        $("custom-w").value = mine.custom.w;
        $("custom-h").value = mine.custom.h;
        $("custom-m").value = mine.custom.mines;
        $("mine-custombar").hidden = false;
      }
      else if (act === "marks") { mine.marks = !mine.marks; persistMine(); syncMineMenu(); }
      else if (act === "best") {
        ["beginner", "intermediate", "expert"].forEach(function (lv) {
          $("best-" + lv).textContent = mine.best[lv] ? mine.best[lv] + "s" : "-";
        });
        $("mine-best").hidden = false;
      }
      else if (act === "about") {
        openSmall("About", "mine", "Minesweeper\nRight-click or long-press: flag.", false);
      }
    });
  });
  $("custom-go").addEventListener("click", function () {
    var w = Math.min(40, Math.max(8, parseInt($("custom-w").value, 10) || 20));
    var h = Math.min(24, Math.max(8, parseInt($("custom-h").value, 10) || 14));
    var maxMines = Math.floor(w * h * 0.35);
    var m = Math.min(maxMines, Math.max(10, parseInt($("custom-m").value, 10) || 60));
    mine.custom = { w: w, h: h, mines: m };
    mine.level = "custom";
    $("mine-custombar").hidden = true;
    persistMine();
    newMineGame();
  });
  $("custom-cancel").addEventListener("click", function () {
    $("mine-custombar").hidden = true;
  });
  $("best-close").addEventListener("click", function () { $("mine-best").hidden = true; });
  $("best-reset").addEventListener("click", function () {
    mine.best = {};
    persistMine();
    ["beginner", "intermediate", "expert"].forEach(function (lv) {
      $("best-" + lv).textContent = "-";
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "F2" && isActive("win-mine")) {
      e.preventDefault();
      newMineGame();
    }
  });
  newMineGame();
  // test hook: fixed layouts + state summary for automated checks
  window.__mine = {
    state: function () {
      var g = mine.game;
      return {
        level: mine.level, w: g.w, h: g.h, mines: g.mineCount,
        opened: g.opened, flags: g.flags, over: g.over, won: g.won,
        remaining: Mines.remaining(g), seconds: mine.seconds,
      };
    },
    setMines: function (indices) {
      stopTimer(); mine.seconds = 0;
      var cfg = levelCfg();
      mine.game = Mines.createGame(cfg.w, cfg.h, indices.length);
      Mines.setMines(mine.game, indices);
      renderMine("smile");
    },
    newGame: newMineGame,
  };

  /* ================= register windows + clock ================= */
  registerWin("win-main", { resizable: true, minW: 360, minH: 300 });
  registerWin("win-calc", {});
  registerWin("win-note", {
    resizable: true, minW: 340, minH: 280,
    onOpen: function () {
      if (window.innerWidth > 720) noteText.focus();
      syncNoteStatus();
    },
  });
  registerWin("win-mine", {});
  registerWin("win-small", {});
  $("win-calc").setAttribute("data-cascade", "");
  $("win-note").setAttribute("data-cascade", "");
  $("win-mine").setAttribute("data-cascade", "");
  activeId = "win-main";
  wins["win-main"].el.style.zIndex = ++zTop;
  syncWM();
  syncNoteTitle();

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
