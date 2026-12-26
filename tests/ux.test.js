// Lumatable: the polish steps, checked on the real page with real touches. Step 1a, the ten bugs: a tray tap always lands on a free seat,
// a full table says so, planets are heard and have a way back, calibration has a way out, the real table's button column and its holds,
// a pinch cursor where the pinch lands, the two-finger grip, doodles and undo, one loudness for everything a hand plays, and no camera or
// microphone until the child asks. Step 1b, touch that lands where it is meant: a touch goes to the nearest block, nothing changes at finger-down,
// one tap tolerance, a tray tap lands the block where it works, a block with nothing to do says so, bare glass answers. Step 2, the child's header: five buttons
// and one door on every screen, Hush, Start again (empty, demo, surprise, six kept tables), Record with a card to play, keep and share, the door's sheet, a help
// that is a sheet of picture cards, a first screen for a child. Step 3a, the play shelf first: one tray with three shelves and a switch, buttons a finger can find, a table
// that never moves when the shelf changes, one name per block in two sets of words, numbers only while a block is touched; and seven repairs to step 1.   node tests/ux.test.js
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
  /* the table as it stands: who plays through whom, who is asking for something, and whether every seat is a clean one */
  window.NOW=()=>{ const s=SEATS(), hop=o=>o.hop==='C' ? 'C' : (objects.find(q=>q.id===o.hop)||{}).type, line=o=>{ const p=[]; for(let q=o, n=0; q.hop!=='C' && n<9; n++){ q=objects.find(z=>z.id===q.hop); if(!q) break; p.push(q.type); } return p; };
    return { n:objects.length, clean:s.every(q=>q.onDisc && !q.underChrome && !q.onAnother), patch:objects.map(o=>o.type+'>'+hop(o)).join(' '), says:objects.map(o=>wants(o)), lines:Object.fromEntries(objects.filter(o=>FAMILY[o.type]==='gen').map(o=>[o.type, line(o)])) }; };
  /* the loudest sample on a bus while this is listening, in dBFS */
  window.PEAK=node=>{ const blocks=[]; const tap=pcmTap(node,(t0,d)=>blocks.push(new Float32Array(d))); return ()=>{ tap.stop(); let pk=0; for(const b of blocks) for(let i=0;i<b.length;i++) pk=Math.max(pk,Math.abs(b[i])); return +(20*Math.log10(Math.max(1e-9,pk))).toFixed(1); }; };
};
(async()=>{
  const browser = await chromium.launch({ executablePath:CHROME, args:['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const errors=[]; const res=[]; const check=(n,ok,i)=>res.push((ok?'PASS ':'FAIL ')+n+(i!=null&&i!==''?' · '+(typeof i==='string'?i:JSON.stringify(i)):''));
  const open = async (viewport, ua, opts={})=>{   // opts.desktop: a mouse and no touch; opts.before: a look at the page before SWITCH ON is pressed
    const ctx = await browser.newContext(opts.desktop ? { viewport, userAgent:ua } : { viewport, hasTouch:true, isMobile:true, userAgent:ua||IPAD_UA });
    const page = await ctx.newPage(); page.on('pageerror', e=>errors.push('pageerror: '+e.message));
    await page.route('**/*', r=>{ const u=new URL(r.request().url());
      if(/mediapipe\/hands\/hands\.js$/.test(u.pathname)) return r.fulfill({ status:200, contentType:'application/javascript', body:HANDS_STUB });   // the hand tracker is fetched from a CDN: a stand-in that loads
      if(u.hostname!=='localhost') return r.abort(); const p=path.join(ROOT,u.pathname); if(!fs.existsSync(p)) return r.fulfill({status:404,body:''}); r.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(p)}); });
    await page.addInitScript(MEDIA);
    await page.goto('http://localhost/prototype/index.html'); if(opts.before) await opts.before(page);
    if(opts.desktop) await page.click('#begin'); else await page.tap('#begin'); await page.waitForTimeout(500); await page.evaluate(HELP);
    return page;
  };
  const page = await open({ width:1180, height:820 });   // an iPad on its side
  const trayTap = async (p, sel, where)=>{ const b = await p.evaluate(([sel,where])=>{ const el=document.querySelector(sel); el.scrollIntoView({ block:'nearest', inline:'nearest' }); const r=el.getBoundingClientRect(), ic=el.querySelector('.chipico').getBoundingClientRect();   // a row that slides sideways on a phone is slid until the button shows
      return where==='label' ? { x:r.left+r.width/2, y:r.bottom-5 } : where==='top' ? { x:r.left+r.width/2, y:r.top+3 } : { x:ic.left+ic.width/2, y:ic.top+ic.height/2 }; }, [sel,where]); await p.touchscreen.tap(b.x, b.y); await p.waitForTimeout(60); };
  /* the buttons a grown-up sets once are behind the door (More); the real table's are behind a heading in there that starts shut */
  const door = async (p, real)=>{ if(await p.evaluate(()=>pops.open!=='sheet')){ await p.tap('#moreChip'); await p.waitForTimeout(150); }
    if(real && await p.evaluate(()=>$('realBody').hidden)){ await p.tap('#realHead'); await p.waitForTimeout(150); } };
  const shut = async p=>{ if(await p.evaluate(()=>!!pops.open)){ await p.evaluate(()=>popClose()); await p.waitForTimeout(80); } };
  /* the tray's three shelves, chosen at its switch: 'play', 'main' (the blocks shelf, #dock) or 'more' */
  const shelf = async (p, which)=>{ const id = which==='more' ? 'advBtn' : which==='play' ? 'playBtn' : 'blocksBtn'; if(await p.evaluate(id=>$(id).classList.contains('on'), id)) return; await p.tap('#'+id); await p.waitForTimeout(150); };
  const dockOf = (p, t)=>p.evaluate(t=>document.querySelector('.spawn[data-type="'+t+'"]').closest('.shelf').id, t);
  const tapType = async (p, t, where)=>{ const dock = await dockOf(p, t); await shelf(p, dock==='dock2' ? 'more' : dock==='dock3' ? 'play' : 'main'); await trayTap(p, `#${dock} .spawn[data-type="${t}"]`, where||'icon'); };

  // ---- 1. a tray tap always lands on a free seat --------------------------------------------------------------------------------------
  const land = { bad:[], n:0 };
  for(const [which, dock] of [['main','#dock'],['play','#dock3'],['more','#dock2']]){
    await shelf(page, which);
    const types = await page.evaluate(d=>[...document.querySelectorAll(d+' .spawn[data-type]')].filter(b=>!b.hidden).map(b=>b.dataset.type), dock);   // conductor and air knob stand in the play shelf only while hands are on: they are tapped in check 7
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
  for(const t of ['delay','dist','reverb','chorus','delay']) await tapType(page, t);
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
  for(const t of ['osc','sampler','seq','filter','delay','reverb','lfo','tempo','mod','crush','dist','chorus','rec','osc','osc','osc']) await tapType(phone, t);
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
  await door(page);
  for(const id of ['keyChip','scaleChip','soundChip','swingChip']){ await page.tap('#'+id); await page.waitForTimeout(120); hd.push(await snap()); }
  for(let i=0;i<3;i++) await page.tap('#bpmUp'); await page.waitForTimeout(150); hd.push(await snap()); await shut(page);
  const back=[]; for(let i=0;i<5;i++){ await page.evaluate(()=>doUndo()); await page.waitForTimeout(250); back.push(await snap()); }
  const s0 = await page.evaluate(()=>S0), last=back[4];
  check('key, scale, sound, swing and tempo changed behind the door are undo steps: five undos put back the tempo (three nudges, one step), the swing, the sound, the scale and the key, in that order',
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
  for(const w of ['Jupiter','Saturn','Mars','Sun']){ const b = await page.evaluate(w=>{ const b=spheres.bodies.find(q=>q.n===w), p=spheres.puck, d=objects.find(o=>o.type==='delay');
      if(Math.hypot(b.x-p.x,b.y-p.y) < hitR(p)+10){ p.x=d.x-(p.x-d.x); computePatch(); }   // the world about to be touched is under the planets block itself (the demo's delay now stands on Mars's orbit): the block steps to the delay's other side
      return { x:b.x, y:b.y }; }, w); await page.touchscreen.tap(b.x, b.y); await page.waitForTimeout(w==='Sun' ? 4200 : 1700); }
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
  const loud={}; for(const t of ['harp','drums','theremin']) loud[t] = await page.evaluate(t=>LOUD(t), t);
  const five = async (t, fresh)=>{ const goes=[]; for(let i=0;i<5;i++) goes.push((await page.evaluate(([t,fresh])=>{ if(fresh) ksCache.clear(); return LOUD(t); }, [t,fresh])).loud); return { loud:+(goes.reduce((a,b)=>a+b,0)/goes.length).toFixed(1), goes }; };
  loud.marbles = await five('marbles', true);   // a fresh pluck for every go: the page keeps each string's burst of noise for the visit, so one visit's bounces are all loud or all soft together
  loud.water = await five('water');
  const near = t=>Math.abs(loud[t].loud+18)<=2;
  check('harp: a finger swept across the strings at the default level has its loudest 400 ms within 2 dB of -18 dBFS (it was -33)', near('harp'), loud.harp);
  check('marbles: one marble flicked hard, its bounce off the rim within 2 dB of -18 dBFS averaged over five goes, a fresh pluck each time (a pluck starts from a burst of noise, so one bounce alone lands up to 2.5 dB either side; it was -44)', near('marbles'), loud.marbles);
  check('drums: the four pads tapped in turn within 2 dB of -18 dBFS', near('drums'), loud.drums);
  check('theremin: a finger held in the glow within 2 dB of -18 dBFS', near('theremin'), loud.theremin);
  check('waterphone: every rod tapped and one bowed, within 2 dB of -18 dBFS averaged over five goes (each strike is a burst of noise, so no two goes are alike)', near('water'), loud.water);

  // ---- 7. nothing asks for the camera or the microphone until the child does ----------------------------------------------------------
  await page.evaluate(()=>{ CLR(); GUM.calls.length=0; }); await shelf(page, 'play');
  const ghost = await page.evaluate(()=>({ card:$('handsCard').hidden, on:hands.want }));
  for(const t of ['theremin','drums','harp','marbles','water','hum']) await trayTap(page, `#dock3 .spawn[data-type="${t}"]`, 'icon');
  await shelf(page, 'main'); await trayTap(page, '#dock .spawn[data-type="mic"]', 'icon'); await page.waitForTimeout(400);
  const ask0 = await page.evaluate(()=>({ n:objects.length, calls:GUM.calls.slice(), hands:hands.mode, mic:readout(objects.find(o=>o.type==='mic'))[1], hum:readout(objects.find(o=>o.type==='hum'))[1], drums:readout(objects.find(o=>o.type==='drums'))[1] }));
  check('six play blocks and a voice block tapped onto the table ask for no camera and no microphone (the first tap on drums used to ask a child for the camera)', ask0.n===7 && ask0.calls.length===0 && ask0.hands==='off', ask0);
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
  await door(page, true); await page.tap('#camChip'); await page.waitForTimeout(1500); const c0 = await calSt();
  await page.touchscreen.tap(300, 300); await page.waitForTimeout(250); const c1 = await calSt();
  check('one tap on camera (behind the door, under Real table) on a tablet starts calibration (a black screen, everything else hidden, the sheet included); a tap anywhere on it shows BACK TO PLAYING, 48 px tall and covering no dot', c0.cam && c0.calib && c0.header==='hidden' && !c0.out && c1.out && c1.btn.h>=48 && c1.dotsClear, { before:c0, after:c1 });
  await page.touchscreen.tap(c1.btn.x, c1.btn.y); await page.waitForTimeout(400); const c2 = await calSt();
  check('BACK TO PLAYING turns the camera off and gives the instrument back, blocks and all (the only way out used to be reloading the page)', !c2.cam && !c2.calib && !c2.table && !c2.out && c2.header==='visible' && c2.n===7 && await page.evaluate(()=>getComputedStyle($('tray')).visibility==='visible' && $('tray').getBoundingClientRect().height>100), c2);
  await door(page, true); await page.tap('#camChip'); await page.waitForTimeout(13000); const c3 = await calSt();   // the ten seconds run from when the dot comes up, about a second and a half after the tap (the camera first notes what is already bright)
  check('ten seconds on a dot the camera cannot see and the way out appears unasked, with "I cannot see the screen. Is the phone above the TV?"', c3.calib && c3.out && c3.msg==='I cannot see the screen. Is the phone above the TV?' && c3.dotsClear, c3);
  await page.keyboard.press('Escape'); await page.waitForTimeout(300); const c4 = await calSt();
  check('Escape is a way out of calibration too', !c4.cam && !c4.calib && c4.header==='visible', c4);

  // ---- 10. the real table's column of buttons -----------------------------------------------------------------------------------------
  const col = await page.evaluate(async()=>{ CLR(); spawn('osc',CX,CY-150); spawn('filter',CX-150,CY+60); computePatch(); cam.on=true; cam.H=[1,0,0,0,1,0,0,0,1]; $('calChip').hidden=false; setTable(true); syncChips(); await WT(150);
    const shown=[...document.querySelectorAll('header button')].filter(b=>b.offsetParent && getComputedStyle(b).display!=='none').map(b=>({ id:b.id, r:b.getBoundingClientRect() })).sort((a,b)=>a.r.top-b.r.top || a.r.left-b.r.left);
    const by=id=>shown.find(s=>s.id===id).r; return { ids:shown.map(s=>s.id), gap:Math.round(by('clearChip').top-by('moreChip').bottom), help:getComputedStyle($('helpChip')).display, leave:$('camChip').textContent.trim(), ring:getComputedStyle($('camChip').querySelector('.holdRing')).display }; });
  check('on the real table the column is tempo minus and plus, key, scale, record, undo, hush, calibrate and more, then (a button\'s height lower) clear and leave table; there is no help in it', col.ids.join()==='bpmDn,bpmChip,bpmUp,keyChip,scaleChip,recChip,undoChip,hushChip,calChip,moreChip,clearChip,camChip' && col.gap>=27 && col.help==='none' && col.leave==='leave table' && col.ring!=='none', col);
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

  // =====================================================================================================================================
  // Step 1b: touch that lands where it is meant
  {   // its own scope: the names of step 1a's checks are free to be used again
  // ---- 11. a touch goes to the block it is nearest -------------------------------------------------------------------------------------
  await page.evaluate(()=>{ setTable(false); CLR(); undoStack.length=0; }); await shelf(page, 'main');
  const ownIn = ()=>page.evaluate(()=>{ CLR(); demoScene(); computePatch();
    const band=(o,r0,r1)=>{ let n=0, mine=0; for(let a=0;a<360;a+=3) for(const f of [0.1,0.5,0.9]){ const r=r0+(r1-r0)*f, h=objectAt(o.x+Math.cos(a*Math.PI/180)*r, o.y+Math.sin(a*Math.PI/180)*r); n++; if(h && h.o===o) mine++; } return mine/n; };
    const per=objects.map(o=>({ t:o.type, ring:band(o,R_RING0(),R_RING1()), level:band(o,R_ARC0(),R_ARC1()), pads:o.type==='seq' ? band(o,R_PAD0(),R_PAD1()) : 1 }));
    let gap=1e9; for(let i=0;i<objects.length;i++) for(let j=i+1;j<objects.length;j++) gap=Math.min(gap, dist(objects[i],objects[j])-hitR(objects[i])-hitR(objects[j]));
    const lab=o=>{ const R=OUTER(o); return { l:o.x-56*S, r:o.x+56*S, t:o.y+R+6*S, b:o.y+R+29*S }; };
    const under=objects.filter(o=>objects.some(q=>{ if(q===o) return false; const L=lab(o), nx=Math.max(L.l,Math.min(L.r,q.x)), ny=Math.max(L.t,Math.min(L.b,q.y)); return Math.hypot(q.x-nx,q.y-ny) < OUTER(q); })).map(o=>o.type);
    return { worst:Math.min(...per.map(p=>Math.min(p.ring,p.level,p.pads))), gap:Math.round(gap), under, patch:objects.map(o=>o.type+'>'+(o.hop==='C' ? 'C' : objects.find(q=>q.id===o.hop).type)).join(' ') }; });
  const PATCH='sampler>delay sampler>C osc>filter seq>osc filter>delay delay>C lfo>filter';
  const ownL = await ownIn();
  await page.setViewportSize({ width:820, height:1180 }); await page.waitForTimeout(300); const ownP = await ownIn();
  await page.setViewportSize({ width:1180, height:820 }); await page.waitForTimeout(300);
  check('in the first-load demo on an iPad every block answers for the whole of its own ring, level and pads: no touch zone is inside a neighbour\'s and no label is under a block (the oscillator used to answer for 65 % of its ring and 53 % of its level; a tap on it switched off a sequencer step)', ownL.worst===1 && ownL.gap>=0 && !ownL.under.length, ownL);
  check('the same holds with the iPad upright, and the demo is still the same patch: oscillator through filter and echo, sequencer on the oscillator, wobble on the filter, beat through the echo, bass straight in', ownP.worst===1 && ownP.gap>=0 && !ownP.under.length && ownL.patch===PATCH && ownP.patch===PATCH, ownP);

  const near = await page.evaluate(async()=>{ CLR(); const a=spawn('osc',CX-150,CY-150), b=spawn('filter',CX-150+86,CY-150); computePatch(); await WT(60);   // 86 px apart: their rings interlock, and the filter is the newer
    const ring=(R_RING0()+R_RING1())/2, a0=a.angle, b0={ angle:b.angle, arc:b.arc }, out={ fromA:Math.round(ring), fromB:Math.round(86-ring) };
    FINGER('pointerdown',41,a.x+ring,a.y); out.mine=(drags.get(41)||{}).obj===a; out.mode=(drags.get(41)||{}).mode;
    for(let i=1;i<=8;i++){ const t=(Math.PI/4)*i/8; FINGER('pointermove',41,a.x+Math.cos(t)*ring,a.y+Math.sin(t)*ring); }
    const seen=[], d0=window.drawObject; window.drawObject=o=>{ seen.push(o.id); return d0(o); }; await WT(350); window.drawObject=d0;
    FINGER('pointerup',41,a.x+Math.cos(Math.PI/4)*ring,a.y+Math.sin(Math.PI/4)*ring); await WT(40);
    out.turned=+(a.angle-a0).toFixed(2); out.other=b.angle===b0.angle && b.arc===b0.arc; out.onTop=seen.length>=2 && seen[seen.length-1]===a.id; return out; });
  check('where two blocks overlap a touch goes to the one whose centre it is nearer, not to the newer: a finger on the oscillator\'s ring 38 px from its centre and 48 px from a newer filter turns the oscillator an eighth of a turn and leaves the filter alone (the filter used to take it, and its level jumped)', near.mine && near.mode==='rotate' && Math.abs(near.turned-0.79)<0.05 && near.other, near);
  check('the block being touched is drawn on top of its neighbours', near.onTop, near.onTop);

  // ---- 12. nothing changes at finger-down ----------------------------------------------------------------------------------------------
  const lv0 = await page.evaluate(async()=>{ CLR(); const o=spawn('osc',CX-150,CY-120); computePatch(); await WT(60); undoStack.length=0; const am=(R_ARC0()+R_ARC1())/2;
    return { arc:o.arc, angle:o.angle, right:{ x:o.x+am, y:o.y }, upperLeft:{ x:o.x+Math.cos(-2.4)*am, y:o.y+Math.sin(-2.4)*am }, am:Math.round(am) }; });
  await page.touchscreen.tap(lv0.right.x, lv0.right.y); await page.waitForTimeout(120);
  const lv1 = await page.evaluate(()=>({ arc:objects[0].arc, shown:performance.now()-(objects[0].arcTap||-1e9) < 1000 }));
  await page.touchscreen.tap(lv0.upperLeft.x, lv0.upperLeft.y); await page.waitForTimeout(500);
  const lv2 = await page.evaluate(()=>({ arc:objects[0].arc, angle:objects[0].angle, stack:undoStack.length }));
  check('a tap on the level curve changes nothing: two real taps, '+lv0.am+' px right of an oscillator and on the curve at its upper left, leave its level at 0.72 (they used to make it 0.83 and then 0.33); the touch shows where the handle is, and is no undo step', lv1.arc===lv0.arc && lv2.arc===lv0.arc && lv2.angle===lv0.angle && lv1.shown && lv2.stack===0, { before:lv0.arc, after:[lv1.arc, lv2.arc], stack:lv2.stack });
  const slide = await page.evaluate(async()=>{ const o=objects[0], am=(R_ARC0()+R_ARC1())/2, at=a=>[o.x+Math.cos(a)*am, o.y+Math.sin(a)*am], out={ from:o.arc };
    let a=-2.4; FINGER('pointerdown',42,...at(a)); out.down=o.arc;
    for(let i=1;i<=9;i++){ a+=Math.PI/36; FINGER('pointermove',42,...at(a)); } out.eighth=o.arc;                                   // 45 degrees along the curve, started nowhere near the handle
    for(let i=1;i<=24;i++){ a+=Math.PI/36; FINGER('pointermove',42,...at(a)); } out.end=o.arc;                                      // on past the end of the curve
    for(let i=1;i<=6;i++){ a-=Math.PI/36; FINGER('pointermove',42,...at(a)); } out.back=o.arc;                                      // and 30 degrees back
    FINGER('pointerup',42,...at(a)); await WT(450); out.stack=undoStack.length; doUndo(); await WT(60); out.undone=objects[0].arc; return out; });
  check('the level follows the finger from where it was, as the ring does: 45 degrees along the curve adds a sixth (0.72 to 0.89) wherever the finger started; past the end it stops at 1 and comes back the moment the finger does; the whole slide is one undo step', slide.down===slide.from && Math.abs(slide.eighth-slide.from-1/6)<0.005 && slide.end===1 && Math.abs(slide.back-(1-1/9))<0.005 && slide.stack===1 && Math.abs(slide.undone-slide.from)<1e-9, slide);

  // ---- 13. one tap tolerance: 10 px, on any screen -------------------------------------------------------------------------------------
  const TOL = async()=>{ CLR(); const o=spawn('filter',CX,CY-TABLE_R*0.45); computePatch(); await WT(60); const out={ S:+S.toFixed(2), px:TAP_PX }, at={ x:o.x, y:o.y }, f0=o.option, x=o.x+2, y=o.y;
    await DRAG(43,[[x,y],[x+6.4,y+6.4],[x+9,y],[x+7,y-3]]); await WT(450); out.wobble={ flipped:o.option===f0+1, slid:+Math.hypot(o.x-at.x,o.y-at.y).toFixed(1) };            // a tap that smears 9 px
    FINGER('pointerdown',43,x,y); FINGER('pointermove',43,x+5,y); const early=o.x-at.x; FINGER('pointermove',43,x+12,y); const cross=o.x-at.x; FINGER('pointermove',43,x+30,y); FINGER('pointerup',43,x+30,y); await WT(450);
    out.drag={ early, cross, went:+(o.x-at.x).toFixed(1), flipped:o.option!==f0+1 }; return out; };
  const tolPad = await page.evaluate(TOL); let phoneCard = null;
  const phone2 = await open({ width:390, height:844 }, IPAD_UA.replace('iPad','iPhone'), { before:async p=>{ phoneCard = await p.evaluate(()=>{ const r=document.querySelector('#overlay .card').getBoundingClientRect(); return { left:Math.round(r.left), right:Math.round(innerWidth-r.right), w:Math.round(r.width) }; }); } });
  const tolPhone = await phone2.evaluate(TOL);
  const tapOK = t=>t.px===10 && t.wobble.flipped && t.wobble.slid===0 && t.drag.early===0 && t.drag.cross===2 && t.drag.went===20 && !t.drag.flipped;
  check('a tap may wobble 10 px on any screen: a tap that smears 9 px flips the block to its next face and does not move it, on an iPad and on a phone alike (7 px on the iPad and 5 px on the phone used to slide the block and throw the tap away)', tapOK(tolPad) && tapOK(tolPhone), { ipad:tolPad, phone:tolPhone });
  check('a drag sets off without a jump: the block stays put for the first 10 px of travel and from there moves exactly as far as the finger does (5 px: nothing; 12 px: 2; 30 px: 20)', tolPad.drag.cross===2 && tolPad.drag.went===20 && tolPhone.drag.cross===2 && tolPhone.drag.went===20, { ipad:tolPad.drag, phone:tolPhone.drag });

  const pad = await page.evaluate(async()=>{ CLR(); const q=spawn('seq',CX,CY-TABLE_R*0.3); computePatch(); await WT(60); const i=q.steps.findIndex(s=>s.on), a=-Math.PI/2+i/16*TAU, r=(R_PAD0()+R_PAD1())/2, x=q.x+Math.cos(a)*r, y=q.y+Math.sin(a)*r, tx=-Math.sin(a), ty=Math.cos(a), out={};
    await DRAG(44,[[x,y],[x+tx*4,y+ty*4],[x+tx*8,y+ty*8]]); await WT(40); out.wobblyTapOff=!q.steps[i].on;                             // 8 px of sideways wobble on a lit pad
    await DRAG(44,[[x,y],[x+tx*3,y+ty*3]]); await WT(40); out.tapOn=q.steps[i].on; const d0=q.steps[i].deg;
    const pts=[]; for(let k=0;k<=11;k++) pts.push([x+Math.cos(a)*2*k, y+Math.sin(a)*2*k]); await DRAG(44,pts); await WT(40);              // 22 px straight out along the spoke
    out.pulled={ on:q.steps[i].on, up:q.steps[i].deg-d0, want:Math.round(22/Math.max(7,9*S)) }; return out; });
  check('on a sequencer a wobbly tap on a lit pad turns it off (it used to be read as a pull and leave it lit); only a pull along the spoke changes the pitch, a note for every 9 px', pad.wobblyTapOff && pad.tapOn && pad.pulled.on && pad.pulled.up===pad.pulled.want && pad.pulled.up>=2, pad);

  const fld = await page.evaluate(async()=>{ CLR(); const k=spawn('key',CX,CY-TABLE_R*0.4); computePatch(); await WT(60); const a=-Math.PI/2+1/12*TAU, r=(R_PAD0()+R_PAD1())/2, x=k.x+Math.cos(a)*r, y=k.y+Math.sin(a)*r, n0=scaleSteps().join();
    FINGER('pointerdown',49,x,y); const atDown=scaleSteps().join(); FINGER('pointermove',49,x+5,y+4); FINGER('pointerup',49,x+5,y+4); await WT(40); const tapped=scaleSteps().join();
    await DRAG(49,[[x,y],[x+12,y+10],[x+30,y+24]]); await WT(40); const out={ n0, atDown, tapped, slid:scaleSteps().join() }; CLR(); return out; });
  check('nothing changes at finger-down on the key block either: one of its twelve fields is tapped in when the finger lifts (a 6 px wobble still counts), and a finger that lands on a field and slides off changes nothing', fld.atDown===fld.n0 && fld.tapped!==fld.n0 && fld.slid===fld.tapped, fld);

  const slip = await page.evaluate(async()=>{ CLR(); await WT(30); const el=document.querySelector('#dock .spawn[data-type="sampler"]'), r=el.getBoundingClientRect(), x=r.left+0.5, y=r.top+r.height/2, tray=$('tray').getBoundingClientRect();   // the button at the tray's left edge
    const P=(type,x,y)=>el.dispatchEvent(new PointerEvent(type,{ clientX:x, clientY:y, pointerId:9, pointerType:'touch', bubbles:true, isPrimary:true }));
    P('pointerdown',x,y); P('pointermove',x-5,y+1); P('pointermove',x-9.4,y+2); P('pointerup',x-9.4,y+2); await WT(60); return { outside:x-9.4<tray.left, travel:+Math.hypot(2,9.4).toFixed(1), seats:SEATS() }; });
  check('a tray tap that slips 9.6 px and lifts just outside the tray still puts the block on a seat (past 8 px it used to become a drag that dropped the block under the finger, or nowhere)', slip.outside && slip.seats.length===1 && slip.seats[0].onDisc && !slip.seats[0].underChrome && slip.seats[0].far<=0.8, slip);

  // ---- 14. a block tapped from the tray lands where it works ---------------------------------------------------------------------------
  const tapIn = async (p, types)=>{ for(const t of types) await tapType(p, t); await shelf(p, 'main'); };
  const third = async p=>{ await p.evaluate(()=>CLR()); await tapIn(p, ['osc','filter','seq']);
    return p.evaluate(()=>{ const t=NOW(), [o,f,q]=objects, toC=Math.atan2(CY-o.y,CX-o.x), toF=Math.atan2(f.y-o.y,f.x-o.x);
      return { patch:t.patch, clean:t.clean, says:t.says.join('|'), between:Math.hypot(f.x-CX,f.y-CY) < Math.hypot(o.x-CX,o.y-CY) && Math.abs(Math.atan2(Math.sin(toF-toC),Math.cos(toF-toC)))*180/Math.PI <= 40,
        oscFilter:Math.round(dist(o,f)), link:Math.round(LINK()), seqOsc:Math.round(dist(q,o)), ctl:Math.round(CTL_LINK()), zonesApart:dist(o,f)>=hitR(o)+hitR(f)-0.5 && dist(q,o)>=hitR(q)+hitR(o)-0.5 }; }); };
  const th = await third(page), thPh = await third(phone2);
  check('oscillator, filter, sequencer tapped in turn all land working: the filter between the oscillator and the centre and in reach, so the oscillator plays through it, and the sequencer beside the oscillator, playing it (the sequencer used to land 228 px away against a reach of 175, playing nothing)',
    th.patch==='osc>filter filter>C seq>osc' && th.clean && th.between && th.oscFilter<th.link && th.seqOsc<th.ctl && th.says==='||' && th.zonesApart, th);
  check('the same three taps land working on a phone, where the reach is 95 px', thPh.patch==='osc>filter filter>C seq>osc' && thPh.clean && thPh.between && thPh.says==='||', thPh);

  await page.evaluate(()=>CLR()); await tapIn(page, ['osc','sampler']);
  const touchRing = (p, i)=>p.evaluate(async i=>{ const o=objects[i], r=(R_RING0()+R_RING1())/2; FINGER('pointerdown',45,o.x-r,o.y); FINGER('pointerup',45,o.x-r,o.y); await WT(450); }, i);
  await touchRing(page, 0); await tapIn(page, ['delay']); const last1 = await page.evaluate(()=>NOW());
  await touchRing(page, 1); await tapIn(page, ['reverb']); const last2 = await page.evaluate(()=>NOW());
  check('a green block goes to the yellow block touched last: with an oscillator and a loop on the table (the loop the newer), touch the oscillator and tap delay, and the oscillator plays through the delay; then touch the loop and tap reverb, and the loop plays through the reverb, the oscillator still through its delay',
    last1.lines.osc.includes('delay') && last2.lines.sampler.includes('reverb') && last2.lines.osc.includes('delay') && last2.clean && last2.says.join('')==='', { afterDelay:last1.patch, afterReverb:last2.patch });

  await page.evaluate(()=>CLR()); await tapIn(page, ['osc','filter','delay','reverb']);
  const chain = await page.evaluate(()=>{ const path=[]; let q=objects[0], ok=true; for(let n=0;n<8 && q.hop!=='C';n++){ const t=objects.find(z=>z.id===q.hop); ok=ok && dist(q,t)<LINK(); path.push(t.type); q=t; } return { path:path.join('>'), inReach:ok, says:objects.map(o=>wants(o)).join('|'), clean:SEATS().every(s=>s.onDisc && !s.underChrome && !s.onAnother) }; });
  check('three green blocks tapped after one oscillator all land in its line: the sound passes through the filter, the delay and the reverb on its way to the centre, and none of them is left with nothing to do', chain.path.split('>').sort().join()==='delay,filter,reverb' && chain.inReach && chain.says==='|||' && chain.clean, chain);

  await page.evaluate(()=>CLR()); await tapIn(page, ['osc','osc','seq','seq','lfo']);
  const boss = await page.evaluate(()=>{ const [a,b,s1,s2,l]=objects; return { first:s1.hop===b.id, second:s2.hop===a.id, wobble:l.hop===a.id || l.hop===b.id, reach:[dist(s1,b),dist(s2,a)].every(d=>d<CTL_LINK()), clean:SEATS().every(s=>s.onDisc && !s.underChrome && !s.onAnother) }; });
  check('a purple block goes beside a block it can boss that has no boss yet: two oscillators and two sequencers end up one on each (the first on the oscillator touched last), and a wobble tapped next lands on one of them too', boss.first && boss.second && boss.wobble && boss.reach && boss.clean, boss);

  await page.evaluate(()=>CLR()); await tapIn(page, ['env','chance','warp','send']); const idle = await page.evaluate(()=>({ line2:objects.map(o=>readout(o)[1]), unbound:objects.some(o=>/unbound/.test(readout(o).join(' '))) }));
  await page.evaluate(()=>CLR()); await tapIn(page, ['filter']); idle.line2.push(await page.evaluate(()=>readout(objects[0])[1]));
  check('a green or purple block with nothing to work on says so in words under it, naming what it wants as the tray names it (they used to read "unbound", or nothing)', idle.line2.join('|')==='Put me next to a tone block|Put me next to a tune block|Put me next to a loops block|Put me next to a green block|Put me next to a sound' && !idle.unbound, idle.line2);
  await tapIn(page, ['osc']); const given = await page.evaluate(()=>NOW());
  await page.evaluate(()=>CLR()); await tapIn(page, ['seq']); const asked = await page.evaluate(()=>readout(objects[0])[1]); await tapIn(page, ['osc']); const given2 = await page.evaluate(()=>NOW());
  check('a yellow block tapped while a green or purple block is waiting takes the free seat beside it: the filter that said "Put me next to a sound" is playing the tone tapped next, and a tune block that said "Put me next to a tone block" is playing the one tapped after it', given.patch==='filter>C osc>filter' && given.says.join('')==='' && given.clean && asked==='Put me next to a tone block' && given2.patch==='seq>osc osc>C' && given2.says.join('')==='' && given2.clean, { filter:given.patch, seq:given2.patch });

  const reach = await page.evaluate(async()=>{ CLR(); const f=spawn('filter',CX-TABLE_R*0.3,CY+TABLE_R*0.1); computePatch(); await WT(60);
    const lit=()=>{ let n=0; const R=LINK(); for(let a=0;a<360;a+=1){ const c=Math.cos(a*Math.PI/180), s=Math.sin(a*Math.PI/180); if(Math.hypot(f.x+c*R-CX,f.y+s*R-CY)>TABLE_R-12) continue;
        let best=0; for(const dr of [-1.5,-0.75,0,0.75,1.5]){ const d=g.getImageData(Math.round((f.x+c*(R+dr))*DPR),Math.round((f.y+s*(R+dr))*DPR),1,1).data; if(d[1]>d[0]+15) best=Math.max(best,d[1]); } if(best>50) n++; } return n; };   // the picture may be drawn at half size on a slow machine: look a pixel either side of the line
    await WT(250); const out={ still:lit(), words:readout(f)[1] };
    FINGER('pointerdown',46,f.x,f.y); FINGER('pointermove',46,f.x+8,f.y); out.tapSoFar=carried.has(f); FINGER('pointermove',46,f.x+30,f.y+10); FINGER('pointermove',46,f.x+40,f.y+14); await WT(350); out.carried=carried.has(f); out.dragged=lit();
    FINGER('pointerup',46,f.x+40,f.y+14); await WT(350); out.after=lit(); out.left=carried.has(f); return out; });
  check('while a block with nothing to work on is dragged, its reach is drawn round it as a dashed circle, and goes when the finger lifts', reach.words==='Put me next to a sound' && reach.still<8 && !reach.tapSoFar && reach.carried && reach.dragged>=40 && reach.after<8 && !reach.left, reach);

  // ---- 15. bare glass answers, and what a stroke does is shown --------------------------------------------------------------------------
  const tick = ()=>page.evaluate(()=>{ window.TICK={ ui:PEAK(audio.uiBus), out:PEAK(audio.outEnd), pokes:pokes.length, stack:undoStack.length }; });
  await page.evaluate(()=>{ CLR(); undoStack.length=0; }); await page.waitForTimeout(700); await tick(); await page.waitForTimeout(150);
  const spot = await page.evaluate(()=>({ x:CX+TABLE_R*0.4, y:CY+TABLE_R*0.3, cx:CX-TABLE_R*0.3, cy:CY-TABLE_R*0.2 }));
  await page.touchscreen.tap(spot.x, spot.y); await page.waitForTimeout(160); await page.touchscreen.tap(spot.cx, spot.cy); await page.waitForTimeout(600);
  const poked = await page.evaluate(()=>({ rings:pokes.length-TICK.pokes, at:pokes.slice(-2).map(p=>[Math.round(p.x),Math.round(p.y)]), tick:TICK.ui(), recorded:TICK.out(), stack:undoStack.length-TICK.stack }));
  check('a poke on bare glass is answered: a ring opens where the finger landed and a soft tick sounds, its peak between -40 and -18 dBFS; nothing a recording could hear is made, and it is no undo step (a touch on the empty table used to do nothing at all)', poked.rings===2 && Math.abs(poked.at[0][0]-spot.x)<=1 && Math.abs(poked.at[1][0]-spot.cx)<=1 && poked.tick>-40 && poked.tick<-18 && poked.recorded<-70 && poked.stack===0, poked);
  const snipped = await page.evaluate(async()=>{ CLR(); const s=spawn('sampler',CX-TABLE_R*0.5,CY); s.arc=0; applyParams(s); computePatch(); await WT(300); const mx=(s.x+CX)/2;
    let h=PEAK(audio.uiBus); await WT(120); await DRAG(47,[[mx,CY-50],[mx,CY-25],[mx,CY],[mx,CY+25],[mx,CY+50]]); await WT(500); const out={ cut:s.muted, cutSound:h(), marked:performance.now()-(s.cutAt||-1e9)<1500 };
    h=PEAK(audio.uiBus); await WT(120); await DRAG(47,[[mx,CY+2],[mx+6,CY+5],[mx+8,CY+2]]); await WT(500); out.mended=!s.muted; out.mendSound=h(); return out; });
  check('a line cut by a swipe makes a small snip and its mark swells so the eye finds it; a tap on the line that wobbles 8 px mends it, with a snip of its own', snipped.cut && snipped.cutSound>-40 && snipped.marked && snipped.mended && snipped.mendSound>-40, snipped);
  const fly = await page.evaluate(async()=>{ CLR(); const o=spawn('osc',CX-TABLE_R*0.3,CY-TABLE_R*0.3); computePatch(); await WT(60); const R=R_ARC1(), pts=[]; for(let i=0;i<=24;i++) pts.push([o.x+R*1.3+i*4, o.y+Math.sin(i/24*TAU*2)*16]);
    await DRAG(48,pts); const out={ drawn:o.option===OSC_DRAWN, flying:!!doodleFx && doodleFx.id===o.id && doodleFx.pts.length>=20 }; await WT(700); out.landed=!doodleFx; out.flashed=visNow()-o.flashAt<1; return out; });
  check('a doodle that becomes a wave is shown becoming it: the drawn line flies into the oscillator and the block flashes as it arrives', fly.drawn && fly.flying && fly.landed && fly.flashed, fly);

  // ---- 16. small finish defects --------------------------------------------------------------------------------------------------------
  await page.evaluate(()=>CLR()); await trayTap(page, '#dock .spawn[data-type="song"]', 'icon'); await page.waitForTimeout(300);
  const fin = await page.evaluate(()=>{ const rules=[]; for(const sh of document.styleSheets){ let rs; try{ rs=sh.cssRules; }catch(e){ continue; } for(const r of rs){ if(r.selectorText && /:hover/.test(r.selectorText)) rules.push('bare '+r.selectorText); if(r.media && r.cssRules) for(const q of r.cssRules) if(q.selectorText && /:hover/.test(q.selectorText) && !/hover:\s*hover/.test(r.conditionText||r.media.mediaText)) rules.push(r.media.mediaText+' '+q.selectorText); } }
    const b=document.querySelector('#dock .spawn[data-type="song"]'), cs=getComputedStyle(b), dim=getComputedStyle(document.querySelector('#dock .spawn[data-type="osc"]')).color;
    const glyphs=[...document.querySelectorAll('#dock3 .chipico')].map(i=>(i.dataset.g||'')+getComputedStyle(i,'::after').content.replace(/^"|"$|none|normal/g,'')).filter(t=>/[^\x20-\x7e]/.test(t));
    return { hoverRules:rules, lit:cs.color!==dim || !/none|matrix\(1, 0, 0, 1, 0, 0\)/.test(cs.transform), glyphs, drawn:document.querySelectorAll('#dock3 .chipico svg').length, record:$('recChip').textContent, recordEmoji:/[\u23e9-\u23fa]/.test($('recChip').textContent),
      playEdge:getComputedStyle($('dock3')).borderTopColor, moreEdge:getComputedStyle($('dock2')).borderTopColor, rowNames:[...document.querySelectorAll('#dock2 .lbl')].map(l=>l.textContent).join('|') }; });
  check('after a tap a tray button is not left lit and raised: every hover style is inside a hover-capable media query, and the button just tapped looks like its neighbours', !fin.hoverRules.length && !fin.lit, fin);
  check('no picture in the play tray depends on a font having the character: the air knob\'s hand (a yellow emoji in a purple frame), the theremin, marbles, conductor, waterphone and planets are drawn, and the record button\'s dot is too', !fin.glyphs.length && fin.drawn>=7 && fin.record==='Record' && !fin.recordEmoji, { glyphs:fin.glyphs, drawn:fin.drawn, record:fin.record });
  check('the play shelf is edged in its own warm yellow, not the more shelf\'s purple, and the more shelf\'s two rows carry their names: Sound and Pattern (the play tray had a title in the more tray\'s purple; the title is now the switch)', /255, 184, 77/.test(fin.playEdge) && /217, 139, 224/.test(fin.moreEdge) && fin.rowNames==='Sound|Pattern', { play:fin.playEdge, more:fin.moreEdge, rows:fin.rowNames });
  const colFit = await page.evaluate(async()=>{ CLR(); cam.on=true; cam.H=[1,0,0,0,1,0,0,0,1]; $('calChip').hidden=false; setTable(true); syncChips(); await WT(150);
    const over=[...document.querySelectorAll('header .chip')].filter(b=>getComputedStyle(b).display!=='none' && !b.hidden && b.scrollWidth>b.clientWidth).map(b=>b.id+' '+b.scrollWidth+'/'+b.clientWidth), cal=$('calChip').textContent, col=document.querySelector('header .chips').getBoundingClientRect();
    cam.on=false; cam.H=null; $('calChip').hidden=true; setTable(false); syncChips(); await WT(100); return { over, cal, fits:col.top>=0 && col.bottom<=innerHeight }; });
  check('on the real table no button\'s words run out of its pill: after calibration "refine" and "hold to recalibrate" stand on two lines (one line ran 90 px past the border)', !colFit.over.length && /refine/.test(colFit.cal) && /hold to recalibrate/.test(colFit.cal) && colFit.fits, colFit);
  const rowsOf = p=>p.evaluate(()=>{ const rows=r=>{ const k=[...r.children].filter(c=>c.tagName==='BUTTON' && !c.hidden), tops=[...new Set(k.map(c=>Math.round(c.getBoundingClientRect().top)))]; return tops.map(t=>k.filter(c=>Math.round(c.getBoundingClientRect().top)===t).length); };
    return { play:rows($('dock3').querySelector('.srow')), main:rows($('dock').querySelector('.srow')), more:[...$('dock2').querySelectorAll('.srow')].map(rows) }; });
  const rows = await rowsOf(phone2), even = r=>Math.max(...r)-Math.min(...r)<=1;
  check('on a phone the switch-on card keeps a margin of 16 px at each side (it was as wide as the screen), and every shelf of the tray breaks into rows of equal length: play four and four, blocks six and six, and each of More\'s two rows one line that slides sideways. No button stands alone on a last row (MORE stood by itself on a third)', phoneCard.left>=16 && phoneCard.right>=16 && rows.main.join()==='6,6' && rows.play.join()==='4,4' && rows.more.join('|')==='11|8', { card:phoneCard, rows });
  await phone2.context().close();
  const desk = await open({ width:1024, height:768 }, 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36', { desktop:true });
  const mark = await desk.evaluate(()=>{ const w=document.querySelector('.wordmark'), t=document.querySelector('.tag'), r=w.getBoundingClientRect(); return { shown:getComputedStyle(w).display!=='none', lines:Math.round(r.height/parseFloat(getComputedStyle(w).lineHeight||'20')) || 1, h:Math.round(r.height), tag:getComputedStyle(t).display, tagLines:t.getClientRects().length }; });
  check('in a 1024 px desktop window the wordmark stays on one line and the tagline steps aside rather than breaking in two', mark.shown && mark.h<=24 && (mark.tag==='none' || mark.tagLines<=1), mark);
  await desk.context().close();
  }

  // =====================================================================================================================================
  // Step 2: the child's header, one door for the grown-ups, a help that teaches
  {   // its own scope
  await page.evaluate(()=>{ setTable(false); CLR(); demoScene(); computePatch(); undoStack.length=0; undoLook(); }); await shelf(page, 'main'); await shut(page);
  const DESK_UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
  const FIRST = ()=>{ const b=document.getElementById('begin').getBoundingClientRect(), ov=document.getElementById('overlay'), p=ov.querySelector('p');
    return { w:Math.round(b.width), h:Math.round(b.height), off:+Math.hypot(b.left+b.width/2-CX, b.top+b.height/2-CY).toFixed(1), says:ov.textContent.replace(/\s+/g,' ').trim(), buttons:ov.querySelectorAll('button').length,
      linePx:parseFloat(getComputedStyle(p).fontSize), lineCol:getComputedStyle(p).color, fits:p.getBoundingClientRect().bottom<innerHeight && ov.querySelector('h1').getBoundingClientRect().top>0 }; };
  let firstPhone=null, firstDesk=null;
  const fone = await open({ width:390, height:844 }, IPAD_UA.replace('iPad','iPhone'), { before:async p=>{ firstPhone = await p.evaluate(FIRST); } });
  const desk = await open({ width:1440, height:900 }, DESK_UA, { desktop:true, before:async p=>{ firstDesk = await p.evaluate(FIRST); } });

  // ---- 17. the first screen speaks to a child ------------------------------------------------------------------------------------------
  const firstOK = f=>f.w>=100 && f.h>=100 && f.off<=2 && f.buttons===1 && !/reactable/i.test(f.says) && /Tap a block\. Make a song\./.test(f.says) && f.linePx>=17 && f.lineCol==='rgb(255, 255, 255)' && f.fits;
  check('the first screen is one big round button, at least 100 px across, standing exactly on the dot in the middle of the table, with one line a child can read ("Tap a block. Make a song.") in white at 17 px or more; nothing on it mentions the Reactable (it was a dialog box in 12 px grey)', firstOK(firstPhone) && firstOK(firstDesk), { phone:firstPhone, desktop:firstDesk });

  // ---- 18. the header: five buttons and one door, on every screen ----------------------------------------------------------------------
  const HEAD = ()=>{ const kids=[...document.querySelectorAll('header .chip')].filter(b=>b.offsetParent), e=document.createElement('i'); e.style.color='var(--text)'; document.body.appendChild(e); const full=getComputedStyle(e).color; e.remove();
    const c=document.querySelector('header .chips'), box=b=>b.getBoundingClientRect();
    return { at:innerWidth+'x'+innerHeight, ids:kids.map(b=>b.id).join(), words:kids.map(b=>b.querySelector('.w').textContent).join('|'), small:kids.filter(b=>box(b).width<48 || box(b).height<48).map(b=>b.id),
      off:kids.filter(b=>box(b).left<0 || box(b).right>innerWidth || box(b).top<0 || box(b).bottom>innerHeight).map(b=>b.id), pictures:kids.every(b=>b.querySelector('svg.ico') && box(b.querySelector('svg.ico')).width>=24 && !/[^\x20-\x7e]/.test(b.textContent)),
      dim:kids.filter(b=>b.id!=='undoChip' && getComputedStyle(b.querySelector('.w')).color!==full).map(b=>b.id), wordPx:Math.min(...kids.map(b=>parseFloat(getComputedStyle(b.querySelector('.w')).fontSize))),
      scrolls:c.scrollWidth>c.clientWidth+1 || /auto|scroll/.test(getComputedStyle(c).overflowX), buttons:document.querySelectorAll('header button').length, undoDim:$('undoChip').classList.contains('empty') }; };
  const heads=[ await page.evaluate(HEAD) ];
  await page.setViewportSize({ width:820, height:1180 }); await page.waitForTimeout(250); heads.push(await page.evaluate(HEAD));
  await page.setViewportSize({ width:1180, height:820 }); await page.waitForTimeout(250);
  heads.push(await fone.evaluate(HEAD)); await fone.setViewportSize({ width:320, height:640 }); await fone.waitForTimeout(250); heads.push(await fone.evaluate(HEAD)); await fone.setViewportSize({ width:390, height:844 }); await fone.waitForTimeout(250);
  heads.push(await desk.evaluate(HEAD)); await desk.setViewportSize({ width:1024, height:768 }); await desk.waitForTimeout(250); heads.push(await desk.evaluate(HEAD)); await desk.setViewportSize({ width:1440, height:900 }); await desk.waitForTimeout(250);
  const headOK = h=>h.ids==='helpChip,undoChip,againChip,hushChip,recChip,moreChip' && h.words==='Help|Undo|Start again|Hush|Record|More' && !h.small.length && !h.off.length && h.pictures && !h.dim.length && h.wordPx>=11 && !h.scrolls && h.buttons===6 && h.undoDim;
  check('the header is the same six buttons on a tablet either way up, a phone (390 and 320 px wide) and a desktop (wide and 1024 px): Help, Undo, Start again, Hush, Record, then More. Each is a drawn picture with its word under it at full brightness, at least 48 by 48 px, all of it on the screen, and the row does not scroll (it was sixteen pills 1364 px long: help, clear and demo were off the edge of every touch screen)',
    heads.length===6 && heads.every(headOK), heads.filter(h=>!headOK(h)).length ? heads.filter(h=>!headOK(h)) : heads.map(h=>h.at).join(' '));

  // ---- 19. Hush ------------------------------------------------------------------------------------------------------------------------
  await page.evaluate(async()=>{ CLR(); const o=spawn('osc',CX-TABLE_R*0.45,CY-TABLE_R*0.3); o.arc=0; applyParams(o); computePatch();   // a block for its line; and one steady tone on the table's way out, so that the fade can be timed (an oscillator's own level drifts)
    const os=audio.ctx.createOscillator(), og=audio.ctx.createGain(); os.frequency.value=330; og.gain.value=0.12; os.connect(og); og.connect(audio.outBus); os.start(); window.TONE=os; await WT(600);
    window.ENV=[]; window.ETAP=pcmTap(audio.outEnd,(t0,d)=>{ let s=0; for(let i=0;i<d.length;i++) s+=d[i]*d[i]; ENV.push([t0, Math.sqrt(s/d.length)]); });
    window.LUM=()=>{ const o=objects[0], mx=(o.x+CX)/2, my=(o.y+CY)/2, d=g.getImageData(Math.round((mx-22)*DPR),Math.round((my-22)*DPR),Math.round(44*DPR),Math.round(44*DPR)).data; let m=0; for(let i=0;i<d.length;i+=4) m=Math.max(m,d[i]+d[i+1]+d[i+2]); return m; };
    await WT(500); window.H0={ loud:Math.max(...ENV.map(e=>e[1])), lum:LUM(), pressed:$('hushChip').getAttribute('aria-pressed') }; });
  await page.tap('#hushChip'); await page.waitForTimeout(900);
  const hu1 = await page.evaluate(()=>{ const t=hush.from, half=ENV.filter(e=>e[1]>H0.loud*0.5).pop()[0]-t, gone=ENV.find(e=>e[0]>t && e[1]<H0.loud*0.02);
    return { loud:+(20*Math.log10(H0.loud)).toFixed(1), was:H0.pressed, on:hush.on, pressed:$('hushChip').getAttribute('aria-pressed'), half:+half.toFixed(3), gone:gone ? +(gone[0]-t).toFixed(3) : null, now:ENV[ENV.length-1][1], lineWas:H0.lum, lineNow:LUM(), k:hush.k, lit:getComputedStyle($('hushChip')).color }; });
  check('Hush fades everything out in 300 ms: a steady tone is at half its level 150 ms after the tap and silent by 0.3 s; the button stays lit and the line to the middle goes dim (there was no way to make the table quiet without emptying it)',
    hu1.loud>-40 && hu1.was==='false' && hu1.on && hu1.pressed==='true' && hu1.half>0.06 && hu1.half<0.26 && hu1.gone!=null && hu1.gone>0.2 && hu1.gone<=0.4 && hu1.now<1e-4 && hu1.k===1 && hu1.lineNow<hu1.lineWas*0.6 && hu1.lit==='rgb(255, 184, 77)', hu1);
  const mid = await page.evaluate(()=>({ x:CX, y:CY, stack:undoStack.length })); await page.touchscreen.tap(mid.x, mid.y); await page.waitForTimeout(120);
  const hu2 = await page.evaluate(()=>({ on:hush.on, pressed:$('hushChip').getAttribute('aria-pressed'), wait:+(hush.wake-hush.from).toFixed(3), bar:+barDur().toFixed(3), onBar:Math.abs(((hush.wake-transport.anchor)/barDur())%1), k:hush.k, ring:pokes.length>0 && Math.hypot(pokes[pokes.length-1].x-CX,pokes[pokes.length-1].y-CY)<1 }));
  await page.waitForTimeout(Math.max(0, hu2.wait*1000)+500);
  const hu3 = await page.evaluate(m=>{ const back=ENV.find(e=>e[0]>hush.from+0.05 && e[1]>H0.loud*0.3), early=Math.max(0,...ENV.filter(e=>e[0]>hush.from+0.06 && e[0]<hush.wake-0.1).map(e=>e[1]));
    return { back:back ? +(back[0]-hush.wake).toFixed(3) : null, early:+(early/H0.loud).toFixed(4), now:+(ENV[ENV.length-1][1]/H0.loud).toFixed(2), k:hush.k, line:LUM(), stack:undoStack.length-m.stack }; }, mid);
  check('a tap on the dot in the middle of the table un-hushes it, and the sound comes back on the next bar: silent until then, back at full level within a twentieth of a second of the bar line, the line bright again; a hush is not an undo step',
    !hu2.on && hu2.pressed==='false' && hu2.wait>0 && hu2.wait<=hu2.bar+0.06 && (hu2.onBar<0.001 || hu2.onBar>0.999) && hu2.k===1 && hu2.ring && hu3.back!=null && Math.abs(hu3.back)<=0.06 && hu3.early<0.02 && hu3.now>0.8 && hu3.k===0 && hu3.line>hu1.lineNow*1.5 && hu3.stack===0, { tap:hu2, after:hu3 });
  await page.touchscreen.tap(mid.x, mid.y); await page.waitForTimeout(500);
  const hu4 = await page.evaluate(async()=>{ const out={ centreHushes:hush.on }; hushSet(false); const s=spawn('song',CX+TABLE_R*0.5,CY+TABLE_R*0.3); computePatch(); await WT(100); out.play=songBtns().find(b=>b.k==='play'); return out; });
  await page.touchscreen.tap(hu4.play.x, hu4.play.y); await page.waitForTimeout(200);
  const hu5 = await page.evaluate(()=>{ const out={ songPlays:song.playing, hushed:hush.on }; songStop(); ETAP.stop(); TONE.stop(); CLR(); return out; });
  check('the dot in the middle hushes too; with a song block down the middle keeps the song\'s play and stop instead', hu4.centreHushes && hu5.songPlays && !hu5.hushed, { centreHushes:hu4.centreHushes, withSong:hu5 });

  // ---- 20. Start again -----------------------------------------------------------------------------------------------------------------
  await page.evaluate(()=>{ hushSet(false); CLR(); demoScene(); computePatch(); undoStack.length=0; undoLook(); try{ localStorage.removeItem('lumatable-tables'); }catch(e){} tables.fill(null); });
  await page.tap('#againChip'); await page.waitForTimeout(200);
  const ag0 = await page.evaluate(()=>{ const c=$('againCard'), r=c.getBoundingClientRect(), big=[...c.querySelectorAll('.big3 button')];
    return { open:!c.hidden, scrim:!$('scrim').hidden, words:big.map(b=>b.querySelector('.w').textContent).join('|'), ids:big.map(b=>b.id).join(), small:big.filter(b=>b.getBoundingClientRect().height<48).length, slots:c.querySelectorAll('.slot').length,
      slotPx:Math.round(c.querySelector('.slot').getBoundingClientRect().width), onTable:Math.abs(r.left+r.width/2-CX)<2, inside:r.top>=0 && r.bottom<=innerHeight, says:$('slotNote').textContent, expanded:$('againChip').getAttribute('aria-expanded') }; });
  await page.tap('#clearChip'); await page.waitForTimeout(200);
  const ag1 = await page.evaluate(()=>({ n:objects.length, card:$('againCard').hidden, toast:!$('toast').hidden, says:$('toastMsg').textContent, btn:$('toastBtn').textContent, btnH:Math.round($('toastBtn').getBoundingClientRect().height), undoLit:!$('undoChip').classList.contains('empty') }));
  await page.tap('#toastBtn'); await page.waitForTimeout(250);
  const ag2 = await page.evaluate(()=>({ n:objects.length, toast:$('toast').hidden }));
  check('Start again opens a small card on the table: Empty table, The demo, Surprise me, and My tables with six places', ag0.open && ag0.scrim && ag0.words==='Empty table|The demo|Surprise me' && ag0.ids==='clearChip,demoChip,luckyChip' && !ag0.small && ag0.slots===6 && ag0.slotPx>=48 && ag0.onTable && ag0.inside && ag0.expanded==='true', ag0);
  check('Empty table empties it at one tap, and says so on the table with an Undo button that brings all seven blocks back', ag1.n===0 && ag1.card && ag1.toast && ag1.says==='The table is empty.' && ag1.btn==='Undo' && ag1.btnH>=44 && ag1.undoLit && ag2.n===7 && ag2.toast, { emptied:ag1, undone:ag2 });
  await page.evaluate(()=>{ CLR(); spawn('osc',CX,CY-150); computePatch(); undoStack.length=0; }); await page.tap('#againChip'); await page.waitForTimeout(150); await page.tap('#demoChip'); await page.waitForTimeout(250);
  const ag3 = await page.evaluate(async()=>{ const out={ n:objects.length, card:$('againCard').hidden, stack:undoStack.length }; doUndo(); await WT(80); out.undone=objects.map(o=>o.type).join(); return out; });
  check('The demo brings the demo back, as one undo step', ag3.n===7 && ag3.card && ag3.stack===1 && ag3.undone==='osc', ag3);

  // Surprise me: every one of the twelve deals, looked at and listened to
  const DEALT = ()=>{ const s=SEATS(), hop=o=>o.hop==='C' ? 'C' : (objects.find(q=>q.id===o.hop)||{}).type;
    return { n:objects.length, clean:s.every(q=>q.onDisc && !q.underChrome && !q.onAnother), idle:objects.filter(o=>wants(o)).map(o=>o.type), patch:objects.map(o=>o.type+'>'+hop(o)).join(' '),
      loose:objects.filter(o=>FAMILY[o.type]==='ctl' && (CTL_ON[o.type]||BIND[o.type]) && o.hop==='C').map(o=>o.type), bpm:state.bpm, scale:SCALES[state.scaleIdx].name, key:state.key }; };
  const deals=[]; for(let i=0;i<12;i++){ const d = await page.evaluate(async([i,DEALT])=>{ surprise(i); await WT(900); const c=CAP(); await WT(2600); const out=(0,eval)('('+DEALT+')')(); Object.assign(out, c.stop()); return out; }, [i, DEALT.toString()]); d.i=i; deals.push(d); }
  const dealOK = d=>d.n>=3 && d.n<=6 && d.clean && !d.idle.length && !d.loose.length && d.loud>-28 && d.loud<-12 && d.peak<-1.5 && d.bpm>=92 && d.bpm<=126 && ['penta','major','minor','dorian'].includes(d.scale);
  check('Surprise me: each of the twelve tables it deals is three to six blocks on clean seats with every one of them at work (no green block without a sound, no purple block without a block to boss), in an easy scale at 92 to 126 beats a minute; each is heard at once, its loudest 400 ms between -28 and -12 dBFS, and none comes near clipping',
    deals.every(dealOK), deals.every(dealOK) ? deals.map(d=>d.loud).join(' ') : deals.filter(d=>!dealOK(d)));
  const dealsPhone = await fone.evaluate(async DEALT=>{ const out=[]; for(let i=0;i<12;i++){ surprise(i); await WT(120); const d=(0,eval)('('+DEALT+')')(); d.i=i; out.push(d); } return out; }, DEALT.toString());
  check('on a phone the same twelve deals fit: clean seats, nothing idle', dealsPhone.every(d=>d.n>=3 && d.clean && !d.idle.length && !d.loose.length), dealsPhone.filter(d=>!(d.n>=3 && d.clean && !d.idle.length && !d.loose.length)));
  await page.evaluate(()=>{ CLR(); demoScene(); computePatch(); undoStack.length=0; });
  const lucky=[]; for(let k=0;k<4;k++){ await page.tap('#againChip'); await page.waitForTimeout(120); await page.tap('#luckyChip'); await page.waitForTimeout(300); lucky.push(await page.evaluate(()=>({ which:surprise.last, card:$('againCard').hidden, stack:undoStack.length, n:objects.length }))); }
  const luckyBack = await page.evaluate(async()=>{ for(let k=0;k<4;k++){ doUndo(); await WT(60); } return { n:objects.length, patch:objects.map(o=>o.type).sort().join() }; });
  check('four taps on Surprise me deal four tables, never the same one twice running; each is one undo step, and four undos bring the demo back', lucky.every((l,k)=>l.card && l.stack===k+1 && l.n>=3 && (k===0 || l.which!==lucky[k-1].which)) && luckyBack.n===7, { lucky, luckyBack });

  // My tables
  await page.evaluate(()=>{ CLR(); demoScene(); computePatch(); undoStack.length=0; }); await page.tap('#againChip'); await page.waitForTimeout(150);
  const ink = i=>page.evaluate(i=>{ const cv=$('slots').children[i].firstElementChild, d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data; let gen=0, fx=0, ctl=0; for(let k=0;k<d.length;k+=4){ if(d[k+3]<200) continue; if(d[k]>230 && d[k+1]>150 && d[k+1]<210 && d[k+2]<120) gen++; if(d[k]<130 && d[k+1]>180 && d[k+2]>170) fx++; if(d[k]>190 && d[k+1]<170 && d[k+2]>200) ctl++; } return { gen, fx, ctl }; }, i);
  const slot = i=>page.evaluate(i=>{ const r=$('slots').children[i].getBoundingClientRect(); return { x:r.left+r.width/2, y:r.top+r.height/2 }; }, i);
  const mt0 = { ink:await ink(0), note:await page.evaluate(()=>$('slotNote').textContent) };
  await page.tap('#slots .slot[data-i="0"]'); await page.waitForTimeout(150);
  const mt1 = await page.evaluate(()=>({ kept:!!tables[0] && tables[0].objects.length, stored:JSON.parse(localStorage.getItem('lumatable-tables'))[0].objects.length, card:!$('againCard').hidden, n:objects.length, note:$('slotNote').textContent })); mt1.ink = await ink(0);
  await page.evaluate(()=>popClose()); await page.evaluate(async()=>{ CLR(); spawn('sampler',CX-150,CY-100); spawn('reverb',CX-60,CY-40); computePatch(); await WT(60); undoStack.length=0; });
  await page.tap('#againChip'); await page.waitForTimeout(150); await page.tap('#slots .slot[data-i="1"]'); await page.waitForTimeout(150);   // the second table into the second place
  await page.tap('#slots .slot[data-i="0"]'); await page.waitForTimeout(300);                                                                  // and the first one opened again
  const mt2 = await page.evaluate(async()=>{ const out={ n:objects.length, types:objects.map(o=>o.type).sort().join(), card:$('againCard').hidden, stack:undoStack.length, sounding:objects.filter(o=>o.out).length }; doUndo(); await WT(80); out.undone=objects.map(o=>o.type).sort().join(); return out; });
  await page.tap('#againChip'); await page.waitForTimeout(150); const s0 = await slot(0);
  await page.evaluate(async p=>{ const el=$('slots').children[0], P=t=>el.dispatchEvent(new PointerEvent(t,{ clientX:p.x, clientY:p.y, pointerId:61, pointerType:'touch', bubbles:true, isPrimary:true }));
    P('pointerdown'); await WT(350); window.MT={ filling:el.classList.contains('holding'), early:tables[0].objects.length }; await WT(550); MT.held=tables[0].objects.length; P('pointerup'); el.dispatchEvent(new MouseEvent('click',{ bubbles:true, detail:1 })); await WT(120);
    MT.after={ n:objects.length, card:!$('againCard').hidden, note:$('slotNote').textContent }; }, s0);
  const mt3 = await page.evaluate(()=>MT); mt3.ink = await ink(0);
  check('My tables: a tap on an empty place keeps the table there, and the place shows a small picture of it drawn from the saved table: yellow, green and purple blocks where they stand', mt0.ink.gen+mt0.ink.fx+mt0.ink.ctl===0 && /keep this table/.test(mt0.note) && mt1.kept===7 && mt1.stored===7 && mt1.card && mt1.n===7 && /Kept/.test(mt1.note) && mt1.ink.gen>60 && mt1.ink.fx>40 && mt1.ink.ctl>40, { empty:mt0, kept:mt1 });
  check('a tap on a kept table opens it, sounding, as one undo step (undo gives back the table that was there)', mt2.n===7 && mt2.types==='delay,filter,lfo,osc,sampler,sampler,seq' && mt2.card && mt2.stack===1 && mt2.sounding>=5 && mt2.undone==='reverb,sampler', mt2);
  check('press and hold a kept table to keep the table of the moment there instead: a bar fills while the finger is down, nothing is saved before 0.7 s, and letting go does not open it', mt3.filling && mt3.early===7 && mt3.held===2 && mt3.after.n===2 && mt3.after.card && /Kept/.test(mt3.after.note) && mt3.ink.ctl===0 && mt3.ink.gen>20, mt3);
  await shut(page);

  // ---- 21. Record: a ring and a clock while it runs, a card when it stops --------------------------------------------------------------
  await page.evaluate(()=>{ CLR(); demoScene(); computePatch(); try{ localStorage.removeItem('lumatable-jams'); }catch(e){} window.RED=()=>{ const R=Math.max(16,19*S), box=(x,y,w,h,f)=>{ const d=g.getImageData(Math.round(x*DPR),Math.round(y*DPR),Math.round(w*DPR),Math.round(h*DPR)).data; let n=0; for(let i=0;i<d.length;i+=4) if(f(d[i],d[i+1],d[i+2])) n++; return n; };
      return { ring:box(CX-R-5,CY-R-5,2*R+10,2*R+10,(r,g,b)=>r>110 && r>g*1.4 && r>b*1.3), clock:box(CX-30,CY+Math.max(30,34*S)-10,60,20,(r,g,b)=>r>160 && g>60 && g<r*0.82 && b>60 && b<r*0.82), dpr:DPR }; }; });
  await page.waitForTimeout(300); const rc0 = await page.evaluate(()=>RED());
  await page.tap('#recChip'); await page.waitForTimeout(2400);
  const rc1 = await page.evaluate(async()=>{ let best={ ring:0, clock:0 }; for(let i=0;i<6;i++){ const r=RED(); best={ ring:Math.max(best.ring,r.ring), clock:Math.max(best.clock,r.clock), dpr:r.dpr }; await WT(110); } return best; }); Object.assign(rc1, await page.evaluate(()=>({ on:!!recording, word:$('recChip').querySelector('.w').textContent, pressed:$('recChip').getAttribute('aria-pressed'), red:getComputedStyle($('recChip')).borderTopColor, reads:mmss((performance.now()-recording.t0)/1000) })));
  await page.tap('#recChip'); await page.waitForTimeout(1800);
  const rc2 = await page.evaluate(()=>{ const c=$('takeCard'), r=c.getBoundingClientRect(), cv=$('takeWave'), d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data; let lit=0, cols=new Set(); for(let i=0;i<d.length;i+=4) if(d[i+3]>200 && d[i+2]>100){ lit++; cols.add((i/4)%cv.width); }
    return Object.assign(RED(), { rec:!!recording, word:$('recChip').querySelector('.w').textContent, card:!c.hidden, onTable:Math.hypot(r.left+r.width/2-CX, r.top+r.height/2-CY)<3, title:$('takeTitle').textContent, type:take.type, ext:take.ext, dur:+take.dur.toFixed(1), peaks:take.peaks && take.peaks.length, tall:take.peaks && Math.max(...take.peaks), lit, across:+(cols.size/cv.width).toFixed(2),
      acts:[...c.querySelectorAll('.acts button')].map(b=>b.textContent.trim()).join('|'), actH:Math.min(...[...c.querySelectorAll('.acts button')].map(b=>b.getBoundingClientRect().height)), closeH:$('takeClose').getBoundingClientRect().height, scrim:$('scrim').hidden }); });
  check('while it records the dot in the middle wears a red ring and the time counts up under it, and the Record button turns red and reads Stop', !rc0.ring && !rc0.clock && rc1.on && rc1.ring>20 && rc1.clock>4 && /^0:0[2-4]$/.test(rc1.reads) && rc1.word==='Stop' && rc1.pressed==='true' && /255, 107, 107/.test(rc1.red), { before:rc0, during:rc1 });
  check('when it stops, a card stands on the table with the take in it: a title ("Jam 1"), its waveform drawn from the sound itself, and Play, Keep and Share, each at least 48 px tall (it used to end in a download called lumatable-jam.webm)', !rc2.rec && rc2.word==='Record' && !rc2.ring && rc2.card && rc2.onTable && rc2.title==='Jam 1' && rc2.type==='audio/webm' && rc2.ext==='webm' && rc2.dur>2 && rc2.peaks===96 && rc2.tall===1 && rc2.lit>1500 && rc2.across>0.4 && rc2.acts==='Play|Keep|Share' && rc2.actH>=48 && rc2.closeH>=44 && rc2.scrim, rc2);
  await page.tap('#takePlay'); await page.waitForTimeout(1300);
  const rc3 = await page.evaluate(()=>({ playing:!!player.take && !player.el.paused, at:+player.el.currentTime.toFixed(2), tableHushed:hush.on, says:$('takePlay').textContent.trim(), viaTable:player.el instanceof HTMLMediaElement }));
  await page.tap('#takePlay'); await page.waitForTimeout(200);
  const rc4 = await page.evaluate(()=>({ playing:!!player.take, hushed:hush.on, waking:hush.wake>audio.ctx.currentTime, says:$('takePlay').textContent.trim() })); await page.evaluate(()=>hushSet(false));
  check('Play plays the take back, and the table steps aside while it does (hushed, so she hears the take and not the take over the table); stop, and the table comes back on the bar', rc3.playing && rc3.at>0.05 && rc3.tableHushed && rc3.says==='Stop' && !rc4.playing && !rc4.hushed && rc4.waking && rc4.says==='Play', { playing:rc3, stopped:rc4 });
  const sh = await page.evaluate(async()=>{ const out={ ext:['audio/webm;codecs=opus','audio/mp4','audio/mp4;codecs=mp4a.40.2','audio/ogg;codecs=opus','audio/x-m4a',''].map(recExt).join() }, seen=[];
    navigator.canShare=d=>!!(d && d.files && d.files.length); navigator.share=async d=>{ seen.push(d.files[0].name+' '+d.files[0].type+' '+d.files[0].size+' '+d.title); };
    window.SHARES=seen; return out; });
  await page.tap('#takeShare'); await page.waitForTimeout(300);
  const sh2 = await page.evaluate(async()=>{ const out={ shared:SHARES.slice(), note:$('takeNote').textContent, size:take.blob.size };
    out.m4a=await takeShare({ title:'Jam 7', type:'audio/mp4', ext:recExt('audio/mp4'), blob:new Blob(['abcd'],{ type:'audio/mp4' }) }); out.m4aName=SHARES[1];
    navigator.share=async()=>{ const e=new Error('no'); e.name='AbortError'; throw e; }; const clicks=[]; const c0=HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click=function(){ clicks.push(this.download); };
    out.cancelled=await takeShare(take); out.afterCancel=clicks.length; navigator.canShare=undefined; out.fallback=await takeShare(take); out.file=clicks.slice(); HTMLAnchorElement.prototype.click=c0; return out; });
  check('Share hands the file itself to the device\'s share sheet, named for what it is: lumatable-jam-1.webm here, .m4a where the recorder makes MP4 audio (Safari); where there is no share sheet it is saved as a file instead, and closing the share sheet downloads nothing',
    sh.ext==='webm,m4a,m4a,ogg,m4a,webm' && sh2.shared.length===1 && sh2.shared[0]==='lumatable-jam-1.webm audio/webm '+sh2.size+' Jam 1' && sh2.note==='Shared.' && sh2.m4a==='shared' && /^lumatable-jam-7\.m4a audio\/mp4 /.test(sh2.m4aName) && sh2.cancelled==='no' && sh2.afterCancel===0 && sh2.fallback==='saved' && sh2.file.join()==='lumatable-jam-1.webm', Object.assign(sh, sh2));
  await page.evaluate(async()=>{ for(const r of await idbAll('takes')) await idbDel(r.id,'takes'); takes.length=0; }); await page.tap('#takeKeep'); await page.waitForTimeout(900);
  const kp = await page.evaluate(async()=>{ const db=await idbAll('takes'); return { kept:take.kept, btn:$('takeKeep').textContent, off:$('takeKeep').disabled, note:$('takeNote').textContent, db:db.length, bytes:db[0] && db[0].data.byteLength, size:take.blob.size, title:db[0] && db[0].title }; });
  await page.tap('#takeClose'); await page.waitForTimeout(100); await door(page);
  const kp2 = await page.evaluate(()=>{ const rows=[...$('takes').querySelectorAll('.take')], r=rows[0]; return { card:$('takeCard').hidden, rows:rows.length, name:r && r.querySelector('.tname').textContent, dur:r && r.querySelector('.tdur').textContent, btns:r ? [...r.querySelectorAll('button')].map(b=>b.getAttribute('aria-label')).join('|') : '', small:r ? [...r.querySelectorAll('button')].filter(b=>b.getBoundingClientRect().width<44 || b.getBoundingClientRect().height<44).length : -1,
      under:$('takes').previousElementSibling.textContent }; });
  await page.tap('#takes .take .rbtn.play'); await page.waitForTimeout(900);
  const kp3 = await page.evaluate(()=>({ playing:!!player.take && !player.el.paused && player.el.currentTime>0, on:$('takes').querySelector('.rbtn.play').classList.contains('on') })); await shut(page);
  const kp4 = await page.evaluate(async()=>{ const out={ stoppedWithTheSheet:!player.take }; hushSet(false);
    for(let i=2;i<=12;i++){ take={ id:Date.now()+i, n:i, title:'Jam '+i, type:'audio/webm', ext:'webm', dur:i, peaks:null, kept:false, blob:new Blob([new Uint8Array(64+i)],{ type:'audio/webm' }) }; await takeKeep(); await WT(15); } take=null; await WT(200);
    const db=(await idbAll('takes')).sort((a,b)=>b.id-a.id); out.mem=takes.map(t=>t.title).join(); out.db=db.map(t=>t.title).join(); return out; });
  check('Keep puts the take away on this device, and it is listed behind the door under Keep with its name, its length and buttons to play, share and throw away, each 44 px or more', kp.kept && kp.btn==='Kept' && kp.off && /Kept/.test(kp.note) && kp.db===1 && kp.bytes===kp.size && kp.title==='Jam 1' && kp2.card && kp2.rows===1 && kp2.name==='Jam 1' && /^0:0\d$/.test(kp2.dur) && kp2.btns==='play Jam 1|share Jam 1|throw away Jam 1' && kp2.small===0 && kp2.under==='Keep' && kp3.playing && kp3.on && kp4.stoppedWithTheSheet, { kp, kp2, kp3 });
  check('the last ten are kept: after twelve takes the two oldest have gone, from the list and from the device', kp4.mem==='Jam 12,Jam 11,Jam 10,Jam 9,Jam 8,Jam 7,Jam 6,Jam 5,Jam 4,Jam 3' && kp4.db===kp4.mem, kp4);
  await door(page); await page.tap('#takes .take .rbtn:last-child'); await page.waitForTimeout(150);
  const dr1 = await page.evaluate(async()=>({ rows:$('takes').querySelectorAll('.take').length, says:$('takes').querySelector('.take .tname').textContent, back:$('takes').querySelector('.take .chip').textContent, n:takes.length, db:(await idbAll('takes')).length }));
  await page.tap('#takes .take .chip'); await page.waitForTimeout(300);
  const dr2 = await page.evaluate(async()=>({ first:$('takes').querySelector('.take .tname').textContent, n:takes.length, db:(await idbAll('takes')).length })); await shut(page);
  check('a take thrown away can be put back for four seconds', dr1.says==='Jam 12 thrown away.' && dr1.back==='Put it back' && dr1.n===9 && dr1.db===9 && dr2.first==='Jam 12' && dr2.n===10 && dr2.db===10, { dr1, dr2 });

  // ---- 22. the door --------------------------------------------------------------------------------------------------------------------
  await page.evaluate(()=>{ CLR(); demoScene(); computePatch(); undoStack.length=0; }); await page.tap('#moreChip'); await page.waitForTimeout(200);
  const dz = await page.evaluate(()=>{ const s=$('sheet'), r=s.getBoundingClientRect(), vis=el=>!!el.offsetParent, ids=q=>[...q.querySelectorAll('button[id],input[id],.seg[id],.takes[id]')].map(e=>e.id);
    const groups=[], body=s.querySelector('.sheetBody'); let cur=null; for(const el of body.children){ if(el.tagName==='H3' || el.id==='realHead'){ cur={ name:el.textContent.trim(), ids:[] }; groups.push(cur); } else if(cur) cur.ids.push(...(el.id && /takes/.test(el.id) ? [el.id] : []), ...ids(el)); }
    const OLD=['bpmDn','bpmChip','bpmUp','keyChip','scaleChip','soundChip','swingChip','recChip','midiChip','syncChip','camChip','calChip','markChip','shareChip','undoChip','demoChip','clearChip','helpChip'];
    const ctl=[...s.querySelectorAll('button,input')].filter(vis);
    return { open:!s.hidden, docked:Math.round(r.right)===innerWidth && Math.round(r.top)===0 && Math.round(r.height)===innerHeight, w:Math.round(r.width), scrim:!$('scrim').hidden, groups, realShut:$('realBody').hidden && $('realHead').getAttribute('aria-expanded')==='false',
      once:OLD.filter(id=>document.querySelectorAll('#'+id).length!==1), small:ctl.filter(e=>e.getBoundingClientRect().height<44 || e.getBoundingClientRect().width<44).map(e=>e.id||e.textContent), expanded:$('moreChip').getAttribute('aria-expanded'),
      sentences:[...s.querySelectorAll('.row')].filter(vis).every(r=>r.querySelector('small') && r.querySelector('small').textContent.length>12), closeBox:Math.min($('sheetClose').getBoundingClientRect().width, $('sheetClose').getBoundingClientRect().height) }; });
  await page.tap('#realHead'); await page.waitForTimeout(150);
  const dz2 = await page.evaluate(()=>({ open:!$('realBody').hidden, expanded:$('realHead').getAttribute('aria-expanded'), seen:['camChip','markChip','syncChip'].every(id=>{ const r=$(id).getBoundingClientRect(); return $(id).offsetParent && r.top>=0 && r.bottom<=innerHeight; }), cal:$('calChip').hidden, midi:$('midiRow').hidden })); await page.tap('#realHead');
  check('More opens a sheet docked at the side, with a scrim behind, in three groups. Music: tempo minus and plus, key, scale, swing, sound, volume and words. Keep: the recordings and the link. Real table: camera, calibrate, markers, sync and MIDI, shut until its heading is tapped. Every button of the old header is still there, once, and every control in the sheet is at least 44 px',
    dz.open && dz.docked && dz.w<=460 && dz.scrim && dz.expanded==='true' && dz.groups.map(g=>g.name).join('|')==='Music|Keep|Real table' && dz.groups[0].ids.join()==='bpmDn,bpmChip,bpmUp,keyChip,scaleChip,swingChip,soundChip,volRange,wordsSeg' && dz.groups[1].ids.join()==='takes,shareChip'
    && dz.groups[2].ids.join()==='camChip,calChip,markChip,syncChip,midiChip' && dz.realShut && !dz.once.length && !dz.small.length && dz.sentences && dz.closeBox>=44 && dz2.open && dz2.expanded==='true' && dz2.seen && dz2.cal, { dz, dz2 });
  const names=[]; for(let i=0;i<5;i++){ await page.tap('#soundChip'); await page.waitForTimeout(200); names.push(await page.evaluate(()=>$('soundv').textContent+'='+state.soundMode)); }
  await page.waitForTimeout(400);
  check('the sound engines are named by character: Clean (the original), then Warm, Fat, Wild and Grit', names.join(' ')==='Warm=moog Fat=zdf Wild=sem Grit=ms20 Clean=original', names.join(' '));
  await page.tap('#wordsSeg button[data-words="synth"]'); await page.waitForTimeout(120);
  const wd1 = await page.evaluate(()=>({ words:WORDS, stored:localStorage.getItem('lumatable-words'), cls:document.body.classList.contains('words-synth'), labels:[...document.querySelectorAll('#sheet [data-simple]')].map(e=>e.textContent).join('|'), sound:$('soundv').textContent, pressed:[...$('wordsSeg').children].map(b=>b.getAttribute('aria-pressed')).join() }));
  await page.tap('#wordsSeg button[data-words="simple"]'); await page.waitForTimeout(120);
  const wd2 = await page.evaluate(()=>({ words:WORDS, stored:localStorage.getItem('lumatable-words'), labels:[...document.querySelectorAll('#sheet [data-simple]')].map(e=>e.textContent).join('|'), sound:$('soundv').textContent }));
  check('Words chooses simple names or a synthesiser\'s and remembers the choice: the rows behind the door read Speed, Home note, Notes, Bounce, Sound, or Tempo, Key, Scale, Swing, Engine', wd1.words==='synth' && wd1.stored==='synth' && wd1.cls && wd1.labels==='Tempo|Key|Scale|Swing|Engine' && wd1.sound==='Clean · original' && wd1.pressed==='false,true' && wd2.words==='simple' && wd2.stored==='simple' && wd2.labels==='Speed|Home note|Notes|Bounce|Sound' && wd2.sound==='Clean', { synth:wd1, simple:wd2 });
  const vol = await page.evaluate(async()=>{ CLR(); const os=audio.ctx.createOscillator(), og=audio.ctx.createGain(); os.frequency.value=330; og.gain.value=0.12; os.connect(og); og.connect(audio.outBus); os.start(); await WT(400);   // a steady tone on the table's way out
    const set=async v=>{ $('volRange').value=v; $('volRange').dispatchEvent(new Event('input',{ bubbles:true })); await WT(350); const a=PEAK(audio.outEnd), b=PEAK(audio.vol); await WT(400); return { rec:a(), spk:b() }; };
    const out={ full:await set(100), half:await set(50) }; out.stored=localStorage.getItem('lumatable-vol'); out.off=await set(0); await set(100); os.stop(); return out; });
  check('Volume turns the speakers down and nothing else: at half way a steady tone is 12 dB quieter in the speakers and unchanged where a recording is taken; at nothing the speakers are silent', vol.full.rec>-40 && Math.abs(vol.full.spk-vol.full.rec)<0.3 && Math.abs(vol.half.spk-vol.half.rec+12)<0.5 && Math.abs(vol.half.rec-vol.full.rec)<0.5 && vol.off.spk<-80 && Math.abs(vol.off.rec-vol.full.rec)<0.5 && vol.stored==='0.5', vol);
  await page.tap('#shareChip'); await page.waitForTimeout(150); const lk = await page.evaluate(()=>({ hash:/#jam=[A-Za-z0-9_-]{20,}/.test(location.hash), says:$('shareChip').textContent }));
  await page.keyboard.press('Escape'); await page.waitForTimeout(100); const esc1 = await page.evaluate(()=>$('sheet').hidden && $('scrim').hidden && $('moreChip').getAttribute('aria-expanded')==='false');
  await page.tap('#moreChip'); await page.waitForTimeout(120); await page.touchscreen.tap(200, 400); await page.waitForTimeout(150);
  const out1 = await page.evaluate(()=>({ shut:$('sheet').hidden, n:objects.length, drags:drags.size }));
  check('the link to the table is behind the door too; Escape closes the sheet, and so does a tap outside it, which goes no further than the scrim', lk.hash && /Copied|address bar/.test(lk.says) && esc1 && out1.shut && out1.drags===0, { lk, esc1, out1 });

  // ---- 23. sound pauses when the page is hidden ----------------------------------------------------------------------------------------
  const vis = await page.evaluate(async()=>{ const set=h=>{ Object.defineProperty(document,'hidden',{ configurable:true, get:()=>h }); Object.defineProperty(document,'visibilityState',{ configurable:true, get:()=>h ? 'hidden' : 'visible' }); document.dispatchEvent(new Event('visibilitychange')); };
    const out={ before:audio.ctx.state }; set(true); await WT(400); out.hidden=audio.ctx.state; const t=audio.ctx.currentTime; await WT(400); out.frozen=audio.ctx.currentTime===t; set(false); await WT(500); out.shown=audio.ctx.state; out.moving=audio.ctx.currentTime>t;
    delete document.hidden; delete document.visibilityState; return out; });
  check('sound stops when the page is hidden and comes back when it is shown', vis.before==='running' && vis.hidden==='suspended' && vis.frozen && vis.shown==='running' && vis.moving, vis);

  // ---- 24. the help is a sheet that teaches --------------------------------------------------------------------------------------------
  await page.evaluate(()=>{ CLR(); demoScene(); computePatch(); }); await page.tap('#helpChip'); await page.waitForTimeout(200);
  const OLD_START = ["Tap a block in the tray.","It hops onto the circle and starts to sing.","Pull it off the circle to put it away.","When the circle is full the tray shakes its head.","Pull a block off to make room.","Yellow blocks make sound.","Green blocks change sound.","Put one near a yellow block.","Purple blocks boss other blocks.","Put one right next to a block.","Tap a green or purple block and it hops in next to a block it can help.","If there is nothing for it to do, it tells you what it wants.","Drag it and a dotted circle shows how far it can reach.","Turn the inside ring.","That is the big control, like how high the note is.","Slide the outside curve.","That is the small control, like how loud.","Nothing jumps when you touch it: it moves with your finger from where it is.","Tap the middle.","It flips to a new face: a new sound, a new pattern.","Two fingers work too.","Hold a block with one finger, put another beside it, and twist: it turns, like a real block.","Spread your fingers and it gets louder.","Went too far?","Undo takes back your last tap, turn or slide, one at a time.","It brings back a block you pulled off, too.","A line means the sound goes this way.","It wiggles when sound is flowing.","Swipe across a line to cut it.","Tap the line (anywhere along it) to mend it.","Push two blocks together until they bump.","Now they are joined with a red line and they stay joined, even if you drag them far apart.","Bump them again to let go.","Poke the empty glass.","It answers with a ring and a little tick.","Tap the pads around a tune block to make a tune.","Pull a pad out for a higher note: you hear each note as you pull.","Push two tone blocks together.","They tickle each other.","Put your finger right beside a tone block and draw a wiggly line.","The wiggle becomes its sound.","Tap the tiny keys above a tone block for a piano.","Or play the A to L keys.","A record block listens for a few bars, then plays it back, round and round.","A voice block hears you: tap it once to let it listen.","Put a warp block (it is under More) next to the voice block.","Turn it up for a chipmunk, down for a monster, tap it round to REVERSE for backwards talking, STUTTER for a stammer, FREEZE to hold a note for ever.","It works while you sing.","A tune block next to the voice block chops your voice into a tune: pull its pads out for higher notes.","An envelope block makes each word go pluck or swell.","An express block adds a wobble, a shine, a flutter or a scoop.","Tap the song block.","The edge of the circle becomes your song: intro, verse, chorus and so on, all the way round.","That is about three minutes.","Tap a record block while the table is playing.","It listens for a few bars, then a wobbly blob pops out next to it.","That blob is your recording.","Drag the blob to the edge and let go.","It sticks to the song there.","Put the next blob before it, after it, or on top of it.","Press ▶ in the middle to hear your song.","■ goes back to the start.","The little arrow saves the whole song as a music file.","Record the drums first.","Then press ▶ and record the bass over the top.","The song never records itself, so nothing doubles up.","The edge has four tracks, so four blobs can play at once.","Pull the little handle at the end of a blob along the edge to make it longer: it plays round and round to fill the space, so a short drum loop can run through the chorus or the whole song.","Turn the song block's ring to play just one part round and round.","Tap a blob to hear it on its own.","Drag a blob off the circle to throw it away."];
  const hp = await page.evaluate(OLD=>{ const h=$('hint'), r=h.getBoundingClientRect(), txt=h.textContent.replace(/\s+/g,' '), cards=[...h.querySelectorAll('.page[data-page="start"] .hcard')];
    const words=el=>{ const c=el.cloneNode(true); for(const s of c.querySelectorAll('svg')) s.remove(); return c.textContent.trim().split(/\s+/).length; };
    return { open:!h.hidden, docked:Math.round(r.right)===innerWidth && Math.round(r.top)===0 && Math.round(r.height)===innerHeight && r.left>innerWidth/2, scrim:!$('scrim').hidden, tabs:[...h.querySelectorAll('.tab')].map(t=>t.dataset.page+':'+t.textContent).join(' '),
      tabH:Math.min(...[...h.querySelectorAll('.tab')].map(t=>t.getBoundingClientRect().height)), tabRows:new Set([...h.querySelectorAll('.tab')].map(t=>Math.round(t.getBoundingClientRect().top))).size, close:[$('hintClose').getBoundingClientRect().width, $('hintClose').getBoundingClientRect().height],
      cards:cards.map(c=>c.querySelector('h3').textContent+':'+words(c)+':'+c.querySelector('svg.pic').children.length), pics:cards.every(c=>{ const p=c.querySelector('svg.pic').getBoundingClientRect(); return p.width>=100 && p.height>=70; }), allSeen:cards.length && cards[cards.length-1].getBoundingClientRect().bottom<=innerHeight,
      lost:OLD.filter(s=>!txt.includes(s)), heads:[...h.querySelectorAll('.page')].map(p=>p.dataset.page+':'+[...p.querySelectorAll('h3')].map(x=>x.textContent).slice(0,3).join('/')), startOn:!h.querySelector('.page[data-page="start"]').hidden, under:/under the tray/.test(txt) }; }, OLD_START);
  const cardOK = hp.cards.length===6 && hp.cards.every(c=>{ const [, n, shapes]=c.split(':'); return +n<40 && +shapes>=5; }) && hp.cards.map(c=>c.split(':')[0]).join('|')==='Make a sound|Colours|Three tricks|Lines|Put away|Undo';
  check('Help opens as a sheet docked at the side of the table with a scrim behind it, on six picture cards: make a sound, colours, three tricks, lines, put away, undo. Each has a drawn picture and under 40 words, and on a tablet all six are on the screen at once (Start was 611 words with no picture, in a box over the table)', hp.open && hp.docked && hp.scrim && hp.startOn && cardOK && hp.pics && hp.allSeen, { cards:hp.cards, docked:hp.docked, allSeen:hp.allSeen });
  check('every one of the '+OLD_START.length+' sentences of the old Start page is still in the help, each block now called by the one name the tray gives it (tone, tune, record, voice); Little tricks and Make a real song have tabs of their own, and Grown-ups stays', OLD_START.length===71 && !hp.lost.length && hp.tabs==='start:Start tricks:Tricks song:Song play:Play grown:Grown-ups' && /tricks:.*Little tricks/.test(hp.heads.join(' ')) && /song:Make a real song/.test(hp.heads.join(' ')) && !hp.under, { lost:hp.lost, heads:hp.heads });
  check('the help\'s tabs and its close button are finger-sized: tabs 44 px tall in one row, the cross 44 by 44 (they were 28 px and 29 by 30)', hp.tabH>=44 && hp.tabRows===1 && hp.close[0]>=44 && hp.close[1]>=44, { tabH:hp.tabH, rows:hp.tabRows, close:hp.close });
  await page.tap('#hint .tab[data-page="grown"]'); await page.waitForTimeout(150);
  const sc = await page.evaluate(async()=>{ const h=$('hint'), b=h.querySelector('.sheetBody'), fade=()=>+getComputedStyle(h.querySelector('.sheetFade')).opacity, out={ page:[...h.querySelectorAll('.page')].filter(p=>!p.hidden).map(p=>p.dataset.page).join(), long:b.scrollHeight>b.clientHeight*1.5, cueTop:h.classList.contains('more') };
    await WT(250); out.fadeTop=fade(); b.scrollTop=b.scrollHeight; await WT(350); out.cueEnd=h.classList.contains('more'); out.fadeEnd=fade(); return out; });
  check('a page of the help that is longer than the screen shows it: the bottom fades under a small arrow until the end is reached', sc.page==='grown' && sc.long && sc.cueTop && sc.fadeTop>0.9 && !sc.cueEnd && sc.fadeEnd<0.1, sc);
  await page.touchscreen.tap(250, 420); await page.waitForTimeout(150); const cl1 = await page.evaluate(()=>({ shut:$('hint').hidden, scrim:$('scrim').hidden, n:objects.length }));
  await page.tap('#helpChip'); await page.waitForTimeout(100); await page.keyboard.press('Escape'); await page.waitForTimeout(100); const cl2 = await page.evaluate(()=>$('hint').hidden);
  await page.tap('#helpChip'); await page.waitForTimeout(100); await page.tap('#hintClose'); await page.waitForTimeout(100); const cl3 = await page.evaluate(()=>$('hint').hidden);
  check('the help closes on a tap outside it (which changes nothing on the table), on Escape and on its cross (it used to stay open for both of the first two)', cl1.shut && cl1.scrim && cl1.n===7 && cl2 && cl3, { cl1, cl2, cl3 });
  await fone.evaluate(()=>{ CLR(); demoScene(); computePatch(); }); await fone.tap('#helpChip'); await fone.waitForTimeout(200);
  const hf = await fone.evaluate(()=>{ const h=$('hint'), r=h.getBoundingClientRect(), tray=document.querySelector('#dock .spawn[data-type="osc"]').getBoundingClientRect(), more=$('advBtn').getBoundingClientRect(), at=(x,y)=>{ const e=document.elementFromPoint(x,y); return e ? (e.closest('#hint') ? 'help' : e.id || e.className) : ''; };
    return { bottom:Math.round(r.bottom)===innerHeight, wide:Math.round(r.left)===0 && Math.round(r.width)===innerWidth, top:Math.round(r.top), H:innerHeight, cue:h.classList.contains('more'), overTray:at(tray.left+tray.width/2, tray.top+tray.height/2), overMore:at(more.left+more.width/2, more.top+more.height/2), headerSeen:$('helpChip').getBoundingClientRect().bottom<=r.top, more:{ x:more.left+more.width/2, y:more.top+more.height/2 } }; });
  await fone.touchscreen.tap(hf.more.x, hf.more.y); await fone.waitForTimeout(200);
  const hf2 = await fone.evaluate(()=>({ tray:!$('dock2').hidden ? 'more' : 'main', n:objects.length })); await fone.evaluate(()=>popClose());
  check('on a phone the help rises from the bottom, the full width, with the header still in sight above it, and shows that it scrolls; the tray underneath is covered and does not answer (MORE used to turn the tray\'s page under the open help)', hf.bottom && hf.wide && hf.top>60 && hf.top<hf.H*0.25 && hf.cue && hf.headerSeen && hf.overTray==='help' && hf.overMore==='help' && hf2.tray==='main' && hf2.n===4, { hf, hf2 });

  // ---- 25. finger-sized targets on the table -------------------------------------------------------------------------------------------
  const tg = await fone.evaluate(async()=>{ CLR(); const sg=spawn('song',CX+TABLE_R*0.5,CY+TABLE_R*0.45); computePatch(); await WT(80); const b=songBtns(), by=k=>b.find(q=>q.k===k), tap=async(x,y)=>{ FINGER('pointerdown',71,x,y); FINGER('pointerup',71,x,y); await WT(60); };
    const out={ S:+S.toFixed(2), gap:Math.round(by('play').x-by('stop').x), drawn:b.map(q=>Math.round(q.r*2)).join() };
    await tap(by('play').x+19, by('play').y+8); out.playOffCentre=song.playing; await tap(by('stop').x-18, by('stop').y-10); out.stopOffCentre=!song.playing;
    await tap((by('stop').x+by('play').x)/2+1.5, by('play').y); out.between=song.playing; songStop(); CLR();
    const o=spawn('osc',CX,CY+TABLE_R*0.45); computePatch(); await WT(60); const pb=pianoBtn(o); out.pianoWas=!!o.piano; await tap(pb.x+12, pb.y-15); out.pianoNear=!!o.piano; await tap(pb.x, pb.y); out.pianoShut=!o.piano;
    const a0=o.arc; FINGER('pointerdown',72,o.x,o.y-(R_ARC0()+R_ARC1())/2); out.curve=(drags.get(72)||{}).mode; out.fromBtn=+Math.hypot(0, o.y-(R_ARC0()+R_ARC1())/2-pb.y).toFixed(1); FINGER('pointerup',72,o.x,o.y-(R_ARC0()+R_ARC1())/2); await WT(40); out.pianoStill=!o.piano && o.arc===a0; CLR(); return out; });
  check('on a phone the song\'s stop, play and save are 48 px apart and each answers a finger 20 px off its middle (stop and save were 19 px circles 22 px from play: one fingertip covered all three); the little piano\'s button answers 19 px off its middle too, and no longer takes touches meant for the top of the level curve',
    tg.gap>=48 && tg.playOffCentre && tg.stopOffCentre && !tg.between && tg.pianoWas===false && tg.pianoNear && tg.pianoShut && tg.curve==='arc' && tg.fromBtn<22 && tg.pianoStill, tg);

  // ---- 26. the real table: hush and the door in the column -----------------------------------------------------------------------------
  const rt = await page.evaluate(async()=>{ CLR(); spawn('osc',CX,CY-150); computePatch(); cam.on=true; cam.H=[1,0,0,0,1,0,0,0,1]; $('calChip').hidden=false; setTable(true); syncChips(); await WT(150); hands.mode='mirror'; cam.w=640; cam.h=480; const out={}, kept=takes.splice(0);   // the list of takes put aside for a moment: the panel is being measured without it
    const pinch=async el=>{ const p=MID(el); onHands(HAND(p.x,p.y,0.07)); await WT(40); onHands(HAND(p.x,p.y,0.01)); await WT(120); onHands(HAND(p.x,p.y,0.07)); await WT(80); };
    await pinch($('hushChip')); out.hushed=hush.on; await pinch($('hushChip')); out.unhushed=!hush.on;
    await pinch($('moreChip')); const s=$('sheet').getBoundingClientRect(), hd=document.querySelector('header').getBoundingClientRect(); await pinch($('realHead')); await WT(60);
    out.panel={ open:!$('sheet').hidden, beside:s.right<=hd.left+1 && s.left>=0, scrim:getComputedStyle($('scrim')).display, onDisc:s.width<=300 }; out.rows=[...document.querySelectorAll('#sheet .row')].filter(r=>r.offsetParent).map(r=>r.querySelector('.lab').textContent).join('|');
    const m0=state.soundMode; await pinch($('soundChip')); out.sound=state.soundMode!==m0; await WT(300); setSoundMode('original'); await pinch($('syncChip')); out.sync={ panel:!$('syncPanel').hidden, sheet:$('sheet').hidden }; $('syncPanel').hidden=true;
    out.help=(()=>{ popOpen('hint', $('helpChip')); const v=getComputedStyle($('hint')).display; popClose(); return v; })();
    takes.push(...kept); hands.mode='off'; hands.list=[]; handCursors([]); cam.on=false; cam.H=null; $('calChip').hidden=true; setTable(false); syncChips(); await WT(120);
    out.home={ tempo:!!$('bpmGrp').closest('#sheet .row'), key:!!$('keyChip').closest('#sheet .row'), scale:!!$('scaleChip').closest('#sheet .row'), cam:!!$('camChip').closest('#realBody'), cal:$('camChip').nextElementSibling===$('calChip'), clear:$('clearChip').parentElement.className==='big3' && $('clearChip').nextElementSibling===$('demoChip'), header:[...document.querySelectorAll('header button')].map(b=>b.id).join() }; CLR(); return out; });
  check('on the real table a pinch on Hush hushes it, and a pinch on More opens what is left behind the door as a small panel beside the column, with nothing dimming the table: bounce, sound, volume, words, the link, and under Real table markers and sync (sound and sync could not be reached from the table before)',
    rt.hushed && rt.unhushed && rt.panel.open && rt.panel.beside && rt.panel.scrim==='none' && rt.panel.onDisc && rt.rows==='Bounce|Sound|Volume|Words|This table as a link|Markers|Sync' && rt.sound && rt.sync.panel && rt.sync.sheet && rt.help==='none', rt);
  check('when the camera goes off the buttons that stood in the column go home: tempo, key and scale behind the door, camera and calibrate under Real table, Empty table in the start-again card, and the header is the six again', Object.values(rt.home).slice(0,6).every(Boolean) && rt.home.header==='helpChip,undoChip,againChip,hushChip,recChip,moreChip', rt.home);

  // ---- 27. what she kept is still there after a reload ---------------------------------------------------------------------------------
  await page.evaluate(()=>{ CLR(); demoScene(); computePatch(); hushSet(false); }); await page.waitForTimeout(900);
  await page.reload(); await page.tap('#begin'); await page.waitForTimeout(600); await page.evaluate(HELP);
  await page.tap('#againChip'); await page.waitForTimeout(150); const rl1 = await page.evaluate(()=>({ tables:tables.map(t=>t ? t.objects.length : 0).join(), note:$('slotNote').textContent })); rl1.ink0 = await ink(0); rl1.ink1 = await ink(1); await shut(page);
  await door(page); const rl2 = await page.evaluate(()=>({ takes:[...$('takes').querySelectorAll('.tname')].map(e=>e.textContent).join(), hush:hush.on, words:WORDS, vol:VOL })); await shut(page);
  check('after a reload her tables are still in their places, with their pictures, and the ten takes she kept are still behind the door', rl1.tables==='2,2,0,0,0,0' && /open it/.test(rl1.note) && rl1.ink0.gen>20 && rl1.ink1.fx>20 && rl2.takes==='Jam 12,Jam 11,Jam 10,Jam 9,Jam 8,Jam 7,Jam 6,Jam 5,Jam 4,Jam 3' && !rl2.hush && rl2.words==='simple' && rl2.vol===1, { rl1, rl2 });
  await page.evaluate(async()=>{ for(const r of await idbAll('takes')) await idbDel(r.id,'takes'); takes.length=0; try{ localStorage.removeItem('lumatable-tables'); }catch(e){} tables.fill(null); CLR(); undoStack.length=0; undoLook(); });
  await fone.context().close(); await desk.context().close();
  }

  // =====================================================================================================================================
  // Step 3a: the play shelf first, and one name per block. Then seven repairs to step 1, found by playing it
  {   // its own scope
  const DESK_UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36', PHONE_UA=IPAD_UA.replace('iPad','iPhone');
  /* the tray as it stands: which shelf, where the switch is, what the buttons measure, and where the table and every block on it are */
  const TRAY_NOW = ()=>{ const vis=el=>!el.hidden && getComputedStyle(el).visibility==='visible' && getComputedStyle(el).display!=='none', box=el=>{ const r=el.getBoundingClientRect(); return { l:Math.round(r.left), t:Math.round(r.top), r:Math.round(r.right), b:Math.round(r.bottom), w:+r.width.toFixed(1), h:+r.height.toFixed(1) }; };
    const e=document.createElement('i'); e.style.color='var(--text)'; document.body.appendChild(e); const full=getComputedStyle(e).color; e.remove();
    const sw=$('shelfSw'), tabs=[...sw.children], btns=[...document.querySelectorAll('.shelf:not([hidden]) .spawn')].filter(b=>!b.hidden), sb=box(sw);
    return { at:innerWidth+'x'+innerHeight, side:TRAY.side, shelf:SHELF, shown:['dock3','dock','dock2'].filter(id=>vis($(id))).join(), sw:[sb.l,sb.t,sb.r,sb.b].join(), swOn:tabs.filter(b=>b.classList.contains('on') && b.getAttribute('aria-selected')==='true').map(b=>b.id).join(), swWords:tabs.map(b=>b.textContent.trim()).join('|'),
      swSmall:tabs.filter(b=>box(b).h<48 || box(b).w<48).length, swSeen:sb.t>=0 && sb.b<=innerHeight && sb.l>=0 && sb.r<=innerWidth && vis(sw), order:btns.map(b=>b.dataset.type||b.id).join(),
      narrow:btns.filter(b=>box(b).w<64).map(b=>(b.dataset.type||b.id)+':'+box(b).w), icons:[...new Set(btns.map(b=>Math.round(b.querySelector('.chipico').getBoundingClientRect().width)))].join(), iconsTall:[...new Set(btns.map(b=>Math.round(b.querySelector('.chipico').getBoundingClientRect().height)))].join(),
      labelPx:[...new Set(btns.map(b=>getComputedStyle(b.querySelector('.nm')).fontSize))].join(), dim:btns.filter(b=>getComputedStyle(b.querySelector('.nm')).color!==full).length,
      table:[CX,CY,TABLE_R].map(v=>v.toFixed(2)).join(), blocks:objects.map(o=>o.x.toFixed(2)+','+o.y.toFixed(2)).join(' ') }; };
  const press = (p, sel)=>p.TOUCH ? p.tap(sel) : p.click(sel);
  const walk = async p=>{ const out=[]; for(const id of ['playBtn','blocksBtn','advBtn']){ await press(p, '#'+id); await p.waitForTimeout(160); out.push(await p.evaluate(TRAY_NOW)); } return out; };

  // ---- 28. three shelves and one switch; the first run opens on Play ---------------------------------------------------------------------
  const fresh = await open({ width:1180, height:820 }); fresh.TOUCH = true;   // a device that has never seen the page
  const first = await fresh.evaluate(TRAY_NOW), all = await fresh.evaluate(()=>{ const t=[...document.querySelectorAll('.spawn[data-type]')].map(b=>b.dataset.type); return { n:t.length, once:new Set(t).size, missing:Object.keys(FAMILY).filter(k=>!t.includes(k)), rows:[...document.querySelectorAll('#dock2 .lbl')].map(l=>l.textContent+':'+[...l.nextElementSibling.children].filter(c=>c.tagName==='BUTTON').length).join('|'), old:['playBack','advBack'].filter(id=>$(id)).length }; });
  const three = await walk(fresh);
  check('the very first time, the tray opens on the play shelf: drums, harp, marbles, planets, waterphone, theremin, hum, then the hands in the air switch (the play tray was the seventeenth button of the first tray, behind a dashed plus)', first.shelf==='play' && first.shown==='dock3' && first.swOn==='playBtn' && first.order==='drums,harp,marbles,spheres,water,theremin,hum,handsBtn', { shelf:first.shelf, shown:first.shown, order:first.order });
  check('one switch of three (Play, Blocks, More) chooses the shelf, each part at least 48 px, the lit one the shelf that shows. Blocks is loops, tone, voice, record, tune, song, filter, echo, room, growl, wobble, speed; More is two named rows, Sound with eleven blocks and Pattern with seven and import',
    first.swWords==='Play|Blocks|More' && three.every(t=>t.swSmall===0 && t.swSeen) && three.map(t=>t.shelf+':'+t.shown+':'+t.swOn).join(' ')==='play:dock3:playBtn blocks:dock:blocksBtn more:dock2:advBtn' && three[1].order==='sampler,osc,mic,rec,seq,song,filter,delay,reverb,dist,lfo,tempo'
    && three[2].order==='chorus,crush,mod,key,tune,env,xpress,warp,send,space,master,steps,euclid,chance,chain,scene,motion,stems,importBtn' && all.rows==='Sound:11|Pattern:8', { words:first.swWords, shelves:three.map(t=>t.order), rows:all.rows });
  check('nothing has left the tray: all thirty-nine kinds of block are on a shelf, each once, and the two back buttons have gone because the switch is the way back', all.n===39 && all.once===39 && !all.missing.length && all.old===0, all);
  await fresh.reload(); await fresh.tap('#begin'); await fresh.waitForTimeout(500); await fresh.evaluate(HELP);
  const again = await fresh.evaluate(TRAY_NOW); await fresh.tap('#blocksBtn'); await fresh.waitForTimeout(120); await fresh.reload(); await fresh.tap('#begin'); await fresh.waitForTimeout(500); await fresh.evaluate(HELP);
  const again2 = await fresh.evaluate(TRAY_NOW);
  check('the tray remembers the shelf it was left on: after a reload it opens on More, and left on Blocks it opens on Blocks', again.shelf==='more' && again.shown==='dock2' && again2.shelf==='blocks' && again2.shown==='dock', { first:again.shelf, second:again2.shelf });

  // ---- 29. buttons a finger can find: 64 px, a 44 px picture, an 11 px name at full brightness -------------------------------------------
  const fone3 = await open({ width:390, height:844 }, PHONE_UA); fone3.TOUCH = true;
  const desk3 = await open({ width:1440, height:900 }, DESK_UA, { desktop:true });
  const sizes = { 'tablet on its side':await walk(fresh) }; await fresh.setViewportSize({ width:820, height:1180 }); await fresh.waitForTimeout(250); sizes['tablet upright'] = await walk(fresh);
  sizes.phone = await walk(fone3); sizes.desktop = await walk(desk3);
  const sizeBad = Object.entries(sizes).flatMap(([k,v])=>v.filter(t=>t.narrow.length || t.icons!=='44' || t.iconsTall!=='44' || t.labelPx!=='11px' || t.dim || t.swSmall || !t.swSeen).map(t=>({ on:k, shelf:t.shelf, narrow:t.narrow, icons:t.icons+'x'+t.iconsTall, label:t.labelPx, dim:t.dim })));
  check('every button on every shelf is at least 64 px wide with a 44 px picture and its name under it in 11 px type at the full text colour, on a tablet either way up, a phone and a desktop (they were 38 to 51 px wide with 26 px pictures and 8.5 px names in dim grey)', !sizeBad.length && Object.values(sizes).every(v=>v.length===3), sizeBad.length ? sizeBad : Object.entries(sizes).map(([k,v])=>k+' '+v[0].at+(v[0].side ? ' side' : ' bottom')).join(', '));
  check('the tray lies along the bottom of an upright screen and stands down the left side of a wide one, where it leaves the table bigger: on a tablet on its side the disc is 362 px in radius (it was 329 with the tray under it)', sizes['tablet on its side'][0].side && sizes.desktop[0].side && !sizes['tablet upright'][0].side && !sizes.phone[0].side && Math.abs(+sizes['tablet on its side'][0].table.split(',')[2]-362)<=2, Object.entries(sizes).map(([k,v])=>k+':'+(v[0].side ? 'side' : 'bottom')+' R '+v[0].table.split(',')[2]).join(' '));

  // ---- 30. changing shelf never moves or resizes the table --------------------------------------------------------------------------------
  const still = {}; for(const [k,p] of [['tablet upright',fresh],['phone',fone3],['desktop',desk3]]){ await p.evaluate(()=>{ CLR(); demoScene(); computePatch(); }); await p.waitForTimeout(120); still[k] = await walk(p); }
  await fresh.setViewportSize({ width:1180, height:820 }); await fresh.waitForTimeout(250); still['tablet on its side'] = await walk(fresh);
  const moved = Object.entries(still).filter(([k,v])=>!(v.every(t=>t.table===v[0].table && t.blocks===v[0].blocks && t.sw===v[0].sw) && v[0].blocks.split(' ').length>=4)).map(([k,v])=>({ on:k, tables:v.map(t=>t.table), sw:v.map(t=>t.sw) }));
  check('changing shelf never moves or resizes the table: with the demo down, the disc, every block on it and the switch itself are in exactly the same place whichever of the three shelves is showing, on a tablet either way up, a phone and a desktop (the disc used to shrink from 337 to 321 px and jump up 16 px, every block with it)', !moved.length && Object.keys(still).length===4, moved.length ? moved : Object.entries(still).map(([k,v])=>k+' '+v[0].table).join(' | '));

  // ---- 31. conductor and air knob stand after the hands switch while hands are on ---------------------------------------------------------
  await fresh.evaluate(()=>{ CLR(); demoScene(); computePatch(); GUM.calls.length=0; }); await fresh.tap('#playBtn'); await fresh.waitForTimeout(150);
  const hd0 = await fresh.evaluate(TRAY_NOW); await fresh.tap('#handsBtn'); await fresh.waitForTimeout(200); await fresh.tap('#handsYes'); await fresh.waitForTimeout(900);
  const hd1 = await fresh.evaluate(TRAY_NOW); await trayTap(fresh, '#dock3 .spawn[data-type="conduct"]', 'icon'); await trayTap(fresh, '#dock3 .spawn[data-type="air"]', 'icon');
  const hdN = await fresh.evaluate(()=>({ got:objects.slice(-2).map(o=>o.type).join(), clean:SEATS().every(q=>q.onDisc && !q.underChrome && !q.onAnother), label:$('handsLbl').textContent, mode:hands.mode }));
  await fresh.evaluate(()=>{ for(const o of objects.filter(o=>o.type==='conduct' || o.type==='air')) destroyObject(o); }); await fresh.tap('#handsBtn'); await fresh.waitForTimeout(300); const hd2 = await fresh.evaluate(TRAY_NOW);
  check('with hands in the air switched on, the conductor and the air knob stand after the switch and land on the table at a tap; switched off, they step back. The table does not move for either', hd0.order==='drums,harp,marbles,spheres,water,theremin,hum,handsBtn' && hd1.order==='drums,harp,marbles,spheres,water,theremin,hum,handsBtn,conduct,air' && !hd1.narrow.length && hdN.got==='conduct,air' && hdN.clean && hdN.mode==='mirror' && hdN.label==='Hands are on'
    && hd2.order===hd0.order && hd1.table===hd0.table && hd2.table===hd0.table && hd1.blocks===hd0.blocks && hd1.sw===hd0.sw, { off:hd0.order, on:hd1.order, placed:hdN, table:[hd0.table, hd1.table, hd2.table] });

  // ---- 32. one name per block, from the tray to the table, in both sets of words ----------------------------------------------------------
  const WORDS_OF = w=>{ CLR(); const was=sceneJSON(); setWords(w, false); const types=[...document.querySelectorAll('.spawn[data-type]')].map(b=>b.dataset.type), bad=[], twice=[], demo=[];
    for(const t of types){ const nm=(NAMES[t]||{})[w], lab=document.querySelector('.spawn[data-type="'+t+'"] .nm').textContent; if(!nm || lab!==nm.charAt(0).toUpperCase()+nm.slice(1)) bad.push(t+' in the tray: '+lab);
      CLR(); const o=spawn(t, CX, CY-TABLE_R*0.4); computePatch();
      for(let f=0; f<nOptions(t); f++){ setOption(o, f); const l1=readout(o)[0], parts=l1.split(' · '); if(parts[0]!==String(nm).toUpperCase()) bad.push(t+' on the table: '+l1); if(parts.length>1 && parts[1].toUpperCase()===parts[0]) twice.push(l1); } }
    CLR(); const q=spawn('seq', CX, CY-TABLE_R*0.4), e=spawn('chance', CX+TABLE_R*0.5, CY+TABLE_R*0.4); computePatch(); const says=[wants(q), wants(e)]; CLR(); demoScene(); computePatch(); demo.push(...objects.map(o=>readout(o)[0])); CLR(); sceneSwap(was);   // flipping the key, tuning and tempo blocks through their faces changed the scale and the speed: put them back
    const help=$('hint').textContent.replace(/\s+/g,' '); return { bad, twice, says, demo:demo.join('|'), help:[/Tap the pads around an? \w+ block/.exec(help)[0], /right beside an? \w+ block/.exec(help)[0], /An? \w+ block hears you/.exec(help)[0]], names:Object.fromEntries(types.map(t=>[t,(NAMES[t]||{})[w]])) }; };
  const simple = await page.evaluate(WORDS_OF, 'simple'), synth = await page.evaluate(WORDS_OF, 'synth'); await page.evaluate(()=>setWords('simple', false));
  const SIMPLE = { osc:'tone', sampler:'loops', rec:'record', mic:'voice', song:'song', seq:'tune', filter:'filter', delay:'echo', dist:'growl', reverb:'room', chorus:'shimmer', crush:'robot', mod:'ring', lfo:'wobble', tempo:'speed', drums:'drums', harp:'harp', marbles:'marbles', spheres:'planets', water:'waterphone', theremin:'theremin', hum:'hum' };
  check('every block has one name, the same in the tray and under the block on the table, whichever face it shows: all thirty-nine kinds, every face, in simple words (seven names used to change on the way: REC landed as RECORD, DRIVE as DIRT, VERB as REVERB, CHORUS as MOD, SEQ as SEQUENCER, TEMPO as CLOCK, STEPS as WALK)', !simple.bad.length && Object.keys(simple.names).length===39, simple.bad.slice(0,6));
  check('the simple names are a child\'s: tone, loops, record, voice, song, tune, filter, echo, growl, room, shimmer, robot, ring, wobble, speed, and drums, harp, marbles, planets, waterphone, theremin, hum; the demo reads LOOPS, TONE, TUNE, FILTER, ECHO, WOBBLE', Object.entries(SIMPLE).every(([t,n])=>simple.names[t]===n) && simple.demo==='LOOPS · BEAT|LOOPS · BASS|TONE · SINE|TUNE · A|FILTER · LOW|ECHO · 1/8·|WOBBLE · SINE', { demo:simple.demo });
  check('Words, behind the door, changes the whole set at once: in Synth words the tray and the table both say osc, mic, rec, seq, delay, reverb, drive, chorus, crush, mod, LFO, tempo, with the faces a synthesiser gives them', !synth.bad.length && ['osc','mic','rec','seq','delay','reverb','drive','chorus','crush','mod','LFO','tempo','air drums'].join()===['osc','mic','rec','seq','delay','reverb','dist','chorus','crush','mod','lfo','tempo','drums'].map(t=>synth.names[t]).join() && synth.demo==='LOOPS · BEAT|LOOPS · BASS|OSC · SINE|SEQ · A|FILTER · LP|DELAY · 1/8·|LFO · SIN', { bad:synth.bad.slice(0,6), demo:synth.demo });
  check('no label says the same word twice (it was CRUSH · CRUSH and HARP · HARP), in either set of words', !simple.twice.length && !synth.twice.length, { simple:simple.twice, synth:synth.twice });
  check('what a waiting block says, and what the help says, use the same names and the right article: "Put me next to a tone block" and "a tune block", or "an osc block" and "a seq block"', simple.says.join('|')==='Put me next to a tone block|Put me next to a tune block' && synth.says.join('|')==='Put me next to an osc block|Put me next to a seq block'
    && simple.help.join('|')==='Tap the pads around a tune block|right beside a tone block|A voice block hears you' && synth.help.join('|')==='Tap the pads around a seq block|right beside an osc block|A mic block hears you', { simple:[simple.says, simple.help], synth:[synth.says, synth.help] });

  // ---- 33. the numbers under a block show while it is touched ------------------------------------------------------------------------------
  const nums = await page.evaluate(async()=>{ setWords('simple', false); CLR(); const o=spawn('osc', CX, CY+TABLE_R*0.45); computePatch(); await WT(400);
    const ink=()=>{ const ry=R_ARC1()+6*S, d=g.getImageData(Math.round((o.x-75*S)*DPR), Math.round((o.y+ry+12.5*S)*DPR), Math.round(150*S*DPR), Math.round(12*S*DPR)).data; let n=0; for(let i=0;i<d.length;i+=4) if(d[i]+d[i+1]+d[i+2]>330) n++; return n; };
    const out={ line:readout(o).join(' / '), rest:[numsShown(o), ink()] }, r=(R_RING0()+R_RING1())/2;
    FINGER('pointerdown',81,o.x+r,o.y); await WT(350); out.held=[numsShown(o), ink()]; FINGER('pointermove',81,o.x+r*Math.cos(0.3),o.y+r*Math.sin(0.3)); FINGER('pointerup',81,o.x+r*Math.cos(0.3),o.y+r*Math.sin(0.3)); await WT(900); out.justAfter=[numsShown(o), ink()];
    await WT(1700); out.later=[numsShown(o), ink()]; setWords('synth', false); await WT(350); out.synth=[numsShown(o), ink()]; setWords('simple', false);
    CLR(); const f=spawn('filter', CX, CY+TABLE_R*0.45); computePatch(); await WT(350); out.asking=[readout(f)[1], !!wants(f)]; const r2=spawn('rec', CX-TABLE_R*0.5, CY); r2.recState='recording'; out.news=numsShown(r2); CLR(); return out; });
  check('in simple words a block at rest shows its name and its face and no numbers; the numbers come up under it while a finger is on it and stay two seconds after it lifts. In Synth words they are always there. A block that is asking for something, or recording, always says so',
    nums.line==='TONE · SINE / '+nums.line.split(' / ')[1] && /Hz/.test(nums.line) && !nums.rest[0] && nums.held[0] && nums.justAfter[0] && !nums.later[0] && nums.synth[0] && nums.held[1]>nums.rest[1]+8 && nums.justAfter[1]>nums.rest[1]+8 && nums.later[1]<=nums.rest[1]+3 && nums.synth[1]>nums.rest[1]+8 && nums.asking[0]==='Put me next to a sound' && nums.asking[1] && nums.news, nums);

  // ---- 34. a row that slides ---------------------------------------------------------------------------------------------------------------
  const slide = await fone3.evaluate(async()=>{ CLR(); setShelf('more'); await WT(150); const row=document.querySelector('#dock2 .srow'), el=row.querySelector('.spawn[data-type="chorus"]'), r=el.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+20, out={ slides:row.classList.contains('scrolls') && row.scrollWidth>row.clientWidth+40, pan:getComputedStyle(el).touchAction, half:+((row.clientWidth/r.width)%1).toFixed(2) };
    const P=(type,x,y)=>el.dispatchEvent(new PointerEvent(type,{ clientX:x, clientY:y, pointerId:82, pointerType:'touch', bubbles:true, isPrimary:true }));
    P('pointerdown',x,y); for(let i=1;i<=5;i++) P('pointermove',x-12*i,y+i); out.sideways={ n:objects.length, carried:carried.size }; P('pointercancel',x-60,y+5); await WT(60); out.cancelled=objects.length;   // the browser takes a sideways finger for its own (the row slides) and tells the page so
    P('pointerdown',x,y); const ty=CY+TABLE_R*0.3+70; for(let i=1;i<=12;i++){ P('pointermove',x+(CX-x)*i/12,y+(ty-y)*i/12); await WT(4); } out.carrying=carried.size; P('pointerup',CX,ty); await WT(60);
    out.dropped=objects.length===1 && Math.round(Math.hypot(objects[0].x-CX, objects[0].y-(ty-70))); row.scrollLeft=row.scrollWidth; await WT(120); out.atEnd=row.classList.contains('end'); row.scrollLeft=0; CLR(); setShelf('play'); return out; });
  check('on a phone More\'s two rows are one line each and slide sideways, with part of a button showing at the end to say so; a finger going sideways along the row slides it and carries nothing out, and a finger going up carries the block onto the table as before', slide.slides && slide.pan==='pan-x' && slide.half>0.3 && slide.half<0.7 && slide.sideways.n===0 && slide.sideways.carried===0 && slide.cancelled===0 && slide.carrying===1 && slide.dropped===0 && slide.atEnd, slide);
  await fone3.context().close(); await desk3.context().close();

  // ---- 35. repair: a phone on its side takes blocks ----------------------------------------------------------------------------------------
  const land2 = await open({ width:844, height:390 }, PHONE_UA); const lying = [];
  for(const [w,h] of [[844,390],[844,340],[667,375]]){ await land2.setViewportSize({ width:w, height:h }); await land2.waitForTimeout(250);
    const types = await land2.evaluate(()=>[...document.querySelectorAll('.spawn[data-type]')].filter(b=>!b.hidden).map(b=>b.dataset.type)), bad=[];
    for(const t of types){ await land2.evaluate(()=>CLR()); await tapType(land2, t); const s = await land2.evaluate(()=>SEATS()); if(s.length!==1 || s[0].type!==t || !s[0].onDisc) bad.push(t+':'+JSON.stringify(s[0]||null)); }
    await land2.evaluate(()=>{ CLR(); window.SHOOK=0; if(!window.SHOOKH){ window.SHOOKH=()=>SHOOK++; document.querySelector('.spawn[data-type="sampler"]').addEventListener('animationstart', SHOOKH); } }); let n=0; for(let i=0;i<14;i++){ await tapType(land2, 'sampler'); n = await land2.evaluate(()=>objects.length); }
    await land2.waitForTimeout(120); const full = await land2.evaluate(()=>({ shook:SHOOK, apart:SEATS().every(q=>q.onDisc && !q.onAnother) }));
    lying.push(Object.assign({ at:w+'x'+h, n:types.length, bad, full:n }, full, await land2.evaluate(()=>({ R:Math.round(TABLE_R), S:+S.toFixed(2) })))); }
  check('on a phone held sideways (844 by 390, 844 by 340 with the browser\'s bars, 667 by 375) every block in the tray lands on an empty table, whole on the disc; only a table that really is full refuses, and then the button shakes (on an empty table SEQ, MARBLES, CONDUCTOR and KEY used to be refused, and 25 of 39 blocks at the shorter height)',
    lying.length===3 && lying.every(l=>l.n===37 && !l.bad.length && l.full>=4 && l.full<14 && l.shook===14-l.full && l.apart), lying.map(l=>l.bad.length ? l : l.at+' R'+l.R+' holds '+l.full));

  // ---- 36. repair: on a small table green and purple blocks still land working ---------------------------------------------------------------
  const work = async (p, types)=>{ await p.evaluate(()=>CLR()); for(const t of types) await tapType(p, t); return p.evaluate(()=>{ const t=NOW(); return { patch:t.patch, says:t.says.join('|'), n:t.n, hidden:objects.filter(o=>seatHidden(o)).map(o=>o.type), reach:[Math.round(LINK()), Math.round(CTL_LINK())], R:Math.round(TABLE_R) }; }); };
  await land2.setViewportSize({ width:844, height:390 }); await land2.waitForTimeout(250); const w1 = await work(land2, ['osc','delay','filter','seq','lfo']);
  await land2.setViewportSize({ width:844, height:340 }); await land2.waitForTimeout(250); const w2 = await work(land2, ['osc','delay','lfo']);
  await land2.setViewportSize({ width:360, height:800 }); await land2.waitForTimeout(250); const w3 = await work(land2, ['osc','seq']), w4 = await work(land2, ['sampler','seq']);
  await land2.setViewportSize({ width:375, height:667 }); await land2.waitForTimeout(250); const w5 = await work(land2, ['osc','seq']);
  const working = w=>w.says.replace(/\|/g,'')==='' && !w.hidden.length;
  check('reach has a floor in block sizes, so blocks land working on small tables too. On a phone held sideways tone, echo, filter, tune and wobble all land and all work: the tone plays through the echo and the filter, the tune plays the tone, the wobble moves the filter, and no label is under the tray (every one used to stand alone saying "Put me next to a sound")',
    w1.n===5 && w1.patch==='osc>delay delay>filter filter>C seq>osc lfo>filter' && working(w1) && w2.n===3 && /osc>delay delay>C/.test(w2.patch) && working(w2), { w1, w2 });
  check('on a phone 360 px wide (and one 375 by 667) a tune tapped after a tone lands beside it and plays it, and after a loop plays the loop (it used to land 96 px away against a reach of 87 and say "Put me next to an osc block" right beside one)', w3.patch==='osc>C seq>osc' && working(w3) && w4.patch==='sampler>C seq>sampler' && working(w4) && w5.patch==='osc>C seq>osc' && working(w5), { w3, w4, w5 });
  await land2.context().close();

  // ---- 37. repair: a flick out of the tray is a tap ------------------------------------------------------------------------------------------
  const flick = async (p, type, dx, dy)=>p.evaluate(async([type,dx,dy])=>{ CLR(); await WT(30); undoStack.length=0; undoLook(); const el=document.querySelector('.spawn[data-type="'+type+'"]'), ic=el.querySelector('.chipico').getBoundingClientRect(), x=ic.left+ic.width/2, y=ic.top+ic.height/2, tray=$('tray').getBoundingClientRect();
    const P=(type,x,y)=>el.dispatchEvent(new PointerEvent(type,{ clientX:x, clientY:y, pointerId:83, pointerType:'touch', bubbles:true, isPrimary:true }));
    P('pointerdown',x,y); for(let i=1;i<=4;i++){ P('pointermove',x+dx*i/4,y+dy*i/4); await WT(8); } const mid={ carried:carried.size, at:objects[0] && [Math.round(objects[0].x), Math.round(objects[0].y)] }; P('pointerup',x+dx,y+dy); await WT(80);
    const s=SEATS(); return { type, from:[x,y], outOfTray:x+dx<tray.left || x+dx>tray.right || y+dy<tray.top || y+dy>tray.bottom, mid, n:s.length, seat:s[0], stack:undoStack.length }; }, [type,dx,dy]);
  await shelf(page, 'main'); const fl = [ await flick(page, 'mic', 50, -6), await flick(page, 'tempo', 50, 4), await flick(page, 'sampler', -20, -3) ];
  await page.setViewportSize({ width:820, height:1180 }); await page.waitForTimeout(250); fl.push(await flick(page, 'delay', 3, -75), await flick(page, 'reverb', 4, -170));
  const carriedOut = await flick(page, 'delay', 20, -420); await page.setViewportSize({ width:1180, height:820 }); await page.waitForTimeout(250);
  const flOK = f=>f.mid.carried===1 && f.n===1 && f.seat.type===f.type && f.seat.onDisc && !f.seat.underChrome && f.seat.far<=0.8 && f.stack===1;
  check('a tray tap that slides out of the tray before it lifts still lands the block on a free seat, as one undo step: a 50 px flick sideways out of a side tray, a 75 px flick up from a bottom one, and a longer pull that would have left the block on the bottom rim with its words under the tray (the flick used to leave nothing at all, or a block on the rim)', fl.length===5 && fl.every(flOK) && fl.filter(f=>f.outOfTray).length>=3, fl.map(f=>flOK(f) ? f.type+' ok' : f));
  check('a block really carried out of the tray onto the table still stays where the finger lets go', carriedOut.n===1 && carriedOut.seat.onDisc && !carriedOut.seat.underChrome && carriedOut.stack===1 && Math.abs(carriedOut.seat.x-(carriedOut.from[0]+20))<=1 && Math.abs(carriedOut.seat.y-(carriedOut.from[1]-420-70))<=1 && carriedOut.outOfTray, carriedOut);

  // ---- 38. repair: the way out of calibration is not pressed by the touch that asks for it ---------------------------------------------------
  await page.evaluate(()=>{ CLR(); demoScene(); computePatch(); GUM.calls.length=0; });
  await door(page, true); await page.tap('#camChip'); await page.waitForTimeout(1500);
  const ctr = await page.evaluate(()=>({ x:CX+50, y:CY+40, cx:CX, cy:CY })); await page.touchscreen.tap(ctr.x, ctr.y); await page.waitForTimeout(450);
  const cb1 = await page.evaluate(()=>{ const r=$('calBack').getBoundingClientRect(); return { cam:cam.on, calib:!!cam.calib, out:!$('calOut').hidden, under:r.left<=CX+50 && r.right>=CX+50 && r.top<=CY+40 && r.bottom>=CY+40, x:r.left+r.width/2, y:r.top+r.height/2 }; });
  await page.touchscreen.tap(cb1.x, cb1.y); await page.waitForTimeout(450);
  const cb2 = await page.evaluate(()=>({ cam:cam.on, calib:!!cam.calib, out:!$('calOut').hidden, n:objects.length }));
  check('a touch just below the middle of the calibration screen, exactly where BACK TO PLAYING comes up, shows the button and goes on calibrating; only a second, separate tap on the button leaves (the one touch used to do both, and the button was never seen)', cb1.cam && cb1.calib && cb1.out && cb1.under && !cb2.cam && !cb2.calib && !cb2.out && cb2.n===7, { first:cb1, second:cb2 });

  // ---- 39. repair: a play block tapped onto the demo arrives playable --------------------------------------------------------------------------
  const bay = {}; for(const t of ['harp','drums','water','theremin']){ await page.evaluate(()=>{ CLR(); demoScene(); computePatch(); }); await tapType(page, t);
    bay[t] = await page.evaluate(()=>{ const o=objects[objects.length-1], pts=[], seg=(a,b)=>{ const L=Math.hypot(b.x-a.x,b.y-a.y); for(let d=0; d<=L; d+=4) pts.push([a.x+(b.x-a.x)*d/L, a.y+(b.y-a.y)*d/L]); };
      if(o.type==='harp') for(const st of harpStrings(o)) seg({ x:st.x1, y:st.y1 }, { x:st.x2, y:st.y2 }); else if(o.type==='water') for(const r of waterRods(o)) seg({ x:r.x1, y:r.y1 }, { x:r.x2, y:r.y2 });
      else { const Z=zoneR(o.type); for(let x=o.x-Z; x<=o.x+Z; x+=4) for(let y=o.y-Z; y<=o.y+Z; y+=4){ const d=Math.hypot(x-o.x,y-o.y); if(d<=Z && d>R_ARC1()+6) pts.push([x,y]); } }
      let lost=0; for(const [x,y] of pts){ const dc=Math.hypot(x-CX,y-CY), h=objectAt(x,y); if(dc>TABLE_R || dc<centreR() || (h && h.o!==o)) lost++; }
      return { type:o.type, lost:+(lost/pts.length).toFixed(3), n:pts.length, centreIn:Math.hypot(o.x-CX,o.y-CY) < zoneR(o.type) && o.type==='drums', clean:SEATS().every(q=>q.onDisc && !q.underChrome && !q.onAnother) }; }); }
  check('a play block tapped onto the first table a child sees takes the place where most of what a hand plays is its own: under a sixth of the harp\'s strings, the drum pads and the waterphone\'s rods answer for another block, and under a quarter of the theremin\'s wide glow (it was 36, 31, 34 and 32 per cent, and the dot in the middle sat inside the clap pad)',
    bay.harp.lost<0.16 && bay.drums.lost<0.16 && bay.water.lost<0.16 && bay.theremin.lost<0.24 && !bay.drums.centreIn && Object.values(bay).every(b=>b.clean && b.n>40), bay);

  // ---- 40. repair: no world under the way back from the planets --------------------------------------------------------------------------------
  await page.evaluate(()=>{ CLR(); undoStack.length=0; }); await tapType(page, 'spheres'); await page.waitForTimeout(300);
  const sky0 = await page.evaluate(()=>{ const b=sphBackBtn(); return { on:spheres.on, pill:b, under:spheres.bodies.filter(q=>!q.sun && q.x>b.x-q.r-4 && q.x<b.x+b.w+q.r+4 && q.y>b.y-q.r-4 && q.y<b.y+b.h+q.r+4).map(q=>q.n) }; });
  const sky1 = await page.evaluate(async()=>{ const b=sphBackBtn(), u=spheres.bodies.find(q=>!q.sun && CY+q.orbitR>b.y+8 && CY+q.orbitR<b.y+b.h-8); u.ph=Math.PI/2-TAU*spheres.t/u.yr; await WT(350);   // a world whose orbit crosses the pill, moved round to the bottom of its orbit
    window.HEARD=[]; const hb=window.holstBody; window.holstBody=function(b){ HEARD.push(b.n); return hb.apply(this, arguments); }; return { world:u.n, x:u.x, y:u.y, onPill:u.x>b.x && u.x<b.x+b.w && u.y>b.y && u.y<b.y+b.h }; });
  await page.touchscreen.tap(sky1.x, sky1.y); await page.waitForTimeout(250); const sky2 = await page.evaluate(()=>({ on:spheres.on, heard:HEARD.join() }));
  await page.touchscreen.tap(sky0.pill.x+26, sky0.pill.y+sky0.pill.h/2); await page.waitForTimeout(250); const sky3 = await page.evaluate(()=>({ on:spheres.on, n:objects.length }));
  check('no world begins under "Back to my blocks" (Uranus used to sit on it for the first minute of every visit); when one passes over it later, a touch on the world plays the world and the planets stay out, and a touch on the rest of the pill still goes back', sky0.on && !sky0.under.length && sky1.onPill && sky2.on && sky2.heard===sky1.world && !sky3.on && sky3.n===0, { start:sky0.under, world:sky1, afterWorld:sky2, afterPill:sky3 });

  // ---- 41. repair: a touch that changes nothing is no undo step, even when the page re-lays itself under it ------------------------------------
  await page.evaluate(()=>CLR()); await tapType(page, 'osc'); await page.waitForTimeout(100);
  const relay = await page.evaluate(async()=>{ undoStack.length=0; undoLook(); const before=JSON.stringify(sceneJSON()), o=objects[0], raw=()=>(o.x-CX)/TABLE_R, r0=raw(), gx=CX+TABLE_R*0.45, gy=CY+TABLE_R*0.35; let moved=0;
    FINGER('pointerdown',84,gx,gy); for(let i=0;i<40;i++){ resize(); if(raw()!==r0) moved++; if(i%8===7) await WT(15); } FINGER('pointerup',84,gx,gy); await WT(550);
    const out={ stack:undoStack.length, same:JSON.stringify(sceneJSON())===before, relaysThatMovedTheLastDigit:moved, lit:!$('undoChip').classList.contains('empty'), nx:sceneJSON().objects[0].nx };
    FINGER('pointerdown',84,gx,gy); FINGER('pointerup',84,gx,gy); await WT(550); out.afterTap=undoStack.length; return out; });
  check('a finger held on bare glass while the page re-lays itself forty times leaves no undo step and the undo button dark: where a block stands is kept to a millionth of the radius, so the last digit of a sum is not a change (one press of Undo used to undo nothing)', relay.stack===0 && relay.same && !relay.lit && relay.afterTap===0 && String(relay.nx).replace(/^-?\d+\.?/,'').length<=6, relay);
  await page.evaluate(()=>{ CLR(); undoStack.length=0; undoLook(); }); await fresh.context().close();
  }

  console.log(res.join('\n')); if(errors.length) console.log('page errors:', errors.slice(0,5));
  await browser.close(); process.exit(res.some(r=>r.startsWith('FAIL')) || errors.length ? 1 : 0);
})().catch(e=>{ console.error('CRASH', e); process.exit(2); });
