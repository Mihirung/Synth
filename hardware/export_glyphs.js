#!/usr/bin/env node
/* The resin kit cuts the instrument's own pictures.

   prototype/index.html holds one table of pictograms, PICTO: what the tray shows, what a block wears on the
   table and what the printed marker tiles carry in their corners. This script reads that table out of the page
   and writes hardware/glyphs.json, which make_kit.py cuts in relief. So a block is the same picture on the glass,
   on paper and in resin, and the page is the only place a picture is drawn. (make_kit.py used to carry its own
   polylines, and twelve of them had drifted from the screen.)

     node hardware/export_glyphs.js            write hardware/glyphs.json
     node hardware/export_glyphs.js --check    fail if the file is out of date with the page, or if a picture
                                               cannot be cut at the corner's size
     node hardware/export_glyphs.js --report   one line per picture: what was changed for the relief, what is tight

   Every picture is written twice, each as stroke centre-lines and filled outlines in a unit box (y up) with the
   ink inside the box:
     whole   the page's picture as drawn, curves flattened, stroke a twelfth of the box as on the screen and the
             printed tiles. For a face that carries the picture large.
     corner  the picture for the corner of a code face: a stroke a ninth of the box (1 mm in 9 mm). A relief is
             not a screen. Two ridges nearer than 0.4 mm print as one, so where the screen's picture would fill
             in at that size a rule below changes it. A rule works on the page's own geometry (drop a subpath,
             move one, trim its ends, scale it about a point), so a picture redrawn on the page is redrawn here.
   No dependencies. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const HERE = __dirname, PAGE = path.join(HERE, '..', 'prototype', 'index.html'), OUT = path.join(HERE, 'glyphs.json');

const SCREEN_STROKE = 1 / 12;   // pictoSVG strokes at 2 on a 24 grid
const CORNER_STROKE = 1 / 9;    // 1 mm in a 9 mm box
const BOX_MM = 9;               // the size the corner pictures are judged at
const GAP_MM = 0.4;             // two ridges nearer than this print as one
const FILL_IN_MM2 = 0.1;        // the most a gap may close up before the picture counts as filled in: a notch where two strokes meet at 30 degrees closes about this much
const TOL = { whole: 0.03, corner: 0.09 };   // how far a flattened curve may leave the true one, in grid units (24 to the box)

/* ---- the relief rules: only for the corner, only where the screen's picture would fill in at 1 mm in 9 mm ----
   Each names subpaths by their order in the page's entry ('s2' the third stroked one, 'f0' the first filled one),
   so it belongs to the entry as it was drawn when the rule was written: `drawn` is that entry's fingerprint. When
   the page redraws the picture the check fails until somebody has looked at the rule again (--report prints the
   new fingerprint). */
const RULES = {
  chain:   { drawn: 'd7ca7082', why: 'the two links hook one unit further into each other, so the eye between them stays open',
             steps: [{ do: 'move', of: 's0', dx: 1 }, { do: 'move', of: 's1', dx: -1 }] },
  master:  { drawn: 'fa06546a', why: 'the band under the crown sits lower: at 1 mm it ran into the crown',
             steps: [{ do: 'move', of: 's1', dy: 0.8 }] },
  hum:     { drawn: '24632604', why: 'the head is lifted clear of the shoulders',
             steps: [{ do: 'move', of: 's0', dy: -1 }] },
  conduct: { drawn: 'aa2aea15', why: 'the smaller beat mark is left out and the other stands further off: at 1 mm they joined the tip of the baton',
             steps: [{ do: 'drop', of: 's2' }, { do: 'move', of: 's1', dx: 1.2 }] },
  spheres: { drawn: 'f42a78a8', why: 'the ring is cut short where it goes behind the planet: its two sides were one ridge where it turns',
             steps: [{ do: 'trim', of: 's1', by: 3.2 }] },
  tempo:   { drawn: '63aeaf0a', why: 'the case is a quarter wider, so it stays hollow round the arm',
             steps: [{ do: 'scale', of: 's0', at: [12, 12], kx: 1.25, ky: 1 }] },
  xpress:  { drawn: 'f6a782a6', why: 'the ripple under the fingertip sits lower: at 1 mm it ran into the pad',
             steps: [{ do: 'move', of: 's1', dy: 2 }] },
  harp:    { drawn: '2fd8ff54', why: 'the shortest string is left out: the cell beside it was too small to stay open',
             steps: [{ do: 'drop', of: 's3' }] },
};

