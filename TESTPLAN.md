# KidsPro - Test Plan

## Game Flow
1. Open `index.html` in a browser.
2. Go to Settings panel → choose duration (30s, 45s, or 60s).
3. Press "Start":
   - Circular timer appears on the LEFT of the color box.
   - Timer shows chosen duration in seconds, counts down smoothly.
   - Timer stroke color changes depending on remaining time.

## Timer Behavior
- Verify timer starts at selected duration and counts down correctly.
- Check color thresholds:
  - Green if remaining > 50%.
  - Yellow if between 50% and 20%.
  - Red if < 20%.
- Ensure timer reaches 0 exactly at end of duration.
- No old "Time: Xs" text should be visible.

## Shop Panel
1. Click "Shop" → shop popup appears.
2. Buttons and overlay behave correctly (open/close).
3. Shop items displayed with title, description, price, and "Buy" button.

## Settings Panel
1. Click "Settings" → settings popup appears.
2. Select 30s, 45s, or 60s.
3. Duration value updates in UI immediately.

## Audio
1. Background music loads correctly (kids_theme.mp3 by default).
2. Clicks produce "click.mp3".
3. Success/failure triggers play success.mp3/fail.mp3 (if used).

## Accessibility
- All buttons have sufficient size (>44px tap target).
- Buttons support focus rings and ARIA labels for screen readers.
- Color contrast passes WCAG AA (check timer colors on light background).

## Performance
- No console errors in browser devtools.
- Game loop uses `requestAnimationFrame`, no unnecessary setInterval leaks.
- Page loads with <20MB assets (current build is much lighter).
