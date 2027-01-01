# 5. Feature parity with the original Reactable

This tracks Lumatable against the original Reactable (research instrument plus the commercial
Reactable Live!), and against what a team would add if they built it new in 2026. It is the
answer to "what's still missing", kept honest.

Legend: **done** = built and tested · **partial** = present but not to the original's full
depth · **hardware** = needs the physical table (Phase B) · **out of scope** = deliberately
excluded, with reason.

## Original Reactable objects

| Object | Status | Notes |
|---|---|---|
| Oscillator | **done** | Dual detuned voices, 6 waveforms (sine, saw, square, triangle, a 12.5 % pulse, tuned noise) + a finger-drawn wave, scale-quantised, little piano, proximity FM, **polyphonic** (chords from sequencer / MIDI / keys) |
| Sampler / loop player | **done** | Six synthesised loops on six faces + your own imports; bar-synced; the ring is the loop's pitch (in key for the tonal loops, a tuning for the drums), and a steps block beside it shifts where the bar starts |
| Sequencer | **done** | 16 radial pitch pads, six patterns (A-F) on six faces; drives oscillators, slices samplers/recorders, and gates a live voice |
| Filter | **done** | Low, high, band, notch, peak and a three-formant vowel filter the ring sings a-e-i-o-u through; cutoff by rotation, resonance by arc |
| Delay | **done** | Six tempo-synced divisions on six faces (1/16 to a bar), feedback by rotation, mix by arc |
| Modulator | **done** | Ring and tremolo, with chorus, flanger, phaser and vibrato on the companion block; plus oscillator-to-oscillator FM by proximity |
| LFO | **done** | Eight faces: four shapes free-running (0.05-16 Hz) and the same four tempo-synced (4 bars to 1/16); modulates osc/filter/delay |
| Distortion / waveshaper | **done** | The *drive* block (*growl* in simple words): drive, warm (asymmetric, even harmonics), fuzz (hard clip) and fold (a wavefolder) |
| Reverb | **done** | Convolution, six generated rooms (room with early reflections, hall, plate, spring, cathedral, gated), size by rotation |
| Chorus | **done** | LFO-modulated delay, with flanger (feedback), phaser (four swept all-passes) and vibrato (all wet) faces (a modern addition beyond the original set) |
| Bitcrusher | **done** | The *crush* block (*robot* in simple words), 2-12 bit, plus a lo-fi face that adds the 2.6 kHz roll-off of an early sampler (a modern addition) |
| Input (live audio) | **done** | The *mic* block (*voice* in simple words) via getUserMedia, with a tuned face that pulls the voice to the nearest note of the key |
| Loop recorder | **done** | Captures the table's own output for 1/2/4/8/16 bars (the face is the length), loops it; the ring is the pitch of the take, an octave down to an octave up, and a *steps* block beside it sets where its bar starts |
| Tempo (global) | **done** | A tempo block: tempo by rotation, a continuous swing baked into the loops, and a metronome click; plus a header chip |
| Tonalizer (scale) | **done** | Global key + scale chips, and a tangible *key* block (turn = key, faces = the eight scales, slide = octave); a *tuning* block has eleven tuning systems (eight on its printed faces), with a fader from equal temperament to the system |
| Volume / accents | **done** | Per-object arc as level, a *master* block (volume + glue), and sequencer accents (three-state pads with an *express* block) |
| Containers / groups | **out of scope** | A power-user grouping feature; low value for the target audience |

## Original interactions