/* ---- the page's table ---- */
function pageTable(html){
  const m = html.match(/const OVAL = [^\n]*\nconst PICTO = \{[\s\S]*?\n\};/);
  if(!m) throw new Error('PICTO not found in the page');
  const picto = new Function(m[0] + '\nreturn PICTO;')();
  const tm = html.match(/const TUIO_TYPES = \[([\s\S]*?)\];/);
  if(!tm) throw new Error('TUIO_TYPES not found in the page');
  const later = html.match(/const LATER_TYPES = \[([\s\S]*?)\];/);
  const types = (tm[1] + ',' + (later ? later[1] : '')).match(/'([a-z]+)'/g).map(s => s.slice(1, -1));
  /* the table's fingerprint, the same sum check_kit.py takes without running any script: comments and white space do not count */
  const plain = m[0].split('\n').map(l => l.replace(/\s*\/\/.*$/, '')).join('').replace(/\s+/g, '');
  return { picto, types, hash: crypto.createHash('sha256').update(plain).digest('hex').slice(0, 16) };
}

/* ---- SVG path data to polylines ---- */
function flatten(d, tol){
  const subs = []; let i = 0, cur = null, x = 0, y = 0, x0 = 0, y0 = 0, cx = null, cy = null, cmd = '', prev = '';
  const ws = () => { while(i < d.length && /[\s,]/.test(d[i])) i++; };
  const num = () => { ws(); const m = /^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/.exec(d.slice(i)); if(!m) throw new Error('number expected at ' + i + ' in ' + d); i += m[0].length; return +m[0]; };
  const flag = () => { ws(); const c = d[i++]; if(c !== '0' && c !== '1') throw new Error('flag expected at ' + (i - 1) + ' in ' + d); return +c; };
  const more = () => { ws(); return i < d.length && /[-+.\d]/.test(d[i]); };
  const to = (nx, ny) => { cur.pts.push([nx, ny]); x = nx; y = ny; };
  const cubic = (x1, y1, x2, y2, x3, y3) => {
    const bend = Math.max(Math.hypot(x - 2 * x1 + x2, y - 2 * y1 + y2), Math.hypot(x1 - 2 * x2 + x3, y1 - 2 * y2 + y3));
    const n = Math.max(1, Math.ceil(Math.sqrt(0.75 * bend / tol))), ax = x, ay = y;
    for(let k = 1; k <= n; k++){ const t = k / n, u = 1 - t;
      to(u * u * u * ax + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * ay + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3); }
    cx = x2; cy = y2;
  };
  const arc = (rx, ry, rot, large, sweep, x2, y2) => {   // the end-point form to the centre form, as the SVG specification gives it
    if(rx === 0 || ry === 0 || (x === x2 && y === y2)){ to(x2, y2); return; }
    rx = Math.abs(rx); ry = Math.abs(ry);
    const ph = rot * Math.PI / 180, c = Math.cos(ph), s = Math.sin(ph), dx = (x - x2) / 2, dy = (y - y2) / 2;
    const xp = c * dx + s * dy, yp = -s * dx + c * dy, lam = xp * xp / (rx * rx) + yp * yp / (ry * ry);
    if(lam > 1){ rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
    const q = Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * yp * yp - ry * ry * xp * xp) / (rx * rx * yp * yp + ry * ry * xp * xp))) * (large === sweep ? -1 : 1);
    const cxp = q * rx * yp / ry, cyp = -q * ry * xp / rx, mx = c * cxp - s * cyp + (x + x2) / 2, my = s * cxp + c * cyp + (y + y2) / 2;
    const a0 = Math.atan2((yp - cyp) / ry, (xp - cxp) / rx); let da = Math.atan2((-yp - cyp) / ry, (-xp - cxp) / rx) - a0;
    if(sweep && da < 0) da += 2 * Math.PI; if(!sweep && da > 0) da -= 2 * Math.PI;
    const r = Math.max(rx, ry), n = Math.max(2, Math.ceil(Math.abs(da) / (2 * Math.acos(Math.max(0, 1 - tol / r)))));
    for(let k = 1; k <= n; k++){ const a = a0 + da * k / n, ex = rx * Math.cos(a), ey = ry * Math.sin(a);
      if(k === n) to(x2, y2); else to(c * ex - s * ey + mx, s * ex + c * ey + my); }
  };
  while(true){
    ws(); if(i >= d.length) break;
    if(/[a-zA-Z]/.test(d[i])) cmd = d[i++]; else if(!cmd) throw new Error('command expected in ' + d);
    const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase(), ox = rel ? x : 0, oy = rel ? y : 0;
    if(C === 'Z'){ if(cur){ cur.closed = true; x = x0; y = y0; } cur = null; prev = C; continue; }
    if(C === 'M'){ x = ox + num(); y = oy + num(); x0 = x; y0 = y; cur = { pts: [[x, y]], closed: false }; subs.push(cur); cmd = rel ? 'l' : 'L'; prev = 'M'; continue; }
    if(!cur){ cur = { pts: [[x, y]], closed: false }; subs.push(cur); x0 = x; y0 = y; }   // drawing on after a Z starts again from where the Z returned to
    if(C === 'L') to(ox + num(), oy + num());
    else if(C === 'H') to(ox + num(), y);
    else if(C === 'V') to(x, oy + num());
    else if(C === 'C'){ const a = [num(), num(), num(), num(), num(), num()]; cubic(ox + a[0], oy + a[1], ox + a[2], oy + a[3], ox + a[4], oy + a[5]); }
    else if(C === 'S'){ const a = [num(), num(), num(), num()], sm = prev === 'C' || prev === 'S'; cubic(sm ? 2 * x - cx : x, sm ? 2 * y - cy : y, ox + a[0], oy + a[1], ox + a[2], oy + a[3]); }
    else if(C === 'Q' || C === 'T'){   // a quadratic, raised to the cubic that draws the same curve
      let qx, qy; if(C === 'Q'){ qx = ox + num(); qy = oy + num(); } else { const sm = prev === 'Q' || prev === 'T'; qx = sm ? 2 * x - cx : x; qy = sm ? 2 * y - cy : y; }
      const ex = ox + num(), ey = oy + num(); cubic(x + 2 / 3 * (qx - x), y + 2 / 3 * (qy - y), ex + 2 / 3 * (qx - ex), ey + 2 / 3 * (qy - ey), ex, ey); cx = qx; cy = qy; }
    else if(C === 'A'){ const rx = num(), ry = num(), rot = num(), large = flag(), sweep = flag(); arc(rx, ry, rot, large, sweep, ox + num(), oy + num()); }
    else throw new Error('unknown command ' + cmd + ' in ' + d);
    prev = C;
    if(!more() && i < d.length && !/[a-zA-Z]/.test(d[i])) throw new Error('unexpected ' + d[i] + ' in ' + d);
  }
  for(const s of subs){   // a closed subpath ends where it began, once
    const a = s.pts[0], b = s.pts[s.pts.length - 1];
    if(s.closed && Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-9) s.pts.pop();
  }
  return subs.filter(s => s.pts.length > 1);
}

