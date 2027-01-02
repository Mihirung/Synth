// Lumatable: the physical table, played by a 3D model. A TV lying flat, the phone's camera above it, printed bodies with their marker faces and a
// hand on them are ray traced into camera frames (tests/physical/model.js) and fed to the instrument's own detector, calibration and tracking loop.
//   node tests/table.test.js
const { open } = require('./physical/rig.js'); const { PRE } = require('./physical/scene.js');
const res=[]; const check=(n,ok,i)=>{ res.push((ok?'PASS ':'FAIL ')+n+(i!=null&&i!==''?' · '+(typeof i==='string'?i:JSON.stringify(i)):'')); };
const SETUP = ()=>{
  const real=performance.now.bind(performance); window.CLK=real(); performance.now=()=>window.CLK; window.SEED=12345;
  window.RIG=(d,res,zoom)=>{ const tv=TVOF(d), scr=SCROF(tv,zoom), cm=CAMOF(scr, tv.W*1.04, res), Hm=P3.calibrate(cm,scr);
    cam.w=res[0]; cam.h=res[1]; cam.cv=document.createElement('canvas'); cam.cv.width=res[0]; cam.cv.height=res[1]; cam.ctx=cam.cv.getContext('2d',{willReadFrequently:true});
    cam.H=Hm; cam.calib=null; cam.refine=null; cam.lastRefine=CLK+1e9; cam.calibDone=CLK+1e9; cam.markers.clear(); cam.lost.clear(); cam.cand=[]; cam.unit=0; TABLE.unit=0; cam.white=0; cam.dim=false; CLR(); resize();
    return window.R={ tv, scr, cm, Hm, c:s2w(scr,CX,CY), Rmm:TABLE_R*scr.k, sc:{ tex:TEX, scr, tv, solids:[] } }; };
  window.FEED=(solids, dt=33, o={})=>{ const r=R; r.sc.solids=solids; r.sc.tex=TEX; SEED=(SEED*16807)%2147483647;
    const fr=P3.develop(o.frames||[P3.render(r.sc,r.cm,{ lux:o.lux??200, nits:o.nits??250 })],{ blur:o.blur??0.8, noise:o.noise??0.02, seed:SEED }); cam.video=P3.toCanvas(fr); CLK+=dt; camFrame(null); return fr; };
  window.MK=(kind,type,x,y,spin,face=0)=>{ const id=v=>{ const m=markerId(type,v); return m>=0 && v<(FACES[type]||4) ? m : null; }, top=markerId(type,face);
    const b = kind==='cube' ? P3.cube(61,[top,null,id(1),id(2),id(3),id(1)]) : kind==='oct' ? P3.truncOct(88,[top,id(1),id(2),id(3),id(4),id(5),id(6),null]) : P3.puck(72,17,top);
    b.pos=[R.c[0]+x,R.c[1]+y,b.half]; b.spin=spin; b.top=top; b.type=type; return b; };
  window.MM=o=>{ const w=s2w(R.scr,o.x,o.y); return [w[0]-R.c[0], w[1]-R.c[1]]; };
  window.OF=t=>objects.find(o=>o.type===t);
  window.HAND=(body,grip)=>{ const P=P3.PEOPLE.adult, st={ edge:'S', along:0, shoulderZ:280, gap:40 }, base=P3.player(P,st,R.tv,null), dir=P3.norm([base.shoulder[0]-body.pos[0],base.shoulder[1]-body.pos[1],0]), hd=P3.hand(P,body,grip,dir), pl=P3.player(P,st,R.tv,hd.wrist); return [...hd.caps,...pl.caps]; };
};
(async()=>{
  const { browser, page, errors, shot } = await open('phone'); await page.evaluate(PRE); await page.evaluate(SETUP);
  await page.evaluate(()=>{ CLR(); setTable(true); }); await page.waitForTimeout(250); await shot();

  // 1. table mode: a phone's picture mirrored to the TV. The disc takes the whole height, the trays are gone, the buttons stand beside it inside the middle 16:9
  const lay = await page.evaluate(()=>{ const h=document.querySelector('header').getBoundingClientRect(), safe=Math.max(0,(innerWidth-innerHeight*16/9)/2);
    return { R:TABLE_R, H:innerHeight, dock:getComputedStyle(document.getElementById('dock')).display, hl:h.left, hr:h.right, discRight:CX+TABLE_R, safeRight:innerWidth-safe, chips:[...document.querySelectorAll('header .chip')].filter(c=>c.offsetParent).length }; });
  check('table mode: the disc fills the height of the picture', lay.R >= lay.H/2-6, `radius ${lay.R} of ${lay.H/2}`);
  check('table mode: the trays are gone and the buttons stand beside the disc, inside the middle 16:9', lay.dock==='none' && lay.hl >= lay.discRight-2 && lay.hr <= lay.safeRight+1 && lay.chips>=6, `disc ends ${Math.round(lay.discRight)}, buttons ${Math.round(lay.hl)}..${Math.round(lay.hr)}, safe to ${Math.round(lay.safeRight)}, ${lay.chips} buttons`);

  // 2. the table learns its own scale from the markers, draws the controls outside the bodies, and corrects for their height
  const sc = await page.evaluate(()=>{ RIG(55,[1920,1080]); const B=[MK('cube','osc',R.Rmm*0.86,0,0.3), MK('cube','filter',-R.Rmm*0.5,R.Rmm*0.6,1.2), MK('oct','key',0,-R.Rmm*0.78,2), MK('puck','send',-R.Rmm*0.8,-R.Rmm*0.3,4), MK('cube','seq',0,0,5)];
    const n=[]; for(let i=0;i<8;i++){ FEED(B); n.push(objects.length); }
    const out={ disc:Math.round(2*R.Rmm), unitMm:TABLE.unit*R.scr.k, spawn:n, objs:{}, born:objects.length>0 && objects.every(o=>o.pops!==undefined && o.bornAt!=null && CLK-o.bornAt>=0 && CLK-o.bornAt<400) };
    for(const b of B){ const o=OF(b.type); if(!o){ out.objs[b.type]=null; continue; } const m=MM(o), k=OFF; OFF=offOf(o);
      out.objs[b.type]={ err:+Math.hypot(m[0]-(b.pos[0]-R.c[0]), m[1]-(b.pos[1]-R.c[1])).toFixed(1), ring0:+(R_RING0()*R.scr.k).toFixed(0), arc1:+(R_ARC1()*R.scr.k).toFixed(0) }; OFF=k; } return out; });
  check('a new marker joins the table on its third frame, not its first', sc.spawn[0]===0 && sc.spawn[1]===0 && sc.spawn[2]>=4, sc.spawn.join(','));
  check('a block put down is marked as just arrived, so its rings open out from it and its name fades in (they used to be there, whole, between two frames)', sc.born);
  check('the table measures one marker radius from the markers themselves (26 mm on the kit)', Math.abs(sc.unitMm-26)<1.2, sc.unitMm.toFixed(1)+' mm on a '+sc.disc+' mm disc');
  const all=Object.values(sc.objs);
  check('every body is found: cube, truncated octahedron, puck', all.every(Boolean), Object.keys(sc.objs).filter(k=>!sc.objs[k]).join(',')||'5 of 5');
  check('height is corrected: each object is drawn where its body stands, within 3 mm (it was 20 to 29 mm out at the rim)', all.every(o=>o && o.err<=3), Object.entries(sc.objs).map(([k,v])=>k+' '+(v?v.err:'?')).join(', '));
  check('the ring is drawn outside the body: past a cube\'s corner (43 mm), past the octahedron (55 mm)', sc.objs.osc && sc.objs.osc.ring0>=44 && sc.objs.key && sc.objs.key.ring0>=55 && sc.objs.send && sc.objs.send.ring0>=36 && sc.objs.osc.arc1<=70, `cube ring from ${sc.objs.osc&&sc.objs.osc.ring0} mm, arc to ${sc.objs.osc&&sc.objs.osc.arc1}; octahedron ring from ${sc.objs.key&&sc.objs.key.ring0}; puck from ${sc.objs.send&&sc.objs.send.ring0}`);

  // 3. the turn is relative and stops at the ends
  const tn = await page.evaluate(()=>{ RIG(55,[1920,1080]); const a=MK('cube','osc',R.Rmm*0.4,0,2.0), q=MK('cube','seq',-R.Rmm*0.4,0,1.0); for(let i=0;i<7;i++) FEED([a,q]);
    const o=OF('osc'), s=OF('seq'), a0=o.angle, s0=s.angle; for(let i=0;i<5;i++){ a.spin-=0.1; FEED([a,q]); } for(let i=0;i<6;i++) FEED([a,q]); const a1=o.angle;
    for(let i=0;i<40;i++){ a.spin-=0.12; q.spin-=0.12; FEED([a,q]); } for(let i=0;i<6;i++) FEED([a,q]); const a2=o.angle, s2=s.angle;
    for(let i=0;i<3;i++){ a.spin+=0.1; FEED([a,q]); } for(let i=0;i<6;i++) FEED([a,q]); return { a0, a1, a2, a3:o.angle, s0, s2, max:TURN_MAX }; });
  check('putting a block down does not change its value, and turning it 0.5 rad moves the value 0.5 rad', Math.abs(tn.a1-tn.a0-0.5)<0.05, `${tn.a0.toFixed(2)} -> ${tn.a1.toFixed(2)}`);
  check('a ring stops at its end instead of wrapping round, and comes straight back', Math.abs(tn.a2-tn.max)<0.01 && Math.abs(tn.a3-(tn.max-0.3))<0.05, `pinned at ${tn.a2.toFixed(2)}, back to ${tn.a3.toFixed(2)}`);
  check('a ring that sets something circular (a sequencer\'s shift) still goes round', tn.s2<tn.max-0.05 || tn.s2<1, `seq ${tn.s0.toFixed(2)} -> ${tn.s2.toFixed(2)}`);

  // 4. pushed together: a hardlink. Two of the same body: two objects. One stray reading: nothing
  const bm = await page.evaluate(()=>{ RIG(55,[1920,1080]); const a=MK('cube','osc',-90,0,0), f=MK('cube','filter',90,0,0); for(let i=0;i<6;i++) FEED([a,f]); const before=objects.some(o=>o.hard!=null);
    a.pos[0]=R.c[0]-30.5; f.pos[0]=R.c[0]+30.5; for(let i=0;i<6;i++) FEED([a,f]); const linked=objects.some(o=>o.hard!=null);
    RIG(55,[1920,1080]); const t1=MK('cube','osc',-150,40,0.5), t2=MK('cube','osc',160,-60,2.5); for(let i=0;i<7;i++) FEED([t1,t2]); const twins=objects.filter(o=>o.type==='osc').length, sep=twins===2 ? Math.hypot(MM(objects[0])[0]-MM(objects[1])[0], MM(objects[0])[1]-MM(objects[1])[1]) : 0;
    RIG(55,[1920,1080]); const one=MK('cube','filter',0,0,0); FEED([one]); for(let i=0;i<5;i++) FEED([]); return { before, linked, twins, sep, stray:objects.length }; });
  check('two cubes pushed together make a hardlink (the distance is measured in real widths)', !bm.before && bm.linked);
  check('two bodies carrying the same marker are two objects', bm.twins===2 && Math.abs(bm.sep-325)<8, `${bm.twins} oscillators ${Math.round(bm.sep)} mm apart`);
  check('a marker read in one frame only puts nothing on the table', bm.stray===0);

  // 5. a block slid at hand speed in ordinary light (400 mm/s, 1/30 s exposure): its dots smear, its disc is followed
  const sl = await page.evaluate(()=>{ RIG(55,[1920,1080]); const b=MK('cube','filter',-180,30,0.3); for(let i=0;i<6;i++) FEED([b]); const o=OF('filter'); let tracked=0, lag=0, n=14;
    for(let i=0;i<n;i++){ const x0=-180+400*i/30, fr=[]; for(let s=0;s<5;s++){ b.pos[0]=R.c[0]+x0+400/30*(s+0.5)/5; R.sc.solids=[b]; R.sc.tex=TEX; fr.push(P3.render(R.sc,R.cm,{ lux:200 })); }
      FEED([b],33,{ frames:fr }); const e=[...cam.markers.values()][0]; if(e && e.last===CLK) tracked++; if(i>2) lag=Math.max(lag, Math.abs(MM(o)[0]-(x0+400/30))); }
    return { tracked, n, lag, same:objects.includes(o) && objects.length===1, lost:cam.lost.size }; });
  check('a sliding block is followed frame by frame, as one object', sl.same && sl.tracked>=sl.n-2 && sl.lag<45 && sl.lost===0, `${sl.tracked}/${sl.n} frames, at most ${Math.round(sl.lag)} mm behind`);
  const sl2 = await page.evaluate(()=>{ RIG(55,[1920,1080]); const b=MK('cube','filter',-120,30,0.3), near=MK('cube','osc',-120,110,1.0); for(let i=0;i<6;i++) FEED([b,near]); const o=OF('filter'), o2=OF('osc'); let tracked=0, lag=0, n=14;
    for(let i=0;i<n;i++){ const x0=-120+150*i/30, fr=[]; for(let s=0;s<5;s++){ b.pos[0]=R.c[0]+x0+150/30*(s+0.5)/5; R.sc.solids=[b,near]; R.sc.tex=TEX; fr.push(P3.render(R.sc,R.cm,{ lux:200 })); }
      FEED([b,near],33,{ frames:fr }); const e=[...cam.markers.values()].find(e=>e.obj===o); if(e && e.last===CLK) tracked++; if(i>2) lag=Math.max(lag, Math.abs(MM(o)[0]-(x0+150/30))); }
    return { tracked, n, lag, same:objects.includes(o) && objects.includes(o2) && objects.length===2, neighbourStill:Math.hypot(MM(o2)[0]+120, MM(o2)[1]-110) }; });
  check('a slowly sliding block (150 mm/s, where its dots smear into misreadings) is followed too, past a neighbour that stays put', sl2.same && sl2.tracked>=sl2.n-2 && sl2.lag<30 && sl2.neighbourStill<4, `${sl2.tracked}/${sl2.n} frames, at most ${Math.round(sl2.lag)} mm behind`);

  // 6. a dim room. The table goes dark under real blocks, so the markers (lit only by the room) still stand out
  const dm = await page.evaluate(()=>{ RIG(55,[1920,1080]); const out={}; for(const [lux,nits,nz] of [[30,300,0.045],[10,120,0.07]]){ const L=[]; for(let k=0;k<2;k++){ const B=KITSCENE(R.scr,k); R.sc.solids=B; R.sc.tex=TEX; SEED=(SEED*16807)%2147483647;
        L.push(SCORE(P3.detect(P3.develop([P3.render(R.sc,R.cm,{ lux, nits })],{ blur:0.8, noise:nz, seed:SEED }),R.Hm,R.scr),B,R.cm)); } const a=AGG(L); out[lux+' lux, TV at '+nits+' nits']=a.read; } return out; });
  const dv=Object.values(dm).map(v=>+v.split('/')[0]);
  check('markers read in a dim room: 30 lux with the TV at 300 nits (it was 8 of 24), and 10 lux with the TV turned down', dv[0]>=22 && dv[1]>=18, dm);

  // 7. a pinch on a button beside the disc presses it (the phone is out of reach above the table)
  const pn = await page.evaluate(()=>{ RIG(55,[1920,1080]); const B=[MK('cube','osc',0,0,0)]; for(let i=0;i<5;i++) FEED(B); hands.mode='table';
    const chip=$('bpmUp'), r=chip.getBoundingClientRect(), sx=r.left+r.width/2, sy=r.top+r.height/2, P=camPose(), k=1-1.5*cam.unit/P.h, c=applyH(camInv(), P.x+(sx-P.x)/k, P.y+(sy-P.y)/k), nx=c.x/cam.w, ny=c.y/cam.h;
    const hand=gap=>{ const p=[]; for(let i=0;i<21;i++) p.push({ x:nx, y:ny+0.1 }); p[0]={ x:nx, y:ny+0.16 }; p[9]={ x:nx, y:ny+0.06 }; p[4]={ x:nx-gap/2, y:ny }; p[8]={ x:nx+gap/2, y:ny }; return p; };
    const b0=state.bpm; onHands({ multiHandLandmarks:[hand(0.08)] }); onHands({ multiHandLandmarks:[hand(0.004)] }); const lit=chip.classList.contains('pinched'); onHands({ multiHandLandmarks:[hand(0.08)] });
    return { b0, b1:state.bpm, lit, visible:r.width>0 }; });
  check('a pinch over the tempo button presses it', pn.visible && pn.lit && pn.b1>pn.b0, `${pn.b0} -> ${pn.b1} BPM`);
  check('the camera is asked for 1080p (720p reads a 52 mm marker only up to a 43 in TV)', await page.evaluate(()=>CAM_RES[0]===1920 && CAM_RES[1]===1080));

  // 8. a hand over a programmed block for 6.5 s, then the block taken away. The screen is in the loop here: the green disc under an unseen body is what tells the two apart
  await page.evaluate(()=>{ RIG(43,[1280,720]); window.Q=MK('cube','seq',R.Rmm*0.3,0,1.0); window.FAR=MK('cube','filter',-R.Rmm*0.6,0,0.3); for(let i=0;i<6;i++) FEED([Q,FAR]);
    const o=OF('seq'); o.arc=0.91; o.bank[0].forEach((s,i)=>{ s.on=i%3===0; s.deg=i%5; }); window.O=o; window.BEFORE=JSON.stringify(Object.assign(objectState(o),{ angle:0 })); });
  let held=true, probeDrawn=false;
  for(let i=0;i<26 && held;i++){ await page.waitForTimeout(40); await shot(); const st = await page.evaluate(()=>{ FEED([Q,FAR,...HAND(Q,'over')],250); const e=[...cam.markers.values()].find(e=>e.obj===O); return { alive:objects.includes(O), probe:!!(e&&e.probe), seen:!!(e&&e.last===CLK) }; }); held=st.alive; probeDrawn=probeDrawn||st.probe; }
  const kept = await page.evaluate(()=>objects.includes(O) && JSON.stringify(Object.assign(objectState(O),{ angle:0 }))===BEFORE);
  check('a block under a hand for 6.5 s stays on the table with its pattern and level (it used to leave after 1.5 s and forget after 5.5)', held && kept && probeDrawn, held ? (kept?'kept':'state changed') : 'removed');
  /* what the table shows while it asks: the green disc under the block that has gone unseen. Its blinks are counted from the lift, as the screen showed them */
  let goneAt=null, blinks=0, wasGreen=false, ghosts=0; await page.evaluate(()=>{ leavers.length=0; });
  for(let i=0;i<30 && goneAt==null;i++){ await page.waitForTimeout(40); await shot(); const st = await page.evaluate(()=>{ const e=[...cam.markers.values()].find(e=>e.obj===O), green=!!(e && e.probe && !(e.probe.rest>CLK) && Math.floor((CLK-e.probe.t0)/e.probe.phase)%2===0);
      FEED([FAR],50); return { alive:objects.includes(O), green, ghosts:leavers.length }; }); if(st.green && !wasGreen) blinks++; wasGreen=st.green; if(!st.alive){ goneAt=(i+1)*50; ghosts=st.ghosts; } }
  const lostKept = await page.evaluate(()=>cam.lost.size===1 && objects.length===1);
  check('the same block lifted away is gone within a second, and remembered for when it comes back', goneAt!=null && goneAt<=1000 && lostKept, goneAt==null?'still there':goneAt+' ms');
  const back = await page.evaluate(()=>{ Q.pos[0]+=140; for(let i=0;i<5;i++) FEED([Q,FAR]); const o=OF('seq'); return !!o && JSON.stringify(Object.assign(objectState(o),{ angle:0 }))===BEFORE; });
  check('put down somewhere else within four seconds, it comes back with its pattern', back);
  check('the green disc blinks three times at the most before a lifted block goes, and the block\'s rings are then shown fading and closing (they used to blink out)', goneAt!=null && blinks>=1 && blinks<=3 && ghosts===1, `${blinks} blink${blinks===1?'':'s'}, ${ghosts} picture going`);

  // 8b. the picture arriving unevenly (a frame every 0.4 s): the camera sees the disc go green three times and cannot time it, so it cannot be sure. The disc rests; it does not strobe
  await page.evaluate(()=>{ window.O2=OF('seq'); cam.fps=30; });
  const un=[]; for(let i=0;i<9;i++){ await page.waitForTimeout(40); await shot(); un.push(await page.evaluate(()=>{ FEED([FAR],400); const e=[...cam.markers.values()].find(e=>e.obj===O2), p=e && e.probe; return { alive:objects.includes(O2), seen:p ? p.seen : -1, rest:!!(p && p.rest>CLK) }; })); }
  let gone2=null; for(let i=0;i<60 && gone2==null;i++){ await page.waitForTimeout(40); await shot(); const alive = await page.evaluate(()=>{ FEED([FAR],50); return objects.includes(O2); }); if(!alive) gone2=(i+1)*50; }
  check('with the picture arriving unevenly the green disc is seen three times with no answer: the block stays and the disc rests dark instead of going on blinking; with a steady picture again the block goes within two and a half seconds', un.every(u=>u.alive) && un.some(u=>u.rest) && Math.max(...un.map(u=>u.seen))<=3 && gone2!=null && gone2<=2500, `seen ${un.map(u=>u.seen).join(',')} · resting ${un.map(u=>u.rest?1:0).join('')} · gone after ${gone2} ms`);

  // 8c. Undo on the real table: a printed block takes its settings back in place and keeps the line it has. A tone plays into a filter; the tempo is nudged; an
  // echo is slid nearer than the filter, but not clearly nearer, so the tone rightly keeps the filter; Undo
  const un8 = await page.evaluate(()=>{ RIG(55,[1920,1080]); undoStack.length=0; const mm=px=>px*R.scr.k, T=MK('cube','osc',-120,0,0.2), FL=MK('cube','filter',0,0,1.1), EC=MK('cube','delay',0,0,2.0), LP=MK('cube','sampler',0,0,0.4);   // the loop keeps the echo busy: one with no sound would take its place in the tone's line
    const L=mm(LINK()); FL.pos[0]=R.c[0]-120+L*0.68; FL.pos[1]=R.c[1]; EC.pos[0]=R.c[0]+R.Rmm*0.6; EC.pos[1]=R.c[1]-R.Rmm*0.55; LP.pos[0]=R.c[0]-120; LP.pos[1]=R.c[1]+L*1.3; for(let i=0;i<6;i++) FEED([T,FL,EC,LP]);   // the tone joins the filter: the echo is out of reach
    EC.pos[0]=R.c[0]-120; EC.pos[1]=R.c[1]+L*0.9; for(let i=0;i<8;i++) FEED([T,FL,EC,LP]);
    const o=OF('osc'), f=OF('filter'), d=OF('delay'), into=()=>o.hop===f.id ? 'filter' : o.hop===d.id ? 'echo' : 'the middle', out={ first:into(), bpm0:state.bpm };
    $('bpmUp').click(); out.bpm1=state.bpm; EC.pos[1]=R.c[1]+L*0.6; for(let i=0;i<8;i++) FEED([T,FL,EC,LP]); out.slid=into(); out.nearer=dist(o,d) < dist(o,f) && dist(o,d) > dist(o,f)*0.86;
    $('undoChip').click(); out.after=into(); for(let i=0;i<4;i++) FEED([T,FL,EC,LP]); out.later=into(); out.bpm2=state.bpm; out.bodies=objects.length===4 && objects.every(q=>q.body); return out; });
  check('Undo on the real table gives the tempo back and moves no sound: a tone that kept its filter while an echo was slid a little nearer still plays into the filter after the Undo (it was moved to the echo, though no block had been touched)',
    un8.first==='filter' && un8.bpm1>un8.bpm0 && un8.slid==='filter' && un8.nearer && un8.after==='filter' && un8.later==='filter' && un8.bpm2===un8.bpm0 && un8.bodies, un8);

  // 8d. a record cube holding a take, its ring resting between two places, is lifted and put down somewhere else: the take and the place come with it, and the kept table still names the take
  await page.evaluate(()=>{ RIG(43,[1280,720]); window.TKC=MK('cube','rec',R.Rmm*0.3,0,1.0); window.FAR=MK('cube','filter',-R.Rmm*0.6,0,0.3); for(let i=0;i<6;i++) FEED([TKC,FAR]);
    const o=OF('rec'), sr=audio.ctx.sampleRate, n=Math.round(16*stepDur()*sr), b=audio.ctx.createBuffer(1,n,sr), d=b.getChannelData(0); for(let i=0;i<n;i++) d[i]=0.3*Math.sin(6.283185307*330*i/sr);
    for(const c of [...audio.captures]) if(c.obj===o) audio.captures.delete(c);   /* (put down, it had armed itself: this cube already holds a take) */
    o.ownLoop={ beats:4, buffer:b, ph:0 }; o.recState='play'; const L={ id:soundId('r'), sr, beats:4, ph:0, entry:o.ownLoop }; LOOP_BANK.set(L.id, L); o.loopId=L.id; o.angle=(12+2.6)/24*TAU; o.heldN=24; o.heldV=2; window.TKO=o;
    window.TKWAS={ rl:sceneJSON().objects.find(q=>q.type==='rec').rl, place:loopTune(o), id:L.id }; });
  let up8=false; for(let i=0;i<30 && !up8;i++){ await page.waitForTimeout(40); await shot(); up8 = await page.evaluate(()=>{ FEED([FAR],50); return !objects.includes(TKO); }); }
  const tk8 = await page.evaluate(()=>{ TKC.pos[0]-=120; TKC.pos[1]+=90; for(let i=0;i<5;i++) FEED([TKC,FAR]); const o=OF('rec'), sc=o && sceneJSON().objects.find(q=>q.type==='rec');
    return { was:TKWAS, back:!!o && o!==TKO, take:!!(o && o.ownLoop && o.ownLoop===(LOOP_BANK.get(TKWAS.id)||{}).entry), rl:sc ? sc.rl||null : null, place:o ? loopTune(o) : null, state:o && o.recState }; });
  check('a record cube picked up and put down somewhere else keeps its take, the place its ring was resting on, and its name in the kept table (it played on, but the kept table no longer named the take, and after a reload it was gone; the ring came back a place higher)',
    up8 && tk8.was.rl===tk8.was.id && tk8.was.place===2 && tk8.back && tk8.take && tk8.rl===tk8.was.id && tk8.place===2 && tk8.state==='play', tk8);

  // 8e. marbles on the real table. The camera places the blocks; the marbles are light on the glass, and play what is drawn round each printed block
  const mb = await page.evaluate(()=>{ RIG(55,[1920,1080]); const B=[MK('cube','marbles',-R.Rmm*0.55,-R.Rmm*0.35,0.4,1), MK('cube','harp',R.Rmm*0.42,-R.Rmm*0.32,1.0), MK('cube','water',-R.Rmm*0.3,R.Rmm*0.42,2.0), MK('cube','drums',R.Rmm*0.3,R.Rmm*0.32,0.3), MK('oct','key',-R.Rmm*0.72,R.Rmm*0.05,1.2), MK('puck','send',-R.Rmm*0.28,-R.Rmm*0.76,0.2)];
    for(let i=0;i<8;i++) FEED(B); const m=OF('marbles'), hp=OF('harp'), w=OF('water'), d=OF('drums'), ky=OF('key'), sd=OF('send'), out={ n:objects.length, bodies:objects.every(o=>o.body), table:TABLE.on && TABLE.unit>0, face:m ? m.option : -1 };
    if(!(m && hp && w && d && ky && sd)) return out;
    const heard=[], keep={}; let dry=false; for(const n of ['ksPluck','rimTick','drumHit','waterStrike']){ keep[n]=window[n]; window[n]=function(){ heard.push({ fn:n, a:[...arguments] }); if(!dry) return keep[n].apply(this, arguments); }; }   // what the page asks to be sounded, noted and passed on (dry: noted only)
    const at=(q,fn)=>{ const k=OFF; OFF=offOf(q); try{ return fn(); } finally{ OFF=k; } };   // a printed block's own sizes, as it is drawn
    const shoot=(x,y,ux,uy,v,back,ticks)=>{ balls.length=0; const b=launchBall(m,ux,uy,1); b.x=x-ux*back; b.y=y-uy*back; b.vx=ux*v*TABLE_R; b.vy=uy*v*TABLE_R; b.born=CLK-1000; heard.length=0; const n=ticks || Math.max(2, Math.ceil(2*back/(v*TABLE_R/120))); for(let i=0;i<n;i++){ CLK+=1000/120; ballsTick(1/120); } const r={ x:b.x, y:b.y, vx:b.vx, vy:b.vy, r:b.r }; balls.length=0; return r; };
    const line=z=>{ const L=Math.hypot(z.x2-z.x1, z.y2-z.y1); return { x:z.x1+(z.x2-z.x1)*0.6, y:z.y1+(z.y2-z.y1)*0.6, px:-(z.y2-z.y1)/L, py:(z.x2-z.x1)/L }; };
    try{
      const st=at(hp, ()=>harpStrings(hp)); out.strings=[]; for(const k of [1, Math.floor(st.length/2), st.length-2]){ const c=line(st[k]); shoot(c.x, c.y, c.px, c.py, 0.8, 3); out.strings.push({ k, got:heard.filter(e=>e.fn==='ksPluck' && e.a[0]===hp).map(e=>st.findIndex(s=>Math.abs(pitchHz(s.midi)-e.a[1]) < 0.01)), lit:hp.strFlash[k] > 0, other:heard.filter(e=>!(e.fn==='ksPluck' && e.a[0]===hp)).length }); }
      const rods=at(w, ()=>waterRods(w)); out.rods=[]; for(const k of [0, 4, 7]){ const c=line(rods[k]); shoot(c.x, c.y, c.px, c.py, 0.8, 3); out.rods.push({ k, got:heard.filter(e=>e.fn==='waterStrike').map(e=>e.a[1]), other:heard.filter(e=>e.fn!=='waterStrike').length }); }
      const pr=at(d, ()=>({ r0:R_ARC1()+4, r1:drumPadR() })); out.pads=[]; for(const k of [0,1,2,3]){ const a=[Math.PI*0.75, Math.PI*0.25, -Math.PI*0.75, -Math.PI*0.25][k]; shoot(d.x+Math.cos(a)*pr.r1, d.y+Math.sin(a)*pr.r1, -Math.cos(a), -Math.sin(a), 0.6, 14); out.pads.push({ k, got:heard.filter(e=>e.fn==='drumHit' && e.a[0]===d).map(e=>e.a[1]) }); }
      out.padRing=[Math.round(pr.r0*R.scr.k), Math.round(pr.r1*R.scr.k)]; out.stringMm=[Math.round(Math.hypot(st[0].x1-hp.x, st[0].y1-hp.y)*R.scr.k), Math.round(Math.hypot(st[Math.floor(st.length/2)].x2-hp.x, st[Math.floor(st.length/2)].y2-hp.y)*R.scr.k)];
      // each body turns a marble back at its own drawn size: the octahedron further out than a cube, the puck nearer in
      out.turn={}; for(const [name,q] of [['octahedron',ky],['cube',w],['puck',sd]]){ const want=at(q, ()=>R_BODY()), a=Math.atan2(CY-q.y, CX-q.x), far=want+40*S; balls.length=0; const b=launchBall(m, 1, 0, 1); b.x=q.x+Math.cos(a)*far; b.y=q.y+Math.sin(a)*far; b.vx=-Math.cos(a)*0.4*TABLE_R; b.vy=-Math.sin(a)*0.4*TABLE_R; b.born=CLK-1000; let least=1e9;
        for(let i=0;i<400;i++){ CLK+=1000/240; ballsTick(1/240); least=Math.min(least, Math.hypot(b.x-q.x, b.y-q.y)); if((b.vx*Math.cos(a)+b.vy*Math.sin(a)) > 0) break; }
        out.turn[name]={ mm:+((least-b.r)*R.scr.k).toFixed(1), drawn:+(want*R.scr.k).toFixed(1) }; balls.length=0; }
      // the face that flicks one a bar: the marble leaves the ring drawn round the printed block, towards something to play
      out.auto=[]; dry=true; const rested=()=>{ hp.strFlash=[]; w.rodFlash=[]; w.domeFlash=-9; d.padFlash=[-9,-9,-9,-9]; };   /* (nothing is sounded from here on: the sound's clock stands still while this runs, and a string, rod or pad just struck does not answer again within a twentieth of a second) */
      for(let k=0;k<12;k++){ balls.length=0; heard.length=0; rested();   /* (a bar has gone by: what the marble before it struck answers again) */ scheduleStep(k*16, audio.ctx.currentTime); if(balls.length!==1){ out.auto.push('none'); continue; } const b=balls[0]; if(k===0) out.from=Math.round(Math.hypot(b.x-m.x, b.y-m.y)-at(m, ()=>R_ARC1()+10*S));
        let first=null; for(let i=0;i<60*8 && balls.length && !first;i++){ CLK+=1000/60; ballsTick(1/60); const e=heard[0]; if(e) first=e.fn==='rimTick' ? 'rim' : e.fn==='ksPluck' ? (e.a[0]===hp ? 'string' : 'a block in the way') : e.fn==='drumHit' ? 'pad' : e.a[1]>=0 ? 'rod' : 'bowl'; } out.auto.push(first||'nothing'); }
    } finally{ for(const n in keep) window[n]=keep[n]; balls.length=0; }
    return out; });
  check('marbles on the real table: the camera has placed a marbles cube, a harp, a waterphone, drums, an octahedron and a puck', mb.n===6 && mb.bodies && mb.table && mb.face===1, { blocks:mb.n, face:mb.face });
  check('on the real table a marble sent across a string drawn round the printed harp plucks that string and no other, across a rod of the printed waterphone strikes that rod, and onto a pad of the printed drums hits that pad',
    !!mb.strings && mb.strings.every(s=>s.got.join()===String(s.k) && s.lit && !s.other) && mb.rods.every(r=>r.got.join()===String(r.k) && !r.other) && mb.pads.every(p=>p.got.join()===String(p.k)),
    mb.strings ? `strings ${mb.strings.map(s=>s.k+':'+s.got.join()).join(' ')} (drawn from ${mb.stringMm[0]} to ${mb.stringMm[1]} mm from the cube's middle) · rods ${mb.rods.map(r=>r.k+':'+r.got.join()).join(' ')} · pads ${mb.pads.map(p=>p.k+':'+p.got.join()).join(' ')} (the pads from ${mb.padRing[0]} to ${mb.padRing[1]} mm)` : 'blocks missing');
  check('on the real table a marble is turned back by each printed block at the size that block is drawn: further out from an octahedron than from a cube, nearer in at a puck (one size, the cube\'s, was used for all)',
    !!mb.turn && Object.values(mb.turn).every(t=>Math.abs(t.mm-t.drawn) < 2.5) && mb.turn.octahedron.mm > mb.turn.cube.mm+4 && mb.turn.cube.mm > mb.turn.puck.mm+2, mb.turn);
  check('on the real table the face that flicks a marble every bar sends each one from the ring drawn round the printed marbles cube towards something that can be played: twelve bars, none of the twelve marbles meets the rim before it has played something, and ten or more play a string, a rod, the bowl or a pad first (a marble may bounce off a block that stands in its way)',
    !!mb.auto && mb.auto.length===12 && mb.auto.every(a=>a!=='rim' && a!=='nothing' && a!=='none') && mb.auto.filter(a=>['string','rod','bowl','pad'].includes(a)).length>=10 && new Set(mb.auto).size>=2 && Math.abs(mb.from) <= 1, { first:mb.auto, fromRingPx:mb.from });

  // 8e. a wave drawn on the real table: a pinch beside a printed tone cube, at the rate the hand tracker gives, with the camera's frames going on between its pictures. The
  // cube shows its saw face all the while; then it is turned to another face and back, and lifted and put down again
  const wv = await page.evaluate(()=>{ RIG(55,[1920,1080]); const at=[-R.Rmm*0.32, -R.Rmm*0.2], saw=MK('cube','osc',at[0],at[1],0.4,1), sq=MK('cube','osc',at[0],at[1],0.4,2), far=MK('cube','filter',R.Rmm*0.55,R.Rmm*0.35,1); for(let i=0;i<7;i++) FEED([saw,far]); hands.mode='table';
    const o=OF('osc'), out={ face0:o && o.option, label0:o && readout(o)[0] }; if(!o) return out; const B=waveBand(o), k0=OFF; OFF=offOf(o); const Ra=R_ARC1(); OFF=k0; undoStack.length=0;
    out.mm={ drawn:+(Ra*R.scr.k).toFixed(0), zone:+(B.r0*R.scr.k).toFixed(0), reach:+(B.r1*R.scr.k).toFixed(0), wide:+((B.r1-B.r0)*R.scr.k).toFixed(0) };
    const toCam=(sx,sy)=>{ const P=camPose(), k=1-1.5*cam.unit/P.h, c=applyH(camInv(), P.x+(sx-P.x)/k, P.y+(sy-P.y)/k); return [c.x/cam.w, c.y/cam.h]; };
    const hand=(sx,sy,gap)=>{ const [nx,ny]=toCam(sx,sy), p=[]; for(let i=0;i<21;i++) p.push({ x:nx, y:ny+0.1 }); p[0]={ x:nx, y:ny+0.16 }; p[9]={ x:nx, y:ny+0.06 }; p[4]={ x:nx-gap/2, y:ny }; p[8]={ x:nx+gap/2, y:ny }; return { multiHandLandmarks:[p] }; };
    const want=[]; for(let i=0;i<64;i++) want.push(Math.sin(TAU*(i+0.5)/64)); const corr=(a,b)=>{ let ab=0, aa=0, bb=0; for(let i=0;i<a.length;i++){ ab+=a[i]*b[i]; aa+=a[i]*a[i]; bb+=b[i]*b[i]; } return ab/Math.sqrt(aa*bb||1); };
    /* the band round the printed cube: from every 30 degrees round it, near the band's inner edge and near its outer one, a two-humped line of ten places drawn across (touches on the glass, as a pinch makes them) */
    { const ev=(t,x,y)=>canvas.dispatchEvent(new PointerEvent(t,{ clientX:x, clientY:y, pointerId:77, pointerType:'touch', bubbles:true, isPrimary:true, pressure:0.5 })); out.round={ tried:0, hers:0, bad:[], others:0, othersLeft:0 }; const fl=OF('filter'), edge=(q,x,y)=>Math.hypot(x-q.x, y-q.y)-hitR(q);
      for(let a=0;a<360;a+=30) for(const fr of [0.12, 0.88]){ const ca=Math.cos(a*Math.PI/180), sa=Math.sin(a*Math.PI/180), r=B.r0+(B.r1-B.r0)*fr, sx=o.x+ca*r, sy=o.y+sa*r; if(Math.hypot(sx-CX, sy-CY) > TABLE_R-4 || Math.hypot(sx-CX, sy-CY) <= centreR()+2) continue;   // (on the disc, and not on the dot in its middle, which is Hush)
        const mine=edge(o, sx, sy) <= edge(fl, sx, sy); if(mine) out.round.tried++; else out.round.others++;   // (a line begun nearer the filter cube is a swipe, there as on a screen)
        const tx=-sa, ty=ca, L=1.7*Ra, A=0.36*Ra; ev('pointerdown', sx, sy); for(let i=1;i<=9;i++){ const f=i/9, v=Math.sin(TAU*f); ev('pointermove', sx+tx*L*f+ty*A*v, sy+ty*L*f-tx*A*v); } ev('pointerup', sx+tx*L, sy+ty*L);
        if(!mine){ if(o.option===1 && !o.customWave) out.round.othersLeft++; }
        else if(o.option===OSC_DRAWN && o.customWave && corr(o.customWave, want)>=0.9 && !o.muted) out.round.hers++; else out.round.bad.push(a+' deg, '+Math.round(r*R.scr.k)+' mm');
        o.customWave=null; setOption(o, 1); if(o.muted) setMuted(o, false); } undoStack.length=0; }
    /* a two-humped line, begun a third of the way into the band on the side away from the middle of the table and drawn across the screen: ten places, one every 83 ms (twelve a second), two camera frames between each */
    const ux=-1, uy=0, L=1.7*Ra, A=0.36*Ra, x0=o.x+ux*(B.r0+(B.r1-B.r0)*0.33), y0=o.y, pts=[], N=9; for(let i=0;i<=N;i++){ const f=i/N, v=Math.sin(TAU*f); pts.push([x0+ux*L*f+uy*A*v, y0+uy*L*f-ux*A*v]); }
    out.places=pts.length; out.mm.line=+(L*R.scr.k).toFixed(0); out.mm.high=+(A*R.scr.k).toFixed(0);
    onHands(hand(pts[0][0], pts[0][1], 0.08)); for(const q of pts){ FEED([saw,far]); FEED([saw,far]); CLK+=17; onHands(hand(q[0], q[1], 0.004)); }
    out.held=[...drags.values()].filter(d=>d.mode==='stroke' && d.wave===o.id).length; FEED([saw,far]); CLK+=17; onHands(hand(pts[N][0], pts[N][1], 0.08)); onHands({ multiHandLandmarks:[] });
    const wave=o.customWave ? String(o.customWave) : ''; out.drawn={ alive:objects.includes(o), face:o.option, label:readout(o)[0], like:o.customWave ? +corr(o.customWave, want).toFixed(2) : 0, undo:undoStack.length, muted:!!o.muted, over:o.waveOn };
    for(let i=0;i<12;i++) FEED([saw,far]); out.stays={ alive:objects.includes(o), face:o.option, same:String(o.customWave)===wave };   // the cube goes on showing its saw face: the wave stays
    for(let i=0;i<14;i++) FEED([sq,far]); let b=OF('osc'); out.turned=b ? { n:objects.filter(q=>q.type==='osc').length, face:b.option, label:readout(b)[0], kept:String(b.customWave)===wave } : null;   // turned to its square face
    for(let i=0;i<14;i++) FEED([saw,far]); b=OF('osc'); out.turnedBack=b ? { n:objects.filter(q=>q.type==='osc').length, face:b.option, label:readout(b)[0], same:String(b.customWave)===wave } : null;   // and back to the face the wave was drawn over
    window.WVSAW=saw; window.WVFAR=far; window.WVWAVE=wave; window.WVOBJ=b; return out; });
  let upW=false; for(let i=0;i<30 && !upW;i++){ await page.waitForTimeout(40); await shot(); upW = await page.evaluate(()=>{ FEED([WVFAR],50); return !objects.includes(WVOBJ); }); }   // lifted away: the green disc under it is seen, and it goes
  wv.lifted = upW; wv.putBack = await page.evaluate(()=>{ for(let i=0;i<6;i++) FEED([WVSAW,WVFAR]); const b=OF('osc'); return b ? { face:b.option, same:String(b.customWave)===WVWAVE, label:readout(b)[0] } : null; });   // and put down again a moment later
  check('on the real table a pinch draws a wave beside a printed tone cube: ten places of a two-humped line, one every 83 ms as the hand tracker gives them, with the camera\'s own frames going on between them, become the wave that was drawn (the band it may begin in is '+(wv.mm ? wv.mm.wide : '?')+' mm wide there, from '+(wv.mm ? wv.mm.zone : '?')+' to '+(wv.mm ? wv.mm.reach : '?')+' mm from the cube\'s middle). The cube says "Tone · drawn", its line is not cut and it is one undo step. And from every place tried in that band (every 30 degrees round the cube, near its inner edge and near its outer one, on the disc) a line of ten places becomes the wave drawn, save where it begins nearer the filter cube that stands by: there it is a swipe and the tone is left alone',
    wv.face0===1 && !!wv.round && wv.round.tried>=16 && wv.round.hers===wv.round.tried && wv.round.othersLeft===wv.round.others && !!wv.drawn && wv.held===1 && wv.drawn.alive && wv.drawn.face===6 && wv.drawn.label==='Tone · drawn' && wv.drawn.like>=0.9 && wv.drawn.undo===1 && !wv.drawn.muted && wv.mm.wide>=40, { mm:wv.mm, places:wv.places, drawn:wv.drawn, round:wv.round });
  check('a printed cube that shows a face keeps the wave drawn beside it: twelve more camera frames of its saw face and it still plays the drawn wave; turned to its square face it is a square, the wave kept with the cube; turned back to the face the wave was drawn over it says "Tone · drawn" again with the same wave; lifted away and put down again it comes back as it was',
    !!wv.stays && wv.stays.alive && wv.stays.face===6 && wv.stays.same && !!wv.turned && wv.turned.n===1 && wv.turned.face===2 && wv.turned.kept && !!wv.turnedBack && wv.turnedBack.n===1 && wv.turnedBack.face===6 && wv.turnedBack.same && wv.turnedBack.label==='Tone · drawn' && wv.lifted && !!wv.putBack && wv.putBack.face===6 && wv.putBack.same, { stays:wv.stays, turned:wv.turned, turnedBack:wv.turnedBack, lifted:wv.lifted, putBack:wv.putBack });

  // 8f. the card beside a printed block that is being turned: what is changing, what it is at, what that means, turned to the nearest edge, on the side away from the hand
  const rd = await page.evaluate(()=>{ RIG(55,[1920,1080]); const D=R.Rmm*0.66, B=[MK('cube','osc',0,-D,0.4,1), MK('cube','delay',-D,0,0.6,1), MK('cube','reverb',0,D,2.2,1), MK('cube','filter',D,0,1,0)], out={ cards:{} };   // (across and up, in millimetres: the tone at the near edge, the echo at the left, the room at the far edge, the filter at the right)
    const lp=()=>{ const k=OFF; labelsPass(performance.now(), 0.05); OFF=k; }, by=(t,k)=>{ const o=OF(t); return o && o.tagHold ? o.tagHold.which : ''; };
    for(let i=0;i<9;i++) FEED(B); for(let i=0;i<30;i++) FEED(B); lp(); out.rest=B.map(b=>by(b.type)).join('');
    for(let i=0;i<8;i++){ for(const b of B){ b.pos[0]+=3; b.spin+=(i%2 ? 1 : -1)*0.004; } FEED(B); } lp(); out.slidSays=B.map(b=>by(b.type)).join('');   // slid along, with the tremble of a hand: not a turn
    const rects=[document.querySelector('header')].map(e=>e.getBoundingClientRect());
    for(let i=0;i<8;i++){ for(const b of B) b.spin+=0.09; FEED(B); } lp(); const ws={}; for(const b of B) ws[b.type]=[];
    for(let i=0;i<10;i++){ for(const b of B) b.spin+=0.06; FEED(B); lp(); for(const b of B) ws[b.type].push(+OF(b.type).bub.w.toFixed(2)); }
    for(const b of B){ const o=OF(b.type), c=o.bub, up={ osc:[0,-1], delay:[1,0], reverb:[0,1], filter:[-1,0] }[b.type], mm=R.scr.k, P=tagPx();   // up: from the block to the middle of the table, away from whoever stands at its edge
      out.cards[b.type]={ says:[c.n, c.txt, c.a], is:valueOf(o,'ring'), live:performance.now()-c.at<60, rot:+c.rot.toFixed(2), away:+(((c.x-o.x)*up[0]+(c.y-o.y)*up[1])*mm).toFixed(0), onScreen:c.x-c.w/2>=0 && c.x+c.w/2<=W && c.y-c.h/2>=0 && c.y+c.h/2<=H, clear:!rects.some(r=>c.x-c.w/2<r.right && r.left<c.x+c.w/2 && c.y-c.h/2<r.bottom && r.top<c.y+c.h/2), off:+((Math.hypot(Math.max(0,Math.abs(c.x-o.x)-c.w/2), Math.max(0,Math.abs(c.y-o.y)-c.h/2)))*mm).toFixed(0),
        big:+(P.v*mm).toFixed(1), small:+(P.s*mm).toFixed(1), wide:Math.max(...ws[b.type])-Math.min(...ws[b.type]) }; }
    for(let i=0;i<42;i++) FEED(B); lp(); out.after=B.map(b=>by(b.type)).join('');
    return out; });
  check('a printed block that is turned says what is being set beside it, in three lines: a tone its pitch, an echo its repeats, a room its size, a filter its brightness. The card is turned to be read from the nearest edge (upright, on its side, upside down), stands clear of the printed body, further from the edge than the block is, away from the reader\'s hand, on the screen and clear of the buttons, its number 14 mm high or more and its small lines 7, and it does not change width as the number runs. A block slid across the table without being turned says nothing, and the card goes a second after the turn',
    rd.rest==='' && rd.slidSays==='' && rd.after==='' && rd.cards.osc.says[0]==='Pitch' && rd.cards.delay.says[0]==='Repeats' && rd.cards.reverb.says[0]==='Room size' && rd.cards.filter.says[0]==='Brightness' && rd.cards.osc.rot===0 && Math.abs(rd.cards.reverb.rot-3.14)<0.01 && Math.abs(Math.abs(rd.cards.delay.rot)-1.57)<0.01 && rd.cards.filter.rot===-rd.cards.delay.rot
    && Object.values(rd.cards).every(c=>c.live && c.says[1]===c.is && c.says[2] && c.away>20 && c.onScreen && c.clear && c.off>=43 && c.big>=14 && c.small>=7 && c.wide===0), rd);

  // 9. calibration with three blocks left on the table, on a screen that shows each dot a fifth of a second late
  for(const lagFrames of [0,6]){ await page.evaluate(()=>{ RIG(43,[1280,720]); window.TRUTH=cam.H; cam.H=null; window.BL=[MK('cube','osc',R.Rmm*0.3,R.Rmm*0.4,0), MK('cube','filter',-R.Rmm*0.5,-R.Rmm*0.2,1), MK('cube','seq',R.Rmm*0.1,-R.Rmm*0.6,2)]; camCalibrate(); });
    const q=[]; let st={ calib:true };
    for(let i=0;i<110 && st.calib;i++){ await page.waitForTimeout(25); q.push((await page.screenshot()).toString('base64')); await page.evaluate(b=>setTex(b), q[Math.max(0,q.length-1-lagFrames)]); st = await page.evaluate(()=>{ FEED(BL,33); return { calib:!!cam.calib, H:!!cam.H }; }); }
    const err = await page.evaluate(()=>{ if(!cam.H) return null; let w=0; for(const [u,v] of [[200,150],[1080,150],[640,360],[200,570],[1080,570]]){ const a=applyH(cam.H,u,v), b=applyH(TRUTH,u,v); w=Math.max(w,Math.hypot(a.x-b.x,a.y-b.y)*R.scr.k); } return w; });
    check('calibration succeeds with three blocks on the table'+(lagFrames?', and with the picture arriving 0.2 s late':''), err!=null && err<3, err==null?'no calibration':err.toFixed(1)+' mm'); }

  console.log(res.join('\n')); if(errors.length) console.log('page errors:', errors.slice(0,5));
  await browser.close(); process.exit(res.some(r=>r.startsWith('FAIL')) || errors.length ? 1 : 0);
})();