| Interaction | Status | Notes |
|---|---|---|
| Dynamic proximity patching | **done** | With hysteresis so links don't flicker |
| Rotate for primary parameter | **done** | Every object |
| Arc fader for secondary | **done** | Every object that has a second thing to set: the tempo block has one on its click face, stems has none |
| Live waveform on connections | **done** | Real per-connection AnalyserNode |
| Cut a connection | **done** | Swipe across the line (robust crossing test) |
| Finger-drawn waveform absorbed by oscillator | **done** | Draw a line beside a tone block and it becomes its wave, read along the way it was drawn and kept as one more face; a wobble block takes a drawn shape the same way ([10-blocks.md](10-blocks.md)) |
| Cube-face flipping for presets/sounds | **done** | A single tap flips to the next face on screen; every object's modes are faces; sequencers keep a six-pattern bank, scenes six snapshots; the printed bodies carry six faces (a cube), eight (a truncated octahedron) or two (a block) |
| Multi-touch, many hands | **partial** | Multi-touch works on one screen; several people around one table is the physical build (**hardware**), which is how the original did it too |
| **Hardlinks** | **done** | Bump two blocks together to secure their connection: drawn red, immune to distance, undone by bumping again, gone when either leaves the table. Purely about objects, so it works the same on the screen and under the camera |
| **Objects larger than their controls** | **done** | The original's objects sat on a projected surface sized for them. Ours stand on a TV of any size, so the table measures the printed markers and draws each ring, arc and pad at real size outside the body, corrected for the body's height. |
| **A hand over an object** | **done** | The original saw its markers from below, so a hand never hid one. Ours sees them from above: a covered block is held, and a blinking green disc under it tells a covered block from one taken away. |
| **Relative rotation** | **done** | As on the original, turning moves a value from where it is and stops at the ends; an object keeps its value however it is put down. Circular parameters go round. |
| **Rotation triggers the envelope** | **done** | An oscillator with an *envelope* block beside it sounds when it arrives and re-articulates on every new note you turn to, which is the original's built-in envelope with ours as a separate object. Turning a cube is the one thing a camera reads perfectly |
| **Tonality edited note by note** | **done** | Twelve fields around the *key* block, tapped in and out, override the scale presets for the whole table. The same rim-tap pattern the sequencer's sixteen pads already use |
| **Turning a block to play a tune** | **done** | The *note wheel*. On the original this was the Sampler: putting it down or turning it played a note, over twelve note slots and eight octave slots with no letters on them. Ours has the letters round it, follows the *key* block when there is one, and holds or rings according to its instrument |
| **A grid of steps beside a block** | **done** | The *beats* block: eight named sounds by sixteen steps, six styles. The original's Sequencer opened a two-dimensional grid beside itself on its many-notes face; the named rows, the styles and the density control are from the company's later drum machine, SNAP (2017) |
| **A tune drawn in one sweep** | **done** | A finger going round the *seq* block's pads sets every step it crosses |
| Locking a finger parameter | **out of scope** | The original locked the touch parameter because a hand sweeping a multi-touch table knocks the value it just set. We have a camera over a screen, not a surface hands rest on, so we do not have that problem, and a slider that silently ignores you is a hidden mode not worth its cost |
| Hold a finger on a connection to mute it | **out of scope** | We already swipe to cut and tap to mend, which is visible, deliberate and reliable through hand tracking. A third gesture on the same target would add an accidental-mute failure mode to buy a momentary variant |
| Object subtype menu (drag the icon left) | **out of scope** | Ours is a tap on the block, which flips to the next face; the same job with one fewer step |
| Control panels (drag the icon right) | **out of scope** | The original opened 2D-control, envelope, browser and step-duration panels beside each object. We make those objects instead (*envelope*, *express*, *steps*), which keeps one interaction model instead of two |
| Suboscillators panel | **out of scope** | Four extra detunable oscillators per object. Ours has a fixed pair plus proximity FM; a panel of sliders is the thing this instrument is trying not to be |
| Per-step duration and per-step velocity | **partial** | The *steps* block sets one rate for the pattern and accents give two velocities; the original had a row per step for each |
| Sequencer driving an effect's parameter | **not done** | On the original a sequencer wired to a wave shaper stepped its main parameter, not just its envelope. Ours plays generators only |
| One-shot and pitch-locked loop modes | **partial** | *warp* covers time-stretching; a true one-shot mode with rotation as playback speed is not there |
| Global objects with a field of influence | **out of scope** | The research papers give globals a circular field, so a tonalizer affects only what is inside it. The shipped Live! dropped this and made globals table-wide, which is what we do |

## Modern additions (what they'd build today)