/* a page entry as geometry on the 24 grid (y down): strokes are polylines (a closed one repeats its first point), fills are outlines */
function geometry(entry, tol){
  const [s, f] = entry.split('|');
  const strokes = flatten(s || '', tol).map(p => p.closed ? p.pts.concat([p.pts[0]]) : p.pts);
  const fills = flatten(f || '', tol).map(p => p.pts);
  return { strokes, fills };
}

const drawnAs = entry => crypto.createHash('sha256').update(entry).digest('hex').slice(0, 8);

/* ---- the rules, applied on the grid ---- */
function applyRule(type, g){
  const rule = RULES[type]; if(!rule) return g;
  const pick = id => { const set = id[0] === 's' ? g.strokes : g.fills, k = +id.slice(1); if(!set[k]) throw new Error(type + ': the rule names ' + id + ', which the page does not have'); return [set, k]; };
  const dead = new Set();
  for(const st of rule.steps){
    const ids = [].concat(st.of);
    for(const id of ids){
      const [set, k] = pick(id);
      if(st.do === 'drop') dead.add(id);
      else if(st.do === 'move') set[k] = set[k].map(([x, y]) => [x + (st.dx || 0), y + (st.dy || 0)]);
      else if(st.do === 'scale') set[k] = set[k].map(([x, y]) => [st.at[0] + (x - st.at[0]) * (st.kx != null ? st.kx : st.k), st.at[1] + (y - st.at[1]) * (st.ky != null ? st.ky : st.k)]);
      else if(st.do === 'trim') set[k] = trim(set[k], st.by);
      else throw new Error(type + ': unknown rule step ' + st.do);
    }
  }
  return { strokes: g.strokes.filter((_, k) => !dead.has('s' + k)), fills: g.fills.filter((_, k) => !dead.has('f' + k)) };
}
/* shorten an open polyline by `by` at each end */
function trim(pts, by){
  const cut = p => { let left = by; p = p.slice();
    while(p.length > 1){ const L = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]);
      if(L > left){ const t = left / L; p[0] = [p[0][0] + (p[1][0] - p[0][0]) * t, p[0][1] + (p[1][1] - p[0][1]) * t]; break; }
      left -= L; p.shift(); }
    return p; };
  return cut(cut(pts).reverse()).reverse();
}

