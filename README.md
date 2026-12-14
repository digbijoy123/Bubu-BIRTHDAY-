# A Little World Made Just For Shreya ♡

A handcrafted vintage-paper scrapbook interface with a genuine interactive 3D miniature island.

## Run locally
```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Birthday configuration
Centralised in `src/birthday.ts`: 21 December 2026, 00:00, Asia/Kolkata.

## Photos
Place up to ten images at `public/photos/1.webp` through `public/photos/10.webp`. The album uses object-fit: cover and does not add captions.

## Current development notes
- The interface uses layered paper tones, paper grain, ruled stationery, washi-tape details, paper shadows and handwritten typography.
- The universe island uses React Three Fiber / Three.js with miniature houses, trees, flowers, floating details and touch orbit controls.
- The island includes a Canvas fallback when WebGL is unavailable; test on target Android devices.
- The envelope now has a staged opening animation.
- The arcade includes three playable mini-games. Flower-bloom progress is saved in the visitor's browser; other scene/game progress is session-based.
- The fourth gift is gated by the configured birthday time in the client. This is an experience gate, not secure content protection: never place a truly confidential surprise or private data in frontend code.
- Sound effects and a physical Android performance pass remain outstanding.
- This update has not been deployed. Run typecheck/build and verify on physical Android before release.
