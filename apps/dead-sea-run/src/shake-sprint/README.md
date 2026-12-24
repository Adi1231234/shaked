# Shake sprint

A secret: shake the phone and Shaked and Zohar both sprint on the spot for 4 seconds (legs and arms twice as fast, speed lines and dust, a whoosh and a short buzz: `sprint` in `sound/cues.js`), then settle back into the idle bounce. Nothing on the page hints at it.

- The shake detector is `lib/shake.js`: two jolts over 15 m/s2 within 0.7 s, then 8 s of quiet. Walking never reaches that.
- `lib/motion-access.js`: Android and others just listen. Safari on the iPhone needs `DeviceMotionEvent.requestPermission()` from a tap, so it is asked once, quietly, at the first pointerdown (the system prompt is the only UI). A denial is remembered (`dead-sea-run/motion-denied/v1`) and never asked again. No motion API (desktop): nothing happens.
- While sprinting each runner has `is-sprinting`. It goes through `runners/stage.js`, so a shake during the morning run, a dance, a float or a flip is let go. The runners stay on their spots (only legs and arms move), so tags and asphalt are untouched.
- Reduced motion: no sprint, only a tiny buzz.
- It works on every day and phase, including after the finish (they sprint on the spot, medals on).