| Feature | Status | Notes |
|---|---|---|
| Shareable patch links | **done** | Whole scene encoded in the URL |
| Scene persistence | **done** | localStorage between visits |
| Audio file import | **done** | Any file becomes a bar-fitted loop |
| Record performance to a file | **done** | MediaRecorder → downloads capability (WebM/Opus) |
| Web MIDI clock + note out | **done** | Drives external gear/DAW when a MIDI output exists |
| Web MIDI note in | **done** | A MIDI keyboard plays the oscillators polyphonically (voices), ducking the drone while held |
| Computer-keyboard playing | **done** | The A-L home row plays the current scale into every free oscillator |
| Polyphony | **done** | Per-oscillator voice engine: sequencer, MIDI and keys all play chords / overlapping notes |
| Scales | **done** | Pentatonic, major, minor, dorian, mixolydian, harmonic minor, blues, chromatic |
| Master output level (VU) | **done** | A level-driven ring around the centre output |
| Undo | **done** | 40-deep snapshot stack; chip + Ctrl/Cmd+Z |
| Tempo-synced everything | **done** | Loops, delay, LFO, sequencer share one clock |
| Swing / groove | **done** | Off/lite/full, baked into loops and sequencer |
| Analogue sound engines | **done** | Four selectable per-sample models (Moog ladder, ZDF ladder, SEM SVF, MS-20) with PolyBLEP drifting oscillators and a valve output stage; see docs/06 |
| GPU-lit rendering | **done** | WebGL bloom, glass caustics, beat/touch ripples, aurora, vignette, grain; per-object audio-reactive light and signal motes; adaptive resolution; CPU glows gone from the hot path |
| Microtonal tuning | **done** | *Tuning* block: 12-TET, just, Pythagorean, meantone, Werckmeister III, Kirnberger III, 19/31-EDO, neutral, slendro, pelog; the ring is the reference A, the slider how far from equal temperament; the loops with notes in them retune on every face |
| Envelopes | **done** | *Envelope* block: ADSR per oscillator in both engines, or a velocity-driven filter envelope |
| Velocity / pressure / aftertouch | **done** | *Express* block: accents, MIDI velocity and aftertouch, pitch wheel, pen pressure, pinch pressure, cube lift and tilt; destinations vibrato/bright/tremolo/bend |
| Sequencer depth | **done** | *Steps* (length, rate, six directions including a drunken walk), *euclid* (Bjorklund, six pitch shapes), *chance* (probability, ratchets, fills, skips, ghosts, dropped bars, humanise), *chain* (six ways to arrange the patterns) |
| Scenes and morphing | **done** | *Scene* block: six snapshots as faces, morph by turning, crossfade by the slider, lift-and-replace to store |
| Gesture recording | **done** | *Motion* block loops any movement of any object on the grid |
| Time-stretch / pitch-shift | **done** | *Warp* block: granular pitch without tempo change, half/double speed, reverse |
| Effect sends | **done** | *Send* block: proximity-scaled sends into any effect, pre or post |
| Stereo | **done** | *Space* block: position, orbit or radial width |
| Stems export | **done** | *Stems* block: a multichannel WAV, a channel per object plus master (hosted build) |
| Persistent imports | **done** | Imports live in IndexedDB and return after a reload, up to six, all warpable |
| Waterphone | **done** | Modal model in the worklet: ten cantilever rods, fourteen bowl modes, a sloshing-water oscillator that bends every partial; bowed, struck, tilted |
| The music of the spheres | **done** | An orrery with Kepler's periods and real moon counts, each world's own theme from Holst's *The Planets*, God-mode gravity in which worlds draw one another, merge, break, graze, crater and swallow one another, moons and asteroids that can be picked up and thrown, rockets, starships and visitors |
| Printed kit | **done** | STL/OBJ cube and pucks with marker pockets, 8-bit marker sheets, printable cards |
| Hand instruments | **done** | Theremin, air drums, harp, marbles, conductor, air knob: touch everywhere, hands via the device camera or the table camera (docs/08) |
| Voice as an instrument | **done** | *Hum* block: autocorrelation pitch tracking drives an in-key synth, with harmony and octave faces |
| Physical-model strings | **done** | Karplus–Strong plucks for the harp, and for the note a marble knocks out of a block with no sound of its own (the rim's tone circle is a struck-glass tick) |

## Still open (genuine diminishing returns, not blockers)

- **WAV export** instead of WebM: `wav` is not in the artifact download allowlist, and
  WebM/Opus is what MediaRecorder gives for free and every DAW imports; a native/repo build
  could add a WAV encoder. Low value.
- **MIDI clock in** (slaving the table's transport to external clock) and **MIDI CC out**
  for parameters: useful in a studio rig, fiddly to get glitch-free, niche for this audience.
- **Polyphonic chord *steps* in the sequencer**: the sequencer is polyphonic-capable
  (voices overlap and stack), but each step still holds one note; stacking two sequencers
  on one oscillator gives chords today.
- **Tilt direction**: a tilted cube's disc says how far, not which way, so tilt bends up
  only (docs/07).

## Genuinely impossible here (environment limits, not design)

- **Real fiducial tracking in the published artifact.** The reacTIVision path (docs/02, 04)
  needs a camera, a local process and UDP, none of which a sandboxed web page can reach. The
  code path exists (`?tuio=`) and runs against the repo copy with the bridge; it cannot run
  inside claude.ai. This is Phase B by design.
- **Sub-5 ms audio latency.** Web Audio adds output latency a native (JUCE/libpd) build would
  not. Fine for this instrument; a hardware installation would use the native path.
- **Guaranteed microphone / MIDI in the artifact sandbox.** Both depend on the viewer's
  browser granting permission to the framed page; they work in the standalone repo build and
  in permissive browsers, and degrade gracefully (the chip simply doesn't appear) elsewhere.
- **Networked multiplayer without losing public sharing.** Real-time collaboration (two people
  on two devices playing one table) is buildable with the artifact `room` capability, but a
  page that declares `room` (or `db`) becomes organisation-internal and can no longer be
  shared by public link. That trade breaks the core use case here (hand the link to a child on
  any device), so it is deliberately not taken. The original Reactable's multiplayer was
  physical, many hands on one surface, which the Phase B table delivers; a networked variant
  is a one-flag change for anyone who wants org-internal collaboration instead of open sharing.

The short version: every sound object of the original Reactable now exists here, and the
interactions that suit a table watched by a camera, plus the recorder, mic, and tangible tempo it had that we previously lacked, plus modern
sharing, import, recording and MIDI, plus fifteen advanced blocks on the More shelf for the serious
player. What remains is either polish, or belongs to the physical table, whose parts are now in
`hardware/`.
