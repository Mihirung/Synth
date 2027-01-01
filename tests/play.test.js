// Lumatable: the play tray (theremin, air drums, harp, marbles, hum, conductor, air knob)
// by touch and by synthetic hand landmarks.   node tests/play.test.js
let pw; try{ pw = require('playwright'); }catch(e){ pw = require('/opt/node22/lib/node_modules/playwright'); }
const { chromium } = pw;
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SHOTS = path.join(__dirname, 'shots'); fs.mkdirSync(SHOTS, { recursive:true });
const CHROME = process.env.PLAYWRIGHT_CHROMIUM || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
(async()=>{
  const browser = await chromium.launch({ executablePath:CHROME, args:['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'] });
  const page = await browser.newPage({ viewport:{ width:1280, height:800 } });
  const errors = [];
  page.on('pageerror', e=>errors.push('pageerror: '+e.message));
  page.on('console', m=>{ if(m.type()==='error' && !/ERR_CONNECTION|ERR_TUNNEL|mediapipe|hands\.js/.test(m.text())) errors.push(m.type()+': '+m.text()); });
  await page.route('http://localhost/**', route=>{ const u=new URL(route.request().url()); const p=path.join(ROOT,u.pathname);
    if(!fs.existsSync(p)) return route.fulfill({status:404,body:'nope'}); route.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(p)}); });
  await page.goto('http://localhost/prototype/index.html');
  await page.click('#begin'); await page.waitForTimeout(500);
  const results=[]; const check=(n,ok,i)=>results.push((ok?'PASS ':'FAIL ')+n+(i?' · '+i:''));

  // drawer
  await page.click('#playBtn');
  const dr = await page.evaluate(()=>({ play: !$('dock3').hidden && getComputedStyle($('dock3')).display!=='none', n: $('dock3').querySelectorAll('.spawn[data-type]').length, shown:[...$('dock3').querySelectorAll('.spawn[data-type]')].filter(b=>!b.hidden).length, hands:!!$('dock3').querySelector('#handsBtn'), adv: $('dock2').hidden }));
  check('the play shelf holds twelve instruments: ten show (my voice is the tenth) with the hands switch after them, and the conductor and the air knob wait until hands are on', dr.play && dr.n===12 && dr.shown===10 && dr.hands && dr.adv, JSON.stringify(dr));

  // drum kit and touch pads
  const drums = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);
    const d = spawn('drums', CX-0.3*TABLE_R, CY+0.1*TABLE_R); computePatch();
    const kit = Object.fromEntries(Object.entries(audio.drums).map(([k,b])=>{ const x=b.getChannelData(0); let p=0; for(let i=0;i<x.length;i++) p=Math.max(p,Math.abs(x[i])); return [k,+p.toFixed(2)]; }));
    const pads = [[-0.15,0.15],[0.15,0.15],[-0.15,-0.15],[0.15,-0.15]].map(([dx,dy])=>drumPadAt(d, d.x+dx*TABLE_R, d.y+dy*TABLE_R));
    const ev=(type,x,y)=>canvas.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:y,pointerId:5,pointerType:'touch',pressure:0.5,bubbles:true}));
    const t0 = audio.ctx.currentTime;
    ev('pointerdown', d.x+0.15*TABLE_R, d.y+0.15*TABLE_R);            // snare
    ev('pointermove', d.x-0.15*TABLE_R, d.y+0.15*TABLE_R);            // roll onto the kick
    ev('pointerup', d.x-0.15*TABLE_R, d.y+0.15*TABLE_R);
    const hit = d.padFlash.map(t=>t>=t0);
    d.option=3; const toms = [0,1,2,3].map(i=>drumSample(d,i)).join(',');
    d.option=1; drumHit(d, 0, 0.9); const gridT = d.padFlash[0], sd=stepDur(); const onGrid = Math.abs(((gridT-transport.anchor)/sd) - Math.round((gridT-transport.anchor)/sd)) < 1e-3;
    return { kit, pads, hit, toms, onGrid };
  });
  check('drum kit synthesised, pads map to quadrants, touch hits and rolls', Object.values(drums.kit).every(v=>v>0.2) && drums.pads.join()==='0,1,2,3' && drums.hit[0] && drums.hit[1] && !drums.hit[2] && drums.toms==='TOM1,TOM2,TOM3,TOM4' && drums.onGrid, JSON.stringify(drums));

  // harp: strings, a stroke across them, Karplus-Strong decays
  const harp = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);
    const h = spawn('harp', CX+0.45*TABLE_R, CY); computePatch();
    const s = harpStrings(h);
    const ev=(type,x,y)=>canvas.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:y,pointerId:6,pointerType:'touch',pressure:0.5,bubbles:true}));
    const mid = s[Math.floor(s.length/2)];
    const p0 = { x:(mid.x1+mid.x2)/2, y:(mid.y1+mid.y2)/2 };
    ev('pointerdown', p0.x, p0.y-TABLE_R*0.25); ev('pointermove', p0.x, p0.y+TABLE_R*0.25); ev('pointerup', p0.x, p0.y+TABLE_R*0.25);
    const plucked = Object.keys(h.strFlash).length;
    const b = ksBuffer(220, 0), x=b.getChannelData(0); const e=(a,z)=>{ let s=0; for(let i=a;i<z;i++) s+=x[i]*x[i]; return s/(z-a); };
    const head=e(0,4800), tail=e(x.length-4800, x.length);
    const midiUp = s.every((q,i)=>i===0 || q.midi>s[i-1].midi);
    return { n:s.length, plucked, head, tail, midiUp, root: noteName(harpRoot(h)), mute: !h.muted };
  });
  check('harp strings pluck under a stroke; Karplus-Strong rings and decays', harp.n>=9 && harp.plucked>=2 && harp.head>0.01 && harp.tail<harp.head*0.05 && harp.midiUp, JSON.stringify(harp));

  // theremin by touch
  const th = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);
    const t = spawn('theremin', CX-0.2*TABLE_R, CY-0.3*TABLE_R); computePatch();
    const ev=(type,x,y)=>canvas.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:y,pointerId:7,pointerType:'touch',pressure:0.5,bubbles:true}));
    ev('pointerdown', t.x+0.3*TABLE_R, t.y); await new Promise(r=>setTimeout(r,60));
    const a = { active:t.thActive, midi:t.thMidi, f:t.src.frequency.value };
    ev('pointermove', t.x+0.12*TABLE_R, t.y); await new Promise(r=>setTimeout(r,120));
    const b = { midi:t.thMidi, f:t.src.frequency.value };
    ev('pointerup', t.x+0.12*TABLE_R, t.y); await new Promise(r=>setTimeout(r,60));
    t.option=1; ev('pointerdown', t.x+0.3*TABLE_R, t.y); const q = t.thMidi; ev('pointerup', t.x+0.3*TABLE_R, t.y);
    return { a, b, off: !t.thActive, inKey: Number.isInteger(q) && quantMidi(q)===q };
  });
  check('theremin: nearer the puck is higher; lifts off; in-key face quantises', th.a.active && th.b.midi>th.a.midi && th.b.f>th.a.f && th.off && th.inKey, JSON.stringify(th));

  // marbles: flick, rim plucks, hitting an oscillator plays it
  const mb = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);
    const m = spawn('marbles', CX-0.5*TABLE_R, CY+0.3*TABLE_R); const osc = spawn('osc', CX+0.3*TABLE_R, CY-0.2*TABLE_R); computePatch();
    const ev=(type,x,y)=>canvas.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:y,pointerId:8,pointerType:'touch',pressure:0.5,bubbles:true}));
    const ang = Math.atan2(osc.y-m.y, osc.x-m.x), rr=(R_PAD0()+R_PAD1())/2;
    ev('pointerdown', m.x+Math.cos(ang)*rr*0.9, m.y+Math.sin(ang)*rr*0.9); await new Promise(r=>setTimeout(r,40));
    ev('pointermove', m.x+Math.cos(ang)*rr*1.1, m.y+Math.sin(ang)*rr*1.1); ev('pointerup', m.x+Math.cos(ang)*rr*1.1, m.y+Math.sin(ang)*rr*1.1);
    const launched = balls.length;
    const v0 = voiceSeq, f0 = m.flashAt;
    for(let i=0;i<2500 && balls.length && !(voiceSeq>v0 && m.flashAt>f0);i++) ballsTick(0.016);   // until it has done both: the path after the first bounce is not the same every run
    return { launched, oscPlayed: voiceSeq>v0, rimPlucked: m.flashAt>f0, left: balls.length };
  });
  check('marbles launch, tick off the rim (still a tone circle: a note of the key for every place on it) and play the oscillator they hit', mb.launched===1 && mb.oscPlayed && mb.rimPlucked, JSON.stringify(mb));

  // hum: pitch tracking and the synth follows
  const hum = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);
    const h = spawn('hum', CX, CY+0.4*TABLE_R); computePatch();
    const sr = audio.ctx.sampleRate, buf = new Float32Array(2048);
    const fill = f => { for(let i=0;i<2048;i++) buf[i] = 0.3*Math.sin(TAU*f*i/sr) + 0.1*Math.sin(TAU*2*f*i/sr); };
    fill(220); const a = autoCorrelate(buf, sr); fill(330); const b = autoCorrelate(buf, sr);
    for(let i=0;i<2048;i++) buf[i] = (Math.random()-0.5)*0.002; const c = autoCorrelate(buf, sr);
    h.humAn = { getFloatTimeDomainData(x){ x.set(buf); } }; h.humBuf = new Float32Array(2048); h.humState='live';
    fill(261.63); h.option=1; humTick(h); await new Promise(r=>setTimeout(r,80));
    const note = h.humNote, g = h.humG.gain.value, f = h.src.frequency.value;
    h.option=2; humFaces(h); humTick(h); await new Promise(r=>setTimeout(r,60)); const g2 = h.humG2.gain.value, f3 = h.src3.frequency.value;
    return { a:+a.f.toFixed(1), b:+b.f.toFixed(1), quiet:c.f, note, g, f:+f.toFixed(1), g2, f3:+f3.toFixed(1) };
  });
  check('hum: autocorrelation finds 220 and 330 Hz, rejects silence; the synth follows in key and harmonises', Math.abs(hum.a-220)<2 && Math.abs(hum.b-330)<3 && hum.quiet<0 && hum.note===60 && hum.g>0.05 && Math.abs(hum.f-261.6)<2 && hum.g2>0.3 && hum.f3>hum.f, JSON.stringify(hum));

  // synthetic hands: mirror mode
  const hd = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);
    const d = spawn('drums', CX-0.35*TABLE_R, CY+0.2*TABLE_R); const t = spawn('theremin', CX+0.4*TABLE_R, CY-0.35*TABLE_R);
    const c = spawn('conduct', CX+0.55*TABLE_R, CY+0.45*TABLE_R); const flt = spawn('filter', CX, CY-0.55*TABLE_R); flt.angle=0.1*TAU;
    const air = spawn('air', CX+0.18*TABLE_R, CY-0.62*TABLE_R); const harp = spawn('harp', CX-0.1*TABLE_R, CY+0.55*TABLE_R);
    computePatch();
    hands.mode='mirror'; cam.w=640; cam.h=480; hands.list=[]; hands.last=0;
    // a fake clock: software GL makes real frames slow, and the strike detector and conductor read performance.now
    const realNow = performance.now.bind(performance); let fake = realNow(); performance.now = ()=>fake;
    const sleep = ms => { fake += ms; return Promise.resolve(); };
    const mkHand = (px,py,tip) => { const L=[]; for(let k=0;k<21;k++) L.push({x:px,y:py,z:0});
      L[0]={x:px,y:py+0.1,z:0}; L[9]={x:px,y:py,z:0}; L[5]={x:px-0.04,y:py,z:0}; L[13]={x:px+0.04,y:py,z:0}; L[17]={x:px+0.07,y:py+0.02,z:0};
      L[4]={x:px-0.12,y:py,z:0}; L[8]=tip||{x:px+0.05,y:py-0.12,z:0}; L[12]={x:px+0.02,y:py-0.14,z:0}; L[16]={x:px+0.05,y:py-0.13,z:0}; L[20]={x:px+0.08,y:py-0.1,z:0}; return L; };
    const toN = (x,y)=>({ nx: 0.5-(x-CX)/(TABLE_R*2.3), ny: 0.5+(y-CY)/(TABLE_R*2.3) });
    const feed = async(list)=>{ onHands({ multiHandLandmarks:list }); await sleep(30); };
    // 1. strike over the snare pad (SE quadrant of the drums)
    const p = toN(d.x+0.16*TABLE_R, d.y+0.14*TABLE_R);
    const f0 = d.padFlash.slice();
    for(let i=0;i<3;i++) await feed([mkHand(p.nx, p.ny-0.22+i*0.06)]);
    await feed([mkHand(p.nx, p.ny)]); await feed([mkHand(p.nx, p.ny)]); await feed([mkHand(p.nx, p.ny)]);
    const snare = d.padFlash[1]>f0[1], others = d.padFlash.filter((v,i)=>i!==1 && v>f0[i]).length;
    // 2. theremin: a hand at the right of the frame (mirrored: screen right) is pitch; hands gone = silence
    const q = toN(CX+0.6*TABLE_R, CY);
    await feed([mkHand(q.nx, q.ny)]); await feed([mkHand(q.nx, q.ny)]);
    const thOn = t.thActive, thMidi = t.thMidi;
    const q2 = toN(CX-0.6*TABLE_R, CY); await feed([mkHand(q2.nx, q2.ny)]); await feed([mkHand(q2.nx, q2.ny)]);
    const thMidi2 = t.thMidi;
    await feed([]); await feed([]);
    const thOff = !t.thActive;
    // 3. air knob by the filter: a high hand turns it
    const a0 = flt.angle; const r = toN(air.x, air.y);
    for(let i=0;i<8;i++) await feed([mkHand(r.nx, 0.15)]);
    const turned = flt.angle > a0 + 0.3*TAU;
    // 4. harp: the fingertip sweeps across the fan
    const s = harpStrings(harp), mid = s[Math.floor(s.length/2)]; const pm={x:(mid.x1+mid.x2)/2, y:(mid.y1+mid.y2)/2};
    const n1 = toN(pm.x-0.2*TABLE_R, pm.y), n2 = toN(pm.x+0.2*TABLE_R, pm.y);
    const k0 = Object.keys(harp.strFlash).length;
    await feed([mkHand(n1.nx, n1.ny+0.1, {x:n1.nx,y:n1.ny,z:0})]); await feed([mkHand(n2.nx, n2.ny+0.1, {x:n2.nx,y:n2.ny,z:0})]);
    const swept = Object.keys(harp.strFlash).length - k0;
    // 5. the conductor: four strikes about 500 ms apart
    const bpm0 = state.bpm; const cz = toN(CX+0.2*TABLE_R, CY+0.1*TABLE_R); const times=[];
    for(let beat=0; beat<5; beat++){
      for(let i=0;i<3;i++) await feed([mkHand(cz.nx, cz.ny-0.2+i*0.07)]);
      await feed([mkHand(cz.nx, cz.ny+0.01)]); await feed([mkHand(cz.nx, cz.ny+0.01)]); times.push(performance.now());
      await sleep(250);
      for(let i=0;i<3;i++) await feed([mkHand(cz.nx, cz.ny-0.07*i)]);
      await sleep(60);
    }
    const iv=[]; for(let i=1;i<times.length;i++) iv.push(times[i]-times[i-1]);
    const expect = 60000/(iv.reduce((a,b)=>a+b,0)/iv.length);
    hands.mode='off'; hands.list=[]; performance.now = realNow;
    return { snare, others, thOn, thMidi, thMidi2, thOff, turned, a0, angle:flt.angle, swept, bpm0, bpm:state.bpm, felt:c.bpmT, expect, beats:(c.beats||[]).length };
  });
  check('hands: a strike hits the snare, the theremin follows a hand, the air knob turns the filter, a sweep plucks the harp, the conductor sets the tempo',
    hd.snare && hd.others===0 && hd.thOn && hd.thMidi2 < hd.thMidi && hd.thOff && hd.turned && hd.swept>=2 && hd.beats>=4 && Math.abs(hd.felt-hd.expect)<hd.expect*0.25 && Math.abs(hd.bpm-hd.felt)<20, JSON.stringify(hd));

  // ================= marbles: a rolling finger =================
  // Each marble here goes through the page's own ballsTick. What it is asked to sound is noted as the page's functions are called (and passed on, unless DRY).
  await page.evaluate(()=>{
    window.OFM = t => objects.find(o=>o.type===t); window.SLEEP = ms => new Promise(r=>setTimeout(r, ms)); window.DRY = false;
    window.LAY = L => { for(const o of [...objects]) destroyObject(o); balls.length = 0; AUD.length = 0; for(const [t,x,y] of L) spawn(t, CX+x*TABLE_R, CY+y*TABLE_R); computePatch(); growSet(); HEARD.length = 0; };
    window.HEARD = []; for(const n of ['ksPluck','rimTick','drumHit','waterStrike','pluckVoice','voxMono','thereminSet']){ const f = window[n]; window[n] = function(){ HEARD.push({ fn:n, a:[...arguments] }); if(!DRY) return f.apply(this, arguments); }; }
    window.FLICKED = []; { const f = window.launchBall; window.launchBall = function(){ const b = f.apply(this, arguments); FLICKED.push(Object.assign({}, b, { cool:{}, on:{}, trail:[] })); if(FLICKED.length > 60) FLICKED.shift(); return b; }; }   // each marble as it was at the moment it was flicked
    window.WHAT = e => e.fn==='rimTick' ? 'rim' : e.fn==='ksPluck' ? (e.a[0].type==='harp' ? 'string' : 'own') : e.fn==='drumHit' ? 'pad' : e.fn==='waterStrike' ? (e.a[1]>=0 ? 'rod' : 'bowl') : e.fn==='thereminSet' ? 'glow' : 'note';
    // one marble put `back` px short of a place and sent across it at v table radii a second, in steps of a 120th of a second
    window.SHOOT = (m, x, y, ux, uy, v, back) => { balls.length = 0; const b = launchBall(m, ux, uy, 1); b.x = x-ux*back; b.y = y-uy*back; b.vx = ux*v*TABLE_R; b.vy = uy*v*TABLE_R; b.born = performance.now()-1000;
      const n = Math.max(2, Math.ceil(2*back/(v*TABLE_R/120))); for(let i=0;i<n;i++) ballsTick(1/120); const out = { x:b.x, y:b.y, vx:b.vx, vy:b.vy, life:b.life }; balls.length = 0; return out; };
    window.LINE = (q, kind, k) => { const z = (kind==='string' ? harpStrings(q) : waterRods(q))[k], L = Math.hypot(z.x2-z.x1, z.y2-z.y1); return { x:z.x1+(z.x2-z.x1)*0.6, y:z.y1+(z.y2-z.y1)*0.6, px:-(z.y2-z.y1)/L, py:(z.x2-z.x1)/L, z }; };
    window.ACROSS = (m, q, kind, k, v, dir) => { dir = dir||1;
      if(kind==='string' || kind==='rod'){ const c = LINE(q, kind, k); return SHOOT(m, c.x, c.y, c.px*dir, c.py*dir, v, 3); }
      if(kind==='pad'){ const a = [Math.PI*0.75, Math.PI*0.25, -Math.PI*0.75, -Math.PI*0.25][k], r1 = drumPadR(); return SHOOT(m, q.x+Math.cos(a)*r1, q.y+Math.sin(a)*r1, -Math.cos(a), -Math.sin(a), v, 14); }
      const R = R_BODY()+8*S; return SHOOT(m, q.x+Math.cos(k)*R, q.y+Math.sin(k)*R, -Math.cos(k), -Math.sin(k), v, 6); };   // a body: k is the side it comes from
    window.RIMHIT = (m, a, v) => SHOOT(m, CX+Math.cos(a)*(TABLE_R-6*S), CY+Math.sin(a)*(TABLE_R-6*S), Math.cos(a), Math.sin(a), v, 10*S);
    // the speakers, sample for sample, taken on the sound's own thread: the peak and the loudest 400 ms in dBFS
    window.TAPE = () => { const blocks = []; const tap = pcmTap(audio.outEnd, (t0, d)=>blocks.push(new Float32Array(d))); return { stop(){ tap.stop(); let n = 0; for(const b of blocks) n += b.length; const a = new Float32Array(n); let k = 0; for(const b of blocks){ a.set(b, k); k += b.length; }
      const sr = audio.ctx.sampleRate, w = Math.floor(sr*0.4); let pk = 0, at = 0, best = 0, acc = 0; for(let i=0;i<a.length;i++){ const x = Math.abs(a[i]); if(x > pk){ pk = x; at = i; } acc += x*x; if(i>=w) acc -= a[i-w]*a[i-w]; if(i>=w-1 && acc>best) best = acc; }
      const db = x => +(20*Math.log10(Math.max(1e-9, x))).toFixed(1), part = (from, len) => { let s = 0, c = 0; for(let i=at+Math.floor(sr*from); i<at+Math.floor(sr*(from+len)) && i<a.length; i++){ s += a[i]*a[i]; c++; } return c ? Math.sqrt(s/c) : 0; };
      return { pk:db(pk), loud:db(Math.sqrt(best/w)), tail:+(db(part(0.25, 0.1))-db(part(0, 0.05))).toFixed(1), buf:a }; } }; };
    window.NOTE = async (fire, ms) => { const tp = TAPE(); await SLEEP(160); fire(); await SLEEP(ms||760); const r = tp.stop(); delete r.buf; return r; };
    window.MEAN = L => ({ pk:+(L.reduce((s,x)=>s+x.pk,0)/L.length).toFixed(1), loud:+(L.reduce((s,x)=>s+x.loud,0)/L.length).toFixed(1) });
    // a marble's whole life on stepped clocks (the page's and the sound's), nothing sounded: what it played and when, how far it went
    window.LIFE = (b, secs) => { const real = performance.now.bind(performance), t0 = audio.ctx.currentTime; let clk = real(); const c0 = clk; performance.now = () => clk; Object.defineProperty(audio.ctx, 'currentTime', { get:()=>t0+(clk-c0)/1000, configurable:true });
      const dry = DRY; DRY = true; HEARD.length = 0; balls.length = 0; b.born = clk; balls.push(b); const ev = []; let path = 0, near = 1e9, px = b.x, py = b.y, n0 = 0; const lives = b.life;
      try{ for(let i=0;i<60*(secs||45) && balls.length;i++){ clk += 1000/60; ballsTick(1/60); path += Math.hypot(b.x-px, b.y-py); px = b.x; py = b.y; near = Math.min(near, Math.hypot(b.x-CX, b.y-CY)); for(;n0<HEARD.length;n0++) ev.push({ t:+((clk-c0)/1000).toFixed(2), k:WHAT(HEARD[n0]), o:HEARD[n0].a[0] && HEARD[n0].a[0].type }); } }
      finally{ performance.now = real; delete audio.ctx.currentTime; DRY = dry; balls.length = 0; HEARD.length = 0; for(const o of objects){ if(o.strFlash) o.strFlash = []; if(o.rodFlash) o.rodFlash = []; if(o.padFlash) o.padFlash = [-9,-9,-9,-9]; o.domeFlash = -9; } }
      return { ev, secs:+((clk-c0)/1000).toFixed(1), widths:+(path/TABLE_R/2).toFixed(2), near:+(near/TABLE_R).toFixed(2), lives, left:b.life }; };
  });
  check('the sound is taken on its own thread (the tape the levels below are read from)', await page.evaluate(()=>!!audio.tapReady));

  // a string crossed is that string plucked, and no other, in either direction
  const st1 = await page.evaluate(async()=>{ LAY([['marbles',-0.5,-0.3],['harp',0.2,0.0]]); const m = OFM('marbles'), h = OFM('harp'), st = harpStrings(h), out = [];
    for(const k of [0, 1, Math.floor(st.length/2), st.length-2, st.length-1]) for(const dir of [1, -1]){ await SLEEP(90); HEARD.length = 0; const t0 = audio.ctx.currentTime; ACROSS(m, h, 'string', k, 0.8, dir);
      const got = HEARD.filter(e=>WHAT(e)==='string'); out.push({ k, dir, n:HEARD.length, strings:got.map(e=>st.findIndex(s=>Math.abs(pitchHz(s.midi)-e.a[1]) < 0.01)), face:got.every(e=>e.a[2]===h.option%6), lit:Object.keys(h.strFlash).filter(i=>h.strFlash[i] >= t0).map(Number), hint:!h.used }); }
    return { n:st.length, out }; });
  check('a marble sent across string k plucks string k and only k, from either side, and that string flashes as it does under a finger (a marble used to roll across the strings in silence, and pluck one by chance only when it struck the block itself)',
    st1.out.length===10 && st1.out.every(r=>r.n===1 && r.strings.length===1 && r.strings[0]===r.k && r.face && r.lit.length===1 && r.lit[0]===r.k && r.hint), st1.out.map(r=>`${r.k}${r.dir>0?'+':'-'}:${r.strings.join()}/${r.lit.join()}`).join(' '));

  // rolled across the whole fan it is a glissando in the order it crosses them; a fast marble on a slow frame jumps none
  const gl = await page.evaluate(async()=>{ LAY([['marbles',-0.5,-0.3],['harp',0.2,0.0]]); const m = OFM('marbles'), h = OFM('harp'), st = harpStrings(h); await SLEEP(100);
    const cross = (ax,ay,bx,by,s) => { const rx=bx-ax, ry=by-ay, sx=s.x2-s.x1, sy=s.y2-s.y1, den=rx*sy-ry*sx; if(!den) return -1; const u=((s.x1-ax)*sy-(s.y1-ay)*sx)/den, v=((s.x1-ax)*ry-(s.y1-ay)*rx)/den; return u>=0 && u<=1 && v>=0 && v<=1 ? u : -1; };
    const len = Math.hypot(st[0].x2-st[0].x1, st[0].y2-st[0].y1), rho = R_ARC1()+6*S+len*0.35, x = h.x+rho, y0 = h.y-TABLE_R*0.5, y1 = h.y+TABLE_R*0.5;
    const want = st.map(s=>({ k:s.k, u:cross(x, y0, x, y1, s) })).filter(z=>z.u>=0).sort((a,b)=>a.u-b.u).map(z=>z.k);
    const roll = async (v, dt) => { await SLEEP(120); HEARD.length = 0; balls.length = 0; const b = launchBall(m, 0, 1, 1); b.x = x; b.y = y0; b.vx = 0; b.vy = v*TABLE_R; b.born = performance.now()-1000; const ticks = [];
      for(let i=0;i<400 && b.y < y1 && balls.length;i++){ const n0 = HEARD.length; ballsTick(dt); b.vy = v*TABLE_R; const mine = HEARD.slice(n0).filter(e=>WHAT(e)==='string'); if(mine.length) ticks.push(mine.map(e=>e.a[4])); }
      balls.length = 0; const got = HEARD.filter(e=>WHAT(e)==='string').map(e=>st.findIndex(s=>Math.abs(pitchHz(s.midi)-e.a[1]) < 0.01));
      return { got, most:Math.max(0, ...ticks.map(t=>t.length)), rising:ticks.every(t=>t.every((x,i)=>i===0 || x > t[i-1])), spread:Math.max(0, ...ticks.map(t=>t[t.length-1]-t[0])) }; };
    const slow = await roll(1.2, 1/60), fast = await roll(2.6, 0.1); return { want, slow, fast, stepPx:Math.round(2.6*TABLE_R*0.1), gapPx:Math.round(rho*0.36) }; });
  check('a marble that rolls across the fan plucks every string on its way, once each, in the order it crosses them: a glissando', gl.want.length>=5 && gl.slow.got.join()===gl.want.join(), `strings ${gl.want.join(' ')} on the way, plucked ${gl.slow.got.join(' ')}`);
  check('a fast marble does not jump a string: at its top speed on a frame a tenth of a second long it moves further in one step than the strings stand apart, and still plucks every one it crossed, in order, each at the moment it was crossed (a block\'s body could be passed clean through on such a frame)',
    gl.fast.got.join()===gl.want.join() && gl.fast.most>=2 && gl.fast.rising && gl.fast.spread > 0.02 && gl.stepPx > gl.gapPx, `one step ${gl.stepPx} px, strings about ${gl.gapPx} px apart; plucked ${gl.fast.got.join(' ')}; up to ${gl.fast.most} in one step, ${Math.round(gl.fast.spread*1000)} ms from first to last`);

  // a waterphone: a rod crossed is that rod struck; the bowl struck sloshes the water the way the marble was going
  const wt = await page.evaluate(async()=>{ LAY([['marbles',-0.5,-0.45],['water',0.1,0.05]]); const m = OFM('marbles'), w = OFM('water'), out = { rods:[], bowl:[] }; for(let i=0;i<60 && !w.ana;i++) await SLEEP(100);
    for(const k of [0, 3, 5, 8]) for(const dir of [1, -1]){ await SLEEP(110); HEARD.length = 0; const t0 = audio.ctx.currentTime; ACROSS(m, w, 'rod', k, 0.8, dir); const got = HEARD.filter(e=>e.fn==='waterStrike');
      out.rods.push({ k, n:HEARD.length, rods:got.map(e=>e.a[1]), lit:Object.keys(w.rodFlash).filter(i=>w.rodFlash[i] >= t0).map(Number), hint:!w.used }); }
    for(const [side, name] of [[Math.PI, 'rolling right'], [0, 'rolling left']]){ await SLEEP(140); w.wsV = 0; w.wsS = 0; HEARD.length = 0; const t0 = audio.ctx.currentTime, r = ACROSS(m, w, 'body', side, 0.8), got = HEARD.filter(e=>e.fn==='waterStrike');
      out.bowl.push({ name, rods:got.map(e=>e.a[1]), slosh:+w.wsV.toFixed(2), dome:w.domeFlash >= t0, bounced:Math.sign(r.vx)===(side ? 1 : -1)*-1, hint:!w.used }); }
    return out; });
  check('a marble sent across rod k strikes rod k and no other, from either side, and the rod flashes', wt.rods.length===8 && wt.rods.every(r=>r.n===1 && r.rods.join()===String(r.k) && r.lit.join()===String(r.k) && r.hint), wt.rods.map(r=>`${r.k}:${r.rods.join()}/${r.lit.join()}`).join(' '));
  check('a marble that hits the waterphone\'s bowl strikes the bowl, bounces off, and sets the water sloshing the way it was going: to the right when it was rolling right, to the left when left (the bowl or a rod used to be struck by chance, and the water went either way)',
    wt.bowl.length===2 && wt.bowl.every(b=>b.rods.join()==='-1' && b.dome && b.bounced && b.hint) && wt.bowl[0].slosh > 0.2 && wt.bowl[1].slosh < -0.2, JSON.stringify(wt.bowl));

  // drums: a pad is hit as the marble comes onto it, once each time
  const pd = await page.evaluate(async()=>{ LAY([['marbles',-0.6,-0.5],['drums',0.05,0.05]]); const m = OFM('marbles'), d = OFM('drums'), out = { onto:[] }, r0 = R_ARC1()+4, r1 = drumPadR(), mid = (r0+r1)/2;
    for(const k of [0,1,2,3]){ await SLEEP(80); HEARD.length = 0; ACROSS(m, d, 'pad', k, 0.6); out.onto.push({ k, pads:HEARD.filter(e=>e.fn==='drumHit').map(e=>e.a[1]), n:HEARD.length, hint:!d.used }); }
    // one marble: onto pad 1 (lower right), along it, round onto pad 0 (lower left), out past the kit and back in
    await SLEEP(120); HEARD.length = 0; balls.length = 0; const b = launchBall(m, 1, 0, 1), a = Math.PI*0.25, sp = 0.5*TABLE_R, go = (ux, uy, until) => { const ul = Math.hypot(ux, uy); b.vx = ux/ul*sp; b.vy = uy/ul*sp; for(let i=0;i<4000 && !until();i++){ ballsTick(1/240); const s = Math.hypot(b.vx, b.vy)||1; b.vx *= sp/s; b.vy *= sp/s; } return HEARD.filter(e=>e.fn==='drumHit').map(e=>e.a[1]).join(''); };
    b.x = d.x+Math.cos(a)*(r1+16); b.y = d.y+Math.sin(a)*(r1+16); b.born = performance.now()-1000;
    out.came = go(-Math.cos(a), -Math.sin(a), ()=>Math.hypot(b.x-d.x, b.y-d.y) < mid);
    out.stayed = go(-1, 0.4, ()=>b.x < d.x+12);                                   // rolling on along the same pad
    out.next = go(-1, 0, ()=>b.x < d.x-mid*0.6);                                     // over the line onto the pad beside it
    out.left = go(-0.7, 0.7, ()=>Math.hypot(b.x-d.x, b.y-d.y) > r1+20);              // off the kit
    await SLEEP(80); out.back = go(0.7, -0.7, ()=>Math.hypot(b.x-d.x, b.y-d.y) < mid); balls.length = 0; return out; });
  check('a marble that rolls onto pad k hits pad k, and no other', pd.onto.every(r=>r.pads.join()===String(r.k) && r.n===1 && r.hint), pd.onto.map(r=>r.k+':'+r.pads.join()).join(' '));
  check('a pad is hit once each time a marble comes onto it: once as it rolls on, not again while it rolls along the pad, once for the next pad as it crosses onto it, and again when it has left the kit and come back',
    pd.came==='1' && pd.stayed==='1' && pd.next==='10' && pd.left==='10' && pd.back==='100', `on: ${pd.came} · along it: ${pd.stayed} · onto the next: ${pd.next} · off the kit: ${pd.left} · back: ${pd.back}`);

  // a theremin's glow and an open little piano: the other things on the glass a finger plays
  const th2 = await page.evaluate(async()=>{ LAY([['marbles',-0.6,-0.5],['theremin',0.1,0.0]]); const m = OFM('marbles'), t = OFM('theremin'), f = thereminField(), out = { field:Math.round(f) }; await SLEEP(100); HEARD.length = 0;
    balls.length = 0; const b = launchBall(m, 1, 0, 1); b.x = t.x-f-20; b.y = t.y-f*0.55; b.vx = 0.7*TABLE_R; b.vy = 0; b.born = performance.now()-1000; const seen = [];
    for(let i=0;i<600 && b.x < t.x+f+20;i++){ ballsTick(1/120); b.vx = 0.7*TABLE_R; b.vy = 0; seen.push({ x:b.x-t.x, on:t.thActive, midi:t.thActive ? t.thMidi : null }); }
    const inside = seen.filter(s=>Math.hypot(s.x, f*0.55) <= f-2), outside = seen.filter(s=>Math.hypot(s.x, f*0.55) > f+2), mids = inside.map(s=>s.midi), top = mids.indexOf(Math.max(...mids));
    out.sang = inside.length > 10 && inside.every(s=>s.on); out.quiet = outside.length > 4 && outside.slice(-3).every(s=>!s.on) && !outside[0].on; out.rose = mids[top] > mids[0]+2 && mids[top] > mids[mids.length-1]+2 && Math.abs(inside[top].x) < f*0.15;
    out.finger = (()=>{ b.x = t.x-f*0.5; b.y = t.y-f*0.55; b.vx = b.vy = 30*S; if(!balls.includes(b)) balls.push(b); t.thTouch = true; thereminSet(t, 0.9, null); const hi = t.thMidi; ballsTick(1/120); const kept = t.thMidi===hi && !t.thBall; t.thTouch = false; thereminSet(t, null); return kept; })();
    ballsTick(1/120); const again = t.thActive && t.thBall; balls.length = 0; ballsTick(1/120); out.let = again && !t.thActive; out.hint = !t.used; return out; });
  check('a marble rolling through a theremin\'s glow is a finger sliding there: the theremin sings while the marble is in the glow, highest where it passes nearest the block, and is silent again once it has left; a finger in the glow keeps the theremin to itself, and a marble that comes to rest in the glow leaves it silent',
    th2.sang && th2.quiet && th2.rose && th2.finger && th2.let && th2.hint, JSON.stringify(th2));
  const pn = await page.evaluate(async()=>{ LAY([['marbles',-0.6,-0.5],['osc',0.0,0.0]]); const m = OFM('marbles'), o = OFM('osc'); o.piano = true; await SLEEP(150); const keys = pianoKeys(o), a0 = o.angle, out = { n:keys.length, got:[] };
    for(const i of [0, 2, keys.length-1]){ await SLEEP(60); HEARD.length = 0; const p = pianoKeyPos(o, i), G = pianoGeo(o), ux = (o.x-p.x)/Math.hypot(o.x-p.x, o.y-p.y), uy = (o.y-p.y)/Math.hypot(o.x-p.x, o.y-p.y), back = (G.r1-G.r0)/2+10;   // from outside the keys, inwards onto the middle of key i
      balls.length = 0; const b = launchBall(m, ux, uy, 1); b.x = p.x-ux*back; b.y = p.y-uy*back; b.vx = ux*0.5*TABLE_R; b.vy = uy*0.5*TABLE_R; b.born = performance.now()-1000; for(let k=0;k<200 && Math.hypot(b.x-p.x, b.y-p.y) > 3;k++) ballsTick(1/240); balls.length = 0;
      const notes = HEARD.filter(e=>e.fn==='pluckVoice'); out.got.push({ i, want:keys[i], notes:notes.map(e=>e.a[1]), lit:o.keyHit ? o.keyHit.i : -1 }); }
    out.same = o.angle===a0; o.piano = false; return out; });
  check('a marble that rolls onto a key of an open little piano sounds that key and lights it; the block stays on the note the child left it on (a finger on a key moves the block to that note: a marble only plays)',
    pn.n>=5 && pn.got.every(g=>g.notes.length===1 && g.notes[0]===g.want && g.lit===g.i) && pn.same, pn.got.map(g=>`key ${g.i}: ${g.notes.join()} (${g.want})`).join(' · '));

  // a marble plays; it never edits
  const ed = await page.evaluate(async()=>{
    LAY([['marbles',-0.1,-0.62],['harp',0.42,0.0],['water',-0.45,0.1],['drums',0.05,0.52],['theremin',0.62,-0.45],['osc',-0.6,-0.4],['seq',-0.8,-0.05],['filter',-0.2,-0.2],['delay',0.12,-0.2],['sampler',0.5,0.62],['key',0.78,0.3],['tempo',0.25,-0.82],['lfo',-0.3,0.42],['scene',-0.72,0.45],['steps',-0.42,-0.72]]);
    const m = OFM('marbles'), q = OFM('seq'), o = OFM('osc'); q.bank[0].forEach((s,i)=>{ s.on = i%3===0; s.deg = i%5; }); o.piano = true; setOption(m, 3); m.angle = 0.9*TAU; computePatch(); await SLEEP(900);
    const look = () => JSON.stringify({ sc:sceneJSON(), undo:undoStack.length, pend:undoPending.size, used:objects.map(z=>!!z.used), hush:hush.on, st:[state.bpm, state.key, state.scaleIdx, state.swingIdx], lines:objects.map(z=>[z.hop, !!z.muted, !!z.gated]), piano:objects.map(z=>!!z.piano), notes:OFM('key').notes || null, song:!!song.puck });
    const calm0 = look(); await SLEEP(400); const calm = look()===calm0;                    // the look itself holds still on an untouched table
    HEARD.length = 0; for(let k=0;k<24;k++){ const a = k/24*TAU; launchBall(m, Math.cos(a), Math.sin(a), TABLE_R*(1+k%3*0.5)); }
    let most = 0; for(let i=0;i<50;i++){ await SLEEP(100); most = Math.max(most, balls.length); if(balls.length < 20) for(let k=0;k<4;k++){ const a = Math.random()*TAU; launchBall(m, Math.cos(a), Math.sin(a), TABLE_R*1.6); } }
    const kinds = {}; for(const e of HEARD) kinds[WHAT(e)] = (kinds[WHAT(e)]||0)+1; const after = look(); balls.length = 0; setOption(m, 0); await SLEEP(300);
    let diff = ''; if(after!==calm0){ const A = JSON.parse(calm0), B = JSON.parse(after); for(const k of Object.keys(A)) if(JSON.stringify(A[k])!==JSON.stringify(B[k])) diff += k+' '; }
    return { calm, same:after===calm0, diff, most, played:HEARD.length, kinds }; });
  check('nothing on the table is changed by a marble: twenty-four of them rolling for five seconds over a full table (a tune with its steps, the scale block, the speed block, a scene, lines, an open piano) play hundreds of notes and leave every face, step, level, ring, note of the scale, line, hint and the tempo as they were, with nothing for Undo to take back',
    ed.calm && ed.same && ed.most>=20 && ed.played>150 && ed.kinds.string>5 && ed.kinds.rod>5 && ed.kinds.pad>5 && ed.kinds.glow>5, JSON.stringify({ same:ed.same, changed:ed.diff, marbles:ed.most, played:ed.played, kinds:ed.kinds }));

  // the marbles the table flicks by itself go to something that can be played
  const aim = await page.evaluate(async()=>{ LAY([['marbles',-0.1,-0.62],['harp',0.42,0.0],['water',-0.45,0.1],['drums',0.05,0.52],['filter',0.72,-0.5]]); const m = OFM('marbles'), w = OFM('water'); for(let i=0;i<60 && !w.ana;i++) await SLEEP(100);
    setOption(m, 3); DRY = true; const out = { first:{}, keys:[], twice:0, n:0, early:[] }; let last = null;
    for(let k=0;k<48;k++){ balls.length = 0; scheduleStep(k*4, audio.ctx.currentTime); if(balls.length!==1) continue; const b = balls[0]; balls.length = 0; out.n++; if(m.aimKey===last) out.twice++; last = m.aimKey; out.keys.push(m.aimKey);
      const L = LIFE(b, 8), e = L.ev.find(e=>e.k!=='glow'); const k1 = e ? (e.k==='own' ? 'own' : e.k==='rim' ? 'rim' : e.o) : 'nothing'; out.first[k1] = (out.first[k1]||0)+1; if(e) out.early.push(e.t); }
    DRY = false; setOption(m, 0); out.kinds = new Set(out.keys).size; out.slowest = Math.max(...out.early); delete out.keys; delete out.early; return out; });
  check('the faces that flick marbles in time aim each one at something that can be played: of forty-eight marbles every one plays a string, a rod, the bowl or a pad before it meets the rim, the harp, the waterphone and the drums each get their share, and no two running go to the same place (they went wherever chance sent them: on this table one in four met the rim first)',
    aim.n===48 && !aim.first.rim && !aim.first.nothing && (aim.first.harp||0)>=6 && (aim.first.water||0)>=6 && (aim.first.drums||0)>=6 && aim.twice===0 && aim.kinds>=14 && aim.slowest < 3, JSON.stringify(aim));
  const hello = []; for(let i=0;i<3;i++){ await page.evaluate(()=>{ const m = OFM('marbles'); if(m) destroyObject(m); balls.length = 0; AUD.length = 0; HEARD.length = 0; computePatch(); }); await page.waitForTimeout(150);
    await page.click('#dock3 .spawn[data-type="marbles"]'); await page.waitForFunction(()=>OFM('marbles') && !OFM('marbles').fly && !OFM('marbles').away, null, { timeout:4000 }); await page.waitForTimeout(1800);
    hello.push(await page.evaluate(()=>{ const e = HEARD.find(e=>WHAT(e)!=='glow'), m = OFM('marbles'); return { first:e ? WHAT(e) : 'nothing', used:!!m.used, n:HEARD.length }; })); }
  check('the marble a marbles block flicks as it lands goes to an instrument too: three taps on the tray, and each time the first thing heard is a string, a rod, the bowl or a pad, not the rim (it went straight at the rim beside the block)',
    hello.length===3 && hello.every(h=>['string','rod','bowl','pad'].includes(h.first) && !h.used), hello.map(h=>h.first).join(', '));
  const lone = await page.evaluate(async()=>{ LAY([]); FLICKED.length = 0; await SLEEP(100); return true; }); await page.click('#dock3 .spawn[data-type="marbles"]'); await page.waitForFunction(()=>OFM('marbles') && !OFM('marbles').fly && !OFM('marbles').away && FLICKED.length, null, { timeout:4000 });
  const lone2 = await page.evaluate(()=>{ const m = OFM('marbles'), b = FLICKED[0], out = Math.atan2(m.y-CY, m.x-CX), dir = Math.atan2(b.vy, b.vx), slant = Math.abs(Math.atan2(Math.sin(dir-out), Math.cos(dir-out))); balls.length = 0; const L = LIFE(b, 45);
    const rim = L.ev.filter(e=>e.k==='rim'), own = L.ev.filter(e=>e.k==='own'); return { slant:+slant.toFixed(2), firstTick:rim.length ? rim[0].t : null, ticksIn5s:rim.filter(e=>e.t < 5).length, ownIn5s:own.filter(e=>e.t < 5).length, secs:L.secs, widths:L.widths, near:L.near, lives:L.lives, left:L.left }; });
  check('with nothing on the table to play, the landing marble goes to the rim beside its block on the slant: the first tick comes within half a second, and the marble then crosses the table instead of going to and fro between the rim and its own block (it was spent in five seconds, having played the rim seven times and its own block six)',
    lone && lone2.slant > 0.8 && lone2.slant < 1.2 && lone2.firstTick!=null && lone2.firstTick < 0.5 && lone2.ticksIn5s <= 4 && lone2.ownIn5s <= 1 && lone2.near < 0.6 && lone2.secs > 15, JSON.stringify(lone2));

  // a hand aims AT the harp or the waterphone: a dead straight flick must play them, and any other flick goes where it was sent
  const straight = await page.evaluate(async()=>{ const out = { n:0, silent:0, least:99, most:0 }; const lines = [];
    for(const [t, x, y] of [['harp',0.42,0.0],['harp',-0.1,0.5],['water',0.45,0.1],['water',0.0,0.55]]){ LAY([['marbles',-0.35,-0.45],[t,x,y]]); const m = OFM('marbles'), q = OFM(t); for(let i=0;i<60 && t==='water' && !q.ana;i++) await SLEEP(100);
      const a0 = Math.atan2(q.y-m.y, q.x-m.x), a = ballBend(m, Math.cos(a0), Math.sin(a0)); out.most = Math.max(out.most, Math.abs(a-a0)*180/Math.PI); DRY = true; balls.length = 0; const b = launchBall(m, Math.cos(a), Math.sin(a), TABLE_R*1.3); balls.length = 0; const L = LIFE(b, 3); DRY = false;
      const k = L.ev.filter(e=>e.k==='string' || e.k==='rod').length; out.n++; if(!k) out.silent++; out.least = Math.min(out.least, k); lines.push(k); }
    LAY([['marbles',-0.35,-0.45],['harp',0.42,0.0],['filter',-0.35,0.45]]); const m = OFM('marbles'); out.free = [Math.PI/2, Math.PI, -Math.PI/2].every(a=>ballBend(m, Math.cos(a), Math.sin(a))===Math.atan2(Math.sin(a), Math.cos(a)));
    FLICKED.length = 0; const P=(type,x,y)=>canvas.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:y,pointerId:18,pointerType:'touch',pressure:0.5,bubbles:true})), rr=(R_PAD0()+R_PAD1())/2; P('pointerdown', m.x-rr*0.9, m.y); await SLEEP(700); P('pointermove', m.x-rr*0.9-TAP_PX-4, m.y); P('pointerup', m.x-rr*0.9-TAP_PX-4, m.y); const f = FLICKED[0]; out.gentle = f ? +(Math.hypot(f.vx, f.vy)/TABLE_R).toFixed(2) : 0; balls.length = 0; out.lines = lines.join(); return out; });
  check('a flick aimed dead straight at the harp or the waterphone plays its strings or rods within three seconds (it ran between two of them and met the block: one string, or only the bowl); the hand is turned by ten degrees at most, a flick at anything else goes exactly where it was sent, and the gentlest flick is at the speed the marbles\' ring asks for (it took ten seconds to cross the table)',
    straight.n===4 && straight.silent===0 && straight.least>=2 && straight.most<=10.01 && straight.free && straight.gentle>=0.75, JSON.stringify(straight));

  // the rim: a quiet tick, nothing like the harp, and it costs a marble nothing
  const rimL = await page.evaluate(async()=>{ LAY([['marbles',-0.3,-0.3]]); const m = OFM('marbles'); await SLEEP(200); DRY = true; HEARD.length = 0; RIMHIT(m, 1.0, 0.8); const what = HEARD.map(e=>e.fn).join(); DRY = false;
    balls.length = 0; const b = launchBall(m, Math.cos(0.7), Math.sin(0.7), TABLE_R*1.5); balls.length = 0; const L = LIFE(b, 45);
    return { what, rimHits:L.ev.filter(e=>e.k==='rim').length, bodies:L.ev.filter(e=>e.k==='own').length, lives:L.lives, left:L.left, secs:L.secs, widths:L.widths }; });
  check('a marble flicked from the ring crosses the table at least three times, and the rim costs it nothing: after its bounces off the rim it has every life it set out with, less one for each time it struck a block (each bounce off the rim used to cost one too)',
    rimL.what==='rimTick' && rimL.rimHits>=4 && rimL.left===rimL.lives-rimL.bodies && rimL.widths>=3 && rimL.secs>15, JSON.stringify(rimL));

  const lv = await page.evaluate(async()=>{ LAY([['marbles',-0.1,-0.62],['harp',0.42,0.0],['water',-0.45,0.1],['drums',0.05,0.52]]); const m = OFM('marbles'), h = OFM('harp'), w = OFM('water'), d = OFM('drums'), out = { by:{} }; for(let i=0;i<60 && !w.ana;i++) await SLEEP(100); await SLEEP(600);
    const V = [0.4, 0.8, 1.4]; for(const v of V) out.by[v] = {};
    for(const v of V){ const L = []; for(const a of [0.3, 2.4, 4.1]) L.push(await NOTE(()=>RIMHIT(m, a, v))); out.by[v].rim = MEAN(L); if(v===0.8) out.rimTail = Math.max(...L.map(x=>x.tail)); }   // the rim first, while nothing else is ringing
    for(const v of V){ const L = []; for(const k of [1, 5, 9]){ ksCache.clear(); L.push(await NOTE(()=>ACROSS(m, h, 'string', k, v))); } out.by[v].string = MEAN(L); if(v===0.8) out.stringTail = Math.min(...L.map(x=>x.tail)); }
    await SLEEP(1500);
    for(const v of V){ const L = []; for(const k of [0, 1, 2, 3]) L.push(await NOTE(()=>ACROSS(m, d, 'pad', k, v))); out.by[v].pad = MEAN(L); }
    for(const v of V){ const L = []; for(const k of [0, 3, 7]) L.push(await NOTE(()=>ACROSS(m, w, 'rod', k, v), 1300)); out.by[v].rod = MEAN(L); }
    for(const v of V){ const L = []; for(const a of [0.5, 3.6]) L.push(await NOTE(()=>ACROSS(m, w, 'body', a, v), 1300)); out.by[v].bowl = MEAN(L); }
    out.least = { pk:99, loud:99 }; for(const v in out.by) for(const k of ['string','rod','bowl','pad']){ out.least.pk = Math.min(out.least.pk, +(out.by[v][k].pk-out.by[v].rim.pk).toFixed(1)); out.least.loud = Math.min(out.least.loud, +(out.by[v][k].loud-out.by[v].rim.loud).toFixed(1)); }
    return out; });
  const lvSay = Object.entries(lv.by).map(([v,r])=>`at ${v} R/s rim ${r.rim.pk}/${r.rim.loud}, string ${r.string.pk}/${r.string.loud}, rod ${r.rod.pk}/${r.rod.loud}, bowl ${r.bowl.pk}/${r.bowl.loud}, pad ${r.pad.pk}/${r.pad.loud}`).join(' · ');
  check('what a marble plays on an instrument is at least 6 dB above the rim\'s tick from a marble at the same speed, by its peak and by its loudest 400 ms, for a harp string, a waterphone rod, the bowl and a drum pad, slow, middling and fast (the rim was 7 dB over the string and level with the rod: a harp at the sides of the table)',
    lv.least.pk>=6 && lv.least.loud>=6, `least margin ${lv.least.pk} dB by peak, ${lv.least.loud} dB by loudness · peak/loudest 400 ms in dBFS: ${lvSay}`);
  check('the rim is heard, and is not a string: a marble at a middling speed ticks at -40 dBFS or more, and a quarter of a second on the tick is 30 dB down and gone, where a harp string is still ringing (the rim was plucked on the harp\'s own string)',
    lv.by[0.8].rim.pk >= -40 && lv.rimTail <= -30 && lv.stringTail >= -20, `tick peak ${lv.by[0.8].rim.pk} dBFS; a quarter of a second on: tick ${lv.rimTail} dB, string ${lv.stringTail} dB`);

  // many crossings at once: no harder on the speakers than what fingers do, and nothing clips
  const pm = await page.evaluate(async()=>{ const sr = audio.ctx.sampleRate, F = 6100, out = {};
    const os = audio.ctx.createOscillator(), og = audio.ctx.createGain(); os.frequency.value = F; og.gain.value = 0.05; os.connect(og); og.connect(audio.master); os.start();   // a steady tone beside them: what a pumping limiter would push down
    const tone = buf => { const W = Math.round(sr*0.04), out = []; for(let a=0;a+W<=buf.length;a+=W>>1){ let re = 0, im = 0; for(let i=0;i<W;i++){ const ph = TAU*F*(a+i)/sr, x = buf[a+i]*(0.5-0.5*Math.cos(TAU*i/W)); re += x*Math.cos(ph); im += x*Math.sin(ph); } out.push(20*Math.log10(4*Math.hypot(re, im)/W+1e-9)); } return out; };
    const take = async (fire, ms) => { ksCache.clear(); await SLEEP(1300); const tp = TAPE(); await SLEEP(400); let lim = 0, on = true; (async()=>{ while(on){ lim = Math.min(lim, audio.lim.reduction); await SLEEP(3); } })();   // the limiter's own word for how far it pulls down, read every few thousandths of a second
      await fire(); await SLEEP(ms||1100); on = false; const r = tp.stop(), tl = tone(r.buf), base = tl.slice(2, 8).reduce((a,b)=>a+b,0)/6; return { pk:r.pk, loud:r.loud, lim:+(-lim).toFixed(1), dip:+(base-Math.min(...tl.slice(2, tl.length-1))).toFixed(1) }; };
    // marbles put just short of what each is to play, all at a hard flick's speed, and stepped together: every one plays in the same instant
    const many = (m, plan, ticks) => { balls.length = 0; for(const [q, kind, k] of plan){ const b = launchBall(m, 1, 0, 1); let x, y, ux, uy, back = 3;
        if(kind==='string' || kind==='rod'){ const c = LINE(q, kind, k); x = c.x; y = c.y; ux = c.px; uy = c.py; } else if(kind==='pad'){ const a = [Math.PI*0.75, Math.PI*0.25, -Math.PI*0.75, -Math.PI*0.25][k], r1 = drumPadR(); x = q.x+Math.cos(a)*r1; y = q.y+Math.sin(a)*r1; ux = -Math.cos(a); uy = -Math.sin(a); back = 14; }
        else { const R = R_BODY()+8*S; x = q.x+Math.cos(k)*R; y = q.y+Math.sin(k)*R; ux = -Math.cos(k); uy = -Math.sin(k); back = 6; }
        b.x = x-ux*back; b.y = y-uy*back; b.vx = ux*1.8*TABLE_R; b.vy = uy*1.8*TABLE_R; b.born = performance.now()-1000; }
      HEARD.length = 0; for(let i=0;i<ticks;i++) ballsTick(1/120); balls.length = 0; const k = {}; for(const e of HEARD) k[WHAT(e)] = (k[WHAT(e)]||0)+1; return k; };
    LAY([['marbles',-0.5,-0.3],['harp',0.2,0.0]]); await SLEEP(400); { const m = OFM('marbles'), h = OFM('harp'), st = harpStrings(h), nS = st.length, strings = [...Array(nS).keys()].map(k=>[h,'string',k]); out.nS = nS;
      out.sweep = await take(async()=>{ const mid = z=>({ x:z.x1+(z.x2-z.x1)*0.5, y:z.y1+(z.y2-z.y1)*0.5 }); let prev = mid(st[0]); for(let i=1;i<nS;i++){ const p = mid(st[i]); harpSweep(h, prev, { x:p.x+(p.x-prev.x)*0.05, y:p.y+(p.y-prev.y)*0.05 }, 0.85); prev = p; await SLEEP(27); } });   // a finger across the strings in a third of a second
      // one marble at a hard flick's speed across the fan, the page's own frames carrying it
      out.gliss = await take(async()=>{ const len = Math.hypot(st[0].x2-st[0].x1, st[0].y2-st[0].y1), rho = R_ARC1()+6*S+len*0.35; balls.length = 0; HEARD.length = 0; const b = launchBall(m, 0, 1, 1); b.x = h.x+rho; b.y = h.y-TABLE_R*0.5; b.vx = 0; b.vy = 1.76*TABLE_R; b.born = performance.now()-1000; b.life = 99; await SLEEP(650); out.glissStrings = HEARD.filter(e=>WHAT(e)==='string').length; balls.length = 0; });
      out.flick = await take(()=>{ HEARD.length = 0; for(let i=0;i<nS;i++){ const c = LINE(h, 'string', i); harpSweep(h, { x:c.x-c.px*3, y:c.y-c.py*3 }, { x:c.x+c.px*3, y:c.y+c.py*3 }, 0.85); } out.nFlick = HEARD.filter(e=>WHAT(e)==='string').length; });   // the fastest thing a finger does: every string in one move
      out.strings = await take(()=>{ out.nStrings = many(m, strings.concat(strings).concat(strings.slice(0, 2)), 2).string; }); }
    LAY([['marbles',-0.6,-0.5],['drums',0.05,0.05]]); await SLEEP(400); { const m = OFM('marbles'), d = OFM('drums'), pads = [0,1,2,3].map(k=>[d,'pad',k]);
      out.fingers = await take(()=>{ for(const k of [0,1,2,3]) drumHit(d, k, 0.8); });   // four fingers on the four pads
      out.pads = await take(()=>{ out.nPads = many(m, pads.concat(pads).concat(pads), 8).pad; }); }
    LAY([['marbles',-0.1,-0.62],['harp',0.42,0.0],['water',-0.45,0.1],['drums',0.05,0.52]]); { const m = OFM('marbles'), h = OFM('harp'), w = OFM('water'), d = OFM('drums'); for(let i=0;i<60 && !w.ana;i++) await SLEEP(100); await SLEEP(500);
      const nS = harpStrings(h).length, strings = [...Array(nS).keys()].map(k=>[h,'string',k]), rods = [...Array(10).keys()].map(k=>[w,'rod',k]), pads = [0,1,2,3].map(k=>[d,'pad',k]);
      out.all = await take(()=>{ const k = many(m, strings.concat(rods).concat([[w,'body',0.5]]).concat(pads).slice(0, 24), 8); out.nAll = (k.string||0)+(k.rod||0)+(k.bowl||0)+(k.pad||0); }); }
    os.stop(); return out; });
  check('one fast marble\'s glissando across a harp is no harder on the speakers than a finger\'s sweep: its peak is no higher and a steady tone beside it is pushed down no further, each within 1.5 dB, and the limiter is not reached',
    pm.glissStrings>=5 && pm.gliss.pk <= pm.sweep.pk+1.5 && pm.gliss.dip <= pm.sweep.dip+1.5 && pm.gliss.lim <= 0.3, `a finger: peak ${pm.sweep.pk} dBFS, tone down ${pm.sweep.dip} dB, limiter ${pm.sweep.lim} dB · a marble across ${pm.glissStrings} strings: peak ${pm.gliss.pk}, tone down ${pm.gliss.dip} dB, limiter ${pm.gliss.lim} dB`);
  check('many crossings at once do not pump the limiter: twenty-four marbles across every string of a harp in the same instant peak no higher than a finger that crosses them all in one move, push a steady tone down no further (within 2.5 dB), and the limiter is not reached (the harp\'s soft ceiling holds both)',
    pm.nFlick===pm.nS && pm.nStrings===pm.nS && pm.strings.pk <= pm.flick.pk+1 && pm.strings.dip <= pm.flick.dip+2.5 && pm.strings.lim <= 0.3,
    `a finger over all ${pm.nFlick} strings in one move: peak ${pm.flick.pk} dBFS, tone down ${pm.flick.dip} dB, limiter ${pm.flick.lim} dB · marbles on every string: peak ${pm.strings.pk}, tone down ${pm.strings.dip} dB, limiter ${pm.strings.lim} dB`);
  check('marbles that come onto the four pads of a kit in the same instant share the blow: twelve of them at a hard flick\'s speed are no harder on the speakers than four fingers on the four pads (the peak no higher and the limiter pulled no further, each within half a decibel)',
    pm.nPads===4 && pm.pads.pk <= pm.fingers.pk+0.5 && pm.pads.lim <= pm.fingers.lim+0.5, `four fingers: peak ${pm.fingers.pk} dBFS, limiter ${pm.fingers.lim} dB · marbles: peak ${pm.pads.pk}, limiter ${pm.pads.lim} dB`);
  check('nothing clips: twenty-four marbles that strike every string, every rod, the bowl and the pads of a table in the same instant, each at a hard flick\'s speed (more than can happen in play), stay under full scale at the speakers by half a decibel or more, held by the soft ceiling, and the limiter pulls down by less than 5 dB',
    pm.nAll>=20 && pm.all.pk <= -0.5 && pm.all.lim < 5, `${pm.nAll} struck at once: peak ${pm.all.pk} dBFS, limiter ${pm.all.lim} dB`);

  // twenty-four marbles on a full table: what they cost a frame
  const cost = await page.evaluate(async()=>{
    LAY([['marbles',-0.1,-0.62],['harp',0.42,0.0],['water',-0.45,0.1],['drums',0.05,0.52],['theremin',0.62,-0.45],['osc',-0.6,-0.4],['seq',-0.8,-0.05],['filter',-0.2,-0.2],['delay',0.12,-0.2],['sampler',0.5,0.62],['key',0.78,0.3],['tempo',0.25,-0.82],['lfo',-0.3,0.42],['scene',-0.72,0.45],['steps',-0.42,-0.72],['hum',-0.15,0.2]]);
    const m = OFM('marbles'); OFM('osc').piano = true; m.angle = 0.97*TAU; await SLEEP(600); DRY = true; const real = performance.now.bind(performance), tick = window.ballsTick; let clk = real(), seed = 5; const rnd = () => (seed = (seed*16807)%2147483647)/2147483647;
    const fill = () => { while(balls.length < 24){ const a = rnd()*TAU; launchBall(m, Math.cos(a), Math.sin(a), TABLE_R*(0.9+rnd()*1.3)); } };
    window.ballsTick = function(){}; performance.now = () => clk; const runs = [];   // the page goes on drawing; the marbles are stepped here on a clock of their own, so only their own work is timed
    try{ for(let rep=0; rep<4; rep++){ balls.length = 0; let sum = 0; const N = 600; for(let i=0;i<N;i++){ fill(); clk += 1000/60; const a = real(); tick(1/60); sum += real()-a; } runs.push(+(sum/N).toFixed(3)); } }
    finally{ performance.now = real; window.ballsTick = tick; DRY = false; balls.length = 0; HEARD.length = 0; OFM('osc').piano = false; for(const o of objects){ if(o.thBall){ o.thBall = false; thereminSet(o, null); } } }
    return { blocks:objects.length, runs, best:Math.min(...runs) }; });
  check('twenty-four marbles on a full table of sixteen blocks, every one of them stepped, bounced and tested against every string, rod, pad, glow and key, take under half a millisecond of a frame here (a frame at sixty a second is 16.7 ms; measured apart, at a quarter of this machine\'s speed, they took about 0.4 ms where the old marbles took about 0.15)',
    cost.blocks===16 && cost.best < 0.5, JSON.stringify(cost));

  // persistence, undo, sound-mode switch with play objects
  const misc = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);
    for(const t of ['theremin','drums','harp','marbles','hum','conduct','air']) spawn(t, CX+(Math.random()-0.5)*TABLE_R, CY+(Math.random()-0.5)*TABLE_R);
    computePatch(); const json = JSON.stringify(sceneJSON()); pushUndo();
    await setSoundMode('ms20'); await new Promise(r=>setTimeout(r,300)); await setSoundMode('original'); await new Promise(r=>setTimeout(r,200));
    for(const o of [...objects]) destroyObject(o);
    const ok = loadSceneFrom(JSON.parse(json));
    const types = objects.map(o=>o.type).sort().join(',');
    const sheet = markerSheetHTML(60).includes('AIR DRUMS') && markerSheetHTML(60).includes('MARBLES AND PLANETS') && !/>BALLS |>DIRT |>CLOCK |>WALK |>WATER </.test(markerSheetHTML(60)), cards = cardsHTML().includes('AIR DRUMS');
    return { ok, types, n: objects.length, sheet, cards, ids: TUIO_TYPES.length*4 };
  });
  check('play objects persist, survive a sound-mode switch, and print on the sheets, each body under its blocks\' own names (the marbles and planets body was headed BALLS)', misc.ok && misc.n===7 && misc.sheet && misc.cards && misc.ids<=256, JSON.stringify(misc));

  await page.evaluate(()=>{ for(const o of [...objects]) destroyObject(o); const P=(nx,ny)=>[CX+nx*TABLE_R, CY+ny*TABLE_R];
    const d=spawn('drums', ...P(-0.45,0.25)); d.padFlash[1]=audio.ctx.currentTime; spawn('harp', ...P(0.55,-0.1)); const t=spawn('theremin', ...P(-0.15,-0.45)); thereminTouch(t, t.x+0.2*TABLE_R, t.y+0.1*TABLE_R);
    const m=spawn('marbles', ...P(0.25,0.55)); spawn('osc', ...P(0.1,-0.1)); computePatch(); launchBall(m,-1,-0.6,TABLE_R*1.2); launchBall(m,-0.5,-1,TABLE_R*0.9); for(let i=0;i<20;i++) ballsTick(0.016); });
  await page.waitForTimeout(400);
  await page.screenshot({ path:path.join(SHOTS,'play-desktop.png') });

  console.log(results.join('\n')); console.log('errors:', errors.length?errors.join('\n'):'none');
  await browser.close(); process.exit(results.some(r=>r.startsWith('FAIL'))||errors.length?1:0);
})().catch(e=>{ console.error('CRASH',e); process.exit(2); });
