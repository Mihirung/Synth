# Tests

Headless end-to-end checks of the instrument, run in Chromium through Playwright with the
repo served from disk (no server needed).

```
node tests/advanced.test.js          # the advanced blocks: bindings, tuning, steps, euclid, scenes, motion, stems WAV, persistence, 8-bit markers
node tests/advanced-camera.test.js   # analogue engine with envelopes, pen pressure on the piano, synthetic camera frames (spawn, lift, lift-and-replace), mode switching
node tests/play.test.js              # the play tray: drums, harp, theremin, marbles, hum, and synthetic hand landmarks
node tests/waterphone-dsp.test.js    # the waterphone model, numerically: strike, bow, water bending, stress, faces, speed (no browser)
node tests/waterphone.test.js        # the waterphone in the browser: bow, strike, slosh, hands, marbles, persistence
node tests/phone.test.js             # iPhone layout: the tray along the bottom, three shelves over a switch that never moves, tap-to-place
node tests/wide.test.js              # widescreen layout: tray column left, buttons column right, disc at full height; a squarer window keeps the header on top; an upright one lays the tray along the bottom
node tests/calib.test.js             # while the camera calibrates no overlay covers a dot: preview, trays and header step aside on phone, wide and classic layouts
node tests/faces.test.js             # the detector reads a painted d12 face with the object's glyph in its corners, at 1.4, 1.0 and 0.8 px/mm
node tests/plane.test.js             # the plane check: a side-on camera, a flat marker at the rim reads, a face leaning 50 degrees is rejected, a 20 degree tip reads with its tilt, a 55 degree camera decodes through the calibration
node tests/help.test.js              # the ? panel's tabs, desktop and phone
node tests/lines.test.js             # cutting and mending lines by touch, purple reach
node tests/spheres.test.js           # the orrery: moon counts, Kepler ratios, God-mode physics and collisions, ships; then the music: what the conductor gives the players against tests/planets-score.json (Holst's score as [note, start, length], cut from the 1921 edition), how loud each world and each event comes to the speakers (rendered offline through a copy of the page's way out), a second touch that carries on, two worlds at once, never more than 48 players, the air when nobody touches, and everything that must stop it (about four minutes)
node tests/song.test.js              # the song: a real take becomes a blob, blobs onto the rim by mouse, play/pause/stop, bus isolation, render and save, reload
node tests/micwarp-dsp.test.js       # the live voice processor (blocks beside a mic block), numerically: the shifter, the seq's gates, envelope words, express vibrato/bright/tremolo (no browser)
node tests/micwarp.test.js           # blocks beside a mic block: a fake microphone's 220 Hz comes out at 440 under warp, a seq gates it, envelope and express bind, unbinding and rebuilds
node tests/phone.test.js             # iPhone emulation: the tray along the bottom with its three shelves in one place, tap-to-place; on a desktop the tray stands at the side
node tests/kit.test.js               # the bodies kit: 32 bodies and 191 ids, every type through every face, the new faces (waves, filters, delays, rooms, dirt, mod, the clock and its unrecordable click, key and tuning dice, walks, Euclid, chance, chains, scenes, warp's stutter and freeze, send, space, master, song shapes, kits, strings, the tuned voice), a body flipped on the table keeps its state, old scenes migrate, the sheets by body; then the resin kit's pictures: hardware/glyphs.json is the page's pictogram table as it stands, every picture can be cut at 1 mm in 9 mm, the exporter flattens curves as the browser draws them, every face of every printed STL reads through the page's own detector, and every corner picture laid over the page's matches it and is not its mirror image (about a minute and a half)
node tests/kit-dsp.test.js           # the voice processor's new faces, numerically: TUNED, FREEZE, STUTTER, GROWL, PERC (no browser)
node tests/original.test.js          # the gestures taken from the Reactable Live! manual: hardlinks (by hand and by code, beating a nearer target, undone by a second bump, and never made by merely placing a block), the tonality object's twelve fields, an envelope turning an oscillator into something you play by turning it (including that a jittering camera angle cannot machine-gun it), and that ordinary proximity patching is undisturbed
node tests/fixes.test.js             # the play-test fixes: loops in tune at any tempo and joining mid-bar, takes on the grid at the level they were played, the output limiter, faces at one loudness, rings that stop at their ends, undo per gesture, the previous face, LFO depth, pad pitch, stereo, two-finger twist
node tests/ux.test.js                # the polish steps, on an iPad and a phone with real touches: every tray tap lands on a free seat, a full table says so, planets are heard and have a way back, calibration has a way out, the real table's column and its holds, the pinch cursor, the two-finger grip, doodles and undo, one loudness for what a hand plays (measured at the speakers), no camera or microphone until asked; then touch that lands where it is meant: a touch goes to the nearest block, the level does not jump at finger-down, one 10 px tap tolerance, a tray tap lands the block where it works, a block with nothing to do says so, bare glass answers, and the small finish defects; the child's header, the door, Hush, Start again, Record and the help; then the tray: three shelves behind one switch with Play first, 64 px buttons, a table that never moves when the shelf changes, one name per block in simple or Synth words, numbers only while a block is touched, and blocks that land and work on a phone held sideways (about ten minutes); then one set of pictograms: the tray, the table and the printed marker sheets all draw each block from one table, inside one shape per family, the pictures on the table follow what the block is set to and keep the table's time, no body shows a letter code, the typeface is inside the file, a marker printed as a tile is still read by the detector, a printed block's picture is drawn beside its name on the real table; and eight repairs to step 2 (the dot under a play block, one card at a time, deals that come out whole on every screen, Help opening on its cards, a kept table that can be put back, a volume left at nothing, empty undo steps); then rings and names a finger and an eye can use, motion on the table, motion in the chrome, the three tricks shown on the first block, a picture that rests and reduced motion, each with the repairs to the step before it, and (the last block) a first table that is bright and has every block heard at work, a sound for every tray tap, a tune block that plays itself, and the dive under a held dot; then a voice block that listens while it is held and is played like a tone, sounds and takes that survive a reload, the ladder played rung by rung, and the repairs to step 5 (about thirty-five minutes in all; its pages open as a table that has been played before, and the checks of the first run open a fresh one); the repair step: a tray tap lands working on every table and never takes a tune from its tone, drums land whole on a phone, a loop's ring is its pitch, a block at the edge of the glass keeps every control, a my voice block tells a drag from a hold
node tests/table.test.js             # the physical table played by the 3D model: table mode, real-size controls, height correction, relative turning, hardlinks by real width, twin bodies, sliding, dim rooms, a pinch on a button, a block under a hand for 6.5 s, a block taken away, calibration with blocks on the table and a late picture (about four minutes)
```

