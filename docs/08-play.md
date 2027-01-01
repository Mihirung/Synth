# 8. The play shelf: instruments for hands and voice

**Play** is the first of the tray's three shelves, and the one the tray opens on the first
time: instruments you play with your hands in the air, with your voice, or, without any
camera, with your fingers on the screen. It is the shelf for Frances. Eight stand on it
(drums, harp, marbles, planets, waterphone, theremin, hum, my voice), then the **Hands in the
air** switch; while hands are on, the conductor and the air knob stand after the switch (they stay
out too on a device where the camera could not be had, since the conductor still follows a
tapped beat). In simple words the first is called **drums**; in Synth words it keeps its old
name, air drums. Every instrument follows the table's rules (place it, turn it, slide it,
flip it) and joins the patching like any generator: put a delay or a reverb between an air
harp and the centre and the harp goes through it.

Nothing here needs a camera, and nothing asks for one. Every instrument plays by touch
(the air knob is the one that only hands can work). To play in the air, tap the **Hands in
the air** switch at the end of the play shelf. It says what the camera is for before the
browser asks ("The camera watches your hands. The picture stays on this device."), then
turns on the device's own camera, mirrors the picture onto the disc, and tracks hands with
MediaPipe on the device. Tap it again and the camera goes off. With the overhead table
camera on, hands are tracked in that view instead, through the same calibration the cubes
use, and a hand's apparent size is its height above the table. Either way the picture
never leaves the device. (Where a phone has no room for the sentence once the two hands
blocks are out, the switch wears the one word **Hands**, and **Hands on** while they are on:
its words stay inside its own button.) The **hum** block waits the same way for the microphone: it says
*Tap to let me listen*, and the first tap is the asking. The **my voice** block says *Hold my
middle and sing*, and the first hold is the asking.

Tapped out of the tray, each of them says what it is at once: the harp strums its strings,
the drums play a short fill in time, a marble is flicked at something it can play, the
waterphone takes one soft strike and the theremin swoops once. The hint under the block stays until a hand has
played it. A my voice block has nothing to say until it has been given a sound; a second one
arrives with the first one's sound, a third above it, and says it.

**Hush** in the header (or a tap on the dot in the middle of the table) makes every one of
them quiet at once, and brings them back on the next bar. **Press and hold the dot** and the
whole table dives under a low-pass for as long as it is held, and comes back when it is let go. **Record** takes down whatever is
played, by hand or by block, and shows the take on a card to play, keep or share.

Each instrument says what to do with it under its name (*Tap the pads*, *Sweep the strings*,
*Flick a marble from the ring*, *Slide a finger in the glow*, *Tap a rod, or hold it*) until
it has been done once. Its name stands clear of what it draws round itself: outside the
drums' pads, on the side of a harp its strings do not fan to, beyond a waterphone's rods.
On a touch screen the blocks are bigger while the table is empty (see `docs/10-blocks.md`),
and an instrument tapped onto a crowded table makes the others a little smaller rather than
landing with its pads under them. The first time a block is ever put on the table, the
ghost of a fingertip shows the three things every block does (turn the ring, slide the
curve, tap the middle); **Help** shows them again.

What a hand plays sits level with what plays itself. Each of harp, drums, theremin
and waterphone, alone at its default level, has its loudest 400 ms at the speakers
within 2 dB of -18 dBFS (`tests/ux.test.js` holds them there). A strummed harp used to
sit 17 dB under the demo. The planets are an orchestra by themselves, with every other
block silent, and keep an orchestra's distances instead (see below). The
marbles have no instrument of their own to level: what a marble plays is the instrument
it rolls over, at that instrument's level (a hard flick across six harp strings comes to
about -21 dBFS beside a finger's -18 across all eleven). The rim's tick is 10 dB and more
under any of it.

## The instruments

