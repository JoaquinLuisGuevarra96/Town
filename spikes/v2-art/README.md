# V2 simple art spike

Time box: one short pass (under 30 minutes). No game code was changed.
Branch: `spike/v2-art`. Do not merge.

## What is here

- `svg/tavern.svg` (64 x 64), `svg/road.svg` (32 x 32): ASCII SVG, hand-authored text.
- `png/tavern.png` (64 x 64), `png/road.png` (32 x 32): PNG pixel art, drawn with `make_pixel_art.py` (Pillow).
- `preview.html`: side-by-side view on the game background at 1x and 4x.
- Palette used: `#1b1d24`, `#2c313a`, `#4a4f5a`, `#c98b4b`, `#8a6f4d`, `#f2c14e`, `#e8d8a8` (existing design tokens).

## Comparison

| Point | SVG under `src/` | PNG under `public/assets/` |
|---|---|---|
| Look | Clean vector shapes, crisp at 1x and 4x. Easy to read roof, door, windows, crates. | Chunky pixel style with a game feel. Roof steps and details look coarser. |
| Effort | Tavern 27 lines, road 10 lines of direct text. Easy to edit numbers by hand. | Generator script 83 lines of Python. A pixel editor (Piskel/LibreSprite) would take hand work per sprite. |
| File size | Tavern 1,092 bytes, road 454 bytes. | Tavern 559 bytes, road 209 bytes. |
| ASCII / guard | Passes. Both files are pure ASCII and are covered by the `core-guard` scan. | Fails under `src/`: the NFR-003 guard reports `../src/__spike_tmp.png has a non-ASCII character at index 0`. Must live in `public/assets/`, outside the guard scan. |
| Diff review | Text diffs, easy to review. | Binary diffs, not reviewable in text. |
| Load path | Vite URL import plus Phaser `load.svg(key, url, { width, height })`. Phaser rasterizes at load. | Static path `/assets/...` plus `load.image` or `load.spritesheet`. Needs `pixelArt: true` for crisp scaling. |
| Provenance | Self-made text source in the repo. Source, author, license, date are direct. | Self-made binary asset. Provenance still fits, but source is not text-readable. |

## Finding

Both paths meet FR-010. SVG keeps the ASCII guard and text review simple, with no
exception to NFR-003. PNG needs a new rule for binary assets under `public/assets/` and
does not add enough visual value for V2 simple art.

Recommendation: use ASCII SVG files under `src/assets/art/` for V2, load them with
Phaser `load.svg` at a fixed pixel size, and keep provenance in `docs/design.md` V2.5.
Revisit PNG only in V3 or later if richer art is wanted.
