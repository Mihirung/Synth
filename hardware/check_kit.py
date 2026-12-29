#!/usr/bin/env python3
"""Read every code face of the bodies kit (and of the two dice and the four-face cube of the experimental set) back out
of its mesh, the way the camera and the hand will meet it.

The code: the dots that stand at the face plane (the painted level) are found as clusters of triangles in the face's own
frame, and their positions are read back as a marker id. A face that is mirrored, rotated or mislabelled fails here
before anything is printed.

The picture: the shells that stand in the corners of the face are read back too. They must be the picture of the block
that face is (the instrument's own, from glyphs.json), the same size in every corner, upright toward the corner and not
mirrored, on the face with room to spare and clear of the disc. And glyphs.json must be the page's table as it stands:
a kit cut from an old table is how the resin once drifted from the screen.

Pure Python.   python3 check_kit.py            (every body)      python3 check_kit.py lfo send    (some)"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make_kit as K

TAU = 2 * math.pi
LEVELS = (-0.3, 0.6)                 # a picture's shells: sunk 0.3 into the face, standing 0.6 proud


def decode_face(m, frame, D, relief='deboss'):
    """the id read from the dots on one face: returns (id, heading_ok, detail)"""
    o, u, v, n = frame
    R = D / 2
    level = 0.0                          # deboss: dots and the ring are at the face plane; the field stands 0.6 above
    # every dot is a fan of triangles at the painted level round one vertex: count how often each vertex is used
    count = {}
    for a, b, c in m.tris:
        loc = []
        for p in (a, b, c):
            d = K.sub(p, o)
            loc.append((K._dot(d, u), K._dot(d, v), K._dot(d, n)))
        if all(abs(q[2] - level) < 1e-6 for q in loc):
            for q in loc:
                if math.hypot(q[0], q[1]) < R - 0.5:
                    key = (round(q[0], 4), round(q[1], 4))
                    count[key] = count.get(key, 0) + 1
    dots = [k for k, c in count.items() if c >= 12]
    centre = [d for d in dots if math.hypot(*d) < 0.05 * D]
    head = [d for d in dots if abs(math.hypot(*d) - K.MARK['headR'] * D) < 0.03 * D]
    bits = [d for d in dots if abs(math.hypot(*d) - K.MARK['bitR'] * D) < 0.03 * D]
    if len(centre) != 1 or len(head) != 1:
        return -1, False, 'centre %d head %d bits %d' % (len(centre), len(head), len(bits))
    ha = math.atan2(head[0][1], head[0][0])
    mid = 0
    for bx, by in bits:
        a = (math.atan2(by, bx) - ha)            # relative to the heading, in the face frame (y up)
        s = round((-a % TAU) / (math.pi / 4)) % 8   # the sheet's y is mirrored: slot s sits at -s*45 degrees
        mid |= 1 << s
    return mid, abs(ha) < 1e-6, 'bits %d' % len(bits)


def shells_on(m, frame):
    """the picture shells that stand on one face, each as its corners in the face's frame: [(u, v, height)]"""
    o, u, v, n = frame
    out = []
    for sh in getattr(m, 'shells', []):
        pts = {p for t in sh.tris for p in t}
        loc = [(K._dot(K.sub(p, o), u), K._dot(K.sub(p, o), v), K._dot(K.sub(p, o), n)) for p in pts]
        if all(min(abs(q[2] - z) for z in LEVELS) < 1e-6 for q in loc):
            out.append(loc)
    return out


def inside(x, y, sides, turn, rmax):
    """how far a point is inside a regular polygon with a corner at angle `turn`, `rmax` from the middle (negative: outside)"""
    best = 1e9
    for k in range(sides):
        a = turn + TAU * (k + 0.5) / sides                  # the outward normal of side k
        best = min(best, rmax * math.cos(math.pi / sides) - (x * math.cos(a) + y * math.sin(a)))
    return best


