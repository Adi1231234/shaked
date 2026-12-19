# Long press

A secret: hold Shaked or Zohar for about 600 ms and she flips in the air (`flip.js`, with its own sound and buzz, `flip` in `sound/cues.js`). The hold detector is `lib/hold.js`; the click that ends a hold is swallowed, so a hold is never also the cheer. While she flips she has the class `is-flipping`. Nothing on the page hints at it.
