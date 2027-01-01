#!/usr/bin/env python3
"""The Lumatable resin kit: every object as its own sculpted body, its marker in relief on top.

Pure Python, no dependencies. Every mesh is closed and watertight, in millimetres, Z up.

The marker is no longer a sticker in a pocket: the disc field, the id dots and the ring
around the disc are two levels of relief, 0.6 mm apart, so one wipe of paint colours the
code. Two schemes, pick the one that suits how you paint:

  deboss  the dots and the ring outside the disc are sunk. Flood the top with dark paint
          and wipe it flat: paint stays in the pits, the field wipes clean.  (default)
  emboss  the dots and the outer ring stand proud, the field is sunk. Roll or dab dark
          paint over the top: it touches only the raised parts.

Bodies are 70 mm across the top (64 mm for the square family) and 22-30 mm tall, with a flat
top for the marker, a flat bottom with a felt pocket, and sculpted sides that say what the
object is without a word on it: a wave for the oscillator, a coil for loops, a spool for the
recorder, a grille for the mic, a crown of sixteen studs for the sequencer, a funnel for the
filter, steps for the delay, a jagged star for drive, a bell for reverb, a twisted twin for
chorus, blocks for crush, a ring for the ring modulator, a slow wave for the LFO, a tapered
metronome for tempo, and a record for the song. The play tray has a drum, a triangular harp
with strings, a sphere with marble sockets, ripples for hum, a baton, a knurled knob, two
antennae, a bowl with rods, and Saturn.

The bodies kit (--bodies) is the third set: every function of the table on the fewest bodies, read from the
instrument's KIT table. A face is a mode, the turn is the continuous control, the on-screen slider the level.
Cubes carry six faces of one thing (the oscillator's six waves, the delay's six times), truncated octahedra
carry eight (the LFO's four shapes twice, the key's eight scales, eight tunings), and the send is a two-sided
puck. Every code face carries its own block's picture in its corners, and a face without a code (the squares of a
truncated octahedron, the blank faces of a cube) carries the body's picture large.

The pictures are the instrument's own. glyphs.json is written from the page's PICTO table by export_glyphs.js
(node hardware/export_glyphs.js), so a block is the same picture in the tray, on the glass, on a printed tile and
in resin. Nothing is drawn here: change a picture on the page, run the exporter, then this.

Run:  python3 make_kit.py                 writes print/kit/*.stl (deboss)
      python3 make_kit.py --relief emboss --obj --out somewhere
      python3 make_kit.py --only osc,mic  a few bodies
      python3 make_kit.py --cube osc      a 60 mm cube: faces 1-4 of one object in relief, two blank
      python3 make_kit.py --hex key       a hexagonal puck for an advanced object
      python3 make_kit.py --round rec     a plain round puck for any object
      python3 make_kit.py --bodies        the bodies kit, 34 bodies, to print/bodies
      python3 make_kit.py --body lfo,send one or two bodies of it
"""
import math, os, re, sys, json, hashlib, argparse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_parts import Mesh, normal, polygon_radius

HERE = os.path.dirname(os.path.abspath(__file__))
MARK = dict(centre=0.11, headR=0.38, headDot=0.06, bitR=0.24, bitDot=0.045)   # fractions of the disc diameter, as in the instrument
NC = 96          # points round the disc and its rings (3.75 degrees: the 45 degree bit slots and the 22.5 degree sector edges land on the grid)
ND = 24          # points round a dot
N_SIDE = 72      # points round a body (5 degrees)
TAU = 2 * math.pi


def tuio_types():
    """the object list, read from the instrument so the ids stay in step"""
    try:
        html = open(os.path.join(HERE, '..', 'prototype', 'index.html'), encoding='utf-8').read()
        m = re.search(r"const TUIO_TYPES = \[(.*?)\];", html, re.S)
        return re.findall(r"'([a-z]+)'", m.group(1))
    except Exception:
        return ['osc','sampler','seq','filter','delay','mod','lfo','dist','reverb','rec','mic','tempo','chorus','crush',
                'key','tune','env','xpress','steps','euclid','chance','chain','scene','motion','warp','send','space','master','stems',
                'theremin','drums','harp','marbles','hum','conduct','air','water','spheres','song']


TYPES = tuio_types()


def later_types():
    """the kinds added after the first kit was printed: all their faces are numbered after everything else, so that no printed block changes its number"""
    try:
        html = open(os.path.join(HERE, '..', 'prototype', 'index.html'), encoding='utf-8').read()
        return re.findall(r"'([a-z]+)'", re.search(r"const LATER_TYPES = \[(.*?)\];", html, re.S).group(1))
    except Exception:
        return ['wheel', 'beat']


LATER = later_types()


def kit_table():
    """the bodies kit, read from the instrument: [{body, shape, faces:[(type, face)...], theme, twice, name}]. `body` is the file name;
    `name` is what the body is called where a person reads it: its blocks' own names, as the instrument's bodyName() has them"""
    try:
        html = open(os.path.join(HERE, '..', 'prototype', 'index.html'), encoding='utf-8').read()
        block = re.search(r"const KIT = \[(.*?)\n\];", html, re.S).group(1)
        names = dict(re.findall(r"(\w+):\{\s*simple:'[^']*',\s*synth:'([^']*)'\s*\}", re.search(r"const NAMES = \{(.*?)\n\};", html, re.S).group(1)))
    except Exception:
        return []
    out = []
    for line in block.splitlines():
        b = re.search(r"body:'(\w+)',\s*shape:'(\w+)',\s*runs:\[(.*?)\],\s*theme:'([^']*)'(.*)", line)
        if not b:
            continue
        body, shape, runs, theme, rest = b.groups()
        faces = []
        for t, n in re.findall(r"\['(\w+)',(\d+)\]", runs):
            faces += [(t, v) for v in range(int(n))]
        types = [t for t, _ in re.findall(r"\['(\w+)',(\d+)\]", runs)]
        out.append(dict(body=body, shape=shape, faces=faces, theme=theme, twice='twice:true' in rest, name=' and '.join(names.get(t, t) for t in types)))
    return out


KIT = kit_table()
FACES = {}
for _b in KIT:
    for _t, _v in _b['faces']:
        FACES[_t] = max(FACES.get(_t, 0), _v + 1)
EXTRA = [(t, v) for t in TYPES for v in range(4, FACES.get(t, 1))] \
    + [(t, v) for t in LATER for v in range(FACES.get(t, 1))]   # ids from len(TYPES)*4 up, as in the instrument


