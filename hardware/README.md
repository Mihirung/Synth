# Lumatable printed kit

Everything in this folder is generated: run `python3 make_parts.py` to rebuild the
meshes (and `render_preview.py` for the picture), and the two marker sheets and the cards come straight out of the instrument
(**More**, **Real table**, then **Get the sheet** beside Markers and **Get the cards** beside Cards, or the `markerSheetHTML()` / `cardsHTML()` functions in
`prototype/index.html`).

**The marker sheets.** Each face is printed as a dark square tile 8 mm wider than its marker
(60 mm for the 52 mm sheet, a cube's face): the white disc in the middle, the block's
pictogram in the four corners, its name along the bottom edge and the face number along the
top, with a border in the family's colour. Cut along the square for a cube, or round the
white disc for a pocket. Two side strips per body carry the same picture and name for the
sides. The pictograms are the instrument's own (`PICTO` in `prototype/index.html`), the ones
in the tray and on the glass. The cards carry the same pictures, and so do the resin faces
(*Where the pictures come from*, below).

![the three parts](preview.png)

## Parts (`print/`)

| File | What it is | Marker |
|---|---|---|
| `cube-60.stl` / `.obj` | 60 mm cube, a 53 mm × 0.8 mm circular pocket on all six faces | 52 mm discs from `markers-52mm.html` |
| `puck-70-round.stl` / `.obj` | 70 mm round puck, 18 mm tall, marker pocket on top, 60 mm felt pocket underneath | 60 mm discs from `markers-60mm.html` (trim to 52 mm for the pocket, or print the 52 mm sheet) |
| `puck-70-hex.stl` / `.obj` | 70 mm across-flats hexagonal puck, same pockets: the advanced set | as above |

All meshes are closed and watertight (the generator checks every edge is shared by
exactly two triangles) and are in millimetres with Z up, so they drop straight into
Cura, PrusaSlicer or Bambu Studio.

**Which shape for which object.** The table does not care: the marker disc decides
what an object is. The shapes are for hands and eyes:

- **Cubes** for anything with faces worth flipping: oscillators (six waveforms),
  sequencers (patterns A–F), filters, loops, and the scene block (snapshots A–F). Stick the
  six faces of one object on its six sides; with fewer faces than sides, leave the rest
  blank (a blank face up means "off the table").
- **Round pucks** for the things you only turn: tempo, key, tuning, space, master,
  stems, rec, mic, the effects.
- **Hex pucks** for the advanced modifiers, so they read as a different family on the
  table, matching their hexagonal outline on screen: envelope, express, steps, euclid,
  chance, chain, motion, warp, send.
- **The play tray** (theremin, air drums, harp, marbles, hum, conductor, air knob) is laid
  out on the marker sheets as everything else is, a body at a time. Cubes suit the ones with four to six faces (drums, harp,
  marbles, hum); round pucks suit the theremin and the conductor. Their pads, strings and
  fields are drawn on the screen around the object, so leave space around them.

## The resin kit: sculpted bodies, markers in relief (`print/kit/`)

![the kit](kit.png)

`make_kit.py` makes a second kit for a resin printer. Nothing is stuck on: the marker is
**two levels of relief, 0.6 mm apart**, on the flat top of every body, so one wipe of paint
colours the code. The rest of the body is sculpted so that a hand or an eye can tell what
it is without reading anything.

**Two relief schemes**, pick the one that suits how you paint:

- **deboss** (default, `print/kit/*.stl`): the disc field stands proud; the id dots and the
  ring around the disc are sunk. Print in a light resin. Flood the top with dark acrylic
  (or a wash), let it settle, wipe the top flat with a cloth: paint stays in the pits, the
  field wipes clean. Crisp, and forgiving of a shaky hand.
- **emboss** (`python3 make_kit.py --relief emboss`, one example in `print/kit-emboss/`):
  the dots and the outer ring stand proud, the field is sunk. Roll or dab dark paint over
  the top with a foam pad: it touches only the raised parts. Or print in a dark resin and
  roll the field white? No: the field is the sunk part, so with emboss the raised code is
  what takes the paint. Use deboss if you print dark and want to fill the code light.

Either way the camera sees what the sticker gave it: a light disc, dark dots, a dark ring
around. The ring is what the detector measures the disc against, so do not leave the area
outside the disc the same colour as the field.

**The bodies.** 70 mm across the top (64 mm for the square family), 22 to 30 mm tall, a
flat top for the marker, a flat bottom with a 60 mm felt pocket, and sculpted sides:

| family (on screen) | plan | bodies |
|---|---|---|
| yellow, makes sound | rounded square | **osc** a wave runs round it · **sampler** a coil · **rec** a spool · **mic** a barrel with a grille of dimples · **hum** ripples spreading from one point · **theremin** two antennae and a loop · **harp** a triangle strung with ribs · **drums** a drum with its rim and rods · **marbles** a sphere with sockets · **water** a bowl with ten rods · **spheres** Saturn |
| green, changes sound | round | **filter** a funnel · **delay** three steps · **dist** a jagged star · **reverb** a bell · **chorus** a twisted twin · **crush** blocks · **mod** a ring |
| purple, bosses | hexagon | **seq** a crown of sixteen studs · **lfo** one slow wave · **tempo** a tapered metronome with its pendulum · **conduct** a baton · **air** a knurled knob · **song** a thin record with a milled edge (round, the one that is not a hexagon) |

So the three colours of the screen become three plan shapes under the hand, and each
object has its own silhouette on top of that. The advanced set stays hexagonal and plain
(`--hex key`, `--hex tune`, …): it is the grown-ups' set and lives on its cards.

**Faces.** A sculpted body carries one marker (face 1 of its object). Faces are flipped
on screen with a tap, as always. If you want physical faces, the cube is still here with
the code in relief: `python3 make_kit.py --cube osc` makes a 60 mm cube with faces 1 to 4
of the oscillator on four sides and two blank sides (`print/kit/cube-60-osc.stl` is the
example). `--round rec` makes a plain round puck for any object.

**Resin notes.**

- Hollow the bodies in the slicer (2.5 mm walls, two 3 mm drain holes in the bottom
  pocket) or they cost 90 to 125 cm³ of resin each. The cube is 220 cm³ solid: hollow it.
- Print the bodies top-down on the plate, or tilted 20° with supports on the bottom
  only: the marker top must come out clean, with no support marks. Nothing overhangs
  except the bell, the ring, Saturn and the spool waist, which self-support at these
  angles.
- 0.05 mm layers show the wave and the coil best; 0.1 mm is fine for the rest.
- Wash, cure, then paint the code. Matte varnish over the top kills reflections, which
  the camera likes.

**Regenerate.** `python3 make_kit.py` writes the 24 bodies; `--only osc,mic` a few;
`--obj` for OBJ files as well; `--out` elsewhere. `python3 render_kit.py` draws the
picture above (an SVG; a browser turns it into `kit.png`). Every mesh is checked closed and
watertight before it is written, and the ids are read out of the instrument so they stay in
step with the marker sheets.

## The experimental set: twelve objects on one die (`print/kit-faces/`)

![the experimental set](kit-faces.png)

One sculpted body per object is the clearest kit, and the largest: twenty-four bodies. The
experimental set puts **twelve objects on one body**: a regular dodecahedron, 100 mm between
opposite faces, with a 54 mm marker in relief on every face. Opposite faces are parallel, so
whichever face is down, the face on top is flat to the camera. Because the sides are other
faces, the object's identity moves into the corners: **the object's glyph, in relief, in all
five corners** of its face (a wave, an arrow going round, the record light, a microphone, the
filter's curve, three echoes, a ring of pads…), so a face reads from any side and needs no
words. It is the block's picture from the instrument, 5.5 to 8.5 mm across on a die: as big
as stays on the pentagon. The glyphs rise to the field level, so the same wipe that colours the
code leaves them light on the dark ring. `tests/faces.test.js` checks that the detector still
reads every id with a glyph there, down to 0.8 pixels per millimetre, and `tests/kit.test.js`
reads both dice back out of their files.

- `d12-set-1.stl`: osc, sampler, rec, mic, song, water, theremin, drums, harp, marbles, hum, spheres
- `d12-set-4.stl`: filter, delay, dist, reverb, chorus, crush, mod, seq, lfo, tempo, conduct, air

Those two dice hold the whole kit once. `python3 make_kit.py --d12-set` makes all six: die k
carries twelve consecutive objects starting four along from the die before, so every object
sits on three dice and a table of six dice can show most combinations you would want at
once. `--d12 osc,filter,seq,…` makes a die with your own twelve. Faces left unnamed are blank.

How many bodies you need is set by how many objects sit on the table at once (six to eight),
not by how many objects exist; the dice decide how often the one you want is already in your
hand. The naive version, the Reactable's cube, is here too, now with the glyphs in its four
corners: `--cube osc` gives faces 1 to 4 of one object and two blanks (`print/kit/cube-60-osc.stl`).

Trade-offs, honestly: a 100 mm die is a handful for a child, and twelve flat faces roll more
readily than a puck when nudged. Hollow it to 3 mm walls (about 125 cm³ of resin) and it is
light enough; a felt dot in the middle of each face stops the sliding. The 60 mm cube is
steadier and cheaper (65 cm³ hollowed) but holds six faces, not twelve.

## The bodies kit: every function on 34 bodies (`print/bodies/`)

![the bodies kit](bodies.png)

The third set answers a different question: not "one body per object" (24 bodies, one face
each) or "as many objects as fit on a die" (the experimental set), but **what is the smallest
set of bodies that carries every function of the table, with the faces of each body being
modes of one thing?** The rule that decides it:

- **A face is a mode.** Anything discrete that an object chooses (which wave, which loop,
  which room, which scale) is a face. Faces of one body are mutually exclusive on purpose:
  a filter is a low-pass or a notch, a song is a pop song or a blues, never both.
- **The turn is the continuous control.** Pitch, cutoff, feedback, size, the key, the
  reference A, probability, the swing amount.
- **The on-screen slider is the level or intensity.** Level, mix, resonance, depth, volume.
  Where an object had its level on the ring (send, master) the two swapped.
- **Duplicates only where two are wanted at once**: the oscillator and the sequencer are
  marked *print two*.

Three shapes, chosen by how many modes the thing has: a **cube** for six, a **truncated
octahedron** (eight hexagonal faces, opposite faces parallel, the six squares free for the
body's picture) for eight, a **two-sided puck** for two. Every code face carries **its own block's
picture** in its corners, the one that block wears in the tray, on the glass and on a printed
tile. So a cube that holds two blocks says which face is which: the marbles and planets cube
has marbles on four faces and the ringed planet on two, the mic and hum cube a microphone on
two and a singer on four. A face without a code (the squares of a truncated octahedron, the two spare faces of
the motion cube, the one on the tempo and conductor cube) carries the body's picture large, so the body reads from
any side without a word on it.

**Where the pictures come from.** Nothing is drawn in this folder. `node export_glyphs.js`
reads the instrument's one table of pictograms out of `prototype/index.html` and writes
`glyphs.json`; `make_kit.py` cuts that file and refuses to run while it is behind the page.
(The kit used to carry its own lines, and twelve of its pictures had drifted from the
screen; they were also cut mirrored, which a wave hid and an arrow does not.) Each picture
is written twice. *Whole* is the page's picture as drawn, stroke a twelfth of its box, for a
face that carries it large. *Corner* is for the corner of a code face: a stroke a ninth of
the box (1 mm in 9 mm), in the largest box up to 9 mm that keeps the picture 3.5 mm clear
of the disc and 0.4 mm inside the edges of its face. That is 8.4 to 9 mm on a cube, 5.4 to
8.9 mm on a truncated octahedron and 5.5 to 8.5 mm on a die; the send puck has no corners
and wears none. A relief is not a screen: two ridges nearer than 0.4 mm print as one, so the
exporter measures what would close up and eight pictures are changed by a rule, each from
the page's own geometry rather than redrawn. The conductor loses its smaller beat mark and
the harp its shortest string; the planet's ring is cut short where it goes behind; the hum's
head, the crown's band, the two links of the chain and the ripple under the pressed
fingertip are moved apart; the metronome's case is a quarter wider. Change a picture on the
page, then run `node export_glyphs.js`, `python3 make_kit.py --bodies` and
`python3 check_kit.py`.

| Body | Shape | Faces (modes) | Turn | Slider |
|---|---|---|---|---|
| **osc** ×2 | cube | SINE · SAW · SQUARE · TRIANGLE · PULSE · NOISE | pitch | level |
| **loops** | cube | KICK · BEAT · HATS · BASS · CHORD · ARP | pitch: up and down the scale, or the drums' tuning | level |
| **drum grid** | cube | HOUSE · HIP HOP · ROCK · LATIN · BREAKS · ELECTRO | how busy the beat is | level |
| **note wheel** | cube | PIANO · MUSIC BOX · ORGAN · STRINGS · FLUTE · BASS | its note | level |
| **rec and stems** | cube | 1 · 2 · 4 · 8 · 16 bars · STEMS | the take's pitch | level |
| **mic and hum** | cube | LIVE · TUNED · FOLLOW · NOTES · HARMONY · OCTAVES | octave (hum) | level |
| **air drums** | cube | FREE · ON THE GRID · BIG KIT · TOMS · ELECTRO · WOOD | kit pitch | level |
| **harp** | cube | HARP · NYLON · STEEL · BELL · GLASS · KOTO | root note | level |
| **waterphone** | cube | WHALE · STORM · GONG · GHOST · RAIN · DEEP | how much water | level |
| **marbles and planets** | cube | marbles: FLICK · ONE A BAR · TWO A BAR · EVERY BEAT · planets: ORRERY · GOD MODE | energy / year length | level |
| **theremin and air knob** | cube | theremin: FREE · IN KEY · GLIDE · air knob: TURN · SLIDE · BOTH | range | level |
| **filter** | cube | LOW · HIGH · BAND · NOTCH · PEAK · VOWEL | cutoff (a e i o u) | resonance |
| **delay** | cube | 1/16 · 1/8 · 1/8· · 1/4 · 1/2 · 1 BAR | feedback | mix |
| **reverb** | cube | ROOM · HALL · PLATE · SPRING · CATHEDRAL · GATED | size | mix |
| **drive and crush** | cube | DRIVE · WARM · FUZZ · FOLD · CRUSH · LO-FI | drive / bits | mix |
| **mod and chorus** | cube | RING · TREMOLO · CHORUS · FLANGER · PHASER · VIBRATO | frequency / rate | mix |
| **LFO** | truncated octahedron | SINE · SAW · SQUARE · TRIANGLE, free and beat-locked | rate | depth |
| **seq** ×2 | cube | patterns A · B · C · D · E · F | shift | gate |
| **steps** | cube | FORWARD · REVERSE · PING-PONG · RANDOM · DRUNK · SKIP | length 1–16 (beside a loop: where its bar starts) | rate |
| **euclid** | cube | ROOT · ALTERNATE · RISING · RANDOM · FALLING · UP AND DOWN | hits | rotation |
| **chance** | cube | DICE · RATCHET · FILL · SKIP · GHOST · DROP | probability | humanise |
| **chain** | cube | LOOP · PING-PONG · RANDOM · SONG · ONCE · SHUFFLE | every 1 · 2 · 4 · 8 bars | 2–6 patterns |
| **key** | truncated octahedron | PENTA · MAJOR · MINOR · DORIAN · MIXO · HARMONIC · BLUES · CHROMATIC | key C…B | octave −1 … +2 |
| **tuning** | truncated octahedron | 12-TET · JUST · PYTHAGOREAN · MEANTONE · WERCKMEISTER · 31-EDO · SLENDRO · PELOG | reference A | how far from equal |
| **envelope** | cube | PLUCK · KEYS · PAD · SWELL · PERC · GATE | attack | release |
| **express** | cube | VIBRATO · BRIGHT · TREMOLO · BEND · PAN · GROWL | depth | curve |
| **scene** | cube | A · B · C · D · E · F | morph | crossfade |
| **motion** | cube | TURN · SLIDE · MOVE · ALL (two faces blank) | loop 1 · 2 · 4 · 8 bars | smoothing |
| **warp** | cube | PITCH · HALF · DOUBLE · REVERSE · STUTTER · FREEZE | pitch, or where | grain |
| **send** | two-sided puck | POST · PRE | reach | level |
| **space** | cube | POSITION · ORBIT · RADIAL · MIRROR · SWEEP · MONO | width | speed |
| **master** | cube | CLEAN · GLUE · PUMP · LIMIT · WARM · LOUD | glue | volume |
| **tempo and conductor** | cube | TEMPO · SWING · CLICK · conductor: TEMPO · DYNAMICS (one face blank) | BPM / swing / click pitch | click level |
| **song** | cube | POP SONG · LITTLE SONG · BLUES · AABA · BUILD · FREE | which part to loop | song level |

Thirty-four bodies, thirty-six with the two duplicates: 30 cubes, three truncated octahedra
and one puck, for 203 code faces. Ids stay within the eight dots: the first four faces of
every type keep their old ids (type × 4 + face), and the faces beyond four are numbered on
from 156 in type order, up to 208. The note wheel (209 to 214) and the drum grid (215 to 220)
came after the first kit was printed, so all their faces are numbered after those and no older
block changes its number (`markerType()` / `markerId()` in the instrument, and the
same `marker_id()` here, both read from the `KIT` table).

**What was added to make the faces whole.** Grouping by modes showed the gaps, so these
are new: PULSE and tuned NOISE waves; NOTCH, PEAK and a VOWEL filter (three formants, the
ring sings a-e-i-o-u); six delay times on faces with feedback on the ring; six reverbs (a
room with early reflections, a hall, a plate, a spring, a cathedral, a gate); WARM, FUZZ
and FOLD curves and a LO-FI crush; TREMOLO, FLANGER, PHASER and VIBRATO; a CLICK metronome
and a continuous SWING on the tempo block; a TUNED voice (the mic pulls itself to the nearest
note of the key); patterns E and F; DRUNK and SKIP walks; FALLING and UP-AND-DOWN Euclid
pitches; GHOST notes and DROP bars; ONCE and SHUFFLE chains; PERC and GATE envelopes; PAN
and GROWL expression; scenes E and F; STUTTER and FREEZE (on loops and on the live voice);
MIRROR, SWEEP and MONO stereo; WARM and LOUD masters; an ELECTRO and a WOOD kit; GLASS and
KOTO strings; RAIN and a DEEP bowl; a BLUES, an AABA and a BUILD song shape. The tuning
system moved from the ring to the faces (eight on the body, Kirnberger, 19-EDO and neutral
thirds on screen) and its slider became *how far from equal temperament*, which makes the
temperament a fader. The key's scale moved from the slider to the faces and the octave
took the slider.

**Grouping decisions worth knowing.** A body is called by the blocks it carries, in the
words the cards use: a body with one block has that block's name, a body with two has
both. (The file names in `print/bodies/` are older and shorter: `cube-balls`, `cube-dirt`,
`cube-clock`, `cube-walk`, `cube-water`, `cube-voice`, `cube-air`, `cube-record`. They are
file names and nothing else.) *Marbles and planets* are both spheres in motion on the
disc; the *theremin and air knob* are both a hand in the air; *mic and hum* are both your
voice; *tempo and conductor* is everything that sets the time; *drive and crush* are "six
ways to break a sound" and *mod and chorus* "six ways to move one", which is why each
pair shares a cube.
Everything else is one type with more faces. The stems recorder is the sixth face of the
record cube: the same body records the table for so many bars, or records everything as
stems.

**On the table.** Turning a body over is a real gesture, so the instrument treats the new
face as the same thing: a scene cube turned from B to E keeps its snapshots, a sequencer
cube keeps its bank, a record cube keeps its loop. Placing a record body arms it, so turn
the cube to the length you want and put it down. On screen a tap is a flip and the record
bodies arm on a double tap.

**Sizes and honest trade-offs.** Cubes are 60 mm with 52 mm codes; the truncated octahedra
are 88 mm across their hexagons (102 mm across the squares) with 52 mm codes, big for a
small hand but stable, and there are only three; the puck is 70 mm. The truncated
octahedron's hexagons lean 70° from the table, so the camera-geometry section below (the
plane check, the mirror band) applies to it as it does to the dice. A cube whose face
turns over changes marker id, and the old face is still in view for a moment while the new
one appears, so the hand-over of state waits for the old face to be unseen for 120 ms.

`python3 make_kit.py --bodies` writes all of them to `print/bodies/` (`--body lfo,send` for
a few); `python3 check_kit.py` reads every code back out of every mesh in its own face
frame (the dots that stand at the painted level, decoded like the camera does) and fails on
a mirrored, rotated or mislabelled face, and reads the picture in every corner the same way:
the right block's, upright, not mirrored, on the face and clear of the disc. `python3
render_bodies.py` draws the picture. `tests/kit.test.js` and `tests/kit-dsp.test.js` cover
the faces in the instrument, and `tests/kit.test.js` also reads the printed files: every
face of every STL through the instrument's own detector, and every corner picture laid over
the page's.

## Camera geometry: leaning faces, and why the camera need not be overhead

A many-faced body shows the camera more than its top face. The neighbours of the top face
lean by the body's dihedral angle: **63°** from the table for a dodecahedron, **70°** for an
octahedron or the hexagonal faces of a truncated octahedron, **90°** for a cube. A camera
sees a leaning face foreshortened by the cosine of the angle between its normal and the
line of sight, so a face that leans *toward* the camera looks rounder than it is. Even a
camera dead overhead sees the rim of a 900 mm table at about 24° off its axis, so a die's
neighbour there is seen at 63 − 24 = 39° (cos 0.78: round enough to pass a plain outline
test), and a cube's side at 66° (cos 0.41: rejected). A camera off to one side, looking
down at 45°, would see a cube's side at 45° too. So yes: without a guard there is a real
risk of a phantom object from a leaning face, worst for the die, and no eight-sided shape
removes it (70° instead of 63° only moves the line a little).

The guard is in the detector, not the geometry. The four-dot calibration already tells
the instrument how the table plane maps into the camera picture, so it also knows what a
round marker lying on that plane must look like at every spot: through the calibration it
is round wherever the camera is. Each detected disc's ellipse is measured (second moments
of the blob) and mapped through the calibration; a marker on the table comes out round, a
face leaning more than about 25° does not and is dropped. The same measurement gives the
tilt of a cube you tip by hand, now relative to the table rather than to the picture, so a
marker at the rim no longer reads as tilted just because the camera is not above it.

**Why a side face does not fool it, and when it can.** Picture the die's neighbour that
leans 63° toward the camera. From overhead it is a thin ellipse while the top face is
round: dropped. From a steep camera (the line of sight 45° or more off the vertical at the
die) it is the *top* face that is squashed, and the neighbour looks rounder than a flat
marker there should: also dropped, because the check compares with what a flat marker
would look like from *that* camera, not with a circle. In between there is one line of
sight, about 32° off the vertical at the die, where the neighbour and a flat marker make
the same ellipse: a circle seen at 32° and a circle tilted 63° seen at 32° from the other
side of the line of sight are the same picture. No single camera can tell those apart by
shape. Two further rules narrow that band: two markers within three radii of each other
whose flatness differs are one object showing two faces, and the flatter one is kept; and
when they look equally flat, the one nearer the camera is dropped, because the leaning
neighbour always sits on the camera's side of its die. What is left is a line of sight
between 30° and 35° at the die *and* a neighbour leaning within a few degrees of straight
at the camera, where the neighbour can still come through as a phantom object next to the
real one. `tests/plane.test.js` runs a real die in 3D near, middle and far from twelve
camera poses: eleven read only the top face; the twelfth is that band, and is reported.

So the honest rule for dice: keep the line of sight within about 25° of the vertical at
every die, which for a 900 mm table means the camera overhead, no more than 10° off
vertical, and at least 1.2 m up (at 1.2 m the rim is 21° off axis). Pucks and the sculpted
set have no leaning faces and do not care where the camera is; a camera 55° off the
vertical reads their ids, as the same test shows.

**Must the camera point straight down, then?** Not for reading or for the guard. The
calibration works from wherever the four dots can be seen, the plane check is relative to
the table rather than to the picture, and the dots are now decoded in the table's frame
too, so a marker reads its id from a camera 55° off the vertical, where the raw picture
would misread it (`tests/plane.test.js` shows both). Two things do still favour a high,
near-vertical camera, and both grow with the height of the objects rather than with the
number of faces: **occlusion**, since a tall body hides the table behind it from a low
camera (a 100 mm die seen at 45° hides 100 mm of table behind it, a puck hides 26 mm), and
**parallax**, below. So the practical rule is: pucks forgive almost any camera; dice want it
high and fairly central, not for their faces but for their height.

What remains is **parallax**: the calibration maps the table plane, and a marker that is
100 mm above it (the top of a die) is 100 mm nearer the camera, so through that map it lands
further from the point beneath the camera than the body stands, by about its height times
its off-axis distance over the camera's height above the marker. Measured on the 3D model
(`tests/physical/`) with the camera framing a 55 in TV: 20 mm for a cube at the rim, 29 mm
for a truncated octahedron, 6 mm for the puck. The instrument now corrects it: it works out
where the lens is from the calibration, knows each body's height, and draws the object where
the body stands, within about a millimetre (`camPose` and `camGround` in the source). Low
bodies and a high camera keep it small; this is the case for pucks over dice, and the reason
the sculpted set is the kit and the dice are the experiment.

**Could the object do it instead?** Three ideas come up, and the numbers are worth having:

- *Deep dots, painted only at the bottom.* A pit of width d and depth h hides its floor once
  the view is more than atan(d/h) off the face's normal. The bit dots are 2.4 mm wide on a
  54 mm marker, so blanking a die's neighbour at 39° needs pits about 3 mm deep, and at that
  depth the same dots are already half hidden on the top face at the rim (24° off axis
  with an overhead camera). A pit is an angular gate fixed to the object: it cannot tell a
  camera off to one side from a face that leans, so it either lets the neighbour through or
  loses the rim. The walls would also have to stay light while the floors are dark, which
  means a perforated cap over a black recess rather than paint. Not worth it now the plane
  check does the job knowing where the camera is.
- *Louvred (one-direction) film over each face.* The same gate with a sharper edge (±30°
  for privacy film), and the same objection: it blanks the top face as soon as the camera
  is more than 30° from its normal.
- *Retroreflective or fluorescent dots.* These do not discriminate angles either (a
  retroreflector returns light over a wide cone), but they solve a different problem
  well: contrast against the TV, which glows and moves under the objects. Glass-bead
  retroreflective tape for the field, with the phone's torch on next to the lens, makes the
  markers the brightest things in the picture at any angle. UV or IR paint does not help on
  a phone: the fluorescence is visible light like the TV's, and phone cameras block IR.
  Cheaper still, for an LCD TV: a linear polarising film on the phone's lens, turned to
  cross the screen's polarisation, blacks the picture out and leaves the objects.

## Print settings

- 0.2 mm layers, 15–20 % infill, 3 walls, any PLA or PETG. No supports: the pockets
  face up or down and the sides are vertical.
- Print the cube on any face; the top pocket is 0.8 mm deep and prints cleanly as a
  bridge-free recess. The first-layer pocket on the bottom face benefits from a
  slightly slower first layer.
- A matte, light-coloured filament hides fingerprints; the marker is the only thing
  the camera reads, so colour is free.
- Cube: ~205 cm³ envelope, about 45 g at 15 % infill and 2 h 30 at 0.2 mm. Pucks:
  ~20 g, 50 min each.

## Assembly

1. Print the marker sheet at **100 %, no scaling** on matte white card (the 52 mm sheet
   for the cube pockets, either sheet for the pucks).
2. Cut each disc with a 1 mm white margin and press it into its pocket with a dot of
   glue stick. The pocket keeps the disc flat and centred, which is what the detector
   wants.
3. Stick a felt pad in the pocket underneath each puck so it slides on the screen
   without scratching it.
4. Keep the heading dot pointing the same way on every face of a cube: turning the cube
   then feels the same whichever face is up.

## Camera notes

The detector reads a white disc with black dots: a 3 mm heading dot at 0.38 D from
the centre and up to eight 2.3 mm ID dots on a ring at 0.24 D (45° apart, 256 ids).
The camera is opened at 1920 × 1080. On a 55" TV seen whole that is 1.5 pixels per
millimetre, so a 52 mm disc is 79 px across and each ID dot about 7 px. At 1280 × 720 the
same view is one pixel per millimetre, which reads a clean picture and fails a soft, grainy
one (5 blocks of 36 in the model). The markers are lit by the room: add light from the side
(not above, to avoid a reflection of the lamp in the screen) if the camera button asks for
more.

Lifting a cube toward the camera makes its marker larger; the instrument reads that as
pressure (see docs/07-advanced.md, *lift and tilt*). Tilting a cube squashes the disc
into an ellipse, read as a pitch bend. Both need the marker to stay in frame and
roughly in focus, which a phone's autofocus handles at the usual 50–70 cm.
