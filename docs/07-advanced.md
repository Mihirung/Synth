# 7. The advanced blocks

The first two shelves are a child's: ten blocks to play by hand and twelve that make, change
and boss a sound, one job each, nothing that can go wrong. Everything a serious player asked
for is on the third shelf, **More**: eighteen further blocks, and the button that imports a
sound. Fifteen of them are described here. They are hexagonal on screen and hexagonal in the
printed kit, so they read as a different family at a glance, and the eight-year-old
never has to open that shelf at all.

They follow the table's one rule: an object does what it does by **being there**
(presence), by **where it sits** (position, and so proximity), by **turning** (its
continuous parameter), by **the arc** (its level or intensity) and by **which face is up**
(its mode, the discrete choice). A single tap on screen is the same as flipping a cube to
its next face. Nothing needs a menu. The bodies kit (`hardware/README.md`) is this rule
made physical: a cube for a thing with six modes, a truncated octahedron for eight, a
two-sided puck for two.

## The set

| Block | Sits by | Turn | Slide | Faces |
|---|---|---|---|---|
| **key** | anywhere | key C…B | octave −1 … +2 | the scale: PENTA · MAJOR · MINOR · DORIAN · MIXO · HARMONIC · BLUES · CHROMATIC |
| **tuning** | anywhere | reference A, 415–466 Hz | how far from equal temperament | 12-TET · JUST · PYTHAGOREAN · MEANTONE · WERCKMEISTER · 31-EDO · SLENDRO · PELOG (Kirnberger, 19-EDO, neutral thirds on screen) |
| **envelope** | an oscillator, a filter, or a mic (live) | attack 1 ms – 2 s | release 20 ms – 4 s | PLUCK · KEYS · PAD · SWELL · PERC · GATE |
| **express** | an oscillator, a filter, a mic (live), or anywhere | velocity depth | velocity curve soft–hard | where aftertouch goes: VIBRATO · BRIGHT · TREMOLO · BEND · PAN · GROWL |
| **steps** | a sequencer, or a loop | pattern length 1–16 (beside a loop: the sixteenth its bar starts on) | rate 1/32 · 1/16 · 1/8 · 1/4 | FORWARD · REVERSE · PING-PONG · RANDOM · DRUNK · SKIP |
| **euclid** | a sequencer | hits 1–16 | rotate the pattern | pitches: ROOT · ALTERNATE · RISING · RANDOM · FALLING · UP AND DOWN |
| **chance** | a sequencer | how often: 100 → 5 % of the notes play (DICE); on the other faces 0 → 95 % of them stutter, skip or echo, or of the bars drop out (FILL: up to 38 % of the gaps are filled) | humanise | DICE · RATCHET · FILL · SKIP · GHOST · DROP |
| **chain** | a sequencer | every 1 · 2 · 4 · 8 bars | how many patterns, 2–6 | LOOP · PING-PONG · RANDOM · SONG · ONCE · SHUFFLE |
| **scene** | anywhere | morph live → snapshot | crossfade 0–4 bars | snapshot A · B · C · D · E · F |
| **motion** | any object | loop 1 · 2 · 4 · 8 bars | smoothing | what it loops: TURN · SLIDE · MOVE · ALL |
| **warp** | a loop, a recorder, or a mic (live) | pitch −12 … +12 semitones (STUTTER, FREEZE: where in the loop) | grain 20–200 ms | PITCH · HALF · DOUBLE · REVERSE · STUTTER · FREEZE |
| **send** | an effect | reach | send level | POST · PRE |
| **space** | anywhere | stereo width | orbit or sweep speed | POSITION · ORBIT · RADIAL · MIRROR · SWEEP · MONO |
| **master** | anywhere | glue | volume | CLEAN · GLUE · PUMP · LIMIT · WARM · LOUD |
| **stems** | anywhere | 1 · 2 · 4 · 8 · 16 · 32 bars | — | (place, double-tap or replace to arm; the sixth face of the record cube) |