def marker_id(type_, variant=0):
    """the instrument's marker id: four faces of every type first, the faces beyond four numbered on from there"""
    if variant < 4 and type_ not in LATER:
        return TYPES.index(type_) * 4 + variant
    return len(TYPES) * 4 + EXTRA.index((type_, variant))


def marker_type(mid):
    """the block a marker id belongs to"""
    return EXTRA[mid - len(TYPES) * 4][0] if mid >= len(TYPES) * 4 else TYPES[mid >> 2]


# ---------------------------------------------------------------- outlines
def outline(kind, a, half):
    """distance from the centre to the plan outline along angle a"""
    if kind == 'circle':
        return half
    if kind == 'square':
        return half / max(abs(math.cos(a)), abs(math.sin(a)))
    if kind == 'rsquare':                                   # a superellipse: a square with soft corners
        return half / (abs(math.cos(a))**4 + abs(math.sin(a))**4) ** 0.25
    if kind == 'hex':
        return polygon_radius(a, 6, half)
    if kind == 'oct':
        return polygon_radius(a, 8, half)
    if kind == 'tri':                                       # apothem = half, so the corners reach 2*half
        return min(polygon_radius(a, 3, half), half * 1.9)
    raise ValueError(kind)


# ---------------------------------------------------------------- triangulation helpers
def _unwrap(angles):
    out, prev, add = [], None, 0.0
    for a in angles:
        if prev is not None and a + add < prev - 1e-9:
            add += TAU
        out.append(a + add); prev = a + add
    return out


def strip(tri, A, angA, B, angB, closed=True):
    """triangulate the band between an outer loop A and an inner loop B, both anticlockwise and
    ordered by angle about a common point; angA/angB are their (unwrapped) angles"""
    nA, nB = len(A), len(B)
    if closed:
        i = j = 0
        endA, endB = nA, nB
        nextA = lambda k: angA[(k + 1) % nA] + (TAU if (k + 1) >= nA else 0)
        nextB = lambda k: angB[(k + 1) % nB] + (TAU if (k + 1) >= nB else 0)
        while i < endA or j < endB:
            advanceA = (i < endA) and (j >= endB or nextA(i) <= nextB(j) + 1e-9)
            if advanceA:
                tri(A[i % nA], A[(i + 1) % nA], B[j % nB]); i += 1
            else:
                tri(A[i % nA], B[(j + 1) % nB], B[j % nB]); j += 1
    else:
        i = j = 0
        while i < nA - 1 or j < nB - 1:
            advanceA = (i < nA - 1) and (j >= nB - 1 or angA[i + 1] <= angB[j + 1] + 1e-9)
            if advanceA:
                tri(A[i], A[i + 1], B[j]); i += 1
            else:
                tri(A[i], B[j + 1], B[j]); j += 1


def loop_by_angle(pts2, centre):
    """rotate a closed anticlockwise loop so it starts at its smallest angle about centre; return (loop, unwrapped angles)"""
    ang = [math.atan2(p[1] - centre[1], p[0] - centre[0]) % TAU for p in pts2]
    k = min(range(len(pts2)), key=lambda i: ang[i])
    pts2 = pts2[k:] + pts2[:k]
    ang = _unwrap(ang[k:] + ang[:k])
    return pts2, ang