/* ---- into the unit box, y up, the ink (centre-lines plus half a stroke, and the fills) touching its sides ---- */
function boxed(g, stroke){
  const ext = k => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for(const s of g.strokes) for(const [x, y] of s){ x0 = Math.min(x0, k * x - stroke / 2); x1 = Math.max(x1, k * x + stroke / 2); y0 = Math.min(y0, k * y - stroke / 2); y1 = Math.max(y1, k * y + stroke / 2); }
    for(const s of g.fills) for(const [x, y] of s){ x0 = Math.min(x0, k * x); x1 = Math.max(x1, k * x); y0 = Math.min(y0, k * y); y1 = Math.max(y1, k * y); }
    return [x0, x1, y0, y1]; };
  let lo = 0, hi = 1;
  for(let n = 0; n < 60; n++){ const k = (lo + hi) / 2, e = ext(k); if(Math.max(e[1] - e[0], e[3] - e[2]) > 1) hi = k; else lo = k; }
  const k = lo, e = ext(k), ox = 0.5 - (e[0] + e[1]) / 2, oy = 0.5 - (e[2] + e[3]) / 2, r = v => Math.round(v * 1e4) / 1e4;
  const map = s => s.map(([x, y]) => [r(k * x + ox), r(1 - (k * y + oy))]).filter((p, i, a) => !i || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1]);   // no point twice running: the cutter makes a prism of every segment
  const ring = s => { const m = map(s); if(m.length > 1 && m[0][0] === m[m.length - 1][0] && m[0][1] === m[m.length - 1][1]) m.pop(); return m; };
  return { strokes: g.strokes.map(map).filter(s => s.length > 1), fills: g.fills.map(ring).filter(s => s.length > 2), scale: k };
}