| Instrument | By touch | By hands | Turn | Slide | Faces |
|---|---|---|---|---|---|
| **theremin** | drag a finger in its field: nearer the block is higher | on the table, the block is the antenna: a hand closer to it is higher, a second hand's height is the volume; at a webcam, pitch runs left to right | range, 1–4 octaves | level | FREE · IN KEY · GLIDE |
| **air drums** | tap the four pads around it; slide onto another pad for a roll | strike downward over a pad; the depth of the strike is the velocity | drum pitch, 6 semitones down to 6 up | level | FREE · ON THE GRID · BIG KIT · TOMS · ELECTRO · WOOD |
| **beats** | tap the squares of its grid: eight sounds by the sixteen steps of a bar | pinch over a square | how busy the beat is | level | HOUSE · HIP HOP · ROCK · LATIN · BREAKS · ELECTRO |
| **note wheel** | turn it to a letter, or touch and slide along the letters | a fingertip on a letter | its note, three octaves | level | PIANO · MUSIC BOX · ORGAN · STRINGS · FLUTE · BASS |
| **harp** | sweep across the strings that fan out from it, or tap one string to pluck it | sweep a fingertip across them in the air | its lowest string, the root (C2–C4 in C) | level | HARP · NYLON · STEEL · BELL · GLASS · KOTO |
| **marbles** | flick from the ring around it to launch a marble; it plays whatever it rolls over | pinch on the ring and flick | marble speed, and how many blocks one can bounce off | level of its own voice (the rim's tick) | FLICK · ONE A BAR · TWO A BAR · EVERY BEAT |
| **hum** | hum or sing into the microphone | — | pitch, 2 octaves down to 2 up | level | FOLLOW · NOTES · HARMONY · OCTAVES |
| **my voice** | hold its middle and make a sound (two seconds at most); let go and it is an instrument | — | its note, in the key, an octave either side of the one it was made on | level | ME · CHIPMUNK · MONSTER · BACKWARDS · ROBOT |
| **conductor** | tap its ring in time | beat time in the air; strikes are beats | — | how quickly the tempo follows | TEMPO · TEMPO + DYNAMICS |
| **air knob** | — | sits by any block; raise a hand to turn that block's ring | — | — | TURN · SLIDE · BOTH |
| **waterphone** | hold a rod to bow it, tap one to strike it, move or turn the block to slosh the water | a resting fingertip bows, a fast one strikes, a sweep over the bowl tilts it, a strike over the bowl is a mallet on the dome | how much water | level | WHALE · STORM · GONG · GHOST · RAIN · DEEP |
| **planets** | the disc becomes the solar system; touch a world, a moon, a ring or an asteroid to hear it | pinch works as a touch | how fast a year goes, 4 s to 2 min | level | ORRERY · GOD MODE |

**Theremin.** Two sine partials with a slow hand-tremor vibrato, silent until played, so
it never drones. FREE is a true theremin (continuous pitch); IN KEY quantises to the
table's scale, which is what makes it playable by a child; GLIDE adds a long portamento.
A first note also kicks any filter envelope, so it sits in a patch like any voice.

**Air drums.** Four pads around the block: kick and snare below, hat and clap above, drawn
large enough to hit without looking. On a touch screen the pads go with the block: a finger
and a half deep beyond its rings, bigger on an empty table and smaller as it fills (they were
a fixed 36 % of the table, and on the first table of a tablet lay across the rim and a
neighbour's rings). With a mouse and on the real table they are 36 % of the table as before. The kit is synthesised at start-up from the same
generators as the loops (a pitched sine drop, a noise-and-tone snare, a differentiated
noise hat, a three-burst clap, sine-sweep toms, a long crash). ON THE GRID snaps every hit
to the nearest sixteenth, so air drumming stays in time with the loops even with camera
latency. BIG KIT is heavier; TOMS makes the four pads four pitched toms. **ELECTRO** is the
drum-machine kit: a long boomy kick that keeps falling in pitch for most of a second, a bright
noise snare, a tick of a hat, and the clap kept from the acoustic kit. **WOOD** is percussion
rather than a kit: a woodblock, a bongo, a shaker and a cowbell, which is the set to put under
a loop that already has a backbeat.

**Harp.** Between nine and fifteen strings (two octaves of the current scale plus the
octave) fan out from the block away from the centre, clipped at the rim. Each is a
Karplus–Strong string: a burst of noise circulating in a delay line the length of one
period, averaged by a two-point filter, so high strings ring shorter than low ones as a
real string does. Each pluck synthesises its own buffer once and caches it. The faces set
the damping and brightness: harp, nylon, steel, bell, and now **GLASS** and **KOTO**. Glass
rings for four and a half seconds with almost no damping and a very dark pluck, so it is a
struck wine glass. Koto is the opposite: a bright, hard pluck that dies in about a second,
with the short decay of a plucked silk string.

**Marbles.** Flick from the ring and a marble rolls off across the disc. A marble is a
rolling finger: whatever is drawn on the glass for a finger to play, a marble that rolls
over it plays, at the very place it crosses and as hard as it is moving.

- *A harp.* A marble that crosses a string plucks that string and no other, from either
  side, and the string flashes as it does under a finger. Rolled across the fan it is a
  glissando, in the order it crosses the strings.
- *A waterphone.* A marble that crosses a rod strikes that rod. One that hits the bowl
  strikes the bowl, bounces off, and sets the water sloshing the way it was going, so the
  whole instrument bends as it does when the block is wobbled.
- *Drums.* A marble that rolls onto a pad hits that pad, once each time it comes onto it:
  not again while it rolls along the pad, once more for the next pad it crosses onto.
- *A theremin.* While a marble is in the glow the theremin sings, higher the nearer the
  marble passes, as it does for a finger sliding there. A finger in the glow takes it over.
- *An open little piano* (a tone block's, or my voice's). A key sounds as the marble rolls
  onto it. The block stays on the note it was on.

Strings, rods and pads do not stop a marble. A block's body does: the marble bounces off and
plays the block where it struck it (the harp string rooted there, the drum pad on that side,
the waterphone's bowl; a tone plucks a note of the scale, a loop slices, a filter opens its
envelope, anything with no sound of its own rings a note on the marbles' own plucked
string). A marble plays and never edits: it flips no face, sets no step, changes no level,
no note of the scale, no line and no tempo, and nothing it does is a step for Undo. The
hints under the blocks stay too, since the table played them, not a hand.

It does jostle what it bumps. The block gives a little the way it was hit, and one setting
rocks and settles in half a second: a filter's cutoff, a tone's pitch, an echo's gap, a loop's
speed, a wobble's depth, and for anything else that sounds its level. The other purple blocks
only give. The handle rocks with it, harder for a harder knock, and
ends exactly where it was set; a loop comes back onto the beat. A printed block rocks in sound
only, since the marble is light and the block is not.

The rim is still a tone circle, a note of the key for every place on it, but it only ticks:
a short struck-glass sound, over in a quarter of a second, 10 dB and more under whatever
the same marble plays on an instrument (`tests/play.test.js` holds it at least 6 dB under),
and it costs the marble nothing. It goes out through the marbles block, so the block's
slider and any echo or room on its line are heard on it. Marbles bounce off each other,
lose speed slowly and stop after a number of bounces off blocks set by the turn; a marble
flicked by hand crosses the table four or five times.

A hand aims *at* the harp or the waterphone, whose strings and rods stand out like spokes,
and a marble sent dead straight used to run between two of them. So a flick on its way to
the body of either, with fewer than three of its strings or rods in the way, is turned by
ten degrees at most to roll across them. Every other flick goes exactly where it was sent.

The auto faces flick marbles on the bar or on every beat, and the block flicks one as it
lands. The table aims these: each goes to something that can be played (a place on a
string, a rod, the bowl, a pad, a glow, a key, or a block that sounds when struck), a
different one each time, past any block that stands in the way. That is a generative
sequencer you can rearrange by moving blocks: how far away an instrument stands is how
long after the beat it sounds. On the real table the marbles are light on the glass and
the blocks are printed ones placed by the camera: strings, rods and pads are where they
are drawn round each block, and a marble bounces off each body at that body's own size.

Until December 2026 a marble played a block only by bouncing off its body, and then a
string, rod or pad chosen by chance, and every bounce off the rim plucked the harp's own
string voice. When the hand instruments were levelled, one bounce off the rim was brought
up to -18 dBFS like a whole strummed harp: 7 dB over the harp string a marble plucked.
That, with blocks seated further apart, is why the harp seemed to play at the sides of
the table.

**Hum.** Sing and a synth line follows. Pitch is tracked by normalised autocorrelation
(2048 samples, the first strong peak after the correlation dips, parabolic interpolation,
gated on level), so the octave is right and silence is silence. FOLLOW slides with every
inflection; NOTES snaps to the scale and retriggers; HARMONY adds a third and a fifth in
key; OCTAVES adds an octave above and below. It has its own microphone input, separate
from the mic object.

**My voice.** A sampler in one gesture. Hold the middle of the block: once the finger has
rested there for 0.4 s the block listens to the microphone, and to nothing else, for as long
as the finger stays, two seconds at most. A red ring fills round it meanwhile and the
speakers are turned down, so the take is the child and not the table coming back through the
microphone. Let go: the silence before and after is cut away, the sound is brought to one
loudness (a whisper and a shout come out level), and it plays back at once. A finger that
lifts just as the listening starts is still a tap, and a take with nothing in it is not kept.
A finger that sets off across the glass while the block listens was dragging it: the take is
dropped, the sound she had is kept, and the block goes with the finger. The filling ring is
drawn round the outside of the block and *Listening…* stands large above it, clear of the
hand. With two blocks listening at once the speakers stay down until the second has
finished, and the first says its sound back then.

From then on the block is played like a tone. The note the sound was made on is found (the
same autocorrelation as hum, looked at a dozen times along the sound, the middle value
taken), and that note is the middle of the ring: turning it goes an octave down and an octave
up through the notes of the key, each said as the ring reaches it. A sound with no note of
its own (a clap, a spoken word) is taken to be on the home note. A **tune** block beside it
plays it, each step the same sound read faster or slower; so do the keys of its **little
piano**, which opens once the block has a sound, and a **marble** that hits it. A tune's gate
is a share of a sixteenth, too short for a voice: its notes on this block are held four times
as long, each until the next one cuts it short. Left to itself the block comes round in time
like a loop, twice a bar for a short sound, once a bar for one of about a second, every other
bar for the longest (not while its piano is open: then a hand is playing it).

Its faces: **ME** is the sound as it was made. **CHIPMUNK** is an octave up and twice as
fast, **MONSTER** an octave down and half as fast, as a tape would do it. **BACKWARDS** is
the sound end to end. **ROBOT** is the same words on one note: the sound is cut into short
overlapping slices and each is put back with every part of it starting in step, which removes
its own melody and leaves the slices' rate as its pitch; that rate is the note it was made
on, so the robot is in tune and a tune played on it lands exactly on its notes.

The sound is kept on the device (IndexedDB) and the kept table says whose it is, so it is
there after a reload, in a table kept under My tables, and after an Undo; a new take is one
Undo step. It does not travel in a share link. The microphone is asked for by the first hold
and by nothing before it, is open while a block listens and for a few seconds after, and is
then shut: a phone or tablet can play more quietly, or through its small speaker, for as
long as a page holds its microphone open.

**Conductor.** Beat time in the air (or tap its ring) and the whole table takes your tempo:
the spacing of the last few beats becomes the BPM, smoothed by the slider. On the second
face your hand's height is the dynamics: bring the table up and down like an orchestra.

**Air knob.** The camera version of a hand on a knob. Put it by a filter and raise your
hand: the filter opens. TURN, SLIDE or BOTH (height turns the ring, left-to-right slides
the arc).

**Waterphone.** Richard Waters's waterphone is a stainless bowl with a neck, brass rods
of different lengths welded round its rim, and water inside; bowed or struck, then tilted
so the water moves, it makes the sliding, inharmonic wail that scores half of horror
cinema. The model here is **modal**, built as per-sample DSP in the same AudioWorklet as
the analogue engines, so it runs in every sound mode:

- *Ten rods*, each a clamped-free bar with partials at 1 : 6.27 : 17.55 (the cantilever
  ratios), tuned inharmonically to each other so neighbouring rods beat, with decays of
  six, three and a half, and under two seconds.
- *The bowl*: fourteen shell modes in a bell-like inharmonic series, decaying for up to
  eight seconds, pulled down by a fifth when the bowl is full (mass loading).
- *The water* is a damped sloshing oscillator, about 1 to 1.6 Hz, driven by every tilt,
  turn, move and strike. Its displacement bends every partial by its own amount and sign
  (the bowl's low modes by up to twelve per cent, the rods by a few), damps the bowl when
  it washes over it, and adds a faint gurgle. That is the wail, and it carries on after
  you stop.
- *Bowing* is stick-slip approximated as a sawtooth locked to the rod's current,
  water-bent resonance, with bow scratch that follows speed and a subharmonic groan under
  heavy pressure. Light pressure (or the GHOST face) makes the second partial sing, the
  whistling harmonics players get by bowing near the tip.
- *Striking* is a short noise burst weighted toward the struck rod, or onto the bowl for a
  gong when a marble or an air strike lands on the dome. A marble that rolls across a rod
  strikes that rod; one that hits the bowl also rocks the water the way it was rolling.

Several fingers bow several rods. Faces: WHALE (bowing, the default), STORM (deep water
and random gusts, so it plays itself as a horror bed), GONG (bowl-heavy strikes, longer
decays), GHOST (harmonic bowing), and two more. **RAIN** taps rods at random every tenth of
a second or so, very lightly, so the bowl patters instead of wailing. **DEEP** scales the
whole instrument to a bowl nearly twice the size, which drops every partial and turns the
wail into something much larger and slower. A physical cube sloshes the water when you tilt
it. Put a **reverb** behind it; every recording of the real thing has one. The numerical test in
`tests/waterphone-dsp.test.js` checks the partial ratios, a bow's sustain and release, the
bend under a slosh, that ten hard bows plus dome strikes stay bounded, the faces, and the
cost (about two per cent of real time).

**Planets: the music of the spheres.** Placing the planets block turns the whole disc into
an orrery. The centre dot is the Sun; every planet sits on its own orbit and moves with
its real period (Kepler's ratios are kept exactly: Mercury laps 685 times while Neptune
goes round once), and each carries its real number of moons: Earth 1, Mars 2, Jupiter 95,
Saturn 146 with rings, Uranus 28, Neptune 16, plus Ceres in the asteroid belt and Pluto
with its 5. Sizes and distances are compressed to fit (orbits by a log law, radii by a
square-root law), otherwise Jupiter would be a pixel and Neptune off the table. Turning
the block sets how long a year takes. While the planets are out every other block is
hidden and silent, and the planets play straight to the centre whatever stands beside
their block. The sky says what to do ("Touch a world to hear it", and while the first theme
plays "Touch it again for more"), and a **Back to my
blocks** pill at the bottom of the circle puts the planets away and brings the table back
(so does Escape, or pulling the block off the circle; with a printed block, lift it). No
world begins under the pill, the worlds are drawn over it, and a touch on a world that is
passing over it plays the world. On a phone, where a planet and its
moons lie under one fingertip, the planet has the touch. A block tapped from the tray while the planets are out
sends them back to the tray first. Either way they are seen to go: the sky draws in toward
the Planets button and fades over the table coming back, and the button flashes as it
arrives.

**What each world plays.** Holst died in 1934 and *The Planets* was published in 1921, so
the themes are quoted note for note, cut by a program from two transcriptions of the 1921
score that were reconciled with each other. Each world has several pages. A touch plays
one, about ten seconds that begin at once and land; another touch while it plays carries
on into the next page without a break; a finger held down lets the music unfold; a finger
that only brushes past gets the first few notes. Touched again after a while, a world
begins its next passage from the start, not from the middle of a tune.

| World | Its pages, in order | Loudest |
|---|---|---|
| **Mars** | the five-in-a-bar, on drums, harps and the wood of the bow, with the first theme over it · the climb to the D flat chord · the sliding brass chords · the tenor tuba's call and the trumpets' answer · the hammered ending | -13 dBFS |
| **Venus** | the horn call and the flutes' answer · the rocking chords and falling bells · the solo violin's tune · the same for all the violins | -20 |
| **Mercury** | the darting figure in two keys at once, then the celesta · the little tune on violin and oboe · on flute and celesta | -20 |
| **Jupiter** | the rushing strings and the horns' tune · the big tune (*Thaxted*), all forty bars in ten phrases, to its unfinished end · the striding tune · the round dance | -13 |
| **Saturn** | the two ticking chords and the basses' theme · the slow procession · the bells | -13 |
| **Uranus** | the four-note spell, on brass, tubas and drums · the bassoons' dance · the tubas' tune and the horns' · the march | -13 |
| **Neptune** | the women's two last chords, fading to nothing · the wavering flutes · the celesta's runs · the voices in canon | -24 |
| **Sun, Earth, Ceres, Pluto** | Holst wrote nothing for them: two pages each, new, in his manner. (*Pluto, the Renewer* is by Colin Matthews and in copyright: it is not quoted.) | Sun -13, Earth -18, Ceres -24, Pluto -29 |

Moons sing pieces of their planet's movement: each big one a few notes of the tune in its
own rhythm, the little ones a note each, the next one every time, so a finger drawn
through Saturn's swarm picks out his theme. The rings are Saturn's two chords, a note to a
band. The asteroids are the figure Jupiter's strings rush in with, a note to a rock, on
wood.

Two worlds at once are not a muddle: the newest theme stands in front, and the one before
falls back into the hall, without its chords, and finishes its phrase from there. If the
new one ends first the old one comes forward again. A third sends the oldest home.

**Left alone**, the sky breathes: long, quiet chords of muted strings and far voices. The
harmony is the suite's own, and it comes from the sky: the two worlds standing nearest in
line, seen from the Sun, lend it their chords. A world that passes the top of the circle
lets fall one note. A theme stills the air until it has ended. After two and a half
minutes without a touch the sky comes to rest, and a touch wakes it. Hush, leaving the
sky, and putting the page out of sight stop everything.

**Key and tempo.** In C, the table's key when it is new, the suite is in Holst's own keys.
Turn the key and all of it moves together, the short way (never more than half an octave).
A tuning block retunes it like everything else. The tempi are his, not the table's: the
rest of the table is silent while the sky is out, and Saturn at a dance tempo is not
Saturn.

**On the real table**, where the glass cannot be touched, a printed block set down on a
world is the finger: it plays the world and holds it for as long as it stays, and in God
mode it stands in a world's way. The blocks already lying on the glass when the sky opens
wait until they are moved. (With hands in the air on, a pinch is a touch, as everywhere.)

**The orchestra** is made in the page, not recorded: 23 sections, from ten violins that do
not quite agree with one another to a tam-tam, and ten more for what a collision is made
of, each bounced once into a few short pieces of sound away from the page's own thread,
when the Play shelf is open (32 MB in all). No more than 48
notes sound at once, however many worlds are touched and whatever falls on them; whoever
would be missed least makes room. `tests/spheres.test.js`
holds every note to the score (`tests/planets-score.json`) and every world to its level.

**God mode** (the second face) hands the sky to gravity, and to her hand. Turning to it, or
back, moves nothing: every world goes on from where it is, at the speed it had. That takes
a trick. The sky squeezes its distances (each step outwards is so many *times* farther, or
Neptune would be in the next street) and keeps the true years. Gravity worked out on the
squeezed distances gives other years: Mercury fell to a quarter of its speed and Pluto
went thirty times too fast the moment God mode was turned on. So a world that nobody has
touched keeps to its own clock, and one that has been touched falls by Newton's law.

- **Pull.** At their true masses nobody could see the planets draw one another: Jupiter is
  a thousandth of the Sun. So the world in her hand, or just thrown or struck, weighs as
  much as it looks (Jupiter about a seventh of the Sun). Drag it about and the others lean
  and swing towards it with a bright trail, and the belt bunches up as it goes by. One
  that is only drawn never falls into the Sun, and left alone it drifts home. A hand that
  only rests on a world, to hear its music go on, pulls a quarter as hard after three seconds.
- **Passing by.** Every world bends the path of whatever passes it: a throw that goes by
  Jupiter at two and a half times his radius is turned some thirty degrees, by Earth ten
  or so. The bend comes mostly once it is past, so what she aims at she still hits. A world
  that comes close to another pulls its moons' orbits long and lopsided, and they are round
  again after a minute. Slower and closer still, it takes them: *Jupiter has taken the Moon
  from Earth*. A moon or a rock that drifts slowly by a planet is caught.
- **The edge.** A world thrown out is not put back where it was. It climbs until the Sun has
  stopped it, and falls back on the path it was thrown on: thrown gently it is gone for two
  or three seconds, hurled for eight or nine, and then it comes in faster; thrown out at a
  slant it comes in on another side of the sky. Nearing the Sun it grows a tail. It clears
  the Sun, goes round like a comet, once more out and in if it was thrown hard, and its path
  settles into an orbit of its own, farther out the harder it was thrown. Three times in four
  it also steers between the worlds at rest; the fourth time it may hit one. Turning to ORRERY puts all ten
  back. Only the very hardest throws can lose a world for good, and then one in fourteen
  does, with Neptune's last chords.
- **Moons and rocks** can be taken too. A tap still plays them, and a tap on a world
  moves nothing; a pull takes them away. In the hand they are drawn larger, with the name
  over the finger. Thrown, a rock leaves a crater. A moon let go gently beside another
  planet becomes its moon; let go in the open it goes round the Sun. A world on the loose
  knocks rocks out of the belt and moons off other planets, and so does a printed block
  drawn across the sky of the real table. New rocks drift in after half a minute.
- **A finger** in a planet's path is a wall it bounces off, unless there is something in it.
- **Set down** gently somewhere else, a world goes round there. Turning back to ORRERY
  brings all ten back, each from where it is.

**When worlds meet**, size, speed and angle decide what happens, as they do in the sky
(the rule is Leinhardt and Stewart's, from 2012, with the speeds fitted to a finger):

| The meeting | What happens | What she sees | What stays |
|---|---|---|---|
| slow | the two **merge** | a light where they touch, a wave of white heat, the smaller one smeared round the larger, then a molten ball | one world with both names and a new crust; if they met a little to one side, a **new moon** made of what was thrown up, or a **ring** round a giant |
| fast | the pair **breaks**: the larger lives | the same, and molten drops that fly on round the Sun | the larger, smaller now, with a basin where it was hit |
| very hard | **both are broken up** | a cloud that opens with five to seven molten drops in it, and draws out along the way the two were going | the drops. They clump, and may be a world again |
| at the edge | a **graze**: both go on | a string of beads drawn out between them, one of the two half melted | a gouge |
| a rock, or a small world, into a rocky one | a **crater** | a pinpoint of light, a cone of rock thrown up, glowing drops that fall back | the crater and its bright rays, for good |
| a rock, or a small world, into a giant | it is **swallowed** | a fireball that climbs back out over the edge | a dark bruise, drawn out by the winds and gone in a minute and a half, as on Jupiter in July 1994 |
| into the Sun | it is **gone** | the world drawn long and melting, then a splash and a ripple | a slightly larger Sun |

A world that has melted stays hot for half a minute and only ever cools: white, yellow,
orange, red, then a crust that closes over it plate by plate. Mass and momentum are what
the two brought, and so is size: what the eye sees of the two is added, less a little for
the crush of the greater weight. Two equal worlds make one 37 % wider, Mars makes Earth a
quarter wider, and the order does not matter. (As balls of rock they would add up to 26 %
and 17 %, which looks like nothing.) Debris that flies free feels the Sun and nothing else; debris bound to a
world orbits it or falls back. While it is the event a world is drawn larger, up to three
and a half times, because Earth is nine pixels across on a phone: it swells as it melts
and shrinks again as it cools. The physics keeps its real size, and a finger can take hold
of it anywhere it is seen. What has just been hit, and the cloud when nothing is left, is
kept on a path where it can be watched. The moons of a world that is gone become little
worlds of their own. One flick is one event: a minute after Mars is thrown at Earth at
least six worlds still have their names.

Each meeting is heard as hard and as large as it is seen, and a great one is great because
it is deep, wide and long, not because it is loud. Whatever was playing holds its breath;
the rock cracks; a tone falls out of the floor, from 110 Hz to 33 in a second and a half
for the largest, with a growl above it that a phone can play; the chord Mars ends on comes
up dark; the ground rolls, pebbles scatter to the sides, and the bronze opens last and
takes its time to leave. Each kind has its own share of that:

| The meeting | What is heard |
|---|---|
| a rock on a world | a thud and a spray of pebbles |
| a small world into a rocky one | the thud, a middling fall, the chord cut short, the ground |
| into a giant | no crack at all: it swallows, and a slow wave goes round it from one side to the other |
| a graze | a scrape that tears past from one side to the other, the chord bending down as it goes |
| one breaks | all of it, and the chord swells once more when the molten drops come down |
| both are broken up | the crack, a sixth of a second of nothing, the longest fall there is, and when it has rolled away, glass |
| a merging | not a blow but a swell: two deep tones sliding into one under Mercury's two keys, which melt into Venus's chord |
| into the Sun | the organ's slide from Uranus with a roar rising under it; the light comes with the chord at the end, and the lowest pipe is left standing |
| pieces falling back | pebbles on stone, one handful at a time |

The greatest is no louder than Mars and Jupiter at their own height: its loudest 0.4
seconds are at -13 dBFS, a world broken at -14, a crater or a graze between -20 and -16.5,
a rock between -25 and -20, and no peak is over -1.5. Blows that come on top of one
another are one storm: each makes room for itself by being less, and the music goes down
once and waits until they have done. No two are quite alike. And one meeting is one stroke and its tail: there is no
drumming after it. (Each blow used to be followed by Mars's rhythm on the drums and a
drum for every lump that fell back, and a few flicks made a march of it.) In God mode the
themes leave out their beat as well, Mars's five in a bar above all (and with it his last
page, which is nothing else), and keep their tunes;
and the theme of a world that is gone goes with it.

**Nothing in the sky flashes at anyone.** The light of a collision is drawn no wider than
7.5 % of the screen's short side, nor is a molten world, and no more than two lights begin
within a second, whatever is thrown; when there are more, worlds only glow. (A molten world
hurled right across a tablet once lit a strip 11 % wide as it passed, in five minutes of
wild play: one pass, at 28 % of the area the web's safety rule allows. The whole disc used
to go white, up to eleven times in a second.) With less motion asked for there is no light at all, no debris
and no flight: worlds change colour, cool, and keep their marks. There are never more than
300 grains of debris, 180 on a phone, and a minute and a half after a collision nothing it
added is still moving. `tests/spheres.test.js` holds all of this, the light from the
picture itself.

Now and then a **rocket** leaves Earth for the Moon and plants a flag; a **starship**
leaves for Mars and lands seven times in ten, otherwise it makes a small crater; and
every minute or two a **visitor** from outside drops in, calls at a couple of planets
and leaves. In God mode ships can be grabbed and thrown too, and become tiny bodies
under gravity until they hit something.

**My voice is a block of the screen only.** It has no printed marker and is in neither the
marker list nor the kit, so no printed marker changed its number when it arrived. On the real
table it can be put down from the tray with a pinch, but its recording gesture is a held
finger on glass.

**In the printed kit** the other nine sit on four bodies, grouped by what they are rather than
by what they do: the **theremin and air knob** cube is the theremin's three faces and the air
knob's three, both being a hand in the air; the **marbles and planets** cube is both spheres
moving on the disc; the **mic and hum** cube is your voice; and the conductor shares the
**tempo and conductor** cube with the tempo block, because both set the time. See
[hardware/README.md](../hardware/README.md).

## How the hands are read

For each hand MediaPipe gives 21 landmarks. The instrument uses the palm centre (the mean
of wrist and knuckles), the index fingertip, a pinch (thumb tip to index tip, with
hysteresis, which is also the touch gesture for dragging blocks), an openness measure, and
a **height**. The ring that follows a hand is drawn at the pinch point, midway between
thumb tip and index tip, where the press will land; it closes to a dot as they come
together, and a button under it is outlined before the pinch closes. A pinch dragged beside
a tone or a wobble draws its wave, as a finger does: the tracker reports a hand ten to
fourteen times a second, and a line is a wave by its length and height, however few places it
has. The palm keeps only a faint ring, which grows with the hand's height:

- with the table camera, height is the hand's apparent size relative to its resting size
  (a hand rising toward the camera grows; the resting size is learned per hand and drifts
  slowly, never during a lift);
- at a webcam, height is simply height in the frame.

A **strike** is a fast fall in height followed by a stop: the detector arms when the
downward speed passes a threshold and fires when it drops back, taking the peak speed as
velocity. That one detector serves the drums and the conductor.

## Honest limits

- **The camera in the artifact.** MediaPipe's model files are fetched by the library at
  run time and the artifact sandbox blocks those fetches, so hand tracking works in the
  hosted build (GitHub Pages), not on claude.ai. Touch works everywhere.
- **Latency.** Hand tracking runs at roughly 15–25 frames a second on a phone, so an air
  drum hit lands 50–120 ms after the strike. ON THE GRID hides this musically; FREE is
  honest about it.
- **Two hands, not ten.** MediaPipe is set to two hands. The theremin, drums and harp are
  written for that; a crowd around the table plays with fingers on the glass as before.
- **My voice has met no real microphone yet.** The hold, the trimming, the tuning and the
  five faces are checked with a stand-in microphone that sings one note. A real voice on a
  real tablet has not been tried: the browser's own question, how far the echo canceller keeps
  the table out of a take, and how a tablet's sound changes while its microphone is open.
- **Strikes are vertical.** A sideways swipe is not a hit (it plucks the harp instead). At
  a webcam, a strike is a drop in the frame, so the pad you hit is the one under your hand
  at the bottom of the stroke.