The faces are the discrete choices, the turn the continuous one, the slider the level: the
same rule the bodies kit is built on. The new faces since the kit: PERC (a click of a
note) and GATE (an organ); PAN (pressure swings the sound left and right) and GROWL (an
audio-rate wobble, 31 Hz); DRUNK (a random walk through the pattern) and SKIP (every other
step); FALLING and UP AND DOWN pitches; GHOST (a quiet echo half a step after a hit) and
DROP (whole bars fall silent); ONCE (through the patterns, then stay on the last) and
SHUFFLE (never the same pattern twice running); scenes E and F; STUTTER (one sixteenth of
the loop, again on every step; on a mic, a fresh grain of the voice on every step) and
FREEZE (one point of the loop for ever; on a mic, the last grain of the voice held);
MIRROR (left is right), SWEEP (everything swings, each sound at its own phase) and MONO;
WARM (a soft saturation stage before the compressor) and LOUD (hard limiting with make-up
gain).

"Sits by" means the block binds to the nearest suitable object within the control reach,
exactly as the LFO and sequencer already do; a dashed purple line shows the binding. These
are the blocks each was made for; beside anything else it has a simpler answer, listed under
*Any block beside any other* in [10-blocks.md](10-blocks.md).
The "anywhere" blocks are global and need no line.

### Tuning

Every pitch the table plays passes through one function, so a tuning block retunes the
whole instrument at once: oscillators, chords, the sequencer, MIDI and the computer
keys. Eleven systems, each as cents above the key note for the twelve chromatic
degrees (the first eight on the printed faces, the last three on screen): 12-TET, 5-limit just intonation, Pythagorean, quarter-comma meantone,
Werckmeister III, 31-EDO (each 12-tone degree mapped to its nearest step), slendro and
pelog approximations (each degree snapped to the nearest gamelan pitch), Kirnberger III,
19-EDO, and a 24-EDO *neutral* mapping (neutral thirds, sixths and sevenths, the Rast
flavour). The ring moves the reference A a semitone either way, so baroque
pitch (A = 415) is a turn, and the slider sets how far from equal temperament to go. Every
face retunes the generated loops that have notes in them as well (they are re-synthesised in
the background a quarter of a second after you stop turning).

### Envelope

By an oscillator it is an ADSR for that oscillator's notes, in both engines: the
Web Audio voices ramp and settle per note, and the analogue models take attack, decay,
sustain and release per voice inside the DSP. The faces are shapes: PLUCK (no sustain),
KEYS, PAD, SWELL (a four-times-longer attack). By a **filter** it becomes a filter
envelope: every note the table plays kicks the cutoff up (by velocity) and lets it
fall back, which is the sound of every classic mono synth and was missing here. With only a
loop or a held tone going through the filter there are no notes, and it opens on the beat. By
anything else it shapes the level of each note that block plays.

### Velocity and expression

Velocity comes from four places, all scaled by the express block (how much velocity
matters, and a soft-to-hard curve):

- **Sequencer accents.** With an express block on the table, a pad has three states:
  off, on, accent (drawn brighter and thicker). Without one, pads are simply on or off,
  so the main tray stays simple.
- **MIDI note velocity**, as you would expect.
- **Pressure on the little piano.** Keys are now held rather than plucked: a note lasts
  as long as your finger, and a pressure-capable pen or screen reads as aftertouch.
- **Chance's humanise**, which also softens some hits.

Aftertouch and pressure go where the express block's face says: vibrato, brightness
(the bound or downstream filter opens), tremolo, or a pitch bend. Sources are MIDI
channel and polyphonic aftertouch, the pitch wheel, pointer pressure while a piano key
is held, how tightly you pinch under the camera, and, for physical cubes, **lift and
tilt** (below).

### Steps, euclid, chance, chain

