# Synth: rebuilding a Reactable-style tangible modular synthesiser

This repository contains research and a build plan for recreating the software behind the
**Reactable**, the tabletop tangible modular synthesiser developed at the Music Technology
Group, Universitat Pompeu Fabra (Barcelona), and famously played on Björk's Volta tour
(2007 to 2008). The company that commercialised it, Reactable Systems SL, ceased trading and
was dissolved in 2022, but the underlying tracking technology is open source and the
instrument's behaviour is thoroughly documented in academic papers, the archived product
manuals, and hundreds of videos.

The goal here is a **clean-room reimplementation**, built virtual-first:

1. **Phase A (virtual)**: a purely software instrument. Virtual cubes are dragged, rotated and
   flipped on a circular on-screen stage using mouse or touchscreen, and a virtual analog
   synthesis engine responds exactly as the original table did.
2. **Phase B (physical, later)**: the same software driven by a real camera-tracked table.
   Physical cubes carrying printed fiducial markers sit on a back-projected multi-touch
   surface, tracked by the open-source reacTIVision framework.

The architecture is designed so Phase B needs **no changes to the instrument itself**: all
surface input (virtual or physical) flows through one abstraction modelled on the TUIO
protocol, which is exactly how the original Reactable separated its vision system from its
synthesiser.

## Documents

| Document | Contents |
|---|---|
| [docs/01-what-it-was.md](docs/01-what-it-was.md) | Identification, history, Björk's use, company timeline, where the documentation survives |
| [docs/02-how-it-worked.md](docs/02-how-it-worked.md) | The original architecture: hardware, reacTIVision, TUIO, dynamic patching, the object set and interaction model |
| [docs/03-rebuild-plan.md](docs/03-rebuild-plan.md) | Proposed architecture, technology choices, phased plan with effort estimates, hardware path, legal notes |
| [docs/04-hardware-build.md](docs/04-hardware-build.md) | Phase B: building the physical camera-tracked table |
| [docs/05-feature-parity.md](docs/05-feature-parity.md) | Parity ledger against the original Reactable |
| [docs/06-sound-engines.md](docs/06-sound-engines.md) | The analogue sound engines and the theory behind each |
| [docs/07-advanced.md](docs/07-advanced.md) | The advanced blocks: tuning, envelopes, expression, chance, scenes, motion, warp, sends, stems, and the physical kit |
| [docs/08-play.md](docs/08-play.md) | The play shelf: drums, harp, marbles, planets, waterphone, theremin, hum, conductor and air knob, by touch, hands or voice |
| [docs/09-song.md](docs/09-song.md) | The song block: a three-minute pop-song timeline around the rim, takes as draggable blobs, play/pause/stop at the centre, MP3/WAV export |
| [docs/10-blocks.md](docs/10-blocks.md) | **The manual for the blocks**: the tray's three shelves, what each block is called, and every block face by face, with one table of every face on the table |
| [hardware/README.md](hardware/README.md) | The printed kit: STL/OBJ parts, marker sheets and cards |
| [tests/README.md](tests/README.md) | Headless end-to-end tests of the instrument (Playwright) |

## Status

The virtual instrument is built and playable: [`prototype/index.html`](prototype/index.html),
a self-contained page with no dependencies or build step (open it in any browser; multi-touch
works via Pointer Events). Beyond the Phase 0 core (circular stage, tempo-pulsing centre
output, proximity-based dynamic patching with hysteresis, rotation and arc-fader control,
live waveforms drawn on connection lines, tap-to-mute), it now covers the full Phase 1 and
most of Phase 2 of the plan:

- **Objects**: oscillator, loop sampler, 16-step sequencer with radial pitch pads, filter,
  tempo-synced delay, ring modulator, and LFO.
- **Global musicality** (the Tonalizer made global): a key and scale system (pentatonic,
  major, minor, blues) quantises every pitch, and a global transport locks loops, sequencer
  and delay times to the beat, so nothing can sound wrong — playable by an eight-year-old,
  with real control (BPM, key, scale, semitone-accurate readouts) for a musician.
- **Loop material is synthesised at startup** (kick, beat, hats, bass, chord, arp — the
  tonal loops regenerate when key or scale changes), so the file stays dependency-free.
- **Scenes persist** in the browser between visits; **Start again** offers an empty table, the demo, a
  random table that always works, and six places to keep tables of your own; and any
  patch can be shared as a **jam link** (the whole scene encoded in the URL — open it on
  any device and the patch loads).