# ---------------------------------------------------------------- the marker in relief
def marker_face(m, frame, ring_out, D, mid, relief='deboss', depth=0.6, glyph=None, corners=0, corner0=0.0):
    """the top of a body: ring_out is the body's top loop (anticlockwise seen from outside, angles 2*pi*i/len).
    Builds the ring outside the disc (level zO), the disc field (zF) with the id dots (zD), and the walls."""
    o, u, v, n = frame
    P = lambda x, y, z: (o[0] + u[0]*x + v[0]*y + n[0]*z, o[1] + u[1]*x + v[1]*y + n[1]*z, o[2] + u[2]*x + v[2]*y + n[2]*z)
    tri = m.tri
    zO, zF, zD = (0.0, depth, 0.0) if relief == 'deboss' else (0.0, -depth, 0.0)   # the face plane is the outer ring; the field rises (deboss) or sinks (emboss)
    R = D / 2
    r0, r1, r2 = MARK['centre'] * D, 0.17 * D, 0.31 * D
    circ = lambda r, k, z: P(r * math.cos(TAU * k / NC), r * math.sin(TAU * k / NC), z)

    # the region outside the disc, between the body outline and the disc edge
    nO = len(ring_out)
    A = [(pt[0] + n[0]*zO, pt[1] + n[1]*zO, pt[2] + n[2]*zO) for pt in ring_out]   # the body's top loop, at the outer level
    angA = _unwrap([math.atan2(_dot(sub(pt, o), v), _dot(sub(pt, o), u)) % TAU for pt in ring_out])   # its true angles (a loop sampled along its edges is not uniform)
    if angA[0] > 1e-9:                                                              # the loop must start at its smallest angle for the merge
        k = min(range(nO), key=lambda i: angA[i] % TAU)
        A = A[k:] + A[:k]; angA = _unwrap([a % TAU for a in angA[k:] + angA[:k]])
    discO = [circ(R, k, zO) for k in range(NC)]
    angC = [TAU * k / NC for k in range(NC)]
    strip(tri, A, angA, discO, angC)
    # the disc edge wall
    discF = [circ(R, k, zF) for k in range(NC)]
    wall(tri, discF, discO, zF > zO)
    # the field, ring by ring
    c0 = [circ(r0, k, zF) for k in range(NC)]
    c1 = [circ(r1, k, zF) for k in range(NC)]
    c2 = [circ(r2, k, zF) for k in range(NC)]
    for k in range(NC):                                                   # annulus r0..r1
        j = (k + 1) % NC
        tri(c0[k], c1[k], c1[j]); tri(c0[k], c1[j], c0[j])
    # dots, in world coordinates: the image's y is mirrored (the sheet is seen from above)
    dots = []                                                            # (x, y, r)
    dots.append((MARK['headR'] * D, 0.0, MARK['headDot'] * D))
    for s in range(8):
        if (mid >> s) & 1:
            a = s * math.pi / 4
            dots.append((math.cos(a) * MARK['bitR'] * D, -math.sin(a) * MARK['bitR'] * D, MARK['bitDot'] * D))
    def dot_loop(x, y, r, z):
        return [P(x + r * math.cos(TAU * k / ND), y + r * math.sin(TAU * k / ND), z) for k in range(ND)]
    def sector(inner, outer, k0, k1, dot):
        """the field between two arcs (grid steps k0..k1, inclusive) with an optional dot inside"""
        loop = [outer[k % NC] for k in range(k0, k1 + 1)] + [inner[k % NC] for k in range(k1, k0 - 1, -1)]   # anticlockwise: out along the outer arc, back along the inner
        loop2 = [(pt[0] - o[0], pt[1] - o[1]) for pt in loop]           # face-plane coordinates (the face frame is axis-aligned here)
        if dot is None:
            cx = sum(p[0] for p in loop2) / len(loop2); cy = sum(p[1] for p in loop2) / len(loop2)
            c = P(cx, cy, zF)
            for i in range(len(loop)):
                tri(c, loop[i], loop[(i + 1) % len(loop)])
            return
        x, y, r = dot
        L, angL = loop_by_angle(loop, (x, y))
        Dl = dot_loop(x, y, r, zF)
        Dl2, angD = loop_by_angle(Dl, (x, y))
        strip(tri, L, angL, Dl2, angD)
        # the dot's wall and its floor/top
        Dz = dot_loop(x, y, r, zD)
        wall(tri, Dz, Dl, zD > zF)
        cz = P(x, y, zD)
        for i in range(ND):
            tri(cz, Dz[i], Dz[(i + 1) % ND])
    # the bit band r1..r2: eight sectors of 12 grid steps, centred on the slots
    bits = {}
    for s in range(8):
        if (mid >> s) & 1:
            a = s * math.pi / 4
            bits[(8 - s) % 8] = (math.cos(a) * MARK['bitR'] * D, -math.sin(a) * MARK['bitR'] * D, MARK['bitDot'] * D)
    for s in range(8):
        k0, k1 = s * 12 - 6, s * 12 + 6
        sector(c1, c2, k0, k1, bits.get(s))
    # the outer band r2..R: the heading sector and the rest
    sector(c2, discF, -6, 6, dots[0])
    rest_in = [c2[k % NC] for k in range(6, 91)]
    rest_out = [discF[k % NC] for k in range(6, 91)]
    for k in range(len(rest_in) - 1):
        tri(rest_in[k], rest_out[k], rest_out[k + 1]); tri(rest_in[k], rest_out[k + 1], rest_in[k + 1])
    # the centre dot
    c0z = [circ(r0, k, zD) for k in range(NC)]
    wall(tri, c0z, c0, zD > zF)
    cc = P(0, 0, zD)
    for k in range(NC):
        tri(cc, c0z[k], c0z[(k + 1) % NC])
    # the block's picture, in relief in every corner of the face (deboss only: it rises to the field level and wipes clean)
    if glyph in GLYPHS and corners and relief == 'deboss':
        G, stroke = GLYPHS[glyph]['corner'], PICTURES['corner']['stroke']
        rmax = max(math.hypot(pt[0] - o[0], pt[1] - o[1]) for pt in ring_out)
        size, out = corner_box(G, stroke, rmax - R - CLEAR, math.pi / 2 - math.pi / corners)
        if size >= SMALLEST:
            for k in range(corners):
                glyph_shells(m, P, G, stroke, R + CLEAR + out, corner0 + TAU * k / corners, size, -0.3, zF)


def wall(tri, inner_level, outer_level, solid_inside=None):
    """a vertical wall between two rings of the same circle at different levels: `inner_level` is the ring at the
    level of the region inside the circle, `outer_level` at the level outside. With both rings anticlockwise seen
    from +n, (outer_i, outer_j, inner_j) faces away from the solid whichever ring is the higher one: a boss faces
    outward, a pit faces the axis."""
    n = len(inner_level)
    for i in range(n):
        j = (i + 1) % n
        tri(outer_level[i], outer_level[j], inner_level[j]); tri(outer_level[i], inner_level[j], inner_level[i])


# ---------------------------------------------------------------- the pictures: the instrument's own, from glyphs.json
def page_fingerprint():
    """the sum of the page's picture table as it stands (comments and white space do not count), taken the way
    export_glyphs.js takes it; None if the page is not there to read"""
    try:
        html = open(os.path.join(HERE, '..', 'prototype', 'index.html'), encoding='utf-8').read()
        block = re.search(r"const OVAL = [^\n]*\nconst PICTO = \{[\s\S]*?\n\};", html).group(0)
    except Exception:
        return None
    plain = re.sub(r"\s+", '', ''.join(re.sub(r"\s*//.*$", '', line) for line in block.split('\n')))
    return hashlib.sha256(plain.encode('utf-8')).hexdigest()[:16]


def picture_table():
    try:
        return json.load(open(os.path.join(HERE, 'glyphs.json'), encoding='utf-8'))
    except Exception:
        return None


PICTURES = picture_table()
GLYPHS = PICTURES['glyphs'] if PICTURES else {}


def pictures_stale():
    """why the pictures cannot be cut as they are, or '' when glyphs.json is the page's table as it stands"""
    if not PICTURES:
        return 'hardware/glyphs.json is missing: run  node hardware/export_glyphs.js'
    now = page_fingerprint()
    if now is not None and now != PICTURES.get('page'):
        return 'hardware/glyphs.json is out of date with PICTO in prototype/index.html: run  node hardware/export_glyphs.js'
    return ''


CLEAR = 3.5      # mm of dark ring between the disc and a corner picture: what the detector is tried with
EDGE = 0.4       # mm a corner picture keeps from the edges of its face
BOX = 9.0        # mm, the largest corner picture; its stroke is a ninth of its box
SMALLEST = 4.0   # mm: a corner with less room than this stays bare


def corner_box(G, stroke, room, beta):
    """where a picture goes in the corner of a face, and how big: (size of its box in mm, how far the box's middle is
    beyond the circle CLEAR outside the disc). The picture is upright toward the corner and its lowest ink stands on
    that circle, so a wide low picture (a wave, a key) does not waste the room under it. `room` further out along the
    same line is the corner itself, whose two edges close in at the half-angle beta: a point of ink at (x, y) in the
    box, r of the box wide, is (room - (y - low) size) sin(beta) - |x - 1/2| size cos(beta) - r size from the nearer
    edge, and that must be EDGE or more. The box is the largest that allows, BOX at most.
    (The old box was the same for every picture and reached the corner: on a die or a truncated octahedron its far
    side hung over the edges of the face.)"""
    sb, cb = math.sin(beta), math.cos(beta)
    ink = [(x, y, stroke / 2) for st in G['strokes'] for x, y in st] + [(x, y, 0.0) for f in G['fills'] for x, y in f]
    low = min(y - r for x, y, r in ink)
    size = BOX
    for x, y, r in ink:
        size = min(size, (room * sb - EDGE) / ((y - low) * sb + abs(x - 0.5) * cb + r))
    return size, (0.5 - low) * size