def read_pictures(m, frame, type_, D, sides, turn):
    """the pictures in the corners of one code face against the page's picture of its block: (ok, detail)"""
    o, u, v, n = frame
    if max(abs(a - b) for a, b in zip(K.cross(u, v), n)) > 1e-9:
        return False, 'the face frame is left-handed'
    G = K.GLYPHS[type_]['corner']
    want = [((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) for st in G['strokes'] for a, b in zip(st, st[1:]) if math.dist(a, b) > 1e-9]
    want += [(sum(p[0] for p in f) / len(f), sum(p[1] for p in f) / len(f)) for f in G['fills']]
    shells = shells_on(m, frame)
    if not sides:
        return (not shells), 'no corners, %d shells' % len(shells)
    rmax = max(math.hypot(K._dot(K.sub(p, o), u), K._dot(K.sub(p, o), v)) for t in m.tris for p in t if abs(K._dot(K.sub(p, o), n)) < 1e-6)
    if len(shells) != sides * len(want):
        return False, '%d shells, %d wanted' % (len(shells), sides * len(want))
    sizes, off, edge, clear = [], 0.0, 1e9, 1e9
    for k in range(sides):
        a = turn + TAU * k / sides
        up, right = (math.cos(a), math.sin(a)), (math.sin(a), -math.cos(a))      # seen from outside: 'right' is a quarter turn clockwise from 'up'
        mine = [sh for sh in shells if abs((math.atan2(sum(q[1] for q in sh), sum(q[0] for q in sh)) - a + math.pi) % TAU - math.pi) < math.pi / sides]
        if len(mine) != len(want):
            return False, 'corner %d holds %d shells, %d wanted' % (k, len(mine), len(want))
        lids = [[(q[0] * right[0] + q[1] * right[1], q[0] * up[0] + q[1] * up[1]) for q in sh if abs(q[2] - LEVELS[1]) < 1e-6] for sh in mine]
        xs = [p[0] for lid in lids for p in lid]; ys = [p[1] for lid in lids for p in lid]
        size = max(max(xs) - min(xs), max(ys) - min(ys))                         # the ink touches the sides of its box
        cx, cy = (max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2
        got = [(sum(p[0] for p in lid) / len(lid), sum(p[1] for p in lid) / len(lid)) for lid in lids]
        # a shell's middle is the middle of its segment (or of its outline), and the picture's ink is centred in its box both ways,
        # so every shell must sit where the table puts a segment's middle: a mirrored, turned or foreign picture does not
        for gx, gy in got:
            off = max(off, min(math.hypot(gx - cx - (x - 0.5) * size, gy - cy - (y - 0.5) * size) for x, y in want))
        sizes.append(size)
        for sh in mine:
            for q in sh:
                edge = min(edge, inside(q[0], q[1], sides, turn, rmax)); clear = min(clear, math.hypot(q[0], q[1]) - D / 2)
    detail = '%s %.1f mm, off %.2f, %.1f from the edge, %.1f from the disc' % (type_, sum(sizes) / len(sizes), off, edge, clear)
    ok = off < 0.12 and max(sizes) - min(sizes) < 0.02 and K.SMALLEST - 0.1 <= min(sizes) <= K.BOX + 1e-6 and edge >= K.EDGE - 0.02 and clear >= K.CLEAR - 0.02
    return ok, detail


if __name__ == '__main__':
    want = sys.argv[1:]
    bad = 0; n = 0; pics = 0
    stale = K.pictures_stale()
    print('glyphs.json', 'BAD ' + stale if stale else 'ok: it is the page\'s table (%s), %d pictures' % (K.PICTURES['page'], len(K.GLYPHS)))
    if stale:
        sys.exit(1)
    missing = [t for t in K.TYPES if t not in K.GLYPHS]
    if missing:
        print('BAD no picture for', ' '.join(missing)); bad += 1
    for e in K.KIT:
        if want and e['body'] not in want:
            continue
        m = K.body_of(e)
        D = 60.0 if e['shape'] == 'puck' else 52.0
        sides, turn = {'cube': (4, math.pi / 4), 'to': (6, 0.0), 'puck': (0, 0.0)}[e['shape']]
        closed = all(sh.watertight() and sh.volume() > 0 for sh in getattr(m, 'shells', []))
        for frame, mid in m.faces:
            got, head_ok, info = decode_face(m, frame, D)
            t = K.marker_type(mid)
            pic_ok, pic = read_pictures(m, frame, t, D, sides, turn)
            ok = got == mid and head_ok and pic_ok and closed
            n += 1; pics += 1 if sides and pic_ok else 0
            if not ok:
                bad += 1
            print('%-14s face id %3d  read %3d  %s  %s  picture: %s' % (m.name, mid, got, 'ok ' if ok else 'BAD', info, pic))
        for frame in getattr(m, 'plain', []):                 # a face without a code: the body's picture, large and whole
            t = e['faces'][0][0]; G = K.GLYPHS[t]['whole']
            wanted = sum(1 for st in G['strokes'] for a, b in zip(st, st[1:]) if math.dist(a, b) > 1e-9) + len(G['fills'])
            have = len(shells_on(m, frame))
            if have != wanted:
                bad += 1
            print('%-14s plain face    %s  the %s picture large: %d shells of %d' % (m.name, 'ok ' if have == wanted else 'BAD', t, have, wanted))
    if not want:                                              # the experimental set, as committed: dice 1 and 4, and the cube with four faces of one block
        dice = K.d12_set()
        for m, D, sides, turn in ((dice[0], 54.0, 5, 0.0), (dice[3], 54.0, 5, 0.0), (K.cube('osc'), 52.0, 4, math.pi / 4)):
            closed = all(sh.watertight() and sh.volume() > 0 for sh in m.shells)
            for frame, mid in m.faces:
                got, head_ok, info = decode_face(m, frame, D)
                pic_ok, pic = read_pictures(m, frame, K.marker_type(mid), D, sides, turn)
                ok = got == mid and head_ok and pic_ok and closed
                n += 1; pics += 1 if pic_ok else 0
                if not ok:
                    bad += 1
                print('%-14s face id %3d  read %3d  %s  %s  picture: %s' % (m.name, mid, got, 'ok ' if ok else 'BAD', info, pic))
    print('faces', n, 'pictures read in the corners of', pics, 'bad', bad)
    sys.exit(1 if bad else 0)
