// Notepad pure logic: find/replace, stats, line/col, file names.
(function (root) {
  "use strict";

  function findNext(text, query, from, matchCase) {
    if (!query) return -1;
    var hay = matchCase ? text : text.toLowerCase();
    var needle = matchCase ? query : query.toLowerCase();
    var start = Math.max(0, Math.min(from || 0, text.length));
    var idx = hay.indexOf(needle, start);
    if (idx < 0 && start > 0) idx = hay.indexOf(needle, 0); // wrap
    return idx;
  }

  function replaceAll(text, query, replacement, matchCase) {
    if (!query) return { text: text, count: 0 };
    if (matchCase) {
      var parts = text.split(query);
      return { text: parts.join(replacement), count: parts.length - 1 };
    }
    var lower = text.toLowerCase();
    var needle = query.toLowerCase();
    var out = "", i = 0, count = 0, idx;
    while ((idx = lower.indexOf(needle, i)) >= 0) {
      out += text.slice(i, idx) + replacement;
      i = idx + query.length;
      count++;
    }
    out += text.slice(i);
    return { text: out, count: count };
  }

  function stats(text) {
    var words = (text.match(/\S+/g) || []).length;
    var lines = text.length ? text.split("\n").length : 1;
    return { chars: text.length, words: words, lines: lines };
  }

  function lineCol(text, index) {
    var upto = text.slice(0, Math.max(0, Math.min(index, text.length)));
    var lines = upto.split("\n");
    return { line: lines.length, col: lines[lines.length - 1].length + 1 };
  }

  function sanitizeFilename(name) {
    var n = String(name || "").trim().replace(/[\\/:*?"<>|]/g, "-").replace(/^\.+/, "");
    if (!n) n = "Untitled";
    if (!/\.[A-Za-z0-9]{1,8}$/.test(n)) n += ".txt";
    return n.slice(0, 80);
  }

  // Win95 Notepad F5 format: 9:41 PM 1/1/2027
  function timeDate(d) {
    var h = d.getHours();
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    var m = String(d.getMinutes()).padStart(2, "0");
    return h + ":" + m + " " + ap + " " + (d.getMonth() + 1) + "/" + d.getDate() + "/" + d.getFullYear();
  }

  var api = {
    findNext: findNext, replaceAll: replaceAll, stats: stats,
    lineCol: lineCol, sanitizeFilename: sanitizeFilename, timeDate: timeDate,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.NotepadCore = api;
})(typeof window !== "undefined" ? window : globalThis);
