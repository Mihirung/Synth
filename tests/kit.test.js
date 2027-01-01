// Lumatable: the bodies kit. Every function on 34 bodies: a face is a mode, the turn the control, the slider the level. Ids for up to eight faces, every type through every face, the new faces doing what they say, a flipped body keeping its state, old scenes migrating, the sheets by body; and the resin kit's pictures: hardware/glyphs.json is the page's PICTO table as it stands, every picture can be cut at 1 mm, and the printed STL files are read back (every face by the page's own detector, every corner picture against the page's).   node tests/kit.test.js
let pw; try{ pw = require('playwright'); }catch(e){ pw = require('/opt/node22/lib/node_modules/playwright'); }
const { chromium } = pw;
const fs=require('fs'), path=require('path'); const ROOT=path.resolve(__dirname,'..');
const SHOTS=path.join(__dirname,'shots'); fs.mkdirSync(SHOTS,{recursive:true});
const CHROME = process.env.PLAYWRIGHT_CHROMIUM || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
(async()=>{
  const browser = await chromium.launch({ executablePath:CHROME, args:['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport:{ width:1280, height:800 } });
  const errors=[]; page.on('pageerror', e=>errors.push('pageerror: '+e.message));
  await page.route('http://localhost/**', route=>{ const u=new URL(route.request().url()); const p=path.join(ROOT,u.pathname); route.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(p)}); });
  await page.goto('http://localhost/prototype/index.html'); await page.click('#begin'); await page.waitForTimeout(400);
  const res=[]; const check=(n,ok,i)=>res.push((ok?'PASS ':'FAIL ')+n+(i?' · '+i:''));

  // 1. the kit table and its ids
  const k = await page.evaluate(()=>{
    const bodies = kitBodies(), seen = new Map(), bad = [];
    for(const b of bodies) for(const [t,v] of b.faces){ const id = markerId(t,v); const mt = markerType(id);
      if(id<0 || id>255 || !mt || mt.type!==t || mt.variant!==v) bad.push(t+v+':'+id); if(seen.has(id)) bad.push('dup '+id); seen.set(id, 1);
      if(v >= nOptions(t)) bad.push('no such face '+t+v); }
    const shapes = {}; for(const b of bodies) shapes[b.shape] = (shapes[b.shape]||0)+1;
    const every = [...TUIO_TYPES, ...LATER_TYPES].filter(t=>!Object.keys(BODY_OF).includes(t));
    return { n: bodies.length, faces: seen.size, max: Math.max(...seen.keys()), extra: EXTRA_FACES.length, shapes, bad, unplaced: every, base: TUIO_TYPES.length*4, none: markerType(250) };
  });
  check('34 bodies (30 cubes, 3 truncated octahedra, 1 two-sided puck) carry every type; 203 faces, ids unique, round-trip, within 8 bits; ids past the kit decode to nothing', k.n===34 && k.shapes.cube===30 && k.shapes.to===3 && k.shapes.puck===1 && k.faces===203 && k.max<=255 && k.bad.length===0 && k.unplaced.length===0 && k.none===null, JSON.stringify(k));

  // 2. every type through every face by tapping (rec and stems arm on a double tap, so their faces are set directly), then everything sounds at once
  const all = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);   // the demo patch goes
    const bad = []; let i = 0;
    for(const t of [...TUIO_TYPES, ...LATER_TYPES]){
      const o = spawn(t, CX + Math.cos(i)*TABLE_R*0.55, CY + Math.sin(i)*TABLE_R*0.55); i += 0.9;
      const n = nOptions(t), names = new Set();
      for(let f=0; f<n; f++){
        if(t==='rec' || t==='stems' || (f===0 && o.option!==0)) setOption(o, f); else if(f) cycleOption(o);   // loops and the delay spawn on their second face
        if(o.option!==f) bad.push(t+' face '+f+' got '+o.option);
        const [a,b] = readout(o); if(typeof a!=='string' || typeof b!=='string') bad.push('readout '+t+f); names.add(a);
        o.angle = ((f+0.5)/n)*TAU; o.arc = 0.2 + 0.7*f/n; applyParams(o);
      }
      if(names.size!==n && !['stems','marbles'].includes(t)) bad.push(t+' names '+names.size+'/'+n);
      if(t!=='rec' && t!=='stems'){ cycleOption(o); if(o.option!==0) bad.push(t+' does not wrap: '+o.option); }
    }
    await new Promise(r=>setTimeout(r, 1200));
    let lv = 0; for(const o of objects) lv = Math.max(lv, o.lv||0);
    return { n: objects.length, types: TUIO_TYPES.length+LATER_TYPES.length, bad, lv };
  });
  check('every type steps through all its faces by tapping and wraps; the readout names each face; the whole kit on the table sounds', all.n===all.types && all.bad.length===0 && all.lv>0.02, JSON.stringify(all));
  await page.screenshot({ path:path.join(SHOTS,'kit-all.png') });

  // 3. the oscillator's six waves: PULSE is a periodic wave, NOISE a looped buffer through a band-pass that follows the ring
  const osc = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);
    const o = spawn('osc', CX, CY-TABLE_R*0.4); const types = [];
    for(let f=0; f<6; f++){ setOption(o, f); types.push(o.src ? (o.src.type || (o.src.buffer ? 'buffer' : '?')) : 'none'); }
    setOption(o, 5); o.angle = 0.8*TAU; applyParams(o);
    const an = audio.ctx.createAnalyser(); an.fftSize = 2048; o.out.connect(an); const w = new Float32Array(2048); let lv = 0;
    for(let k=0; k<10 && lv<0.01; k++){ await new Promise(r=>setTimeout(r, 150)); an.getFloatTimeDomainData(w); let s=0; for(const v of w) s+=v*v; lv = Math.max(lv, Math.sqrt(s/w.length)); }
    const bp = o.preF && o.preF.type, fHi = o.preF && o.preF.frequency.value, want = oscFreq(o);
    setOption(o, 0); const back = o.src && o.src.type;
    return { types, bp, fHi: Math.round(fHi), want: Math.round(want), lv, back };
  });
  check('OSC: sine, saw, square, triangle, a custom periodic wave (PULSE), a noise buffer (NOISE) whose band-pass sits on the ring\'s note and sounds; back to sine rebuilds a tone', osc.types.join()==='sine,sawtooth,square,triangle,custom,buffer' && osc.bp==='bandpass' && Math.abs(osc.fHi-osc.want)<2 && osc.lv>0.01 && osc.back==='sine', JSON.stringify(osc));

  // 4. the filter's six shapes, the delay's six times, the reverb's six rooms, the dirt's curves, the mod's faces
  const fx = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);
    const f = spawn('filter', CX+TABLE_R*0.3, CY); const kinds = [];
    for(let k=0;k<6;k++){ setOption(f, k); kinds.push(f.biq ? f.biq.type : f.fmt ? 'formant×'+f.fmt.length : '?'); }
    const vowelParams = ctlParamOf(f).params.length; setOption(f, 0);
    const wait = ms => new Promise(r=>setTimeout(r, ms));
    const d = spawn('delay', CX-TABLE_R*0.3, CY); const times = [];
    for(let k=0;k<6;k++){ setOption(d, k); await wait(350); times.push(+d.dl.delayTime.value.toFixed(3)); }
    const bar = +(4*60/state.bpm).toFixed(3); d.angle = 0.5*TAU; d.arc = 1; applyParams(d); await wait(300);
    const r = spawn('reverb', CX, CY+TABLE_R*0.3); r.angle = 0.5*TAU; const lens = [];
    for(let k=0;k<6;k++){ setOption(r, k); lens.push(+r.conv.buffer.duration.toFixed(2)); }
    const g = r.conv.buffer.getChannelData(0), n = g.length; setOption(r, 5); const gg = r.conv.buffer.getChannelData(0), m = gg.length;
    const rmsAt = (a, from, to) => { let s=0, c=0; for(let i=Math.floor(from*a.length); i<Math.floor(to*a.length); i++){ s+=a[i]*a[i]; c++; } return Math.sqrt(s/Math.max(1,c)); };
    const gated = rmsAt(gg, 0.6, 0.7) > rmsAt(gg, 0.9, 1.0)*20;
    const di = spawn('dist', CX+TABLE_R*0.5, CY+TABLE_R*0.4); di.angle = 0.3*TAU; const curves = [];
    for(let k=0;k<4;k++){ setOption(di, k); const c = di.shaper.curve; curves.push([+c[768].toFixed(2), +c[1023].toFixed(2), +c[896].toFixed(2)]); }
    const cr = spawn('crush', CX-TABLE_R*0.5, CY+TABLE_R*0.4); setOption(cr, 1); await wait(350); const lofi = Math.round(cr.lp.frequency.value); setOption(cr, 0); await wait(350); const clean = Math.round(cr.lp.frequency.value);
    const mo = spawn('mod', CX-TABLE_R*0.5, CY-TABLE_R*0.4); mo.angle = 0.5*TAU; setOption(mo, 0); const ringHz = Math.round(modFreq(mo)); setOption(mo, 1); await wait(350); const tremHz = +modFreq(mo).toFixed(2), tremDc = mo.dc ? +mo.dc.offset.value.toFixed(2) : null;
    const ch = spawn('chorus', CX+TABLE_R*0.5, CY-TABLE_R*0.4); const faces = [];
    for(let k=0;k<4;k++){ setOption(ch, k); await wait(350); faces.push({ fb:+ch.fbG.gain.value.toFixed(2), ap:+ch.apG.gain.value.toFixed(2), dl:+ch.dlG.gain.value.toFixed(2) }); }
    return { kinds, vowelParams, times, bar, lens, gated, curves, lofi, clean, ringHz, tremHz, tremDc, faces, fb: delayFb(d), wet: +d.wet.gain.value.toFixed(2) };
  });
  const fuzzClips = fx.curves[2][0] >= 0.99 && fx.curves[2][1] >= 0.99, foldTurns = fx.curves[3][2] < fx.curves[3][0] || fx.curves[3][1] < fx.curves[3][2];
  check('FILTER: low, high, band, notch, peak and a three-formant vowel (an LFO drives all three); DELAY: the six faces are 1/16 … 1 bar of the tempo, the ring is feedback, the slider mix', fx.kinds.join()==='lowpass,highpass,bandpass,notch,peaking,formant×3' && fx.vowelParams===3 && Math.abs(fx.times[5]-fx.bar)<0.01 && fx.times[0]<fx.times[1] && fx.times[1]<fx.times[2] && fx.times[2]<fx.times[3] && fx.times[3]<fx.times[4] && Math.abs(fx.fb-0.425)<0.01 && fx.wet===0.9, JSON.stringify({kinds:fx.kinds, vowelParams:fx.vowelParams, times:fx.times, bar:fx.bar, fb:fx.fb, wet:fx.wet}));
  check('REVERB: room shorter than hall, cathedral twice a hall, gated shuts; DIRT: fuzz clips flat, fold turns back; CRUSH: lo-fi darkens to 2.6 kHz; MOD: ring 200 Hz, tremolo a few Hz with a lifted carrier; the chorus faces set flanger feedback, phaser all-passes, vibrato all-wet', fx.lens[0]<fx.lens[1] && fx.lens[4]>fx.lens[1]*1.8 && fx.gated && fuzzClips && foldTurns && Math.abs(fx.lofi-2600)<60 && fx.clean>19000 && fx.ringHz===200 && fx.tremHz<20 && fx.tremDc===0.5 && fx.faces[1].fb===0.55 && fx.faces[2].ap===1 && fx.faces[2].dl===0 && fx.faces[3].dl===1 && fx.faces[0].fb===0, JSON.stringify({lens:fx.lens, gated:fx.gated, curves:fx.curves, lofi:fx.lofi, ringHz:fx.ringHz, tremHz:fx.tremHz, tremDc:fx.tremDc, faces:fx.faces}));

  // 5. loops, the record cube, the clock
  const gen = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);
    const s = spawn('sampler', CX-TABLE_R*0.4, CY); const loops = []; for(let k=0;k<6;k++){ setOption(s, k); loops.push(LOOPS[samplerLoop(s)]); }
    /* the ring is the loop's pitch (it was where the bar starts; that is the steps block's now, standing beside the loop) */
    setOption(s, 3); const note0 = valueOf(s, 'ring'), tune0 = loopTune(s); s.angle = TAU*0.75; applyParams(s); const tune = loopTune(s), note = valueOf(s, 'ring');
    const sp = spawn('steps', s.x, s.y-CTL_LINK()*0.6); computePatch(); sp.angle = (3/15)*TAU; applyParams(sp); const shift = loopShift(s), ro = readout0(s)[1], bound = sp.hop===s.id; destroyObject(sp); computePatch(); const unshift = loopShift(s);
    const r = spawn('rec', CX+TABLE_R*0.4, CY); const bars = []; for(let k=0;k<5;k++){ setOption(r, k); bars.push(recBars(r)); }
    setOption(r, 1); cycleOption(r); await new Promise(x=>setTimeout(x, 450)); const flipped = r.option, notArmed = r.recState;   // one tap: the next face, after the double-tap window
    cycleOption(r); cycleOption(r); const armed = r.recState;                                                                       // two taps: armed
    const c = spawn('tempo', CX, CY-TABLE_R*0.5); setOption(c, 0); c.angle = 0.5*TAU; applyParams(c); const bpm = state.bpm;
    setOption(c, 1); c.angle = 0.5*TAU; applyParams(c); const swing = swingAmt(), chip = document.getElementById('swingv').textContent;
    setOption(c, 2); c.arc = 1; c.angle = 0.25*TAU; applyParams(c); const clickHzV = Math.round(clickHz(c));
    let clicks = 0; const orig = clickTick; clickTick = (o,t,a)=>{ clicks++; orig(o,t,a); };
    await new Promise(x=>setTimeout(x, 1900)); clickTick = orig;
    document.getElementById('swingChip').click(); const swingOff = state.swingV;
    return { loops, shift, ro, tune0, tune, note0, note, bound, unshift, bars, flipped, notArmed, armed, bpm, swing, chip, clickHzV, clicks, swingOff };
  });
  check('LOOPS: six loops on six faces; the ring is the loop\'s pitch (half way round as written, three quarters round up the scale, and it names the note), and a steps block beside the loop shifts the bar\'s start (step 5); RECORD: five lengths on five faces, one tap flips, a double tap arms', gen.loops.join()==='KICK,BEAT,HATS,BASS,CHORD,ARP' && gen.tune0===0 && gen.tune>0 && gen.note!==gen.note0 && gen.bound && gen.shift===4 && /from step 5/.test(gen.ro) && gen.unshift===0 && gen.bars.join()==='1,2,4,8,16' && gen.flipped===2 && gen.notArmed==='idle' && gen.armed==='armed', JSON.stringify({loops:gen.loops, tune0:gen.tune0, tune:gen.tune, note0:gen.note0, note:gen.note, bound:gen.bound, shift:gen.shift, ro:gen.ro, unshift:gen.unshift, bars:gen.bars, flipped:gen.flipped, notArmed:gen.notArmed, armed:gen.armed}));
  // 5b. the click is heard but never recorded: a rec block capturing a bar of nothing but the click comes back silent
  const click = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);
    const c = spawn('tempo', CX, CY-TABLE_R*0.5); setOption(c, 2); c.arc = 1; applyParams(c);          // CLICK, full level
    const r = spawn('rec', CX+TABLE_R*0.4, CY); setOption(r, 0);                                        // one bar
    let ticks = 0; const orig = clickTick; clickTick = (o,t,a)=>{ ticks++; orig(o,t,a); };
    let peak = null; const fin = finishCapture;
    finishCapture = cap => { let p = 0; for(const b of cap.blocks) for(let i=0;i<b.data.length;i++) p = Math.max(p, Math.abs(b.data[i])); peak = p; fin(cap); };
    armRec(r);
    const t0 = performance.now(); while(r.recState!=='idle' || audio.captures.size){ if(performance.now()-t0 > 9000) break; await new Promise(x=>setTimeout(x,100)); }
    clickTick = orig; finishCapture = fin;
    return { ticks, peak, state: r.recState, loop: !!r.ownLoop };
  });
  check('CLICK is heard but never recorded: the clock ticked through a whole bar and the rec block\'s take came back silent', click.ticks>=4 && click.peak!==null && click.peak<0.001 && click.state==='idle', JSON.stringify(click));

  check('CLOCK: TEMPO sets 120 BPM from the ring; SWING sets a continuous 18 % that the chip shows; CLICK ticks every beat at the ring\'s pitch; the chip takes the swing back', gen.bpm===120 && Math.abs(gen.swing-0.18)<0.01 && gen.chip==='18%' && gen.clickHzV===707 && gen.clicks>=3 && gen.swingOff===null, JSON.stringify({bpm:gen.bpm, swing:gen.swing, chip:gen.chip, clickHz:gen.clickHzV, clicks:gen.clicks, swingOff:gen.swingOff}));

  // 6. key and tuning on their truncated octahedra; envelope and express
  const tonal = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);
    const k = spawn('key', CX, CY); const scales = []; for(let f=0; f<8; f++){ setOption(k, f); applyParams(k); scales.push(SCALES[state.scaleIdx].name); }
    setOption(k, 1); k.angle = (7.5/12)*TAU; applyParams(k); const key = NOTE_NAMES[state.key]; k.arc = 1; applyParams(k); const octUp = keyOct(); k.arc = 0; applyParams(k); const octDn = keyOct();
    k.arc = 1/3; applyParams(k); destroyObject(k); state.key = 0; state.scaleIdx = 0;
    const t = spawn('tune', CX, CY); setOption(t, 1); t.arc = 1; const fifth = pitchHz(67)/pitchHz(60); t.arc = 0; const equal = pitchHz(67)/pitchHz(60); t.arc = 1; t.angle = 0.5*TAU; const ref = tuneRef(t);
    const names = []; for(let f=0; f<8; f++){ setOption(t, f); names.push(tuneSys(t).n); }
    let rebuilt = 0; const orig = tonalSoon; tonalSoon = ()=>{ rebuilt++; orig(); }; setOption(t, 0); applyParams(t); tonalSoon = orig; destroyObject(t);
    const e = spawn('env', CX, CY); const shapes = []; for(let f=0; f<6; f++){ setOption(e, f); shapes.push(ENV_SHAPES[e.option%6].n); }
    setOption(e, 4); const perc = envAttack(e); setOption(e, 0); const pluck = envAttack(e); destroyObject(e);
    const o = spawn('osc', CX, CY-TABLE_R*0.3), x = spawn('xpress', CX, CY-TABLE_R*0.3-CTL_LINK()*0.6); computePatch();
    const wait = ms => new Promise(r=>setTimeout(r, ms));
    setOption(x, 4); setPressure(o, 1, 'test'); await wait(350); const pan = +o.panG.gain.value.toFixed(2); setPressure(o, 0, 'test');
    setOption(x, 5); setPressure(o, 1, 'test'); await wait(350); const growlHz = Math.round(o.vib.frequency.value), growlDepth = Math.round(o.vibG.gain.value); setPressure(o, 0, 'test');
    return { scales, key, octUp, octDn, fifth, equal, ref, names, rebuilt, shapes, perc, pluck, pan, growlHz, growlDepth, bound: x.hop===o.id };
  });
  check('KEY: eight scales on eight faces, the ring is the key (G), the slider the octave (+2 … −1); TUNING: JUST all the way gives a 3:2 fifth, the slider at 0 gives equal temperament, the ring is A = 440, eight systems on the faces, and the loops rebuild', tonal.scales.join()==='penta,major,minor,dorian,mixo,harmo,blues,chroma' && tonal.key==='G' && tonal.octUp===24 && tonal.octDn===-12 && Math.abs(tonal.fifth-1.5)<1e-3 && Math.abs(tonal.equal-Math.pow(2,7/12))<1e-6 && Math.abs(tonal.ref-440)<0.01 && tonal.names.join()==='12-TET,JUST,PYTHAG,MEANTONE,WERCK III,31-EDO,SLENDRO,PELOG' && tonal.rebuilt>=1, JSON.stringify({scales:tonal.scales, key:tonal.key, oct:[tonal.octUp,tonal.octDn], fifth:tonal.fifth, equal:tonal.equal, ref:tonal.ref, names:tonal.names, rebuilt:tonal.rebuilt}));
  check('ENVELOPE: six shapes, PERC the shortest attack; EXPRESS: PAN swings the pan by pressure, GROWL wobbles the pitch at 31 Hz', tonal.shapes.join()==='PLUCK,KEYS,PAD,SWELL,PERC,GATE' && tonal.perc<tonal.pluck && tonal.bound && tonal.pan>0.5 && tonal.growlHz===31 && tonal.growlDepth>=60, JSON.stringify({shapes:tonal.shapes, perc:tonal.perc, pluck:tonal.pluck, bound:tonal.bound, pan:tonal.pan, growlHz:tonal.growlHz, growlDepth:tonal.growlDepth}));

  // 7. the sequencer's helpers: walk, euclid, chance, chain; scenes with six slots
  const seqs = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);
    const q = spawn('seq', CX, CY+TABLE_R*0.3), w = spawn('steps', CX+CTL_LINK()*0.6, CY+TABLE_R*0.3); computePatch();
    w.angle = (4/15)*TAU; const len = stepsLen(w);
    const walk = {}; for(const [f, name] of [[4,'drunk'],[5,'skip']]){ setOption(w, f); walk[name] = Array.from({length:8}, (_,n)=>seqPosAt(q, n)); }
    destroyObject(w);
    const e = spawn('euclid', CX+CTL_LINK()*0.6, CY+TABLE_R*0.3); computePatch(); e.angle = (7/15)*TAU; applyEuclid(e);
    const degs = f => { setOption(e, f); return q.steps.filter(s=>s.on).map(s=>s.deg); };
    const falling = degs(4), updown = degs(5); destroyObject(e);
    const c = spawn('chain', CX+CTL_LINK()*0.6, CY+TABLE_R*0.3); computePatch(); c.arc = 1; c.angle = 0;   // every bar, six patterns
    const walkChain = f => { setOption(c, f); c.pos = 0; const seen = []; for(let b=1;b<=12;b++){ c.lastBar = -1; chainTick(c, b); seen.push(q.option); } return seen; };
    const once = walkChain(4), shuffle = walkChain(5); destroyObject(c);
    const ch = spawn('chance', CX+CTL_LINK()*0.6, CY+TABLE_R*0.3); computePatch(); ch.angle = 0.95*TAU;   // 10 %
    const count = async f => { setOption(ch, f); let n = 0; const orig = noteOn; noteOn = (...a)=>{ n++; orig(...a); }; await new Promise(r=>setTimeout(r, 16*stepDur()*1000*2.2)); noteOn = orig; return n; };
    const o = spawn('osc', CX, CY+TABLE_R*0.3-CTL_LINK()*0.6); computePatch(); for(const s of q.steps) s.on = true;
    const ghosts = await count(4), drops = await count(5), dice = await count(0);
    destroyObject(ch);
    const sc = spawn('scene', CX-TABLE_R*0.4, CY); const marks = []; for(let f=0; f<6; f++){ setOption(sc, f); marks.push(readout(sc)[0]); }
    return { len, walk, falling, updown, once, shuffle, ghosts, drops, dice, slots: sc.slots.length, filled: sc.slots.filter(Boolean).length, marks };
  });
  const within = a => a.every(p=>p>=0 && p<seqs.len), skipOk = seqs.walk.skip.slice(0,3).join()==='0,2,4', fallOk = seqs.falling.length>=3 && seqs.falling[0]>seqs.falling[1] && seqs.falling[1]>=seqs.falling[2], udOk = seqs.updown.length>=4 && seqs.updown[0]<seqs.updown[1];
  const onceOk = seqs.once.slice(0,6).join()==='1,2,3,4,5,5' && seqs.once[11]===5, shuffleOk = seqs.shuffle.every((v,i)=>i===0 || v!==seqs.shuffle[i-1]);
  check('WALK: DRUNK stays within the pattern, SKIP goes 0 2 4; EUCLID: FALLING descends, UP AND DOWN rises first; CHAIN: ONCE walks to F and stays, SHUFFLE never repeats a pattern', within(seqs.walk.drunk) && skipOk && fallOk && udOk && onceOk && shuffleOk, JSON.stringify({len:seqs.len, walk:seqs.walk, falling:seqs.falling, updown:seqs.updown, once:seqs.once, shuffle:seqs.shuffle}));
  check('CHANCE at 10 %: GHOST fires more notes than DICE, DROP fires none or all of a bar; SCENE: six faces A–F, six slots, each face captured on first sight', seqs.ghosts>seqs.dice && seqs.drops<=seqs.ghosts && seqs.slots===6 && seqs.filled===6 && seqs.marks.join()==='Scene · A,Scene · B,Scene · C,Scene · D,Scene · E,Scene · F', JSON.stringify({ghosts:seqs.ghosts, drops:seqs.drops, dice:seqs.dice, slots:seqs.slots, filled:seqs.filled, marks:seqs.marks}));

  // 8. warp's stutter and freeze on a loop, send, space, master, song forms
  const misc = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);
    const s = spawn('sampler', CX, CY-TABLE_R*0.4), w = spawn('warp', CX+CTL_LINK()*0.6, CY-TABLE_R*0.4); computePatch();
    const grains = f => { setOption(w, f); const offs = []; const orig = audio.ctx.createBufferSource.bind(audio.ctx);
      audio.ctx.createBufferSource = ()=>{ const src = orig(); const st = src.start.bind(src); src.start = (t, off, d)=>{ offs.push(off); return st(t, off, d); }; return src; };
      scheduleWarpBar(s, w, entryFor(s), audio.ctx.currentTime+0.05, 0); audio.ctx.createBufferSource = orig; if(s.playing) s.playing.stop(audio.ctx.currentTime+0.06); return offs; };
    w.angle = 0.25*TAU; const frozen = grains(5), stut = grains(4), pitched = grains(0);
    const spread = a => Math.max(...a) - Math.min(...a);
    destroyObject(w); destroyObject(s);
    const sd = spawn('send', CX, CY); sd.arc = 0.7; sd.angle = 0.5*TAU; const level = sendLevel(sd), reach = sendReach(sd)/TABLE_R; destroyObject(sd);
    const o1 = spawn('osc', CX+TABLE_R*0.5, CY); const sp = spawn('space', CX, CY+TABLE_R*0.5); sp.angle = TAU*0.999; const pans = [];
    for(const f of [0,3,5]){ setOption(sp, f); updateSpace(); await new Promise(r=>setTimeout(r, 250)); pans.push(+o1.pan.pan.value.toFixed(2)); }
    destroyObject(sp);
    const m = spawn('master', CX, CY-TABLE_R*0.5); m.arc = 1; m.angle = 0.5*TAU; const faces = [];
    for(let f=0; f<6; f++){ setOption(m, f); await new Promise(r=>setTimeout(r, 200)); faces.push({ vol:+audio.master.gain.value.toFixed(2), warm:+audio.warmWet.gain.value.toFixed(2), ratio:Math.round(audio.comp.ratio.value) }); }
    destroyObject(m);
    const sg = spawn('song', CX-TABLE_R*0.4, CY+TABLE_R*0.4); const forms = []; for(let f=0; f<6; f++){ setOption(sg, f); forms.push(songForm().n+':'+songBars()); } destroyObject(sg);
    return { frozen: spread(frozen), stut: spread(stut), pitched: spread(pitched), nGrains: frozen.length, level, reach, pans, faces, forms };
  });
  const bufDur = 2;
  check('WARP on a loop: FREEZE reads one point (grains within a hair of each other), STUTTER one sixteenth over and over (a narrow spread), PITCH the whole loop; SEND: the slider is the level, the ring the reach', misc.nGrains>10 && misc.frozen<0.02 && misc.stut<bufDur*0.1 && misc.pitched>bufDur*0.8 && Math.abs(misc.level-0.7)<1e-9 && Math.abs(misc.reach-0.45)<1e-6, JSON.stringify({frozen:misc.frozen, stut:misc.stut, pitched:misc.pitched, n:misc.nGrains, level:misc.level, reach:misc.reach}));
  check('SPACE: POSITION pans a right-hand sound right, MIRROR left, MONO to the centre; MASTER: the slider is the volume, WARM drives the warm stage, LOUD limits; SONG: 88, 40, 48, 64, 72 and 64 bars', misc.pans[0]>0.3 && misc.pans[1]<-0.3 && Math.abs(misc.pans[2])<0.05 && misc.faces[0].vol>0.9 && misc.faces[4].warm>0.7 && misc.faces[0].warm<0.05 && misc.faces[5].ratio===20 && misc.faces[3].ratio===20 && misc.forms.join()==='POP SONG:88,LITTLE SONG:40,BLUES:48,AABA:64,BUILD:72,FREE:64', JSON.stringify({pans:misc.pans, faces:misc.faces, forms:misc.forms}));

  // 9. the play bodies' new faces, and the voice cube's TUNED face
  const play = await page.evaluate(async()=>{
    for(const o of [...objects]) destroyObject(o);
    const d = spawn('drums', CX, CY); const kits = [4,5].map(f=>{ setOption(d, f); return [0,1,2,3].map(p=>drumSample(d,p)).join('/'); }); destroyObject(d);
    const h = spawn('harp', CX, CY); const durs = [3,4,5].map(f=>+ksBuffer(220, f).duration.toFixed(1)); destroyObject(h);
    const w = spawn('water', CX, CY); const sent = []; w.ana = { send(m){ sent.push(m); }, node:{ connect(){}, disconnect(){} } }; setOption(w, 4); setOption(w, 5); destroyObject(w);
    const mic = spawn('mic', CX, CY); setOption(mic, 1); const wanted = micFxWanted(mic), names = micFxNames(mic).join(',');
    const msgs = []; mic.voice = { node:{ connect(){}, disconnect(){} }, send(m){ msgs.push(m); } };
    const sr = audio.ctx.sampleRate; mic.humBuf = new Float32Array(2048); mic.humAn = { getFloatTimeDomainData(b){ for(let i=0;i<b.length;i++) b[i] = 0.4*Math.sin(2*Math.PI*225*i/sr); } };
    micTuneTick(mic); micTuneTick(mic); mic.micState = 'live'; const tune = mic.tuneSemis, note = mic.micNote, ro = readout(mic)[1];
    mic.voice = null; destroyObject(mic);
    return { kits, durs, sent: sent.filter(m=>m.face!=null).map(m=>m.face+':'+m.size).join(' '), wanted, names, tune, note, ro, cfgTune: msgs.length ? msgs[msgs.length-1].cfg.tune : null };
  });
  check('DRUMS: ELECTRO and WOOD kits; HARP: BELL, GLASS, KOTO ring for different times; WATER: RAIN and DEEP (a bigger bowl) reach the model; VOICE: the TUNED face wants the processor and pulls 225 Hz toward A (57) by a fraction of a semitone', play.kits.join('|')==='EKICK/ESNARE/EHAT/CLAP|BLOCK/BONGO/SHAKER/COWBELL' && play.durs[1]>play.durs[0] && play.durs[2]<play.durs[0] && play.sent==='4:1 5:1.7' && play.wanted && play.names==='tuned' && play.note===57 && play.tune<0 && play.tune>-1 && Math.abs(play.cfgTune-play.tune)<1e-9 && /A3/.test(play.ro), JSON.stringify(play));

  // 10. a body turned over on the table keeps its state; a scene from before the kit migrates; the sheets are by body
  const cam = await page.evaluate(()=>{
    for(const o of [...objects]) destroyObject(o);
    const tnow = performance.now();
    const o = spawn('scene', CX, CY); setOption(o, 1); o.arc = 0.8; o.slots[1] = { x:1 }; o.slots[3] = { y:2 };
    cam.markers.set(markerId('scene', 1), { id:markerId('scene', 1), obj:o, last: tnow-500, ang:0, turned:0, r0:20, lift:0, cx:0, cy:0, cr:20 });
    const st = camKin(markerId('scene', 3), tnow);
    const gone = !objects.includes(o), cleared = !cam.markers.has(markerId('scene', 1));
    const o2 = spawn('scene', CX, CY); restoreObjectState(o2, st); setOption(o2, 3);
    const kept = o2.arc===0.8 && !!o2.slots[1] && o2.option===3 && !!o2.slots[3];
    const none = camKin(markerId('osc', 2), tnow);
    for(const q of [...objects]) destroyObject(q);
    const ok = loadSceneFrom({ v:5, bpm:112, key:0, scaleIdx:0, swingIdx:0, objects:[
      { type:'sampler', nx:0.3, ny:0, angle:(2.5/6)*TAU, arc:0.8, option:0 }, { type:'delay', nx:-0.3, ny:0, angle:(3.5/6)*TAU, arc:0.5, option:0 },
      { type:'rec', nx:0, ny:0.3, angle:(2.5/5)*TAU, arc:0.8, option:0 }, { type:'send', nx:0, ny:-0.3, angle:0.25*TAU, arc:0.75, option:0 },
      { type:'key', nx:0.5, ny:0.5, angle:0.1, arc:(2.5/8), option:1 } ] });
    const by = t => objects.find(q=>q.type===t);
    const mig = { sampler:LOOPS[samplerLoop(by('sampler'))], delay:delayDiv(by('delay')).n, fb:delayFb(by('delay')), rec:recBars(by('rec')), sendLevel:+sendLevel(by('send')).toFixed(2), sendReach:+(sendReach(by('send'))/TABLE_R).toFixed(2), scale:SCALES[by('key').option].name, oct:keyOct() };
    const sheet = markerSheetHTML(52), heads = (sheet.match(/<h2>/g)||[]).length, ids = [...sheet.matchAll(/id (\d+)</g)].map(m=>+m[1]);
    return { gone, cleared, kept, none, ok, mig, heads, nIds: ids.length, maxId: Math.max(...ids), hasTO: /truncated octahedron/.test(sheet), cards: cardsHTML().includes('NOISE') };
  });
  check('camera: the same body on another face takes over the state (slots, slider), the old face goes; a different type does not; a v5 scene migrates ring choices to faces (HATS, 1/4, 4 bars, send and master swapped, key scale from the slider, octave +1)', cam.gone && cam.cleared && cam.kept && cam.none===null && cam.ok && cam.mig.sampler==='HATS' && cam.mig.delay==='1/4' && Math.abs(cam.mig.fb-0.425)<0.01 && cam.mig.rec===4 && cam.mig.sendLevel===0.25 && cam.mig.sendReach===0.6 && cam.mig.scale==='minor' && cam.mig.oct===12, JSON.stringify(cam));
  check('the marker sheet is 34 bodies, 203 discs, ids within 8 bits, the truncated octahedra named; the cards know the new faces', cam.heads===34 && cam.nIds===203 && cam.maxId<=255 && cam.hasTO && cam.cards, JSON.stringify({heads:cam.heads, nIds:cam.nIds, maxId:cam.maxId, hasTO:cam.hasTO, cards:cam.cards}));

  // 11. the resin kit cuts the page's own pictures. hardware/export_glyphs.js writes hardware/glyphs.json from PICTO, make_kit.py cuts it, and the printed files are read back here
  {
    const EX = require(path.join(ROOT, 'hardware', 'export_glyphs.js')), HW = path.join(ROOT, 'hardware');
    const built = EX.build(), have = fs.existsSync(path.join(HW, 'glyphs.json')) ? fs.readFileSync(path.join(HW, 'glyphs.json'), 'utf8') : '';
    const doc = have ? JSON.parse(have) : { glyphs:{} };
    const live = await page.evaluate(()=>({ picto: Object.fromEntries([...TUIO_TYPES, ...LATER_TYPES].map(t=>[t, PICTO[t]])), types: [...TUIO_TYPES, ...LATER_TYPES], bodies: kitBodies().map(b=>({ body:b.body, shape:b.shape, ids:b.faces.map(([t,v])=>markerId(t,v)), types:b.faces.map(f=>f[0]) })) }));
    const differ = live.types.filter(t => !doc.glyphs[t] || doc.glyphs[t].d !== live.picto[t]), tight = built.report.filter(r=>r.spots.length).map(r=>r.type), redrawn = built.report.filter(r=>r.redrawn).map(r=>r.type);
    check('hardware/glyphs.json is the page\'s picture table as it stands: every block\'s entry is the PICTO the page is running, and the exporter run again writes the same file', have === built.text && differ.length===0 && Object.keys(doc.glyphs).length===live.types.length, JSON.stringify({ same: have===built.text, differ, pictures: Object.keys(doc.glyphs).length }));
    check('every picture can be cut at 1 mm in 9 mm: no gap between two ridges under 0.4 mm closes up by more than 0.1 mm2, with eight pictures changed by a rule for the relief, each still the picture its rule was written for', tight.length===0 && redrawn.length===0 && built.report.filter(r=>r.rule).length===8, JSON.stringify({ tight, redrawn, ruled: built.report.filter(r=>r.rule).map(r=>r.type+' '+r.before+'>'+r.worst), worst: Math.max(...built.report.map(r=>r.worst)) }));

    // the exporter's own flattening against the browser's: every exported point lies on the curve the page draws, and no stretch of the curve is left out
    const flat = {}; for(const t of live.types){ const g = EX.geometry(live.picto[t], 0.03); flat[t] = { s: g.strokes, f: g.fills.map(p=>p.concat([p[0]])) }; }
    const fl = await page.evaluate((flat)=>{
      const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); document.body.appendChild(svg);
      const out = { off: 0, miss: 0, len: 0, n: 0, worst: '' };
      const dseg = (x, y, a, b)=>{ const vx = b[0]-a[0], vy = b[1]-a[1], L = vx*vx+vy*vy; let k = L ? ((x-a[0])*vx+(y-a[1])*vy)/L : 0; k = Math.max(0, Math.min(1, k)); return Math.hypot(x-a[0]-k*vx, y-a[1]-k*vy); };
      for(const t in flat){ const [s, f] = PICTO[t].split('|');
        for(const [d, lines] of [[s, flat[t].s], [f, flat[t].f]]){ if(!d) continue;
          const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); svg.appendChild(p);
          const L = p.getTotalLength(), pts = []; for(let k=0; k<=Math.ceil(L/0.01); k++){ const q = p.getPointAtLength(Math.min(L, k*0.01)); pts.push([q.x, q.y]); }
          let mine = 0, off = 0, miss = 0;
          for(const line of lines){ for(let k=0;k+1<line.length;k++) mine += Math.hypot(line[k+1][0]-line[k][0], line[k+1][1]-line[k][1]);
            for(const v of line){ let m = 1e9; for(const q of pts) m = Math.min(m, Math.hypot(q[0]-v[0], q[1]-v[1])); off = Math.max(off, m); } }
          for(let k=0;k<pts.length;k+=10){ let m = 1e9; for(const line of lines) for(let j=0;j+1<line.length;j++) m = Math.min(m, dseg(pts[k][0], pts[k][1], line[j], line[j+1])); miss = Math.max(miss, m); }
          const dl = Math.abs(mine-L)/L; if(off > out.off || miss > out.miss || dl > out.len) out.worst = t;
          out.off = Math.max(out.off, off); out.miss = Math.max(out.miss, miss); out.len = Math.max(out.len, dl); out.n++; p.remove(); } }
      svg.remove(); return out;
    }, flat);
    check('the exporter flattens the pictures as the browser draws them: every exported point within 0.02 of a grid unit of the page\'s curve, no part of a curve further than 0.04 from the exported line, lengths within one percent', fl.off < 0.02 && fl.miss < 0.04 && fl.len < 0.01 && fl.n >= 39, JSON.stringify(fl));

    // the printed files. A face is read as the camera will see it after the wipe: what stands at the field's level is light, the face's own plane is dark
    const readSTL = file => { const b = fs.readFileSync(file), n = b.readUInt32LE(80), T = new Float32Array(n*9); for(let i=0;i<n;i++) for(let k=0;k<9;k++) T[i*9+k] = b.readFloatLE(84+50*i+12+4*k); return T; };
    const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]], unit = a => { const l = Math.hypot(...a); return a.map(x=>x/l); };
    const faceOf = (T, n, d) => {   // one face in its own frame, seen from outside: u to the right, v up, u x v = n
      const u = unit(cross(n, Math.abs(n[2]) < 0.9 ? [0,0,1] : [1,0,0])), v = cross(n, u), lit = [], dark = [];
      for(let i=0;i<T.length;i+=9){ let hi = 0, lo = 0; const q = [];
        for(let k=0;k<9;k+=3){ const x = T[i+k], y = T[i+k+1], z = T[i+k+2], h = x*n[0]+y*n[1]+z*n[2]-d; if(Math.abs(h-0.6) < 3e-3) hi++; else if(Math.abs(h) < 3e-3) lo++; q.push(+(x*u[0]+y*u[1]+z*u[2]).toFixed(3), +(x*v[0]+y*v[1]+z*v[2]).toFixed(3)); }
        if(hi===3) lit.push(...q); else if(lo===3) dark.push(...q); }
      return { lit, dark }; };
    const AX = [[0,0,1],[0,0,-1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]], DIAG = []; for(const a of [-1,1]) for(const b of [-1,1]) for(const c of [-1,1]) DIAG.push(unit([a,b,c]));
    const PHI = (1+Math.sqrt(5))/2, D12 = []; for(const a of [-1,1]) for(const b of [-1,1]){ D12.push(unit([a,0,b*PHI]), unit([0,a*PHI,b]), unit([a*PHI,b,0])); }
    const planes = { cube: AX.map(n=>[n,30]), to: DIAG.map(n=>[n,44]).concat(AX.map(n=>[n, 88/Math.sqrt(3)])), puck: [[[0,0,1],16],[[0,0,-1],0]], d12: D12.map(n=>[n,50]) };
    const ORDER = ['osc','sampler','rec','mic','song','water','theremin','drums','harp','marbles','hum','spheres','filter','delay','dist','reverb','chorus','crush','mod','seq','lfo','tempo','conduct','air'];
    const idOf = t => live.types.indexOf(t)*4;
    const files = live.bodies.map(b=>({ file:'print/bodies/'+b.shape+'-'+b.body+'.stl', shape:b.shape, ids:b.ids, types:b.types }));
    files.push({ file:'print/kit-faces/d12-set-1.stl', shape:'d12', ids:ORDER.slice(0,12).map(idOf), types:ORDER.slice(0,12) }, { file:'print/kit-faces/d12-set-4.stl', shape:'d12', ids:ORDER.slice(12).map(idOf), types:ORDER.slice(12) },
               { file:'print/kit/cube-60-osc.stl', shape:'cube', ids:[0,1,2,3], types:['osc','osc','osc','osc'] });
    await page.evaluate(()=>{
      window.PAINT = (f, pxmm, W, H)=>{ const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d', { willReadFrequently:true });
        g.fillStyle = '#3a3f48'; g.fillRect(0, 0, W, H);                       // the TV, dim
        for(const [tris, col] of [[f.dark, '#1a1d22'], [f.lit, '#d9dde3']]){ g.fillStyle = col; g.strokeStyle = col; g.lineWidth = 0.6; g.beginPath();
          for(let i=0;i<tris.length;i+=6){ g.moveTo(W/2+tris[i]*pxmm, H/2-tris[i+1]*pxmm); g.lineTo(W/2+tris[i+2]*pxmm, H/2-tris[i+3]*pxmm); g.lineTo(W/2+tris[i+4]*pxmm, H/2-tris[i+5]*pxmm); g.closePath(); }
          g.fill(); g.stroke(); }
        return g; };
      /* a picture as ink in an N x N box, the ink touching the box's sides: tris in mm (already turned upright), or the page's own entry drawn by the canvas at a stroke of `w` of the box */
      window.BOXED = (draw, N)=>{ const M = N*3, cv = document.createElement('canvas'); cv.width = M; cv.height = M; const g = cv.getContext('2d', { willReadFrequently:true });
        const ext = ()=>{ const d = g.getImageData(0, 0, M, M).data; let x0 = M, x1 = -1, y0 = M, y1 = -1; for(let y=0;y<M;y++) for(let x=0;x<M;x++) if(d[(y*M+x)*4+3] > 127){ if(x<x0) x0 = x; if(x>x1) x1 = x; if(y<y0) y0 = y; if(y>y1) y1 = y; } return [x0, x1+1, y0, y1+1]; };
        let k = 1, e = null;
        for(let it=0; it<7; it++){ g.setTransform(1,0,0,1,0,0); g.clearRect(0, 0, M, M); draw(g, k, M/2, M/2); e = ext(); const span = Math.max(e[1]-e[0], e[3]-e[2]); if(span <= 0) return null; if(Math.abs(span-N) < 0.75) break; k *= draw.grow ? draw.grow(span, N, k) : N/span; }
        const d = g.getImageData(0, 0, M, M).data, out = new Uint8Array(N*N), ox = Math.round((e[0]+e[1])/2-N/2), oy = Math.round((e[2]+e[3])/2-N/2);
        for(let y=0;y<N;y++) for(let x=0;x<N;x++){ const X = x+ox, Y = y+oy; out[y*N+x] = X>=0 && Y>=0 && X<M && Y<M && d[(Y*M+X)*4+3] > 127 ? 1 : 0; }
        return out; };
      window.LIDS = (tris, a, N)=>{ const up = [Math.cos(a), Math.sin(a)], rt = [Math.sin(a), -Math.cos(a)];   // seen from outside: 'right' is a quarter turn clockwise from 'up'
        const P = []; let cx = 0, cy = 0; for(let i=0;i<tris.length;i+=2){ const x = tris[i]*rt[0]+tris[i+1]*rt[1], y = tris[i]*up[0]+tris[i+1]*up[1]; P.push(x, y); cx += x; cy += y; } cx /= P.length/2; cy /= P.length/2;
        return BOXED((g, k, mx, my)=>{ g.fillStyle = '#000'; g.strokeStyle = '#000'; g.lineWidth = 0.5; g.beginPath(); for(let i=0;i<P.length;i+=6){ g.moveTo(mx+(P[i]-cx)*k, my-(P[i+1]-cy)*k); g.lineTo(mx+(P[i+2]-cx)*k, my-(P[i+3]-cy)*k); g.lineTo(mx+(P[i+4]-cx)*k, my-(P[i+5]-cy)*k); g.closePath(); } g.fill(); g.stroke(); }, N); };
      window.PAGEPIC = (type, w, N, mirror)=>{ const [s, f] = PICTO[type].split('|'), ps = s ? new Path2D(s) : null, pf = f ? new Path2D(f) : null;
        const draw = (g, k, mx, my)=>{ g.translate(mx, my); g.scale(mirror ? -k : k, k); g.translate(-12, -12); g.lineWidth = w*N/k; g.lineCap = 'round'; g.lineJoin = 'round'; g.fillStyle = '#000'; g.strokeStyle = '#000'; if(ps) g.stroke(ps); if(pf) g.fill(pf); };
        draw.grow = (span, N, k)=> ps ? Math.max(0.2, (N-w*N)/Math.max(1, span-w*N)) : N/span;   // the stroke does not grow with the picture, so only what is left of the box scales
        return BOXED(draw, N); };
      window.IOU = (a, b)=>{ let i = 0, u = 0; for(let k=0;k<a.length;k++){ if(a[k] && b[k]) i++; if(a[k] || b[k]) u++; } return u ? i/u : 0; };
    });
    const R0 = { cube:26, to:26, puck:30, d12:27 }, seen = [], wrong = [], pics = {}, large = {};
    let bare = 0;
    let codeFaces = 0;
    for(const F of files){
      const T = readSTL(path.join(HW, F.file));
      for(const [n, d] of planes[F.shape]){
        const f = faceOf(T, n, d); if(!f.lit.length && !f.dark.length){ wrong.push(F.file+' has no face at '+n.map(x=>x.toFixed(2))); continue; }
        const r = await page.evaluate(({ f, R, shape, types, w9, w12 })=>{
          const out = { ids: {}, r: 0 };
          for(const pxmm of [1.4, 1.0]){ const g = PAINT(f, pxmm, 480, 360), found = detectMarkers(g.getImageData(0, 0, 480, 360).data, 480, 360); out.ids[pxmm] = found.map(m=>m.id); if(pxmm===1.4 && found[0]) out.r = found[0].r/(R*pxmm); }
          /* what stands outside the disc is the picture: in the corners of a code face, or large on a face without a code */
          const lids = []; for(let i=0;i<f.lit.length;i+=6){ let far = 0; for(let k=0;k<6;k+=2) if(Math.hypot(f.lit[i+k], f.lit[i+k+1]) > R+1) far++; if(far===3 || !out.ids[1.4].length) lids.push(...f.lit.slice(i, i+6)); }
          out.lids = lids.length/6;
          if(out.ids[1.4].length===1 && lids.length){ const mt = markerType(out.ids[1.4][0]); out.type = mt && mt.type;
            let rmax = 0; for(let i=0;i<f.dark.length;i+=2) rmax = Math.max(rmax, Math.hypot(f.dark[i], f.dark[i+1]));
            const corners = []; for(let i=0;i<f.dark.length;i+=2) if(Math.hypot(f.dark[i], f.dark[i+1]) > rmax-0.01){ const a = Math.atan2(f.dark[i+1], f.dark[i]); if(!corners.some(c=>Math.abs(((a-c+Math.PI*3)%(Math.PI*2))-Math.PI) < 0.1)) corners.push(a); }
            out.corners = corners.length; const half = Math.PI/corners.length, N = 90, ref = PAGEPIC(out.type, w9, N), mir = PAGEPIC(out.type, w9, N, true); out.self = IOU(ref, mir); out.iou = 1; out.mirror = 0;
            for(const a of corners){ const mine = []; for(let i=0;i<lids.length;i+=6){ const m = Math.atan2(lids[i+1]+lids[i+3]+lids[i+5], lids[i]+lids[i+2]+lids[i+4]); if(Math.abs(((m-a+Math.PI*3)%(Math.PI*2))-Math.PI) < half) mine.push(...lids.slice(i, i+6)); }
              const pic = mine.length ? LIDS(mine, a, N) : null; out.iou = Math.min(out.iou, pic ? IOU(pic, ref) : 0); out.mirror = Math.max(out.mirror, pic ? IOU(pic, mir) : 0); } }
          else if(!out.ids[1.4].length && lids.length){ out.large = {};   // a face without a code: which block's picture is it, and which way up? try each of the body's blocks, turned by eighths
            for(const t of [...new Set(types)]){ const N = 120, ref = PAGEPIC(t, w12, N), mir = PAGEPIC(t, w12, N, true); let best = 0, bm = 0;
              for(let q=0;q<8;q++){ const pic = LIDS(lids, q*Math.PI/4, N); best = Math.max(best, IOU(pic, ref)); bm = Math.max(bm, IOU(pic, mir)); } out.large[t] = [+best.toFixed(3), +bm.toFixed(3)]; } }
          return out;
        }, { f, R: R0[F.shape], shape: F.shape, types: F.types, w9: doc.corner.stroke, w12: doc.whole.stroke });
        const one = r.ids[1.4].length===1 && r.ids[1.0].length===1 && r.ids[1.4][0]===r.ids[1.0][0] ? r.ids[1.4][0] : null;
        if(r.ids[1.4].length || r.ids[1.0].length){ codeFaces++; if(one===null || !F.ids.includes(one) || Math.abs(r.r-1) > 0.08) wrong.push(F.file+' '+JSON.stringify(r.ids)+' r '+r.r.toFixed(2)); else seen.push(F.file+':'+one); }
        else if(!r.large) bare++;
        if(r.type && F.shape!=='puck'){ const p = pics[r.type] = pics[r.type] || { iou: 1, mirror: 0, self: r.self, n: 0, sides: {} }; p.iou = Math.min(p.iou, r.iou); p.mirror = Math.max(p.mirror, r.mirror); p.n++; p.sides[r.corners] = 1; }
        if(r.large) for(const t in r.large){ if(r.large[t][0] > 0.6) (large[t] = large[t] || []).push(r.large[t]); }
      }
    }
    const want = files.reduce((n, F)=>n+F.ids.length, 0), each = new Set(seen);
    check('the printed files read: every code face of the 34 bodies, the two dice and the four-face cube, painted as after the wipe and seen by the page\'s own detector at 1.4 and 1.0 px/mm, is one marker with an id of its body and the disc at its true size; 219 faces, every id once', wrong.length===0 && codeFaces===want && each.size===want && want===219, JSON.stringify({ want, codeFaces, distinct: each.size, wrong: wrong.slice(0, 6) }));
    const ruled = new Set(built.report.filter(r=>r.rule).map(r=>r.type)), list = live.types.filter(t=>t!=='send');
    const low = list.filter(t => !pics[t] || pics[t].iou < (ruled.has(t) ? 0.5 : 0.8)), flipped = list.filter(t => pics[t] && pics[t].self < 0.7 && pics[t].mirror > pics[t].iou-0.05);
    check('the picture standing in every corner of a face is the page\'s picture of that face\'s block: laid over the PICTO entry as the browser draws it (stroke a ninth of the box), they share four fifths of their ink (half, for the eight a rule changed), upright toward the corner, and none is its mirror image', low.length===0 && flipped.length===0 && list.every(t=>pics[t]), JSON.stringify({ low: low.map(t=>t+' '+(pics[t] ? pics[t].iou.toFixed(2) : 'none')), flipped, least: list.map(t=>[t, pics[t] ? +pics[t].iou.toFixed(2) : 0]).sort((a,b)=>a[1]-b[1]).slice(0, 10).map(x=>x.join(' ')), faces: list.reduce((n,t)=>n+(pics[t] ? pics[t].n : 0), 0) }));
    const bigOK = ['lfo','key','tune','motion','tempo'].filter(t => large[t] && large[t].every(([a, m]) => a > 0.8 && (t==='tune' || a > m+0.1)));
    check('a face without a code carries its body\'s picture large and whole, as the page draws it (stroke a twelfth): the six squares of the three truncated octahedra, the two spare faces of the motion cube and the clock\'s one', bigOK.length===5 && (large.lfo||[]).length===6 && (large.key||[]).length===6 && (large.tune||[]).length===6 && (large.motion||[]).length===2 && (large.tempo||[]).length===1 && bare===2, JSON.stringify({ large: Object.fromEntries(Object.entries(large).map(([t, v])=>[t, v.length+' faces, '+Math.min(...v.map(x=>x[0]))+' (mirrored '+Math.max(...v.map(x=>x[1]))+')'])), bare }));
    await page.evaluate(()=>{ delete window.PAINT; delete window.BOXED; delete window.LIDS; delete window.PAGEPIC; delete window.IOU; });
  }

  console.log(res.join('\n')); console.log('errors', errors);
  await browser.close(); process.exit(res.some(r=>r.startsWith('FAIL'))||errors.length?1:0);
})().catch(e=>{ console.error('CRASH',e); process.exit(2); });
