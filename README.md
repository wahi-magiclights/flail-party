# Flail Party

Play: https://wahi-magiclights.github.io/flail-party/ (use Microsoft Edge on the laptop, phone as camera)

`index.html` is the built game. Everything else is source.

| File | What it holds |
|---|---|
| core.js | maths, saving, sound, music, presenter voice, body data |
| tracker.js, worker.js | body tracking and cut-out mask |
| kit.js | 3D models |
| gfx.js | renderer, worlds, outfits, presenter |
| ui.js | 2D drawing, effects, the `Round` object |
| games1.js, games2.js | the 27 mini games |
| games3.js | the 4 bosses |
| story.js | story mode script and cast |
| gags.js, script.js | comedy interruptions, parody news ticker, presenter lines |
| stars.js | scores needed for stars |
| main.js | show, duel, blitz, menus, camera, phone pairing |
| sim.mjs, simpage.js, bots.js | simulated player for testing |

Build: `npm i three@0.170.0 esbuild @mediapipe/tasks-vision@0.10.14 qrcode-generator @fontsource/titan-one @fontsource/fredoka && node build.mjs`, then copy `dist/index.html` over `index.html`.
