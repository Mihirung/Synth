// Lumatable: the polish steps, checked on the real page with real touches. Step 1a, the ten bugs: a tray tap always lands on a free seat,
// a full table says so, planets are heard and have a way back, calibration has a way out, the real table's button column and its holds,
// a pinch cursor where the pinch lands, the two-finger grip, doodles and undo, one loudness for everything a hand plays, and no camera or
// microphone until the child asks.   node tests/ux.test.js
let pw; try{ pw = require('playwright'); }catch(e){ pw = require('/opt/node22/lib/node_modules/playwright'); }
const { chromium } = pw; const fs=require('fs'), path=require('path'); const ROOT=path.resolve(__dirname,'..');
const CHROME = process.env.PLAYWRIGHT_CHROMIUM || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
const IPAD_UA='Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
/* a stand-in camera and microphone that count every time they are asked for. The browser's own answer is "not decided yet", as on a new device. */
const MEDIA = ()=>{
  window.GUM = { calls:[], state:'prompt' };
  const md = navigator.mediaDevices || (navigator.mediaDevices = {});
  md.getUserMedia = async c => { const video=!!(c && c.video); GUM.calls.push(video ? 'video' : 'audio');
    if(video){ const cv=document.createElement('canvas'); cv.width=320; cv.height=240; const x=cv.getContext('2d'); let k=0; const paint=()=>{ x.fillStyle=(k++%2)?'#101418':'#12161a'; x.fillRect(0,0,320,240); }; paint(); GUM.timer=setInterval(paint,100); return cv.captureStream(10); }   // a camera that sees a dim room and no screen
    const ac=GUM.ac||(GUM.ac=new AudioContext()), o=ac.createOscillator(), d=ac.createMediaStreamDestination(); o.frequency.value=220; o.connect(d); o.start(); return d.stream; };
  try{ navigator.permissions.query = async()=>({ state:GUM.state }); }catch(e){}
  window.requestAnimationFrame = cb=>setTimeout(()=>cb(performance.now()),100);   // spare the software renderer: this suite listens, and its gestures keep time
};
const HANDS_STUB = 'window.Hands=class{ constructor(){} setOptions(){} onResults(cb){ window.HANDS_CB=cb; } async initialize(){} async send(){} };';
const HELP = ()=>{
  window.CLR=()=>{ for(const o of [...objects]) destroyObject(o); }; window.WT=ms=>new Promise(r=>setTimeout(r,ms));
  window.AT=async t=>{ while(audio.ctx.currentTime<t) await WT(3); };
  window.FINGER=(type,id,x,y)=>canvas.dispatchEvent(new PointerEvent(type,{ clientX:x, clientY:y, pointerId:id, pointerType:'touch', bubbles:true, isPrimary:true, pressure:0.5 }));
  window.DRAG=async(id,pts)=>{ FINGER('pointerdown',id,pts[0][0],pts[0][1]); for(let i=1;i<pts.length;i++){ FINGER('pointermove',id,pts[i][0],pts[i][1]); await WT(4); } FINGER('pointerup',id,pts[pts.length-1][0],pts[pts.length-1][1]); };
  window.OUTER=o=>{ const k=OFF; OFF=offOf(o); const r=outerR(o.type); OFF=k; return r; };
  /* what stands where: every block's circle and the two lines of its label, against the header and the trays */
  window.SEATS=()=>{ const vis=el=>el && !el.hidden && getComputedStyle(el).display!=='none' && getComputedStyle(el).visibility!=='hidden';
    const chrome=[document.querySelector('header'),$('dock'),$('dock2'),$('dock3')].filter(vis).map(el=>el.getBoundingClientRect());
    const hit=(x,y,r,rc)=>{ const nx=Math.max(rc.left,Math.min(rc.right,x)), ny=Math.max(rc.top,Math.min(rc.bottom,y)); return Math.hypot(x-nx,y-ny)<r; };
    return objects.map(o=>{ const R=OUTER(o), lab={ left:o.x-20*S, right:o.x+20*S, top:o.y+R+6*S, bottom:o.y+R+6*S+23*S };
      return { type:o.type, x:Math.round(o.x), y:Math.round(o.y), far:+(Math.hypot(o.x-CX,o.y-CY)/TABLE_R).toFixed(3), onDisc:Math.hypot(o.x-CX,o.y-CY)+R<=TABLE_R,
        underChrome:chrome.some(rc=>hit(o.x,o.y,R,rc) || (lab.left<rc.right && rc.left<lab.right && lab.top<rc.bottom && rc.top<lab.bottom)) || lab.bottom>innerHeight,
        onAnother:objects.some(q=>q!==o && Math.hypot(q.x-o.x,q.y-o.y) < R+OUTER(q)) }; }); };
  /* the speakers: everything after the limiter, sample for sample. The loudest 400 ms, in dBFS */
  window.CAP=()=>{ const blocks=[]; const tap=pcmTap(audio.outEnd,(t0,d)=>blocks.push(new Float32Array(d))); return { stop(){ tap.stop(); let n=0; for(const b of blocks) n+=b.length; const a=new Float32Array(n); let k=0; for(const b of blocks){ a.set(b,k); k+=b.length; }
      const sr=audio.ctx.sampleRate, w=Math.floor(sr*0.4); let pk=0, best=0, acc=0; for(let i=0;i<a.length;i++){ const x=a[i]; if(Math.abs(x)>pk) pk=Math.abs(x); acc+=x*x; if(i>=w) acc-=a[i-w]*a[i-w]; if(i>=w-1 && acc>best) best=acc; }
      const db=x=>+(20*Math.log10(Math.max(1e-9,x))).toFixed(1); return { peak:db(pk), loud:db(Math.sqrt(best/w)) }; } }; };
  window.PLAYS={
    // a finger swept across every string in a third of a second
    harp: async o=>{ const st=harpStrings(o), m=s=>({ x:s.x1+(s.x2-s.x1)*0.5, y:s.y1+(s.y2-s.y1)*0.5 }), p0=m(st[0]), p1=m(st[st.length-1]), r=Math.hypot(p0.x-o.x,p0.y-o.y), a0=Math.atan2(p0.y-o.y,p0.x-o.x)-0.1; let a1=Math.atan2(p1.y-o.y,p1.x-o.x)+0.1; while(a1<a0) a1+=TAU;
      const t0=audio.ctx.currentTime, n=12; FINGER('pointerdown',31,o.x+Math.cos(a0)*r,o.y+Math.sin(a0)*r); for(let i=1;i<=n;i++){ await AT(t0+0.3*i/n); const t=a0+(a1-a0)*i/n; FINGER('pointermove',31,o.x+Math.cos(t)*r,o.y+Math.sin(t)*r); } FINGER('pointerup',31,o.x+Math.cos(a1)*r,o.y+Math.sin(a1)*r); await WT(1200); },
    // one marble flicked hard from the ring: its first bounce off the rim
    marbles: async o=>{ const r=(R_PAD0()+R_PAD1())/2; FINGER('pointerdown',32,o.x,o.y-r); FINGER('pointermove',32,o.x,o.y-r-140); FINGER('pointerup',32,o.x,o.y-r-140); await WT(2600); },
    // the four pads, one after another
    drums: async o=>{ const rm=(R_ARC1()+8*S+drumPadR())/2, t0=audio.ctx.currentTime; let i=0; for(const [dx,dy] of [[-1,1],[1,1],[-1,-1],[1,-1],[-1,1],[1,1]]){ await AT(t0+0.2*i++); const x=o.x+dx*rm*0.707, y=o.y+dy*rm*0.707; FINGER('pointerdown',33,x,y); FINGER('pointerup',33,x,y); } await WT(700); },
    // a finger held in the glow
    theremin: async o=>{ const x=o.x+thereminField()*0.7, y=o.y, t0=audio.ctx.currentTime; FINGER('pointerdown',34,x,y); for(let i=1;i<=10;i++){ await AT(t0+0.12*i); FINGER('pointermove',34,x+Math.sin(i)*6,y+i*2); } FINGER('pointerup',34,x,y+20); await WT(400); },
    // every rod tapped once round the bowl, then one held (bowed) with a still finger
    water: async o=>{ for(let i=0;i<60 && !o.ana;i++) await WT(100); await WT(200); const rods=waterRods(o), m=r=>({ x:(r.x1+r.x2)/2, y:(r.y1+r.y2)/2 }); const t0=audio.ctx.currentTime; for(let k=0;k<10;k++){ await AT(t0+0.25*k); const p=m(rods[(k*3)%10]); FINGER('pointerdown',35,p.x,p.y); FINGER('pointerup',35,p.x,p.y); }
      await AT(t0+3.0); const p=m(rods[2]); FINGER('pointerdown',35,p.x,p.y); await WT(1200); FINGER('pointerup',35,p.x,p.y); await WT(500); },
  };
  window.LOUD=async type=>{ CLR(); await WT(400); const o=spawn(type, CX, CY-TABLE_R*0.45); computePatch(); await WT(500); const c=CAP(); await PLAYS[type](o); const r=c.stop(); destroyObject(o); return r; };
  /* a hand over the table, as the tracker reports one: the pinch point at (sx, sy) on the screen, the palm a hand's length below it. gap is thumb to finger */
  window.HAND=(sx,sy,gap)=>{ const nx=0.5-(sx-CX)/(TABLE_R*2.3), ny=0.5+(sy-CY)/(TABLE_R*2.3), p=[]; for(let i=0;i<21;i++) p.push({ x:nx, y:ny+0.15 });
    p[0]={ x:nx, y:ny+0.2 }; p[9]={ x:nx, y:ny+0.1 }; p[4]={ x:nx-gap/2, y:ny }; p[8]={ x:nx+gap/2, y:ny }; return { multiHandLandmarks:[p] }; };
  window.MID=el=>{ const r=el.getBoundingClientRect(); return { x:r.left+r.width/2, y:r.top+r.height/2 }; };
};
(async()=>{
  const browser = await chromium.launch({ executablePath:CHROME, args:['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const errors=[]; const res=[]; const check=(n,ok,i)=>res.push((ok?'PASS ':'FAIL ')+n+(i!=null&&i!==''?' · '+(typeof i==='string'?i:JSON.stringify(i)):''));
  const open = async (viewport, ua)=>{
    const ctx = await browser.newContext({ viewport, hasTouch:true, isMobile:true, userAgent:ua||IPAD_UA });
    const page = await ctx.newPage(); page.on('pageerror', e=>errors.push('pageerror: '+e.message));
    await page.route('**/*', r=>{ const u=new URL(r.request().url());
      if(/mediapipe\/hands\/hands\.js$/.test(u.pathname)) return r.fulfill({ status:200, contentType:'application/javascript', body:HANDS_STUB });   // the hand tracker is fetched from a CDN: a stand-in that loads
      if(u.hostname!=='localhost') return r.abort(); const p=path.join(ROOT,u.pathname); if(!fs.existsSync(p)) return r.fulfill({status:404,body:''}); r.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(p)}); });
    await page.addInitScript(MEDIA);
    await page.goto('http://localhost/prototype/index.html'); await page.tap('#begin'); await page.waitForTimeout(500); await page.evaluate(HELP);
    return page;
  };
  const page = await open({ width:1180, height:820 });   // an iPad on its side
  const trayTap = async (p, sel, where)=>{ const b = await p.evaluate(([sel,where])=>{ const el=document.querySelector(sel), r=el.getBoundingClientRect(), ic=el.querySelector('.chipico').getBoundingClientRect();
      return where==='label' ? { x:r.left+r.width/2, y:r.bottom-5 } : where==='top' ? { x:r.left+r.width/2, y:r.top+3 } : { x:ic.left+ic.width/2, y:ic.top+ic.height/2 }; }, [sel,where]); await p.touchscreen.tap(b.x, b.y); await p.waitForTimeout(60); };
  const shelf = async (p, which)=>{ const cur = await p.evaluate(()=>!$('dock2').hidden ? 'more' : !$('dock3').hidden ? 'play' : 'main'); if(cur===which) return;
    if(cur==='more') await p.tap('#advBack'); if(cur==='play') await p.tap('#playBack'); await p.waitForTimeout(150); if(which==='more') await p.tap('#advBtn'); if(which==='play') await p.tap('#playBtn'); await p.waitForTimeout(250); };

  // ---- 1. a tray tap always lands on a free seat --------------------------------------------------------------------------------------
  const land = { bad:[], n:0 };
  for(const [which, dock] of [['main','#dock'],['play','#dock3'],['more','#dock2']]){
    await shelf(page, which);
    const types = await page.evaluate(d=>[...document.querySelectorAll(d+' .spawn[data-type]')].map(b=>b.dataset.type), dock);
    for(const t of types) for(const where of ['icon','label','top']){
      await page.evaluate(()=>CLR()); await trayTap(page, `${dock} .spawn[data-type="${t}"]`, where);
      const s = await page.evaluate(()=>SEATS()); land.n++;
      if(s.length!==1 || s[0].type!==t || !s[0].onDisc || s[0].far>0.8 || s[0].underChrome) land.bad.push(t+'@'+where+':'+JSON.stringify(s[0]||null));
    }
  }
  await page.evaluate(()=>CLR()); await shelf(page, 'main');
  check('every block in every tray, tapped on its picture, on its name or on its top edge, lands on the disc within 0.8 of the radius, clear of the tray and the header, label and all (delay, drive, verb and chorus used to drop half under the tray on an iPad)', land.n>=110 && !land.bad.length, land.bad.length ? land.bad.slice(0,4) : land.n+' taps');

  await page.evaluate(()=>CLR());
  const wob = await page.evaluate(async()=>{ const el=document.querySelector('#dock .spawn[data-type="delay"]'), r=el.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+12;
    const P=(type,x,y)=>el.dispatchEvent(new PointerEvent(type,{ clientX:x, clientY:y, pointerId:7, pointerType:'touch', bubbles:true, isPrimary:true }));
    P('pointerdown',x,y); P('pointermove',x+7,y-9); P('pointermove',x+12,y-6); P('pointerup',x+12,y-6); await WT(60); return SEATS(); });
  check('a wobbly tap, let go with the finger still in the tray, is a tap all the same: the block lands on a seat', wob.length===1 && wob[0].onDisc && !wob[0].underChrome && wob[0].far<=0.8, wob);

  const drag = await page.evaluate(async()=>{ CLR(); await WT(30); undoStack.length=0; const el=document.querySelector('#dock .spawn[data-type="filter"]'), r=el.getBoundingClientRect(), x0=r.left+r.width/2, y0=r.top+12, out={};
    const P=(type,x,y)=>el.dispatchEvent(new PointerEvent(type,{ clientX:x, clientY:y, pointerId:8, pointerType:'touch', bubbles:true, isPrimary:true }));
    const carry=async(tx,ty)=>{ P('pointerdown',x0,y0); for(let i=1;i<=10;i++){ P('pointermove',x0+(tx-x0)*i/10,y0+(ty-y0)*i/10); await WT(4); } P('pointerup',tx,ty); await WT(40); };
    const tx=CX+TABLE_R*0.3, ty=CY-TABLE_R*0.2; await carry(tx, ty+70); out.dropped={ n:objects.length, off:objects[0] ? Math.round(Math.hypot(objects[0].x-tx,objects[0].y-ty)) : -1, stack:undoStack.length };
    await carry(CX+TABLE_R+90, CY+70); out.outside={ n:objects.length, stack:undoStack.length }; return out; });
  check('a block dragged out of the tray still lands where the finger lets go, as one undo step; let go outside the circle it is put away and leaves no step', drag.dropped.n===1 && drag.dropped.off<=1 && drag.dropped.stack===1 && drag.outside.n===1 && drag.outside.stack===1, drag);

  await page.evaluate(()=>CLR());
  await trayTap(page, '#dock .spawn[data-type="osc"]', 'icon');
  for(const t of ['delay','dist','reverb','chorus','delay']) await trayTap(page, `#dock .spawn[data-type="${t}"]`, 'icon');
  const fx = await page.evaluate(()=>{ const s=SEATS(), osc=objects[0], d=objects[1]; return { n:objects.length, clean:s.every(q=>q.onDisc && !q.underChrome && !q.onAnother), oscThrough:(objects.find(q=>q.id===osc.hop)||{}).type||'C', reach:Math.round(dist(osc,d)), link:Math.round(LINK()),
    twins:Math.round(dist(objects[1],objects[5])), stack:undoStack.length }; });
  check('four effects tapped after an oscillator each take a seat of their own, and the first lands in reach of it: the oscillator now plays through an effect (they used to pile up 385 px away and change nothing)', fx.n===6 && fx.clean && fx.oscThrough!=='C' && fx.reach<fx.link, fx);
  check('a second tap on the same button puts a second block beside the first, not on top of it (it used to land one pixel away)', fx.twins>100, fx.twins+' px apart');

  await page.evaluate(()=>CLR()); await shelf(page, 'play');
  for(const t of ['drums','harp','theremin','water']){ await page.evaluate(()=>CLR()); await trayTap(page, `#dock3 .spawn[data-type="${t}"]`, 'icon'); }
  await page.evaluate(()=>CLR()); await trayTap(page, '#dock3 .spawn[data-type="drums"]', 'icon'); await shelf(page, 'main');
  for(const t of ['osc','delay','sampler','filter']) await trayTap(page, `#dock .spawn[data-type="${t}"]`, 'icon');
  const zone = await page.evaluate(()=>{ const d=objects[0], out={ padsOnDisc:Math.hypot(d.x-CX,d.y-CY)+drumPadR()<=TABLE_R, inPads:objects.slice(1).filter(o=>Math.hypot(o.x-d.x,o.y-d.y) < drumPadR()+OUTER(o)).map(o=>o.type) };
    CLR(); for(const t of ['harp','theremin','water']){ const s=freeSeat(t); out[t]=+((Math.hypot(s.x-CX,s.y-CY)+zoneR(t))/TABLE_R).toFixed(2); } return out; });
  check('a block with pads, strings, rods or a glow round it lands where they fit on the disc, and the next blocks tapped in keep out of a drum kit\'s pads', zone.padsOnDisc && !zone.inPads.length && zone.harp<=1 && zone.theremin<=1 && zone.water<=1, zone);

  // ---- 2. a full table says so ---------------------------------------------------------------------------------------------------------
  await page.evaluate(()=>{ CLR(); window.SHOOK=0; document.querySelector('#dock .spawn[data-type="sampler"]').addEventListener('animationstart', ()=>SHOOK++); });
  let n=0, fullAt=-1; for(let i=0;i<22;i++){ await trayTap(page, '#dock .spawn[data-type="sampler"]', 'icon'); const m=await page.evaluate(()=>objects.length); if(m===n && fullAt<0) fullAt=i; n=m; }
  await page.waitForTimeout(150);
  const full = await page.evaluate(()=>{ const s=SEATS(); return { n:objects.length, clean:s.every(q=>q.onDisc && !q.underChrome && !q.onAnother), shook:SHOOK, rim:performance.now()-rimPulseAt<3000, undo:undoStack.length }; });
  check('a full table takes no more: after twenty-two taps there are '+full.n+' blocks, none on another, none under the tray; the button shook and the rim pulsed for every tap that was refused (blocks used to pile up at random from the 13th)', full.n>=12 && full.n<22 && fullAt===full.n && full.clean && full.shook>=22-full.n && full.rim, Object.assign({ fullAt }, full));

  const phone = await open({ width:390, height:844 }, IPAD_UA.replace('iPad','iPhone'));
  for(const t of ['osc','sampler','seq','filter','delay','reverb','lfo','tempo','mod','crush','dist','chorus','rec','osc','osc','osc']) await trayTap(phone, `#dock .spawn[data-type="${t}"]`, 'icon');
  const ph = await phone.evaluate(()=>{ const s=SEATS(); return { n:objects.length, clean:s.every(q=>q.onDisc && !q.underChrome && !q.onAnother), bad:s.filter(q=>!q.onDisc || q.underChrome || q.onAnother).slice(0,3) }; });
  check('on a phone sixteen taps leave an orderly table too: no block on another, off the disc or under the tray, and the table full before the sixteenth', ph.n>=9 && ph.n<16 && ph.clean, ph);

  // ---- 3. the two-finger grip (on the phone, where blocks are smallest) ---------------------------------------------------------------
  const grip = await phone.evaluate(async()=>{ CLR(); const f=spawn('filter',CX,CY-TABLE_R*0.45); await WT(30); const h=hitR(f), out={ S, reach:Math.round(110*S) };
    FINGER('pointerdown',11,f.x-3,f.y); FINGER('pointerdown',12,f.x+h+60*S,f.y); out.near=(drags.get(12)||{}).mode; FINGER('pointerup',12,f.x+h+60*S,f.y); FINGER('pointerup',11,f.x-3,f.y); await WT(30);
    FINGER('pointerdown',11,f.x-3,f.y); FINGER('pointerdown',12,f.x+h+90,f.y); out.far=(drags.get(12)||{}).mode; FINGER('pointerup',12,f.x+h+90,f.y); FINGER('pointerup',11,f.x-3,f.y); await WT(450); out.face=f.option; return out; });
  check('the grip reaches as far as the block is big: on a phone a second finger 60 scaled px beside a held block joins the grip, one 90 px away does not (the reach was a fixed 110 px, three blocks wide on a phone)', grip.near==='twist2' && grip.far==='stroke', grip);
  await phone.context().close();

  const two = await page.evaluate(async()=>{ CLR(); const f=spawn('filter',CX-60,CY-150), o=spawn('osc',CX+60,CY-150); computePatch(); await WT(60);
    const ring=(R_RING0()+R_RING1())/2, f0={ angle:f.angle, arc:f.arc }, o0=o.angle;
    FINGER('pointerdown',11,f.x-ring,f.y);                                              // one finger resting on the filter's ring
    FINGER('pointerdown',12,o.x+ring,o.y); const mode=(drags.get(12)||{}).mode, on=(drags.get(12)||{}).obj===o;
    for(let i=1;i<=12;i++){ const a=(Math.PI/2)*i/12; FINGER('pointermove',12,o.x+Math.cos(a)*ring,o.y+Math.sin(a)*ring); }
    FINGER('pointerup',12,o.x,o.y+ring); FINGER('pointerup',11,f.x-ring,f.y); await WT(30);
    return { apart:Math.round(dist(f,o)), mode, on, oscTurned:+(o.angle-o0).toFixed(2), filterTurned:+(f.angle-f0.angle).toFixed(3), filterLevel:+(f.arc-f0.arc).toFixed(3) }; });
  check('a second finger on a neighbouring block plays that block: with one finger resting on a filter, a quarter turn on the oscillator 120 px away turns the oscillator and leaves the filter alone (it used to twist the filter and drop its level)', two.mode==='rotate' && two.on && Math.abs(two.oscTurned-1.57)<0.1 && two.filterTurned===0 && two.filterLevel===0, two);

  // ---- 4. doodles, strokes and undo ----------------------------------------------------------------------------------------------------
  const dood = await page.evaluate(async()=>{ CLR(); const o=spawn('osc',CX-TABLE_R*0.3,CY-TABLE_R*0.3); setOption(o,3); computePatch(); await WT(60); undoStack.length=0; undoLook();
    const R=R_ARC1(), wig=(x0,y0)=>{ const p=[]; for(let i=0;i<=24;i++) p.push([x0+i*4, y0+Math.sin(i/24*TAU*2)*16]); return p; }, out={ start:{ empty:$('undoChip').classList.contains('empty'), aria:$('undoChip').getAttribute('aria-disabled'), colour:getComputedStyle($('undoChip')).color } };
    await DRAG(21, wig(o.x-48, o.y+R*1.75)); await WT(450);                              // a swipe that passes under the oscillator: it starts 1.75 radii from it
    out.passing={ face:o.option, stack:undoStack.length };
    await DRAG(21, wig(o.x+R*1.3, o.y)); await WT(450);                                 // a doodle that starts beside it
    out.beside={ face:o.option, drawn:o.option===OSC_DRAWN && !!o.customWave, stack:undoStack.length, label:readout(o)[0] };
    out.lit={ empty:$('undoChip').classList.contains('empty'), aria:$('undoChip').getAttribute('aria-disabled'), colour:getComputedStyle($('undoChip')).color };
    doUndo(); await WT(60); const b=objects.find(q=>q.type==='osc'); out.undone={ face:b.option, stack:undoStack.length, empty:$('undoChip').classList.contains('empty') }; return out; });
  check('a swipe that only passes an oscillator leaves its sound alone (a missed drag anywhere within 179 px used to rewrite the wave)', dood.passing.face===3 && dood.passing.stack===0, dood.passing);
  check('a doodle that starts beside an oscillator becomes its wave, as one undo step, and undo gives the old wave back', dood.beside.drawn && dood.beside.stack===1 && dood.undone.face===3 && dood.undone.stack===0, { beside:dood.beside, undone:dood.undone });
  check('the undo button looks switched off only while there is nothing to take back', dood.start.empty && dood.start.aria==='true' && !dood.lit.empty && dood.lit.aria==='false' && dood.lit.colour!==dood.start.colour && dood.undone.empty, { empty:dood.start.colour, full:dood.lit.colour });

  const cut = await page.evaluate(async()=>{ CLR(); const s=spawn('sampler',CX-TABLE_R*0.5,CY); computePatch(); await WT(60); undoStack.length=0; const mx=(s.x+CX)/2, out={};
    await DRAG(22, [[mx,CY-50],[mx,CY-25],[mx,CY],[mx,CY+25],[mx,CY+50]]); await WT(450); out.cut={ muted:s.muted, stack:undoStack.length };
    FINGER('pointerdown',22,mx,CY+2); FINGER('pointerup',22,mx,CY+2); await WT(450); out.mend={ muted:s.muted, stack:undoStack.length };
    doUndo(); await WT(40); out.undo1=objects[0].muted; doUndo(); await WT(40); out.undo2=objects[0].muted; return out; });
  check('cutting a line with a swipe is one undo step and mending it with a tap is another (neither used to be undoable)', cut.cut.muted && cut.cut.stack===1 && !cut.mend.muted && cut.mend.stack===2 && cut.undo1===true && cut.undo2===false, cut);

  await page.evaluate(()=>{ CLR(); undoStack.length=0; undoLook(); window.S0={ key:state.key, scale:state.scaleIdx, sound:state.soundMode, swing:state.swingIdx, bpm:state.bpm }; });
  const hd=[]; const snap=()=>page.evaluate(()=>({ key:state.key, scale:state.scaleIdx, sound:state.soundMode, swing:state.swingIdx, bpm:state.bpm, stack:undoStack.length }));
  for(const id of ['keyChip','scaleChip','soundChip','swingChip']){ await page.tap('#'+id); await page.waitForTimeout(120); hd.push(await snap()); }
  for(let i=0;i<3;i++) await page.tap('#bpmUp'); await page.waitForTimeout(150); hd.push(await snap());
  const back=[]; for(let i=0;i<5;i++){ await page.evaluate(()=>doUndo()); await page.waitForTimeout(250); back.push(await snap()); }
  const s0 = await page.evaluate(()=>S0), last=back[4];
  check('key, scale, sound, swing and tempo changed in the header are undo steps: five undos put back the tempo (three nudges, one step), the swing, the sound, the scale and the key, in that order',
    hd.map(h=>h.stack).join()==='1,2,3,4,5' && hd[4].bpm===s0.bpm+12 && back[0].bpm===s0.bpm && back[0].swing!==s0.swing && back[1].swing===s0.swing && back[1].sound!==s0.sound && back[2].sound===s0.sound && back[2].scale!==s0.scale && back[3].scale===s0.scale && back[3].key!==s0.key
    && last.key===s0.key && last.stack===0, { after:hd[4], back:back.map(b=>[b.bpm,b.swing,b.sound,b.scale,b.key].join('/')) });

  const del = await page.evaluate(async()=>{ CLR(); demoScene(); computePatch(); await WT(80); undoStack.length=0; const b=objects.find(o=>o.type==='sampler' && o.option===3), at={ x:b.x, y:b.y }, n0=objects.length;
    const a=Math.atan2(b.y-CY,b.x-CX), pts=[]; for(let i=0;i<=14;i++){ const r=Math.hypot(b.x-CX,b.y-CY)+(TABLE_R+30-Math.hypot(b.x-CX,b.y-CY))*i/14; pts.push([CX+Math.cos(a)*r, CY+Math.sin(a)*r]); }
    await DRAG(23, pts); await WT(500); const out={ gone:objects.length===n0-1, stack:undoStack.length };
    doUndo(); await WT(60); const r=objects.find(o=>o.type==='sampler' && o.option===3); out.back=!!r && objects.length===n0 && Math.hypot(r.x-at.x,r.y-at.y)<1.5; out.left=undoStack.length;
    doUndo(); doUndo(); await WT(60); out.outside=objects.filter(o=>Math.hypot(o.x-CX,o.y-CY)>TABLE_R-8).length; out.n=objects.length; return out; });
  check('pulling a block off the circle is one undo step: one undo puts it back where it stood, and more undos put nothing outside the circle (a delete used to be two steps, the second a ghost block beyond the rim)', del.gone && del.stack===1 && del.back && del.left===0 && del.outside===0 && del.n===7, del);
  const clamp = await page.evaluate(()=>{ CLR(); loadSceneFrom({ v:6, bpm:112, key:0, scaleIdx:0, objects:[{ type:'sampler', nx:1.12, ny:0.2, angle:0, arc:0.8, option:1 }, { type:'osc', nx:0.3, ny:0.3, angle:3, arc:0.7, option:0 }] });
    const a=objects[0], b=objects[1]; return { rim:+(Math.hypot(a.x-CX,a.y-CY)/TABLE_R).toFixed(3), limit:+((TABLE_R-8)/TABLE_R).toFixed(3), untouched:Math.abs((b.x-CX)/TABLE_R-0.3)<1e-6 }; });
  check('a table saved while a block was held past the rim comes back with that block inside the circle, and every other block exactly where it was', clamp.rim<clamp.limit && clamp.untouched, clamp);

  // ---- 5. planets: heard from anywhere, and a way back ---------------------------------------------------------------------------------
  await page.evaluate(()=>{ CLR(); demoScene(); computePatch(); undoStack.length=0; }); await shelf(page, 'play');
  await trayTap(page, '#dock3 .spawn[data-type="spheres"]', 'icon'); await page.waitForTimeout(300);
  const pl0 = await page.evaluate(()=>{ const p=spheres.puck, d=objects.find(o=>o.type==='delay'); p.x=d.x+R_ARC1()*1.2; p.y=d.y; computePatch();   // right beside the demo's delay, where it used to be patched through it
    return { on:spheres.on, hop:p.hop, beside:Math.round(dist(p,d)), link:Math.round(LINK()), delayGain:d.out.gain.value, btn:sphBackBtn() }; });
  await page.waitForTimeout(4200);
  await page.evaluate(()=>{ window.CAPP=CAP(); });
  for(const w of ['Jupiter','Saturn','Mars','Sun']){ const b = await page.evaluate(w=>{ const b=spheres.bodies.find(q=>q.n===w); return { x:b.x, y:b.y }; }, w); await page.touchscreen.tap(b.x, b.y); await page.waitForTimeout(w==='Sun' ? 4200 : 1700); }
  const plL = await page.evaluate(()=>CAPP.stop());
  check('planets opened from the demo and standing right beside its delay play straight to the centre', pl0.on && pl0.hop==='C' && pl0.beside<pl0.link, pl0);
  check('planets: Jupiter, Saturn, Mars and the Sun touched from the demo are heard, their loudest 400 ms within 2 dB of -18 dBFS (from the demo it was digital silence; on an empty table 22 dB over the harp)', Math.abs(plL.loud+18)<=2, plL);
  check('planets has a way back on the table: a pill at least 48 px tall inside the circle', pl0.btn && pl0.btn.h>=48 && Math.hypot(pl0.btn.x+pl0.btn.w/2-await page.evaluate(()=>CX), pl0.btn.y+pl0.btn.h-await page.evaluate(()=>CY)) < await page.evaluate(()=>TABLE_R), pl0.btn);
  await page.touchscreen.tap(pl0.btn.x+pl0.btn.w/2, pl0.btn.y+pl0.btn.h/2); await page.waitForTimeout(200);
  const pl1 = await page.evaluate(async()=>{ const out={ on:spheres.on, n:objects.length, planets:objects.some(o=>o.type==='spheres'), gains:objects.filter(o=>o.out).every(o=>o.out.gain.value>0.5 || o.fmTo || o.muted), stack:undoStack.length };
    doUndo(); await WT(80); out.undo=spheres.on && objects.some(o=>o.type==='spheres'); return out; });
  check('a tap on "Back to my blocks" puts the planets away and brings her table back, sounding; undo brings the sky back', !pl1.on && pl1.n===7 && !pl1.planets && pl1.undo, pl1);
  await shelf(page, 'main'); await trayTap(page, '#dock .spawn[data-type="osc"]', 'icon'); await page.waitForTimeout(250);
  const pl2 = await page.evaluate(()=>{ const o=objects[objects.length-1]; return { on:spheres.on, type:o.type, gain:+o.out.gain.value.toFixed(2), n:objects.length }; });
  check('a block tapped from the tray while the planets are out leaves the planets first, so it is seen and heard (it used to be added invisible and silent)', !pl2.on && pl2.type==='osc' && pl2.gain>0.9 && pl2.n===8, pl2);

  // ---- 6. loudness: what a hand plays -------------------------------------------------------------------------------------------------
  const loud={}; for(const t of ['harp','marbles','drums','theremin']) loud[t] = await page.evaluate(t=>LOUD(t), t);
  const wat=[]; for(let i=0;i<5;i++) wat.push((await page.evaluate(()=>LOUD('water'))).loud);
  loud.water = { loud:+(wat.reduce((a,b)=>a+b,0)/wat.length).toFixed(1), goes:wat };
  const near = t=>Math.abs(loud[t].loud+18)<=2;
  check('harp: a finger swept across the strings at the default level has its loudest 400 ms within 2 dB of -18 dBFS (it was -33)', near('harp'), loud.harp);
  check('marbles: one marble flicked hard, its bounce off the rim within 2 dB of -18 dBFS (it was -44)', near('marbles'), loud.marbles);
  check('drums: the four pads tapped in turn within 2 dB of -18 dBFS', near('drums'), loud.drums);
  check('theremin: a finger held in the glow within 2 dB of -18 dBFS', near('theremin'), loud.theremin);
  check('waterphone: every rod tapped and one bowed, within 2 dB of -18 dBFS averaged over five goes (each strike is a burst of noise, so no two goes are alike)', near('water'), loud.water);

  // ---- 7. nothing asks for the camera or the microphone until the child does ----------------------------------------------------------
  await page.evaluate(()=>{ CLR(); GUM.calls.length=0; }); await shelf(page, 'play');
  const ghost = await page.evaluate(()=>({ card:$('handsCard').hidden, on:hands.want }));
  for(const t of ['theremin','drums','harp','marbles','conduct','air','water','hum']) await trayTap(page, `#dock3 .spawn[data-type="${t}"]`, 'icon');
  await shelf(page, 'main'); await trayTap(page, '#dock .spawn[data-type="mic"]', 'icon'); await page.waitForTimeout(400);
  const ask0 = await page.evaluate(()=>({ n:objects.length, calls:GUM.calls.slice(), hands:hands.mode, mic:readout(objects.find(o=>o.type==='mic'))[1], hum:readout(objects.find(o=>o.type==='hum'))[1], drums:readout(objects.find(o=>o.type==='drums'))[1] }));
  check('eight play blocks and a voice block tapped onto the table ask for no camera and no microphone (the first tap on drums used to ask a child for the camera)', ask0.n===9 && ask0.calls.length===0 && ask0.hands==='off', ask0);
  check('the voice blocks say "Tap to let me listen" and wait', ask0.mic==='Tap to let me listen' && ask0.hum==='Tap to let me listen', { mic:ask0.mic, hum:ask0.hum });
  check('the tap that opens the play shelf does not press the switch that ends up under the finger', ghost.card && !ghost.on, ghost);
  const micAt = await page.evaluate(()=>{ const o=objects.find(o=>o.type==='mic'); return { x:o.x, y:o.y, face:o.option }; });
  await page.touchscreen.tap(micAt.x, micAt.y); await page.waitForTimeout(700);
  const ask1 = await page.evaluate(()=>{ const m=objects.find(o=>o.type==='mic'), h=objects.find(o=>o.type==='hum'); return { calls:GUM.calls.slice(), mic:m.micState, face:m.option, hum:h.humState }; });
  check('one tap on the voice block is the asking: the microphone is asked for then, the block listens, its face does not flip, and the hum block beside it listens too without asking again', ask1.calls.filter(c=>c==='audio').length>=1 && !ask1.calls.includes('video') && ask1.mic==='live' && ask1.face===micAt.face && ask1.hum==='live', ask1);

  await page.evaluate(()=>{ GUM.calls.length=0; }); await shelf(page, 'play');
  await page.tap('#handsBtn'); await page.waitForTimeout(200);
  const hs0 = await page.evaluate(()=>({ card:!$('handsCard').hidden, says:$('handsCard').querySelector('p').textContent, calls:GUM.calls.slice(), mode:hands.mode }));
  check('the hands in the air switch says, before the browser is asked: "The camera watches your hands. The picture stays on this device."', hs0.card && hs0.says==='The camera watches your hands. The picture stays on this device.' && hs0.calls.length===0 && hs0.mode==='off', hs0);
  await page.tap('#handsYes'); await page.waitForTimeout(900);
  const hs1 = await page.evaluate(()=>({ card:!$('handsCard').hidden, calls:GUM.calls.slice(), mode:hands.mode, on:$('handsBtn').classList.contains('on'), pressed:$('handsBtn').getAttribute('aria-pressed'), label:$('handsLbl').textContent }));
  check('"Watch my hands" asks for the camera once and turns hand tracking on; the switch shows it', !hs1.card && hs1.calls.join()==='video' && hs1.mode==='mirror' && hs1.on && hs1.pressed==='true', hs1);

  // ---- 8. the ring that follows a hand is where the pinch will land -------------------------------------------------------------------
  const cur = await page.evaluate(async()=>{ CLR(); cam.w=640; cam.h=480; const sx=CX+TABLE_R*0.3, sy=CY-TABLE_R*0.2, box=()=>{ const el=document.querySelector('.handCur'); if(!el || el.hidden) return null; const r=el.getBoundingClientRect(); return { x:r.left+r.width/2, y:r.top+r.height/2, w:r.width, shut:el.classList.contains('shut') }; };
    onHands(HAND(sx,sy,0.07)); const open=box(), palm={ x:hands.list[0].x, y:hands.list[0].y };
    onHands(HAND(sx,sy,0.035)); const closing=box(); onHands(HAND(sx,sy,0.01)); const shut=box(), down=[...drags.values()].length; onHands(HAND(sx,sy,0.07)); onHands({ multiHandLandmarks:[] }); const gone=box();
    return { open, closing, shut, gone, off:Math.round(Math.hypot(open.x-sx,open.y-sy)), palmAway:Math.round(Math.hypot(palm.x-sx,palm.y-sy)), down }; });
  check('the ring that follows a hand sits where the pinch lands, not at the palm (which is a hand\'s length away); it closes as thumb and finger close and turns into a dot when they meet', cur.open && cur.off<=2 && cur.palmAway>60 && cur.closing.w<cur.open.w && cur.shut.shut && cur.shut.w<=12 && !cur.gone && cur.down===1, cur);
  await page.tap('#handsBtn'); await page.waitForTimeout(300);
  const hs2 = await page.evaluate(()=>({ mode:hands.mode, want:hands.want, on:$('handsBtn').classList.contains('on'), preview:$('camWrap').hidden }));
  check('the switch turns hand tracking off again, and the camera with it', hs2.mode==='off' && !hs2.want && !hs2.on && hs2.preview, hs2);
  await shelf(page, 'main');

  // ---- 9. calibration always has a way out --------------------------------------------------------------------------------------------
  await page.evaluate(()=>{ CLR(); demoScene(); GUM.calls.length=0; });
  const calSt = ()=>page.evaluate(()=>({ cam:cam.on, calib:!!cam.calib, table:TABLE.on, out:!$('calOut').hidden, msg:$('calMsg').textContent, header:getComputedStyle(document.querySelector('header')).visibility, n:objects.length,
    dotsClear:calibTargets().every(t=>document.elementFromPoint(t.x,t.y)===canvas), btn:(()=>{ const r=$('calBack').getBoundingClientRect(); return { h:Math.round(r.height), x:r.left+r.width/2, y:r.top+r.height/2 }; })() }));
  await page.tap('#camChip'); await page.waitForTimeout(1500); const c0 = await calSt();
  await page.touchscreen.tap(300, 300); await page.waitForTimeout(250); const c1 = await calSt();
  check('one tap on camera on a tablet starts calibration (a black screen, everything else hidden); a tap anywhere on it shows BACK TO PLAYING, 48 px tall and covering no dot', c0.cam && c0.calib && c0.header==='hidden' && !c0.out && c1.out && c1.btn.h>=48 && c1.dotsClear, { before:c0, after:c1 });
  await page.touchscreen.tap(c1.btn.x, c1.btn.y); await page.waitForTimeout(400); const c2 = await calSt();
  check('BACK TO PLAYING turns the camera off and gives the instrument back, blocks and all (the only way out used to be reloading the page)', !c2.cam && !c2.calib && !c2.table && !c2.out && c2.header==='visible' && c2.n===7 && await page.evaluate(()=>getComputedStyle($('dock')).display!=='none'), c2);
  await page.tap('#camChip'); await page.waitForTimeout(11500); const c3 = await calSt();
  check('ten seconds on a dot the camera cannot see and the way out appears unasked, with "I cannot see the screen. Is the phone above the TV?"', c3.calib && c3.out && c3.msg==='I cannot see the screen. Is the phone above the TV?' && c3.dotsClear, c3);
  await page.keyboard.press('Escape'); await page.waitForTimeout(300); const c4 = await calSt();
  check('Escape is a way out of calibration too', !c4.cam && !c4.calib && c4.header==='visible', c4);

  // ---- 10. the real table's column of buttons -----------------------------------------------------------------------------------------
  const col = await page.evaluate(async()=>{ CLR(); spawn('osc',CX,CY-150); spawn('filter',CX-150,CY+60); computePatch(); cam.on=true; cam.H=[1,0,0,0,1,0,0,0,1]; $('calChip').hidden=false; setTable(true); syncChips(); await WT(150);
    const shown=[...document.querySelectorAll('header button')].filter(b=>b.offsetParent && getComputedStyle(b).display!=='none').map(b=>({ id:b.id, r:b.getBoundingClientRect() })).sort((a,b)=>a.r.top-b.r.top || a.r.left-b.r.left);
    const by=id=>shown.find(s=>s.id===id).r; return { ids:shown.map(s=>s.id), gap:Math.round(by('clearChip').top-by('calChip').bottom), help:getComputedStyle($('helpChip')).display, leave:$('camChip').textContent.trim(), ring:getComputedStyle($('camChip').querySelector('.holdRing')).display }; });
  check('on the real table the column is tempo minus and plus, key, scale, record, undo, calibrate, then (a button\'s height lower) clear and leave table; there is no "?" in it', col.ids.join()==='bpmDn,bpmChip,bpmUp,keyChip,scaleChip,recChip,undoChip,calChip,clearChip,camChip' && col.gap>=27 && col.help==='none' && col.leave==='leave table' && col.ring!=='none', col);
  const hold = await page.evaluate(async()=>{ hands.mode='mirror'; cam.w=640; cam.h=480; const out={}, c=MID($('camChip')), k=MID($('clearChip')), n0=objects.length;
    const pinch=async(p,ms)=>{ onHands(HAND(p.x,p.y,0.07)); const aim=document.elementFromPoint(p.x,p.y).closest('button').classList.contains('aim'); const t0=performance.now(); while(performance.now()-t0<ms){ onHands(HAND(p.x,p.y,0.01)); await WT(100); } onHands(HAND(p.x,p.y,0.07)); await WT(50); return aim; };
    out.aim=await pinch(k,400); out.quickClear=objects.length===n0; out.holdingAfter=$('clearChip').classList.contains('holding');
    onHands(HAND(k.x,k.y,0.01)); await WT(700); out.filling=$('clearChip').classList.contains('holding'); onHands(HAND(k.x,k.y,0.07)); await WT(50);
    await pinch(k,1750); out.heldClear=objects.length; doUndo(); await WT(80); out.undoClear=objects.length===n0;
    await pinch(c,400); out.quickLeave=cam.on && TABLE.on;
    await pinch(c,1750); out.heldLeave=!cam.on && !TABLE.on; await WT(150); out.stillOff=!cam.on; hands.mode='off'; hands.list=[]; handCursors([]); return out; });
  check('a pinch that lets go early neither clears the table nor leaves it; the button under an open hand is outlined and the ring fills while the pinch is held', hold.aim && hold.quickClear && !hold.holdingAfter && hold.filling && hold.quickLeave, hold);
  check('CLEAR held for a second and a half clears the table (and undo brings it back); LEAVE TABLE held for a second and a half turns the camera off, and letting go afterwards does not turn it back on (one pinch on camera used to end the session)', hold.heldClear===0 && hold.undoClear && hold.heldLeave && hold.stillOff, hold);
  const tun = await page.evaluate(async()=>{ CLR(); const f=spawn('filter',CX-120,CY-80); f.body=true; cam.markers.set(901,{ id:901, obj:f, last:performance.now(), ang:0, turned:0, r0:10, lift:0, cx:0, cy:0, cr:10 }); computePatch(); await WT(60); undoStack.length=0;
    const a0=f.angle, ring=(R_RING0()+R_RING1())/2, pts=[]; for(let i=0;i<=10;i++){ const a=a0-0.8*i/10; pts.push([f.x+Math.cos(a)*ring, f.y+Math.sin(a)*ring]); }
    await DRAG(24, pts); await WT(450); const turned=+(f.angle-a0).toFixed(2), stack=undoStack.length; doUndo(); await WT(80);
    const out={ turned, stack, same:objects.includes(f) && cam.markers.get(901).obj===f && objects.length===1, back:Math.abs(f.angle-a0)<1e-6, sounding:!!f.out && !!f.biq }; cam.markers.clear(); CLR(); return out; });
  check('undo is back in the column, and it gives a printed block its setting back in place: the block the camera is following stays the same block on the table', tun.stack===1 && Math.abs(tun.turned+0.8)<0.05 && tun.same && tun.back && tun.sounding, tun);

  console.log(res.join('\n')); if(errors.length) console.log('page errors:', errors.slice(0,5));
  await browser.close(); process.exit(res.some(r=>r.startsWith('FAIL')) || errors.length ? 1 : 0);
})().catch(e=>{ console.error('CRASH', e); process.exit(2); });