- **Swing** (off/lite/full behind the **More** door, or any amount from 0 to 35 % on the tempo
  block's swing face, baked into the generated loops and the sequencer), a
  dual-detuned oscillator voice for a warmer virtual-analog tone, and **audio import**:
  load any audio file as a bar-fitted loop on a sampler cube.
- **Full original-Reactable object set and gestures**: distortion and reverb effects,
  oscillator-to-oscillator FM by proximity, a live-input mic object, a loop recorder that
  captures the table's own output and loops it, a tempo block, a sequencer that
  also slices samplers, tempo-synced LFOs, swipe-to-cut connections, and finger-drawn
  waveforms: a line drawn beside a tone is its sound, beside a wobble its shape, read along
  the way it was drawn so that it works from any side of the table, and kept as one more
  face of the block.
- **Modern I/O**: **Record** the performance, play the take back on the table, keep the last ten on the
  device and share the file; and Web MIDI clock + note output to
  drive external gear or a DAW. See [docs/05-feature-parity.md](docs/05-feature-parity.md)
  for the full parity ledger against the original.
- **GPU renderer**: the crisp 2D scene is composited through a WebGL post pipeline (two-scale
  bloom, glass caustics, physical beat-and-touch ripples via UV displacement, a faint aurora,
  vignette and grain) with every CPU `shadowBlur` removed from the hot path. Every block and
  line is lit by its own live signal level, motes of light travel the connections in time,
  and adaptive resolution trades pixels for frames on slow devices. A Canvas-2D fallback keeps
  it running without WebGL; all motion respects `prefers-reduced-motion`.
- **Analogue sound engines**: *Sound* (behind the More door) switches between the original Web Audio engine,
  named Clean, and four analogue models named by character (Warm, Fat, Wild, Grit), built as real per-sample DSP in an AudioWorklet: Stilson–Smith/
  Huovilainen Moog ladder, Zavalishin zero-delay-feedback ladder, Simper TPT state-variable
  (Oberheim SEM) and a saturated-feedback MS-20. PolyBLEP drifting oscillators with a sub,
  RC envelopes, a valve/transformer output stage with hiss and hum, tape-style delays.
  See [docs/06-sound-engines.md](docs/06-sound-engines.md).
- **Polyphonic voice engine**: oscillators play chords and overlapping notes, driven by the
  sequencer, a MIDI keyboard, the on-screen piano, or the A-L computer keys. Eight scales,
  chorus and bitcrusher effects, a master VU ring, and undo (Ctrl/Cmd+Z).
- **Camera table (no PC)**: tap *camera* (More, Real table) and an Android phone mounted above a flat TV tracks
  printed dot-markers on cubes in-page (position, rotation and an 8-bit ID), calibrates itself
  with four dots, and turns a thumb-and-forefinger pinch into a touch via on-device hand
  tracking. *markers* prints the sheet. See [docs/04-hardware-build.md](docs/04-hardware-build.md).
- **One tray, three shelves**: a switch of three (Play, Blocks, More) that never moves, and
  a table that never moves when the shelf changes. The tray opens on Play the first time.
  Each block has a tile of its own, with a picture of 52 to 72 px and its name on one line, in
  the glass the disc cannot use. Every block has one pictogram, drawn from
  one table for the tray, the table, the real table's badges and the printed marker sheets,
  inside its family's shape (rounded square, circle, hexagon). Every block has one name from the tray to the
  table, in simple words (tone, tune, echo, wobble) or a synthesiser's (osc, seq, delay,
  lfo): *Words* behind the door chooses. See [docs/10-blocks.md](docs/10-blocks.md).
- **The More shelf**: eighteen further blocks, in two rows (Sound and Pattern), so the first
  two shelves stay a child's. Tuning systems (just, Pythagorean, meantone, Werckmeister,
  Kirnberger, 19- and 31-EDO, neutral thirds, slendro, pelog, with a fader from equal
  temperament to the system), a key block (eight scales on its faces), envelopes in six
  shapes, velocity and aftertouch (sequencer accents, MIDI, pen pressure, pinch pressure,
  and a lifted or tilted cube) routed to vibrato, brightness, tremolo, a bend, a pan wobble
  or a growl, six ways for a sequencer to walk, Euclidean rhythms, probability with
  ratchets, fills, ghosts and dropped bars, pattern chaining, six-slot scene snapshots with
  a morph, gesture loops, granular warp for loops and the live voice (pitch, half, double,
  reverse, stutter, freeze), proximity sends, the table as a stereo field, a master block,
  and a stems recorder that writes every object to one multichannel WAV. Imports persist.
  See [docs/07-advanced.md](docs/07-advanced.md).
- **Gestures recovered from the original table**: the Reactable Live! manual was read back off
  the defunct company site, and the three of its gestures that earn their place here are in.
  **Hardlinks**: bump two blocks together and their connection is secured in red, immune to
  distance, undone by bumping again, which is the answer to the flaw in patching by proximity.
  **Turning an oscillator plays it** when an envelope sits beside it, the original's built-in
  envelope with ours as a separate object. **Tonality note by note**: twelve fields around the
  key block, tapped in and out, for a scale built by ear. The original watched fingers on its
  own glass and we watch markers from above, so its object gestures cross that gap and its
  finger-on-glass ones largely do not. See [docs/02-how-it-worked.md](docs/02-how-it-worked.md)
  for what the manual says and [docs/05-feature-parity.md](docs/05-feature-parity.md) for what
  we read and chose to leave.
