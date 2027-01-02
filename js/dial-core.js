// Fake Dial-Up Networking core: connection state machine. Pure logic.
// No real dialing, no real account. UI text is English.
(function (root) {
  "use strict";

  // idle -> dialing -> verifying -> logging -> connected
  // cancel/fail from any connecting state -> idle; disconnect -> idle.
  var TRANSITIONS = {
    idle: { connect: "dialing" },
    dialing: { next: "verifying", cancel: "idle", fail: "idle" },
    verifying: { next: "logging", cancel: "idle", fail: "idle" },
    logging: { next: "connected", cancel: "idle", fail: "idle" },
    connected: { disconnect: "idle" },
  };

  function transition(state, event) {
    var row = TRANSITIONS[state];
    if (!row) return "idle";
    return row[event] || state;
  }

  function isConnecting(state) {
    return state === "dialing" || state === "verifying" || state === "logging";
  }

  var STATUS_TEXT = {
    idle: "Not connected",
    dialing: "Dialing...",
    verifying: "Verifying user name and password...",
    logging: "Logging on to network...",
    connected: "Connected",
  };

  // Weighted speed pick: mostly 33.6k/56k, sometimes slow for the joke.
  var SPEEDS = [
    { bps: 14400, w: 1 },
    { bps: 28800, w: 2 },
    { bps: 33600, w: 4 },
    { bps: 44000, w: 2 },
    { bps: 52000, w: 2 },
    { bps: 56000, w: 4 },
  ];

  function pickSpeed(rng) {
    var total = 0, i;
    for (i = 0; i < SPEEDS.length; i++) total += SPEEDS[i].w;
    var r = (rng || Math.random)() * total;
    for (i = 0; i < SPEEDS.length; i++) {
      r -= SPEEDS[i].w;
      if (r < 0) return SPEEDS[i].bps;
    }
    return 33600;
  }

  function speedLabel(bps) {
    if (bps >= 1000 && bps % 1000 === 0) return (bps / 1000) + ",000 bps";
    return String(bps).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + " bps";
  }

  function speedNote(bps) {
    if (bps <= 14400) return "14.4k. The modem is doing its best.";
    if (bps <= 28800) return "Slow and steady.";
    if (bps >= 56000) return "56k! Top speed.";
    return "";
  }

  function formatDuration(sec) {
    sec = Math.max(0, Math.floor(sec));
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    function p(n) { return String(n).padStart(2, "0"); }
    return h + ":" + p(m) + ":" + p(s);
  }

  function formatBytes(n) {
    return String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  // DTMF frequencies for a phone number string (digits, *, #).
  var DTMF = {
    "1": [697, 1209], "2": [697, 1336], "3": [697, 1477],
    "4": [770, 1209], "5": [770, 1336], "6": [770, 1477],
    "7": [852, 1209], "8": [852, 1336], "9": [852, 1477],
    "*": [941, 1209], "0": [941, 1336], "#": [941, 1477],
  };
  function dtmfTones(number) {
    var out = [];
    String(number || "").split("").forEach(function (ch) {
      if (DTMF[ch]) out.push(DTMF[ch]);
    });
    return out;
  }

  var api = {
    transition: transition,
    isConnecting: isConnecting,
    STATUS_TEXT: STATUS_TEXT,
    pickSpeed: pickSpeed,
    speedLabel: speedLabel,
    speedNote: speedNote,
    formatDuration: formatDuration,
    formatBytes: formatBytes,
    dtmfTones: dtmfTones,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.DialCore = api;
})(typeof window !== "undefined" ? window : globalThis);
