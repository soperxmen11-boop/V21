# KidsPro Upgrade - CHANGELOG

## Part 1 (Code)
- Added circular timer to game, positioned to the LEFT of color box (90px size).
- Timer now changes color dynamically:
  - Green > 50%
  - Yellow 50%–20%
  - Red < 20%
- Removed old "Time: Xs" text display.
- Updated CSS layout: play area + timer side by side using flexbox.
- Updated JS: requestAnimationFrame loop controls timer stroke and label.

## Part 2 (Assets - Images)
- Added sample SVG cards inside `assets/img/` for placeholder visuals.

## Part 3 (Assets - Audio)
- Added placeholder audio files in `assets/music/` and `assets/sfx/`:
  - kids_theme.mp3, theme.mp3, lullaby.mp3
  - click.mp3, success.mp3, fail.mp3

## Part 4 (Docs)
- Added CHANGELOG.md and TESTPLAN.md to document changes and testing steps.
