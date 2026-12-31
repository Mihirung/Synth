# 4. Building the physical table: a flat TV, a phone above it, no PC, no cables

The design here is the one Lumatable now supports natively: a television lying flat is the
table, an **Android phone mounted above it** is the camera *and* the computer, printed
markers on cubes are tracked by the page itself, and a thumb-and-forefinger **pinch** is a
touch. Nothing runs on a PC and nothing is wired except the TV's mains lead.

```
                 [ Android phone, camera down ]  ── casts its screen ──▶ (TV)
                              │  sees markers + hands
                              ▼
   ══════════════════════════════════════════════════  TV lying flat (the table)
        cubes with printed dot-markers on top faces      your hands over it
```

The original Reactable's rear-projection cabinet with a camera underneath is kept as an
appendix; this layout is far more flexible (any TV, any room, five-minute setup) and it
restores the original's cube-face semantics exactly: whatever face is **up** is the sound.

## 4.1 Bill of materials

| Part | Notes | Guide price |
|---|---|---|
| TV or large monitor | 42 to 55 in, 4K, laid flat in a table or frame; see **4.7 Choosing the TV**. A panel that holds its picture from the side (OLED, or an IPS LCD) matters more than anything else, because a flat screen is always seen at an angle. Any model your phone can drive over HDMI or cast to. | £40 to £550 used |
| Android phone | Recent mid-range or better (Chrome, a decent camera, enough CPU for audio + hand tracking). It runs the whole instrument. | you own one |
| Phone mount | A boom or overhead arm holding the phone over the centre of the screen, camera pointing straight down, high enough to see the whole disc: about 1.5 times the disc's width, so 0.8 m for a 43 in and 1.0 m for a 55 in. A microphone boom stand with a phone clamp, a ceiling hook and a gooseneck, or a light stand with a horizontal arm all work. A small USB webcam on an arm works too if the page runs on a laptop. | £15 to £40 |
| Cubes / pucks | 50 to 70 mm cubes (wood, foam, 3D-printed) and a few flat pucks (coasters). Matte white top faces. | £10 to £30 |
| Marker sheet | Printed from the app (the **markers** chip) on matte white card, 100 % scale. | £2 |
| Speakers | Anything with a 3.5 mm or USB-C input; see the latency note below. | you may own some |
| Lighting | Even room light. Optionally one soft lamp above and to the side. | £0 to £20 |

Total: typically **£30 to £100** on top of a TV and phone you already have.

## 4.2 How it works, and why it's reliable

- **The phone's browser runs Lumatable** and casts its screen to the TV (Google Cast / screen
  mirroring, built into Android and most TVs). The phone's own screen shows the same table.
- **Markers are white discs with black dots**: a centre dot (position), a heading dot at
  the rim (rotation), and up to eight inner dots on 45° slots (an 8-bit ID: 256 IDs, 29
  object types × 4 faces, both trays). The page's own detector finds bright discs on the dark screen at quarter
  resolution, then decodes the dots at full resolution inside each disc. Nothing is
  downloaded; there is no library. Because the TV's picture is dark and the markers are
  bright white, detection is unusually robust, and the moving UI under the cubes does not
  confuse it.
- **Calibration is four dots, then it looks after itself.** The first time the camera
  starts (and whenever you hold *recalibrate*), the screen goes black and shows one bright
  dot at a time in four corners of the disc; the phone finds each and computes the
  projective map from camera to screen. While the dots are up, every overlay steps aside
  (the camera preview, the trays, the header), so nothing can cover a dot when the phone's
  own screen is what the TV mirrors. After that, four small dots flash in the dark
  screen corners for half a second every couple of minutes (and whenever you tap *refine*):
  because a mapping already exists, the phone knows where each dot should appear and only
  accepts a blob close to that prediction, so cubes can't be mistaken for one, and it
  rejects any solution that would jump the mapping by more than a small drift. The phone
  can creep on its boom or be re-hung roughly where it was, and the table stays aligned
  without bezel markers or permanently lit dots.