**Steps** gives a sequencer a length other than sixteen (odd lengths against the
sixteen-step loops make polymetres), a rate (1/32 to 1/4) and a direction, including a
seeded random walk that repeats exactly every loop so it is a pattern, not noise.
**Euclid** writes a Bjorklund rhythm into the sequencer it sits by, hits spread as evenly
as possible, in canonical form (E(5,8) = x.xx.xx.), rotated by the slider; its faces
choose the pitches. The sequencer's own pattern is restored when the block leaves.
**Chance** makes each step a probability, and its faces change what an unlucky roll
does: drop the step (DICE), ratchet it into two or three hits, add a note on an empty
step (FILL, so the pattern grows), or jump ahead a few steps (SKIP). Humanise adds up
to ±15 ms of timing and a little level variation. **Chain** walks a sequencer through
two to six of its six patterns every N bars, as a loop, a ping-pong, at random, in a fixed
song order, once through or shuffled, which gives the table an arrangement without a timeline.

Any of the four beside a sound that no tune is playing brings a tune of its own and plays it.

Every sequencer now carries a bank of six patterns (A–F) selected by its face; edits
go into the current one and the bank persists with the scene.

### Scene

Six snapshots of the whole table, one per face. Placing the block stores what is
playing into the face that is up; the small dot above it (on screen) or lifting the
block and setting it straight back down (physical) stores again. A snapshot keeps the twelve
notes chosen on the **key** block and the squares of a **beats** block too. Turning the block
**morphs** from what is live toward the snapshot: every object's turn and arc glide,
discrete things (a loop choice, a waveform, a pattern) switch at the halfway point.
Turn it back to zero and the table returns to where it was before the morph started.
With the block turned right up, flipping faces is a scene change, and the slider sets
how long the crossfade takes (instant to four bars). An object you are holding is left
alone by the morph.

### Motion

The table records how you move something and keeps doing it. Put the motion block by a
filter, turn the filter for a bar, let go: the filter keeps turning, in time, forever.
Its faces choose what to loop (the turn, the slider, the position on the table, or all
three), its turn sets the loop length, and overdubbing is natural: any new movement
replaces that part of the loop. With physical cubes this is the moment the table plays
itself: the on-screen ring turns while the cube sits still.

### Warp

A loop or a recording is re-read as a cloud of Hann-windowed grains (20–200 ms), which
lets it be pitched up to an octave either way **without** changing tempo, played at
half or double speed at the same pitch, or backwards. The sequencer's slicing follows
the pitch shift too. At half speed, at double speed and backwards a loop that has strokes
in it is not a cloud: each stroke is played whole from its own moment in the new time (as a
cloud, double speed lost three strokes in four of a beat, and half speed played each
twice); a loop with nothing struck in it, a held chord, is still a cloud. Turn the loop's
own ring with a warp block beside it and the turn is heard at once, not at the end of the
round.

### Send, space, master

**Send** turns the effect it sits by into a return bus, and every generator on the
table feeds it by how close it sits to the block: a proximity send, a mix decision made
by moving things. POST taps after each object's level; PRE before it. **Space** makes
the table the stereo field: left is left, or the sounds orbit, or width grows with
distance from the centre. **Master** is the volume and glue compression the parity
ledger listed as missing.

### Stems