def ears(loop):
    """a simple anticlockwise outline as triangles (index triples), by clipping ears: only the outline's own corners
    are used, so a prism's walls meet its lid edge for edge"""
    cr = lambda a, b, c: (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    idx, out = list(range(len(loop))), []
    while len(idx) > 3:
        n, ear = len(idx), 0                                 # if no ear is found (a flat sliver), clip the first corner rather than turn for ever
        for k in range(n):
            i, j, l = idx[k - 1], idx[k], idx[(k + 1) % n]
            a, b, c = loop[i], loop[j], loop[l]
            if cr(a, b, c) <= 1e-12:
                continue                                     # a hollow or flat corner is no ear
            if any(q not in (i, j, l) and cr(a, b, loop[q]) >= 0 and cr(b, c, loop[q]) >= 0 and cr(c, a, loop[q]) >= 0 for q in idx):
                continue                                     # another corner lies inside it
            ear = k; break
        out.append((idx[ear - 1], idx[ear], idx[(ear + 1) % n])); del idx[ear]
    out.append(tuple(idx))
    return out


def prism(m, P, loop, tris, z0, z1):
    """a closed shell: the outline `loop` (anticlockwise, face-plane mm) from z0 up to z1, its lid and floor as `tris`"""
    top = [P(x, y, z1) for x, y in loop]
    bot = [P(x, y, z0) for x, y in loop]
    sh = Mesh()
    for a, b, c in tris:
        sh.tri(top[a], top[b], top[c])                       # the lid, facing +n
        sh.tri(bot[a], bot[c], bot[b])                       # the floor, facing -n
    for i in range(len(loop)):
        j = (i + 1) % len(loop)
        sh.tri(bot[i], bot[j], top[j]); sh.tri(bot[i], top[j], top[i])   # the wall, facing outward
    m.shells.append(sh)


def glyph_shells(m, P, G, stroke, radius, angle, size, z0, z1):
    """a picture in relief: every stroke segment a prism with round ends (so every joint is round), every filled
    outline a prism of its own. They are closed shells kept in m.shells: they overlap the face and one another, and
    the slicer unions them. The picture's box is `size` mm, centred `radius` from the middle of the face along
    `angle`, its 'up' pointing outward. Seen from outside the body it is not mirrored: its 'right' is a quarter turn
    clockwise from its 'up'. (It used to be a quarter turn the other way, which nobody saw while the pictures were
    a wave, a ring and a row of bars. An arrow that goes round, or a curve that falls away to the right, shows it.)"""
    if not hasattr(m, 'shells'):
        m.shells = []
    ca, sa = math.cos(angle), math.sin(angle)
    def T(x, y):
        X = (x - 0.5) * size; Y = (y - 0.5) * size + radius
        return (Y * ca + X * sa, Y * sa - X * ca)
    half = stroke * size / 2
    nc = 4 if half < 0.75 else 6                             # steps round each end: a 1 mm ridge needs few
    for st in G['strokes']:
        pts = [T(x, y) for x, y in st]
        for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
            if math.hypot(x1 - x0, y1 - y0) < 1e-6:
                continue
            base = math.atan2(y1 - y0, x1 - x0)
            loop = [(x1 + half * math.cos(base - math.pi / 2 + math.pi * i / nc), y1 + half * math.sin(base - math.pi / 2 + math.pi * i / nc)) for i in range(nc + 1)]    # round the far end
            loop += [(x0 + half * math.cos(base + math.pi / 2 + math.pi * i / nc), y0 + half * math.sin(base + math.pi / 2 + math.pi * i / nc)) for i in range(nc + 1)]   # and back round the near one
            prism(m, P, loop, [(0, i, i + 1) for i in range(1, len(loop) - 1)], z0, z1)   # it bulges nowhere inward, so a fan from one corner is its lid
    for f in G['fills']:
        loop = [T(x, y) for x, y in f]
        if sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(loop, loop[1:] + loop[:1])) < 0:
            loop.reverse()
        prism(m, P, loop, ears(loop), z0, z1)


# ---------------------------------------------------------------- bodies
def bump(x, c, w):
    return math.exp(-((x - c) / w) ** 2)


def abump(a, c, w):
    """a bump in angle, periodic"""
    d = (a - c + math.pi) % TAU - math.pi
    return math.exp(-(d / w) ** 2)


def body(name, kind, half, height, profile, tex=None, marker=None, relief='deboss', D=56.0, rings=32, steps=(), felt=(30.0, 1.0)):
    """a sculpted body: plan `kind` of half-size `half`, `height` tall; profile(z)->radius scale (1 at the top);
    tex(theta, z)->mm added to the radius; marker id on the flat top; a felt pocket underneath"""
    m = Mesh()
    zs = [height * k / rings for k in range(rings + 1)]
    for z in steps:                                  # a step: two rings at the same height
        zs += [z - 1e-4, z + 1e-4]
    zs = sorted(set(zs))
    ring_list = []
    for zi, z in enumerate(zs):
        s = profile(min(height, max(0.0, z)))
        ring = []
        for i in range(N_SIDE):
            a = TAU * i / N_SIDE
            r = outline(kind, a, half) * s
            if tex is not None and 0.0 < z < height - 1e-6:
                r += tex(a, z) * min(1.0, (height - z) / 1.5) * min(1.0, z / 1.5)   # textures fade out at the top and bottom edges
            ring.append((r * math.cos(a), r * math.sin(a), z))
        ring_list.append(ring)
    for k in range(len(ring_list) - 1):
        lo, hi = ring_list[k], ring_list[k + 1]
        for i in range(N_SIDE):
            j = (i + 1) % N_SIDE
            m.tri(lo[i], lo[j], hi[j]); m.tri(lo[i], hi[j], hi[i])
    # the top: the marker in relief
    top = ring_list[-1]
    marker_face(m, ((0, 0, height), (1, 0, 0), (0, 1, 0), (0, 0, 1)), top, D, marker, relief)
    # the bottom: flat, with a felt pocket, seen from below (flipped winding)
    bot = ring_list[0]
    pr, pd = felt
    pr = min(pr, 0.9 * min(math.hypot(p[0], p[1]) for p in bot))
    fin = [(pr * math.cos(TAU * i / N_SIDE), pr * math.sin(TAU * i / N_SIDE), 0.0) for i in range(N_SIDE)]
    ffl = [(p[0], p[1], pd) for p in fin]
    c = (0.0, 0.0, pd)
    flip = lambda a, b, c_: m.tri(a, c_, b)
    for i in range(N_SIDE):
        j = (i + 1) % N_SIDE
        flip(fin[i], bot[i], bot[j]); flip(fin[i], bot[j], fin[j])        # annulus, facing down
        flip(fin[i], fin[j], ffl[j]); flip(fin[i], ffl[j], ffl[i])        # pocket wall
        flip(c, ffl[i], ffl[j])                                           # pocket floor, facing down
    m.name = name
    return m


