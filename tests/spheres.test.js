// Lumatable: the music of the spheres. The orrery's accuracy, God-mode physics, ships; then the music: Holst's own notes held to the score, how loud, how it carries on, what stops it.   node tests/spheres.test.js
let pw; try{ pw = require('playwright'); }catch(e){ pw = require('/opt/node22/lib/node_modules/playwright'); }
const { chromium } = pw;
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SHOTS = path.join(__dirname, 'shots'); fs.mkdirSync(SHOTS, { recursive:true });
const CHROME = process.env.PLAYWRIGHT_CHROMIUM || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
(async()=>{
  const browser = await chromium.launch({ executablePath:CHROME, args:['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport:{ width:1280, height:800 } });
  const errors = [];
  page.on('pageerror', e=>errors.push('pageerror: '+e.message));
  page.on('console', m=>{ if(m.type()==='error' && !/ERR_CONNECTION|ERR_TUNNEL/.test(m.text())) errors.push(m.type()+': '+m.text()); });
  await page.route('http://localhost/**', route=>{ const u=new URL(route.request().url()); const p=path.join(ROOT,u.pathname);
    if(!fs.existsSync(p)) return route.fulfill({status:404,body:'nope'}); route.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(p)}); });
  await page.goto('http://localhost/prototype/index.html');
  await page.click('#begin'); await page.waitForTimeout(500);
  const results=[]; const check=(n,ok,i)=>results.push((ok?'PASS ':'FAIL ')+n+(i?' · '+i:''));
  const level = ()=>page.evaluate(()=>{ const o=spheres.puck; o.an.getFloatTimeDomainData(o.wave); let s=0; for(const v of o.wave) s+=v*v; return Math.sqrt(s/o.wave.length); });

  // 1. the orrery: bodies, moon counts, Kepler ratios
  const orr = await page.evaluate(async()=>{
    const osc = objects.find(o=>o.type==='osc');
    const p = spawn('spheres', CX+0.8*TABLE_R, CY+0.8*TABLE_R); computePatch();
    const moons = Object.fromEntries(spheres.bodies.filter(b=>!b.sun).map(b=>[b.n, b.moons.length]));
    const merc = spheres.bodies.find(b=>b.n==='Mercury'), nep = spheres.bodies.find(b=>b.n==='Neptune');
    const a0m = Math.atan2(merc.y-CY, merc.x-CX), a0n = Math.atan2(nep.y-CY, nep.x-CX);
    spheres.t = 0.2408; spheresPlaceOrrery();   // one Mercury year later
    const a1m = Math.atan2(merc.y-CY, merc.x-CX), a1n = Math.atan2(nep.y-CY, nep.x-CX);
    const dm = Math.abs(Math.atan2(Math.sin(a1m-a0m), Math.cos(a1m-a0m))), dn = Math.abs(Math.atan2(Math.sin(a1n-a0n), Math.cos(a1n-a0n)));
    const oscGain = osc && osc.out ? osc.out.gain.value : null;
    await new Promise(r=>setTimeout(r,120));
    return { on:spheres.on, n:spheres.bodies.length, moons, belt:spheres.belt.length, dm, dn, expectN: TAU*0.2408/164.79,
             radii: spheres.bodies.filter(b=>!b.sun).map(b=>+(b.orbitR/TABLE_R).toFixed(2)), oscMuted: osc ? osc.out.gain.value < 0.05 : true };
  });
  const mOK = orr.moons.Jupiter===95 && orr.moons.Saturn===146 && orr.moons.Uranus===28 && orr.moons.Neptune===16 && orr.moons.Earth===1 && orr.moons.Mars===2 && orr.moons.Pluto===5 && orr.moons.Mercury===0 && orr.moons.Venus===0;
  const rOK = orr.radii.every((r,i)=>i===0 || r>orr.radii[i-1]) && orr.radii[0]>0.15 && orr.radii[orr.radii.length-1]<0.97;
  check('orrery: Sun + 10 worlds, real moon counts, belt, orbits in order and on the disc', orr.on && orr.n===11 && mOK && orr.belt===150 && rOK, JSON.stringify({n:orr.n, moons:orr.moons, belt:orr.belt, radii:orr.radii}));
  check('Kepler: Mercury does one orbit while Neptune barely moves; the other blocks fall silent', Math.abs(orr.dm)<0.02 && Math.abs(orr.dn-orr.expectN)<0.002 && orr.oscMuted, JSON.stringify({dm:orr.dm, dn:orr.dn, expect:orr.expectN, oscMuted:orr.oscMuted}));

  // 2. touch: Jupiter's kettle drums, a moon's tinkle, Saturn's rings
  const quiet = await level();
  const touch = await page.evaluate(async()=>{
    const jup = spheres.bodies.find(b=>b.n==='Jupiter');
    const ev=(type,x,y,id)=>canvas.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:y,pointerId:id||21,pointerType:'touch',pressure:0.5,bubbles:true}));
    ev('pointerdown', jup.x, jup.y); ev('pointerup', jup.x, jup.y);
    await new Promise(r=>setTimeout(r,650));
    spheres.puck.an.getFloatTimeDomainData(spheres.puck.wave); let s=0; for(const v of spheres.puck.wave) s+=v*v; const lv=Math.sqrt(s/spheres.puck.wave.length);
    const sat = spheres.bodies.find(b=>b.n==='Saturn');
    const bands = []; for(let f=1.3; f<=2.7; f+=0.1) bands.push(sphRingBand(sat, sat.x+f*sat.r, sat.y));
    const m = jup.moons[0], mp = sphMoonPos(jup, m); const hit = sphBodyAt(mp.x, mp.y);
    const sunHit = sphBodyAt(CX, CY);
    return { lv, bands: [...new Set(bands)].join(','), moonHit: !!(hit && hit.moon && hit.moon.n==='Io'), sunHit: !!(sunHit && sunHit.body && sunHit.body.sun) };
  });
  check('a tap on Jupiter sounds; rings have five bands; a moon and the Sun are touchable', touch.lv>quiet+0.01 && touch.bands.includes('0') && touch.bands.includes('4') && touch.moonHit && touch.sunHit, JSON.stringify({...touch, quiet}));

  // 3. God mode: circular orbits hold, a flick throws a world, a finger blocks an orbit
  const god = await page.evaluate(async()=>{
    const p = spheres.puck; cycleOption(p);   // ORRERY -> GOD MODE
    const earth = spheres.bodies.find(b=>b.n==='Earth'); const r0 = Math.hypot(earth.x-CX, earth.y-CY);
    for(let i=0;i<120;i++) spheresPhysics(1/60);   // two seconds of gravity
    const r1 = Math.hypot(earth.x-CX, earth.y-CY);
    const alive0 = spheres.bodies.length;
    const ev=(type,x,y,id)=>canvas.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:y,pointerId:id||22,pointerType:'touch',pressure:0.5,bubbles:true}));
    const mars = spheres.bodies.find(b=>b.n==='Mars'); const v0 = Math.hypot(mars.vx, mars.vy);
    const realNow = performance.now.bind(performance); let fake = realNow(); performance.now = ()=>fake;
    ev('pointerdown', mars.x, mars.y); for(let i=1;i<=5;i++){ fake+=16; ev('pointermove', mars.x+i*30, mars.y-i*30); } ev('pointerup', mars.x+150, mars.y-150);
    performance.now = realNow;
    const v1 = Math.hypot(mars.vx, mars.vy);
    return { god:spheres.god, orbitHeld: Math.abs(r1-r0) < r0*0.06, alive0, flicked: v1 > v0*1.5, v0, v1 };
  });
  check('God mode: gravity keeps Earth on its orbit; a flick throws Mars', god.god && god.orbitHeld && god.flicked, JSON.stringify(god));

  // 4. collisions: a slow meeting merges, a fast one shatters into new worlds; the Sun eats what falls in
  const col = await page.evaluate(()=>{
    const find = n => spheres.bodies.find(b=>b.n===n && b.alive);
    const n0 = spheres.bodies.length;
    const v = find('Venus'), m = find('Mercury'); m.x = v.x + v.r*0.5; m.y = v.y; m.vx = v.vx; m.vy = v.vy;
    spheresPhysics(1/60); const afterMerge = spheres.bodies.length; const merged = spheres.bodies.find(b=>/Venus\+Mercury|Mercury\+Venus/.test(b.n));
    const j = find('Jupiter'), s = find('Saturn'); const vE = Math.sqrt(spheres.GM/(TABLE_R*0.35));
    s.x = j.x + j.r*0.5; s.y = j.y; s.vx = j.vx + vE*2; s.vy = j.vy;
    spheres.clock += 1; spheresPhysics(1/60); const afterShatter = spheres.bodies.length; const debris = spheres.bodies.filter(b=>b.debris).length;
    spheres.clock += 1; const e = find('Earth'); e.x = CX + 2; e.y = CY; const sunR0 = spheres.bodies[0].r; spheresPhysics(1/60);
    return { n0, afterMerge, merged: !!merged, afterShatter, debris, eaten: !find('Earth'), sunNote: !!(spheres.note && /EARTH HAS FALLEN INTO THE SUN/.test(spheres.note.txt)), sunGrew: spheres.bodies[0].r > sunR0, sparks: spheres.sparks.length };
  });
  check('collisions: slow = merge, fast = shatter into debris, the Sun consumes and says so', col.afterMerge===col.n0-1 && col.merged && col.afterShatter>col.afterMerge && col.debris>=3 && col.eaten && col.sunNote && col.sunGrew && col.sparks>20, JSON.stringify(col));

  // 4b. the rim: a world flung at the edge usually leaves the solar system, sometimes bounces back
  const rim = await page.evaluate(()=>{
    let left=0, bounced=0;
    for(let trial=0; trial<40; trial++){
      spheres.bodies = spheres.bodies.filter(b=>b.sun);
      const b = { n:'Testworld', x:CX+TABLE_R*0.92, y:CY, vx:TABLE_R*3, vy:0, m:1, r:5*S, col:'#fff', hue:'#888', moons:[], alive:true, spin:0 };
      spheres.bodies.push(b);
      for(let i=0;i<10;i++) spheresPhysics(1/60);   // long enough to reach the rim, short enough that a bounce cannot cross the disc and reach the Sun
      if(b.leaving || !b.alive) left++; else bounced++;
    }
    const noteShown = !!spheres.note;
    return { left, bounced, noteShown };
  });
  check('the rim: one world in five that reaches it leaves (about 20%), the rest bounce, and it says who left', rim.left>=2 && rim.left<=16 && rim.bounced>=24 && rim.left+rim.bounced===40 && rim.noteShown, JSON.stringify(rim));

  // 5. ships: a rocket to the Moon lands, a starship tries for Mars, a visitor comes and goes
  const ships = await page.evaluate(async()=>{
    spheres.bodies = spheres.bodies.filter(b=>b.sun); cycleOption(spheres.puck);   // back to the orrery: the solar system is rebuilt
    const rebuilt = spheres.bodies.length===11 && !spheres.god;
    spheres.nextRocket = 0; spheres.nextShip = 0; spheres.nextAlien = 0;
    spheresTick(1/60);
    const kinds = spheres.ships.map(s=>s.kind).sort().join(',');
    let landed = false, gone = false;
    for(let i=0;i<60*14;i++){ spheresTick(1/60); }
    const earth = spheres.bodies.find(b=>b.n==='Earth');
    landed = (earth.flags||0) >= 1;
    for(let i=0;i<60*30;i++){ spheresTick(1/60); if(!spheres.ships.some(s=>s.kind==='alien')) break; }
    gone = !spheres.ships.some(s=>s.kind==='alien');
    return { rebuilt, kinds, landed, gone, ships: spheres.ships.length };
  });
  check('ships: rocket, starship and alien appear; the rocket lands on the Moon; the visitor leaves', ships.rebuilt && ships.kinds==='alien,rocket,starship' && ships.landed && ships.gone, JSON.stringify(ships));

  // 6. leaving: the table comes back
  const exit = await page.evaluate(async()=>{
    const osc = objects.find(o=>o.type==='osc');
    destroyObject(spheres.puck); await new Promise(r=>setTimeout(r,120));
    return { on: spheres.on, oscBack: osc ? osc.out.gain.value > 0.5 : true, n: objects.length };
  });
  check('removing the puck brings the table back', !exit.on && exit.oscBack, JSON.stringify(exit));

  await page.evaluate(()=>{ for(const o of [...objects]) destroyObject(o); const p=spawn('spheres', CX+0.86*TABLE_R, CY+0.86*TABLE_R); spheres.nextRocket=0; spheres.nextAlien=0; spheresTick(1/60); for(let i=0;i<90;i++) spheresTick(1/60); });
  await page.waitForTimeout(400);
  await page.screenshot({ path:path.join(SHOTS,'spheres.png') });
  await page.evaluate(()=>{ cycleOption(spheres.puck); const j=spheres.bodies.find(b=>b.n==='Jupiter'), s=spheres.bodies.find(b=>b.n==='Saturn'); const vE=Math.sqrt(spheres.GM/(TABLE_R*0.35)); s.x=j.x+j.r*0.5; s.y=j.y; s.vx=j.vx+vE*2; s.vy=j.vy; spheresPhysics(1/60); for(let i=0;i<10;i++) spheresTick(1/60); });
  await page.waitForTimeout(200);
  await page.screenshot({ path:path.join(SHOTS,'spheres-god.png') });

  // ================= the music: Holst's own notes, how loud, how it carries on, and when it stops ===================================================================
  const mus = await browser.newPage({ viewport:{ width:1180, height:820 }, hasTouch:true });
  mus.on('pageerror', e=>errors.push('pageerror: '+e.message));
  await mus.route('http://localhost/**', route=>{ const p=path.join(ROOT,new URL(route.request().url()).pathname); if(!fs.existsSync(p)) return route.fulfill({status:404,body:'nope'}); route.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(p)}); });
  await mus.goto('http://localhost/prototype/index.html'); await mus.click('#begin'); await mus.waitForTimeout(500);
  const helpers = ()=>{   /* a page of music played into an offline copy of the page's way out: what it schedules, and how loud it comes to the speakers, whatever else the machine is doing */
    window.WAIT = ms=>new Promise(r=>setTimeout(r,ms));
    window.UNTIL = async (f, ms)=>{ const t=performance.now(); while(!f() && performance.now()-t < ms) await WAIT(20); return !!f(); };
    window.SPOT = w=>{ const b=spheres.bodies.find(q=>q.n===w); return [b.x,b.y]; };
    { const raf=window.requestAnimationFrame.bind(window), kept=[]; let on=true; window.requestAnimationFrame=f=>on ? raf(f) : (kept.push(f), 0); window.PICTURE=v=>{ on=v; if(v) for(const f of kept.splice(0)) raf(f); }; }   // the picture stands still while something is only listened to
    /* how many players sound at once, counted at the sources themselves and not by the conductor's own count (that count was once cut off at 48, and said 48 while 169 played) */
    if(!window.CROWD){ const all=[], AS=AudioScheduledSourceNode.prototype, BS=AudioBufferSourceNode.prototype, start=BS.start, stop=AS.stop, own=n=>n.loop||!n.buffer ? 1e9 : n.at0+n.buffer.duration/n.playbackRate.value;
      BS.start=function(t, ...r){ this.at0=Math.max(t||0, this.context.currentTime); this.to0=own(this); all.push(this); return start.call(this, t, ...r); }; BS.stop=function(t, ...r){ this.to0=Math.min(Math.max(t||0, this.context.currentTime), own(this)); return stop.call(this, t, ...r); };
      window.CROWD=ctx=>{ const ev=[]; for(const n of all) if(n.context===ctx && n.to0>n.at0) ev.push([n.at0,1],[n.to0,-1]); all.length=0; ev.sort((a,b)=>a[0]-b[0]||a[1]-b[1]); let n=0, most=0, since=0, longest=0; for(const [t,d] of ev){ if(n<=48 && n+d>48) since=t; if(n>48 && n+d<=48) longest=Math.max(longest, t-since); n+=d; most=Math.max(most, n); } return { most, over48ms:Math.round(longest*1000) }; }; }
    window.STILL = ()=>{ spheres.nextRocket=spheres.nextShip=spheres.nextAlien=1e9; };
    window.OFFLINE = async (run, sec, listen)=>{
      const real=audio, p=spheres.puck, LEAD=0.3, sr=real.ctx.sampleRate, ctx=new OfflineAudioContext(2, Math.ceil((sec+(listen ? LEAD : 0))*sr), sr), G=v=>{ const g=ctx.createGain(); g.gain.value=v; return g; };
      const amp=G(playLevel(p)), master=G(0.55), comp=ctx.createDynamicsCompressor(), lim=ctx.createDynamicsCompressor(), trim=G(0.88); comp.threshold.value=-16; comp.ratio.value=8; lim.threshold.value=-2; lim.knee.value=0; lim.ratio.value=20; lim.attack.value=0.002; lim.release.value=0.08;
      amp.connect(master); master.connect(comp); comp.connect(lim); lim.connect(trim); trim.connect(ctx.destination); const out={}; let from=0, wrong=null;
      const go=()=>{ const keep=Object.assign({}, band), amp0=p.amp, bus0=p.bus, bed0=spheres.bedT; from=ctx.currentTime;
        try{ audio=Object.assign({}, real, { ctx, master }); p.amp=amp; p.bus=null; Object.assign(band, { acts:[], voices:[], log:[], next:{}, air:null, taken:0, left:0, woke:performance.now() }); run(); out.log=band.log; out.crowd=CROWD(ctx); out.lost=[band.taken, band.left]; }catch(e){ wrong=e; }
        finally{ audio=real; p.amp=amp0; p.bus=bus0; Object.assign(band, keep); spheres.bedT=bed0; } };
      if(!listen){ go(); if(wrong) throw wrong; return out; }
      ctx.suspend(LEAD).then(()=>{ go(); ctx.resume(); });   // the music begins a little way in: compressors that have only just begun swallow a tenth of a second, and the page's have long been running
      PICTURE(false); let b; try{ b=await ctx.startRendering(); } finally{ PICTURE(true); } if(wrong) throw wrong; const C=Math.round(from*sr), L=b.getChannelData(0).subarray(C), R=b.getChannelData(1).subarray(C), W=Math.round(sr*0.4), F=Math.round(sr*0.15); let s=0, best=0, pk=0, f=0; const x=new Float32Array(L.length);
      for(let i=0;i<L.length;i++){ x[i]=(L[i]+R[i])/2; pk=Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); s+=x[i]*x[i]; if(i>=W) s-=x[i-W]*x[i-W]; if(s/W>best) best=s/W; if(i<F) f+=x[i]*x[i]; } const dB=v=>+(10*Math.log10(v+1e-12)).toFixed(1);
      return Object.assign(out, { loud:dB(best), peak:+(20*Math.log10(pk+1e-12)).toFixed(1), first:dB(f/F) }); };
    window.PAGE = (who, no)=>()=>{ bandAct(who, no, { t0:audio.ctx.currentTime+0.02, kind:who[0]==='~' ? 'cue' : 'theme' }); bandTick(1e9); };
  };
  await mus.evaluate(helpers);
  const made = await mus.evaluate(async()=>{ for(const o of [...objects]) destroyObject(o); const t=performance.now(), t0=audio.ctx.currentTime; const p=spawn('spheres', CX-0.62*TABLE_R, CY+0.62*TABLE_R); p.angle=TAU*0.999; computePatch(); STILL(); const left=orch.left; await UNTIL(()=>band.log.length, 3000); const low={ madeBefore:left===0, afterMs:band.log.length ? Math.round((band.log[0].t-t0)*1000) : -1, who:band.log.length ? band.log[0].who : '' }; const all=await UNTIL(()=>orch.left===0, 40000); const K=Object.values(orch.kit).flat(); await UNTIL(()=>band.log.some(e=>e.who==='~enter'), 3000); low.thenAll=band.log.some(e=>e.who==='~enter'); return { all, low, ms:Math.round(performance.now()-t), sections:Object.keys(orch.kit).length, pieces:K.length, MB:+(K.reduce((s,r)=>s+r.b.length*4, 0)/1e6).toFixed(1) }; });
  check('the orchestra is made once, off the page\'s own thread: 23 sections, under 30 MB', made.all && made.sections===23 && made.MB<30, JSON.stringify(made));
  check('the sky answers at once even when its orchestra has not been made yet: a low chord within a third of a second, and the way in as soon as the first sections are there (it was silent for up to 1.2 s)', !made.low.madeBefore && made.low.who==='low' && made.low.afterMs>=0 && made.low.afterMs<330 && made.low.thenAll, JSON.stringify(made.low));

  /* tests/planets-score.json is the 1921 score (two transcriptions reconciled), cut into the pieces the sky plays, and knows nothing of the page. What is compared is not
     only the strings in the page but what the conductor hands to the players: which note, when, for how long. */
  const SCORE = JSON.parse(fs.readFileSync(path.join(__dirname,'planets-score.json'),'utf8')).parts;
  const kept = await mus.evaluate(async parts=>{ const wrong=[], logs={}; let notes=0;
    for(const w of Object.keys(HOLST)) for(let i=0;i<HOLST[w].length;i++) logs[w+i]=(await OFFLINE(PAGE(w,i), 1)).log;
    for(const c of parts){ const P=skyPage(c.world, c.page), tr0=(/^([a-z]{2})([+-]\d+)?/.exec(HOLST[c.world][c.page][4+c.part])||[])[2]*1||0, roll=/ r:/.test(HOLST[c.world][c.page][4+c.part]), short=+((/ s([\d.]+)/.exec(HOLST[c.world][c.page][4+c.part].split(':')[0])||[])[1]||1);
      const want=[]; for(const [m,t,d] of c.notes) for(let r=0; r===0 || (c.loop && t+r*c.loop<P.n-1e-6); r++) want.push([m, t+r*c.loop, d]);
      const got=logs[c.world+c.page].filter(e=>e.p===c.part && e.w===0).map(e=>[e.m-tr0, e.b, e.d/short, e.t]);
      const by=(a,b)=>a[1]-b[1]||a[0]-b[0]; want.sort(by); got.sort(by); notes+=want.length; const shift=tr0-c.shift;   // (an instrument may double the line an octave away: the line itself is the score's)
      const bad=want.length!==got.length ? 'has '+got.length+' notes, not '+want.length : want.findIndex((n,k)=>n[0]!==got[k][0]-(shift===0 ? 0 : 0)+0 || Math.abs(n[1]-got[k][1])>0.004 || got[k][3]-0.02-P.sec(n[1])<-0.004 || got[k][3]-0.02-P.sec(n[1])>(roll ? 0.12 : 0.004) || Math.abs(got[k][2]-(P.sec(n[1]+n[2]*short)-P.sec(n[1]))/short)>0.02);
      if(bad!==-1) wrong.push(c.world+' '+(c.page+1)+' '+c.from+': '+bad); }
    return { parts:parts.length, notes, wrong:wrong.slice(0,6), n:wrong.length }; }, SCORE);
  check('what the sky plays for Mars, Venus, Mercury, Jupiter, Saturn, Uranus and Neptune is what Holst wrote: every note of every part cut from the 1921 score is given to a player at the score\'s pitch, on its beat and for its length (Jupiter\'s hymn, Saturn\'s chords and Venus\'s horn used to be other notes, put together from memory)', kept.n===0 && kept.parts>130 && kept.notes>3700, JSON.stringify(kept));
  const known = await mus.evaluate(()=>{ const first=(w,no,n)=>{ const P=skyPage(w,no), m=P.ev.filter(e=>e.r==='m' && e.w===0), p0=m[0].p, top=new Map(); for(const e of m) if(e.p===p0 && (!top.has(e.b)||top.get(e.b)<e.m)) top.set(e.b,e.m); return [...top.values()].slice(0,n).map(m=>'C Db D Eb E F Gb G Ab A Bb B'.split(' ')[m%12]).join(' '); };
    const o=skyPage('Mars',0).ev.filter(e=>e.i==='ti' && e.b<5).map(e=>+e.b.toFixed(2)); return { Mars:first('Mars',0,3), five:o.join(), first:Math.min(...skyPage('Mars',0).ev.filter(e=>e.i==='ti').map(e=>e.b)), Venus:first('Venus',0,4), Jupiter:first('Jupiter',0,6), hymn:first('Jupiter',1,9), hymnPages:HOLST.Jupiter.length, Saturn:[...new Set(skyPage('Saturn',0).ev.filter(e=>e.i==='fl' && e.b>=1 && e.b<5).map(e=>e.m))].join(), Uranus:first('Uranus',0,4), Neptune:skyPage('Neptune',0).ev.filter(e=>e.i==='ch' && e.b<4).map(e=>e.m).sort((a,b)=>a-b).join() }; });
  check('each opens with what it is known by: Mars five in a bar from the first instant and G, D, D flat over it; Venus F, G, A flat, B flat on the horn; Jupiter the horns\' A, B, G, B, A, B and then the big tune, G, B flat, C, C, E flat; Saturn two chords a tone apart; Uranus G, E flat, A, B; Neptune the women\'s two last chords',
    known.Mars==='G D Db' && known.five==='0,0.33,0.67,1,2,3,3.5,4' && known.first===0 && known.Venus==='F G Ab Bb' && known.Jupiter==='A B G B A B' && known.hymn==='G Bb C C Eb D Bb Eb F' && known.hymnPages===13 && known.Saturn==='57,65,71,55,63,69' && known.Uranus==='G Eb A B' && known.Neptune==='59,60,61,63,64,65,68,69,72,73,75,76,79,80', JSON.stringify(known));

  /* how loud */
  const lv = await mus.evaluate(async()=>{ const o={}; for(const [w,i] of [['Mars',0],['Mars',2],['Mars',4],['Jupiter',0],['Jupiter',1],['Jupiter',10],['Uranus',0],['Saturn',0],['Venus',0],['Mercury',0],['Neptune',0],['Sun',0],['Earth',0],['Pluto',0]]){ const r=await OFFLINE(PAGE(w,i), skyPage(w,i).sec(skyPage(w,i).n)+0.8, true); o[w+' '+(i+1)]=[r.loud, r.peak, r.first, r.crowd.over48ms]; } return o; });
  const L = k=>lv[k][0], within=(k,a,b)=>L(k)>=a && L(k)<=b;
  check('the sky towers over a table of blocks (-17 dBFS) and keeps an orchestra\'s distances: Mars, Jupiter\'s opening, the end of the big tune, Uranus and the Sun have their loudest 400 ms between -14 and -11.5 dBFS; Saturn begins at -20, Mercury and Earth near it, Venus at -24, Neptune under her, Pluto the faintest. No peak passes -1 dBFS (Mars was -17.5 and Neptune -36.7, 6 dB down on September; one trim, set to match a strummed harp, had done it)',
    ['Mars 3','Mars 5','Jupiter 1','Jupiter 11','Uranus 1','Sun 1'].every(k=>within(k,-14,-11.5)) && within('Mars 1',-14.5,-12) && within('Jupiter 2',-20.5,-17.5) && within('Saturn 1',-22,-19) && within('Mercury 1',-22,-19) && within('Earth 1',-21.5,-18.5) && within('Venus 1',-25.5,-22.5) && within('Neptune 1',-26.5,-23) && within('Pluto 1',-31,-28) && Object.values(lv).every(v=>v[1]<-1 && v[3]<=2), JSON.stringify(lv));
  const start = await mus.evaluate(async()=>{ const o={}; for(const w of Object.keys(HOLST)) if(w[0]!=='~') for(let i=0;i<HOLST[w].length;i++) o[w+' '+(i+1)]=(await OFFLINE(PAGE(w,i), 0.3, true)).first; const l=Object.entries(o).sort((a,b)=>b[1]-a[1]); return { pages:l.length, loudest:l.slice(0,4), faintest:l.slice(-3) }; });
  check('a touch is answered at once and is never a shock: whichever page a world has come to, the first 150 ms are not louder than -17 dBFS and not silent', start.pages===44 && start.loudest[0][1]<-17 && start.faintest[2][1]>-50, JSON.stringify(start));
  const blow = await mus.evaluate(async()=>{ const o={}; for(const [n,k,z] of [['graze',0.05,0.3],['knock',0.4,0.3],['crash',0.75,0.5],['giant',1,1],['rock',1,0.1]]){ const r=await OFFLINE(()=>holstHit(k,z), 4, true); o[n]=[r.loud,r.peak,r.crowd.over48ms]; }
    for(const [n,f] of [['merge',()=>holstMerge(0.5,0.5)],['sunfall',()=>holstSunfall(0.8,0.6)],['leave',()=>holstLeave(0.6,0.5)],['launch',()=>holstLaunch(0.5,0.1)],['land',()=>holstLand(0.5,0.1)],['visit',()=>holstVisit(0.5,true)]]){ const r=await OFFLINE(f, 5, true); o[n]=[r.loud,r.peak,r.crowd.over48ms]; } return o; });
  check('what happens in the sky is as loud as it is hard: a graze whispers (under -30 dBFS), a knock, a crash and a giant impact each stand well over the one before, the giant at -13 or more; a merge, a fall into the Sun, a world leaving, a launch, a landing and a visit are all heard, and none passes -1 dBFS',
    blow.graze[0]<-30 && blow.graze[0]>-44 && blow.knock[0]>blow.graze[0]+7 && blow.crash[0]>blow.knock[0]+2.5 && blow.giant[0]>blow.crash[0]+1 && blow.giant[0]>-13 && ['merge','sunfall','leave','launch','land','visit'].every(k=>blow[k][0]>-34 && blow[k][0]<-11) && Object.values(blow).every(v=>v[1]<-0.9 && v[2]<=2), JSON.stringify(blow));

  const seat = await mus.evaluate(async()=>{ const p=spheres.puck, x0=p.x; p.x=CX-0.9*TABLE_R; await WAIT(500); const v=p.pan.pan.value; p.x=x0; return +v.toFixed(3); });
  check('the orchestra sits in the middle wherever its block stands (at the left of the table it leant over by a quarter and came out 1.3 dB too loud)', Math.abs(seat)<0.01, seat);

  /* a real finger, in real time */
  const tap = async w=>{ const [x,y]=await mus.evaluate(w=>SPOT(w), w); await mus.touchscreen.tap(x,y); };
  await mus.evaluate(async()=>{ await UNTIL(()=>!band.acts.some(A=>A.kind==='cue'), 9000); band.log.length=0; spheres.bedT=1e9; window.T0=0; canvas.addEventListener('pointerdown', ()=>{ T0=audio.ctx.currentTime; }, true); });
  await tap('Jupiter'); await mus.waitForTimeout(150); const m1 = await mus.evaluate(()=>{ const e=band.log[0]||{}, A=band.acts.find(A=>A.who==='Jupiter'), P=skyPage('Jupiter',0); return { late:Math.round((e.t-T0)*1000), who:e.who, no:e.no, end:A ? A.t0+P.sec(P.n) : 0 }; });
  const SAYS = ()=>mus.evaluate(async()=>{ const was=CanvasRenderingContext2D.prototype.fillText, l=new Set(); CanvasRenderingContext2D.prototype.fillText=function(t, ...r){ if(/ouch /.test(t)) l.add(t); return was.call(this, t, ...r); }; await UNTIL(()=>l.size, 3000); CanvasRenderingContext2D.prototype.fillText=was; return [...l].join(); });
  const say1 = await SAYS(); await mus.waitForTimeout(500); await tap('Jupiter'); await mus.waitForTimeout(100); const say2 = await SAYS();
  check('while the first theme plays the sky says "Touch it again for more", until she has: Jupiter\'s big tune is his second page, and nothing on the table said so', say1==='Touch it again for more' && say2==='Touch a world to hear it', JSON.stringify([say1, say2]));
  const m2 = await mus.evaluate(async()=>{ const again=+(audio.ctx.currentTime).toFixed(2); await UNTIL(()=>band.log.some(e=>e.who==='Jupiter' && e.no===1 && e.p>=0), 20000); await WAIT(1500); const n=band.log.filter(e=>e.who==='Jupiter' && e.no===1 && e.p>=0), t=Math.min(...n.map(e=>e.t)), z=band.log.filter(e=>e.who==='Jupiter' && e.no===0 && e.r==='m'), P=skyPage('Jupiter',0); return { again, start:t, n:n.length, whole:z.length===P.ev.filter(e=>e.r==='m').length, nod:band.log.some(e=>e.p===-2) }; });
  check('a touch on a world plays it at once, and a touch while it plays carries straight on into its next page, on the beat, without cutting the first one short', m1.who==='Jupiter' && m1.no===0 && m1.late>=0 && m1.late<60 && Math.abs(m2.start-m1.end)<0.01 && m2.whole && m2.nod && m2.n>8, JSON.stringify({ ...m1, ...m2, gapMs:Math.round((m2.start-m1.end)*1000) }));
  const turn = await mus.evaluate(async()=>{ bandStop(0.05); await WAIT(200); const out={}; band.next={ Jupiter:{ no:2, t:audio.ctx.currentTime-3 } }; let A=skyPlay('Jupiter'); out.soon=A.no; bandStop(0.05); band.next={ Jupiter:{ no:2, t:audio.ctx.currentTime-60 } }; A=skyPlay('Jupiter'); out.later=A.no; bandStop(0.05);
    const seen=[]; band.next={}; let no=0; for(let i=0;i<13;i++){ const A=skyPlay('Jupiter'); seen.push(A.no); bandStop(0.02); await WAIT(60); } out.through=seen.join(); return out; });
  check('touched again soon, Jupiter goes on with his big tune from phrase to phrase, all ten of them; left for a minute he begins his next passage and not the middle of a tune', turn.soon===2 && turn.later===11 && turn.through==='0,1,2,3,4,5,6,7,8,9,10,11,12', JSON.stringify(turn));
  await mus.evaluate(()=>{ bandStop(0.05); band.next={}; band.log.length=0; });
  { const [x,y]=await mus.evaluate(()=>SPOT('Ceres')); const cdp=await mus.context().newCDPSession(mus); await cdp.send('Input.dispatchTouchEvent',{ type:'touchStart', touchPoints:[{x,y,id:1}] }); await mus.waitForTimeout(7000); const held=await mus.evaluate(()=>[...new Set(band.log.filter(e=>e.who==='Ceres').map(e=>e.no))].length + '/' + band.log.filter(e=>e.who==='Ceres' && e.r==='m').length); await cdp.send('Input.dispatchTouchEvent',{ type:'touchEnd', touchPoints:[] }); const n0=await mus.evaluate(()=>band.acts.filter(A=>A.kind==='theme').length); await mus.waitForTimeout(3800); const after=await mus.evaluate(()=>band.acts.filter(A=>A.kind==='theme' && !A.over).length);
    check('a finger held on a world lets its music unfold from page to page, and it ends when the finger has gone', held.startsWith('2/') && +held.split('/')[1]>40 && n0===1 && after===0, JSON.stringify({ held, n0, after })); }

  /* two at once, and far too many at once */
  const two = await mus.evaluate(async()=>{ bandStop(0.05); await WAIT(250); band.next={}; const now=()=>audio.ctx.currentTime, g=A=>+A.near.gain.value.toFixed(2), out={}; const J=skyPlay('Jupiter'); await WAIT(900); const C=skyPlay('Ceres'); await WAIT(900); out.jupiterBehind=J.back && g(J)<0.2 && !C.back; const t=now(); await WAIT(500); out.noChords=!band.log.some(e=>e.who==='Jupiter' && e.t>t && e.r==='c'); out.goesOn=band.log.some(e=>e.who==='Jupiter' && e.t>t && e.r==='m');
    out.back=await UNTIL(()=>!J.back, 4000); await WAIT(700); out.up=g(J)>0.6; const S=skyPlay('Saturn'); await WAIT(100); const U=skyPlay('Uranus'); await WAIT(1300); out.oldestGone=J.over; out.two=band.acts.filter(A=>A.kind==='theme' && !A.over).map(A=>A.who+(A.back?' behind':' in front')).join(); return out; });
  check('two worlds at once are not a muddle: the newest theme stands in front, the one before falls back into the hall without its chords and goes on with its tune, and comes forward again if the new one ends first; a third sends the oldest home', two.jupiterBehind && two.noChords && two.goesOn && two.back && two.up && two.oldestGone && two.two==='Saturn behind,Uranus in front', JSON.stringify(two));
  const five = await mus.evaluate(async()=>{ bandStop(0.05); await WAIT(300); band.next={ Jupiter:{ no:9, t:audio.ctx.currentTime }, Mars:{ no:4, t:audio.ctx.currentTime }, Saturn:{ no:2, t:audio.ctx.currentTime } }; band.taken=band.left=0; band.log.length=0; CROWD(audio.ctx); for(const w of ['Mars','Saturn','Uranus','Sun','Jupiter']){ skyPlay(w); holstHit(1,1); await WAIT(400); }
    await WAIT(6000); const J=band.acts.find(A=>A.who==='Jupiter'), t=J.t0+J.P.sec(6), all=J.P.ev.filter(e=>e.r==='m' && e.b<6), got=band.log.filter(e=>e.who==='Jupiter' && e.r==='m' && e.b<6 && e.no===9 && !(e.cut-e.t < e.d*0.7)); return { ...CROWD(audio.ctx), ceiling:band.MAX, taken:band.taken, left:band.left, tune:got.length+' of '+all.length }; });
  check('five worlds touched in two seconds with a giant impact on each never have more than 48 players sounding, but for the fiftieth of a second in which whoever would be missed least makes room (there were 169), and the newest theme keeps its whole tune', five.over48ms<=40 && five.most<=96 && five.ceiling===48 && five.taken+five.left>0 && five.tune.split(' of ')[0]===five.tune.split(' of ')[1], JSON.stringify(five));

  /* the small things */
  const small = await mus.evaluate(async()=>{ bandStop(0.05); await WAIT(250); band.log.length=0; const sat=spheres.bodies.find(b=>b.n==='Saturn'), jup=spheres.bodies.find(b=>b.n==='Jupiter'), out={}; sat.sing=-1; const swarm=sat.moons.filter(m=>!m.major); for(let i=0;i<10;i++) holstMoon(sat, swarm[i], 0.6); const pc=a=>a.map(m=>m%12).join(); out.swarm=pc(band.log.map(e=>e.m)); out.tune=pc(skyTune('Saturn').slice(0,10).map(n=>n[0]));
    band.log.length=0; holstMoon(jup, jup.moons.find(m=>m.n==='Io')); out.io=pc(band.log.filter(e=>e.i==='ce').map(e=>e.m)); band.log.length=0; for(let i=0;i<5;i++) holstRing(i,0.2); out.rings=pc(band.log.filter(e=>e.i==='hp').map(e=>e.m)); bandStop(0.05); await WAIT(200); return out; });
  check('moons and rings are pieces of their planet\'s movement: a finger through Saturn\'s swarm picks out his theme note by note, Io sings the first five notes of the big tune, and the rings are his two chords', small.swarm===small.tune && small.io==='7,10,0,0,3' && small.rings==='9,5,11,7,3', JSON.stringify(small));
  await mus.evaluate(()=>{ band.log.length=0; band.next={}; }); { const [x,y]=await mus.evaluate(()=>SPOT('Venus')); await mus.mouse.move(x-60,y-60); await mus.mouse.down(); for(let i=1;i<=12;i++){ await mus.mouse.move(x-60+10*i, y-60+10*i); await mus.waitForTimeout(25); } await mus.mouse.up(); await mus.waitForTimeout(400); }
  const brush = await mus.evaluate(()=>({ tastes:[...new Set(band.log.filter(e=>e.p>=0).map(e=>e.who))].join(), last:Math.max(...band.log.filter(e=>e.who==='Venus').map(e=>e.b)), next:!!band.next.Venus }));
  check('a finger that only brushes a world on its way gets a taste of it, its first few notes, and the world has not had its turn', /Venus/.test(brush.tastes) && brush.last<4 && !brush.next, JSON.stringify(brush));

  /* the air, and when it all stops */
  const air = await mus.evaluate(async()=>{ bandStop(0.05); await WAIT(300); const put=(w,a)=>{ const b=spheres.bodies.find(q=>q.n===w); b.ph=a-TAU*spheres.t/b.yr; }, W=['Mercury','Venus','Earth','Mars','Ceres','Jupiter','Saturn','Uranus','Neptune','Pluto'], out={}; const breathe=async (a,b)=>{ W.forEach((w,i)=>put(w, 0.3+i*0.62)); put(b, spheres.bodies.find(q=>q.n===a).ph+TAU*spheres.t/spheres.bodies.find(q=>q.n===a).yr+0.01); spheresPlaceOrrery(); band.line=''; band.log.length=0; spheres.bedT=0; sphBedTick(0.016); const l=band.log.filter(e=>e.i==='st').map(e=>e.m); return { line:band.line, low:[...new Set(l)].sort((x,y)=>x-y).join() }; };
    out.one=await breathe('Saturn','Neptune'); bandStop(0.05); await WAIT(200); out.two=await breathe('Jupiter','Mars'); const want=(a,b)=>[...new Set([...airNotes(a),...airNotes(b)])].sort((x,y)=>x-y).join(); out.right=out.one.low===want('Saturn','Neptune') && out.two.low===want('Jupiter','Mars');
    bandStop(0.05); await WAIT(200); band.woke=performance.now()-(SKY_SLEEP+1)*1000; band.log.length=0; spheres.bedT=0; await WAIT(700); holstLaunch(0.5,0); out.asleep=band.log.length; spheresPointerDown({ pointerId:99 }, CX+0.99*TABLE_R, CY); out.touched=!skyAsleep(); spheres.fingers.delete(99); drags.delete(99); holstVisit(0.5,false); out.heard=band.log.length>0; await WAIT(500); out.woken=band.log.some(e=>e.who==='air'); return out; });
  check('left alone the sky breathes the suite\'s own harmony, the chords of the two worlds standing nearest in line; after two and a half minutes without a touch it comes to rest, and a touch wakes it', air.right && air.asleep===0 && air.touched && air.heard && air.woken, JSON.stringify(air));
  const airL = await mus.evaluate(async()=>{ const r=await OFFLINE(()=>{ spheres.bedT=0; band.woke=performance.now(); sphBedTick(0.016); }, 14, true); return [r.loud, r.peak]; });
  check('and it is quiet: a breath of it is between -34 and -27 dBFS, well under any theme', airL[0]>-34 && airL[0]<-27, JSON.stringify(airL));

  const stops = await mus.evaluate(async()=>{ const out={}, on=async()=>{ band.next={}; spheres.bedT=1e9; skyPlay('Jupiter'); await WAIT(1200); return band.voices.length; }, level=()=>{ const w=audio.masterWave; audio.masterAn.getFloatTimeDomainData(w); let s=0; for(const v of w) s+=v*v; return 10*Math.log10(s/w.length+1e-12); };
    out.playing=await on(); hushSet(true); await WAIT(900); const n1=band.log.length; await WAIT(500); out.hush=[band.acts.length, band.voices.filter(V=>V.rel>audio.ctx.currentTime).length, band.log.length-n1]; hushSet(false); await UNTIL(()=>hush.wake<audio.ctx.currentTime, 4000); await WAIT(300); out.afterHush=band.acts.filter(A=>A.kind==='theme').length;
    await on(); Object.defineProperty(document,'hidden',{ configurable:true, get:()=>true }); document.dispatchEvent(new Event('visibilitychange')); await UNTIL(()=>audio.ctx.state==='suspended', 2000); const t=audio.ctx.currentTime, n2=band.log.length; await WAIT(600); out.hidden=[audio.ctx.state, +(audio.ctx.currentTime-t).toFixed(2), band.log.length-n2]; delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); await UNTIL(()=>audio.ctx.state==='running', 3000);
    await on(); const old=band.voices.slice(); spheresLeave(); await WAIT(700); out.left=[spheres.on, band.acts.length, band.voices.length, +level().toFixed(0)]; const n3=band.log.length; await WAIT(400); out.leftLog=band.log.length-n3; return out; });
  check('a hush, a page put out of sight and leaving the sky each stop everything: no player goes on, nothing new is given out, and a hush lifted does not bring the old theme back', stops.playing>5 && stops.hush.join()==='0,0,0' && stops.afterHush===0 && stops.hidden[0]==='suspended' && stops.hidden[1]<0.05 && stops.hidden[2]===0 && stops.left.slice(0,3).join()==='false,0,0' && stops.left[3]<-70 && stops.leftLog===0, JSON.stringify(stops));
  await mus.evaluate(async()=>{ spawn('spheres', CX-0.62*TABLE_R, CY+0.62*TABLE_R); computePatch(); STILL(); await WAIT(600); skyPlay('Mars'); await WAIT(900); }); await mus.reload(); await mus.click('#begin'); await mus.waitForTimeout(1800);
  const again = await mus.evaluate(()=>({ sky:spheres.on, themes:band.acts.filter(A=>A.kind==='theme').length, who:[...new Set(band.log.map(e=>e.who))].join() }));
  check('after a reload in the middle of Mars no theme is playing: only the sky\'s own way in, if the sky comes back', again.themes===0 && !/Mars/.test(again.who), JSON.stringify(again));

  /* the real table: no touch, so a printed block set down on a world is the finger */
  await mus.evaluate(helpers);
  const block = await mus.evaluate(async()=>{ for(const o of [...objects]) destroyObject(o); const was=spawn('osc', CX+0.1*TABLE_R, CY-0.8*TABLE_R); was.body=true; const P=spawn('spheres', CX-0.66*TABLE_R, CY+0.66*TABLE_R); P.body=true; computePatch(); STILL(); spheres.bedT=1e9; await UNTIL(()=>!band.acts.some(A=>A.kind==='cue') && !band.cue && orch.left===0, 14000); band.log.length=0; const out={}; await WAIT(300); out.asleep=band.log.filter(e=>e.p>=0).length;
    const put=(o,w)=>{ const [x,y]=SPOT(w); o.x=x; o.y=y; }; const o=spawn('filter', CX+0.9*TABLE_R, CY-0.2*TABLE_R); o.body=true; put(o,'Jupiter'); await WAIT(300); out.fresh=band.acts.filter(A=>A.kind==='theme').map(A=>A.who).join(); out.held=skyHeld('Jupiter'); put(was,'Ceres'); await WAIT(300); out.moved=band.acts.filter(A=>A.kind==='theme' && !A.back).map(A=>A.who).join(); destroyObject(o); await WAIT(150); out.lifted=!skyHeld('Jupiter'); band.woke=performance.now()-(SKY_SLEEP+1)*1000; await WAIT(300); out.rests=skyAsleep() && skyHeld('Ceres'); out.says=!sphBackBtn(); return out; });
  check('on the real table, where nothing can be touched, a printed block set down on a world plays it and holds it; the blocks already lying there wait until they are moved, and one left on a world does not keep the sky playing for ever', block.asleep===0 && block.fresh==='Jupiter' && block.held && block.moved==='Ceres' && block.lifted && block.rests && block.says, JSON.stringify(block));
  await mus.close();
  /* a finger on a phone: a planet there is ten px across and its moons lie under the same fingertip */
  const tiny = await browser.newPage({ viewport:{ width:390, height:844 }, hasTouch:true }); tiny.on('pageerror', e=>errors.push('pageerror: '+e.message));
  await tiny.route('http://localhost/**', route=>{ const p=path.join(ROOT,new URL(route.request().url()).pathname); if(!fs.existsSync(p)) return route.fulfill({status:404,body:'nope'}); route.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(p)}); });
  await tiny.goto('http://localhost/prototype/index.html'); await tiny.click('#begin'); await tiny.waitForTimeout(400);
  const near = await tiny.evaluate(()=>{ for(const o of [...objects]) destroyObject(o); spawn('spheres', CX-0.62*TABLE_R, CY+0.62*TABLE_R); computePatch(); const out={}; for(const w of ['Jupiter','Saturn','Uranus','Neptune']){ let n=0, hit=0;
      for(let t=0;t<12;t++){ spheres.t+=0.037; spheresPlaceOrrery(); const b=spheres.bodies.find(q=>q.n===w); for(let k=0;k<8;k++){ const r=sphBodyAt(b.x+Math.cos(k*TAU/8)*8, b.y+Math.sin(k*TAU/8)*8); n++; if(r && r.body===b && !r.moon) hit++; } } out[w]=+(hit/n).toFixed(2); } return out; });
  check('a finger that lands 8 px from the middle of a giant planet on a phone plays the planet and not one of its moons (Jupiter, Saturn, Uranus and Neptune nearly always gave a chime and not their theme)', Object.values(near).every(v=>v>=0.95), JSON.stringify(near));
  await tiny.close();

  console.log(results.join('\n')); console.log('errors:', errors.length?errors.join('\n'):'none');
  await browser.close(); process.exit(results.some(r=>r.startsWith('FAIL'))||errors.length?1:0);
})().catch(e=>{ console.error('CRASH',e); process.exit(2); });
