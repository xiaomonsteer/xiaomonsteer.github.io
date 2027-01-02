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
    paint: svg(
      '<path d="M16 3a13 12 0 1 0 3 23c2 0 2-2 1-3s0-3 2-3h4a5 5 0 0 0 5-5c0-7-7-12-15-12z" fill="#e8dcc0" stroke="#000"/>' +
      '<circle cx="10" cy="11" r="3" fill="#ed1c24" stroke="#000"/><circle cx="17" cy="8" r="3" fill="#fff200" stroke="#000"/>' +
      '<circle cx="23" cy="13" r="3" fill="#22b14c" stroke="#000"/><circle cx="9" cy="18" r="3" fill="#00a2e8" stroke="#000"/>' +
      '<path d="M27 20l4 7-3 2-4-6z" fill="#8b4513" stroke="#000"/><path d="M24 23l3 6-4-1z" fill="#3f48cc" stroke="#000"/>'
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
    msn: svg(
      '<circle cx="21" cy="9" r="5" fill="#7ac74f" stroke="#1d5c1d"/>' +
      '<path d="M13 29c0-8 4-13 8-13s8 5 8 13z" fill="#7ac74f" stroke="#1d5c1d"/>' +
      '<circle cx="11" cy="12" r="4" fill="#3f9be0" stroke="#144a75"/>' +
      '<path d="M4 29c0-6 3-10 7-10s7 4 7 10z" fill="#3f9be0" stroke="#144a75"/>' +
      '<path d="M19 7l1.5 2L22 7M9 10l1.2 1.6L11.5 10" stroke="#fff" fill="none" stroke-width="1.2"/>'
    ),
    network: svg(
      '<circle cx="16" cy="14" r="11" fill="#7ad0ff" stroke="#000"/>' +
      '<path d="M8 10c3-2 6 0 5 3s-5 2-6 0zM17 6c4 0 7 3 6 6s-6 1-7-2zM11 19c3-1 6 1 5 4s-6 1-6-2z" fill="#3fae4a"/>' +
      '<path d="M5 14h22M16 3c-4 4-4 18 0 22M16 3c4 4 4 18 0 22" fill="none" stroke="#1463c9" stroke-width="1.2"/>' +
      '<rect x="2" y="23" width="11" height="8" fill="#d8d4c4" stroke="#000"/><rect x="4" y="25" width="7" height="4" fill="#008080"/>' +
      '<rect x="19" y="23" width="11" height="8" fill="#d8d4c4" stroke="#000"/><rect x="21" y="25" width="7" height="4" fill="#ffe27a"/>'
    ),
    dialup: svg(
      '<rect x="8" y="4" width="20" height="16" fill="#d8d4c4" stroke="#000"/>' +
      '<rect x="11" y="7" width="14" height="10" fill="#bfe3ff" stroke="#000"/>' +
      '<path d="M13 15c2-4 8-4 10 0" fill="none" stroke="#1463c9" stroke-width="2"/>' +
      '<rect x="15" y="20" width="6" height="3" fill="#b8b4a4" stroke="#000"/>' +
      '<rect x="10" y="23" width="16" height="3" fill="#d8d4c4" stroke="#000"/>' +
      '<path d="M3 18c-1 6 4 11 10 12l2-4-5-3-2 2c-2-1-3-3-3-5l2-1-1-4z" fill="#f2c531" stroke="#000"/>'
    ),
    aol: svg(
      '<path d="M16 3l13 26H3z" fill="none" stroke="#1463c9" stroke-width="3.4" stroke-linejoin="round"/>' +
      '<circle cx="18" cy="14" r="2.6" fill="#1463c9"/>' +
      '<path d="M17 17l-3 5 4 2-1 5M14 22l-4 1M18 24l4 3M16 19l5-2" stroke="#1463c9" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
    ),
    conn: svg(
      '<rect x="1" y="6" width="13" height="11" fill="#d8d4c4" stroke="#000"/>' +
      '<rect x="3" y="8" width="9" height="7" fill="#bfe3ff" stroke="#000"/>' +
      '<rect x="18" y="15" width="13" height="11" fill="#d8d4c4" stroke="#000"/>' +
      '<rect x="20" y="17" width="9" height="7" fill="#ffe9b8" stroke="#000"/>' +
      '<circle class="lite" cx="6" cy="11" r="1.8" fill="#2fbf3f"/>' +
      '<circle class="lite" cx="25" cy="20" r="1.8" fill="#e8590c"/>'
    ),
    ext: svg(
      '<path d="M7 5h12v4H11v14h14v-8h4v12H7z" fill="#fff" stroke="#000"/>' +
      '<path d="M17 4h11v11h-4V9l-8 8-3-3 8-8h-4z" fill="#1463c9" stroke="#000"/>'
    ),
    lock: svg(
      '<rect x="7" y="14" width="18" height="14" fill="#f2c531" stroke="#000"/>' +
      '<path d="M11 14v-4a5 5 0 0 1 10 0v4" fill="none" stroke="#555" stroke-width="3.4"/>' +
      '<circle cx="16" cy="20" r="2.6" fill="#000"/><rect x="15" y="20" width="2" height="5" fill="#000"/>'
    ),
    txtfile: svg(
      '<path d="M8 2h12l6 6v22H8z" fill="#fff" stroke="#000"/>' +
      '<path d="M20 2v6h6" fill="#d8d4c4" stroke="#000"/>' +
      '<path d="M12 13h10M12 17h10M12 21h7M12 25h9" stroke="#7aa7d9" stroke-width="2"/>'
    ),
    imgfile: svg(
      '<path d="M8 2h12l6 6v22H8z" fill="#fff" stroke="#000"/>' +
      '<path d="M20 2v6h6" fill="#d8d4c4" stroke="#000"/>' +
      '<rect x="11" y="12" width="12" height="12" fill="#bfe3ff" stroke="#000"/>' +
      '<circle cx="15" cy="16" r="2" fill="#f2c531"/>' +
      '<path d="M11 24l4-5 3 3 2-2 3 4z" fill="#3fae4a"/>'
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
    a.setAttribute("aria-label", app.name + (app.external ? " (external link)" : ""));
    a.title = app.name + (app.external ? " (external link)" : "");
    a.innerHTML =
      (app.external ? '<span class="ext-badge" aria-hidden="true">' + ICONS.ext + "</span>" : "") +
      '<span class="frame"><img src="' + app.img + '" alt="" width="720" height="540"' +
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
  function dicon(icon, label, href, onClick, external, fullLabel) {
    var el = document.createElement(href ? "a" : "button");
    el.className = "dicon";
    if (href) el.href = href;
    else el.type = "button";
    var name = fullLabel || label;
    el.title = name + (external ? " (external link)" : "");
    el.setAttribute("aria-label", name + (external ? " (external link)" : ""));
    el.innerHTML = ICONS[icon] +
      (external ? '<span class="ext-badge" aria-hidden="true">' + ICONS.ext + "</span>" : "") +
      '<span class="lbl">' + label + "</span>";
    if (onClick) el.addEventListener("click", onClick);
    icons.appendChild(el);
    return el;
  }
  dicon("computer", "My Computer", null, function () { openWin("win-main"); });
  dicon("network", "Network", null, function () { openWin("win-net"); }, false, "Network Neighborhood");
  APPS.forEach(function (app) { dicon(app.icon, app.name, app.href, null, app.external); });
  dicon("calculator", "Calculator", null, function () { openWin("win-calc"); });
  dicon("notepad", "Notepad", null, function () { openWin("win-note"); });
  dicon("mine", "Minesweeper", null, function () { openWin("win-mine"); });
  dicon("paint", "Paint", null, function () { openWin("win-paint"); });
  dicon("msn", "MSN", null, function () { openWin("win-msn"); }, false, "MSN Messenger");
  dicon("aol", "AOL", null, function () { openWin("win-aol"); });
  dicon("dialup", "Dial-Up", null, function () { openWin("win-dial"); }, false, "Dial-Up Networking");
  dicon("recycle", "Recycle Bin", null, function () {
    openSmall("Recycle Bin", "recycle", "Empty.", false);
  });

  /* ---------- menus: File / Start ---------- */
  function menuLink(parent, icon, label, href, external) {
    var a = document.createElement("a");
    a.href = href;
    a.setAttribute("role", "menuitem");
    a.title = label + (external ? " (external link)" : "");
    a.setAttribute("aria-label", label + (external ? " (external link)" : ""));
    a.innerHTML = ICONS[icon] + "<span>" + label + "</span>" +
      (external ? '<span class="menu-ext" aria-hidden="true">' + ICONS.ext + "</span>" : "");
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
  APPS.forEach(function (app) { menuLink(fileMenu, app.icon, app.name, app.href, app.external); });
  fileMenu.insertAdjacentHTML("beforeend", '<div class="menu-sep"></div>');
  menuBtn(fileMenu, "calculator", "Calculator", function () { openWin("win-calc"); });
  menuBtn(fileMenu, "notepad", "Notepad", function () { openWin("win-note"); });
  menuBtn(fileMenu, "mine", "Minesweeper", function () { openWin("win-mine"); });
  menuBtn(fileMenu, "paint", "Paint", function () { openWin("win-paint"); });
  menuBtn(fileMenu, "msn", "MSN Messenger", function () { openWin("win-msn"); });
  menuBtn(fileMenu, "network", "Network Neighborhood", function () { openWin("win-net"); });
  menuBtn(fileMenu, "dialup", "Dial-Up Networking", function () { openWin("win-dial"); });
  menuBtn(fileMenu, "aol", "AOL", function () { openWin("win-aol"); });
  fileMenu.insertAdjacentHTML("beforeend", '<div class="menu-sep"></div>');
  menuLink(fileMenu, "github", "GitHub", "https://github.com/xiaomonsteer", true);

  var startItems = $("start-items");
  APPS.forEach(function (app) { menuLink(startItems, app.icon, app.name, app.href, app.external); });
  startItems.insertAdjacentHTML("beforeend", '<div class="menu-sep"></div>');
  menuBtn(startItems, "calculator", "Calculator", function () { closeStart(); openWin("win-calc"); });
  menuBtn(startItems, "notepad", "Notepad", function () { closeStart(); openWin("win-note"); });
  menuBtn(startItems, "mine", "Minesweeper", function () { closeStart(); openWin("win-mine"); });
  menuBtn(startItems, "paint", "Paint", function () { closeStart(); openWin("win-paint"); });
  menuBtn(startItems, "msn", "MSN Messenger", function () { closeStart(); openWin("win-msn"); });
  menuBtn(startItems, "network", "Network Neighborhood", function () { closeStart(); openWin("win-net"); });
  menuBtn(startItems, "dialup", "Dial-Up Networking", function () { closeStart(); openWin("win-dial"); });
  menuBtn(startItems, "aol", "AOL", function () { closeStart(); openWin("win-aol"); });
  menuLink(startItems, "github", "GitHub", "https://github.com/xiaomonsteer", true);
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

  /* ================= Paint ================= */
  var PC = window.PaintCore;
  var paintWin = $("win-paint"), pView = $("paint-view"), pCanvas = $("paint-canvas");
  var pctx = pCanvas.getContext("2d");
  var art = document.createElement("canvas");
  art.width = 800; art.height = 600;
  var actx = art.getContext("2d", { willReadFrequently: true });
  actx.fillStyle = "#ffffff";
  actx.fillRect(0, 0, art.width, art.height);

  var paint = {
    tool: "brush", prevTool: "brush", fg: "#000000", bg: "#ffffff",
    size: 8, shapeFill: "outline", zoom: 1, ox: 0, oy: 0, fitted: false,
    name: "Untitled", dirty: false, recent: [],
    showTools: true, showColors: true, showStatus: true, grid: true,
    penMode: false, penModeTouched: false,
  };
  var undoStack = [], redoStack = [];
  var selection = null; // {canvas,x,y,w,h}
  var PALETTE = [
    "#000000", "#7f7f7f", "#880015", "#ed1c24", "#ff7f27", "#fff200", "#22b14c",
    "#00a2e8", "#3f48cc", "#a349a4", "#8b4513", "#ff9ecb", "#ffd9a0", "#c8ffb0",
    "#ffffff", "#c3c3c3", "#b97a57", "#ffaec9", "#ffc90e", "#efe4b0", "#b5e61d",
    "#99d9ea", "#7092be", "#c8bfe7", "#5b3a29", "#f7c8d8", "#d9d9d9", "#404040",
  ];

  function pMsg(t) { $("paint-msg").textContent = t; }
  function syncPaintTitle() {
    var t = (paint.dirty ? "*" : "") + paint.name + " - Paint";
    $("paint-title").textContent = t;
    setWinTitle("win-paint", t);
    $("paint-dims").textContent = art.width + " × " + art.height;
  }
  function syncZoomLabel() {
    $("paint-zoom").textContent = Math.round(paint.zoom * 100) + "%";
  }

  /* ----- rendering ----- */
  var renderQueued = false;
  function queueRender() {
    if (renderQueued) return;
    renderQueued = true;
    requestAnimationFrame(function () { renderQueued = false; renderPaint(); });
  }
  var shapeDrag = null, selDrag = null;
  function renderPaint() {
    var vw = pView.clientWidth, vh = pView.clientHeight;
    if (!vw || !vh) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    if (pCanvas.width !== Math.round(vw * dpr) || pCanvas.height !== Math.round(vh * dpr)) {
      pCanvas.width = Math.round(vw * dpr);
      pCanvas.height = Math.round(vh * dpr);
    }
    pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pctx.fillStyle = "#7b7b7b";
    pctx.fillRect(0, 0, vw, vh);
    var dw = art.width * paint.zoom, dh = art.height * paint.zoom;
    pctx.fillStyle = "rgba(0,0,0,.35)";
    pctx.fillRect(paint.ox + 4, paint.oy + 5, dw, dh);
    pctx.imageSmoothingEnabled = paint.zoom < 2;
    pctx.drawImage(art, paint.ox, paint.oy, dw, dh);
    if (selection) {
      pctx.drawImage(selection.canvas, paint.ox + selection.x * paint.zoom,
        paint.oy + selection.y * paint.zoom,
        selection.w * paint.zoom, selection.h * paint.zoom);
      dashedRect(selection.x, selection.y, selection.w, selection.h);
    }
    if (paint.grid && paint.zoom >= 4) {
      pctx.strokeStyle = "rgba(0,0,0,.14)";
      pctx.lineWidth = 1;
      pctx.beginPath();
      var step = paint.zoom;
      var x0 = Math.max(0, Math.floor(-paint.ox / step));
      var x1 = Math.min(art.width, Math.ceil((vw - paint.ox) / step));
      var y0 = Math.max(0, Math.floor(-paint.oy / step));
      var y1 = Math.min(art.height, Math.ceil((vh - paint.oy) / step));
      for (var gx = x0; gx <= x1; gx++) {
        var sx = Math.round(paint.ox + gx * step) + 0.5;
        pctx.moveTo(sx, paint.oy + y0 * step);
        pctx.lineTo(sx, paint.oy + y1 * step);
      }
      for (var gy = y0; gy <= y1; gy++) {
        var sy = Math.round(paint.oy + gy * step) + 0.5;
        pctx.moveTo(paint.ox + x0 * step, sy);
        pctx.lineTo(paint.ox + x1 * step, sy);
      }
      pctx.stroke();
    }
    if (shapeDrag) drawShape(pctx, shapeDrag, true);
    if (selDrag) {
      dashedRect(Math.min(selDrag.x0, selDrag.x1), Math.min(selDrag.y0, selDrag.y1),
        Math.abs(selDrag.x1 - selDrag.x0), Math.abs(selDrag.y1 - selDrag.y0));
    }
    syncZoomLabel();
  }
  function dashedRect(x, y, w, h) {
    pctx.save();
    pctx.strokeStyle = "#000";
    pctx.setLineDash([5, 4]);
    pctx.lineWidth = 1;
    pctx.strokeRect(paint.ox + x * paint.zoom, paint.oy + y * paint.zoom,
      w * paint.zoom, h * paint.zoom);
    pctx.strokeStyle = "#fff";
    pctx.lineDashOffset = 5;
    pctx.strokeRect(paint.ox + x * paint.zoom, paint.oy + y * paint.zoom,
      w * paint.zoom, h * paint.zoom);
    pctx.restore();
  }
  function drawShape(ctx, s, preview) {
    ctx.save();
    if (preview) {
      ctx.translate(paint.ox, paint.oy);
      ctx.scale(paint.zoom, paint.zoom);
    }
    ctx.strokeStyle = s.color;
    ctx.fillStyle = s.color;
    ctx.lineWidth = Math.max(1, paint.size / 2);
    ctx.lineCap = "round";
    var x = Math.min(s.x0, s.x1), y = Math.min(s.y0, s.y1);
    var w = Math.abs(s.x1 - s.x0), h = Math.abs(s.y1 - s.y0);
    ctx.beginPath();
    if (s.tool === "line") {
      ctx.moveTo(s.x0, s.y0); ctx.lineTo(s.x1, s.y1); ctx.stroke();
    } else if (s.tool === "rect") {
      if (paint.shapeFill === "fill") ctx.fillRect(x, y, w, h);
      else ctx.strokeRect(x, y, w, h);
    } else if (s.tool === "ellipse") {
      ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
      if (paint.shapeFill === "fill") ctx.fill(); else ctx.stroke();
    }
    ctx.restore();
  }
  function fitPaint() {
    var vw = pView.clientWidth, vh = pView.clientHeight;
    if (!vw || !vh) return;
    paint.zoom = PC.clampZoom(Math.min(vw / art.width, vh / art.height) * 0.96);
    paint.ox = (vw - art.width * paint.zoom) / 2;
    paint.oy = (vh - art.height * paint.zoom) / 2;
    paint.fitted = true;
    queueRender();
  }
  function zoomAt(cx, cy, factor) {
    var nz = PC.clampZoom(paint.zoom * factor);
    var ax = (cx - paint.ox) / paint.zoom, ay = (cy - paint.oy) / paint.zoom;
    paint.zoom = nz;
    paint.ox = cx - ax * nz;
    paint.oy = cy - ay * nz;
    queueRender();
  }
  if (window.ResizeObserver) new ResizeObserver(queueRender).observe(pView);

  /* ----- history / autosave ----- */
  function snapshotArt() {
    var c = document.createElement("canvas");
    c.width = art.width; c.height = art.height;
    c.getContext("2d").drawImage(art, 0, 0);
    return c;
  }
  function restoreArt(snap) {
    art.width = snap.width; art.height = snap.height;
    actx.fillStyle = "#ffffff";
    actx.fillRect(0, 0, art.width, art.height);
    actx.drawImage(snap, 0, 0);
    selection = null;
    syncSelOpts();
    syncPaintTitle();
    queueRender();
  }
  function maxUndo() {
    return Math.max(8, Math.min(30, Math.floor(24000000 / (art.width * art.height))));
  }
  function beginMutation() {
    stampSelection();
    undoStack.push(snapshotArt());
    if (undoStack.length > maxUndo()) undoStack.shift();
    redoStack = [];
    paint.dirty = true;
    syncPaintTitle();
    syncUndoBtns();
  }
  function afterMutation() {
    paint.dirty = true;
    syncPaintTitle();
    syncUndoBtns();
    queueRender();
    scheduleAutosave();
  }
  function paintUndo() {
    if (!undoStack.length) { pMsg("Nothing to undo"); return; }
    stampSelection();
    redoStack.push(snapshotArt());
    restoreArt(undoStack.pop());
    paint.dirty = true;
    syncPaintTitle(); syncUndoBtns(); scheduleAutosave();
    pMsg("Undo");
  }
  function paintRedo() {
    if (!redoStack.length) { pMsg("Nothing to redo"); return; }
    stampSelection();
    undoStack.push(snapshotArt());
    restoreArt(redoStack.pop());
    paint.dirty = true;
    syncPaintTitle(); syncUndoBtns(); scheduleAutosave();
    pMsg("Redo");
  }
  function syncUndoBtns() {
    $("paint-undo").style.opacity = undoStack.length ? "1" : ".55";
    $("paint-redo").style.opacity = redoStack.length ? "1" : ".55";
  }
  function compressedDataUrl(maxDim, quality) {
    var fit = PC.fitSize(art.width, art.height, maxDim, maxDim, 1);
    var c = document.createElement("canvas");
    c.width = fit.w; c.height = fit.h;
    var x = c.getContext("2d");
    x.fillStyle = "#ffffff"; x.fillRect(0, 0, fit.w, fit.h);
    x.drawImage(art, 0, 0, fit.w, fit.h);
    var url = c.toDataURL("image/webp", quality);
    if (url.indexOf("data:image/webp") !== 0) url = c.toDataURL("image/jpeg", quality);
    return url;
  }
  var autosaveTimer = null, autosaveWarned = false;
  function scheduleAutosave() {
    clearTimeout(autosaveTimer);
    autosaveTimer = setTimeout(function () {
      try {
        var url = compressedDataUrl(1200, 0.92);
        if (PC.dataUrlBytes(url) > 1400000) url = compressedDataUrl(900, 0.85);
        localStorage.setItem("xms.paint", JSON.stringify({
          img: url, name: paint.name, ts: Date.now(),
        }));
        autosaveWarned = false;
      } catch (e) {
        if (!autosaveWarned) { autosaveWarned = true; pMsg("Auto-save full"); }
      }
    }, 600);
  }
  function loadImageIntoArt(src, name, done) {
    var img = new Image();
    img.onload = function () {
      var size = PC.clampCanvasSize(img.naturalWidth, img.naturalHeight);
      art.width = size.w; art.height = size.h;
      actx.fillStyle = "#ffffff";
      actx.fillRect(0, 0, size.w, size.h);
      actx.drawImage(img, 0, 0, size.w, size.h);
      selection = null; syncSelOpts();
      if (name) paint.name = name;
      syncPaintTitle();
      fitPaint();
      if (done) done();
    };
    img.onerror = function () { pMsg("Could not open image"); };
    img.src = src;
  }
  try {
    var savedPaint = JSON.parse(localStorage.getItem("xms.paint") || "null");
    if (savedPaint && savedPaint.img) {
      loadImageIntoArt(savedPaint.img, savedPaint.name || "Untitled", function () {
        paint.dirty = false;
        syncPaintTitle();
        pMsg("Restored");
      });
    }
  } catch (e) {}

  /* ----- wallpaper ----- */
  function applyWallpaper() {
    var wp = null;
    try { wp = JSON.parse(localStorage.getItem("xms.wallpaper") || "null"); } catch (e) {}
    var st = document.body.style;
    if (wp && wp.img) {
      var s = PC.wallpaperStyle(wp.mode);
      st.setProperty("--wp-img", 'url("' + wp.img + '")');
      st.setProperty("--wp-size", s.size);
      st.setProperty("--wp-repeat", s.repeat);
      st.setProperty("--wp-pos", s.position);
    } else {
      st.removeProperty("--wp-img");
      st.removeProperty("--wp-size");
      st.removeProperty("--wp-repeat");
      st.removeProperty("--wp-pos");
    }
  }
  function setWallpaper(mode) {
    if (mode === "none") {
      try { localStorage.removeItem("xms.wallpaper"); } catch (e) {}
      applyWallpaper();
      pMsg("Wallpaper off");
      return;
    }
    stampSelection();
    try {
      var url = compressedDataUrl(1400, 0.9);
      if (PC.dataUrlBytes(url) > 1600000) url = compressedDataUrl(1000, 0.85);
      localStorage.setItem("xms.wallpaper", JSON.stringify({ img: url, mode: mode }));
      applyWallpaper();
      pMsg("Wallpaper set");
    } catch (e) { pMsg("Wallpaper too big"); }
  }
  applyWallpaper();

  /* ----- tools ----- */
  function toolSVG(inner) {
    return '<svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">' + inner + "</svg>";
  }
  var TOOLS = [
    ["select", "Select", toolSVG('<rect x="4" y="5" width="24" height="22" fill="none" stroke="#000" stroke-dasharray="4 3" stroke-width="2"/>')],
    ["pencil", "Pencil", toolSVG('<path d="M21 3l8 8L12 28H4v-8z" fill="#f2c531" stroke="#000"/><path d="M18 6l8 8M4 28l3-7 4 4z" fill="#ffe9d2" stroke="#000"/><path d="M4 28l2-4 2 2z" fill="#000"/>')],
    ["fill", "Fill", toolSVG('<path d="M7 12l10-9 9 10-9 9z" fill="#c0c0c0" stroke="#000"/><path d="M17 3l4-2 2 4-4 2z" fill="#808080" stroke="#000"/><path d="M7 12l-3 8h8z" fill="#a0a0a0" stroke="#000"/><path d="M24 20c3 4 4 6 4 8a4 4 0 1 1-8 0c0-2 1-4 4-8z" fill="#00a2e8" stroke="#000"/>')],
    ["pick", "Pick Color", toolSVG('<path d="M22 3l7 7-3 3-7-7z" fill="#d22" stroke="#000"/><path d="M19 9l4 4L10 26H5v-5z" fill="#e8e8e8" stroke="#000"/><path d="M5 26l2-5 3 3z" fill="#00a2e8" stroke="#000"/>')],
    ["brush", "Brush", toolSVG('<path d="M24 2l6 6-11 11-6-6z" fill="#8b4513" stroke="#000"/><path d="M13 13l6 6-4 4H8l-3 6-2-2 4-7 2-4z" fill="#c0c0c0" stroke="#000"/><path d="M8 23l-5 7 7-3z" fill="#3f48cc" stroke="#000"/>')],
    ["airbrush", "Airbrush", toolSVG('<rect x="12" y="10" width="11" height="19" fill="#1084d0" stroke="#000"/><rect x="14" y="5" width="7" height="5" fill="#c0c0c0" stroke="#000"/><path d="M23 7h6" stroke="#000" stroke-width="3"/><g fill="#000"><circle cx="27" cy="3" r="1.3"/><circle cx="30" cy="6" r="1.3"/><circle cx="28" cy="10" r="1.3"/><circle cx="25" cy="13" r="1.1"/><circle cx="30" cy="13" r="1.1"/></g>')],
    ["text", "Text", toolSVG('<path d="M16 4l9 24h-6l-2-6h-4l-2 6H5z" fill="#000"/><path d="M15 14l1.6 5h-3.2z" fill="#fff"/>')],
    ["eraser", "Eraser", toolSVG('<path d="M18 4l10 10L16 26H7l-4-5z" fill="#ff9ecb" stroke="#000"/><path d="M12 10l10 10M3 21l4 5h9" fill="none" stroke="#000"/><path d="M4 29h24" stroke="#808080" stroke-width="2"/>')],
    ["line", "Line", toolSVG('<path d="M5 27L27 5" stroke="#000" stroke-width="3"/><circle cx="5" cy="27" r="2.4" fill="#fff" stroke="#000"/><circle cx="27" cy="5" r="2.4" fill="#fff" stroke="#000"/>')],
    ["rect", "Rectangle", toolSVG('<rect x="4" y="7" width="24" height="18" fill="none" stroke="#000" stroke-width="3"/>')],
    ["ellipse", "Ellipse", toolSVG('<ellipse cx="16" cy="16" rx="12" ry="9" fill="none" stroke="#000" stroke-width="3"/>')],
  ];
  var toolsEl = $("paint-tools");
  TOOLS.forEach(function (t) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "btn95 tool-btn";
    b.setAttribute("data-tool", t[0]);
    b.setAttribute("aria-label", t[1]);
    b.title = t[1];
    b.innerHTML = t[2];
    b.addEventListener("click", function () { setTool(t[0]); });
    toolsEl.appendChild(b);
  });
  function setTool(tool) {
    if (tool !== "select") stampSelection();
    paint.prevTool = paint.tool;
    paint.tool = tool;
    toolsEl.querySelectorAll(".tool-btn").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-tool") === tool);
    });
    $("paint-shape-opts").hidden = !(tool === "rect" || tool === "ellipse");
    pCanvas.style.cursor = tool === "text" ? "text" : "crosshair";
    var label = TOOLS.filter(function (t) { return t[0] === tool; })[0];
    if (label) pMsg(label[1]);
  }
  document.querySelectorAll("[data-shapefill]").forEach(function (b) {
    b.addEventListener("click", function () {
      paint.shapeFill = b.getAttribute("data-shapefill");
      document.querySelectorAll("[data-shapefill]").forEach(function (x) {
        x.classList.toggle("on", x === b);
      });
    });
  });

  /* ----- colors ----- */
  function setFg(hex, remember) {
    paint.fg = PC.normalizeHex(hex, paint.fg);
    $("paint-fg-sw").style.background = paint.fg;
    $("paint-hex").textContent = paint.fg;
    $("paint-custom").value = paint.fg;
    if (remember !== false) {
      paint.recent = PC.pushRecent(paint.recent, paint.fg, 8);
      renderRecent();
    }
    markSwatches();
  }
  function setBg(hex) {
    paint.bg = PC.normalizeHex(hex, paint.bg);
    $("paint-bg-sw").style.background = paint.bg;
  }
  function markSwatches() {
    document.querySelectorAll("#paint-color-grid .swatch").forEach(function (s) {
      s.classList.toggle("sel", s.getAttribute("data-color") === paint.fg);
    });
  }
  function swatchButton(hex) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "swatch";
    b.style.background = hex;
    b.setAttribute("data-color", hex);
    b.setAttribute("aria-label", hex);
    var longTimer = null, longDone = false;
    b.addEventListener("pointerdown", function (e) {
      longDone = false;
      if (e.pointerType === "touch") {
        longTimer = setTimeout(function () {
          longDone = true;
          setBg(hex);
          pMsg("Background " + hex);
          if (navigator.vibrate) navigator.vibrate(12);
        }, 480);
      }
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) {
      b.addEventListener(ev, function () { clearTimeout(longTimer); });
    });
    b.addEventListener("click", function () { if (!longDone) setFg(hex); });
    b.addEventListener("contextmenu", function (e) { e.preventDefault(); setBg(hex); });
    b.addEventListener("dblclick", function () {
      setFg(hex);
      $("paint-custom").click();
    });
    return b;
  }
  PALETTE.forEach(function (hex) { $("paint-color-grid").appendChild(swatchButton(hex)); });
  function renderRecent() {
    var row = $("paint-recent");
    row.innerHTML = "";
    paint.recent.forEach(function (hex) { row.appendChild(swatchButton(hex)); });
  }
  $("paint-fgbg").addEventListener("click", function () {
    var t = paint.fg; setFg(paint.bg, false); setBg(t);
  });
  $("paint-custom-btn").addEventListener("click", function () { $("paint-custom").click(); });
  $("paint-custom").addEventListener("input", function (e) { setFg(e.target.value); });
  setFg("#000000", false);
  setBg("#ffffff");
  paint.recent = ["#ed1c24", "#00a2e8", "#22b14c", "#fff200"];
  renderRecent();
  markSwatches();

  /* ----- size / zoom controls ----- */
  var sizeInput = $("paint-size");
  function syncSize() {
    paint.size = +sizeInput.value;
    $("paint-size-val").textContent = paint.size;
    $("paint-size-dot").style.setProperty("--dot",
      Math.max(2, Math.min(30, paint.size)) + "px");
  }
  sizeInput.addEventListener("input", syncSize);
  syncSize();
  $("paint-zin").addEventListener("click", function () {
    zoomAt(pView.clientWidth / 2, pView.clientHeight / 2, 1.3);
  });
  $("paint-zout").addEventListener("click", function () {
    zoomAt(pView.clientWidth / 2, pView.clientHeight / 2, 1 / 1.3);
  });
  $("paint-zfit").addEventListener("click", fitPaint);
  $("paint-undo").addEventListener("click", paintUndo);
  $("paint-redo").addEventListener("click", paintRedo);
  syncUndoBtns();

  /* ----- selection ----- */
  function syncSelOpts() { $("paint-sel-opts").hidden = !selection; }
  function stampSelection() {
    if (!selection) return;
    actx.drawImage(selection.canvas, selection.x, selection.y);
    selection = null;
    syncSelOpts();
    queueRender();
  }
  function extractSelection(x, y, w, h) {
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
    var x0 = Math.max(0, x), y0 = Math.max(0, y);
    var x1 = Math.min(art.width, x + w), y1 = Math.min(art.height, y + h);
    if (x1 - x0 < 2 || y1 - y0 < 2) return;
    beginMutation();
    var c = document.createElement("canvas");
    c.width = x1 - x0; c.height = y1 - y0;
    c.getContext("2d").drawImage(art, x0, y0, c.width, c.height, 0, 0, c.width, c.height);
    actx.fillStyle = paint.bg;
    actx.fillRect(x0, y0, c.width, c.height);
    selection = { canvas: c, x: x0, y: y0, w: c.width, h: c.height };
    syncSelOpts();
    afterMutation();
  }
  function copyCanvasImage(canvas) {
    if (navigator.clipboard && window.ClipboardItem && canvas.toBlob) {
      canvas.toBlob(function (blob) {
        if (!blob) return;
        navigator.clipboard.write([new ClipboardItem({ "image/png": blob })])
          .then(function () { pMsg("Copied"); })
          .catch(function () { pMsg("Copy blocked"); });
      });
    } else pMsg("Copy not supported");
  }
  $("sel-copy").addEventListener("click", function () {
    if (selection) copyCanvasImage(selection.canvas);
  });
  $("sel-delete").addEventListener("click", function () {
    if (!selection) return;
    selection = null;
    syncSelOpts();
    afterMutation();
    pMsg("Deleted");
  });
  $("sel-done").addEventListener("click", function () {
    stampSelection();
    afterMutation();
  });
  function pasteImage() {
    if (!navigator.clipboard || !navigator.clipboard.read) {
      pMsg("Paste not supported");
      return;
    }
    navigator.clipboard.read().then(function (items) {
      for (var i = 0; i < items.length; i++) {
        var type = items[i].types.filter(function (t) { return t.indexOf("image/") === 0; })[0];
        if (type) {
          items[i].getType(type).then(function (blob) {
            var url = URL.createObjectURL(blob);
            var img = new Image();
            img.onload = function () {
              stampSelection();
              var fit = PC.fitSize(img.naturalWidth, img.naturalHeight,
                art.width * 0.9, art.height * 0.9, 1);
              var c = document.createElement("canvas");
              c.width = fit.w; c.height = fit.h;
              c.getContext("2d").drawImage(img, 0, 0, fit.w, fit.h);
              selection = {
                canvas: c,
                x: Math.round((art.width - fit.w) / 2),
                y: Math.round((art.height - fit.h) / 2),
                w: fit.w, h: fit.h,
              };
              setTool("select");
              syncSelOpts();
              paint.dirty = true;
              syncPaintTitle();
              queueRender();
              pMsg("Pasted — drag to place");
              URL.revokeObjectURL(url);
            };
            img.src = url;
          });
          return;
        }
      }
      pMsg("No image to paste");
    }).catch(function () { pMsg("Paste blocked"); });
  }


  /* ----- pointer: touch-first drawing ----- */
  var pointers = new Map();
  var stroke = null, pinch = null, panDrag = null, selMove = null;
  var tapSession = null;
  function viewPoint(e) {
    var r = pCanvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  function artPoint(e) {
    var v = viewPoint(e);
    return { x: (v.x - paint.ox) / paint.zoom, y: (v.y - paint.oy) / paint.zoom, vx: v.x, vy: v.y };
  }
  function baseWidth(tool) {
    if (tool === "pencil") return Math.max(1, paint.size / 3);
    if (tool === "eraser") return paint.size * 1.7;
    return paint.size;
  }
  function strokeColor(e) {
    if (paint.tool === "eraser") return paint.bg;
    return e.button === 2 || (stroke && stroke.right) ? paint.bg : paint.fg;
  }
  function drawDot(p, width, color) {
    actx.fillStyle = color;
    actx.beginPath();
    actx.arc(p.x, p.y, Math.max(0.5, width / 2), 0, Math.PI * 2);
    actx.fill();
  }
  function spray(p, color) {
    var radius = Math.max(6, paint.size * 1.9);
    var n = Math.round(14 + paint.size * 2.2);
    actx.fillStyle = color;
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2;
      var r = radius * Math.sqrt(Math.random());
      actx.fillRect(p.x + Math.cos(a) * r, p.y + Math.sin(a) * r, 1.6, 1.6);
    }
  }
  function startStroke(e, p) {
    beginMutation();
    var color = strokeColor(e);
    var w = PC.strokeWidth(baseWidth(paint.tool), e.pointerType, e.pressure, 0);
    stroke = {
      tool: paint.tool, color: color, right: e.button === 2,
      last: p, lastMid: p, width: w, lastT: performance.now(),
      speed: 0, sprayTimer: null, id: e.pointerId,
    };
    if (paint.tool === "airbrush") {
      spray(p, color);
      stroke.sprayTimer = setInterval(function () {
        if (stroke) { spray(stroke.last, stroke.color); queueRender(); }
      }, 45);
    } else {
      drawDot(p, w, color);
    }
    queueRender();
  }
  function moveStroke(e, p) {
    if (!stroke) return;
    var now = performance.now();
    var dt = Math.max(1, now - stroke.lastT);
    var dist = Math.hypot(p.x - stroke.last.x, p.y - stroke.last.y);
    var instSpeed = dist / dt * 1000; // art px per second
    stroke.speed = stroke.speed * 0.65 + instSpeed * 0.35;
    stroke.lastT = now;
    if (stroke.tool === "airbrush") {
      // spray along the path so fast moves stay even
      var steps = Math.max(1, Math.floor(dist / 7));
      for (var i = 1; i <= steps; i++) {
        spray({
          x: stroke.last.x + (p.x - stroke.last.x) * i / steps,
          y: stroke.last.y + (p.y - stroke.last.y) * i / steps,
        }, stroke.color);
      }
      stroke.last = p;
      queueRender();
      return;
    }
    if (dist < 0.55) return; // jitter filter
    var target = PC.strokeWidth(baseWidth(stroke.tool), e.pointerType, e.pressure, stroke.speed);
    stroke.width = stroke.width * 0.6 + target * 0.4;
    var mid = { x: (stroke.last.x + p.x) / 2, y: (stroke.last.y + p.y) / 2 };
    actx.strokeStyle = stroke.color;
    actx.lineWidth = stroke.width;
    actx.lineCap = "round";
    actx.lineJoin = "round";
    actx.beginPath();
    actx.moveTo(stroke.lastMid.x, stroke.lastMid.y);
    actx.quadraticCurveTo(stroke.last.x, stroke.last.y, mid.x, mid.y);
    actx.stroke();
    stroke.lastMid = mid;
    stroke.last = p;
    queueRender();
  }
  function endStroke(commit) {
    if (!stroke) return;
    clearInterval(stroke.sprayTimer);
    stroke = null;
    if (commit) afterMutation();
  }
  function cancelActive() {
    // second finger landed: erase the half-made stroke/shape cleanly
    if (stroke) {
      clearInterval(stroke.sprayTimer);
      stroke = null;
      var snap = undoStack.pop();
      if (snap) restoreArt(snap);
      syncUndoBtns();
    }
    if (shapeDrag) {
      shapeDrag = null;
      var snap2 = undoStack.pop();
      if (snap2) restoreArt(snap2);
      syncUndoBtns();
    }
    selDrag = null;
    selMove = null;
    panDrag = null;
    queueRender();
  }

  /* text tool */
  var textIn = $("paint-textin"), textAt = null;
  function placeText(p) {
    commitText();
    textAt = p;
    var fontPx = 14 + paint.size * 2;
    textIn.hidden = false;
    textIn.value = "";
    textIn.style.left = (paint.ox + p.x * paint.zoom) + "px";
    textIn.style.top = (paint.oy + p.y * paint.zoom) + "px";
    textIn.style.fontSize = Math.max(13, fontPx * paint.zoom) + "px";
    textIn.style.color = paint.fg;
    textIn.style.width = Math.max(140, pView.clientWidth - (paint.ox + p.x * paint.zoom) - 12) + "px";
    setTimeout(function () { textIn.focus(); }, 30);
  }
  function commitText() {
    if (textIn.hidden || !textAt) return;
    var value = textIn.value;
    textIn.hidden = true;
    if (value.trim()) {
      beginMutation();
      var fontPx = 14 + paint.size * 2;
      actx.fillStyle = paint.fg;
      actx.font = "600 " + fontPx + "px Tahoma, sans-serif";
      actx.textBaseline = "top";
      actx.fillText(value, textAt.x, textAt.y + 2);
      afterMutation();
    }
    textAt = null;
  }
  textIn.addEventListener("keydown", function (e) {
    e.stopPropagation();
    if (e.key === "Enter") commitText();
    if (e.key === "Escape") { textIn.hidden = true; textAt = null; }
  });
  textIn.addEventListener("blur", commitText);

  pCanvas.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  pCanvas.addEventListener("pointerdown", function (e) {
    if (!$("paint-gallery").hidden) return;
    e.preventDefault();
    try { pCanvas.setPointerCapture(e.pointerId); } catch (err) {}
    var v = viewPoint(e);
    pointers.set(e.pointerId, { type: e.pointerType, x: v.x, y: v.y });
    if (!tapSession) {
      tapSession = { start: performance.now(), max: 0, moved: 0, last: {} };
    }
    tapSession.max = Math.max(tapSession.max, pointers.size);
    tapSession.last[e.pointerId] = v;

    if (e.pointerType === "pen" && !paint.penMode && !paint.penModeTouched) {
      paint.penMode = true;
      syncPaintChecks();
      pMsg("Pen mode: finger pans");
    }
    if (pointers.size === 2) {
      cancelActive();
      var pts = Array.from(pointers.values());
      pinch = {
        d0: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1,
        mid0: { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 },
        zoom0: paint.zoom, ox0: paint.ox, oy0: paint.oy,
      };
      pinch.artMid = {
        x: (pinch.mid0.x - pinch.ox0) / pinch.zoom0,
        y: (pinch.mid0.y - pinch.oy0) / pinch.zoom0,
      };
      return;
    }
    if (pointers.size > 2) return;

    var p = artPoint(e);
    $("paint-pos").textContent = Math.round(p.x) + ", " + Math.round(p.y);
    if (e.button === 1 || (paint.penMode && e.pointerType === "touch")) {
      panDrag = { x: v.x, y: v.y, ox: paint.ox, oy: paint.oy, id: e.pointerId };
      return;
    }
    if (paint.tool === "fill") {
      beginMutation();
      var img = actx.getImageData(0, 0, art.width, art.height);
      var fill = PC.hexToRgb(e.button === 2 ? paint.bg : paint.fg);
      PC.floodFill(img.data, art.width, art.height, p.x, p.y, fill, 32);
      actx.putImageData(img, 0, 0);
      afterMutation();
    } else if (paint.tool === "pick") {
      var px = Math.floor(PC.clamp(p.x, 0, art.width - 1));
      var py = Math.floor(PC.clamp(p.y, 0, art.height - 1));
      var d = actx.getImageData(px, py, 1, 1).data;
      var hex = PC.rgbToHex(d[0], d[1], d[2]);
      if (e.button === 2) setBg(hex); else setFg(hex);
      pMsg(hex);
      setTool(paint.prevTool === "pick" ? "brush" : paint.prevTool);
    } else if (paint.tool === "text") {
      placeText(p);
    } else if (paint.tool === "select") {
      if (selection && p.x >= selection.x && p.x <= selection.x + selection.w &&
          p.y >= selection.y && p.y <= selection.y + selection.h) {
        selMove = { dx: p.x - selection.x, dy: p.y - selection.y, id: e.pointerId };
      } else {
        stampSelection();
        selDrag = { x0: p.x, y0: p.y, x1: p.x, y1: p.y };
      }
    } else if (paint.tool === "line" || paint.tool === "rect" || paint.tool === "ellipse") {
      beginMutation();
      shapeDrag = {
        tool: paint.tool, x0: p.x, y0: p.y, x1: p.x, y1: p.y,
        color: e.button === 2 ? paint.bg : paint.fg, id: e.pointerId,
      };
      queueRender();
    } else {
      startStroke(e, p);
    }
  });
  pCanvas.addEventListener("pointermove", function (e) {
    var v = viewPoint(e);
    if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { type: e.pointerType, x: v.x, y: v.y });
    if (tapSession && tapSession.last[e.pointerId]) {
      var lp = tapSession.last[e.pointerId];
      tapSession.moved += Math.hypot(v.x - lp.x, v.y - lp.y);
      tapSession.last[e.pointerId] = v;
    }
    var p = artPoint(e);
    $("paint-pos").textContent = Math.round(p.x) + ", " + Math.round(p.y);
    if (pinch && pointers.size >= 2) {
      var pts = Array.from(pointers.values()).slice(0, 2);
      var d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      var mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      paint.zoom = PC.clampZoom(pinch.zoom0 * d / pinch.d0);
      paint.ox = mid.x - pinch.artMid.x * paint.zoom;
      paint.oy = mid.y - pinch.artMid.y * paint.zoom;
      queueRender();
      return;
    }
    if (panDrag && panDrag.id === e.pointerId) {
      paint.ox = panDrag.ox + v.x - panDrag.x;
      paint.oy = panDrag.oy + v.y - panDrag.y;
      queueRender();
      return;
    }
    if (stroke && stroke.id === e.pointerId) {
      var events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      if (!events.length) events = [e];
      events.forEach(function (ev) { moveStroke(ev, artPoint(ev)); });
    } else if (shapeDrag && shapeDrag.id === e.pointerId) {
      shapeDrag.x1 = p.x; shapeDrag.y1 = p.y;
      if (e.shiftKey && shapeDrag.tool !== "line") {
        var dx = shapeDrag.x1 - shapeDrag.x0, dy = shapeDrag.y1 - shapeDrag.y0;
        var m = Math.max(Math.abs(dx), Math.abs(dy));
        shapeDrag.x1 = shapeDrag.x0 + Math.sign(dx || 1) * m;
        shapeDrag.y1 = shapeDrag.y0 + Math.sign(dy || 1) * m;
      }
      queueRender();
    } else if (selDrag) {
      selDrag.x1 = p.x; selDrag.y1 = p.y;
      queueRender();
    } else if (selMove && selection) {
      selection.x = Math.round(p.x - selMove.dx);
      selection.y = Math.round(p.y - selMove.dy);
      queueRender();
    }
  });
  function pointerEnd(e) {
    pointers.delete(e.pointerId);
    if (pinch && pointers.size < 2) pinch = null;
    if (panDrag && panDrag.id === e.pointerId) panDrag = null;
    if (stroke && stroke.id === e.pointerId) endStroke(true);
    if (shapeDrag && shapeDrag.id === e.pointerId) {
      drawShape(actx, shapeDrag, false);
      shapeDrag = null;
      afterMutation();
    }
    if (selDrag) {
      var s = selDrag;
      selDrag = null;
      extractSelection(Math.min(s.x0, s.x1), Math.min(s.y0, s.y1),
        Math.abs(s.x1 - s.x0), Math.abs(s.y1 - s.y0));
      queueRender();
    }
    if (selMove) { selMove = null; paint.dirty = true; syncPaintTitle(); }
    if (pointers.size === 0 && tapSession) {
      var dur = performance.now() - tapSession.start;
      var max = tapSession.max, moved = tapSession.moved;
      tapSession = null;
      if (dur < 340 && moved < 14 && e.pointerType === "touch") {
        if (max === 2) paintUndo();
        else if (max === 3) paintRedo();
      }
    }
  }
  pCanvas.addEventListener("pointerup", pointerEnd);
  pCanvas.addEventListener("pointercancel", pointerEnd);
  pCanvas.addEventListener("wheel", function (e) {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      var v = viewPoint(e);
      zoomAt(v.x, v.y, e.deltaY < 0 ? 1.12 : 1 / 1.12);
    }
  }, { passive: false });

  /* ----- file / gallery / menus ----- */
  var pendingPaintAction = null;
  function confirmPaintIfDirty(action) {
    if (!paint.dirty) { action(); return; }
    pendingPaintAction = action;
    $("paint-confirm").hidden = false;
  }
  $("paint-confirm-save").addEventListener("click", function () {
    $("paint-confirm").hidden = true;
    savePaintPNG();
    if (pendingPaintAction) pendingPaintAction();
    pendingPaintAction = null;
  });
  $("paint-confirm-no").addEventListener("click", function () {
    $("paint-confirm").hidden = true;
    if (pendingPaintAction) pendingPaintAction();
    pendingPaintAction = null;
  });
  $("paint-confirm-cancel").addEventListener("click", function () {
    $("paint-confirm").hidden = true;
    pendingPaintAction = null;
  });
  function savePaintPNG() {
    stampSelection();
    if (art.toBlob) {
      art.toBlob(function (blob) {
        if (!blob) return;
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = paint.name.replace(/[^\w\- ]+/g, "-") + ".png";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      }, "image/png");
    }
    paint.dirty = false;
    syncPaintTitle();
    pMsg("Saved PNG");
  }
  var sizeMode = "new";
  function showSizeBar(mode) {
    sizeMode = mode;
    $("paint-w").value = art.width;
    $("paint-h").value = art.height;
    $("paint-preset").value = "custom";
    $("paint-sizebar").hidden = false;
  }
  $("paint-preset").addEventListener("change", function () {
    var v = this.value;
    if (v !== "custom") {
      var parts = v.split("x");
      $("paint-w").value = parts[0];
      $("paint-h").value = parts[1];
    }
  });
  $("paint-size-cancel").addEventListener("click", function () {
    $("paint-sizebar").hidden = true;
  });
  $("paint-size-go").addEventListener("click", function () {
    var size = PC.clampCanvasSize(+$("paint-w").value, +$("paint-h").value);
    $("paint-sizebar").hidden = true;
    if (sizeMode === "new") {
      beginMutation();
      art.width = size.w; art.height = size.h;
      actx.fillStyle = paint.bg;
      actx.fillRect(0, 0, size.w, size.h);
      paint.name = "Untitled";
      paint.dirty = false;
      undoStack = []; redoStack = []; syncUndoBtns();
      syncPaintTitle();
      fitPaint();
      scheduleAutosave();
      pMsg("New " + size.w + " × " + size.h);
    } else {
      beginMutation();
      var old = snapshotArt();
      art.width = size.w; art.height = size.h;
      actx.fillStyle = paint.bg;
      actx.fillRect(0, 0, size.w, size.h);
      actx.drawImage(old, 0, 0);
      afterMutation();
      fitPaint();
      pMsg("Canvas " + size.w + " × " + size.h);
    }
  });
  $("paint-file").addEventListener("change", function (e) {
    var file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    var url = URL.createObjectURL(file);
    confirmPaintIfDirty(function () {
      beginMutation();
      loadImageIntoArt(url, file.name.replace(/\.[^.]+$/, ""), function () {
        paint.dirty = true;
        syncPaintTitle();
        scheduleAutosave();
        pMsg("Opened");
        URL.revokeObjectURL(url);
      });
    });
  });

  function readGallery() {
    try {
      var g = JSON.parse(localStorage.getItem("xms.pictures") || "[]");
      return Array.isArray(g) ? g : [];
    } catch (e) { return []; }
  }
  function writeGallery(list) {
    localStorage.setItem("xms.pictures", JSON.stringify(list));
  }
  var nameMode = "gallery", renameId = null;
  function showNameBar(mode, value) {
    nameMode = mode;
    $("paint-name").value = value;
    $("paint-name-msg").textContent = "";
    $("paint-namebar").hidden = false;
    setTimeout(function () { $("paint-name").focus(); $("paint-name").select(); }, 30);
  }
  $("paint-name-cancel").addEventListener("click", function () {
    $("paint-namebar").hidden = true;
  });
  $("paint-name").addEventListener("keydown", function (e) {
    e.stopPropagation();
    if (e.key === "Enter") $("paint-name-go").click();
    if (e.key === "Escape") $("paint-namebar").hidden = true;
  });
  $("paint-name-go").addEventListener("click", function () {
    var name = $("paint-name").value.trim() || "Picture";
    if (nameMode === "rename") {
      var list = readGallery().map(function (p) {
        return p.id === renameId ? Object.assign({}, p, { name: name }) : p;
      });
      try { writeGallery(list); } catch (e) {}
      $("paint-namebar").hidden = true;
      renderGallery();
      return;
    }
    stampSelection();
    var url = compressedDataUrl(900, 0.9);
    if (PC.dataUrlBytes(url) > 420000) url = compressedDataUrl(700, 0.82);
    var item = {
      id: "p" + Date.now(), name: name, ts: Date.now(),
      img: url, w: art.width, h: art.height,
    };
    var res = PC.galleryAdd(readGallery(), item);
    if (res.error) {
      $("paint-name-msg").textContent = res.error;
      return;
    }
    try {
      writeGallery(res.list);
    } catch (e) {
      $("paint-name-msg").textContent = "Storage full. Delete one first.";
      return;
    }
    paint.name = name;
    paint.dirty = false;
    syncPaintTitle();
    $("paint-namebar").hidden = true;
    pMsg("Saved to My Pictures");
  });
  function renderGallery() {
    var grid = $("gallery-grid");
    var list = readGallery().slice().sort(function (a, b) { return b.ts - a.ts; });
    grid.innerHTML = "";
    $("gallery-msg").textContent = list.length + " / " + PC.GALLERY_MAX;
    if (!list.length) {
      grid.innerHTML = '<div class="gallery-empty">No pictures yet.</div>';
      return;
    }
    list.forEach(function (pic) {
      var card = document.createElement("div");
      card.className = "pic-card";
      var img = document.createElement("img");
      img.src = pic.img;
      img.alt = "";
      var nm = document.createElement("span");
      nm.className = "pic-name";
      nm.textContent = pic.name;
      var btns = document.createElement("div");
      btns.className = "pic-btns";
      [["Open", function () {
        confirmPaintIfDirty(function () {
          beginMutation();
          loadImageIntoArt(pic.img, pic.name, function () {
            $("paint-gallery").hidden = true;
            paint.dirty = false;
            syncPaintTitle();
            scheduleAutosave();
            pMsg("Opened " + pic.name);
          });
        });
      }], ["Rename", function () {
        renameId = pic.id;
        showNameBar("rename", pic.name);
      }], ["Delete", function () {
        try { writeGallery(readGallery().filter(function (p) { return p.id !== pic.id; })); }
        catch (e) {}
        renderGallery();
      }]].forEach(function (pair) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "btn95 btn-sm";
        b.textContent = pair[0];
        b.addEventListener("click", pair[1]);
        btns.appendChild(b);
      });
      card.appendChild(img);
      card.appendChild(nm);
      card.appendChild(btns);
      grid.appendChild(card);
    });
  }
  $("gallery-close").addEventListener("click", function () {
    $("paint-gallery").hidden = true;
  });

  function syncPaintChecks() {
    document.querySelector('[data-pcheck="tools"]').textContent = paint.showTools ? "✓" : "";
    document.querySelector('[data-pcheck="colors"]').textContent = paint.showColors ? "✓" : "";
    document.querySelector('[data-pcheck="status"]').textContent = paint.showStatus ? "✓" : "";
    document.querySelector('[data-pcheck="grid"]').textContent = paint.grid ? "✓" : "";
    document.querySelector('[data-pcheck="pen"]').textContent = paint.penMode ? "✓" : "";
    toolsEl.hidden = !paint.showTools;
    $("paint-colors").hidden = !paint.showColors;
    $("paint-status").style.display = paint.showStatus ? "" : "none";
    queueRender();
  }
  function flipPaint(horizontal) {
    stampSelection();
    beginMutation();
    var old = snapshotArt();
    actx.save();
    actx.translate(horizontal ? art.width : 0, horizontal ? 0 : art.height);
    actx.scale(horizontal ? -1 : 1, horizontal ? 1 : -1);
    actx.drawImage(old, 0, 0);
    actx.restore();
    afterMutation();
  }
  function paintAction(act) {
    if (act === "new") confirmPaintIfDirty(function () { showSizeBar("new"); });
    else if (act === "open") $("paint-file").click();
    else if (act === "save") savePaintPNG();
    else if (act === "gallery-save") {
      showNameBar("gallery", paint.name === "Untitled"
        ? "Picture " + (readGallery().length + 1) : paint.name);
    }
    else if (act === "gallery") { renderGallery(); $("paint-gallery").hidden = false; }
    else if (act.indexOf("wp-") === 0) setWallpaper(act.slice(3));
    else if (act === "undo") paintUndo();
    else if (act === "redo") paintRedo();
    else if (act === "copy") copyCanvasImage(selection ? selection.canvas : art);
    else if (act === "paste") pasteImage();
    else if (act === "clear") {
      beginMutation();
      actx.fillStyle = paint.bg;
      actx.fillRect(0, 0, art.width, art.height);
      afterMutation();
    }
    else if (act === "view-tools") { paint.showTools = !paint.showTools; syncPaintChecks(); }
    else if (act === "view-colors") { paint.showColors = !paint.showColors; syncPaintChecks(); }
    else if (act === "view-status") { paint.showStatus = !paint.showStatus; syncPaintChecks(); }
    else if (act === "view-grid") { paint.grid = !paint.grid; syncPaintChecks(); }
    else if (act === "zoom-in") zoomAt(pView.clientWidth / 2, pView.clientHeight / 2, 1.3);
    else if (act === "zoom-out") zoomAt(pView.clientWidth / 2, pView.clientHeight / 2, 1 / 1.3);
    else if (act === "zoom-fit") fitPaint();
    else if (act === "zoom-100") {
      paint.zoom = 1;
      paint.ox = (pView.clientWidth - art.width) / 2;
      paint.oy = (pView.clientHeight - art.height) / 2;
      queueRender();
    }
    else if (act === "flip-h") flipPaint(true);
    else if (act === "flip-v") flipPaint(false);
    else if (act === "invert") {
      stampSelection();
      beginMutation();
      var img = actx.getImageData(0, 0, art.width, art.height);
      var d = img.data;
      for (var i = 0; i < d.length; i += 4) {
        d[i] = 255 - d[i]; d[i + 1] = 255 - d[i + 1]; d[i + 2] = 255 - d[i + 2];
      }
      actx.putImageData(img, 0, 0);
      afterMutation();
    }
    else if (act === "canvas-size") showSizeBar("resize");
    else if (act === "pen-mode") {
      paint.penMode = !paint.penMode;
      paint.penModeTouched = true;
      syncPaintChecks();
      pMsg(paint.penMode ? "Pen mode: finger pans" : "Finger draws");
    }
    else if (act === "about") {
      openSmall("About", "paint",
        "Paint\nFinger or pen to draw.\nPinch to zoom. Two-finger tap: undo.", false);
    }
  }
  document.querySelectorAll("[data-paint]").forEach(function (b) {
    b.addEventListener("click", function () { paintAction(b.getAttribute("data-paint")); });
  });
  document.addEventListener("keydown", function (e) {
    if (!isActive("win-paint")) return;
    var t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT")) return;
    var mod = e.ctrlKey || e.metaKey;
    var k = e.key.toLowerCase();
    if (mod) {
      var map = { z: "undo", y: "redo", s: "save", n: "new", o: "open", c: "copy", v: "paste" };
      if (map[k]) { e.preventDefault(); paintAction(map[k]); }
      return;
    }
    if (e.key === "Delete" || e.key === "Backspace") {
      if (selection) { e.preventDefault(); $("sel-delete").click(); }
      return;
    }
    if (e.key === "Escape" && selection) { stampSelection(); afterMutation(); return; }
    var tools = { b: "brush", p: "pencil", e: "eraser", g: "fill", i: "pick",
      t: "text", l: "line", r: "rect", o: "ellipse", m: "select", a: "airbrush" };
    if (tools[k]) setTool(tools[k]);
    else if (k === "[") { sizeInput.value = Math.max(1, paint.size - 2); syncSize(); }
    else if (k === "]") { sizeInput.value = Math.min(64, paint.size + 2); syncSize(); }
  });
  setTool("brush");
  syncPaintChecks();
  syncPaintTitle();
  // test hook for automated checks
  window.__paint = {
    state: function () {
      return {
        tool: paint.tool, fg: paint.fg, bg: paint.bg, size: paint.size,
        zoom: paint.zoom, ox: paint.ox, oy: paint.oy, w: art.width, h: art.height, name: paint.name,
        dirty: paint.dirty, undo: undoStack.length, redo: redoStack.length,
        gallery: readGallery().length, penMode: paint.penMode,
        hasSelection: !!selection,
      };
    },
    pixel: function (x, y) {
      var d = actx.getImageData(x, y, 1, 1).data;
      return [d[0], d[1], d[2], d[3]];
    },
    setTool: setTool,
    setFg: function (hex) { setFg(hex); },
    setSize: function (n) { sizeInput.value = n; syncSize(); },
    fit: fitPaint,
    clear: function () { paintAction("clear"); },
  };



  /* ================= shared sound (synthesized, no samples) ================= */
  var soundOn = true;
  try {
    var savedSound = JSON.parse(localStorage.getItem("xms.sound") || "null");
    if (savedSound && savedSound.on === false) soundOn = false;
  } catch (e) {}
  var audioCtx = null, masterGain = null, liveNodes = [];
  function ensureAudio() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.5;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }
  function trackNode(n) { liveNodes.push(n); return n; }
  function stopSounds() {
    liveNodes.forEach(function (n) {
      try { n.stop(); } catch (e) {}
      try { n.disconnect(); } catch (e) {}
    });
    liveNodes = [];
  }
  function tone(freq, t0, dur, type, vol, slideTo) {
    if (!soundOn) return;
    var ctx = ensureAudio(); if (!ctx) return;
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol || 0.08, t0 + 0.012);
    g.gain.setValueAtTime(vol || 0.08, t0 + Math.max(0.012, dur - 0.03));
    g.gain.linearRampToValueAtTime(0, t0 + dur);
    o.connect(g); g.connect(masterGain);
    trackNode(o);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function noiseBurst(t0, dur, vol, filterFreq) {
    if (!soundOn) return;
    var ctx = ensureAudio(); if (!ctx) return;
    var len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    var src = ctx.createBufferSource(); src.buffer = buf;
    var f = ctx.createBiquadFilter(); f.type = "bandpass";
    f.frequency.value = filterFreq || 1800; f.Q.value = 0.7;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol || 0.05, t0 + 0.02);
    g.gain.setValueAtTime(vol || 0.05, t0 + Math.max(0.02, dur - 0.04));
    g.gain.linearRampToValueAtTime(0, t0 + dur);
    src.connect(f); f.connect(g); g.connect(masterGain);
    trackNode(src);
    src.start(t0); src.stop(t0 + dur + 0.05);
  }
  function nowT() { var ctx = ensureAudio(); return ctx ? ctx.currentTime : 0; }
  function dingSound() {
    if (!soundOn) return;
    var t = nowT() + 0.01;
    tone(1318, t, 0.16, "sine", 0.07);
    tone(1760, t + 0.11, 0.28, "sine", 0.07);
  }
  function buzzSound() {
    if (!soundOn) return;
    var t = nowT() + 0.01;
    for (var i = 0; i < 5; i++) tone(95, t + i * 0.09, 0.07, "square", 0.09);
  }
  function winkSound() {
    if (!soundOn) return;
    var t = nowT() + 0.01;
    [880, 1174, 1568].forEach(function (f, i) { tone(f, t + i * 0.09, 0.16, "triangle", 0.08); });
  }
  function mailSound() {
    if (!soundOn) return;
    var t = nowT() + 0.01;
    tone(1046, t, 0.14, "triangle", 0.09);
    tone(1318, t + 0.12, 0.14, "triangle", 0.09);
    tone(1568, t + 0.24, 0.34, "triangle", 0.09);
  }
  function setSound(on) {
    soundOn = !!on;
    try { localStorage.setItem("xms.sound", JSON.stringify({ on: soundOn })); } catch (e) {}
    var chk = document.querySelector('[data-mcheck="sound"]');
    if (chk) chk.textContent = soundOn ? "✓" : "";
    var btn = $("aol-sound-btn");
    if (btn) btn.setAttribute("aria-pressed", soundOn ? "true" : "false");
    if (!soundOn) stopSounds();
  }

  /* modem handshake, synthesized per phase */
  function modemPhaseSound(phase, number) {
    if (!soundOn) return;
    stopSounds();
    var t = nowT() + 0.03, i;
    if (phase === "dialing") {
      tone(350, t, 0.85, "sine", 0.05);
      tone(440, t, 0.85, "sine", 0.05);
      var tones = window.DialCore.dtmfTones(number || "5551995");
      tones.forEach(function (pair, j) {
        var tt = t + 0.95 + j * 0.17;
        tone(pair[0], tt, 0.12, "sine", 0.055);
        tone(pair[1], tt, 0.12, "sine", 0.055);
      });
      var ringAt = t + 0.95 + tones.length * 0.17 + 0.25;
      tone(440, ringAt, 0.7, "sine", 0.045);
      tone(480, ringAt, 0.7, "sine", 0.045);
    } else if (phase === "verifying") {
      tone(2100, t, 0.55, "sine", 0.05);
      noiseBurst(t + 0.5, 0.5, 0.035, 2400);
      for (i = 0; i < 9; i++) {
        var f = 900 + Math.random() * 1600;
        tone(f, t + 0.65 + i * 0.13, 0.11, "square", 0.028, f * (0.7 + Math.random() * 0.7));
      }
      noiseBurst(t + 1.75, 0.35, 0.045, 1500);
      tone(2250, t + 1.8, 0.3, "sine", 0.04, 1800);
    } else if (phase === "logging") {
      for (i = 0; i < 6; i++) {
        tone(1200 + i * 160, t + i * 0.14, 0.1, "triangle", 0.04);
        if (i % 2) noiseBurst(t + i * 0.14, 0.09, 0.022, 2600);
      }
      tone(1568, t + 0.95, 0.3, "sine", 0.06);
    }
  }
  function disconnectSound() {
    if (!soundOn) return;
    stopSounds();
    var t = nowT() + 0.01;
    tone(1200, t, 0.12, "square", 0.035, 500);
    noiseBurst(t + 0.1, 0.18, 0.03, 900);
    tone(350, t + 0.32, 0.3, "sine", 0.04);
    tone(440, t + 0.32, 0.3, "sine", 0.04);
  }

  /* ================= Dial-Up Networking (fake) ================= */
  var DialCore = window.DialCore;
  var dial = {
    state: "idle", speed: 0, since: 0, bytesIn: 0, bytesOut: 0,
    timers: [], tickTimer: null, pending: null, muted: false,
  };
  function dialClearTimers() {
    dial.timers.forEach(clearTimeout);
    dial.timers = [];
  }
  function dialShow(pane) {
    $("dial-form").hidden = pane !== "form";
    $("dial-progress").hidden = pane !== "progress";
    $("dial-connected").hidden = pane !== "connected";
    $("dial-title").textContent =
      pane === "connected" ? "Connected" :
      pane === "progress" ? "Connecting..." : "Connect To";
    setWinTitle("win-dial", $("dial-title").textContent);
  }
  function dialProgress(pct) { $("dial-progress-bar").style.width = pct + "%"; }
  function dialSetState(next) {
    dial.state = next;
    $("dial-status-text").textContent = DialCore.STATUS_TEXT[next] || next;
  }
  function dialFinish() {
    dialClearTimers();
    dialStopAudio();
    stopSounds();
    dialSetState("connected");
    dial.speed = DialCore.pickSpeed();
    dial.since = Date.now();
    dial.bytesIn = 1200 + Math.floor(Math.random() * 3000);
    dial.bytesOut = 600 + Math.floor(Math.random() * 1500);
    $("dial-speed").textContent = "Connected at " + DialCore.speedLabel(dial.speed);
    $("dial-speed-note").textContent = DialCore.speedNote(dial.speed);
    dialShow("connected");
    $("tray-conn").hidden = false;
    dingSound();
    clearInterval(dial.tickTimer);
    dial.tickTimer = setInterval(function () {
      if (dial.state !== "connected") return;
      dial.bytesIn += Math.floor(Math.random() * 2600);
      dial.bytesOut += Math.floor(Math.random() * 900);
      $("dial-duration").textContent = DialCore.formatDuration((Date.now() - dial.since) / 1000);
      $("dial-bytes-in").textContent = DialCore.formatBytes(dial.bytesIn);
      $("dial-bytes-out").textContent = DialCore.formatBytes(dial.bytesOut);
    }, 1000);
    $("dial-duration").textContent = "0:00:00";
    $("dial-bytes-in").textContent = DialCore.formatBytes(dial.bytesIn);
    $("dial-bytes-out").textContent = DialCore.formatBytes(dial.bytesOut);
    var cb = dial.pending;
    dial.pending = null;
    if (cb) setTimeout(cb, 350);
  }
  function dialStopAudio() {
    var a = $("dial-audio");
    if (a) { try { a.pause(); a.currentTime = 0; } catch (e) {} }
    if (dial.audioTimer) { clearInterval(dial.audioTimer); dial.audioTimer = null; }
  }
  // Real modem recording (audio/modem.mp3, public domain — see CREDITS.md),
  // lazy-loaded on Connect. Phase marks match the edited recording:
  // dial tone + DTMF, answer chirps, handshake screech + training.
  function dialRunRecording() {
    var a = $("dial-audio");
    if (!a) return false;
    if (!a.getAttribute("src")) a.src = "audio/modem.mp3";
    a.muted = dial.muted;
    var started = false, fellBack = false;
    function fallback() {
      if (fellBack || started) return;
      fellBack = true;
      dialStopAudio();
      if (DialCore.isConnecting(dial.state)) dialRunPhases();
    }
    a.onended = function () {
      dialStopAudio();
      if (DialCore.isConnecting(dial.state)) dialFinish();
    };
    a.onerror = fallback;
    dialSetState("dialing");
    dialProgress(6);
    var p;
    try { p = a.play(); } catch (e) { fallback(); return true; }
    if (p && p.catch) p.catch(fallback);
    dial.audioTimer = setInterval(function () {
      if (!DialCore.isConnecting(dial.state)) { dialStopAudio(); return; }
      if (a.currentTime > 0.05) started = true;
      var t = a.currentTime, dur = a.duration || 14.1;
      dialSetState(t < 3.3 ? "dialing" : t < 6.2 ? "verifying" : "logging");
      dialProgress(Math.min(98, 6 + 92 * t / dur));
    }, 200);
    dial.timers.push(setTimeout(function () {
      if (!started) fallback();
    }, 3500));
    // safety net if 'ended' never fires
    dial.timers.push(setTimeout(function () {
      if (DialCore.isConnecting(dial.state)) { dialStopAudio(); dialFinish(); }
    }, 20000));
    return true;
  }
  function dialRunPhases() {
    var phases = [
      ["dialing", 3000, 34],
      ["verifying", 2300, 68],
      ["logging", 1500, 92],
    ];
    var at = 0;
    phases.forEach(function (ph, i) {
      dial.timers.push(setTimeout(function () {
        if (!DialCore.isConnecting(dial.state)) return;
        dialSetState(ph[0]);
        dialProgress(ph[2]);
        if (!dial.muted) modemPhaseSound(ph[0], $("dial-number").value);
      }, at));
      at += ph[1];
      if (i < phases.length - 1) {
        dial.timers.push(setTimeout(function () {
          dial.state = DialCore.transition(dial.state, "next");
        }, at - 10));
      }
    });
    dial.timers.push(setTimeout(function () {
      if (DialCore.isConnecting(dial.state)) dialFinish();
    }, at));
  }
  function startDial(onConnected) {
    openWin("win-dial");
    if (dial.state === "connected") {
      dialShow("connected");
      if (onConnected) setTimeout(onConnected, 200);
      return;
    }
    if (onConnected) dial.pending = onConnected;
    if (DialCore.isConnecting(dial.state)) { dialShow("progress"); return; }
    ensureAudio();
    dial.state = DialCore.transition(dial.state, "connect");
    dialShow("progress");
    dialProgress(6);
    if (soundOn && !dial.muted) dialRunRecording();
    else dialRunPhases();
  }
  function dialCancel(mom) {
    dialClearTimers();
    dialStopAudio();
    stopSounds();
    dial.state = DialCore.transition(dial.state, mom ? "fail" : "cancel");
    if (dial.state !== "idle") dial.state = "idle";
    dial.pending = null;
    dialShow("form");
    if (mom) {
      disconnectSound();
      openSmall("Connection lost", "dialup",
        "Mom picked up the phone.\nConnection lost.", false);
    }
  }
  function dialDisconnect() {
    if (dial.state !== "connected") return;
    dial.state = DialCore.transition(dial.state, "disconnect");
    clearInterval(dial.tickTimer);
    $("tray-conn").hidden = true;
    dialShow("form");
    disconnectSound();
  }
  $("dial-connect").addEventListener("click", function () { startDial(null); });
  $("dial-cancel").addEventListener("click", function () { closeWin("win-dial"); });
  $("dial-stop").addEventListener("click", function () { dialCancel(false); });
  $("dial-skip").addEventListener("click", function () {
    if (DialCore.isConnecting(dial.state)) dialFinish();
  });
  $("dial-mute").addEventListener("click", function () {
    dial.muted = !dial.muted;
    this.textContent = dial.muted ? "Unmute" : "Mute";
    var a = $("dial-audio");
    if (a) a.muted = dial.muted;
    if (dial.muted) stopSounds();
  });
  $("dial-disconnect").addEventListener("click", dialDisconnect);
  $("dial-hide").addEventListener("click", function () { closeWin("win-dial"); });
  $("dial-props").addEventListener("click", function () {
    openSmall("Dial properties", "dialup",
      "Modem: BeefModem 56k\nPort: COM2\nSpeaker volume: Loud\nWait for dial tone: Yes", false);
  });
  $("tray-conn").addEventListener("click", function () {
    openWin("win-dial");
    if (dial.state === "connected") dialShow("connected");
  });
  document.querySelectorAll("[data-dial]").forEach(function (b) {
    b.addEventListener("click", function () {
      var act = b.getAttribute("data-dial");
      if (act === "mom") {
        if (DialCore.isConnecting(dial.state)) dialCancel(true);
        else openSmall("Mom", "dialup",
          "Mom is not on the phone right now.\nStart connecting, then try again.", false);
      } else if (act === "about") {
        openSmall("About", "dialup",
          "Dial-Up Networking\nJust for fun. No real dialing.\nModem sound: William Termini, public domain.", false);
      }
    });
  });
  // Gate for MSN/AOL sign-in: connected -> go; else ask Dial / Work Offline.
  function requireConnection(promptEl, proceed) {
    if (dial.state === "connected") { proceed(); return; }
    promptEl.hidden = false;
    promptEl._proceed = proceed;
  }
  function wireConnPrompt(promptEl, dialBtn, offlineBtn) {
    dialBtn.addEventListener("click", function () {
      promptEl.hidden = true;
      var proceed = promptEl._proceed;
      startDial(proceed);
    });
    offlineBtn.addEventListener("click", function () {
      promptEl.hidden = true;
      if (promptEl._proceed) promptEl._proceed();
    });
  }

  /* ================= avatars + emoticon faces (hand-drawn SVG) ================= */
  function avatarSvg(id) {
    var head = '<svg viewBox="0 0 64 64" aria-hidden="true">';
    if (id === "xiaobai") return head +
      '<rect width="64" height="64" fill="#ffeef4"/>' +
      '<path d="M14 64c2-12 8-17 18-17s16 5 18 17z" fill="#fff" stroke="#c9a7b8"/>' +
      '<path d="M26 47h12l-6 7z" fill="#ffd9c2"/>' +
      '<ellipse cx="32" cy="30" rx="17" ry="19" fill="#ffe9d2"/>' +
      '<path d="M14 32c-2-16 6-26 18-26s20 10 18 26c-1-9-4-14-8-16-6 3-14 3-20 0-4 2-7 7-8 16z" fill="#3a2a22"/>' +
      '<circle cx="20" cy="36" r="3.4" fill="#ffb7a5"/><circle cx="44" cy="36" r="3.4" fill="#ffb7a5"/>' +
      '<ellipse cx="25" cy="31" rx="3.6" ry="4.4" fill="#fff" stroke="#333"/><ellipse cx="39" cy="31" rx="3.6" ry="4.4" fill="#fff" stroke="#333"/>' +
      '<circle cx="25.6" cy="32" r="1.9" fill="#222"/><circle cx="39.6" cy="32" r="1.9" fill="#222"/>' +
      '<path d="M24 41c3 3 13 3 16 0" fill="none" stroke="#a34a5e" stroke-width="1.8" stroke-linecap="round"/>' +
      '<rect x="28.6" y="41.6" width="6.8" height="6" rx="1" fill="#fff" stroke="#999"/><path d="M32 41.6v6" stroke="#999"/>' +
      '</svg>';
    if (id === "xiaohua") return head +
      '<rect width="64" height="64" fill="#fff4e0"/>' +
      '<path d="M12 64c2-13 9-19 20-19s18 6 20 19z" fill="#f2762e"/>' +
      '<path d="M25 45h14l-7 8z" fill="#d99a63"/>' +
      '<g fill="#5a3421"><circle cx="15" cy="24" r="8"/><circle cx="17" cy="38" r="7"/><circle cx="49" cy="24" r="8"/>' +
      '<circle cx="47" cy="38" r="7"/><circle cx="24" cy="12" r="8"/><circle cx="40" cy="12" r="8"/><circle cx="32" cy="9" r="8"/></g>' +
      '<ellipse cx="32" cy="30" rx="15.5" ry="18" fill="#d99a63"/>' +
      '<path d="M17 26c1-11 7-17 15-17s14 6 15 17c-3-7-7-10-15-10s-12 3-15 10z" fill="#5a3421"/>' +
      '<circle cx="21" cy="37" r="3" fill="#e88a5a"/><circle cx="43" cy="37" r="3" fill="#e88a5a"/>' +
      '<path d="M21 30c1.6-2.4 5-2.4 6.6 0M36.4 30c1.6-2.4 5-2.4 6.6 0" fill="none" stroke="#333" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M23 39c3 5 15 5 18 0-1 6-5 8-9 8s-8-2-9-8z" fill="#fff" stroke="#a34a3a"/>' +
      '<circle cx="16.5" cy="43" r="2.2" fill="#f2c531"/><circle cx="47.5" cy="43" r="2.2" fill="#f2c531"/>' +
      '</svg>';
    if (id === "xiaoqiang") return head +
      '<rect width="64" height="64" fill="#e3f0fb"/>' +
      '<path d="M8 64c1-14 7-20 14-22l4 6h12l4-6c7 2 13 8 14 22z" fill="#2f6fb2"/>' +
      '<path d="M22 42c3 5 17 5 20 0l-2 8H24z" fill="#e0aa72"/>' +
      '<ellipse cx="32" cy="28" rx="15" ry="17.5" fill="#e8b57e"/>' +
      '<path d="M17 25c0-11 6-17 15-17s15 6 15 17c-2-6-4-8-7-9-5 2-11 2-16 0-3 1-5 3-7 9z" fill="#222"/>' +
      '<path d="M21 26h7M36 26h7" stroke="#333" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="24.5" cy="30" r="1.9" fill="#222"/><circle cx="39.5" cy="30" r="1.9" fill="#222"/>' +
      '<path d="M24 39c3 3.4 13 3.4 16 0" fill="none" stroke="#8a4b2a" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M26 42h12" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>' +
      '</svg>';
    // monster (me)
    return head +
      '<rect width="64" height="64" fill="#e6f7e6"/>' +
      '<path d="M20 14c-4-6-9-7-11-5 3 1 4 4 4 8zM44 14c4-6 9-7 11-5-3 1-4 4-4 8z" fill="#f2c531" stroke="#a87900"/>' +
      '<ellipse cx="32" cy="36" rx="21" ry="24" fill="#57b84a"/>' +
      '<ellipse cx="32" cy="48" rx="12" ry="11" fill="#d8f3c8"/>' +
      '<ellipse cx="24" cy="30" rx="5" ry="6.4" fill="#fff"/><ellipse cx="40" cy="30" rx="5" ry="6.4" fill="#fff"/>' +
      '<circle cx="25" cy="31.4" r="2.7" fill="#222"/><circle cx="41" cy="31.4" r="2.7" fill="#222"/>' +
      '<circle cx="18" cy="40" r="3.4" fill="#ffb7a5"/><circle cx="46" cy="40" r="3.4" fill="#ffb7a5"/>' +
      '<path d="M22 42c4 4 16 4 20 0" fill="none" stroke="#1d5c1d" stroke-width="2.2" stroke-linecap="round"/>' +
      '<rect x="27" y="43" width="4.6" height="6" rx="1" fill="#fff" stroke="#999"/>' +
      '<rect x="32.6" y="43" width="4.6" height="6" rx="1" fill="#fff" stroke="#999"/>' +
      '</svg>';
  }
  var FACE_KIND = {
    ":)": "smile", ":D": "grin", ";)": "wink", ":(": "sad", ":P": "tongue",
    ":O": "wow", ":|": "flat", ":'(": "cry", ":*": "kiss",
  };
  function faceSvg(token) {
    if (token === "<3") return '<span class="face-ico"><svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M12 21C5 15 2 11 2 7.5A5 5 0 0 1 12 5a5 5 0 0 1 10 2.5C22 11 19 15 12 21z" fill="#e03131" stroke="#8f1d1d"/></svg></span>';
    if (token === "(Y)" || token === "(N)") {
      var flip = token === "(N)" ? ' transform="rotate(180 12 12)"' : "";
      return '<span class="face-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><g' + flip + '>' +
        '<path d="M7 21V10l5-7c2 0 3 1.4 2.6 3.4L14 10h6c1.2 0 2 1 1.8 2.2l-1 7C20.6 20.4 19.6 21 18.4 21z" fill="#ffd93b" stroke="#a87900"/>' +
        '<rect x="2" y="10" width="5" height="11" fill="#3f9be0" stroke="#144a75"/></g></svg></span>';
    }
    var kind = FACE_KIND[token] || "smile";
    var eyes = {
      smile: '<circle cx="8" cy="10" r="1.5"/><circle cx="16" cy="10" r="1.5"/>',
      grin: '<path d="M6 10c1-1.6 3-1.6 4 0M14 10c1-1.6 3-1.6 4 0" fill="none" stroke="#333" stroke-width="1.6"/>',
      wink: '<path d="M6 10h4" stroke="#333" stroke-width="1.8"/><circle cx="16" cy="10" r="1.5"/>',
      sad: '<circle cx="8" cy="10" r="1.5"/><circle cx="16" cy="10" r="1.5"/>',
      tongue: '<path d="M6 10c1-1.6 3-1.6 4 0M14 10c1-1.6 3-1.6 4 0" fill="none" stroke="#333" stroke-width="1.6"/>',
      wow: '<circle cx="8" cy="9.6" r="1.9"/><circle cx="16" cy="9.6" r="1.9"/>',
      flat: '<circle cx="8" cy="10" r="1.5"/><circle cx="16" cy="10" r="1.5"/>',
      cry: '<path d="M6 10.6c1-1.8 3-1.8 4 0M14 10.6c1-1.8 3-1.8 4 0" fill="none" stroke="#333" stroke-width="1.6"/>' +
           '<path d="M7 12c-1 2.4-1 3.6 0 4.6 1-1 1-2.2 0-4.6zM17 12c-1 2.4-1 3.6 0 4.6 1-1 1-2.2 0-4.6z" fill="#4dabf7"/>',
      kiss: '<path d="M6 10c1-1.6 3-1.6 4 0M14 10c1-1.6 3-1.6 4 0" fill="none" stroke="#333" stroke-width="1.6"/>',
    }[kind];
    var mouth = {
      smile: '<path d="M7 14.6c1.8 2.4 8.2 2.4 10 0" fill="none" stroke="#333" stroke-width="1.7" stroke-linecap="round"/>',
      grin: '<path d="M6.6 14h10.8c-.6 3.4-2.6 5-5.4 5s-4.8-1.6-5.4-5z" fill="#fff" stroke="#333"/>',
      wink: '<path d="M7.4 15c2 2 7.6 1.8 9.6-.6" fill="none" stroke="#333" stroke-width="1.7" stroke-linecap="round"/>',
      sad: '<path d="M7 17.4c1.8-2.4 8.2-2.4 10 0" fill="none" stroke="#333" stroke-width="1.7" stroke-linecap="round"/>',
      tongue: '<path d="M7 14.4c1.8 2 8.2 2 10 0" fill="none" stroke="#333" stroke-width="1.7"/>' +
              '<path d="M10 16.4c.4 2.6 3.6 2.6 4 0z" fill="#ff8fab" stroke="#c2255c"/>',
      wow: '<ellipse cx="12" cy="16.4" rx="2.6" ry="3.2" fill="#7a3b12"/>',
      flat: '<path d="M7.6 16h8.8" stroke="#333" stroke-width="1.8" stroke-linecap="round"/>',
      cry: '<path d="M8 18c1.4-2 6.6-2 8 0" fill="none" stroke="#333" stroke-width="1.7" stroke-linecap="round"/>',
      kiss: '<path d="M12 14.6c-1.6-1.6-4 .4-2 2l2 1.8 2-1.8c2-1.6-.4-3.6-2-2z" fill="#e03131"/>',
    }[kind];
    return '<span class="face-ico"><svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="10" fill="#ffd93b" stroke="#c79a00"/>' +
      '<g fill="#333">' + eyes + "</g>" + mouth + "</svg></span>";
  }
  function escHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function renderChatText(text) {
    var out = escHtml(text);
    window.MsnCore.EMOTICONS.slice().sort(function (a, b) { return b.length - a.length; })
      .forEach(function (tok) {
        out = out.split(escHtml(tok)).join(faceSvg(tok));
      });
    return out;
  }
  function timeLabel(t) {
    var d = new Date(t);
    var h = d.getHours(), m = String(d.getMinutes()).padStart(2, "0");
    var ap = h >= 12 ? "PM" : "AM";
    return (h % 12 || 12) + ":" + m + " " + ap;
  }

  /* ================= MSN Messenger (fake) ================= */
  var MsnCore = window.MsnCore;
  var msn = {
    signedIn: false, myStatus: "online", fontColor: "#000000",
    chats: {}, groupIndex: 0,
  };
  MsnCore.CONTACTS.forEach(function (c) {
    msn.chats[c.id] = { history: [], lastLine: "", lastNudge: 0, lastWink: 0,
      unread: 0, lastActivity: 0, idleSent: 0, typingTimer: null };
  });
  msn.chats.group = { history: [], lastLine: "", lastNudge: 0, lastWink: 0,
    unread: 0, lastActivity: 0, idleSent: 0, typingTimer: null };
  function persistMsn() {
    try {
      var hist = {};
      Object.keys(msn.chats).forEach(function (id) {
        hist[id] = msn.chats[id].history.slice(-80);
      });
      localStorage.setItem("xms.msn", JSON.stringify({
        hist: hist, myStatus: msn.myStatus, fontColor: msn.fontColor,
        groupIndex: msn.groupIndex,
      }));
    } catch (e) {}
  }
  try {
    var savedMsn = JSON.parse(localStorage.getItem("xms.msn") || "null");
    if (savedMsn) {
      msn.myStatus = savedMsn.myStatus || "online";
      msn.fontColor = savedMsn.fontColor || "#000000";
      msn.groupIndex = savedMsn.groupIndex || 0;
      if (savedMsn.hist) Object.keys(savedMsn.hist).forEach(function (id) {
        if (msn.chats[id] && Array.isArray(savedMsn.hist[id]))
          msn.chats[id].history = savedMsn.hist[id];
      });
    }
  } catch (e) {}

  $("msn-logo").innerHTML = ICONS.msn;
  $("msn-me-avatar").innerHTML = avatarSvg("monster");
  $("msn-my-status").value = msn.myStatus;
  $("msn-status-sel").value = msn.myStatus;
  setSound(soundOn);

  function contactRow(c) {
    var chat = msn.chats[c.id];
    var b = document.createElement("button");
    b.type = "button";
    b.className = "contact";
    b.setAttribute("role", "listitem");
    b.dataset.contact = c.id;
    b.innerHTML =
      '<span class="avatar">' + avatarSvg(c.id) + "</span>" +
      '<span class="contact-info"><span class="contact-name">' + escHtml(c.name) + "</span>" +
      '<span class="contact-sig">' + escHtml(c.signature) + "</span></span>" +
      (chat.unread ? '<span class="unread">' + chat.unread + "</span>" : "") +
      '<span class="dot ' + c.status + '" title="' + c.status + '"></span>';
    b.addEventListener("click", function () { openChat(c.id); });
    return b;
  }
  function renderContacts() {
    var q = ($("msn-search").value || "").trim().toLowerCase();
    var box = $("msn-contacts");
    box.innerHTML = "";
    var head = document.createElement("div");
    head.className = "msn-group";
    head.textContent = "Friends (" + MsnCore.CONTACTS.length + ")";
    box.appendChild(head);
    var shown = 0;
    MsnCore.CONTACTS.forEach(function (c) {
      if (q && (c.name + c.signature).toLowerCase().indexOf(q) < 0) return;
      box.appendChild(contactRow(c));
      shown++;
    });
    if (!shown) {
      var none = document.createElement("div");
      none.className = "msn-group";
      none.textContent = "No contacts found.";
      box.appendChild(none);
    }
    var gHead = document.createElement("div");
    gHead.className = "msn-group";
    gHead.textContent = "Group";
    box.appendChild(gHead);
    var g = document.createElement("button");
    g.type = "button";
    g.className = "contact";
    g.dataset.contact = "group";
    g.innerHTML =
      '<span class="avatar">' + ICONS.msn + "</span>" +
      '<span class="contact-info"><span class="contact-name">' +
      MsnCore.CONTACTS.map(function (c) { return escHtml(c.name); }).join(", ") + "</span>" +
      '<span class="contact-sig">Group Chat</span></span>' +
      (msn.chats.group.unread ? '<span class="unread">' + msn.chats.group.unread + "</span>" : "") +
      '<span class="dot online"></span>';
    g.addEventListener("click", function () { openChat("group"); });
    box.appendChild(g);
    $("msn-list-status").textContent =
      msn.myStatus.charAt(0).toUpperCase() + msn.myStatus.slice(1) +
      (dial.state === "connected" ? " · Connected" : " · Offline mode");
  }
  $("msn-search").addEventListener("input", renderContacts);
  $("msn-my-status").addEventListener("change", function () {
    msn.myStatus = this.value;
    $("msn-status-sel").value = msn.myStatus;
    persistMsn(); renderContacts();
  });

  function msnSignIn() {
    ensureAudio();
    msn.myStatus = $("msn-status-sel").value;
    $("msn-signin").disabled = true;
    $("msn-connecting").hidden = false;
    setTimeout(function () {
      $("msn-connecting").hidden = true;
      $("msn-signin").disabled = false;
      msn.signedIn = true;
      $("msn-login").hidden = true;
      $("msn-list").hidden = false;
      $("msn-my-status").value = msn.myStatus;
      renderContacts();
      dingSound();
    }, 950);
  }
  function msnSignOut() {
    msn.signedIn = false;
    $("msn-list").hidden = true;
    $("msn-login").hidden = false;
    Object.keys(msn.chats).forEach(function (id) {
      if (wins["win-chat-" + id]) closeWin("win-chat-" + id);
    });
  }
  $("msn-signin").addEventListener("click", function () {
    requireConnection($("msn-noconn"), msnSignIn);
  });
  wireConnPrompt($("msn-noconn"), $("msn-dial-go"), $("msn-offline-go"));
  $("msn-signout-btn").addEventListener("click", msnSignOut);
  document.querySelectorAll("[data-msn]").forEach(function (b) {
    b.addEventListener("click", function () {
      var act = b.getAttribute("data-msn");
      if (act === "signout") msnSignOut();
      else if (act === "exit") closeWin("win-msn");
      else if (act === "sound") setSound(!soundOn);
      else if (act === "group") { if (msn.signedIn) openChat("group"); }
      else if (act === "about") openSmall("About", "msn",
        "MSN Messenger\nJust for fun. Not a real service.\nFriends reply with fixed lines.", false);
    });
  });

  /* ----- chat windows (built on first open) ----- */
  var chatEls = {};
  function chatTitle(id) {
    if (id === "group") return "Group Chat";
    return MsnCore.contact(id).name;
  }
  function buildChat(id) {
    var isGroup = id === "group";
    var c = isGroup ? null : MsnCore.contact(id);
    var el = document.createElement("section");
    el.className = "window window-chat";
    el.id = "win-chat-" + id;
    el.dataset.title = chatTitle(id);
    el.dataset.icon = "msn";
    el.setAttribute("aria-label", chatTitle(id));
    el.hidden = true;
    var n = Object.keys(chatEls).length;
    el.style.left = (250 + n * 44) + "px";
    el.style.top = (70 + n * 36) + "px";
    var sideHtml = isGroup
      ? MsnCore.CONTACTS.map(function (p) {
          return '<span class="avatar" style="width:64px;height:64px">' + avatarSvg(p.id) + "</span>" +
            '<span class="side-name">' + escHtml(p.name) + "</span>";
        }).join("")
      : '<span class="avatar">' + avatarSvg(id) + "</span>" +
        '<span class="side-name">' + escHtml(c.name) + "</span>" +
        '<span class="dot ' + c.status + '"></span>';
    el.innerHTML =
      '<div class="titlebar" data-drag>' +
        '<span class="title-ico">' + ICONS.msn + "</span>" +
        '<span class="title-text">' + escHtml(chatTitle(id)) + "</span>" +
        '<span class="title-btns">' +
          '<button type="button" class="tbtn" data-wm="min" aria-label="Minimize"><svg viewBox="0 0 10 10" aria-hidden="true"><rect x="1" y="7" width="6" height="2"/></svg></button>' +
          '<button type="button" class="tbtn" data-wm="max" aria-label="Maximize"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1h8v8H1z M1 1h8v2H1z" fill-rule="evenodd"/></svg></button>' +
          '<button type="button" class="tbtn" data-wm="close" aria-label="Close"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l2 0 2 2 2-2 2 0-3 3 3 3-2 0-2-2-2 2-2 0 3-3z"/></svg></button>' +
        "</span></div>" +
      '<div class="chat-head">' +
        '<span class="avatar">' + (isGroup ? ICONS.msn : avatarSvg(id)) + "</span>" +
        '<span class="chat-head-info"><b>' + escHtml(chatTitle(id)) + "</b>" +
        '<span class="chat-head-sig">' + (isGroup ? "3 friends" : escHtml(c.signature)) + "</span></span>" +
        (isGroup ? "" : '<span class="dot ' + c.status + '"></span>') +
      "</div>" +
      '<div class="chat-toolbar">' +
        '<button type="button" class="btn95 chat-tool" data-tool="emot" aria-label="Emoticons">' + faceSvg(":)") + "</button>" +
        '<button type="button" class="btn95 chat-tool" data-tool="nudge">Nudge</button>' +
        '<button type="button" class="btn95 chat-tool" data-tool="wink">Wink</button>' +
        '<button type="button" class="btn95 chat-tool" data-tool="color" aria-label="Font color"><b>A</b></button>' +
        '<button type="button" class="btn95 chat-tool" data-tool="clear">Clear</button>' +
      "</div>" +
      '<div class="chat-body"><div class="chat-msgs" role="log" aria-label="Messages"></div>' +
      '<div class="chat-side">' + sideHtml + "</div></div>" +
      '<div class="typing-line" aria-live="polite"></div>' +
      '<div class="chat-input-row">' +
        '<textarea class="chat-input" aria-label="Type a message" placeholder="Type a message"></textarea>' +
        '<button type="button" class="btn95 chat-send">Send</button>' +
      "</div>" +
      '<div class="emot-pop" hidden></div><div class="color-pop" hidden></div>';
    $("desktop").appendChild(el);
    var refs = {
      el: el,
      msgs: el.querySelector(".chat-msgs"),
      input: el.querySelector(".chat-input"),
      typing: el.querySelector(".typing-line"),
      emotPop: el.querySelector(".emot-pop"),
      colorPop: el.querySelector(".color-pop"),
    };
    chatEls[id] = refs;
    registerWin(el.id, {
      resizable: true, minW: 340, minH: 380,
      onOpen: function () {
        msn.chats[id].unread = 0;
        msn.chats[id].lastActivity = Date.now();
        renderContacts();
        scrollChat(id);
        if (window.innerWidth > 720) refs.input.focus();
      },
    });
    // emoticon picker
    MsnCore.EMOTICONS.forEach(function (tok) {
      var b = document.createElement("button");
      b.type = "button";
      b.title = tok;
      b.setAttribute("aria-label", tok);
      b.innerHTML = faceSvg(tok);
      b.addEventListener("click", function () {
        refs.input.value += tok + " ";
        refs.emotPop.hidden = true;
        refs.input.focus();
      });
      refs.emotPop.appendChild(b);
    });
    ["#000000", "#0b4f9e", "#c2255c", "#2b8a3e", "#e8590c", "#7048e8"].forEach(function (col) {
      var b = document.createElement("button");
      b.type = "button";
      b.style.background = col;
      b.setAttribute("aria-label", "Font color " + col);
      b.addEventListener("click", function () {
        msn.fontColor = col;
        refs.colorPop.hidden = true;
        persistMsn();
        refs.input.focus();
      });
      refs.colorPop.appendChild(b);
    });
    el.querySelectorAll("[data-tool]").forEach(function (b) {
      b.addEventListener("click", function () {
        var tool = b.getAttribute("data-tool");
        if (tool === "emot" || tool === "color") {
          var pop = tool === "emot" ? refs.emotPop : refs.colorPop;
          var other = tool === "emot" ? refs.colorPop : refs.emotPop;
          other.hidden = true;
          pop.hidden = !pop.hidden;
          if (!pop.hidden) {
            pop.style.left = "10px";
            pop.style.bottom = "118px";
          }
        } else if (tool === "nudge") sendNudge(id);
        else if (tool === "wink") sendWink(id);
        else if (tool === "clear") {
          msn.chats[id].history = [];
          persistMsn();
          renderChat(id);
          appendSys(id, "History cleared.");
        }
      });
    });
    el.querySelector(".chat-send").addEventListener("click", function () { sendChat(id); });
    refs.input.addEventListener("keydown", function (e) {
      e.stopPropagation();
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendChat(id);
      }
    });
    renderChat(id);
    return refs;
  }
  function scrollChat(id) {
    var refs = chatEls[id];
    if (refs) refs.msgs.scrollTop = refs.msgs.scrollHeight;
  }
  function msgHtml(m) {
    if (m.from === "sys") return '<p class="msg sys">' + escHtml(m.text) + "</p>";
    var who, color;
    if (m.from === "me") { who = "XiaoMonster"; color = "#0b4f9e"; }
    else {
      var c = MsnCore.contact(m.from);
      who = c ? c.name : m.from;
      color = c ? c.color : "#333";
    }
    var style = m.from === "me" && m.color ? ' style="color:' + m.color + '"' : "";
    return '<p class="msg ' + (m.from === "me" ? "me" : "them") + '">' +
      '<span class="who" style="color:' + color + '">' + escHtml(who) + "</span>" +
      '<span class="when">' + timeLabel(m.t) + "</span>" +
      '<span class="text"' + style + ">" + renderChatText(m.text) + "</span></p>";
  }
  function renderChat(id) {
    var refs = chatEls[id];
    if (!refs) return;
    refs.msgs.innerHTML = msn.chats[id].history.map(msgHtml).join("");
    scrollChat(id);
  }
  function appendMsg(id, m, save) {
    msn.chats[id].history.push(m);
    if (msn.chats[id].history.length > 120)
      msn.chats[id].history = msn.chats[id].history.slice(-120);
    if (save !== false) persistMsn();
    var refs = chatEls[id];
    if (refs) {
      refs.msgs.insertAdjacentHTML("beforeend", msgHtml(m));
      scrollChat(id);
    }
  }
  function appendSys(id, text) {
    appendMsg(id, { from: "sys", text: text, t: Date.now() });
  }
  function openChat(id) {
    if (!chatEls[id]) buildChat(id);
    openWin("win-chat-" + id);
  }
  function setTyping(id, whoName) {
    var refs = chatEls[id];
    if (refs) refs.typing.textContent = whoName ? whoName + " is typing..." : "";
  }
  function replyDelay(id, text) {
    var c = MsnCore.contact(id);
    var base = 850 + Math.min(1900, String(text).length * 42);
    return base * (c ? c.replyMs : 1) * (0.85 + Math.random() * 0.4);
  }
  function deliverReply(id, fromId, text, delay) {
    var chat = msn.chats[id];
    var from = MsnCore.contact(fromId);
    setTyping(id, from ? from.name : "");
    clearTimeout(chat.typingTimer);
    chat.typingTimer = setTimeout(function () {
      setTyping(id, "");
      appendMsg(id, { from: fromId, text: text, t: Date.now() });
      chat.lastLine = text;
      chat.lastActivity = Date.now();
      var w = wins["win-chat-" + id];
      if (!w || w.el.hidden || w.el.classList.contains("minimized") || activeId !== "win-chat-" + id) {
        chat.unread++;
        renderContacts();
      }
      dingSound();
    }, delay);
  }
  function sendChat(id) {
    var refs = chatEls[id];
    var text = refs.input.value.trim();
    if (!text) return;
    refs.input.value = "";
    ensureAudio();
    var chat = msn.chats[id];
    chat.lastActivity = Date.now();
    chat.idleSent = 0;
    appendMsg(id, { from: "me", text: text, t: Date.now(), color: msn.fontColor });
    if (id === "group") {
      var script = MsnCore.groupScript(msn.groupIndex++);
      persistMsn();
      var at = 700;
      script.forEach(function (line) {
        var d = replyDelay(line.from, line.text) * 0.62;
        (function (line, atMs, dMs) {
          setTimeout(function () {
            deliverReply("group", line.from, line.text, dMs);
          }, atMs);
        })(line, at, d);
        at += d + 650;
      });
    } else {
      var r = MsnCore.reply(id, text, chat.lastLine);
      deliverReply(id, id, r.text, replyDelay(id, r.text));
    }
  }
  function sendNudge(id) {
    var chat = msn.chats[id];
    var now = Date.now();
    if (!MsnCore.canNudge(chat.lastNudge, now)) {
      appendSys(id, "Wait a bit before nudging again.");
      return;
    }
    chat.lastNudge = now;
    chat.lastActivity = now;
    ensureAudio();
    appendSys(id, "You sent a nudge!");
    buzzSound();
    var refs = chatEls[id];
    refs.el.classList.remove("shaking");
    void refs.el.offsetWidth;
    refs.el.classList.add("shaking");
    setTimeout(function () { refs.el.classList.remove("shaking"); }, 600);
    if (id === "group") {
      var who = MsnCore.CONTACTS[Math.floor(Math.random() * 3)];
      deliverReply(id, who.id, MsnCore.specialLine(who.id, "nudge", chat.lastLine), 900);
    } else {
      deliverReply(id, id, MsnCore.specialLine(id, "nudge", chat.lastLine), replyDelay(id, "nudge") * 0.7);
    }
  }
  function sendWink(id) {
    var chat = msn.chats[id];
    var now = Date.now();
    if (!MsnCore.canNudge(chat.lastWink, now)) {
      appendSys(id, "Wait a bit before winking again.");
      return;
    }
    chat.lastWink = now;
    chat.lastActivity = now;
    ensureAudio();
    appendSys(id, "You sent a wink!");
    winkSound();
    var refs = chatEls[id];
    var ov = document.createElement("div");
    ov.className = "wink-overlay";
    ov.innerHTML = faceSvg(";)");
    refs.msgs.appendChild(ov);
    setTimeout(function () { ov.remove(); }, 1550);
    if (id === "group") {
      var who = MsnCore.CONTACTS[Math.floor(Math.random() * 3)];
      deliverReply(id, who.id, MsnCore.specialLine(who.id, "wink", chat.lastLine), 1000);
    } else {
      deliverReply(id, id, MsnCore.specialLine(id, "wink", chat.lastLine), replyDelay(id, "wink") * 0.7);
    }
  }
  // Idle friends speak up, rarely, only while their chat is open.
  setInterval(function () {
    if (!msn.signedIn) return;
    MsnCore.CONTACTS.forEach(function (c) {
      var chat = msn.chats[c.id];
      var w = wins["win-chat-" + c.id];
      if (!w || w.el.hidden || w.el.classList.contains("minimized")) return;
      if (!chat.lastActivity || chat.idleSent >= 2) return;
      if (Date.now() - chat.lastActivity > 150000) {
        chat.idleSent++;
        chat.lastActivity = Date.now();
        deliverReply(c.id, c.id, MsnCore.specialLine(c.id, "idle", chat.lastLine), 1200);
      }
    });
  }, 30000);

  /* ================= Network Neighborhood (fake) ================= */
  var NetCore = window.NetCore;
  var net = { path: [], backStack: [], sel: null, view: "large", pendingTxt: null, visited: {} };

  function pcIcon(id) {
    var mon = function (screen, extra) {
      return '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<rect x="10" y="8" width="44" height="36" rx="3" fill="#d8d4c4" stroke="#000"/>' +
        '<rect x="15" y="13" width="34" height="26" fill="' + screen + '" stroke="#000"/>' +
        extra +
        '<rect x="27" y="44" width="10" height="5" fill="#b8b4a4" stroke="#000"/>' +
        '<rect x="17" y="49" width="30" height="5" rx="2" fill="#d8d4c4" stroke="#000"/>' +
        '<circle cx="48" cy="41" r="1.8" fill="#2fbf3f"/></svg>';
    };
    if (id === "daduhuang") return mon("#fff3bf",
      '<ellipse cx="32" cy="27" rx="11" ry="9" fill="#f2c531" stroke="#a87900"/>' +
      '<circle cx="28" cy="24" r="1.8" fill="#333"/><circle cx="36" cy="24" r="1.8" fill="#333"/>' +
      '<path d="M26 30c3 3 9 3 12 0" fill="none" stroke="#8a4b2a" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M24 19c2-3 14-3 16 0" fill="none" stroke="#333" stroke-width="2.4"/>');
    if (id === "muzili") return mon("#eaf6ec",
      '<path d="M32 16v20M32 22l-7-5M32 22l7-5M32 30l-8-4M32 30l8-4" stroke="#5a3a1a" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M20 36h24" stroke="#5a3a1a" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="25" cy="15" r="3.4" fill="#3fae4a"/><circle cx="39" cy="15" r="3.4" fill="#3fae4a"/><circle cx="32" cy="13" r="3.6" fill="#57b84a"/>');
    return mon("#dff2fb",
      '<ellipse cx="32" cy="27" rx="8.5" ry="11" fill="#263238"/>' +
      '<ellipse cx="32" cy="30" rx="5.4" ry="7.6" fill="#fff"/>' +
      '<circle cx="29" cy="20.5" r="1.5" fill="#fff"/><circle cx="35" cy="20.5" r="1.5" fill="#fff"/>' +
      '<path d="M29.6 23.4h4.8l-2.4 2.6z" fill="#f2762e"/>' +
      '<path d="M26 38h5M33 38h5" stroke="#f2762e" stroke-width="2.4" stroke-linecap="round"/>');
  }
  function netItemIcon(item) {
    if (item.type === "pc") return pcIcon(item.id);
    if (item.type === "folder") return ICONS.folder;
    if (item.type === "txt") return ICONS.txtfile;
    if (item.type === "img") return ICONS.imgfile;
    if (item.type === "locked") return ICONS.lock;
    return ICONS.folder;
  }
  function renderNet() {
    var items = NetCore.listChildren(net.path);
    var grid = $("net-grid");
    grid.className = "net-grid" + (net.view === "small" ? " small" : "");
    grid.innerHTML = "";
    items.forEach(function (item) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "net-item" + (net.sel === item.id ? " sel" : "");
      b.dataset.netId = item.id;
      b.setAttribute("role", "listitem");
      var sub = "", meta = "";
      if (!net.path.length) {
        var pc = NetCore.computer(item.id);
        sub = pc.signature;
        meta = pc.status === "away" ? "Away" : "Online";
      } else if (item.type === "folder") {
        meta = item.children.length + " object(s)";
      } else {
        meta = (item.size || "") + (item.date ? " · " + item.date : "");
      }
      b.innerHTML = (!net.path.length ? pcIcon(item.id) : netItemIcon(item)) +
        '<span class="net-name">' + escHtml(item.name) + "</span>" +
        (sub ? '<span class="net-sub">' + escHtml(sub) + "</span>" : "") +
        (meta ? '<span class="net-meta">' + escHtml(meta) + "</span>" : "");
      b.addEventListener("click", function () {
        net.sel = item.id;
        renderNet();
        if (window.innerWidth <= 720) openNetItem(item);
      });
      b.addEventListener("dblclick", function () { openNetItem(item); });
      b.addEventListener("contextmenu", function (e) {
        e.preventDefault();
        net.sel = item.id;
        renderNet();
        showNetCtx(e);
      });
      grid.appendChild(b);
    });
    $("net-addr").textContent = NetCore.addressText(net.path);
    var title = net.path.length ? NetCore.addressText(net.path) : "Network Neighborhood";
    $("net-title").textContent = title;
    setWinTitle("win-net", title);
    $("net-count").textContent = items.length + " object(s)";
    $("net-status").textContent = net.path.length
      ? NetCore.addressText(net.path)
      : "Workgroup: XIAOMONSTEER";
    document.querySelector('[data-ncheck="large"]').textContent = net.view === "large" ? "✓" : "";
    document.querySelector('[data-ncheck="small"]').textContent = net.view === "small" ? "✓" : "";
    $("net-back").disabled = !net.backStack.length;
    $("net-up").disabled = !net.path.length;
  }
  function netGo(path, pushBack) {
    if (pushBack !== false) net.backStack.push(net.path.slice());
    net.path = path.slice();
    net.sel = null;
    renderNet();
  }
  function openNetItem(item) {
    if (!net.path.length) {
      // a neighbor computer: brief connecting joke, then in
      var pc = NetCore.computer(item.id);
      var slow = pc.slow && !net.visited[item.id];
      net.visited[item.id] = true;
      var box = $("net-connecting");
      $("net-connecting-text").textContent = slow
        ? "Connecting... the cable is in the ice."
        : "Connecting...";
      box.hidden = false;
      $("win-net").classList.add("hourglass");
      var bar = $("net-progress-bar");
      bar.style.width = "12%";
      setTimeout(function () { bar.style.width = "58%"; }, slow ? 500 : 220);
      setTimeout(function () { bar.style.width = "100%"; }, slow ? 1150 : 480);
      setTimeout(function () {
        box.hidden = true;
        bar.style.width = "0";
        $("win-net").classList.remove("hourglass");
        netGo([item.id]);
      }, slow ? 1500 : 700);
      return;
    }
    if (item.type === "folder") { netGo(net.path.concat(item.id)); return; }
    if (item.type === "locked") {
      openSmall("Access Denied", "lock",
        "Access denied.\nThis file is top secret.\nNice try.", false);
      buzzSound();
      return;
    }
    if (item.type === "txt") { openSharedTxt(item); return; }
    if (item.type === "img") { openSharedImg(item); return; }
  }
  function selectedNetItem() {
    var items = NetCore.listChildren(net.path);
    for (var i = 0; i < items.length; i++) if (items[i].id === net.sel) return items[i];
    return items[0] || null;
  }
  function netProperties() {
    var item = selectedNetItem();
    if (!item) return;
    if (!net.path.length) {
      var pc = NetCore.computer(item.id);
      var lines = pc.props.map(function (kv) { return kv[0] + ": " + kv[1]; });
      openSmall("Properties", "network", lines.join("\n"), false);
    } else {
      openSmall("Properties", item.type === "folder" ? "folder" : "txtfile",
        "Name: " + item.name + "\nType: " + item.type +
        (item.size ? "\nSize: " + item.size : "") +
        (item.date ? "\nModified: " + item.date : "") +
        "\nLocation: " + NetCore.addressText(net.path), false);
    }
  }
  function showNetCtx(e) {
    var ctx = $("net-ctx");
    var win = $("win-net").getBoundingClientRect();
    ctx.hidden = false;
    ctx.style.left = Math.min(e.clientX - win.left, win.width - 160) + "px";
    ctx.style.top = Math.min(e.clientY - win.top, win.height - 90) + "px";
  }
  $("net-ctx-open").addEventListener("click", function () {
    $("net-ctx").hidden = true;
    var item = selectedNetItem();
    if (item) openNetItem(item);
  });
  $("net-ctx-props").addEventListener("click", function () {
    $("net-ctx").hidden = true;
    netProperties();
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest("#net-ctx")) $("net-ctx").hidden = true;
  });
  $("net-back").addEventListener("click", function () {
    if (!net.backStack.length) return;
    net.path = net.backStack.pop();
    net.sel = null;
    renderNet();
  });
  $("net-up").addEventListener("click", function () {
    if (net.path.length) netGo(NetCore.parentPath(net.path));
  });
  function netRefresh() {
    var grid = $("net-grid");
    $("net-status").textContent = "Refreshing...";
    grid.classList.add("refreshing");
    $("win-net").classList.add("hourglass");
    setTimeout(function () {
      grid.classList.remove("refreshing");
      $("win-net").classList.remove("hourglass");
      renderNet();
    }, 450);
  }
  $("net-refresh").addEventListener("click", netRefresh);
  $("net-props").addEventListener("click", netProperties);
  document.querySelectorAll("[data-net]").forEach(function (b) {
    b.addEventListener("click", function () {
      var act = b.getAttribute("data-net");
      if (act === "open") { var it = selectedNetItem(); if (it) openNetItem(it); }
      else if (act === "props") netProperties();
      else if (act === "close") closeWin("win-net");
      else if (act === "large" || act === "small") { net.view = act; renderNet(); }
      else if (act === "refresh") netRefresh();
      else if (act === "about") openSmall("About", "network",
        "Network Neighborhood\nJust for fun. No real network.\nThree neighbors, all friendly.", false);
    });
  });
  $("win-net").addEventListener("keydown", function (e) {
    if (e.key === "F5") { e.preventDefault(); netRefresh(); }
    if (e.key === "Enter" && e.target.classList.contains("net-item")) {
      var it = selectedNetItem();
      if (it) openNetItem(it);
    }
    if (e.key === "Backspace" && !/INPUT|TEXTAREA/.test(e.target.tagName)) {
      e.preventDefault();
      $("net-back").click();
    }
  });

  /* shared .txt opens as a copy in Notepad */
  function doOpenSharedTxt(item) {
    try {
      localStorage.setItem("xms.note.prev", JSON.stringify({
        text: noteText.value, filename: note.filename,
      }));
    } catch (e) {}
    note.filename = NC.sanitizeFilename(item.name);
    noteText.value = item.content;
    note.baseline = item.content;
    undoStack = []; redoStack = [];
    persistNote();
    syncNoteStatus();
    $("note-saved").textContent = "Copy from network";
    openWin("win-note");
  }
  function openSharedTxt(item) {
    if (noteDirty() && noteText.value.trim()) {
      net.pendingTxt = item;
      $("net-confirmbar").hidden = false;
      return;
    }
    doOpenSharedTxt(item);
  }
  $("net-confirm-go").addEventListener("click", function () {
    $("net-confirmbar").hidden = true;
    if (net.pendingTxt) doOpenSharedTxt(net.pendingTxt);
    net.pendingTxt = null;
  });
  $("net-confirm-cancel").addEventListener("click", function () {
    $("net-confirmbar").hidden = true;
    net.pendingTxt = null;
  });

  /* shared pictures open in Paint (drawn on the spot, pixel style) */
  function drawScene(scene) {
    var cv = document.createElement("canvas");
    cv.width = 800; cv.height = 600;
    var g = cv.getContext("2d");
    function sky(top, bottom) {
      var gr = g.createLinearGradient(0, 0, 0, 600);
      gr.addColorStop(0, top); gr.addColorStop(1, bottom);
      g.fillStyle = gr; g.fillRect(0, 0, 800, 600);
    }
    function sun(x, y, r) {
      g.fillStyle = "#ffd93b"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      g.strokeStyle = "#e8a812"; g.lineWidth = 5; g.stroke();
    }
    function cloud(x, y, s) {
      g.fillStyle = "#fff";
      [[0, 0, 46], [42, -12, 36], [84, 0, 42], [42, 10, 40]].forEach(function (p) {
        g.beginPath(); g.arc(x + p[0] * s, y + p[1] * s, p[2] * s, 0, 7); g.fill();
      });
    }
    if (scene === "burger") {
      sky("#ffe9c9", "#ffd9a0");
      g.fillStyle = "#b5651d"; g.fillRect(0, 470, 800, 130);
      g.fillStyle = "#f2a541";
      g.beginPath(); g.ellipse(400, 300, 230, 95, 0, Math.PI, 0); g.fill();
      g.fillStyle = "#fff3d6";
      [[320, 255], [400, 238], [480, 255], [360, 272], [445, 272]].forEach(function (p) {
        g.beginPath(); g.ellipse(p[0], p[1], 13, 6, 0.5, 0, 7); g.fill();
      });
      g.fillStyle = "#57b84a"; g.fillRect(185, 300, 430, 26);
      g.fillStyle = "#ffd93b"; g.beginPath();
      g.moveTo(190, 326); g.lineTo(610, 326); g.lineTo(540, 372); g.lineTo(470, 340);
      g.lineTo(400, 380); g.lineTo(330, 340); g.lineTo(255, 372); g.closePath(); g.fill();
      g.fillStyle = "#7a3b12"; g.beginPath(); g.ellipse(400, 392, 218, 42, 0, 0, 7); g.fill();
      g.fillStyle = "#e03131"; g.fillRect(195, 404, 410, 22);
      g.fillStyle = "#f2a541"; g.beginPath(); g.ellipse(400, 432, 222, 52, 0, 0, Math.PI); g.fill();
    } else if (scene === "noodles") {
      sky("#dff2fb", "#bfe3f5");
      g.fillStyle = "#8a5a2b"; g.fillRect(0, 470, 800, 130);
      g.strokeStyle = "#c98a2d"; g.lineWidth = 7; g.lineCap = "round";
      for (var i = 0; i < 7; i++) {
        g.beginPath();
        g.moveTo(300 + i * 32, 150);
        g.bezierCurveTo(280 + i * 32, 220, 330 + i * 32, 260, 305 + i * 32, 330);
        g.stroke();
      }
      g.strokeStyle = "#7a3b12"; g.lineWidth = 10;
      g.beginPath(); g.moveTo(520, 90); g.lineTo(430, 300); g.stroke();
      g.beginPath(); g.moveTo(575, 105); g.lineTo(465, 305); g.stroke();
      g.fillStyle = "#1463c9";
      g.beginPath(); g.ellipse(400, 360, 255, 60, 0, 0, Math.PI); g.fill();
      g.fillRect(145, 300, 510, 62);
      g.fillStyle = "#fff"; g.beginPath(); g.ellipse(400, 302, 255, 34, 0, 0, 7); g.fill();
      g.fillStyle = "#f6c453"; g.beginPath(); g.ellipse(400, 302, 225, 26, 0, 0, 7); g.fill();
      g.fillStyle = "#fff"; g.beginPath(); g.arc(315, 298, 30, 0, 7); g.fill();
      g.fillStyle = "#f2762e"; g.beginPath(); g.arc(315, 298, 14, 0, 7); g.fill();
      g.fillStyle = "#57b84a";
      [[420, 292], [460, 306], [490, 294]].forEach(function (p) {
        g.beginPath(); g.arc(p[0], p[1], 9, 0, 7); g.fill();
      });
      g.fillStyle = "#0b3d91"; g.fillRect(330, 448, 140, 20);
    } else if (scene === "cake") {
      sky("#ffeef4", "#ffd6e4");
      g.fillStyle = "#c98a5a"; g.fillRect(0, 480, 800, 120);
      g.fillStyle = "#fff"; g.beginPath(); g.ellipse(400, 488, 280, 30, 0, 0, 7); g.fill();
      g.fillStyle = "#8a4b2a"; g.fillRect(215, 360, 370, 118);
      g.fillStyle = "#fff0f5"; g.fillRect(215, 360, 370, 30);
      g.fillStyle = "#f7a8c4"; g.fillRect(260, 262, 280, 100);
      g.fillStyle = "#fff0f5"; g.fillRect(260, 262, 280, 26);
      [300, 400, 500].forEach(function (x) {
        g.fillStyle = "#4dabf7"; g.fillRect(x - 7, 196, 14, 66);
        g.fillStyle = "#ffd93b";
        g.beginPath(); g.ellipse(x, 182, 10, 17, 0, 0, 7); g.fill();
        g.fillStyle = "#f2762e";
        g.beginPath(); g.ellipse(x, 188, 5, 9, 0, 0, 7); g.fill();
      });
      g.fillStyle = "#e03131";
      [[270, 352], [340, 352], [410, 352], [480, 352], [545, 352]].forEach(function (p) {
        g.beginPath(); g.arc(p[0], p[1], 13, 0, 7); g.fill();
      });
    } else if (scene === "mountain") {
      sky("#bfe3ff", "#eaf6ff"); sun(660, 105, 52); cloud(90, 95, 0.9); cloud(430, 70, 0.7);
      g.fillStyle = "#5a7d9a";
      g.beginPath(); g.moveTo(40, 520); g.lineTo(320, 170); g.lineTo(560, 520); g.closePath(); g.fill();
      g.fillStyle = "#7ba3c4";
      g.beginPath(); g.moveTo(320, 520); g.lineTo(560, 240); g.lineTo(780, 520); g.closePath(); g.fill();
      g.fillStyle = "#fff";
      g.beginPath(); g.moveTo(320, 170); g.lineTo(372, 238); g.lineTo(338, 252); g.lineTo(312, 230);
      g.lineTo(288, 250); g.lineTo(268, 236); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(560, 240); g.lineTo(600, 292); g.lineTo(560, 304); g.lineTo(526, 290);
      g.closePath(); g.fill();
      g.fillStyle = "#3fae4a"; g.fillRect(0, 510, 800, 90);
      g.fillStyle = "#2b8a3e";
      [90, 160, 640, 715].forEach(function (x) {
        g.beginPath(); g.moveTo(x, 430); g.lineTo(x + 26, 510); g.lineTo(x - 26, 510); g.closePath(); g.fill();
        g.fillStyle = "#7a4a21"; g.fillRect(x - 5, 505, 10, 26); g.fillStyle = "#2b8a3e";
      });
    } else if (scene === "sea") {
      sky("#aee2ff", "#e8f8ff"); sun(120, 100, 48); cloud(430, 85, 0.85);
      g.fillStyle = "#1b7fc4"; g.fillRect(0, 320, 800, 280);
      g.strokeStyle = "#bfe9ff"; g.lineWidth = 6; g.lineCap = "round";
      for (var r = 0; r < 4; r++) for (var cx = 0; cx < 6; cx++) {
        g.beginPath();
        g.arc(80 + cx * 135 + (r % 2) * 55, 375 + r * 55, 34, Math.PI * 1.08, Math.PI * 1.92);
        g.stroke();
      }
      g.fillStyle = "#8a5a2b";
      g.beginPath(); g.moveTo(310, 400); g.lineTo(510, 400); g.lineTo(468, 452); g.lineTo(350, 452); g.closePath(); g.fill();
      g.fillStyle = "#6b421c"; g.fillRect(402, 252, 9, 150);
      g.fillStyle = "#fff";
      g.beginPath(); g.moveTo(418, 258); g.lineTo(418, 392); g.lineTo(502, 392); g.closePath(); g.fill();
      g.fillStyle = "#ffe3ec";
      g.beginPath(); g.moveTo(396, 278); g.lineTo(396, 392); g.lineTo(326, 392); g.closePath(); g.fill();
      g.fillStyle = "#e03131";
      g.beginPath(); g.moveTo(411, 252); g.lineTo(452, 264); g.lineTo(411, 278); g.closePath(); g.fill();
    } else if (scene === "iceberg") {
      sky("#cfeafb", "#eef9ff"); sun(680, 95, 44); cloud(110, 80, 0.8);
      g.fillStyle = "#2b7fb8"; g.fillRect(0, 420, 800, 180);
      g.strokeStyle = "#cfeeff"; g.lineWidth = 6; g.lineCap = "round";
      for (var q = 0; q < 5; q++) {
        g.beginPath(); g.arc(90 + q * 165, 480 + (q % 2) * 55, 40, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
      }
      g.fillStyle = "#eaf7ff";
      g.beginPath(); g.moveTo(180, 440); g.lineTo(300, 220); g.lineTo(400, 130); g.lineTo(520, 240);
      g.lineTo(640, 440); g.closePath(); g.fill();
      g.fillStyle = "#bfe3f7";
      g.beginPath(); g.moveTo(400, 130); g.lineTo(520, 240); g.lineTo(640, 440); g.lineTo(430, 440);
      g.closePath(); g.fill();
      g.strokeStyle = "#8fc7e8"; g.lineWidth = 5;
      g.beginPath(); g.moveTo(330, 300); g.lineTo(400, 380); g.lineTo(470, 310); g.stroke();
    } else { // penguin
      sky("#dff2fb", "#ffffff");
      g.fillStyle = "#eaf7ff"; g.fillRect(0, 440, 800, 160);
      g.fillStyle = "#cfe9f7";
      g.beginPath(); g.ellipse(400, 470, 330, 42, 0, 0, 7); g.fill();
      g.fillStyle = "#263238";
      g.beginPath(); g.ellipse(400, 320, 105, 150, 0, 0, 7); g.fill();
      g.beginPath(); g.ellipse(292, 330, 30, 84, 0.5, 0, 7); g.fill();
      g.beginPath(); g.ellipse(508, 330, 30, 84, -0.5, 0, 7); g.fill();
      g.fillStyle = "#fff";
      g.beginPath(); g.ellipse(400, 355, 66, 102, 0, 0, 7); g.fill();
      g.beginPath(); g.ellipse(400, 222, 58, 52, 0, 0, 7); g.fill();
      g.fillStyle = "#263238";
      g.beginPath(); g.ellipse(400, 205, 62, 42, 0, Math.PI, 0); g.fill();
      g.beginPath(); g.arc(378, 224, 8, 0, 7); g.fill();
      g.beginPath(); g.arc(422, 224, 8, 0, 7); g.fill();
      g.fillStyle = "#f2762e";
      g.beginPath(); g.moveTo(382, 240); g.lineTo(418, 240); g.lineTo(400, 262); g.closePath(); g.fill();
      g.beginPath(); g.ellipse(352, 478, 42, 15, 0, 0, 7); g.fill();
      g.beginPath(); g.ellipse(448, 478, 42, 15, 0, 0, 7); g.fill();
      g.fillStyle = "#ffb7a5";
      g.beginPath(); g.arc(348, 246, 13, 0, 7); g.fill();
      g.beginPath(); g.arc(452, 246, 13, 0, 7); g.fill();
    }
    return cv.toDataURL("image/png");
  }
  function openSharedImg(item) {
    var url = drawScene(item.scene);
    confirmPaintIfDirty(function () {
      beginMutation();
      loadImageIntoArt(url, item.name.replace(/\.[^.]+$/, ""), function () {
        paint.dirty = true;
        syncPaintTitle();
        scheduleAutosave();
        pMsg("Opened from network");
      });
      openWin("win-paint");
    });
  }
  renderNet();

  /* ================= AOL (fake) ================= */
  var AolCore = window.AolCore;
  var aol = {
    signedIn: false, view: "home", mailState: { read: {}, deleted: {}, extra: [] },
    roomIndex: 0, roomReplyIndex: 0, roomTimer: null, currentMail: null,
  };
  try {
    var savedMail = JSON.parse(localStorage.getItem("xms.aolmail") || "null");
    if (savedMail) aol.mailState = savedMail;
  } catch (e) {}
  function persistMail() {
    try { localStorage.setItem("xms.aolmail", JSON.stringify(aol.mailState)); } catch (e) {}
  }
  $("aol-logo").innerHTML = ICONS.aol;
  document.querySelector(".aol-steps .aol-logo").innerHTML = ICONS.aol;

  function aolStatus(t) { $("aol-status").textContent = t; }
  function aolToast(t) {
    var old = document.querySelector(".aol-toast");
    if (old) old.remove();
    var el = document.createElement("div");
    el.className = "aol-toast";
    el.textContent = t;
    $("win-aol").appendChild(el);
    setTimeout(function () { el.remove(); }, 3200);
  }
  function syncMailBadge() {
    var n = AolCore.unreadCount(aol.mailState);
    var badge = $("aol-mail-badge");
    badge.hidden = n === 0;
    badge.textContent = n;
  }
  function renderBuddy() {
    var box = $("aol-buddy-list");
    box.innerHTML = "";
    var head = document.createElement("div");
    head.className = "msn-group";
    head.textContent = "Friends";
    box.appendChild(head);
    MsnCore.CONTACTS.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "contact";
      b.innerHTML =
        '<span class="avatar">' + avatarSvg(c.id) + "</span>" +
        '<span class="contact-info"><span class="contact-name">' + escHtml(c.name) + "</span>" +
        '<span class="contact-sig">' + escHtml(c.signature) + "</span></span>" +
        '<span class="dot ' + c.status + '"></span>';
      b.addEventListener("click", function () {
        if (!msn.signedIn) {
          // Buddy IM reuses the Messenger chat windows; sign in quietly.
          msn.signedIn = true;
          $("msn-login").hidden = true;
          $("msn-list").hidden = false;
          renderContacts();
        }
        openWin("win-msn");
        openChat(c.id);
      });
      box.appendChild(b);
    });
  }
  function channelById(id) {
    for (var i = 0; i < AolCore.CHANNELS.length; i++)
      if (AolCore.CHANNELS[i].id === id) return AolCore.CHANNELS[i];
    return null;
  }
  function stopRoom() {
    clearInterval(aol.roomTimer);
    aol.roomTimer = null;
  }
  function aolView(name, arg) {
    aol.view = name;
    if (name !== "chat") stopRoom();
    var v = $("aol-view");
    v.scrollTop = 0;
    if (name === "home") {
      var unread = AolCore.unreadCount(aol.mailState);
      v.innerHTML =
        '<p class="aol-welcome">Welcome, XiaoMonster95!</p>' +
        (unread ? '<p class="aol-gotmail">You\'ve got mail! (' + unread + ")</p>"
                : '<p class="aol-gotmail">No new mail.</p>') +
        "<h3>Channels</h3>" +
        '<div class="aol-channels">' +
        AolCore.CHANNELS.map(function (ch) {
          return '<button type="button" class="channel" data-channel="' + ch.id + '">' +
            '<span class="ch-ico" aria-hidden="true">' + ch.icon + "</span>" + ch.name + "</button>";
        }).join("") +
        '<button type="button" class="channel" data-channel="chat">' +
          '<span class="ch-ico" aria-hidden="true">💬</span>Chat Room</button>' +
        '<button type="button" class="channel" data-channel="mail">' +
          '<span class="ch-ico" aria-hidden="true">✉️</span>Mail</button>' +
        "</div>";
      v.querySelectorAll("[data-channel]").forEach(function (b) {
        b.addEventListener("click", function () {
          var id = b.getAttribute("data-channel");
          if (id === "chat" || id === "mail") aolView(id);
          else aolView("channel", id);
        });
      });
      aolStatus("Welcome!");
    } else if (name === "channel") {
      var ch = channelById(arg) || AolCore.CHANNELS[0];
      v.innerHTML = "<h3>" + ch.icon + " " + ch.name + "</h3>" +
        ch.stories.map(function (st) {
          return '<article class="story"><h4>' + escHtml(st.head) + "</h4><p>" +
            escHtml(st.body) + "</p></article>";
        }).join("");
      aolStatus(ch.name);
    } else if (name === "mail") {
      var mails = AolCore.visibleMails(aol.mailState);
      v.innerHTML = "<h3>Mail</h3>" + (mails.length ? "" :
        '<div class="story"><p>Your mailbox is empty.</p></div>');
      mails.forEach(function (m) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "mail-row" + (m.unread ? " unread" : "");
        b.innerHTML = '<span class="mail-dot"></span>' +
          '<span class="mail-from">' + escHtml(m.from) + "</span>" +
          '<span class="mail-subj">' + escHtml(m.subject) + "</span>";
        b.addEventListener("click", function () { aolView("read", m.id); });
        v.appendChild(b);
      });
      aolStatus("Mail: " + mails.length + " message(s)");
    } else if (name === "read") {
      var mail = AolCore.visibleMails(aol.mailState).filter(function (m) { return m.id === arg; })[0];
      if (!mail) { aolView("mail"); return; }
      aol.currentMail = mail;
      aol.mailState.read[mail.id] = true;
      persistMail();
      syncMailBadge();
      v.innerHTML =
        '<div class="mail-read"><h4>' + escHtml(mail.subject) + "</h4>" +
        '<p class="mail-meta">From: ' + escHtml(mail.from) + "</p>" +
        '<div class="mail-body">' + escHtml(mail.body) + "</div>" +
        '<div class="mail-actions">' +
          '<button type="button" class="btn95 btn-sm" id="mail-reply-btn">Reply</button>' +
          '<button type="button" class="btn95 btn-sm" id="mail-delete-btn">Delete</button>' +
          '<button type="button" class="btn95 btn-sm" id="mail-back-btn">Back to Mail</button>' +
        "</div>" +
        '<div class="reply-box" id="mail-reply-box" hidden>' +
          '<textarea id="mail-reply-text" aria-label="Reply"></textarea>' +
          '<div><button type="button" class="btn95 btn-sm" id="mail-send-btn">Send</button></div>' +
        "</div></div>";
      $("mail-back-btn").addEventListener("click", function () { aolView("mail"); });
      $("mail-delete-btn").addEventListener("click", function () {
        aol.mailState.deleted[mail.id] = true;
        persistMail();
        syncMailBadge();
        aolView("mail");
        aolStatus("Mail deleted.");
      });
      $("mail-reply-btn").addEventListener("click", function () {
        $("mail-reply-box").hidden = false;
        $("mail-reply-text").focus();
      });
      $("mail-send-btn").addEventListener("click", function () {
        var text = $("mail-reply-text").value.trim();
        if (!text) return;
        $("mail-reply-box").hidden = true;
        aolToast("Mail sent!");
        aolStatus("Mail sent.");
        dingSound();
        var from = mail.from;
        setTimeout(function () {
          var rep = AolCore.replyFor(from);
          aol.mailState.extra.unshift({
            id: "r" + Date.now(), from: from, subject: rep.subject,
            body: rep.body, unread: true,
          });
          persistMail();
          syncMailBadge();
          mailSound();
          aolToast("You've got mail!");
          if (aol.view === "mail") aolView("mail");
          if (aol.view === "home") aolView("home");
        }, 7000);
      });
      aolStatus("Reading mail");
    } else if (name === "chat") {
      v.innerHTML =
        '<div class="room-wrap"><div class="room-head"><h3>Xiaomonsteer Lobby</h3>' +
        '<span class="room-people">' +
        AolCore.ROOM_PEOPLE.map(function (p) { return p.name; }).join(", ") +
        ", XiaoMonster95</span></div>" +
        '<div class="room-msgs" id="room-msgs" role="log" aria-label="Chat room"></div>' +
        '<div class="room-input-row">' +
          '<input type="text" class="room-input" id="room-input" placeholder="Type here" aria-label="Chat message" autocomplete="off">' +
          '<button type="button" class="btn95" id="room-send">Send</button>' +
        "</div></div>";
      var box = $("room-msgs");
      function roomAppend(from, text, color) {
        var p = document.createElement("p");
        p.className = "room-msg";
        p.innerHTML = '<b style="color:' + color + '">' + escHtml(from) + "</b>" +
          renderChatText(text);
        box.appendChild(p);
        while (box.children.length > 80) box.firstChild.remove();
        box.scrollTop = box.scrollHeight;
      }
      aol._roomAppend = roomAppend;
      // seed a few lines so the room feels alive
      for (var i = 0; i < 4; i++) {
        var seed = AolCore.roomLine(aol.roomIndex++);
        roomAppend(seed.from, seed.text, roomColor(seed.from));
      }
      stopRoom();
      aol.roomTimer = setInterval(function () {
        if (aol.view !== "chat" || !aol.signedIn) return;
        var w = wins["win-aol"];
        if (!w || w.el.hidden || w.el.classList.contains("minimized")) return;
        var line = AolCore.roomLine(aol.roomIndex++);
        roomAppend(line.from, line.text, roomColor(line.from));
      }, 5200);
      function roomSend() {
        var input = $("room-input");
        var text = input.value.trim();
        if (!text) return;
        input.value = "";
        ensureAudio();
        roomAppend("XiaoMonster95", text, "#0b3d91");
        if (Math.random() < 0.75) {
          setTimeout(function () {
            if (aol.view !== "chat") return;
            var rep = AolCore.roomReply(aol.roomReplyIndex++);
            roomAppend(rep.from, rep.text, roomColor(rep.from));
            dingSound();
          }, 1300 + Math.random() * 900);
        }
      }
      $("room-send").addEventListener("click", roomSend);
      $("room-input").addEventListener("keydown", function (e) {
        e.stopPropagation();
        if (e.key === "Enter") roomSend();
      });
      aolStatus("Chat Room: Xiaomonsteer Lobby");
    } else if (name === "help") {
      var rows = Object.keys(AolCore.KEYWORDS).sort().map(function (k) {
        var target = AolCore.KEYWORDS[k];
        var ext = target.indexOf("ext:") === 0;
        return "<div><code>" + k + "</code> " +
          (ext ? '<span class="menu-ext">' + ICONS.ext + "</span> external link" : "") + "</div>";
      }).join("");
      v.innerHTML = "<h3>Keywords</h3>" +
        '<div class="kw-help">Type a keyword and click Go.' + rows + "</div>";
      aolStatus("Keywords");
    } else if (name === "notfound") {
      v.innerHTML = "<h3>Keyword not found</h3>" +
        '<div class="story"><h4>That keyword is still in 1995.</h4>' +
        "<p>Try <b>paint</b>, <b>mail</b>, <b>chat</b> or <b>help</b>.</p></div>";
      aolStatus("Keyword not found");
    }
    syncMailBadge();
  }
  function roomColor(name) {
    for (var i = 0; i < AolCore.ROOM_PEOPLE.length; i++)
      if (AolCore.ROOM_PEOPLE[i].name === name) return AolCore.ROOM_PEOPLE[i].color;
    return "#333";
  }
  function aolKeyword() {
    var word = $("aol-kw").value;
    var target = AolCore.routeKeyword(word);
    if (!target) { aolView("notfound"); return; }
    if (target.indexOf("ext:") === 0) { window.location.href = target.slice(4); return; }
    if (target.indexOf("aol-") === 0) { aolView(target.slice(4)); return; }
    openWin(target);
    aolStatus("Keyword: " + word.trim().toLowerCase());
  }
  $("aol-kw-go").addEventListener("click", aolKeyword);
  $("aol-kw").addEventListener("keydown", function (e) {
    e.stopPropagation();
    if (e.key === "Enter") aolKeyword();
  });
  document.querySelectorAll("[data-aolview]").forEach(function (b) {
    b.addEventListener("click", function () { aolView(b.getAttribute("data-aolview")); });
  });
  $("aol-buddy-btn").addEventListener("click", function () {
    $("aol-buddy").classList.toggle("open");
  });
  $("aol-sound-btn").addEventListener("click", function () { setSound(!soundOn); });
  function aolSignOn() {
    ensureAudio();
    $("aol-signon").hidden = true;
    $("aol-main").hidden = true;
    $("aol-steps").hidden = false;
    var steps = [
      "Step 1: Initializing modem...",
      "Step 2: Dialing...",
      "Step 3: Connecting...",
      "Step 4: Checking password...",
      "Step 5: Checking mail...",
      "Step 6: Loading channels...",
      "Step 7: Welcome!",
    ];
    var i = 0;
    function step() {
      $("aol-step-text").textContent = steps[i];
      $("aol-step-bar").style.width = ((i + 1) / steps.length * 100) + "%";
      i++;
      if (i < steps.length) setTimeout(step, 420);
      else setTimeout(function () {
        $("aol-steps").hidden = true;
        $("aol-main").hidden = false;
        aol.signedIn = true;
        renderBuddy();
        aolView("home");
        mailSound();
        if (AolCore.unreadCount(aol.mailState)) aolToast("You've got mail!");
      }, 480);
    }
    step();
  }
  function aolSignOff() {
    aol.signedIn = false;
    stopRoom();
    $("aol-main").hidden = true;
    $("aol-steps").hidden = true;
    $("aol-signon").hidden = false;
  }
  $("aol-signon-btn").addEventListener("click", function () {
    requireConnection($("aol-noconn"), aolSignOn);
  });
  wireConnPrompt($("aol-noconn"), $("aol-dial-go"), $("aol-offline-go"));
  $("aol-signoff-btn").addEventListener("click", aolSignOff);
  document.querySelectorAll("[data-aol]").forEach(function (b) {
    b.addEventListener("click", function () {
      var act = b.getAttribute("data-aol");
      if (act === "signoff") aolSignOff();
      else if (act === "exit") closeWin("win-aol");
      else if (act === "about") openSmall("About", "aol",
        "AOL\nJust for fun. Not a real service.\nWelcome! You've got mail!", false);
    });
  });
  syncMailBadge();
  setSound(soundOn);

  // test hook for automated checks
  window.__social = {
    dialState: function () { return dial.state; },
    msnSignedIn: function () { return msn.signedIn; },
    aolSignedIn: function () { return aol.signedIn; },
    chatHistory: function (id) { return msn.chats[id].history.length; },
    netPath: function () { return net.path.slice(); },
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
  registerWin("win-paint", {
    resizable: true, minW: 420, minH: 380,
    onOpen: function () {
      if (!paint.fitted) fitPaint();
      queueRender();
    },
  });
  registerWin("win-msn", { resizable: true, minW: 300, minH: 420 });
  registerWin("win-net", { resizable: true, minW: 380, minH: 340 });
  registerWin("win-dial", {});
  registerWin("win-aol", { resizable: true, minW: 420, minH: 420 });
  registerWin("win-small", {});
  $("win-calc").setAttribute("data-cascade", "");
  $("win-note").setAttribute("data-cascade", "");
  $("win-mine").setAttribute("data-cascade", "");
  $("win-paint").setAttribute("data-cascade", "");
  $("win-msn").setAttribute("data-cascade", "");
  $("win-net").setAttribute("data-cascade", "");
  $("win-dial").setAttribute("data-cascade", "");
  $("win-aol").setAttribute("data-cascade", "");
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

  // Offline cache (built site only; the build stamps <meta name="build">).
  if ("serviceWorker" in navigator &&
      document.querySelector('meta[name="build"]')) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