- **Rotation is physical.** Turning a cube turns its ring: the heading dot's angle is
  mapped through the same calibration, so it is correct however the phone is oriented. The
  calibration also says what a round marker on the table must look like at every spot, so a
  face that leans (the side of a cube, the neighbour of a die's top face) is told apart from
  a marker lying on the table and dropped; see the camera geometry note in `hardware/README.md`.
- **A covered block stays; a lifted block goes.** The camera cannot tell a block under a hand
  from a block taken away by looking for its marker: both are simply unseen. So the table asks
  the screen. Under a block it has lost sight of it blinks a green disc. A block still
  standing there hides it, so a hand, an arm or a leaning head can cover a block for as long
  as you like and it keeps playing, with its pattern and level intact. A block picked up and
  put down somewhere else within four seconds comes back as it was: a record cube with its
  take, the place its ring was resting on, and its name in the kept table, so the take is
  still there after a reload (tried with the suite's ray-traced camera, not yet with a real
  one). An Undo gives a printed block its settings back in place and leaves its lines as the
  hands have them. If the camera sees
  that spot blink in time, nothing is standing on it, and the object leaves: about two thirds
  of a second after you lift the block. (A green sleeve does not blink, so it is not fooled.)
  The green is for the camera, not for the players, so it is kept short: the answer comes
  within two blinks, and if three have been seen with no answer (a picture arriving
  unevenly) the disc rests dark for a moment before it asks again. When the block goes its
  rings fade and close; they do not blink out. This has been run against the 3D model of
  the table only: it wants trying under a real camera.
- **Rings that follow, labels that face you.** The camera says where a block is about thirty
  times a second and the TV draws sixty: the drawn rings are eased toward the camera's word
  between its pictures (the block itself is never anywhere but where the camera said), and
  they open out from a block that has just been put down. Each label is turned to be read
  from the nearest edge of the table and stands on that side of its block, so everyone
  standing round the table can read the blocks in front of them.
- **A turned block says what is being set.** While a block turns, and for a second after, a
  card beside it says what is changing, what it is at and what that means: *Brightness /
  544 Hz / mellow*. It is turned to the nearest edge like the label, stands on the far side
  of the block from the hand, and its number is about 15 mm high on the TV, its small lines
  about 8. A block that is only slid along says nothing. This has been run against the 3D
  model: under a real camera, see that a block at rest never raises its card by itself.
- **A block's place is corrected for its height.** A marker rides on top of its body, nearer
  the lens than the screen is, so through the calibration it would read 20 mm too far out for
  a cube at the rim and 29 mm for a truncated octahedron. The table works out where the lens
  is from the calibration and draws each object where its body stands, within a millimetre
  or so. It assumes a phone's main camera (66 degrees across); add `?fov=78` for a wide webcam.
- **The table measures itself.** It reads the size of the printed markers and from that draws
  every ring, arc and pad at real size, outside the body standing on the object: a ring a
  cube would have covered is drawn round the cube. Nothing needs to know how big the TV is,
  and a kit printed at 80 % works unchanged.
- **A sliding block is followed.** A block in motion smears its dots, so its id cannot be
  read, but its white disc is still a disc: the object follows that until the block stops.
- **A new marker must be read three frames running** before it joins the table, so one
  misreading of a soft picture cannot conjure a block.
- **Pinch to touch.** On-device hand tracking (Google's MediaPipe Hands, loaded on demand)
  finds your hands in the camera image; bring thumb and forefinger together over the table
  and that point becomes a touch, exactly as a finger on a touchscreen would: drag a ring,
  slide an arc, tap a sequencer pad, swipe to cut a line, draw a waveform (begin the pinch
  beside a tone or a wobble cube, within about 100 mm of it on a 55 in table, and draw: the
  line is the cube's colour while it is a wave, and a slow pinch of six places is enough).
  A wave drawn beside a cube stays with the face it was drawn over: turn the cube to
  another face for that face's wave, and back for the drawn one. A ring follows
  each hand at the point between thumb and forefinger, which is where the pinch will land
  (about 14 mm across on the TV); it closes to a dot as the fingers meet, and it shows over
  the buttons as well as over the disc. Hysteresis stops it fluttering.

## 4.3 Setting up

1. **Host the page over HTTPS.** Browsers only allow the camera on secure origins, so open
   the app from a hosted URL rather than a local file. The simplest no-PC route is GitHub
   Pages on this repository (Settings → Pages → deploy from the branch; the root
   `index.html` forwards to the instrument), which gives a permanent HTTPS link you can
   bookmark on the phone. The claude.ai artifact link also works for the instrument itself,
   but its sandbox does not pass the camera through, so use Pages (or any static host) for
   the table.
2. **Print the markers.** Tap **More**, open **Real table** and tap **Get the sheet**, beside Markers; print it at 100 %, in
   colour, on matte card. Each face is a dark square tile 8 mm wider than its marker, with the
   white disc in the middle, the block's picture in the four corners and its name along the
   bottom edge, in the block's colour, so a paper block says what it is before it is put on
   the glass. Cut along the square and stick the tile on a face of its body (the 52 mm sheet's
   tiles are 60 mm: a 60 mm cube's face), or cut round the white disc for the pockets of the
   printed parts in `hardware/`. Keep the dark edge when you cut: the camera reads the white
   disc against the dark round it. The two side strips beside each body's name go on its
   sides, where no marker goes. On the table the block hides the picture drawn under it, so
   the table draws the picture again as a badge beside the block's name. The purple blocks
   are printed in violet now (it stays apart from the green for red-green colour-blind eyes);
   a sheet printed before still reads, since the camera reads the dots and not the colour.
   On the real table sizes and touch bands are what they were: the blocks there are
   real, and nothing grows or shrinks with their number. The sheet is
   printed one body at a time, in face order: a cube takes six discs, a truncated octahedron
   eight, a two-sided puck two. The faces of one body are the modes of one thing, so a cube
   carries an oscillator's six waves or a reverb's six rooms rather than six unrelated
   objects.
3. **Mount the phone** above the screen, camera down, over the centre, high enough to see
   the whole disc (about 1.5 times the disc's width). Lock the phone's screen rotation to
   landscape.
4. **Send the phone's picture to the TV** (HDMI from the phone's USB-C port is best; casting
   works). Then in Lumatable tap **camera**. The page becomes the table: it goes fullscreen,
   the tray goes, the disc takes the whole height of the picture and the buttons stand in a
   column beside it. It keeps the phone awake, opens the rear camera at 1080p and calibrates.
   Keep the phone still for the four dots (about five seconds). Blocks may stay on the table:
   the calibration looks past anything that is already bright. If it cannot see a dot it
   says so, and calibration always has a way out: touch the screen and **back to playing**
   appears; after ten seconds on one dot it appears by itself, with "I cannot see the
   screen. Is the phone above the TV?". If the table had never been calibrated the camera
   goes off and the ordinary page comes back; if it had, the old calibration stands.
5. **Make the disc fill the TV.** A phone's picture is wider than a TV's, so mirrored it
   leaves black bars above and below. The table keeps everything inside the middle 16:9 of
   the phone's picture for this reason: set the TV's picture size to *zoom* (LG: Aspect
   Ratio, Vertical or All-Direction Zoom; Samsung: Picture Size, Custom) until the disc
   touches the top and bottom. Nothing is lost off the sides. Calibrate again afterwards.
6. **Place a block.** Its object appears where it stands, with its ring and arc drawn round
   it at real size. Turn it and its value moves.
7. **Pinch.** Hold a hand over the table; a ring follows it. Pinch over a block's arc and
   move to set its level. Pinch over a button beside the disc to press it: the phone is out
   of reach up there. The button is squeezed and lit while the pinch holds it, and when the
   pinch lets go it flashes and a soft tick is heard, so the hand in the air knows the press
   was taken. The column is tempo minus and plus, key, scale, record, undo, hush,
   calibrate and more, then, a button's height lower, **clear** and **leave table**. (Off
   the table these live behind **More** and in the **Start again** card; they move into the
   column while the camera is on.) **More** opens what is left behind the door as a small
   panel beside the column: swing, sound, volume, sync, markers. Those two end
   things, and a pinch in the air is not exact, so they want the pinch (or a finger on the
   phone) held for a second and a half while a ring on the button fills; letting go early
   does nothing. Undo works on printed blocks in place: a block the camera is following
   keeps standing where it is and takes its setting back. Clear resets them: they join
   again as new on the next frames. There is no help in the column.

Tap the small camera preview to hide it once everything is aligned. **Leave table** (the
camera button, held) turns tracking off again; **calibrate** re-runs the four dots if you
move the phone or TV. **Sync** is under **More**, in the column and off the table alike; its
panel stays up on the real table, with its measure button.

## 4.3a Playing with physical cubes: the interaction model

A puck or cube can do only four things a camera can read, so those four *are* the controls,
and the on-screen version mirrors each so the two behave identically:

- **Presence** — a cube on the disc is its object; lift it off and the object is gone. A
  **Rec** cube arms and records the moment it is placed; a **Mic** cube is live input the
  moment it is on the table.
- **Position** — where a cube sits drives the patching (nearer the centre, or nearer another
  cube, connects it), exactly as on screen.
- **Rotation** — turning a cube sets its one continuous parameter (an oscillator's pitch, a
  filter's cutoff, a delay's feedback, the tempo, a loop's pitch).
- **Which face is up** — each face of a cube carries a different marker, so turning the cube
  over selects the mode (an oscillator's wave, a filter's shape, a sampler's loop, a
  recorder's length, a sequencer's pattern, a reverb's room). On screen the same thing is a
  **single tap** on the block: it flips to the next face. The only double tap on the table
  arms the record bodies (rec, stems), because on the physical table placing them is what
  arms them, and a tap has to mean *flip* everywhere else.

Anything finer than those four has no cube gesture, so it is done with a **finger** — on the
physical table a thumb-and-forefinger pinch (tracked by the phone), on screen a touch or the
mouse, and they are the same gesture: sliding the outer arc for a second parameter, tapping a
sequencer's step pads (pull a pad outward for a higher note), opening an oscillator's little
keyboard from its keys button, drawing a shape beside an oscillator to become its waveform,
and swiping across a connection to cut it. So a cube gives you place, move, turn and flip;
your hands do the rest.

A practical consequence for cube design: the faces of one body should be the modes of one
thing, so that flipping is a choice and never a surprise; a cube holds six, a truncated
octahedron eight, a two-sided puck two. The bodies kit in `hardware/README.md` puts every
function of the table on 32 such bodies. Because a flip changes the marker, the instrument
hands the object's state (a scene cube's snapshots, a sequencer's bank, a recorder's loop)
from the face that was up to the face that is up, so turning a body over is turning *it*
over, not swapping it for another.

Two more gestures fall out of the camera for free, and the advanced blocks (docs/07) use them:

- **Lift and replace**: take an object off and put it straight back in the same place
  (within four seconds) and it comes back exactly as it was, and does its thing "again": a
  Rec cube records again, the stems block arms again, the scene block stores the current state
  on its face. Put it down somewhere else and it has only been moved: it keeps its state and
  nothing fires.
- **Turning is relative, and stops at the ends.** A block keeps its value however it is put
  down; turning it moves the value from where it is. A ring stops at its ends (a filter
  turned past fully open stays open) unless it sets something circular: a sequencer's
  shift, the key. A block left standing between two places keeps the one it was on, however
  its angle trembles from one camera picture to the next.
- **How to hold a block.** By its sides, as a mug is held, or pushed round by a corner with
  one finger: the camera sees the top the whole time and the value moves as you turn. The
  natural jar-lid grip, hand over the top, hides the marker completely. Nothing breaks (the
  block is held, see above), but the value lands only when you let go.
- **Bump two blocks together** for a hardlink. The distance is measured in the bodies' real
  widths, so two cubes pushed flush count as touching.
- **Lift and tilt as expression** — a cube raised toward the camera grows in the image; the
  instrument reads that as pressure and routes it where the express block says (vibrato,
  brightness, tremolo, bend). A tilted cube's disc becomes an ellipse, read as a pitch bend.
  The cube needs no electronics; the camera is the sensor.

The printed parts for all of this are in `hardware/` (a 60 mm cube and round and hexagonal
70 mm pucks with marker pockets, marker sheets and cards); see `hardware/README.md`.

## 4.4 Lighting, glare and other tuning

- **The markers are lit by the room, not by the screen.** The table goes almost black under
  real blocks so that white markers stand out against it, and the detector's thresholds
  follow the picture. In the 3D model that reads every block at 30 lux with the TV at
  300 nits, which is a dim living room. When the markers get too dark for the camera the
  button column says *more light*. A lamp that reflects in the TV glass is ignored by
  the calibration, but move it off the camera's axis anyway.
- **Marker size vs distance.** A 52 mm marker wants to be about 65 px across in the picture
  (1.25 px per mm) to read reliably in a soft, grainy picture. The camera is opened at
  1920×1080, which gives that up to a 65 in TV seen whole (1.5 px per mm on a 55 in). At
  1280×720 only a 43 in manages it; `?camres=720` forces the lower resolution on a slow phone.
- **Keep the tops matte.** Gloss laminate reflects the TV and kills the dots.
- **Cubes 50 to 70 mm tall** lift the markers well above the glowing screen and are easy to
  grab and turn.
- If the TV is very bright, lower its backlight a little; the UI is designed for a dark disc.

## 4.4a Protecting the screen

The blocks are hard resin and a TV's front is a thin film. Lay a sheet of clear
polycarbonate or acrylic (4 to 5 mm) over the screen, resting on the frame, and play on that.
A matte (non-glare) sheet a few millimetres above the panel also takes the reflections off
and softens the picture just enough that the pixel grid disappears, which a phone's picture
blown up to a TV otherwise shows. The sheet lifts the blocks a little further from the
screen; calibrate with it in place.

## 4.5 Latency, audio, and keeping picture and sound together

Casting adds 100 to 250 ms of video delay, which is fine for placing and turning objects.
Audio should not go through the cast: take it from the phone's headphone/USB-C output to
powered speakers (a wired link, the one cable worth keeping), or use Bluetooth and accept
its delay for casual play. For a stage, a USB-C to HDMI adapter carries video *and* audio to
the TV with a fraction of the delay, at the cost of one cable.

Because the picture and the sound travel on different pipes, they rarely arrive together.
The **sync** button (More, Real table) fixes that, and the phone measures it for you: tap *measure* and the phone
flashes the screen white (the overhead camera times when the TV shows it) and plays four
short clicks (the microphone times when the speakers return them). The difference sets the
offset; a slider lets you trim it by ear. Whichever path arrives first is held back: if the
sound leads, it is delayed on the way out; if the picture leads, the "what is sounding now"
visuals (beat pulse, playhead, flashes, waveforms) are drawn from a short memory instead,
while cubes and your hands stay immediate. The setting is remembered on the phone; re-measure
if you change speakers, since Bluetooth delay varies by codec (roughly 40 ms for aptX Low
Latency, 150 to 250 ms for SBC/AAC, up to 300 ms for LDAC). Sync makes sight and sound agree;
it cannot make Bluetooth faster, so rhythmic finger-playing still wants a wire.

### 4.5.1 Hookup for KEF LS50 Wireless II

The LS50 Wireless II has HDMI eARC, optical, coaxial and a 3.5 mm analogue input as well as
Bluetooth (SBC/AAC) and Wi-Fi streaming. Its wireless paths are the slow ones: Bluetooth is
roughly 150 to 250 ms, and Chromecast built-in and AirPlay 2 buffer a second or more. The
wired path below gives about 30 to 60 ms for sound *and* 20 to 50 ms for picture, replaces
casting entirely, and powers the phone.

**Recommended: one short tether at the phone mount**

1. **Phone → USB-C hub** clamped to the boom, with a short USB-C lead. The hub needs an
   HDMI output and USB-C Power Delivery pass-through (60 W or more) with a charger plugged
   in, so the phone runs cool and never drains. *Check your phone supports video over
   USB-C (DisplayPort Alt Mode): Samsung Galaxy S and Note, recent OnePlus and Xiaomi, and
   Pixel 8 onwards do; older Pixels and many budget phones don't.* If it doesn't, see Plan B.
2. **Hub HDMI → any HDMI input on the TV.** On the TV: turn on game mode (low latency),
   turn off motion smoothing and any picture "enhancement".
3. **TV's eARC/ARC HDMI port → the LS50 Wireless II's HDMI port**, with an Ultra High Speed
   HDMI cable. On the TV set audio output to ARC/eARC and the digital format to **PCM** (not
   Dolby or "auto", which adds encoding delay). The TV then handles lip-sync itself. In the
   KEF Connect app pick the HDMI source (auto-switch usually does it) and turn HDMI CEC on if
   you want the TV's remote to control volume; otherwise fix the speakers at a set level and
   control loudness from the phone.
4. In Lumatable, run **sync → measure**. With this chain it should read close to zero; the
   slider is a trim.

**Plan B (phone without video over USB-C):** keep casting for the picture, and take sound
by wire: a USB-C-to-3.5 mm adapter (or the hub's headphone jack) into the LS50's **aux**
input, or a USB-C-to-optical adapter into its **optical** input. Sound drops to about 15 to
40 ms; the picture stays at cast latency; the sync measurement then sets the offset for you.

**Stage notes for the LS50 Wireless II**

- Use the supplied inter-speaker cable rather than the wireless link between the two
  speakers in a venue full of Wi-Fi; it is the more dependable connection.
- In KEF Connect set auto-standby to *Never* so the speakers don't sleep during a quiet
  passage, and disable any auto source switching that could jump to Bluetooth if a phone
  nearby pairs.
- Bluetooth remains the zero-cable fallback for casual play, with the sync compensation.

## 4.6 Appendix: the classic rear-projection build

The original Reactable used a translucent acrylic top with a projector and an infrared
camera underneath, tracking markers on the *bottom* faces via reacTIVision and TUIO. That
path still works with this software (`?tuio=ws://…` plus `prototype/tuio-bridge.js` on a
PC), and gives finger tracking on the surface and no hand occlusion, at the price of a
cabinet, a projector, IR illumination and a computer. The earlier bill of materials was
roughly £550 to £1,500. Choose it for a permanent installation; choose the TV-and-phone
build for anything you want to set up in an afternoon.

## 4.7 Choosing the TV

Every figure here comes from playing a 3D model of the table (`tests/physical/`): the TV, the
phone above it, the printed kit, and a 128 cm child and a 175 cm adult with arms and hands.

What matters, in order:

1. **It holds its picture from the side.** A flat screen is seen 40 to 60 degrees off axis
   from every seat. OLED and IPS panels hold up; VA panels (most Samsung LCDs, and LG's
   50 in LCDs) wash out. Show a dark picture and look from 45 degrees before paying.
2. **Size, set by reach and by how many blocks you want down at once.** A block with its ring
   and arc needs a cell about 132 mm across (106 mm for a kit printed at 80 %).
3. **4K.** A phone sends about 1080 lines. Zoomed to fill the panel that is a 0.5 mm picture
   element on a 43 in and 0.63 mm on a 55 in, seen from arm's length; a 4K panel adds no grid
   of its own on top, and a matte cover sheet (4.4a) hides the rest.

For a table whose top is a square as wide as the TV (the proportions of a folding game
table), with the TV set to zoom so the disc fills its height:

| TV | disc | blocks at once (full-size kit / 80 % kit) | disc an 8-year-old reaches from one side / walking round | phone above the screen | source picture element |
| --- | --- | --- | --- | --- | --- |
| 42 or 43 in | 52 cm | 7 / 19 | 55 % / 100 % | 0.8 m | 0.5 mm |
| 48 in | 59 cm | 13 / 19 | 39 % / 100 % | 0.9 m | 0.55 mm |
| 50 in | 61 cm | 13 / 19 | 35 % / 97 % | 0.9 m | 0.58 mm |
| 55 in | 67 cm | 19 / 31 | 25 % / 87 % | 1.0 m | 0.63 mm |
| 65 in | 79 cm | 31 / 37 | 12 % / 48 % | 1.2 m | 0.75 mm |

An adult reaches the whole disc from one side up to 48 in, and from round the table at every
size. The original Reactable's surface was about 85 cm across and played by adults standing.

A 42 in OLED (93 cm wide) or a 43 in IPS LCD (96 cm) fits a table 98 cm wide as it stands. A
48 in OLED (107 cm) needs the table about 10 cm wider and gives nearly twice the blocks.
Beyond 50 in a child cannot reach the middle of the disc from any side.
