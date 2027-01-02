// Minesweeper pure logic: board, safe first click, flood reveal,
// flags, chord, win/lose. No DOM. rng injectable for tests.
(function (root) {
  "use strict";

  function neighbors(w, h, idx) {
    var x = idx % w, y = Math.floor(idx / w), out = [];
    for (var dy = -1; dy <= 1; dy++) {
      for (var dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        var nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < w && ny >= 0 && ny < h) out.push(ny * w + nx);
      }
    }
    return out;
  }

  function createGame(w, h, mineCount) {
    var cells = [];
    for (var i = 0; i < w * h; i++)
      cells.push({ mine: false, open: false, flag: 0, n: 0, boom: false });
    return {
      w: w, h: h, mineCount: mineCount, cells: cells,
      placed: false, over: false, won: false, opened: 0, flags: 0,
    };
  }

  function computeNumbers(g) {
    g.cells.forEach(function (c, i) {
      c.n = neighbors(g.w, g.h, i).filter(function (j) { return g.cells[j].mine; }).length;
    });
  }

  function setMines(g, indices) {
    indices.forEach(function (i) { g.cells[i].mine = true; });
    g.mineCount = indices.length;
    g.placed = true;
    computeNumbers(g);
  }

  // First click and its neighbours are always safe.
  function placeMines(g, safeIdx, rng) {
    rng = rng || Math.random;
    var safe = {};
    safe[safeIdx] = true;
    neighbors(g.w, g.h, safeIdx).forEach(function (i) { safe[i] = true; });
    var pool = [];
    for (var i = 0; i < g.cells.length; i++) if (!safe[i]) pool.push(i);
    if (pool.length < g.mineCount) { // very dense custom board: only the cell is safe
      pool = [];
      for (var j = 0; j < g.cells.length; j++) if (j !== safeIdx) pool.push(j);
    }
    // Fisher-Yates partial shuffle
    var count = Math.min(g.mineCount, pool.length);
    for (var k = 0; k < count; k++) {
      var r = k + Math.floor(rng() * (pool.length - k));
      var tmp = pool[k]; pool[k] = pool[r]; pool[r] = tmp;
      g.cells[pool[k]].mine = true;
    }
    g.mineCount = count;
    g.placed = true;
    computeNumbers(g);
  }

  function checkWin(g) {
    if (!g.over && g.opened === g.cells.length - g.mineCount) {
      g.over = true;
      g.won = true;
      // auto-flag the remaining mines
      g.cells.forEach(function (c) { if (c.mine && c.flag !== 1) c.flag = 1; });
      g.flags = g.mineCount;
    }
    return g.won;
  }

  function reveal(g, idx, rng) {
    if (g.over) return { hit: false };
    var cell = g.cells[idx];
    if (cell.open || cell.flag === 1) return { hit: false };
    if (!g.placed) placeMines(g, idx, rng);
    if (cell.mine) {
      cell.open = true;
      cell.boom = true;
      g.over = true;
      g.won = false;
      return { hit: true };
    }
    // flood fill blanks
    var stack = [idx];
    while (stack.length) {
      var i = stack.pop();
      var c = g.cells[i];
      if (c.open || c.flag === 1 || c.mine) continue;
      c.open = true;
      c.flag = 0;
      g.opened++;
      if (c.n === 0) {
        neighbors(g.w, g.h, i).forEach(function (j) {
          if (!g.cells[j].open) stack.push(j);
        });
      }
    }
    checkWin(g);
    return { hit: false };
  }

  // flag: 0 none -> 1 flag -> 2 question (if marks) -> 0
  function cycleFlag(g, idx, marks) {
    if (g.over) return g.cells[idx].flag;
    var c = g.cells[idx];
    if (c.open) return c.flag;
    var was = c.flag;
    c.flag = was === 0 ? 1 : was === 1 ? (marks ? 2 : 0) : 0;
    if (was !== 1 && c.flag === 1) g.flags++;
    if (was === 1 && c.flag !== 1) g.flags--;
    return c.flag;
  }

  // Chord: open neighbours of a satisfied number.
  function chord(g, idx, rng) {
    if (g.over) return { hit: false };
    var c = g.cells[idx];
    if (!c.open || c.n === 0) return { hit: false };
    var ns = neighbors(g.w, g.h, idx);
    var flags = ns.filter(function (j) { return g.cells[j].flag === 1; }).length;
    if (flags !== c.n) return { hit: false };
    var hit = false;
    ns.forEach(function (j) {
      if (!g.cells[j].open && g.cells[j].flag !== 1) {
        if (reveal(g, j, rng).hit) hit = true;
      }
    });
    return { hit: hit };
  }

  function remaining(g) { return g.mineCount - g.flags; }

  var api = {
    neighbors: neighbors, createGame: createGame, setMines: setMines,
    placeMines: placeMines, reveal: reveal, cycleFlag: cycleFlag,
    chord: chord, remaining: remaining,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Mines = api;
})(typeof window !== "undefined" ? window : globalThis);
