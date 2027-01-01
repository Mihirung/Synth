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

  // 4. collisions: a slow meeting merges, a fast one breaks the pair; the Sun eats what falls in (how it looks, and all the other kinds: further down)
  const col = await page.evaluate(()=>{
    const find = n => spheres.bodies.find(b=>b.n===n && b.alive);
    const n0 = spheres.bodies.length;
    const v = find('Venus'), m = find('Mercury'); m.x = v.x + v.r*0.5; m.y = v.y; m.vx = v.vx; m.vy = v.vy;
    spheresPhysics(1/60); const afterMerge = spheres.bodies.length; const merged = spheres.bodies.find(b=>/Venus\+Mercury|Mercury\+Venus/.test(b.n));
    const j = find('Jupiter'), s = find('Saturn'); const vE = Math.sqrt(spheres.GM/(TABLE_R*0.35));
    s.x = j.x + j.r*0.5; s.y = j.y; s.vx = j.vx + vE*30; s.vy = j.vy;
    spheres.clock += 1; spheresPhysics(1/60); const afterShatter = spheres.bodies.length; const debris = spheres.bodies.filter(b=>b.debris).length;
    spheres.clock += 1; const e = find('Earth'); e.x = CX + 2; e.y = CY; const sunR0 = spheres.bodies[0].r; spheresPhysics(1/60);
    return { n0, afterMerge, merged: !!merged, afterShatter, debris, eaten: !find('Earth'), sunNote: !!(spheres.note && /EARTH HAS FALLEN INTO THE SUN/.test(spheres.note.txt)), sunGrew: spheres.bodies[0].r > sunR0, debrisFlies: spheres.grit.length };
  });
  check('collisions: slow = merge, fast = broken into lumps and debris, the Sun consumes and says so', col.afterMerge===col.n0-1 && col.merged && col.afterShatter>col.afterMerge && col.debris>=3 && col.eaten && col.sunNote && col.sunGrew && col.debrisFlies>20, JSON.stringify(col));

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
  await page.evaluate(()=>{ cycleOption(spheres.puck); const j=spheres.bodies.find(b=>b.n==='Jupiter'), s=spheres.bodies.find(b=>b.n==='Saturn'); const vE=Math.sqrt(spheres.GM/(TABLE_R*0.35)); s.x=j.x+j.r*0.5; s.y=j.y; s.vx=j.vx+vE*30; s.vy=j.vy; spheresPhysics(1/60); for(let i=0;i<10;i++) spheresTick(1/60); });
  await page.waitForTimeout(200);
  await page.screenshot({ path:path.join(SHOTS,'spheres-god.png') });

  // ================= when worlds meet: what happens, what is left, and that it can hurt no one's eyes ===================================================================
  const ctx2 = async o => { const c = await browser.newContext(o), p = await c.newPage(); p.on('pageerror', e=>errors.push('pageerror: '+e.message)); await p.route('http://localhost/**', route=>{ const f=path.join(ROOT,new URL(route.request().url()).pathname); if(!fs.existsSync(f)) return route.fulfill({status:404,body:'nope'}); route.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(f)}); });
    await p.goto('http://localhost/prototype/index.html?lockres'); await p.click('#begin'); await p.waitForTimeout(400); await p.evaluate(()=>{ for(const o of [...objects]) destroyObject(o); const o=spawn('spheres', CX+0.62*TABLE_R, CY+0.62*TABLE_R); computePatch(); setOption(o, 1);
      window.VE = ()=>Math.sqrt(spheres.GM/(TABLE_R*0.35)); window.B = n=>spheres.bodies.find(b=>b.n===n); window.NAMED = ()=>spheres.bodies.filter(b=>!b.sun && !b.debris).map(b=>b.n); window.LOG = ()=>spheres.log||[]; window.FX = k=>(spheres.fx||[]).filter(f=>f.k===k);
      window.FRESH = seed=>{ spheres.ships=[]; spheres.fingers.clear(); spheres.sparks=[]; spheres.seed=seed||7; spheres.t=0; spheres.clock=0; spheres.note=null; spheresSetGod(false); spheresBuild(); spheresSetGod(true); spheres.nextRocket=spheres.nextShip=spheres.nextAlien=1e9; if(window.sphStill){ sphStill(); spheres.flashes=[]; for(const b of spheres.bodies) sphPose(b); } };
      window.RUN = (sec, each, dt)=>{ dt=dt||1/60; for(let i=0, n=Math.round(sec/dt); i<n; i++){ spheresTick(dt); if(each) each(i*dt); } };
      window.QUIETLY = f=>{ const a=audio; audio=null; try{ return f(); } finally{ audio=a; } };   // (stepped by hand, faster than any orchestra could follow)
      /* two worlds alone with the Sun, already touching: b goes round as it should, and a comes at it at v (in Earth's speeds), off by so much of the reach of both */
      window.PAIR = (a, b, v, off, seed)=>{ FRESH(seed); const A=typeof a==='string' ? B(a) : a, C=B(b), d=TABLE_R*0.62, w=Math.sqrt(spheres.GM/d), R=(A.r+C.r)*0.97; spheres.bodies=[spheres.bodies[0], C, A]; C.x=CX; C.y=CY-d; C.vx=w; C.vy=0; A.x=C.x-R*Math.sqrt(1-off*off); A.y=C.y+R*off; A.vx=C.vx+v*VE(); A.vy=C.vy; if(window.sphPose) for(const q of spheres.bodies) sphPose(q); return [A, C]; };
      window.ROCK = ()=>({ n:'blob', x:0, y:0, vx:0, vy:0, m:0.01, r:3*S, col:'#a08060', hue:'#4a3c34', moons:[], alive:true, debris:true, born:0, spin:0 }); }); return p; };
  const sky = await ctx2({ viewport:{ width:1180, height:820 } }), ask = async (p, f, a)=>{ try{ return await p.evaluate(f, a); }catch(e){ return { broke:String(e.message||e).split('\n')[0].slice(0,90) }; } };   // (one part that is missing fails its own check and not the rest)

  const rule = await ask(sky, ()=>QUIETLY(()=>{ const o={}; for(const [k, a, b, v, off] of [['drift','Mars','Earth',1.2,0.5],['flick','Mars','Earth',4,0.3],['hurl','Mars','Earth',15.6,0],['edge','Mars','Earth',6,0.92],['twins','Venus','Earth',12,0],['swallow','Mars','Jupiter',15,0.2],['giants','Saturn','Jupiter',2,0.5]]){ PAIR(a, b, v, off); RUN(0.1); o[k]=[(LOG()[0]||{}).kind, NAMED().join(' '), spheres.bodies.filter(q=>q.debris && !q.free0).length]; }
    PAIR(ROCK(), 'Jupiter', 15.6, 0.1); const m0=B('Jupiter').m; RUN(0.1); o.rock=[(LOG()[0]||{}).kind, NAMED().join(' '), spheres.bodies.filter(q=>q.debris && !q.free0).length, +(B('Jupiter')||{ m:0 }).m.toFixed(2)-m0]; return o; }));
  check('size, speed and angle decide what a meeting is: Mars drifting into Earth joins it, flicked it breaks it and leaves it standing, hurled it leaves only pieces, at the edge it goes past; a rock at full speed, or Mars, only marks Jupiter (every fast meeting used to be a breaking, a pebble\'s too)', rule.drift && rule.drift.join()==='merge,Earth+Mars,0' && rule.flick[0]==='break' && rule.flick[1]==="Earth'" && rule.flick[2]>=2 && rule.hurl[0]==='destroy' && rule.hurl[1]==='' && rule.hurl[2]>=5 && rule.edge[0]==='graze' && rule.edge[1]==='Earth Mars' && rule.twins[0]==='destroy' && rule.swallow.join()==='crater,Jupiter,0' && rule.giants[0]==='merge' && rule.rock.slice(0,3).join()==='crater,Jupiter,0' && Math.abs(rule.rock[3]-0.01)<0.006, JSON.stringify(rule));

  const mom = await ask(sky, ()=>QUIETLY(()=>{ const o={}, keep=window.sphKeep; window.sphKeep=()=>{}; try{ for(const [k, a, b, v, off] of [['merge','Mars','Earth',1.2,0.5],['break','Mars','Earth',4,0.3],['destroy','Mars','Earth',15.6,0.1],['graze','Mars','Earth',6,0.92],['crater','Mars','Jupiter',15,0.2]]){ const [A, C]=PAIR(a, b, v, off), M=A.m+C.m, vx=(A.vx*A.m+C.vx*C.m)/M, vy=(A.vy*A.m+C.vy*C.m)/M, dv=Math.hypot(A.vx-C.vx, A.vy-C.vy), mr=A.m*C.m/M; sphHit(A, C); let px=0, py=0; for(const q of spheres.bodies) if(!q.sun && q.alive){ px+=q.m*(q.vx-vx); py+=q.m*(q.vy-vy); } o[k]=+(Math.hypot(px, py)/(mr*dv)*100).toFixed(2); } } finally{ window.sphKeep=keep; } return o; }));
  check('a collision neither makes nor loses motion: for each kind, what all the pieces carry is what the two brought, to one part in a hundred', Object.keys(mom).length===5 && Object.values(mom).every(v=>v<1), JSON.stringify(mom)+' % of the blow');

  const chain = await ask(sky, ()=>QUIETLY(()=>{ const o=[]; for(const v of [2.3,4,8,14,22.8]) for(let sd=1; sd<=6; sd++){ FRESH(sd*13); const E=B('Earth'), M=B('Mars'), q=Math.atan2(E.y-CY, E.x-CX)+0.5, d=Math.hypot(M.x-CX, M.y-CY); M.x=CX+Math.cos(q)*d; M.y=CY+Math.sin(q)*d; const a=Math.atan2(E.y-M.y, E.x-M.x); M.vx=E.vx+Math.cos(a)*v*VE(); M.vy=E.vy+Math.sin(a)*v*VE(); let first=''; RUN(60, ()=>{ if(!first && LOG().length) first=LOG()[0].kind+' '+[LOG()[0].a, LOG()[0].b].sort(); }); o.push([v, sd, NAMED().length, first]); } return { fewest:Math.min(...o.map(r=>r[2])), hits:o.filter(r=>/Earth,Mars/.test(r[3])).length, left:o.map(r=>r[2]).join(''), kinds:[...new Set(o.map(r=>r[3]))].join(' / ') }; }));
  check('one flick of Mars at Earth is one event and not the end of the sky: thirty skies, five speeds: a minute later at least six worlds still have their names (two were left)', chain.fewest>=6 && chain.hits===30, JSON.stringify(chain));

  /* the story of a world that has been hit, second by second: Mars into Earth, a little to one side */
  const story = await ask(sky, ()=>QUIETLY(()=>{ const [A, E]=PAIR('Mars','Earth',2.4,0.5), o={ at:{} }, T=[], c0=E.col; let first=0, rose=0, last=1e9; RUN(0.02); o.kind=(LOG()[0]||{}).kind; o.flash=FX('flash').length; o.ghost=FX('ghost').length; o.wave=!!E.wave; o.swell=0; o.wide=0; o.edge=null;
    RUN(44, t=>{ const k=E.heat ? sphTemp(E.heat) : 0; if(k > last+0.01) rose++; last=k; o.swell=Math.max(o.swell, E.sr/E.r); o.wide=Math.max(o.wide, 200*E.sr/Math.min(W,H)); if(o.edge===null && t>2){ const q=sphBodyAt(E.sx, E.sy-0.95*E.sr); o.edge=!!q && q.body===E; } for(const s of [1,6,12,24,35.5]) if(t >= s && !(s in o.at)) o.at[s]=Math.round(k); if(!first && E.moons.some(m=>m.bornAt)) first=+t.toFixed(1); });
    o.rose=rose; o.moonAt=first; o.moon=(E.moons.find(m=>m.bornAt)||{}).n; o.dark=!E.heat; o.crust=!!E.crust && E.col!==c0; o.alive=E.alive && !E.leaving; const p=E.moons.length ? sphMoonPos(E, E.moons.at(-1)) : { x:0, y:0 }, hit=sphBodyAt(p.x, p.y); o.touch=!!(hit && hit.moon); return o; }));
  check('Mars into Earth: a light where they touch, the smaller one smeared round the larger, a wave of heat; then a ball that is drawn two and a half times its size or more (never wider than a light may be) and can be taken hold of anywhere on it, stays hot for half a minute and only ever cools, white to yellow to orange to red; within a quarter of a minute what was thrown up has made a moon, which can be touched, and the crust is not the old Earth\'s', ['merge','break'].includes(story.kind) && story.flash===1 && story.ghost===1 && story.wave && story.swell>2.5 && story.wide>5 && story.wide<=7.5 && story.edge && story.rose===0 && story.at[1]>2600 && story.at[6]>2000 && story.at[12]>1500 && story.at[24]>900 && story.at['35.5']>780 && story.dark && story.moonAt>5 && story.moonAt<15 && /new moon/.test(story.moon) && story.touch && story.crust && story.alive, JSON.stringify(story));

  const cases = await ask(sky, ()=>QUIETLY(()=>{ const o={}, has=(b, k)=>(b.scars||[]).some(s=>s.kind===k); let J, E, r;
    PAIR(ROCK(), 'Jupiter', 12, 0.2); J=B('Jupiter'); RUN(0.05); o.giant=[FX('plume').length, FX('cone').length, !!J.heat]; RUN(4); o.giant.push(has(J,'spot')); RUN(100); o.giant.push(has(J,'spot'));
    PAIR(ROCK(), 'Venus', 12, 0.2); E=B('Venus'); RUN(0.05); o.rocky=[FX('cone').length, FX('flash').length, E.heat ? 1 : 0]; RUN(4); o.rocky.push(has(E,'crater')); RUN(100); o.rocky.push(has(E,'crater'), E.n);
    PAIR(ROCK(), 'Pluto', 0.4, 0.2); E=spheres.bodies.find(b=>!b.sun && !b.debris); RUN(1); o.ice=[E.n, sphKind(E)];
    PAIR('Uranus', 'Neptune', 3, 0.6); E=B('Neptune').m > B('Uranus').m ? B('Neptune') : B('Uranus'); r=E.rings; RUN(12); o.ring=[!!r, !!E.rings];
    PAIR('Mars', 'Earth', 6, 0.92); RUN(1); o.graze=[has(B('Earth'),'gouge'), !!B('Mars').heat, B('Mars').heat.half!=null];
    FRESH(); E=B('Venus'); E.x=CX+spheres.bodies[0].r; E.y=CY; E.vx=-VE(); E.vy=0; const size=sphBig(E); let at=0; RUN(3, t=>{ if(!at && FX('flash').length) at=t; }); o.sun=[+(at-0.7-0.5*size).toFixed(2), +spheres.bodies.some(b=>b.n==='Venus'), (spheres.note||{}).txt]; return o; }));
  check('no two kinds look alike: a rock on a giant sends up a fireball and leaves a dark bruise that the winds have cleared after a minute and a half; on rock it throws up a cone and leaves a crater for good; two giants leave a ring; a graze leaves a gouge in one and half melts the other; into the Sun, the light comes with the Sun\'s chord at the end of its slide',
    cases.giant && cases.giant.join()==='1,0,false,true,false' && cases.rocky.join()==='1,1,0,true,true,Venus' && cases.ring.join()==='false,true' && cases.graze.join()==='true,true,true' && Math.abs(cases.sun[0])<0.06 && cases.sun[1]===0 && /VENUS HAS FALLEN INTO THE SUN/.test(cases.sun[2]), JSON.stringify(cases));

  const debris = await ask(sky, ()=>QUIETLY(()=>{ const [A, C]=PAIR('Mars','Earth',4,0.3), V=[(A.vx*A.m+C.vx*C.m)/(A.m+C.m), (A.vy*A.m+C.vy*C.m)/(A.m+C.m)], vm=2.3*VE(); RUN(0.5); const G=spheres.grit.filter(q=>q.k===0), n=G.length, mx=G.reduce((s,q)=>s+q.vx,0)/n-V[0], my=G.reduce((s,q)=>s+q.vy,0)/n-V[1]; const E=q=>(q.vx*q.vx+q.vy*q.vy)/2-spheres.GM/Math.sqrt((q.x-CX)**2+(q.y-CY)**2+100), e0=new Map(G.map(q=>[q, E(q)])); RUN(2); let off=0, still=0; for(const q of spheres.grit) if(e0.has(q)) off=Math.max(off, Math.abs(E(q)-e0.get(q))/(spheres.GM/(TABLE_R*0.62))); 
    const at=dt=>{ PAIR('Mars','Earth',4,0.3); RUN(0.1); const L=spheres.grit.filter(q=>q.k===0).slice(0,20).map(q=>({ ...q })); spheres.grit=L; RUN(2, null, dt); return L.map(q=>[q.x, q.y]); }, p=at(1/60), q=at(1/30), r=at(1/120), far=(a, b)=>Math.max(...a.map((v, i)=>Math.hypot(v[0]-b[i][0], v[1]-b[i][1]))); return { n, drift:+(Math.hypot(mx,my)/vm).toFixed(2), energyOff:+off.toFixed(4), frames:+Math.max(far(p,q), far(p,r)).toFixed(2) }; }));
  check('what flies free feels the Sun and nothing else: it goes on with the pair, keeps its energy to one part in fifty (it used to slow to a stop in empty space), and is in the same place after two seconds at 30, 60 or 120 frames a second', debris.n>10 && debris.drift<0.5 && debris.energyOff<0.02 && debris.frames<2.5, JSON.stringify(debris));

  /* wild play, stepped by hand: eight minutes of it, storms of flicks among them */
  const WILD = ()=>QUIETLY(()=>{ let sd=12345; const rnd=()=>{ sd=(sd*1103515245+12345)>>>0; return sd/4294967296; }, o={ meetings:0, grit:0, bodies:0, flash:0, begun:0, rose:0, broken:0, moons:0 }, on=[], short=Math.min(W,H); let now=0; const hit=window.sphHit; window.sphHit=function(){ o.meetings++; return hit.apply(this, arguments); };
    try{ for(let run=0; run<8; run++){ FRESH(7+run); const every=run%4===3 ? 20 : 120; let seen=new Set(); const T=new Map(); RUN(60, t=>{ now++; const i=Math.round(t*60); if(i%every===10){ const ws=spheres.bodies.filter(b=>!b.sun && !b.debris && b.alive && !b.leaving), cs=spheres.bodies.filter(b=>b.alive && !b.debris); if(ws.length){ const b=ws[Math.floor(rnd()*ws.length)], c=cs[Math.floor(rnd()*cs.length)], a=Math.atan2(c.y-b.y, c.x-b.x)+(rnd()-0.5)*0.3, v=(200+rnd()*610)*S; b.vx=Math.cos(a)*v; b.vy=Math.sin(a)*v; } }
        for(const f of FX('flash')) if(!seen.has(f)){ seen.add(f); on.push(now); o.flash=Math.max(o.flash, 2*f.r1/short); } o.grit=Math.max(o.grit, spheres.grit.length); o.bodies=Math.max(o.bodies, spheres.bodies.length);
        for(const b of spheres.bodies){ if(!isFinite(b.x+b.y+b.vx+b.vy+b.m+b.sr)) o.broken++; if(b.heat){ const k=sphTemp(b.heat), q=T.get(b); if(q && q[0]===b.heat && k > q[1]+0.01) o.rose++; T.set(b, [b.heat, k]); } } }); o.moons+=spheres.bodies.reduce((n, b)=>n+b.moons.filter(m=>m.bornAt).length, 0); }
      on.forEach((t, i)=>{ let n=0; for(let j=i; j<on.length && on[j]-t<60; j++) n++; o.begun=Math.max(o.begun, n); }); o.flashes=on.length; o.flash=+o.flash.toFixed(3); FRESH(3); PAIR('Mars','Earth',4,0.3); RUN(91); o.rest=sphQuiet(); RUN(5, ()=>{ if(!sphQuiet()) o.rest=false; }); } finally{ window.sphHit=hit; } return o; });
  const phone = await ctx2({ viewport:{ width:390, height:844 }, deviceScaleFactor:0.5, isMobile:true, hasTouch:true }), wild = await ask(sky, WILD), wildP = await ask(phone, WILD);
  check('eight minutes of worlds flicked into one another, on a tablet and on a phone: no light where they touch is wider than 7.5 % of the short side, and never do more than two begin within a second; no more than 300 grains of debris (180 on a phone) nor 60 worlds and lumps; nothing hot grows hotter by itself; and a minute and a half after a collision nothing that it added still moves', [[wild,300],[wildP,180]].every(([o, cap])=>o.meetings>100 && o.flashes>20 && o.flash>0.01 && o.flash<=0.075 && o.begun<=2 && o.grit>60 && o.grit<=cap && o.bodies<=62 && o.rose===0 && o.broken===0 && o.rest===true), JSON.stringify([wild, wildP]));

  const near = await ask(phone, ()=>QUIETLY(()=>{ const o={}; const [A, E]=PAIR('Mars','Earth',4,0.3); o.earth=+(2*E.r).toFixed(1); let ball=0, reach=0; RUN(3, t=>{ ball=Math.max(ball, 2*E.sr); if(t>2) for(const q of spheres.grit) if(q.k===1) reach=Math.max(reach, 2*Math.hypot(q.x-E.sx, q.y-E.sy)); }); o.ball=+ball.toFixed(1); o.scene=Math.round(reach);
    o.cloud=[]; for(let i=1; i<=6; i++){ PAIR('Venus','Earth',10+2*i,0.1,i); RUN(2.5); o.cloud.push(LOG()[0].kind==='destroy' ? spheres.bodies.filter(b=>b.debris && !b.free0 && !b.leaving && Math.hypot(b.x-CX, b.y-CY)<TABLE_R*0.97).length : -1); } return o; }));
  check('it can be seen from arm\'s length on a phone, where Earth is nine pixels across: the molten ball is 24 or more, what is thrown round it fills 55 or more, and when two worlds hurled together are both broken up at least three pieces are still on the table to be watched two and a half seconds later (they were gone in one)', near.earth<10 && near.ball>=24 && near.scene>=55 && near.cloud && near.cloud.every(n=>n>=3), JSON.stringify(near));

  /* and the same thing asked of the finished picture, glow and all, with nothing taken from the code: a third of a minute of it, twenty times more crowded than a child can make it, read back frame by frame */
  const light = await ask(phone, ()=>QUIETLY(()=>{ const now=performance.now, raf=window.requestAnimationFrame; let clock=now.call(performance); performance.now=()=>clock; window.requestAnimationFrame=()=>0; const cv=document.createElement('canvas'), w=cv.width=canvas.width, h=cv.height=canvas.height, k=W/w, N=w*h, c=cv.getContext('2d', { willReadFrequently:true }), lin=Array.from({ length:256 }, (_, i)=>{ const v=i/255; return v<=0.04045 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
    const ring=[0,1,2,3].map(()=>new Float32Array(N)), lo=new Float32Array(N).fill(9), hi=new Float32Array(N), up=new Uint8Array(N), t=[1,2,3].map(()=>new Int32Array(N).fill(-99)), mark=new Uint8Array(N), st=new Int32Array(N), o={ frames:0, patch:0, screen:0, thrice:0, skies:0 }; let fresh=0;
    const widest=()=>{ let most=0; for(let i=0;i<N;i++){ if(mark[i]!==1) continue; let n=0, a=0; st[n++]=i; mark[i]=2; while(n){ const p=st[--n], x=p%w; a++; for(const r of [x>0 ? p-1 : p, x<w-1 ? p+1 : p, p-w, p+w]) if(mark[r]===1){ mark[r]=2; st[n++]=r; } } most=Math.max(most, a); } return 2*Math.sqrt(most/Math.PI)*k/W; };
    let sd=99; const rnd=()=>{ sd=(sd*1103515245+12345)>>>0; return sd/4294967296; }; FRESH(5); const frame=()=>{ clock+=1000/30; frameBody(); };
    try{ frame(); for(let i=0; i<600; i++){ if(i%10===5){ const ws=spheres.bodies.filter(b=>!b.sun && !b.debris && b.alive && !b.leaving); if(ws.length<5){ FRESH(5+i); lo.fill(9); up.fill(0); fresh=i; } else { const b=ws[Math.floor(rnd()*ws.length)], C=[...ws, spheres.bodies[0]].filter(q=>q!==b), e=C[Math.floor(rnd()*C.length)], a=Math.atan2(e.y-b.y, e.x-b.x), v=(150+rnd()*660)*S; b.vx=Math.cos(a)*v; b.vy=Math.sin(a)*v; } }
        frame(); c.drawImage(canvas, 0, 0); const D=c.getImageData(0, 0, w, h).data, A=ring[i&3], P=ring[(i+1)&3]; let any=0, area=0; for(let j=0, p=0; j<N; j++, p+=4){ const v=A[j]=0.2126*lin[D[p]]+0.7152*lin[D[p+1]]+0.0722*lin[D[p+2]]; mark[j]=i-fresh>4 && v-P[j]>0.1 ? 1 : 0;   /* (not across the moment a new sky is put up) */ area+=mark[j]; }
        o.patch=Math.max(o.patch, widest()); o.screen=Math.max(o.screen, area/N);
        for(let j=0; j<N; j++){ const v=A[j]; mark[j]=0; if(up[j]){ if(v>hi[j]) hi[j]=v; else if(hi[j]-v>=0.1){ up[j]=0; lo[j]=v; t[2][j]=t[1][j]; t[1][j]=t[0][j]; t[0][j]=i; } } else if(v<lo[j]) lo[j]=v; else if(v-lo[j]>=0.1 && lo[j]<0.8){ up[j]=1; hi[j]=v; } if(t[0][j]-t[2][j]<30 && i-t[0][j]<4) any++; } o.thrice=Math.max(o.thrice, any*k*k/21824); o.frames++; } }   /* (21,824 square pixels: the most that may flash together, WCAG 2.3.1) */
    finally{ performance.now=now; window.requestAnimationFrame=raf; } for(const m of ['patch','screen','thrice']) o[m]=+o[m].toFixed(3); return o; }));
  check('nothing in the sky flashes, measured from the picture itself: with a world hurled three times a second nothing that brightens within a tenth of a second is wider than 15 % of a phone\'s short side, bright worlds in flight and all, or covers 3 % of the screen, and all the places that go bright and dark three times in one second, a bright world shaken to and fro among them, come to less than a quarter of the area the web\'s rule allows (the whole disc went white, up to seven times a second)', light.frames===600 && light.patch>0.01 && light.patch<0.15 && light.screen<0.03 && light.thrice<0.25, JSON.stringify(light));
  await phone.close();

  const calm = await ask(sky, ()=>QUIETLY(()=>{ FRESH(7); spheres.bodies=spheres.bodies.filter(b=>b.n!=='Uranus'); let fx=0; RUN(60, ()=>{ fx=Math.max(fx, spheres.fx.length+spheres.grit.length); }); return { log:LOG().length, fx, names:NAMED().length }; }));
  check('left alone, God mode adds nothing: a minute of it without a meeting has no debris, no light and no mark', calm.log===0 && calm.fx===0 && calm.names===9, JSON.stringify(calm));

  const still = await ctx2({ viewport:{ width:1180, height:820 }, reducedMotion:'reduce' }), less = await ask(still, ()=>QUIETLY(()=>{ const o={ grit:0, flash:0, fly:0 }; PAIR('Mars','Earth',1.2,0.6); const E=B('Earth'), see=()=>{ o.grit=Math.max(o.grit, spheres.grit.length); o.flash=Math.max(o.flash, FX('flash').length); o.fly=Math.max(o.fly, ...['cone','plume','cloud','ripple','limb','ember'].map(k=>FX(k).length)); }; RUN(0.1, see); o.kind=(LOG()[0]||{}).kind; o.T0=E.heat.T0; o.same=+(E.sr/E.r).toFixed(3); RUN(7, see); o.moon=E.moons.filter(m=>m.bornAt).length; RUN(33, see); o.crust=!!E.crust; o.dark=!E.heat;
    PAIR(ROCK(), 'Venus', 12, 0.2); RUN(2, see); o.crater=B('Venus').scars.length; PAIR(ROCK(), 'Jupiter', 12, 0.2); RUN(3, see); o.spot=B('Jupiter').scars.length; PAIR('Mars','Earth',15.6,0); RUN(3, see); return o; }));
  check('asked for less motion, a collision shows what it did and none of the flight: no flash, no debris, no swelling; the world glows, cools and has its new crust, its crater or its bruise, and the new moon is simply there', less.kind==='merge' && less.grit===0 && less.flash===0 && less.fly===0 && less.T0<=4000 && less.same===1 && less.moon===1 && less.crust && less.dark && less.crater===1 && less.spot===1, JSON.stringify(less));
  await still.close();

  const words = await ask(sky, ()=>QUIETLY(()=>{ const o=[]; const say=(a, b, v, off, t)=>{ PAIR(a, b, v, off); const s=new Set(); RUN(t, ()=>{ if(spheres.note) s.add(spheres.note.txt); }); o.push([...s].join(' / ')); }; say('Mars','Earth',15.6,0,1); say('Mars','Jupiter',12,0.2,1); say('Mars','Earth',2.4,0.5,15); say('Uranus','Neptune',3,0.6,12); say(Object.assign(ROCK(), { m:0.13 }),'Pluto',0.8,0.2,1); return { said:o }; }));
  check('the sky says in plain words what has happened: broken up, hit, a new moon, a new ring; and by whom, when a lump is the heavier of the two', words.said && /^EARTH AND MARS HAVE BROKEN UP$/.test(words.said[0]) && /^MARS HAS HIT JUPITER$|^JUPITER HAS SWALLOWED MARS$/.test(words.said[1]) && /EARTH HAS A NEW MOON/.test(words.said[2]) && /HAS A NEW RING/.test(words.said[3]) && words.said[4]==='A LUMP HAS HIT PLUTO', JSON.stringify(words));

  /* the sound belongs to the picture */
  const heard = await ask(sky, ()=>{ const o={}, keep={}; for(const n of ['holstHit','holstMerge','holstSunfall']){ keep[n]=window[n]; window[n]=(k, z, kind)=>{ (o.now=o.now||[]).push([n.slice(5), +k.toFixed(2), +z.toFixed(2)].concat(kind||[])); }; }
    try{ for(const [k, a, b, v, off] of [['rock',null,'Venus',12,0.2],['drift','Mars','Earth',1.2,0.5],['hurl','Mars','Earth',15.6,0],['giants','Saturn','Jupiter',2,0.5],['graze','Mars','Earth',6,0.9],['small','Pluto','Earth',4,0.2],['gulp','Mars','Jupiter',6,0.2],['broken','Mars','Earth',7,0.1]]){ PAIR(a||ROCK(), b, v, off); o.now=[]; RUN(0.1); o[k]=o.now; } } finally{ for(const n in keep) window[n]=keep[n]; } delete o.now; return o; });
  check('and is heard as hard and as large as it is seen: one event for each meeting, a rock small, two giants large, a world hurled into another with the whole orchestra; and each kind of meeting asks for its own sound', heard.rock && [heard.rock,heard.drift,heard.hurl,heard.giants,heard.graze,heard.small,heard.gulp,heard.broken].every(l=>l.length===1) && heard.rock[0][0]==='Hit' && heard.rock[0][2]<=0.3 && heard.drift[0][0]==='Merge' && heard.hurl[0].slice(0,2).join()==='Hit,1' && heard.giants[0][0]==='Merge' && heard.giants[0][2]>0.8
    && [heard.rock,heard.hurl,heard.graze,heard.small,heard.gulp,heard.broken].map(l=>l[0][3]).join()==='rock,destroy,graze,crater,gas,break', JSON.stringify(heard));
  await sky.close();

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
    /* run: one thing to play, or a list of [seconds from the start, thing]. pilot: a faint tone at 17 kHz is sent through the theme in front, and how often its level turns by more than 3 dB is counted:
       that is the music being pumped, whatever does it. phone: the loudest 400 ms of what a speaker with nothing under 250 Hz would give. len: seconds until it is 40 dB under its loudest for good */
    window.OFFLINE = async (run, sec, listen, pilot)=>{
      const real=audio, p=spheres.puck, LEAD=0.3, sr=real.ctx.sampleRate, ctx=new OfflineAudioContext(2, Math.ceil((sec+(listen ? LEAD : 0))*sr), sr), G=v=>{ const g=ctx.createGain(); g.gain.value=v; return g; };
      const amp=G(playLevel(p)), master=G(0.55), comp=ctx.createDynamicsCompressor(), lim=ctx.createDynamicsCompressor(), trim=G(0.88); comp.threshold.value=-16; comp.ratio.value=8; lim.threshold.value=-2; lim.knee.value=0; lim.ratio.value=20; lim.attack.value=0.002; lim.release.value=0.08;
      amp.connect(master); master.connect(comp); comp.connect(lim); lim.connect(trim); trim.connect(ctx.destination); const out={}, steps=Array.isArray(run) ? run : [[0, run]], mine=Object.assign({}, band, { acts:[], voices:[], log:[], next:{}, air:null, taken:0, left:0, storm:0, stormT:0 }); let from=-1, wrong=null, bus=null;
      const go=f=>{ const keep=Object.assign({}, band), amp0=p.amp, bus0=p.bus, bed0=spheres.bedT; if(from<0) from=ctx.currentTime;
        try{ audio=Object.assign({}, real, { ctx, master }); p.amp=amp; p.bus=bus; Object.assign(band, mine, { woke:performance.now() }); f(); bus=p.bus; Object.assign(mine, band); }catch(e){ wrong=e; }
        finally{ audio=real; p.amp=amp0; p.bus=bus0; Object.assign(band, keep); spheres.bedT=bed0; } }, done=()=>{ if(wrong) throw wrong; out.log=mine.log; out.crowd=CROWD(ctx); out.lost=[mine.taken, mine.left]; };
      if(!listen){ for(const [, f] of steps) go(f); done(); return out; }
      steps.forEach(([at, f], i)=>ctx.suspend(LEAD+at).then(()=>{ go(f); if(!i && pilot){ const o=ctx.createOscillator(), g=G(0.008), A=mine.acts.find(A=>A.kind==='theme'); o.frequency.value=17000; o.connect(g); g.connect(A.near); o.start(); } ctx.resume(); }));   // the music begins a little way in: compressors that have only just begun swallow a tenth of a second, and the page's have long been running
      PICTURE(false); let b; try{ b=await ctx.startRendering(); } finally{ PICTURE(true); } done(); const C=Math.round(from*sr), L=b.getChannelData(0).subarray(C), R=b.getChannelData(1).subarray(C), W=Math.round(sr*0.4), F=Math.round(sr*0.15); let pk=0, f=0; const x=new Float32Array(L.length), dB=v=>+(10*Math.log10(v+1e-12)).toFixed(1);
      const loudest=x=>{ let s=0, best=0; for(let i=0;i<x.length;i++){ s+=x[i]*x[i]; if(i>=W) s-=x[i-W]*x[i-W]; if(s/W>best) best=s/W; } return best; }; for(let i=0;i<L.length;i++){ x[i]=(L[i]+R[i])/2; pk=Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); if(i<F) f+=x[i]*x[i]; }
      const T=Math.round(sr*0.1), part=[]; for(let i=0;i+T<=L.length;i+=T){ let s=0; for(let k=i;k<i+T;k++) s+=(L[k]*L[k]+R[k]*R[k])/2; part.push(s/T); } const top=Math.max(...part); let len=0; part.forEach((v, i)=>{ if(v > top*1e-4) len=(i+1)/10; });
      if(pilot){ const w=TAU*17000/sr, B=Math.round(sr*0.05), e=[]; for(let i=0;i+B<=x.length;i+=B){ let c=0, s=0; for(let k=i;k<i+B;k++){ c+=x[k]*Math.cos(w*k); s+=x[k]*Math.sin(w*k); } e.push(20*Math.log10(Math.hypot(c, s)/B+1e-12)); } let hi=-999, lo=999, way=0, turns=0; for(const v of e.slice(4)){ hi=Math.max(hi, v); lo=Math.min(lo, v); if(way>=0 && v<hi-3){ turns++; way=-1; lo=v; } else if(way<=0 && v>lo+3){ turns++; way=1; hi=v; } if(way<0) hi=v; if(way>0) lo=v; } out.turns=turns; }
      const loud=dB(loudest(x)); for(const q of [0.5412, 1.3066]){ const w=TAU*250/sr, c=Math.cos(w), a=Math.sin(w)/2/q, n=1+a; let x1=0, x2=0, y1=0, y2=0; for(let i=0;i<x.length;i++){ const v=x[i], y=((1+c)/2*(v+x2)-(1+c)*x1+2*c*y1-(1-a)*y2)/n; x2=x1; x1=v; y2=y1; y1=y; x[i]=y; } }
      return Object.assign(out, { loud, peak:+(20*Math.log10(pk+1e-12)).toFixed(1), first:dB(f/F), phone:dB(loudest(x)), len, from }); };
    window.PAGE = (who, no)=>()=>{ bandAct(who, no, { t0:audio.ctx.currentTime+0.02, kind:who[0]==='~' ? 'cue' : 'theme' }); bandTick(1e9); };
  };
  await mus.evaluate(helpers);
  const made = await mus.evaluate(async()=>{ for(const o of [...objects]) destroyObject(o); const t=performance.now(), t0=audio.ctx.currentTime; const p=spawn('spheres', CX-0.62*TABLE_R, CY+0.62*TABLE_R); p.angle=TAU*0.999; computePatch(); STILL(); const left=orch.left; await UNTIL(()=>band.log.length, 3000); const low={ madeBefore:left===0, afterMs:band.log.length ? Math.round((band.log[0].t-t0)*1000) : -1, who:band.log.length ? band.log[0].who : '' }; const all=await UNTIL(()=>orch.left===0, 40000); const K=Object.values(orch.kit).flat(); await UNTIL(()=>band.log.some(e=>e.who==='~enter'), 3000); low.thenAll=band.log.some(e=>e.who==='~enter'); return { all, low, ms:Math.round(performance.now()-t), sections:Object.keys(orch.kit).length, pieces:K.length, MB:+(K.reduce((s,r)=>s+r.b.length*r.b.numberOfChannels*4, 0)/1e6).toFixed(1) }; });
  check('the orchestra is made once, off the page\'s own thread: 23 sections, and ten things a collision is made of; 34 MB at the most', made.all && made.sections===33 && made.MB<34, JSON.stringify(made));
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
  const blow = await mus.evaluate(async()=>{ const o={}, rnd=skyRnd; let sd=7; skyRnd=()=>(sd=sd*16807%2147483647)/2147483647; for(const [n,f,sec] of [['rubble',()=>holstHit(0.05,0.04),3],['knock',()=>holstHit(0.2,0.04),3],['rock',()=>holstHit(0.5,0.25,'rock'),5],['crater',()=>holstHit(0.66,0.46,'crater'),7],['graze',()=>holstHit(0.55,0.46,'graze'),6],['gulp',()=>holstHit(0.66,1,'gas'),9],['break',()=>holstHit(0.85,0.46,'break'),9],['breakBig',()=>holstHit(1,1,'break'),9],['both',()=>holstHit(1,0.46,'destroy'),11],['bothBig',()=>holstHit(1,1,'destroy'),11],
      ['merge',()=>holstMerge(1,0.46),8],['sunfall',()=>holstSunfall(0.8,0.6),11],['leave',()=>holstLeave(0.6,0.5),5],['launch',()=>holstLaunch(0.5,0.1),5],['land',()=>holstLand(0.5,0.1),5],['visit',()=>holstVisit(0.5,true),5]]){ const r=await OFFLINE(f, sec, true); o[n]=[r.loud,r.peak,r.crowd.over48ms,r.phone,r.len]; } skyRnd=rnd; return o; });   // (no two blows are quite alike: here they fall the same way every time)
  const BL = (k,a,b)=>blow[k][0]>=a && blow[k][0]<=b;
  check('what happens in the sky is as loud as it is hard, and the greatest is no louder than Mars and Jupiter at their height: rubble whispers (under -30 dBFS), a rock is between -24.5 and -19, a graze and a crater between -20.5 and -16, a world broken between -15 and -13, and two worlds gone at once louder than that and not over -11.5; a merge, a fall into the Sun, a world leaving, a launch, a landing and a visit are all heard. No blow has a peak over -1.5 dBFS, none needs more than 48 players',
    BL('rubble',-44,-30) && BL('knock',-40,-30) && BL('rock',-24.5,-19) && BL('crater',-20.5,-16) && BL('graze',-20.5,-16) && BL('gulp',-20.5,-16) && BL('break',-15,-13) && BL('breakBig',-15,-13) && BL('both',-13.5,-11.5) && BL('bothBig',-13.5,-11.5) && blow.both[0]>blow.break[0] && blow.break[0]>Math.max(blow.crater[0], blow.graze[0])+2 && ['merge','sunfall','leave','launch','land','visit'].every(k=>BL(k,-34,-13.5)) && Object.values(blow).every(v=>v[1]<=-1.5 && v[2]<=2), JSON.stringify(blow));
  check('what makes it great is its depth and its length: two worlds gone ring for seven seconds and more before they are 40 dB down, a break for more than five, a rock for less than four; and a phone, which has nothing under 250 Hz, still gives each of them within 5 dB of what it was, in the same order',
    blow.both[4]>=7 && blow.bothBig[4]>=7 && blow.break[4]>5 && blow.rock[4]<4 && ['rock','crater','graze','gulp','break','both','bothBig','merge','sunfall'].every(k=>blow[k][3]>blow[k][0]-5) && blow.bothBig[3]>-18 && blow.both[3]>blow.break[3] && blow.break[3]>blow.crater[3]+2 && blow.crater[3]>blow.rock[3], JSON.stringify(Object.fromEntries(Object.entries(blow).map(([k,v])=>[k,[v[0],v[3],v[4]]]))));
  /* the fall itself, through that phone: its tone goes from 110 to 33 Hz, which no phone has; what it has are the overtones, and their spacing falls with it */
  const drop = await mus.evaluate(()=>{ const K=orch.kit.dr[2], sr=K.b.sampleRate/2, x=Float32Array.from(K.b.getChannelData(0)); let all=0, high=0; for(const v of x) all+=v*v; for(const q of [0.5412, 1.3066]){ const w=TAU*250/sr, c=Math.cos(w), a=Math.sin(w)/2/q, n=1+a; let x1=0, x2=0, y1=0, y2=0; for(let i=0;i<x.length;i++){ const v=x[i], y=((1+c)/2*(v+x2)-(1+c)*x1+2*c*y1-(1-a)*y2)/n; x2=x1; x1=v; y2=y1; y1=y; x[i]=y; } } for(const v of x) high+=v*v;
    const pitch=t=>{ const i0=Math.round(t*sr), N=Math.round(0.12*sr); let best=0, at=0; for(let lag=Math.round(sr/150); lag<sr/28; lag++){ let s=0, e=0; for(let i=i0;i<i0+N;i++){ s+=x[i]*x[i+lag]; e+=x[i]*x[i]+x[i+lag]*x[i+lag]; } if(2*s/e > best+0.02){ best=2*s/e; at=sr/lag; } } return Math.round(at); }; return { above:+(10*Math.log10(high/all)).toFixed(1), heard:[0.1,0.4,0.8,1.5].map(pitch) }; });
  check('the long fall is heard as a fall on a phone too: with everything under 250 Hz taken away it is 9 dB down at the most, and what is left still has the pitch of the tone that is not there, going down from over 90 Hz to 33', drop.above>-9 && drop.heard[0]>90 && drop.heard.every((h,i,l)=>!i || h<l[i-1]) && Math.abs(drop.heard[3]-33)<=2, JSON.stringify(drop));
  const count = await mus.evaluate(async()=>{ const out={}; for(const z of [0.46,1]){ const r=await OFFLINE(()=>holstHit(1,z,'break'), 1), t=r.log.filter(e=>e.i==='ti').map(e=>e.t-r.log[0].t); out[z]=[t.length, +t[t.length-1].toFixed(2), +(1.5+0.35*z).toFixed(2)]; } out.picture=[sphShatter, sphCrater].every(f=>/1\.5\+0\.35\*size/.test(f.toString())); return out; });
  check('after a great blow comes his da-da-da DUM, and the last of it falls when the picture\'s six lobs come down: 1.5+0.35*size seconds from the touch, in both', count.picture && [count[0.46], count[1]].every(c=>c[0]===5 && Math.abs(c[1]-c[2])<0.02), JSON.stringify(count));
  const storm = await mus.evaluate(async()=>{ const K=[[1,0.46,'destroy'],[0.6,0.46,'crater'],[0.36,0.25,'rock'],[0.85,0.46,'break'],[0.5,0.46,'graze'],[0.93,1,'gas'],[0.5,0.25,'rock'],[1,0.7,'break'],[1,1,'destroy'],[0.66,0.46,'crater'],[0.65,0.46,'graze'],[1,1,'break']], play=l=>[[0,PAGE('Jupiter',10)]].concat(l.map((a,i)=>[1.5+0.5*i, ()=>holstHit(...a)])), o={}; for(const [n,l] of [['tune',[]],['mixed',K],['worst',Array(12).fill([1,1,'break'])]]){ const r=await OFFLINE(play(l), 12, true, true); o[n]=[r.loud,r.peak,r.turns,r.crowd.over48ms,r.log.filter(e=>e.who==='Jupiter' && e.r==='m' && e.cut && e.cut-e.t<e.d*0.7).length]; } return o; });
  check('twelve collisions in six seconds over the end of the big tune are one storm and not twelve blows: no louder than the tune at its height by more than half a dB, and the music goes down once and comes back once (before there was one, it went up and down eight times and more, and was a dB too loud); no peak is higher than the tune has by itself, and it keeps every note', storm.tune[2]===0 && ['mixed','worst'].every(k=>storm[k][0]<=Math.min(-11, storm.tune[0]+0.5) && storm[k][1]<=storm.tune[1]+0.1 && storm[k][2]===2 && storm[k][3]<=40 && storm[k][4]===0), JSON.stringify(storm));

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
  const nearest = await tiny.evaluate(()=>{ for(const o of [...objects]) destroyObject(o); spawn('spheres', CX-0.62*TABLE_R, CY+0.62*TABLE_R); computePatch(); const out={}; for(const w of ['Jupiter','Saturn','Uranus','Neptune']){ let n=0, hit=0;
      for(let t=0;t<12;t++){ spheres.t+=0.037; spheresPlaceOrrery(); const b=spheres.bodies.find(q=>q.n===w); for(let k=0;k<8;k++){ const r=sphBodyAt(b.x+Math.cos(k*TAU/8)*8, b.y+Math.sin(k*TAU/8)*8); n++; if(r && r.body===b && !r.moon) hit++; } } out[w]=+(hit/n).toFixed(2); } return out; });
  check('a finger that lands 8 px from the middle of a giant planet on a phone plays the planet and not one of its moons (Jupiter, Saturn, Uranus and Neptune nearly always gave a chime and not their theme)', Object.values(nearest).every(v=>v>=0.95), JSON.stringify(nearest));
  await tiny.close();

  console.log(results.join('\n')); console.log('errors:', errors.length?errors.join('\n'):'none');
  await browser.close(); process.exit(results.some(r=>r.startsWith('FAIL'))||errors.length?1:0);
})().catch(e=>{ console.error('CRASH',e); process.exit(2); });