/* ---- can it be cut? The picture as ink at 1 mm in 9 mm, on a raster: what closes up when every gap under GAP_MM is filled ---- */
function cutCheck(b, stroke){
  const N = 216, px = BOX_MM / N, half = stroke / 2, rho = GAP_MM / 2 / BOX_MM;   // 24 pixels to the millimetre
  const segs = []; for(const s of b.strokes) for(let k = 0; k + 1 < s.length; k++) segs.push([s[k][0], s[k][1], s[k + 1][0], s[k + 1][1]]);
  const edges = []; for(const s of b.fills) for(let k = 0; k < s.length; k++){ const a = s[k], c = s[(k + 1) % s.length]; edges.push([a[0], a[1], c[0], c[1]]); }
  const dseg = (x, y, q) => { const vx = q[2] - q[0], vy = q[3] - q[1], L = vx * vx + vy * vy; let t = L ? ((x - q[0]) * vx + (y - q[1]) * vy) / L : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(x - q[0] - t * vx, y - q[1] - t * vy); };
  const inside = (x, y) => { for(const s of b.fills){ let w = false; for(let k = 0, j = s.length - 1; k < s.length; j = k++){ const a = s[k], c = s[j]; if((a[1] > y) !== (c[1] > y) && x < (c[0] - a[0]) * (y - a[1]) / (c[1] - a[1]) + a[0]) w = !w; } if(w) return true; } return false; };
  const D = new Float32Array(N * N);   // distance to the ink, 0 inside it
  for(let j = 0; j < N; j++) for(let i = 0; i < N; i++){ const x = (i + 0.5) / N, y = 1 - (j + 0.5) / N; let d = 1e9;
    for(const q of segs) d = Math.min(d, dseg(x, y, q) - half);
    if(edges.length){ if(inside(x, y)) d = 0; else for(const q of edges) d = Math.min(d, dseg(x, y, q)); }
    D[j * N + i] = Math.max(0, d); }
  const ink = new Uint8Array(N * N), fat = new Uint8Array(N * N), closed = new Uint8Array(N * N);
  for(let k = 0; k < N * N; k++){ ink[k] = D[k] <= 0 ? 1 : 0; fat[k] = D[k] <= rho ? 1 : 0; }
  /* closing: fatten by half the gap, then take the same off again. The second disc is a pixel wider than the first, so a straight edge never gains a pixel and what is left over is only what truly closed */
  const R = Math.ceil(rho * N) + 1, disc = []; for(let dj = -R; dj <= R; dj++) for(let di = -R; di <= R; di++) if(Math.hypot(di, dj) <= rho * N + 1) disc.push([di, dj]);
  for(let j = 0; j < N; j++) for(let i = 0; i < N; i++){ if(!fat[j * N + i]) continue; let keep = 1;
    for(const [di, dj] of disc){ const a = i + di, c = j + dj; if(a < 0 || c < 0 || a >= N || c >= N || !fat[c * N + a]){ keep = 0; break; } }
    closed[j * N + i] = keep; }
  /* the patches that closing adds: each is a gap that would fill in */
  const seen = new Uint8Array(N * N), spots = [];
  for(let k0 = 0; k0 < N * N; k0++){ if(seen[k0] || !closed[k0] || ink[k0]) continue;
    const stack = [k0]; seen[k0] = 1; let n = 0, sx = 0, sy = 0;
    while(stack.length){ const k = stack.pop(), i = k % N, j = (k - i) / N; n++; sx += i; sy += j;
      for(const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]){ const a = i + di, c = j + dj, q = c * N + a; if(a < 0 || c < 0 || a >= N || c >= N || seen[q] || !closed[q] || ink[q]) continue; seen[q] = 1; stack.push(q); } }
    spots.push({ mm2: +(n * px * px).toFixed(3), at: [+(sx / n / N).toFixed(2), +(1 - sy / n / N).toFixed(2)] }); }
  spots.sort((a, c) => c.mm2 - a.mm2);
  let area = 0; for(let k = 0; k < N * N; k++) area += ink[k];
  return { spots, worst: spots.length ? spots[0].mm2 : 0, ink: +(area * px * px).toFixed(1) };
}

