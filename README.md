# Tesla Christmas Bingo — v1
Requires Node.js 18+ (20 or 22 recommended). Run `npm install`, then `npm run dev` and open the displayed URL. `npm test` checks the draw logic; `npm run build` creates the production site.

Home → Start game → click the lever or Pull the lever. A single item is randomly chosen from the remaining official 35 items. Calls are saved locally in this browser; reset requires confirmation. Use BINGO to celebrate and continue without clearing the record. Verify winners manually using their physical card and called history. No backend, betting, or payments. Emoji art is temporary; style and assets can be replaced separately. `src/game.mjs` is the official item pool and draw logic, `src/main.jsx` the React UI, `src/style.css` the styles.

## v1.1 — Phase 2 main menu
Canva-inspired full-viewport home screen, locally drawn SVG decorations, animated title, snowfall, clipboard and marquee. The original draw logic and localStorage key are unchanged. School branding is text-only until original logos are supplied. The rules dialog and slot-machine design remain primarily from v1. No extra dependencies.

## V2.1 main-screen polish
Layered snowfall, hanging ornaments, animated string lights, periodic sleigh flyby and clickable presents. Game logic unchanged.