`hardware/check_kit.py` (pure Python) decodes every code face of the bodies kit, the two
dice and the four-face cube out of its mesh and fails on a mirrored, rotated or mislabelled
face; it reads the picture in every corner back too (the right block's, upright, not
mirrored, on the face), and fails if `hardware/glyphs.json` is behind the page's pictures.
`node hardware/export_glyphs.js --check` says the same of that file without a browser.

`node tests/run.js` runs every suite and the two hardware checks from a copy of the checkout,
two at a time, with the long `ux` suite cut into parts, and runs again alone whatever failed
in company. `node tests/run.js --list` gives the names; `node tests/run.js ux:wave play` runs
only those.

Each prints a PASS/FAIL line per check and exits non-zero on any failure or page error.
Screenshots land in `tests/shots/`. Set `PLAYWRIGHT_CHROMIUM` to your Chromium binary if
Playwright's own download is not present.
node tests/help.test.js               # the ? help panel: tabs, open and close, desktop and phone

## The physical table, modelled in 3D

`tests/physical/` is not a pass or fail suite. It is a model of the real table in millimetres (the TV lying flat, the phone's camera above it, the printed cubes, truncated octahedra and puck with their marker faces, and a 128 cm child and a 175 cm adult with arms and hands), ray traced into camera frames that go through the instrument's own detector, calibration and tracking loop. It exists so that a hardware question can be answered with a number before anything is bought or printed.

| script | what it measures |
| --- | --- |
| `geometry.js phone` / `wide` | per TV size: the disc in mm, the drawn ring, arc and link ranges against a 61 mm cube, how many bodies fit, the camera height and px/mm |
| `camera.js A720` / `A1080` / `M` / `L` / `T` | read rate, wrong ids and the height offset per TV size; motion blur; room light against screen brightness; bodies pushed together |
| `hands.js [shoulder height, mm]` | how much of a marker each grip leaves visible, what a reach hides, and how much of the disc a child and an adult can reach |
| `tracking.js` | the real tracking loop on a clock: a block put down and left, covered for 1, 3 and 6.5 s, and slid at hand speed |
| `eyes.js phone` / `wide` | how much of an object's ring, arc and label a player can see past the body standing on it, and whether fingers can reach the arc |
| `calibrate.js` | the four-dot calibration on an empty table and with blocks left on it |
| `figure.js` | the four-panel picture, written to `tests/physical/out/` (run `eyes.js wide` first) |

`model.js` is the model itself (`P3`): bodies, people, a ray tracer with a simple sensor (exposure, blur, noise), and the bridge into `detectMarkers`.