While the stems block records (its turn sets one to thirty-two bars; place it, double-tap it,
or lift and replace it to arm), every sounding object on the table is tapped
separately and written, with the master, into **one multichannel WAV** (16-bit PCM, a
channel per object, named in the block's readout). Every DAW imports a multichannel WAV
and splits it. The WAV saves in the hosted build; the claude.ai artifact allowlist has
no `wav`, so there the block says so.

Imported audio now persists too: each import lands in IndexedDB and comes back as a
`MINE` loop after a reload, up to six of them, all warpable.

## A wave drawn on the glass

Not a block but a gesture, and the one thing on the table that is drawn rather than turned.
Two blocks take it: a **tone** plays the line as its waveform, a **wobble** goes round it as
its shape. [10-blocks.md](10-blocks.md) has it from the child's side; this is the mechanism.

- **Whose line it is** is settled when the finger goes down, by `waveBlockAt(x, y)`: the block
  whose touch zone (`hitR`) ends nearest that point, if it is a tone or a wobble and the
  point is inside its band. The band (`waveBand`) runs from the touch zone outwards for
  1.25 x the block's outer radius, with a floor of 76 px. Blocks that cannot use a wave
  still count as nearest: a line begun right beside a filter is a swipe, however near a
  tone stands. The dot in the middle, a play block's pads or strings and an open piano's
  keys take their own touches first, as before.
- **A line that is a wave is never anything else.** It cuts no connection and plucks no harp
  string on its way; a swipe that begins outside every band never becomes a wave. A tap
  (travel of 10 px or less) is still a tap.
- **Reading it** (`waveFrom`). The axis is the chord from the first point to the last; the
  height is the distance to the left of it. A line whose ends lie closer together than 35 %
  of its own extent is read along its principal axis instead, in the direction it was
  drawn. Sixty-four samples are taken at even steps along the axis, each from the first
  stretch of the line that passes that place going forwards; the mean is removed and the
  tallest sample is 1. Because the frame is the line's own, turning the gesture through any
  angle gives the same 64 numbers.
- **Playing it.** The 64 samples go to 24 harmonics (`drawnHarm`), scaled to a fixed RMS. The
  Clean engine plays them as a `PeriodicWave` with the browser's own normalising switched
  off; the analogue engines sum the same harmonics in their oscillator cores. A wobble uses
  the browser's normalising instead, so a drawn shape swings between the same limits as a
  sine.
- **Where it lives.** `customWave` on the block, with the block's face set to one past its
  own faces (the seventh of a tone, the ninth of a wobble). The wave stays on the block
  when another face is turned up, so the face count (`nFaces`) is one more for as long as
  the block holds one. A table kept in the browser, under My tables, in an undo step or in
  a share link carries the 64 numbers; a **scene** block's picture carries them too, so
  turning to a picture brings back the wave that was up when it was taken, not whichever
  was drawn last.
- **On a printed block** there are only the printed faces. The wave is remembered with the
  face it was drawn over: the block plays it for as long as that face stays up, plays the
  other faces when it is turned to them, and has the wave again when it is turned back. A
  block lifted and put straight back comes back with it.
- **By pinch.** The hand tracker reports a hand ten to fourteen times a second, so a pinch
  drawn across in under a second is six to twelve places. That is enough: a line is judged
  by its length and height, not by how many places it has.

## What is new about this combination

These are the ideas that only exist because a **camera**, a **screen** and a
**software synth** are in one loop, none of which the original Reactable could do:

1. **The cube is the expression controller.** Lifting a cube toward the camera makes
   its marker larger; the instrument reads the growth as pressure and routes it where
   the express block says (vibrato, brightness, tremolo, bend). Tilting a cube squashes
   its disc into an ellipse; the instrument reads that as a pitch bend. No sensor in the
   object, no battery, no pairing. Aftertouch on a wooden block.
2. **Lift and replace.** Taking an object off the table and putting it straight back
   is the "again" gesture: a recorder records again, the stems block arms again, the
   scene block stores the current state. The screen remembers what the lifted object
   was doing for four seconds, so it comes back as it was.
3. **A mix by geometry.** Sends scale with distance to the send block; stereo position
   is table position. The mixer is the floor plan.
4. **Gesture loops.** The motion block makes any movement of any object a loop on the
   grid, so one hand can hold four automations.
5. **Morph by face.** Scene snapshots are faces of a cube; the morph amount is how far
   it is turned. A performance is a stack of cubes and a wrist.
6. **Tuning as an object.** Slide a block onto the table and the whole instrument is in
   just intonation; take it off and it is back in 12-TET. Comparing temperaments becomes
   a physical A/B.

## The physical kit

`hardware/print/` holds `cube-60`, `puck-70-round` and `puck-70-hex` as STL and OBJ,
each with shallow circular pockets that a printed marker disc drops into; the
generator (`hardware/make_parts.py`) is pure Python and checks each mesh is watertight.
`hardware/markers-60mm.html` and `markers-52mm.html` are the marker sheets, one body at
a time in face order; `hardware/cards.html` prints a card per object with what turning,
sliding and flipping does. See `hardware/README.md` for print settings and assembly, and
for the **bodies kit**: every function of the table on 34 bodies (30 cubes, three
truncated octahedra for the LFO, the key and the tuning, and a two-sided send puck), the
faces of each body being the modes of one thing.

Markers carry eight ID dots at 45° (256 ids). The first four faces of every type keep
their ids (type × 4 + face); the faces beyond four are numbered on from 156 in type
order, and the twelve of the two newest blocks (note wheel 209 to 214, beats 215 to 220)
after those, so no block printed earlier changes its number: 203 faces in all. The detector, the sheet and the kit
generator read the same table, and the round-trip tests render each marker and read it
back, on paper (`tests/faces.test.js`) and out of the printed meshes
(`hardware/check_kit.py`).

## Honest limits

- **Tilt has no sign.** The disc's ellipse says how far a cube is tilted, not which
  way, so tilt is a bend upward only. Resolving the direction needs the cube's side
  face in view or a second camera.
- **Lift needs a steady camera.** The resting marker size is learned per object and
  drifts slowly with focus; a phone that is knocked mid-performance will read a lift
  until the size settles again (a few seconds).
- **Marker pixels.** A 52 mm disc at 720p on a 55" screen is about 52 px with 2.5 px
  ID dots. It works, with little margin; 1080p capture or the 60 mm sheet on pucks is
  safer.
- **Morphing and hands.** A morph skips any object you are holding; when you let go it
  eases to where the morph would have put it.
- **Stems in the artifact.** WAV is outside the artifact download allowlist; the hosted
  build (GitHub Pages) saves it.

## The blocks on a microphone, live

The blocks that sit beside a **mic** block work on the live voice. Nothing has to be
recorded first. One processor (`VoiceFx`, in the same worklet as the analogue engines)
goes between the microphone and the mic block the moment one of them binds, and is unwired when
the last one leaves.

- **warp**: a real-time granular pitch shifter. Two read heads sweep a delay line behind
  the write head, each under a Hann window and half a period apart, so their sum is
  seamless; a head that runs ahead of real time raises the pitch, one that lags lowers it.
  Turn the ring for the shift (a chipmunk at +12, a monster at −12), slide for the grain
  (20–200 ms; longer is smoother, shorter is more robotic). The faces change meaning for a
  live signal, which has no time axis to stretch: **HALF** and **DOUBLE** are an octave
  down and up, **REVERSE** reads every grain backwards, which turns speech into backwards
  talking as it is spoken.
- **seq**: the sequencer gates the voice in rhythm and retunes it. A pad that is on opens
  the voice for the gate length (the seq's slide); how far the pad is pulled out sets the
  shift, from an octave down at the centre to the top of the scale two octaves up, so one
  sung note becomes a tune in the table's key. **steps**, **euclid**, **chance** and
  **chain** on the seq work as they always did.
- **envelope**: a level follower finds each word, and the block shapes it. **PLUCK** sounds
  the onset and cuts it short, **KEYS** follows the word with the block's attack and
  release, **PAD** does the same with slower minimums, **SWELL** fades each word in from
  silence over the attack time.
- **express**: the voice's own loudness drives the effect. **VIBRATO** wobbles the pitch,
  **BRIGHT** lifts the top as the voice gets louder, **TREMOLO** flutters the level,
  **BEND** scoops up into each word from below. The ring sets the depth.

The green blocks (filter, delay, drive, reverb, chorus, crush, mod) always worked on the
mic by proximity, and still do; the same applies to send, space, master, motion and the
air knob. With nothing pitch-shaped bound the shifter is bypassed; otherwise the voice
arrives about three quarters of a grain late.
`tests/micwarp-dsp.test.js` checks the processor numerically (shift, gates, envelope,
express); `tests/micwarp.test.js` plays a 220 Hz tone through a fake microphone and
measures 440 Hz out of the block, then the seq's gating and the readouts.
