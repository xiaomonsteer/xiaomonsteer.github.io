(function () {
  "use strict";
  var grid = document.getElementById("grid");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.APPS.forEach(function (app, i) {
    var a = document.createElement("a");
    a.className = "card";
    a.href = app.href;
    a.innerHTML =
      '<span class="frame">' +
      '<img src="' + app.img + '" alt="" width="1200" height="900" ' +
      (i === 0 ? 'fetchpriority="high"' : 'loading="lazy"') + ">" +
      '<span class="sheen" aria-hidden="true"></span></span>' +
      '<span class="row"><span class="idx">' +
      String(i + 1).padStart(2, "0") +
      '</span><span class="name">' + app.name + "</span>" +
      '<span class="go">' + app.action + "&nbsp;↗</span></span>";
    grid.appendChild(a);

    if (reduced) return;
    var frame = a.querySelector(".frame");
    a.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      var r = a.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      frame.style.setProperty("--rx", (-y * 5).toFixed(2) + "deg");
      frame.style.setProperty("--ry", (x * 6).toFixed(2) + "deg");
      frame.style.setProperty("--sx", ((x + 0.5) * 100).toFixed(1) + "%");
    });
    a.addEventListener("pointerleave", function () {
      frame.style.setProperty("--rx", "0deg");
      frame.style.setProperty("--ry", "0deg");
    });
  });
})();
