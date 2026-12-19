# Chen's peek

A secret: five quick taps (within 2 s) on the headline at the top and Chen slides in from the left edge of the screen (always the left: the bottom left is sand and road on any screen, the sea reaches the bottom right), waves, says one random line from `words.js` in a bubble for a few seconds, and leaves. Any day on the road; on race day she is already at the finish, so nothing happens. She stands on the bottom edge of the screen (the ground, never the sea), drawn by the same `figure()` and photo as the Chen at the finish. The tap counter is `lib/rapid-taps.js`.

Stacking: she draws above everything on the page (z-index 4, level with the shout bubble and above the "רצתי היום!" button at 3), so she is always fully visible. Her layer has `pointer-events: none`, so a tap on the button under her still reaches it. `tools/check/egg-interactions.mjs` proves both.
