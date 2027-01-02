// Lumatable: the polish steps, checked on the real page with real touches. Step 1a, the ten bugs: a tray tap always lands on a free seat,
// a full table says so, planets are heard and have a way back, calibration has a way out, the real table's button column and its holds,
// a pinch cursor where the pinch lands, the two-finger grip, doodles and undo, one loudness for everything a hand plays, and no camera or
// microphone until the child asks. Step 1b, touch that lands where it is meant: a touch goes to the nearest block, nothing changes at finger-down,
// one tap tolerance, a tray tap lands the block where it works, a block with nothing to do says so, bare glass answers. Step 2, the child's header: five buttons
// and one door on every screen, Hush, Start again (empty, demo, surprise, six kept tables), Record with a card to play, keep and share, the door's sheet, a help
// that is a sheet of picture cards, a first screen for a child. Step 3a, the play shelf first: one tray with three shelves and a switch, buttons a finger can find, a table
// that never moves when the shelf changes, one name per block in two sets of words, numbers only while a block is touched; and seven repairs to step 1. Step 3b, one set
// of pictograms: the tray, the table and the printed sheets draw every block from one table inside one shape per family, the pictures on the table are the state, nothing
// is a font character and the typeface is in the file, a tile is still read by the camera, the real table draws a badge; and eight repairs to step 2. Step 4, rings and names a finger and an eye can use: blocks bigger while
// the table is empty, the ring drawn as the main control, touch bands that meet, labels in sentence case on a sheet of their own that never sit under anything, the value
// under a finger written large, dots for the faces, a little piano of finger-wide keys, a sequencer that opens, a harp string that answers a tap, a phone held sideways
// laid out at the sides, greys that can be read and a purple that stays apart from the green. Step 5a, motion on the table: a tapped block flies from its tray button and
// is not on the table until it lands, its level sweeps up, its line grows and its name fades in; a block held past the rim is already away and a put-away has a body and a way
// back; a face turns over; a line draws back and out; a bump flashes; a table changed wholesale goes and comes a few blocks at a time and an Undo flashes what it changed; a ring
// ticks at its end; the picture on a line stands still; the real table's labels face the nearest edge and its rings are eased; and four repairs to step 3. Step 5b, motion in the chrome, teaching on the table, and rest: shelves that
// cross-fade over a table that does not move, a pressed state on every button, sheets and cards that open and shut, a first screen that fades over a table waking block by block, a
// pendulum, a count-in and a record button that keep the table's time, a picture that rests, reduced motion that keeps what answers and drops what decorates, the three tricks shown
// on the first block by the ghost of a finger, a pinch answered where the hand is; and eight repairs to step 4 (sizes that follow the count, seats that work, the little piano). Step 6a,
// a demo that sings and a sound for every tap: a first table that is bright, two bars long and has every block heard at work, on five screens; every tray tap answered with
// sound; a second block of a kind that is not the first again; a green block alone that plays a note through itself and a tune block alone that plays itself; the dive under a
// held dot; a wobble that keeps the bar. Step 6b, my voice as a tune, things that survive a reload, and the roll-up: a block that listens while its middle is held and is then played
// like a tone (its ring, a tune block, the little piano, a marble), five faces, a sound and a record block's take that come back with the table; the ladder played rung by rung on
// three screens; and nine repairs to step 5 (a table that makes room, a line of four green blocks, the lesson beside the help, a held block that is no longer there, a piano that
// is whole, drum pads that go with the block). The repair step, what the acceptance testers sent back: a tray tap that lands where it works on every table (the table makes room
// by search) and never takes a tune from its tone, drums whole on a phone's first table and no name on their pads, a side tray that fades only when it slides, one word for a
// block in the manuals and on the cards and bodies named by their blocks, a block at the edge of the glass that keeps every control, a loop's ring that is its pitch (the bar's
// start is the steps block's), an emptied table that rests after reduced motion is switched on, a first table two bars long on a phone, a my voice block that says what to do,
// shows its listening clear of the finger, tells a drag from a hold and keeps the speakers down while a second one listens, and a lone tune's line mended by a tap on it.
// The finishing step: a table that comes back joined up as it was, a block that never slides in on another, seats found at once and a new block that lands on its sound, a take
// that keeps its beat at any pitch and has no hole in it as it turns, a loop that is not started again for a tremble, everything she sang in the take on a busy tablet, a table
// that rests under reduced motion from the start, cards that can be had, and manuals that say what is so. The stand-in microphone runs on the page's own clock.
// The sealing step: a long take whose ring does not stop the page and whose sound goes on in its bar while its pitch is made, fast strokes heard once, warp's speeds
// with every stroke in them, a tempo taken by everything at once, a sound of her own that keeps the beat and is itself from its first bar, links made only by a
// push, a tune block that slides straight in, a tap refused rather than a sound taken, a first bar as whole as the fifth with every loop on a sample, Play tapped
// twice, a first table that is not kept until it is hers, a table laid without a sound of its own, sentences beside their blocks, an old table as it was written,
// planets that are seen to go, and cards in the page's words.
// The wave step: a line drawn beside a tone or a wobble is that block's wave: twenty squiggles on a tablet and a phone, a band with real width on three screens, one
// wave whichever way it is drawn, swipes that still cut and drawn lines that never do, the flight, the label and the sound at once, one Undo, one more face that is
// never lost, a reload, a link, a scene block and My tables, one loudness, a drawn wobble, a tone that asks for it, a card in the help, the ghost that shows it, a pinch.
// The readouts step: every ring and curve says what is changing, what it is at with its unit, and what that means, in both sets of words, held against the sound's own values;
// a card clear of the finger, the header and the tray that keeps its size as the number runs; the same words for a twist, a pad, a face, a wheel and a hand in the air.
// The trays step: on ten screens and all three shelves, how big a block's tile, picture and name are, the clear glass between them, names whole and apart, a disc no smaller for
// it, a shelf that shows it runs on, a finger that takes the nearest tile wherever it lands, kinds that stand together, and a press that is seen at once.
//   node tests/ux.test.js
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
    const ac=(typeof audio!=='undefined' && audio && audio.ctx) || GUM.ac || (GUM.ac=new AudioContext()), o=ac.createOscillator(), d=ac.createMediaStreamDestination(); o.frequency.value=220; o.connect(d); o.start(); return d.stream; };   // made in the page's own audio context: one clock at both ends. (In a context of its own it fell behind on a busy machine, and the browser filled the stream with holes of 10 ms: a take came out stretched and off its note)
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
        underChrome:chrome.some(rc=>hit(o.x,o.y,R,rc)) || o.y+R>innerHeight || !!(o.lab && /g/.test(o.lab.why||'')),
        onAnother:objects.some(q=>q!==o && Math.hypot(q.x-o.x,q.y-o.y) < R+OUTER(q)) }; }); };
  /* the speakers: everything after the limiter, sample for sample. The loudest 400 ms, in dBFS */
  window.CAP=()=>{ const blocks=[]; const tap=pcmTap(audio.outEnd,(t0,d)=>blocks.push(new Float32Array(d))); return { stop(){ tap.stop(); let n=0; for(const b of blocks) n+=b.length; const a=new Float32Array(n); let k=0; for(const b of blocks){ a.set(b,k); k+=b.length; }
      const sr=audio.ctx.sampleRate, w=Math.floor(sr*0.4); let pk=0, best=0, acc=0; for(let i=0;i<a.length;i++){ const x=a[i]; if(Math.abs(x)>pk) pk=Math.abs(x); acc+=x*x; if(i>=w) acc-=a[i-w]*a[i-w]; if(i>=w-1 && acc>best) best=acc; }
      const db=x=>+(20*Math.log10(Math.max(1e-9,x))).toFixed(1); return { peak:db(pk), loud:db(Math.sqrt(best/w)) }; } }; };
  window.PLAYS={
    // a finger swept across every string in a third of a second
    harp: async o=>{ const st=harpStrings(o), m=s=>({ x:s.x1+(s.x2-s.x1)*0.5, y:s.y1+(s.y2-s.y1)*0.5 }), p0=m(st[0]), p1=m(st[st.length-1]), r=Math.hypot(p0.x-o.x,p0.y-o.y), a0=Math.atan2(p0.y-o.y,p0.x-o.x)-0.1; let a1=Math.atan2(p1.y-o.y,p1.x-o.x)+0.1; while(a1<a0) a1+=TAU;
      const t0=audio.ctx.currentTime, n=12; FINGER('pointerdown',31,o.x+Math.cos(a0)*r,o.y+Math.sin(a0)*r); for(let i=1;i<=n;i++){ await AT(t0+0.3*i/n); const t=a0+(a1-a0)*i/n; FINGER('pointermove',31,o.x+Math.cos(t)*r,o.y+Math.sin(t)*r); } FINGER('pointerup',31,o.x+Math.cos(a1)*r,o.y+Math.sin(a1)*r); await WT(1200); },
    // one marble flicked hard from the ring, straight across a harp's strings a third of the way out along them
    marbles: async o=>{ const h=spawn('harp', CX+TABLE_R*0.05, CY+TABLE_R*0.05); computePatch(); growSet(); await WT(350); const st=harpStrings(h), len=Math.hypot(st[0].x2-st[0].x1, st[0].y2-st[0].y1), a=Math.atan2(h.y-CY,h.x-CX), rho=R_ARC1()+6*S+len*0.35, px=h.x+Math.cos(a)*rho, py=h.y+Math.sin(a)*rho, ux=-Math.sin(a), uy=Math.cos(a);
      o.x=px-ux*TABLE_R*0.62; o.y=py-uy*TABLE_R*0.62; computePatch(); await WT(80); const r=(R_PAD0()+R_PAD1())/2, f0=st.map(s=>h.strFlash[s.k]||0); FINGER('pointerdown',32,o.x+ux*r,o.y+uy*r); FINGER('pointermove',32,o.x+ux*(r+140),o.y+uy*(r+140)); FINGER('pointerup',32,o.x+ux*(r+140),o.y+uy*(r+140)); await WT(1300);
      window.__gliss=st.filter((s,i)=>(h.strFlash[s.k]||0)>f0[i]).length; balls.length=0; destroyObject(h); },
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
  /* a my voice block has finished with its take: the last of what it heard reaches the page a moment after the finger has gone, later on a busy machine */
  window.KEPT=async o=>{ for(let i=0;i<400 && o.voxRec;i++) await WT(20); };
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
    const ctx = await browser.newContext(Object.assign(opts.desktop ? { viewport, userAgent:ua } : { viewport, hasTouch:true, isMobile:true, userAgent:ua||IPAD_UA }, opts.context||{}));   // opts.context: more for the browser (reduced motion)
    const page = await ctx.newPage(); page.on('pageerror', e=>errors.push('pageerror: '+e.message));
    await page.route('**/*', r=>{ const u=new URL(r.request().url());
      if(/mediapipe\/hands\/hands\.js$/.test(u.pathname)) return r.fulfill({ status:200, contentType:'application/javascript', body:HANDS_STUB });   // the hand tracker is fetched from a CDN: a stand-in that loads
      if(u.hostname!=='localhost') return r.abort(); const p=path.join(ROOT,u.pathname); if(!fs.existsSync(p)) return r.fulfill({status:404,body:''}); r.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(p)}); });
    await page.addInitScript(MEDIA);
    /* the checks play a table that has been played before: a block has been put on it and the three tricks have been shown (step 5b). Nothing breathes in the tray
       and no ghost of a finger is on the first block: what the older checks measure is the table itself. opts.fresh: a table nobody has ever touched */
    if(!opts.fresh) await page.addInitScript(()=>{ try{ localStorage.setItem('lumatable-taught', '1'); localStorage.setItem('lumatable-placed', '1'); localStorage.setItem('lumatable-drawn', '1'); }catch(e){} });   // (and a wave has been drawn beside a tone before: no tone is saying "Draw a wiggly line beside me" under its name)
    if(opts.seed) await page.addInitScript(sc=>{ try{ if(!sessionStorage.getItem('seeded')){ sessionStorage.setItem('seeded', '1'); localStorage.setItem('lumatable-scene', sc); } }catch(e){} }, opts.seed);   // opts.seed: a table this browser kept on an earlier visit
    await page.goto('http://localhost/prototype/index.html'); if(opts.before) await opts.before(page);
    if(opts.asleep){ await page.evaluate(HELP); return page; }   // opts.asleep: Switch on is left to the check
    if(opts.desktop) await page.click('#begin'); else await page.tap('#begin'); await page.waitForTimeout(500); await page.evaluate(HELP);
    return page;
  };
  const page = await open({ width:1180, height:820 });   // an iPad on its side
  const trayTap = async (p, sel, where)=>{ const b = await p.evaluate(([sel,where])=>{ const el=document.querySelector(sel); el.scrollIntoView({ block:'nearest', inline:'nearest' }); const r=el.getBoundingClientRect(), ic=el.querySelector('.chipico').getBoundingClientRect();   // a row that slides sideways on a phone is slid until the button shows
      return where==='label' ? { x:r.left+r.width/2, y:r.bottom-5 } : where==='top' ? { x:r.left+r.width/2, y:r.top+3 } : { x:ic.left+ic.width/2, y:ic.top+ic.height/2 }; }, [sel,where]); await p.touchscreen.tap(b.x, b.y); await p.waitForTimeout(60);
    await p.waitForFunction(()=>!objects.some(o=>o.fly), null, { timeout:4000 }).catch(()=>{}); };   // step 5a: a tapped block flies from its button for a third of a second, and is on the table (wired, heard) when it lands. The checks that tap the tray look once it has landed
  /* a sheet or a card that is opening has come to rest: nothing in it is moving or fading any more, and its box is where it was a moment ago. (The checks used to look 200 ms after the tap: on a busy machine the sheet was still on its way) */
  const still = (p, sel)=>p.waitForFunction(sel=>{ const e=document.querySelector(sel), r=e.getBoundingClientRect(), k=sel+[r.left,r.top,r.width,r.height].join(), same=window.__still===k; window.__still=k; return !e.hidden && same && !e.getAnimations({ subtree:true }).some(a=>a.playState==='running' && a.effect.getComputedTiming().endTime!==Infinity); }, sel, { polling:80, timeout:8000 });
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
  check('on a phone sixteen taps onto the first table (four blocks) leave an orderly table too: no block on another, off the disc or under the tray, and the table full before the sixteenth (it holds eight or more: fewer than it did, the price of blocks a finger can get hold of)', ph.n>=8 && ph.n<16 && ph.clean, ph);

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
    { const B=waveBand(o), x0=o.x-(B.r1+20), y0=o.y-(B.r0+30), p=[]; for(let i=0;i<=24;i++) p.push([x0+i*(B.r1+20)/12, y0+Math.sin(i/24*TAU*2)*16]); out.passFrom=Math.round(Math.hypot(x0-o.x, y0-o.y)); out.passNear=Math.round(B.r0+30-16); out.reach=Math.round(B.r1);
      await DRAG(21, p); await WT(450); }                                              // a wiggly swipe that begins out on the glass, beyond the tone's band, and passes right over the top of the block, inside the band
    out.passing={ face:o.option, stack:undoStack.length };
    await DRAG(21, wig(o.x+R*1.3, o.y)); await WT(450);                                 // a doodle that starts beside it
    out.beside={ face:o.option, drawn:o.option===OSC_DRAWN && !!o.customWave, stack:undoStack.length, label:readout(o)[0] };
    out.lit={ empty:$('undoChip').classList.contains('empty'), aria:$('undoChip').getAttribute('aria-disabled'), colour:getComputedStyle($('undoChip')).color };
    doUndo(); await WT(60); const b=objects.find(q=>q.type==='osc'); out.undone={ face:b.option, stack:undoStack.length, empty:$('undoChip').classList.contains('empty') }; return out; });
  check('a swipe that only passes an oscillator leaves its sound alone: begun beyond the band where a wave may start, it passes over the block well inside that band and changes nothing (a missed drag anywhere within 179 px used to rewrite the wave)', dood.passing.face===3 && dood.passing.stack===0 && dood.passFrom>dood.reach && dood.passNear<dood.reach, { passing:dood.passing, from:dood.passFrom, near:dood.passNear, bandEnds:dood.reach });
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
      return { x:b.x, y:b.y }; }, w); await page.touchscreen.tap(b.x, b.y); await page.waitForTimeout(w==='Sun' ? 8200 : w==='Mars' ? 9500 : 1700); }
  const plL = await page.evaluate(()=>CAPP.stop());
  check('planets opened from the demo and standing right beside its delay play straight to the centre', pl0.on && pl0.hop==='C' && pl0.beside<pl0.link, pl0);
  check('planets: Jupiter, Saturn, Mars and the Sun touched from the demo are heard, and tower over a table of blocks: their loudest 400 ms between -14.5 and -11 dBFS (from the demo it was digital silence; then it was levelled with the harp at -18, and Mars was no louder than the demo. tests/spheres.test.js holds each world to its own level)', plL.loud>=-14.5 && plL.loud<=-11, plL);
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
  loud.marbles = await five('marbles', true);   // a fresh pluck for every go: the page keeps each string's burst of noise for the visit, so one visit's strings are all loud or all soft together
  loud.marbles.strings = await page.evaluate(()=>__gliss);
  /* and the rim by itself: the same hard flick on a table with nothing else on it, sideways, so that the one thing heard is the tick where the marble first meets the rim */
  loud.rim = await page.evaluate(async()=>{ CLR(); await WT(400); const o=spawn('marbles', CX, CY-TABLE_R*0.45); computePatch(); await WT(500); const c=CAP(), r=(R_PAD0()+R_PAD1())/2; FINGER('pointerdown',32,o.x+r,o.y); FINGER('pointermove',32,o.x+r+140,o.y); FINGER('pointerup',32,o.x+r+140,o.y); await WT(700); const out=c.stop(); balls.length=0; destroyObject(o); return out; });
  loud.water = await five('water');
  const near = t=>Math.abs(loud[t].loud+18)<=2;
  check('harp: a finger swept across the strings at the default level has its loudest 400 ms within 2 dB of -18 dBFS (it was -33)', near('harp'), loud.harp);
  check('marbles: one marble flicked hard across a harp plays its strings at the harp\'s own level: the six it crosses have their loudest 400 ms within 5 dB of a finger\'s sweep across all eleven and no louder than that by 2 dB, averaged over five goes, a fresh pluck each time; the rim, by itself, only ticks, 20 dB and more under those strings and heard all the same (-40 dBFS or more at its peak). (A bounce off the rim had been brought up to -18 dBFS, as loud as the whole strummed harp: the harp was heard at the sides of the table)',
    loud.marbles.strings>=4 && loud.marbles.loud >= loud.harp.loud-5 && loud.marbles.loud <= loud.harp.loud+2 && loud.rim.loud <= loud.marbles.loud-20 && loud.rim.peak >= -40, { strings:loud.marbles.strings, across:loud.marbles, finger:loud.harp, rim:loud.rim });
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
  const ownIn = ()=>page.evaluate(async()=>{ CLR(); demoScene(); computePatch(); growSet(); await WT(700);   // at the size its blocks stand at, with its labels placed
    const band=(o,r0,r1)=>{ let n=0, mine=0; for(let a=0;a<360;a+=3) for(const f of [0.1,0.5,0.9]){ const r=r0+(r1-r0)*f, h=objectAt(o.x+Math.cos(a*Math.PI/180)*r, o.y+Math.sin(a*Math.PI/180)*r); n++; if(h && h.o===o) mine++; } return mine/n; };
    const per=objects.map(o=>({ t:o.type, ring:band(o,R_RING0(),R_RING1()), level:band(o,R_ARC0(),R_ARC1()), pads:o.type==='seq' ? band(o,R_PAD0(),R_PAD1()) : 1 }));
    let gap=1e9; for(let i=0;i<objects.length;i++) for(let j=i+1;j<objects.length;j++) gap=Math.min(gap, dist(objects[i],objects[j])-hitR(objects[i])-hitR(objects[j]));
    const under=objects.filter(o=>!o.lab || /b/.test(o.lab.why) || objects.some(q=>{ if(q===o) return false; const L=o.lab, nx=Math.max(L.x,Math.min(L.x+L.w,q.x)), ny=Math.max(L.y,Math.min(L.y+L.h,q.y)); return Math.hypot(q.x-nx,q.y-ny) < OUTER(q); })).map(o=>o.type);
    return { worst:Math.min(...per.map(p=>Math.min(p.ring,p.level,p.pads))), gap:Math.round(gap), under, patch:objects.map(o=>o.type+'>'+(o.hop==='C' ? 'C' : objects.find(q=>q.id===o.hop).type)).join(' ') }; });
  const PATCH='sampler>delay sampler>C osc>filter seq>osc filter>delay delay>C lfo>filter';
  const ownL = await ownIn();
  await page.setViewportSize({ width:820, height:1180 }); await page.waitForTimeout(300); const ownP = await ownIn();
  await page.setViewportSize({ width:1180, height:820 }); await page.waitForTimeout(300);
  check('in the first-load demo on an iPad every block answers for the whole of its own ring, level and pads: no touch zone is inside a neighbour\'s and no label is under a block (the oscillator used to answer for 65 % of its ring and 53 % of its level; a tap on it switched off a sequencer step)', ownL.worst===1 && ownL.gap>=0 && !ownL.under.length, ownL);
  check('the same holds with the iPad upright, and the demo is still the same patch: oscillator through filter and echo, sequencer on the oscillator, wobble on the filter, beat through the echo, bass straight in', ownP.worst===1 && ownP.gap>=0 && !ownP.under.length && ownL.patch===PATCH && ownP.patch===PATCH, ownP);

  const near = await page.evaluate(async()=>{ CLR(); await WT(500); const sep=Math.round(2.26*(R_RING0()+R_RING1())/2), a=spawn('osc',CX-150,CY-150), b=spawn('filter',CX-150+sep,CY-150); computePatch(); await WT(60);   // 2.26 ring radii apart (86 px at the old size): their rings interlock, and the filter is the newer
    const ring=(R_RING0()+R_RING1())/2, a0=a.angle, b0={ angle:b.angle, arc:b.arc }, out={ fromA:Math.round(ring), fromB:Math.round(sep-ring) };
    FINGER('pointerdown',41,a.x+ring,a.y); out.mine=(drags.get(41)||{}).obj===a; out.mode=(drags.get(41)||{}).mode;
    for(let i=1;i<=8;i++){ const t=(Math.PI/4)*i/8; FINGER('pointermove',41,a.x+Math.cos(t)*ring,a.y+Math.sin(t)*ring); }
    const seen=[], d0=window.drawObject; window.drawObject=o=>{ seen.push(o.id); return d0(o); }; await WT(350); window.drawObject=d0;
    FINGER('pointerup',41,a.x+Math.cos(Math.PI/4)*ring,a.y+Math.sin(Math.PI/4)*ring); await WT(40);
    out.turned=+(a.angle-a0).toFixed(2); out.other=b.angle===b0.angle && b.arc===b0.arc; out.onTop=seen.length>=2 && seen[seen.length-1]===a.id; return out; });
  check('where two blocks overlap a touch goes to the one whose centre it is nearer, not to the newer: a finger on the oscillator\'s ring, one ring radius from its centre and a quarter further from a newer filter, turns the oscillator an eighth of a turn and leaves the filter alone (the filter used to take it, and its level jumped)', near.mine && near.mode==='rotate' && Math.abs(near.turned-0.79)<0.05 && near.other, near);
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

  const idle = { line2:[], unbound:false }; for(const t of ['env','chance','warp','send']){ await page.evaluate(()=>CLR()); await tapIn(page, [t]); const r = await page.evaluate(()=>readout(objects[0]).join('\n')); idle.line2.push(r.split('\n')[1]); idle.unbound = idle.unbound || /unbound/.test(r); }   // one at a time: a chance block by itself plays a tune of its own, which an envelope or a warp beside it would work on
  await page.evaluate(()=>CLR()); await tapIn(page, ['filter']); idle.line2.push(await page.evaluate(()=>readout(objects[0])[1]));
  check('a green or purple block with nothing to work on says so in words under it (they used to read "unbound", or nothing); a purple one works on any sound, so that is what it asks for', idle.line2.join('|')==='Put me next to a sound|Put me next to a sound|Put me next to a sound|Put a green block on the table|Put me next to a sound' && !idle.unbound, idle.line2);
  await tapIn(page, ['osc']); const given = await page.evaluate(()=>NOW());
  await page.evaluate(()=>CLR()); await tapIn(page, ['seq']); const asked = await page.evaluate(()=>readout(objects[0])[1]); await tapIn(page, ['osc']); const given2 = await page.evaluate(()=>NOW());
  check('a yellow block tapped while a green or purple block is waiting takes the free seat beside it: the filter that said "Put me next to a sound" is playing the tone tapped next, and a tune block that said "Put me next to a sound" is playing the one tapped after it', given.patch==='filter>C osc>filter' && given.says.join('')==='' && given.clean && asked==='Put me next to a sound' && given2.patch==='seq>osc osc>C' && given2.says.join('')==='' && given2.clean, { filter:given.patch, seq:given2.patch });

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
  check('the play shelf is edged in its own warm yellow, not the more shelf\'s purple, and the more shelf\'s two rows carry their names: Sound and Pattern (the play tray had a title in the more tray\'s purple; the title is now the switch)', /255, 184, 77/.test(fin.playEdge) && /180, 140, 255/.test(fin.moreEdge) && fin.rowNames==='Sound|Pattern', { play:fin.playEdge, more:fin.moreEdge, rows:fin.rowNames });
  const colFit = await page.evaluate(async()=>{ CLR(); cam.on=true; cam.H=[1,0,0,0,1,0,0,0,1]; $('calChip').hidden=false; setTable(true); syncChips(); await WT(150);
    const over=[...document.querySelectorAll('header .chip')].filter(b=>getComputedStyle(b).display!=='none' && !b.hidden && b.scrollWidth>b.clientWidth).map(b=>b.id+' '+b.scrollWidth+'/'+b.clientWidth), cal=$('calChip').textContent, col=document.querySelector('header .chips').getBoundingClientRect();
    cam.on=false; cam.H=null; $('calChip').hidden=true; setTable(false); syncChips(); await WT(100); return { over, cal, fits:col.top>=0 && col.bottom<=innerHeight }; });
  check('on the real table no button\'s words run out of its pill: after calibration "refine" and "hold to recalibrate" stand on two lines (one line ran 90 px past the border)', !colFit.over.length && /refine/.test(colFit.cal) && /hold to recalibrate/.test(colFit.cal) && colFit.fits, colFit);
  const rowsOf = p=>p.evaluate(()=>{ const rows=r=>{ const k=[...r.children].filter(c=>c.tagName==='BUTTON' && !c.hidden), tops=[...new Set(k.map(c=>Math.round(c.getBoundingClientRect().top)))]; return tops.map(t=>k.filter(c=>Math.round(c.getBoundingClientRect().top)===t).length); };
    return { play:rows($('dock3').querySelector('.srow')), main:rows($('dock').querySelector('.srow')), more:[...$('dock2').querySelectorAll('.srow')].map(rows) }; });
  const rows = await rowsOf(phone2), even = r=>Math.max(...r)-Math.min(...r)<=1;
  check('on a phone the switch-on card keeps a margin of 16 px at each side (it was as wide as the screen), and every shelf of the tray breaks into rows of equal length: play two fours and a three (the hands switch takes the last place), blocks three fours with one kind to a row, and More\'s Sound two rows and its Pattern one, which slide sideways. No button stands alone on a last row (MORE stood by itself on a third)', phoneCard.left>=16 && phoneCard.right>=16 && rows.main.join()==='4,4,4' && rows.play.join()==='4,4,3' && rows.more.join('|')==='6,5|8', { card:phoneCard, rows });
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
  /* the tap is made with most of a bar still to go, so that the table can be looked at while it waits. (Tapped whenever the check came to it, one run in thirty fell in the last tenth of a second of a bar: the table was awake, and rightly, before it was looked at.) */
  await page.evaluate(async()=>{ for(;;){ const left=nextBarTime()-audio.ctx.currentTime; if(left>0.8 && left<1.6) return; await WT(20); } });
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
  const ink = i=>page.evaluate(i=>{ const cv=$('slots').children[i].firstElementChild, d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data; let gen=0, fx=0, ctl=0; for(let k=0;k<d.length;k+=4){ if(d[k+3]<200) continue; if(d[k]>230 && d[k+1]>150 && d[k+1]<210 && d[k+2]<120) gen++; if(d[k]<130 && d[k+1]>180 && d[k+2]>170) fx++; if(d[k]>150 && d[k]<215 && d[k+1]<175 && d[k+2]>215) ctl++; } return { gen, fx, ctl }; }, i);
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
    P('pointerdown'); await WT(350); window.MT={ filling:el.classList.contains('holding'), early:tables[0].objects.length }; await WT(550); MT.held=tables[0].objects.length; MT.ripe=el.classList.contains('ripe'); P('pointerup'); MT.kept=tables[0].objects.length; el.dispatchEvent(new MouseEvent('click',{ bubbles:true, detail:1 })); await WT(120);
    MT.after={ n:objects.length, card:!$('againCard').hidden, note:$('slotNote').textContent }; }, s0);
  const mt3 = await page.evaluate(()=>MT); mt3.ink = await ink(0);
  check('My tables: a tap on an empty place keeps the table there, and the place shows a small picture of it drawn from the saved table: yellow, green and purple blocks where they stand', mt0.ink.gen+mt0.ink.fx+mt0.ink.ctl===0 && /keep this table/.test(mt0.note) && mt1.kept===7 && mt1.stored===7 && mt1.card && mt1.n===7 && /Kept/.test(mt1.note) && mt1.ink.gen>60 && mt1.ink.fx>40 && mt1.ink.ctl>40, { empty:mt0, kept:mt1 });
  check('a tap on a kept table opens it, sounding, as one undo step (undo gives back the table that was there)', mt2.n===7 && mt2.types==='delay,filter,lfo,osc,sampler,sampler,seq' && mt2.card && mt2.stack===1 && mt2.sounding>=5 && mt2.undone==='reverb,sampler', mt2);
  check('press and hold a kept table to keep the table of the moment there instead: a bar fills while the finger is down and the place lights at 0.7 s, nothing is saved while the finger is down, the table is kept as the finger lifts, and letting go does not open it', mt3.filling && mt3.early===7 && mt3.held===7 && mt3.ripe && mt3.kept===2 && mt3.after.n===2 && mt3.after.card && /Kept/.test(mt3.after.note) && mt3.ink.ctl===0 && mt3.ink.gen>20, mt3);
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
  const rc4 = await page.evaluate(()=>({ playing:!!player.take, hushed:hush.on, waking:(()=>{ const x=(hush.wake-transport.anchor)/barDur(), ago=audio.ctx.currentTime-hush.wake; return Math.abs(x-Math.round(x))<0.02 && ago<0.6 && ago>-barDur()-0.2; })(), says:$('takePlay').textContent.trim() })); await page.evaluate(()=>hushSet(false));   // (the moment it chose is a bar line, whether that is still to come or has just gone by: a look 200 ms later sometimes found it gone)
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
  await page.evaluate(()=>{ CLR(); demoScene(); computePatch(); undoStack.length=0; }); await page.tap('#moreChip'); await page.waitForTimeout(340);   // (340 ms: the sheet slides in over 200 ms since step 5b, and at 200 ms it was now and then measured a pixel short of its place)
  const dz = await page.evaluate(()=>{ const s=$('sheet'), r=s.getBoundingClientRect(), vis=el=>!!el.offsetParent, ids=q=>[...q.querySelectorAll('button[id],input[id],.seg[id],.takes[id]')].map(e=>e.id);
    const groups=[], body=s.querySelector('.sheetBody'); let cur=null; for(const el of body.children){ if(el.tagName==='H3' || el.id==='realHead'){ cur={ name:el.textContent.trim(), ids:[] }; groups.push(cur); } else if(cur) cur.ids.push(...(el.id && /takes/.test(el.id) ? [el.id] : []), ...ids(el)); }
    const OLD=['bpmDn','bpmChip','bpmUp','keyChip','scaleChip','soundChip','swingChip','recChip','midiChip','syncChip','camChip','calChip','markChip','shareChip','undoChip','demoChip','clearChip','helpChip'];
    const ctl=[...s.querySelectorAll('button,input')].filter(vis);
    return { open:!s.hidden, docked:Math.round(r.right)===innerWidth && Math.round(r.top)===0 && Math.round(r.height)===innerHeight, w:Math.round(r.width), scrim:!$('scrim').hidden, groups, realShut:$('realBody').hidden && $('realHead').getAttribute('aria-expanded')==='false',
      once:OLD.filter(id=>document.querySelectorAll('#'+id).length!==1), small:ctl.filter(e=>e.getBoundingClientRect().height<44 || e.getBoundingClientRect().width<44).map(e=>e.id||e.textContent), expanded:$('moreChip').getAttribute('aria-expanded'),
      sentences:[...s.querySelectorAll('.row')].filter(vis).every(r=>r.querySelector('small') && r.querySelector('small').textContent.length>12), closeBox:Math.min($('sheetClose').getBoundingClientRect().width, $('sheetClose').getBoundingClientRect().height) }; });
  await page.tap('#realHead'); await page.waitForTimeout(150);
  const dz2 = await page.evaluate(()=>({ open:!$('realBody').hidden, expanded:$('realHead').getAttribute('aria-expanded'), seen:['camChip','markChip','syncChip'].every(id=>{ const r=$(id).getBoundingClientRect(); return $(id).offsetParent && r.top>=0 && r.bottom<=innerHeight; }), cal:$('calChip').hidden, midi:$('midiRow').hidden })); await page.tap('#realHead');
  check('More opens a sheet docked at the side, with a scrim behind, in three groups. Music: tempo minus and plus, key, scale, swing, sound, volume and words. Keep: the recordings and the link. Real table: camera, calibrate, markers, cards, sync and MIDI, shut until its heading is tapped. Every button of the old header is still there, once, and every control in the sheet is at least 44 px',
    dz.open && dz.docked && dz.w<=460 && dz.scrim && dz.expanded==='true' && dz.groups.map(g=>g.name).join('|')==='Music|Keep|Real table' && dz.groups[0].ids.join()==='bpmDn,bpmChip,bpmUp,keyChip,scaleChip,swingChip,soundChip,volRange,wordsSeg' && dz.groups[1].ids.join()==='takes,shareChip'
    && dz.groups[2].ids.join()==='camChip,calChip,markChip,cardChip,syncChip,midiChip' && dz.realShut && !dz.once.length && !dz.small.length && dz.sentences && dz.closeBox>=44 && dz2.open && dz2.expanded==='true' && dz2.seen && dz2.cal, { dz, dz2 });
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
  await page.evaluate(()=>{ CLR(); demoScene(); computePatch(); }); await page.tap('#helpChip'); await still(page, '#hint');
  const OLD_START = ["Tap a block in the tray.","It hops onto the circle and starts to sing.","Pull it off the circle to put it away.","When the circle is full the tray shakes its head.","Pull a block off to make room.","Yellow blocks make sound.","Green blocks change sound.","Put one near a yellow block.","Purple blocks boss other blocks.","Put one right next to a block.","Tap a green or purple block and it hops in next to a block it can help.","If there is nothing for it to do, it tells you what it wants.","Drag it and a dotted circle shows how far it can reach.","Turn the inside ring.","That is the big control, like how high the note is.","Slide the outside curve.","That is the small control, like how loud.","Nothing jumps when you touch it: it moves with your finger from where it is.","Tap the middle.","It flips to a new face: a new sound, a new pattern.","Two fingers work too.","Hold a block with one finger, put another beside it, and twist: it turns, like a real block.","Spread your fingers and it gets louder.","Went too far?","Undo takes back your last tap, turn or slide, one at a time.","It brings back a block you pulled off, too.","A line means the sound goes this way.","It wiggles when sound is flowing.","Swipe across a line to cut it.","Tap the line (anywhere along it) to mend it.","Push two blocks together until they bump.","Now they are joined with a red line and they stay joined, even if you drag them far apart.","Bump them again to let go.","Poke the empty glass.","It answers with a ring and a little tick.","Tap the pads around a tune block to make a tune.","Pull a pad out for a higher note: you hear each note as you pull.","Push two tone blocks together.","They tickle each other.","Put your finger right beside a tone block and draw a wiggly line.","The wiggle becomes its sound.","Tap the little keys button beside a tone block.","Or play the A to L keys.","A record block listens for a few bars, then plays it back, round and round.","A voice block hears you: tap it once to let it listen.","Put a warp block (it is under More) next to the voice block.","Turn it up for a chipmunk, down for a monster, tap it round to REVERSE for backwards talking, STUTTER for a stammer, FREEZE to hold a note for ever.","It works while you sing.","A tune block next to the voice block chops your voice into a tune: pull its pads out for higher notes.","An envelope block makes each word go pluck or swell.","An express block adds a wobble, a shine, a flutter or a scoop.","Tap the song block.","The edge of the circle becomes your song: intro, verse, chorus and so on, all the way round.","That is about three minutes.","Tap a record block while the table is playing.","It listens for a few bars, then a wobbly blob pops out next to it.","That blob is your recording.","Drag the blob to the edge and let go.","It sticks to the song there.","Put the next blob before it, after it, or on top of it.","Press ▶ in the middle to hear your song.","■ goes back to the start.","The little arrow saves the whole song as a music file.","Record the drums first.","Then press ▶ and record the bass over the top.","The song never records itself, so nothing doubles up.","The edge has four tracks, so four blobs can play at once.","Pull the little handle at the end of a blob along the edge to make it longer: it plays round and round to fill the space, so a short drum loop can run through the chorus or the whole song.","Turn the song block's ring to play just one part round and round.","Tap a blob to hear it on its own.","Drag a blob off the circle to throw it away."];
  const hp = await page.evaluate(OLD=>{ const h=$('hint'), r=h.getBoundingClientRect(), read=(()=>{ const c=h.cloneNode(true); for(const s of c.querySelectorAll('svg.gi')) s.replaceWith({ play:'\u25b6', stop:'\u25a0' }[s.getAttribute('aria-label')]||''); return c.textContent; })(),   // the play and stop signs in a sentence are drawn (step 3b): each is read here as the sign it stands for
    txt=read.replace(/\s+/g,' '), cards=[...h.querySelectorAll('.page[data-page="start"] .hcard')];
    const words=el=>{ const c=el.cloneNode(true); for(const s of c.querySelectorAll('svg')) s.remove(); return c.textContent.trim().split(/\s+/).length; };
    return { open:!h.hidden, docked:Math.round(r.right)===innerWidth && Math.round(r.top)===0 && Math.round(r.height)===innerHeight && r.left>innerWidth/2, scrim:!$('scrim').hidden, tabs:[...h.querySelectorAll('.tab')].map(t=>t.dataset.page+':'+t.textContent).join(' '),
      tabH:Math.min(...[...h.querySelectorAll('.tab')].map(t=>t.getBoundingClientRect().height)), tabRows:new Set([...h.querySelectorAll('.tab')].map(t=>Math.round(t.getBoundingClientRect().top))).size, close:[$('hintClose').getBoundingClientRect().width, $('hintClose').getBoundingClientRect().height],
      cards:cards.map(c=>c.querySelector('h3').textContent+':'+words(c)+':'+c.querySelector('svg.pic').children.length), pics:cards.every(c=>{ const p=c.querySelector('svg.pic').getBoundingClientRect(); return p.width>=100 && p.height>=70; }), allSeen:cards.length>=6 && cards[5].getBoundingClientRect().bottom<=innerHeight, more:cards.length>6 && cards[6].getBoundingClientRect().top<innerHeight && $('hint').querySelector('.sheetBody').scrollHeight>$('hint').querySelector('.sheetBody').clientHeight,
      lost:OLD.filter(s=>!txt.includes(s)), heads:[...h.querySelectorAll('.page')].map(p=>p.dataset.page+':'+[...p.querySelectorAll('h3')].map(x=>x.textContent).slice(0,3).join('/')), startOn:!h.querySelector('.page[data-page="start"]').hidden, under:/under the tray/.test(txt) }; }, OLD_START);
  const cardOK = hp.cards.length===7 && hp.cards.every(c=>{ const [, n, shapes]=c.split(':'); return +n<40 && +shapes>=5; }) && hp.cards.map(c=>c.split(':')[0]).join('|')==='Make a sound|Colours|Three tricks|Lines|Put away|Undo|Draw a sound';
  check('Help opens as a sheet docked at the side of the table with a scrim behind it, on six picture cards: make a sound, colours, three tricks, lines, put away, undo. Each has a drawn picture and under 40 words, and on a tablet all six are on the screen at once (Start was 611 words with no picture, in a box over the table); a seventh, draw a sound, follows them, its top showing at the foot of the sheet, which scrolls', hp.open && hp.docked && hp.scrim && hp.startOn && cardOK && hp.pics && hp.allSeen && hp.more, { cards:hp.cards, docked:hp.docked, allSeen:hp.allSeen, more:hp.more });
  check('every one of the '+OLD_START.length+' sentences of the old Start page is still in the help, each block now called by the one name the tray gives it (tone, tune, record, voice); Little tricks and Make a real song have tabs of their own, and Grown-ups stays', OLD_START.length===71 && !hp.lost.length && hp.tabs==='start:Start tricks:Tricks song:Song play:Play grown:Grown-ups' && /tricks:.*Little tricks/.test(hp.heads.join(' ')) && /song:Make a real song/.test(hp.heads.join(' ')) && !hp.under, { lost:hp.lost, heads:hp.heads });
  check('the help\'s tabs and its close button are finger-sized: tabs 44 px tall in one row, the cross 44 by 44 (they were 28 px and 29 by 30)', hp.tabH>=44 && hp.tabRows===1 && hp.close[0]>=44 && hp.close[1]>=44, { tabH:hp.tabH, rows:hp.tabRows, close:hp.close });
  await page.tap('#hint .tab[data-page="grown"]'); await still(page, '#hint');
  const sc = await page.evaluate(async()=>{ const h=$('hint'), b=h.querySelector('.sheetBody'), fade=()=>+getComputedStyle(h.querySelector('.sheetFade')).opacity, out={ page:[...h.querySelectorAll('.page')].filter(p=>!p.hidden).map(p=>p.dataset.page).join(), long:b.scrollHeight>b.clientHeight*1.5, cueTop:h.classList.contains('more') };
    const rest=async()=>{ await WT(120); for(let i=0;i<100 && h.getAnimations({ subtree:true }).some(a=>a.playState==='running' && a.effect.getComputedTiming().endTime!==Infinity);i++) await WT(40); };
    await rest(); out.fadeTop=fade(); b.scrollTop=b.scrollHeight; for(let i=0;i<100 && h.classList.contains('more');i++) await WT(20); await rest(); out.cueEnd=h.classList.contains('more'); out.fadeEnd=fade(); return out; });
  check('a page of the help that is longer than the screen shows it: the bottom fades under a small arrow until the end is reached', sc.page==='grown' && sc.long && sc.cueTop && sc.fadeTop>0.9 && !sc.cueEnd && sc.fadeEnd<0.1, sc);
  await page.touchscreen.tap(250, 420); await page.waitForTimeout(150); const cl1 = await page.evaluate(()=>({ shut:$('hint').hidden, scrim:$('scrim').hidden, n:objects.length }));
  await page.tap('#helpChip'); await page.waitForTimeout(100); await page.keyboard.press('Escape'); await page.waitForTimeout(100); const cl2 = await page.evaluate(()=>$('hint').hidden);
  await page.tap('#helpChip'); await page.waitForTimeout(100); await page.tap('#hintClose'); await page.waitForTimeout(100); const cl3 = await page.evaluate(()=>$('hint').hidden);
  check('the help closes on a tap outside it (which changes nothing on the table), on Escape and on its cross (it used to stay open for both of the first two)', cl1.shut && cl1.scrim && cl1.n===7 && cl2 && cl3, { cl1, cl2, cl3 });
  await fone.evaluate(()=>{ CLR(); demoScene(); computePatch(); }); await fone.tap('#helpChip'); await still(fone, '#hint');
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
    const o=spawn('osc',CX,CY+TABLE_R*0.45); computePatch(); await WT(60); const pb=pianoBtn(o); out.pianoWas=!!o.piano; await tap(pb.x+12, pb.y+15); out.pianoNear=!!o.piano; await tap(pb.x, pb.y); out.pianoShut=!o.piano;   // the button stands on the block's outer side now: under this one
    const a0=o.arc, cy=o.y+(R_ARC0()+R_ARC1())/2, cx=o.x+(R_ARC0()+R_ARC1())*0.36; FINGER('pointerdown',72,cx,cy-(R_ARC0()+R_ARC1())*0.2); out.curve=(drags.get(72)||{}).mode; out.fromBtn=+Math.hypot(cx-pb.x, cy-(R_ARC0()+R_ARC1())*0.2-pb.y).toFixed(1); FINGER('pointerup',72,cx,cy-(R_ARC0()+R_ARC1())*0.2); await WT(40); out.pianoStill=!o.piano && o.arc===a0; CLR(); return out; });
  check('on a phone the song\'s stop, play and save are 48 px apart and each answers a finger 20 px off its middle (stop and save were 19 px circles 22 px from play: one fingertip covered all three); the little piano\'s button answers 19 px off its middle too, and does not take touches meant for the level curve beside it',
    tg.gap>=48 && tg.playOffCentre && tg.stopOffCentre && !tg.between && tg.pianoWas===false && tg.pianoNear && tg.pianoShut && tg.curve==='arc' && tg.fromBtn<60 && tg.pianoStill, tg);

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
  check('on the real table a pinch on Hush hushes it, and a pinch on More opens what is left behind the door as a small panel beside the column, with nothing dimming the table: bounce, sound, volume, words, the link, and under Real table markers, cards and sync (sound and sync could not be reached from the table before)',
    rt.hushed && rt.unhushed && rt.panel.open && rt.panel.beside && rt.panel.scrim==='none' && rt.panel.onDisc && rt.rows==='Bounce|Sound|Volume|Words|This table as a link|Markers|Cards|Sync' && rt.sound && rt.sync.panel && rt.sync.sheet && rt.help==='none', rt);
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
      narrow:btns.filter(b=>box(b).w<64).map(b=>(b.dataset.type||b.id)+':'+box(b).w), icons:[...new Set(btns.filter(b=>b.dataset.type).map(b=>parseFloat(getComputedStyle(b.querySelector('.chipico')).width)))].join(), iconsTall:[...new Set(btns.filter(b=>b.dataset.type).map(b=>parseFloat(getComputedStyle(b.querySelector('.chipico')).height)))].join(),   /* (as they are laid out: the one that breathes for the lesson is a little bigger at the top of its breath) */
      labelPx:[...new Set(btns.map(b=>getComputedStyle(b.querySelector('.nm')).fontSize))].join(), dim:btns.filter(b=>getComputedStyle(b.querySelector('.nm')).color!==full).length,
      table:[CX,CY,TABLE_R].map(v=>v.toFixed(2)).join(), blocks:objects.map(o=>o.x.toFixed(2)+','+o.y.toFixed(2)).join(' ') }; };
  const press = (p, sel)=>p.TOUCH ? p.tap(sel) : p.click(sel);
  const walk = async p=>{ const out=[]; for(const id of ['playBtn','blocksBtn','advBtn']){ await press(p, '#'+id); await p.waitForTimeout(260); await p.waitForFunction(id=>{ const b=document.getElementById(id), t=getComputedStyle(b).transform; return !b.classList.contains('press') && (t==='none' || new DOMMatrix(t).a>0.9999); }, id, { timeout:4000 }).catch(()=>{});   /* (step 5b: the switch's button gives under the tap and springs back over a quarter of a second: it is measured once it has, however slowly this machine draws) */ out.push(await p.evaluate(TRAY_NOW)); } return out; };

  // ---- 28. three shelves and one switch; the first run opens on Play ---------------------------------------------------------------------
  const fresh = await open({ width:1180, height:820 }); fresh.TOUCH = true;   // a device that has never seen the page
  const first = await fresh.evaluate(TRAY_NOW), all = await fresh.evaluate(()=>{ const t=[...document.querySelectorAll('.spawn[data-type]')].map(b=>b.dataset.type); return { n:t.length, once:new Set(t).size, missing:Object.keys(FAMILY).filter(k=>!t.includes(k)), rows:[...document.querySelectorAll('#dock2 .lbl')].map(l=>l.textContent+':'+[...l.nextElementSibling.children].filter(c=>c.tagName==='BUTTON').length).join('|'), old:['playBack','advBack'].filter(id=>$(id)).length }; });
  const three = await walk(fresh);
  check('the very first time, the tray opens on the play shelf: drums, beats, harp, note wheel, marbles, planets, waterphone, theremin, hum, my voice, then the hands in the air switch (the play tray was the seventeenth button of the first tray, behind a dashed plus)', first.shelf==='play' && first.shown==='dock3' && first.swOn==='playBtn' && first.order==='drums,beat,harp,wheel,marbles,spheres,water,theremin,hum,vox,handsBtn', { shelf:first.shelf, shown:first.shown, order:first.order });
  check('one switch of three (Play, Blocks, More) chooses the shelf, each part at least 48 px, the lit one the shelf that shows. Blocks is loops, tone, voice, record, then filter, echo, room, growl, then tune, song, wobble, speed; More is two named rows, Sound with eleven blocks and Pattern with seven and import',
    first.swWords==='Play|Blocks|More' && three.every(t=>t.swSmall===0 && t.swSeen) && three.map(t=>t.shelf+':'+t.shown+':'+t.swOn).join(' ')==='play:dock3:playBtn blocks:dock:blocksBtn more:dock2:advBtn' && three[1].order==='sampler,osc,mic,rec,filter,delay,reverb,dist,seq,song,lfo,tempo'
    && three[2].order==='chorus,crush,mod,key,tune,env,xpress,warp,send,space,master,steps,euclid,chance,chain,scene,motion,stems,importBtn' && all.rows==='Sound:11|Pattern:8', { words:first.swWords, shelves:three.map(t=>t.order), rows:all.rows });
  check('nothing has left the tray: all forty-two kinds of block are on a shelf, each once, and the two back buttons have gone because the switch is the way back', all.n===42 && all.once===42 && !all.missing.length && all.old===0, all);
  await fresh.reload(); await fresh.tap('#begin'); await fresh.waitForTimeout(500); await fresh.evaluate(HELP);
  const again = await fresh.evaluate(TRAY_NOW); await fresh.tap('#blocksBtn'); await fresh.waitForTimeout(120); await fresh.reload(); await fresh.tap('#begin'); await fresh.waitForTimeout(500); await fresh.evaluate(HELP);
  const again2 = await fresh.evaluate(TRAY_NOW);
  check('the tray remembers the shelf it was left on: after a reload it opens on More, and left on Blocks it opens on Blocks', again.shelf==='more' && again.shown==='dock2' && again2.shelf==='blocks' && again2.shown==='dock', { first:again.shelf, second:again2.shelf });

  // ---- 29. buttons a finger can find: 64 px or more, one size of picture to a shelf, a name in 12 or 13 px at full brightness (the trays step has the rest) --
  const fone3 = await open({ width:390, height:844 }, PHONE_UA); fone3.TOUCH = true;
  const desk3 = await open({ width:1440, height:900 }, DESK_UA, { desktop:true });
  const sizes = { 'tablet on its side':await walk(fresh) }; await fresh.setViewportSize({ width:820, height:1180 }); await fresh.waitForTimeout(250); sizes['tablet upright'] = await walk(fresh);
  sizes.phone = await walk(fone3); sizes.desktop = await walk(desk3);
  const sizeBad = Object.entries(sizes).flatMap(([k,v])=>v.filter(t=>t.narrow.length || !(+t.icons>=(k==='phone' ? 52 : 56)) || t.iconsTall!==t.icons || t.labelPx!==(k==='phone' ? '12px' : '13px') || t.dim || t.swSmall || !t.swSeen).map(t=>({ on:k, shelf:t.shelf, narrow:t.narrow, icons:t.icons+'x'+t.iconsTall, label:t.labelPx, dim:t.dim })));
  check('every button on every shelf is at least 64 px wide, with a picture of 56 px or more (52 on a phone), one size to a shelf, and its name under it in 13 px type (12 on a phone) at the full text colour, on a tablet either way up, a phone and a desktop (they were 38 to 51 px wide with 26 px pictures and 8.5 px names in dim grey)', !sizeBad.length && Object.values(sizes).every(v=>v.length===3), sizeBad.length ? sizeBad : Object.entries(sizes).map(([k,v])=>k+' '+v[0].at+(v[0].side ? ' side' : ' bottom')).join(', '));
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
  check('with hands in the air switched on, the conductor and the air knob stand after the switch and land on the table at a tap; switched off, they step back. The table does not move for either', hd0.order==='drums,beat,harp,wheel,marbles,spheres,water,theremin,hum,vox,handsBtn' && hd1.order==='drums,beat,harp,wheel,marbles,spheres,water,theremin,hum,vox,handsBtn,conduct,air' && !hd1.narrow.length && hdN.got==='conduct,air' && hdN.clean && hdN.mode==='mirror' && hdN.label==='Hands are on'
    && hd2.order===hd0.order && hd1.table===hd0.table && hd2.table===hd0.table && hd1.blocks===hd0.blocks && hd1.sw===hd0.sw, { off:hd0.order, on:hd1.order, placed:hdN, table:[hd0.table, hd1.table, hd2.table] });

  // ---- 32. one name per block, from the tray to the table, in both sets of words ----------------------------------------------------------
  const WORDS_OF = w=>{ CLR(); const was=sceneJSON(); setWords(w, false); const types=[...document.querySelectorAll('.spawn[data-type]')].map(b=>b.dataset.type), bad=[], twice=[], demo=[];
    for(const t of types){ const nm=(NAMES[t]||{})[w], lab=document.querySelector('.spawn[data-type="'+t+'"] .nm').textContent; if(!nm || lab!==nm.charAt(0).toUpperCase()+nm.slice(1)) bad.push(t+' in the tray: '+lab);
      CLR(); const o=spawn(t, CX, CY-TABLE_R*0.4); computePatch();
      for(let f=0; f<nOptions(t); f++){ setOption(o, f); const l1=readout(o)[0], parts=l1.split(' · '); if(parts[0]!==String(nm).charAt(0).toUpperCase()+String(nm).slice(1)) bad.push(t+' on the table: '+l1); if(parts.length>1 && parts[1].toUpperCase()===parts[0].toUpperCase()) twice.push(l1); } }
    CLR(); const q=spawn('seq', CX, CY-TABLE_R*0.4), e=spawn('chance', CX+TABLE_R*0.5, CY+TABLE_R*0.4); computePatch(); const says=[wants(q), wants(e)]; CLR(); demoScene(); computePatch(); demo.push(...objects.map(o=>readout(o)[0])); CLR(); sceneSwap(was);   // flipping the key, tuning and tempo blocks through their faces changed the scale and the speed: put them back
    const help=$('hint').textContent.replace(/\s+/g,' '); return { bad, twice, says, demo:demo.join('|'), help:[/Tap the pads around an? \w+ block/.exec(help)[0], /right beside an? \w+ block/.exec(help)[0], /An? \w+ block hears you/.exec(help)[0]], names:Object.fromEntries(types.map(t=>[t,(NAMES[t]||{})[w]])) }; };
  const simple = await page.evaluate(WORDS_OF, 'simple'), synth = await page.evaluate(WORDS_OF, 'synth'); await page.evaluate(()=>setWords('simple', false));
  const SIMPLE = { osc:'tone', sampler:'loops', rec:'record', mic:'voice', song:'song', seq:'tune', filter:'filter', delay:'echo', dist:'growl', reverb:'room', chorus:'shimmer', crush:'robot', mod:'ring', lfo:'wobble', tempo:'speed', drums:'drums', beat:'beats', harp:'harp', wheel:'note wheel', marbles:'marbles', spheres:'planets', water:'waterphone', theremin:'theremin', hum:'hum' };
  check('every block has one name, the same in the tray and under the block on the table, whichever face it shows: all forty-two kinds, every face, in simple words (seven names used to change on the way: REC landed as RECORD, DRIVE as DIRT, VERB as REVERB, CHORUS as MOD, SEQ as SEQUENCER, TEMPO as CLOCK, STEPS as WALK)', !simple.bad.length && Object.keys(simple.names).length===42, simple.bad.slice(0,6));
  check('the simple names are a child\'s: tone, loops, record, voice, song, tune, filter, echo, growl, room, shimmer, robot, ring, wobble, speed, and drums, harp, marbles, planets, waterphone, theremin, hum; the demo reads Loops, Tone, Tune, Filter, Echo, Wobble', Object.entries(SIMPLE).every(([t,n])=>simple.names[t]===n) && simple.demo==='Loops · beat|Loops · bass|Tone · saw|Tune · A|Filter · low|Echo · 1/8·|Wobble · sine · in time', { demo:simple.demo });
  check('Words, behind the door, changes the whole set at once: in Synth words the tray and the table both say osc, mic, rec, seq, delay, reverb, drive, chorus, crush, mod, LFO, tempo, with the faces a synthesiser gives them', !synth.bad.length && ['osc','mic','rec','seq','delay','reverb','drive','chorus','crush','mod','LFO','tempo','air drums'].join()===['osc','mic','rec','seq','delay','reverb','dist','chorus','crush','mod','lfo','tempo','drums'].map(t=>synth.names[t]).join() && synth.demo==='Loops · beat|Loops · bass|Osc · saw|Seq · A|Filter · LP|Delay · 1/8·|LFO · sin · sync', { bad:synth.bad.slice(0,6), demo:synth.demo });
  check('no label says the same word twice (it was CRUSH · CRUSH and HARP · HARP; it is Robot and Harp), in either set of words', !simple.twice.length && !synth.twice.length, { simple:simple.twice, synth:synth.twice });
  check('what a waiting block says is the same in both sets of words, and the help uses the right article with either name', simple.says.join('|')==='Put me next to a sound|Put me next to a sound' && synth.says.join('|')==='Put me next to a sound|Put me next to a sound'
    && simple.help.join('|')==='Tap the pads around a tune block|right beside a tone block|A voice block hears you' && synth.help.join('|')==='Tap the pads around a seq block|right beside an osc block|A mic block hears you', { simple:[simple.says, simple.help], synth:[synth.says, synth.help] });

  // ---- 33. the numbers under a block show while it is touched ------------------------------------------------------------------------------
  const nums = await page.evaluate(async()=>{ setWords('simple', false); CLR(); const o=spawn('osc', CX, CY+TABLE_R*0.45); computePatch(); await WT(400);
    const ink=()=>{ const L=o.lab, d=wg.getImageData(Math.round((L.x-20)*WDPR), Math.round((L.y+labPx1()+2)*WDPR), Math.round((L.w+60)*WDPR), Math.round((labPx2()+2)*WDPR)).data; let n=0; for(let i=3;i<d.length;i+=4) if(d[i]>150) n++; return n; };   // the line under the name, on the sheet of words
    const out={ line:readout(o).join(' / '), rest:[numsShown(o), ink()] }, r=(R_RING0()+R_RING1())/2;
    FINGER('pointerdown',81,o.x+r,o.y); await WT(350); out.held=[numsShown(o), ink()]; FINGER('pointermove',81,o.x+r*Math.cos(0.3),o.y+r*Math.sin(0.3)); FINGER('pointerup',81,o.x+r*Math.cos(0.3),o.y+r*Math.sin(0.3)); await WT(900); out.justAfter=[numsShown(o), ink()];
    await WT(1700); out.later=[numsShown(o), ink()]; setWords('synth', false); await WT(350); out.synth=[numsShown(o), ink()]; setWords('simple', false);
    CLR(); const f=spawn('filter', CX, CY+TABLE_R*0.45); computePatch(); await WT(350); out.asking=[readout(f)[1], !!wants(f)]; const r2=spawn('rec', CX-TABLE_R*0.5, CY); r2.recState='recording'; out.news=numsShown(r2); CLR(); return out; });
  check('in simple words a block at rest shows its name and its face and no numbers; the numbers come up under it while a finger is on it and stay two seconds after it lifts. In Synth words they are always there. A block that is asking for something, or recording, always says so',
    nums.line==='Tone · sine / '+nums.line.split(' / ')[1] && /Hz/.test(nums.line) && !nums.rest[0] && nums.held[0] && nums.justAfter[0] && !nums.later[0] && nums.synth[0] && nums.held[1]>nums.rest[1]+8 && nums.justAfter[1]>nums.rest[1]+8 && nums.later[1]<=nums.rest[1]+3 && nums.synth[1]>nums.rest[1]+8 && nums.asking[0]==='Put me next to a sound' && nums.asking[1] && nums.news, nums);

  // ---- 34. a row that slides ---------------------------------------------------------------------------------------------------------------
  const slide = await fone3.evaluate(async()=>{ CLR(); setShelf('more'); await WT(150); const row=document.querySelector('#dock2 .srow'), el=row.querySelector('.spawn[data-type="chorus"]'), r=el.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+20, out={ slides:row.classList.contains('scrolls') && row.scrollWidth>row.clientWidth+20, pan:getComputedStyle(el).touchAction, half:+((row.clientWidth/r.width)%1).toFixed(2) };
    const P=(type,x,y)=>el.dispatchEvent(new PointerEvent(type,{ clientX:x, clientY:y, pointerId:82, pointerType:'touch', bubbles:true, isPrimary:true }));
    P('pointerdown',x,y); for(let i=1;i<=5;i++) P('pointermove',x-12*i,y+i); out.sideways={ n:objects.length, carried:carried.size }; P('pointercancel',x-60,y+5); await WT(60); out.cancelled=objects.length;   // the browser takes a sideways finger for its own (the row slides) and tells the page so
    P('pointerdown',x,y); const ty=CY+TABLE_R*0.3+70; for(let i=1;i<=12;i++){ P('pointermove',x+(CX-x)*(i/12)**2,y+(ty-y)*i/12); await WT(4); } out.carrying=carried.size; P('pointerup',CX,ty); await WT(60);
    out.dropped=objects.length===1 && Math.round(Math.hypot(objects[0].x-CX, objects[0].y-(ty-70))); row.scrollLeft=row.scrollWidth; await WT(120); out.atEnd=row.classList.contains('end'); row.scrollLeft=0; CLR(); setShelf('play'); return out; });
  check('on a phone More\'s two groups slide sideways, with part of a button showing at the end to say so; a finger going sideways along the row slides it and carries nothing out, and a finger going up carries the block onto the table as before', slide.slides && slide.pan==='pan-x' && slide.half>0.3 && slide.half<0.7 && slide.sideways.n===0 && slide.sideways.carried===0 && slide.cancelled===0 && slide.carrying===1 && slide.dropped===0 && slide.atEnd, slide);
  await fone3.context().close(); await desk3.context().close();

  // ---- 35. repair: a phone on its side takes blocks ----------------------------------------------------------------------------------------
  const land2 = await open({ width:844, height:390 }, PHONE_UA); const lying = [];
  for(const [w,h] of [[844,390],[844,340],[667,375]]){ await land2.setViewportSize({ width:w, height:h }); await land2.waitForTimeout(250);
    const types = await land2.evaluate(()=>[...document.querySelectorAll('.spawn[data-type]')].filter(b=>!b.hidden).map(b=>b.dataset.type)), bad=[];
    for(const t of types){ await land2.evaluate(()=>CLR()); await tapType(land2, t); const s = await land2.evaluate(()=>SEATS()); if(s.length!==1 || s[0].type!==t || !s[0].onDisc) bad.push(t+':'+JSON.stringify(s[0]||null)); }
    await land2.evaluate(()=>{ CLR(); window.SHOOK=0; if(!window.SHOOKH){ window.SHOOKH=()=>SHOOK++; document.querySelector('.spawn[data-type="sampler"]').addEventListener('animationstart', SHOOKH); } }); let n=0; for(let i=0;i<24;i++){ await tapType(land2, 'sampler'); n = await land2.evaluate(()=>objects.length); }   // (24 taps: it was 14, and since the table makes room by search a phone on its side holds 14 loops and more)
    await land2.waitForTimeout(120); const full = await land2.evaluate(()=>({ shook:SHOOK, apart:SEATS().every(q=>q.onDisc && !q.onAnother) }));
    lying.push(Object.assign({ at:w+'x'+h, n:types.length, bad, full:n }, full, await land2.evaluate(()=>({ R:Math.round(TABLE_R), S:+S.toFixed(2) })))); }
  check('on a phone held sideways (844 by 390, 844 by 340 with the browser\'s bars, 667 by 375) every block in the tray lands on an empty table, whole on the disc; only a table that really is full refuses, and then the button shakes (on an empty table SEQ, MARBLES, CONDUCTOR and KEY used to be refused, and 25 of 39 blocks at the shorter height)',
    lying.length===3 && lying.every(l=>l.n===40 && !l.bad.length && l.full>=4 && l.full<24 && l.shook===24-l.full && l.apart), lying.map(l=>l.bad.length ? l : l.at+' R'+l.R+' holds '+l.full));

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
  await shelf(page, 'main'); const fl = [ await flick(page, 'rec', 60, -6), await flick(page, 'tempo', 60, 4), await flick(page, 'sampler', -20, -3) ];
  await page.setViewportSize({ width:820, height:1180 }); await page.waitForTimeout(250); fl.push(await flick(page, 'delay', 3, -85), await flick(page, 'reverb', 4, -240));
  const carriedOut = await flick(page, 'delay', -300, -420); await page.setViewportSize({ width:1180, height:820 }); await page.waitForTimeout(250);
  const flOK = f=>f.mid.carried===1 && f.n===1 && f.seat.type===f.type && f.seat.onDisc && !f.seat.underChrome && f.seat.far<=0.8 && f.stack===1;
  check('a tray tap that slides out of the tray before it lifts still lands the block on a free seat, as one undo step: a 60 px flick sideways out of a side tray, an 85 px flick up from a bottom one, and a longer pull that would have left the block on the bottom rim with its words under the tray (the flick used to leave nothing at all, or a block on the rim)', fl.length===5 && fl.every(flOK) && fl.filter(f=>f.outOfTray).length>=3, fl.map(f=>flOK(f) ? f.type+' ok' : f));
  check('a block really carried out of the tray onto the table still stays where the finger lets go', carriedOut.n===1 && carriedOut.seat.onDisc && !carriedOut.seat.underChrome && carriedOut.stack===1 && Math.abs(carriedOut.seat.x-(carriedOut.from[0]-300))<=1 && Math.abs(carriedOut.seat.y-(carriedOut.from[1]-420-70))<=1 && carriedOut.outOfTray, carriedOut);

  // ---- 38. repair: the way out of calibration is not pressed by the touch that asks for it ---------------------------------------------------
  await page.evaluate(()=>{ CLR(); demoScene(); computePatch(); GUM.calls.length=0; });
  await door(page, true); await page.tap('#camChip'); await page.waitForTimeout(1500);
  const ctr = await page.evaluate(()=>({ x:CX+50, y:CY+40, cx:CX, cy:CY })); await page.touchscreen.tap(ctr.x, ctr.y); await page.waitForTimeout(450);
  const cb1 = await page.evaluate(()=>{ const r=$('calBack').getBoundingClientRect(); return { cam:cam.on, calib:!!cam.calib, out:!$('calOut').hidden, under:r.left<=CX+50 && r.right>=CX+50 && r.top<=CY+40 && r.bottom>=CY+40, x:r.left+r.width/2, y:r.top+r.height/2 }; });
  await page.touchscreen.tap(cb1.x, cb1.y); await page.waitForTimeout(450);
  const cb2 = await page.evaluate(()=>({ cam:cam.on, calib:!!cam.calib, out:!$('calOut').hidden, n:objects.length }));
  check('a touch just below the middle of the calibration screen, exactly where BACK TO PLAYING comes up, shows the button and goes on calibrating; only a second, separate tap on the button leaves (the one touch used to do both, and the button was never seen)', cb1.cam && cb1.calib && cb1.out && cb1.under && !cb2.cam && !cb2.calib && !cb2.out && cb2.n===7, { first:cb1, second:cb2 });

  // ---- 39. repair: a play block tapped onto the demo arrives playable --------------------------------------------------------------------------
  const bay = {}; for(const t of ['harp','drums','water','theremin']){ await page.evaluate(()=>{ CLR(); demoScene(); computePatch(); growSet(); }); await tapType(page, t); await page.waitForTimeout(900);   // the blocks make room: measured at the size they settle at
    bay[t] = await page.evaluate(()=>{ const o=objects[objects.length-1], pts=[], seg=(a,b)=>{ const L=Math.hypot(b.x-a.x,b.y-a.y); for(let d=0; d<=L; d+=4) pts.push([a.x+(b.x-a.x)*d/L, a.y+(b.y-a.y)*d/L]); };
      if(o.type==='harp') for(const st of harpStrings(o)) seg({ x:st.x1, y:st.y1 }, { x:st.x2, y:st.y2 }); else if(o.type==='water') for(const r of waterRods(o)) seg({ x:r.x1, y:r.y1 }, { x:r.x2, y:r.y2 });
      else { const Z=zoneR(o.type); for(let x=o.x-Z; x<=o.x+Z; x+=4) for(let y=o.y-Z; y<=o.y+Z; y+=4){ const d=Math.hypot(x-o.x,y-o.y); if(d<=Z && d>R_ARC1()+6) pts.push([x,y]); } }
      let lost=0; for(const [x,y] of pts){ const dc=Math.hypot(x-CX,y-CY), h=objectAt(x,y); if(dc>TABLE_R || dc<centreR() || (h && h.o!==o)) lost++; }
      return { type:o.type, lost:+(lost/pts.length).toFixed(3), n:pts.length, centreIn:Math.hypot(o.x-CX,o.y-CY) < zoneR(o.type) && o.type==='drums', clean:SEATS().every(q=>q.onDisc && !q.underChrome && !q.onAnother) }; }); }
  check('a play block tapped onto the first table a child sees takes the place where most of what a hand plays is its own, and the blocks already there make room by shrinking: under a sixth of the harp\'s strings, under a quarter of the drum pads and the waterphone\'s rods and under three tenths of the theremin\'s wide glow answer for another block (it was 36, 31, 34 and 32 per cent before the seats were chosen for it, and the dot in the middle sat inside the clap pad; the first table now stands with its blocks 1.2 times bigger and spread to the rim, which leaves a smaller bay than the sixth and the quarter it had)',
    bay.harp.lost<0.16 && bay.drums.lost<0.25 && bay.water.lost<0.25 && bay.theremin.lost<0.30 && !bay.drums.centreIn && Object.values(bay).every(b=>b.clean && b.n>40), bay);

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

  // ================= step 3b: one set of pictograms in the tray, on the table and on the printed sheets; and eight repairs to step 2 =================
  {   // its own scope
  const PHONE_UA = IPAD_UA.replace('iPad','iPhone');
  await page.evaluate(()=>{ CLR(); hushSet(false); undoStack.length=0; undoLook(); popClose(); }); await page.waitForTimeout(200);
  const fone3 = await open({ width:390, height:844 }, PHONE_UA);

  // ---- repairs to step 2 ----
  // the dot in the middle under a play block's rods, pads or glow
  const dot = async (p, t)=>{ await p.evaluate(()=>{ CLR(); hushSet(false); }); await p.waitForTimeout(120); await tapType(p, t); await p.waitForTimeout(600);
    await p.evaluate(()=>{ const o=objects[0], k=OFF; OFF=offOf(o); const d=(R_ARC1()+6*S+zoneR(o.type))/2, a=-Math.PI/2+0.1*TAU; OFF=k; o.x=CX-Math.cos(a)*d; o.y=CY-Math.sin(a)*d; computePatch(); });   // stood by hand where what is played round it lies across the dot: a seat from the tray keeps clear of it now
    const c = await p.evaluate(()=>({ x:CX, y:CY, zone:(zoneAt(CX,CY)||{}).kind||null, far:Math.round(Math.hypot(objects[0].x-CX, objects[0].y-CY)) }));
    await p.tap('#hushChip'); await p.waitForTimeout(150); const h1 = await p.evaluate(()=>hush.on);
    await p.touchscreen.tap(c.x, c.y); await p.waitForTimeout(200); const h2 = await p.evaluate(()=>hush.on);
    await p.touchscreen.tap(c.x, c.y); await p.waitForTimeout(200); const h3 = await p.evaluate(()=>hush.on);
    await p.evaluate(()=>hushSet(false)); await p.waitForTimeout(80); return { t, zone:c.zone, far:c.far, h1, h2, h3 }; };
  const dots = []; for(const [p, dev] of [[page,'ipad'],[fone3,'phone']]) for(const t of ['water','theremin','drums']){ const r = await dot(p, t); r.dev = dev; dots.push(r); }
  check('the dot in the middle hushes and wakes the table whatever lies across it: with a waterphone, a theremin or the drums standing so that a rod, the glow or a pad lies over the dot, on an iPad and on a phone, Hush and then a real tap on the dot wakes the table, and another hushes it (the tap used to strike the rod)',
    dots.every(r=>r.h1 && !r.h2 && r.h3) && dots.filter(r=>r.zone).length>=5, dots);   // (the drums' pads leave a gap at the kit's middle on a phone: five of the six is still the count)
  await page.evaluate(()=>{ CLR(); hushSet(false); }); await fone3.evaluate(()=>{ CLR(); hushSet(false); });

  // the take's card and the other cards
  await fone3.evaluate(()=>{ CLR(); demoScene(); computePatch(); }); await fone3.tap('#recChip'); await fone3.waitForTimeout(900); await fone3.tap('#recChip'); await fone3.waitForTimeout(900);
  const onTop = ()=>{ const top=el=>{ const r=el.getBoundingClientRect(), e=document.elementFromPoint(r.left+r.width/2, r.top+r.height/2); return !!e && (e===el || el.contains(e)); };
    return { open:pops.open, take:!!take, card:!$('takeCard').hidden, btns:['clearChip','demoChip','luckyChip'].filter(id=>top($(id))).length, slots:[...$('slots').children].filter(top).length, rows:[...document.querySelectorAll('#sheet .row')].filter(r=>r.offsetParent && !top(r.querySelector('.lab')||r)).length }; };
  const st0 = await fone3.evaluate(()=>({ card:!$('takeCard').hidden, take:!!take }));
  await fone3.tap('#againChip'); await fone3.waitForTimeout(200); const st1 = await fone3.evaluate(onTop);
  await fone3.evaluate(()=>popClose()); await fone3.waitForTimeout(100); const st2 = await fone3.evaluate(()=>({ card:!$('takeCard').hidden }));
  await fone3.tap('#moreChip'); await fone3.waitForTimeout(200); const st3 = await fone3.evaluate(onTop);
  await fone3.evaluate(()=>popClose()); await fone3.waitForTimeout(100); await fone3.keyboard.press('Escape'); await fone3.waitForTimeout(100); const st4 = await fone3.evaluate(()=>({ card:!$('takeCard').hidden, take:!!take }));
  check('one card at a time: on a phone, with the card of a new recording up, Start again opens with Empty table, The demo, Surprise me and all six places on top and pressable, and More opens with no card lying over its rows; the recording\'s card is back when each shuts, and Escape closes it',
    st0.card && st1.open==='againCard' && !st1.card && st1.take && st1.btns===3 && st1.slots===6 && st2.card && st3.open==='sheet' && !st3.card && st3.rows===0 && !st4.card && !st4.take, { st0, st1, st2, st3, st4 });

  // Help opens on its cards every time
  const helpOn = ()=>({ tab:$('hint').querySelector('.tab.on').dataset.page, shown:[...$('hint').querySelectorAll('.page')].filter(p=>!p.hidden).map(p=>p.dataset.page).join(), cards:[...$('hint').querySelectorAll('.page[data-page="start"] .hcard')].filter(c=>c.offsetParent).length });
  await page.tap('#helpChip'); await still(page, '#hint'); await page.tap('#hint .tab[data-page="grown"]'); await still(page, '#hint'); const hg = await page.evaluate(helpOn); await page.tap('#hintClose'); await page.waitForTimeout(120);
  await page.tap('#helpChip'); await still(page, '#hint'); const h2nd = await page.evaluate(helpOn);
  await page.tap('#hint .tab[data-page="song"]'); await still(page, '#hint'); await page.touchscreen.tap(300, 420); await page.waitForTimeout(150);   // shut by a tap outside
  await page.tap('#helpChip'); await still(page, '#hint'); const h3rd = await page.evaluate(helpOn); await shut(page);
  check('Help opens on its picture cards every time: after Grown-ups was read and the sheet shut with its cross, and after the song page was read and the sheet shut by a tap outside, the Help button opens on Start again (it used to reopen on 1,340 words of text)',
    hg.tab==='grown' && h2nd.tab==='start' && h2nd.shown==='start' && h2nd.cards===7 && h3rd.tab==='start' && h3rd.shown==='start', { hg, h2nd, h3rd });

  // Empty table, twice
  await page.evaluate(()=>{ CLR(); demoScene(); computePatch(); undoStack.length=0; undoLook(); }); await page.waitForTimeout(100);
  const em = []; for(let k=0;k<4;k++){ await page.tap('#againChip'); await page.waitForTimeout(120); await page.tap('#clearChip'); await page.waitForTimeout(160); em.push(await page.evaluate(()=>undoStack.length)); }
  await page.evaluate(()=>toastHide()); await page.tap('#undoChip'); await page.waitForTimeout(200);
  const em1 = await page.evaluate(()=>({ n:objects.length, stack:undoStack.length, dark:$('undoChip').classList.contains('empty') }));
  await page.tap('#againChip'); await page.waitForTimeout(120); await page.tap('#demoChip'); await page.waitForTimeout(200); const em2 = await page.evaluate(()=>({ n:objects.length, stack:undoStack.length, dark:$('undoChip').classList.contains('empty') }));
  check('Empty table on a table that is already empty is not an undo step, and neither is The demo on the demo: four presses of Empty table leave one step, one Undo brings all seven blocks back and the Undo button goes dark (three presses of Undo used to change nothing)',
    em.join()==='1,1,1,1' && em1.n===7 && em1.stack===0 && em1.dark && em2.n===7 && em2.stack===0 && em2.dark, { em, em1, em2 });

  // My tables: a slow page cannot turn a tap into a save, and a table saved over can be put back
  await page.evaluate(()=>{ CLR(); demoScene(); computePatch(); tables=[null,null,null,null,null,null]; undoStack.length=0; }); await page.tap('#againChip'); await page.waitForTimeout(150);
  await page.tap('#slots .slot[data-i="0"]'); await page.waitForTimeout(150); await shut(page);
  await page.evaluate(async()=>{ CLR(); spawn('sampler',CX-150,CY-100); spawn('reverb',CX-60,CY-40); computePatch(); await WT(60); undoStack.length=0; }); await page.tap('#againChip'); await page.waitForTimeout(150);
  const sv = await page.evaluate(async()=>{ const el=$('slots').children[0], r=el.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2, E=t=>new PointerEvent(t,{ clientX:x, clientY:y, pointerId:62, pointerType:'touch', bubbles:true, isPrimary:true }), out={};
    /* a tap 0.3 s long on a page that then stands still for a second: the lift is made on time and delivered late, after the hold time has passed and its timer has run */
    el.dispatchEvent(E('pointerdown')); await WT(300); const up=E('pointerup'); const t0=performance.now(); while(performance.now()-t0 < 900){} await WT(30);
    out.lateTimerRan=el.classList.contains('ripe'); el.dispatchEvent(up); el.dispatchEvent(new MouseEvent('click',{ bubbles:true, detail:1 })); await WT(150);
    out.tap={ kept:tables[0].objects.length, onTable:objects.length, card:!$('againCard').hidden, stack:undoStack.length }; return out; });
  await page.evaluate(()=>doUndo()); await page.waitForTimeout(150); await page.tap('#againChip'); await page.waitForTimeout(150);
  const s0 = await page.evaluate(()=>{ const r=$('slots').children[0].getBoundingClientRect(); return { x:r.left+r.width/2, y:r.top+r.height/2 }; });
  const cdp = await page.context().newCDPSession(page), tp = (x,y)=>[{ x, y, id:1, radiusX:8, radiusY:8, force:0.5 }];
  await cdp.send('Input.dispatchTouchEvent',{ type:'touchStart', touchPoints:tp(s0.x,s0.y) }); await page.waitForTimeout(950);
  sv.down = await page.evaluate(()=>({ kept:tables[0].objects.length, ripe:$('slots').children[0].classList.contains('ripe') }));
  await cdp.send('Input.dispatchTouchEvent',{ type:'touchEnd', touchPoints:[] }); await page.waitForTimeout(250);
  sv.held = await page.evaluate(()=>{ const b=$('slotBack'), r=b.getBoundingClientRect(); return { kept:tables[0].objects.length, onTable:objects.length, card:!$('againCard').hidden, back:!b.hidden, word:b.textContent, h:Math.round(r.height), note:$('slotNote').textContent }; });
  await page.tap('#slotBack'); await page.waitForTimeout(150);
  sv.back = await page.evaluate(()=>({ kept:tables[0].objects.length, stored:JSON.parse(localStorage.getItem('lumatable-tables'))[0].objects.length, back:!$('slotBack').hidden, note:$('slotNote').textContent }));
  await cdp.send('Input.dispatchTouchEvent',{ type:'touchStart', touchPoints:tp(s0.x,s0.y) }); await page.waitForTimeout(900); await cdp.send('Input.dispatchTouchEvent',{ type:'touchEnd', touchPoints:[] }); await page.waitForTimeout(300);
  sv.again = await page.evaluate(()=>({ kept:tables[0].objects.length, back:!$('slotBack').hidden })); await page.waitForTimeout(4200);
  sv.later = await page.evaluate(()=>({ kept:tables[0].objects.length, back:!$('slotBack').hidden })); await shut(page);
  check('My tables reads tap or hold from the clock of the touch itself: a tap 0.3 s long whose lift arrives a second late, after the hold timer has run, opens the table and saves nothing (it used to save over her table)',
    sv.lateTimerRan && sv.tap.kept===7 && sv.tap.onTable===7 && !sv.tap.card && sv.tap.stack===1, sv);
  check('a table kept over another can be put back: a real press of 0.95 s saves nothing while the finger is down and keeps the table as it lifts; "Put the old one back" (44 px) is there for four seconds, brings the old table back to its place and to storage, and is gone four seconds after a second save',
    sv.down.kept===7 && sv.down.ripe && sv.held.kept===2 && sv.held.card && sv.held.back && sv.held.word==='Put the old one back' && sv.held.h>=44 && sv.back.kept===7 && sv.back.stored===7 && !sv.back.back && /old one is back/.test(sv.back.note)
    && sv.again.kept===2 && sv.again.back && sv.later.kept===2 && !sv.later.back, sv);
  await page.evaluate(()=>{ tables=[null,null,null,null,null,null]; try{ localStorage.removeItem('lumatable-tables'); }catch(e){} CLR(); undoStack.length=0; undoLook(); });

  // a volume left at nothing
  const quiet = await open({ width:1180, height:820 });
  const SAID = async()=>{ const seen=[], ft=g.fillText; g.fillText=function(t){ seen.push(String(t)); return ft.apply(this, arguments); }; await WT(350); g.fillText=ft; return seen; };
  await quiet.evaluate(()=>{ CLR(); demoScene(); computePatch(); }); await door(quiet);
  await quiet.evaluate(()=>{ $('volRange').value=0; $('volRange').dispatchEvent(new Event('input',{ bubbles:true })); }); await shut(quiet);
  await quiet.reload(); await quiet.tap('#begin'); await quiet.waitForTimeout(600); await quiet.evaluate(HELP);
  const q1 = await quiet.evaluate(async SAID=>{ const said=await (0,eval)('('+SAID+')')(); return { vol:VOL, gain:audio.vol.gain.value, lit:$('hushChip').getAttribute('aria-pressed'), hush:hush.on, says:said.filter(t=>/volume/i.test(t))[0]||'' }; }, SAID.toString());
  const qc = await quiet.evaluate(()=>({ x:CX, y:CY })); await quiet.touchscreen.tap(qc.x, qc.y); await quiet.waitForTimeout(400);
  const q2 = await quiet.evaluate(async SAID=>{ const said=await (0,eval)('('+SAID+')')(); return { vol:VOL, gain:+audio.vol.gain.value.toFixed(2), lit:$('hushChip').getAttribute('aria-pressed'), hush:hush.on, says:said.filter(t=>/volume/i.test(t)).length, stored:localStorage.getItem('lumatable-vol'), slider:$('volRange').value }; }, SAID.toString());
  await quiet.evaluate(()=>setVol(0)); await quiet.tap('#hushChip'); await quiet.waitForTimeout(300); const q3 = await quiet.evaluate(()=>({ vol:VOL, hush:hush.on, lit:$('hushChip').getAttribute('aria-pressed') }));
  check('a volume left at nothing says so and is cured at one tap: after the slider is dragged to nothing and the page reloaded, the middle of the table reads "The volume is turned down. Tap the dot to turn it up." and Hush is lit; a tap on the dot turns it up to 70 per cent without hushing, and so does a tap on Hush (the table used to be silent and look as if it were playing)',
    q1.vol===0 && q1.gain<0.001 && q1.lit==='true' && !q1.hush && q1.says==='The volume is turned down. Tap the dot to turn it up.' && q2.vol===0.7 && q2.gain>0.45 && q2.lit==='false' && !q2.hush && q2.says===0 && q2.stored==='0.7' && q2.slider==='70' && q3.vol===0.7 && !q3.hush && q3.lit==='false', { q1, q2, q3 });
  await quiet.evaluate(()=>{ try{ localStorage.removeItem('lumatable-vol'); }catch(e){} }); await quiet.context().close();

  // Surprise me on every screen, held to a stricter idea of a clean seat: nothing in a play block's rods, pads or glow, nothing on the dot, no label on a label
  const DEALX = ()=>{ const R=o=>{ const k=OFF; OFF=offOf(o); const r=outerR(o.type); OFF=k; return r; }, cross=(a,b)=>a.left<b.right && b.left<a.right && a.top<b.bottom && b.top<a.bottom;
    g.save(); const lab=o=>o.lab ? { left:o.lab.x, right:o.lab.x+o.lab.w, top:o.lab.y, bottom:o.lab.y+o.lab.h } : { left:o.x, right:o.x, top:o.y, bottom:o.y };   // the label where it has been placed
    const bad=[]; for(const o of objects){ const L=lab(o); if(o.lab && /[bglm]/.test(o.lab.why)) bad.push(o.type+' label in the way of '+o.lab.why);
      if(Math.hypot(o.x-CX,o.y-CY)+R(o) > TABLE_R) bad.push(o.type+' off the disc');
      if(Math.hypot(o.x-CX,o.y-CY) < hitOf(o.type)+8*S) bad.push(o.type+' on the dot');
      if(CX>L.left-8 && CX<L.right+8 && CY>L.top-8 && CY<L.bottom+8) bad.push(o.type+' label on the dot');
      for(const q of objects) if(q!==o){ if(Math.hypot(q.x-o.x,q.y-o.y) < R(o)+R(q)) bad.push(o.type+' on '+q.type); if(q.id>o.id && cross(L, lab(q))) bad.push('labels '+o.type+'/'+q.type); }
      if(zoneR(o.type)){ const pts=zonePts(o.type,o.x,o.y); let lost=0; for(const [px,py] of pts) if(Math.hypot(px-CX,py-CY) < centreR() || Math.hypot(px-CX,py-CY) > TABLE_R || objects.some(q=>q!==o && Math.hypot(px-q.x,py-q.y) < hitOf(q.type))) lost++; if(lost) bad.push(o.type+' zone '+lost+'/'+pts.length); } }
    g.restore();
    return { n:objects.length, idle:objects.filter(o=>wants(o)).map(o=>o.type), loose:objects.filter(o=>FAMILY[o.type]==='ctl' && (CTL_ON[o.type]||BIND[o.type]) && o.hop==='C').map(o=>o.type), bad, types:objects.map(o=>o.type).join() }; };
  const dealAll = p=>p.evaluate(async F=>{ const out=[]; for(let i=0;i<12;i++){ const got=surprise(i); await WT(450); const d=(0,eval)('('+F+')')(); d.i=i; d.got=got; out.push(d); } return out; }, DEALX.toString());
  const whole = d=>d.n>=3 && d.n<=6 && !d.idle.length && !d.loose.length && !d.bad.length;
  const dxPad = await dealAll(page), dxFone = await dealAll(fone3);
  check('every one of the twelve deals stands on clean seats on an iPad, and every deal on a phone, by a stricter count: no block on another, nothing in a waterphone\'s rods, no block and no label on the dot in the middle, no label on another label (the waterphone deal had its room in among the rods and two labels across each other and the dot: its room now stands on the loop)',
    dxPad.every(d=>whole(d) && d.got===d.i) && dxFone.every(whole) && dxFone.filter(d=>d.got===d.i).length>=10 && dxPad[8].types==='water,sampler,reverb', { pad:dxPad.filter(d=>!whole(d) || d.got!==d.i), phone:dxFone.filter(d=>!whole(d)), phoneSwapped:dxFone.filter(d=>d.got!==d.i).map(d=>d.i+'>'+d.got), deal8:dxPad[8] });   // on a phone, where the blocks are now 1.3 times bigger on the same small disc, a deal that does not come out whole is dealt as another (as on a phone held sideways): ten of the twelve or more are dealt as asked
  const land = await open({ width:844, height:390 }, PHONE_UA);
  const dxLand = await dealAll(land), luckyLand = [];
  for(let k=0;k<6;k++){ await land.tap('#againChip'); await land.waitForTimeout(120); await land.tap('#luckyChip'); await land.waitForTimeout(250); const d = await land.evaluate(F=>{ const d=(0,eval)('('+F+')')(); d.got=surprise.last; return d; }, DEALX.toString()); luckyLand.push(d); }
  await land.setViewportSize({ width:568, height:320 }); await land.waitForTimeout(300); const dxSmall = await dealAll(land);
  const wholeS = d=>d.n>=3 && !d.idle.length && !d.loose.length && !d.bad.filter(b=>!/label/.test(b)).length;   // on a disc as small as an old phone's on its side a label may touch its neighbour's: the blocks and what is played round them may not
  check('on a phone held sideways Surprise me always deals a whole table: six real taps and all twelve deals asked for by number each give three to six blocks with every one at work and none left out; a deal that does not fit the small disc (two green blocks in a row would put one on the dot) is dealt as another that does, and eight or more of the twelve fit as they are (every deal used to come out broken there: sequencers missing, effects idle, oscillators droning)',
    dxLand.every(whole) && luckyLand.every(whole) && luckyLand.every((d,k)=>k===0 || d.got!==luckyLand[k-1].got) && dxLand.filter(d=>d.got===d.i).length>=8 && dxSmall.every(wholeS),
    { R:await land.evaluate(()=>Math.round(TABLE_R)), swapped:dxLand.filter(d=>d.got!==d.i).map(d=>d.i+'>'+d.got), taps:luckyLand.map(d=>d.got+':'+d.n), bad:dxLand.concat(luckyLand).filter(d=>!whole(d)), small:dxSmall.map(d=>d.i+'>'+d.got+(wholeS(d)?'':'!')).join(' ') });
  await land.context().close(); await page.evaluate(()=>{ CLR(); undoStack.length=0; undoLook(); }); await fone3.evaluate(()=>CLR());

  // ---- the pictograms ----
  const tray = await page.evaluate(()=>{ const bad=[], fams={ gen:0, fx:0, ctl:0 }; const btns=[...document.querySelectorAll('#tray .spawn[data-type]')];
    for(const b of btns){ const t=b.dataset.type, ic=b.querySelector('.chipico'), svg=ic.querySelector('svg'), [s,f]=PICTO[t].split('|'), fam=FAMILY[t]; fams[fam]++;
      const ds=[...svg.querySelectorAll('g path')].map(p=>p.getAttribute('d')), fr=svg.querySelector('.fr'), shape=fr && fr.tagName.toLowerCase();
      if(!PICTO[t] || (s && !ds.includes(s)) || (f && !ds.includes(f)) || ds.length!==(s?1:0)+(f?1:0)) bad.push(t+' picture');
      if(shape!==({ gen:'rect', fx:'circle', ctl:'path' })[fam]) bad.push(t+' shape '+shape);
      if(!!svg.querySelector('.in')!==ADV.has(t)) bad.push(t+' inner line');
      if(ic.dataset.g || getComputedStyle(ic,'::after').content!=='none' || ic.textContent.trim()) bad.push(t+' text');
      const cs=getComputedStyle(ic).color, want=getComputedStyle(document.documentElement).getPropertyValue('--'+fam).trim().toLowerCase(), hex='#'+cs.match(/\d+/g).slice(0,3).map(n=>(+n).toString(16).padStart(2,'0')).join(''); if(hex!==want) bad.push(t+' colour '+hex); }
    const hid=btns.filter(b=>b.hidden), sh0=SHELF; for(const b of hid) b.hidden=false;   // the conductor and the air knob stand on the play shelf only while hands are on: they are measured too
    const box={}; for(const sh of ['play','blocks','more']){ setShelf(sh); box[sh]=[...new Set(btns.filter(b=>b.closest('.shelf')===$(SHELVES[sh])).map(b=>{ const c=getComputedStyle(b.querySelector('.chipico')); return c.width+' '+c.height; }))].join(); } setShelf(sh0); for(const b of hid) b.hidden=true;
    const tools=['handsBtn','importBtn'].map(id=>{ const svg=$(id).querySelector('.chipico svg'); return { id, drawn:!!svg && svg.querySelector('path').getAttribute('d')===PICTO[id==='handsBtn' ? 'hands' : 'import'], frame:!!svg.querySelector('.fr') }; });
    return { n:btns.length, inTable:[...TUIO_TYPES, ...LATER_TYPES].filter(t=>!PICTO[t]), fams, bad, box, tools, zoom:getComputedStyle(btns[0].querySelector('.chipico')).zoom }; });
  check('one table of pictograms draws the tray: each of the 42 blocks has a picture in it, and its button is that picture as an inline SVG inside its family\'s shape (a rounded square for the 14 that make sound, a circle for the 7 that change it, a hexagon for the 21 that boss, the advanced ones with their inner line), in the family\'s colour, one size to a shelf with no zoom; the hands switch and import are drawn from it too and wear no block\'s shape; nothing is a character or a CSS box',
    tray.n===42 && !tray.inTable.length && !tray.bad.length && tray.fams.gen===14 && tray.fams.fx===7 && tray.fams.ctl===21 && Object.values(tray.box).every(b=>/^(\d+)px \1px$/.test(b)) && tray.tools.every(t=>t.drawn && !t.frame) && (tray.zoom==='1' || tray.zoom==='normal'), tray);

  // on the table: its family's shape, its picture, and no letter codes
  const onTable = await page.evaluate(async()=>{ CLR(); await WT(60); const out={ shapes:[], noPicture:[], texts:[], small:[] }, P=CanvasRenderingContext2D.prototype, LIVE=new Set(['osc','lfo','filter','delay','dist','reverb','chorus','crush','env','euclid','water']);
    for(const t of [...TUIO_TYPES, ...LATER_TYPES]){ if(t==='spheres') continue; const o=spawn(t, CX, CY-TABLE_R*0.4); if(t==='lfo') o.option=0; computePatch();
      const rb=R_BODY(), probe=(dx,dy)=>g.isPointInPath((o.x+dx*rb)*DPR, (o.y+dy*rb)*DPR); bodyPath(o, 1);
      const sq=probe(0.8,0.8), hx=probe(0,-0.95), ci=probe(0.88,0), shape = sq && !hx && ci ? 'gen' : !sq && !hx && ci ? 'fx' : !sq && hx && !ci ? 'ctl' : '?'; if(shape!==FAMILY[t]) out.shapes.push(t+':'+shape);
      const paths=new Set(), texts=[], st=P.stroke, fi=P.fill, ft=P.fillText; P.stroke=function(p){ if(p instanceof Path2D) paths.add(p); return st.apply(this, arguments); }; P.fill=function(p){ if(p instanceof Path2D) paths.add(p); return fi.apply(this, arguments); };
      P.fillText=function(s){ texts.push([String(s), parseFloat(this.font.match(/([\d.]+)px/)[1])]); return ft.apply(this, arguments); };
      g.save(); drawGlyph(o, COL[FAMILY[t]], rb, 1); g.restore(); P.stroke=st; P.fill=fi; P.fillText=ft;
      const pp=pictoPaths(t), mine=[pp.s, pp.f].concat(pp.sub).filter(Boolean); if(!LIVE.has(t) && !mine.some(p=>paths.has(p))) out.noPicture.push(t);
      for(const [s,px] of texts){ out.texts.push(t+':'+s); if(px < 13*S-0.01) out.small.push(t+':'+s+'@'+px.toFixed(1)); }
      destroyObject(o); }
    const o=spawn('spheres', CX, CY+TABLE_R*0.5); computePatch(); await WT(60); const paths=new Set(), st=P.stroke; P.stroke=function(p){ if(p instanceof Path2D) paths.add(p); return st.apply(this, arguments); }; g.save(); drawGlyph(o, COL.gen, R_BODY(), 1); g.restore(); P.stroke=st;
    out.saturn=paths.has(pictoPaths('spheres').s); spheresLeave(); CLR(); return out; });
  check('on the table every block is its family\'s one shape, the shape it has in the tray: all yellow blocks rounded squares (the waterphone too, its bowl inside), all green ones circles, all purple ones hexagons (the wobble was a diamond; the tune, song, speed, conductor and air knob were circles)', !onTable.shapes.length, onTable.shapes);
  check('on the table every block wears its picture and none wears a letter code: the 30 that are not drawn live stroke their own entry of the pictogram table (planets among them: Saturn, where it had an empty square), and the only writing in any body is the one value of key, steps, chance, scene and the note wheel, at 13 x S px or more (LP, DR, RV, MIC, HUM, AIR, VIB, M and the loop\'s name are gone from the bodies)',
    !onTable.noPicture.length && onTable.saturn && !onTable.small.length && onTable.texts.length===5 && onTable.texts.every(s=>/^(key:[A-G]#?|wheel:[A-G]#?\d|steps:\d+|chance:\d+%|scene:[A-F])$/.test(s)), onTable);

  // the pictures that are the state
  const live = await page.evaluate(async()=>{ CLR(); await WT(60); const P=CanvasRenderingContext2D.prototype, rb=R_BODY();
    const trace=o=>{ const pts=[], arcs=[], mv=P.moveTo, ln=P.lineTo, ar=P.arc; P.moveTo=function(x,y){ pts.push(['M',x,y]); return mv.apply(this, arguments); }; P.lineTo=function(x,y){ pts.push(['L',x,y]); return ln.apply(this, arguments); }; P.arc=function(x,y,r,a0,a1){ arcs.push({ x, y, r, a0, a1 }); return ar.apply(this, arguments); };
      g.save(); drawGlyph(o, COL[FAMILY[o.type]], rb, 1); g.restore(); P.moveTo=mv; P.lineTo=ln; P.arc=ar; return { pts, arcs }; };
    const out={};
    { const o=spawn('filter', CX, CY-100), knee=()=>{ const p=trace(o).pts, ys=p.map(q=>q[2]), mid=(Math.min(...ys)+Math.max(...ys))/2; for(let i=p.length-1;i>0;i--) if((p[i][2]>mid)!==(p[i-1][2]>mid)) return (p[i][1]-o.x)/rb; return null; }, ends=()=>{ const p=trace(o).pts; return [+(o.y-p[0][2]).toFixed(1), +(o.y-Math.min(...p.map(q=>q[2]))).toFixed(1), +(o.y-p[p.length-1][2]).toFixed(1)]; };
      o.option=0; o.arc=0.2; o.angle=TAU*0.1; const k1=knee(); o.angle=TAU*0.9; const k2=knee(); const lp=ends(); o.arc=0.9; const lpQ=ends(); o.arc=0.2; o.option=1; const hp=ends(); o.option=2; const bp=ends();
      out.filter={ k1:+k1.toFixed(2), k2:+k2.toFixed(2), lp, lpQ, hp, bp }; destroyObject(o); }
    { const o=spawn('delay', CX, CY-100), bars=()=>{ const p=trace(o).pts, b=[]; for(let i=0;i+1<p.length;i+=2) b.push({ x:p[i][1], h:Math.abs(p[i+1][2]-p[i][2]) }); return b; };
      o.option=0; o.angle=TAU*0.5; const near=bars(); o.option=4; const farB=bars(); o.option=1; o.angle=TAU*0.1; const dry=bars(); o.angle=TAU*0.9; const wet=bars();
      out.delay={ gapNear:+((near[1].x-near[0].x)/rb).toFixed(2), gapFar:+((farB[1].x-farB[0].x)/rb).toFixed(2), n:[near.length, farB.length], second:[+(dry[1].h/dry[0].h).toFixed(2), +(wet[1].h/wet[0].h).toFixed(2)] }; destroyObject(o); }
    { const o=spawn('dist', CX, CY-100), flat=()=>{ const p=trace(o).pts, ys=p.map(q=>q[2]), top=Math.min(...ys), amp=(Math.max(...ys)-top)/2; return +(ys.filter(y=>Math.abs(y-o.y) > amp*0.93).length/ys.length).toFixed(2); };
      o.option=0; o.angle=TAU*0.03; const soft=flat(); o.angle=TAU*0.95; const hard=flat(); out.dist={ soft, hard }; destroyObject(o); }
    { const o=spawn('reverb', CX, CY-100), wide=()=>Math.max(...trace(o).arcs.map(a=>a.r))/rb; o.angle=TAU*0.1; const small=wide(); o.angle=TAU*0.9; const big=wide(); out.reverb={ small:+small.toFixed(2), big:+big.toFixed(2) }; destroyObject(o); }
    { const o=spawn('crush', CX, CY-100), steps=()=>(trace(o).pts.length-2)/2; o.angle=0; const fine=steps(); o.angle=TAU*0.99; const coarse=steps(); out.crush={ fine, coarse }; destroyObject(o); }
    return out; });
  check('the filter\'s picture is its curve: the knee is where the ring is (it moves from left of the middle to right of it as the ring is turned up), the bump grows with the resonance, low-pass falls away, high-pass rises and band-pass is a hump (the body used to say LP)',
    live.filter.k1 < -0.15 && live.filter.k2 > 0.15 && live.filter.lp[0] > live.filter.lp[2]+5 && live.filter.lpQ[1] > live.filter.lp[1]+2 && live.filter.hp[2] > live.filter.hp[0]+5 && live.filter.bp[1] > Math.max(live.filter.bp[0], live.filter.bp[2])+5, live.filter);
  check('the echo, the growl, the room and the robot draw what they are set to: echoes stand further apart for a longer time and die away sooner with less feedback, the wave is squared off as the drive rises, the ripples spread wider for a bigger room, and fewer bits make fewer and bigger steps (their bodies used to say 1/8, DR and RV)',
    live.delay.gapFar > live.delay.gapNear*2 && live.delay.n[0] > live.delay.n[1] && live.delay.second[0] < live.delay.second[1]-0.3 && live.dist.hard > live.dist.soft+0.3 && live.reverb.big > live.reverb.small*1.5 && live.crush.fine===6 && live.crush.coarse===1, live);
  const timeK = await page.evaluate(async()=>{ CLR(); await WT(60); const P=CanvasRenderingContext2D.prototype, rb=R_BODY(), gs=rb*1.14, out={};
    const dots=o=>{ const a=[], ar=P.arc; P.arc=function(x,y,r){ a.push({ x, y, r }); return ar.apply(this, arguments); }; g.save(); drawGlyph(o, COL[FAMILY[o.type]], rb, 1); g.restore(); P.arc=ar; return a; };
    { const o=spawn('sampler', CX-150, CY-120); o.option=1; computePatch(); rewireAudio(o); applyParams(o); await WT(300);
      const at=()=>{ const d=dots(o).pop(), ph=((visNow()-transport.anchor)/(stepDur()*16))%1; return { ang:(Math.atan2(d.y-o.y, d.x-o.x)+Math.PI/2+TAU)%TAU, r:Math.hypot(d.x-o.x, d.y-o.y)/gs, want:ph*TAU }; };
      const a=at(); await AT(audio.ctx.currentTime+stepDur()*4); const b=at(); const dd=(x,y)=>Math.abs(Math.atan2(Math.sin(x-y), Math.cos(x-y)));
      out.loop={ err:[+dd(a.ang,a.want).toFixed(3), +dd(b.ang,b.want).toFixed(3)], moved:+(((b.ang-a.ang+TAU)%TAU)/TAU).toFixed(3), r:+a.r.toFixed(3) };
      hushSet(true); await WT(60); out.loop.hushed=dots(o).length; hushSet(false); destroyObject(o); }
    { const o=spawn('osc', CX-150, CY-120), q=spawn('seq', CX-150+R_PAD1()+R_ARC1()+8, CY-120); computePatch(); for(const z of objects){ rewireAudio(z); rewireCtl(z); applyParams(z); } await WT(400);
      const lit=()=>{ const seen=[], st=P.stroke; P.stroke=function(p){ if(p instanceof Path2D && this.strokeStyle==='#fff3d6') seen.push(pictoPaths('seq').sub.indexOf(p)); return st.apply(this, arguments); }; g.save(); drawGlyph(q, COL.ctl, rb, 1); g.restore(); P.stroke=st; return { lit:seen, step:seqPlayIdx(q) }; };
      const a=lit(); await AT(audio.ctx.currentTime+stepDur()*5); const b=lit(); out.seq={ a, b }; CLR(); }
    { const o=spawn('tempo', CX, CY-120), tip=()=>{ const pts=[], ln=P.lineTo; P.lineTo=function(x,y){ pts.push(x); return ln.apply(this, arguments); }; g.save(); drawGlyph(o, COL.ctl, rb, 1); g.restore(); P.lineTo=ln; return (pts.pop()-o.x)/gs; };
      const xs=[]; for(let i=0;i<8;i++){ xs.push(tip()); await WT(70); } out.tempo={ swing:+(Math.max(...xs)-Math.min(...xs)).toFixed(2), reduced:REDUCED }; destroyObject(o); }
    return out; });
  check('the pictures that keep time keep the table\'s: the light on a loops block is where the bar is (a quarter of the way round a quarter of a bar later) and stops when the table is hushed, the lit pad on a tune block\'s ring is the step that is playing, and the metronome\'s arm swings',
    timeK.loop.err.every(e=>e<0.12) && Math.abs(timeK.loop.moved-0.25)<0.04 && Math.abs(timeK.loop.r-7.5/24)<0.01 && timeK.loop.hushed===0
    && [timeK.seq.a, timeK.seq.b].every(s=>s.lit.length===1 && s.lit[0]===Math.floor(s.step/2)) && timeK.seq.a.step!==timeK.seq.b.step && (timeK.tempo.reduced || timeK.tempo.swing>0.15), timeK);
  await page.evaluate(()=>{ CLR(); hushSet(false); undoStack.length=0; undoLook(); });

  // no picture and no letter depends on a font the device may not have
  const type = await page.evaluate(async()=>{ const src=document.documentElement.outerHTML, R=[[0,0xFF],[0x131,0x131],[0x152,0x153],[0x2BB,0x2BC],[0x2C6,0x2C6],[0x2DA,0x2DA],[0x2DC,0x2DC],[0x304,0x304],[0x308,0x308],[0x329,0x329],[0x2000,0x206F],[0x20AC,0x20AC],[0x2122,0x2122],[0x2191,0x2191],[0x2193,0x2193],[0x2212,0x2212],[0x2215,0x2215]];
    const out=new Set(); for(const ch of src){ const c=ch.codePointAt(0); if(c>127 && !R.some(([a,b])=>c>=a && c<=b)) out.add('U+'+c.toString(16).toUpperCase()); }
    await document.fonts.ready; const faces=[...document.fonts].filter(f=>/Chakra Petch/.test(f.family));
    const m=document.createElement('canvas').getContext('2d'), w=f=>{ m.font=f; return m.measureText('Lumatable Hush 0123').width; };
    return { outside:[...out], faces:faces.map(f=>f.weight+':'+f.status).sort().join(), check:document.fonts.check('500 12px "Chakra Petch"') && document.fonts.check('600 12px "Chakra Petch"'), fetched:/fonts\.(googleapis|gstatic)/.test(src), links:document.querySelectorAll('link[rel="stylesheet"]').length,
      differs:Math.abs(w('600 20px "Chakra Petch", monospace')-w('600 20px monospace'))>2, signs:[...$('hint').querySelectorAll('svg.gi')].map(s=>s.getAttribute('aria-label')).join() }; });
  check('the typeface is inside the file and nothing is a character it does not have: with every outside request refused, both weights of Chakra Petch are loaded and the canvas measures its text in them; no style sheet is fetched; every character in the page is in the typeface\'s own range (25 were not: icons that changed with the device, some arriving as colour emoji); the play and stop signs in the help are drawn',
    !type.outside.length && type.faces==='500:loaded,600:loaded' && type.check && !type.fetched && type.links===0 && type.differs && type.signs==='play,stop,play', type);

  // the printed sheets
  const sheet = await page.evaluate(async()=>{ const html=markerSheetHTML(52), doc=new DOMParser().parseFromString(html,'text/html'), figs=[...doc.querySelectorAll('figure')], faces=kitBodies().flatMap(b=>b.faces), bad=[];
    figs.forEach((f,i)=>{ const [t,v]=faces[i]||[], svg=f.querySelector('svg'); if(!t){ bad.push('extra figure'); return; } const [s,fl]=PICTO[t].split('|'), col=PRINT_COL[FAMILY[t]], ds=[...svg.querySelectorAll('path')].map(p=>p.getAttribute('d'));
      const corners=ds.filter(d=>d===(s||fl)).length, txt=[...svg.querySelectorAll('text')].map(x=>x.textContent), border=[...svg.children].some(r=>r.tagName.toLowerCase()==='path' && r.getAttribute('stroke')===col && (r.getAttribute('d').match(/M/g)||[]).length===4);
      if(corners!==4 || !border || !txt[0].startsWith(capital(nameOf(t))) || !new RegExp('id '+markerId(t,v)+'$').test(txt[1]) || svg.getAttribute('width')!=='60mm') bad.push(t+'/'+v+' corners '+corners+' '+txt.join('|')); });
    const strips=[...doc.querySelectorAll('.ss svg')], cards=new DOMParser().parseFromString(cardsHTML(),'text/html'), cardPics=[...cards.querySelectorAll('article')].filter((a,i)=>{ const d=[...a.querySelectorAll('svg.pic g path')].map(p=>p.getAttribute('d')), [s,fl]=PICTO[[...TUIO_TYPES, ...LATER_TYPES][i]].split('|'); return d.includes(s||fl) && !!a.querySelector('svg.pic .fr'); }).length;
    /* seen by the camera: a tile lying on the dim TV, at so many pixels to the millimetre, read by the instrument's own detector */
    const read={}; for(const pxmm of [1.4, 1.0, 0.8]){ read[pxmm]=[]; for(const [t,v] of [['osc',0],['filter',1],['seq',2],['drums',0],['key',3],['master',1],['spheres',0]]) for(const [ox,oy] of [[0,0],[1,2],[2,1],[3,3]]){   // four places on the camera's grid: the coarse picture keeps one pixel in sixteen, so where the tile falls on it matters
      const W=1280, H=720, cv=document.createElement('canvas'); cv.width=W; cv.height=H; const x=cv.getContext('2d'); x.fillStyle=(ox+oy)%2 ? '#05080e' : '#3a3f48'; x.fillRect(0,0,W,H);   // on the dim TV, and on the table gone dark
      const im=new Image(); im.src='data:image/svg+xml;base64,'+btoa(unescape(encodeURIComponent(markerTile(t,v,52,v)))); await new Promise(r=>{ im.onload=r; }); const T=60*pxmm; x.drawImage(im, 640+ox-T/2, 360+oy-T/2, T, T);
      const found=detectMarkers(x.getImageData(0,0,W,H).data, W, H), id=markerId(t,v); read[pxmm].push({ t, id, found:found.map(f=>f.id), ok:found.length===1 && found[0].id===id, r:found[0] ? +(found[0].r/(26*pxmm)).toFixed(2) : null }); } }
    return { figs:figs.length, faces:faces.length, bad:bad.slice(0,5), strips:strips.length, bodies:kitBodies().length, stripPics:strips.every(s=>s.querySelectorAll('path').length>=2 && s.querySelector('text')), cardPics, cardsN:cards.querySelectorAll('article').length, read, pages:doc.querySelectorAll('section.page').length }; });
  check('the printed marker sheet draws from the same table: each of its faces is a 60 mm tile with the marker in the middle, the block\'s pictogram in all four corners, a border in its family\'s colour round each corner, its name along the bottom edge and its id along the top; every body has two side strips with the picture and the name; and every card carries its block\'s picture (a paper marker used to be a bare white disc, its name on the part that is cut away)',
    sheet.figs===sheet.faces && sheet.faces>150 && !sheet.bad.length && sheet.strips===sheet.bodies*2 && sheet.stripPics && sheet.cardPics===sheet.cardsN && sheet.cardsN===41, { figs:sheet.figs, bad:sheet.bad, strips:sheet.strips, pages:sheet.pages, cards:sheet.cardPics });
  check('the camera still reads a marker printed as a tile: at 1.4 and at 1.0 pixels to the millimetre the detector finds one marker and the right id on seven tiles of all three families, each at four places on its grid, corner pictures, name, borders and all, and measures the disc within 8 per cent of its true size (a border all the way round joined the disc in the coarse picture and made it read too big: the border stops short of the middle of each side)',
    sheet.read[1.4].every(r=>r.ok && Math.abs(r.r-1)<0.08) && sheet.read[1.0].every(r=>r.ok && Math.abs(r.r-1)<0.08), { '1.4':sheet.read[1.4].filter(r=>!r.ok || Math.abs(r.r-1)>=0.08), '1.0':sheet.read[1.0].filter(r=>!r.ok || Math.abs(r.r-1)>=0.08), floor:sheet.read[0.8].filter(r=>r.ok).length+' of 28 at 0.8 px/mm', r:[...new Set(sheet.read[1.4].concat(sheet.read[1.0]).map(r=>r.r))].sort().join(' ') });

  // on the real table a printed block's picture is drawn beside its name
  const tbl = await open({ width:1280, height:720 }, 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36', { desktop:true });
  const badge = await tbl.evaluate(async()=>{ CLR(); setTable(true); TABLE.unit=38; resize(); await WT(150);
    const calls=[], orig=drawBadge; drawBadge=function(){ calls.push([...arguments]); return orig.apply(this, arguments); };
    const a=spawn('filter', CX-TABLE_R*0.4, CY-TABLE_R*0.2); a.body=true; const b=spawn('seq', CX+TABLE_R*0.35, CY-TABLE_R*0.3); b.body=true; const c=spawn('osc', CX, CY+TABLE_R*0.45); computePatch(); await WT(400);
    const of=o=>{ const k=calls.filter(q=>q[0]===o.type).pop(); if(!k) return null; const kk=OFF; OFF=offOf(o); const reach=R_BODY(), arc=o.type==='seq' ? R_PAD1() : R_ARC1(); OFF=kk; const d=Math.hypot(k[1]-o.x, k[2]-o.y);
      const img=wg.getImageData(Math.round((k[1]-k[3]/2)*WDPR), Math.round((k[2]-k[3]/2)*WDPR), Math.round(k[3]*WDPR), Math.round(k[3]*WDPR)).data, col=COL[FAMILY[o.type]].match(/\w\w/g).map(h=>parseInt(h,16)); let ink=0; for(let i=0;i<img.length;i+=4) if(Math.abs(img[i]-col[0])<40 && Math.abs(img[i+1]-col[1])<40 && Math.abs(img[i+2]-col[2])<40) ink++;
      const F={ S:[0,1], N:[0,-1], E:[1,0], W:[-1,0] }[o.lab.face];   // step 5a: on the real table a label, and the badge beside it, is turned to the nearest edge: "below" is towards that edge
      return { size:+(k[3]/TABLE.unit).toFixed(2), clearOfBody:d-k[3]/2 > reach, below:(k[1]-o.x)*F[0]+(k[2]-o.y)*F[1]-k[3]/2 >= arc, face:o.lab.face, ink }; };
    const out={ filter:of(a), seq:of(b), osc:of(c), unit:TABLE.unit }; calls.length=0; setTable(false); await WT(300); out.offTable=calls.length; drawBadge=orig; CLR(); return out; });
  check('on the real table a printed block, which stands on its own picture, has the picture drawn again beside its name: a badge 1.2 marker radii across in its family\'s shape and colour, beyond the block\'s rings on the side its label faces and clear of its body; a block with no printed body has none, and neither has any block off the real table',
    badge.filter && badge.seq && Math.abs(badge.filter.size-1.2)<0.01 && badge.filter.clearOfBody && badge.seq.clearOfBody && badge.filter.below && badge.seq.below && badge.filter.ink>60 && badge.seq.ink>60 && !badge.osc && badge.offTable===0, badge);
  await tbl.context().close(); await fone3.context().close();
  await page.evaluate(()=>{ CLR(); undoStack.length=0; undoLook(); });
  }

  // ================= step 4: rings and names a finger and an eye can use =================
  {   // its own scope
  const PHONE4='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1', DESK4='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
  await page.evaluate(()=>{ setWords('simple', false); setShelf('blocks'); CLR(); undoStack.length=0; undoLook(); });
  const fone4 = await open({ width:390, height:844 }, PHONE4), desk4 = await open({ width:1440, height:900 }, DESK4, { desktop:true });
  await fone4.evaluate(()=>{ setWords('simple', false); CLR(); });

  // ---- 42. blocks are bigger while the table is empty, and shrink as it fills ------------------------------------------------------------------
  const GROWS = async()=>{ CLR(); await WT(900); const k=()=>+(S/S_LAY).toFixed(3), out={ lay:+S_LAY.toFixed(3), empty:k(), body:+(2*R_BODY()).toFixed(1), ringBand:+(R_SPLIT()-R_BODY()).toFixed(1) };
    const put=n=>{ while(objects.length<n){ const i=objects.length, a=i/14*TAU; spawn('sampler', CX+Math.cos(a)*TABLE_R*0.72, CY+Math.sin(a)*TABLE_R*0.72).arc=0.15; } computePatch(); };
    put(6); await WT(900); out.six=k(); put(7); const seen=new Set([k()]); for(let i=0;i<70;i++){ await WT(15); seen.add(k()); } out.easing=[...seen]; await WT(300); out.seven=k();
    put(9); await WT(1300); out.nine=k(); put(12); await WT(1300); out.twelve=k(); put(14); await WT(900); out.fourteen=k();
    while(objects.length>4) destroyObject(objects[objects.length-1]); await WT(1300); out.back=k(); CLR(); return out; };
  const growPad = await page.evaluate(GROWS), growDesk = await desk4.evaluate(GROWS);
  const growTable = await page.evaluate(async()=>{ CLR(); setTable(true); await WT(400); spawn('sampler', CX, CY-TABLE_R*0.4); await WT(500); const out={ k:GROW.k, s:+(S/S_LAY).toFixed(3) }; CLR(); setTable(false); await WT(400); return out; });
  check('on a touch screen the blocks are 1.3 times the layout\'s size with six or fewer on the table, ease smaller as it fills (1.25 at seven, 1.15 at nine) and are back at their own size at twelve and beyond; take blocks away and they grow again. The change is eased, not a jump. (On a tablet the ring was a band 3.5 mm wide: now 5 mm, on a body 14 mm across)',
    growPad.empty===1.3 && growPad.six===1.3 && Math.abs(growPad.seven-1.25)<0.006 && Math.abs(growPad.nine-1.15)<0.006 && growPad.twelve===1 && growPad.fourteen===1 && growPad.back===1.3 && growPad.easing[0]===1.3 && growPad.easing.some(v=>v<1.299 && v>1.251) && growPad.easing[growPad.easing.length-1]===1.25 && growPad.body>=70 && growPad.ringBand>=24, growPad);
  check('with a mouse the blocks keep the layout\'s size whatever is on the table, and on the real table their size is the printed blocks\'', growDesk.empty===1 && growDesk.six===1 && growDesk.twelve===1 && growDesk.back===1 && growTable.k===1 && growTable.s===1, { desk:growDesk, table:growTable });

  // ---- 43. a table that is filling up: a bigger block needs a bigger seat, and no tap is refused for that ----------------------------------------
  const FILL = async list=>{ CLR(); await WT(500); const out={ seated:0, idle:[], refused:[], sizes:[] };
    for(const t of list){ const o=trayTap(document.querySelector('.spawn[data-type="'+t+'"]')); if(!o) out.refused.push(t+'@'+objects.length); else { out.seated++; for(let i=0;i<60 && o.fly;i++) await WT(20); computePatch(); if(wants(o)) out.idle.push(t+'@'+objects.length); } out.sizes.push(+growFor(objects.length).toFixed(2)); await WT(40); }   // (step 5a: a tapped block flies for a third of a second; it is asked what it wants once it has landed)
    await WT(700); const s=SEATS(); out.clean=s.every(q=>q.onDisc && !q.underChrome && !q.onAnother); out.k=+(S/S_LAY).toFixed(2); out.says=objects.filter(o=>wants(o)).map(o=>o.type); CLR(); return out; };
  const PLAYSET=['theremin','drums','harp','marbles','water','hum','mic'], WORKSET=['osc','seq','filter','delay','lfo','sampler','reverb','dist','sampler','osc'];
  const fillPlay = await page.evaluate(FILL, PLAYSET), fillWork = await page.evaluate(FILL, WORKSET), fillFone = await fone4.evaluate(FILL, WORKSET.slice(0,7)), fillDesk = await desk4.evaluate(FILL, WORKSET);
  check('six instruments tapped onto a tablet\'s table at their big size leave room for a seventh: the tap looks for a seat with everything a little smaller before it says the table is full (it shook its head at the seventh)', fillPlay.seated===7 && !fillPlay.refused.length && fillPlay.clean && fillPlay.k<1.3 && fillPlay.k>=1, fillPlay);
  check('after the size change every block of a ten-block patch tapped from the tray still lands working on a tablet and a desktop, and the first seven of them on a phone: nothing lands idle and nothing is refused', fillWork.seated===10 && !fillWork.idle.length && !fillWork.says.length && fillFone.seated===7 && !fillFone.idle.length && !fillFone.says.length && fillDesk.seated===10 && !fillDesk.idle.length && fillWork.clean && fillDesk.clean, { pad:fillWork, phone:fillFone, desk:fillDesk });

  // ---- 44. the ring looks like the main control ------------------------------------------------------------------------------------------------
  const ringLook = await page.evaluate(async()=>{ CLR(); const o=spawn('sampler', CX, CY-TABLE_R*0.4); o.angle=0; o.arc=0.5; computePatch(); await WT(900);
    const px=(x,y,r)=>{ const d=g.getImageData(Math.round((x-r)*DPR), Math.round((y-r)*DPR), Math.max(1,Math.round(2*r*DPR)), Math.max(1,Math.round(2*r*DPR))).data; let best=[0,0,0], sum=[0,0,0], n=0; for(let i=0;i<d.length;i+=4){ if(d[i]+d[i+1]+d[i+2] > best[0]+best[1]+best[2]) best=[d[i],d[i+1],d[i+2]]; sum[0]+=d[i]; sum[1]+=d[i+1]; sum[2]+=d[i+2]; n++; } return { best, mean:sum.map(v=>Math.round(v/n)) }; };
    const rr=(R_RING0()+R_RING1())/2, am=(R_ARC0()+R_ARC1())/2, at=(r,a)=>[o.x+Math.cos(a)*r, o.y+Math.sin(a)*r];
    const handle=px(...at(rr,0), 3), track=px(...at(rr,Math.PI), 2.5), trackUp=px(...at(rr,-Math.PI/2), 2.5), arcLit=px(...at(am,Math.PI), 2.5), arcDark=px(...at(am,0.2), 2.5), bg=px(...at((rr+am)/2,Math.PI), 1.5);
    const lum=c=>0.2126*c[0]+0.7152*c[1]+0.0722*c[2]; CLR();
    return { handle:handle.best, track:track.best, trackUp:trackUp.best, arcLit:arcLit.best, arcDark:arcDark.best, bg:bg.mean, lum:{ handle:Math.round(lum(handle.best)), track:Math.round(lum(track.best)), arcLit:Math.round(lum(arcLit.best)), bg:Math.round(lum(bg.mean)) } }; });
  check('the ring is drawn as the main control: a track in the block\'s own colour all the way round (yellow on a yellow block, where it was the rim\'s blue-grey at 1.4:1) with a round handle that has a white core; the level curve beside it is the thinner one',
    ringLook.handle[0]>225 && ringLook.handle[1]>225 && ringLook.handle[2]>200 && ringLook.track[0]>ringLook.track[2]+30 && ringLook.trackUp[0]>ringLook.trackUp[2]+30 && ringLook.lum.track>ringLook.lum.bg+25 && ringLook.arcLit[0]>ringLook.arcLit[2]+60, ringLook);
  const ticks = await page.evaluate(()=>{ CLR(); state.key=0; state.scaleIdx=0; const o=spawn('osc', CX, CY-TABLE_R*0.4), f=spawn('filter', CX+TABLE_R*0.4, CY), t=ringTicks(o), out={ n:t.length, homes:t.filter(q=>q[1]).length, filter:ringTicks(f), first:t[0][0], key:ringTicks(spawn('key', CX-TABLE_R*0.4, CY)).length }; CLR(); return out; });
  check('a tone block\'s ring carries a faint tick for every note of the scale across its four octaves, the home notes longer: twenty-one in a five-note scale, four of them home notes. A block whose ring is not a pitch has none', ticks.n===21 && ticks.homes===4 && ticks.filter===null && ticks.key===12, ticks);

  // ---- 45. the touch bands meet, and the level's reaches past its line -----------------------------------------------------------------------------
  const BANDS = async()=>{ CLR(); const f=spawn('filter', CX, CY-TABLE_R*0.35); computePatch(); await WT(500); const a0=f.angle, l0=f.arc, modes=[];
    for(let d=Math.ceil(R_BODY())+1; d<=R_ARC1()+16; d++){ FINGER('pointerdown',90,f.x+d,f.y); const dr=drags.get(90); modes.push([d, dr && dr.obj===f ? dr.mode : 'off']); FINGER('pointerup',90,f.x+d,f.y); }
    const first=m=>(modes.find(q=>q[1]===m)||[0])[0], last=m=>(modes.filter(q=>q[1]===m).pop()||[0])[0];
    const out={ S:+S.toFixed(3), ringFrom:first('rotate'), ringTo:last('rotate'), arcFrom:first('arc'), arcTo:last('arc'), gaps:modes.filter((q,i)=>i>0 && q[1]==='off' && modes.slice(i).some(z=>z[1]!=='off')).length, split:+(44*S).toFixed(1), edge:+(R_ARC1()).toFixed(1), unchanged:f.angle===a0 && f.arc===l0 };
    const r=R_ARC1()+10, pts=[]; for(let i=0;i<=10;i++){ const a=-0.2-0.6*i/10; pts.push([f.x+Math.cos(a)*r, f.y+Math.sin(a)*r]); } await DRAG(91, pts); out.slidFromOutside=+(f.arc-l0).toFixed(3); CLR(); return out; };
  const bandPad = await page.evaluate(BANDS), bandDesk = await desk4.evaluate(BANDS);
  check('between the body and the outer edge every touch turns the ring or slides the level: the two bands meet half way between the two drawn lines with no dead gap, and under a finger the level\'s band reaches 12 px past its line (6 under a mouse). A slide begun out there moves the level; a tap anywhere on either changes nothing',
    bandPad.gaps===0 && Math.abs(bandPad.ringTo-bandPad.split)<=1 && bandPad.arcFrom===bandPad.ringTo+1 && Math.abs(bandPad.arcTo-(bandPad.edge+12))<=1 && bandPad.unchanged && bandPad.slidFromOutside<-0.05
    && bandDesk.gaps===0 && Math.abs(bandDesk.arcTo-(bandDesk.edge+6))<=1 && bandDesk.arcFrom===bandDesk.ringTo+1, { pad:bandPad, desk:bandDesk });
  const rock = await page.evaluate(async()=>{ CLR(); const f=spawn('filter', CX, CY-TABLE_R*0.35); computePatch(); await WT(200); const a0=f.angle, r=(R_RING0()+R_RING1())/2, n0=undoStack.length; FINGER('pointerdown',92,f.x-r,f.y); FINGER('pointerup',92,f.x-r,f.y); await WT(60); const out={ same:f.angle===a0, rocked:performance.now()-(f.rockAt||-1e9)<400, undo:undoStack.length-n0 }; CLR(); return out; });
  check('a tap on the ring changes nothing and is no undo step: the handle rocks once, to say that it turns', rock.same && rock.rocked && rock.undo===0, rock);

  // ---- 46. the name under a block: sentence case, 13 to 16 px, on a sheet of its own ---------------------------------------------------------------
  const INK = ()=>{ window.WINK=(x,y,w,h)=>{ const d=wg.getImageData(Math.round(x*WDPR), Math.round(y*WDPR), Math.max(1,Math.round(w*WDPR)), Math.max(1,Math.round(h*WDPR))).data; let n=0; for(let i=3;i<d.length;i+=4) if(d[i]>150) n++; return n; };
    window.GINK=(x,y,w,h)=>{ const d=g.getImageData(Math.round(x*DPR), Math.round(y*DPR), Math.max(1,Math.round(w*DPR)), Math.max(1,Math.round(h*DPR))).data; let n=0; for(let i=0;i<d.length;i+=4) if(d[i]+d[i+1]+d[i+2]>330) n++; return n; }; };
  await page.evaluate(INK); await fone4.evaluate(INK); await desk4.evaluate(INK);
  const LABEL = async()=>{ setWords('simple', false); CLR(); const o=spawn('osc', CX-TABLE_R*0.3, CY-TABLE_R*0.25); computePatch(); await WT(2700);
    const L=o.lab, out={ l1:L.l1, l2:L.l2.length, side:L.side, px:[labPx1(), labPx2()], under:L.y>=o.y+R_ARC1(), ink:WINK(L.x-2,L.y-2,L.w+4,L.h+4), onPicture:GINK(L.x-2,L.y-2,L.w+4,L.h+4), bad:L.bad };
    const r=(R_RING0()+R_RING1())/2, a=o.angle+2; FINGER('pointerdown',93,o.x+Math.cos(a)*r,o.y+Math.sin(a)*r); await WT(500); out.held={ l2:o.lab.l2.slice(), side:o.lab.side, y:Math.round(o.lab.y-L.y) }; FINGER('pointerup',93,o.x+Math.cos(a)*r,o.y+Math.sin(a)*r); await WT(2700); out.later=o.lab.l2.length;
    setWords('synth', false); await WT(400); out.synth={ l1:o.lab.l1, l2:o.lab.l2.slice() }; setWords('simple', false);
    const res=RES_SCALE; RES_SCALE=0.5; resize(); await WT(300); out.lowRes={ picture:canvas.width/innerWidth, words:wordsCv.width/innerWidth, wdpr:WDPR }; RES_SCALE=res; resize(); CLR(); return out; };
  const labPad = await page.evaluate(LABEL), labFone = await fone4.evaluate(LABEL);
  check('line one under a block is its name and its face as a sentence is written, "Tone · sine", at 16 px on a tablet and 13 px on a phone (it was TONE · SINE at 10 px and 5.9 px), under the block when nothing is in the way; it is written on the sheet of words, not in the picture',
    labPad.l1==='Tone · sine' && labPad.px[0]===16 && labPad.px[1]>=11 && labPad.side==='below' && labPad.under && labPad.ink>120 && labPad.onPicture<=2 && labPad.bad===0 && labFone.l1==='Tone · sine' && labFone.px[0]===13 && labFone.ink>80, { pad:labPad, phone:labFone });
  check('line two, the numbers, comes up under the name while a tablet\'s block is touched (11 px or more) and goes two seconds after; the label keeps its place when they come. In Synth words they stay, and the name is still a sentence ("Osc · sine"). On a phone a block wears its name only, touched or not',
    labPad.l2===0 && [1,2].includes(labPad.held.l2.length) && /level \d+%$/.test(labPad.held.l2.join(' · ')) && /^[A-G]#?\d · \d+ Hz( · level \d+%)?$/.test(labPad.held.l2[0]) && labPad.held.side===labPad.side && labPad.held.y===0 && labPad.later===0 && labPad.synth.l1==='Osc · sine' && labPad.synth.l2.length===1
    && labFone.l2===0 && labFone.held.l2.length===0 && labFone.later===0, { pad:labPad, phone:labFone });
  check('the words stay sharp when the picture drops its resolution to keep its frame rate: the picture halves, the sheet of words stays at the screen\'s own', labPad.lowRes.picture<=0.5*Math.max(1,labPad.lowRes.wdpr)+0.01 && labPad.lowRes.words===labPad.lowRes.wdpr, labPad.lowRes);
  const cases = await page.evaluate(()=>{ CLR(); const bad=[], caps=/\b[A-Z]{2,}\b/g, keep=new Set(['LFO','LP','HP','BP','NT','PK','AH','AABA','III','MIDI','TET','EDO']), seen=[];
    for(const w of ['simple','synth']){ setWords(w, false);
      for(const b of document.querySelectorAll('.spawn[data-type]')){ const t=b.dataset.type; CLR(); const o=spawn(t, CX, CY-TABLE_R*0.4); computePatch();
        for(let f=0; f<nOptions(t); f++){ setOption(o, f); const l1=readout(o)[0]; if(!/^[A-Z]/.test(l1) || (l1.match(caps)||[]).some(x=>!keep.has(x))) bad.push(w+' '+l1); if(f===0 && w==='simple') seen.push(l1); } } }
    setWords('simple', false); CLR(); state.key=0; state.scaleIdx=0; state.bpm=112; return { bad, n:seen.length, some:seen.slice(0,8) }; });
  check('every block\'s label, on every face, in both sets of words, starts with a capital and is otherwise in small letters: the only capitals left are letters and codes (a pattern or a scene A to F, a note, 12-TET, LFO, a synthesiser\'s LP and HP)', !cases.bad.length && cases.n===42, cases);

  // ---- 47. a label is never under a block, another label, the rim, the header or the tray ------------------------------------------------------------
  const PLACE = async()=>{ CLR(); const out={};
    const rc=o=>({ side:o.lab.side, bad:o.lab.bad, in:[[o.lab.x,o.lab.y],[o.lab.x+o.lab.w,o.lab.y],[o.lab.x,o.lab.y+o.lab.h],[o.lab.x+o.lab.w,o.lab.y+o.lab.h]].every(([x,y])=>Math.hypot(x-CX,y-CY)<=TABLE_R+1), ink:WINK(o.lab.x,o.lab.y,o.lab.w,o.lab.h) });
    const low=spawn('filter', CX, CY+TABLE_R-R_BODY()-12); computePatch(); await WT(700); out.low=rc(low); CLR();
    const top=spawn('delay', CX, CY-TABLE_R+R_BODY()+12); computePatch(); await WT(700); out.top=rc(top); CLR();
    const mid=spawn('sampler', CX-TABLE_R*0.3, CY-TABLE_R*0.35), under=spawn('reverb', mid.x, mid.y+hitR(mid)+R_ARC1()+6); computePatch(); await WT(700); out.mid=rc(mid); out.under=rc(under); CLR();
    /* a block carried past another: its label steps aside while it is in the way and comes back after */
    const a=spawn('osc', CX+TABLE_R*0.45, CY-TABLE_R*0.1); computePatch(); await WT(400); const s0=a.lab.side, b=spawn('crush', a.x, a.y+R_ARC1()+R_BODY()+18); computePatch(); await WT(400); out.pushed=[s0, a.lab.side, a.lab.bad]; destroyObject(b); await WT(1300); out.back=a.lab.side; CLR(); return out; };
  const placePad = await page.evaluate(PLACE), placeFone = await fone4.evaluate(PLACE);
  check('a block parked by the bottom rim has its name where it can be read: above it on a tablet, where under it is off the glass, and on a phone just outside the rim, in the room between the table and the tray (never across the rim, under the tray or off the glass); one parked by the top has it below, not under the header; one with a neighbour standing under it has it somewhere that is free. A label that has had to step aside goes back under its block when the way is clear',
    placePad.low.side==='above' && placePad.low.in && [placePad, placeFone].every(p=>p.low.bad===0 && p.low.ink>60 && p.top.side==='below' && p.top.bad===0 && p.mid.side!=='below' && p.mid.bad===0 && p.under.bad===0 && p.pushed[0]==='below' && p.pushed[1]!=='below' && p.pushed[2]===0 && p.back==='below'), { pad:placePad, phone:placeFone });
  const crowd = await page.evaluate(async()=>{ CLR(); await WT(300); demoScene(); computePatch(); growSet(); await WT(900); const demo=objects.map(o=>o.type+':'+o.lab.side+o.lab.bad);
    CLR(); for(const t of ['osc','seq','filter','delay','sampler','lfo','reverb','sampler','dist']){ trayTap(document.querySelector('.spawn[data-type="'+t+'"]')); await WT(30); } await WT(1500);
    const nine=objects.map(o=>o.type+':'+o.lab.side+o.lab.bad), worst=Math.max(...objects.map(o=>o.lab.bad)); CLR(); return { demo, nine, worst }; });
  check('in the first picture every one of the demo\'s seven labels is under its own block and clear of everything (two of the seven were under neighbouring blocks); with nine blocks tapped from the tray no label is under a block, the header or the tray', crowd.demo.length===7 && crowd.demo.every(s=>/:below0$/.test(s)) && crowd.worst<4, crowd);

  // ---- 48. blocks that are played round about do not strike through their own names ------------------------------------------------------------------
  const own = await page.evaluate(async()=>{ CLR(); const out={}; const cut=(o,segs)=>{ const L=o.lab, box={ l:L.x, r:L.x+L.w, t:L.y, b:L.y+L.h }; return segs.filter(s=>{ for(let i=0;i<=20;i++){ const x=s.x1+(s.x2-s.x1)*i/20, y=s.y1+(s.y2-s.y1)*i/20; if(x>box.l && x<box.r && y>box.t && y<box.b) return true; } return false; }).length; };
    const d=spawn('drums', CX, CY); await WT(700); const dl=d.lab, far=Math.min(...[[dl.x,dl.y],[dl.x+dl.w,dl.y],[dl.x,dl.y+dl.h],[dl.x+dl.w,dl.y+dl.h],[dl.x+dl.w/2,dl.y],[dl.x+dl.w/2,dl.y+dl.h]].map(([x,y])=>Math.hypot(x-d.x,y-d.y))); out.drums={ clear:far>=drumPadR()-1, says:d.lab.l2.join(' ') }; CLR();
    const h=spawn('harp', CX, CY+TABLE_R*0.45); await WT(700); out.harp={ cut:cut(h, harpStrings(h)), says:h.lab.l2.join(' ') }; CLR();
    const h2=spawn('harp', CX-TABLE_R*0.4, CY-TABLE_R*0.3); await WT(700); out.harp2=cut(h2, harpStrings(h2)); CLR();
    const w=spawn('water', CX, CY-TABLE_R*0.3); await WT(900); out.water={ cut:cut(w, waterRods(w)), wide:+(w.lab.w/(2*R_ARC1())).toFixed(2), says:w.lab.l2.join(' ') }; CLR();
    const k=spawn('key', CX, CY-TABLE_R*0.3); await WT(700); out.key=k.lab.y-k.y>=R_PAD1() || k.lab.side!=='below'; CLR();
    const s=trayTap(document.querySelector('.spawn[data-type="song"]')); await WT(900); out.song={ line2:readout0(s)[1], bad:s.lab.bad, far:+(Math.hypot(s.x-CX,s.y-CY)/TABLE_R).toFixed(2) }; CLR(); return out; });
  check('the drums\' name stands outside their pads (the pad names used to share its line), no harp string and no waterphone rod crosses its block\'s name, the key block\'s is clear of its twelve dots, and the song block says the clock once, in the middle, with its own label clear of it. The waterphone\'s second line was 2.2 blocks wide: now it is a hint no wider than 1.3',
    own.drums.clear && own.harp.cut===0 && own.harp2===0 && own.water.cut===0 && own.water.wide<=1.3 && own.key && !/\d:\d\d/.test(own.song.line2) && own.song.bad===0, own);
  const hint = await page.evaluate(async()=>{ CLR(); const d=spawn('drums', CX, CY-TABLE_R*0.25); computePatch(); await WT(2600); const out={ before:d.lab.l2.join(' '), say:d.lab.say };
    const rm=(R_ARC1()+8*S+drumPadR())/2, x=d.x-rm*0.707, y=d.y+rm*0.707; FINGER('pointerdown',94,x,y); FINGER('pointerup',94,x,y); await WT(2700); out.after=d.lab.l2.join(' '); out.used=!!d.used;
    const r=spawn('rec', CX+TABLE_R*0.4, CY+TABLE_R*0.3); await WT(400); out.rec=r.lab.l2.join(' '); CLR(); return out; });
  check('a block that is played by hand says what to do under its name, in its own colour, until it has been done once: the drums say "Tap the pads" and stop saying it after the first hit. A recorder that is not recording says "Double-tap to record"', hint.before==='Tap the pads' && hint.say && hint.used && hint.after==='' && hint.rec==='Double-tap to record', hint);

  // ---- 49. the value under a finger, large and clear of the hand -------------------------------------------------------------------------------------
  const BUB = async()=>{ CLR(); const f=spawn('filter', CX, CY+TABLE_R*0.1); computePatch(); await WT(2600); const r=(R_RING0()+R_RING1())/2, at=a=>[f.x+Math.cos(a)*r, f.y+Math.sin(a)*r], a0=Math.PI/2, out={};
    FINGER('pointerdown',95,...at(a0)); for(let i=1;i<=6;i++){ FINGER('pointermove',95,...at(a0+0.1*i)); await WT(30); } await WT(300);
    const b=f.bub, fx=at(a0+0.6); out.ring={ txt:b && b.txt, want:valueOf(f,'ring'), live:b && performance.now()-b.at<250, fromFinger:b ? Math.round(Math.hypot(b.x-fx[0], b.y-fx[1])) : 0, above:b ? b.y<f.y-R_ARC1() : false, ink:b ? WINK(b.x-b.w/2,b.y-12,b.w,24) : 0, l2:f.lab.l2.length };
    FINGER('pointerup',95,...at(a0+0.6)); await WT(400); out.gone=performance.now()-f.bub.at>250;
    const ra=(R_ARC0()+R_ARC1())/2, aa=ARC_START+ARC_SPAN*f.arc; FINGER('pointerdown',96,f.x+Math.cos(aa)*ra,f.y+Math.sin(aa)*ra); for(let i=1;i<=5;i++){ FINGER('pointermove',96,f.x+Math.cos(aa+0.12*i)*ra,f.y+Math.sin(aa+0.12*i)*ra); await WT(30); } await WT(250);
    out.arc={ txt:f.bub.txt, want:valueOf(f,'arc'), live:performance.now()-f.bub.at<250 }; FINGER('pointerup',96,f.x+Math.cos(aa+0.6)*ra,f.y+Math.sin(aa+0.6)*ra);
    const o=spawn('osc', CX-TABLE_R*0.4, CY-TABLE_R*0.3); computePatch(); await WT(200); const ro=(R_RING0()+R_RING1())/2, ao=o.angle+1.5; FINGER('pointerdown',97,o.x+Math.cos(ao)*ro,o.y+Math.sin(ao)*ro); for(let i=1;i<=5;i++){ FINGER('pointermove',97,o.x+Math.cos(ao+0.08*i)*ro,o.y+Math.sin(ao+0.08*i)*ro); await WT(30); } await WT(250);
    out.note=o.bub && o.bub.txt; out.noteIs=noteName(oscMidi(o)); FINGER('pointerup',97,o.x+Math.cos(ao+0.4)*ro,o.y+Math.sin(ao+0.4)*ro); CLR(); return out; };
  const bubPad = await page.evaluate(BUB), bubFone = await fone4.evaluate(BUB);
  check('while a finger turns a ring or slides a level, what it is being set to is written large beside the block and clear of the hand: above the block, well away from the fingertip, on the sheet of words; it goes when the finger lifts. A tone block shows its note ("C4"), a filter its frequency and then, on the curve, a per cent (what each is a number of is the readouts step\'s, below)',
    [bubPad, bubFone].every(b=>b.ring.txt && b.ring.txt===b.ring.want && b.ring.live && b.ring.above && b.ring.fromFinger>=60 && b.ring.ink>150 && b.gone && b.arc.txt===b.arc.want && /^\d+%$/.test(b.arc.txt) && b.arc.live && b.note===b.noteIs && /^[A-G]#?\d$/.test(b.note)) && [1,2].includes(bubPad.ring.l2) && bubFone.ring.l2===0, { pad:bubPad, phone:bubFone });

  // ---- 50. which face, of how many ---------------------------------------------------------------------------------------------------------------
  const pips = await page.evaluate(async()=>{ CLR(); const f=spawn('filter', CX, CY-TABLE_R*0.3); computePatch(); await WT(700); const rp=(R_ARC0()+R_ARC1())/2, n=nOptions('filter'), da=Math.min(0.2, 1.1/(n-1)), pos=i=>{ const a=Math.PI/2-(i-(n-1)/2)*da; return [f.x+Math.cos(a)*rp, f.y+Math.sin(a)*rp]; };
    const lit=i=>{ const [x,y]=pos(i), d=g.getImageData(Math.round((x-3)*DPR), Math.round((y-3)*DPR), Math.max(1,Math.round(6*DPR)), Math.max(1,Math.round(6*DPR))).data; let m=0; for(let k=0;k<d.length;k+=4) m=Math.max(m, d[k]+d[k+1]+d[k+2]); return m; };
    const out={ n, face0:f.option, row0:[0,1,2,3,4,5].map(lit) }, tap=async(x,y)=>{ FINGER('pointerdown',98,x,y); FINGER('pointerup',98,x,y); await WT(500); };
    await tap(f.x+rp*0.35, f.y+rp*0.93); out.right=f.option; out.row1=[0,1,2,3,4,5].map(lit); await tap(f.x+rp*0.35, f.y+rp*0.93); out.right2=f.option; await tap(f.x-rp*0.35, f.y+rp*0.93); out.left=f.option; await tap(f.x-rp*0.35, f.y+rp*0.93); await tap(f.x-rp*0.35, f.y+rp*0.93); out.wrap=f.option;
    const l0=f.arc; await tap(f.x, f.y); out.body=f.option; out.level=f.arc===l0; const s=spawn('stems', CX+TABLE_R*0.4, CY); out.oneFace=nOptions('stems'); CLR(); return out; });
  check('small dots in the gap at the bottom of a block\'s level curve say how many faces it has, the one that is up lit white: six on a filter, and the lit one moves when the face changes. A tap on the dots at the right goes to the next face and at the left to the one before (on glass a tap only ever went forward: seven taps to go back one), round the end too; the level does not move',
    pips.n===6 && pips.face0===0 && pips.row0[0]>600 && pips.row0[1]<pips.row0[0]-150 && pips.right===1 && pips.row1[1]>600 && pips.row1[0]<pips.row1[1]-150 && pips.right2===2 && pips.left===1 && pips.wrap===5 && pips.body===0 && pips.level && pips.oneFace===1, pips);

  // ---- 51. a finger-sized way to play a tune ---------------------------------------------------------------------------------------------------------
  const PIANO = async()=>{ CLR(); state.key=0; state.scaleIdx=0; await WT(300); const out={};
    for(const [name,nx,ny] of [['top',0,-0.62],['left',-0.62,0.05],['low',0.2,0.6]]){ CLR(); const o=spawn('osc', CX+nx*TABLE_R, CY+ny*TABLE_R); computePatch(); await WT(150); const b=pianoBtn(o);
      FINGER('pointerdown',99,b.x,b.y); FINGER('pointerup',99,b.x,b.y); await WT(250); const G=pianoGeo(o), keys=G.notes.map((m,i)=>Object.assign({ m }, pianoKeyPos(o,i)));
      out[name]={ open:!!o.piano, n:G.n, names:G.notes.map(m=>NOTE_NAMES[m%12]).join(' '), wide:Math.round(Math.min(...keys.map(k=>k.w))), deep:Math.round(G.r1-G.r0), onDisc:keys.every((k,i)=>[[G.r0,i],[G.r1,i],[G.r0,i+1],[G.r1,i+1]].every(([r,j])=>{ const a=G.a0+G.dir*j/G.n*G.span; return Math.hypot(o.x+Math.cos(a)*r-CX, o.y+Math.sin(a)*r-CY)<=TABLE_R+1; })), lowFirst:keys[0].x<keys[keys.length-1].x-10 || keys[0].y>keys[keys.length-1].y+10,
        btnOut:Math.hypot(b.x-CX,b.y-CY)>Math.hypot(o.x-CX,o.y-CY), clearOfRings:G.r0>=R_ARC1()+ARC_SLOP(), labelClear:(()=>{ const L=o.lab; return true; })() };
      if(name==='left'){ const k=keys[2], before=o.activeVoices ? o.activeVoices.length : 0; FINGER('pointerdown',100,k.x,k.y); await WT(150); const dr=drags.get(100); out.play={ note:oscMidi(o)===k.m, voice:!!(dr && dr.voice), mode:dr && dr.mode };
        FINGER('pointermove',100,keys[3].x,keys[3].y); await WT(120); out.play.slid=oscMidi(o)===keys[3].m && drags.get(100).key===3; FINGER('pointermove',100,keys[4].x,keys[4].y); await WT(120); out.play.slid2=oscMidi(o)===keys[4].m; FINGER('pointerup',100,keys[4].x,keys[4].y); await WT(900);
        out.play.label=o.lab.bad; out.play.labelOut=keys.every(k=>!(k.x>o.lab.x-4 && k.x<o.lab.x+o.lab.w+4 && k.y>o.lab.y-4 && k.y<o.lab.y+o.lab.h+4));
        state.scaleIdx=1; await WT(100); const G2=pianoGeo(o); out.major={ n:G2.n, wide:Math.round(G2.span*(G2.r0+G2.r1)/2/G2.n) }; state.scaleIdx=7; await WT(100); const G3=pianoGeo(o); out.chroma={ n:G3.n, rows:G3.rows, wide:Math.round(Math.min(...G3.keys.map(k=>pianoKeyPos(o,k.i).w))) }; state.scaleIdx=0;
        FINGER('pointerdown',99,b.x,b.y); FINGER('pointerup',99,b.x,b.y); await WT(150); out.shut=!o.piano; } }
    CLR(); return out; };
  const pnoPad = await page.evaluate(PIANO), pnoFone = await fone4.evaluate(PIANO);
  check('the tone block\'s little piano opens as keys in a horseshoe round the block: only the notes of the scale (C D E G A and the C above in a five-note scale, no dead keys), each 12 mm wide or more on a tablet (62 px; they were 2.6 mm) and 40 px deep, eight in a major scale still that wide and the thirteen of the chromatic scale too, in two rows, every key wholly inside the rim wherever the block stands (the horseshoe opens wider near the rim), the low notes at the left or the bottom',
    ['top','left','low'].every(k=>pnoPad[k].open && pnoPad[k].n===6 && pnoPad[k].names==='C D E G A C' && pnoPad[k].wide>=62 && pnoPad[k].deep>=40 && pnoPad[k].onDisc && pnoPad[k].lowFirst && pnoPad[k].btnOut && pnoPad[k].clearOfRings) && pnoPad.major.n===8 && pnoPad.major.wide>=62 && pnoPad.chroma.n===13 && pnoPad.chroma.rows===2 && pnoPad.chroma.wide>=62
    && ['top','left','low'].every(k=>pnoFone[k].open && pnoFone[k].n===6 && pnoFone[k].wide>=44 && pnoFone[k].onDisc), { pad:pnoPad, phone:pnoFone });
  check('a finger on a key sounds that note and the block takes it; slid along the keys it plays each one it comes to; the block\'s label stands clear of the keys; the button puts them away again', [pnoPad, pnoFone].every(p=>p.play.note && p.play.voice && p.play.mode==='key' && p.play.slid && p.play.slid2 && p.play.labelOut && p.shut), { pad:pnoPad.play, phone:pnoFone.play });
  const SEQ4 = async()=>{ CLR(); const o=spawn('osc', CX-TABLE_R*0.35, CY-TABLE_R*0.3), q=spawn('seq', CX+TABLE_R*0.25, CY+TABLE_R*0.15); computePatch(); await WT(700); const shutR=hitR(q)-4, out={ shut:Math.round(shutR), pad1:Math.round(R_PAD1()) };
    const r=(R_RING0()+R_RING1())/2; FINGER('pointerdown',101,q.x-r,q.y); await WT(600); out.open=Math.round(hitR(q)-4); out.want=Math.round(Math.max(R_PAD1()+16*S, PLAY_R1())); out.stepWide=Math.round(TAU*(hitR(q)-4)/16); FINGER('pointerup',101,q.x-r,q.y);
    const was=q.steps[4].on, rr=hitR(q)-10; FINGER('pointerdown',102,q.x+rr,q.y); FINGER('pointerup',102,q.x+rr,q.y); await WT(100); out.toggled=q.steps[4].on!==was; out.beyondShut=rr>shutR+4;
    q.steps[4].on=true; q.steps[4].deg=0; const d0=q.steps[4].deg, x0=q.x+R_PAD0()+8; FINGER('pointerdown',103,x0,q.y); for(let i=1;i<=6;i++){ FINGER('pointermove',103,x0+i*8,q.y); await WT(20); } out.bub=q.bub && q.bub.txt; FINGER('pointerup',103,x0+48,q.y); out.pulled=q.steps[4].deg-d0;
    await WT(1500); out.stillOpen=hitR(q)-4>shutR+8; await WT(2400); out.closed=Math.round(hitR(q)-4); CLR(); return out; };
  const seqPad = await page.evaluate(SEQ4), seqFone = await fone4.evaluate(SEQ4);
  check('a sequencer that is touched opens its sixteen pads out to the radius of the little piano\'s keys, so that a step is a finger wide (55 px at its outer end on a tablet, where a closed pad was 30) and its length can show its pitch; a tap out there switches the step, a pull along it raises the note, and three seconds after the last touch it closes again',
    [seqPad, seqFone].every(s=>s.shut===s.pad1 && s.open===s.want && s.open>s.shut+10 && s.toggled && s.beyondShut && s.pulled>=2 && s.stillOpen && s.closed===s.shut) && seqPad.stepWide>=50, { pad:seqPad, phone:seqFone });
  const harp4 = await page.evaluate(async()=>{ CLR(); await WT(500); const o=spawn('harp', CX, CY+TABLE_R*0.15); computePatch(); await WT(600); const st=harpStrings(o), mid=s=>({ x:(s.x1+s.x2)/2, y:(s.y1+s.y2)/2 }), p=mid(st[3]), q=mid(st[4]), between={ x:(p.x+q.x)/2, y:(p.y+q.y)/2 }, out={ gap:Math.round(Math.hypot(p.x-q.x,p.y-q.y)/2) };
    let c=CAP(); FINGER('pointerdown',104,between.x,between.y); FINGER('pointerup',104,between.x,between.y); await WT(600); out.miss=c.stop().loud; out.missFlash=!!o.strFlash[3] || !!o.strFlash[4];
    c=CAP(); FINGER('pointerdown',104,p.x+6,p.y+4); FINGER('pointerup',104,p.x+6,p.y+4); await WT(700); out.hit=c.stop().loud; out.flash=o.strFlash[3]>0; out.used=!!o.used; CLR(); return out; });
  check('a tap straight on a harp string plucks it (it took a stroke across a string: twelve taps on the strings gave silence): the string is heard, and a tap in the gap between two strings plucks neither', harp4.gap>14 && harp4.flash && harp4.hit>-45 && harp4.miss<-70 && !harp4.missFlash && harp4.used, harp4);

  // ---- 52. the voice block's ring, and a loop's ------------------------------------------------------------------------------------------------------
  const rings = await page.evaluate(async()=>{ CLR(); const m=spawn('mic', CX, CY-TABLE_R*0.4); computePatch(); await WT(150); const out={ rest:micSemis(m), wanted0:micFxWanted(m), says0:valueOf(m,'ring') };
    const sent=[]; m.voice={ node:{ connect(){}, disconnect(){} }, kill(){}, send(x){ sent.push(x); } }; const last=()=>(sent.filter(x=>x.type==='cfg').pop()||{ cfg:{} }).cfg.ratio;
    m.angle=TURN_MAX; applyParams(m); out.up=[micSemis(m), micFxWanted(m), +(last()||0).toFixed(3), valueOf(m,'ring')]; m.angle=0; applyParams(m); out.down=[micSemis(m), +(last()||0).toFixed(3), valueOf(m,'ring')]; m.angle=TAU/2; applyParams(m); out.home=[micSemis(m), +(last()||0).toFixed(3)]; m.voice=null;
    const snap=sceneJSON(); loadSceneFrom({ v:6, bpm:112, key:0, scaleIdx:0, objects:[{ type:'mic', nx:0, ny:-0.4, angle:0, arc:0.5, option:0 }] }); out.oldTable=micSemis(objects.find(o=>o.type==='mic')); CLR(); const m2=spawn('mic', CX, CY); m2.angle=TAU*0.75; const js=sceneJSON(); CLR(); loadSceneFrom(js); out.kept=micSemis(objects[0]); CLR(); loadSceneFrom(snap); CLR();
    const s=spawn('sampler', CX, CY-TABLE_R*0.4); computePatch(); for(let i=0;i<60 && !s.playing;i++) await WT(60); await WT(300); const p0=s.playing; s.angle=TURN_MAX; applyParams(s); const now=audio.ctx.currentTime; out.loop={ had:!!p0, recued:s.playing!==p0, inMs:Math.round((s.playAt-now)*1000), tune:loopTune(s), says:valueOf(s,'ring') };
    const p1=s.playing; s.arc=0.5; applyParams(s); out.loop.levelOnly=s.playing===p1; CLR(); return out; });
  check('the voice block\'s ring is the pitch of the voice (it did nothing): half way round is her own voice and needs no processor, fully up is an octave up (twice the pitch) and fully down an octave down, said as "12 semitones up" and "12 semitones down". A table kept before the change opens with her own voice whatever its ring pointed at',
    rings.rest===0 && !rings.wanted0 && rings.says0==='No change' && rings.up[0]===12 && rings.up[1] && Math.abs(rings.up[2]-2)<0.01 && rings.up[3]==='12 semitones up' && rings.down[0]===-12 && Math.abs(rings.down[1]-0.5)<0.01 && rings.down[2]==='12 semitones down' && rings.home[0]===0 && rings.oldTable===0 && rings.kept===6, rings);
  check('turning a loop\'s ring is heard as it is turned: the loop goes on at once and in step at its new pitch, a beat turned right up being tuned seven semitones higher (the ring used to set where the bar starts, and waited for the next bar line, up to two seconds of nothing); sliding its level does not restart it', rings.loop.had && rings.loop.recued && rings.loop.inMs<=60 && rings.loop.tune===7 && rings.loop.says==='7 semitones up' && rings.loop.levelOnly, rings.loop);

  // ---- 53. a block counts as on the table while its body is inside the rim --------------------------------------------------------------------------
  const rim = await page.evaluate(async()=>{ CLR(); const a=spawn('filter', CX-TABLE_R*0.3, CY), b=spawn('delay', CX+TABLE_R*0.3, CY); computePatch(); await WT(200); const out={ line:+rimIn().toFixed(1), body:+R_BODY().toFixed(1) };
    const to=async(o,id,dc)=>{ const pts=[]; for(let i=0;i<=12;i++) pts.push([o.x+(CX-o.x)*i/12, o.y+(CY+dc-o.y)*i/12]); await DRAG(id, pts); await WT(80); };
    await to(a, 105, TABLE_R-R_BODY()-12); out.kept=objects.includes(a); out.keptAt=Math.round(TABLE_R-Math.hypot(a.x-CX,a.y-CY)); await WT(700); out.label=a.lab ? [a.lab.side, a.lab.bad] : null;
    await to(b, 106, TABLE_R-R_BODY()+16); out.putAway=!objects.includes(b); CLR(); return out; });
  check('a block stays on the table while its whole body is inside the rim and is put away once its body crosses it (it stayed until its centre was 8 px from the rim, with its ring and its name under the tray); one left just inside keeps its name on the table', rim.line===rim.body && rim.kept && rim.keptAt>=rim.body && rim.label && rim.label[0]!=='below' && rim.label[1]===0 && rim.putAway, rim);

  // ---- 54. words in grey can be read, and a line's mend mark is a finger wide -------------------------------------------------------------------------
  const tone = await page.evaluate(()=>{ const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255), lin=c=>c<=0.04045 ? c/12.92 : Math.pow((c+0.055)/1.055,2.4), lum=c=>{ const [r,g2,b]=c.map(lin); return 0.2126*r+0.7152*g2+0.0722*b; }, cr=(a,b)=>{ const x=lum(hex(a)), y=lum(hex(b)); return +((Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)).toFixed(2); };
    const M=[[0.367322,0.860646,-0.227968],[0.280085,0.672501,0.047413],[-0.011820,0.042940,0.968881]], gam=c=>c<=0.0031308 ? c*12.92 : 1.055*Math.pow(c,1/2.4)-0.055, sim=c=>{ const l=c.map(lin); return M.map(r=>Math.max(0,Math.min(1,r[0]*l[0]+r[1]*l[1]+r[2]*l[2]))).map(gam); };
    const lab=c=>{ const [r,g2,b]=c.map(lin); const x=(0.4124*r+0.3576*g2+0.1805*b)/0.95047, y=0.2126*r+0.7152*g2+0.0722*b, z=(0.0193*r+0.1192*g2+0.9505*b)/1.08883, f=t=>t>0.008856 ? Math.cbrt(t) : 7.787*t+16/116; return [116*f(y)-16, 500*(f(x)-f(y)), 200*(f(y)-f(z))]; }, dE=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
    const src=document.documentElement.outerHTML;
    return { dim:COL.dim, onTray:cr(COL.dim,'#080e18'), onChip:cr(COL.dim,'#09101c'), onSheet:cr(COL.dim,'#090f1a'), onDisc:cr(COL.dim,'#121e33'), deutan:+dE(lab(sim(hex(COL.fx))), lab(sim(hex(COL.ctl)))).toFixed(1), plain:+dE(lab(hex(COL.fx)), lab(hex(COL.ctl))).toFixed(1), genCtl:+dE(lab(sim(hex(COL.gen))), lab(sim(hex(COL.ctl)))).toFixed(1), ctlOnGround:cr(COL.ctl,'#060a12'), oldPurple:/d98be0|217,\s*139,\s*224/i.test(src) }; });
  check('words in the dim grey meet 4.5:1 wherever they stand (6.2:1 on the tray, where the old grey was 3.5:1 and read as switched off)', tone.onTray>=4.5 && tone.onChip>=4.5 && tone.onSheet>=4.5 && tone.onDisc>=4.5, tone);
  check('to red-green colour-blind eyes the green and the purple families stay apart: 40 or more by CIE76 under the Machado deuteranopia matrix (they were 22 apart), with the purple still far from the yellow and 7:1 on the ground; the old orchid is nowhere left in the page', tone.deutan>=40 && tone.genCtl>=60 && tone.ctlOnGround>=7 && !tone.oldPurple, tone);
  const mend = await fone4.evaluate(async()=>{ CLR(); const s=spawn('sampler', CX, CY-TABLE_R*0.72); computePatch(); await WT(300); setMuted(s, true); const out={ reach:Math.round(Math.max(22, 22*S)), scaled:Math.round(22*S) };
    const x=s.x+20, y=CY-TABLE_R*0.72+hitR(s)+10; out.clearOfBlock=Math.hypot(x-s.x,y-s.y)>hitR(s) && Math.hypot(x-CX,y-CY)>centreR()+4; FINGER('pointerdown',107,x,y); FINGER('pointerup',107,x,y); await WT(100); out.mended=!s.muted; CLR(); return out; });
  check('a cut line is mended by a tap within a fingertip of it on a phone too: 22 px either side, 44 across (it was 18 px times the scale, 27 px across on a phone)', mend.reach>=22 && mend.scaled<22 && mend.clearOfBlock && mend.mended, mend);

  // ---- 55. targets a finger can find: the header, the help, the song's buttons ------------------------------------------------------------------------
  const TARGETS = async()=>{ popClose(); const sz=sel=>[...document.querySelectorAll(sel)].filter(el=>el.offsetParent!==null).map(el=>{ const r=el.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), el.id || el.textContent.trim().slice(0,12)]; });
    const out={ header:sz('header .chip.kid'), shelf:sz('.shelfBtn') }; popOpen('hint'); await WT(150); out.help=sz('#hint .tab, #hint .sheetX'); popClose(); popOpen('sheet'); await WT(150); out.sheet=sz('#sheet .chip, #sheet .seg button, #sheet .sheetX, #realHead'); popClose(); await WT(100);
    CLR(); const s=spawn('song', CX+TABLE_R*0.5, CY+TABLE_R*0.4); await WT(200); const b=songBtns(); out.song={ apart:Math.round(Math.min(b[1].x-b[0].x, b[2].x-b[1].x)), target:Math.round(2*Math.max(BTN_PX, Math.min(...b.map(q=>q.r))+4)) }; CLR(); return out; };
  const tgPad = await page.evaluate(TARGETS), tgFone = await fone4.evaluate(TARGETS);
  const small4 = t=>[...t.header, ...t.shelf, ...t.help, ...t.sheet].filter(q=>q[0]<44 || q[1]<44);
  check('every button in the header, the tray\'s switch, the help and the sheet behind the door is 44 px or more each way, on a tablet and a phone (the header\'s six are 48); the song\'s stop and save are 44 px targets that do not overlap', !small4(tgPad).length && !small4(tgFone).length && tgPad.header.length===6 && tgPad.header.every(q=>q[0]>=48 && q[1]>=48) && tgFone.header.every(q=>q[0]>=48 && q[1]>=48)
    && tgPad.help.length>=6 && tgPad.song.target>=44 && tgPad.song.apart>=tgPad.song.target && tgFone.song.target>=44 && tgFone.song.apart>=tgFone.song.target, { pad:small4(tgPad), phone:small4(tgFone), song:[tgPad.song, tgFone.song] });

  // ---- 56. a phone held sideways uses the side layout ------------------------------------------------------------------------------------------------
  const lowside = await open({ width:844, height:390 }, PHONE4);
  const side = await lowside.evaluate(async()=>{ await WT(300); const hb=document.querySelector('header').getBoundingClientRect(), tb=$('tray').getBoundingClientRect(), chips=[...document.querySelectorAll('header .chip.kid')].map(el=>el.getBoundingClientRect());
    let rule=''; for(const sh of document.styleSheets) for(const r of sh.cssRules) if(r.media && /landscape/.test(r.conditionText) && /max-height:\s*540px/.test(r.conditionText) && /coarse/.test(r.conditionText)) rule+=r.cssText;
    const out={ W:innerWidth, H:innerHeight, R:Math.round(TABLE_R), cy:Math.round(CY), head:[Math.round(hb.left), Math.round(hb.top), Math.round(hb.width), Math.round(hb.height)], tray:[Math.round(tb.left), Math.round(tb.right)], side:document.body.classList.contains('tray-side'),
      chips:chips.map(r=>[Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]), column:chips.every((r,i)=>i===0 || r.top>=chips[i-1].bottom-0.5), inView:chips.every(r=>r.left>=0 && r.right<=innerWidth && r.top>=0 && r.bottom<=innerHeight),
      discClear:CX-TABLE_R>tb.right && CX+TABLE_R<hb.left, safe:/safe-area-inset-right/.test(rule) && /safe-area-inset-left/.test(rule) && /safe-area-inset-bottom/.test(rule), demo:objects.length, labels:objects.map(o=>o.lab ? o.lab.bad : -1) };
    CLR(); const o=trayTap(document.querySelector('.spawn[data-type="osc"]')), q=trayTap(document.querySelector('.spawn[data-type="seq"]')), f=trayTap(document.querySelector('.spawn[data-type="filter"]')); computePatch(); await WT(400); out.taps=[o,q,f].map(b=>!!b && !wants(b) && Math.hypot(b.x-CX,b.y-CY)+R_BODY()<TABLE_R); CLR(); return out; });
  check('a phone held sideways uses the side layout: the tray stands down the left, the six header buttons stand in one column down the right (each still 48 px), and the disc between them takes the whole height: 374 px across on an 844 by 390 screen, where it was 243 between a header and a tray. Both columns keep clear of the notch and the home bar (safe-area insets). Blocks tapped there land working',
    side.side && side.R>=180 && Math.abs(side.cy-side.H/2)<=1 && side.head[0]>side.W*0.85 && side.head[3]>=side.H-2 && side.tray[0]<20 && side.column && side.inView && side.chips.length===6 && side.chips.every(c=>c[2]>=48 && c[3]>=48) && side.discClear && side.safe && side.demo===4 && side.labels.every(b=>b===0) && side.taps.every(Boolean), side);
  const lowHelp = await lowside.evaluate(async()=>{ popOpen('hint'); await WT(200); const r=$('hint').getBoundingClientRect(), out={ sheet:[Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)], H:innerHeight, scrolls:$('hint').querySelector('.sheetBody').scrollHeight>$('hint').querySelector('.sheetBody').clientHeight, close:(()=>{ const c=$('hintClose').getBoundingClientRect(); return [Math.round(c.width), Math.round(c.height)]; })() }; popClose(); return out; });
  check('on the sideways phone the help is a sheet at the side, the full height of the screen, with its 44 px close button (it was a box 320 px tall across the header and the tray)', lowHelp.sheet[3]>=lowHelp.H-2 && lowHelp.sheet[1]<=1 && lowHelp.scrolls && lowHelp.close[0]>=44 && lowHelp.close[1]>=44, lowHelp);
  await lowside.context().close();

  // ---- 57. the real table is left as it was ------------------------------------------------------------------------------------------------------------
  const tbl4 = await open({ width:1280, height:720 }, DESK4, { desktop:true });
  const real = await tbl4.evaluate(async()=>{ CLR(); setTable(true); TABLE.unit=38; resize(); await WT(200); const a=spawn('filter', CX-TABLE_R*0.4, CY-TABLE_R*0.2); a.body=true; const b=spawn('seq', CX+TABLE_R*0.35, CY+TABLE_R*0.55); b.body=true; computePatch(); await WT(500);
    const k=OFF; OFF=offOf(a); const out={ S:+S.toFixed(4), want:+(38/36.4).toFixed(4), split:R_SPLIT()===R_RING1(), px:[+labPx1().toFixed(2), +(9.5*S).toFixed(2)], side:[a.lab.side, b.lab.side], y:Math.round(a.lab.off-(R_ARC1()+6*S)), l2:a.lab.l2.length, grow:GROW.k, rim:rimIn(), link:LINK()===TABLE_R*0.6, open:(()=>{ b.openT=performance.now(); return seqOpenR(b)===R_PAD1(); })() }; OFF=k;
    setTable(false); await WT(200); CLR(); return out; });
  check('on the real table nothing has moved: sizes come from the printed markers and do not grow, the ring\'s band ends where it did, a label is as far from its block as it was and the size it was (9.5 times the scale) with its numbers showing (step 5a turns it to the nearest edge), the line a block is put away at is 8 px inside the rim, reach is 0.6 of the radius and a sequencer does not open',
    real.S===real.want && real.split && real.px[0]===real.px[1] && real.side.join()==='below,below' && real.y===0 && real.l2===1 && real.grow===1 && real.rim===8 && real.link && real.open, real);
  await tbl4.context().close(); await fone4.context().close(); await desk4.context().close();
  await page.evaluate(()=>{ CLR(); undoStack.length=0; undoLook(); });
  }

  // ================= step 5a: motion on the table; and four repairs to step 3 =================
  {   // its own scope
  const PHONE5='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1', DESK5='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
  /* More helpers in the page. CLOCK stops the page's clock and steps it by hand, so that what happens over a sixth of a second can be looked at frame by frame
     (this suite draws ten frames a second). FRAMES waits until that many frames have been drawn. INK counts the pixels in a box that pass a test: on the picture
     (the 2D scene under the glow) or on the sheet of words. LANDED waits until nothing is in the air. */
  const MORE = ()=>{
    window.CLOCK={ real:performance.now.bind(performance), T:0, on:false, stop(){ if(this.on) return; this.T=this.real(); this.on=true; performance.now=()=>CLOCK.T; }, step(ms){ this.T+=ms; }, go(){ if(!this.on) return; performance.now=this.real; this.on=false; } };
    window.FRAMES=async n=>{ for(let i=0;i<(n||2);i++) await new Promise(r=>requestAnimationFrame(r)); };
    window.INK=(which,x,y,r,test)=>{ const ctx=which==='words' ? wg : scene.getContext('2d'), k=which==='words' ? WDPR : DPR, d=ctx.getImageData(Math.round((x-r)*k), Math.round((y-r)*k), Math.max(1,Math.round(2*r*k)), Math.max(1,Math.round(2*r*k))).data; let n=0; for(let i=0;i<d.length;i+=4) if(test(d[i],d[i+1],d[i+2],d[i+3])) n++; return n; };
    window.LANDED=async()=>{ for(let i=0;i<60 && objects.some(o=>o.fly);i++) await WT(25); await WT(30); };
    window.TRAYPT=t=>{ const ic=document.querySelector('.spawn[data-type="'+t+'"] .chipico').getBoundingClientRect(); return { x:ic.left+ic.width/2, y:ic.top+ic.height/2, w:ic.width }; };
  };
  await page.evaluate(MORE);
  await page.evaluate(()=>{ setWords('simple', false); setShelf('blocks'); CLR(); undoStack.length=0; undoLook(); });

  // ---- repairs to step 3 ----------------------------------------------------------------------------------------------------------------------------
  // the song's hint on the table names the record block as the tray does
  const songSay = await page.evaluate(async()=>{ CLR(); await WT(200); const o=spawn('song', CX-TABLE_R*0.5, CY-TABLE_R*0.4); computePatch(); const seen=[], ft=CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText=function(t){ seen.push(String(t)); return ft.apply(this, arguments); };
    setWords('simple', false); await WT(400); const simple=seen.filter(t=>/its blob/i.test(t)).pop(); seen.length=0; setWords('synth', false); await WT(400); const synth=seen.filter(t=>/its blob/i.test(t)).pop();
    CanvasRenderingContext2D.prototype.fillText=ft; setWords('simple', false); const tray=document.querySelector('.spawn[data-type="rec"] .nm').textContent; destroyObject(o); await WT(100); return { simple, synth, tray }; });
  check('with a song block down and no blob yet, the hint under the play button names the block as the tray does: "Tap a record block" in simple words and "Tap a rec block" in Synth words, in sentence case (it said TAP A REC BLOCK whatever the words)',
    songSay.simple==='Tap a record block. Drag its blob to the rim.' && songSay.synth==='Tap a rec block. Drag its blob to the rim.' && songSay.tray==='Record', songSay);

  // tray buttons are 64 px or more on every screen, and the table still does not move with the shelf
  const narrow = [];
  for(const [w,h] of [[360,740],[375,667]]){ const p = await open({ width:w, height:h }, PHONE5);
    narrow.push(await p.evaluate(async()=>{ const out={ w:innerWidth, min:{}, R:[], cy:[], trayH:[] };
      for(const sh of ['play','blocks','more']){ setShelf(sh); await WT(120); out.min[sh]=+Math.min(...[...document.querySelectorAll('#'+SHELVES[sh]+' .spawn')].filter(b=>!b.hidden).map(b=>b.getBoundingClientRect().width)).toFixed(1); out.R.push(TABLE_R); out.cy.push(CY); out.trayH.push($('tray').offsetHeight); }
      out.ico=+document.querySelector('#dock .spawn .chipico').getBoundingClientRect().width.toFixed(1); out.slides=document.querySelector('#dock .srow').classList.contains('scrolls');
      /* the hands switch, with the two hands blocks out beside it: eleven buttons */
      setShelf('play'); hands.noCam=true; handsLook(); await WT(150);
      const fits=()=>{ const l=$('handsLbl'), b=$('handsBtn').getBoundingClientRect(), rg=document.createRange(); rg.selectNodeContents(l); const t=rg.getBoundingClientRect(), nx=document.querySelector('.spawn[data-type="conduct"] .nm'), rn=document.createRange(); rn.selectNodeContents(nx); const n=rn.getBoundingClientRect();
        return { txt:l.textContent, over:+Math.max(b.left-t.left, t.right-b.right).toFixed(1), gap:+(n.left-t.right).toFixed(1), lines:Math.round(t.height/13) }; };
      out.hands={}; for(const wd of ['Hands in the air','Hands are on','Starting','No camera']){ hands.word=wd; handsFit(); out.hands[wd]=fits(); }
      out.handsR=TABLE_R; out.handsTray=$('tray').offsetHeight; out.cols=[...document.querySelectorAll('#dock3 .spawn')].filter(b=>!b.hidden).length; return out; }));
    await p.context().close(); }
  const win700 = await open({ width:700, height:900 }, DESK5, { desktop:true });
  const w700 = await win700.evaluate(async()=>{ setShelf('more'); await WT(150); return { min:+Math.min(...[...document.querySelectorAll('#dock2 .spawn')].filter(b=>!b.hidden).map(b=>b.getBoundingClientRect().width)).toFixed(1), side:TRAY.side }; });
  await win700.context().close();
  check('tray buttons are 64 px wide or more on a phone 360 and 375 px wide and in a window 700 px wide, on every shelf, with pictures of 52 px or more: a row that cannot give its buttons that much slides instead, as the twelve blocks do in two rows at 375 (they were squeezed to 59 px at 360, where they stand whole in three rows now). The table is where it was whichever shelf is open',
    narrow.every(n=>Object.values(n.min).every(v=>v>=64) && n.ico>=52 && new Set(n.R).size===1 && new Set(n.cy).size===1 && new Set(n.trayH).size===1) && !narrow[0].slides && narrow[1].slides && w700.min>=64, { narrow:narrow.map(n=>({ w:n.w, min:n.min, slides:n.slides, R:n.R[0] })), w700 });
  const handsIpad = await page.evaluate(async()=>{ setShelf('play'); await WT(120); handsFit(); const t=$('handsLbl').textContent; setShelf('blocks'); return t; });
  check('on a phone, with the two hands blocks out beside it, the hands switch\'s words stay inside its own button on one line and clear of the next button\'s name: where "Hands in the air" does not fit it says "Hands", and "Hands on" for "Hands are on" (it ran 14 px into "Conductor"). The shelf is no taller and the table has not moved; down the side of a tablet it still says "Hands in the air"',
    narrow.every(n=>n.cols===13 && Object.values(n.hands).every(f=>f.over<=0.5 && f.gap>=4 && f.lines===1) && n.hands['Hands in the air'].txt==='Hands' && /^Hands (are )?on$/.test(n.hands['Hands are on'].txt) && n.handsR===n.R[0] && n.handsTray===n.trayH[0]) && handsIpad==='Hands in the air', { phones:narrow.map(n=>({ w:n.w, hands:n.hands })), handsIpad });

  // two fingers at the tray at once: two blocks, two undo steps
  const cdp5 = await page.context().newCDPSession(page);
  const tp = (x,y,id)=>({ x, y, id, radiusX:8, radiusY:8, force:0.5 });
  const two = await (async()=>{ await page.evaluate(()=>{ CLR(); undoStack.length=0; undoLook(); setShelf('blocks'); }); await page.waitForTimeout(300);
    const a = await page.evaluate(()=>TRAYPT('sampler')), b = await page.evaluate(()=>TRAYPT('osc')), st = ()=>page.evaluate(()=>({ n:objects.length, types:objects.map(o=>o.type).sort().join(), stack:undoStack.length }));
    await cdp5.send('Input.dispatchTouchEvent',{ type:'touchStart', touchPoints:[tp(a.x,a.y,1)] }); await page.waitForTimeout(60);
    await cdp5.send('Input.dispatchTouchEvent',{ type:'touchStart', touchPoints:[tp(a.x,a.y,1), tp(b.x,b.y,2)] }); await page.waitForTimeout(60);
    await cdp5.send('Input.dispatchTouchEvent',{ type:'touchEnd', touchPoints:[tp(b.x,b.y,2)] }); await page.waitForTimeout(60);
    await cdp5.send('Input.dispatchTouchEvent',{ type:'touchEnd', touchPoints:[] }); await page.waitForTimeout(700);
    const out = { both:await st() }; await page.tap('#undoChip'); await page.waitForTimeout(400); out.one=await st(); await page.tap('#undoChip'); await page.waitForTimeout(400); out.none=await st();
    /* and each finger carrying its block onto the disc */
    const g = await page.evaluate(()=>({ CX, CY, R:TABLE_R }));
    await cdp5.send('Input.dispatchTouchEvent',{ type:'touchStart', touchPoints:[tp(a.x,a.y,1)] }); await page.waitForTimeout(40);
    await cdp5.send('Input.dispatchTouchEvent',{ type:'touchStart', touchPoints:[tp(a.x,a.y,1), tp(b.x,b.y,2)] }); await page.waitForTimeout(40);
    for(let i=1;i<=10;i++){ await cdp5.send('Input.dispatchTouchEvent',{ type:'touchMove', touchPoints:[tp(a.x+(g.CX-130-a.x)*i/10, a.y+(g.CY+90-a.y)*i/10, 1), tp(b.x+(g.CX+130-b.x)*i/10, b.y+(g.CY+90-b.y)*i/10, 2)] }); await page.waitForTimeout(25); }
    await cdp5.send('Input.dispatchTouchEvent',{ type:'touchEnd', touchPoints:[tp(g.CX+130, g.CY+90, 2)] }); await page.waitForTimeout(60);
    await cdp5.send('Input.dispatchTouchEvent',{ type:'touchEnd', touchPoints:[] }); await page.waitForTimeout(600);
    out.carried=await st(); await page.tap('#undoChip'); await page.waitForTimeout(400); out.carriedOne=await st(); await page.tap('#undoChip'); await page.waitForTimeout(400); out.carriedNone=await st(); return out; })();
  check('two fingers taking two blocks from the tray at once make two undo steps: the first Undo takes one block back and the second the other, whether the blocks were tapped or each carried onto the disc (one Undo used to take both and the next did nothing)',
    two.both.n===2 && two.both.stack===2 && two.one.n===1 && two.one.stack===1 && two.none.n===0 && two.none.stack===0 && two.carried.n===2 && two.carried.stack===2 && two.carriedOne.n===1 && two.carriedNone.n===0 && two.carriedNone.stack===0, two);

  // ---- 58. a block tapped from the tray flies from its button to its seat, and is not on the table until it lands --------------------------------------
  const fly = await (async()=>{ await page.evaluate(()=>{ CLR(); undoStack.length=0; undoLook(); setShelf('blocks'); }); await page.waitForTimeout(700);
    const b = await page.evaluate(()=>TRAYPT('sampler'));
    await page.evaluate(()=>{ window.FLOG=[]; const t0=performance.now(); window.FTIMER=setInterval(()=>{ const o=objects[0], el=document.querySelector('.flyer'); let lv=0;
      if(o && o.an){ const w=new Float32Array(2048); o.an.getFloatTimeDomainData(w); for(let i=0;i<w.length;i+=4) lv=Math.max(lv, Math.abs(w[i])); }
      FLOG.push({ t:Math.round(performance.now()-t0), n:objects.length, away:o ? !!o.away : null, at:el ? (()=>{ const r=el.getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2, r.width]; })() : null,
        gain:o && o.out ? +o.out.gain.value.toFixed(3) : null, lv:+lv.toFixed(4), lab:!!(o && o.lab), born:!!(o && o.bornAt), stack:undoStack.length, z:el ? +getComputedStyle(el).zIndex : null }); }, 20); });
    await page.touchscreen.tap(b.x, b.y); await page.waitForTimeout(1500);
    return page.evaluate(b=>{ clearInterval(FTIMER); const o=objects[0], log=FLOG.filter(q=>q.n===1), air=log.filter(q=>q.away), down=log.filter(q=>!q.away), far=Math.hypot(o.x-b.x, o.y-b.y), d=q=>Math.hypot(q.at[0]-o.x, q.at[1]-o.y);
      const trayZ=+getComputedStyle($('tray')).zIndex;
      return { samples:log.length, startNear:air.length ? +(Math.hypot(air[0].at[0]-b.x, air[0].at[1]-b.y)/far).toFixed(2) : -1, endNear:air.length ? +(d(air[air.length-1])/far).toFixed(2) : -1, closer:air.every((q,i)=>!i || d(q) <= d(air[i-1])+far*0.08),
        w0:air.length ? Math.round(air[0].at[2]) : 0, w1:air.length ? Math.round(air[air.length-1].at[2]) : 0, body:Math.round(2.02*R_BODY()), pic:Math.round(b.w), overTray:air.every(q=>q.z > trayZ),
        landedAt:down.length ? down[0].t-log[0].t : -1, silent:air.every(q=>q.gain===0 && q.lv===0), unnamed:air.every(q=>!q.lab && !q.born), stackAtOnce:log[0].stack===1,
        heard:down.length ? Math.max(...down.map(q=>q.lv)) : 0, gainAfter:down.length ? down[down.length-1].gain : -1, named:down.length ? down[down.length-1].lab && down[down.length-1].born : false, flyerGone:!document.querySelector('.flyer'), onDisc:Math.hypot(o.x-CX,o.y-CY) < TABLE_R, seated:!!o.seated }; }, b); })();
  check('a block tapped from the tray flies from its button to its seat: its tray picture leaves the button, over the tray, gets nearer the seat all the way, grows to the size of the block and lands in about a third of a second. Until it lands the block is not on the table: it has no sound, no name and no rings; when it lands it is heard and named. Undo knows it from the tap (it used to be there, whole, in the frame after the tap)',
    fly.samples>10 && fly.startNear>=0 && fly.startNear<0.4 && fly.endNear<0.15 && fly.closer && fly.pic>=56 && fly.w0>=fly.pic-1 && fly.w0<=fly.pic+(fly.body-fly.pic)*0.45+1 && Math.abs(fly.w1-fly.body)<=fly.body*0.15 && fly.overTray && fly.landedAt>=280 && fly.landedAt<=700 && fly.silent && fly.unnamed && fly.stackAtOnce && fly.heard>0.01 && fly.gainAfter>0.9 && fly.named && fly.flyerGone && fly.onDisc && fly.seated, fly);

  // ---- 59. the flight on a stopped clock: a spring with a little overshoot, then the level sweeps up, the line grows and the name fades in ------------------
  const steps = await page.evaluate(async()=>{ CLR(); await WT(700); CLOCK.stop(); const btn=document.querySelector('.spawn[data-type="sampler"]'), b=TRAYPT('sampler'); const o=trayTap(btn); const out={ path:[], after:[] };
    for(const ms of [80,80,80,60]){ CLOCK.step(ms); await FRAMES(2); const el=document.querySelector('.flyer'); if(el){ const r=el.getBoundingClientRect(); out.path.push(+(((r.left+r.width/2)-b.x)/(o.x-b.x)).toFixed(3)); } }   // 80, 160, 240, 300 ms: how far along the way (across the screen: the hop is up and down)
    CLOCK.step(30); await FRAMES(2); out.landed=!o.fly && !o.away;   // 330 ms
    const am=(R_ARC0()+R_ARC1())/2, lvA=ARC_START+ARC_SPAN*o.arc*0.9, ax=o.x+Math.cos(lvA)*am, ay=o.y+Math.sin(lvA)*am, col=(r,g,b)=>r>110 && g>75 && b<125 && r>b+40;   // near the top of its level: lit only once the sweep has got there
    const mx=o.x+(CX-o.x)*0.55, my=o.y+(CY-o.y)*0.55, lit=(r,g,b)=>g>80;                                                                                          // past half way along its line to the middle
    const look=()=>({ arc:INK('scene', ax, ay, 5, col), line:INK('scene', mx, my, 18, lit), name:o.lab ? (()=>{ const d=wg.getImageData(Math.round(o.lab.x*WDPR), Math.round(o.lab.y*WDPR), Math.round(o.lab.w*WDPR), Math.round(o.lab.h*WDPR)).data; let m=0; for(let i=3;i<d.length;i+=4) m=Math.max(m, d[i]); return m; })() : 0 });
    CLOCK.step(15); await FRAMES(2); out.after.push(look());    // 15 ms after landing
    CLOCK.step(60); await FRAMES(2); out.after.push(look());    // 75 ms
    CLOCK.step(260); await FRAMES(2); out.after.push(look());   // 335 ms: everything has arrived
    CLOCK.go(); return out; });
  check('on a stopped clock the flight is a spring: most of the way by 80 ms, a little past its seat (under 9 %) on the way, and landed by 330 ms. Then its level sweeps up from nothing (the top of the level curve is not lit 15 ms after landing and is lit by a third of a second), its line grows out to the middle, and its name fades in',
    steps.path.length===4 && steps.path[0]>0.45 && steps.path[0]<0.99 && Math.max(...steps.path)>1.004 && Math.max(...steps.path)<1.09 && Math.abs(steps.path[3]-1)<0.03 && steps.landed
    && steps.after[0].arc===0 && steps.after[2].arc>0 && steps.after[0].line===0 && steps.after[2].line>0 && steps.after[0].name<80 && steps.after[1].name>steps.after[0].name && steps.after[2].name>240, steps);

  // ---- 60. a green block on its way changes nothing until it lands; a line that changes is seen to change -------------------------------------------------
  const join = await page.evaluate(async()=>{ CLR(); await WT(500); const osc=spawn('osc', CX-TABLE_R*0.45, CY-TABLE_R*0.35); computePatch(); rewireAudio(osc); applyParams(osc); touched(osc); await WT(500);
    CLOCK.stop(); const f=trayTap(document.querySelector('.spawn[data-type="filter"]')); CLOCK.step(150); await FRAMES(2);
    const out={ midAir:{ hop:osc.hop, filterAway:f.away, filterHop:f.hop, wants:wants(f) } }; CLOCK.step(200); await FRAMES(2);
    out.landed={ hop:osc.hop===f.id, was:osc.linkWas, pulse:(f.pulseAt||0)>0, fresh:performance.now()-osc.linkAt < 60 }; CLOCK.go(); await WT(300);
    /* a tone playing to the middle, and a filter brought into its reach, off to one side: the line to the middle draws back into the block, the new one grows out to the filter */
    CLR(); await WT(300); const o2=spawn('osc', CX-TABLE_R*0.7, CY), f2=spawn('filter', CX+TABLE_R*0.55, CY+TABLE_R*0.5); computePatch(); rewireAudio(o2); rewireAudio(f2); applyParams(o2); await WT(700);
    const lit=(r,g,b)=>g>80, old=[o2.x+130, o2.y], to={ x:o2.x+60, y:o2.y-196 }, nw=[o2.x+60*102/205, o2.y-196*102/205];   // a place on the old line clear of the tone's rings and of the middle; the filter's new place, in reach; a place on the new line between the two blocks' rings
    out.before={ hop:o2.hop, old:INK('scene', old[0], old[1], 20, lit), neu:INK('scene', nw[0], nw[1], 14, lit), reach:+(Math.hypot(to.x-o2.x, to.y-o2.y)/LINK()).toFixed(2) };
    CLOCK.stop(); f2.x=to.x; f2.y=to.y; computePatch(); out.hopped=o2.hop===f2.id && o2.linkWas==='C';
    CLOCK.step(10); await FRAMES(2); out.t10={ neu:INK('scene', nw[0], nw[1], 14, lit) };
    CLOCK.step(30); await FRAMES(2); out.t40={ old:INK('scene', old[0], old[1], 20, lit) };
    CLOCK.step(50); await FRAMES(2); out.t90={ old:INK('scene', old[0], old[1], 20, lit) };
    CLOCK.step(200); await FRAMES(2); out.t290={ old:INK('scene', old[0], old[1], 20, lit), neu:INK('scene', nw[0], nw[1], 14, lit), cleared:o2.linkWas==null };
    CLOCK.go(); return out; });
  check('a green block tapped while a tone is sounding changes nothing until it lands: in the air it is in nobody\'s patch and asks for nothing, and the tone still plays straight to the middle; when it lands the tone goes through it and it answers with a pulse. And a line that changes is seen to change: the old line draws back into its block over a tenth of a second (40 ms on it still reaches half way; by 90 ms it has drawn back past there) while the new one grows out to where it goes (not there at 10 ms, there by 290)',
    join.midAir.hop==='C' && join.midAir.filterAway && join.midAir.filterHop==='C' && join.midAir.wants==='' && join.landed.hop && join.landed.was==='C' && join.landed.pulse && join.landed.fresh
    && join.before.hop==='C' && join.before.reach<1 && join.before.old>0 && join.before.neu===0 && join.hopped && join.t10.neu===0 && join.t40.old>0 && join.t90.old===0 && join.t290.old===0 && join.t290.neu>0 && join.t290.cleared, join);

  // two taps in quick succession: the second lands the first, and both are seated on the table as it will be
  const quick = await page.evaluate(async()=>{ CLR(); await WT(500); undoStack.length=0; const a=trayTap(document.querySelector('.spawn[data-type="osc"]')); await WT(60); const mid={ away:!!a.away, fly:!!a.fly };
    const b=trayTap(document.querySelector('.spawn[data-type="filter"]')); const then={ aLanded:!a.away && !a.fly, bAway:!!b.away, flyers:document.querySelectorAll('.flyer').length }; await WT(40); const c=trayTap(document.querySelector('.spawn[data-type="delay"]')); await LANDED(); await WT(200);
    return { mid, then, patch:NOW().patch, says:NOW().says.filter(Boolean), stack:undoStack.length, flyers:document.querySelectorAll('.flyer').length }; });
  check('a second tray tap before the first block has landed lands the first at once, so each block is given its seat on the table as it will be: a tone, a filter and an echo tapped within a tenth of a second of each other end up as one line, tone through filter through echo, nobody asking for anything, three undo steps',
    quick.mid.away && quick.mid.fly && quick.then.aLanded && quick.then.bAway && quick.then.flyers===1 && quick.patch==='osc>filter filter>delay delay>C' && !quick.says.length && quick.stack===3 && quick.flyers===0, quick);

  // ---- 61. a block carried out of the tray is a tray picture until it is over the disc ---------------------------------------------------------------------
  const carry5 = await page.evaluate(async()=>{ CLR(); await WT(400); undoStack.length=0; const osc=spawn('osc', CX, CY-TABLE_R*0.78); computePatch(); rewireAudio(osc); applyParams(osc); await WT(300);
    const el=document.querySelector('#dock .spawn[data-type="filter"]'), r=el.getBoundingClientRect(), x0=r.left+r.width/2, y0=r.top+12, out={};
    const P=(type,x,y)=>el.dispatchEvent(new PointerEvent(type,{ clientX:x, clientY:y, pointerId:8, pointerType:'touch', bubbles:true, isPrimary:true }));
    const st=()=>{ const o=objects.find(q=>q.type==='filter'), fl=document.querySelector('.flyer'), fr=fl && fl.getBoundingClientRect(); return o ? { away:!!o.away, flyer:!!fl, at:fr ? [Math.round(fr.left+fr.width/2-o.x), Math.round(fr.top+fr.height/2-o.y)] : null, gain:o.out ? o.out.gain.value : null, oscHop:osc.hop==='C' ? 'C' : 'filter', near:+(Math.hypot(o.x-osc.x, o.y-osc.y)/LINK()).toFixed(2), lab:!!o.lab, born:!!o.bornAt } : null; };
    /* off the disc, but in reach of the tone that stands by the rim: outside it is nobody's */
    const ox=CX, oy=CY-TABLE_R-26; P('pointerdown',x0,y0); for(let i=1;i<=8;i++){ P('pointermove',x0+(ox-x0)*i/8,y0+(oy+70-y0)*i/8); await WT(8); } await WT(250); out.outside=st();
    const ix=CX, iy=CY-TABLE_R*0.35; for(let i=1;i<=8;i++){ P('pointermove',ox+(ix-ox)*i/8,oy+70+(iy-oy)*i/8); await WT(8); } await WT(250); out.inside=st();
    for(let i=1;i<=8;i++){ P('pointermove',ix+(ox-ix)*i/8,iy+70+(oy-iy)*i/8); await WT(8); } await WT(250); out.outAgain=st();
    P('pointerup',ox,oy+70); await WT(150); out.after={ n:objects.length, stack:undoStack.length, flyer:!!document.querySelector('.flyer'), toast:!$('toast').hidden };
    return out; });
  check('a block carried out of the tray by a finger is its tray picture, under the finger and over the tray, for as long as it is off the disc: no rings, no name, no sound, and a tone standing in its reach still plays to the middle (it used to be wired from wherever the finger was, with a line across the table). Over the disc it is a block, and the tone plays through it; carried off again it is a picture again, and let go there it is simply gone: no step for Undo, nothing to put back',
    carry5.outside && carry5.outside.away && carry5.outside.flyer && Math.abs(carry5.outside.at[0])<=2 && Math.abs(carry5.outside.at[1])<=2 && carry5.outside.gain===0 && carry5.outside.oscHop==='C' && carry5.outside.near<1 && !carry5.outside.lab
    && !carry5.inside.away && !carry5.inside.flyer && carry5.inside.oscHop==='filter' && carry5.inside.gain>0.9 && carry5.inside.lab && carry5.inside.born && carry5.outAgain.away && carry5.outAgain.flyer && carry5.outAgain.oscHop==='C'
    && carry5.after.n===1 && carry5.after.stack===0 && !carry5.after.flyer && !carry5.after.toast, carry5);

  // ---- 62. putting a block away has a body: amber rim, silent while held, shrinking toward the rim, a falling sound, and a way back --------------------------
  const bin = await page.evaluate(async()=>{ CLR(); await WT(400); undoStack.length=0; undoLook(); toastHide();
    const osc=spawn('osc', CX-TABLE_R*0.15, CY-TABLE_R*0.5), f=spawn('filter', CX+TABLE_R*0.12, CY-TABLE_R*0.3); computePatch(); for(const o of objects){ rewireAudio(o); applyParams(o); } await WT(600);
    const out={ before:{ hop:osc.hop===f.id, n:objects.length } }, a=-Math.PI*0.3, px=CX+Math.cos(a)*(TABLE_R+6), py=CY+Math.sin(a)*(TABLE_R+6), fx=f.x, fy=f.y;
    const amber=(r,g,b)=>r>170 && g>110 && b<130 && r>b+70, rim1=t=>INK('scene', CX+Math.cos(t)*(TABLE_R-1), CY+Math.sin(t)*(TABLE_R-1), 6, amber), rim=t=>Math.min(rim1(t-0.2), rim1(t+0.2)), level=()=>{ audio.masterAn.getFloatTimeDomainData(audio.masterWave); let m=0; for(const v of audio.masterWave) m=Math.max(m, Math.abs(v)); return +m.toFixed(4); };
    FINGER('pointerdown',9,f.x,f.y); for(let i=1;i<=10;i++){ FINGER('pointermove',9,f.x+(px-fx)*i/10,f.y+(py-fy)*i/10); await WT(8); } await WT(350);
    out.held={ away:!!f.away, oscHop:osc.hop, wants:wants(f), dim:+(f.dimK||0).toFixed(2), rimHere:rim(a), rimBeyond:rim1(a-0.7)+rim1(a+0.7)+rim1(a+Math.PI), inList:objects.includes(f), stack:undoStack.length };
    for(let i=1;i<=6;i++){ FINGER('pointermove',9,px+(fx-px)*i/6,py+(fy-py)*i/6); await WT(8); } await WT(350);
    out.back={ away:!!f.away, hop:osc.hop===f.id, rimHere:rim1(a-0.2)+rim1(a+0.2), dim:+(f.dimK||0).toFixed(2) };
    /* the tone itself held past the rim: the speakers go quiet while it is held there, and it sounds again when it is brought back */
    { const ox=osc.x, oy=osc.y, b2=-Math.PI*0.62, qx=CX+Math.cos(b2)*(TABLE_R+6), qy=CY+Math.sin(b2)*(TABLE_R+6); FINGER('pointerup',9,fx,fy); await WT(250); out.sound={ before:0 }; for(let i=0;i<10;i++){ await WT(100); out.sound.before=Math.max(out.sound.before, level()); }   // (the loudest of a second's looks, as for the level when it is back: see below)
      FINGER('pointerdown',10,ox,oy); for(let i=1;i<=8;i++){ FINGER('pointermove',10,ox+(qx-ox)*i/8,oy+(qy-oy)*i/8); await WT(8); } await WT(450); out.sound.held=level(); out.sound.away=!!osc.away; out.sound.gain=+osc.out.gain.value.toFixed(3);
      for(let i=1;i<=8;i++){ FINGER('pointermove',10,qx+(ox-qx)*i/8,qy+(oy-qy)*i/8); await WT(8); } FINGER('pointerup',10,ox,oy); await WT(250); out.sound.back=0; for(let i=0;i<10;i++){ await WT(100); out.sound.back=Math.max(out.sound.back, level()); }   // (a lone tone's level swells and sinks over about a second: the loudest of a second's readings, not whichever one a single look happens on)
      out.sound.stack=undoStack.length; undoStack.length=0; undoLook();
      FINGER('pointerdown',9,f.x,f.y); }
    { const gx=f.x, gy=f.y; for(let i=1;i<=6;i++){ FINGER('pointermove',9,gx+(px+12-gx)*i/6,gy+(py-12-gy)*i/6); await WT(8); } } await WT(120);
    const pk=PEAK(audio.uiBus); FINGER('pointerup',9,px,py); await WT(30);
    out.gone={ n:objects.length, stack:undoStack.length, ghosts:leavers.length, toastYet:!$('toast').hidden }; await WT(420);
    const t=$('toast'), tr=t.getBoundingClientRect(), b=$('toastBtn').getBoundingClientRect(), chrome=chromeRects();
    out.pill={ shown:!t.hidden, pill:t.classList.contains('pill'), txt:$('toastBtn').textContent, h:Math.round(b.height), w:Math.round(b.width), fall:pk(), ghosts:leavers.length,
      fromSpot:Math.round(Math.hypot(tr.left+tr.width/2-px, tr.top+tr.height/2-py)), onDisc:Math.hypot(tr.left+tr.width/2-CX, tr.top+tr.height/2-CY) < TABLE_R, clear:!chrome.some(rc=>tr.left<rc.right && rc.left<tr.right && tr.top<rc.bottom && rc.top<tr.bottom), inWin:tr.left>=0 && tr.top>=0 && tr.right<=innerWidth && tr.bottom<=innerHeight };
    out.btn={ x:b.left+b.width/2, y:b.top+b.height/2 }; return out; });
  await page.touchscreen.tap(bin.btn.x, bin.btn.y); await page.waitForTimeout(600);
  const binBack = await page.evaluate(async()=>{ const f=objects.find(o=>o.type==='filter'), osc=objects.find(o=>o.type==='osc'); const out={ n:objects.length, back:!!f, hop:!!f && osc.hop===f.id, stack:undoStack.length, toast:!$('toast').hidden, popped:!!f && !!f.bornAt };
    /* left alone the button goes after four seconds; and it goes at once when something else is done (its offer would be stale) */
    const a=-Math.PI*0.3, px=CX+Math.cos(a)*(TABLE_R+6), py=CY+Math.sin(a)*(TABLE_R+6); const away=async()=>{ const q=objects.find(o=>o.type==='filter'); FINGER('pointerdown',9,q.x,q.y); for(let i=1;i<=8;i++){ FINGER('pointermove',9,q.x+(px-q.x)*i/8,q.y+(py-q.y)*i/8); await WT(8); } FINGER('pointerup',9,px,py); await WT(450); };
    await away(); out.again=!$('toast').hidden; await WT(2800); out.at3700=!$('toast').hidden; await WT(1200); out.at4300=!$('toast').hidden; doUndo(); await WT(400);
    await away(); out.third=!$('toast').hidden; trayTap(document.querySelector('.spawn[data-type="sampler"]')); await WT(120); out.stale=!$('toast').hidden; await LANDED(); return out; });
  check('a block held past the rim is already off the table: it is out of the patch (the tone it was changing plays straight to the middle) and asks for nothing, it is dim, and the stretch of rim nearest it lights amber (and no other stretch); brought back it is in the patch again and the rim goes dark. A tone held past the rim is silent at the speakers for as long as it is held there, and sounds again when it comes back',
    bin.before.hop && bin.held.away && bin.held.oscHop==='C' && bin.held.wants==='' && bin.held.dim>0.9 && bin.held.rimHere>0 && bin.held.rimBeyond===0 && bin.held.inList && bin.held.stack===0
    && !bin.back.away && bin.back.hop && bin.back.rimHere===0 && bin.back.dim<0.1 && bin.sound.before>0.02 && bin.sound.away && bin.sound.held<0.002 && bin.sound.gain<0.01 && bin.sound.back>0.02, { before:bin.before, held:bin.held, back:bin.back, sound:bin.sound });
  check('let go past the rim, the block is put away as one undo step and is seen going: its picture shrinks and fades toward the rim for a fifth of a second, with a soft falling sound that no recording hears. Then a button stands on the table just inside the rim where it went, clear of the header and the tray, 44 px tall or more: "Put it back". Tapping it brings the block back where it stood, in the patch again',
    bin.gone.n===1 && bin.gone.stack===1 && bin.gone.ghosts===1 && !bin.gone.toastYet && bin.pill.shown && bin.pill.pill && bin.pill.txt==='Put it back' && bin.pill.h>=44 && bin.pill.fall>-45 && bin.pill.ghosts===0 && bin.pill.fromSpot<130 && bin.pill.onDisc && bin.pill.clear && bin.pill.inWin
    && binBack.n===2 && binBack.back && binBack.hop && binBack.stack===0 && !binBack.toast && binBack.popped, { gone:bin.gone, pill:bin.pill, back:{ n:binBack.n, hop:binBack.hop, stack:binBack.stack } });
  check('"Put it back" stays for four seconds and then goes by itself; and it goes at once when something else is done, because it would then be offering to undo the wrong thing',
    binBack.again && binBack.at3700 && !binBack.at4300 && binBack.third && !binBack.stale, { again:binBack.again, at3700:binBack.at3700, at4300:binBack.at4300, third:binBack.third, stale:binBack.stale });

  // ---- 63. a face that turns over; a press that is seen; a hold that is not a tap ---------------------------------------------------------------------------
  const flip = await page.evaluate(async()=>{ CLR(); await WT(400); toastHide(); const o=spawn('osc', CX-TABLE_R*0.2, CY+TABLE_R*0.35); computePatch(); rewireAudio(o); applyParams(o); await WT(500); const out={};
    FINGER('pointerdown',4,o.x,o.y); await WT(260); out.pressed=+(o.pressK||0).toFixed(2); out.faceDown=o.option; FINGER('pointerup',4,o.x,o.y); await WT(30);
    out.up={ face:o.option, flip:!!o.flip && o.flip.from===0, faceAt:performance.now()-(o.faceAt||-1e9) < 200, pulse:performance.now()-(o.pulseAt||-1e9) < 200 }; await WT(330);
    const white=(r,g,b,a)=>a>200 && r>230 && g>230 && b>230, s=o.said;
    out.plate=s ? { txt:s.txt, clear:Math.hypot(s.x-o.x, s.y-o.y) > R_ARC1(), ink:INK('words', s.x, s.y, 16, white), title:o.lab.l1 } : null; out.released=+(o.pressK||0).toFixed(2); out.flipDone=!o.flip;
    await WT(1000); out.plateGone=s ? INK('words', s.x, s.y, 16, white) : -1;
    /* a press held still for longer than a tap is a hold: its pressed look lets go, and nothing flips when the finger lifts */
    const f0=o.option; FINGER('pointerdown',4,o.x,o.y); await WT(260); const mid=+(o.pressK||0).toFixed(2); await WT(850); out.hold={ mid, late:+(o.pressK||0).toFixed(2) }; FINGER('pointerup',4,o.x,o.y); await WT(80); out.hold.flipped=o.option!==f0;
    /* the row of dots still steps it, and the dot goes with it */
    const rp=(R_ARC0()+R_ARC1())/2; FINGER('pointerdown',4,o.x+rp*Math.sin(0.3),o.y+rp*Math.cos(0.3)); FINGER('pointerup',4,o.x+rp*Math.sin(0.3),o.y+rp*Math.cos(0.3)); await WT(40); out.dots={ face:o.option, from:o.flip ? o.flip.pip : -1 };
    /* a recorder waits a third of a second for a second tap before it flips: the wait is shown, and the flip turns over like any other */
    const r=spawn('rec', CX+TABLE_R*0.4, CY+TABLE_R*0.3); computePatch(); rewireAudio(r); await WT(300); const r0=r.option; FINGER('pointerdown',5,r.x,r.y); FINGER('pointerup',5,r.x,r.y); await WT(150);
    out.rec={ waiting:!!r.tapAt, faceYet:r.option===r0 }; await WT(350); out.rec.flipped=r.option!==r0; out.rec.turned=performance.now()-(r.faceAt||-1e9) < 400; return out; });
  check('a block under a finger is seen to be pressed (its body goes down), and a tap on its middle turns its face over: the picture turns in about a sixth of a second, a ring runs out from the block, and the new face\'s name is written large beside the block, clear of the fingertip, for most of a second and then goes',
    flip.pressed>0.9 && flip.faceDown===0 && flip.up.face===1 && flip.up.flip && flip.up.faceAt && flip.up.pulse && flip.plate && flip.plate.txt==='Saw' && flip.plate.clear && flip.plate.ink>20 && flip.released<0.1 && flip.flipDone && flip.plateGone===0, flip);
  check('a press held still for longer than about two thirds of a second is a hold, not a tap: the pressed look lets go and nothing flips when the finger lifts (a child who held a block with one finger got a face she had not asked for). A tap on the row of dots still steps the face, and a recorder shows that it is waiting for a second tap before it flips',
    flip.hold.mid>0.9 && flip.hold.late<0.1 && !flip.hold.flipped && flip.dots.face===2 && flip.dots.from===1 && flip.rec.waiting && flip.rec.faceYet && flip.rec.flipped && flip.rec.turned, { hold:flip.hold, dots:flip.dots, rec:flip.rec });

  // ---- 64. two blocks pushed together: a flash where they meet, a click, and red at once -------------------------------------------------------------------
  const bump = await page.evaluate(async()=>{ CLR(); await WT(400); const osc=spawn('osc', CX-TABLE_R*0.4, CY+TABLE_R*0.1), f=spawn('filter', CX+TABLE_R*0.05, CY+TABLE_R*0.1); computePatch(); for(const o of objects){ rewireAudio(o); applyParams(o); } await WT(500);
    const out={}, y=osc.y, x0=osc.x, x1=f.x-bumpR(osc,f)+6; sparks.length=0; const pk=PEAK(audio.uiBus);
    FINGER('pointerdown',6,x0,y); for(let i=1;i<=12;i++){ FINGER('pointermove',6,x0+(x1+10-x0)*i/12,y); await WT(8); } await WT(40);
    const sp=sparks[0]; out.now={ hard:osc.hard===f.id, sparks:sparks.length, between:sp ? Math.abs(sp.x-(osc.x+f.x)/2)<2 && Math.abs(sp.y-(osc.y+f.y)/2)<2 : false, red:!!(sp && sp.on), both:visNow()-osc.flashAt < 0.4 && visNow()-f.flashAt < 0.4 };
    await WT(600); out.click=pk(); const red=(r,g,b)=>r>170 && g<140 && b<140 && r>g+60, mx=(osc.x+f.x)/2;
    out.clasp=INK('scene', mx, y, 14, red); out.overlap=Math.hypot(osc.x-f.x, osc.y-f.y) < 2*R_BODY();
    const fx0=x1+10, tx=x0, ty=y+TABLE_R*0.3; for(let i=1;i<=8;i++){ FINGER('pointermove',6,fx0+(tx-fx0)*i/8,y+(ty-y)*i/8); await WT(8); } FINGER('pointerup',6,tx,ty); await WT(500);
    out.apart={ hard:osc.hard===f.id, hop:osc.hop===f.id, far:Math.hypot(osc.x-f.x, osc.y-f.y) > 2.5*R_BODY(), line:INK('scene', (osc.x+f.x)/2, (osc.y+f.y)/2, 14, (r,g,b)=>r>90 && r>g+35 && r>b+25) }; return out; });
  check('two blocks pushed together until they bump are seen and heard to join: a flash where the two meet, both blocks answer, two quick ticks, and a red clasp across the place where they touch while they still stand body to body (the red used to show only once they had been pulled apart). Pulled apart they stay joined by the red line',
    bump.now.hard && bump.now.sparks===1 && bump.now.between && bump.now.red && bump.now.both && bump.click>-45 && bump.overlap && bump.clasp>0 && bump.apart.hard && bump.apart.hop && bump.apart.far && bump.apart.line>0, bump);

  // ---- 65. a ring turned against its end says so --------------------------------------------------------------------------------------------------------------
  const end = await page.evaluate(async()=>{ CLR(); await WT(400); const f=spawn('filter', CX, CY-TABLE_R*0.45); computePatch(); rewireAudio(f); await WT(400); const rr=(R_RING0()+R_RING1())/2, at=a=>[f.x+Math.cos(a)*rr, f.y+Math.sin(a)*rr], out={ ticks:0 };
    const ut=uiTick; let n=0; uiTick=function(){ n++; return ut.apply(this, arguments); };
    const a0=f.angle; FINGER('pointerdown',3,...at(a0)); for(let i=1;i<=10;i++){ FINGER('pointermove',3,...at(a0+i*0.12)); await WT(6); } out.free={ ticks:n, endAt:f.endAt||0 };
    for(let i=11;i<=40;i++){ FINGER('pointermove',3,...at(a0+i*0.12)); await WT(6); } out.pinned={ ticks:n, max:Math.abs(f.angle-TURN_MAX)<1e-6, endAt:performance.now()-(f.endAt||-1e9) < 600, dir:f.endDir };
    const e1=f.endAt; for(let i=41;i<=46;i++){ FINGER('pointermove',3,...at(a0+i*0.12)); await WT(6); } out.still={ ticks:n, same:f.endAt===e1 };
    FINGER('pointerup',3,...at(a0+46*0.12)); uiTick=ut; return out; });
  check('a ring turned against its end answers once, with a tick and a give of its handle, and not again however long the finger keeps pushing; turning it where it is free ticks nothing (a ring at its end used to do nothing at all)',
    end.free.ticks===0 && !end.free.endAt && end.pinned.ticks===1 && end.pinned.max && end.pinned.endAt && end.pinned.dir===1 && end.still.ticks===1 && end.still.same, end);

  // ---- 66. a table changed wholesale goes and comes a few blocks at a time; after an Undo the block that changed flashes ------------------------------------
  const turn = await page.evaluate(async()=>{ CLR(); await WT(400); undoStack.length=0; undoLook(); toastHide(); leavers.length=0;
    const osc=spawn('osc', CX-TABLE_R*0.45, CY-TABLE_R*0.3), f=spawn('filter', CX-TABLE_R*0.1, CY-TABLE_R*0.1), b=spawn('sampler', CX+TABLE_R*0.4, CY+TABLE_R*0.4); computePatch(); for(const o of objects){ rewireAudio(o); applyParams(o); } await WT(700);
    const out={}, by=t=>objects.find(o=>o.type===t), rr=(R_RING0()+R_RING1())/2, lit=o=>visNow()-o.flashAt < 0.5 && performance.now()-(o.pulseAt||-1e9) < 600, calm=o=>!o.pulseAt && !o.pops && !o.glide && (o.linkAt||-1e9) < 0;   // (a loop flashes by itself at the top of every bar: the ring is what an Undo adds)
    /* a small turn of the filter's ring, undone */
    FINGER('pointerdown',2,f.x+Math.cos(f.angle)*rr,f.y+Math.sin(f.angle)*rr); for(let i=1;i<=5;i++){ FINGER('pointermove',2,f.x+Math.cos(f.angle-0.1)*rr,f.y+Math.sin(f.angle-0.1)*rr); await WT(8); } FINGER('pointerup',2,f.x+Math.cos(f.angle)*rr,f.y+Math.sin(f.angle)*rr); await WT(500);
    const turned=by('filter').angle; doUndo(); await WT(60); out.turn={ undone:Math.abs(by('filter').angle-turned)>0.05, flashed:lit(by('filter')), others:calm(by('osc')) && calm(by('sampler')), ghosts:leavers.length, n:objects.length }; await WT(600);
    /* a move, undone: it goes back to its place, and flashes */
    const s0=by('sampler'), from=[s0.x, s0.y], to=[CX+TABLE_R*0.1, CY+TABLE_R*0.55]; FINGER('pointerdown',2,s0.x,s0.y); for(let i=1;i<=8;i++){ FINGER('pointermove',2,from[0]+(to[0]-from[0])*i/8,from[1]+(to[1]-from[1])*i/8); await WT(8); } FINGER('pointerup',2,to[0],to[1]); await WT(400);
    const was=[by('sampler').x, by('sampler').y], moved=Math.hypot(was[0]-from[0], was[1]-from[1]); doUndo(); await WT(40); const s1=by('sampler');
    out.move={ moved:Math.round(moved), home:Math.hypot(s1.x-from[0], s1.y-from[1])<1.5, glideFrom:s1.glide ? Math.round(Math.hypot(s1.glide.x-was[0], s1.glide.y-was[1])) : -1, flashed:lit(s1), others:calm(by('osc')) && calm(by('filter')) }; await WT(600); out.move.glideOver=!by('sampler').glide;
    /* a block added, undone: it is seen leaving. Then the whole table emptied: every block is seen leaving, a little after the one before */
    trayTap(document.querySelector('.spawn[data-type="harp"]')); await LANDED(); await WT(300); doUndo(); await WT(40); out.add={ n:objects.length, ghosts:leavers.length, others:objects.every(calm) }; await WT(500); out.add.gone=leavers.length;
    $('clearChip').click(); await WT(40); const now=performance.now(); out.clear={ n:objects.length, ghosts:leavers.length, stagger:leavers.length ? Math.round(Math.max(...leavers.map(L=>L.t))-Math.min(...leavers.map(L=>L.t))) : -1, outward:leavers.every(L=>L.to && Math.hypot(L.to[0]-CX, L.to[1]-CY) > Math.hypot(L.x-CX, L.y-CY)), toast:!$('toast').hidden }; await WT(700); out.clear.gone=leavers.length;
    /* Undo brings them back: they pop in one after another, and none of them is drawn before its turn */
    doUndo(); await WT(20); const t=performance.now(), born=objects.map(o=>Math.round(o.bornAt-t)).sort((p,q)=>p-q); out.back={ n:objects.length, born, pops:objects.every(o=>o.pops), heard:objects.every(o=>!o.away) }; await WT(700); out.back.settled=objects.every(o=>!o.pops && o.lab);
    /* the demo: what was there leaves, the seven arrive 45 ms apart */
    $('demoChip').click(); await WT(20); const t2=performance.now(), bd=objects.map(o=>Math.round(o.bornAt-t2)).sort((p,q)=>p-q); out.demo={ n:objects.length, ghosts:leavers.length, gaps:bd.slice(1).map((v,i)=>v-bd[i]), span:bd[bd.length-1]-bd[0], stack:undoStack.length }; await WT(900); CLR(); toastHide(); return out; });
  check('after an Undo the block that changed flashes and sends out a ring, and no other block stirs: undoing a small turn of a ring flashes that block; undoing a move sends the block back to its place over a fifth of a second and flashes it',
    turn.turn.undone && turn.turn.flashed && turn.turn.others && turn.turn.ghosts===0 && turn.turn.n===3 && turn.move.moved>60 && turn.move.home && turn.move.glideFrom>=0 && turn.move.glideFrom<3 && turn.move.flashed && turn.move.others && turn.move.glideOver, { turn:turn.turn, move:turn.move });
  check('a table changed wholesale is not swapped between two frames: a block an Undo takes away is seen leaving while the others do not stir; an emptied table\'s blocks all leave outward, each a little after the one before; brought back by Undo they pop in 45 ms apart, heard at once and none drawn before its turn; and the demo\'s seven arrive the same way while what was there leaves',
    turn.add.n===3 && turn.add.ghosts===1 && turn.add.others && turn.add.gone===0 && turn.clear.n===0 && turn.clear.ghosts===3 && turn.clear.stagger>=25 && turn.clear.stagger<=40 && turn.clear.outward && turn.clear.toast && turn.clear.gone===0
    && turn.back.n===3 && turn.back.pops && turn.back.heard && turn.back.born[2]-turn.back.born[0]>=85 && turn.back.born[2]-turn.back.born[0]<=95 && turn.back.settled && turn.demo.n===7 && turn.demo.ghosts===3 && turn.demo.gaps.every(g=>g>=44 && g<=46) && turn.demo.span>=265 && turn.demo.span<=275, { add:turn.add, clear:turn.clear, back:turn.back, demo:turn.demo });

  // ---- 67. the picture of a sound on its line stands still for a steady note -----------------------------------------------------------------------------------
  const scope = await page.evaluate(async()=>{ CLR(); await WT(400); const o=spawn('osc', CX-TABLE_R*0.4, CY-TABLE_R*0.3); computePatch(); rewireAudio(o); applyParams(o); await WT(800);
    /* eight pictures of the line, 37 ms apart: how well the worst of them matches the first, where 1 is the same shape in the same place, 0 no likeness and -1 the same shape upside down
       (a likeness and not a difference, because a tone is two voices a few cents apart and its height breathes as they beat) */
    const match=a=>{ let worst=1; for(let i=1;i<a.length;i++){ let ab=0, aa=0, bb=0; for(let k=0;k<a[i].length;k++){ ab+=a[i][k]*a[0][k]; aa+=a[i][k]*a[i][k]; bb+=a[0][k]*a[0][k]; } worst=Math.min(worst, ab/Math.sqrt(aa*bb+1e-12)); } return +worst.toFixed(3); };
    const take=async (trig, loud)=>{ const a=[]; for(let i=0;i<8;i++){ if(loud) await loud(); o.an.getFloatTimeDomainData(o.wave); o.scopeAt=-1; a.push(Float32Array.from(trig ? scopeOf(o) : o.wave.subarray(o.wave.length-512))); await WT(37); } return a; };
    const out={ hz:Math.round(oscFreq(o)), sine:match(await take(true)), sineAsItWas:match(await take(false)), len:scopeOf(o).length, buffer:o.wave.length };
    { o.an.getFloatTimeDomainData(o.wave); o.scopeAt=-1; const w=scopeOf(o); out.startsRising=w[0]>=0 && w[0]<0.2*Math.max(...w) && w[12]>w[0]; }
    /* The low note. A tone's two voices cancel as they beat: at 55 Hz once in 2.4 s, and for a few hundredths of a second there the wave passes through nothing inside one picture, so a picture
       taken then is like no other (0.86 to 0.92). Whether one of the eight was taken then was down to how fast the machine had run since the block was put down: never alone, and in two whole
       runs of three after the sealing step. So the wave's height is watched for one whole breath, and each of the eight pictures is taken while it stands at half its crest or more: the note is
       asked to stand still where it is sounding. */
    o.angle=0; applyParams(o); await WT(600);
    { const tall=()=>{ o.an.getFloatTimeDomainData(o.wave); let m=0; for(const v of o.wave) m=Math.max(m, Math.abs(v)); return m; }; let crest=0, least=1; const t0=performance.now(); while(performance.now()-t0<2600){ crest=Math.max(crest, tall()); await WT(25); }
      const loud=async()=>{ const t1=performance.now(); while(tall()<0.5*crest && performance.now()-t1<3000) await WT(20); least=Math.min(least, tall()/crest); };
      out.low={ hz:Math.round(oscFreq(o)), match:match(await take(true, loud)), least:+least.toFixed(2) }; }
    /* a saw is two voices a few cents apart sliding past each other, so its shape really does change from one moment to the next: what can be asked of its picture is that it always starts in the same kind of place, where the wave comes up through nought */
    o.angle=(26/48)*TAU; setOption(o, 1); applyParams(o); await WT(600); out.sawStarts=(await take(true)).every(w=>{ let m=0; for(const v of w) m=Math.max(m, Math.abs(v)); return w[0]>=0 && w[0]<0.25*m && w[6]>w[0]; });
    await WT(300); out.level=+(o.lv||0).toFixed(3); return out; });
  check('the picture of a sound on its line stands still for a steady note: eight pictures of a sine, 37 ms apart, start where the wave comes up through nought and lie on top of each other (each is the first one\'s likeness to 0.95 or better; taken as they were, from wherever the buffer began, one of them was nearer its opposite), and so does a note as low as 55 Hz, looked at while it sounds at half its height or more (where its two voices cancel, once in 2.4 s, there is nothing to hold still); a saw, whose two voices slide past each other, always starts where it comes up through nought. The picture is still 512 samples long, and the block\'s level is read as before',
    scope.len===512 && scope.buffer===2048 && scope.sine>=0.95 && scope.sineAsItWas<0.5 && scope.startsRising && scope.low.hz<=56 && scope.low.match>=0.95 && scope.low.least>=0.5 && scope.sawStarts && scope.level>0.05, scope);

  // ---- 68. pictures that move with their notes ------------------------------------------------------------------------------------------------------------------
  const pict = await page.evaluate(async()=>{ CLR(); await WT(300); const d=spawn('drums', CX-TABLE_R*0.45, CY+TABLE_R*0.1), osc=spawn('osc', CX+TABLE_R*0.3, CY-TABLE_R*0.45), dl=spawn('delay', CX+TABLE_R*0.25, CY-TABLE_R*0.08); computePatch(); for(const o of objects){ rewireAudio(o); applyParams(o); } await WT(800);
    /* a stand-in for the canvas that notes, for every stroke of a picture, how far down it had been moved and in what colour it was drawn */
    const glyph=o=>{ const calls=[], st=[0]; let ss='';
      const spy=new Proxy({}, { get(_,k){ if(k==='save') return ()=>st.push(st[st.length-1]); if(k==='restore') return ()=>{ if(st.length>1) st.pop(); }; if(k==='translate') return (x,y)=>{ st[st.length-1]+=y; }; if(k==='stroke') return path=>calls.push({ path, ty:st[st.length-1], ss });
        if(k==='strokeStyle') return ss; if(k==='measureText') return ()=>({ width:10 }); if(k==='createLinearGradient' || k==='createRadialGradient') return ()=>({ addColorStop(){} }); return ()=>{}; }, set(_,k,v){ if(k==='strokeStyle') ss=v; return true; } });
      const g0=g; g=spy; try{ drawGlyph(o, COL.gen, R_BODY(), 1); } finally{ g=g0; } return calls; };
    const P=pictoPaths('drums').sub, sticks=()=>{ const c=glyph(d), of=i=>c.find(q=>q.path===P[i]) || {}; return { left:+(of(2).ty-of(0).ty).toFixed(1), right:+(of(3).ty-of(0).ty).toFixed(1), skin:of(1).ss, whole:of(0).ty===of(1).ty }; };
    const out={ rest:sticks() }; drumHit(d, 0, 0.8); out.kick=sticks(); await WT(450); out.after=sticks(); drumHit(d, 1, 0.8); out.snare=sticks(); await WT(300);
    /* the echo: a light steps along its bars while a sound goes through it, and not when none does */
    const lit=async()=>{ const seen=new Set(); let bars=0; for(let i=0;i<16;i++){ const c=glyph(dl).filter(q=>!q.path); bars=c.length; c.forEach((q,k)=>{ if(q.ss!==COL.gen) seen.add(k); }); await WT(70); } return { bars, lit:[...seen].sort() }; };
    out.through=osc.hop===dl.id; out.sounding=await lit(); setMuted(osc, true); await WT(3200); out.silent=await lit(); setMuted(osc, false); return out; });
  check('the drum\'s sticks strike: a pad on the left brings the left stick down onto the skin, which lights, and a pad on the right the right one, and each goes back up (the whole picture used to jump). The echo\'s bars are lit one after another, at the echo\'s own pace, while a sound is going through it, and none is lit when nothing is',
    pict.rest.left===0 && pict.rest.right===0 && pict.rest.whole && pict.kick.left>1.5 && pict.kick.right===0 && pict.kick.skin!==pict.rest.skin && pict.after.left===0 && pict.snare.right>1.5 && pict.snare.left===0
    && pict.through && pict.sounding.bars>=3 && pict.sounding.lit.length>=2 && pict.silent.lit.length===0, pict);

  // ---- 69. a touch is answered more strongly than the idle beat --------------------------------------------------------------------------------------------------
  const lumOf = async (p, cx, cy, r0, r1)=>{ const b64 = (await p.screenshot({ clip:{ x:Math.round(cx-r1), y:Math.round(cy-r1), width:Math.round(2*r1), height:Math.round(2*r1) } })).toString('base64');
    return p.evaluate(async([b64,r0,r1])=>{ const im=new Image(); im.src='data:image/png;base64,'+b64; await im.decode(); const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const x=c.getContext('2d'); x.drawImage(im,0,0); const d=x.getImageData(0,0,c.width,c.height).data, k=c.width/(2*r1); let sum=0, n=0;
      for(let j=0;j<c.height;j++) for(let i=0;i<c.width;i++){ const rr=Math.hypot(i/k-r1, j/k-r1); if(rr>=r0 && rr<=r1){ const q=(j*c.width+i)*4; sum+=0.299*d[q]+0.587*d[q+1]+0.114*d[q+2]; n++; } } return sum/n; }, [b64,r0,r1]); };
  const glowAt = await page.evaluate(async()=>{ CLR(); toastHide(); await WT(900); return { cx:CX, cy:CY, px:CX+TABLE_R*0.5, py:CY+TABLE_R*0.2, ring:0.1*0.55*innerHeight, n:objects.length }; });
  const idle = []; for(let i=0;i<6;i++){ idle.push(await lumOf(page, glowAt.cx, glowAt.cy, 60, 140)); await page.waitForTimeout(130); }
  await page.evaluate(async()=>{ CLOCK.stop(); await FRAMES(2); }); const before = await lumOf(page, glowAt.px, glowAt.py, glowAt.ring-11, glowAt.ring+11);
  await page.evaluate(async p=>{ FINGER('pointerdown',11,p.px,p.py); FINGER('pointerup',11,p.px,p.py); CLOCK.step(100); await FRAMES(2); }, glowAt); const touched5 = await lumOf(page, glowAt.px, glowAt.py, glowAt.ring-11, glowAt.ring+11);
  await page.evaluate(()=>CLOCK.go());
  const glow5 = { idleSwing:+(Math.max(...idle)-Math.min(...idle)).toFixed(2), touchLift:+(touched5-before).toFixed(2) };
  check('a touch is answered more strongly than the beat that idles under it: on an empty, silent table the middle of the disc does not breathe with the beat at all (it used to lift by 6 to 13 levels of 255 on every beat), and the ring that a finger sends out across the glass lifts the picture where it passes by 5 levels or more',
    glowAt.n===0 && glow5.idleSwing<2.5 && glow5.touchLift>=5 && glow5.touchLift>2*glow5.idleSwing, glow5);

  // ---- 70. with reduced motion the movement goes and the acknowledgements stay ------------------------------------------------------------------------------------
  const calm5 = await open({ width:1180, height:820 }, IPAD_UA, { context:{ reducedMotion:'reduce' } }); await calm5.evaluate(MORE);
  const still = await calm5.evaluate(async()=>{ CLR(); await WT(400); setShelf('blocks'); undoStack.length=0; const out={ reduced:REDUCED };
    const o=trayTap(document.querySelector('.spawn[data-type="osc"]')); out.tap={ away:!!o.away, flyer:!!document.querySelector('.flyer'), born:!!o.bornAt, flash:visNow()-o.flashAt < 0.3 }; await WT(500); out.heard=o.out.gain.value>0.9 && !!o.lab;
    FINGER('pointerdown',4,o.x,o.y); FINGER('pointerup',4,o.x,o.y); await WT(300); out.flip={ face:o.option, said:o.said ? o.said.txt : '', pulse:performance.now()-(o.pulseAt||-1e9) < 500 };
    const rr=(R_RING0()+R_RING1())/2; FINGER('pointerdown',2,o.x+Math.cos(o.angle)*rr,o.y+Math.sin(o.angle)*rr); for(let i=1;i<=5;i++){ FINGER('pointermove',2,o.x+Math.cos(o.angle+0.12)*rr,o.y+Math.sin(o.angle+0.12)*rr); await WT(8); } FINGER('pointerup',2,o.x,o.y); await WT(500);
    doUndo(); await WT(60); const q=objects[0]; out.undo={ flashed:visNow()-q.flashAt < 0.5, ring:performance.now()-(q.pulseAt||-1e9) < 500, glide:!!q.glide }; return out; });
  await calm5.context().close();
  check('with reduced motion set on the device nothing flies, turns over or slides: a tapped block is on the table at once (heard, and fading in where it stands), a face changes with its name written large and a ring that does not travel, and after an Undo the changed block still flashes',
    still.reduced && !still.tap.away && !still.tap.flyer && still.tap.born && still.tap.flash && still.heard && still.flip.face===2 && still.flip.said==='Square' && still.flip.pulse && still.undo.flashed && still.undo.ring && !still.undo.glide, still);

  // ---- 71. the real table: labels face the nearest edge, and the drawn rings follow the camera smoothly ---------------------------------------------------------
  const tbl5 = await open({ width:1280, height:720 }, DESK5, { desktop:true }); await tbl5.evaluate(MORE);
  const faces = await tbl5.evaluate(async()=>{ CLR(); setTable(true); TABLE.unit=38; resize(); await WT(250);
    const put=(t,nx,ny)=>{ const o=spawn(t, CX+nx*TABLE_R, CY+ny*TABLE_R); o.body=true; return o; };
    const bS=put('filter',0.06,0.42), bN=put('delay',-0.06,-0.42), bE=put('reverb',0.46,0.05), bW=put('dist',-0.46,-0.05), bM=put('osc',0.02,0.03), bR=put('crush',0.1,0.8); computePatch(); await WT(600);
    const of=o=>{ const L=o.lab, cx=L.x+L.w/2, cy=L.y+L.h/2, k=OFF; OFF=offOf(o); const rings=padded(o.type) ? R_PAD1() : R_ARC1(); OFF=k;
      return { face:L.face, rot:+L.rot.toFixed(2), rimSide:Math.hypot(cx-CX,cy-CY) > Math.hypot(o.x-CX,o.y-CY), clear:Math.abs(Math.abs(L.off)-(L.off<0 ? rings+6*S+L.h0 : rings+6*S)) < 1.5, tall:L.h>L.w, onScreen:L.x>=2 && L.y>=2 && L.x+L.w<=innerWidth-2 && L.y+L.h<=innerHeight-2, ink:INK('words', cx, cy, Math.max(L.w,L.h)/2, (r,g,b,a)=>a>120) }; };
    const out={ S:of(bS), N:of(bN), E:of(bE), W:of(bW), M:of(bM), R:of(bR), px:[+labPx1().toFixed(2), +(9.5*S).toFixed(2)] };
    /* slid toward a diagonal it keeps the edge it faced; well past it, it turns to the other */
    bS.x=CX+0.38*TABLE_R; bS.y=CY+0.42*TABLE_R; await WT(300); out.diagonal=bS.lab.face; bS.x=CX+0.5*TABLE_R; bS.y=CY+0.2*TABLE_R; await WT(300); out.past=bS.lab.face;
    /* the camera has just said the block is 60 px further on: the rings are drawn part of the way there in the next frame, and the block itself is where the camera said */
    CLOCK.stop(); await FRAMES(2); const x0=bE.x; bE.y+=0; bE.x=x0+60; CLOCK.step(20); await FRAMES(2); out.ease={ part:+((bE.sx-x0)/60).toFixed(2), model:bE.x===x0+60 };
    CLOCK.step(100); await FRAMES(2); CLOCK.step(100); await FRAMES(2); CLOCK.step(100); await FRAMES(2); out.ease.there=+((bE.sx-x0)/60).toFixed(2); CLOCK.go();
    setTable(false); await WT(200); CLR(); return out; });
  await tbl5.context().close();
  check('on the real table each label is turned to be read from the nearest edge and stands on that side of its block, at the size it was: upright for the near side, upside down for the far side, sideways for the two ends; a block in the middle keeps the near side, and one so near the edge of the screen that its label would run off it has the label on its inner side. Slid toward a diagonal a block keeps the edge it faced, and past it turns to the other',
    ['S','N','E','W'].every(k=>faces[k].face===k && faces[k].rimSide && faces[k].clear && faces[k].ink>30 && faces[k].onScreen) && faces.S.rot===0 && Math.abs(Math.abs(faces.N.rot)-3.14)<0.01 && faces.E.rot===-1.57 && faces.W.rot===1.57 && faces.E.tall && faces.W.tall && !faces.S.tall
    && faces.M.face==='S' && faces.R.face==='S' && !faces.R.rimSide && faces.R.onScreen && faces.R.ink>30 && faces.px[0]===faces.px[1] && faces.diagonal==='S' && faces.past==='E', faces);
  check('on the real table the rings are drawn where the camera last said the block was and eased there between its pictures: 20 ms after a new position they are part of the way (a fifth to three fifths), a third of a second later they are there; the block itself is never anywhere but where the camera said',
    faces.ease.part>0.2 && faces.ease.part<0.6 && faces.ease.model && faces.ease.there>0.97, faces.ease);

  // ---- 72. on a phone and with a mouse ---------------------------------------------------------------------------------------------------------------------------
  const fone5 = await open({ width:390, height:844 }, PHONE5); await fone5.evaluate(MORE);
  const pfly = await (async()=>{ await fone5.evaluate(()=>{ CLR(); undoStack.length=0; setShelf('blocks'); toastHide(); }); await fone5.waitForTimeout(600);
    const b = await fone5.evaluate(()=>TRAYPT('osc'));
    await fone5.evaluate(()=>{ window.FLOG=[]; window.FTIMER=setInterval(()=>{ const o=objects[0], el=document.querySelector('.flyer'); if(o) FLOG.push({ away:!!o.away, at:el ? (()=>{ const r=el.getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2]; })() : null, z:el ? +getComputedStyle(el).zIndex : 0 }); }, 20); });
    await fone5.touchscreen.tap(b.x, b.y); await fone5.waitForTimeout(1100);
    return fone5.evaluate(async b=>{ clearInterval(FTIMER); const o=objects[0], air=FLOG.filter(q=>q.away && q.at), trayTop=$('tray').getBoundingClientRect().top, out={ air:air.length, fromTray:air.length ? air[0].at[1] > trayTop : false, over:air.every(q=>q.z > +getComputedStyle($('tray')).zIndex), landed:!o.away && !document.querySelector('.flyer'), onDisc:Math.hypot(o.x-CX,o.y-CY) < TABLE_R-R_BODY() };
      /* put away over the bottom of the disc, where the tray is: the way back stands on the table, not under the tray */
      const px=CX+Math.cos(1.2)*(TABLE_R+4), py=CY+Math.sin(1.2)*(TABLE_R+4); FINGER('pointerdown',9,o.x,o.y); for(let i=1;i<=8;i++){ FINGER('pointermove',9,o.x+(px-o.x)*i/8,o.y+(py-o.y)*i/8); await WT(8); } FINGER('pointerup',9,px,py); await WT(450);
      const t=$('toast'), tr=t.getBoundingClientRect(); out.pill={ shown:!t.hidden, h:Math.round($('toastBtn').getBoundingClientRect().height), clear:!chromeRects().some(rc=>tr.left<rc.right && rc.left<tr.right && tr.top<rc.bottom && rc.top<tr.bottom), inWin:tr.left>=0 && tr.right<=innerWidth && tr.top>=0 && tr.bottom<=innerHeight, onDisc:Math.hypot(tr.left+tr.width/2-CX, tr.top+tr.height/2-CY) < TABLE_R }; toastHide(); CLR(); return out; }, b); })();
  await fone5.context().close();
  const desk5 = await open({ width:1440, height:900 }, DESK5, { desktop:true }); await desk5.evaluate(MORE);
  const mfly = await (async()=>{ await desk5.evaluate(()=>{ CLR(); undoStack.length=0; setShelf('blocks'); }); await desk5.waitForTimeout(500); const b = await desk5.evaluate(()=>TRAYPT('osc'));
    await desk5.mouse.click(b.x, b.y); await desk5.waitForTimeout(80); const air = await desk5.evaluate(()=>({ n:objects.length, away:objects[0] && !!objects[0].away, flyer:!!document.querySelector('.flyer') })); await desk5.evaluate(()=>LANDED()); await desk5.waitForTimeout(300);
    const o = await desk5.evaluate(()=>({ x:objects[0].x, y:objects[0].y, away:!!objects[0].away }));
    await desk5.mouse.move(o.x, o.y); await desk5.mouse.down(); await desk5.waitForTimeout(250); const pressed = await desk5.evaluate(()=>objects[0].pressK); await desk5.mouse.up(); await desk5.waitForTimeout(300);
    const face = await desk5.evaluate(()=>objects[0].option); await desk5.mouse.down(); await desk5.waitForTimeout(950); await desk5.mouse.up(); await desk5.waitForTimeout(200);
    return { air, landed:!o.away, pressed:+pressed.toFixed(2), face, afterHold:await desk5.evaluate(()=>objects[0].option) }; })();
  await desk5.context().close();
  check('on a phone the tapped block flies up out of the tray along the bottom, over it, and lands on the disc; a block put away over the bottom of the disc leaves its "Put it back" on the table, inside the window and clear of the tray. With a mouse a click on a tray button flies the block in the same way, a press is seen, a click flips and a long still press does not',
    pfly.air>2 && pfly.fromTray && pfly.over && pfly.landed && pfly.onDisc && pfly.pill.shown && pfly.pill.h>=44 && pfly.pill.clear && pfly.pill.inWin && pfly.pill.onDisc
    && mfly.air.n===1 && mfly.air.away && mfly.air.flyer && mfly.landed && mfly.pressed>0.9 && mfly.face===2 && mfly.afterHold===2, { phone:pfly, mouse:mfly });

  await page.evaluate(()=>{ CLR(); toastHide(); setShelf('blocks'); undoStack.length=0; undoLook(); });
  }

  // ================= step 5b: motion in the chrome, teaching on the table, and rest; and eight repairs to step 4 =================
  {   // its own scope
  const PHONE6='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1', DESK6='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
  /* helpers in the page. TAPS taps tray buttons one after another as a finger would (each lands before the next); PRESS puts a finger down on a button and
     LIFT takes it away without the tap counting; CLOCK (stopped and stepped by hand), FRAMES and INK are step 5a's. */
  const MORE6 = ()=>{
    window.CLOCK=window.CLOCK||{ real:performance.now.bind(performance), T:0, on:false, stop(){ if(this.on) return; this.T=this.real(); this.on=true; performance.now=()=>CLOCK.T; }, step(ms){ this.T+=ms; }, go(){ if(!this.on) return; performance.now=this.real; this.on=false; } };
    window.FRAMES=window.FRAMES||(async n=>{ for(let i=0;i<(n||2);i++) await new Promise(r=>requestAnimationFrame(r)); });
    window.INK=window.INK||((which,x,y,r,test)=>{ const ctx=which==='words' ? wg : scene.getContext('2d'), k=which==='words' ? WDPR : DPR, d=ctx.getImageData(Math.round((x-r)*k), Math.round((y-r)*k), Math.max(1,Math.round(2*r*k)), Math.max(1,Math.round(2*r*k))).data; let n=0; for(let i=0;i<d.length;i+=4) if(test(d[i],d[i+1],d[i+2],d[i+3])) n++; return n; });
    window.LANDED=window.LANDED||(async()=>{ for(let i=0;i<60 && objects.some(o=>o.fly);i++) await WT(25); await WT(30); });
    window.TAPS=async list=>{ const out=[]; for(const t of list){ const o=trayTap(document.querySelector('.spawn[data-type="'+t+'"]')); await LANDED(); computePatch(); out.push({ t, landed:!!o, k:+growFor(objects.length).toFixed(2), idle:!!(o && wants(o)) }); await WT(30); } return out; };
    window.PRESS=(el,id)=>{ const r=el.getBoundingClientRect(); el.dispatchEvent(new PointerEvent('pointerdown',{ clientX:r.left+r.width/2, clientY:r.top+r.height/2, pointerId:id||77, pointerType:'touch', bubbles:true, isPrimary:true, pressure:0.5 })); };
    window.LIFT=(el,id)=>{ const r=el.getBoundingClientRect(); el.dispatchEvent(new PointerEvent('pointercancel',{ clientX:r.left+r.width/2, clientY:r.top+r.height/2, pointerId:id||77, pointerType:'touch', bubbles:true, isPrimary:true })); };
    window.SHOWN=el=>{ const cs=getComputedStyle(el), r=el.getBoundingClientRect(); return cs.display!=='none' && cs.visibility!=='hidden' && r.width>0 && r.height>0; };
    window.WORKS=()=>objects.filter(o=>!wants(o)).map(o=>o.id).sort((a,b)=>a-b).join();
    window.SOON=async()=>{ await Promise.resolve(); await Promise.resolve(); };   // after what watches the page has had its turn, and before any timer or frame: what has just been shut is `out` for a sixth of a second only
  };
  await page.evaluate(MORE6);
  const fone6 = await open({ width:390, height:844 }, PHONE6), desk6 = await open({ width:1440, height:900 }, DESK6, { desktop:true });
  await fone6.evaluate(MORE6); await desk6.evaluate(MORE6);
  for(const p of [page, fone6, desk6]) await p.evaluate(()=>{ setWords('simple', false); CLR(); toastHide(); setShelf('blocks'); undoStack.length=0; });

  // ---- R1 (check4-1). the size follows the count ---------------------------------------------------------------------------------------------------------------------
  const ORDERS6=[ ['osc','sampler','seq','filter','delay','reverb'], ['sampler','osc','filter','seq','delay','lfo'], ['osc','seq','filter','delay','sampler','reverb'], ['sampler','sampler','filter','delay','osc','seq'],
    ['osc','filter','lfo','sampler','delay','seq'], ['osc','osc','osc','filter','seq','delay'] ];
  const SIZES = async orders=>{ const out={ rows:[], lay:+S_LAY.toFixed(3) }; for(const ord of orders){ CLR(); await WT(350); growSet(); const r=await TAPS(ord); out.rows.push(r.map(e=>e.k)); } CLR(); await WT(300);
    out.five=await (async()=>{ growSet(); const r=await TAPS(['sampler','osc','filter','seq','delay']); await WT(700); const q={ ks:r.map(e=>e.k), k:+GROW.k.toFixed(2), body:+(2*R_BODY()).toFixed(1), band:+(R_SPLIT()-R_BODY()).toFixed(1) }; CLR(); await WT(300); return q; })();
    out.three=await (async()=>{ growSet(); const r=await TAPS(['osc','filter','delay']); await WT(700); const q={ ks:r.map(e=>e.k), k:+GROW.k.toFixed(2), body:+(2*R_BODY()).toFixed(1) }; CLR(); await WT(300); return q; })(); return out; };
  const sizeFone = await fone6.evaluate(SIZES, ORDERS6), sizePad = await page.evaluate(SIZES, ORDERS6);
  const sizeOK = s=>s.rows.every(r=>r.slice(0,3).every(k=>k===1.3) && r.every(k=>k>=1.1-1e-9));
  check('the size of the blocks follows their number: on a phone loops, tone, filter, tune and echo tapped in turn all stand at 1.3 times (bodies 42 px across; they were back at 32 by the fifth tap) and on a tablet tone, filter and echo do (76 px; they stood at 1.1). Over six natural orders of six blocks on each, the first three always stand at full size and no table of six is ever more than two notches under it (1.1): a seat that works at full size is taken before any smaller one, tidy or not',
    sizeFone.five.ks.every(k=>k===1.3) && sizeFone.five.k===1.3 && sizeFone.five.body>=41 && sizePad.three.ks.every(k=>k===1.3) && sizePad.three.k===1.3 && sizePad.three.body>=75 && sizeOK(sizeFone) && sizeOK(sizePad), { phone:sizeFone, pad:sizePad });
  /* a table that did have to go smaller for a block (a fourth block round one tone has nowhere to stand at 1.3 times: at that size a block at the rim has room for two neighbours), and a finger that then nudges that block */
  const nudge = await page.evaluate(async()=>{ CLR(); await WT(300); growSet(); const r=await TAPS(['osc','seq','lfo','filter']); await WT(800); const o=objects[3], out={ ks:r.map(e=>e.k), pin:o.pin, k0:+GROW.k.toFixed(3), works:WORKS(), idle:r.some(e=>e.idle), held:[] };
    FINGER('pointerdown',61,o.x,o.y); for(let i=1;i<=7;i++){ FINGER('pointermove',61,o.x+i*2,o.y+i*2); await WT(45); out.held.push(+GROW.k.toFixed(3)); } await WT(500); out.held.push(+GROW.k.toFixed(3)); FINGER('pointerup',61,o.x+14,o.y+14); await WT(900); out.after=+GROW.k.toFixed(3); out.pinAfter=o.pin||0;
    destroyObject(objects[1]); await WT(1000); out.fewer=+GROW.k.toFixed(3); CLR(); await WT(300); return out; });
  check('a block that could only work with everything a little smaller takes the table down by a notch or two and holds it there; a finger that then nudges that block 14 px changes nobody\'s size, while it is down or after it lifts (every block used to swell back to 1.3 times under the finger, into its neighbours), and the size is looked at again only when a block leaves',
    nudge.ks.slice(0,3).every(k=>k===1.3) && nudge.pin>=1.1 && nudge.pin<1.3 && !nudge.idle && nudge.held.every(k=>Math.abs(k-nudge.k0)<0.002) && Math.abs(nudge.after-nudge.k0)<0.002 && nudge.fewer>=nudge.k0, nudge);

  // ---- R2 (check4-2). the little piano's button stays on the glass ------------------------------------------------------------------------------------------------------
  const BTN6 = async()=>{ CLR(); await WT(300); state.key=0; state.scaleIdx=0; const o=spawn('osc', CX, CY-TABLE_R*0.4); computePatch(); growSet(); await WT(200); const out={ n:0, bad:[], slid:0 };
    for(let a=0;a<360;a+=15) for(const f of [0.3,0.6,0.72,0.8,0.9]){ const r=Math.min(TABLE_R*f, TABLE_R-rimIn()-1); o.x=CX+Math.cos(a*Math.PI/180)*r; o.y=CY+Math.sin(a*Math.PI/180)*r; o.pside=0;
      const b=pianoBtn(o), el=document.elementFromPoint(b.x,b.y); out.n++; if(Math.abs(b.a-pianoOut(o))>0.01) out.slid++;
      if(!(Math.hypot(b.x-CX,b.y-CY)+b.r<=TABLE_R && el && el.id==='stage' && b.x-b.r>=0 && b.x+b.r<=innerWidth && b.y-b.r>=0 && b.y+b.r<=innerHeight)) out.bad.push([a,f,Math.round(b.x),Math.round(b.y),el && (el.id||el.tagName)]); }
    CLR(); return out; };
  const btnPad = await page.evaluate(BTN6), btnFone = await fone6.evaluate(BTN6), btnDesk = await desk6.evaluate(BTN6);
  const rimTap = async (p, nx, ny)=>{ const at = await p.evaluate(async([nx,ny])=>{ CLR(); await WT(200); const o=spawn('osc', CX+nx*(TABLE_R-rimIn()-2), CY+ny*(TABLE_R-rimIn()-2)); computePatch(); growSet(); await WT(350); const b=pianoBtn(o); return { x:b.x, y:b.y }; }, [nx,ny]);
    await p.touchscreen.tap(at.x, at.y); await p.waitForTimeout(250); const open1 = await p.evaluate(()=>!!objects[0].piano); const at2 = await p.evaluate(()=>{ const b=pianoBtn(objects[0]); return { x:b.x, y:b.y }; });
    await p.touchscreen.tap(at2.x, at2.y); await p.waitForTimeout(250); const shut1 = await p.evaluate(()=>{ const r=!objects[0].piano; CLR(); return r; }); return open1 && shut1; };
  const rimPad = [await rimTap(page, 0, -1), await rimTap(page, 0, 1), await rimTap(page, -1, 0)], rimFone = [await rimTap(fone6, -1, 0), await rimTap(fone6, 1, 0), await rimTap(fone6, 0, -1)];
  check('the little piano\'s button is whole on the glass wherever its tone stands, on a tablet, a phone and with a mouse: tried at 120 places from the middle out to the rim it is inside the rim, inside the window and on the table (not under the header or the tray) every time; near the rim it slides round the block to where there is glass. A real tap on it opens the keys and another shuts them with the tone against the top, the bottom and the side of the disc (the button used to be drawn across the rim there: under the header, off the bottom of the screen, past the edge of a phone)',
    [btnPad,btnFone,btnDesk].every(b=>b.n===120 && !b.bad.length && b.slid>20) && rimPad.every(Boolean) && rimFone.every(Boolean), { pad:btnPad, phone:btnFone, desk:btnDesk, rimPad, rimFone });

  // ---- R3 (check4-3), R4 (check4-4). a block lands working wherever the table has a place for it, and one that cannot takes nobody's sound ---------------------------
  const LAND6 = async orders=>{ const out=[]; for(const ord of orders){ CLR(); await WT(300); growSet(); const before=[], harmed=[]; let idle=0, refused=0;
      for(const t of ord){ const was=WORKS(), o=trayTap(document.querySelector('.spawn[data-type="'+t+'"]')); await LANDED(); computePatch(); if(!o){ refused++; continue; } if(wants(o)) idle++; if(!was.split(',').filter(Boolean).every(id=>WORKS().split(',').includes(id))) harmed.push(t); await WT(20); }
      out.push({ ord:ord.join(' '), idle, refused, harmed, says:objects.filter(o=>wants(o)).map(o=>o.type), k:+growFor(objects.length).toFixed(2) }); } CLR(); await WT(200); return out; };
  const landDesk = await desk6.evaluate(LAND6, [['osc','sampler','seq','filter','delay','reverb'], ['osc','filter','lfo','seq','delay','dist','reverb'], ['osc','filter','delay','reverb','dist'], ['osc','sampler','seq','filter','delay','reverb','lfo','dist','sampler','tempo','osc']]);
  check('with a mouse, on a table with most of its glass free, a third and a fourth green block land working: tone, loops, tune, filter, echo, room; tone, filter, wobble, tune, echo, growl, room; four effects in a row on one tone; eleven blocks in all. Nothing says "Put me next to a sound" (the first green block of a line used to take the last place before the middle, and the third found nowhere to go on)',
    landDesk.every(r=>!r.idle && !r.refused && !r.harmed.length && !r.says.length), landDesk);
  const landFone = await fone6.evaluate(LAND6, [['osc','sampler','seq','filter','delay','reverb'], ['osc','filter','lfo','sampler','delay','seq'], ['sampler','osc','filter','seq','delay','lfo'], ['osc','seq','lfo','filter'], ['osc','filter','lfo','seq','delay','dist','reverb'], ['rec','sampler','filter','osc','seq','delay','reverb']]);
  const landPad = await page.evaluate(LAND6, [['osc','sampler','seq','filter','delay','reverb'], ['osc','filter','lfo','sampler','delay','seq'], ['osc','seq','lfo','filter'], ['osc','filter','lfo','seq','delay','dist','reverb'], ['osc','seq','filter','delay','lfo','sampler','reverb','dist','sampler','osc']]);
  check('on a tablet these land working to the last block: tone, loops, tune, filter, echo, room; tone, filter, wobble, loops, echo, tune; tone, tune, wobble, filter; and a patch of ten. On a phone, where five blocks at 1.3 times fill the disc, a sixth block may find no place to work from; then, and on any table, the block that lands with nothing to do takes nobody\'s sound and nobody\'s boss: everything that was working before the tap is working after it (an idle effect used to be able to land between a tone and its filter, and silence both)',
    landPad.slice(0,3).every(r=>!r.idle && !r.says.length) && landPad[4].refused===0 && landPad[4].idle===0 && [...landPad, ...landFone].every(r=>!r.harmed.length) && landFone.every(r=>r.idle<=2), { pad:landPad, phone:landFone });

  // ---- R5 (check4-5), R7 (check4-7). an open piano gives way to its neighbours; every key is a finger wide in every scale --------------------------------------------
  const PNO6 = async()=>{ const out={}; turnShow(()=>demoScene(), 'swap'); await WT(900); const o=objects.find(q=>q.type==='osc'); o.piano=true; o.pbase=null; await WT(350);
    const G=pianoGeo(o); out.keys=G.keys.length; out.hid=G.keys.filter(k=>pianoHid(o, G, k, pianoNear(o, G))).length; out.stolen=0; out.pts=0;
    for(const q of objects){ if(q===o) continue; for(let a=0;a<360;a+=6) for(const r of [R_BODY()*0.5, (R_RING0()+R_RING1())/2, (R_ARC0()+R_ARC1())/2]){ out.pts++; if(pianoPlayAt(o, q.x+Math.cos(a*Math.PI/180)*r, q.y+Math.sin(a*Math.PI/180)*r)>=0) out.stolen++; } }
    /* a finger on the ring of the nearest neighbour whose ring a key lies across: it turns that neighbour */
    let pick=null; for(const q of objects){ if(q===o || padded(q.type)) continue; for(let a=0;a<360 && !pick;a+=5){ const r=(R_RING0()+R_RING1())/2, x=q.x+Math.cos(a*Math.PI/180)*r, y=q.y+Math.sin(a*Math.PI/180)*r; if(pianoKeyAt(o,x,y)>=0) pick={ q, x, y }; } if(pick) break; }
    if(pick){ const note=oscMidi(o), ang=pick.q.angle; FINGER('pointerdown',62,pick.x,pick.y); await WT(60); const dr=drags.get(62); out.touch={ on:pick.q.type, mode:dr && dr.mode, obj:dr && dr.obj && dr.obj.type, note:oscMidi(o)===note }; FINGER('pointerup',62,pick.x,pick.y); await WT(120); } else out.touch=null;
    /* a key that is shown still plays */
    const vis=G.keys.find(k=>!pianoHid(o, G, k, pianoNear(o, G))); if(vis){ const p=pianoKeyPos(o, vis.i); FINGER('pointerdown',63,p.x,p.y); await WT(80); const dr=drags.get(63); out.plays=!!(dr && dr.mode==='key') && oscMidi(o)===G.notes[vis.i]; FINGER('pointerup',63,p.x,p.y); await WT(200); }
    o.piano=false; CLR(); await WT(200);
    /* every scale, wherever the tone stands out to four fifths of the way to the rim */
    const t=spawn('osc', CX, CY); computePatch(); growSet(); t.piano=true; out.scales=[]; const need=TOUCH.matches && S_LAY>=0.75 ? 62 : 44;
    for(let sc=0;sc<SCALES.length;sc++){ state.scaleIdx=sc; let minW=1e9, off=0, rows=1, n=0, onBtn=0;
      for(let a=0;a<360;a+=30) for(const f of [0, 0.4, 0.72, 0.8]){ t.x=CX+Math.cos(a*Math.PI/180)*TABLE_R*f; t.y=CY+Math.sin(a*Math.PI/180)*TABLE_R*f; t.pbase=null; t.pside=0; const G2=pianoGeo(t), b=pianoBtn(t); n=G2.n; rows=Math.max(rows, G2.rows);
        for(const k of G2.keys){ minW=Math.min(minW, pianoKeyPos(t, k.i).w); for(const [tt,r] of [[k.t0,k.r0],[k.t1,k.r0],[k.t0,k.r1],[k.t1,k.r1]]){ const an=G2.a0+G2.dir*tt; if(Math.hypot(t.x+Math.cos(an)*r-CX, t.y+Math.sin(an)*r-CY) > TABLE_R+1) off++; } }
        for(let i=0;i<8;i++) if(pianoKeyAt(t, b.x+Math.cos(i/8*TAU)*b.r, b.y+Math.sin(i/8*TAU)*b.r)>=0) onBtn++; }
      out.scales.push({ name:SCALES[sc].name, n, rows, minW:Math.round(minW*10)/10, off, onBtn, ok:minW>=need-0.5 && !off && !onBtn }); }
    state.scaleIdx=0; CLR(); await WT(200); return out; };
  const pnoPad6 = await page.evaluate(PNO6), pnoFone6 = await fone6.evaluate(PNO6);
  const chro = pnoPad6.scales.find(s=>s.name==='chroma');
  check('an open piano gives way to its neighbours. On the first table a child sees (tablet and phone) no place inside another block\'s own rings plays a key, the keys are not drawn there, a finger on the neighbour\'s ring that a key lay across turns that neighbour and the tone keeps its note (it used to play a G), and a key that is shown still plays',
    [pnoPad6, pnoFone6].every(p=>p.stolen===0 && p.pts>300 && (!p.touch || (p.touch.mode==='rotate' && p.touch.obj===p.touch.on && p.touch.note)) && p.plays) && pnoPad6.touch, { pad:{ keys:pnoPad6.keys, hid:pnoPad6.hid, stolen:pnoPad6.stolen, touch:pnoPad6.touch, plays:pnoPad6.plays }, phone:{ keys:pnoFone6.keys, hid:pnoFone6.hid, stolen:pnoFone6.stolen, touch:pnoFone6.touch, plays:pnoFone6.plays } });
  check('on a tablet every key of the little piano is 12 mm wide or more (62 px) in every one of the eight scales, wherever the tone stands from the middle out to four fifths of the way to the rim, every key is whole on the disc and none lies under the button. The chromatic scale stands in two rows, as on a piano: the eight notes of the major scale in front and the five between them behind (its thirteen keys used to share one row, 43 px each)',
    pnoPad6.scales.length===8 && pnoPad6.scales.every(s=>s.ok) && chro.n===13 && chro.rows===2 && chro.minW>=62 && pnoPad6.scales.filter(s=>s.rows===2).length===1, pnoPad6.scales);

  // ---- R6 (check4-6). a tap on the dots steps the face and nothing else ------------------------------------------------------------------------------------------------
  const dots = await page.evaluate(async()=>{ CLR(); await WT(200); spawn('sampler', CX-TABLE_R*0.4, CY-TABLE_R*0.3); const o=spawn('rec', CX+TABLE_R*0.3, CY+TABLE_R*0.1); computePatch(); growSet(); await WT(300);
    o.recState='play'; const ra=(R_ARC0()+R_ARC1())/2, x=o.x+Math.cos(Math.PI/2-0.4)*ra, y=o.y+Math.sin(Math.PI/2-0.4)*ra, xl=o.x+Math.cos(Math.PI/2+0.4)*ra, out={ f0:o.option };
    FINGER('pointerdown',64,x,y); FINGER('pointerup',64,x,y); await WT(60); out.one=o.option; out.atOnce=o.option!==out.f0;
    FINGER('pointerdown',64,x,y); FINGER('pointerup',64,x,y); await WT(130); FINGER('pointerdown',64,x,y); FINGER('pointerup',64,x,y); await WT(600); out.three=o.option; out.state=o.recState; out.timer=!!o.tapAt;
    FINGER('pointerdown',64,xl,y); FINGER('pointerup',64,xl,y); await WT(100); out.back=o.option;
    /* the middle is still where a double tap records */
    FINGER('pointerdown',65,o.x,o.y); FINGER('pointerup',65,o.x,o.y); await WT(120); FINGER('pointerdown',65,o.x,o.y); FINGER('pointerup',65,o.x,o.y); await WT(200); out.middle=o.recState; CLR(); await WT(200); return out; });
  check('a tap on a Record block\'s dots steps its face at once and does nothing else: one tap is the next face, two quick taps are the face after that, a tap at the left goes back, and the take goes on playing (two quick taps there used to arm the recorder, which recorded over the take). A double tap on the middle of the block still records',
    dots.atOnce && dots.one===(dots.f0+1)%5 && dots.three===(dots.f0+3)%5 && dots.state==='play' && !dots.timer && dots.back===(dots.f0+2)%5 && (dots.middle==='armed' || dots.middle==='recording'), dots);

  // ---- R8 (check4-8). on a table too full for it, a label is not printed on a block or on another label ------------------------------------------------------------------
  const full6 = await fone6.evaluate(async()=>{ CLR(); await WT(200); const T=['osc','sampler','filter','delay','reverb','lfo','dist','sampler','tempo','osc','sampler','filter','chorus'];
    T.forEach((t,i)=>{ const ring=i<8 ? 0.74 : 0.36, n=i<8 ? 8 : 5, a=(i<8 ? i : i-8)/n*TAU+(i<8 ? 0 : 0.3); spawn(t, CX+Math.cos(a)*TABLE_R*ring, CY+Math.sin(a)*TABLE_R*ring).touchT=-1e9; }); computePatch(); growSet(); await WT(1500);
    const audit=()=>{ const out={ shown:0, hidden:0, clash:[] }; for(const o of objects){ const l=o.lab; if(!l || l.x==null) continue; if(l.show<0.5){ out.hidden++; continue; } out.shown++; const bx={ l:l.x, r:l.x+l.w, t:l.y, b:l.y+l.h };
        for(const q of objects){ if(q===o) continue; const nx=Math.max(bx.l,Math.min(bx.r,q.x)), ny=Math.max(bx.t,Math.min(bx.b,q.y)); if(Math.hypot(q.x-nx,q.y-ny) < ringsR(q)-0.5) out.clash.push(o.type+' on '+q.type);
          const m=q.lab; if(m && m.x!=null && m.show>=0.5 && q.id>o.id && bx.l<m.x+m.w && m.x<bx.r && bx.t<m.y+m.h && m.y<bx.b) out.clash.push(o.type+' over '+q.type+'\'s label'); } } return out; };
    const out={ n:objects.length, rest:audit() }; const h=objects.find(o=>o.lab && o.lab.hid);
    if(h){ const r=(R_RING0()+R_RING1())/2, ink=()=>INK('words', h.lab.x+h.lab.w/2, h.lab.y+h.lab.h/2, Math.max(h.lab.w,h.lab.h)/2+2, (r,g,b,a)=>a>120 && r+g+b>300); out.inkHidden=ink();
      FINGER('pointerdown',66,h.x+r,h.y); await WT(500); out.touched={ show:h.lab.show, l1:h.lab.l1, ink:ink() }; FINGER('pointerup',66,h.x+r,h.y); await WT(2700); out.later=h.lab.show; }
    CLR(); await WT(200); return out; });
  check('on a phone with thirteen blocks on its table (more than the tray would seat) no label is printed on a block or on another label: the labels with nowhere free to stand are not drawn, the rest are clear of everything, and a hidden one is written the moment its block is touched and goes again two seconds after the finger leaves ("Growl" used to be overprinted by "Loops · beat", and three more names lay inside their neighbours\' rings)',
    full6.n===13 && full6.rest.shown>=6 && full6.rest.hidden>=1 && !full6.rest.clash.length && full6.touched && full6.touched.show>0.9 && full6.touched.ink>full6.inkHidden+20 && full6.later<0.05, full6);

  // ---- 5b.1 changing shelf moves nothing but the shelf, and the shelves cross-fade ----------------------------------------------------------------------------------------
  const SHELF6 = async()=>{ const geo=()=>[CX,CY,TABLE_R].map(v=>Math.round(v*10)/10).join(), out={ g0:geo(), moved:[], seen:[] }; setShelf('blocks'); await WT(300);
    for(const w of ['play','more','blocks','more','play','blocks']){ const was=$(SHELVES[SHELF]); setShelf(w); await SOON(); const now=$(SHELVES[SHELF]), a=getComputedStyle(was), b=getComputedStyle(now);
      const e={ to:w, hidden:was.hidden, out:was.classList.contains('out'), outAnim:a.animationName, outMs:Math.round(parseFloat(a.animationDuration)*1000), outSeen:a.visibility==='visible' && a.display!=='none', inAnim:b.animationName, inMs:Math.round(parseFloat(b.animationDuration)*1000) };
      if(geo()!==out.g0) out.moved.push(w); await WT(360); e.gone=!was.classList.contains('out') && (getComputedStyle(was).display==='none' || getComputedStyle(was).visibility==='hidden'); if(geo()!==out.g0) out.moved.push(w+' after'); out.seen.push(e); }
    return out; };
  const shelfPad = await page.evaluate(SHELF6), shelfFone = await fone6.evaluate(SHELF6), shelfDesk = await desk6.evaluate(SHELF6);
  check('changing shelf moves and resizes nothing on the table (centre and radius are the same to a tenth of a pixel before, during and after six changes on a tablet, a phone and with a mouse), and the shelves cross-fade: the one that goes stays where it was for 90 ms, dropping and fading, while the one that comes rises into place over 140 ms (the shelves used to swap between two frames)',
    [shelfPad, shelfFone, shelfDesk].every(s=>!s.moved.length && s.seen.length===6 && s.seen.every(e=>e.hidden && e.out && e.outAnim==='shelfOut' && e.outMs===90 && e.outSeen && e.inAnim==='shelfIn' && e.inMs===140 && e.gone)), { pad:shelfPad, phone:shelfFone, desk:shelfDesk });

  // ---- 5b.2 every button has a pressed state ---------------------------------------------------------------------------------------------------------------------------------
  const PRESS6 = async()=>{ const out={ n:0, kinds:new Set(), bad:[], dur:{} }; popClose(); toastHide(); await WT(300); setShelf('blocks');
    const group=async label=>{ const bs=[...document.querySelectorAll('button')].filter(b=>SHOWN(b) && !b.disabled && !b.dataset.p6 && !(b.id==='undoChip' && b.classList.contains('empty')) && (b.closest('#tray') ? !b.closest('.shelf') || !b.closest('.shelf').hidden : true));
      bs.forEach((b,i)=>{ b.dataset.p6='1'; PRESS(b, 300+i); }); const sc=b=>{ const cs=getComputedStyle(b); return new DOMMatrix(cs.transform==='none' ? undefined : cs.transform).a; }; for(let i=0;i<40 && bs.some(b=>sc(b)>0.961);i++) await WT(25);
      const down=bs.map(b=>{ const cs=getComputedStyle(b); return { cls:b.classList.contains('press'), sc:new DOMMatrix(cs.transform==='none' ? undefined : cs.transform).a, br:cs.filter, in:cs.transitionDuration }; });
      bs.forEach((b,i)=>LIFT(b, 300+i)); await WT(120); for(let i=0;i<40 && bs.some(b=>sc(b)<0.999 || b.classList.contains('press'));i++) await WT(25);
      bs.forEach((b,i)=>{ const cs=getComputedStyle(b), up={ cls:b.classList.contains('press'), sc:new DOMMatrix(cs.transform==='none' ? undefined : cs.transform).a, br:cs.filter, out:cs.transitionDuration }, d=down[i]; out.n++; out.kinds.add(b.className.split(' ')[0] || b.id || b.parentElement.className || 'button');
        const tdur=s=>s.split(',').map(v=>Math.round(parseFloat(v)*1000));
        if(!(d.cls && Math.abs(d.sc-0.96)<0.005 && /brightness\(1\.3\)/.test(d.br) && tdur(d.in).every(v=>v===60) && !up.cls && Math.abs(up.sc-1)<0.005 && (up.br==='none' || Math.abs(parseFloat(up.br.replace('brightness(',''))-1)<0.02) && tdur(up.out).includes(140))) out.bad.push(label+':'+(b.id||b.className||b.textContent.trim()).slice(0,24)+JSON.stringify([d,up])); }); };
    await group('table'); popOpen('sheet'); await WT(350); $('realBody').hidden=false; await WT(50); await group('door'); popClose(); await WT(250); popOpen('hint'); await WT(350); await group('help'); popClose(); await WT(250); popOpen('againCard'); await WT(350); await group('again'); popClose(); await WT(300);
    const u=$('undoChip'); u.classList.add('empty'); PRESS(u, 399); await WT(130); out.undoEmpty=getComputedStyle(u).transform; LIFT(u, 399); await WT(150);
    for(const b of document.querySelectorAll('[data-p6]')) delete b.dataset.p6; out.kinds=[...out.kinds]; out.objects=objects.length; return out; };
  const pressPad = await page.evaluate(PRESS6), pressDesk = await desk6.evaluate(PRESS6);
  check('every button on the page gives under a finger: the header\'s six, the shelf switch, every block in the tray, the buttons behind the door, the help\'s tabs and its close, the start-again card\'s buttons and its six tables (more than fifty in all, on a tablet and with a mouse). At finger-down each is 0.96 of its size and brighter within 60 ms; when the finger goes it is back in 140 ms. Nothing happens to the table for a finger that goes down and is taken away, and an Undo with nothing to undo does not pretend to answer',
    [pressPad, pressDesk].every(p=>p.n>=50 && !p.bad.length && p.objects===0 && (p.undoEmpty==='none' || /matrix\(1, 0, 0, 1/.test(p.undoEmpty))), { pad:{ n:pressPad.n, kinds:pressPad.kinds, bad:pressPad.bad.slice(0,3) }, desk:{ n:pressDesk.n, bad:pressDesk.bad.slice(0,3) } });

  // ---- 5b.3 the help, the door's sheet and the cards open and shut; the help's pages cross-fade ---------------------------------------------------------------------------
  const SHEET6 = async()=>{ popClose(); await WT(300); const out={}; const look=el=>{ const cs=getComputedStyle(el); return { hidden:el.hidden, shown:cs.display!=='none', anim:cs.animationName, ms:Math.round(parseFloat(cs.animationDuration)*1000), op:+(+cs.opacity).toFixed(2), out:el.classList.contains('out'), pe:cs.pointerEvents }; };
    for(const id of ['hint','sheet','againCard']){ const el=$(id), e={}; popOpen(id, $('helpChip')); await SOON(); e.open=look(el); e.scrim=look($('scrim')); for(let i=0;i<60 && look(el).op<1;i++) await WT(50); e.rest=look(el).op;
      popClose(); await SOON(); e.shut=look(el); e.scrimShut=look($('scrim')); await WT(420); e.gone=look(el); e.scrimGone=look($('scrim')); out[id]=e; }
    popOpen('hint'); await WT(350); const a=$('hint').querySelector('.page[data-page="start"]'), b=$('hint').querySelector('.page[data-page="tricks"]'); const r0=a.getBoundingClientRect(); hintTab('tricks'); await SOON();
    out.tab={ going:look(a), coming:look(b), over:(()=>{ const ra=a.getBoundingClientRect(), rb=b.getBoundingClientRect(); return Math.abs(ra.top-r0.top)<1.5 && Math.abs(ra.left-r0.left)<1.5 && Math.abs(ra.width-r0.width)<1.5 && Math.abs(rb.left-r0.left)<1.5 && Math.abs(rb.top-r0.top)<8; })() }; await WT(400); out.tab.gone=look(a); popClose(); await WT(420);
    toast('Table emptied', 'Put it back', ()=>{}); await SOON(); out.toast=look($('toast')); out.toast.btnH=Math.round($('toastBtn').getBoundingClientRect().height); await WT(250); toastHide(); await SOON(); out.toastShut=look($('toast')); await WT(420); out.toastGone=look($('toast')); return out; };
  const sheetPad = await page.evaluate(SHEET6), sheetFone = await fone6.evaluate(SHEET6);
  const opens = (e, inName, outName)=>!e.open.hidden && e.open.anim===inName && e.open.ms===200 && e.rest===1 && e.scrim.anim==='fadeIn' && e.scrim.ms===200
    && e.shut.hidden && e.shut.shown && e.shut.out && e.shut.anim===outName && e.shut.ms===140 && e.shut.pe==='none' && e.scrimShut.shown && e.scrimShut.anim==='fadeOut' && !e.gone.shown && !e.gone.out && !e.scrimGone.shown;
  check('the help and the door\'s sheet slide in from the side in a fifth of a second and out a little faster (up from the bottom and back down on a phone), the start-again card swells in and shrinks out, and the page behind dims and clears with them. What has been shut is hidden to everything but the eye at once, and gone 140 ms later. The help\'s pages cross-fade, the one that goes staying in place for an eighth of a second under the one that comes; the few words on the table rise and sink the same way, their button at its full size from the first moment (all of these used to appear and vanish between two frames)',
    opens(sheetPad.hint, 'sheetIn', 'sheetOut') && opens(sheetPad.sheet, 'sheetIn', 'sheetOut') && opens(sheetPad.againCard, 'popIn', 'popOut') && opens(sheetFone.hint, 'sheetUp', 'sheetDown') && opens(sheetFone.sheet, 'sheetUp', 'sheetDown') && opens(sheetFone.againCard, 'popIn', 'popOut')
    && [sheetPad, sheetFone].every(s=>s.tab.going.hidden && s.tab.going.shown && s.tab.going.anim==='fadeOut' && s.tab.going.ms===120 && !s.tab.coming.hidden && s.tab.coming.anim==='fadeIn' && s.tab.coming.ms===140 && s.tab.over && !s.tab.gone.shown
      && s.toast.anim==='toastIn' && s.toast.btnH>=44 && s.toastShut.hidden && s.toastShut.shown && s.toastShut.anim==='toastOut' && !s.toastGone.shown), { pad:sheetPad, phone:sheetFone });

  // ---- 5b.4 Switch on: the card fades while the table wakes ------------------------------------------------------------------------------------------------------------------
  const wake6 = {};
  const new6 = await open({ width:1180, height:820 }, IPAD_UA, { fresh:true, before:async p=>{ await p.waitForTimeout(1900);
    wake6.pre = await p.evaluate(async()=>{ const a={ raf:REST.raf, drawn:REST.drawn }; await new Promise(r=>setTimeout(r,1500)); const sc=scene.getContext('2d'), now=performance.now();
      const lit=o=>{ const d=sc.getImageData(Math.round((o.x-20)*DPR), Math.round((o.y-20)*DPR), Math.max(1,Math.round(40*DPR)), Math.max(1,Math.round(40*DPR))).data; let n=0; for(let i=0;i<d.length;i+=4) if(d[i]+d[i+1]+d[i+2]>330) n++; return n; };
      const out={ fade:getComputedStyle(document.getElementById('overlay')).transitionDuration+' '+getComputedStyle(document.getElementById('overlay')).transitionProperty, n:objects.length, asleep:objects.every(o=>o.bornAt>now+1e6), drawn:objects.reduce((s,o)=>s+lit(o), 0), labels:objects.filter(o=>o.lab).length, rest:REST.on, raf:REST.raf-a.raf, frames:REST.drawn-a.drawn, breathe:[...document.querySelectorAll('.spawn.breathe')].map(b=>b.dataset.type), first:(document.querySelector('#'+SHELVES[SHELF]+' .spawn[data-type]')||{}).dataset.type };
      window.WAKE=[]; window.WAKET=setInterval(()=>{ const ov=document.getElementById('overlay'), t=performance.now(); WAKE.push({ t, ov:!!ov, out:!!ov && ov.classList.contains('out'), op:ov ? +getComputedStyle(ov).opacity : -1, up:objects.filter(o=>o.bornAt<=t).length, born:objects.map(o=>Math.round(o.bornAt)) }); }, 30); return out; }); } });
  await new6.evaluate(MORE6); await new6.waitForTimeout(700);
  wake6.log = await new6.evaluate(()=>{ clearInterval(WAKET); const W=WAKE, i0=W.findIndex(e=>e.out || !e.ov), t0=W[Math.max(0,i0)].t, after=W.slice(Math.max(0,i0)), ups=[...new Set(after.map(e=>e.up))], born=after[after.length-1].born.slice().sort((a,b)=>a-b);
    return { faded:after.some(e=>e.ov && e.out), dim:after.filter(e=>e.ov && e.out).map(e=>+e.op.toFixed(2)), removedAt:Math.round((after.find(e=>!e.ov)||{ t:t0+9999 }).t-t0), ups, gaps:born.slice(1).map((b,i)=>b-born[i]), span:born[born.length-1]-born[0], now:objects.filter(o=>o.bornAt<=performance.now()).length, n:objects.length, labels:objects.filter(o=>o.lab && o.lab.l1).length }; });
  check('the first screen stands on a table that is asleep: its blocks are not drawn (nor their names) and the picture is at rest, one frame in three. Switch on, and the card fades over a quarter of a second instead of vanishing, while the table wakes: its seven blocks pop in one after another, about 70 ms apart, each with its line growing after it and its name fading in (the card used to be gone between two frames, over a table that had been there all along)',
    wake6.pre.n===7 && wake6.pre.asleep && wake6.pre.drawn===0 && wake6.pre.labels===0 && wake6.pre.rest && wake6.pre.frames<=wake6.pre.raf*0.45+1
    && /0\.22s/.test(wake6.pre.fade) && /opacity/.test(wake6.pre.fade) && wake6.log.faded && wake6.log.removedAt>=150 && wake6.log.removedAt<=600+1.5*1500/Math.max(1, wake6.pre.raf) && wake6.log.ups.length>=3 && wake6.log.gaps.every(g=>g>=40 && g<=90) && wake6.log.span>=300 && wake6.log.now===7 && wake6.log.labels===7, wake6);

  // ---- 5b.8 teaching on the table (on the page just opened: a table nobody has ever put a block on) ----------------------------------------------------------------------
  const teach6 = await new6.evaluate(async()=>{ const out={ breathe0:[...document.querySelectorAll('.spawn.breathe')].map(b=>b.dataset.type), first0:document.querySelector('#'+SHELVES[SHELF]+' .spawn[data-type]').dataset.type, taught0:taught, placed0:placedEver };
    out.breatheAnim=getComputedStyle(document.querySelector('.spawn.breathe .chipico')).animationName; setShelf('blocks'); await WT(50); out.breathe1=[...document.querySelectorAll('.spawn.breathe')].map(b=>b.dataset.type); out.first1=document.querySelector('#dock .spawn[data-type]').dataset.type;
    CLR(); await WT(400); out.nothing={ n:objects.length, teach:TEACH.o };   // nothing plays, nothing is shown, until she puts a block down
    const o=trayTap(document.querySelector('.spawn[data-type="osc"]')); await LANDED(); out.breathe2=document.querySelectorAll('.spawn.breathe').length; out.stored=localStorage.getItem('lumatable-placed');
    const was={ angle:o.angle, arc:o.arc, option:o.option }, heardBefore=o.turnAt;
    CLOCK.stop(); CLOCK.step(900); await FRAMES(2); const ghost=()=>{ const p=teachPose(performance.now()); if(!p) return null; const r=p.k===0 ? (R_RING0()+R_RING1())/2 : p.k===1 ? (R_ARC0()+R_ARC1())/2 : 0; return { k:p.k, p:+p.p.toFixed(2), say:o.lab && o.lab.l2.join(' '), sayIs:o.lab && o.lab.say, white:INK('scene', o.x, o.y, R_ARC1()+16, (r,g,b)=>r>215 && g>215 && b>215) }; };
    out.loops=[]; out.loops.push(ghost()); CLOCK.step(1200); await FRAMES(2); out.loops.push(ghost()); CLOCK.step(1300); await FRAMES(2); out.loops.push(ghost()); CLOCK.step(2400); await FRAMES(2); out.loops.push(ghost()); CLOCK.step(2400); await FRAMES(2); out.loops.push(ghost());
    out.unchanged=o.angle===was.angle && o.arc===was.arc && o.option===was.option && objects.length===1;
    /* the second round is on: she turns the ring */
    const rr=(R_RING0()+R_RING1())/2, ra=(R_ARC0()+R_ARC1())/2; const arcDrag=async(id,r,a0,a1)=>{ FINGER('pointerdown',id,o.x+Math.cos(a0)*r,o.y+Math.sin(a0)*r); for(let i=1;i<=8;i++){ const a=a0+(a1-a0)*i/8; FINGER('pointermove',id,o.x+Math.cos(a)*r,o.y+Math.sin(a)*r); } out.under=teachPose(performance.now()); FINGER('pointerup',id,o.x+Math.cos(a1)*r,o.y+Math.sin(a1)*r); };
    await arcDrag(67, rr, 0.2, 0.9); await FRAMES(2); out.afterRing={ done:TEACH.done.join(), k:TEACH.i%3 };
    await arcDrag(68, ra, -1.2, -0.5); await FRAMES(2); out.afterArc={ done:TEACH.done.join(), k:TEACH.i%3, on:!!TEACH.o };
    CLOCK.step(700); await FRAMES(2); out.third=(teachPose(performance.now())||{}).k; FINGER('pointerdown',69,o.x,o.y); FINGER('pointerup',69,o.x,o.y); await FRAMES(2); out.afterTap={ done:TEACH.done.join(), on:!!TEACH.o, taught, stored:localStorage.getItem('lumatable-taught'), face:o.option };
    CLOCK.step(3000); await FRAMES(2); out.ghostGone=INK('scene', o.x, o.y, R_BODY()*0.5, (r,g,b)=>r>235 && g>235 && b>235) < 30 && !teachPose(performance.now());
    /* the next block is not taught again; Help shows them once more, and so does "Show me" */
    trayTap(document.querySelector('.spawn[data-type="sampler"]')); CLOCK.go(); await LANDED(); await WT(900); out.second=TEACH.o;
    popOpen('hint', $('helpChip')); await WT(450); const tgt=objects.find(q=>q.id===TEACH.o), r=$('hint').getBoundingClientRect(); out.help={ on:!!TEACH.o, beside:!!tgt && !(tgt.x>r.left && tgt.x<r.right && tgt.y>r.top && tgt.y<r.bottom), pose:!!teachPose(performance.now()+400) };
    teachEnd(false); await WT(50); $('teachChip').click(); await WT(450); out.showMe={ open:pops.open, on:!!TEACH.o, words:$('teachChip').textContent, in:$('teachChip').closest('article').querySelector('h3').textContent }; teachEnd(false);
    return out; });
  await new6.reload(); await new6.waitForTimeout(700); await new6.tap('#begin'); await new6.waitForTimeout(900); await new6.evaluate(HELP); await new6.evaluate(MORE6);
  const teach6b = await new6.evaluate(async()=>{ const out={ breathe:document.querySelectorAll('.spawn.breathe').length, taught, placed:placedEver }; CLR(); await WT(300); setShelf('blocks'); trayTap(document.querySelector('.spawn[data-type="osc"]')); await LANDED(); await WT(1300); out.lesson=TEACH.o; CLR(); return out; });
  const L6 = teach6.loops;
  check('on a table nobody has put a block on, the first button of the open shelf breathes (the drums on the play shelf, loops on the blocks shelf) and nothing plays or shows by itself; the first block she puts down stops the breathing for good',
    teach6.first0==='drums' && teach6.breathe0.join()==='drums' && teach6.breatheAnim==='breathe' && teach6.breathe1.join()===teach6.first1 && teach6.first1==='sampler' && !teach6.taught0 && !teach6.placed0 && teach6.nothing.n===0 && !teach6.nothing.teach && teach6.breathe2===0 && teach6.stored==='1' && teach6b.breathe===0 && teach6b.placed, { first:teach6, reload:teach6b });
  check('on the first block a child ever puts on the table the ghost of a fingertip shows the three tricks on that block, one after another, each a loop of 2.4 seconds with what it is doing written under the block in the block\'s colour: "Turn the ring", "Slide the curve", "Tap the middle", and then round once more. The ghost is a picture only: the block\'s ring, level and face are as they were',
    L6.length===5 && L6.every(Boolean) && L6.map(e=>e.k).join()==='0,0,1,2,0' && L6[0].say==='Turn the ring' && L6[2].say==='Slide the curve' && L6[3].say==='Tap the middle' && L6.every(e=>e.sayIs && e.white>40) && teach6.unchanged, L6);
  check('each loop stops the moment she does it herself: the ghost is not drawn while her own finger is on the block, a turn of the ring ends "Turn the ring" for good and the ghost goes on to the curve, a slide of the curve ends that one, and a tap on the middle ends the lesson, which is then remembered: the next block is not taught again, nor is the first block after a reload. Help shows the three tricks again, on a block that the help is not lying over; so does "Show me" on its Three tricks card, which shuts the help first',
    !teach6.under && teach6.afterRing.done==='true,false,false' && teach6.afterRing.k===1 && teach6.afterArc.done==='true,true,false' && teach6.afterArc.k===2 && teach6.afterArc.on && teach6.third===2 && teach6.afterTap.done==='true,true,true' && !teach6.afterTap.on && teach6.afterTap.taught && teach6.afterTap.stored==='1' && teach6.afterTap.face===2 && teach6.ghostGone && !teach6.second
    && teach6.help.on && teach6.help.beside && teach6.help.pose && teach6.showMe.open===null && teach6.showMe.on && teach6.showMe.words==='Show me' && teach6.showMe.in==='Three tricks' && teach6b.taught && !teach6b.lesson, { ring:teach6.afterRing, arc:teach6.afterArc, tap:teach6.afterTap, under:teach6.under, second:teach6.second, help:teach6.help, showMe:teach6.showMe, reload:teach6b });
  await new6.context().close();

  // ---- 5b.5 things that keep time move in time ---------------------------------------------------------------------------------------------------------------------------------
  const time6 = await page.evaluate(async()=>{ CLR(); await WT(300); const out={}; setBpm(112); spawn('tempo', CX, CY-TABLE_R*0.4); computePatch(); await WT(900);
    const frac=()=>((beatPhase()%1)+1)%1, S6=[]; for(let i=0;i<150;i++){ S6.push([frac(), beatSwing(performance.now())]); await WT(14); }
    const on=S6.filter(([p])=>p<0.04 || p>0.96).map(([,s])=>Math.abs(s)), mid=S6.filter(([p])=>Math.abs(p-0.5)<0.04).map(([,s])=>Math.abs(s));
    out.pend={ onBeat:on.length, minOn:+Math.min(...on).toFixed(2), mid:mid.length, maxMid:+Math.max(...mid).toFixed(2), sides:new Set(S6.filter(([p])=>p<0.04 || p>0.96).map(([,s])=>Math.sign(s))).size };
    /* the tempo is turned while it swings: it does not jump, and is back in step within a second */
    let pt=performance.now(), prev=beatSwing(pt), jump=0; const step=async()=>{ await WT(14); const t=performance.now(), v=beatSwing(t); jump=Math.max(jump, Math.abs(v-prev)/Math.max(0.014, (t-pt)/1000)); prev=v; pt=t; };   // how fast the arm moves, in swings a second: a leap to another angle is hundreds
    setBpm(128); for(let i=0;i<8;i++) await step(); setBpm(96); for(let i=0;i<8;i++) await step();
    await WT(1100); const S7=[]; for(let i=0;i<110;i++){ S7.push([frac(), beatSwing(performance.now())]); await WT(14); } const on7=S7.filter(([p])=>p<0.04 || p>0.96).map(([,s])=>Math.abs(s));
    out.turn={ jump:+jump.toFixed(1), onBeat:on7.length, minOn:+Math.min(...on7).toFixed(2) }; setBpm(112); CLR(); await WT(300);
    /* an armed recorder counts the bar in: what armRing draws, for 3.5, 2.2, 1.2 and 0.3 beats to go */
    const g0=g, beat=stepDur()*4, ring=left=>{ const al=[]; g={ a:1, set globalAlpha(v){ this.a=v; }, get globalAlpha(){ return this.a; }, beginPath(){}, arc(){}, stroke(){ al.push(+this.a.toFixed(2)); } }; try{ armRing({ x:0, y:0 }, 10, 100+left*beat, 100, 1); } finally{ g=g0; } return al; };
    out.arm=[ring(3.5), ring(2.2), ring(1.2), ring(0.3)];
    /* and on the table: a Record block tapped in waits for the bar line, armed, then records */
    spawn('sampler', CX-TABLE_R*0.4, CY); computePatch(); while((nextBarTime()-audio.ctx.currentTime)/beat < 2.5) await WT(20);   // (tapped early in a bar: tapped late, the line it waits for has gone by before it has landed)
    const r=trayTap(document.querySelector('.spawn[data-type="rec"]')); await LANDED(); out.armed=r.recState; const tl=(r.recFrom-(audio.ctx.currentTime-VIS_DELAY))/beat; out.beatsToGo=+tl.toFixed(2); CLR(); await WT(300);
    /* the record button's red square dims and comes back once a beat while it records */
    $('recChip').click(); await WT(250); out.rec={ on:!!recording, ks:[] }; const K=[]; for(let i=0, d=REST.drawn;i<45;i++){ while(REST.drawn===d) await WT(4); d=REST.drawn; K.push([REST.ph, +getComputedStyle($('recChip')).getPropertyValue('--recK')]); }   // read as each frame is drawn, against the place in the beat that frame was drawn at (this suite draws ten a second)
    const hi=K.filter(([p])=>p<0.1).map(([,k])=>k), lo=K.filter(([p])=>p>0.62 && p<0.97).map(([,k])=>k); out.rec.hi=hi.length ? Math.min(...hi) : null; out.rec.lo=lo.length ? Math.max(...lo) : null; out.rec.sq=getComputedStyle($('recChip').querySelector('.sq')).opacity;
    $('recChip').click(); await WT(900); out.rec.after=+getComputedStyle($('recChip')).getPropertyValue('--recK'); out.rec.fade=getComputedStyle($('recChip').querySelector('.ico')).transitionDuration; takeClose(); await WT(200); return out; });
  check('the metronome\'s arm keeps the table\'s time: it is at one side on a beat and at the other on the next, and through the middle between them, measured against the click (it ran on the wall clock: 0.3 to 0.45 of a beat adrift, by however long the page had waited to be switched on). Turned from 112 to 128 to 96 while it swings, it does not jump, and it is back on the beat a second later',
    time6.pend.onBeat>=6 && time6.pend.minOn>=0.9 && time6.pend.mid>=4 && time6.pend.maxMid<=0.3 && time6.pend.sides===2 && time6.turn.jump<=25 && time6.turn.onBeat>=4 && time6.turn.minOn>=0.85, { pend:time6.pend, turn:time6.turn });
  check('an armed recorder counts the bar in instead of blinking on a clock of its own: its red ring is four pieces and one goes out with each beat (four lit with three and a half beats to go, three with two and a bit, two, then one, the last of them fading through its beat), and a Record block tapped in is armed until the bar line. The record button in the header keeps time too: its red square is bright on the beat and dim before the next, and is steady again when the recording stops',
    time6.arm[0].join()==='1,1,1,0.68' && time6.arm[1][0]===1 && time6.arm[1][1]===1 && time6.arm[1][2]<0.6 && time6.arm[1][3]===0.16 && time6.arm[2][0]===1 && time6.arm[2][1]<0.6 && time6.arm[2][2]===0.16 && time6.arm[3][0]<0.6 && time6.arm[3][1]===0.16
    && time6.armed==='armed' && time6.beatsToGo>0 && time6.beatsToGo<=4.2 && time6.rec.on && time6.rec.hi>=0.8 && time6.rec.lo<=0.55 && time6.rec.after===1 && /0\.15s/.test(time6.rec.fade), { arm:time6.arm, armed:time6.armed, beatsToGo:time6.beatsToGo, rec:time6.rec });

  // ---- 5b.6 the picture rests ---------------------------------------------------------------------------------------------------------------------------------------------------
  const rest6 = await page.evaluate(async()=>{ CLR(); toastHide(); popClose(); await WT(3200); const out={}; const span=async ms=>{ const a={ raf:REST.raf, drawn:REST.drawn, gs:G && G.gs, ct:G && G.ct }; await WT(ms); return { rest:REST.on, raf:REST.raf-a.raf, drawn:REST.drawn-a.drawn, grainHeld:G ? G.gs===a.gs : null, cloud:G ? +(G.ct-a.ct).toFixed(2) : null }; };
    out.empty=await span(2400);
    /* the first touch has it back on the very next frame */
    const d0=REST.drawn, r0=REST.raf; FINGER('pointerdown',70,CX+TABLE_R*0.3,CY+TABLE_R*0.3); for(let i=0;i<300 && REST.drawn-d0<3;i++) await WT(10); out.touch={ rest:REST.on, drawn:REST.drawn-d0, raf:REST.raf-r0 }; FINGER('pointerup',70,CX+TABLE_R*0.3,CY+TABLE_R*0.3); out.awake=await span(600); await WT(3200); out.again=await span(1200);
    /* and so has the first note */
    const o=spawn('osc', CX, CY-TABLE_R*0.4); computePatch(); await WT(1500); out.sound=await span(1500); out.level=+REST.level.toFixed(3);
    hushSet(true); await WT(2600); out.hushed=await span(1500); hushSet(false); await WT(2600); out.woken=await span(900); CLR(); await WT(300); return out; });
  check('the picture rests: on an empty, silent table it is drawn one frame in three and its grain is held still, while the cloud under the glass goes on drifting; a finger on the glass has it back at full rate on the very next frame, and three seconds after the last touch it rests again. A tone that sounds keeps it at full rate; hushed, it rests; woken, it is back (the whole picture went to the GPU through ten passes on every frame, whatever was on the table)',
    rest6.empty.rest && rest6.empty.raf>=15 && rest6.empty.drawn<=Math.ceil(rest6.empty.raf/3)+1 && rest6.empty.drawn>=Math.floor(rest6.empty.raf/3)-1 && rest6.empty.grainHeld!==false && (rest6.empty.cloud===null || rest6.empty.cloud>1)
    && !rest6.touch.rest && rest6.touch.drawn>=3 && rest6.touch.drawn===rest6.touch.raf && rest6.awake.drawn===rest6.awake.raf && rest6.again.rest && rest6.again.drawn<=Math.ceil(rest6.again.raf/3)+1
    && !rest6.sound.rest && rest6.sound.drawn===rest6.sound.raf && rest6.sound.grainHeld!==true && rest6.hushed.rest && rest6.hushed.drawn<=Math.ceil(rest6.hushed.raf/3)+1 && !rest6.woken.rest, rest6);

  // ---- 5b.7 asked for less motion: what answers a touch stays, what only decorates goes ------------------------------------------------------------------------------------
  const calm6 = await open({ width:1180, height:820 }, IPAD_UA, { context:{ reducedMotion:'reduce' } }); await calm6.evaluate(MORE6);
  const calm = await calm6.evaluate(async()=>{ const out={ reduced:REDUCED }; await WT(1200);
    /* what the glow pass is told: the beat's glow, the cloud's clock and the grain's seed */
    const u=G && G.comp.u, seen={ beat:new Set(), ct:new Set(), gs:new Set() }, f0=gl && gl.uniform1f.bind(gl); if(gl) gl.uniform1f=(loc,v)=>{ if(loc===u.beat) seen.beat.add(v); if(loc===u.ct) seen.ct.add(+v.toFixed(3)); if(loc===u.gs) seen.gs.add(+v.toFixed(4)); return f0(loc,v); };
    await WT(1800); out.glow=gl ? { beat:[...seen.beat], cloudStill:seen.ct.size===1, grainStill:seen.gs.size===1 } : null; out.motes=motes.length; out.level=+REST.level.toFixed(3);
    /* the dot in the middle keeps the beat by brightening, not by growing */
    const dotR=()=>{ let r=0; for(let x=1;x<40;x++){ const d=scene.getContext('2d').getImageData(Math.round((CX+x)*DPR), Math.round(CY*DPR), 1, 1).data; if(d[0]+d[1]+d[2]>500) r=x; } return r; }, dotV=()=>{ const d=scene.getContext('2d').getImageData(Math.round(CX*DPR), Math.round(CY*DPR), 1, 1).data; return d[0]+d[1]+d[2]; };
    const rs=new Set(), vs=[]; for(let i=0;i<14;i++){ await FRAMES(1); rs.add(dotR()); vs.push(dotV()); } out.dot={ radii:[...rs], swing:Math.max(...vs)-Math.min(...vs) };
    CLR(); await WT(300); setShelf('blocks');
    /* a button still answers: brighter, without the squeeze; a sheet fades and does not slide */
    const b=$('helpChip'); PRESS(b, 71); for(let i=0;i<40 && !/brightness\(1\.3\)/.test(getComputedStyle(b).filter);i++) await WT(25); out.press={ cls:b.classList.contains('press'), tf:getComputedStyle(b).transform, br:getComputedStyle(b).filter }; LIFT(b, 71); await WT(200);
    popOpen('hint', b); await SOON(); out.sheetIn=getComputedStyle($('hint')).animationName; await WT(300); popClose(); await SOON(); out.sheetOut=getComputedStyle($('hint')).animationName; await WT(300);
    out.breathe=(()=>{ const el=document.querySelector('.spawn.breathe .chipico'); return el ? getComputedStyle(el).animationName : 'no button'; })();
    /* a block still arrives, flashes and is heard; nothing flies */
    const o=trayTap(document.querySelector('.spawn[data-type="osc"]')); await WT(60); out.tap={ away:!!o.away, flyer:!!document.querySelector('.flyer'), flash:o.flashAt>visNow()-1, born:!!o.bornAt }; await WT(1300); out.ghost=(()=>{ const p=teachPose(performance.now()); return p ? { k:p.k } : null; })();
    if(gl) gl.uniform1f=f0; CLR(); return out; });
  /* and the setting is heard when it changes, not only when the page loads */
  const flip6 = { was:await page.evaluate(()=>REDUCED) }; await page.emulateMedia({ reducedMotion:'reduce' }); await page.waitForTimeout(250); flip6.on = await page.evaluate(()=>REDUCED);
  await page.emulateMedia({ reducedMotion:'no-preference' }); await page.waitForTimeout(250); flip6.off = await page.evaluate(()=>REDUCED);
  check('with less motion asked for, what only decorates is gone: the glow that breathes with the beat is switched off, the cloud under the glass stands still, the grain is held, no motes run along the lines, the first tray button does not swell; and what answers a touch stays: the dot in the middle keeps the beat by brightening without growing, a button under a finger is brighter (without the squeeze), the help fades in and out (without the slide), a tapped block is on the table at once and flashes. The setting is heard when it changes while the page is open',
    calm.reduced && (!calm.glow || (calm.glow.beat.length===1 && calm.glow.beat[0]===1 && calm.glow.cloudStill && calm.glow.grainStill)) && calm.motes===0 && calm.dot.radii.length===1 && calm.dot.swing>60
    && calm.press.cls && (calm.press.tf==='none' || /matrix\(1, 0, 0, 1/.test(calm.press.tf)) && /brightness\(1\.3\)/.test(calm.press.br) && calm.sheetIn==='fadeIn' && calm.sheetOut==='fadeOut' && (calm.breathe==='none' || calm.breathe==='no button')
    && !calm.tap.away && !calm.tap.flyer && calm.tap.flash && calm.tap.born && flip6.was===false && flip6.on===true && flip6.off===false, { calm, flip6 });
  await calm6.context().close();

  // ---- 5b.9 a pinch in the air that presses a button is answered where the hand is ---------------------------------------------------------------------------------------
  const pinch6 = await page.evaluate(async()=>{ CLR(); popClose(); await WT(300); const out={};
    const was={ mode:hands.mode }; hands.mode='mirror'; cam.w=640; cam.h=480; const b=$('hushChip'), m=MID(b), hand=gap=>HAND(m.x, m.y, gap);
    out.over=!!pinchButton(m.x, m.y) && pinchButton(m.x, m.y).id;
    const an0=audio.uiBus, got=[]; const tap=pcmTap(audio.uiBus, (t,d)=>{ let pk=0; for(let i=0;i<d.length;i++) pk=Math.max(pk, Math.abs(d[i])); got.push(pk); });
    onHands(hand(0.07)); await WT(60); out.aim=b.classList.contains('aim'); const hush0=hush.on;
    onHands(hand(0.01)); await WT(120); out.held={ press:b.classList.contains('press'), pinched:b.classList.contains('pinched'), sc:new DOMMatrix(getComputedStyle(b).transform==='none' ? undefined : getComputedStyle(b).transform).a }; const quiet=Math.max(0, ...got); got.length=0;
    onHands(hand(0.07)); await WT(30); out.let={ flash:b.classList.contains('flash'), anim:getComputedStyle(b).animationName, press:b.classList.contains('press'), clicked:hush.on!==hush0 }; await WT(450); tap.stop(); out.tick=+Math.max(0, ...got).toFixed(4); out.quietBefore=+quiet.toFixed(4); out.flashGone=!b.classList.contains('flash');
    onHands({ multiHandLandmarks:[] }); hands.mode=was.mode; hands.list=[]; handCursors([]); if(hush.on) hushSet(false); await WT(300); return out; });
  check('a pinch in the air that presses a button is answered where the hand is: the button is squeezed and lit while the pinch holds it, and when the pinch lets go it springs back, flashes once (a ring that opens round it over a third of a second) and a soft tick is heard; the press is taken (Hush went on). It used to light while held and let go in silence',
    pinch6.over==='hushChip' && pinch6.held.press && pinch6.held.pinched && Math.abs(pinch6.held.sc-0.96)<0.01 && pinch6.let.flash && pinch6.let.anim==='btnFlash' && !pinch6.let.press && pinch6.let.clicked && pinch6.tick>0.01 && pinch6.tick>pinch6.quietBefore*3 && pinch6.flashGone, pinch6);

  await fone6.context().close(); await desk6.context().close();
  await page.evaluate(()=>{ CLR(); toastHide(); popClose(); setShelf('blocks'); undoStack.length=0; undoLook(); });
  }

  // ================= step 6a: a demo that sings and a sound for every tap =================
  {
  const PHONE7 = IPAD_UA.replace('iPad','iPhone'), DESK7 = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
  const fone7 = await open({ width:390, height:844 }, PHONE7), land7 = await open({ width:844, height:390 }, PHONE7), port7 = await open({ width:820, height:1180 }), desk7 = await open({ width:1440, height:900 }, DESK7, { desktop:true });
  /* the ear of these checks: a stretch of what a node gives out, cut to the table's own clock; and where its energy lies */
  const EAR = ()=>{
    window.TAKE=(node, from, dur)=>new Promise(res=>{ const blocks=[], sr=audio.ctx.sampleRate; let last=0; const tap=pcmTap(node,(t0,d)=>{ last=t0+d.length/sr; if(last > from && t0 < from+dur+0.1) blocks.push({ t0, data:new Float32Array(d) }); });
      const wait=()=>{ if(last < from+dur+0.02 && audio.ctx.currentTime < from+dur+4){ setTimeout(wait, 30); return; } tap.stop(); res(blocksToArray(blocks, from, Math.round(dur*sr), sr)); }; wait(); });   // until the block that ends the stretch has come in (a busy page hands them over late)
    window.FFT7=(re,im)=>{ const n=re.length; for(let i=1,j=0;i<n;i++){ let bit=n>>1; for(;j&bit;bit>>=1) j^=bit; j^=bit; if(i<j){ let t=re[i]; re[i]=re[j]; re[j]=t; t=im[i]; im[i]=im[j]; im[j]=t; } }
      for(let len=2;len<=n;len<<=1){ const ang=-2*Math.PI/len, wr=Math.cos(ang), wi=Math.sin(ang); for(let i=0;i<n;i+=len){ let cr=1, ci=0; for(let k=0;k<len/2;k++){ const ur=re[i+k], ui=im[i+k], vr=re[i+k+len/2]*cr-im[i+k+len/2]*ci, vi=re[i+k+len/2]*ci+im[i+k+len/2]*cr; re[i+k]=ur+vr; im[i+k]=ui+vi; re[i+k+len/2]=ur-vr; im[i+k+len/2]=ui-vi; const t=cr*wr-ci*wi; ci=cr*wi+ci*wr; cr=t; } } } };
    /* of a stretch of sound: its level, and the share of its energy under 120 Hz, above 1 kHz and between f0 and f1 */
    window.BANDS=(a, f0, f1)=>{ const sr=audio.ctx.sampleRate, N=4096, re=new Float32Array(N), im=new Float32Array(N), mag=new Float64Array(N/2); let ss=0; for(let i=0;i<a.length;i++) ss+=a[i]*a[i];
      for(let o=0;o+N<=a.length;o+=N/2){ for(let i=0;i<N;i++){ re[i]=a[o+i]*(0.5-0.5*Math.cos(2*Math.PI*i/(N-1))); im[i]=0; } FFT7(re,im); for(let i=0;i<N/2;i++) mag[i]+=re[i]*re[i]+im[i]*im[i]; }
      let tot=0, sub=0, hi=0, band=0; for(let i=1;i<N/2;i++){ const f=i*sr/N, e=mag[i]; tot+=e; if(f<120) sub+=e; if(f>=1000) hi+=e; if(f>=(f0||0) && f<(f1||0)) band+=e; }
      return { rms:Math.sqrt(ss/Math.max(1,a.length)), db:+(10*Math.log10(Math.max(1e-12, ss/Math.max(1,a.length)))).toFixed(1), sub:+(100*sub/(tot||1)).toFixed(1), hi:+(100*hi/(tot||1)).toFixed(1), band:band/(N*N)*1e3 }; };
    window.BAR=()=>16*stepDur(); window.NEXTBAR=()=>{ let t=nextBarTime(); if(t < audio.ctx.currentTime+0.08) t+=BAR(); return t; };
    window.PK7=node=>{ let pk=0; const tap=pcmTap(node,(t0,d)=>{ for(let i=0;i<d.length;i++) pk=Math.max(pk, Math.abs(d[i])); }); return ()=>{ tap.stop(); return +(20*Math.log10(Math.max(1e-9,pk))).toFixed(1); }; };
    window.LAID=async()=>{ CLR(); demoScene(); computePatch(); growSet(); await WT(900); };
  };
  for(const p of [page, fone7, land7, port7, desk7]) await p.evaluate(EAR);

  // ---- 6a.1 the first table is bright ----------------------------------------------------------------------------------------------------------------
  /* The table is laid a third of the way through the first bar of the loops' two-bar round, and the four bars listened to begin with the first whole bar after that:
     the first bar she hears, measured by itself as well. (The check laid the table, slept 0.9 s and took four bars from whichever line came next: it could not see
     that the first bar after laying was duller than the rest, the loops having joined half way between two samples, and it read 7.5 to 10.4 % for the same table
     as that bar fell inside its four bars or outside them.) */
  const BRIGHT = async()=>{ const bl=BAR(); let k=Math.ceil((audio.ctx.currentTime+0.3-transport.anchor)/bl); while(k%2) k++; const top=transport.anchor+k*bl; await AT(top+bl*0.35);
    CLR(); demoScene(); computePatch(); growSet(); const a=await TAKE(audio.outEnd, top+bl, 4*bl), b=BANDS(a), first=BANDS(a.subarray(0, Math.round(a.length/4))); return { n:objects.length, sub:b.sub, hi:b.hi, first:first.hi, db:b.db, lead:readout(objects.find(o=>o.type==='osc'))[0] }; };
  const brightPad = await page.evaluate(BRIGHT), brightFone = await fone7.evaluate(BRIGHT);
  check('the first table is bright: over four bars at the speakers, beginning with the first whole bar after it is laid, at most 45 % of its energy lies under 120 Hz and at least 8 % above 1 kHz, and that first bar by itself has its 8 % too, on a tablet (seven blocks) and on a phone (four); its tune is on a saw (it was 77 % under 120 Hz and under 3 % above 1 kHz, on a sine)',
    brightPad.n===7 && brightFone.n===4 && [brightPad, brightFone].every(b=>b.sub<=45 && b.hi>=8 && b.first>=8 && b.db>-30 && b.lead==='Tone · saw'), { tablet:brightPad, phone:brightFone });

  // ---- 6a.2 two bars long: the bass, and the loops' kick ----------------------------------------------------------------------------------------------
  const bass7 = await page.evaluate(()=>{ const e=audio.buffers.BASS, d=e.buffer.getChannelData(0), sr=e.buffer.sampleRate, h=d.length>>1;
    const tone=(a, f)=>{ let re=0, im=0; for(let i=0;i<a.length;i++){ re+=a[i]*Math.cos(6.283185*f*i/sr); im+=a[i]*Math.sin(6.283185*f*i/sr); } return Math.hypot(re,im)/a.length; };
    const home=pitchHz(36+state.key), fifth=pitchHz(43+state.key), b1=d.subarray(0,h), b2=d.subarray(h);   // the home note of the bass, and the fifth above it
    const k=audio.buffers.KICK.buffer.getChannelData(0), kb=BANDS(k), ob=BANDS(d);
    return { beats:e.beats, bars:+(e.buffer.duration/BAR()).toFixed(3), bar1:+(tone(b1,home)/Math.max(1e-9,tone(b1,fifth))).toFixed(1), bar2:+(tone(b2,fifth)/Math.max(1e-9,tone(b2,home))).toFixed(1), bassSub:ob.sub, kickSub:kb.sub, demoBass:(()=>{ const o=objects.find(q=>q.type==='sampler' && q.option===3); return !!o && entryFor(o).beats; })() }; });
  check('the first table does not come round every bar: its bass is two bars long, the figure on the home note and then on the fifth; and the loops carry on a small speaker: under half of the bass and at most 60 % of the kick lie under 120 Hz (85 % and 82 %)',
    bass7.beats===8 && Math.abs(bass7.bars-2)<0.01 && bass7.bar1>=2 && bass7.bar2>=2 && bass7.bassSub<50 && bass7.kickSub<=60 && bass7.demoBass===8, bass7);

  // ---- 6a.3 every block of the first table is heard doing its job ---------------------------------------------------------------------------------------
  const jobs = await page.evaluate(async()=>{ await LAID(); const out={}, by=t=>objects.find(o=>o.type===t), osc=by('osc'), flt=by('filter'), lfo=by('lfo'), seq=by('seq'), dly=by('delay'), beat=objects.find(o=>o.type==='sampler' && o.option===1), bass=objects.find(o=>o.type==='sampler' && o.option===3);
    const slices=(a, n)=>{ const w=Math.floor(a.length/n), r=[]; for(let i=0;i<n;i++) r.push(BANDS(a.subarray(i*w,(i+1)*w), 1500, 6000)); return r; };
    /* the tune: with the tune block the tone plays notes with gaps between them; taken away, the tone is one held note */
    { const t=NEXTBAR(), a=await TAKE(osc.an, t, BAR()), s=slices(a, 16).map(b=>b.rms); out.tune={ gated:osc.gated, least:+(Math.min(...s)/Math.max(...s)).toFixed(3) };
      setAway(seq, true); await WT(500); const a2=await TAKE(osc.an, NEXTBAR(), BAR()), s2=slices(a2, 16).map(b=>b.rms); out.drone={ gated:osc.gated, least:+(Math.min(...s2)/Math.max(...s2)).toFixed(3) }; }
    /* the filter and the wobble, on that held note: the filter takes the top off the saw; the wobble opens and shuts it once a bar, brightest on the second beat of every bar; with the wobble away it stands still */
    { const t=NEXTBAR(), [raw, cut]=await Promise.all([TAKE(osc.an, t, 2*BAR()), TAKE(flt.an, t, 2*BAR())]), top=a=>BANDS(a, 3000, 9000).band/Math.max(1e-12, BANDS(a, 100, 9000).band);
      const s=slices(cut, 16).map(b=>b.band), bar1=s.slice(0,8), bar2=s.slice(8), at=v=>v.indexOf(Math.max(...v));
      out.filter={ rawTop:+top(raw).toFixed(4), cutTop:+top(cut).toFixed(4) }; out.wobble={ swing:+(Math.max(...s)/Math.max(1e-12, Math.min(...s))).toFixed(1), peaks:[at(bar1), at(bar2)], face:readout(lfo)[0], onBar:+(((lfo.lfoT0-transport.anchor)/BAR())%1).toFixed(4) };
      setAway(lfo, true); await WT(400); const still=slices(await TAKE(flt.an, NEXTBAR(), BAR()), 8).map(b=>b.band); out.still=+(Math.max(...still)/Math.max(1e-12, Math.min(...still))).toFixed(2); setAway(lfo, false); setAway(seq, false); computePatch(); await WT(300); }
    /* the echo: when what feeds it is cut, it is still repeating a quarter of a second later */
    { const t=NEXTBAR()+BAR()*0.55; while(audio.ctx.currentTime < t) await WT(4); setMuted(beat, true); setMuted(osc, true); const t0=audio.ctx.currentTime, a=await TAKE(dly.an, t0+0.22, 0.42), late=await TAKE(dly.an, audio.ctx.currentTime+1.6, 0.3);
      out.echo={ tail:+BANDS(a).rms.toFixed(4), later:+BANDS(late).rms.toFixed(5) }; setMuted(beat, false); setMuted(osc, false); }
    await WT(300); const lv=async o=>+BANDS(await TAKE(o.an, NEXTBAR(), BAR())).rms.toFixed(4); out.beat=await lv(beat); out.bass=await lv(bass);
    out.patch=objects.map(o=>o.type+'>'+(o.hop==='C' ? 'C' : (objects.find(q=>q.id===o.hop)||{}).type)).sort().join(' '); return out; });
  check('every block of the first table is heard doing its job. The tune block plays the tone in notes with gaps (taken away, the tone is one held note); the filter takes the top off the saw; the wobble opens and shuts the filter once a bar, starting on the bar line, brightest on the second beat of both bars (taken away, the filter stands still); the echo is still repeating a quarter of a second after its sounds are cut; the beat and the bass are both sounding. On a sine, taking the filter and the wobble away changed nothing that could be heard',
    jobs.tune.gated && jobs.tune.least<0.2 && !jobs.drone.gated && jobs.drone.least>0.3 && jobs.drone.least>jobs.tune.least*4 && jobs.filter.cutTop<jobs.filter.rawTop*0.5 && jobs.wobble.swing>=4 && jobs.wobble.peaks.every(p=>p>=1 && p<=3) && /in time/.test(jobs.wobble.face) && (jobs.wobble.onBar<0.002 || jobs.wobble.onBar>0.998) && jobs.still<2.5 && jobs.still<jobs.wobble.swing/2
      && jobs.echo.tail>0.003 && jobs.echo.tail>jobs.echo.later*4 && jobs.beat>0.01 && jobs.bass>0.01 && jobs.patch==='delay>C filter>delay lfo>filter osc>filter sampler>C sampler>delay seq>osc', jobs);

  // ---- 6a.4 the first table on five screens: everybody has a partner, no label is under anything, the middle is clear, the little piano can be played --------
  const FIRST = async()=>{ await LAID(); const o=objects.find(q=>q.type==='osc'); o.piano=true; o.pbase=null; const G=pianoGeo(o), near=pianoNear(o, G), hid=G.keys.filter(k=>pianoHid(o, G, k, near)).length; o.piano=false;
    const nb=objects.slice().sort((a,b)=>(Math.hypot(a.x-CX,a.y-CY)-ringsR(a))-(Math.hypot(b.x-CX,b.y-CY)-ringsR(b)))[0], gap=Math.hypot(nb.x-CX,nb.y-CY)-ringsR(nb), r=Math.min(centreR()-1, gap-3), ux=(nb.x-CX)/Math.hypot(nb.x-CX,nb.y-CY), uy=(nb.y-CY)/Math.hypot(nb.x-CX,nb.y-CY);
    const was=JSON.stringify(objects.map(q=>[q.option, q.arc, q.angle, q.x, q.y])), dot=[]; for(const [x,y] of [[CX,CY],[CX+ux*r,CY+uy*r]]){ const h0=hush.on; FINGER('pointerdown', 77, x, y); FINGER('pointerup', 77, x, y); await WT(60); dot.push(hush.on!==h0); } if(hush.on) hushSet(false);
    return { w:innerWidth, n:objects.length, alone:objects.filter(q=>wants(q) || (FAMILY[q.type]==='ctl' && q.hop==='C')).map(q=>q.type), labels:objects.filter(q=>!q.lab || q.lab.bad).map(q=>q.type), nearest:nb.type, gap:+gap.toFixed(1), edge:+r.toFixed(1), slopOver:(Math.hypot(nb.x-CX,nb.y-CY)-hitR(nb))<r, dot, same:was===JSON.stringify(objects.map(q=>[q.option, q.arc, q.angle, q.x, q.y])), keys:G.keys.length, hid }; };
  const first7 = []; for(const p of [fone7, land7, port7, page, desk7]) first7.push(await p.evaluate(FIRST));
  check('the first table at 390, 844, 820, 1180 and 1440 px wide: no green or purple block is without a partner, no label is under a block, a label, the rim or the tray, and the dot in the middle answers a tap at its centre and at its edge nearest a block: the table is hushed and no block is changed (the echo used to stand on the dot, and took its taps). Opened on the first table, the tone\'s little piano has all six keys to itself with a mouse, gives up one at most to a neighbour on a tablet either way up, and two at most on a phone',
    first7.map(f=>f.w).join()==='390,844,820,1180,1440' && first7.every(f=>!f.alone.length && !f.labels.length && f.edge>=10 && f.dot.every(Boolean) && f.same && f.keys===6) && first7.slice(2).every(f=>f.n===7 && f.hid<=1) && first7[4].hid===0 && first7.slice(0,2).every(f=>f.n===4 && f.hid<=2), first7);

  // ---- 6a.5 every tray tap is answered with sound ----------------------------------------------------------------------------------------------------------
  await page.evaluate(()=>{ CLR(); growSet(); if(hush.on) hushSet(false); }); await page.waitForTimeout(500);
  const heard = {}; for(const t of ['drums','harp','marbles','spheres','water','theremin','hum','sampler','osc','mic','rec','seq','song','filter','delay','reverb','dist','lfo','tempo','chorus','crush','mod']){
    await page.evaluate(()=>{ CLR(); growSet(); balls.length=0; AUD.length=0; }); await page.waitForTimeout(450);
    await page.evaluate(()=>{ window.__h={ out:PK7(audio.outEnd), ui:PK7(audio.uiBus), side:PK7(audio.hushSide) }; }); await tapType(page, t); await page.waitForTimeout(t==='water' ? 2600 : t==='tempo' ? 2400 : 1500);
    heard[t] = await page.evaluate(()=>{ const o=objects[objects.length-1]; return { out:__h.out(), ui:__h.ui(), side:__h.side(), used:!!o.used, says:readout(o)[1] }; }); }
  const OWN = ['drums','harp','marbles','spheres','water','theremin','sampler','osc','seq','filter','delay','reverb','dist','chorus','crush','mod'], SOFT = ['hum','mic','rec','song','lfo'];
  check('every tap on the tray is answered with sound, on an empty table: drums, harp, marbles, planets, waterphone, theremin, a loop, a tone, a tune block and seven effects are heard at the speakers (-40 dBFS or more); the speed block counts its beats; hum, voice, record, song and wobble, which have no sound of their own to give yet, land with a soft one. It was three taps in twenty-four. The table played these, not the child: the hints stay ("Tap the pads", "Sweep the strings")',
    OWN.every(t=>heard[t].out>-40) && heard.tempo.side>-40 && SOFT.every(t=>heard[t].ui>-40 && heard[t].out<-60) && OWN.every(t=>heard[t].ui<-60) && !heard.drums.used && heard.drums.says==='Tap the pads' && !heard.harp.used && heard.harp.says==='Sweep the strings' && !heard.water.used && !heard.theremin.used && !heard.marbles.used,
    Object.fromEntries(Object.entries(heard).map(([k,v])=>[k, [v.out, v.ui, v.side].join('/')])));
  await page.evaluate(()=>{ CLR(); growSet(); AUD.length=0; hushSet(true); }); await page.waitForTimeout(500); await page.evaluate(()=>{ window.__h={ ui:PK7(audio.uiBus) }; }); await tapType(page, 'harp'); await tapType(page, 'lfo'); await page.waitForTimeout(500);
  const hushed7 = await page.evaluate(async()=>{ const r={ n:objects.length, waiting:AUD.length, ui:__h.ui(), hush:hush.on }; hushSet(false); CLR(); await WT(300); return r; });
  check('a hushed table stays hushed: a harp and a wobble tapped onto it land without a strum and without the soft landing sound', hushed7.n===2 && hushed7.hush && hushed7.waiting===0 && hushed7.ui<-80, hushed7);

  // ---- 6a.6 the second block of a kind is not the first again ----------------------------------------------------------------------------------------------------
  await page.evaluate(()=>{ CLR(); growSet(); }); await page.waitForTimeout(400); for(let i=0;i<3;i++) await tapType(page, 'sampler');
  const loops7 = await page.evaluate(()=>objects.map(o=>readout(o)[0]));
  await page.evaluate(()=>{ CLR(); growSet(); }); await page.waitForTimeout(400); await shelf(page, 'main');
  const fade7 = await page.evaluate(async()=>{ const b=document.querySelector('#dock .spawn[data-type="osc"]'), r=b.getBoundingClientRect(), ev=t=>b.dispatchEvent(new PointerEvent(t,{ clientX:r.left+r.width/2, clientY:r.top+20, pointerId:61, pointerType:'touch', bubbles:true, isPrimary:true }));
    ev('pointerdown'); ev('pointerup'); const o=objects[0];
    /* the tone's own level, read off a steady signal sent through it and written down by the audio thread, sample by sample from before the landing: how far up it is 60, 150 and 420 ms after it leaves nothing */
    const ctx=audio.ctx, sr=ctx.sampleRate, k=ctx.createConstantSource(), blocks=[]; let last=0; k.offset.value=8; k.connect(o.amp); k.start(); const from=ctx.currentTime, tap=pcmTap(o.amp, (t0,d)=>{ blocks.push({ t0, data:new Float32Array(d) }); last=t0+d.length/sr; });
    while(o.fly) await WT(4); const until=ctx.currentTime+0.6; while(last < until) await WT(20); tap.stop(); try{ k.stop(); k.disconnect(); }catch(e){}
    const a=blocksToArray(blocks, from, Math.round((last-from)*sr), sr), w=Math.round(sr*0.012), full=oscAmp(o), at=i=>{ let q=0; for(let j=0;j<w;j++) q+=a[i+j]||0; return +(q/w/8/full).toFixed(2); }; let i0=a.length-1; while(i0>0 && Math.abs(a[i0])>0.02) i0--;   // the last moment it was at nothing: the landing (while it is in the air its own level is already up, behind a gate that is shut)
    return [0, 60, 150, 420].map(ms=>[ms, at(i0+Math.max(0, Math.round((ms/1000)*sr)-(w>>1)))]).concat([['silent first', +(i0/sr).toFixed(2)]]); });
  /* (it used to be read from this page's own thread, at times counted from the landing: on a busy machine the first reading came when the fade was over) */
  for(let i=0;i<3;i++) await tapType(page, 'osc');
  const tones7 = await page.evaluate(()=>{ const os=objects.filter(o=>o.type==='osc'); const r={ faces:os.map(o=>readout(o)[0]), notes:os.map(o=>noteName(oscMidi(o))), midi:os.map(oscMidi), arcs:os.map(o=>o.arc) }; CLR(); const a=spawn('osc', CX, CY-TABLE_R*0.4); r.plain=readout(a)[0]; CLR(); return r; });
  check('tapped again, a block comes as something new. Three taps on loops give a beat, a bass and an arp (they gave three beats in step). A tone arrives on a saw and comes in over a third of a second; the next three arrive a third or a fifth above the one before, each on the next wave and at a gentler level: four taps are a chord (they were four times C4 on a sine). A tone that a kept table or a check lays down is still what it was',
    loops7.join()==='Loops · beat,Loops · bass,Loops · arp' && fade7.slice(0,4).every(([ms,v])=>Math.abs(v-Math.min(1, ms/300))<=0.12) && fade7[3][1]>0.9 && fade7[4][1]>0.1 && tones7.faces.join()==='Tone · saw,Tone · square,Tone · triangle,Tone · pulse' && tones7.notes[0]==='C4' && new Set(tones7.midi).size===4
      && tones7.midi.slice(1).every((m,i)=>[3,4,7].includes(m-tones7.midi[i])) && tones7.arcs[0]>0.7 && tones7.arcs.slice(1).every(a=>a===0.5) && tones7.plain==='Tone · sine', { loops7, fade7, tones7 });

  // ---- 6a.7 a green block with nothing coming into it plays one note through itself; a tune with nothing to play plays itself ------------------------------------------
  const pluck7 = await page.evaluate(()=>{ CLR(); growSet(); window.__n=0; const f0=fxPluck; window.__f0=f0; fxPluck=function(o, at){ __n++; return f0(o, at); }; return typeof fxPluck; });
  await tapType(page, 'osc'); await tapType(page, 'filter'); await page.waitForTimeout(200);
  const fed7 = await page.evaluate(()=>({ n:__n, fed:fxFed(objects[1]), says:wants(objects[1]) })); await page.evaluate(()=>{ CLR(); growSet(); __n=0; }); await page.waitForTimeout(300); await tapType(page, 'delay'); await page.waitForTimeout(200);
  const unfed7 = await page.evaluate(()=>{ const r={ n:__n, says:wants(objects[0]) }; CLR(); __n=0; return r; });
  /* a phone's table fills: whatever a tap cannot land working is still heard */
  await fone7.evaluate(()=>{ CLR(); growSet(); window.__n=0; const f0=fxPluck; window.__f0=f0; fxPluck=function(o, at){ __n++; return f0(o, at); }; }); await fone7.waitForTimeout(400);
  const small7 = []; for(const t of ['sampler','osc','filter','seq','delay','reverb','dist']){ const n0 = await fone7.evaluate(()=>__n); await tapType(fone7, t); await fone7.waitForTimeout(350);
    small7.push(await fone7.evaluate(([t,n0])=>{ const o=objects[objects.length-1]; return { t, on:o.type===t, idle:!!wants(o), plucked:__n-n0, alone:seqAlone(o) }; }, [t,n0])); }
  await fone7.evaluate(()=>{ fxPluck=__f0; CLR(); growSet(); }); await page.evaluate(()=>{ fxPluck=__f0; });
  await page.evaluate(()=>{ CLR(); growSet(); }); await page.waitForTimeout(400); await tapType(page, 'seq');
  const self7 = await page.evaluate(async()=>{ const q=objects[0], out={ alone:seqAlone(q), says:wants(q) }; const a=await TAKE(q.an, NEXTBAR(), BAR()); out.own=+BANDS(a).rms.toFixed(4); out.speakers=BANDS(await TAKE(audio.outEnd, NEXTBAR(), BAR())).db;
    out.line=connAt((q.x+CX)/2, (q.y+CY)/2)===q; const o=spawn('osc', q.x+(CX-q.x)*0.01+R_PAD1()+R_ARC1()+10, q.y); computePatch(); await WT(1300); out.joined={ hop:q.hop===o.id, alone:seqAlone(q), gated:o.gated, own:+BANDS(await TAKE(q.an, NEXTBAR(), BAR())).rms.toFixed(5), tone:+BANDS(await TAKE(o.an, NEXTBAR(), BAR())).rms.toFixed(4) }; CLR(); return out; });
  check('a green block that lands with no sound coming into it plays one plucked note through itself, so what it does is heard (an echo alone: one pluck); one that lands on a sound does not. On a phone, seven taps in a row: every green block that could not land working was heard all the same. A tune block with nothing to play plucks its own tune, heard at the speakers, along a line to the middle that a finger can cut; put beside a tone, the tone plays the tune and the string stops',
    pluck7==='function' && fed7.n===0 && fed7.fed && !fed7.says && unfed7.n===1 && unfed7.says==='Put me next to a sound' && small7.every(s=>s.on && (['filter','delay','reverb','dist'].includes(s.t) ? (s.idle ? s.plucked===1 : s.plucked===0) : true))
      && self7.alone && self7.own>0.005 && self7.speakers>-40 && self7.line && self7.says && self7.joined.hop && !self7.joined.alone && self7.joined.gated && self7.joined.own<0.0005 && self7.joined.tone>0.005, { fed7, unfed7, small7, self7 });

  // ---- 6a.8 press and hold the dot: the table dives, and comes back; a tap is still Hush ----------------------------------------------------------------------------
  /* (How bright the first table is, is held by 6a.1 and by the sealing step's checks. Here the top after the dive is compared with the top before it, not with a fixed number. When this was
     written the same table measured 8 to 9 % above 1 kHz in the whole suite where it measured 10 % with this block alone, and that was put down to the loops' hats and snare being noise drawn
     afresh each time the loops are written. It was not that: written afresh, the table moves by a fifth of a point. Earlier checks change the tempo, and after any change of tempo the loops
     were read between two samples and lost their top. They are started on a sample now.) */
  const dive7 = await page.evaluate(async()=>{ await LAID(); undoStack.length=0; const out={}, top=async()=>BANDS(await TAKE(audio.outEnd, audio.ctx.currentTime+0.05, 2*BAR())).hi;
    const resp=()=>{ const f=new Float32Array([100,1000,8000,16000]), m=new Float32Array(4), p=new Float32Array(4); audio.diveF.getFrequencyResponse(f,m,p); return [...m].map(v=>+v.toFixed(3)).join()+'|'+[...p].map(v=>+v.toFixed(3)).join(); };
    /* (the top before and after is the middle one of three two-bar stretches, not one: with five pages open the suite now and then takes a stretch that measures a fifth low, and one such on either side
       failed a dive that had come back whole. Measured by itself, twenty dives in a row, the top after is within 4 % of the top before) */
    const top3=async()=>{ const v=[]; for(let i=0;i<3;i++) v.push(await top()); out.tops=(out.tops||[]).concat([v.join('/')]); return v.sort((p,q)=>p-q)[1]; };
    out.rest=resp(); out.before=await top3();
    FINGER('pointerdown', 71, CX, CY); await WT(250); out.early={ dive:dive.on, hush:hush.on }; await WT(1400); out.held={ dive:dive.on, hush:hush.on, top:await top(), cut:Math.round(audio.diveF.frequency.value*Math.pow(2, audio.diveF.detune.value/1200)), k:+dive.k.toFixed(2) };
    FINGER('pointerup', 71, CX, CY); await WT(900); const first=await top(); out.after={ dive:dive.on, hush:hush.on, first, top:0, rest:resp(), undo:undoStack.length, n:objects.length }; { const v=[first, await top(), await top()]; out.tops.push(v.join('/')); out.after.top=v.sort((p,q)=>p-q)[1]; }
    FINGER('pointerdown', 72, CX, CY); await WT(120); FINGER('pointerup', 72, CX, CY); await WT(500); out.tap={ hush:hush.on, dive:dive.on }; FINGER('pointerdown', 73, CX, CY); FINGER('pointerup', 73, CX, CY); await WT(200); out.tap2=hush.on;
    /* a finger that wanders off the dot before the hold begins is drawing, not diving */
    FINGER('pointerdown', 74, CX, CY); await WT(100); FINGER('pointermove', 74, CX+40, CY+10); await WT(500); out.wander=dive.on; FINGER('pointerup', 74, CX+40, CY+10); await WT(2600); hushSet(false); return out; });
  check('press and hold the dot in the middle and the whole table dives: after four tenths of a second a low-pass on everything sweeps down (nothing above 1 kHz is left, the cut-off is under 400 Hz) for as long as the finger stays; lifted, the top is back within a second (the share of the sound above 1 kHz is what it was before the dive, to within 15 %) and the filter passes everything through untouched again. Nothing is hushed, nothing is stored and it is not an undo step. A tap on the dot is still Hush, and a finger that wanders off the dot is not a dive',
    dive7.rest==='1,1,1,1|0,0,0,0' && dive7.before>=6 && !dive7.early.dive && dive7.held.dive && !dive7.held.hush && dive7.held.top<1 && dive7.held.cut<400 && dive7.held.k>0.9 && !dive7.after.dive && !dive7.after.hush && dive7.after.first>=0.7*dive7.before && dive7.after.top>=0.85*dive7.before && dive7.after.rest==='1,1,1,1|0,0,0,0' && dive7.after.undo===0 && dive7.after.n===7
      && dive7.tap.hush && !dive7.tap.dive && !dive7.tap2 && !dive7.wander, dive7);

  // ---- 6a.9 a wobble that keeps time keeps the bar ----------------------------------------------------------------------------------------------------------------
  const lock7 = await page.evaluate(async()=>{ CLR(); growSet(); await WT(200); const f=spawn('filter', CX-TABLE_R*0.3, CY), l=spawn('lfo', CX-TABLE_R*0.3, CY-R_ARC1()*2-30); computePatch(); const out={}, on=()=>+((((l.lfoT0-transport.anchor)/BAR())%1+1)%1).toFixed(4);
    out.free={ key:l.lfoKey, late:+(l.lfoT0-audio.ctx.currentTime).toFixed(2) }; l.angle=TAU*(2.5/LFO_DIVS.length); setOption(l, 4); out.timed={ key:l.lfoKey, onBar:on(), hz:+l.src.frequency.value.toFixed(4), want:+(1/BAR()).toFixed(4), wait:l.lfoT0-audio.ctx.currentTime<=BAR()+0.05 };
    const bpm=state.bpm; setBpm(bpm+8); await WT(80); out.faster={ key:l.lfoKey, onBar:on(), hz:+l.src.frequency.value.toFixed(4), want:+(1/BAR()).toFixed(4) }; setBpm(bpm); await WT(80);
    l.angle=TAU*(4.5/LFO_DIVS.length); applyParams(l); out.beat={ div:lfoDiv(l).n, onBeat:+((((l.lfoT0-transport.anchor)/(4*stepDur()))%1+1)%1).toFixed(4) }; CLR(); return out; });
  const near0 = v=>v<0.003 || v>0.997;
  check('a wobble on a face that keeps time starts its sweep on a bar line, and takes the bar up again when the tempo changes; one that goes round faster than a bar starts on its own beat. A free-running face starts at once. (It used to start the moment the block was put down, in step with nothing)',
    lock7.free.key==='' && lock7.free.late<=0.01 && lock7.timed.key && near0(lock7.timed.onBar) && Math.abs(lock7.timed.hz-lock7.timed.want)<0.001 && lock7.timed.wait && lock7.faster.key!==lock7.timed.key && near0(lock7.faster.onBar) && Math.abs(lock7.faster.hz-lock7.faster.want)<0.001 && lock7.beat.div==='1/4' && near0(lock7.beat.onBeat), lock7);

  for(const p of [fone7, land7, port7, desk7]) await p.context().close();
  await page.evaluate(()=>{ CLR(); toastHide(); popClose(); setShelf('blocks'); if(hush.on) hushSet(false); undoStack.length=0; undoLook(); });
  }

  // ================= step 6b: my voice as a tune, things that survive a reload, and the roll-up; and nine repairs to step 5 =================
  {
  const PHONE8 = IPAD_UA.replace('iPad','iPhone'), DESK8 = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
  /* what these checks listen and press with: the note a block is sounding, a finger held on a block, a table emptied, and a stand-in microphone that can be
     told what it hears (a steady note, a note that comes late and dies away, nothing at all, or a refusal) */
  const H8 = ()=>{
    window.PITCH8=async (o, ms)=>{ const an=o.an, w=new Float32Array(an.fftSize); let best=null; const t0=performance.now(); while(performance.now()-t0<ms){ an.getFloatTimeDomainData(w); const r=autoCorrelate(w, audio.ctx.sampleRate); if(r.f>0 && (!best || r.rms>best.rms)) best=r; await WT(20); } return best ? +best.f.toFixed(1) : -1; };
    window.LEVEL8=async (o, ms)=>{ const an=o.an, w=new Float32Array(an.fftSize); let pk=0; const t0=performance.now(); while(performance.now()-t0<ms){ an.getFloatTimeDomainData(w); for(let i=0;i<w.length;i+=2) pk=Math.max(pk, Math.abs(w[i])); await WT(20); } return +(20*Math.log10(Math.max(1e-9,pk))).toFixed(1); };
    window.HOLD8=async (o, ms, id)=>{ FINGER('pointerdown',id||81,o.x,o.y); await WT(ms); FINGER('pointerup',id||81,o.x,o.y); await KEPT(o); await WT(80); };
    window.TAP8=async (x, y, id)=>{ FINGER('pointerdown',id||82,x,y); await WT(40); FINGER('pointerup',id||82,x,y); await WT(60); };
    window.EMPTY8=async()=>{ CLR(); growSet(); AUD.length=0; balls.length=0; if(hush.on) hushSet(false); toastHide(); popClose(); undoStack.length=0; undoLook(); await WT(450); };
    window.LAND8=async()=>{ for(let i=0;i<80 && objects.some(o=>o.fly);i++) await WT(25); await WT(40); };
    window.WHO8=()=>objects.map(o=>o.type+'>'+(o.hop==='C' ? 'C' : (objects.find(q=>q.id===o.hop)||{}).type)).join(' ');
    window.PK8=node=>{ let pk=0; const tap=pcmTap(node,(t0,d)=>{ for(let i=0;i<d.length;i++) pk=Math.max(pk, Math.abs(d[i])); }); return ()=>{ tap.stop(); return +(20*Math.log10(Math.max(1e-9,pk))).toFixed(1); }; };
    window.MIC8=kind=>{ if(voxIn.stream){ try{ voxIn.stream.getTracks().forEach(t=>t.stop()); }catch(e){} } clearTimeout(voxIn.timer); voxIn.stream=voxIn.src=null; window.GUM=window.GUM||{ calls:[] };
      navigator.mediaDevices.getUserMedia=async c=>{ GUM.calls.push(c && c.video ? 'video' : 'audio'); if(kind==='none'){ const e=new Error('denied'); e.name='NotAllowedError'; throw e; }
        const ac=audio.ctx; if(GUM.os){ try{ GUM.os.stop(); GUM.os.disconnect(); }catch(e){} }   // (the page's own clock: see MEDIA)
        const os=GUM.os=ac.createOscillator(), gn=ac.createGain(), d=ac.createMediaStreamDestination(), t=ac.currentTime; os.frequency.value=220; os.connect(gn); gn.connect(d); os.start();
        if(kind==='quiet') gn.gain.value=0;
        else if(kind==='late'){ gn.gain.setValueAtTime(0, t); gn.gain.setValueAtTime(1, t+0.5); gn.gain.exponentialRampToValueAtTime(0.06, t+1.0); gn.gain.setValueAtTime(0, t+1.02); }   // half a second of nothing, a note that dies away over half a second, nothing
        else gn.gain.value=0.5;
        return d.stream; }; };
    window.NOTE8=(o, v)=>{ const m=69+12*Math.log2(v.rate*midiToF(o.option%5===4 ? o.vox.robotRoot : o.vox.root)/(o.option%5===1 ? 2 : o.option%5===2 ? 0.5 : 1)/440); return +m.toFixed(2); };   // the note a voice of hers is on, from how fast it is read
    window.INKEY8=m=>Math.abs(m-Math.round(m))<0.06 && scaleSteps().includes((((Math.round(m)-state.key)%12)+12)%12);
  };
  const fone8 = await open({ width:390, height:844 }, PHONE8), desk8 = await open({ width:1440, height:900 }, DESK8, { desktop:true }), new8 = await open({ width:1180, height:820 }, undefined, { fresh:true });
  for(const p of [page, fone8, desk8, new8]) await p.evaluate(H8);
  const near = (a, b, pc)=>Math.abs(a-b) <= b*(pc||3)/100;
  const taps = async (p, order, gap)=>{ const row=[]; for(const t of order){ const n0=await p.evaluate(()=>objects.length); await tapType(p, t); await p.waitForTimeout(gap||350); row.push(await p.evaluate(([t,n0])=>t+(objects.length>n0 ? '' : ' X'), [t,n0])); } return row; };

  // ---- R9 (check5-9). the first block a first-run child is led to: the drums, on the first table ---------------------------------------------------------------------
  const r9 = await new8.evaluate(async()=>{ const out={ breathe:[...document.querySelectorAll('.spawn.breathe')].map(b=>b.dataset.type) }; await WT(900);
    const o=trayTap(document.querySelector('.spawn[data-type="drums"]')); await LAND8(); await WT(1500);
    const Z=drumPadR(), k0=OFF; out.zone=Math.round(Z); out.k=+GROW.to.toFixed(2); out.pastRim=Math.round(Math.hypot(o.x-CX,o.y-CY)+Z-TABLE_R);
    out.inPads=Math.round(Math.max(0, ...objects.filter(q=>q!==o).map(q=>Z+outerR(q.type)-Math.hypot(q.x-o.x,q.y-o.y))));   // how far the deepest neighbour's drawn rings reach into the pads
    out.lost=+seatTest('drums', o).taken(o.x, o.y).toFixed(2); out.depth=Math.round(Z-R_ARC1()-ARC_SLOP()); out.say=o.lab && o.lab.l2.join(' '); out.ghost=teachSay(o); out.lesson=TEACH.o===o.id; out.used=!!o.used; return out; });
  check('R9: the drums are the first block a first-run child is led to, and their pads now go with the block: a finger and a half deep whatever the size (they were a fixed 36 % of the table). Tapped onto the first table of a tablet they lose under a tenth of their pads to neighbours and the rim (it was a fifth), reach no more than 16 px past the rim (23) and no neighbour\'s rings lie more than 12 px into them (43)',
    r9.breathe.join()==='drums' && r9.lost<=0.1 && r9.pastRim<=16 && r9.inPads<=12 && r9.depth>=36, r9);
  // ---- R4 (check5-4). the lesson's words are on the block the breathing button leads to ---------------------------------------------------------------------------------
  check('R4: on the drums, the first block of a first run, the words under the block are the lesson\'s ("Turn the ring") while the ghost of a finger shows it, not the block\'s own hint; the hint ("Tap the pads") is what the block says once the lesson has moved on from it',
    r9.lesson && r9.ghost==='Turn the ring' && r9.say==='Turn the ring' && !r9.used, { say:r9.say, ghost:r9.ghost });
  const r4b = await new8.evaluate(async()=>{ teachEnd(false); await WT(250); const o=objects.find(q=>q.type==='drums'); const hint=o.lab.l2.join(' '); CLR(); const f=spawn('filter', CX-TABLE_R*0.4, CY); TEACH.o=f.id; TEACH.t0=performance.now()-100; await WT(300); const asks=f.lab.l2.join(' '); teachEnd(false); CLR(); return { hint, asks }; });
  check('R4: a block that is asking for something goes on asking: a filter with no sound says "Put me next to a sound" under the ghost too; and the drums say "Tap the pads" again when no lesson is on them', r4b.hint==='Tap the pads' && r4b.asks==='Put me next to a sound', r4b);
  await new8.context().close();

  // ---- R1 (check5-1). the tray refuses only a table that is full -------------------------------------------------------------------------------------------------------
  await fone8.evaluate(()=>EMPTY8()); const r1a = await taps(fone8, ['sampler','osc','seq','sampler','filter','osc']);
  const r1a0 = await fone8.evaluate(()=>({ at:objects.map(o=>[o.id, o.x, o.y]), who:WHO8(), k:+GROW.to.toFixed(2), undo:undoStack.length }));
  r1a.push(...await taps(fone8, ['seq'])); await fone8.waitForTimeout(500);
  const r1a1 = await fone8.evaluate(at0=>{ const now=objects.map(o=>[o.id, o.x, o.y]), moved=at0.filter(a=>{ const b=now.find(q=>q[0]===a[0]); return b && Math.hypot(a[1]-b[1], a[2]-b[2])>4; }).length, t=objects[objects.length-1];
    return { n:objects.length, moved, who:WHO8(), k:+GROW.to.toFixed(2), tune:t.type, bosses:(objects.find(q=>q.id===t.hop)||{}).type, idle:objects.filter(o=>wants(o)).length, clean:SEATS().every(q=>q.onDisc && !q.onAnother), shake:document.querySelectorAll('.spawn.shake').length, undo:undoStack.length }; }, r1a0.at);
  await fone8.tap('#undoChip'); await fone8.waitForTimeout(800);
  const r1a2 = await fone8.evaluate(at0=>({ n:objects.length, back:objects.length===at0.length && objects.every((o,i)=>Math.hypot(o.x-at0[i][1], o.y-at0[i][2])<1.5), who:WHO8() }), r1a0.at);
  check('R1: on a phone, loops, tone, tune, loops, filter, tone and then a second tune: the seventh tap lands, bossing a block (it was refused, with a third of the glass free). The blocks the table had seated itself shuffle up to make room, a notch smaller, and who plays through whom is exactly as it was; nothing stands on anything',
    r1a.every(t=>!/X/.test(t)) && r1a1.n===7 && r1a1.moved>=3 && r1a1.tune==='seq' && ['osc','sampler'].includes(r1a1.bosses) && r1a1.idle===0 && r1a1.clean && r1a1.shake===0 && r1a1.who.startsWith(r1a0.who) && r1a1.k<r1a0.k, { before:r1a0.who, after:r1a1 });
  check('R1: making room is part of the tap that asked for it: one Undo takes the new block away and puts every other block back where it stood', r1a1.undo===r1a0.undo+1 && r1a2.n===6 && r1a2.back && r1a2.who===r1a0.who, r1a2);
  await fone8.evaluate(()=>EMPTY8()); const r1b = await taps(fone8, ['sampler','osc','filter','delay','seq','reverb','lfo','dist','tempo','sampler','osc']);
  const r1b1 = await fone8.evaluate(()=>({ n:objects.length, k:+GROW.to.toFixed(2), clean:SEATS().every(q=>q.onDisc && !q.onAnother), working:objects.filter(o=>!wants(o)).length }));
  check('R1: a phone takes eleven blocks again, easing to its own size as it fills (it stopped at eight, at 1.1 times, and refused everything after)', r1b.every(t=>!/X/.test(t)) && r1b1.n===11 && r1b1.k===1 && r1b1.clean && r1b1.working>=9, { row:r1b.join(' '), r1b1 });
  const r1full = await fone8.evaluate(async()=>{ let n=0; for(let i=0;i<12;i++){ const b=document.querySelector('.spawn[data-type="seq"]'), n0=objects.length; trayTap(b); await LAND8(); if(objects.length===n0){ n++; break; } } return { refused:n, n:objects.length, shake:performance.now()-rimPulseAt < 600 ? 1 : 0, clean:SEATS().every(q=>q.onDisc && !q.onAnother) }; });
  check('R1: and a table that really is full still says so: the button shakes its head and nothing lands on another block', r1full.refused===1 && r1full.shake===1 && r1full.clean && r1full.n>=11, r1full);
  await page.evaluate(()=>EMPTY8()); const r1c = await taps(page, ['sampler','osc','seq','sampler','filter','osc','seq','delay','seq']);
  const r1c1 = await page.evaluate(()=>({ n:objects.length, idle:objects.filter(o=>wants(o)).map(o=>o.type), clean:SEATS().every(q=>q.onDisc && !q.underChrome && !q.onAnother), tunes:objects.filter(o=>o.type==='seq').map(o=>(objects.find(q=>q.id===o.hop)||{}).type).join() }));
  check('R1: on a tablet the ninth tap of loops, tone, tune, loops, filter, tone, tune, echo, tune lands too, and all three tunes have a block to boss (the third was refused with eight blocks on the table)', r1c.every(t=>!/X/.test(t)) && r1c1.n===9 && !r1c1.idle.length && r1c1.clean && r1c1.tunes.split(',').every(t=>t==='osc' || t==='sampler'), { row:r1c.join(' '), r1c1 });

  // ---- R2 (check5-2). the fourth green block of a line lands working ---------------------------------------------------------------------------------------------------
  const r2 = []; for(const order of [['osc','filter','delay','reverb','dist'], ['sampler','filter','delay','reverb','dist'], ['osc','filter','delay','dist','reverb']]){ await page.evaluate(()=>EMPTY8()); const row = await taps(page, order);
    r2.push(await page.evaluate(row=>{ const gen=objects.find(o=>FAMILY[o.type]==='gen'), line=[]; for(let q=gen, n=0; q && q.hop!=='C' && n<9; n++){ q=objects.find(z=>z.id===q.hop); if(q) line.push(q.type); }
      return { row:row.join(' '), line:line.join('>'), asks:objects.filter(o=>wants(o)).map(o=>o.type), k:+GROW.to.toFixed(2), clean:SEATS().every(q=>q.onDisc && !q.underChrome && !q.onAnother) }; }, row)); }
  check('R2: on a tablet a tone and then filter, echo, room, growl, the row of green blocks tapped left to right, make one line of four: every one of them lands working and nothing says "Put me next to a sound" (the fourth found the last place before the middle taken). The same after a loop, and with growl before room',
    r2.every(r=>!/X/.test(r.row) && !r.asks.length && r.line.split('>').length===4 && r.clean && r.k>=1.1), r2);

  // ---- R3 (check5-3), R5 (check5-5). Help replays the three tricks beside the sheet; a lesson waiting unseen lets the picture rest ----------------------------------------
  const r3 = await page.evaluate(async()=>{ await EMPTY8(); turnShow(()=>demoScene(), 'swap'); await WT(1200); const out={ rows:[] }, sheetL=()=>$('hint').getBoundingClientRect().left;
    for(const t of ['filter','delay','lfo','osc']){ const o=objects.find(q=>q.type===t); touched(o); teachEnd(false); popOpen('hint'); await WT(700);
      const T=objects.find(q=>q.id===TEACH.o), p=teachPose(performance.now()+400), k0=OFF; OFF=T ? offOf(T) : 0; const reach=T ? R_ARC1()+22 : 0; OFF=k0;
      out.rows.push({ last:t, on:T && T.type, clear:T ? Math.round(sheetL()-(T.x+reach)) : null, shown:!!p, hid:!!TEACH.hid }); popClose(); await WT(300); teachEnd(false); }
    return out; });
  check('R3: Help shows the three tricks again on a block that is wholly clear of the sheet, fingertip and all, whichever block was touched last: after the filter, the echo or the wobble (which stand at the sheet\'s edge on a tablet) it is another block, and the ghost is drawn (after the filter it was chosen and then never shown)',
    r3.rows.every(r=>r.on && r.clear>=0 && r.shown && !r.hid) && r3.rows[3].on==='osc', r3.rows);
  const r5 = await fone8.evaluate(async()=>{ await EMPTY8(); spawn('filter', CX, CY+TABLE_R*0.55); computePatch(); growSet(); await WT(3200);
    const rate=async ms=>{ const a={ raf:REST.raf, drawn:REST.drawn }; await WT(ms); return +((REST.drawn-a.drawn)/Math.max(1, REST.raf-a.raf)).toFixed(2); };
    const out={ before:await rate(1500) }; popOpen('hint'); await WT(2500); out.lesson=!!TEACH.o; out.hid=!!TEACH.hid; out.open=await rate(2000); out.resting=REST.on;
    popClose(); await WT(500); out.afterClose={ lesson:!!TEACH.o, shown:!!teachPose(performance.now()+600), awake:!REST.on }; teachEnd(false); CLR(); return out; });
  check('R5: on a phone the help covers the table, and the lesson it starts waits under it: while it waits unseen the picture rests, one frame in three (every frame was drawn for as long as Help stayed open). The loops begin, and the picture wakes, when the help is shut',
    r5.before<=0.5 && r5.lesson && r5.hid && r5.open<=0.5 && r5.resting && r5.afterClose.lesson && r5.afterClose.shown && r5.afterClose.awake, r5);

  // ---- R6 (check5-6). what a block is asking for is never hidden ----------------------------------------------------------------------------------------------------------
  await fone8.evaluate(()=>EMPTY8()); await taps(fone8, ['sampler','osc','filter','delay','seq','reverb','lfo','dist']);
  /* (every one of those eight lands working, and since January 2027 nothing put near anything is ignored. So the sounds are taken away: the four green blocks are left with nothing coming in, and each has to say so) */
  await fone8.evaluate(()=>{ for(const t of ['sampler','osc','seq']) destroyObject(objects.find(o=>o.type===t)); computePatch(); });
  await fone8.waitForTimeout(4500);
  const r6 = await fone8.evaluate(()=>objects.filter(o=>wants(o)).map(o=>{ const L=o.lab, onBody=objects.filter(q=>q!==o).some(q=>{ const nx=Math.max(L.x,Math.min(L.x+L.w,q.x)), ny=Math.max(L.y,Math.min(L.y+L.h,q.y)); return Math.hypot(q.x-nx,q.y-ny) < R_BODY(); });
    return { t:o.type, says:L.l2.join(' '), show:+L.show.toFixed(2), hid:!!L.hid, onBody, onGlass:L.x>=2 && L.x+L.w<=innerWidth-2 && L.y>=2 && L.y+L.h<=innerHeight-2, why:L.why }; }));
  check('R6: on a crowded phone a block with nothing to work on still says so, four seconds on: "Put me next to a sound" is on the glass, shown, and not across another block (it lay over a neighbour for two seconds and then hid for good). A name may wait for a touch; the one sentence that says why a block is silent may not',
    r6.length>=4 && r6.every(r=>/^Put me next to/.test(r.says) && r.show===1 && !r.hid && !r.onBody && r.onGlass), r6);

  // ---- R7 (check5-7). a block still held when the table is laid out again is not put away afterwards --------------------------------------------------------------------
  const r7 = await page.evaluate(async()=>{ const out={}; await EMPTY8(); turnShow(()=>demoScene(), 'swap'); await WT(1200);
    const lp=objects.find(q=>q.type==='sampler'), r=(R_RING0()+R_RING1())/2, pts=[]; for(let i=0;i<=6;i++){ const a=-0.3+i*0.1; pts.push([lp.x+Math.cos(a)*r, lp.y+Math.sin(a)*r]); } await DRAG(71, pts); await WT(300); out.undo0=undoStack.length;
    const o=objects.find(q=>q.type==='osc'), a=Math.atan2(o.y-CY,o.x-CX), ox=CX+Math.cos(a)*(TABLE_R+30), oy=CY+Math.sin(a)*(TABLE_R+30);
    FINGER('pointerdown',72,o.x,o.y); for(let i=1;i<=10;i++){ FINGER('pointermove',72,o.x+(ox-o.x)*i/10,o.y+(oy-o.y)*i/10); await WT(15); } await WT(200); out.held={ away:!!o.away, drags:drags.size };
    doUndo(); await WT(700); out.swapped={ n:objects.length, drags:drags.size, undo:undoStack.length, pending:undoPending.size };
    const ui=PK8(audio.uiBus); FINGER('pointermove',72,ox+2,oy+2); await WT(60); FINGER('pointerup',72,ox,oy); await WT(700);
    out.let={ n:objects.length, undo:undoStack.length, pill:!$('toast').hidden, leavers:leavers.length, ui:ui() }; return out; });
  check('R7: a finger still holding a block past the rim when the other hand taps Undo: the table is laid out again and that touch is over. Lifting the finger puts nothing away: no shrinking picture, no falling sound, no "Put it back" and no extra step for Undo (all four used to happen, for a block that was no longer there)',
    r7.held.away && r7.held.drags===1 && r7.swapped.n===7 && r7.swapped.drags===0 && r7.swapped.pending===0 && r7.swapped.undo===r7.undo0-1 && r7.let.n===7 && r7.let.undo===r7.swapped.undo && !r7.let.pill && r7.let.leavers===0 && r7.let.ui<-60, r7);

  // ---- R8 (check5-8). every note there is, on the first table: the piano is whole --------------------------------------------------------------------------------------
  const r8 = await page.evaluate(async()=>{ const out={}; await EMPTY8(); turnShow(()=>demoScene(), 'swap'); await WT(1200); const o=objects.find(q=>q.type==='osc'), b=pianoBtn(o); await TAP8(b.x, b.y); await WT(500);
    const look=()=>{ const G=pianoGeo(o), nr=pianoNear(o, G); return { keys:G.keys.length, hid:G.keys.filter(k=>pianoHid(o, G, k, nr)).length, top:pianoOnTop(o, G, nr), plays:G.keys.filter(k=>{ const p=pianoKeyPos(o, k.i); return pianoPlayAt(o, p.x, p.y)===k.i; }).length,
      onDisc:G.keys.every(k=>{ const p=pianoKeyPos(o, k.i); return Math.hypot(p.x-CX,p.y-CY)<=TABLE_R; }), lab:o.lab ? { shown:o.lab.show>0.5, far:Math.round(Math.hypot(o.lab.x+o.lab.w/2-o.x, o.lab.y+o.lab.h/2-o.y)) } : null }; };
    out.penta=look(); const was=state.scaleIdx; state.scaleIdx=SCALES.findIndex(x=>x.name==='chroma'); syncChips(); for(const q of objects) applyParams(q); o.pbase=null; stir(); await WT(700); out.chroma=look();
    /* a key that lies over a neighbour plays its note, and the neighbour under it does not turn */
    const G=pianoGeo(o), nr=pianoNear(o, G), k=G.keys.find(k=>pianoHid(o, G, k, nr)), p=pianoKeyPos(o, k.i), under=objectAt(p.x, p.y), a0=under ? under.o.angle : null; FINGER('pointerdown',73,p.x,p.y); await WT(120); const dr=drags.get(73);
    out.key={ mode:dr && dr.mode, on:dr && dr.obj===o, note:noteName(oscMidi(o)), want:noteName(G.notes[k.i]), under:under && under.o.type, turned:under ? under.o.angle!==a0 : false }; FINGER('pointerup',73,p.x,p.y); await WT(200);
    state.scaleIdx=was; syncChips(); for(const q of objects) applyParams(q); o.piano=false; await WT(200); return out; });
  check('R8: with every note there is, the tone\'s little piano on the first table of a tablet shows all thirteen keys, in two rows, and every one of them plays (four of thirteen were left, scattered, where neighbours stood): with more than half its keys in the way of other blocks the piano lies on top, on a dark ground of its own, and a finger on a key there plays the key. Its name is not thrown outside the rim, 250 px away: it waits until the keys are shut. With five notes the neighbours keep their rings, as before',
    r8.chroma.keys===13 && r8.chroma.top && r8.chroma.plays===13 && r8.chroma.onDisc && r8.chroma.lab && (!r8.chroma.lab.shown || r8.chroma.lab.far<170) && r8.key.mode==='key' && r8.key.on && r8.key.note===r8.key.want && !r8.key.turned && !r8.penta.top && r8.penta.plays===r8.penta.keys-r8.penta.hid, r8);

  // ---- 6b.1 my voice: a block in the play shelf, and on no printed sheet -------------------------------------------------------------------------------------------------
  const v1 = await page.evaluate(()=>{ const b=document.querySelector('#dock3 .spawn[data-type="vox"]'); return { order:[...document.querySelectorAll('#dock3 .spawn')].map(x=>x.dataset.type||x.id).join(), name:b && b.querySelector('.nm').textContent, icon:!!(b && b.querySelector('.chipico svg path')), cls:b && b.querySelector('.chipico').className,
    fam:FAMILY.vox, tuio:TUIO_TYPES.includes('vox'), nTypes:TUIO_TYPES.length, kit:KIT.some(k=>k.runs.some(r=>r[0]==='vox')), faces:FACES.vox===undefined, mark:markerId('vox',0), faceNames:PLAY_LEGEND.vox.faces.join(), nFaces:nOptions('vox'), onPaper:/my voice|"vox"/i.test(markerSheetHTML(60)+cardsHTML()), synth:nameOf('vox','synth') }; });
  check('my voice is a block in the play shelf, after hum and before the hands switch, with a picture and a name of its own; it has five faces (me, chipmunk, monster, backwards, robot); and it is a block of the screen only: it is in neither the list of printed markers nor the kit, so no printed marker has changed its number (39 types, as before) and no sheet or card shows it',
    v1.order==='drums,beat,harp,wheel,marbles,spheres,water,theremin,hum,vox,handsBtn,conduct,air' && v1.name==='My voice' && v1.icon && /gen/.test(v1.cls) && v1.fam==='gen' && !v1.tuio && v1.nTypes===39 && !v1.kit && v1.faces && v1.mark<0 && v1.faceNames==='ME,CHIPMUNK,MONSTER,BACKWARDS,ROBOT' && v1.nFaces===5 && !v1.onPaper, v1);

  // ---- 6b.2 it lands asking for nothing, and says what to do ---------------------------------------------------------------------------------------------------------------
  await page.evaluate(async()=>{ await EMPTY8(); MIC8('steady'); GUM.calls.length=0; window.__v={ ui:PK8(audio.uiBus), out:PK8(audio.outEnd) }; }); await tapType(page, 'vox'); await page.waitForTimeout(900);
  const v2 = await page.evaluate(()=>{ const o=objects.find(q=>q.type==='vox'); return { n:objects.length, l1:o.lab.l1, l2:o.lab.l2.join(' '), say:o.lab.say, calls:GUM.calls.length, ui:__v.ui(), out:__v.out(), piano:pianoHas(o), onDisc:SEATS()[0].onDisc, st:o.voxState }; });
  check('tapped from the tray it lands with the soft landing sound and says, in its own colour, "Hold my middle and sing". Nothing has asked for the microphone: the hold is the asking', v2.n===1 && v2.l1==='My voice' && v2.l2==='Hold my middle and sing' && v2.say && v2.calls===0 && v2.ui>-40 && v2.out<-60 && !v2.piano && v2.onDisc, v2);

  // ---- 6b.3 hold its middle: it listens to the microphone, the speakers turned down; let go: it plays back at once ----------------------------------------------------------
  const v3 = await page.evaluate(async()=>{ const o=objects.find(q=>q.type==='vox'), out={}, vol=()=>+(audio.vol.gain.value/(VOL*VOL)).toFixed(2), u0=undoStack.length;
    FINGER('pointerdown',81,o.x,o.y); await WT(220); out.early={ st:o.voxState, rec:!!o.voxRec, calls:GUM.calls.length };   // a tap's length: nothing yet
    await WT(680); out.mid={ st:o.voxState, rec:!!o.voxRec, calls:GUM.calls.join(), l2:o.lab.l2.join(' '), vol:vol(), ring:o.voxRec ? +((performance.now()-o.voxRec.t0)/2000).toFixed(2) : 0 }; const at=[o.x,o.y].join();
    FINGER('pointermove',81,o.x+17,o.y+10); await WT(80); out.still=[o.x,o.y].join()===at; await WT(420); const cap=CAP(); FINGER('pointerup',81,o.x+17,o.y+10); await WT(90);   // (a wobble of 20 px. It was 39 px: since the repair to check 6-4 a finger that goes further than the block's own body has set off with it, and the take is dropped)
    out.after={ st:o.voxState, has:!!o.vox, dur:o.vox && +o.vox.dur.toFixed(2), root:o.vox && +o.vox.root.toFixed(2), tuned:!!(o.vox && o.vox.tuned), face:o.option, undo:undoStack.length-u0, at:[o.x,o.y].join()===at, id:o.voxId };
    out.hz=await PITCH8(o, 500); await WT(2700); out.loud=cap.stop().loud; out.vol1=vol(); out.l1=o.lab.l1; out.piano=pianoHas(o); out.note=noteName(voxMidi(o)); return out; });
  check('hold its middle and, once the finger has rested there (0.4 s), it listens: the microphone is asked for now and only now, the block says "Listening…", a ring fills round it, and the speakers are turned down so that the take is her and not the table. A wobble of the finger does not slide the block',
    v3.early.st!=='rec' && !v3.early.rec && v3.early.calls===0 && v3.mid.st==='rec' && v3.mid.rec && v3.mid.calls==='audio' && v3.mid.l2==='Listening…' && v3.mid.vol<=0.15 && v3.mid.ring>0.1 && v3.mid.ring<0.6 && v3.still, { early:v3.early, mid:v3.mid, still:v3.still });
  check('let go and what it heard is its sound: it plays back at once, on the note it was sung on (the microphone sang A at 220 Hz: the block is on A3 and sounds at 220 Hz within 3 %), the speakers come back up, and the take is one step for Undo. Nothing flipped and nothing moved',
    v3.after.st==='have' && v3.after.has && v3.after.dur>0.8 && v3.after.dur<1.5 && Math.abs(v3.after.root-57)<0.3 && v3.after.tuned && v3.after.face===0 && v3.after.undo===1 && v3.after.at && near(v3.hz, 220) && v3.vol1>=0.95 && v3.l1==='My voice' && v3.note==='A3' && v3.piano, v3);
  check('alone on the table at its default level its loudest 400 ms at the speakers is within 2.5 dB of -18 dBFS, level with the other things a hand plays', Math.abs(v3.loud+18)<=2.5, v3.loud);

  // ---- 6b.4 its faces: me, chipmunk, monster, backwards, robot -----------------------------------------------------------------------------------------------------------------
  const v4 = await page.evaluate(async()=>{ const o=objects.find(q=>q.type==='vox'), out=[]; for(let i=0;i<5;i++){ await TAP8(o.x, o.y, 83); await WT(120); const said=faceSay(o), hz=await PITCH8(o, 650); out.push({ face:o.option, said, l1:o.lab.l1, hz, robot:o.vox.robotRoot ? +o.vox.robotRoot.toFixed(2) : null }); await WT(250); }
    const V=o.vox, e=d=>{ let a=0, b=0; const n=d.length>>2; for(let i=0;i<n;i++){ a+=d[i]*d[i]; b+=d[d.length-1-i]*d[d.length-1-i]; } return a/(b+1e-12); }; return { rows:out, pcm:V.pcm.length, rev:V.rev ? V.rev.length : 0, flip:V.rev ? Array.from({length:50},(_,i)=>Math.abs(V.rev.getChannelData(0)[i]-V.pcm[V.pcm.length-1-i])<1e-6).every(Boolean) : false }; });
  check('a tap on its middle is the next face, heard as it turns up: chipmunk is the same sound an octave up and twice as fast (440 Hz), monster an octave down (110 Hz), backwards the sound end to end, robot the same words on one note (her own note: 220 Hz), and the fifth tap is "Me" again. The label says "My voice · chipmunk" and so on, and plain "My voice" for her own',
    v4.rows.map(r=>r.said).join()==='Chipmunk,Monster,Backwards,Robot,Me' && near(v4.rows[0].hz, 440) && near(v4.rows[1].hz, 110) && near(v4.rows[2].hz, 220) && near(v4.rows[3].hz, 220) && near(v4.rows[4].hz, 220) && Math.abs(v4.rows[4].robot-57)<0.15 && v4.rev===v4.pcm && v4.flip && v4.rows[0].l1==='My voice · chipmunk' && v4.rows[3].l1==='My voice · robot' && v4.rows[4].l1==='My voice', v4);

  // ---- 6b.5 the ring is its note, in the key; left to itself it comes round in time ----------------------------------------------------------------------------------------------
  const v5 = await page.evaluate(async()=>{ const o=objects.find(q=>q.type==='vox'), out={}, r=(R_RING0()+R_RING1())/2, pts=[]; for(let i=0;i<=8;i++){ const a=0.2+i*0.1; pts.push([o.x+Math.cos(a)*r, o.y+Math.sin(a)*r]); }
    const v0=o.voxLast; await DRAG(84, pts); out.note=noteName(voxMidi(o)); { const T=tagOf(o,'ring'); out.said=T.v+', '+T.a; } out.again=o.voxLast!==v0 && Math.abs(NOTE8(o, o.voxLast)-60)<0.06; out.hz=await PITCH8(o, 500); out.ticks=ringTicks(o).length; out.home=ringTicks(o).filter(t=>t[1]).length;
    o.angle=0; applyParams(o); out.low=noteName(voxMidi(o)); o.angle=TURN_MAX; applyParams(o); out.high=noteName(voxMidi(o)); o.angle=TAU/2; applyParams(o); await WT(200);
    const seen=[]; let last=o.voxAt; const t1=performance.now(); while(performance.now()-t1 < 4500){ if(o.voxAt!==last){ last=o.voxAt; seen.push(+(((last-transport.anchor)/stepDur())%16).toFixed(2)); } await WT(25); } out.steps=seen; out.every=voxEvery(o); return out; });
  check('its ring is its note: a quarter of a turn takes it from A3 to C4, the next note of the key, it says the new note as it gets there (262 Hz within 3 %) and what it reads beside the finger is "1 note up, now C4". The ring reaches an octave down and an octave up (A2 to A4), with a tick for each note of the key',
    v5.note==='C4' && v5.said==='1 note up, now C4' && v5.again && near(v5.hz, 261.6) && v5.low==='A2' && v5.high==='A4' && v5.ticks===11 && v5.home===1, v5);
  check('left to itself it comes round in time like a loop: a sound of about a second is said once a bar, on the bar line', v5.every===16 && v5.steps.length>=2 && v5.steps.every(s=>Math.abs(s)<0.06 || Math.abs(s-16)<0.06), { every:v5.every, steps:v5.steps });

  // ---- 6b.6 a tune block plays it; so do the little piano and a marble -----------------------------------------------------------------------------------------------------------
  await tapType(page, 'seq'); await page.waitForTimeout(700);
  const v6 = await page.evaluate(async()=>{ const o=objects.find(q=>q.type==='vox'), q=objects.find(z=>z.type==='seq'), out={ bossed:q.hop===o.id, gated:!!o.gated, asks:wants(q) }, notes=new Set(); let last=null; const t0=performance.now();
    while(performance.now()-t0 < 2400){ const v=o.voxLast; if(v && v!==last){ last=v; notes.add(NOTE8(o, v)); } await WT(15); } out.notes=[...notes].sort((a,b)=>a-b); out.inKey=out.notes.every(INKEY8); out.level=await LEVEL8(o, 600);
    destroyObject(q); computePatch(); await WT(300); out.free=!o.gated; return out; });
  check('a tune block tapped from the tray lands beside it and plays it: her sound on the notes of the tune, three or more different ones, every one a note of the key, each the same sound read faster or slower; the block stops coming round by itself while the tune has it', v6.bossed && v6.gated && !v6.asks && v6.notes.length>=3 && v6.inKey && v6.level>-30 && v6.free, v6);
  const v7 = await page.evaluate(async()=>{ const o=objects.find(q=>q.type==='vox'), out={}, b=pianoBtn(o); await TAP8(b.x, b.y, 85); await WT(450); out.open=!!o.piano; const keys=pianoKeys(o); out.keys=keys.map(noteName).join(' ');
    const G=pianoGeo(o), i=2, p=pianoKeyPos(o, i); out.wide=Math.round(Math.min(...G.keys.map(k=>pianoKeyPos(o, k.i).w))); FINGER('pointerdown',86,p.x,p.y); await WT(60); const dr=drags.get(86); out.mode=dr && dr.mode; out.hz=await PITCH8(o, 450); out.want=+pitchHz(keys[i]).toFixed(1); out.on=noteName(voxMidi(o)); out.held=!!(dr && dr.voice && !dr.voice.done);
    FINGER('pointerup',86,p.x,p.y); await WT(150); out.let=!!(dr && dr.voice && dr.voice.done); await TAP8(b.x, b.y, 85); await WT(200); out.shut=!o.piano; o.angle=TAU/2; applyParams(o);
    const t0=o.voxAt; ballPlays(o, null, 0.8, audio.ctx.currentTime+0.02); await WT(120); out.ball={ played:o.voxAt>t0, note:o.voxLast ? NOTE8(o, o.voxLast) : null }; out.ball.inKey=out.ball.note!=null && INKEY8(out.ball.note); return out; });
  check('it has the little piano too, once it has a sound: the notes of the key from her own note up, as keys a finger wide; a key held sounds her voice on that note for as long as the finger stays, and the ring follows. A marble that hits the block plays it on a note of the key',
    v7.open && v7.keys.split(' ').length>=5 && v7.wide>=44 && v7.mode==='key' && near(v7.hz, v7.want) && v7.held && v7.let && v7.shut && v7.ball.played && v7.ball.inKey, v7);

  // ---- 6b.7 two seconds at most; silence cut away; a slow tap is still a tap; nothing heard is nothing kept ------------------------------------------------------------------------
  const v8 = await page.evaluate(async()=>{ const o=objects.find(q=>q.type==='vox'), out={}, id0=o.voxId;
    FINGER('pointerdown',87,o.x,o.y); await WT(2750); out.long={ st:o.voxState, rec:!!o.voxRec, dur:+o.vox.dur.toFixed(2), fresh:o.voxId!==id0, sounding:await LEVEL8(o, 250) }; FINGER('pointerup',87,o.x,o.y); await WT(300);
    MIC8('late'); const id1=o.voxId; await HOLD8(o, 2300, 87); const d=o.vox.pcm, sr=o.vox.sr, e=(a,b)=>{ let s=0; for(let i=a;i<b;i++) s+=d[i]*d[i]; return Math.sqrt(s/(b-a)); };
    out.trim={ fresh:o.voxId!==id1, dur:+o.vox.dur.toFixed(2), head:+e(0, Math.round(sr*0.06)).toFixed(3), tail:+e(d.length-Math.round(sr*0.06), d.length).toFixed(3) };
    const id2=o.voxId, f0=o.option; await HOLD8(o, 470, 87); await WT(200); out.slow={ face:o.option-f0, same:o.voxId===id2, st:o.voxState }; setOption(o, 0);
    MIC8('quiet'); await HOLD8(o, 1300, 87); await WT(300); out.quiet={ same:o.voxId===id2, l2:o.lab.l2.join(' '), st:o.voxState }; await WT(3000); out.quiet.later=o.lab.l2.join(' ');
    MIC8('none'); CLR(); const n=spawn('vox', CX, CY-TABLE_R*0.5); computePatch(); growSet(); await WT(500); await HOLD8(n, 1100, 87); await WT(200); out.none={ st:n.voxState, l2:n.lab.l2.join(' '), has:!!n.vox };
    MIC8('steady'); await HOLD8(n, 1300, 87); await WT(200); out.retry={ st:n.voxState, has:!!n.vox }; return out; });
  check('it listens for two seconds at most: a finger left on it for longer finds the ring full, the take made (2 s) and the block already saying it back',
    v8.long.st==='have' && !v8.long.rec && v8.long.fresh && v8.long.dur>1.8 && v8.long.dur<=2.01 && v8.long.sounding>-40, v8.long);
  check('the silence round a sound is cut away: half a second of nothing, a note that dies over half a second and more nothing come out as a sound of about 0.6 s that starts on its note (its first 60 ms are louder than its last)', v8.trim.fresh && v8.trim.dur>0.42 && v8.trim.dur<0.8 && v8.trim.head>0.1 && v8.trim.head>v8.trim.tail*3, v8.trim);
  check('a slow tap is still a tap: a finger that lifts just as the block starts to listen flips the face and the sound she had is kept. A take with nothing in it is not kept either: the block says "I heard nothing. Hold me and sing" for a moment and has the sound it had',
    v8.slow.face===1 && v8.slow.same && v8.slow.st==='have' && v8.quiet.same && v8.quiet.st==='have' && v8.quiet.l2==='I heard nothing. Hold me and sing' && v8.quiet.later!==v8.quiet.l2, { slow:v8.slow, quiet:v8.quiet });
  check('where the microphone is refused the block says "The microphone is blocked" and nothing breaks; allowed on the next hold, it records', v8.none.st==='denied' && v8.none.l2==='The microphone is blocked' && !v8.none.has && v8.retry.st==='have' && v8.retry.has, { none:v8.none, retry:v8.retry });

  // ---- 6b.8 a second one is the same sound, a third above; a new take can be undone ------------------------------------------------------------------------------------------
  await tapType(page, 'vox'); await page.waitForTimeout(250);
  const v9 = await page.evaluate(async()=>{ const [a, b]=objects.filter(q=>q.type==='vox'), out={ n:objects.length, same:b.vox===a.vox && b.voxId===a.voxId, notes:[noteName(voxMidi(a)), noteName(voxMidi(b))], heard:await LEVEL8(b, 700), level:b.arc };
    const id0=a.voxId, u0=undoStack.length; await HOLD8(a, 1200, 88); await WT(200); out.take={ fresh:a.voxId!==id0, undo:undoStack.length-u0, other:b.voxId===id0 }; doUndo(); await WT(800);
    const a2=objects.filter(q=>q.type==='vox')[0]; out.undone={ back:a2.voxId===id0, has:!!a2.vox, n:objects.length }; return out; });
  check('a second my voice block arrives with the first one\'s sound, a third above it (C4 over A3) and a little quieter, and says it as it lands: two of them sing together. A new take on one of them leaves the other as it was, and one Undo brings the sound before it back',
    v9.n===2 && v9.same && v9.notes.join()==='A3,C4' && v9.heard>-40 && v9.level===0.6 && v9.take.fresh && v9.take.undo===1 && v9.take.other && v9.undone.back && v9.undone.has && v9.undone.n===2, v9);

  // ---- 6b.9 what she recorded survives a reload: her voice block's sound, a record block's take; and a table kept in My tables keeps them ---------------------------------------
  const keep8 = await page.evaluate(async()=>{ await EMPTY8(); MIC8('steady'); for(const r of await idbAll('sounds')) await idbDel(r.id, 'sounds'); const v=spawn('vox', CX-TABLE_R*0.45, CY-TABLE_R*0.3); spawn('sampler', CX+TABLE_R*0.45, CY-TABLE_R*0.3); const rc=spawn('rec', CX, CY+TABLE_R*0.5); computePatch(); growSet(); await WT(400);
    await HOLD8(v, 1300, 89); setOption(v, 1); v.angle=TAU/2+0.8; applyParams(v); armRec(rc); for(let i=0;i<120 && rc.recState!=='play';i++) await WT(100);
    await idbPut({ id:'vjunk', kind:'vox', sr:48000, data:new Float32Array(64), root:60 }, 'sounds'); slotKeep(0); await WT(1100);
    return { vox:{ id:v.voxId, dur:+v.vox.dur.toFixed(3), root:+v.vox.root.toFixed(2), note:noteName(voxMidi(v)), face:v.option }, rec:{ st:rc.recState, id:rc.loopId, dur:rc.ownLoop ? +rc.ownLoop.buffer.duration.toFixed(2) : 0, beats:rc.ownLoop && rc.ownLoop.beats }, kept:(await idbAll('sounds')).map(r=>r.kind).sort().join(), scene:/"vs":"v/.test(localStorage.getItem('lumatable-scene')) && /"rl":"r/.test(localStorage.getItem('lumatable-scene')) }; });
  await page.reload(); const asleep8 = await page.evaluate(async()=>{ await new Promise(r=>setTimeout(r, 700)); const v=objects.find(q=>q.type==='vox'), rc=objects.find(q=>q.type==='rec'); return { vox:!!(v && v.vox), id:v && v.voxId, wait:!!(rc && rc.loopWait), st:rc && rc.recState }; });
  await page.tap('#begin'); await page.waitForTimeout(700); await page.evaluate(HELP); await page.evaluate(H8);
  const back8 = await page.evaluate(async()=>{ const v=objects.find(q=>q.type==='vox'), rc=objects.find(q=>q.type==='rec'), out={ n:objects.length };
    out.vox={ id:v.voxId, has:!!v.vox, dur:v.vox && +v.vox.dur.toFixed(3), root:v.vox && +v.vox.root.toFixed(2), note:noteName(voxMidi(v)), face:v.option, l1:v.lab && v.lab.l1, st:v.voxState }; out.rec={ st:rc.recState, id:rc.loopId, dur:rc.ownLoop ? +rc.ownLoop.buffer.duration.toFixed(2) : 0, beats:rc.ownLoop && rc.ownLoop.beats };
    out.voxHz=await PITCH8(v, 2400); out.recLevel=await LEVEL8(rc, 2400); await WT(4200); out.tidy=(await idbAll('sounds')).map(r=>r.id).sort(); return out; });
  check('her voice block\'s sound survives a reload: the table comes back with the block on the face and the note it was left on, with the same sound (to the sample), and it is singing again after Switch on, an octave up as a chipmunk on C4 (523 Hz within 3 %). The sound was there before Switch on, read from the device',
    keep8.scene && asleep8.vox && asleep8.id===keep8.vox.id && back8.vox.has && back8.vox.id===keep8.vox.id && back8.vox.dur===keep8.vox.dur && back8.vox.root===keep8.vox.root && back8.vox.note===keep8.vox.note && back8.vox.face===1 && near(back8.voxHz, 523.3), { keep:keep8.vox, asleep8, back:back8.vox, hz:back8.voxHz });
  check('a record block\'s take survives a reload too: it comes back playing its two bars, the same length as it was recorded, and is heard (it came back empty, saying "Double-tap to record")', keep8.rec.st==='play' && keep8.rec.dur>3 && asleep8.wait && back8.rec.st==='play' && back8.rec.id===keep8.rec.id && back8.rec.dur===keep8.rec.dur && back8.rec.beats===8 && back8.recLevel>-40, { keep:keep8.rec, back:back8.rec, level:back8.recLevel });
  check('the sounds a kept table points at are kept on the device and the ones nothing points at are thrown away when the page next opens: her voice and her take are there, the stray one is gone', keep8.kept==='rec,vox,vox' && back8.tidy.length===2 && !back8.tidy.includes('vjunk') && back8.tidy.includes(keep8.vox.id) && back8.tidy.includes(keep8.rec.id), { before:keep8.kept, after:back8.tidy });
  const slot8 = await page.evaluate(async()=>{ clearTable(); await WT(600); const empty=objects.length; slotOpen(0); await WT(900); const v=objects.find(q=>q.type==='vox'), rc=objects.find(q=>q.type==='rec'); const out={ empty, n:objects.length, vox:!!(v && v.vox), rec:rc && rc.recState, level:rc ? await LEVEL8(rc, 2400) : -99 };
    try{ localStorage.removeItem('lumatable-tables'); }catch(e){} tables.fill(null); slotsDraw(); await EMPTY8(); return out; });
  check('a table kept under My tables keeps them as well: emptied and opened again, the voice block has its sound and the record block is playing its take', slot8.empty===0 && slot8.n===3 && slot8.vox && slot8.rec==='play' && slot8.level>-40, slot8);

  // ---- 6b.10 on a phone and with a mouse ---------------------------------------------------------------------------------------------------------------------------------------
  await fone8.evaluate(async()=>{ await EMPTY8(); MIC8('steady'); }); await tapType(fone8, 'vox'); await fone8.waitForTimeout(600);
  const v10 = await fone8.evaluate(async()=>{ const o=objects.find(q=>q.type==='vox'), out={ hint:o.lab.l2.join(' '), btn:Math.round(document.querySelector('.spawn[data-type="vox"]').getBoundingClientRect().width) }; await HOLD8(o, 1300, 90); out.has=!!o.vox; out.hz=await PITCH8(o, 500); await WT(2300); out.l1=o.lab.l1; out.l2=o.lab.l2.length; out.onDisc=SEATS()[0].onDisc; return out; });
  await desk8.evaluate(async()=>{ await EMPTY8(); MIC8('steady'); setShelf('play'); }); await desk8.click('#dock3 .spawn[data-type="vox"] .chipico'); await desk8.waitForTimeout(800);
  const vd = await desk8.evaluate(()=>{ const o=objects.find(q=>q.type==='vox'); return o ? { x:o.x, y:o.y } : null; }); await desk8.mouse.move(vd.x, vd.y); await desk8.mouse.down(); await desk8.waitForTimeout(1300); await desk8.mouse.up(); await desk8.waitForTimeout(150);
  const v11 = await desk8.evaluate(async()=>{ const o=objects.find(q=>q.type==='vox'); return { has:!!o.vox, hz:await PITCH8(o, 500), face:o.option }; });
  check('on a phone the same: the button is a finger wide, the block says what to do, a held finger makes the take and it sings (220 Hz); with a mouse, a held button is the held finger', v10.hint==='Hold my middle and sing' && v10.btn>=64 && v10.has && near(v10.hz, 220) && v10.l1==='My voice' && v10.onDisc && v11.has && near(v11.hz, 220) && v11.face===0, { phone:v10, mouse:v11 });

  // ---- 6b.11 the roll-up: the ladder, rung by rung ------------------------------------------------------------------------------------------------------------------------------
  /* every block there is can be had from a tray and lands on the table; every face of every block can be reached, forwards and back */
  const ru1 = await page.evaluate(async()=>{ await EMPTY8(); const out={ missing:[], bad:[], faces:[] }, types=Object.keys(FAMILY), st0={ key:state.key, sc:state.scaleIdx, bpm:state.bpm, sv:state.swingV, si:state.swingIdx };
    for(const t of types) if(!document.querySelector('.spawn[data-type="'+t+'"]')) out.missing.push(t);
    for(const t of types){ CLR(); growSet(); const b=document.querySelector('.spawn[data-type="'+t+'"]'); if(!b) continue; const o=trayTap(b); await LAND8(); const s=SEATS()[0]; if(!o || !s || !s.onDisc || s.underChrome) out.bad.push(t);
      else { const n=nOptions(t), seen=new Set([o.option]); for(let i=0;i<n+1;i++){ stepFace(o, 1); seen.add(o.type==='osc' ? o.option%OSC_WAVES.length : o.option%n); } const fwd=seen.size; const at=o.option; stepFace(o, -1); const backOk=n<2 || o.option!==at; if(fwd<n || !backOk) out.faces.push(t+':'+fwd+'/'+n); }
      if(spheres.on) spheresLeave(); AUD.length=0; balls.length=0; }
    await EMPTY8(); state.key=st0.key; state.scaleIdx=st0.sc; state.swingV=st0.sv; state.swingIdx=st0.si; if(state.bpm!==st0.bpm) setBpm(st0.bpm); syncChips(); buildLoopBuffers(); buildTonalBuffers(); await WT(300); out.n=types.length; out.shelves=['dock3','dock','dock2'].map(id=>document.querySelectorAll('#'+id+' .spawn[data-type]').length).join(); return out; });
  check('nothing has been taken out of the instrument: every one of its forty-two block types has a button on one of the three shelves, lands on the table from it, and every face of every block can be stepped to and back from', ru1.n===42 && !ru1.missing.length && !ru1.bad.length && !ru1.faces.length, ru1);
  /* the four rungs, played on three screens */
  const RUNGS = async()=>{ const out={ at:innerWidth+'x'+innerHeight }, G=id=>{ const r=$(id).getBoundingClientRect(); return Math.round(Math.min(r.width, r.height)); };
    // day one, alone: the first table sings, the five buttons are there, a play block lands and is heard, the ring is a finger's width, a block put away can be put back
    await EMPTY8(); turnShow(()=>demoScene(), 'swap'); await WT(1500); const c=CAP(); await WT(2300); out.sings=c.stop().loud; out.partners=objects.every(o=>!wants(o)); out.btns=['helpChip','undoChip','againChip','hushChip','recChip','moreChip'].map(G).join();
    out.band=+(R_SPLIT()-R_BODY()).toFixed(1); out.mm=+((R_SPLIT()-R_BODY())*0.21).toFixed(1); out.name=Math.round(labPx1());
    await EMPTY8(); const pk=PK8(audio.outEnd); const h=trayTap(document.querySelector('.spawn[data-type="harp"]')); await LAND8(); await WT(900); out.harp={ heard:pk(), onDisc:SEATS()[0].onDisc, hint:h.lab && h.lab.l2.join(' ') };
    const u0=undoStack.length, a=Math.atan2(h.y-CY,h.x-CX), pts=[]; for(let i=0;i<=10;i++) pts.push([h.x+Math.cos(a)*(TABLE_R+40-Math.hypot(h.x-CX,h.y-CY))*i/10, h.y+Math.sin(a)*(TABLE_R+40-Math.hypot(h.x-CX,h.y-CY))*i/10]); await DRAG(91, pts); await WT(400); out.away={ n:objects.length, pill:!$('toast').hidden && /Put it back/.test($('toast').textContent) };
    doUndo(); await WT(700); out.back=objects.length===1 && objects[0].type==='harp';
    // week one: tone, filter, echo, tune: every one of them lands working; a face can be stepped back by its dots
    await EMPTY8(); for(const t of ['osc','filter','delay','seq']){ trayTap(document.querySelector('.spawn[data-type="'+t+'"]')); await LAND8(); await WT(120); } await WT(500); out.week={ who:WHO8(), asks:objects.filter(o=>wants(o)).length };
    const f=objects.find(o=>o.type==='filter'), rp=(R_ARC0()+R_ARC1())/2, f0=f.option; await TAP8(f.x+rp*Math.sin(0.22), f.y+rp*Math.cos(0.22), 92); const f1=f.option; await TAP8(f.x-rp*Math.sin(0.22), f.y+rp*Math.cos(0.22), 92); out.dots=TOUCH.matches || !TABLE.on ? [f0, f1, f.option].join() : '';
    // month three: the song block and her own voice are on the first two shelves; key and envelope are on More, and the help's own pages (not Grown-ups) say what they are for; there is somewhere to keep a table
    out.month={ song:document.querySelector('.spawn[data-type="song"]').closest('.shelf').id, vox:document.querySelector('.spawn[data-type="vox"]').closest('.shelf').id, key:document.querySelector('.spawn[data-type="key"]').closest('.shelf').id, env:document.querySelector('.spawn[data-type="env"]').closest('.shelf').id,
      help:(()=>{ const t=[...document.querySelectorAll('#hint .page:not([data-page="grown"])')].map(p=>p.textContent).join(' '); return { env:/envelope\s+block next to/.test(t.replace(/\s+/g,' ')), key:/key\s+block anywhere/.test(t.replace(/\s+/g,' ')), voice:/Hold its middle and sing/.test(t), song:/Make a real song/.test(t) }; })(), slots:document.querySelectorAll('#slots .slot').length };
    // the grown-up's rung: nothing behind the door has gone
    out.adult={ engines:SOUND_MODES.length, tunings:TUNINGS.length, door:['bpmChip','keyChip','scaleChip','swingChip','soundChip','shareChip','camChip','calChip','markChip','syncChip','midiChip'].filter(id=>!$(id)).join(), more:document.querySelectorAll('#dock2 .spawn[data-type]').length };
    await EMPTY8(); return out; };
  const ru = []; for(const p of [page, fone8, desk8]) ru.push(await p.evaluate(RUNGS));
  check('the ladder, day one, on a tablet, a phone and a desktop: the first table sings (-30 dBFS or more) with every block at work; Help, Undo, Start again, Hush, Record and the door are 44 px or more; a harp tapped from the play shelf lands on the table, strums and says "Sweep the strings"; the band a finger turns the ring by is 5 mm or more wide on a tablet and 3 mm on a phone (it was 3.5 and 1.8); names are 13 px or more; a block pulled off leaves a "Put it back" and Undo brings it back',
    ru.every(r=>r.sings>-30 && r.partners && r.btns.split(',').every(v=>+v>=44) && r.harp.heard>-40 && r.harp.onDisc && r.harp.hint==='Sweep the strings' && r.name>=13 && r.away.n===0 && r.away.pill && r.back) && ru[0].mm>=5 && ru[1].mm>=2.9, ru.map(r=>({ at:r.at, sings:r.sings, btns:r.btns, mm:r.mm, name:r.name, harp:r.harp, away:r.away, back:r.back })));
  check('week one, on all three: tone, filter, echo and tune tapped one after another all land working (the tone plays through the filter and the echo, the tune plays the tone, nothing asks to be put anywhere), and a tap on a block\'s dots steps its face on and back',
    ru.every(r=>r.week.who==='osc>filter filter>delay delay>C seq>osc' && r.week.asks===0 && /^(\d+),(\d+),\1$/.test(r.dots) && r.dots.split(',')[0]!==r.dots.split(',')[1]), ru.map(r=>({ at:r.at, week:r.week, dots:r.dots })));
  check('month three and beyond: the song block is on the blocks shelf and her own voice on the play shelf; key and envelope are one shelf on, and the help\'s own pages (not the grown-ups\' one) say what each is for; there are six places to keep a table. For the grown-up nothing has gone: five sound engines, eleven tunings, every button behind the door, eighteen blocks on the More shelf',
    ru.every(r=>r.month.song==='dock' && r.month.vox==='dock3' && r.month.key==='dock2' && r.month.env==='dock2' && r.month.help.env && r.month.help.key && r.month.help.voice && r.month.help.song && r.month.slots===6 && r.adult.engines===5 && r.adult.tunings===11 && r.adult.door==='' && r.adult.more===18), ru.map(r=>({ at:r.at, month:r.month, adult:r.adult })));

  for(const p of [fone8, desk8]) await p.context().close();
  await page.evaluate(async()=>{ await EMPTY8(); setShelf('blocks'); for(const r of await idbAll('sounds')) await idbDel(r.id, 'sounds'); });
  }

  // ================= the repair step: what the acceptance testers did not accept =================
  {
  const PHONE9 = IPAD_UA.replace('iPad','iPhone'), DESK9 = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
  /* what these checks press and measure with: a table emptied or laid as the first table, blocks tapped out of the tray one after another, who plays whom,
     whether every part of a block that a finger uses is on the glass, and a microphone that hears a steady note */
  const HR = ()=>{
    window.EMPTY9=async()=>{ CLR(); growSet(); AUD.length=0; balls.length=0; if(hush.on) hushSet(false); toastHide(); popClose(); undoStack.length=0; undoLook(); await WT(450); };
    window.LAND9=async()=>{ for(let i=0;i<80 && objects.some(o=>o.fly);i++) await WT(25); await WT(40); };
    window.TAPS9=async list=>{ const out=[]; for(const t of list){ out.push(trayTap(document.querySelector('.spawn[data-type="'+t+'"]'))); await LAND9(); await WT(60); } await WT(350); return out; };
    window.FIRST9=async()=>{ await EMPTY9(); demoScene(); growSet(); computePatch(); await WT(700); };
    window.WHO9=()=>objects.map(o=>o.type+'>'+(o.hop==='C' ? 'C' : (objects.find(q=>q.id===o.hop)||{}).type)).join(' ');
    window.TAP9=async (x, y, id)=>{ FINGER('pointerdown',id||92,x,y); await WT(40); FINGER('pointerup',id||92,x,y); await WT(80); };
    /* how many of the places a finger uses on a block (round the edge of its touch zone at the size it has on the emptiest table, and its dots) are off the
       screen, or under something that is not the table */
    window.REACH9=o=>{ const r=atScale(SBIG()/S_LAY, ()=>hitOf(o.type))-1.5, pts=[]; for(let k=0;k<32;k++){ const a=k/32*TAU; pts.push([o.x+Math.cos(a)*r, o.y+Math.sin(a)*r]); } pts.push([o.x, o.y+(R_ARC0()+R_ARC1())/2]);
      return pts.filter(([x,y])=>x<0 || y<0 || x>innerWidth || y>innerHeight || document.elementFromPoint(x,y)!==canvas).length; };
    window.MIC9=()=>{ if(voxIn.stream){ try{ voxIn.stream.getTracks().forEach(t=>t.stop()); }catch(e){} } clearTimeout(voxIn.timer); voxIn.stream=voxIn.src=null; window.GUM=window.GUM||{ calls:[] };
      navigator.mediaDevices.getUserMedia=async c=>{ const ac=audio.ctx; if(GUM.os){ try{ GUM.os.stop(); GUM.os.disconnect(); }catch(e){} } const os=GUM.os=ac.createOscillator(), gn=ac.createGain(), d=ac.createMediaStreamDestination(); os.frequency.value=220; gn.gain.value=0.5; os.connect(gn); gn.connect(d); os.start(); return d.stream; }; };
    window.VOL9=()=>+(audio.vol.gain.value/(VOL*VOL)).toFixed(2);
    window.TONE9=(a, f, sr)=>{ let re=0, im=0; for(let i=0;i<a.length;i++){ re+=a[i]*Math.cos(6.283185*f*i/sr); im+=a[i]*Math.sin(6.283185*f*i/sr); } return Math.hypot(re,im)/a.length; };
  };
  const fone9 = await open({ width:390, height:844 }, PHONE9), land9 = await open({ width:844, height:390 }, PHONE9), desk9 = await open({ width:1440, height:900 }, DESK9, { desktop:true });
  for(const p of [page, fone9, land9, desk9]) await p.evaluate(HR);
  /* a real finger, through the browser: for what must reach the table through the header */
  const touchDrag = async (p, pts)=>{ const c = await p.context().newCDPSession(p), tp = (x,y)=>[{ x, y, id:1, radiusX:8, radiusY:8, force:0.5 }];
    await c.send('Input.dispatchTouchEvent', { type:'touchStart', touchPoints:tp(...pts[0]) }); for(const q of pts.slice(1)){ await p.waitForTimeout(25); await c.send('Input.dispatchTouchEvent', { type:'touchMove', touchPoints:tp(...q) }); }
    await p.waitForTimeout(40); await c.send('Input.dispatchTouchEvent', { type:'touchEnd', touchPoints:[] }); await c.detach(); };

  /* what the printed sheets say, and the kit's own papers: read here because two of the three steps below look at them */
  const paper9 = await desk9.evaluate(()=>{ const c=cardsHTML(), sh=markerSheetHTML(60), text=c.replace(/<style>[\s\S]*?<\/style>/,'').replace(/<[^>]+>/g,' '); return { object:(text.match(/\bobjects?\b/g)||[]).length, puck:(text.match(/\bpucks?\b/gi)||[]).length, dirt:/Dirt:/.test(c), clock:/The clock:/.test(c), tip:document.querySelector('.spawn[data-type="stems"]').title,
    heads:[...sh.matchAll(/<h2>([^<]+?) <small>/g)].map(m=>m[1]), cards:c, sheet60:sh, sheet52:markerSheetHTML(52), names:KIT.map(b=>bodyName(b)) }; });
  const file9 = f=>fs.readFileSync(path.join(ROOT,'hardware',f),'utf8'), readme9 = file9('README.md');

  // ---- R1 a tray tap lands where it works, on every table that has something for it to work on (product-6) ------------------------------------------------------
  const P6 = async seqs=>{ const out=[]; for(const list of seqs){ await EMPTY9(); const os=await TAPS9(list), q=objects.find(o=>o.type==='seq');
      out.push({ list:list.join(), refused:os.filter(o=>!o).length, idle:objects.filter(o=>wants(o)).map(o=>o.type).join(), who:WHO9(), tune:q ? ((objects.find(z=>z.id===q.hop)||{}).type||'C') : '', clean:SEATS().every(s=>s.onDisc && !s.underChrome && !s.onAnother), k:+GROW.k.toFixed(2) }); } await EMPTY9(); return out; };
  const SEQS9 = [['drums','osc','filter','seq'], ['osc','filter','delay','reverb','dist','seq'], ['osc','sampler','filter','delay','reverb','dist','lfo','seq'], ['osc','filter','delay','reverb','dist']];
  const p6pad = await page.evaluate(P6, SEQS9), p6fone = await fone9.evaluate(P6, SEQS9);
  check('a tune block lands where it works on a touch screen whatever was tapped before it: after drums, a tone and a filter; after a tone and four effects; after the eight blocks of the Blocks shelf in order. On a tablet and on a phone nothing is refused, nothing is left saying "Put me next to", the tune plays a tone or a loop, and a fourth effect joins the line (the tune used to land half a table from its tone, and on a phone the fourth effect landed idle too: the table makes room now, by search)',
    [p6pad, p6fone].every(rows=>rows.every(r=>r.refused===0 && r.idle==='' && r.clean && (r.tune==='' || r.tune==='osc' || r.tune==='sampler'))) && [p6pad[3], p6fone[3]].every(r=>{ const m=new Map(r.who.split(' ').map(z=>z.split('>'))); let q='osc', n=[]; while(m.has(q) && n.length<9){ q=m.get(q); n.push(q); } return n.length===5 && n[4]==='C' && ['filter','delay','reverb','dist'].every(z=>n.includes(z)); }),   /* one line from the tone through all four, in the order they stand */ { tablet:p6pad, phone:p6fone });

  // ---- R2 a tray tap never takes a purple block from the block it is working on (check 6-1) -----------------------------------------------------------------------
  const STEAL = async()=>{ const out=[]; for(const a of ['drums','harp','theremin','hum']) for(const b of ['vox','osc','sampler']){ await FIRST9(); const h0=new Map(objects.map(o=>[o.id,o.hop])), os=await TAPS9([a,b]);
      out.push({ a, b, landed:os.every(Boolean), changed:objects.filter(o=>h0.has(o.id) && o.hop!==h0.get(o.id)).map(o=>o.type).join() }); }
    /* and by ear: after Drums and My voice the tone still plays the tune, notes with gaps between them, not a drone */
    await FIRST9(); await TAPS9(['drums','vox']); await WT(1300); const osc=objects.find(o=>o.type==='osc'), seq=objects.find(o=>o.type==='seq'), w=new Float32Array(osc.an.fftSize); let lo=9, hi=0; const t0=performance.now();
    while(performance.now()-t0 < 2300){ osc.an.getFloatTimeDomainData(w); let q=0; for(let i=0;i<w.length;i++) q+=w[i]*w[i]; q=Math.sqrt(q/w.length); lo=Math.min(lo,q); hi=Math.max(hi,q); await WT(25); }
    const tune={ plays:(objects.find(z=>z.id===seq.hop)||{}).type, lo:+lo.toFixed(4), hi:+hi.toFixed(3) }; await EMPTY9(); return { rows:out, tune }; };
  const stPad = await page.evaluate(STEAL), stFone = await fone9.evaluate(STEAL);
  check('the first table goes on singing its tune whatever is tapped onto it: on a tablet and on a phone a play block (drums, harp, theremin, hum) and then my voice, a tone or loops are tapped from the tray, twelve pairs, and every block that was on the table still plays through, and is bossed by, what it was. After Drums and My voice the tone still sounds in notes with gaps between them (it used to drone: the new block had landed nearer the tune block than its tone was)',
    [stPad, stFone].every(s=>s.rows.every(r=>r.landed && r.changed==='') && s.tune.plays==='osc' && s.tune.lo<0.05 && s.tune.hi>0.05), { tablet:{ bad:stPad.rows.filter(r=>!r.landed || r.changed), tune:stPad.tune }, phone:{ bad:stFone.rows.filter(r=>!r.landed || r.changed), tune:stFone.tune } });

  // ---- R3 the first tap of a first run: drums whole on the first table, and no name on their pads (check 6-3, product-14) ---------------------------------------------
  const DRUMS9 = async type=>{ await FIRST9(); const [d]=await TAPS9([type]); await WT(2200); const T=seatTest(type, d), Z=zoneR(type), r0=R_ARC1()+4;
    const on=objects.filter(o=>o!==d && o.lab && !o.lab.hid).filter(o=>{ const L=o.lab; for(let i=0;i<=12;i++) for(const y of [L.y, L.y+L.h/2, L.y+L.h]){ const r=Math.hypot(L.x+L.w*i/12-d.x, y-d.y); if(r < Z && r > r0) return true; } return false; }).map(o=>o.lab.l1);
    const out={ lost:+T.taken(d.x,d.y).toFixed(3), past:Math.round(Math.hypot(d.x-CX,d.y-CY)+Z-TABLE_R), names:on.join(), hidden:objects.filter(o=>o.lab && o.lab.hid).length, idle:objects.filter(o=>wants(o)).length, n:objects.length }; await EMPTY9(); return out; };
  const dr9 = { tablet:await page.evaluate(DRUMS9, 'drums'), phone:await fone9.evaluate(DRUMS9, 'drums'), sideways:await land9.evaluate(DRUMS9, 'drums'), desktop:await desk9.evaluate(DRUMS9, 'drums') }, th9 = await page.evaluate(DRUMS9, 'theremin');
  check('the first block a first-run child is led to, the drums, lands whole on the first table: on a tablet, a phone, a phone on its side and a desktop under a tenth of its pads are off the disc or answering for a neighbour, and on the touch screens no pad reaches past the rim (on a phone it was 36 % lost and 32 px past; the theremin on a tablet reached 36 px past and now stands inside too). No neighbour\'s name lies on the pads ("Echo · 1/8" stood inside HAT and CLAP), and none had to be hidden for it',
    Object.values(dr9).every(r=>r.n>=5 && r.lost<=0.1 && r.names==='' && r.idle===0) && dr9.tablet.past<=2 && dr9.phone.past<=2 && dr9.sideways.past<=2 && dr9.tablet.hidden===0 && dr9.phone.hidden===0 && th9.lost<=0.1 && th9.past<=2 && th9.names==='', { drums:dr9, theremin:th9 });

  // ---- R4 the side tray fades its foot only when it slides; the Hands switch is no orphan (visual-2) -------------------------------------------------------------------
  const VS9 = async()=>{ const look=()=>{ const t=$('tray'), sh=$('shelves'); return { vs:t.classList.contains('vscroll'), over:sh.scrollHeight > sh.clientHeight+1 }; }, out=[Object.assign(look(), { at:'load' })];
    for(const w of ['blocks','more','play']){ setShelf(w); out.push(Object.assign(look(), { at:w+' 0' })); await WT(50); out.push(Object.assign(look(), { at:w+' 50' })); await WT(450); out.push(Object.assign(look(), { at:w+' 500' })); } return { side:TRAY.side, looks:out }; };
  const vsPad = await page.evaluate(VS9), vsDesk = await desk9.evaluate(VS9), vsLand = await land9.evaluate(VS9);
  const hands9 = await land9.evaluate(async()=>{ setShelf('play'); await WT(400); const bs=[...$('dock3').querySelectorAll('.spawn')].filter(b=>!b.hidden).map(b=>b.getBoundingClientRect()), last=bs[bs.length-1], row=bs.filter(r=>Math.abs(r.top-last.top)<4), w=$('dock3').querySelector('.srow').getBoundingClientRect().width;
    return { n:bs.length, lastRow:row.length, share:+(last.width/w).toFixed(2), h:Math.round(last.height), label:$('handsLbl').textContent }; });
  check('down the side of a tablet and of a desktop the tray is not marked as sliding when nothing slides: at load and through every change of shelf (looked at as the shelf changes, 50 ms on and half a second on) its foot is never faded out (every side tray was, for good, from the first shelf change: the last row of each shelf was at 5:1 where the others are at 12:1). Where the More shelf is taller than the screen, on a tablet and on a phone on its side, it is, and only while that shelf shows; and there the Hands switch takes the whole of its row instead of standing alone at the left of a third one',
    vsPad.side && vsDesk.side && vsDesk.looks.every(l=>!l.vs) && [vsPad, vsLand].every(v=>v.looks.every(l=>l.vs===/more/.test(l.at))) && [vsPad, vsDesk, vsLand].every(v=>v.looks.filter(l=>/load|500/.test(l.at)).every(l=>l.over===l.vs)) && (hands9.lastRow>1 || hands9.share>=0.8) && hands9.h>=44, { tablet:vsPad.looks.filter(l=>l.vs || l.over), desktop:vsDesk.looks.filter(l=>l.vs || l.over), sideways:vsLand.looks.filter(l=>/500/.test(l.at)), hands:hands9 });

  // ---- R5 one word for a block in the manuals and on the cards; a printed body is called by its blocks (product-10, visual-4) -------------------------------------------
  const kept9 = /two-sided (send )?puck|puck-70|70 mm pucks|sheet on pucks|cube and pucks|flat pucks|Cubes \/ pucks|A puck or cube/i;   // the printed, two-sided and 70 mm pucks of the kit are pucks
  const pucks9 = ['docs/10-blocks.md','docs/08-play.md','docs/07-advanced.md','docs/05-feature-parity.md','docs/04-hardware-build.md','README.md'].map(f=>({ f, lines:fs.readFileSync(path.join(ROOT,f),'utf8').split('\n').map((l,i)=>[i+1,l]).filter(([i,l])=>/pucks?\b/i.test(l) && !kept9.test(l)).map(([i])=>i) }));
  check('a block is a block in the manuals and on the printed cards: "puck" names no block in the blocks, play, advanced, parity and hardware manuals or the README (it is kept for the kit\'s printed pucks), no card says "object", the drive card no longer opens "Dirt:", and the stems button says "record every block". The cards in the repo are the ones the page prints',
    pucks9.every(d=>d.lines.length===0) && paper9.object===0 && paper9.puck===0 && !paper9.dirt && !paper9.clock && /every block/.test(paper9.tip) && file9('cards.html')===paper9.cards, { pucks:pucks9.filter(d=>d.lines.length), object:paper9.object, puck:paper9.puck, tip:paper9.tip, cardsCurrent:file9('cards.html')===paper9.cards });
  check('a printed body is called by the blocks it carries, in the cards\' words: the marker sheets head the bodies STEPS, WATERPHONE, MARBLES AND PLANETS, DRIVE AND CRUSH, TEMPO AND CONDUCTOR, MIC AND HUM (they were WALK, WATER, BALLS, DIRT, CLOCK and VOICE: six more names for things that had one), the kit\'s table in hardware/README.md says the same, and the sheets in the repo are the ones the page prints. The bodies\' file names have not changed',
    paper9.heads.length===34 && ['STEPS','WATERPHONE','MARBLES AND PLANETS','DRIVE AND CRUSH','TEMPO AND CONDUCTOR','MIC AND HUM','REC AND STEMS','THEREMIN AND AIR KNOB','MOD AND CHORUS'].every(h=>paper9.heads.includes(h)) && !paper9.heads.some(h=>/^(WALK|WATER|BALLS|DIRT|CLOCK|VOICE|RECORD|AIR)$/.test(h))
      && paper9.names.every(n=>readme9.toLowerCase().includes('| **'+n.toLowerCase()+'**')) && !/\| \*\*(walk|water|balls|dirt|clock|voice)\*\*/.test(readme9) && file9('markers-60mm.html')===paper9.sheet60 && file9('markers-52mm.html')===paper9.sheet52 && fs.existsSync(path.join(ROOT,'hardware/print/bodies/cube-walk.stl')) && fs.existsSync(path.join(ROOT,'hardware/print/bodies/cube-balls.stl')),
    { heads:paper9.heads.join(' · '), sheetsCurrent:[file9('markers-60mm.html')===paper9.sheet60, file9('markers-52mm.html')===paper9.sheet52] });

  // ---- R6 a block at the edge of the glass keeps every control (qa-12) --------------------------------------------------------------------------------------------------
  const strip9 = await page.evaluate(async()=>{ await EMPTY9(); const chips=[...document.querySelectorAll('header .chips > *')].filter(e=>!e.hidden && e.getBoundingClientRect().width), y=chips[0].getBoundingClientRect().top+chips[0].getBoundingClientRect().height/2;
    const o=spawn('delay', CX, CY-(TABLE_R-rimIn()-2)); o.arc=0.5; growSet(); computePatch(); await WT(500); const am=(R_ARC0()+R_ARC1())/2, at=a=>[o.x+Math.cos(a)*am, o.y+Math.sin(a)*am];
    return { glass:document.elementFromPoint(CX, y)===canvas, buttons:chips.every(c=>{ const r=c.getBoundingClientRect(), el=document.elementFromPoint(r.left+r.width/2, r.top+r.height/2); return el===c || c.contains(el); }), headBottom:Math.round(document.querySelector('header').getBoundingClientRect().bottom), arcTop:Math.round(o.y-am), pts:[-1.95,-1.8,-1.65,-1.5,-1.35,-1.2].map(at), level0:o.arc }; });
  await touchDrag(page, strip9.pts); await page.waitForTimeout(250);
  const strip9b = await page.evaluate(()=>({ level:+objects[0].arc.toFixed(3), y:Math.round(objects[0].y) }));
  check('the header takes a touch only where it has a button: the strip between Record and More is glass, each of the six buttons still answers under a finger, and an echo parked at the top of a tablet\'s table, whose level curve runs under that strip, has its level slid there by a real finger (the strip took the touch and the level stayed where it was)',
    strip9.glass && strip9.buttons && strip9.arcTop < strip9.headBottom && strip9b.level > strip9.level0+0.08, { glass:strip9.glass, buttons:strip9.buttons, arcTop:strip9.arcTop, headerBottom:strip9.headBottom, level:[strip9.level0, strip9b.level] });
  const PARK9 = async cases=>{ const out=[]; for(const [t, deg] of cases){ await EMPTY9(); const o=spawn(t, CX, CY-TABLE_R*0.2); growSet(); computePatch(); await WT(350); const a=deg*Math.PI/180, lim=TABLE_R-rimIn()-3, tx=CX+Math.cos(a)*lim, ty=CY+Math.sin(a)*lim, pts=[]; for(let i=0;i<=12;i++) pts.push([o.x+(tx-o.x)*i/12, o.y+(ty-o.y)*i/12]);
      FINGER('pointerdown',71,pts[0][0],pts[0][1]); for(const q of pts.slice(1)){ FINGER('pointermove',71,q[0],q[1]); await WT(8); } const held={ x:o.x, y:o.y, bad:REACH9(o) }; FINGER('pointerup',71,tx,ty); await WT(700);
      out.push({ t, deg, on:objects.includes(o) && !o.away && !offTable(o), heldBad:held.bad, followed:Math.hypot(held.x-tx, held.y-ty) < 14, bad:objects.includes(o) ? REACH9(o) : -1, slid:Math.round(Math.hypot(o.x-held.x, o.y-held.y)), at:[Math.round(o.x), Math.round(o.y)] }); }
    /* and carried past the rim it is still put away */
    await EMPTY9(); const o=spawn('delay', CX, CY-TABLE_R*0.2); growSet(); computePatch(); await WT(300); const pts=[]; for(let i=0;i<=12;i++) pts.push([o.x-(TABLE_R+30)*i/12*0.9, o.y]); await DRAG(72, pts); await WT(500); const gone={ n:objects.length, pill:!$('toast').hidden && /Put it back/.test($('toast').textContent) }; await EMPTY9(); return { rows:out, gone }; };
  const parkFone = await fone9.evaluate(PARK9, [['delay',180],['seq',180],['delay',0],['seq',0],['delay',90],['delay',270]]), parkPad = await page.evaluate(PARK9, [['delay',180],['seq',180],['delay',90],['seq',90],['delay',270],['delay',0]]);
  check('a block let go at the edge of the glass slides in until every part a finger uses is on the glass and under nothing else: on a phone an echo and a tune block dragged as far left, right, down and up as a block may stand, and on a tablet as far left (where the tray is), down, up and right, end with no point of ring, curve, steps or dots off the screen or under the tray or a button (a tune block at a phone\'s left had 34 px of its steps off the glass, an echo at a tablet\'s foot its dots below the screen). While it is held it follows the finger to where it was taken, and carried past the rim it is still put away with "Put it back"',
    [parkFone, parkPad].every(p=>p.rows.every(r=>r.on && r.bad===0 && r.followed && r.slid<=110) && p.gone.n===0 && p.gone.pill) && parkFone.rows.some(r=>r.heldBad>0 && r.slid>10) && parkPad.rows.some(r=>r.heldBad>0 && r.slid>10), { phone:parkFone, tablet:parkPad });

  // ---- R7 a loop's ring is its pitch; the bar's start is the steps block's (product-11, product-14) ----------------------------------------------------------------
  const ring9 = await page.evaluate(async()=>{ await EMPTY9(); const out={}, sr=audio.ctx.sampleRate, n=scaleSteps().length;
    window.NOTE_OF=o=>tagOf(o,'ring').a.replace(/^now /,'').split(',')[0]; const o=spawn('sampler', CX, CY-TABLE_R*0.4); setOption(o, 3); computePatch(); await WT(300); out.home={ tune:loopTune(o), same:entryFor(o)===audio.buffers.BASS, says:NOTE_OF(o), v:valueOf(o,'ring'), l2:readout0(o)[1], marks:ringTicks(o).length===2*n+1 }; out.names=[-12,0,12].map(k=>noteName(36+state.key+k));   // the bass's home note, and an octave either side
    /* BASS two notes up the scale: its first note is that note of the scale, and no longer the home note */
    o.angle=(n+2)/(2*n)*TAU+0.01; applyParams(o); const e=entryFor(o), first=e.buffer.getChannelData(0).subarray(0, Math.floor(sr*30/state.bpm*0.9)), was=audio.buffers.BASS.buffer.getChannelData(0).subarray(0, first.length), f0=pitchHz(36+state.key), f2=pitchHz(36+state.key+degSemis(2));
    out.up={ tune:loopTune(o), says:NOTE_OF(o), v:valueOf(o,'ring'), l2:readout0(o)[1], now:+(TONE9(first,f2,sr)/Math.max(1e-9,TONE9(first,f0,sr))).toFixed(1), before:+(TONE9(was,f0,sr)/Math.max(1e-9,TONE9(was,f2,sr))).toFixed(1), bars:+(e.buffer.duration/(16*stepDur())).toFixed(2) };
    o.angle=0; applyParams(o); out.ends=[loopTune(o), NOTE_OF(o)]; o.angle=TURN_MAX; applyParams(o); out.ends.push(loopTune(o), NOTE_OF(o)); out.stops=turnBy(o, 1)===0;
    /* a kick tuned up is higher, tuned down lower: where its energy lies */
    const cen=a=>{ const N=4096; let num=0, den=0; for(let k=1;k<160;k++){ let r=0, m=0; for(let i=0;i<N;i+=2){ r+=a[i]*Math.cos(6.283185*k*i/N); m+=a[i]*Math.sin(6.283185*k*i/N); } const q=r*r+m*m; num+=q*k*sr/N; den+=q; } return Math.round(num/den); };
    setOption(o, 0); o.angle=TAU/2; applyParams(o); const c0=cen(entryFor(o).buffer.getChannelData(0)); o.angle=TURN_MAX; applyParams(o); const c7=cen(entryFor(o).buffer.getChannelData(0)); out.kickSays=[loopTune(o), valueOf(o,'ring'), readout0(o)[1]]; o.angle=0; applyParams(o); out.kick=[cen(entryFor(o).buffer.getChannelData(0)), c0, c7];
    /* where the bar starts: a steps block beside the loop */
    o.angle=TAU/2; applyParams(o); const sp=spawn('steps', o.x+CTL_LINK()*0.7, o.y); sp.angle=TURN_MAX; applyParams(sp); computePatch(); await WT(80); out.steps0={ bound:sp.hop===o.id, shift:loopShift(o), asks:wants(sp) }; sp.angle=(3/15)*TAU; applyParams(sp); out.steps4={ shift:loopShift(o), l2:readout0(sp)[1], loop:readout0(o)[1] }; destroyObject(sp); computePatch(); out.stepsGone=loopShift(o);
    /* a table kept before the change opens with its loops as written; one kept now keeps their pitch */
    o.angle=TAU*0.75; const js=sceneJSON(); CLR(); loadSceneFrom({ v:6, bpm:state.bpm, key:state.key, scaleIdx:state.scaleIdx, objects:[{ type:'sampler', nx:0, ny:-0.4, angle:(4/16)*TAU, arc:0.8, option:3 }, { type:'rec', nx:0.4, ny:0, angle:1, arc:0.8, option:1 }] }); out.old=objects.map(q=>loopTune(q)+'/'+loopShift(q)).join(); CLR(); loadSceneFrom(js); out.kept=loopTune(objects.find(q=>q.type==='sampler')); CLR();
    /* from the tray a steps block still goes to a tune block; to a loop only when the table has no tune block */
    await EMPTY9(); spawn('sampler', CX-TABLE_R*0.4, CY); spawn('osc', CX+TABLE_R*0.3, CY-TABLE_R*0.25); spawn('seq', CX+TABLE_R*0.35, CY+TABLE_R*0.25); growSet(); computePatch(); touched(objects[0]); let [st]=await TAPS9(['steps']); out.toTune=(objects.find(q=>q.id===st.hop)||{}).type;
    await EMPTY9(); spawn('sampler', CX-TABLE_R*0.4, CY); growSet(); computePatch(); [st]=await TAPS9(['steps']); out.toLoop=[(objects.find(q=>q.id===st.hop)||{}).type, wants(st)];
    out.help=/the ring is the loop's pitch/.test($('hint').textContent.replace(/\s+/g,' ')); await EMPTY9(); return out; });
  check('a loop\'s ring is its pitch, as the help says of every ring ("the big control, like how high the note is"): half way round a bass is the loop as written and says the note it stands on (C2 in C); two places on it is written out again two notes up the scale, still two bars long, and says so; the ring stops at its ends, an octave of the scale either way. A kick is tuned: seven semitones down, as it is, seven up, its energy lies higher each time ("7 semitones up"). A table kept before the change opens with its loops as written, and one kept now keeps their pitch',
    ring9.home.tune===0 && ring9.home.same && ring9.home.says===ring9.names[1] && ring9.home.v==='No change' && ring9.up.v==='2 notes up' && ring9.home.l2.startsWith(ring9.names[1]) && ring9.home.marks && ring9.up.tune===2 && ring9.up.now>=3 && ring9.up.before>=3 && ring9.up.says!==ring9.names[1] && Math.abs(ring9.up.bars-2)<0.01 && ring9.ends[0]<0 && ring9.ends[0]===-ring9.ends[2] && ring9.ends[1]===ring9.names[0] && ring9.ends[3]===ring9.names[2] && ring9.stops
      && ring9.kick[0]*1.2<ring9.kick[1] && ring9.kick[1]*1.2<ring9.kick[2] && ring9.kickSays[0]===7 && ring9.kickSays[1]==='7 semitones up' && /^7 semitones up/.test(ring9.kickSays[2]) && ring9.old==='0/0,0/0' && ring9.kept>0 && ring9.help, ring9);
  check('where a loop\'s bar starts is the steps block\'s now: put beside a loop it bosses the loop (it asks for nothing), its ring\'s sixteen places are the sixteen steps, and the two labels say "from step 5"; taken away, the loop starts at the top of the bar again. Tapped from the tray a steps block still goes to a tune block, and beside a loop only on a table that has no tune block',
    ring9.steps0.bound && ring9.steps0.shift===0 && ring9.steps0.asks==='' && ring9.steps4.shift===4 && ring9.steps4.l2==='from step 5' && /from step 5/.test(ring9.steps4.loop) && ring9.stepsGone===0 && ring9.toTune==='seq' && ring9.toLoop[0]==='sampler' && ring9.toLoop[1]==='', { steps0:ring9.steps0, steps4:ring9.steps4, gone:ring9.stepsGone, toTune:ring9.toTune, toLoop:ring9.toLoop });
  /* a take of the record block, an octave up by its ring: the same bar, twice the pitch */
  const rec9 = await page.evaluate(async()=>{ await EMPTY9(); const o=spawn('osc', CX-TABLE_R*0.3, CY-TABLE_R*0.3); setOption(o, 0); o.arc=0.8; const rc=spawn('rec', CX+TABLE_R*0.4, CY); setOption(rc, 0); growSet(); computePatch(); applyParams(o); await WT(400); const hz0=oscFreq(o);
    armRec(rc); for(let i=0;i<120 && rc.recState!=='play';i++) await WT(100); destroyObject(o); computePatch(); await WT(2400);
    const pitch=async ms=>{ const an=rc.an, w=new Float32Array(an.fftSize); let best=null; const t0=performance.now(); while(performance.now()-t0<ms){ an.getFloatTimeDomainData(w); const r=autoCorrelate(w, audio.ctx.sampleRate); if(r.f>0 && (!best || r.rms>best.rms)) best=r; await WT(20); } return best ? +best.f.toFixed(1) : -1; };
    const out={ st:rc.recState, hz0:+hz0.toFixed(1), as:await pitch(1200), says0:valueOf(rc,'ring') }; rc.angle=TURN_MAX; applyParams(rc); await WT(300); out.up=await pitch(2600); out.says=valueOf(rc,'ring'); out.l2=readout0(rc)[1]; rc.angle=TAU/2; applyParams(rc); await WT(2600); out.back=await pitch(1200); await EMPTY9(); return out; });
  check('the record block\'s ring pitches its take, in time: a bar of a steady tone, recorded and looping, is heard at its own pitch half way round the ring, an octave higher with the ring right up ("12 semitones up"), and at its own pitch again when the ring comes back',
    rec9.st==='play' && Math.abs(rec9.as/rec9.hz0-1)<0.04 && Math.abs(rec9.up/rec9.hz0-2)<0.1 && rec9.says==='12 semitones up' && /12 semitones up/.test(rec9.l2) && Math.abs(rec9.back/rec9.hz0-1)<0.04, rec9);

  // ---- R8 an emptied table rests after reduced motion is switched on (motion-9) --------------------------------------------------------------------------------------
  await fone9.evaluate(async()=>{ await FIRST9(); await WT(2600); });
  const mo0 = await fone9.evaluate(()=>({ motes:motes.length, reduced:REDUCED })); await fone9.emulateMedia({ reducedMotion:'reduce' }); await fone9.waitForTimeout(500);
  const mo1 = await fone9.evaluate(async()=>{ const out={ reduced:REDUCED, motes:motes.length }; await EMPTY9(); let ms=0; while(!REST.on && ms<7000){ await WT(250); ms+=250; } out.rests=REST.on; out.after=ms; out.motesNow=motes.length; const a={ raf:REST.raf, drawn:REST.drawn }; await WT(1800); out.rate=+((REST.drawn-a.drawn)/Math.max(1, REST.raf-a.raf)).toFixed(2); return out; });
  await fone9.emulateMedia({ reducedMotion:'no-preference' }); await fone9.waitForTimeout(300);
  check('reduced motion switched on while the table is playing takes the motes off the lines at once, and the table, emptied, comes to rest: it draws one frame in three again (the motes were kept, never drawn and never ended, and an empty silent table drew every frame until the page was loaded again)',
    mo0.motes>0 && !mo0.reduced && mo1.reduced && mo1.motes===0 && mo1.rests && mo1.motesNow===0 && mo1.rate<=0.5, { before:mo0, after:mo1, reducedAfterwards:await fone9.evaluate(()=>REDUCED) });

  // ---- R9 the Grown-ups page has no two sections of one name (child-9) ---------------------------------------------------------------------------------------------------
  const heads9 = await page.evaluate(()=>[...document.querySelectorAll('#hint .page')].map(p=>({ page:p.dataset.page, heads:[...p.querySelectorAll('h3')].map(h=>h.textContent.trim()) })));
  check('no page of the help has two sections under one heading: the Grown-ups page\'s two "The real table" sections are "Playing on the real table" and "Camera, markers and sync"',
    heads9.every(p=>new Set(p.heads).size===p.heads.length) && heads9.some(p=>p.heads.includes('Playing on the real table') && p.heads.includes('Camera, markers and sync')), heads9.filter(p=>new Set(p.heads).size!==p.heads.length));

  // ---- R10 the first table does not come round every bar on a phone either (maker-2) ---------------------------------------------------------------------------------
  const bars9 = await fone9.evaluate(async()=>{ await FIRST9(); await WT(600); AUD.length=0; const sr=audio.ctx.sampleRate, bar=16*stepDur(); let t=nextBarTime(); if(t < audio.ctx.currentTime+0.1) t+=bar; if(Math.round((t-transport.anchor)/bar)%2) t+=bar;   // from the top of a round of the two bars
    const blocks=[]; let last=0; const tap=pcmTap(audio.outEnd,(t0,d)=>{ last=t0+d.length/sr; blocks.push({ t0, data:new Float32Array(d) }); }); while(last < t+4*bar+0.05 && audio.ctx.currentTime < t+4*bar+4) await WT(50); tap.stop();
    const a=blocksToArray(blocks, t, Math.round(4*bar*sr), sr), n=Math.round(bar*sr), sl=Math.floor(n/16), db=(k,i)=>{ let q=0; for(let j=0;j<sl;j++){ const x=a[k*n+i*sl+j]; q+=x*x; } return 10*Math.log10(q/sl+1e-9); }, diff=(p,q)=>{ let m=0; for(let i=0;i<16;i++) m=Math.max(m, Math.abs(db(p,i)-db(q,i))); return +m.toFixed(1); };
    const e=audio.buffers.BEAT, d=e.buffer.getChannelData(0), h=d.length>>1; let s1=0, s2=0; for(let i=0;i<h;i++){ s1+=d[i]*d[i]; s2+=d[h+i]*d[h+i]; }
    const out={ n:objects.length, types:objects.map(o=>o.type).sort().join(), beats:e.beats, bars:+(e.buffer.duration/bar).toFixed(2), second:+(10*Math.log10(s2/s1)).toFixed(1), next:diff(0,1), twoOn:diff(0,2), again:diff(1,3) }; await EMPTY9(); return out; });
  check('the first table on a phone, four blocks and no bass, does not come round every bar: four bars at the speakers, cut into sixteenths, differ from one bar to the next by 3 dB or more somewhere and are the same two bars on (eight bars used to be one bar eight times). The beat is what is two bars long: its second bar ends on a pick-up',
    bars9.n===4 && bars9.beats===8 && Math.abs(bars9.bars-2)<0.01 && bars9.second>0.2 && bars9.next>=3 && bars9.twoOn<=1.5 && bars9.again<=1.5, bars9);

  // ---- R11 a my voice block with no sound keeps saying what to do (check 6-2) -----------------------------------------------------------------------------------------
  const foneNew = await open({ width:390, height:844 }, PHONE9, { fresh:true }), padNew = await open({ width:1180, height:820 }, undefined, { fresh:true });
  for(const p of [foneNew, padNew]) await p.evaluate(HR);
  const SAYS9 = ()=>{ const o=objects.find(q=>q.type==='vox'), L=o && o.lab; return L ? { l1:L.l1, l2:(L.l2||[]).join(' '), hid:!!L.hid, show:+(+L.show).toFixed(2), onScreen:L.x>=0 && L.y>=0 && L.x+L.w<=innerWidth && L.y+L.h<=innerHeight, lesson:TEACH.o } : null; };
  await tapType(foneNew, 'drums'); await foneNew.waitForTimeout(1200); await tapType(foneNew, 'vox'); const sayFone = []; for(const ms of [1500, 2500, 4000]){ await foneNew.waitForTimeout(ms); sayFone.push(await foneNew.evaluate(SAYS9)); }
  await tapType(padNew, 'vox'); const sayPad = []; for(const ms of [1500, 2500, 4000]){ await padNew.waitForTimeout(ms); sayPad.push(await padNew.evaluate(SAYS9)); }
  const sung9 = await padNew.evaluate(async()=>{ MIC9(); const o=objects.find(q=>q.type==='vox'); FINGER('pointerdown',81,o.x,o.y); await WT(1500); FINGER('pointerup',81,o.x,o.y); await KEPT(o); await WT(1300); return { has:!!o.vox, lesson:TEACH.o===o.id, says:teachSay(o), l2:(o.lab.l2||[]).join(' ') }; });
  check('a my voice block that has no sound yet goes on saying "Hold my middle and sing": on a phone, tapped after the drums on a first run, the words are still on the glass and unhidden eight seconds on (they went after two); on a tablet, as the very first block of a first run, they stand for all of eight seconds and the ghost of a finger shows nothing on it (for fourteen seconds its three tricks, none of which makes a sound on an empty voice block, stood where the instruction belongs). Once it has her sound the three tricks are shown on it',
    sayFone.every(s=>s && s.l1==='My voice' && s.l2==='Hold my middle and sing' && !s.hid && s.show===1 && s.onScreen) && sayPad.every(s=>s && s.l2==='Hold my middle and sing' && !s.hid && s.show===1 && s.lesson===0) && sung9.has && sung9.lesson && sung9.says==='Turn the ring', { phone:sayFone, tablet:sayPad, sung:sung9 });
  for(const p of [foneNew, padNew]) await p.context().close();

  // ---- R12 listening is shown clear of the finger; a finger that sets off was dragging; two blocks listening (checks 6-4, 6-6, 6-7) --------------------------------------
  const VOX9 = async()=>{ await EMPTY9(); MIC9(); const out={}, o=spawn('vox', CX-TABLE_R*0.35, CY+TABLE_R*0.1); growSet(); computePatch(); await WT(400);
    FINGER('pointerdown',81,o.x,o.y); await WT(1250); const rr=R_ARC1()+2.5*S, a=-Math.PI/2+0.5, px=g.getImageData(Math.round((o.x+Math.cos(a)*rr-3)*DPR), Math.round((o.y+Math.sin(a)*rr-3)*DPR), Math.max(1,Math.round(6*DPR)), Math.max(1,Math.round(6*DPR))).data; let red=0; for(let i=0;i<px.length;i+=4) if(px[i]>170 && px[i+1]<150 && px[i+2]<150) red++;
    out.listen={ rec:!!o.voxRec, ring:Math.round(rr), body:Math.round(R_BODY()), red, plate:o.bub && o.bub.txt, above:!!o.bub && o.bub.y < o.y-R_BODY(), beside:!!o.bub && Math.abs(o.bub.x-o.x) > R_BODY(), under:!!o.bub && o.bub.y > o.y+R_BODY() && Math.abs(o.bub.x-o.x) < R_ARC1() };
    FINGER('pointerup',81,o.x,o.y); await KEPT(o); await WT(500); out.take={ has:!!o.vox, id:o.voxId };
    /* a careful drag: the finger rests on the block, the block listens, the finger sets off */
    o.angle=TAU*0.75; applyParams(o); const id0=o.voxId, x0=o.x, y0=o.y, u0=undoStack.length; FINGER('pointerdown',82,o.x,o.y); await WT(650); out.rest={ rec:!!o.voxRec, vol:VOL9() };
    for(let i=1;i<=10;i++){ FINGER('pointermove',82,x0+4*i,y0-13*i); await WT(20); } out.off={ rec:!!o.voxRec, st:o.voxState, vol:0 }; await WT(250); out.off.vol=VOL9(); FINGER('pointerup',82,x0+40,y0-130); await WT(500);
    out.drag={ moved:Math.round(Math.hypot(o.x-x0, o.y-y0)), same:o.voxId===id0, ring:+(o.angle/TAU).toFixed(2), on:objects.includes(o) };
    /* two blocks, a finger on each */
    const b=spawn('vox', CX+TABLE_R*0.35, CY+TABLE_R*0.1); growSet(); computePatch(); await WT(350); FINGER('pointerdown',83,o.x,o.y); await WT(60); FINGER('pointerdown',84,b.x,b.y); await WT(1200); out.both={ st:[o.voxState, b.voxState], vol:VOL9() };
    FINGER('pointerup',83,o.x,o.y); await KEPT(o); await WT(450); out.one={ st:[o.voxState, b.voxState], vol:VOL9(), waits:!!o.voxSay }; const pk=PEAK(o.an); FINGER('pointerup',84,b.x,b.y); await KEPT(b); await WT(900); out.none={ st:[o.voxState, b.voxState], vol:VOL9(), said:pk() }; await EMPTY9(); return out; };
  const vx9 = await page.evaluate(VOX9), vxF = await fone9.evaluate(VOX9);
  check('while a my voice block listens, what shows it is clear of the finger on its middle: the red ring fills round the outside of the block, beyond its level curve (49 px out on a phone, 88 on a tablet; it hugged the body at 24 and 43), and "Listening…" stands large above or beside the block, never under the hand',
    [vx9, vxF].every(v=>v.listen.rec && v.listen.ring>=v.listen.body*2 && v.listen.red>0 && v.listen.plate==='Listening…' && (v.listen.above || v.listen.beside) && !v.listen.under && v.take.has), { tablet:vx9.listen, phone:vxF.listen });
  check('a finger that rests on a my voice block and then sets off was dragging it: the block listens while the finger rests, and when the finger has gone further than the block\'s own body the take is dropped, the speakers come back up, the block goes with the finger, and it still has the sound she made and the note its ring was on (the rest became a new take that replaced her sound and put the ring back to the middle, and the block stayed where it was)',
    [vx9, vxF].every(v=>v.rest.rec && v.rest.vol<=0.15 && !v.off.rec && v.off.st==='have' && v.off.vol>=0.9 && v.drag.moved>=90 && v.drag.same && v.drag.ring===0.75 && v.drag.on), { tablet:{ rest:vx9.rest, off:vx9.off, drag:vx9.drag }, phone:{ rest:vxF.rest, off:vxF.off, drag:vxF.drag } });
  check('with two my voice blocks listening at once the speakers stay turned down until the second finger lifts: when the first lifts the table is still at 8 % and the first block keeps its sound to itself; when the second lifts the table comes back up and the first says its sound then (the first to finish turned the speakers up, and said its sound back, into the other one\'s take)',
    vx9.both.st.join()==='rec,rec' && vx9.both.vol<=0.15 && vx9.one.st.join()==='have,rec' && vx9.one.vol<=0.15 && vx9.one.waits && vx9.none.st.join()==='have,have' && vx9.none.vol>=0.9 && vx9.none.said>-40, { both:vx9.both, one:vx9.one, none:vx9.none });

  // ---- R13 a lone tune's cut line is mended by a tap anywhere on it (check 6-5) --------------------------------------------------------------------------------------
  const lone9 = await fone9.evaluate(async()=>{ await EMPTY9(); const [o]=await TAPS9(['seq']); await WT(900); AUD.length=0; const ux=CX-o.x, uy=CY-o.y, d=Math.hypot(ux,uy), at=f=>[o.x+ux*f, o.y+uy*f], mx=o.x+ux*0.78, my=o.y+uy*0.78, nx=-uy/d, ny=ux/d, out={ far:Math.round(d), alone:seqAlone(o), rows:[] };
    await DRAG(61, Array.from({ length:9 }, (_,i)=>[mx+nx*(40-10*i), my+ny*(40-10*i)])); await WT(300); out.cut=!!o.muted; const tune=()=>o.option+':'+o.steps.map(s=>s.on ? 1 : 0).join('');
    for(const open of [false, true]) for(const px of [30, 40, 52, 64, 76]){ setMuted(o, true); if(open){ o.openT=performance.now(); o.openK=1; } else { o.openT=-1e9; o.openK=0; } await WT(60); const was=tune(), p=at(px/d); await TAP9(p[0], p[1]); out.rows.push({ open, px, mended:!o.muted, tune:tune()===was }); }
    /* with the line whole, the same places are the block's own again */
    o.openT=-1e9; o.openK=0; await WT(60); const was=tune(), p=at(64/d); await TAP9(p[0], p[1]); out.own={ changed:tune()!==was, muted:!!o.muted }; await EMPTY9(); return out; });
  check('on a phone a tune block playing by itself, its line to the dot cut by a swipe, is mended by a tap anywhere along that line, and the tune is not changed: taps 30, 40, 52, 64 and 76 px from the block\'s middle, with its steps shut and with them open, each mend the line and leave every step and the pattern as they were (all but the last 14 px by the dot used to change a step or the pattern instead). With the line whole, a tap there changes a step again',
    lone9.alone && lone9.cut && lone9.rows.length===10 && lone9.rows.every(r=>r.mended && r.tune) && lone9.own.changed && !lone9.own.muted, lone9);

  // ================= the finishing step =================
  const HF = ()=>{
    /* what comes out of a node between two moments of the audio clock, sample for sample */
    window.TAPE9=(node, from, dur)=>new Promise(done=>{ const sr=audio.ctx.sampleRate, blocks=[]; let over=false; const tap=pcmTap(node, (t0,d)=>{ if(over) return; blocks.push({ t0, data:new Float32Array(d) }); if(t0+d.length/sr >= from+dur){ over=true; tap.stop(); done(blocksToArray(blocks, from, Math.round(dur*sr), sr)); } }); });
    window.LINE9=(bars, lead, off)=>{ const bl=16*stepDur(); let b=Math.ceil((audio.ctx.currentTime+(lead||0.4)-transport.anchor)/bl); while(b%bars!==(off||0)) b++; return transport.anchor+b*bl; };   // the next bar line that begins a round of so many bars
    window.RMS9=(a, i, j)=>{ let s=0; i=Math.max(0, i|0); j=Math.min(a.length, j|0); for(let k=i;k<j;k++) s+=a[k]*a[k]; return Math.sqrt(s/Math.max(1, j-i)); };
    window.SAME9=(a, b)=>{ let x=0, y=0, z=0; for(let i=0;i<Math.min(a.length,b.length);i++){ x+=a[i]*b[i]; y+=a[i]*a[i]; z+=b[i]*b[i]; } return +(x/Math.sqrt(y*z+1e-20)).toFixed(3); };
    /* a tray tap whose block lands at once, and the first table laid at once: for the checks that look at where things stand and who plays whom, over many tables */
    window.QUICK9=t=>{ const o=trayTap(document.querySelector('.spawn[data-type="'+t+'"]')); for(const q of [...flights]) if(q.fly) flyLand(q); for(const q of objects) q.glide=null; growSet(); computePatch(); return o; };
    window.QFIRST9=()=>{ CLR(); growSet(); undoStack.length=0; demoScene(); growSet(); computePatch(); AUD.length=0; };
    window.OPENAGAIN9=async()=>{ undoPush(JSON.stringify(sceneJSON())); doUndo(); await WT(60); };   // the table put away and laid out again from its own saved picture, as an Undo, a reload and a shared link do
  };
  for(const p of [page, fone9, land9, desk9]) await p.evaluate(HF);

  // ---- F1 one Undo, or a reload, puts back the sound as well as the places (seats-1) ----------------------------------------------------------------------------------
  const BACK9 = async()=>{ const bad=[]; let n=0; for(const a of ['water','drums','filter','reverb','dist','marbles']) for(const b of ['drums','harp','marbles','water','sampler','delay']){ QFIRST9(); const os=[a,b].map(QUICK9); if(!os.every(Boolean)) continue; const w=WHO9(); undoPush(JSON.stringify(sceneJSON())); doUndo(); growSet(); n++; AUD.length=0; await WT(0); if(WHO9()!==w) bad.push({ a, b, was:w, now:WHO9() }); }
    await FIRST9(); await TAPS9(['water']); const one=WHO9(); await TAPS9(['drums']); doUndo(); await WT(700); return { n, bad, undo:[one, WHO9()] }; };
  const bkPad = await page.evaluate(BACK9), bkFone = await fone9.evaluate(BACK9);
  check('a table laid out again is joined up as it was: after each of thirty-six pairs of taps on the first table, on a tablet and on a phone, putting the table away and opening it from its own saved picture leaves every block playing through what it played through; and Waterphone, Drums and one Undo on a tablet is the table as it was after the waterphone, the beat still going through its filter or echo (one tablet table in eight came back with a sound off its effect)',
    [bkPad, bkFone].every(r=>r.n>=30 && !r.bad.length && r.undo[0]===r.undo[1]), { tablet:{ n:bkPad.n, bad:bkPad.bad.slice(0,3), undo:bkPad.undo }, phone:{ n:bkFone.n, bad:bkFone.bad.slice(0,3), undo:bkFone.undo } });
  const held9 = await page.evaluate(async()=>{ await EMPTY9(); const o=spawn('osc', CX-LINK()*0.9, CY+TABLE_R*0.05), f=spawn('filter', CX-LINK()*0.9+LINK()*0.95, CY+TABLE_R*0.05); growSet(); computePatch(); const joined=o.hop===f.id; o.x-=LINK()*0.1; computePatch(); const holds=o.hop===f.id && dist(o,f) > LINK(); const who=WHO9(); await OPENAGAIN9(); const out={ joined, holds, who, back:WHO9(), kept:/"hp":/.test(JSON.stringify(sceneJSON())) }; await EMPTY9(); return out; });
  check('a line that holds only because it was there already (its block drawn a little out of reach by a hand) is kept with the table too', held9.joined && held9.holds && held9.who===held9.back && held9.kept, held9);

  // ---- F2 a block let go at the edge never slides in on top of another; a tune block keeps room for its open steps (seats-2, seats-6) -----------------------------------
  const ONTO9 = async cases=>{ const out=[]; for(const [t, deg] of cases){ await EMPTY9(); const a=deg*Math.PI/180, c=Math.cos(a), s=Math.sin(a), o=spawn(t, CX-c*TABLE_R*0.3, CY-s*TABLE_R*0.3), q=spawn('reverb', CX, CY); growSet(); const r=TABLE_R-R_BODY()-3, need=2*R_BODY()+15, tx=CX+c*r, ty=CY+s*r; q.x=tx-c*need; q.y=ty-s*need; computePatch(); await WT(300);
      const pts=[]; for(let i=0;i<=12;i++) pts.push([o.x+(tx-o.x)*i/12, o.y+(ty-o.y)*i/12]); await DRAG(73, pts); await WT(600); o.openT=performance.now(); await WT(900);
      const R=t==='seq' ? seqOpenR(o) : hitOf(t)-ARC_SLOP(); out.push({ t, deg, apart:Math.round(dist(o,q)), bodies:Math.round(2*R_BODY()), rings:Math.round(outerR(t)+outerR('reverb')), slid:Math.round(Math.hypot(o.x-tx, o.y-ty)), open:Math.round(R), off:Math.round(Math.max(0, R-o.x, R-o.y, o.x+R-W, o.y+R-H)) }); } await EMPTY9(); return out; };
  const onFone = await fone9.evaluate(ONTO9, [['seq',180],['seq',0],['delay',90],['delay',-90]]), onPad = await page.evaluate(ONTO9, [['seq',180],['seq',0],['delay',90],['delay',-90]]);
  check('a block let go at the edge of the glass comes to rest on clear glass and on nobody: with another block standing just inside that place, a tune block at the left and right of a phone and of a tablet and an echo at the foot and the head end clear of it, body from body (they slid in on top of it and buried it, 9 px from centre to centre). A tune block at the side of a phone leaves room for its steps to open: not one of them is off the glass (30 px were)',
    [...onFone, ...onPad].every(r=>r.apart>=r.bodies) && [...onFone, ...onPad].some(r=>r.slid>10) && onFone.filter(r=>r.t==='seq').every(r=>r.off===0 && r.open>=95), { phone:onFone, tablet:onPad });

  // ---- F3 a seat is found before anybody can wait for it (seats-3) ------------------------------------------------------------------------------------------------------
  const FAST9 = async lists=>{ const out=[]; for(const [first, list, next] of lists){ if(first) QFIRST9(); else await EMPTY9(); list.forEach(QUICK9); AUD.length=0; await WT(200); let best=1e9; for(let i=0;i<5;i++){ const t0=performance.now(); seatAt(next, null); best=Math.min(best, performance.now()-t0); } out.push({ n:objects.length, next, ms:Math.round(best) }); } await EMPTY9(); return out; };
  const LISTS9 = [[true,['harp','sampler','osc','reverb','dist','vox','sampler'],'filter'], [true,['drums','filter','rec','lfo','sampler'],'dist'], [false,['osc','filter','delay','reverb','dist','seq','lfo','sampler','rec'],'crush']];
  const fsPad = await page.evaluate(FAST9, LISTS9), fsFone = await fone9.evaluate(FAST9, LISTS9);
  check('a seat on a crowded table is found in under 150 ms of this machine\'s time, room made or tap refused, on a tablet with nine to fourteen blocks and on a phone (the picture and the sound wait for it: it took up to 350)', [...fsPad, ...fsFone].every(r=>r.ms<150 && r.n>=8), { tablet:fsPad, phone:fsFone });

  // ---- F4 the new block lands on the sound it was seated for (seats-4); the planets give way (seats-5) --------------------------------------------------------------------
  const race9 = { tablet:await page.evaluate(async()=>{ await FIRST9(); await TAPS9(['theremin','osc','euclid','master','theremin','mic']); const mic=objects.find(o=>o.type==='mic'), was=new Map(objects.map(o=>[o.id,o.hop])), [f]=await TAPS9(['filter']); return { landed:!!f, asks:f && wants(f), others:objects.filter(o=>was.has(o.id) && o.hop!==was.get(o.id) && o.hop!==f.id).map(o=>o.type).join(), who:WHO9() }; }),
    phone:await fone9.evaluate(async()=>{ await FIRST9(); await TAPS9(['harp','dist','song','sampler']); const was=new Map(objects.map(o=>[o.id,o.hop])), [f]=await TAPS9(['reverb']); return { landed:!!f, asks:f && wants(f), others:objects.filter(o=>was.has(o.id) && o.hop!==was.get(o.id) && o.hop!==f.id).map(o=>o.type).join(), who:WHO9() }; }) };
  /* and while it is in the air, with the others on their way to their new places, nobody's line has changed */
  const air9 = await page.evaluate(async()=>{ const bad=[]; let moved=0; for(const list of [['drums','osc','filter','seq'],['osc','filter','delay','reverb','dist'],['theremin','osc','sampler','filter','reverb']]){ await EMPTY9(); await TAPS9(list.slice(0,-1)); const at=objects.map(o=>[o,o.x,o.y,o.hop]), t=list[list.length-1], o=trayTap(document.querySelector('.spawn[data-type="'+t+'"]')); if(!o) continue; computePatch(); if(at.some(([q,x,y])=>Math.hypot(q.x-x,q.y-y)>1)) moved++; for(const [q,,,h] of at) if(o.fly && q.hop!==h) bad.push(t+':'+q.type); await LAND9(); if(wants(o)) bad.push(t+' idle'); } await EMPTY9(); return { bad, moved }; });
  check('when the table makes room, the new block lands working on the sound it was seated for and nobody else\'s line has changed: a filter tapped seventh onto a tablet\'s first table and a room tapped fifth onto a phone\'s, the two tables where a neighbour took the sound while it was still in the air. While a block is flying in and the others move over, every line stays where it was',
    Object.values(race9).every(r=>r.landed && !r.asks && !r.others) && !air9.bad.length && air9.moved>0, { race9, air9 });
  const plan9 = await page.evaluate(async()=>{ const out=[]; for(const [a,b] of [['sampler','seq'],['harp','seq'],['theremin','marbles'],['drums','seq']]){ QFIRST9(); QUICK9(a); QUICK9('spheres'); const up=spheres.on, n=objects.length, o=QUICK9(b); await WT(60); out.push({ a, b, up, landed:!!o, away:!spheres.on && !objects.some(q=>q.type==='spheres'), n:[n, objects.length] }); } await EMPTY9(); return out; });
  check('with the planets out, the next block tapped puts them away and lands, room or no room: loops, planets, tune and three more on a tablet\'s first table (the button shook and the planets stayed, though the same tap landed once they were gone)', plan9.every(r=>r.up && r.landed && r.away && r.n[1]===r.n[0]), plan9);

  // ---- F5 a take or a sound of her own, pitched by its ring: on the beat, whole, and with no hole in it while it turns (product-11, loops-1, loops-2) --------------------------
  const own9 = await page.evaluate(async()=>{ await EMPTY9(); const sr=audio.ctx.sampleRate, bar=16*stepDur(), n=Math.round(bar*sr), b=audio.ctx.createBuffer(1, n, sr), d=b.getChannelData(0), out={ rows:[] }; for(let i=0;i<n;i++){ const t=(i/sr)%(bar/4); d[i]=0.8*Math.exp(-t*120)*Math.sin(TAU*660*t); }   // a click on each beat
    addImport('CLICKS9', b, 4); const o=spawn('sampler', CX, CY-TABLE_R*0.4); setOption(o, LOOPS.indexOf('CLICKS9')); growSet(); computePatch(); await WT(300);
    for(const st of [0,12,7,3,-7,-12]){ o.angle=Math.min(TURN_MAX, (st+12)/24*TAU); applyParams(o); const t=LINE9(1, 0.5), a=await TAPE9(o.amp, t-0.1, 2*bar+0.1), beats=[];
      for(let k=0;k<8;k++){ const c=(0.1+k*bar/4)*sr; let pk=0; for(let i=Math.round(c-0.09*sr);i<c+0.12*sr && i<a.length;i++) if(i>=0) pk=Math.max(pk, Math.abs(a[i])); let on=Math.round(c-0.09*sr); while(on<a.length && Math.abs(a[Math.max(0,on)]||0) < pk*0.3) on++; beats.push([+((on-c)/sr*1000).toFixed(1), +pk.toFixed(2)]); }
      out.rows.push({ st, late:beats.map(q=>q[0]), peaks:beats.map(q=>q[1]) }); }
    const mid=Math.min(...out.rows[0].peaks); out.worst=Math.max(...out.rows.flatMap(r=>r.late.map(Math.abs))); out.quietest=+(Math.min(...out.rows.flatMap(r=>r.peaks))/mid).toFixed(2); destroyObject(o); LOOPS.splice(LOOPS.indexOf('CLICKS9'), 1); delete audio.buffers.CLICKS9;
    /* a held chord, recorded, and its ring swept while it plays: ten milliseconds at a time, is there sound? */
    const ch=spawn('sampler', CX-TABLE_R*0.45, CY), rc=spawn('rec', CX, CY-TABLE_R*0.5); setOption(ch, 4); setOption(rc, 0); growSet(); computePatch(); await WT(500); armRec(rc); for(let i=0;i<150 && rc.recState!=='play';i++) await WT(60); destroyObject(ch); computePatch(); await WT(500);
    const t1=LINE9(1, 0.4), tape=TAPE9(rc.amp, t1, bar*0.92); await AT(t1+bar*0.2); const seq=[2,4,6,8,10,12,9,6,3,0,-4,-8,-12,-6,0]; let turns=0; for(const st of seq){ if(audio.ctx.currentTime > t1+bar*0.75) break; rc.angle=Math.min(TURN_MAX, (st+12)/24*TAU); applyParams(rc); turns++; await WT(60); }
    const a=await tape, w=Math.round(sr*0.01); let silent=0, looked=0; for(let i=Math.round(bar*0.2*sr); i+w<bar*0.75*sr; i+=w){ looked++; if(RMS9(a,i,i+w) < 0.002) silent++; } out.turn={ turns, looked, silent, level:+(20*Math.log10(RMS9(a, bar*0.2*sr, bar*0.75*sr)+1e-9)).toFixed(1) }; await EMPTY9(); return out; });
  check('a sound of her own keeps its beat at any pitch: a bar with a click on each beat, its ring turned to +12, +7, +3, -7 and -12, has every click within 4 ms of its beat, the first of each bar with the rest, and none under two thirds as loud as with the ring in the middle (the first click of every bar was lost, and the others came up to 73 ms early)', own9.worst<=4 && own9.quietest>=0.66, { worst:own9.worst, quietest:own9.quietest, rows:own9.rows });
  check('the ring of a take is heard as it is turned: a chord recorded by a record block, its ring swept up and down an octave while it plays, has sound in every hundredth of a second of the turn (a quarter of the turn was silence)', own9.turn.turns>=6 && own9.turn.silent===0 && own9.turn.level>-45, own9.turn);

  // ---- F6 a take comes round in step with the loops it was recorded over, whichever bar it began on (loops-5) ------------------------------------------------------------------
  const odd9 = await page.evaluate(async()=>{ const out=[]; for(const off of [1, 0]){ await EMPTY9(); const o=spawn('sampler', CX-TABLE_R*0.45, CY), rc=spawn('rec', CX, CY-TABLE_R*0.5); setOption(o, 3); setOption(rc, 1); growSet(); computePatch(); await WT(500);
      const bl=16*stepDur(), t=LINE9(2, 0.7, off); await AT(t-bl*0.5); armRec(rc); const began=Math.round((rc.recFrom-transport.anchor)/bl)%2; for(let i=0;i<200 && rc.recState!=='play';i++) await WT(60); await WT(300);
      const t2=LINE9(2, 0.5), [live, take]=await Promise.all([TAPE9(o.amp, t2, 2*bl), TAPE9(rc.amp, t2, 2*bl)]), n=live.length>>1, sl=Math.round(0.02*audio.ctx.sampleRate), best=(a,b)=>{ let m=-1; for(let s=0;s<sl;s+=8) m=Math.max(m, SAME9(a.subarray(0, a.length-sl), b.subarray(s, b.length-sl+s))); return m; };   // (a take plays a few ms behind: the compressor it was recorded after looks ahead)
      out.push({ began, first:best(live.subarray(0,n), take.subarray(0,n)), second:best(live.subarray(n), take.subarray(n)), crossed:best(live.subarray(0,n), take.subarray(n)), ph:rc.ownLoop.ph }); } await EMPTY9(); return out; });
  check('a two-bar take plays back in step with the bass it was recorded from whichever bar it was begun on: begun on the second of the bass\'s two bars or on the first, each bar of the take is the bar the bass is playing (begun on the second, the two came back the wrong way round)', odd9[0].began===1 && odd9[1].began===0 && odd9.every(r=>r.first>0.9 && r.second>0.9 && r.crossed<0.7), odd9);

  // ---- F7 a loop is not started again for a tremble, nor with a click; the steps block beside it (loops-3, 4, 6, 7, 8, 9) ----------------------------------------------------------
  const calm9 = await page.evaluate(async()=>{ await EMPTY9(); const out={}, o=spawn('sampler', CX, CY-TABLE_R*0.4); setOption(o, 3); growSet(); computePatch(); for(let i=0;i<60 && !o.playing;i++) await WT(40); const n=loopSpan(o); let cues=0; const ln=loopNow; window.loopNow=q=>{ cues++; return ln(q); };
    const shake=(q, half, deg)=>{ let ch=0, v=null; const read=()=>q===o ? loopTune(o) : loopShift(o); q.angle=half; applyParams(q); v=read(); cues=0; let sd=7; for(let i=0;i<150;i++){ sd=(Math.imul(sd,1664525)+1013904223)>>>0; q.angle=half+(sd/4294967296*2-1)*deg*Math.PI/180; applyParams(q); if(read()!==v){ ch++; v=read(); } } return { changes:ch, cues }; };
    out.loop=shake(o, (n+1.5)/(2*n)*TAU, 1.5); setOption(o, 1); out.beat=shake(o, (7+1.5)/14*TAU, 1.5); out.turns=[0,1,2,3].map(k=>{ o.angle=(7+k)/14*TAU; applyParams(o); return loopTune(o); }).join(); o.angle=TAU/2; applyParams(o);
    const st=spawn('steps', o.x+CTL_LINK()*0.7, o.y); computePatch(); out.steps=shake(st, (5.5/15)*TAU, 1.5); window.loopNow=ln;
    /* beside a loop the block says what it does and nothing else: no face, no dots to step, no rate */
    st.angle=(4/15)*TAU; applyParams(st); const f0=st.option; stepFace(st, 1); cycleOption(st, 1); out.says={ l:readout0(st), arc:valueOf(st,'arc'), face:st.option-f0, tune:'' };
    /* it goes: the bar is back at its top at once, not at the end of the round */
    for(let i=0;i<80 && !(o.playing && o.ringSh===5);i++) await WT(30); const was=o.ringSh; destroyObject(st); computePatch(); out.gone={ was, now:o.ringSh, at:+(o.playAt-audio.ctx.currentTime).toFixed(3) };
    const sp=spawn('steps', CX, CY+TABLE_R*0.5), q=spawn('seq', CX+CTL_LINK()*0.6, CY+TABLE_R*0.5); computePatch(); out.says.tune=readout0(sp).join(' / '); out.faceOnTune=(()=>{ const f=sp.option; stepFace(sp, 1); return sp.option-f; })(); await EMPTY9();
    /* a table kept with the old rings, and a scene block's picture of it */
    loadSceneFrom({ v:6, bpm:state.bpm, key:state.key, scaleIdx:state.scaleIdx, objects:[{ type:'sampler', nx:0, ny:-0.4, angle:1, arc:0.8, option:3 }, { type:'rec', nx:0.4, ny:0, angle:2, arc:0.8, option:1 }, { type:'scene', nx:-0.4, ny:0.2, angle:0, arc:0, option:0, slots:[{ 0:{ angle:1, arc:0.8, option:3, muted:false }, 1:{ angle:2, arc:0.8, option:1, muted:false } }] }] }); computePatch();
    const sc=objects.find(z=>z.type==='scene'); sc.angle=TURN_MAX; sceneMorph(sc); sceneTick(sc, 1); out.old=objects.filter(z=>z.type!=='scene').map(z=>loopTune(z)).join(); CLR();
    /* hats: where the hiss lies, on average, at three places of the ring */
    const cen=t=>{ const a=loopGen('HATS', t).buffer.getChannelData(0), N=1024, re=new Float32Array(N), im=new Float32Array(N); let num=0, den=0; for(let e=0;e<16;e++){ const at=Math.round(e*a.length/16)+8; for(let i=0;i<N;i++){ re[i]=a[at+i]||0; im[i]=0; } fftRadix(re, im); for(let k=1;k<N/2;k++){ const p=re[k]*re[k]+im[k]*im[k]; num+=p*k; den+=p; } } return Math.round(num/den*audio.ctx.sampleRate/N); }; out.hats=[cen(-7), cen(0), cen(3), cen(7)]; await EMPTY9(); return out; });
  check('a loop whose ring rests between two places stays on one: with a ring on the very boundary trembling by a degree and a half either way, as a printed block\'s does from one camera picture to the next, a hundred and fifty times over, a bass and a beat do not change their note once and a steps block does not move the bar (they changed thirty times in five seconds, and each change started the loop again). Turned from mark to mark it still takes every one',
    [calm9.loop, calm9.beat, calm9.steps].every(r=>r.changes===0 && r.cues===0) && calm9.turns==='0,1,2,3', calm9);
  check('beside a loop the steps block says only what it does: "Steps", "from step 6", with no face, no rate, and nothing for a tap to turn; beside a tune block it has its faces again. Taken away, the loop\'s bar starts at the top again at once (it waited for the end of the round)',
    calm9.says.l.join(' / ')==='Steps / from step 6' && calm9.says.arc==='' && calm9.says.face===0 && /Steps · forward/.test(calm9.says.tune) && calm9.faceOnTune===1 && calm9.gone.was===5 && calm9.gone.now===0 && calm9.gone.at<0.1, { says:calm9.says, gone:calm9.gone });
  check('a scene block in a table kept before the ring was the pitch brings its loops back as they are written (it sent every one to whatever its old ring pointed at)', calm9.old==='0,0', calm9.old);
  check('hats tuned up are higher, not only shorter: the middle of their hiss climbs from seven down, to the middle, to three up, to seven up', calm9.hats[0]*1.05<calm9.hats[1] && calm9.hats[1]+300<calm9.hats[2] && calm9.hats[2]<calm9.hats[3], calm9.hats);
  const click9 = await page.evaluate(async()=>{ await EMPTY9(); const sr=audio.ctx.sampleRate, o=spawn('sampler', CX, CY-TABLE_R*0.4); setOption(o, 4); growSet(); computePatch(); await WT(700); const n=loopSpan(o), jump=(a,i,j)=>{ let m=0; for(let k=Math.max(1,i|0);k<Math.min(a.length,j|0);k++) m=Math.max(m, Math.abs(a[k]-a[k-1])); return m; }, rows=[];
    for(const k of [1,-2,3,-1,2,0]){ const t=LINE9(1, 0.3), bl=16*stepDur(), tape=TAPE9(o.amp, t, bl*0.8); await AT(t+bl*0.4); o.angle=(n+k)/(2*n)*TAU; applyParams(o); const at=o.playAt-t, a=await tape; rows.push([jump(a, (at-0.004)*sr, (at+0.02)*sr), Math.max(jump(a, (at-0.2)*sr, (at-0.01)*sr), jump(a, (at+0.03)*sr, (at+0.2)*sr))].map(v=>+v.toFixed(4))); } await EMPTY9(); return rows; });
  check('a notch of the ring on a held chord does not click: over six turns in the middle of a bar no step from one sample to the next, while one loop gives way to the other, is more than twice the loop\'s own largest (it was up to twelve times)', click9.every(([a,b])=>b>0.001 && a<=b*2), click9);

  // ---- F8 everything she sang is in the take, on a busy tablet too (voice-1) --------------------------------------------------------------------------------------------------------
  const tail9 = await page.evaluate(async()=>{ await EMPTY9(); MIC9(); const o=spawn('vox', CX, CY-TABLE_R*0.4), out=[]; growSet(); computePatch(); await WT(500); FINGER('pointerdown',81,o.x,o.y); await WT(900); FINGER('pointerup',81,o.x,o.y); await KEPT(o); await WT(600);
    for(const busy of [0, 300, 700]){ const id=o.voxId; FINGER('pointerdown',81,o.x,o.y); while(!o.voxRec) await WT(10); const rec=o.voxRec; await WT(1300-busy); const t0=performance.now(); while(performance.now()-t0<busy); FINGER('pointerup',81,o.x,o.y); const held=rec.end-rec.from, st=o.voxState; await KEPT(o); out.push({ busy, held:+held.toFixed(2), kept:+o.vox.dur.toFixed(2), fresh:o.voxId!==id, st, msg:o.voxMsg }); await WT(900); }
    /* the whole hold spent in the queue: nothing had reached the page when the finger lifted */
    { const id=o.voxId; FINGER('pointerdown',81,o.x,o.y); while(!o.voxRec) await WT(5); const rec=o.voxRec, t0=performance.now(); while(performance.now()-t0<900); const got=rec.blocks.length; FINGER('pointerup',81,o.x,o.y); const held=rec.end-rec.from, said=o.voxMsg; await KEPT(o); out.push({ busy:'all', got, held:+held.toFixed(2), kept:+o.vox.dur.toFixed(2), fresh:o.voxId!==id, st:'keep', msg:said+o.voxMsg }); }
    await EMPTY9(); return out; });
  check('everything she sang while the ring was filling is in the take: held on a steady note with the page idle, with the page busy for the last 300 and 700 ms of the hold, and with it busy for the whole of it (so that nothing had reached the page when the finger lifted), the take is as long as the hold to within 60 ms, and the block never says it heard nothing (a fifth of a second was thrown away every time, and on a busy tablet the whole take)',
    tail9.every(r=>r.fresh && Math.abs(r.held-r.kept)<=0.06 && r.st==='keep' && !r.msg) && tail9[0].held>1.2, tail9);

  // ---- F9 a block that asks for something is not written over its neighbour (voice-3) -------------------------------------------------------------------------------------------------
  const ASK9 = async()=>{ const out=[]; for(const list of [['drums','vox'],['drums','harp','vox']]){ await FIRST9(); const os=await TAPS9(list), v=os[os.length-1]; await WT(2600); const L=v.lab; out.push({ list:list.join(), l1:L.l1, l2:L.l2.join(' '), why:L.why, over:objects.filter(q=>q!==v && Math.hypot(q.x-Math.max(L.x,Math.min(L.x+L.w,q.x)), q.y-Math.max(L.y,Math.min(L.y+L.h,q.y))) < ringsR(q)-1).map(q=>q.type).join(), hid:!!L.hid }); } await EMPTY9(); return out; };
  const askLand = await land9.evaluate(ASK9), askFone = await fone9.evaluate(ASK9);
  check('"Hold my middle and sing" stands on clear glass: on a phone held sideways and upright, my voice tapped after the drums, and after the drums and the harp, has its words on nobody\'s rings (on a phone on its side they lay across the top of Loops, as if Loops were asking)', [...askLand, ...askFone].every(r=>r.l2==='Hold my middle and sing' && !r.hid && r.over==='' && !/b/.test(r.why)), { sideways:askLand, upright:askFone });

  // ---- F10 a hushed table rests under reduced motion from the start (motion-9, words-1) ---------------------------------------------------------------------------------------------------
  const calmNew = await open({ width:390, height:844 }, PHONE9, { context:{ reducedMotion:'reduce' } });
  const calm = await calmNew.evaluate(async()=>{ const out={ n:objects.length, reduced:REDUCED }; hushSet(true); let ms=0; while(!REST.on && ms<9000){ await WT(250); ms+=250; } out.rests=REST.on; out.after=ms; out.pops=objects.filter(o=>o.pops).length; const a={ raf:REST.raf, drawn:REST.drawn }; await WT(3000); out.rate=+((REST.drawn-a.drawn)/Math.max(1, REST.raf-a.raf)).toFixed(2); return out; });
  await calmNew.context().close();
  check('with reduced motion on when the page is opened, the first table rests once it is hushed: one frame in three is drawn (every block was still marked as popping in, which under reduced motion is never drawn and so never ended, and every frame was drawn for good)', calm.n>=4 && calm.reduced && calm.rests && calm.pops===0 && calm.rate<=0.5, calm);

  // ---- F11 words: the cards can be had, tiles say a name once, the help and the manuals are true (words-2, 3, 4, 6; product-10; loops-10) -----------------------------------------------------
  await desk9.evaluate(()=>popOpen('sheet')); await desk9.waitForTimeout(400); if(await desk9.evaluate(()=>$('realBody').hidden)){ await desk9.click('#realHead'); await desk9.waitForTimeout(300); }
  const [dl9] = await Promise.all([desk9.waitForEvent('download', { timeout:8000 }), desk9.click('#cardChip')]), cards9 = fs.readFileSync(await dl9.path(), 'utf8'); await desk9.evaluate(()=>popClose());
  check('the block cards the help speaks of can be had from the page: under Markers, "Get the cards" saves the cards sheet, the one in the repo (Markers saved the marker sheet only, and nothing saved the cards)', dl9.suggestedFilename()==='lumatable-cards.html' && cards9===file9('cards.html') && await page.evaluate(()=>/Get the cards/.test(document.querySelector('#hint .page[data-page="grown"]').textContent)), { name:dl9.suggestedFilename(), length:cards9.length });
  const tiles9 = [...paper9.sheet52.matchAll(/letter-spacing="0\.12"[^>]*>([^<]+)<\/text>/g)].map(m=>m[1]);
  check('a printed tile says a name once: "Harp", not "Harp · harp" (Harp, Room, Ring and Stems said it twice)', tiles9.length>150 && tiles9.includes('Harp') && tiles9.includes('Room') && !tiles9.some(t=>{ const [a,b]=t.toLowerCase().split(' · '); return a===b; }), { tiles:tiles9.length, twice:tiles9.filter(t=>{ const [a,b]=t.toLowerCase().split(' · '); return a===b; }) });
  const doc9 = f=>fs.readFileSync(path.join(ROOT,f),'utf8').replace(/\s+/g,' '), stale9 = [['docs/05-feature-parity.md',/ring shifts where the loop starts|"Dirt" object|\*walk\*|except the tempo block/],['docs/10-blocks.md',/where a loop starts, a sequencer|takes eleven again|a fourth has no room/],['docs/04-hardware-build.md',/where a loop starts, a sequencer/],['docs/09-song.md',/turn its ring\)|sits in the main tray/],['docs/07-advanced.md',/fourteen blocks|fifteen further|four patterns|Four snapshots|slider moves the reference|second face retunes/],['README.md',/fifteen further blocks/],['hardware/README.md',/four waveforms|patterns A–D|snapshots A–D|scene puck|own section on the marker/],['tests/README.md',/advanced pucks|pucks on a mic|pucks beside/]].filter(([f,re])=>re.test(doc9(f))).map(([f])=>f);
  const say9 = await page.evaluate(()=>{ const t=document.querySelector('#hint .page[data-page="grown"]').textContent.replace(/\s+/g,' '); return { sample:/my voice is sample/.test(t), air:!/send, air knob/.test(t) && /air knob, which is on the Play shelf/.test(t), head:!/stay at the top of every screen/.test(t), mine:[NAMES.vox.simple, NAMES.vox.synth].join() }; });
  check('the manuals and the help say what is so: no sentence is left that puts a loop\'s start on its own ring, counts fourteen or fifteen blocks where there are more, gives a tune four patterns or a scene four pictures, or calls a block a puck, "Dirt" or *walk*; the names list has my voice as sample in both the help and the blocks manual, the air knob is on the Play shelf, and the header is "on every screen", not at the top of each', !stale9.length && say9.sample && say9.air && say9.head && say9.mine==='my voice,sample' && /\| my voice \| sample \|/.test(doc9('docs/10-blocks.md')), { stale:stale9, help:say9 });

  // ================= the sealing step =================
  const HS = ()=>{
    /* a take given to a record block, so many bars long: a click on every beat, and under the clicks a held note that is another note in each bar (which bar is sounding can then be heard) */
    window.BED9=k=>160+50*(k%8);
    window.GIVE9=(o, bars, bed)=>{ const sr=audio.ctx.sampleRate, bl=16*stepDur(), n=Math.round(bars*bl*sr), b=audio.ctx.createBuffer(1,n,sr), d=b.getChannelData(0), bt=bl/4*sr, bn=bl*sr;
      for(let i=0;i<n;i++){ const t=(i%bt)/sr, k=Math.floor(i/bn); d[i]=0.6*Math.exp(-t*120)*Math.sin(TAU*660*t)+(bed===false ? 0 : 0.12*Math.sin(TAU*BED9(k)*i/sr)); }
      o.ownLoop={ beats:bars*4, buffer:b, ph:0 }; o.recState='play'; o.option=Math.round(Math.log2(bars)); const L={ id:soundId('r'), sr, beats:bars*4, ph:0, entry:o.ownLoop }; LOOP_BANK.set(L.id, L); o.loopId=L.id; return L; };
    window.TURN9=(o, st)=>{ o.angle=Math.min(TURN_MAX, (st+12)/24*TAU); const t0=performance.now(); applyParams(o); return performance.now()-t0; };
    window.PART9=(a, f, i, j)=>{ const sr=audio.ctx.sampleRate; i=Math.max(0, i|0); j=Math.min(a.length, j|0); let x=0, y=0; const N=j-i; for(let k=0;k<N;k++){ const w=0.5-0.5*Math.cos(TAU*k/N), p=TAU*f*k/sr; x+=a[i+k]*w*Math.cos(p); y+=a[i+k]*w*Math.sin(p); } return Math.hypot(x,y)/Math.max(1,N); };
    /* the clicks in a tape: where the sound leaps over a tenth, after a quiet moment */
    window.HITS9=(a, thr)=>{ const sr=audio.ctx.sampleRate, w=Math.round(sr*0.001), out=[]; let armed=true, quiet=0; thr=thr||0.2; for(let i=0;i+w<a.length;i+=w){ let p=0; for(let j=i;j<i+w;j++){ const v=Math.abs(a[j]); if(v>p) p=v; }
        if(armed && p>thr){ let k=i; while(k<i+w && Math.abs(a[k])<thr) k++; let pk=0; for(let j=k;j<Math.min(a.length,k+Math.round(sr*0.01));j++) pk=Math.max(pk,Math.abs(a[j])); out.push({ t:k/sr, pk }); armed=false; quiet=0; } else if(!armed){ if(p<thr/2){ if(++quiet>=4) armed=true; } else quiet=0; } } return out; };
    window.BPM9=async v=>{ if(state.bpm!==v){ setBpm(v); await WT(450); } };
    window.INK=window.INK||((which,x,y,r,test)=>{ const ctx=which==='words' ? wg : scene.getContext('2d'), k=which==='words' ? WDPR : DPR, d=ctx.getImageData(Math.round((x-r)*k), Math.round((y-r)*k), Math.max(1,Math.round(2*r*k)), Math.max(1,Math.round(2*r*k))).data; let n=0; for(let i=0;i<d.length;i+=4) if(test(d[i],d[i+1],d[i+2],d[i+3])) n++; return n; });
  };
  const HI9 = ()=>{ window.HI9=a=>{ const sr=audio.ctx.sampleRate, N=4096, re=new Float32Array(N), im=new Float32Array(N), mag=new Float64Array(N/2);   // the share of what is heard that lies above 1 kHz (the suite's own measure)
      const fft=(re,im)=>{ const n=re.length; for(let i=1,j=0;i<n;i++){ let bit=n>>1; for(;j&bit;bit>>=1) j^=bit; j^=bit; if(i<j){ let t=re[i]; re[i]=re[j]; re[j]=t; t=im[i]; im[i]=im[j]; im[j]=t; } }
        for(let len=2;len<=n;len<<=1){ const ang=-2*Math.PI/len, wr=Math.cos(ang), wi=Math.sin(ang); for(let i=0;i<n;i+=len){ let cr=1, ci=0; for(let k=0;k<len/2;k++){ const ur=re[i+k], ui=im[i+k], vr=re[i+k+len/2]*cr-im[i+k+len/2]*ci, vi=re[i+k+len/2]*ci+im[i+k+len/2]*cr; re[i+k]=ur+vr; im[i+k]=ui+vi; re[i+k+len/2]=ur-vr; im[i+k+len/2]=ui-vi; const t=cr*wr-ci*wi; ci=cr*wi+ci*wr; cr=t; } } } };
      for(let o=0;o+N<=a.length;o+=N/2){ for(let i=0;i<N;i++){ re[i]=a[o+i]*(0.5-0.5*Math.cos(2*Math.PI*i/(N-1))); im[i]=0; } fft(re,im); for(let i=0;i<N/2;i++) mag[i]+=re[i]*re[i]+im[i]*im[i]; }
      let tot=0, hi=0, low=0, sub=0; for(let i=1;i<N/2;i++){ const f=i*sr/N, e=mag[i]; tot+=e; if(f>=1000) hi+=e; if(f>=150 && f<400) low+=e; if(f<120) sub+=e; } let ss=0; for(let i=0;i<a.length;i++) ss+=a[i]*a[i];
      const db=10*Math.log10(Math.max(1e-12, ss/Math.max(1,a.length))); return { hi:+(100*hi/(tot||1)).toFixed(1), low:+(100*low/(tot||1)).toFixed(1), sub:+(100*sub/(tot||1)).toFixed(1), lowDb:+(db+10*Math.log10(Math.max(1e-12, low/(tot||1)))).toFixed(1) }; };
    /* the first table laid so far into a bar of the loops' two-bar round; the share above 1 kHz of the first whole bar after that and of the same bar of the round two bars on */
    window.FIRST9=async(bar, how)=>{ const bl=16*stepDur(), top=LINE9(2, 0.3, bar); await AT(top+bl*0.35); if(how) await how(); else { CLR(); demoScene(); computePatch(); growSet(); } const a=await TAPE9(audio.outEnd, top+bl, 3*bl), n=Math.round(bl*audio.ctx.sampleRate); return { first:HI9(a.subarray(0,n)).hi, later:HI9(a.subarray(2*n,3*n)).hi }; }; };
  for(const p of [page, fone9, land9, desk9]){ await p.evaluate(HS); await p.evaluate(HI9); }
  /* The pages a check is not looking at stand still while it listens. All five drew the whole time, without a graphics card, and took the cores from the one under test:
     a pitch that is in 0.16 s after the last notch on a page by itself was not in after a second and a half */
  for(const p of [fone9, land9, desk9]) await p.evaluate(()=>{ const real=window.requestAnimationFrame.bind(window); let held=null; window.requestAnimationFrame=f=>held ? (held.push(f), 0) : real(f); window.STILL9=on=>{ if(on) held=held||[]; else if(held){ const fs=held; held=null; fs.forEach(f=>real(f)); } }; });
  const still9 = async on=>{ for(const p of [fone9, land9, desk9]) await p.evaluate(on=>STILL9(on), on); await page.waitForTimeout(300); };
  await still9(true);

  // ---- S1 the ring of a long take does not stop the page, and the sound goes on in its bar while the new pitch is made (open-1, takes-1) ---------------------------------------
  const sLong = await page.evaluate(async()=>{ await EMPTY9(); const out={ rows:[] }, sr=audio.ctx.sampleRate;
    for(const [bpm, bars] of [[112,2],[60,16]]){ await BPM9(bpm); await EMPTY9(); const rc=spawn('rec', CX, CY-TABLE_R*0.5); GIVE9(rc, bars); growSet(); computePatch(); for(let i=0;i<80 && !rc.playing;i++) await WT(30); await WT(300);
      const bl=16*stepDur(), row={ bpm, bars, held:[], got:[] }, pg=typeof pitchGot==='function' ? pitchGot : null, ln=loopNow, log=[], cc=AudioBuffer.prototype.copyToChannel; if(pg) window.pitchGot=m=>{ const t0=performance.now(), r=pg(m); row.got.push(+(performance.now()-t0).toFixed(1)); return r; };
      AudioBuffer.prototype.copyToChannel=function(){ const t0=performance.now(), r=cc.apply(this, arguments); row.got.push(+(performance.now()-t0).toFixed(1)); return r; };   // (a pitch is taken in over several tasks: each piece of it is timed, and each change-over)
      window.loopNow=q=>{ const t0=performance.now(), r=ln(q); if(pg) row.got.push(+(performance.now()-t0).toFixed(1)); if(q===rc && rc.ringE) log.push([rc.playAt, rc.ringE.tu||0]); return r; };
      const t0=audio.ctx.currentTime+0.1, len=4.6, tape=TAPE9(rc.amp, t0, len); await AT(t0+0.25); log.push([t0-1, rc.ringE && rc.ringE.tu || 0]);
      const seq=[1,2,3,4,5,6,7,8,9,10,11,12,11,10,9,8,7,5,3,1,-1,-3,-5,-7]; for(const st of seq){ row.held.push(+TURN9(rc, st).toFixed(1)); await WT(110); }
      const last=audio.ctx.currentTime; await AT(last+1); row.says=loopTune(rc); row.sounds=rc.ringE ? rc.ringE.tu||0 : null; row.label=readout0(rc)[1];
      const a=await tape; window.loopNow=ln; if(pg) window.pitchGot=pg; AudioBuffer.prototype.copyToChannel=cc;
      /* never silent: a hundredth of a second at a time */
      const w=Math.round(sr*0.01); let silent=0; for(let i=Math.round(0.2*sr); i+w<a.length; i+=w) if(RMS9(a,i,i+w) < 0.01) silent++; row.silent=silent;
      /* on the beat: every click heard is within 6 ms of a beat of the table */
      const beat=bl/4, off=HITS9(a, 0.3).map(c=>{ const x=(t0+c.t-transport.anchor)/beat; return Math.abs(x-Math.round(x))*beat*1000; }); row.clicks=off.length; row.offBeat=+Math.max(0,...off).toFixed(1);   // (a click stands at 0.5 and the note under it at 0.1: the line between them is drawn at 0.3)
      /* in its bar: wherever one pitch sounded for a fifth of a second, the held note heard is the note of the bar the table is in */
      let looked=0, wrong=0; log.sort((p,q)=>p[0]-q[0]); for(let i=0;i<log.length;i++){ const from=Math.max(log[i][0]+0.03, t0+0.02), to=Math.min(i+1<log.length ? log[i+1][0] : 1e9, t0+len)-0.005, r=Math.pow(2, log[i][1]/12);
        for(let t=from; t+0.2<=to; t+=0.2){ const mid=t+0.1, x=(mid-transport.anchor)/bl, bar=((Math.floor(x)%bars)+bars)%bars; if(Math.abs(x-Math.round(x))*bl < 0.13) continue;   // (not across a bar line: two notes there)
          let best=-1, top=0; for(let k=0;k<8;k++){ const v=PART9(a, BED9(k)*r, (t-t0)*sr, (t-t0+0.2)*sr); if(v>top){ top=v; best=k; } } looked++; if(best!==bar%8) wrong++; } }
      row.looked=looked; row.wrongBar=wrong; row.worst=Math.max(...row.held); row.took=row.got.length ? Math.max(...row.got) : null; row.kept=rc.ownLoop.tuned ? rc.ownLoop.tuned.size : 0; out.rows.push(row); }
    await EMPTY9(); await BPM9(112); return out; });
  check('turning the ring of a long recording does not stop the page: a take of 2 bars at 112 BPM and one of 16 bars at 60 (a minute long), each turned through twenty-four places a ninth of a second apart: no turn holds the page for more than 25 ms, nor does taking the new pitch in (each notch of the long one held it for 0.7 s). Meanwhile the take is never silent, every click is on a beat, the note heard is the note of the bar the table is in, and a second after the last notch the pitch that sounds is the one the label names',
    sLong.rows.length===2 && sLong.rows.every(r=>r.worst<=25 && (r.took==null || r.took<=25) && r.silent===0 && r.clicks>=4 && r.offBeat<=6 && r.looked>=3 && r.wrongBar===0 && r.says===r.sounds && r.says===-7), sLong.rows.map(r=>({ bpm:r.bpm, bars:r.bars, heldMs:r.worst, tookInMs:r.took, silent:r.silent, clicks:r.clicks, offBeatMs:r.offBeat, barsLooked:r.looked, wrongBar:r.wrongBar, says:r.says, sounds:r.sounds, label:r.label, kept:r.kept })));
  const sUndo = await page.evaluate(async()=>{ await EMPTY9(); await BPM9(60); await EMPTY9(); const out={}, rcs=[0,1,2].map(i=>{ const o=spawn('rec', CX+(i-1)*TABLE_R*0.5, CY-TABLE_R*0.35); GIVE9(o, 16); return o; }), osc=spawn('osc', CX, CY+TABLE_R*0.5); growSet(); computePatch(); await WT(600);
    [5,6,7].forEach((st,i)=>TURN9(rcs[i], st)); for(let i=0;i<200 && !rcs.every(o=>o.ringE && o.ringE.tu===loopTune(o));i++) await WT(30); out.ready=rcs.map(o=>o.ringE ? o.ringE.tu : null); const was=rcs.map(o=>o.ringE);
    undoStack.length=0; undoArm(99); osc.arc=0.3; applyParams(osc); undoSettle(99); out.steps=undoStack.length; await WT(200);
    const t0=performance.now(); sceneSwap(JSON.parse(undoStack.pop())); out.ms=+(performance.now()-t0).toFixed(1); const now=objects.filter(o=>o.type==='rec');
    out.same=now.length===3 && now.every(o=>was.some(e=>e && e.of===o.ownLoop && o.ownLoop.tuned && o.ownLoop.tuned.get(loopTune(o))===e)); for(let i=0;i<60 && !now.every(o=>o.playing);i++) await WT(30); out.sounding=now.map(o=>o.ringE ? o.ringE.tu : null); out.level=+((objects.find(o=>o.type==='osc')||{}).arc||0).toFixed(2);
    await EMPTY9(); await BPM9(112); return out; });
  check('an Undo of something else does not make the takes again: three takes of 16 bars resting at +5, +6 and +7, a tone\'s level changed and taken back: the table is laid out again in under 60 ms with each take handed the sound and the pitch it had, and all three play on at their pitches (they were all made again in one go, and the page stood still for a second)',
    sUndo.steps===1 && sUndo.ms<=60 && sUndo.same && sUndo.sounding.join()==='5,6,7' && sUndo.level!==0.3, sUndo);
  /* three long takes that come back with their rings off the middle and nothing of them sounding yet, as after a reload or from My tables: each needs its pitch made before it can play */
  const sMany = await page.evaluate(async()=>{ await EMPTY9(); await BPM9(60); await EMPTY9(); const out={}, ln=loopNow, sr=audio.ctx.sampleRate; let held=0; window.loopNow=q=>{ const t0=performance.now(), r=ln(q); held=Math.max(held, performance.now()-t0); return r; };
    const rcs=[0,1,2].map(i=>{ const o=spawn('rec', CX+(i-1)*TABLE_R*0.5, CY-TABLE_R*0.35); GIVE9(o, 16); o.angle=(12+5+i)/24*TAU; return o; }), t0=performance.now(); growSet(); computePatch();   // (written out within one task: the clock has not ticked since the first was put down)
    const at=[null,null,null]; for(let i=0;i<200 && at.some(v=>v==null);i++){ await WT(30); rcs.forEach((o,k)=>{ if(at[k]==null && o.playing && o.ringTu===5+k) at[k]=Math.round(performance.now()-t0); }); }
    window.loopNow=ln; out.playingAfterMs=at; out.heldMs=+held.toFixed(1); const from=audio.ctx.currentTime+0.1, tapes=await Promise.all(rcs.map(o=>TAPE9(o.amp, from, 0.3))); out.heard=tapes.map(a=>+RMS9(a, 0, a.length).toFixed(3)); out.pitches=rcs.map(o=>o.ringTu);
    await EMPTY9(); await BPM9(112); return out; });
  check('three long takes that come back off the middles of their rings with nothing sounding, as after a reload or from My tables, are each playing at their own pitch within four seconds, and no look at them holds the page for more than 25 ms (each asked for its pitch at every tick of the clock and the newest asking always won: none was ever finished, none ever played, and the takes were handed to the maker forty times a second; before that all three were made in one go on the page\'s own thread)',
    sMany.playingAfterMs.every(v=>v!=null && v<=4000) && sMany.heldMs<=25 && sMany.heard.every(v=>v>0.02) && sMany.pitches.join()==='5,6,7', sMany);

  // ---- S2 fast strokes pitched up are heard once (takes-2) ---------------------------------------------------------------------------------------------------------------------
  const sFast = await page.evaluate(async()=>{ await BPM9(120); await EMPTY9(); const sr=audio.ctx.sampleRate, bl=16*stepDur(), n=Math.round(bl*sr), b=audio.ctx.createBuffer(1,n,sr), d=b.getChannelData(0), st=bl/16*sr;
    for(let i=0;i<n;i++){ const t=(i%st)/sr; d[i]=0.6*Math.exp(-t*260)*Math.sin(TAU*660*t); }   // a click every sixteenth: 125 ms apart
    const rc=spawn('rec', CX, CY-TABLE_R*0.5); rc.ownLoop={ beats:4, buffer:b, ph:0 }; rc.recState='play'; rc.option=0; growSet(); computePatch(); for(let i=0;i<80 && !rc.playing;i++) await WT(30);
    const hear=async tu=>{ TURN9(rc, tu); await WT(700); const t=LINE9(1, 0.3), a=await TAPE9(rc.amp, t, bl); let pk=0; for(let i=0;i<a.length;i++) pk=Math.max(pk, Math.abs(a[i]));
      let strokes=0, late=0, between=0; for(let k=0;k<16;k++){ const c=k*st; let p=0, on=-1; for(let i=Math.max(0,Math.round(c-0.004*sr)); i<c+0.012*sr && i<a.length; i++){ const v=Math.abs(a[i]); if(v>p) p=v; if(on<0 && v>pk*0.3) on=i; }
          if(p>pk*0.5){ strokes++; late=Math.max(late, Math.abs(on-c)/sr*1000); } for(let i=Math.round(c+0.02*sr); i<c+st-0.004*sr && i<a.length; i++) between=Math.max(between, Math.abs(a[i])); }
      return { tu, strokes, late:+late.toFixed(1), between:+(between/pk).toFixed(2) }; };
    const rows=[]; for(const tu of [0,12,11,7,4]) rows.push(await hear(tu)); await EMPTY9(); await BPM9(112); return rows; });
  check('a take pitched up plays every stroke once: a click every 125 ms, with the ring in the middle and at +12, +11, +7 and +4: sixteen strokes in the bar, each within 4 ms of its place, and between one stroke and the next nothing above a tenth of a stroke (every click came again 38 to 80 ms later at two thirds of its level: thirty-one strokes of a hat became seventy-two)',
    sFast.length===5 && sFast.every(r=>r.strokes===16 && r.late<=4 && r.between<=0.1), sFast);

  // ---- S3 warp at double speed, at half speed and backwards plays every stroke whole (takes-4) -----------------------------------------------------------------------------------
  const sWarp = await page.evaluate(async()=>{ await BPM9(120); await EMPTY9(); const sr=audio.ctx.sampleRate, bl=16*stepDur(), rc=spawn('rec', CX-TABLE_R*0.3, CY); GIVE9(rc, 1, false); growSet(); computePatch(); for(let i=0;i<80 && !rc.playing;i++) await WT(30);
    const hear=async(due, bars)=>{ const t=LINE9(2, 0.3), a=await TAPE9(rc.amp, t-0.02, bars*bl+0.02), on=HITS9(a, 0.1); return { on, at:due.map(ms=>{ const c=0.02+ms/1000, h=on.find(q=>Math.abs(q.t-c)<0.03); return h ? [+((h.t-c)*1000).toFixed(1), +h.pk.toFixed(3)] : null; }) }; };
    const plain=await hear([0,500,1000,1500], 1), full=Math.max(...plain.at.map(q=>q ? q[1] : 0)), out={ full:+full.toFixed(3), plain:plain.on.length };
    const wp=spawn('warp', rc.x+CTL_LINK()*0.6, rc.y+10); wp.arc=0.3; growSet(); computePatch(); out.bossed=wp.hop===rc.id; out.grain=Math.round(warpGrain(wp)*1000);
    const face=async(f, due, bars)=>{ setOption(wp, f); computePatch(); await WT(150); const h=await hear(due, bars); return { heard:h.on.length, due:due.length, missing:h.at.filter(q=>!q).length, late:+Math.max(0,...h.at.filter(Boolean).map(q=>Math.abs(q[0]))).toFixed(1), weakest:+(Math.min(...h.at.map(q=>q ? q[1] : 0))/full).toFixed(2), loudest:+(Math.max(...h.on.map(q=>q.pk))/full).toFixed(2) }; };
    out.double=await face(2, [0,250,500,750,1000,1250,1500,1750], 1); out.half=await face(1, [0,1000,2000,3000], 2); out.back=await face(3, [0,500,1000,1500], 1); wp.angle=TAU/2; applyParams(wp); out.pitch=await face(0, [0,500,1000,1500], 1);
    await EMPTY9(); await BPM9(112); return out; });
  check('warp\'s double speed plays the loop twice in a bar with every stroke in it: a take with a click on each beat, a warp block beside it as it comes from the tray: eight strokes in the bar, each within a fifth of its full level and 5 ms of its half beat (their levels ran 1, a half, nothing, a half: the grains lay end to end, and what fell at a join was lost). At half speed each stroke is heard once, and backwards the four are on the beats (each was read by two grains and heard twice)',
    sWarp.bossed && sWarp.plain===4 && sWarp.double.heard===8 && sWarp.double.missing===0 && sWarp.double.late<=5 && sWarp.double.weakest>=0.8 && sWarp.double.loudest<=1.2 && sWarp.half.heard===4 && sWarp.half.missing===0 && sWarp.half.late<=5 && sWarp.half.weakest>=0.8
      && sWarp.back.heard===4 && sWarp.back.missing===0 && sWarp.back.late<=5 && sWarp.back.weakest>=0.8 && sWarp.pitch.heard===4 && sWarp.pitch.weakest>=0.8, sWarp);

  // ---- S4 a change of tempo is taken by everything at once (takes-6) --------------------------------------------------------------------------------------------------------------
  const sTempo = await page.evaluate(async()=>{ await BPM9(120); await EMPTY9(); const sr=audio.ctx.sampleRate, rc=spawn('rec', CX-TABLE_R*0.4, CY), bt=spawn('sampler', CX+TABLE_R*0.4, CY); GIVE9(rc, 4, false); setOption(bt, 0); growSet(); computePatch(); for(let i=0;i<80 && !(rc.playing && bt.playing);i++) await WT(30);
    TURN9(rc, 5); await WT(600); const t=LINE9(4, 0.3); await AT(t+16*stepDur()*0.4);   // in the first bar of the take's round of four
    setBpm(100); const from=audio.ctx.currentTime+0.5, bl=16*stepDur(), [a, k]=await Promise.all([TAPE9(rc.amp, from, 3*bl), TAPE9(bt.amp, from, 3*bl)]), beat=bl/4;
    const top=x=>{ let p=0; for(let i=0;i<x.length;i++) p=Math.max(p, Math.abs(x[i])); return p; }, off=x=>HITS9(x, top(x)*0.5).map(c=>{ const q=(from+c.t-transport.anchor)/beat; return +(Math.abs(q-Math.round(q))*beat*1000).toFixed(1); }), take=off(a), kick=off(k);   // (strokes: what leaps over half the loudest)
    await EMPTY9(); await BPM9(112); return { take:{ n:take.length, worst:Math.max(0,...take) }, kick:{ n:kick.length, worst:Math.max(0,...kick), off:kick.filter(v=>v>2) } }; });
  check('everything on the table takes a new tempo together: a four-bar take at +5 and the kick loop, the tempo changed from 120 to 100 in the first bar of the take\'s round: from half a second after the change every click of the take and every kick is within 8 ms of a beat of the new tempo (the take played on at the old tempo until its round ended: a take of sixteen bars was off the beat for half a minute)',
    sTempo.take.n>=10 && sTempo.take.worst<=8 && sTempo.kick.n>=10 && sTempo.kick.worst<=8, sTempo);

  // ---- S5 with a warp block beside it a take's ring is heard as it is turned (takes-9) --------------------------------------------------------------------------------------------
  const sWring = await page.evaluate(async()=>{ await BPM9(120); await EMPTY9(); const sr=audio.ctx.sampleRate, bl=16*stepDur(), n=Math.round(4*bl*sr), b=audio.ctx.createBuffer(1,n,sr), d=b.getChannelData(0); for(let i=0;i<n;i++) d[i]=0.4*Math.sin(TAU*440*i/sr);
    const rc=spawn('rec', CX-TABLE_R*0.3, CY); rc.ownLoop={ beats:16, buffer:b, ph:0 }; rc.recState='play'; rc.option=2; const wp=spawn('warp', rc.x+CTL_LINK()*0.6, rc.y+10); wp.arc=0.3; wp.angle=TAU/2; growSet(); computePatch(); await WT(300);
    const top=LINE9(4, 0.4); await AT(top+bl*0.25); const t0=audio.ctx.currentTime, tape=TAPE9(rc.amp, t0, 2.2); TURN9(rc, 7); const label=readout0(rc)[1], a=await tape, w=Math.round(0.1*sr); let first=-1, holes=0;
    for(let i=0;i+w<=a.length;i+=w){ if(first<0 && PART9(a, 440*Math.pow(2,7/12), i, i+w) > 2*PART9(a, 440, i, i+w)) first=i/sr; if(RMS9(a,i,i+w) < 0.01) holes++; }
    const bossed=wp.hop===rc.id; await EMPTY9(); await BPM9(112); return { bossed, label, first:+first.toFixed(1), holes }; });
  check('with a warp block beside it, a take\'s ring is heard as it is turned: a four-bar take of one note, turned seven semitones up a quarter of a bar into its round, sounds the new note within half a second, with no hole in the sound, as its label says at once (the label changed at once and the note eight seconds later, at the end of the round)',
    sWring.bossed && /7 semitones up/.test(sWring.label) && sWring.first>=0 && sWring.first<=0.5 && sWring.holes===0, sWring);

  // ---- S6 a ring resting between two places comes back on the same one from a scene block's picture (takes-5) ----------------------------------------------------------------------
  const sRest = await page.evaluate(async()=>{ await EMPTY9(); const rc=spawn('rec', CX-TABLE_R*0.45, CY-TABLE_R*0.3), bs=spawn('sampler', CX, CY+TABLE_R*0.5); GIVE9(rc, 1); setOption(bs, 3); growSet(); computePatch(); await WT(500);
    const P=o=>(o.angle/TAU-0.5)*2*loopSpan(o), toP=(o,p)=>{ const want=Math.max(0, Math.min(TURN_MAX, (p/(2*loopSpan(o))+0.5)*TAU)); for(let k=0;k<3000 && Math.abs(want-o.angle)>1e-9;k++){ const dt=Math.max(-0.013, Math.min(0.013, want-o.angle)); if(!turnBy(o,dt)) break; applyParams(o); } };
    const out={}; for(const o of [rc,bs]){ toP(o,0); toP(o,2.6); } await WT(200); out.left=[rc,bs].map(o=>loopTune(o)).join(); out.note=loopRoot(bs);
    const sc=spawn('scene', CX+TABLE_R*0.4, CY-TABLE_R*0.35); growSet(); setOption(sc, 1); if(!sc.slots[1]) sceneCapture(sc); out.kept=!!sc.slots[1];
    for(const o of [rc,bs]) toP(o,4); await WT(200); out.on=[rc,bs].map(o=>loopTune(o)).join();
    const arrive=async()=>{ for(let i=0;i<120 && !(Math.abs(P(rc)-2.6)<0.05 && Math.abs(P(bs)-2.6)<0.05);i++) await WT(60); await WT(300); return [rc,bs].map(o=>loopTune(o)).join(); };
    sc.angle=TURN_MAX; applyParams(sc); out.fromAbove=await arrive(); out.noteAbove=loopRoot(bs);
    sc.angle=0; applyParams(sc); await WT(600); for(const o of [rc,bs]) toP(o,0); await WT(200); sc.angle=TURN_MAX; applyParams(sc); out.fromBelow=await arrive(); await EMPTY9(); return out; });
  check('a picture kept by a scene block brings back the notes that were playing: a take and a bass loop left with their rings 2.6 places up (on place 2: two semitones up, and the bass\'s note), the picture taken, the rings turned on to 4: turned to its picture, the scene block brings both back on place 2 and the bass on the same note, whether the rings come down to it or up to it (from above they came back on 3, a note higher)',
    sRest.left==='2,2' && sRest.kept && sRest.on==='4,4' && sRest.fromAbove==='2,2' && sRest.fromBelow==='2,2' && sRest.noteAbove===sRest.note, sRest);

  // ---- S7 takes are kept by their size, and one that nothing names is let go (takes-10) --------------------------------------------------------------------------------------------
  const sMem = await page.evaluate(async()=>{ await BPM9(60); await EMPTY9(); undoStack.length=0; const out={}, MB=v=>+(v/1e6).toFixed(1), rc=spawn('rec', CX, CY-TABLE_R*0.5), A=GIVE9(rc, 16); growSet(); computePatch(); await WT(400);
    for(const st of [1,2,3,4,5,6,7,8,9,10,11,12,-1,-2,-3,-4,-5,-6,-7,-8,-9,-10,-11,-12]){ TURN9(rc, st); for(let i=0;i<100 && !(rc.ringE && rc.ringE.tu===st);i++) await WT(20); }
    await WT(400); const size=rc.ownLoop.buffer.length*4, copies=rc.ownLoop.tuned ? [...rc.ownLoop.tuned.values()] : []; out.take=MB(size); out.copies=copies.length; out.pitched=MB(copies.reduce((s,e)=>s+e.buffer.length*4, 0)); out.one=A.entry===rc.ownLoop && !A.pcm;
    /* recorded over: the first take is named by nothing any more */
    const stop=()=>{ if(rc.playing){ try{ rc.playing.stop(); }catch(e){} rc.playing=null; } };   /* (as arming it does: the old take stops) */
    stop(); const B=GIVE9(rc, 1); for(let i=0;i<100 && !(rc.playing && rc.ringE && (rc.ringE.of||rc.ringE)===B.entry);i++) await WT(30); saveSoon(); await WT(1200); out.bank=[LOOP_BANK.has(A.id), LOOP_BANK.has(B.id)]; out.dropped=!A.entry.tuned || A.entry.tuned.size===0;
    /* and one a step of Undo could go back to is kept */
    undoPush(JSON.stringify(sceneJSON())); stop(); const C=GIVE9(rc, 1); for(let i=0;i<100 && !(rc.playing && rc.ringE && (rc.ringE.of||rc.ringE)===C.entry);i++) await WT(30); saveSoon(); await WT(1200); out.undo=[LOOP_BANK.has(B.id), LOOP_BANK.has(C.id)]; undoStack.length=0; await EMPTY9(); await BPM9(112); return out; });
  check('a take is kept by its size: one of 16 bars at 60 BPM (11 MB), its ring swept over all twenty-four places, holds two pitched copies, not four (it held six times its own size); the bank holds the take\'s one sound and not a second copy; a take that has been recorded over and that no step of Undo names leaves the bank with its copies, and one that Undo could bring back stays (every take ever made stayed until the page was closed)',
    sMem.copies>=1 && sMem.copies<=2 && sMem.pitched<=2.1*sMem.take && sMem.one && sMem.bank.join()==='false,true' && sMem.dropped && sMem.undo.join()==='true,true', sMem);

  // ---- S8 a sound of her own that is not a whole number of bars keeps the beat when its ring is turned; after a reload it is itself from its first bar (takes-7, takes-8, takes-5) -
  const sWav = (name, sec, at)=>{ const sr=44100, n=Math.round(sec*sr), b=Buffer.alloc(44+n*2); b.write('RIFF',0); b.writeUInt32LE(36+n*2,4); b.write('WAVEfmt ',8); b.writeUInt32LE(16,16); b.writeUInt16LE(1,20); b.writeUInt16LE(1,22); b.writeUInt32LE(sr,24); b.writeUInt32LE(sr*2,28); b.writeUInt16LE(2,32); b.writeUInt16LE(16,34); b.write('data',36); b.writeUInt32LE(n*2,40);
    for(const t of at) for(let i=0;i<0.03*sr;i++){ const k=Math.round(t*sr)+i; if(k<n) b.writeInt16LE(Math.round(24000*Math.sin(2*Math.PI*660*i/sr)*Math.exp(-i/sr*150)), 44+k*2); } const f=path.join(require('os').tmpdir(), name); fs.writeFileSync(f, b); return f; };
  const sImp = await open({ width:1180, height:820 }); for(const H of [HR, HF, HS]) await sImp.evaluate(H);
  await sImp.evaluate(async()=>{ await EMPTY9(); await BPM9(120); await EMPTY9(); });
  await sImp.setInputFiles('#importFile', sWav('lumatable-three-beats.wav', 1.5, [0, 0.5, 1.0])); await sImp.waitForFunction(()=>objects.some(o=>o.type==='sampler' && !o.fly && !o.away && /^MINE/.test(LOOPS[samplerLoop(o)]||'')), null, { timeout:8000, polling:100 });
  const sOdd = await sImp.evaluate(async()=>{ const o=objects.find(q=>q.type==='sampler'), sr=audio.ctx.sampleRate, bl=16*stepDur(), beat=bl/4, out={ beats:entryFor(o).beats, name:LOOPS[samplerLoop(o)] }; growSet(); computePatch(); for(let i=0;i<80 && !o.playing;i++) await WT(30);
    const off=(a, from)=>{ let p=0; for(let i=0;i<a.length;i++) p=Math.max(p, Math.abs(a[i])); return HITS9(a, p*0.5).map(c=>{ const q=(from+c.t-transport.anchor)/beat; return +(Math.abs(q-Math.round(q))*beat*1000).toFixed(1); }); };
    let t=LINE9(1, 0.3), a=await TAPE9(o.amp, t-0.02, 2*bl); out.asMade=off(a, t-0.02);
    t=LINE9(1, 0.3); await AT(t+bl/3); TURN9(o, 7); const from=audio.ctx.currentTime+0.2; a=await TAPE9(o.amp, from, bl*1.6); out.turned=off(a, from); out.sounds=o.ringE ? o.ringE.tu : null;
    /* left with its ring between two places, on the lower one */
    for(const p of [0,1,2,2.6]){ o.angle=(p/24+0.5)*TAU; applyParams(o); } await WT(300); out.left={ place:loopTune(o), label:readout0(o)[1] }; saveSoon(); await WT(1100); out.kept=(JSON.parse(localStorage.getItem('lumatable-scene')).objects[0]||{}).rh||null; return out; });
  check('a sound of her own three beats long keeps the beat when its ring is turned in the middle of a bar: imported through the Import button, its clicks are on the beat as imported, and after one notch of its ring a third of the way through a bar every click is still within 8 ms of a beat (the rest of that bar was 170 ms late: its place was counted in bars, and it is three beats long)',
    sOdd.beats===3 && sOdd.name==='MINE' && sOdd.asMade.length>=6 && Math.max(...sOdd.asMade)<=8 && sOdd.turned.length>=4 && Math.max(...sOdd.turned)<=8 && sOdd.sounds===7, sOdd);
  await sImp.reload(); await sImp.waitForTimeout(400);
  const sBack = await sImp.evaluate(async()=>{ document.getElementById('begin').click(); const o=objects.find(q=>q.type==='sampler'), sr=audio.ctx.sampleRate, names=new Set(), blocks=[], WT=ms=>new Promise(r=>setTimeout(r, ms)), name=()=>names.add(String(LOOPS[samplerLoop(o)])+'/'+readout(o)[0]); name(); const iv=setInterval(name, 30);   // what it is called, from the first moment
    for(let i=0;i<60 && !audio.tapReady;i++) await WT(20);   // (the exact tap is ready a moment after Switch on: the stand-in before it runs on the page's own thread and drops what it cannot keep up with)
    const from=audio.ctx.currentTime+0.02, tap=pcmTap(o.amp, (t0,d)=>blocks.push({ t0, data:new Float32Array(d) })), late=Math.round(from*1000);
    await WT(3000); tap.stop(); clearInterval(iv);
    /* a quarter of a second at a time: is what sounds mostly under about 150 Hz (a kick has nearly all of itself there, her clicks a quarter)? */
    const a=blocksToArray(blocks, from, Math.round(2.75*sr), sr), w=Math.round(0.25*sr), low=[]; let y=0, pk=0; for(let k=0;k+w<=a.length;k+=w){ let l=0, ss=0; for(let i=k;i<k+w;i++){ y+=0.02*(a[i]-y); l+=y*y; ss+=a[i]*a[i]; pk=Math.max(pk, Math.abs(a[i])); } low.push(ss/w > 1e-5 ? +Math.sqrt(l/ss).toFixed(2) : null); }
    let clicks=0, armed=true, at=0; for(let i=0;i<a.length;i++){ const v=Math.abs(a[i]); if(armed && v>pk*0.5 && pk>0.02){ clicks++; armed=false; at=i; } else if(!armed && i-at > 0.1*sr) armed=true; }
    return { names:[...names], heardFromMs:late, low, clicks, place:loopTune(o), label:readout0(o)[1], faces:LOOPS.length }; });
  check('after a reload a block holding a sound of her own is that sound from its first bar: for the first three seconds after the page is switched on again its name is hers and never KICK, no quarter of a second of what it plays lies mostly under 150 Hz (it played KICK for its first bar and a half, until her sound was back from the device), her clicks are heard, and its ring is still on the place it was left on, two semitones up (it came back on three)',
    sBack.names.length>=1 && sBack.names.every(n=>/^MINE\//.test(n) && !/kick/i.test(n)) && sBack.heardFromMs<1500 && sBack.low.every(v=>v==null || v<0.5) && sBack.low.some(v=>v!=null) && sBack.clicks>=3 && sBack.place===2 && /2 semitones up/.test(sBack.label) && sBack.faces===7, sBack);
  await sImp.context().close();

  // ---- S9 a link is made by a push and by nothing else: it is there after a reload, and blocks that grow together gain none (patch-2) --------------------------------------------
  const sPp = await open({ width:1180, height:820 }); for(const H of [HR, HF, HS]) await sPp.evaluate(H);
  await sPp.evaluate(async()=>{ await EMPTY9(); }); await tapType(sPp, 'osc'); await sPp.waitForTimeout(700); await tapType(sPp, 'filter'); await sPp.waitForTimeout(900);
  const sPushA = await sPp.evaluate(()=>{ const o=objects.find(q=>q.type==='osc'), f=objects.find(q=>q.type==='filter'), d=dist(o,f), ux=(f.x-o.x)/d, uy=(f.y-o.y)/d, tx=f.x-ux*(bumpR(o,f)-16), ty=f.y-uy*(bumpR(o,f)-16), pts=[]; for(let i=0;i<=12;i++) pts.push([o.x+(tx-o.x)*i/12, o.y+(ty-o.y)*i/12]); return { pts, n:objects.length }; });
  await touchDrag(sPp, sPushA.pts); await sPp.waitForTimeout(1300);
  const sPushB = await sPp.evaluate(()=>{ const o=objects.find(q=>q.type==='osc'), f=objects.find(q=>q.type==='filter'); return { hard:o.hard===f.id, apart:+dist(o,f).toFixed(1), push:+bumpR(o,f).toFixed(1), kept:JSON.parse(localStorage.getItem('lumatable-scene')).objects.map(q=>q.hard==null ? null : q.hard) }; });
  await sPp.reload(); await sPp.waitForTimeout(400); await sPp.tap('#begin'); await sPp.waitForTimeout(1500); for(const H of [HELP, HR, HF, HS]) await sPp.evaluate(H);
  const sPushC = await sPp.evaluate(async()=>{ const o=objects.find(q=>q.type==='osc'), f=objects.find(q=>q.type==='filter'), out={ hard:o.hard===f.id, apart:+dist(o,f).toFixed(1), push:+bumpR(o,f).toFixed(1) };
    /* the other way: thirteen blocks, a tone and a filter side by side just clear of a push; the others are taken away and the two grow */
    await EMPTY9(); const ts=['sampler','seq','delay','reverb','dist','lfo','chorus','crush','mod','sampler','sampler']; ts.forEach((t,i)=>{ const a=i/ts.length*TAU; spawn(t, CX+Math.cos(a)*TABLE_R*0.72, CY+Math.sin(a)*TABLE_R*0.72); }); growSet();
    const o2=spawn('osc', CX-40, CY), f2=spawn('filter', CX+40, CY); growSet(); const gap=bumpR(o2,f2)+6; o2.x=CX-gap/2; f2.x=CX+gap/2; computePatch(); await WT(200); out.side={ n:objects.length, apart:+dist(o2,f2).toFixed(1), push:+bumpR(o2,f2).toFixed(1), hard:o2.hard===f2.id };
    for(const q of [...objects]) if(q!==o2 && q!==f2) destroyObject(q); computePatch(); await WT(1500); computePatch(); out.grown={ n:objects.length, push:+bumpR(o2,f2).toFixed(1), hard:o2.hard===f2.id || f2.hard===o2.id }; await EMPTY9(); return out; });
  check('two blocks pushed together by a finger and left touching are still linked after a reload: a tone dragged against a filter on a tablet until the red link is made, the page opened again: the link is there (it was toggled off again as the page woke: a kept table is laid out small and grown, and the pair came inside pushing distance as if pushed). And two blocks stood side by side on a table of thirteen gain no link when the others are put away and the two grow',
    sPushA.n===2 && sPushB.hard && sPushB.apart<sPushB.push && sPushB.kept.some(v=>v!=null) && sPushC.hard && !sPushC.side.hard && sPushC.side.apart>sPushC.side.push && sPushC.grown.n===2 && sPushC.grown.push>sPushC.side.apart && !sPushC.grown.hard, { pushed:sPushB, reloaded:{ hard:sPushC.hard, apart:sPushC.apart, push:sPushC.push }, side:sPushC.side, grown:sPushC.grown });
  await sPp.context().close();

  // ---- S10 a tune block let go at the edge slides straight in, by no more than its open steps need (patch-3) ----------------------------------------------------------------------
  await page.evaluate(()=>{ QFIRST9(); }); await page.waitForTimeout(500);
  const sParkA = await page.evaluate(()=>{ const o=objects.find(q=>q.type==='seq'), tx=267, ty=453, pts=[]; for(let i=0;i<=14;i++) pts.push([o.x+(tx-o.x)*i/14, o.y+(ty-o.y)*i/14]); return { pts, tray:Math.round($('tray').getBoundingClientRect().right) }; });
  await touchDrag(page, sParkA.pts); await page.waitForTimeout(900);
  const sPark = await page.evaluate(async()=>{ const o=objects.find(q=>q.type==='seq'), k=SBIG()/S_LAY, open=atScale(k, ()=>seqOpenR({ type:'seq', openK:1 })), shut=atScale(k, ()=>hitOf('seq')), out={ at:[Math.round(o.x), Math.round(o.y)], open:Math.round(open), shut:Math.round(shut), again:parkSpot(o) };
    out.clear=Math.round(Math.min(...objects.filter(q=>q!==o).map(q=>dist(o,q)))-2*R_BODY()); out.off=Math.round(Math.max(0, open-o.x, open-o.y, o.x+open-W, o.y+open-H)); await EMPTY9(); return out; });
  check('a tune block let go at the edge of the glass comes to rest close to where the hand left it: on a tablet\'s first table, let go at the left beside the bass loop, it slides straight in as far as its open steps need and no further, on nobody, and a second look leaves it where it is (it slid 142 px, up and away, to keep the reach of its open steps clear of every ring and of the whole tray column)',
    Math.abs(sPark.at[1]-453)<=14 && sPark.at[0]>=267 && sPark.at[0]<=sParkA.tray+sPark.open+14 && sPark.clear>=0 && sPark.off===0 && sPark.again===null, { letGo:[267,453], rests:sPark.at, slid:Math.round(Math.hypot(sPark.at[0]-267, sPark.at[1]-453)), trayEnds:sParkA.tray, openSteps:sPark.open, bodyClear:sPark.clear });

  // ---- S11 a block that could only land by taking a sound from the effect it has is refused (patch-4) -------------------------------------------------------------------------------
  await still9(false);
  const sFull = await land9.evaluate(async()=>{ const rows=[], chain=o=>{ const out=[]; for(let q=o,n=0;q.hop!=='C' && n<12;n++){ q=objects.find(z=>z.id===q.hop); if(!q) break; out.push(q.type); } return out.join('>')||'middle'; };
    for(const order of [['seq','sampler','lfo','xpress','delay','chance','crush'],['delay','motion','tune','vox','filter','dist','harp','reverb']]){ QFIRST9(); await WT(60); const row={ order:order.join(), landed:0, lost:[] };
      for(const t of order){ const before=objects.filter(o=>FAMILY[o.type]==='gen').map(o=>({ o, c:chain(o) })), idle0=objects.filter(o=>wants(o)).length, n0=objects.length, btn=document.querySelector('.spawn[data-type="'+t+'"]'); btn.classList.remove('shake'); QUICK9(t); await WT(30);
        for(const e of before) if(objects.includes(e.o) && chain(e.o)!==e.c && !chain(e.o).startsWith(e.c.replace(/>?middle$/,''))) row.lost.push(t+': '+e.o.type+' '+e.c+' -> '+chain(e.o)); if(objects.length>n0) row.landed++; else row.refused=t+(btn.classList.contains('shake') ? ' (shakes)' : ''); row.idle=objects.filter(o=>wants(o)).map(o=>o.type).join(); }
      row.n=objects.length; rows.push(row); } await EMPTY9(); return rows; });
  check('on a nearly full sideways phone a tapped block never costs anybody a sound: the first table, then Tune, Loops, Wobble, Express, Echo, Chance and Robot, and again Echo, Motion, Tuning, My voice, Filter, Growl, Harp and Room. Each tap either lands with something to do or shakes its button and lands nothing, at least six of the seven and seven of the eight land, and no sound has left the effects it was playing through (the robot landed and took the tone from its filter and its echo; the room took three sounds from a filter)',
    sFull.length===2 && sFull.every(r=>r.lost.length===0 && (!r.refused || /\(shakes\)/.test(r.refused)) && !r.idle) && sFull[0].landed>=6 && sFull[1].landed>=7, sFull);

  // ---- S12 the first bar she hears is as whole as the fifth; every loop starts on a sample, at 44,100 and at 48,000 samples a second (open-2, first-1, first-2, first-3) --------------
  const FIRSTS = async()=>{ const rows=[]; rows.push(Object.assign({ laid:'in the first bar' }, await FIRST9(0))); rows.push(Object.assign({ laid:'in the second bar' }, await FIRST9(1)));
    setBpm(120); await WT(500); setBpm(112); await WT(500); rows.push(Object.assign({ laid:'after the tempo was changed and put back' }, await FIRST9(0)));
    undoStack.length=0; undoPush(JSON.stringify(sceneJSON())); rows.push(Object.assign({ laid:'by an Undo' }, await FIRST9(0, async()=>{ sceneSwap(JSON.parse(undoStack[0])); }))); undoStack.length=0; return rows; };
  const sFirstPad = await page.evaluate(FIRSTS), sFirstFone = await fone9.evaluate(FIRSTS);
  check('the first bar she hears is as whole as the fifth: the first table laid in the first bar of the loops\' round, in the second, after the tempo was changed and put back, and by an Undo: the first whole bar after each has at least 9.5 % of its sound above 1 kHz on a tablet and 13 % on a phone, and is within half a point of the same bar two bars later (it had 7.5 % against 10.7: a loop that joined in mid-round did so half way between two samples and lost its top until the round ended, and after any change of tempo every loop did, for good)',
    sFirstPad.length===4 && sFirstPad.every(r=>r.first>=9.5 && r.later>=9.5 && Math.abs(r.first-r.later)<=0.5) && sFirstFone.every(r=>r.first>=13 && r.later>=13 && Math.abs(r.first-r.later)<=0.6), { tablet:sFirstPad, phone:sFirstFone });
  const STARTS9 = rate=>async p=>{ await p.evaluate(rate=>{ if(rate){ const AC=window.AudioContext; window.AudioContext=function(){ return new AC({ sampleRate:rate }); }; window.AudioContext.prototype=AC.prototype; }
      const st=AudioBufferSourceNode.prototype.start; window.STARTS=[]; AudioBufferSourceNode.prototype.start=function(when, off){ if(this.loop && this.buffer && this.buffer.duration>0.5){ const f=(when||0)*this.context.sampleRate, o=(off||0)*this.buffer.sampleRate; STARTS.push([+Math.abs(f-Math.round(f)).toFixed(4), +Math.abs(o-Math.round(o)).toFixed(4), this.playbackRate.value]); } return st.apply(this, arguments); }; }, rate); };
  const LOOK9 = async()=>{ const bl=16*stepDur(), sum=()=>{ const s=STARTS.splice(0); return { n:s.length, between:s.filter(q=>q[0]>0.001 || q[1]>0.001).length, offRate:s.filter(q=>q[2]!==1).length, worst:Math.max(0,...s.map(q=>Math.max(q[0],q[1]))) }; }, out={ sr:audio.ctx.sampleRate, barSamples:+(bl*audio.ctx.sampleRate).toFixed(2) };
    await AT(transport.anchor+3.2*bl); out.switchOn=sum(); const t=LINE9(2, 0.3); await AT(t+bl*0.4); CLR(); demoScene(); computePatch(); growSet(); await AT(t+3.2*bl); out.laidAgain=sum();
    setBpm(120); await WT(600); setBpm(112); await WT(600); sum(); const t2=LINE9(2, 0.3); await AT(t2+2.2*bl); out.afterTempo=sum();
    const a=await TAPE9(audio.outEnd, LINE9(2, 0.3), 8*bl), n=Math.round(2*bl*audio.ctx.sampleRate); out.rounds=[0,1,2,3].map(i=>HI9(a.subarray(i*n,(i+1)*n)).hi); return out; };
  const sRate = []; for(const rate of [0, 48000]){ const p=await open({ width:1180, height:820 }, null, { before:STARTS9(rate) }); for(const H of [HR, HF, HS, HI9]) await p.evaluate(H); sRate.push(await p.evaluate(LOOK9)); await p.context().close(); }
  check('every loop is started on a whole sample, from a whole sample of its sound, at a rate of exactly 1: after Switch on, after the first table is laid again in mid-round and after the tempo is changed and put back, where the sound runs at 44,100 samples a second and where it runs at 48,000 (a bar is then 102,857.14 samples long). No start lies between two samples (after Start again two of six did, by exactly half a sample; after a change of tempo all of them; at 48,000 half of them), and four rounds running have at least 9.5 % of their sound above 1 kHz (at 48,000 they went round between 7.5 and 9.6 %)',
    sRate.length===2 && sRate[1].sr===48000 && sRate.every(r=>[r.switchOn, r.laidAgain, r.afterTempo].every(q=>q.n>=2 && q.between===0 && q.offRate===0) && r.rounds.every(v=>v>=9.5)), sRate);

  // ---- S13 a second tap on Play does not hush the table she has just switched on (first-4) --------------------------------------------------------------------------------------
  const sTwice = []; for(const [vp, ua, gap] of [[{ width:1180, height:820 }, null, 480], [{ width:390, height:844 }, PHONE9, 900]]){ const p=await open(vp, ua, { asleep:true });
    const at=await p.evaluate(()=>{ const r=document.getElementById('begin').getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2, Math.round(Math.hypot(r.left+r.width/2-CX, r.top+r.height/2-CY))]; });
    await p.touchscreen.tap(at[0], at[1]); await p.waitForTimeout(gap); await p.touchscreen.tap(at[0], at[1]); await p.waitForTimeout(1300);
    const row=await p.evaluate(async()=>{ const pk=PEAK(audio.outEnd); await WT(700); return { hushed:hush.on, lit:$('hushChip').classList.contains('on') || $('hushChip').getAttribute('aria-pressed')==='true', level:pk(), blocks:objects.length, undo:undoStack.length }; });
    await p.waitForTimeout(600); await p.touchscreen.tap(at[0], at[1]); await p.waitForTimeout(500); row.later=await p.evaluate(()=>hush.on); row.gap=gap; row.fromDot=at[2]; sTwice.push(row); await p.context().close(); }
  check('a child who taps the big Play button twice hears the table play: on a tablet with the second tap half a second after the first and on a phone 0.9 s after, the table is not hushed, the Hush button is not lit and there is sound at the speakers (the button stands exactly on the dot, and the second tap was a tap on the dot: "Shh. Tap the dot to wake it up." on a table she had just switched on). A tap on the dot three seconds later is Hush, as ever',
    sTwice.length===2 && sTwice.every(r=>r.fromDot<12 && !r.hushed && !r.lit && r.level>-40 && r.blocks>=4 && r.undo===0 && r.later===true), sTwice);

  // ---- S14 a first table nobody has touched is not kept as her table (first-5) -------------------------------------------------------------------------------------------------
  const OLD9 = { now:{ v:6, bpm:112, key:0, scaleIdx:0, objects:[['sampler',-0.159,0.531,Math.PI,0.75,1],['sampler',-0.608,0.298,Math.PI,0.48,3],['osc',-0.099,-0.702,(26/48)*2*Math.PI,0.97,1],['seq',-0.558,-0.348,0,0.75,0],['filter',0.29,-0.373,0.62*2*Math.PI,0.33,0],['delay',0.288,0.179,0.42*2*Math.PI,0.36,2],['lfo',0.742,-0.144,(2.5/7)*2*Math.PI,0.6,4]].map(([type,nx,ny,angle,arc,option])=>({ type, nx, ny, angle, arc, option, sk:1.2, lp:type==='sampler' ? 1 : undefined })) },
    dull:{ v:5, bpm:112, key:0, scaleIdx:0, objects:[['sampler',0.39,0.54,0,0.8,1],['sampler',-0.71,0.05,0,0.85,3],['osc',0.02,-0.42,(26/48)*2*Math.PI,0.62,0],['seq',-0.46,-0.53,0,0.5,0],['filter',0.38,-0.02,0.6*2*Math.PI,0.22,0],['delay',0,0.32,0.42*2*Math.PI,0.3,2],['lfo',0.77,-0.17,0.4*2*Math.PI,0.3,0]].map(([type,nx,ny,angle,arc,option])=>({ type, nx, ny, angle, arc, option })) } };
  OLD9.hers = JSON.parse(JSON.stringify(OLD9.now)); OLD9.hers.objects[1].arc = 0.3;   // the same table with the bass turned down by a hand
  const sKept = {}; for(const [k, vp, opts] of [['now', { width:1180, height:820 }, {}], ['dull', { width:1440, height:900 }, { desktop:true }], ['hers', { width:1180, height:820 }, {}]]){ const p=await open(vp, opts.desktop ? DESK9 : null, Object.assign({ seed:JSON.stringify(OLD9[k]) }, opts));
    sKept[k]=await p.evaluate(()=>({ bass:(objects.find(o=>o.type==='sampler' && o.option===3)||{}).arc, wave:(objects.find(o=>o.type==='osc')||{}).option, lead:(objects.find(o=>o.type==='osc')||{}).arc, n:objects.length })); await p.context().close(); }
  const sMark = await (async()=>{ const p=await open({ width:1180, height:820 }, null, {}); await p.waitForTimeout(900); const out={ untouched:await p.evaluate(()=>!!JSON.parse(localStorage.getItem('lumatable-scene')).first) };
    await p.evaluate(()=>{ const o=objects.find(q=>q.type==='filter'), k=OFF; o.touchT=0; }); const g=await p.evaluate(()=>{ const o=objects.find(q=>q.type==='sampler' && q.option===1); return [o.x, o.y]; });
    await touchDrag(p, [[g[0],g[1]],[g[0]+10,g[1]-10],[g[0]+30,g[1]-30],[g[0]+50,g[1]-50]]); await p.waitForTimeout(1300); out.moved=await p.evaluate(()=>!JSON.parse(localStorage.getItem('lumatable-scene')).first); await p.context().close(); return out; })();
  check('a first table nobody has touched is not her table: a browser that kept the first table of the version before this one opens with today\'s (the bass at 0.52, not 0.48), and one that kept the dull first table of a much earlier version (the tune on a sine at 0.62, the bass at 0.85) opens with today\'s too, on a saw; the same table with its bass turned down by a hand comes back as she left it. Today\'s first table is kept with a mark that says nobody has touched it, and loses the mark when a block is moved (an untouched first table was kept after 0.7 s and opened from there ever after: a returning child never got the first table as it is now)',
    sKept.now.bass===0.52 && sKept.now.n===7 && sKept.dull.bass===0.52 && sKept.dull.wave===1 && sKept.dull.lead===0.97 && sKept.hers.bass===0.3 && sKept.hers.n===7 && sMark.untouched && sMark.moved, { kept:sKept, mark:sMark });
  /* and one on which she has only tapped a note of the tune out is hers too: today's first table, and the first table of the version before this one as that version kept it */
  const sNote = await (async()=>{ const p=await open({ width:1180, height:820 }, null, {}); await p.waitForTimeout(900); const out={ untouched:await p.evaluate(()=>!!JSON.parse(localStorage.getItem('lumatable-scene')).first), written:await p.evaluate(()=>objects.find(o=>o.type==='seq').steps.filter(s=>s.on).length) };
    await p.evaluate(()=>{ const q=objects.find(o=>o.type==='seq'); q.steps.find(s=>s.on).on=false; saveSoon(); }); await p.waitForTimeout(1200); out.marked=await p.evaluate(()=>!!JSON.parse(localStorage.getItem('lumatable-scene')).first);
    await p.reload(); await p.waitForTimeout(700); out.back=await p.evaluate(()=>{ const q=objects.find(o=>o.type==='seq'); return q ? q.steps.filter(s=>s.on).length : null; }); await p.context().close();
    const old=JSON.parse(JSON.stringify(OLD9.now)), pat=[0,null,2,null,4,3,null,2,0,null,2,null,5,null,4,3]; old.objects[3].steps=pat.map((d,i)=>({ on:d!=null && i!==2, deg:d||0 }));   // pattern A as every version has written it, its second note tapped out
    const p2=await open({ width:1180, height:820 }, null, { seed:JSON.stringify(old) }); out.old=await p2.evaluate(()=>({ bass:(objects.find(o=>o.type==='sampler' && o.option===3)||{}).arc, notes:objects.find(o=>o.type==='seq').steps.filter(s=>s.on).length })); await p2.context().close(); return out; })();
  check('a first table on which she has only tapped a note of the tune out is hers: kept without the mark, it comes back after a reload with that note still out, and the first table of the version before this one, kept by that version with one note of its tune tapped out, opens as she left it, old levels and all (the mark looked at tempo, key, levels, faces, rings and places only: a first table with nothing changed but its tune was taken for nobody\'s and laid afresh)',
    sNote.untouched && sNote.written===10 && !sNote.marked && sNote.back===9 && sNote.old.bass===0.48 && sNote.old.notes===9, sNote);

  // ---- S15 a table laid while the sound is running: nothing from the tone before its first note, and a wobble that stands still until its bar line (first-6) ---------------------
  await still9(true);
  const sLaid = await page.evaluate(async()=>{ const rows=[], sd=stepDur(), bl=16*sd, lay=async how=>{ const top=LINE9(2, 0.3); let t=top+bl*0.25+sd*0.12; await AT(t);   // just after a sixteenth, a quarter of the way into a bar: the tune's next note is a tenth of a second off, the bar line a second and a half
      const t0=audio.ctx.currentTime; how(); const osc=objects.find(o=>o.type==='osc'), lfo=objects.find(o=>o.type==='lfo'), line=top+bl, tone=TAPE9(osc.an, t0, 0.09), wob=TAPE9(lfo.depthG, t0, line-t0+0.5), a=await tone, w=await wob, sr=audio.ctx.sampleRate;
      const before=Math.round((line-t0-0.02)*sr); let still=0, moves=0; for(let i=0;i<before;i++) still=Math.max(still, Math.abs(w[i])); for(let i=before+Math.round(0.04*sr); i<w.length; i++) moves=Math.max(moves, Math.abs(w[i]));
      return { tone:+(20*Math.log10(RMS9(a, 0.004*sr, 0.085*sr)+1e-7)).toFixed(0), wobbleBefore:+still.toFixed(4), wobbleAfter:+moves.toFixed(3), begins:+((lfo.lfoT0-line)*1000).toFixed(0) }; };
    rows.push(Object.assign({ how:'Start again, the demo' }, await lay(()=>{ CLR(); demoScene(); computePatch(); growSet(); })));
    const snap=JSON.stringify(sceneJSON()); rows.push(Object.assign({ how:'an Undo' }, await lay(()=>{ sceneSwap(JSON.parse(snap)); }))); await EMPTY9(); return rows; });
  check('a table laid while the sound is running makes no sound of its own first: after Start again and after an Undo the tone is silent until the tune\'s first note (under -60 dB in the tenth of a second after the table is laid; it droned at -19 dB for a fifth of a second), and the wobble on the filter stands still until its bar line and moves from there (it was swept at nearly twice a bar, in step with nothing, until the line)',
    sLaid.length===2 && sLaid.every(r=>r.tone<=-60 && r.wobbleBefore<=0.001 && r.wobbleAfter>0.05 && Math.abs(r.begins)<=2), sLaid);

  // ---- S16 the first bar after Switch on is cued before its line, however busy the page is just then (first-7) ---------------------------------------------------------------------
  const sSlow = await (async()=>{ const p=await open({ width:1180, height:820 }, null, { before:async p=>{ await p.evaluate(()=>{ window.CUED=[]; const sb=scheduleBar; window.scheduleBar=function(o, t, barAbs){ CUED.push([barAbs, +(t-audio.ctx.currentTime).toFixed(3)]); return sb.apply(this, arguments); };
        const ss=scheduleStep; window.STEPS=[]; window.scheduleStep=function(n, t){ STEPS.push(+(t-audio.ctx.currentTime).toFixed(3)); return ss.apply(this, arguments); };
        document.getElementById('begin').addEventListener('click', ()=>{ const t0=performance.now(); while(performance.now()-t0 < 220){} }); }); } });   // the page is busy for a fifth of a second straight after the tap, as a slow tablet waking its table is
    await p.waitForTimeout(5200); const out=await p.evaluate(()=>({ firstBar:CUED.filter(c=>c[0]===0).map(c=>c[1]), secondBar:CUED.filter(c=>c[0]===1).map(c=>c[1]), first4:STEPS.slice(0, 4), lateInTwoBars:STEPS.slice(0, 32).filter(v=>v<0).length, worst:Math.min(...STEPS.slice(0, 32)), steps:STEPS.length })); await p.context().close(); return out; })();
  check('the first bar after Switch on is cued in the tap itself, before its bar line, even when the page is busy for a fifth of a second straight afterwards: both loops of the first table are cued at least 50 ms ahead, and so are the first four steps of the clock, the downbeat and the tune\'s first notes (the first tick of the clock came after the line: the downbeat came in late, without its front, and the tune\'s first note was lost)',
    sSlow.firstBar.length>=2 && sSlow.firstBar.every(v=>v>=0.05) && sSlow.first4.length===4 && sSlow.first4.every(v=>v>=0.05) && sSlow.steps>=32, sSlow);

  // ---- S17 the bass can be heard where a small speaker is (first-8) ---------------------------------------------------------------------------------------------------------------
  const sBass = await page.evaluate(async()=>{ await BPM9(112); const raw=HI9(audio.buffers.BASS.buffer.getChannelData(0)); CLR(); demoScene(); computePatch(); growSet(); await WT(400); const bass=objects.find(o=>o.type==='sampler' && o.option===3), bl=16*stepDur(), t=LINE9(2, 0.3), [b, all]=await Promise.all([TAPE9(bass.an, t, 2*bl), TAPE9(audio.outEnd, t, 2*bl)]), at=HI9(b), tb=HI9(all);
    bass.muted=true; updateOutGain(bass); await WT(300); const wo=HI9(await TAPE9(audio.outEnd, LINE9(2, 0.3), 2*bl)); await EMPTY9(); return { level:DEMO.bass, underOf120:raw.sub, between150and400:raw.low, atItsBlock:at.lowDb, table:{ hi:tb.hi, band:tb.lowDb }, without:{ band:wo.lowDb }, takenAway:+(tb.lowDb-wo.lowDb).toFixed(1) }; });
  check('the first table\'s bass is there on a small speaker: at most 35 % of the bass loop lies under 120 Hz and at least 38 % between 150 and 400 Hz, where a tablet\'s speaker is (44 % and 32 %), and at its own block on the first table it stands at -24 dB or more in that band (-24.9 dB, after its level had been taken down to make the table brighter)',
    sBass.underOf120<=35 && sBass.between150and400>=38 && sBass.atItsBlock>=-24 && sBass.level>=0.5, sBass);

  // ---- S18 what a block asks for stands beside that block, on the glass (child-1) ---------------------------------------------------------------------------------------------------
  const ASKS9 = async more=>{ const heard=ear.ok; ear.ok=false; QFIRST9(); await WT(60); for(const t of ['drums','harp','marbles','spheres','water','theremin','hum','vox'].concat(more||[])){ QUICK9(t); await WT(40); } ear.ok=heard; await WT(2800);   // (the microphone not yet allowed, whatever an earlier check on this page has done: a hum block then asks before it listens)
    return { n:objects.length, rows:objects.filter(o=>o.lab && o.lab.say && !o.lab.hid && !o.away && /listen|sing/.test(o.lab.l2.join(' '))).map(o=>{ const L=o.lab, nx=Math.max(L.x, Math.min(L.x+L.w, o.x)), ny=Math.max(L.y, Math.min(L.y+L.h, o.y));
      return { t:o.type, says:L.l2.join(' '), fromItsRings:Math.round(Math.hypot(o.x-nx, o.y-ny)-ringsR(o)), height:Math.round(L.h), onGlass:L.x>=0 && L.y>=0 && L.x+L.w<=innerWidth && L.y+L.h<=innerHeight, at:[Math.round(L.x), Math.round(L.y)] }; }) }; };
  await still9(false);
  const sAsks = { phone:await fone9.evaluate(ASKS9), sideways:await land9.evaluate(ASKS9), sidewaysFull:await land9.evaluate(ASKS9, ['sampler','osc','mic','rec','seq','song']), tablet:await page.evaluate(ASKS9) };
  for(const p of [fone9, land9, page]) await p.evaluate(async()=>{ await EMPTY9(); });
  check('what a block asks for stands beside that block and on the glass: the Play shelf tapped through on a phone, on a phone held sideways (and then on as far as Song, fifteen blocks) and on a tablet: "Tap to let me listen" and "Hold my middle and sing" are each wholly on the screen and no further from their own block\'s rings than about their own height (on a phone they stood 141 and 221 px away, beside the filter and above the tune block: a child told to hold "my middle" there holds the wrong block; on the full sideways phone one was off the top of the glass)',
    Object.values(sAsks).every(r=>r.rows.length>=2 && r.rows.every(q=>q.onGlass && q.fromItsRings<=q.height+12)) && sAsks.sidewaysFull.n>=14, sAsks);

  // ---- S19 a table kept before a loop's ring was its pitch opens with its loops as written, a steps block beside one or not (child-2) -----------------------------------------------
  const sOld = await page.evaluate(async()=>{ await EMPTY9(); const k=CTL_LINK()*0.6/TABLE_R, table=lp=>({ v:6, bpm:112, key:0, scaleIdx:0, objects:[{ type:'sampler', nx:-0.2, ny:0, angle:1, arc:0.8, option:1, lp }, { type:'osc', nx:0.5, ny:0.35, angle:3, arc:0.5, option:0 }, { type:'steps', nx:-0.2+k, ny:0, angle:(10/15)*TAU, arc:0.5, option:0 }] }), out={};
    const open=sc=>{ CLR(); loadSceneFrom(sc); computePatch(); growSet(); const st=objects.find(o=>o.type==='steps'), lp=objects.find(o=>o.type==='sampler'); return { beside:st.hop===lp.id, shift:loopShift(lp), says:readout0(st).join(' / '), tune:loopTune(lp) }; };
    out.old=open(table(undefined)); out.kept=open(table(1)); await EMPTY9(); return out; });
  check('a table kept before the ring of a loop was its pitch opens with every loop as it is written: one with a steps block left beside its beat, the steps\' ring wherever it had been set as a tune\'s length, opens with the bar starting at the top ("from the top of the bar"; it opened "from step 11", the beat displaced). A table kept since, with the steps block set to start the bar on step 11, opens as it was kept',
    sOld.old.beside && sOld.old.shift===0 && sOld.old.tune===0 && /top of the bar/.test(sOld.old.says) && sOld.kept.beside && sOld.kept.shift===11 && /step 12|step 11/.test(sOld.kept.says), sOld);

  // ---- S20 beside a loop the steps block has no curve: none is drawn and a slide there changes nothing (child-3) ----------------------------------------------------------------------
  const sCurveA = await page.evaluate(async()=>{ await EMPTY9(); const lp=spawn('sampler', CX-TABLE_R*0.2, CY), st=spawn('steps', CX-TABLE_R*0.2+CTL_LINK()*0.6, CY); st.arc=0.4; growSet(); computePatch(); await WT(900);
    const am=(R_ARC0()+R_ARC1())/2, ang=f=>ARC_START+ARC_SPAN*f, at=f=>[st.x+Math.cos(ang(f))*am, st.y+Math.sin(ang(f))*am], bright=(r,g,b)=>r>150 && g>150 && b>150, h=at(st.arc);
    return { beside:st.hop===lp.id, handle:INK('scene', h[0], h[1], 7, bright), pts:[0.4,0.45,0.5,0.55,0.6,0.66,0.72].map(at), level:st.arc, rate:stepsRate(st).r }; });
  await touchDrag(page, sCurveA.pts); await page.waitForTimeout(300);
  const sCurve = await page.evaluate(async()=>{ const st=objects.find(o=>o.type==='steps'), lp=objects.find(o=>o.type==='sampler'), out={ level:st.arc, rate:stepsRate(st).r, plate:!!(st.bub && st.bub.txt) };
    /* away from the loop it is a block with a curve again */
    st.x=CX+TABLE_R*0.5; st.y=CY+TABLE_R*0.4; computePatch(); await WT(500); const am=(R_ARC0()+R_ARC1())/2, a=ARC_START+ARC_SPAN*st.arc; out.alone={ beside:st.hop===lp.id, handle:INK('scene', st.x+Math.cos(a)*am, st.y+Math.sin(a)*am, 7, (r,g,b)=>r>150 && g>150 && b>150) }; await EMPTY9(); return out; });
  check('beside a loop the steps block shows only what it does: its level curve is not drawn there, and a finger slid a quarter of the way round where it would be changes nothing, neither the level nor the rate the block will have beside a tune (the curve was drawn, thickened under the finger and went from 0.40 to 0.73 with nothing heard). Taken away from the loop it has its curve again',
    sCurveA.beside && sCurveA.handle===0 && sCurve.level===sCurveA.level && sCurve.rate===sCurveA.rate && !sCurve.alone.beside && sCurve.alone.handle>0, { beside:sCurveA.beside, handleDrawn:sCurveA.handle, level:[sCurveA.level, sCurve.level], rate:[sCurveA.rate, sCurve.rate], alone:sCurve.alone });

  // ---- S21 a table that arrives is slid in as one a hand arranged is (child-4) ---------------------------------------------------------------------------------------------------
  const sLink = await (async()=>{ const sc={ v:6, bpm:112, key:0, scaleIdx:0, objects:[{ type:'osc', nx:0.1, ny:0.3, angle:3.4, arc:0.6, option:1 }, { type:'seq', nx:-0.84, ny:0, angle:0, arc:0.75, option:0 }] };   // arranged on a desktop: the tune block at the left of the disc
    const p=await open({ width:390, height:844 }, PHONE9, { seed:JSON.stringify(sc) }); await p.waitForTimeout(600);
    const out=await p.evaluate(()=>{ const o=objects.find(q=>q.type==='seq'), k=SBIG()/S_LAY, open=atScale(k, ()=>seqOpenR({ type:'seq', openK:1 })); return { n:objects.length, x:Math.round(o.x), raw:Math.round(CX-0.84*TABLE_R), open:Math.round(open), off:Math.round(Math.max(0, open-o.x, open-o.y, o.x+open-W, o.y+open-H)), again:parkSpot(o) }; }); await p.context().close(); return out; })();
  check('a table that arrives from where it was kept is slid in as one a hand has just arranged is: a tune block left at the side of a desktop\'s table, opened on a phone, stands in from the edge with every one of its open steps on the glass, and a second look leaves it there (it stood at x 40 with 61 px of its steps off the glass: only a block a hand let go of was slid in)',
    sLink.n===2 && sLink.x>sLink.raw+20 && sLink.off===0 && sLink.again===null, sLink);
  const SAME9 = async()=>{ QFIRST9(); await WT(60); for(const t of ['drums','harp','marbles','water','theremin','hum','vox']){ QUICK9(t); await WT(30); } await WT(200);
    const look=()=>objects.map(o=>[o.type, Math.round(o.x*10)/10, Math.round(o.y*10)/10, o.hop==='C' ? 'C' : objects.findIndex(q=>q.id===o.hop)]), was=look(), sc=JSON.stringify(sceneJSON()), wouldSlide=objects.filter(o=>parkSpot(o)).map(o=>o.type);
    const diff=now=>was.filter((w,i)=>!now[i] || now[i][0]!==w[0] || Math.hypot(now[i][1]-w[1], now[i][2]-w[2])>0.6 || now[i][3]!==w[3]).map((w,i)=>w.join(' '));
    sceneSwap(JSON.parse(sc)); growSet(); computePatch(); const undo=diff(look()); CLR(); loadSceneFrom(JSON.parse(sc)); growSet(); computePatch(); const again=diff(look()), n=objects.length; await EMPTY9(); return { n, wouldSlide, undo, again }; };
  const sSame = { sideways:await land9.evaluate(SAME9), tablet:await page.evaluate(SAME9) };
  check('a table that comes back on the screen it was kept on comes back as it was: the first table with the Play shelf tapped onto it, on a phone held sideways and on a tablet, brought back as an Undo brings it and laid again as a reload lays it: every block stands where it stood, to the pixel, and every line goes where it went, the blocks the table had seated near the edge among them (sliding in every table that arrived moved those a few px at each Undo and each reload, a tune block by 40, and one tune block changed the tone it plays)',
    Object.values(sSame).every(r=>r.n>=10 && r.wouldSlide.length>=1 && r.undo.length===0 && r.again.length===0), sSame);

  // ---- S22 the planets are seen to go back to their button (child-5) -----------------------------------------------------------------------------------------------------------------
  const sSky = await page.evaluate(async()=>{ QFIRST9(); await WT(100); setShelf('play'); await WT(300); QUICK9('spheres'); await WT(500); const out={ sky:spheres.on }, btn=document.querySelector('.spawn[data-type="spheres"]'), look=()=>leavers.filter(L=>L.r >= TABLE_R-2 && L.to).length;
    leavers.length=0; btn.classList.remove('flash'); trayTap(document.querySelector('.spawn[data-type="water"]')); out.atOnce={ sky:spheres.on, going:look() }; await WT(120); out.soon=look(); let flashed=false; for(let i=0;i<30 && !flashed;i++){ await WT(25); flashed=btn.classList.contains('flash'); } out.flashed=flashed; await WT(700); out.gone=look()===0; out.landed=objects.some(o=>o.type==='water' && !o.away);
    /* and by "Back to my blocks" */
    QUICK9('spheres'); await WT(500); leavers.length=0; const u0=undoStack.length; spheresLeave(); out.back={ sky:spheres.on, going:look(), undo:undoStack.length-u0 }; await WT(900); setShelf('blocks'); await EMPTY9(); return out; });
  check('the planets are seen to go: with the sky out, the next block tapped (and "Back to my blocks") sends a picture of the whole sky drawing in toward the Planets button over a third of a second while the table comes back, and the button flashes as it arrives (the sky was gone between two frames, with nothing to say where it had gone)',
    sSky.sky && !sSky.atOnce.sky && sSky.atOnce.going===1 && sSky.soon===1 && sSky.flashed && sSky.gone && sSky.landed && !sSky.back.sky && sSky.back.going===1 && sSky.back.undo===1, sSky);

  // ---- S23 the cards call a block what the page calls it; the help and the manual say what is so (child-6, child-7) ---------------------------------------------------------------------
  const sCards = await desk9.evaluate(()=>{ const c=cardsHTML(), heads=[...c.matchAll(/<h3>([^<]+)(?:<small>([^<]+)<\/small>)?/g)].map(m=>[m[1], m[2]||'']), text=c.replace(/<style>[\s\S]*?<\/style>/,'').replace(/<[^>]+>/g,' '), help=$('hint').textContent.replace(/\s+/g,' ');
    return { n:heads.length, tone:heads.find(h=>h[0]==='Tone'), tune:heads.find(h=>h[0]==='Tune'), wobble:heads.find(h=>h[0]==='Wobble'), loops:heads.find(h=>h[0]==='Loops'), synthOnly:heads.filter(h=>/^(OSC|SEQ|LFO|DELAY|REVERB|REC|MIC)$/.test(h[0])).length,
      old:(text.match(/\boscillators?\b|\bsequencer\b|rec block/gi)||[]).length, says:/Sits by a tone block to play it/.test(text) && /Put a room block behind it/.test(text), row:/each printed block/.test($('cardChip').closest('.row').textContent),
      help:{ top:/buttons at the top|More at the top/.test(help), printed:/Each printed block has a card/.test(help), real:/camera, markers, cards, sync, MIDI/.test(help), hands:/the button says Hands/.test(help), grown:/a sequencer|an oscillator/.test(help) } }; });
  const man9 = fs.readFileSync(path.join(ROOT,'docs/10-blocks.md'),'utf8').replace(/\s+/g,' ');
  check('a printed card calls a block what the page and its tile call it, with the synthesiser\'s name small beside it: Tone (OSC), Tune (SEQ), Wobble (LFO), and in its words a neighbour is "a tone block", not an oscillator (fourteen cards were headed OSC, SEQ, LFO and the like, for blocks the tray calls Tone, Tune, Wobble). The row and the help say "each printed block": my voice is on the screen only and has no card',
    sCards.n===41 && sCards.tone && sCards.tone[1]==='OSC' && sCards.tune && sCards.tune[1]==='SEQ' && sCards.wobble && sCards.wobble[1]==='LFO' && sCards.loops && sCards.loops[1]==='' && sCards.synthOnly===0 && sCards.old===0 && sCards.says && sCards.row && sCards.help.printed, sCards);
  check('the help and the manual say what is so: the help no longer puts the buttons "at the top" (on a phone held sideways they are down the right), lists the cards among the real table\'s things, and says the Hands button is short on a narrow phone; the manual gives the voice block\'s ring as its pitch, calls the first screen\'s button Play, lists the cards, and writes the echo\'s third face as the block does',
    !sCards.help.top && sCards.help.real && sCards.help.hands && !sCards.help.grown && /\| \*\*mic\*\* \(voice\) \| LIVE · TUNED \| the pitch of the voice/.test(man9) && !/Switch on fades the first screen/.test(man9) && /camera, calibrate, markers, cards, sync and MIDI/.test(man9) && /1\/8· \(dotted\)/.test(man9), { help:sCards.help });

  // ---- S24 a round cued after its bar line comes in under the one before it, with no step in the sound ---------------------------------------------------------------------------
  /* The page is busy as a bar line goes by: the scheduler's own call for this block is kept back and made a little after the line, as a late tick of the clock makes it. */
  const sLate = await page.evaluate(async()=>{ await BPM9(112); await EMPTY9(); const sr=audio.ctx.sampleRate, bl=16*stepDur(), n=Math.round(bl*sr), b=audio.ctx.createBuffer(1,n,sr), d=b.getChannelData(0), f=471*sr/n; for(let i=0;i<n;i++) d[i]=0.3*Math.sin(TAU*471*i/n);   // one steady note that goes round without a seam
    const rc=spawn('rec', CX, CY-TABLE_R*0.5); rc.ownLoop={ beats:4, buffer:b, ph:0 }; rc.recState='play'; rc.option=0; growSet(); computePatch(); for(let i=0;i<80 && !rc.playing;i++) await WT(30); await AT(LINE9(1, 0.3)+0.3);
    const sb=scheduleBar, kept=[]; let hold=false; window.scheduleBar=function(o, t, barAbs){ if(o===rc && hold){ kept.push([t, barAbs]); return; } return sb.apply(this, arguments); };
    const rows=[]; for(const [by, lo, hi] of [[0.002, 0, 0.045], [0.055, 0.05, 0.1], [0.2, 0.17, 0.45]]){ let row=null;
      for(let go=0; go<12 && !row; go++){ hold=true; kept.length=0; for(let i=0;i<600 && !kept.length;i++) await WT(5); if(!kept.length) break; const [line, barAbs]=kept[0], from=line-0.03;
        if(audio.ctx.currentTime > from-0.012){ hold=false; sb(rc, line, barAbs); await WT(500); continue; }   // (the call came too late to listen from before the line: the next line)
        const tape=TAPE9(rc.amp, from, 0.56); await AT(line+by); const late=audio.ctx.currentTime-line; hold=false; sb(rc, line, barAbs); const a=await tape; if(late<lo || late>hi){ await WT(300); continue; }   // (not as late as was meant: the next line)
        const ix=t=>Math.round((t-from)*sr), step=(i,j)=>{ let m=0; for(let k=Math.max(1,i);k<j && k<a.length;k++) m=Math.max(m, Math.abs(a[k]-a[k-1])); return m; }, w=Math.round(sr/f), lev=i=>RMS9(a, i, i+w), ref=lev(ix(line-0.025));
        let low=9, high=0; for(let t=line-0.004; t<line+late+0.07; t+=0.001){ const v=lev(ix(t))/ref; low=Math.min(low, v); high=Math.max(high, v); }
        row={ lateMs:+(late*1000).toFixed(1), step:+(step(ix(line-0.005), ix(line+late+0.1))/step(1, ix(line-0.012))).toFixed(2), low:+low.toFixed(2), high:+high.toFixed(2), back:+(lev(ix(line+late+0.08))/ref).toFixed(2) }; await WT(300); }
      rows.push(row); }
    window.scheduleBar=sb; await EMPTY9(); return rows; });
  check('a round that is cued after its bar line, because the page was busy as the line went by, comes in with no step in the sound: a take of one steady note, its round cued just after the line, six hundredths of a second after it and a fifth of a second after it. In the first two the round before is still sounding and goes out under the new one, the same sound in step: the note is heard unbroken, its level never off by a tenth. A fifth of a second late the round before has ended softly and the new one comes in under a short fade. In none of them is a step between two samples more than twice the note\'s own (the round before stopped dead three hundredths of a second after the line and the late one came in at full level in the middle of the wave: two clicks)',
    sLate.length===3 && sLate.every(r=>r && r.step<=2 && r.back>=0.9 && r.back<=1.1) && sLate.slice(0,2).every(r=>r.low>=0.9 && r.high<=1.1) && sLate[2].low<0.5, sLate);
  // ---- S25 a side tray's shelf stays where she slid it when the page changes how many pixels it draws ---------------------------------------------------------------------------
  await land9.evaluate(()=>EMPTY9()); await shelf(land9, 'more'); await land9.waitForTimeout(450);   // (the shelf has finished coming in: while it rises its box is 8 px taller)
  const sSlid = await land9.evaluate(()=>{ const el=document.querySelector('#dock2 .spawn[data-type="scene"]'), sh=$('shelves'); el.scrollIntoView({ block:'nearest', inline:'nearest' });
    const ic=el.querySelector('.chipico').getBoundingClientRect(), x=ic.left+ic.width/2, y=ic.top+ic.height/2, under=()=>{ const e=document.elementFromPoint(x, y), b=e && e.closest('.spawn'); return b ? b.dataset.type : null; };
    const out={ x:Math.round(x), y:Math.round(y), slid:Math.round(sh.scrollTop), was:under(), res:[RES_SCALE] }, r0=RES_SCALE;
    RES_SCALE = r0>0.5 ? r0-0.25 : 0.75; resize(); out.res.push(RES_SCALE); out.top=Math.round(sh.scrollTop); out.now=under();   // what frame() does when ninety frames have averaged over 24 ms (or under 13): another resolution, and the page laid out again
    RES_SCALE = r0; resize(); out.top2=Math.round(sh.scrollTop); return out; });
  await land9.touchscreen.tap(sSlid.x, sSlid.y); await land9.waitForTimeout(60); await land9.waitForFunction(()=>!objects.some(o=>o.fly), null, { timeout:4000 }).catch(()=>{});
  sSlid.got = await land9.evaluate(()=>objects.map(o=>o.type).join());
  check('on a phone held sideways the tray\'s shelf stays where she slid it when the page changes how many pixels it draws: More slid down to its last row, the page changes its resolution (as it does by itself when its frames are slow) and the shelf has not moved, Scene is still under the finger, and a tap there puts Scene on the table (the shelf jumped back to its top and the tap took Steps, the button one row above)',
    sSlid.slid>20 && sSlid.top===sSlid.slid && sSlid.top2===sSlid.slid && sSlid.was==='scene' && sSlid.now==='scene' && sSlid.got==='scene', sSlid);
  for(const p of [fone9, land9, desk9]) await p.context().close();
  await page.evaluate(async()=>{ await EMPTY9(); setShelf('blocks'); });
  }

  // ================= the wave step: a wave drawn on the glass beside a block that can use one =================
  // (The owner: "Have we lost the ability to draw waveforms on the surface next to a module that can use one? That was brilliant! Don't lose that." It was still
  // there, in a ring 7 mm wide round a tone on a tablet and 2 mm wide on a phone, read left to right across the screen. These checks hold what replaced that.)
  {
  const HW = ()=>{
    const tri=p=>{ const t=(p*0.5)%1; return t<0.25 ? t*4 : t<0.75 ? 2-t*4 : t*4-4; };
    /* a squiggle: from (x,y) along the unit direction (ux,uy) for len px, `humps` half-waves of height amp, the first of them to the left of the way it travels; 'sine' or 'zig' (spiky) */
    window.SQ=(x,y,ux,uy,len,amp,humps,kind,n)=>{ const pts=[], N=n||36; for(let i=0;i<=N;i++){ const f=i/N, v=kind==='zig' ? tri(f*humps) : Math.sin(Math.PI*f*humps); pts.push([x+ux*len*f+uy*amp*v, y+uy*len*f-ux*amp*v]); } return pts; };
    /* the wave that squiggle is: 64 samples along it, about their mean, the tallest 1 */
    window.SHAPE=(humps,kind)=>{ const y=[]; for(let i=0;i<64;i++){ const f=(i+0.5)/64; y.push(kind==='zig' ? tri(f*humps) : Math.sin(Math.PI*f*humps)); } const m=y.reduce((a,b)=>a+b,0)/64; let pk=0; for(let i=0;i<64;i++){ y[i]-=m; pk=Math.max(pk,Math.abs(y[i])); } return y.map(v=>v/pk); };
    window.CORR=(a,b)=>{ const ma=a.reduce((s,v)=>s+v,0)/a.length, mb=b.reduce((s,v)=>s+v,0)/b.length; let ab=0, aa=0, bb=0; for(let i=0;i<a.length;i++){ ab+=(a[i]-ma)*(b[i]-mb); aa+=(a[i]-ma)**2; bb+=(b[i]-mb)**2; } return ab/Math.sqrt(aa*bb||1); };
    /* a finger draws a line: down, along every point, up */
    window.GO=(id,pts)=>{ FINGER('pointerdown',id,pts[0][0],pts[0][1]); for(let i=1;i<pts.length;i++) FINGER('pointermove',id,pts[i][0],pts[i][1]); FINGER('pointerup',id,pts[pts.length-1][0],pts[pts.length-1][1]); };
    /* twenty squiggles a child might draw beside a block: from each of its four sides, straight away from it with one hump and with two, along that side one way with two humps and the other way with one, and
       slanting away, spiky. Between them they run left to right, right to left, downwards, upwards and on four slants. gap: how far outside the curve drawn round the block they begin */
    window.TWENTY=(o,gap,L,A)=>{ const k=OFF; OFF=offOf(o); const R=R_ARC1(); OFF=k; const out=[];
      for(const [side,ux,uy] of [['right',1,0],['left',-1,0],['above',0,-1],['below',0,1]]){ const tx=-uy, ty=ux, d=R+gap;
        out.push({ side, name:'away, one hump', humps:1, kind:'sine', pts:SQ(o.x+ux*d, o.y+uy*d, ux, uy, L, A, 1, 'sine') });
        out.push({ side, name:'away, two humps', humps:2, kind:'sine', pts:SQ(o.x+ux*d, o.y+uy*d, ux, uy, L, A, 2, 'sine') });
        out.push({ side, name:'along, two humps', humps:2, kind:'sine', pts:SQ(o.x+ux*(d+A)-tx*L/2, o.y+uy*(d+A)-ty*L/2, tx, ty, L, A, 2, 'sine') });
        out.push({ side, name:'along the other way, one hump', humps:1, kind:'sine', pts:SQ(o.x+ux*(d+A)+tx*L/2, o.y+uy*(d+A)+ty*L/2, -tx, -ty, L, A, 1, 'sine') });
        out.push({ side, name:'slanting away, spiky', humps:4, kind:'zig', pts:SQ(o.x+ux*d, o.y+uy*d, (ux+tx)*Math.SQRT1_2, (uy+ty)*Math.SQRT1_2, L, A, 4, 'zig') }); }
      return out; };
    /* the table as it stands, what a stroke changed on it, and the table put back */
    window.KEEPW=()=>objects.map(o=>({ o, option:o.option, wave:o.customWave, sync:o.waveSync, muted:!!o.muted, x:o.x, y:o.y, angle:o.angle, arc:o.arc, piano:!!o.piano }));
    window.WHATW=sn=>{ const out={ wave:null, cuts:0, other:[] }; for(const s of sn){ const o=s.o; if(o.customWave!==s.wave && o.customWave) out.wave={ id:o.id, y:o.customWave.slice(), face:o.option }; else if(o.option!==s.option) out.other.push(o.type+' face');
        if(!!o.muted!==s.muted) out.cuts++; if(o.x!==s.x || o.y!==s.y) out.other.push(o.type+' moved'); if(o.angle!==s.angle) out.other.push(o.type+' ring'); if(o.arc!==s.arc) out.other.push(o.type+' level'); if(!!o.piano!==s.piano) out.other.push(o.type+' keys'); } return out; };
    window.BACKW=sn=>{ for(const s of sn){ const o=s.o; o.option=s.option; o.customWave=s.wave; o.waveSync=s.sync; if(!!o.muted!==s.muted) setMuted(o,s.muted); o.x=s.x; o.y=s.y; o.angle=s.angle; o.arc=s.arc; o.piano=s.piano; } undoStack.length=0; undoLook(); doodleFx=null; };
    /* how much of the block's colour is drawn in a box on the glass (the tone's yellow, the wobble's purple) */
    window.INKW=(x,y,r,test)=>{ const d=scene.getContext('2d').getImageData(Math.round((x-r)*DPR), Math.round((y-r)*DPR), Math.max(1,Math.round(2*r*DPR)), Math.max(1,Math.round(2*r*DPR))).data; let n=0; for(let i=0;i<d.length;i+=4) if(test(d[i],d[i+1],d[i+2])) n++; return n; };
    window.YELLOW=(r,g,b)=>r>190 && g>120 && b<150 && r-b>70;
    /* what a tone is sounding: the strength of its first six harmonics at the speakers, over the quarter of a second of sound that begins now (or at `from`), by the sound's own
       clock and sample for sample: a page that is late in asking, or in being answered, hears the same stretch */
    window.HARM=async(o, ms, from)=>{ const blocks=[], sr=audio.ctx.sampleRate, t0=from==null ? audio.ctx.currentTime : from, t1=t0+(ms||250)/1000; const tap=pcmTap(audio.outEnd,(t,d)=>blocks.push({ t, d:new Float32Array(d) }));
      while(audio.ctx.currentTime < t1+0.04) await WT(8); await WT(40); tap.stop(); const a=[]; for(const b of blocks) for(let i=0;i<b.d.length;i++){ const t=b.t+i/sr; if(t>=t0 && t<t1) a.push(b.d[i]); }
      const f0=oscFreq(o), mag=h=>{ let re=0, im=0; for(let i=0;i<a.length;i++){ const ph=TAU*f0*h*i/sr; re+=a[i]*Math.cos(ph); im+=a[i]*Math.sin(ph); } return Math.hypot(re,im)/Math.max(1,a.length); }, out=[1,2,3,4,5,6].map(mag); out.heard=+(a.length/sr).toFixed(3); return out; };
  };
  const PHONE_W=IPAD_UA.replace('iPad','iPhone'), DESK_W='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
  const padW = await open({ width:1180, height:820 }); await padW.evaluate(HW);
  const foneW = await open({ width:390, height:844 }, PHONE_W); await foneW.evaluate(HW);
  const deskW = await open({ width:1440, height:900 }, DESK_W, { desktop:true }); await deskW.evaluate(HW);
  const oneTone = async p=>{ await p.evaluate(()=>{ CLR(); AUD.length=0; }); await p.waitForTimeout(300); await p.evaluate(()=>setShelf('blocks')); await p.waitForTimeout(200);
    if(p===deskW){ await p.click('#dock .spawn[data-type="osc"]'); await p.waitForFunction(()=>objects.length===1 && !objects.some(o=>o.fly), null, { timeout:4000 }); } else await tapType(p, 'osc');
    await p.waitForTimeout(900); await p.evaluate(()=>{ AUD.length=0; growSet(); undoStack.length=0; }); };

  const r3=h=>+(h[2]/Math.max(1e-9,h[0])).toFixed(2);   // how much of a tone is on its third harmonic, against its first
  // ---- W1 twenty squiggles beside one tone, on a tablet and on a phone ----------------------------------------------------------------------------------------------
  const twenty = async (p, L, A, gaps, pxmm)=>{ await oneTone(p);
    return p.evaluate(({ L, A, gaps, pxmm })=>{ const o=objects[0], B=waveBand(o), k=OFF; OFF=offOf(o); const R=R_ARC1(); OFF=k;
      const out={ S:+S.toFixed(3), far:+(Math.hypot(o.x-CX,o.y-CY)/TABLE_R).toFixed(2), drawn:+R.toFixed(1), zone:+B.r0.toFixed(1), reach:+B.r1.toFixed(1), wide:+(B.r1-B.r0).toFixed(1), wideMm:+((B.r1-B.r0)/pxmm).toFixed(1), rows:[] };
      for(const gap of gaps){ const row={ gap, mm:+(gap/pxmm).toFixed(1), glass:0, hers:0, bad:[] };
        for(const q of TWENTY(o, gap, L, A)){ if(document.elementFromPoint(q.pts[0][0], q.pts[0][1])!==canvas) continue; row.glass++;   // (a line cannot begin under the header or the tray)
          const sn=KEEPW(), n0=undoStack.length; GO(40, q.pts); const d=WHATW(sn), like=d.wave ? CORR(d.wave.y, SHAPE(q.humps, q.kind)) : 0;
          const ok=!!d.wave && d.wave.id===o.id && like>=0.9 && !d.cuts && !d.other.length && o.option===OSC_DRAWN && undoStack.length===n0+1 && readout(o)[0]==='Tone · drawn';
          if(ok) row.hers++; else row.bad.push(q.side+', '+q.name+': '+(d.wave ? 'like '+like.toFixed(2) : 'no wave')+(d.cuts ? ', cut '+d.cuts : '')+(d.other.length ? ', '+d.other.join() : ''));
          BACKW(sn); }
        out.rows.push(row); }
      return out; }, { L, A, gaps, pxmm }); };
  const t20pad = await twenty(padW, 135, 31, [21, 42, 73], 132/25.4), t20fone = await twenty(foneW, 95, 25, [26, 51], 163/25.4);
  check('twenty squiggles a child might draw beside a tone block on a tablet all become its wave, the wave that was drawn, the right way up: one hump and two, spiky and smooth, from each side of the block, drawn left to right, right to left, downwards, upwards and on the slant, begun 4, 8 and 14 mm outside the curve drawn round the block. Each is one undo step, cuts no line (the tone\'s own line to the middle lies across several of them) and changes nothing else (in the build of 30 December 7, 8 and none of the twenty did; in September 14, 16 and 4, only 8 of them the wave that was drawn)',
    t20pad.rows.length===3 && t20pad.rows.every(r=>r.glass===20 && r.hers===20), { S:t20pad.S, rows:t20pad.rows.map(r=>r.mm+' mm: '+r.hers+' of '+r.glass+(r.bad.length ? ' ('+r.bad.join('; ')+')' : '')) });
  check('and on a phone: begun 4 and 8 mm outside the curve, every one of the twenty that can begin on the glass becomes the wave that was drawn (two of the forty would begin under the header or the tray), where on 30 December 8 and none did',
    t20fone.rows.length===2 && t20fone.rows.every(r=>r.glass>=18 && r.hers===r.glass), { S:t20fone.S, rows:t20fone.rows.map(r=>r.mm+' mm: '+r.hers+' of '+r.glass+(r.bad.length ? ' ('+r.bad.join('; ')+')' : '')) });

  // ---- W2 the band has real width on every screen -------------------------------------------------------------------------------------------------------------------
  const bandMap = (p, L, A)=>p.evaluate(({ L, A })=>{ const o=objects[0], B=waveBand(o), out={ inside:0, hers:0, beyond:0, beyondWaves:0, bad:[] };
    const tryAt=(x,y)=>{ let n=0, any=0; for(const [ux,uy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const sn=KEEPW(); GO(41, SQ(x,y,ux,uy,L,A,2,'sine')); const d=WHATW(sn); if(d.wave) any++; if(d.wave && d.wave.id===o.id && CORR(d.wave.y, SHAPE(2,'sine'))>=0.9 && !d.cuts && !d.other.length) n++; BACKW(sn); } return { n, any }; };
    for(let a=0;a<360;a+=15){ const ca=Math.cos(a*Math.PI/180), sa=Math.sin(a*Math.PI/180);
      for(let r=B.r0+2; r<=B.r1-2; r+=6){ const x=o.x+ca*r, y=o.y+sa*r; if(document.elementFromPoint(x,y)!==canvas || Math.hypot(x-CX,y-CY)<=centreR()+2) continue;   // (the dot in the middle is Hush, whatever stands near it)
        out.inside++; const t=tryAt(x,y); if(t.n===4) out.hers++; else if(out.bad.length<4) out.bad.push(a+' deg, '+Math.round(r)+' px: '+t.n+' of 4'); }
      { const r=B.r1+6, x=o.x+ca*r, y=o.y+sa*r; if(document.elementFromPoint(x,y)===canvas && Math.hypot(x-CX,y-CY)>centreR()+2){ out.beyond++; out.beyondWaves+=tryAt(x,y).any; } } }
    return Object.assign(out, { zone:+B.r0.toFixed(1), reach:+B.r1.toFixed(1), wide:+(B.r1-B.r0).toFixed(1) }); }, { L, A });
  const bandPad = await bandMap(padW, 135, 31), bandFone = await bandMap(foneW, 95, 25); await oneTone(deskW); const bandDesk = await bandMap(deskW, 135, 31);
  check('round a tone a line may begin anywhere from the edge of the block\'s own touch zone out to a block and a quarter further, and never less than 76 px: a band 105 px (20 mm) wide on a tablet, 76 px (12 mm) on a phone and 81 px under a mouse, where it was 39, 15 and 33 px. From every place in it (every 15 degrees round the block, every 6 px outwards) a squiggle drawn to the right, to the left, downwards and upwards becomes the wave that was drawn; begun 6 px beyond it, none does',
    [bandPad, bandFone, bandDesk].every(b=>b.inside>=150 && b.hers===b.inside && b.beyond>=12 && b.beyondWaves===0) && bandPad.wide>=100 && bandFone.wide>=76 && bandDesk.wide>=78, { tablet:bandPad, phone:bandFone, desktop:bandDesk });

  // ---- W3 the same line is the same wave whichever way across the table it is drawn -----------------------------------------------------------------------------------
  const turns = await padW.evaluate(()=>{ const o=objects[0], B=waveBand(o), base=[], sx=o.x+(CX-o.x)/Math.hypot(CX-o.x,CY-o.y)*(B.r0+B.r1)/2, sy=o.y+(CY-o.y)/Math.hypot(CX-o.x,CY-o.y)*(B.r0+B.r1)/2;
    for(let i=0;i<=44;i++){ const f=i/44; base.push([f*132, 26*Math.sin(Math.PI*f*3)*(0.45+0.7*f)+9*Math.sin(TAU*f*2.5)]); }   // a lopsided line, so that no way of misreading it gives the same wave: x along the way it goes, y to the left of that
    const want=(()=>{ const y=[]; for(let i=0;i<64;i++){ const f=(i+0.5)/64; y.push(26*Math.sin(Math.PI*f*3)*(0.45+0.7*f)+9*Math.sin(TAU*f*2.5)); } const m=y.reduce((a,b)=>a+b,0)/64; return y.map(v=>v-m); })();
    const draw=(deg, back)=>{ const a=deg*Math.PI/180, c=Math.cos(a), s=Math.sin(a), pts=base.map(([u,v])=>[sx+u*c+v*s, sy+u*s-v*c]); if(back){ const e=pts[pts.length-1], dx=sx-e[0], dy=sy-e[1]; pts.reverse(); for(const p of pts){ p[0]+=dx; p[1]+=dy; } }
      const sn=KEEPW(); GO(42, pts); const d=WHATW(sn), w=d.wave && d.wave.y; BACKW(sn); return w; };
    const names={ 0:'left to right', 90:'top to bottom', 180:'right to left', 270:'bottom to top', 45:'down to the right', 135:'down to the left', 225:'up to the left', 315:'up to the right' }, first=draw(0), rows=[];
    for(const deg of [0,90,180,270,45,135,225,315]){ const w=draw(deg); rows.push({ way:names[deg], made:!!w, off:w && first ? +Math.max(...w.map((v,i)=>Math.abs(v-first[i]))).toFixed(3) : null }); }
    const back=draw(0, true);
    return { rows, like:first ? +CORR(first, want).toFixed(3) : 0, backwards:back && first ? +CORR(back, first.slice().reverse().map(v=>-v)).toFixed(3) : 0 }; });
  check('a line is read along the way it was drawn, from where she started to where she ended, with the side to the left of that way as up: the same lopsided squiggle drawn left to right, top to bottom, right to left, bottom to top and on the four slants is the same wave each time, sample for sample (it was read left to right across the screen: drawn downwards it was no wave, or not the one drawn). The same picture drawn from its other end is that wave backwards and upside down, which sounds the same',
    turns.rows.length===8 && turns.rows.every(r=>r.made && r.off<=0.02) && turns.like>=0.98 && turns.backwards>=0.98, turns);

  // ---- W4 a stroke that starts outside every band still cuts and never rewrites a sound; one in the band is a wave, or, if it is straight, a cut ---------------------------------------------
  const cutW = await padW.evaluate(async()=>{ CLR(); await WT(250); const T=spawn('osc', CX-TABLE_R*0.5, CY), Lp=spawn('sampler', CX+TABLE_R*0.55, CY+TABLE_R*0.45); setOption(T, 1); computePatch(); growSet(); await WT(500); undoStack.length=0;
    const B=waveBand(T), out={ reach:Math.round(B.r1) }, wavy=(x0,y0,x1,y1,amp)=>{ const L=Math.hypot(x1-x0,y1-y0); return SQ(x0,y0,(x1-x0)/L,(y1-y0)/L,L,amp,4,'sine',40); }, state=()=>({ face:T.option, wave:!!T.customWave, tone:!!T.muted, loop:!!Lp.muted, undo:undoStack.length });
    /* a swipe begun out on the glass, beyond the tone's band and nearer the loops block: it crosses the loop's line, and runs on into the tone's band */
    { const p=wavy(CX+190, CY-40, CX-30, CY+110, 14); out.swipeFrom={ px:Math.round(Math.hypot(p[0][0]-T.x, p[0][1]-T.y)), claimed:!!waveBlockAt(p[0][0], p[0][1]), endsIn:Math.round(Math.hypot(p[p.length-1][0]-T.x, p[p.length-1][1]-T.y)) };
      FINGER('pointerdown',43,p[0][0],p[0][1]); for(let i=1;i<24;i++) FINGER('pointermove',43,p[i][0],p[i][1]); await WT(350);
      out.swipeInk=INKW(p[12][0], p[12][1], 10, YELLOW); for(let i=24;i<p.length;i++) FINGER('pointermove',43,p[i][0],p[i][1]); FINGER('pointerup',43,p[p.length-1][0],p[p.length-1][1]); await WT(60); out.swipe=state(); }
    doUndo(); await WT(350); const T2=objects.find(q=>q.type==='osc'), L2=objects.find(q=>q.type==='sampler'); out.swipeUndone={ loop:!!L2.muted, undo:undoStack.length };
    return out; });
  const drawW = await padW.evaluate(async()=>{ const T=objects.find(q=>q.type==='osc'), Lp=objects.find(q=>q.type==='sampler'), out={}, state=()=>({ face:T.option, wave:!!T.customWave, tone:!!T.muted, loop:!!Lp.muted, undo:undoStack.length });
    const wavy=(x0,y0,x1,y1,amp,humps)=>{ const L=Math.hypot(x1-x0,y1-y0); return SQ(x0,y0,(x1-x0)/L,(y1-y0)/L,L,amp,humps||4,'sine',40); }; undoStack.length=0;
    const crosses=(p,o)=>{ const k=OFF; OFF=offOf(o); const s=connEnds(o); OFF=k; let n=0; for(let i=1;i<p.length;i++) if(segIntersect({ x:p[i-1][0], y:p[i-1][1] }, { x:p[i][0], y:p[i][1] }, { x:s.x1, y:s.y1 }, { x:s.x2, y:s.y2 })) n++; return n; };
    /* begun in the band and drawn straight across the tone's own line: seen while the finger is still down */
    { const p=wavy(T.x+130, T.y-60, T.x+130, T.y+60, 16); out.crossesOwn=crosses(p, T); FINGER('pointerdown',44,p[0][0],p[0][1]); for(let i=1;i<30;i++) FINGER('pointermove',44,p[i][0],p[i][1]); await WT(350);
      const dr=drags.get(44); out.held={ forTone:!!dr && dr.wave===T.id, ink:INKW(p[14][0], p[14][1], 10, YELLOW), inBlock:!!wavePen(T), cutsSoFar:!!T.muted, faceSoFar:T.option };
      for(let i=30;i<p.length;i++) FINGER('pointermove',44,p[i][0],p[i][1]); FINGER('pointerup',44,p[p.length-1][0],p[p.length-1][1]); await WT(60); out.across=state(); }
    doUndo(); await WT(350);
    return out; });
  const drawW2 = await padW.evaluate(async()=>{ let T=objects.find(q=>q.type==='osc'), Lp=objects.find(q=>q.type==='sampler'); const out={}, state=()=>({ face:T.option, wave:!!T.customWave, tone:!!T.muted, loop:!!Lp.muted, undo:undoStack.length }); undoStack.length=0;
    const wavy=(x0,y0,x1,y1,amp,humps)=>{ const L=Math.hypot(x1-x0,y1-y0); return SQ(x0,y0,(x1-x0)/L,(y1-y0)/L,L,amp,humps||4,'sine',40); };
    const crosses=(p,o)=>{ const k=OFF; OFF=offOf(o); const s=connEnds(o); OFF=k; let n=0; for(let i=1;i<p.length;i++) if(segIntersect({ x:p[i-1][0], y:p[i-1][1] }, { x:p[i][0], y:p[i][1] }, { x:s.x1, y:s.y1 }, { x:s.x2, y:s.y2 })) n++; return n; };
    /* begun in the band, a straight swipe across the tone's line: she is cutting that line, not drawing a wave */
    { const p=wavy(T.x+130, T.y-45, T.x+130, T.y+45, 0); out.straightCrosses=crosses(p, T); GO(45, p); await WT(60); out.straight=state(); doUndo(); await WT(350); T=objects.find(q=>q.type==='osc'); Lp=objects.find(q=>q.type==='sampler'); out.straightUndone=!T.muted; undoStack.length=0; }
    /* begun in the band and drawn on across the loop's line, far outside the band */
    { const p=wavy(T.x+150, T.y-70, CX+120, CY+160, 18, 6); out.longCrosses=crosses(p, Lp); out.longEnds=Math.round(Math.hypot(p[p.length-1][0]-T.x, p[p.length-1][1]-T.y)); GO(45, p); await WT(60); out.long=state(); }
    doUndo(); await WT(350); const T3=objects.find(q=>q.type==='osc'); undoStack.length=0;
    /* a tap on the tone's line, inside the band, is still a tap on a line: it cuts, and mends */
    { const x=T3.x+110, y=T3.y; FINGER('pointerdown',46,x,y); FINGER('pointerup',46,x,y); await WT(60); out.tapCut=!!T3.muted; FINGER('pointerdown',46,x,y); FINGER('pointerup',46,x,y); await WT(60); out.tapMend=!T3.muted; out.tapFace=T3.option; }
    return out; });
  check('a swipe that begins out on the glass, beyond every band, is still a swipe: begun '+cutW.swipeFrom.px+' px from the tone (its band ends at '+cutW.reach+') it cuts the loop\'s line it crosses, is drawn in the pale colour of a swipe and not the tone\'s, and leaves the tone\'s sound alone although it runs on to within '+cutW.swipeFrom.endsIn+' px of it; Undo mends the line',
    !cutW.swipeFrom.claimed && cutW.swipeFrom.px>cutW.reach && cutW.swipeFrom.endsIn<cutW.reach && cutW.swipe.loop && !cutW.swipe.wave && cutW.swipe.face===1 && !cutW.swipe.tone && cutW.swipe.undo===1 && cutW.swipeInk===0 && !cutW.swipeUndone.loop, cutW);
  check('a line begun in a tone\'s band is that tone\'s wave from the moment it starts: while the finger is still down it is drawn in the tone\'s own colour and the tone shows the wave it has come to, though nothing has changed yet; drawn straight across the tone\'s own line it becomes the wave and the line is not cut; a straight swipe from there across the tone\'s line is no wave: it cuts the line, leaves the sound alone, and Undo mends it (it did nothing at all); and one drawn on across another block\'s line, '+drawW2.longEnds+' px away, becomes the wave and cuts nothing. A tap on a line inside the band still cuts it, and mends it',
    drawW.crossesOwn>=1 && drawW2.straightCrosses>=1 && drawW2.longCrosses>=1 && drawW.held.forTone && drawW.held.ink>=12 && drawW.held.inBlock && !drawW.held.cutsSoFar && drawW.held.faceSoFar===1 && drawW.across.face===6 && drawW.across.wave && !drawW.across.tone && !drawW.across.loop && drawW.across.undo===1
    && drawW2.straight.face===1 && !drawW2.straight.wave && drawW2.straight.tone && !drawW2.straight.loop && drawW2.straight.undo===1 && drawW2.straightUndone && drawW2.long.face===6 && !drawW2.long.loop && !drawW2.long.tone && drawW2.long.undo===1 && drawW2.tapCut && drawW2.tapMend && drawW2.tapFace===1, { crossesOwnLine:drawW.crossesOwn, held:drawW.held, across:drawW.across, more:drawW2 });

  // ---- W5 let go: it flies in, the label says so, the sound changes at once; one Undo; a tap goes on and the wave is kept ------------------------------------------------
  const letGo = await padW.evaluate(async()=>{ CLR(); await WT(250); const o=spawn('osc', CX-TABLE_R*0.35, CY-TABLE_R*0.3); computePatch(); growSet(); await WT(600); undoStack.length=0; const out={};
    out.before={ label:readout(o)[0], faces:nFaces(o), h:await HARM(o) };
    const p=SQ(o.x+waveBand(o).r0+30, o.y-20, 1, 0, 150, 30, 6, 'sine', 48); GO(47, p); const up=audio.ctx.currentTime;
    out.flying=!!doodleFx && doodleFx.id===o.id && !doodleFx.lost; out.after={ label:readout(o)[0], face:o.option, faces:nFaces(o), undo:undoStack.length, h:await HARM(o, 250, up) }; out.heardS=out.after.h.heard;   // the quarter of a second of sound that begins as the finger lifts
    await WT(500); out.landed=!doodleFx; out.flashed=visNow()-o.flashAt<1.2; const wave=o.customWave.slice();
    /* a tap on the middle goes on to the next face, and on round; the wave is kept and is the last face of the row */
    const tap=()=>{ FINGER('pointerdown',48,o.x,o.y); FINGER('pointerup',48,o.x,o.y); }; out.taps=[]; for(let i=0;i<7;i++){ tap(); await WT(40); out.taps.push(o.option); if(i===0) out.afterTap={ label:readout(o)[0], kept:!!o.customWave && String(o.customWave)===String(wave), faces:nFaces(o), h:await HARM(o) }; }
    out.backAtWave={ label:readout(o)[0], same:String(o.customWave)===String(wave), h:await HARM(o) };
    tap(); await WT(40); const k=OFF; OFF=offOf(o); const rp=(R_ARC0()+R_ARC1())/2; OFF=k; FINGER('pointerdown',48,o.x-8,o.y+rp); FINGER('pointerup',48,o.x-8,o.y+rp); await WT(40); out.dotsBack={ from:0, to:o.option };   // on the sine, a tap on the dots left of the middle: the face before, which is the wave
    return out; });
  const undoneW = await padW.evaluate(async()=>{ CLR(); await WT(250); const o=spawn('osc', CX-TABLE_R*0.35, CY-TABLE_R*0.3); setOption(o, 3); computePatch(); growSet(); await WT(500); undoStack.length=0; const out={};
    GO(47, SQ(o.x+waveBand(o).r0+30, o.y-20, 1, 0, 150, 30, 6, 'sine', 48)); await WT(60); out.drawn={ face:o.option, undo:undoStack.length }; doUndo(); await WT(400); const b=objects.find(q=>q.type==='osc'); out.undone={ face:b.option, wave:!!b.customWave, undo:undoStack.length, label:readout(b)[0], h:await HARM(b) }; return out; });
  check('when she lets go the line flies into the block, the block flashes and its label says "Tone · drawn", and the sound has changed at once: a sine (all of it on its first harmonic) with three whole waves drawn beside it sounds its third harmonic in the quarter of a second of sound that begins as the finger lifts (by the clock of the sound itself). It is one undo step, and Undo gives back the face and the sound there were',
    letGo.flying && letGo.landed && letGo.flashed && letGo.before.label==='Tone · sine' && r3(letGo.before.h)<0.1 && letGo.after.label==='Tone · drawn' && letGo.after.face===6 && r3(letGo.after.h)>3 && letGo.heardS>=0.2 && letGo.heardS<=0.25 && letGo.after.undo===1
    && undoneW.drawn.face===6 && undoneW.drawn.undo===1 && undoneW.undone.face===3 && !undoneW.undone.wave && undoneW.undone.undo===0 && undoneW.undone.label==='Tone · triangle' && r3(undoneW.undone.h)<1, { before:r3(letGo.before.h), after:r3(letGo.after.h), secondsHeard:letGo.heardS, label:letGo.after.label, undone:undoneW.undone.label, undoneThird:r3(undoneW.undone.h) });
  const missW = await padW.evaluate(async()=>{ CLR(); await WT(250); let T=spawn('osc', CX-TABLE_R*0.2, CY); setOption(T, 1); computePatch(); growSet(); await WT(500);
    const B=waveBand(T), r=B.r0+10, out={ n:0, wrote:0, drew:0 }, said=()=>{ T=objects.find(q=>q.type==='osc'); return !!T.customWave || T.option!==1; }, back=async()=>{ T=objects.find(q=>q.type==='osc'); T.customWave=null; setOption(T, 1); undoStack.length=0; await WT(30); };
    const arc=(a0,da)=>Array.from({length:40}, (_,i)=>[T.x+Math.cos(a0+da*i/39)*r, T.y+Math.sin(a0+da*i/39)*r]), bow=(a,L,h)=>{ const ux=Math.cos(a), uy=Math.sin(a); return Array.from({length:40}, (_,i)=>{ const f=i/39, b=Math.sin(Math.PI*f)*h; return [T.x+ux*(r+L*f)-uy*b, T.y+uy*(r+L*f)+ux*b]; }); };
    for(const a0 of [0, 1.6, 3.1, 4.7]) for(const da of [0.9, -1.5]){ GO(48, arc(a0, da)); await WT(20); out.n++; if(said()) out.wrote++; await back(); }     // sliding round it, a hair outside the ring
    for(const a of [0.2, 1.9, 3.4, 5.0]){ GO(48, bow(a, 190, 18)); await WT(20); out.n++; if(said()) out.wrote++; await back(); }                              // reached for, missed and dragged away
    for(const a of [0.4, 2.2, 4.1]){ const c=[T.x+Math.cos(a)*(r+20), T.y+Math.sin(a)*(r+20)]; GO(48, SQ(c[0], c[1], -Math.sin(a), Math.cos(a), 170, 20, 3, 'sine', 40)); await WT(20); if(said()) out.drew++; await back(); }
    return out; });
  check('a finger that misses the block by a hair rewrites nothing: eight slides round it just outside its ring and four slightly bowed drags away from it leave the sound as it was, while three real squiggles drawn in the same places are three waves (such misses rewrote the sound three times in four)', missW.n===12 && missW.wrote===0 && missW.drew===3, missW);
  const newestW = await padW.evaluate(async()=>{ CLR(); await WT(200); const T=spawn('osc', CX-TABLE_R*0.4, CY), Z=spawn('scene', CX+TABLE_R*0.4, CY); computePatch(); await WT(200); const wave=k=>Array.from({length:64},(_,i)=>+Math.sin(TAU*k*i/64).toFixed(3));
    T.customWave=wave(1); setOption(T, DRAWN.osc); sceneCapture(Z); T.customWave=wave(3); setOption(T, 0); const want=String(T.customWave);
    Z.angle=TAU*0.99; sceneMorph(Z); sceneApply(Z.morphTarget, 1, 1, Z); const during=String(T.customWave)===String(wave(1)); Z.angle=0; sceneMorph(Z); return { during, after:String(T.customWave)===want, face:T.option }; });
  check('a scene block turned up and back down gives back the newest wave she drew, even where another face was up when it was turned (the older wave in the picture took its place for good)', newestW.during && newestW.after && newestW.face===0, newestW);

  check('a tap on the block still goes on to its next face, and the wave she drew is kept as one more face, the last dot of the row: the tone has six faces before and seven after; one tap gives the sine again (and sounds it), six more come round to "Tone · drawn" with the very wave she drew, sounding as it did; and from the sine a tap on the dots to the left goes straight back to it (a tap used to leave a drawn wave behind for good)',
    letGo.before.faces===6 && letGo.after.faces===7 && letGo.taps.join()==='0,1,2,3,4,5,6' && letGo.afterTap.label==='Tone · sine' && letGo.afterTap.kept && letGo.afterTap.faces===7 && r3(letGo.afterTap.h)<0.1 && letGo.backAtWave.label==='Tone · drawn' && letGo.backAtWave.same && r3(letGo.backAtWave.h)>3 && letGo.dotsBack.to===6, { taps:letGo.taps, afterTap:letGo.afterTap.label, third:[r3(letGo.afterTap.h), r3(letGo.backAtWave.h)], dots:letGo.dotsBack });

  // ---- W6 it survives a reload, a scene block, a link, My tables, Empty table and Undo ----------------------------------------------------------------------------------
  const againW = async p=>{ await p.reload(); await p.tap('#begin'); await p.waitForTimeout(600); await p.evaluate(HELP); await p.evaluate(HW); };
  const keptW = await padW.evaluate(async()=>{ CLR(); await WT(250); const o=spawn('osc', CX-TABLE_R*0.35, CY-TABLE_R*0.3); computePatch(); growSet(); await WT(500);
    GO(49, SQ(o.x+waveBand(o).r0+30, o.y-20, 1, 0, 150, 30, 6, 'sine', 48)); await WT(1000); return { wave:String(o.customWave), face:o.option, json:JSON.stringify(sceneJSON()) }; });
  await againW(padW);
  const reloadW = await padW.evaluate(async()=>{ await WT(400); const o=objects.find(q=>q.type==='osc'); return o ? { n:objects.length, face:o.option, wave:String(o.customWave), label:readout(o)[0], h:await HARM(o) } : null; });
  /* the link: the table as the share button writes it, opened in a browser that has never seen this table */
  const linkW = await (async()=>{ const enc = await padW.evaluate(()=>btoa(unescape(encodeURIComponent(JSON.stringify(sceneJSON())))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''));
    const ctx = await browser.newContext({ viewport:{ width:1180, height:820 }, hasTouch:true, isMobile:true, userAgent:IPAD_UA }), pg = await ctx.newPage(); pg.on('pageerror', e=>errors.push('pageerror: '+e.message));
    await pg.route('**/*', r=>{ const u=new URL(r.request().url()); if(u.hostname!=='localhost') return r.abort(); const f=path.join(ROOT,u.pathname); if(!fs.existsSync(f)) return r.fulfill({status:404,body:''}); r.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(f)}); });
    await pg.addInitScript(MEDIA); await pg.goto('http://localhost/prototype/index.html#jam='+enc); await pg.tap('#begin'); await pg.waitForTimeout(600);
    const out = await pg.evaluate(()=>{ const o=objects.find(q=>q.type==='osc'); return o ? { n:objects.length, face:o.option, wave:String(o.customWave), label:readout(o)[0] } : null; }); await ctx.close(); return out; })();
  const sceneW = await padW.evaluate(async()=>{ const o=objects.find(q=>q.type==='osc'), first=String(o.customWave), out={}; const sc=spawn('scene', CX+TABLE_R*0.4, CY+TABLE_R*0.3); sc.arc=0; computePatch(); growSet(); await WT(300);
    sceneCapture(sc);                                                                                   // the scene block keeps a picture of the table: the tone with its drawn wave up
    GO(50, SQ(o.x+waveBand(o).r0+30, o.y-20, 1, 0, 150, 30, 4, 'zig', 48)); await WT(100); out.second={ differs:String(o.customWave)!==first, face:o.option };   // then she draws another
    sc.angle=TAU*0.9; sceneMorph(sc); await WT(500); out.turned={ face:o.option, first:String(o.customWave)===first, h:await HARM(o) };                              // the scene block turned to its picture: the wave of the picture
    sc.angle=TAU*0.1; sceneMorph(sc); await WT(500); out.back={ face:o.option, second:String(o.customWave)!==first };                                               // and turned back: the one she drew since
    sc.angle=0; sceneMorph(sc); await WT(300); setOption(o, 1); await WT(100); out.saw={ face:o.option, keeps:String(o.customWave)!==first && !!o.customWave };                                 // the scene block turned right down, and the tone tapped on to its saw
    sc.angle=TAU*0.9; sceneMorph(sc); await WT(500); out.fromSaw={ face:o.option, first:String(o.customWave)===first, label:readout(o)[0], h:await HARM(o) };          // from another face altogether
    sc.angle=0; sceneMorph(sc); await WT(300); out.home={ face:o.option, label:readout(o)[0] }; destroyObject(sc); computePatch(); await WT(200); return out; });
  const tablesW = await padW.evaluate(async()=>{ const o=objects.find(q=>q.type==='osc'), out={}; GO(50, SQ(o.x+waveBand(o).r0+30, o.y-20, 1, 0, 150, 30, 6, 'sine', 48)); await WT(300); const wave=String(o.customWave); out.face=o.option; undoStack.length=0;
    slotKeep(0); await WT(100); clearTable(); await WT(700); out.empty=objects.length; slotOpen(0); await WT(900); let b=objects.find(q=>q.type==='osc'); out.opened=b ? { face:b.option, same:String(b.customWave)===wave, label:readout(b)[0], h:await HARM(b) } : null;
    clearTable(); await WT(700); out.empty2=objects.length; doUndo(); await WT(900); b=objects.find(q=>q.type==='osc'); out.undone=b ? { face:b.option, same:String(b.customWave)===wave, label:readout(b)[0], h:await HARM(b) } : null;
    tables[0]=null; slotsStore(); slotsDraw(); return out; });
  check('a drawn wave is kept with its table: after a reload the tone still says "Tone · drawn" and plays the very wave she drew (its third harmonic, as before); the link the share button writes, opened in a browser that has never seen the table, brings the same wave; a scene block that took a picture of the table while the wave was up brings that wave back when it is turned to the picture, though she has drawn another since or tapped the tone on to its saw, and gives the later one back when it is turned away; a table kept under My tables, emptied with Empty table and opened again has it; and so has a table emptied and then brought back with Undo',
    !!reloadW && reloadW.n===1 && reloadW.face===6 && reloadW.wave===keptW.wave && reloadW.label==='Tone · drawn' && r3(reloadW.h)>3 && !!linkW && linkW.face===6 && linkW.wave===keptW.wave && linkW.label==='Tone · drawn'
    && sceneW.second.differs && sceneW.turned.face===6 && sceneW.turned.first && r3(sceneW.turned.h)>3 && sceneW.back.face===6 && sceneW.back.second && sceneW.saw.face===1 && sceneW.saw.keeps && sceneW.fromSaw.face===6 && sceneW.fromSaw.first && sceneW.fromSaw.label==='Tone · drawn' && r3(sceneW.fromSaw.h)>3 && sceneW.home.face===1
    && tablesW.face===6 && tablesW.empty===0 && !!tablesW.opened && tablesW.opened.face===6 && tablesW.opened.same && r3(tablesW.opened.h)>3 && tablesW.empty2===0 && !!tablesW.undone && tablesW.undone.face===6 && tablesW.undone.same && r3(tablesW.undone.h)>3, { reload:reloadW && { face:reloadW.face, label:reloadW.label, third:r3(reloadW.h) }, link:linkW && { face:linkW.face, same:linkW.wave===keptW.wave }, scene:{ second:sceneW.second, turned:{ face:sceneW.turned.face, first:sceneW.turned.first, third:r3(sceneW.turned.h) }, back:sceneW.back, saw:sceneW.saw, fromSaw:{ face:sceneW.fromSaw.face, first:sceneW.fromSaw.first, third:r3(sceneW.fromSaw.h) }, home:sceneW.home },
      tables:{ opened:tablesW.opened && { face:tablesW.opened.face, same:tablesW.opened.same, third:r3(tablesW.opened.h) }, undone:tablesW.undone && { face:tablesW.undone.face, same:tablesW.undone.same, third:r3(tablesW.undone.h) } } });

  // ---- W7 neither too loud nor too quiet ----------------------------------------------------------------------------------------------------------------------------
  const loudW = await padW.evaluate(async()=>{ const out={}; for(const mode of ['original','moog']){ await setSoundMode(mode); await WT(500); CLR(); await WT(300); const o=spawn('osc', CX-TABLE_R*0.35, CY-TABLE_R*0.3); computePatch(); growSet(); await WT(700);
      const loud=async()=>{ await WT(250); const c=CAP(); await WT(1700); return c.stop().loud; }, row={}; const x=o.x+waveBand(o).r0+30, y=o.y-20;
      FINGER('pointerdown',51,o.x,o.y); FINGER('pointerup',51,o.x,o.y); await WT(60); row.face=readout(o)[0]; row.saw=await loud();                              // tapped on to its saw
      GO(51, SQ(x, y, 1, 0, 150, 30, 8, 'zig', 60)); row.spiky=await loud();                                                                                       // a spiky squiggle: four sharp teeth
      GO(51, SQ(x, y, 1, 0, 150, 22, 1, 'sine', 40)); row.hump=await loud();                                                                                       // one gentle hump
      GO(51, [[x,y],[x+20,y-2],[x+60,y-3],[x+70,y-40],[x+78,y-3],[x+150,y]]); row.spike=await loud();                                                              // one thin spike on a flat line
      out[mode]=row; }
    await setSoundMode('original'); await WT(300); CLR(); return out; });
  const within=(r,k)=>Math.abs(r[k]-r.saw)<=3;
  check('a drawn wave is as loud as the faces beside it: a tone tapped on to its saw, then a spiky squiggle of four teeth and one gentle hump drawn beside it, each within 3 dB of the saw at the speakers (the loudest 400 ms), with the Clean sound and with Warm; a single thin spike on a flat line is within 3 dB too. (Each wave used to be played at the height it was drawn: the hump came out 6 dB under a square-shouldered line)',
    ['original','moog'].every(m=>loudW[m].face==='Tone · saw' && within(loudW[m],'spiky') && within(loudW[m],'hump') && within(loudW[m],'spike')), loudW);

  // ---- W8 the wobble takes a drawn shape too --------------------------------------------------------------------------------------------------------------------------
  const wobW = await padW.evaluate(async()=>{ CLR(); await WT(250); const t=spawn('osc', CX-TABLE_R*0.45, CY-TABLE_R*0.1), f=spawn('filter', CX-TABLE_R*0.1, CY-TABLE_R*0.05), w=spawn('lfo', CX+TABLE_R*0.2, CY-TABLE_R*0.42); setOption(t, 1);
    w.angle=TAU*0.88; setOption(w, 2); computePatch(); growSet(); await WT(700); undoStack.length=0; const out={ on:(objects.find(q=>q.id===w.hop)||{}).type, rate:+lfoRate(w).toFixed(2), before:{ label:readout(w)[0], faces:nFaces(w) } };
    /* what the wobble puts out over a second, folded onto one turn of it, against a shape: 1 is that shape exactly */
    const shapeOf=async want=>{ const blocks=[]; const tap=pcmTap(w.depthG,(t0,d)=>blocks.push({ t0, d:new Float32Array(d) })); await WT(900); tap.stop(); const sr=audio.ctx.sampleRate, per=1/lfoRate(w), N=64, acc=new Float64Array(N), cnt=new Float64Array(N);
      for(const b of blocks) for(let i=0;i<b.d.length;i+=8){ const ph=(((b.t0+i/sr-w.lfoT0)/per)%1+1)%1, k=Math.min(N-1, Math.floor(ph*N)); acc[k]+=b.d[i]; cnt[k]++; }
      const y=Array.from(acc, (v,i)=>cnt[i] ? v/cnt[i] : 0); let best=-1; for(let s=0;s<N;s++){ const r=CORR(y, want.map((_,i)=>want[(i+s)%N])); if(r>best) best=r; } return +best.toFixed(3); };
    const square=[]; for(let i=0;i<64;i++) square.push(i<32 ? 1 : -1); out.before.square=await shapeOf(square);
    /* a line drawn beside the wobble: up in three steps and down at once, a staircase */
    const x=w.x+waveBand(w).r0+26, y=w.y+10, stair=[[x,y],[x+6,y],[x+40,y],[x+42,y-26],[x+82,y-26],[x+84,y-52],[x+124,y-52],[x+126,y],[x+132,y]]; const pts=[]; for(let i=0;i<stair.length-1;i++) for(let k=0;k<6;k++) pts.push([stair[i][0]+(stair[i+1][0]-stair[i][0])*k/6, stair[i][1]+(stair[i+1][1]-stair[i][1])*k/6]); pts.push(stair[stair.length-1]);
    FINGER('pointerdown',52,pts[0][0],pts[0][1]); for(let i=1;i<pts.length-6;i++) FINGER('pointermove',52,pts[i][0],pts[i][1]); await WT(350); const dr=drags.get(52), purple=(r,g,b)=>b>190 && r>120 && r<235 && g<190 && b-g>40;
    out.held={ forWobble:!!dr && dr.wave===w.id, ink:INKW(pts[20][0], pts[20][1], 10, purple), yellow:INKW(pts[20][0], pts[20][1], 10, YELLOW) }; for(let i=pts.length-6;i<pts.length;i++) FINGER('pointermove',52,pts[i][0],pts[i][1]); FINGER('pointerup',52,pts[pts.length-1][0],pts[pts.length-1][1]); await WT(300);
    out.after={ label:readout(w)[0], face:w.option, faces:nFaces(w), undo:undoStack.length, tone:t.option, toneWave:!!t.customWave, stair:await shapeOf(w.customWave), square:await shapeOf(square), still:(objects.find(q=>q.id===w.hop)||{}).type };
    FINGER('pointerdown',52,w.x,w.y); FINGER('pointerup',52,w.x,w.y); await WT(300); out.tapped={ label:readout(w)[0], face:w.option, kept:!!w.customWave, faces:nFaces(w) };
    for(let i=0;i<8;i++){ FINGER('pointerdown',52,w.x,w.y); FINGER('pointerup',52,w.x,w.y); await WT(40); } await WT(300); out.round={ label:readout(w)[0], face:w.option, stair:await shapeOf(w.customWave) };
    /* and beside a face that keeps time, it goes on keeping time */
    setOption(w, 5); await WT(100); GO(52, pts); await WT(100); out.timed={ label:readout(w)[0], face:w.option, synced:lfoSynced(w), rate:+lfoRate(w).toFixed(3), bar:+(1/(lfoDiv(w).b*60/state.bpm)).toFixed(3) };
    doUndo(); await WT(400); const w2=objects.find(q=>q.type==='lfo'); out.undone={ label:readout(w2)[0], face:w2.option }; return out; });
  await padW.evaluate(()=>{ const w=objects.find(q=>q.type==='lfo'); GO(52, SQ(w.x+waveBand(w).r0+26, w.y+10, 1, 0, 130, 26, 3, 'sine', 40)); }); await padW.waitForTimeout(1000); const wobKept = await padW.evaluate(()=>{ const w=objects.find(q=>q.type==='lfo'); return { face:w.option, wave:String(w.customWave), synced:lfoSynced(w) }; });
  await againW(padW); const wobBack = await padW.evaluate(()=>{ const w=objects.find(q=>q.type==='lfo'); return w ? { face:w.option, wave:String(w.customWave), synced:lfoSynced(w), label:readout(w)[0] } : null; });
  check('the wobble block takes a drawn shape as the tone takes a drawn sound: a line begun beside a wobble that is working a filter is drawn in the wobble\'s purple, and when the finger lifts the label says "Wobble · drawn" and what the wobble sends the filter is the staircase that was drawn, turn after turn, where it was a square before. The tone beside it is untouched. It is one more face, the ninth: a tap goes on to the sine and eight more come round to the drawn shape again. Drawn beside a face that keeps time it goes on keeping time ("Wobble · drawn · in time", at the length its ring says, as before); Undo takes it back; and it is still there after a reload',
    wobW.on==='filter' && wobW.before.label==='Wobble · square' && wobW.before.faces===8 && wobW.before.square>=0.9 && wobW.held.forWobble && wobW.held.ink>=10 && wobW.held.yellow===0 && wobW.after.label==='Wobble · drawn' && wobW.after.face===8 && wobW.after.faces===9 && wobW.after.undo===1 && wobW.after.tone===1 && !wobW.after.toneWave
    && wobW.after.stair>=0.9 && wobW.after.stair>wobW.after.square+0.05 && wobW.after.still==='filter' && wobW.tapped.face===0 && wobW.tapped.kept && wobW.tapped.faces===9 && wobW.round.face===8 && wobW.round.stair>=0.9 && wobW.timed.label==='Wobble · drawn · in time' && wobW.timed.synced && wobW.timed.rate===wobW.timed.bar
    && wobW.undone.face===5 && !!wobBack && wobBack.face===8 && wobBack.wave===wobKept.wave && wobBack.synced===wobKept.synced && wobKept.synced && wobBack.label==='Wobble · drawn · in time', { before:wobW.before, held:wobW.held, after:wobW.after, tapped:wobW.tapped, round:wobW.round, timed:wobW.timed, undone:wobW.undone, reload:wobBack && { face:wobBack.face, label:wobBack.label } });

  // ---- W9 it is taught: the tone asks, the help has it where a child reads, and the ghost of a finger shows it when asked -----------------------------------------------
  const newW = await open({ width:1180, height:820 }, undefined, { fresh:true }); await newW.evaluate(HW); await newW.waitForTimeout(1200);
  const askW = await newW.evaluate(async()=>{ const said=()=>objects.filter(drawable).map(o=>({ t:o.type, says:o.lab ? (o.lab.l2||[]).join(' ') : null, shown:!!(o.lab && o.lab.say && !o.lab.hid), onGlass:!!o.lab && o.lab.x>=0 && o.lab.y>=0 && o.lab.x+o.lab.w<=innerWidth && o.lab.y+o.lab.h<=innerHeight }));
    const out={ flag0:localStorage.getItem('lumatable-drawn'), first:said() }, o=objects.find(q=>q.type==='osc'), k=OFF; OFF=offOf(o); const rr=(R_RING0()+R_RING1())/2; OFF=k;
    FINGER('pointerdown',53,o.x+rr,o.y); await WT(350); out.touched=said().find(s=>s.t==='osc').says; FINGER('pointerup',53,o.x+rr,o.y); await WT(2600); out.later=said().find(s=>s.t==='osc').says;   // while it is touched, and for two seconds after, its numbers
    const p=SQ(o.x+waveBand(o).r0+14, o.y-12, 1, 0, 110, 24, 3, 'sine', 40); out.claimed=waveBlockAt(p[0][0], p[0][1])===o; GO(53, p); await WT(2700); out.drawn={ face:o.option, says:said().map(s=>s.says).join('|'), flag:localStorage.getItem('lumatable-drawn') }; return out; });
  await newW.reload(); await newW.tap('#begin'); await newW.waitForTimeout(1500); await newW.evaluate(HELP); await newW.evaluate(HW); const askAgain = await newW.evaluate(()=>objects.filter(drawable).map(o=>o.lab ? (o.lab.l2||[]).join(' ') : null).join('|'));
  check('the tone asks for it, as the play blocks say what to do with them: on a first table nobody has drawn on, the tone says "Draw a wiggly line beside me" under its name, on the glass and in its own colour, and the wobble (which could take one too) does not say it as well; while the tone is being touched its numbers stand there instead and the sentence comes back two seconds after; once she has drawn a wave it is gone for good, here and after a reload',
    askW.flag0===null && askW.first.find(s=>s.t==='osc').says==='Draw a wiggly line beside me' && askW.first.find(s=>s.t==='osc').shown && askW.first.find(s=>s.t==='osc').onGlass && askW.first.filter(s=>s.t==='lfo').every(s=>s.says==='')
    && /Hz/.test(askW.touched) && askW.later==='Draw a wiggly line beside me' && askW.claimed && askW.drawn.face===6 && !/wiggly/.test(askW.drawn.says) && askW.drawn.flag==='1' && !/wiggly/.test(askAgain), { first:askW.first, touched:askW.touched, later:askW.later, drawn:askW.drawn, reload:askAgain });
  await newW.evaluate(()=>{ try{ localStorage.removeItem('lumatable-drawn'); }catch(e){} drawnEver=false; CLR(); demoScene(); computePatch(); growSet(); }); await newW.waitForTimeout(900);
  await newW.tap('#helpChip'); await still(newW, '#hint');
  const helpW = await newW.evaluate(()=>{ const cards=[...$('hint').querySelectorAll('.page[data-page="start"] .hcard')], c=cards.find(q=>q.querySelector('h3').textContent==='Draw a sound'), words=el=>{ const k=el.cloneNode(true); for(const s of k.querySelectorAll('svg')) s.remove(); return k.textContent.trim().split(/\s+/).length; };
    const tricks=$('hint').querySelector('.page[data-page="tricks"]').textContent.replace(/\s+/g,' '); teachEnd(false);
    return c ? { n:cards.length, at:cards.indexOf(c), text:c.querySelector('p').textContent.replace(/\s+/g,' '), words:words(c), shapes:c.querySelector('svg.pic').children.length, btn:$('waveChip').textContent, btnH:Math.round($('waveChip').getBoundingClientRect().height), tricks:/the last dot/.test(tricks) && /wobbles in the shape you drew/.test(tricks) } : null; });
  await newW.evaluate(()=>$('waveChip').scrollIntoView({ block:'nearest' })); await newW.waitForTimeout(150); await newW.tap('#waveChip'); await newW.waitForTimeout(1300);
  const ghostW = await newW.evaluate(async()=>{ const o=objects.find(q=>q.id===TEACH.o), was=o && { face:o.option, wave:o.customWave, angle:o.angle, arc:o.arc }, out={ open:pops.open, on:!!o, type:o && o.type, wave:TEACH.wave }; if(!o) return out;
    const pose=teachPose(performance.now()); out.k=pose && pose.k; for(let i=0;i<200;i++){ const q=teachPose(performance.now()); if(q && q.p>0.55 && q.p<0.75) break; await WT(20); } await new Promise(r=>requestAnimationFrame(r));   /* looked at while the finger is most of the way along its line: 900 ms on by the clock was the moment it lifts to begin again, and there was nothing there to see */
    const W=teachWaveAt(o), mx=W.x+W.tx*W.len*0.3, my=W.y+W.ty*W.len*0.3; out.says=(o.lab.l2||[]).join(' '); out.ink=INKW(mx, my, W.amp+6, YELLOW); out.beside=Math.round(Math.hypot(mx-o.x, my-o.y)); out.zone=Math.round(waveBand(o).r0); out.reach=Math.round(waveBand(o).r1);
    await WT(5200); out.over=!TEACH.o; out.unchanged=o.option===was.face && o.customWave===was.wave && o.angle===was.angle && o.arc===was.arc; out.inkAfter=INKW(mx, my, W.amp+6, YELLOW);
    /* shown again, it stops the moment she draws one herself */
    teachWaveAgain(); await WT(700); out.again=!!TEACH.o && TEACH.wave; const p=SQ(o.x+waveBand(o).r0+14, o.y-12, 1, 0, 110, 24, 3, 'sine', 40); GO(54, p); await WT(80); out.stopped=!TEACH.o; out.face=o.option;
    /* with no block on the table that could take one, the tone's button says where to begin, and the tone she puts down is shown it */
    CLR(); await WT(300); teachWaveAgain(); await WT(200); out.none={ on:!!TEACH.o, shelf:SHELF, breathing:[...document.querySelectorAll('.spawn.breathe')].map(b=>b.dataset.type).join() }; return out; });
  await tapType(newW, 'osc'); await newW.waitForTimeout(900); const ghostNext = await newW.evaluate(()=>{ const o=objects[0], out={ on:TEACH.o===o.id && TEACH.wave, breathing:document.querySelectorAll('.spawn.breathe').length }; teachEnd(false); return out; });
  check('the help has it on the page a child reads: a seventh picture card on Start, "Draw a sound", after the six it opens on, with a drawn picture and under 40 words ("Put your finger right beside a tone block and draw a wiggly line. The wiggle becomes its sound. A wobble block takes one too."), and a Show me button 44 px tall; the Tricks page says the rest (any way round, the last dot, the wobble)',
    !!helpW && helpW.n===7 && helpW.at===6 && helpW.text==='Put your finger right beside a tone block and draw a wiggly line. The wiggle becomes its sound. A wobble block takes one too.' && helpW.words<40 && helpW.shapes>=5 && helpW.btn==='Show me' && helpW.btnH>=44 && helpW.tricks, helpW);
  check('Show me on that card shuts the help and the ghost of a finger draws a wiggly line beside the tone, in the tone\'s colour, inside the band where hers would count, twice, with "Draw a wiggly line beside me" under the block; it is a picture and changes nothing; it stops the moment she draws one herself. With no tone or wobble on the table the tone\'s button in the tray breathes, and the tone she puts down is shown it',
    ghostW.open===null && ghostW.on && ghostW.type==='osc' && ghostW.wave && ghostW.k===3 && ghostW.says==='Draw a wiggly line beside me' && ghostW.ink>=10 && ghostW.beside>ghostW.zone && ghostW.beside<ghostW.reach && ghostW.over && ghostW.unchanged && ghostW.inkAfter===0
    && ghostW.again && ghostW.stopped && ghostW.face===6 && !ghostW.none.on && ghostW.none.shelf==='blocks' && ghostW.none.breathing==="osc" && ghostNext.on && ghostNext.breathing===0, { ghost:ghostW, next:ghostNext });
  await newW.context().close();

  // ---- W10 hands in the air: a pinch that draws, at the rate the tracker gives ------------------------------------------------------------------------------------------
  const handW = await padW.evaluate(async()=>{ CLR(); await WT(250); const o=spawn('osc', CX-TABLE_R*0.3, CY-TABLE_R*0.25); computePatch(); growSet(); await WT(500); undoStack.length=0; const was={ mode:hands.mode, w:cam.w, h:cam.h }; hands.mode='mirror'; cam.w=640; cam.h=480; const rows=[];
    /* the tracker hands over one picture of the hand, waits a twentieth of a second and asks for the next: ten to fourteen a second on a phone. A pinch drawn across in 0.9 s is eleven of them at twelve a second, six at eight a second in 0.75 s */
    for(const [every, n] of [[83, 11], [125, 6]]){ setOption(o, 0); o.customWave=null; undoStack.length=0; const p=SQ(o.x+waveBand(o).r0+34, o.y-16, 1, 0, 170, 34, 2, 'sine', n-1);
      onHands(HAND(p[0][0], p[0][1], 0.07)); await WT(every); for(const q of p){ onHands(HAND(q[0], q[1], 0.01)); await WT(every); } const held=[...drags.values()].filter(d=>d.mode==='stroke' && d.wave===o.id).length; onHands(HAND(p[p.length-1][0], p[p.length-1][1], 0.07)); await WT(60);
      rows.push({ every, points:n, held, face:o.option, like:o.customWave ? +CORR(o.customWave, SHAPE(2,'sine')).toFixed(2) : 0, undo:undoStack.length }); }
    onHands({ multiHandLandmarks:[] }); hands.mode=was.mode; cam.w=was.w; cam.h=was.h; CLR(); return rows; });
  check('with hands in the air a pinch draws a wave as a finger does, at the rate the hand tracker really gives: a two-humped line pinched across beside a tone in 0.9 s is eleven places at twelve a second, and in 0.75 s six places at eight a second, and both become the wave that was drawn, as one undo step (a line used to need twelve places before it could be a wave: at these rates a pinch never was one)',
    handW.length===2 && handW.every(r=>r.held===1 && r.face===6 && r.like>=0.9 && r.undo===1), handW);
  for(const p of [padW, foneW, deskW]) await p.context().close();
  }

  // ================= the readouts step: what a number is a number of =================
  // (The owner: "I love the little percentages, numbers & hz measurements as you change settings, but could we possibly have a little more context: '-2' - ok minus two
  // what? 45hz - it's still not quite enough to know what I'm changing". These checks hold what replaced the bare number: a name, a value with its unit, and what it means.)
  {
  const HR = ()=>{
    window.TYPES=[...document.querySelectorAll('.spawn[data-type]')].map(b=>b.dataset.type);
    /* the sheet of words drawn now, without waiting for the next frame */
    window.WORDSNOW=()=>{ const k=OFF; labelsPass(performance.now(), 0.05); OFF=k; };
    /* a finger on a ring or a curve: where its place `f` round it is on the glass (f 0 to 1 round the ring from the right, or along the curve) */
    window.ONIT=(o,which,f)=>{ const k=OFF; OFF=offOf(o); const r=which==='ring' ? (R_RING0()+R_RING1())/2 : (R_ARC0()+R_ARC1())/2; OFF=k; const a=which==='ring' ? f*TAU : ARC_START+ARC_SPAN*f; return [o.x+Math.cos(a)*r, o.y+Math.sin(a)*r]; };
    window.PUT=(t,x,y)=>{ CLR(); if(spheres.on) spheresExit(); if(t==='tempo') state.bpm=112; const o=spawn(t,x,y); if(t==='spheres'){ o.x=x; o.y=y; } o.vox=o.vox||null; computePatch(); growSet(); return o; };
    /* what is on the glass and takes a touch: the header's buttons and the tray */
    window.CHROME=()=>[document.querySelector('header'), $('tray')].filter(e=>e && getComputedStyle(e).display!=='none').map(e=>e.getBoundingClientRect());
    window.HITS=(b,rc)=>b.x-b.w/2 < rc.right && rc.left < b.x+b.w/2 && b.y-b.h/2 < rc.bottom && rc.top < b.y+b.h/2;
    window.GAP=(b,x,y)=>Math.hypot(x-Math.max(b.x-b.w/2, Math.min(b.x+b.w/2, x)), y-Math.max(b.y-b.h/2, Math.min(b.y+b.h/2, y)));
    window.CTX=(type,f)=>{ const o=PUT(type, CX+TABLE_R*0.35, CY+TABLE_R*0.1); if(f) setOption(o,f); return o; };
  };
  const PHONE_R='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
  const padR = await open({ width:1180, height:820 }); await padR.evaluate(HR);
  const foneR = await open({ width:390, height:844 }, PHONE_R); await foneR.evaluate(HR);

  // ---- S1. every block, both controls, every face, in both sets of words -------------------------------------------------------------------------
  const said = await padR.evaluate(()=>{ const bad=[], seen=new Set(); let n=0;
    const bare=/^[+−±-]?\d[\d.,\/]*$/, minus=/[−-]\s?\d/, jargon=/\b(st|fb|rot|div|oct|octs|BPM|semis|param|mix|LFO)\b|^Q\b|\bQ \d/, unit=/%|\b(Hz|kHz|ms|s|seconds?|minutes?|bars?|beats?|steps?|notes?|semitones?|octaves?|bits?|dB|cents?|patterns?|hits?|BPM|of 16|full)\b/;
    for(const w of ['simple','synth']){ setWords(w,false); for(const t of TYPES){ const o=CTX(t); for(let f=0; f<nOptions(t); f++){ setOption(o,f);
      for(const which of ['ring','arc']){ const k0=[o.angle,o.arc];
        for(let i=0;i<=24;i++){ if(which==='ring') o.angle=Math.min(TURN_MAX, i/24*TAU); else o.arc=i/24; if(t==='key') state.key=seg(o,12);
          const T=tagOf(o,which), id=w+' '+t+' face '+f+' '+which+' at '+i+'/24';
          if(!T){ if(!(t==='tempo' && f<2 && which==='arc')) bad.push(id+': says nothing'); continue; } n++;
          const all=[T.n,T.v,T.a||''], line=all.join(' / '); seen.add(line);
          if(!/^[A-Z][A-Za-z ]{2,}$/.test(T.n)) bad.push(id+': name "'+T.n+'"');
          if(!T.v || bare.test(T.v) || /undefined|NaN|null|Infinity/.test(line)) bad.push(id+': '+line);
          if(/\d/.test(T.v) && !/^[A-G]#?-?\d$/.test(T.v) && !unit.test(T.v) && !/^Q \d/.test(T.v) && !/^(Verse|Blues|Middle) \d$/.test(T.v)) bad.push(id+': no unit, '+line);
          if(w==='simple' && (all.some(x=>jargon.test(x)) || minus.test(T.v+' '+(T.a||'')) || (/Hz/.test(T.v) && !T.a))) bad.push(id+': '+line);
          if(all.join('').match(/—/) || (T.a && T.a.split(' ').length>5 && t!=='key')) bad.push(id+': too long, '+line);
          /* and the line under the name: no part of it a number and nothing else */
          for(const p of readout0(o)[1].split(' · ')) if(bare.test(p) || /^[+−-]?\d+%$/.test(p) || /undefined|NaN/.test(p) || (w==='simple' && jargon.test(p))) bad.push(id+': line "'+readout0(o)[1]+'"'); }
        [o.angle,o.arc]=k0; } } CLR(); } state.key=0; state.bpm=112; }
    state.scaleIdx=0; syncChips(); setWords('simple',false); return { n, kinds:seen.size, types:TYPES.length, bad:bad.slice(0,8), nBad:bad.length }; });
  check('every number says what it is a number of: every block of the three shelves, every face, its ring and its curve at twenty-five places each, in simple and in synth words, gives a name for what is changing, a value with its unit (or a word, or a note), and never a bare "-2", a bare Hz or, in simple words, "st", "fb", "oct", "Q", "rot" or "BPM". No part of the line under a block\'s name is a number and nothing else',
    said.types>=38 && said.n>15000 && said.nBad===0, said);

  // ---- S2. the words are true: held against the sound's own values ---------------------------------------------------------------------------------
  const true1 = await padR.evaluate(async()=>{ const bad=[], out={}, near=(a,b,k)=>Math.abs(a-b)<=k*Math.max(1e-9,Math.abs(b)); setWords('simple',false);
    /* pitch: the oscillator's own frequency, turned back into a note */
    { const NN=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']; let n=0; for(const [key,sc] of [[0,0],[0,1],[9,2],[5,6]]){ const o=CTX('osc'); state.key=key; state.scaleIdx=sc;
        for(let i=0;i<=12;i++){ o.angle=Math.min(TURN_MAX,i/12*TAU); applyParams(o); await WT(i%4 ? 0 : 150); const f=i%4 ? oscFreq(o) : o.src.frequency.value, m=Math.round(69+12*Math.log2(f/440)), T=tagOf(o,'ring'), nm=NN[m%12], oct=Math.floor(m/12)-1;
          const want=m===60 ? 'middle C' : oct<=1 ? 'a very low '+nm : oct===2 ? 'a low '+nm : oct===3 ? nm+' below middle C' : oct===4 ? nm+' above middle C' : oct===5 ? 'a high '+nm : 'a very high '+nm; n++;
          if(T.v!==nm+oct || T.a!==want) bad.push(['tone', key, sc, +f.toFixed(1), T.v, T.a, 'want', nm+oct, want]); } }
      state.key=0; state.scaleIdx=0; out.notes=n; }
    /* a loop that moves by notes of the scale says how many of them; one that moves by semitones says semitones */
    { let n=0; const o=CTX('sampler',3), N=x=>['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'].indexOf(x.replace(/\d/,''))+12*+x.replace(/\D/g,'');
      for(const sc of [0,1,6]){ state.scaleIdx=sc; const st=scaleSteps(), L=st.length; for(let k=-L;k<=L;k++){ o.heldN=undefined; o.angle=Math.min(TURN_MAX,(k/(2*L)+0.5)*TAU); const T=tagOf(o,'ring'), root=T.a.replace(/^now /,'').split(',')[0], a=N('C2'), b=N(root); let c=0; for(let m=Math.min(a,b)+1;m<=Math.max(a,b);m++) if(st.includes(m%12)) c++;
          const want=k ? Math.abs(k)+(Math.abs(k)===1 ? ' note ' : ' notes ')+(k>0 ? 'up' : 'down') : 'No change'; n++; if(T.v!==want || c!==Math.abs(k) || Math.sign(b-a)!==Math.sign(k)) bad.push(['bass', sc, k, T.v, T.a]); } }
      state.scaleIdx=0; const d=CTX('sampler',1); d.heldN=undefined; d.angle=(0.5+2/14)*TAU; out.drum=tagOf(d,'ring').v; if(out.drum!=='2 semitones up') bad.push(['beat', out.drum]); out.loops=n; }
    { const m=CTX('mic'); for(let k=-12;k<=12;k++){ m.angle=Math.min(TURN_MAX,(k+12)/24*TAU); const T=tagOf(m,'ring'), r=12*Math.log2(Math.pow(2, micSemis(m)/12)); if(k && T.v!==Math.abs(k)+' semitone'+(Math.abs(k)>1 ? 's' : '')+(k>0 ? ' up' : ' down') || Math.round(r)!==k) bad.push(['voice', k, T.v]); } }
    /* brightness: the filter's own cutoff against words given here a second time */
    { const o=CTX('filter'); let n=0; const W=[[0,150,'very dark'],[150,500,'muffled'],[500,1500,'mellow'],[1500,4000,'clear'],[4000,9000,'bright'],[9000,1e9,'wide open']], seen=new Set(); for(let i=0;i<=16;i++){ o.angle=Math.min(TURN_MAX,i/16*TAU); applyParams(o); await WT(130); const c=o.biq.frequency.value, T=tagOf(o,'ring'), said=/kHz/.test(T.v) ? parseFloat(T.v)*1000 : parseFloat(T.v), w=W.find(q=>c>=q[0] && c<q[1])[2]; n++; seen.add(T.a);
        if(!near(said,c,0.05) || T.a!==w) bad.push(['brightness', Math.round(c), T.v, T.a, w]); } out.bright=[n, seen.size]; if(seen.size!==6) bad.push(['brightness words', [...seen]]); }
    /* resonance in synth words: what a resonant low-pass really does to its cutoff frequency */
    { setWords('synth',false); const o=CTX('filter'); o.angle=TAU*0.5; o.arc=0.5; applyParams(o); await WT(200); const mag=new Float32Array(1), ph=new Float32Array(1); o.biq.getFrequencyResponse(new Float32Array([o.biq.frequency.value]), mag, ph); const T=tagOf(o,'arc'), db=20*Math.log10(mag[0]); out.peak=[T.v, T.a, +db.toFixed(1)]; if(!near(parseFloat(T.a), db, 0.06) || !near(+T.v.slice(2), mag[0], 0.06)) bad.push(['resonance', T.v, T.a, mag[0], db]); setWords('simple',false); }
    /* time: the delay line, the wobble, the shimmer, the room, the clock */
    { state.bpm=96; const o=CTX('delay'), B=[0.25,0.5,0.75,1,2,4], S=['a quarter of a beat','half a beat','three quarters of a beat','one beat','two beats','one bar']; for(let f=0;f<6;f++){ setOption(o,f); applyParams(o); await WT(420); const T=faceTag(o), d=o.dl.delayTime.value, said=/ ms/.test(T.v) ? parseFloat(T.v)/1000 : parseFloat(T.v); if(!near(said,d,0.02) || T.a!==S[f] || !near(d*96/60,B[f],0.02) || T.n!=='Echo gap') bad.push(['echo gap', f, d, T]); if(f===1) out.gap=[T.n,T.v,T.a]; }
      o.angle=0.4*TAU; const g=delayFb(o); let c=1, a=g; while(a>=Math.pow(10,-1.5)){ c++; a*=g; } out.echoes=[tagOf(o,'ring').a, c]; if(tagOf(o,'ring').a!=='about '+c+' echoes') bad.push(['echoes', c, tagOf(o,'ring')]); }
    const often=(txt,hz)=>{ const e=/^every ([\d.]+) seconds$/.exec(txt), k=/^([\d.]+) times a second$/.exec(txt), v=e ? 1/+e[1] : k ? +k[1] : txt==='about once a second' ? 1 : txt==='twice a second' ? 2 : 0; return Math.abs(Math.log2(v/hz))<0.37; };
    for(const [t,f,node] of [['lfo',0,o=>o.src.frequency.value],['chorus',0,o=>o.chLfo.frequency.value],['chorus',2,o=>o.chLfo.frequency.value],['mod',1,o=>o.carrier.frequency.value],['lfo',4,o=>o.src.frequency.value]]){ const o=CTX(t,f); if(t==='lfo'){ spawn('filter', o.x-CTL_LINK()*0.7, o.y); computePatch(); await WT(120); }   // a wobble with nothing to wobble is not running
      for(let i=0;i<=8;i++){ o.angle=Math.min(TURN_MAX,i/8*TAU); applyParams(o); await WT(i ? 280 : 600); const hz=node(o), T=tagOf(o,'ring'), said=/ Hz/.test(T.v) ? parseFloat(T.v) : hz; if(!near(said,hz,0.06) || !often(T.a,hz)) bad.push([t,f,+hz.toFixed(3),T.v,T.a]); } }
    { const P=[[0,0.5,'a small room'],[0.5,1,'a classroom'],[1,2,'a big hall'],[2,3.5,'a church'],[3.5,99,'a cathedral']]; for(const f of [0,1,4,5]) for(const k of [0,0.3,0.6,0.999]){ const o=CTX('reverb',f); o.angle=k*TAU; const b=makeImpulse(reverbDecay(o),f).getChannelData(0), sr=audio.ctx.sampleRate; let last=0, top=0; for(let i=0;i<b.length;i++){ const v=Math.abs(b[i]); if(v>top) top=v; } for(let i=b.length-1;i>0;i--) if(Math.abs(b[i])>top*0.004){ last=i; break; } const pre=[0.004,0.02,0,0.008,0.06,0.01][f], s=last/sr-pre, T=tagOf(o,'ring'), w=P.find(p=>s>=p[0] && s<p[1])[2];
        if(!near(parseFloat(T.v),s,0.09) || (f!==5 && T.a!==w && !P.some(p=>near(s,p[1],0.06) || near(s,p[0],0.06)))) bad.push(['room', f, k, +s.toFixed(2), T.v, T.a, w]); if(f===4 && k===0.999) out.cathedral=[T.v,T.a,+s.toFixed(2)]; } }
    { const o=CTX('tempo'), W=[[60,80,'a resting heart'],[80,110,'walking'],[110,145,'dancing'],[145,999,'running']]; for(let i=0;i<=8;i++){ o.angle=Math.min(TURN_MAX,i/8*TAU); applyParams(o); const beat=barDur()/4, T=tagOf(o,'ring'), b=parseFloat(T.v); if(Math.abs(60/beat-b)>0.6 || T.v!==b+' beats a minute' || T.a!==W.find(w=>b>=w[0] && b<w[1])[2]) bad.push(['speed', beat, T.v, T.a]); if(i===3) out.speed=[T.v,T.a]; }
      state.bpm=112; const s=CTX('chain'); s.angle=0.6*TAU; out.bars=[tagOf(s,'ring').v, tagOf(s,'ring').a, +(4*barDur()).toFixed(2)]; if(tagOf(s,'ring').a!=='8.6 seconds') bad.push(['chain', out.bars]); }
    { const o=CTX('drums'); for(const k of [0,0.25,0.5,0.75,1]){ o.angle=Math.min(TURN_MAX,k*TAU); const s=Math.round(12*Math.log2(drumRate(o))), T=tagOf(o,'ring'); if(T.v!==(s ? Math.abs(s)+' semitones '+(s>0 ? 'up' : 'down') : 'No change')) bad.push(['drums', k, T.v]); } }
    { const o=CTX('theremin'); o.angle=0.35*TAU; thereminSet(o,0,1); await WT(0); const lo=o.thMidi; thereminSet(o,1,1); const hi=o.thMidi; thereminSet(o,null); const T=tagOf(o,'ring'); out.range=[T.v,T.a]; if(T.a!==noteName(lo)+' to '+noteName(hi)) bad.push(['theremin', lo, hi, T.a]); }
    { const o=PUT('spheres', CX, CY); o.angle=0.4*TAU; const T=tagOf(o,'ring'), x=365.25*86400/spheresYearS(o); out.year=[T.n,T.v,T.a]; if(T.v!=='16 seconds' || T.a!=='2 million times faster' || !near(x,2e6,0.03)) bad.push(['year', T, x]); }
    CLR(); if(spheres.on) spheresExit(); state.bpm=112; state.key=0; state.scaleIdx=0; syncChips(); return { bad:bad.slice(0,8), nBad:bad.length, out }; });
  check('what the words say is so, held against the sound itself: a tone\'s note and where it lies from middle C against its oscillator\'s frequency in four keys and scales; a bass "2 notes down" against the notes of the scale in use, a drum loop and a voice in semitones; "very dark" to "wide open" against the filter\'s cutoff; an echo\'s gap in milliseconds and beats against the delay line; "4 times a second" against the wobble\'s, the shimmer\'s, the phaser\'s and the tremble\'s own oscillator; a room\'s seconds against its echo; beats a minute against the clock; a resonance against what the filter does at its cutoff',
    true1.nBad===0 && true1.out.notes===52 && true1.out.gap.join('|')==='Echo gap|313 ms|half a beat', true1);

  // ---- S3. where it stands and how it holds still: every block, both controls, real touches ---------------------------------------------------------
  const PLACE = async tip=>{ const bad=[], out={ tags:0, slowest:0, moved:0, runs:0, nearest:1e9 }; setWords('simple',false); const spots=[[0,0.05],[0,-0.72],[0,0.72],[-0.72,0],[0.72,0]];
    for(const t of TYPES){ for(const [sx,sy] of (t==='spheres' ? [[0,0.05]] : spots)){ const o=PUT(t, CX+sx*TABLE_R, CY+sy*TABLE_R); if(t!=='spheres') parkIn(o,true); if(t==='sampler') setOption(o,3); const rects=CHROME();
      for(const which of ['ring','arc']){ o.bub=null; o.tagHold=null; o.angle=0; o.arc=0; let ang=0; const p0=ONIT(o,which,0.02); touchAt.clear(); FINGER('pointerdown',61,...p0); const c0=performance.now(); WORDSNOW(); out.slowest=Math.max(out.slowest, performance.now()-c0);
        if(!o.bub || performance.now()-o.bub.at>60){ if(!(t==='tempo' && which==='arc')) bad.push([t,which,'no tag in the frame of the touch']); FINGER('pointerup',61,...p0); continue; }
        const w0=o.bub.w, h0=o.bub.h; let spot=o.bub.spot, hops=0; out.runs++;
        for(let i=0;i<=30;i++){ const f=0.02+0.96*i/30, p=ONIT(o,which,f); FINGER('pointermove',61,...p); WORDSNOW(); const b=o.bub; out.tags++; if(b.spot!==spot){ hops++; spot=b.spot; }
          if(Math.abs(b.w-w0)>0.01 || Math.abs(b.h-h0)>0.01) bad.push([t,which,'the box changed size',w0,b.w,b.txt]);
          if(b.x-b.w/2<2 || b.x+b.w/2>W-2 || b.y-b.h/2<2 || b.y+b.h/2>H-2) bad.push([t,which,'off the glass',b.x,b.y,b.w]);
          if(rects.some(rc=>HITS(b,rc))) bad.push([t,which,'under the header or the tray',sx,sy,+f.toFixed(2),b.spot]);
          const d=GAP(b,...p); out.nearest=Math.min(out.nearest,d); if(d<tip) bad.push([t,which,'under the fingertip',sx,sy,+f.toFixed(2),Math.round(d),b.spot]);
          if(!b.n || b.n===b.txt || !b.txt) bad.push([t,which,b.n,b.txt]); }
        out.moved=Math.max(out.moved,hops); if(hops>5) bad.push([t,which,'hopped',hops,sx,sy]);
        FINGER('pointerup',61,...ONIT(o,which,0.98)); const at=o.bub.at; WORDSNOW(); if(o.bub.at!==at && which==='ring') bad.push([t,which,'still there after the finger has gone']); } } }
    /* and on the first table, among its neighbours */
    CLR(); if(spheres.on) spheresExit(); demoScene(); computePatch(); growSet(); await WT(900); const rects=CHROME(); WORDSNOW();
    for(const o of [...objects]) for(const which of ['ring','arc']) for(let k=0;k<12;k++){ o.tagHold=null; const f=0.04+0.92*k/11, p=ONIT(o,which,f), q=ONIT(o,which,f+0.03); FINGER('pointerdown',61,...p); FINGER('pointermove',61,...q); WORDSNOW(); const b=o.bub; out.tags++; const d=GAP(b,...q);
      if(performance.now()-b.at>60 || d<tip || rects.some(rc=>HITS(b,rc)) || b.x-b.w/2<2 || b.x+b.w/2>W-2 || b.y-b.h/2<2 || b.y+b.h/2>H-2) bad.push(['first table',o.type,which,+f.toFixed(2),Math.round(d),b.spot]); FINGER('pointerup',61,...q); }
    CLR(); undoStack.length=0; return { bad:bad.slice(0,10), nBad:bad.length, out }; };
  const placed = [await padR.evaluate(PLACE, 30), await foneR.evaluate(PLACE, 28)];
  check('the tag stands clear, on a tablet and on a phone: every block at the middle and at the four edges of the table, a finger run right round its ring and along its curve, and every block of the first table among its neighbours. It is up in the frame the finger lands, never off the glass, never under the header or the tray, never within a fingertip (30 px, 28 on a phone) of the finger, the box is the same size from one end of the dial to the other, it changes place five times at most on the way round, and it goes when the finger lifts',
    placed.every(p=>p.nBad===0 && p.out.tags>5000), { pad:placed[0], phone:placed[1] });

  // ---- S4. three lines, on the glass -------------------------------------------------------------------------------------------------------------
  const DRAWN = async()=>{ setWords('simple',false); const f=PUT('filter', CX+TABLE_R*0.2, CY+TABLE_R*0.3); await WT(500); f.angle=0.19*TAU; const p0=ONIT(f,'ring',0.25), p1=ONIT(f,'ring',0.27); FINGER('pointerdown',62,...p0); FINGER('pointermove',62,...p1); await WT(160); const b=f.bub, q=WDPR, x0=b.x-b.w/2, y0=b.y-b.h/2;
    const ink=(y,h,test)=>{ const d=wg.getImageData(Math.round(x0*q), Math.round((y0+y)*q), Math.round(b.w*q), Math.max(1,Math.round(h*q))).data; let n=0; for(let i=0;i<d.length;i+=4) if(d[i+3]>150 && test(d[i],d[i+1],d[i+2])) n++; return n; }, white=(r,g,b)=>r>225 && g>225 && b>225, teal=(r,g,b)=>g>150 && r<150 && b>120;
    const out={ says:[b.n,b.txt,b.a], w:Math.round(b.w), h:Math.round(b.h), name:ink(b.h*0.08,b.h*0.24,teal), value:ink(b.h*0.34,b.h*0.34,white), meaning:ink(b.h*0.7,b.h*0.24,(r,g,b)=>r>150 && g>160 && b>170) }; FINGER('pointerup',62,...p1);
    /* a tap on the ring changes nothing: it is answered long enough to be read */
    const up=()=>{ WORDSNOW(); return performance.now()-f.bub.at<60; };   // (drawn now, not at the next frame of a busy machine)
    await WT(200); out.goneAfterTurn=!up(); const a0=f.angle; FINGER('pointerdown',63,...p0); FINGER('pointerup',63,...p0); await WT(450); out.tap={ up:up(), same:f.angle===a0 }; await WT(900); out.tap.gone=!up(); CLR(); return out; };
  const drawn = [await padR.evaluate(DRAWN), await foneR.evaluate(DRAWN)];
  check('the three lines are there to be read: "Brightness" in the block\'s own green, the number large and white, what it means under it, in a box no wider than 160 px; a tap on the ring, which changes nothing, is answered for most of a second and then goes; after a turn it goes with the finger',
    drawn.every(d=>d.says[0]==='Brightness' && / Hz$/.test(d.says[1]) && ['very dark','muffled'].includes(d.says[2]) && d.w<=160 && d.name>60 && d.value>90 && d.meaning>60 && d.goneAfterTurn && d.tap.up && d.tap.same && d.tap.gone), drawn);

  // ---- S5. the same words wherever something is set another way ------------------------------------------------------------------------------------
  const ways = await padR.evaluate(async()=>{ const out={}, T=b=>b && [b.n,b.txt,b.a]; setWords('simple',false);
    { const o=PUT('filter', CX, CY+TABLE_R*0.1); await WT(300); const a=ONIT(o,'ring',0.5); FINGER('pointerdown',64,...a); FINGER('pointerdown',65,o.x+TABLE_R*0.3,o.y); FINGER('pointermove',65,o.x+TABLE_R*0.33,o.y+20); WORDSNOW(); out.twist=o.bub && o.bub.cols.map(c=>[c.n,c.v]); out.twistW=Math.round(o.bub.w); FINGER('pointerup',65,o.x,o.y); FINGER('pointerup',64,...a); }
    { const o=PUT('osc', CX, CY+TABLE_R*0.3), q=spawn('seq', CX, CY-TABLE_R*0.15); computePatch(); q.steps[4].on=true; q.steps[4].deg=0; await WT(200); const x0=q.x+R_PAD0()+8, S1=scaleSteps().length; FINGER('pointerdown',66,x0,q.y); for(let i=1;i<=5;i++) FINGER('pointermove',66,x0+i*9,q.y); WORDSNOW(); const d=q.steps[4].deg; out.pad=[...T(q.bub), d, NOTE_NAMES[(state.key+degSemis(d))%12]]; FINGER('pointerup',66,x0+45,q.y); }
    { const o=PUT('delay', CX, CY+TABLE_R*0.2); state.bpm=80; setOption(o,0); FINGER('pointerdown',67,o.x,o.y); FINGER('pointerup',67,o.x,o.y); WORDSNOW(); await WT(130); out.face=T(o.said); state.bpm=112; const r=PUT('osc', CX, CY+TABLE_R*0.2); FINGER('pointerdown',67,r.x,r.y); FINGER('pointerup',67,r.x,r.y); await WT(130); out.wave=T(r.said); }
    { const o=PUT('reverb', CX, CY+TABLE_R*0.2); await WT(150); canvas.dispatchEvent(new WheelEvent('wheel',{ clientX:o.x, clientY:o.y, deltaY:60, bubbles:true, cancelable:true })); WORDSNOW(); out.wheel=T(o.bub); await WT(1200); WORDSNOW(); out.wheelGone=!o.tagHold; }
    { const q=PUT('osc', CX+TABLE_R*0.2, CY), a=spawn('air', CX+TABLE_R*0.2-CTL_LINK()*0.7, CY); computePatch(); const was=hands.mode; hands.mode='mirror'; hands.list=[{ x:CX, y:CY, h:0.8 }]; airHands(a); WORDSNOW(); out.air=[a.hop===q.id, ...(T(q.bub)||[])]; hands.list=[]; hands.mode=was; }
    { const o=PUT('sampler', CX, CY+TABLE_R*0.2), was={ m:hands.mode, w:cam.w, h:cam.h }; hands.mode='mirror'; cam.w=640; cam.h=480; const a=ONIT(o,'ring',0.6), b=ONIT(o,'ring',0.7); onHands(HAND(...a,0.07)); onHands(HAND(...a,0.01)); onHands(HAND(...b,0.01)); WORDSNOW(); out.pinch=T(o.bub); onHands(HAND(...b,0.07)); onHands({ multiHandLandmarks:[] }); hands.mode=was.m; cam.w=was.w; cam.h=was.h; }
    { const l=PUT('sampler', CX, CY), s=spawn('steps', CX+CTL_LINK()*0.7, CY); computePatch(); s.angle=(4/15)*TAU; out.steps=[tagOf(s,'ring'), tagOf(s,'arc')].map(t=>t && [t.n,t.v,t.a]); const m=PUT('mic', CX, CY), w=spawn('warp', CX+CTL_LINK()*0.7, CY); computePatch(); setOption(w,5); out.warpOnVoice=T({ n:tagOf(w,'ring').n, txt:tagOf(w,'ring').v, a:tagOf(w,'ring').a }); }
    { const v=$('volRange').value; $('volRange').value=70; $('volRange').dispatchEvent(new Event('input')); out.volume=$('volv').textContent; $('volRange').value=v; $('volRange').dispatchEvent(new Event('input')); const s0=sync.offset; sync.offset=-20; applySync(); out.sync=$('syncv').textContent; sync.offset=s0; applySync(); }
    CLR(); undoStack.length=0; return out; });
  check('the same three wherever something is set another way: two fingers twisting a block show its ring and its level side by side, each with its name; a step pulled out of a tune says which step, its note and how far above home; a tap that turns an echo to its next face says "Echo gap, 375 ms, half a beat" and a tone "Wave, Saw"; a mouse\'s wheel, a hand in the air through an air knob and a pinch in the air each bring the tag up; a steps block beside a loop says where the loop starts; a ring that does nothing says it is not used; the volume says its per cent and the picture-and-sound lag says which waits',
    ways.twist && ways.twist.map(c=>c[0]).join()==='Brightness,Edge' && ways.twistW<=230 && ways.pad[0]==='Step 5' && ways.pad[1]===ways.pad[4] && ways.pad[2]===ways.pad[3]+' notes above home' && ways.pad[3]>1 && ways.face.join('|')==='Echo gap|375 ms|half a beat' && ways.wave.join('|')==='Wave|Saw|' && ways.wheel[0]==='Room size' && ways.wheelGone && ways.air[0] && ways.air[1]==='Pitch' && ways.pinch && ways.pinch[0]==='Pitch'
    && ways.steps[0].join('|')==='Loop starts on|step 6|after beat 2' && ways.steps[1]===null && ways.warpOnVoice[1]==='Not used' && ways.volume==='70%' && ways.sync==='picture 20 ms later', ways);

  // ---- S6. at rest nothing has changed: the names stand where they stood ----------------------------------------------------------------------------
  const restR = await padR.evaluate(async()=>{ CLR(); setWords('simple',false); demoScene(); computePatch(); growSet(); await WT(1300); const list=objects.map(o=>({ t:o.type, side:o.lab.side, why:o.lab.why, l2:o.lab.l2.length })); const f=objects.find(o=>o.type==='filter'), at=[f.lab.side, Math.round(f.lab.y)]; const a=ONIT(f,'ring',0.5), b=ONIT(f,'ring',0.55); FINGER('pointerdown',68,...a); FINGER('pointermove',68,...b); await WT(400); const held={ side:f.lab.side, y:Math.round(f.lab.y), l2:f.lab.l2.slice() }; FINGER('pointerup',68,...b); await WT(300); WORDSNOW(); const after={ l2:f.lab.l2.slice(), bub:performance.now()-f.bub.at>60 }; CLR(); undoStack.length=0;
    /* a screen of double sharpness whose picture is sized again in the middle of a frame (it is, when the machine is slow) */
    const dp=Object.getOwnPropertyDescriptor(window,'devicePixelRatio'); Object.defineProperty(window,'devicePixelRatio',{ value:2, configurable:true }); resize(); const scale=wg.getTransform().a; if(dp) Object.defineProperty(window,'devicePixelRatio',dp); else delete window.devicePixelRatio; resize(); return { list, at, held, after, scale, back:WDPR }; });
  check('at rest the first table looks as it did: every block shows its name and nothing else, in a clean place; touched, a name keeps its place and its numbers come up under it with their names ("brightness 816 Hz"), and stay a moment after the tag has gone. A picture sized again in the middle of a frame does not write every name at half size for that frame',
    restR.list.length===7 && restR.list.every(l=>l.l2===0 && !/[gbl]/.test(l.why)) && restR.held.side===restR.at[0] && Math.abs(restR.held.y-restR.at[1])<=2 && /^brightness [\d.]+ k?Hz$/.test(restR.held.l2[0]) && restR.after.l2.length>=1 && restR.after.bub && restR.scale===2 && restR.back===1, restR);
  for(const p of [padR, foneR]) await p.context().close();
  }

  // ================= the trays step: room in the tray for an eye and a finger =================
  // (The owner: "The blocks are all crammed together in the trays meaning it's hard to see them or select them". They were 64 px tiles with 44 px pictures and 11 px
  // names, on every screen, with the glass under and over them empty. These checks hold what each screen gives a block now, and that the disc has paid nothing for it.)
  {
  const HANDSET = IPAD_UA.replace('iPad','iPhone'), MOUSE = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
  /* the last number is the disc's radius as it was, measured on the page before this step (9054a89): the disc may be bigger, never smaller */
  const SCREENS = [['tablet on its side', 1180, 820, 361.9], ['small tablet on its side', 1024, 768, 335.9], ['large tablet on its side', 1366, 1024, 463.9], ['tablet upright', 820, 1180, 398], ['small tablet upright', 768, 1024, 336.8], ['desktop', 1440, 900, 436],
    ['phone', 390, 844, 183], ['small phone', 360, 740, 168], ['short phone', 375, 667, 175.5], ['phone held sideways', 844, 390, 187]];
  const HT = ()=>{
    { const st=document.createElement('style'); st.textContent='.chipico,.shelf,.spawn{animation:none !important;transition:none !important}'; document.head.appendChild(st); }   // the breathing block and the shelf's rise are other checks' business: sizes are measured at rest
    window.TILES=sh=>[...$(SHELVES[sh]).querySelectorAll('.spawn')].filter(b=>!b.hidden);
    window.BOX=r=>({ l:r.left, t:r.top, r:r.right, b:r.bottom, w:r.width, h:r.height, x:r.left+r.width/2, y:r.top+r.height/2 });
    window.NAMEBOX=b=>{ const g=document.createRange(); g.selectNodeContents(b.querySelector('.nm')); const q=[...g.getClientRects()].filter(r=>r.width>0), o={ l:Math.min(...q.map(r=>r.left)), r:Math.max(...q.map(r=>r.right)), t:Math.min(...q.map(r=>r.top)), b:Math.max(...q.map(r=>r.bottom)) }; o.lines=new Set(q.map(r=>Math.round(r.top))).size; return o; };
    window.APART=(a,b)=>Math.hypot(Math.max(0, a.l-b.r, b.l-a.r), Math.max(0, a.t-b.b, b.t-a.b));
    /* one shelf as it stands: every tile's size, its picture's, its name's, and the closest that any two pictures and any two names come */
    window.SHELFNOW=sh=>{ setShelf(sh); trayFit(); const el=$(SHELVES[sh]), T=TILES(sh).map(b=>({ n:b.querySelector('.nm').textContent, tool:!b.dataset.type, box:BOX(b.getBoundingClientRect()), pic:BOX(b.querySelector('.chipico').getBoundingClientRect()), nm:NAMEBOX(b), px:parseFloat(getComputedStyle(b).fontSize) }));
      let pics=1e9, names=1e9, under=1e9; const cut=[]; T.forEach((a,i)=>T.forEach((b,j)=>{ if(i===j) return; under=Math.min(under, APART(a.nm, b.pic)); if(j<i) return; pics=Math.min(pics, APART(a.pic, b.pic)); names=Math.min(names, APART(a.nm, b.nm)); }));
      for(const t of T) if(t.nm.l<t.box.l-0.5 || t.nm.r>t.box.r+0.5 || t.nm.b>t.box.b+0.5 || APART(t.nm, t.pic)===0) cut.push(t.n);
      const blocks=T.filter(t=>!t.tool), f=v=>+v.toFixed(1), view=BOX($('shelves').getBoundingClientRect()), hd=[...document.querySelectorAll('header button')].filter(b=>b.offsetParent).map(b=>BOX(b.getBoundingClientRect())), tray=[...document.querySelectorAll('#shelfSw,#shelves')].map(e=>BOX(e.getBoundingClientRect()));
      /* how much of the next one shows where the shelf runs on: of the row at its foot down the side, of the tile at its end along the bottom */
      const next=[], rows=[...el.querySelectorAll('.srow')]; if(TRAY.side){ const q=$('shelves'); if(q.scrollHeight>q.clientHeight+12){ const c=T.filter(t=>t.box.t<view.b-1 && t.box.b>view.b+1)[0]; next.push(c ? f((view.b-c.box.t)/c.box.h) : 0); } }
      else for(const r of rows) if(r.scrollWidth>r.clientWidth+2){ r.scrollLeft=0; const e=r.getBoundingClientRect().right, c=[...r.children].filter(b=>b.tagName==='BUTTON' && !b.hidden).map(b=>b.getBoundingClientRect()).filter(q=>q.left<e-1 && q.right>e+1)[0]; next.push(c ? f((e-c.left)/c.width) : 0); }
      return { sh, n:T.length, tile:[f(Math.min(...blocks.map(t=>t.box.w))), f(Math.min(...blocks.map(t=>t.box.h)))], pic:f(Math.min(...blocks.map(t=>t.pic.w))), px:Math.min(...T.map(t=>t.px)), pics:f(pics), names:f(names), under:f(under), lines:Math.max(...T.map(t=>t.nm.lines)), cut, next,
        off:tray.some(q=>q.l<0 || q.r>innerWidth+0.5 || q.b>innerHeight+0.5), header:hd.some(h=>tray.some(q=>APART(h,q)<2)), R:+TABLE_R.toFixed(1), at:CX.toFixed(1)+','+CY.toFixed(1), clear:f(Math.min(...tray.map(q=>Math.hypot(Math.max(0, q.l-CX, CX-q.r), Math.max(0, q.t-CY, CY-q.b))))-TABLE_R) }; };
    /* who takes a finger that lands at x, y: the tile under it, or the one it is given to */
    window.TAKES=(x,y)=>{ const e=document.elementFromPoint(x,y); if(!e || !e.closest('#shelves')) return null; const b=e.closest('.spawn') || (typeof tileNear==='function' ? tileNear(x,y) : null); return b ? b.dataset.type||b.id : ''; };
    /* every tile of a shelf, brought into view, asked at its middle, its corners and its edges; and every seam between two neighbours, a pixel and a half to each side of it */
    window.SEAMS=sh=>{ setShelf(sh); trayFit(); const T=TILES(sh), wrong=[], id=b=>b.dataset.type||b.id; let n=0, seams=0;
      const inView=b=>{ const q=$('shelves'), row=b.closest('.srow'), r=b.getBoundingClientRect(), v=q.getBoundingClientRect(), w=row.getBoundingClientRect(); if(TRAY.side) q.scrollTop+=r.top+r.height/2-(v.top+v.height/2); else row.scrollLeft+=r.left+r.width/2-(w.left+w.width/2); return BOX(b.getBoundingClientRect()); };
      const ask=(x,y,want,what)=>{ const v=BOX($('shelves').getBoundingClientRect()); if(x<v.l+1 || x>v.r-1 || y<v.t+1 || y>v.b-1) return; n++; const got=TAKES(x,y); if(got!==want) wrong.push(what+' '+want+' > '+got); };
      for(const b of T){ const r=inView(b); for(const [px,py] of [[0.5,0.5],[0.5,0.04],[0.5,0.96],[0.04,0.5],[0.96,0.5],[0.12,0.12],[0.88,0.12],[0.12,0.88],[0.88,0.88]]) ask(r.l+r.w*px, r.t+r.h*py, id(b), 'on');
        for(const c of T) if(c!==b){ const q=BOX(c.getBoundingClientRect()), over=Math.min(r.b,q.b)-Math.max(r.t,q.t), along=Math.min(r.r,q.r)-Math.max(r.l,q.l);
          if(q.l>=r.r-1 && q.l-r.r<30 && over>r.h*0.5){ const m=(r.r+q.l)/2; seams++; for(const f of [0.2,0.5,0.8]){ ask(m-1.5, r.t+r.h*f, id(b), 'seam'); ask(m+1.5, r.t+r.h*f, id(c), 'seam'); } }
          if(q.t>=r.b-1 && q.t-r.b<30 && along>r.w*0.5){ const m=(r.b+q.t)/2; seams++; for(const f of [0.2,0.5,0.8]){ const x=r.l+r.w*f; if(x<q.l+2 || x>q.r-2) continue; ask(x, m-1.5, id(b), 'seam'); ask(x, m+1.5, id(c), 'seam'); } } } }   /* (two rows of a phone's More slide each on their own: where they are out of step, only what is really under the other) */
      $('shelves').scrollTop=0; for(const r of $(SHELVES[sh]).querySelectorAll('.srow')) r.scrollLeft=0; return { n, seams, wrong }; };
  };
  const seen = [], taps = [];
  for(const [name, width, height, was] of SCREENS){ const mouse = name==='desktop', small = Math.min(width, height)<600, p = await open({ width, height }, mouse ? MOUSE : small ? HANDSET : IPAD_UA, mouse ? { desktop:true } : {}); await p.evaluate(HT);
    seen.push({ name, was, small, sideways:small && width>height, side:await p.evaluate(()=>TRAY.side), looks:await p.evaluate(()=>{ const out=[]; for(const words of ['simple','synth']){ setWords(words,false); for(const sh of ['play','blocks','more']) out.push(Object.assign({ words }, SHELFNOW(sh))); } setWords('simple',false); return out; }) });
    /* the two hands blocks out on the play shelf as well, and all that the switch between them can say */
    seen[seen.length-1].hands = await p.evaluate(()=>{ setShelf('play'); hands.noCam=true; const out=[]; for(const word of ['Hands in the air','Hands are on','Starting','No camera','No internet']){ hands.word=word; handsLook(); hands.word=word; const l=SHELFNOW('play'); out.push({ word, n:l.n, says:$('handsLbl').textContent, cut:l.cut, names:l.names, lines:l.lines, R:l.R, at:l.at }); } hands.noCam=false; hands.word=''; handsLook(); trayFit(); return out; });
    const t = { name, asked:0, seams:0, wrong:[], landed:[] }; for(const sh of ['play','blocks','more']){ const q = await p.evaluate(sh=>SEAMS(sh), sh); t.asked+=q.n; t.seams+=q.seams; t.wrong.push(...q.wrong.slice(0,4)); }
    /* and three real taps a shelf: in a tile's corner, a pixel short of the seam with its neighbour, and out on the shelf's own edge beside the first tile */
    for(const sh of ['play','blocks','more']){ const at = await p.evaluate(sh=>{ CLR(); setShelf(sh); const T=TILES(sh).map(b=>({ t:b.dataset.type, r:BOX(b.getBoundingClientRect()) })), a=T[0], b=T[1], e=BOX($(SHELVES[sh]).getBoundingClientRect()); return [[a.r.l+4, a.r.b-4, a.t], [a.r.r-1.5, a.r.y, a.t], [b.r.l+1.5, b.r.y, b.t], [a.r.x, e.t+2.5, a.t]]; }, sh);
      for(const [x,y,want] of at){ await p.evaluate(()=>CLR()); await (mouse ? p.mouse.click(x,y) : p.touchscreen.tap(x,y)); const got = await p.evaluate(()=>objects.map(o=>o.type).join()); t.landed.push(got===want); if(got!==want) t.wrong.push('tap '+want+' > '+(got||'nothing')); } }
    taps.push(t); await p.evaluate(()=>CLR());
    if(name==='tablet on its side'){
      /* where a new kind of block begins there is more air than between two rows of one kind, and each kind has its rows to itself */
      seen.kinds = await p.evaluate(()=>{ setShelf('blocks'); trayFit(); const T=TILES('blocks').map(b=>({ f:FAMILY[b.dataset.type], y:Math.round(b.querySelector('.chipico').getBoundingClientRect().top) })), rows=[...new Set(T.map(t=>t.y))], of=y=>[...new Set(T.filter(t=>t.y===y).map(t=>t.f))]; const step=rows.slice(1).map((y,i)=>({ d:y-rows[i], turn:of(y)[0]!==of(rows[i])[0] }));
        return { pure:rows.every(y=>of(y).length===1), order:rows.map(y=>of(y)[0]).filter((f,i,a)=>f!==a[i-1]).join(), inside:Math.max(...step.filter(s=>!s.turn).map(s=>s.d)), between:Math.min(...step.filter(s=>s.turn).map(s=>s.d)) }; });
      /* a press is seen in the moment the finger lands: on a tile, and in the shelf's edge beside one */
      seen.press = await p.evaluate(()=>{ setShelf('blocks'); const b=TILES('blocks')[0], r=BOX(b.getBoundingClientRect()), out=[]; const lit=()=>{ const c=getComputedStyle(b).backgroundColor.match(/[\d.]+/g).map(Number); return +(c.length>3 ? c[3] : c[0]+c[1]+c[2] ? 1 : 0).toFixed(2); };
        for(const [x,y] of [[r.x,r.y],[r.l-2,r.y]]){ const el=document.elementFromPoint(x,y), P=type=>el.dispatchEvent(new PointerEvent(type,{ clientX:x, clientY:y, pointerId:77, pointerType:'touch', bubbles:true, isPrimary:true })), was=lit(); P('pointerdown'); out.push({ on:!!el.closest('.spawn'), was, now:lit(), press:b.classList.contains('press') }); P('pointercancel'); b.classList.remove('press'); }
        return { out, n:objects.length }; });
      /* the picture that flies out of the tray sets off at the size it had there */
      seen.fly = await p.evaluate(async()=>{ CLR(); const b=TILES('blocks')[0], w=b.querySelector('.chipico').getBoundingClientRect().width; trayTap(b); const f=objects[0].fly; const out={ w, d0:f && f.d0 }; await WT(700); CLR(); return out; }); }
    await p.context().close(); }
  const look = (s, want)=>s.looks.concat().filter(l=>!want(l)).map(l=>({ on:s.name, ...l })), brief = s=>s.name+' '+s.looks.slice(0,3).map(l=>l.pic+'/'+l.pics).join(' ');
  const picBad = seen.flatMap(s=>look(s, l=>l.pic>=(s.small && !s.sideways ? 52 : 56) && l.pics>=11.9 && l.tile[0]>=64 && l.tile[1]>=l.pic+14 && (!s.side || s.small || l.tile[0]>=92)));
  check('every block in the tray is a thing of its own: on ten screens and all three shelves its picture is 56 px or more (52 on a phone held upright), with 12 px or more of clear glass between it and any other picture; a tablet on its side and a desktop give each block a tile of 92 px or more (pictures were 44 px on every screen, 64 px tiles, 20 px apart)', seen.length===10 && !picBad.length, picBad.length ? picBad.slice(0,4) : seen.map(brief).join(' | '));
  const nameBad = seen.flatMap(s=>look(s, l=>l.px>=(s.small ? 12 : 13) && l.lines===1 && !l.cut.length && l.names>=12 && l.under>=4));
  check('every name in the tray is read whole: 13 px type (12 on a phone), one line, inside its own tile, 12 px or more from the next name and 4 px or more from any picture but its own, in simple words and in Synth words (Waterphone and Theremin stood 7 px apart in 11 px type)', !nameBad.length, nameBad.length ? nameBad.slice(0,4) : seen.map(s=>s.name+' '+Math.min(...s.looks.map(l=>l.names))+' px').join(', '));
  const discBad = seen.filter(s=>!s.looks.every(l=>l.R>=s.was-0.2 && l.at===s.looks[0].at && l.R===s.looks[0].R && !l.off && !l.header && l.clear>=6) || !s.hands.every(h=>h.R===s.looks[0].R && h.at===s.looks[0].at));
  check('and the disc has paid nothing for it: on all ten screens it is as big as it was or bigger, in one place whichever shelf is open and with the hands blocks out, with no part of the tray under it, under the header or off the glass', !discBad.length, (discBad.length ? discBad : seen).map(s=>s.name+' '+s.was+' > '+s.looks[0].R+(discBad.length ? ' '+JSON.stringify(s.looks[0]) : '')).join(', '));
  const cutBad = seen.flatMap(s=>s.looks.filter(l=>l.next.some(v=>v<0.4 || v>0.65)).map(l=>({ on:s.name, sh:l.sh, next:l.next }))), whole = seen.filter(s=>s.name!=='short phone' && s.looks.some(l=>l.sh!=='more' && l.next.length));
  check('a shelf that is too long for the screen says so: the next row, or the next tile of a row that slides sideways, stands half in view. Play and Blocks are whole on every screen but the short phone, and on a desktop and an upright tablet so is More', !cutBad.length && !whole.length && seen.filter(s=>/upright|desktop/.test(s.name)).every(s=>s.looks.every(l=>!l.next.length)), cutBad.concat(whole.map(s=>s.name)).length ? { cutBad, slides:whole.map(s=>s.name) } : seen.map(s=>s.name+' '+(s.looks.slice(0,3).map(l=>l.next.length ? l.sh+' '+l.next.join(' and ') : '').filter(Boolean).join(', ')||'whole')).join(' | '));
  const tapBad = taps.filter(t=>t.wrong.length || t.asked<330 || t.seams<30 || !t.landed.every(Boolean) || t.landed.length!==12);
  check('a finger anywhere on a tile takes that block, and between two tiles it takes the nearer: asked at the middle, the corners and the edges of every tile, and a pixel and a half to each side of every seam, on ten screens; and twelve real taps on each, in a corner, at a seam and out on the shelf\'s own edge, put down the block they were nearest', taps.length===10 && !tapBad.length, tapBad.length ? tapBad.map(t=>({ ...t, wrong:t.wrong.slice(0,6), landed:t.landed.filter(Boolean).length })) : taps.map(t=>t.name+' '+t.asked).join(', '));
  check('blocks of a kind stand together: on a tablet the Blocks shelf is what makes sound, then what changes it, then what bosses it, each kind in rows of its own, with a little more air where a new kind begins', seen.kinds && seen.kinds.pure && seen.kinds.order==='gen,fx,ctl' && seen.kinds.between>=seen.kinds.inside+6 && seen.kinds.between<=seen.kinds.inside+16, seen.kinds);
  check('a press is seen at once: the whole tile lights in the moment the finger lands, on it or on the shelf\'s edge beside it, and a press that is taken back puts nothing down; the picture that flies to the table sets off at the size it had in the tray', seen.press && seen.press.n===0 && seen.press.out.length===2 && seen.press.out[0].on && !seen.press.out[1].on && seen.press.out.every(o=>o.press && o.was===0 && o.now>=0.1) && seen.fly.w>=56 && Math.abs(seen.fly.d0-seen.fly.w)<1, { press:seen.press, fly:seen.fly });
  const handBad = seen.flatMap(s=>s.hands.filter(h=>h.n!==13 || h.cut.length || h.lines!==1 || h.names<4).map(h=>({ on:s.name, ...h })));
  check('with hands in the air the conductor and the air knob stand on the play shelf as well, and whatever the switch says ("Hands in the air", "Hands are on", "Starting", "No camera", "No internet") it is said on one line inside its own tile, clear of the next name', !handBad.length, handBad.length ? handBad.slice(0,4) : seen.map(s=>s.name+': '+s.hands[0].says).join(', '));
  }

  console.log(res.join('\n')); if(errors.length) console.log('page errors:', errors.slice(0,5));
  await browser.close(); process.exit(res.some(r=>r.startsWith('FAIL')) || errors.length ? 1 : 0);
})().catch(e=>{ console.error('CRASH', e); process.exit(2); });
