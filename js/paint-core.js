// Paint pure logic: colors, flood fill, wallpaper, gallery, sizing.
// No DOM here so node tests can cover it.
(function (root) {
  "use strict";

  var MAX_W = 2048, MAX_H = 2048, MAX_PIXELS = 3000000;
  var GALLERY_MAX = 10, GALLERY_BYTES = 2600000;

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  function hexToRgb(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
    if (!m) return null;
    var n = parseInt(m[1], 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }
  function rgbToHex(r, g, b) {
    function p(v) { return clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0"); }
    return "#" + p(r) + p(g) + p(b);
  }
  function normalizeHex(hex, fallback) {
    var c = hexToRgb(hex);
    return c ? rgbToHex(c.r, c.g, c.b) : (fallback || "#000000");
  }

  // Scanline flood fill on RGBA data. Mutates data, returns pixels filled.
  function floodFill(data, w, h, sx, sy, fill, tolerance) {
    sx = Math.floor(sx); sy = Math.floor(sy);
    if (sx < 0 || sy < 0 || sx >= w || sy >= h) return 0;
    var tol = tolerance == null ? 32 : tolerance;
    var si = (sy * w + sx) * 4;
    var tr = data[si], tg = data[si + 1], tb = data[si + 2], ta = data[si + 3];
    if (tr === fill.r && tg === fill.g && tb === fill.b && ta === 255) return 0;
    function match(i) {
      return Math.abs(data[i] - tr) <= tol &&
        Math.abs(data[i + 1] - tg) <= tol &&
        Math.abs(data[i + 2] - tb) <= tol &&
        Math.abs(data[i + 3] - ta) <= tol;
    }
    var filled = 0;
    var seen = new Uint8Array(w * h);
    var stack = [sx + sy * w];
    while (stack.length) {
      var p = stack.pop();
      var x = p % w, y = (p - x) / w;
      if (seen[p]) continue;
      // walk left to the run start
      while (x > 0 && !seen[y * w + x - 1] && match((y * w + x - 1) * 4)) x--;
      var up = false, down = false;
      for (; x < w; x++) {
        var idx = y * w + x;
        if (seen[idx] || !match(idx * 4)) break;
        seen[idx] = 1;
        var i = idx * 4;
        data[i] = fill.r; data[i + 1] = fill.g; data[i + 2] = fill.b; data[i + 3] = 255;
        filled++;
        if (y > 0) {
          var u = idx - w;
          if (!seen[u] && match(u * 4)) { if (!up) { stack.push(u); up = true; } }
          else up = false;
        }
        if (y < h - 1) {
          var d = idx + w;
          if (!seen[d] && match(d * 4)) { if (!down) { stack.push(d); down = true; } }
          else down = false;
        }
      }
    }
    return filled;
  }

  function clampCanvasSize(w, h) {
    w = clamp(Math.round(+w) || 800, 16, MAX_W);
    h = clamp(Math.round(+h) || 600, 16, MAX_H);
    if (w * h > MAX_PIXELS) {
      var s = Math.sqrt(MAX_PIXELS / (w * h));
      w = Math.max(16, Math.floor(w * s));
      h = Math.max(16, Math.floor(h * s));
    }
    return { w: w, h: h };
  }

  // Fit (iw,ih) inside (bw,bh), never upscale past maxScale.
  function fitSize(iw, ih, bw, bh, maxScale) {
    var s = Math.min(bw / iw, bh / ih, maxScale == null ? Infinity : maxScale);
    return { w: Math.max(1, Math.round(iw * s)), h: Math.max(1, Math.round(ih * s)), scale: s };
  }

  function clampZoom(z) { return clamp(z, 0.25, 8); }

  // CSS background values for each wallpaper mode.
  function wallpaperStyle(mode) {
    if (mode === "tile") return { size: "auto", repeat: "repeat", position: "0 0" };
    if (mode === "center") return { size: "contain", repeat: "no-repeat", position: "center" };
    return { size: "100% 100%", repeat: "no-repeat", position: "center" }; // stretch
  }

  function dataUrlBytes(s) {
    if (!s) return 0;
    var comma = s.indexOf(",");
    var b64 = comma >= 0 ? s.slice(comma + 1) : s;
    return Math.floor(b64.length * 3 / 4);
  }

  // Add/replace a picture. Returns {list, error} — error string or null.
  // Never mutates the input list.
  function galleryAdd(list, item, maxItems, maxBytes) {
    maxItems = maxItems || GALLERY_MAX;
    maxBytes = maxBytes || GALLERY_BYTES;
    var next = (list || []).filter(function (p) { return p.id !== item.id; });
    if (next.length >= maxItems)
      return { list: list, error: "Gallery full (" + maxItems + "). Delete one first." };
    var total = dataUrlBytes(item.img);
    next.forEach(function (p) { total += dataUrlBytes(p.img); });
    if (total > maxBytes)
      return { list: list, error: "Gallery storage full. Delete one first." };
    next.push(item);
    return { list: next, error: null };
  }

  // Most-recent-first color list, deduped, capped.
  function pushRecent(list, hex, cap) {
    var c = normalizeHex(hex);
    var out = [c].concat((list || []).filter(function (x) {
      return normalizeHex(x) !== c;
    }));
    return out.slice(0, cap || 8);
  }

  // Drop points closer than minDist to the last kept point (stroke smoothing).
  function filterPoints(points, minDist) {
    if (!points.length) return [];
    var out = [points[0]];
    for (var i = 1; i < points.length; i++) {
      var a = out[out.length - 1], b = points[i];
      if (Math.hypot(b.x - a.x, b.y - a.y) >= minDist) out.push(b);
    }
    var last = points[points.length - 1];
    if (out[out.length - 1] !== last) out.push(last);
    return out;
  }

  // Brush width from pen pressure / touch speed. Pure for tests.
  function strokeWidth(base, pointerType, pressure, speed) {
    var w = base;
    if (pointerType === "pen" && pressure > 0) {
      w = base * (0.25 + 1.5 * clamp(pressure, 0, 1));
    } else if (pointerType === "touch") {
      // faster finger = slightly thinner, like a real marker lifting
      var f = clamp(1.12 - (speed || 0) / 2600, 0.68, 1.12);
      w = base * f;
    }
    return clamp(w, 0.6, 160);
  }

  var api = {
    MAX_W: MAX_W, MAX_H: MAX_H, MAX_PIXELS: MAX_PIXELS,
    GALLERY_MAX: GALLERY_MAX, GALLERY_BYTES: GALLERY_BYTES,
    clamp: clamp, hexToRgb: hexToRgb, rgbToHex: rgbToHex,
    normalizeHex: normalizeHex, floodFill: floodFill,
    clampCanvasSize: clampCanvasSize, fitSize: fitSize, clampZoom: clampZoom,
    wallpaperStyle: wallpaperStyle, dataUrlBytes: dataUrlBytes,
    galleryAdd: galleryAdd, pushRecent: pushRecent,
    filterPoints: filterPoints, strokeWidth: strokeWidth,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.PaintCore = api;
})(typeof window !== "undefined" ? window : globalThis);
