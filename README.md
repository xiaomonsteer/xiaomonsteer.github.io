# xiaomonsteer

Home: https://xiaomonsteer.github.io/ — a Windows 95 desktop.

- Xiaobai — https://xiaomonsteer.github.io/xiaobai/
- Countdown — https://xiaomonsteer.github.io/countdown/
- Tetris — https://xiaomonsteer.github.io/tetris/

Built in, as windows on the desktop (no new pages):

- Calculator — Standard/Scientific, expression engine (`js/calc.js`,
  no eval), history tape, memory, keyboard.
- Notepad — open/save .txt, find/replace, undo/redo, word wrap,
  auto-save to localStorage (`js/notepad-core.js`).
- Minesweeper — Beginner/Intermediate/Expert/Custom, safe first
  click, flags/marks, chord, best times (`js/mines.js`).
- Paint — touch-first doodling (pen pressure, pinch zoom, two-finger
  tap undo), 11 tools, 28 colors, My Pictures gallery, set-as-wallpaper
  (`js/paint-core.js`).

Add a site app: one entry in `js/apps.js` (with an `icon` key drawn in
`js/app.js`), one preview in `img/` (4:3 WebP). Desktop icons, window
cards, File menu and Start menu all follow `js/apps.js`.
Preview shots: `tools/shots.mjs`. Check: `npm test`, `tools/check.mjs`, `tools/check-paint.mjs`.