function build(){
  const { picto, types, hash } = pageTable(fs.readFileSync(PAGE, 'utf8'));
  const glyphs = {}, report = [];
  for(const t of types){
    if(!picto[t]) throw new Error('the page has no picture for ' + t);
    const whole = boxed(geometry(picto[t], TOL.whole), SCREEN_STROKE);
    const plain = geometry(picto[t], TOL.corner), ruled = applyRule(t, geometry(picto[t], TOL.corner));
    const corner = boxed(ruled, CORNER_STROKE), cut = cutCheck(corner, CORNER_STROKE), raw = RULES[t] ? cutCheck(boxed(plain, CORNER_STROKE), CORNER_STROKE) : cut;
    glyphs[t] = { d: picto[t], whole: { strokes: whole.strokes, fills: whole.fills }, corner: Object.assign({ strokes: corner.strokes, fills: corner.fills }, RULES[t] ? { rule: RULES[t].why } : {}) };
    report.push({ type: t, rule: RULES[t] ? RULES[t].why : '', redrawn: RULES[t] && RULES[t].drawn !== drawnAs(picto[t]) ? drawnAs(picto[t]) : '', segs: corner.strokes.reduce((n, s) => n + s.length - 1, 0), fills: corner.fills.length, worst: cut.worst, spots: cut.spots.filter(s => s.mm2 >= FILL_IN_MM2), before: raw.worst });
  }
  const doc = { about: 'Generated by hardware/export_glyphs.js from PICTO in prototype/index.html. Do not edit: change the picture on the page and run the exporter.',
    page: hash, box: 'unit, y up, ink inside', whole: { stroke: +SCREEN_STROKE.toFixed(5) }, corner: { stroke: +CORNER_STROKE.toFixed(5), judgedAtMm: BOX_MM, gapMm: GAP_MM }, glyphs };
  return { text: JSON.stringify(doc).replace(/("[a-z]+":\{"d")/g, '\n$1') + '\n', report };
}

if(require.main === module){
  const { text, report } = build(), arg = process.argv[2] || '';
  const tight = report.filter(r => r.spots.length), redrawn = report.filter(r => r.redrawn);
  if(arg === '--report' || arg === '--check'){
    for(const r of report) if(arg === '--report' || r.spots.length || r.redrawn) console.log((r.type + '        ').slice(0, 9) + (r.segs + ' segments').padStart(13) + (r.fills ? ' ' + r.fills + ' fills' : '        ') + '  closes ' + r.worst.toFixed(3) + ' mm2' + (r.rule ? '  (' + r.before.toFixed(3) + ' as on the screen)  rule: ' + r.rule : '') + (r.spots.length ? '  FILLS IN at ' + r.spots.map(s => s.at.join(',')).join(' ') : '') + (r.redrawn ? '  REDRAWN on the page since its rule was written: it is now ' + r.redrawn : ''));
  }
  if(arg === '--check'){
    const have = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
    if(have !== text){ console.log('FAIL hardware/glyphs.json is out of date with PICTO in the page: run  node hardware/export_glyphs.js  and then  python3 hardware/make_kit.py --bodies'); process.exit(1); }
    if(tight.length){ console.log('FAIL ' + tight.map(r => r.type).join(', ') + ' would fill in at 1 mm in 9 mm: give it a rule in hardware/export_glyphs.js, or redraw it on the page'); process.exit(1); }
    if(redrawn.length){ console.log('FAIL ' + redrawn.map(r => r.type).join(', ') + ' was redrawn on the page since its relief rule was written: look at the rule in hardware/export_glyphs.js again'); process.exit(1); }
    console.log('ok: hardware/glyphs.json is the page\'s ' + report.length + ' pictures, and every one can be cut');
  } else if(arg !== '--report'){
    fs.writeFileSync(OUT, text); console.log('written', OUT, report.length, 'pictures;', tight.length ? 'TIGHT: ' + tight.map(r => r.type).join(', ') : 'every one can be cut' + (redrawn.length ? '; REDRAWN under a rule: ' + redrawn.map(r => r.type).join(', ') : ''));
  }
}
module.exports = { build, pageTable, flatten, geometry, boxed, cutCheck, RULES, SCREEN_STROKE, CORNER_STROKE };