- **A face is a mode**: every object's discrete choices are its faces (the oscillator's six
  waves, PULSE and tuned NOISE among them; the filter's low, high, band, notch, peak and a
  vowel; six delay times; six reverbs from a room to a cathedral and a gate; drive, warm,
  fuzz, fold, crush and lo-fi; ring, tremolo, chorus, flanger, phaser, vibrato; five record
  lengths; a tempo block with a continuous swing and a click; a mic that tunes itself to
  the key), the turn is the continuous control, and the on-screen slider is the level. A tap
  flips to the next face; the record bodies arm on a double tap.
- **The play shelf**: twelve instruments for hands and voice, the first thing the tray shows. A
  theremin, air drums, a beat grid (eight rows of sounds by sixteen steps, six styles), a note wheel
  (turn it to a letter and it plays that note), a Karplus–Strong harp, marbles that play every string, rod and pad they
  roll over, a hum-to-synth voice follower, **my voice** (hold the block, make a sound for up to two
  seconds, and it is an instrument: its ring is its note in the key, a tune block and the
  little piano play it, and it has five faces: me, chipmunk, monster, backwards, robot; it is
  kept on the device with its table), a conductor that takes the tempo from your beats, an
  air knob, a **waterphone**: a modal model of the bowl, the brass rods and the sloshing
  water, bowed by holding a rod, struck by tapping one, bent by moving the block or tilting
  the cube, and **planets**: the disc becomes an orrery with real periods and real moon
  counts, every world playing its own theme from Holst's *The Planets*, with a God mode of real gravity,
  collisions that melt, break and scar worlds, rockets, starships and visitors. All work by
  touch, and nothing asks for a camera or a microphone until it is asked for: the **hands in
  the air** switch at the end of the play shelf (or the table camera) turns on MediaPipe hand
  tracking on the device and turns them into air instruments. See [docs/08-play.md](docs/08-play.md).
- **The song block**: the rim becomes a song: an 88-bar pop song (intro, verses, choruses,
  middle 8, outro), a little song, a twelve-bar blues, an AABA standard, a dance-floor build
  or free bars, one per face. A rec block's takes pop out as blobs of jelly; drag them onto
  the rim before, after or on top of each other, stretch one to loop, play, pause and stop at
  the centre, loop one part, and save the whole song as an MP3 (WAV offline). Song playback never reaches the recorder, so layers
  can be overdubbed without doubling up. See [docs/09-song.md](docs/09-song.md).
- **Widescreen layout**: on a wide window (16:10 or wider, 1000 px and up, a mouse or trackpad) the
  tray is a column on the left, the header buttons a column on the right, and the disc takes the
  whole height. On any other screen wider than it is tall (a tablet on its side) the header stays
  on top and the tray still stands at the left, which leaves the table bigger than a tray under it
  would; on an upright screen the tray lies along the bottom.
- **Printed kit**: [`hardware/print/`](hardware/print/) has a 60 mm cube and round and
  hexagonal 70 mm pucks as STL and OBJ with marker pockets, plus printable marker sheets
  (256 eight-bit ids) and a card per object. For a resin printer, [`hardware/print/kit/`](hardware/print/kit/)
  has 24 sculpted bodies, one per object, each shaped to say what it is (a wave, a coil, a
  spool, a grille, a funnel, a bell, a crown of studs…) with its marker in two levels of
  relief on top, so a wipe of paint colours the code. An experimental set puts twelve objects on
  one 100 mm dodecahedron, the object's glyph in every corner of its face, so two dice hold the
  whole kit. The **bodies kit** ([`hardware/print/bodies/`](hardware/print/bodies/)) puts every
  function on 34 bodies, the faces of each body being the modes of one thing: 30 cubes, three
  truncated octahedra (the LFO, the key, the tuning) and a two-sided send puck, 203 code faces,
  each read back out of its mesh by `check_kit.py`. The picture in the corners of a resin face
  is the block's own pictogram from the instrument: `hardware/export_glyphs.js` writes the
  page's table out for the kit, so screen, paper and resin cannot drift apart. See
  [hardware/README.md](hardware/README.md).
- **Physical-table ready** (PC route): open the page with `?tuio=ws://localhost:8765` and run
  [`prototype/tuio-bridge.js`](prototype/tuio-bridge.js) to drive it from reacTIVision's
  TUIO stream instead of the mouse (fiducial class IDs map to object types in blocks of
  eight). Untested against real hardware, by definition, but the seam is in place.

Remaining from the plan: the hardware build itself (docs/03 and 04, Phase B), which now
has its parts, markers and cards ready to print.
