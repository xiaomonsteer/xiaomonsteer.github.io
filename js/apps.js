// App list. Add an app: one entry here + one preview image in img/.
(function (root) {
  "use strict";
  var APPS = [
    {
      name: "Xiaobai",
      href: "/xiaobai/",
      img: "img/xiaobai.webp",
      action: "Play",
    },
    {
      name: "Countdown",
      href: "/countdown/",
      img: "img/countdown.webp",
      action: "Open",
    },
    {
      name: "Tetris",
      href: "/tetris/",
      img: "img/tetris.webp",
      action: "Play",
    },
  ];
  if (typeof module !== "undefined" && module.exports) {
    module.exports = APPS;
  }
  root.APPS = APPS;
})(typeof window !== "undefined" ? window : globalThis);
