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
- MSN Messenger (fake) — three friends with fixed lines per personality,
  typing indicator, nudge/wink, emoticons, group chat (`js/msn-core.js`).
- Network Neighborhood (fake) — three neighbor computers with shared
  folders; .txt opens as a Notepad copy, pictures open in Paint
  (`js/net-core.js`).
- Dial-Up Networking (fake) — real modem recording (public domain,
  see CREDITS.md; lazy-loaded on Connect), tray icon,
  MSN/AOL sign-in asks to dial first (`js/dial-core.js`).
- AOL (fake) — Welcome portal, Keyword routing, mail with fixed replies,
  channels, chat room, Buddy List (`js/aol-core.js`).

UI text is simple English; Chinese appears only as people content
(names, chat lines, mail, shared files). Sub-site entries carry an
external-link badge (`external: true` in `js/apps.js`); built-ins do not.

Add a site app: one entry in `js/apps.js` (with an `icon` key drawn in
`js/app.js`), one preview in `img/` (4:3 WebP). Desktop icons, window
cards, File menu and Start menu all follow `js/apps.js`.
Build: `npm run build` bundles/minifies JS+CSS with content hashes
and generates a service worker into `dist/` (CI deploys that).
Preview shots: `tools/shots.mjs`. Check: `npm test`, `tools/check.mjs`, `tools/check-paint.mjs`,
`tools/check-social.mjs`.
