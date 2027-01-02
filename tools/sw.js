// Service worker template. tools/build.mjs stamps __VERSION__/__PRECACHE__
// and writes the result as sw.js in the built site.
// Strategy: HTML network-first (new versions always arrive), hashed
// JS/CSS and images cache-first, everything else stale-while-revalidate.
// Only this desktop's own page is handled; sub-site navigations pass through.
"use strict";
var VERSION = "__VERSION__";
var CACHE = "xiaomonsteer-" + VERSION;
var PRECACHE = __PRECACHE__;

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(PRECACHE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (k) {
          return k === CACHE ? null : caches.delete(k);
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  var scopePath = new URL(self.registration.scope).pathname;

  if (req.mode === "navigate") {
    // Only the desktop itself; /xiaobai/ etc. go straight to the network.
    if (url.pathname !== scopePath && url.pathname !== scopePath + "index.html") return;
    e.respondWith(
      fetch(req)
        .then(function (resp) {
          var copy = resp.clone();
          caches.open(CACHE).then(function (c) { c.put("./", copy); });
          return resp;
        })
        .catch(function () {
          return caches.match("./", { ignoreSearch: true });
        })
    );
    return;
  }

  var immutable = /\.[0-9a-f]{10}\.(js|css)$/.test(url.pathname) ||
    url.pathname.indexOf(scopePath + "img/") === 0 ||
    url.pathname.indexOf(scopePath + "audio/") === 0;
  if (immutable) {
    e.respondWith(
      caches.match(req).then(function (hit) {
        return hit || fetch(req).then(function (resp) {
          var copy = resp.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
          return resp;
        });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (resp) {
        var copy = resp.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return resp;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