def cube(type_, size=60.0, D=52.0, relief='deboss', variants=(0, 1, 2, 3)):
    """a cube with four faces of one object in relief and two blank faces"""
    m, h = Mesh(), size / 2
    frames = [
        ((0, 0, h),  (1, 0, 0), (0, 1, 0), (0, 0, 1)),
        ((0, 0, -h), (0, 1, 0), (1, 0, 0), (0, 0, -1)),
        ((h, 0, 0),  (0, 1, 0), (0, 0, 1), (1, 0, 0)),
        ((-h, 0, 0), (0, 0, 1), (0, 1, 0), (-1, 0, 0)),
        ((0, h, 0),  (0, 0, 1), (1, 0, 0), (0, 1, 0)),
        ((0, -h, 0), (1, 0, 0), (0, 0, 1), (0, -1, 0)),
    ]
    m.faces = []
    for fi, (o, u, v, n) in enumerate(frames):
        P = lambda x, y, z: (o[0] + u[0]*x + v[0]*y + n[0]*z, o[1] + u[1]*x + v[1]*y + n[1]*z, o[2] + u[2]*x + v[2]*y + n[2]*z)
        ring = []
        for i in range(N_SIDE):
            a = TAU * i / N_SIDE
            t = outline('square', a, h)
            ring.append(P(t * math.cos(a), t * math.sin(a), 0))
        if fi < len(variants):
            marker_face_general(m, (o, u, v, n), ring, D, marker_id(type_, variants[fi]), relief, glyph=type_, corners=4, corner0=math.pi / 4)
            m.faces.append(((o, u, v, n), marker_id(type_, variants[fi])))
        else:
            c = P(0, 0, 0)
            for i in range(N_SIDE):
                m.tri(c, ring[i], ring[(i + 1) % N_SIDE])
    m.name = 'cube-60-' + type_
    return m


def blank_face(m, frame, ring, glyph=None, size=0.0):
    """a face with no code: flat, with the body's picture standing 0.6 mm proud in the middle, as the page draws it"""
    o, u, v, n = frame
    for i in range(len(ring)):
        m.tri(o, ring[i], ring[(i + 1) % len(ring)])
    if glyph in GLYPHS and size > 0:
        P = lambda x, y, z: (o[0] + u[0]*x + v[0]*y + n[0]*z, o[1] + u[1]*x + v[1]*y + n[1]*z, o[2] + u[2]*x + v[2]*y + n[2]*z)
        glyph_shells(m, P, GLYPHS[glyph]['whole'], PICTURES['whole']['stroke'], 0.0, math.pi / 2, size, -0.3, 0.6)   # 'up' along +v
        if not hasattr(m, 'plain'):
            m.plain = []
        m.plain.append(frame)


def edge_ring(corners, per_edge):
    """a face outline sampled along its edges (per_edge points each), so two faces sharing an edge share its points"""
    ring = []
    for i in range(len(corners)):
        a, b = corners[i], corners[(i + 1) % len(corners)]
        for k in range(per_edge):
            f = k / per_edge
            ring.append(tuple(a[j] + (b[j] - a[j]) * f for j in range(3)))
    return ring


def cube_faces(name, faces, size=60.0, D=52.0, relief='deboss', glyph=None):
    """a cube: up to six (type, face) codes in relief, in the order top, bottom, +x, -x, +y, -y, each with its own type's
    picture in its corners (a cube that holds two blocks, the marbles and the planets, says which face is which); a face
    without a code is blank with the body's picture (`glyph`) large in the middle. The frames are right-handed with the
    normal outward, so every code and every picture reads correctly when its face is up."""
    m, h = Mesh(), size / 2
    frames = [
        ((0, 0, h),  (1, 0, 0), (0, 1, 0), (0, 0, 1)),
        ((0, 0, -h), (0, 1, 0), (1, 0, 0), (0, 0, -1)),
        ((h, 0, 0),  (0, 1, 0), (0, 0, 1), (1, 0, 0)),
        ((-h, 0, 0), (0, 0, 1), (0, 1, 0), (-1, 0, 0)),
        ((0, h, 0),  (0, 0, 1), (1, 0, 0), (0, 1, 0)),
        ((0, -h, 0), (1, 0, 0), (0, 0, 1), (0, -1, 0)),
    ]
    m.faces = []
    for fi, (o, u, v, n) in enumerate(frames):
        P = lambda x, y, z: (o[0] + u[0]*x + v[0]*y + n[0]*z, o[1] + u[1]*x + v[1]*y + n[1]*z, o[2] + u[2]*x + v[2]*y + n[2]*z)
        ring = []
        for i in range(N_SIDE):
            a = TAU * i / N_SIDE
            t = outline('square', a, h)
            ring.append(P(t * math.cos(a), t * math.sin(a), 0))
        if fi < len(faces):
            mid = marker_id(*faces[fi])
            marker_face_general(m, (o, u, v, n), ring, D, mid, relief, glyph=faces[fi][0], corners=4, corner0=math.pi / 4)
            m.faces.append(((o, u, v, n), mid))
        else:
            blank_face(m, (o, u, v, n), ring, glyph, size * 0.5)
    m.name = name
    return m


