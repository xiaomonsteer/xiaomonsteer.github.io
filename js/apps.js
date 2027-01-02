// App list. Add an app: one entry here + one preview image in img/.
// icon: key into the pixel-icon set in js/app.js.
(function (root) {
  "use strict";
  var APPS = [
    {
      name: "Xiaobai",
      href: "/xiaobai/",
      img: "img/xiaobai.webp",
      action: "Play",
      icon: "xiaobai",
    },
    {
      name: "Countdown",
      href: "/countdown/",
      img: "img/countdown.webp",
      action: "Open",
      icon: "countdown",
    },
    {
      name: "Tetris",
      href: "/tetris/",
      img: "img/tetris.webp",
      action: "Play",
      icon: "tetris",
    },
  ];
  if (typeof module !== "undefined" && module.exports) {
    module.exports = APPS;
  }
  root.APPS = APPS;
})(typeof window !== "undefined" ? window : globalThis);
