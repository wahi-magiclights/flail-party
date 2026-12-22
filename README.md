# Flail Party

Play: https://wahi-magiclights.github.io/flail-party/ (Microsoft Edge on the laptop, phone as camera)

Version before the big update: https://wahi-magiclights.github.io/flail-party/old.html

| File | What it is |
|---|---|
| `index.html` | the built game |
| `art-*` | characters, 3D props, music and sounds the game loads |
| `guest-*` | the three guest games (HexGL, The Aviator, No Internet) |
| `source.zip` | source code of the current version |
| `old.html` | the version before this update; the loose `.js` files in this folder belong to it |

## Building the current version
Unzip `source.zip`, copy every `art-NAME` file from this folder to `art/NAME`, run `npm install`, then `node build.mjs`. The finished page lands in `dist/`.
Tests: `node sv.mjs` in one window, then `node t2.mjs 0 40` (all games) or `node t4.mjs show,duel,blitz,story` (the modes).

## Credits
Everyone whose work is in the game is listed inside it, under "Who made this" on the start page.