def puck2(name, faces, half=35.0, height=16.0, D=60.0, relief='deboss', glyph=None):
    """a two-sided puck: one code on top, its partner underneath, both reading correctly when they are up; eight chevrons
    round the rim, the theme (an arrow) of the send"""
    m = Mesh()
    N = N_SIDE
    tex = lambda a, z: sum(1.1 * abump(a, k * TAU / 8 + 0.04 * abs(z - height / 2), 0.05) for k in range(8)) * min(1.0, (height - z) / 1.5) * min(1.0, z / 1.5)
    rings = []
    zs = [height * k / 8 for k in range(9)]
    for z in zs:
        ring = []
        for i in range(N):
            a = TAU * i / N
            r = half + (tex(a, z) if 0 < z < height else 0.0)
            ring.append((r * math.cos(a), r * math.sin(a), z))
        rings.append(ring)
    for k in range(len(rings) - 1):
        lo, hi = rings[k], rings[k + 1]
        for i in range(N):
            j = (i + 1) % N
            m.tri(lo[i], lo[j], hi[j]); m.tri(lo[i], hi[j], hi[i])
    top, bot = rings[-1], rings[0]
    m.faces = []
    # the top: the world frame
    ft = ((0, 0, height), (1, 0, 0), (0, 1, 0), (0, 0, 1))
    marker_face(m, ft, top, D, marker_id(*faces[0]), relief, glyph=glyph, corners=0)
    m.faces.append((ft, marker_id(*faces[0])))
    # the bottom: seen from below (u = +y, v = +x, n = -z); its loop must be anticlockwise about -z, i.e. clockwise about +z
    fb = ((0, 0, 0), (0, 1, 0), (1, 0, 0), (0, 0, -1))
    lring = [bot[(N // 4 - i) % N] for i in range(N)]        # the same vertices as the wall's bottom ring, in the bottom frame's order
    if len(faces) > 1:
        marker_face_general(m, fb, lring, D, marker_id(*faces[1]), relief, glyph=glyph, corners=0)
        m.faces.append((fb, marker_id(*faces[1])))
    else:
        blank_face(m, fb, lring, glyph, 30.0)
    m.name = name
    return m


def trunc_oct(name, faces, across=88.0, D=52.0, relief='deboss', glyph=None):
    """a truncated octahedron: eight hexagonal faces carry codes (any without a code is blank); the six squares carry the body's
    picture. `across` is the distance between opposite hexagons. Vertices are the permutations of (0, +-1, +-2); a face's
    outline is sampled along its edges so the hexagons and the squares share every edge point."""
    from itertools import permutations
    V = set()
    for p in permutations((0, 1, 2)):
        for sx in (-1, 1):
            for sy in (-1, 1):
                V.add((p[0] * (sx if p[0] else 1), p[1] * (sy if p[1] else 1), p[2] * (sx * sy if p[2] else 1)))
    # the sign trick above is not exhaustive; build the 24 vertices plainly
    V = set()
    for p in permutations((0, 1, 2)):
        for s1 in (-1, 1):
            for s2 in (-1, 1):
                V.add(tuple((s1 if c == 1 else s2 if c == 2 else 1) * c for c in p))
    V = sorted(V)
    assert len(V) == 24, len(V)
    sc = across / (2 * math.sqrt(3))            # a hexagon sits at distance 3/sqrt(3) = sqrt(3) in unit coordinates
    V = [(p[0] * sc, p[1] * sc, p[2] * sc) for p in V]
    hexes = [unit((sx, sy, sz)) for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]
    squares = [(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)]
    PER = 8
    m = Mesh(); m.faces = []
    for fi, n in enumerate(hexes + squares):
        k = 6 if fi < len(hexes) else 4
        pts = sorted(V, key=lambda p: -_dot(n, p))[:k]
        assert max(_dot(n, p) for p in pts) - min(_dot(n, p) for p in pts) < 1e-6, 'face not planar'
        c = tuple(sum(p[j] for p in pts) / k for j in range(3))
        u = unit(sub(pts[0], c)); v = cross(n, u)                   # u toward a vertex; u x v = n
        ang = lambda p: math.atan2(_dot(sub(p, c), v), _dot(sub(p, c), u)) % TAU
        pts.sort(key=ang)                                           # anticlockwise about n
        ring = edge_ring(pts, PER)
        if fi < len(hexes) and fi < len(faces):
            mid = marker_id(*faces[fi])
            marker_face_general(m, (c, u, v, n), ring, D, mid, relief, glyph=faces[fi][0], corners=6, corner0=0.0)
            m.faces.append(((c, u, v, n), mid))
        else:
            side = math.dist(pts[0], pts[1])
            blank_face(m, (c, u, v, n), ring, glyph, side * (0.6 if k == 4 else 0.9))
    m.name = name
    return m


def body_of(entry, relief='deboss'):
    """one body of the bodies kit, from its KIT entry"""
    g = entry['faces'][0][0]                     # the body's own picture, for a face without a code: its first block's
    name = '%s-%s' % (entry['shape'], entry['body'])
    if entry['shape'] == 'cube':
        return cube_faces(name, entry['faces'], relief=relief, glyph=g)
    if entry['shape'] == 'to':
        return trunc_oct(name, entry['faces'], relief=relief, glyph=g)
    if entry['shape'] == 'puck':
        return puck2(name, entry['faces'], relief=relief, glyph=g)
    raise ValueError(entry['shape'])


def marker_face_general(m, frame, ring, D, mid, relief, glyph=None, corners=0, corner0=0.0):
    """marker_face for any face frame: build in a local axis-aligned frame, then map the points"""
    o, u, v, n = frame
    local = Mesh()
    lring = [(_dot(sub(p, o), u), _dot(sub(p, o), v), 0.0) for p in ring]
    marker_face(local, ((0, 0, 0), (1, 0, 0), (0, 1, 0), (0, 0, 1)), lring, D, mid, relief, glyph=glyph, corners=corners, corner0=corner0)
    M = lambda p: tuple(o[k] + u[k]*p[0] + v[k]*p[1] + n[k]*p[2] for k in range(3))
    for a, b, c in local.tris:
        m.tri(M(a), M(b), M(c))
    if getattr(local, 'shells', None):
        if not hasattr(m, 'shells'):
            m.shells = []
        for sh in local.shells:
            g = Mesh(); g.tris = [(M(a), M(b), M(c)) for a, b, c in sh.tris]; m.shells.append(g)


def sub(a, b): return (a[0]-b[0], a[1]-b[1], a[2]-b[2])
def _dot(a, b): return a[0]*b[0] + a[1]*b[1] + a[2]*b[2]


def cross(a, b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
def unit(a): l = math.sqrt(_dot(a, a)) or 1.0; return (a[0]/l, a[1]/l, a[2]/l)


def dodecahedron(types, across=100.0, D=54.0, relief='deboss', name=None):
    """the experimental many-faced body: a regular dodecahedron, twelve pentagonal faces, an object on each
    (a face with no object is left blank). `across` is the distance between opposite faces."""
    phi = (1 + 5 ** 0.5) / 2
    V = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            for sz in (-1, 1):
                V.append((sx, sy, sz))
    for s1 in (-1, 1):
        for s2 in (-1, 1):
            V.append((0, s1 / phi, s2 * phi)); V.append((s1 / phi, s2 * phi, 0)); V.append((s1 * phi, 0, s2 / phi))
    normals = []                                   # the twelve face normals: the vertices of the dual icosahedron
    for s1 in (-1, 1):
        for s2 in (-1, 1):
            normals.append(unit((s1, 0, s2 * phi))); normals.append(unit((0, s1 * phi, s2))); normals.append(unit((s1 * phi, s2, 0)))
    # scale: inradius = across / 2
    n0 = normals[0]
    ri_unit = max(_dot(n0, p) for p in V)
    sc = (across / 2) / ri_unit
    V = [(p[0] * sc, p[1] * sc, p[2] * sc) for p in V]
    m = Mesh(); m.faces = []
    NP = 60                                    # 6 degree steps: twelve per 72 degree edge, symmetric about every edge midpoint
    for fi, n in enumerate(normals):
        dots = sorted(V, key=lambda p: -_dot(n, p))[:5]
        assert max(_dot(n, p) for p in dots) - min(_dot(n, p) for p in dots) < 1e-6, 'face not planar'
        c = tuple(sum(p[k] for p in dots) / 5 for k in range(3))
        u = unit(sub(dots[0], c)); v = cross(n, u)                     # u toward a vertex; u x v = n
        # the five vertices, anticlockwise about n, starting from the one on +u
        ang = lambda p: math.atan2(_dot(sub(p, c), v), _dot(sub(p, c), u)) % TAU
        dots.sort(key=ang)
        apothem = _dot(sub(dots[0], c), u) * math.cos(math.pi / 5)     # circumradius * cos(36)
        ring = []
        for i in range(NP):
            a = TAU * i / NP
            t = polygon_radius(a, 5, apothem)
            ring.append(tuple(c[k] + u[k] * t * math.cos(a) + v[k] * t * math.sin(a) for k in range(3)))
        t = types[fi] if fi < len(types) else None
        if t:
            marker_face_general(m, (c, u, v, n), ring, D, marker_id(t, 0), relief, glyph=t, corners=5)
            m.faces.append(((c, u, v, n), marker_id(t, 0)))
        else:
            for i in range(NP):
                m.tri(c, ring[i], ring[(i + 1) % NP])
    m.name = name or ('d12-' + '-'.join(types[:3]) + ('' if len(types) <= 3 else '-etc'))
    return m


KIT_ORDER = ['osc','sampler','rec','mic','song','water','theremin','drums','harp','marbles','hum','spheres',
             'filter','delay','dist','reverb','chorus','crush','mod','seq','lfo','tempo','conduct','air']


def d12_set(n=6, across=100.0, relief='deboss'):
    """six dice that hold the whole kit three times over: die k carries twelve consecutive objects (in KIT_ORDER,
    which alternates families) starting four along from the die before, so every object sits on three dice"""
    out = []
    for k in range(n):
        types = [KIT_ORDER[(k * 4 + j) % len(KIT_ORDER)] for j in range(12)]
        out.append(dodecahedron(types, across, 54.0, relief, name='d12-set-%d' % (k + 1)))
    return out


def puck(type_, kind='hex', half=35.0, height=18.0, D=60.0, relief='deboss', variant=0):
    m = body('%s-70-%s' % (kind, type_), kind, half, height, lambda z: 1.0, None, marker_id(type_, variant), relief, D, rings=4)
    return m


# ---------------------------------------------------------------- the designs
def flat(z): return 1.0

DESIGNS = {
    # the yellow family: rounded squares
    'osc':     ('rsquare', 33, 26, flat, lambda a, z: 2.4 * bump(z, 13 + 5.0 * math.sin(6 * a), 2.2),                  'a wave runs round it'),
    'sampler': ('rsquare', 33, 26, flat, lambda a, z: -1.8 * bump(((z - 6.5 * a / TAU) % 6.5), 3.25, 1.3),                'a coil: the loop'),
    'rec':     ('rsquare', 33, 26, lambda z: 1 - 0.17 * math.sin(math.pi * z / 26) ** 2, None,                          'a spool'),
    'mic':     ('rsquare', 33, 26, lambda z: 1 + 0.08 * math.sin(math.pi * z / 26), lambda a, z: -1.3 * (math.sin(12 * a) * math.sin(TAU * z / 5.6)) ** 2 * 2, 'a grille of dimples'),
    'song':    ('circle',  35, 9,  flat, lambda a, z: 0.35 * math.sin(90 * a),                                          'a record: thin, milled edge'),
    'water':   ('circle',  35, 28, lambda z: 0.72 + 0.28 * (z / 28) ** 0.6, lambda a, z: sum(2.2 * abump(a, k * TAU / 10, 0.07) for k in range(10)) * (1 if z < 22 else 0), 'a bowl with ten rods'),
    'theremin':('rsquare', 33, 26, flat, lambda a, z: 3.4 * (abump(a, 0, 0.11) + abump(a, math.pi, 0.11)) + 1.6 * abump(a, math.pi / 2, 0.5) * bump(z, 13, 2.0), 'two antennae and a loop'),
    'drums':   ('circle',  35, 26, flat, lambda a, z: 1.8 * (bump(z, 23.5, 1.4) + bump(z, 2.5, 1.4)) + sum(1.6 * abump(a, k * math.pi / 4, 0.07) for k in range(8)), 'a drum with its rods'),
    'harp':    ('tri',     31, 24, flat, lambda a, z: 1.1 * max(0.0, math.sin(30 * a)) ** 0.5,                          'a triangle strung with ribs'),
    'marbles': ('circle',  35, 28, lambda z: 0.62 + 0.38 * math.sqrt(max(0.0, 1 - ((z - 16) / 17) ** 2)), lambda a, z: -sum(1.8 * abump(a, k * TAU / 5 + 0.3, 0.16) * bump(z, 12, 3) for k in range(5)), 'a sphere with marble sockets'),
    'hum':     ('rsquare', 33, 26, flat, lambda a, z: 1.5 * math.sin(TAU * math.hypot(33 * ((a + math.pi) % TAU - math.pi), z - 13) / 7.0), 'ripples from one point'),
    'spheres': ('circle',  35, 28, lambda z: 0.62 + 0.38 * math.sqrt(max(0.0, 1 - ((z - 16) / 17) ** 2)), lambda a, z: 3.0 * bump(z, 12.5, 1.5), 'Saturn'),
    # the green family: round
    'filter':  ('circle',  35, 24, lambda z: 0.7 + 0.3 * (z / 24) ** 1.5, None,                                         'a funnel'),
    'delay':   ('circle',  35, 24, lambda z: 1.0 if z > 16 else 0.86 if z > 8 else 0.72, None,                          'steps: echoes'),
    'dist':    ('circle',  35, 24, flat, lambda a, z: 3.2 * (2 * abs(((10 * a) / TAU) % 1.0 - 0.5) - 0.5),               'a jagged star'),
    'reverb':  ('circle',  35, 26, lambda z: 1 + 0.13 * (1 - z / 26) ** 2.5, None,                                      'a bell'),
    'chorus':  ('circle',  35, 26, flat, lambda a, z: 3.0 * math.sin(2 * a + 1.4 * z / 26 * math.pi),                   'a twisted twin'),
    'crush':   ('oct',     35, 24, flat, lambda a, z: -1.4 * ((int(z / 4.8) + int((a % TAU) / (math.pi / 6))) % 2),      'blocks'),
    'mod':     ('circle',  35, 26, flat, lambda a, z: 3.0 * bump(z, 13, 2.2),                                            'a ring'),
    # the purple family: hexagons
    'seq':     ('hex',     35, 26, flat, lambda a, z: 2.8 * max(0.0, math.cos(16 * a)) ** 6 * (1 if 14 < z < 22 else 0), 'a crown of sixteen studs'),
    'lfo':     ('hex',     35, 26, flat, lambda a, z: 2.6 * bump(z, 13 + 6.0 * math.sin(a), 2.6),                        'one slow wave'),
    'tempo':   ('hex',     35, 26, lambda z: 1.14 - 0.14 * z / 26, lambda a, z: 2.8 * abump(a, 0, 0.14) * (z / 26),      'a tapered metronome with its pendulum'),
    'conduct': ('hex',     35, 26, flat, lambda a, z: 2.6 * abump(a, 0.9 * (z / 26 - 0.5), 0.09),                       'a baton'),
    'air':     ('hex',     35, 22, flat, lambda a, z: 1.3 * abs(math.sin(30 * a)),                                       'a knurled knob'),
}
STEPS = {'delay': (8.0, 16.0)}


def build(name, relief='deboss'):
    kind, half, height, prof, tex, _ = DESIGNS[name]
    return body(name, kind, half, height, prof, tex, marker_id(name, 0), relief, D=56.0 if kind != 'tri' else 52.0, steps=STEPS.get(name, ()))


def write(m, out, obj=False):
    """check the body is closed and every glyph shell is closed, then write them together (the slicer unions them)"""
    shells = getattr(m, 'shells', [])
    ok = m.watertight() and all(sh.watertight() and sh.volume() > 0 for sh in shells)
    vol = m.volume()
    whole = Mesh(); whole.tris = m.tris + [t for sh in shells for t in sh.tris]
    whole.stl(os.path.join(out, m.name + '.stl'), m.name)
    if obj:
        whole.obj(os.path.join(out, m.name + '.obj'), m.name)
    print('%-22s %6d triangles %7.1f cm3  %s  watertight=%s' % (m.name, len(whole.tris), vol / 1000, ('%d glyph shells' % len(shells)) if shells else '', ok))
    assert ok and vol > 0, m.name


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--relief', default='deboss', choices=['deboss', 'emboss'])
    ap.add_argument('--obj', action='store_true')
    ap.add_argument('--out', default='', help='where to write (print/bodies for the bodies kit, print/kit for everything else)')
    ap.add_argument('--only', default='')
    ap.add_argument('--cube', default='')
    ap.add_argument('--hex', default='')
    ap.add_argument('--round', default='')
    ap.add_argument('--d12', default='', help='up to twelve objects for one dodecahedron, e.g. osc,filter,seq')
    ap.add_argument('--d12-set', action='store_true', help='six dodecahedra that hold the whole kit three times over')
    ap.add_argument('--bodies', action='store_true', help='the bodies kit: every function on the fewest bodies (cubes, truncated octahedra, a two-sided puck)')
    ap.add_argument('--body', default='', help='named bodies of the bodies kit, e.g. lfo,send,osc')
    args = ap.parse_args()
    args.out = args.out or os.path.join(HERE, 'print', 'bodies' if args.bodies or args.body else 'kit')
    os.makedirs(args.out, exist_ok=True)
    if (args.bodies or args.body or args.cube or args.d12 or args.d12_set) and pictures_stale():   # a kit cut from an old table is how the resin drifted from the screen
        sys.exit(pictures_stale())
    made = False
    if args.bodies or args.body:
        want = [x for x in args.body.split(',') if x]
        for e in KIT:
            if want and e['body'] not in want:
                continue
            write(body_of(e, args.relief), args.out, args.obj)
        made = True
    for t in [x for x in args.cube.split(',') if x]:
        write(cube(t, relief=args.relief), args.out, args.obj); made = True
    for t in [x for x in args.hex.split(',') if x]:
        write(puck(t, 'hex', relief=args.relief), args.out, args.obj); made = True
    for t in [x for x in args.round.split(',') if x]:
        write(puck(t, 'circle', relief=args.relief), args.out, args.obj); made = True
    if args.d12:
        write(dodecahedron([x for x in args.d12.split(',') if x], relief=args.relief), args.out, args.obj); made = True
    if args.d12_set:
        for d in d12_set(relief=args.relief): write(d, args.out, args.obj)
        made = True
    if not made or args.only:
        names = [x for x in args.only.split(',') if x] or list(DESIGNS)
        for n in names:
            write(build(n, args.relief), args.out, args.obj)
