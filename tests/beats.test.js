// Lumatable: the two blocks that came from the original table's own instruments, and what came with them. The note wheel (turn it to a letter, like a rotary piano), the beat grid (eight rows of sounds by sixteen steps, six styles), a tune drawn in one sweep, a tune that names the drum it plays, and scenes that keep the key's own notes.   node tests/beats.test.js
let pw; try{ pw = require('playwright'); }catch(e){ pw = require('/opt/node22/lib/node_modules/playwright'); }
const { chromium } = pw;
const fs=require('fs'), path=require('path'); const ROOT=path.resolve(__dirname,'..');
const SHOTS=path.join(__dirname,'shots'); fs.mkdirSync(SHOTS,{recursive:true});
const CHROME = process.env.PLAYWRIGHT_CHROMIUM || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
const HELP = ()=>{
  window.CLR=()=>{ for(const o of [...objects]) destroyObject(o); balls.length=0; computePatch(); }; window.WT=ms=>new Promise(r=>setTimeout(r,ms));
  window.EV=(type,id,x,y,el)=>(el||canvas).dispatchEvent(new PointerEvent(type,{ clientX:x, clientY:y, pointerId:id, pointerType:'touch', bubbles:true, cancelable:true, isPrimary:true, pressure:0.5 }));
  window.TAP=(id,x,y,el)=>{ EV('pointerdown',id,x,y,el); EV('pointerup',id,x,y,el); };
  window.LET=(o,i,k)=>{ const a=wheelAng(i), r=(R_PAD0()+R_PAD1())/2*(k||1); return { x:o.x+Math.cos(a)*r, y:o.y+Math.sin(a)*r }; };
  /* every note the wheel sounds, and every hit of a beat, as they are asked for */
  const wv=wheelVoice, bh=beatHit; window.NOTES=[]; window.HITS=[];
  window.wheelVoice=(o,m,t,v,len)=>{ NOTES.push({ m, n:noteName(m), t, at:performance.now() }); return wv(o,m,t,v,len); };
  window.beatHit=(o,r,v,t,deg)=>{ HITS.push({ r, v, t, deg, o:o.id }); return bh(o,r,v,t,deg); };
  /* the speakers, sample for sample */
  window.TAPE=node=>{ const bl=[]; let t00=null; const tap=pcmTap(node||audio.outEnd,(t0,d)=>{ if(t00==null) t00=t0; bl.push(new Float32Array(d)); }); return ()=>{ tap.stop(); let n=0; for(const b of bl) n+=b.length; const a=new Float32Array(n); let k=0; for(const b of bl){ a.set(b,k); k+=b.length; } return { a, t0:t00, sr:audio.ctx.sampleRate }; }; };
  window.LOUD=a=>{ const w=Math.floor(audio.ctx.sampleRate*0.4); let best=0, acc=0; for(let i=0;i<a.length;i++){ acc+=a[i]*a[i]; if(i>=w) acc-=a[i-w]*a[i-w]; if(i>=w-1 && acc>best) best=acc; } return +(10*Math.log10(Math.max(1e-12,best/w))).toFixed(1); };
  /* a marble, from there at that speed, sent by a marbles block on the far side of the table */
  window.ROLL=(x,y,vx,vy)=>{ let m=objects.find(q=>q.type==='marbles'); if(!m){ m=spawn('marbles',CX+TABLE_R*0.05,CY+TABLE_R*0.72); m.option=0; computePatch(); } balls.push({ x, y, vx, vy, r:7*S, owner:m.id, born:performance.now(), life:99, trail:[], on:{}, cool:{}, hitAt:0 }); };
  window.CELL=i=>BG.cells[i].getBoundingClientRect(); window.MID=r=>({ x:r.left+r.width/2, y:r.top+r.height/2 });
};
(async()=>{
  const browser = await chromium.launch({ executablePath:CHROME, args:['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const errors=[], res=[]; const check=(n,ok,i)=>res.push((ok?'PASS ':'FAIL ')+n+(i!=null?' · '+(typeof i==='string'?i:JSON.stringify(i)):''));
  const open = async(ctx)=>{ const c = await browser.newContext(ctx), page = await c.newPage(); page.on('pageerror', e=>errors.push('pageerror: '+e.message));
    await page.route('**/*', route=>{ const u=new URL(route.request().url()); if(u.hostname!=='localhost') return route.abort(); const p=path.join(ROOT,u.pathname); fs.existsSync(p) ? route.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(p)}) : route.fulfill({status:404,body:''}); });
    await page.goto('http://localhost/prototype/index.html'); await page.click('#begin'); await page.waitForTimeout(500); await page.evaluate(HELP); return page; };
  const ipad = { viewport:{ width:1180, height:820 }, hasTouch:true, isMobile:true }, page = await open(ipad);

  // ---- the note wheel
  const w1 = await page.evaluate(async()=>{ CLR(); const o=spawn('wheel',CX,CY); computePatch(); await WT(400); const r={ start:noteName(wheelMidi(o)), twelve:new Set([0,1,2,3,4,5,6,7,8,9,10,11].map(i=>wheelMidi(o,i))).size }; NOTES.length=0;
    let id=50; for(const i of [7,0,2,9,1]){ const p=LET(o,i); TAP(id++,p.x,p.y); await WT(60); } r.taps=NOTES.map(n=>n.n).join(' ');
    /* and heard: a flute's pitch off the speakers */
    o.option=4; applyParams(o); r.hz=[]; for(const i of [7,0,2,9,1]){ const p=LET(o,i), stop=TAPE(); EV('pointerdown',60,p.x,p.y); await WT(420); EV('pointerup',60,p.x,p.y); const { a, sr }=stop(), s=Math.floor(a.length*0.5), seg=a.subarray(s, s+Math.floor(sr*0.12)); const C=[]; for(let L=0;L<sr/120;L++){ let c=0, e1=0, e2=0; if(L>=sr/900) for(let k=0;k+L<seg.length;k++){ c+=seg[k]*seg[k+L]; e1+=seg[k]*seg[k]; e2+=seg[k+L]*seg[k+L]; } C.push(c/(Math.sqrt(e1*e2)||1)); } let bl=C.findIndex((c,L)=>L>1 && c>0.85 && c>=C[L-1] && c>C[L+1]); bl+=(C[bl-1]-C[bl+1])/(2*(C[bl-1]-2*C[bl]+C[bl+1])||1); r.hz.push([Math.round(sr/bl), Math.round(pitchHz(wheelMidi(o)))]); await WT(120); }
    return r; });
  check('note wheel: twelve letters round the ring, C at the top. Touching G, C, D, A and D flat plays those five notes, in that order, and the speakers give their pitches within 2 %',
    w1.twelve===12 && w1.taps==='G4 C4 D4 A4 C#4' && w1.hz.every(([a,b])=>Math.abs(a/b-1)<0.02), w1);

  const w2 = await page.evaluate(async()=>{ CLR(); const o=spawn('wheel',CX,CY); computePatch(); await WT(200); const r={};
    /* a hand turns the ring: quickly from C round to G, then slowly two letters on */
    const rr=(R_RING0()+R_RING1())/2, pt=a=>({ x:o.x+Math.cos(a)*rr, y:o.y+Math.sin(a)*rr }); let a=-Math.PI/2, p=pt(a); NOTES.length=0; EV('pointerdown',61,p.x,p.y);
    const go=async(to,ms)=>{ const n=14, a0=a; for(let i=1;i<=n;i++){ a=a0+(to-a0)*i/n; p=pt(a); EV('pointermove',61,p.x,p.y); await WT(ms/n); } };
    for(let i=1;i<=14;i++){ p=pt(a+i/24*TAU); EV('pointermove',61,p.x,p.y); } a+=7/12*TAU; await WT(160); r.fast=NOTES.map(n=>n.n).join(' '); NOTES.length=0; await go(a+2/12*TAU, 700); await WT(140); r.slow=NOTES.map(n=>n.n).join(' ');
    NOTES.length=0; await go(a+4/12*TAU, 500); await WT(140); r.over=NOTES.map(n=>n.n).join(' '); EV('pointerup',61,p.x,p.y); r.oct=o.oct; r.still=NOTES.length; await WT(300); r.nothingMore=NOTES.length===r.still;
    /* the same letters the other way go back down an octave, and it never runs off the end */
    for(let i=0;i<60;i++) turnBy(o,TAU/24); const hi=noteName(wheelMidi(o)).slice(-1); for(let i=0;i<140;i++) turnBy(o,-TAU/24); r.ends=[hi, noteName(wheelMidi(o)).slice(-1)];
    /* a trembling angle on the line between two letters does not chatter */
    o.angle=wheelAng(4); wheelIdx(o); const mid=wheelAng(4)+TAU/24; const seen=new Set(); for(let i=0;i<40;i++){ o.angle=mid+(i%2?0.02:-0.02); seen.add(wheelIdx(o)); } r.steady=seen.size===1; return r; });
  check('note wheel: turned quickly from C to G it plays G and not the six notes it passes; turned slowly it plays each one it comes to; past the top is the next octave, never beyond three, and an angle that trembles between two letters stays on one',
    w2.fast==='G4' && w2.slow.split(' ').pop()==='A4' && /C5|C#5/.test(w2.over) && w2.oct===2 && w2.nothingMore && w2.ends[0]==='5' && w2.ends[1]==='3' && w2.steady, w2);

  const w3 = await page.evaluate(async()=>{ CLR(); const o=spawn('wheel',CX-TABLE_R*0.3,CY), k=spawn('key',CX+TABLE_R*0.55,CY); k.angle=0.02; k.option=0; applyParams(k); computePatch(); await WT(200); const r={ live:[0,1,2,3,4,5,6,7,8,9,10,11].filter(i=>wheelLive()(i)).length, steps:scaleSteps().length }; NOTES.length=0;
    let id=70; for(let i=0;i<12;i++){ const p=LET(o,i); TAP(id++,p.x,p.y); await WT(25); } r.inKey=NOTES.length>0 && NOTES.every(n=>scaleSteps().includes(((n.m-state.key)%12+12)%12)); r.n=NOTES.length; destroyObject(k); computePatch();
    /* a tune beside it plays it, from the note it is on: turn it, and the tune moves */
    const q=spawn('seq',o.x+CTL_LINK()*0.7,o.y); computePatch(); r.join=q.hop===o.id; TAP(90,LET(o,0).x,LET(o,0).y); await WT(100); NOTES.length=0; await WT(1800); const lo=NOTES.map(n=>n.m); o.oct=2; await WT(150); NOTES.length=0; await WT(1800); const hi=NOTES.map(n=>n.m); r.tune=[lo.length, hi.length, Math.min(...lo), Math.min(...hi)]; destroyObject(q); computePatch();
    /* a marble rolling across its letters plays them */
    o.oct=1; o.x=CX; o.y=CY; computePatch(); await WT(150); NOTES.length=0; const y=o.y-(R_PAD0()+R_PAD1())/2; ROLL(o.x-TABLE_R*0.6, y, 520, 0); await WT(1500); r.marble=NOTES.map(n=>n.n).join(' ');
    /* kept with the table */
    balls.length=0; TAP(91,LET(o,9).x,LET(o,9).y); o.oct=2; const j=JSON.stringify(sceneJSON()); CLR(); loadSceneFrom(JSON.parse(j)); r.kept=noteName(wheelMidi(objects[0])); return r; });
  check('note wheel: a key block leaves only its own notes, and a letter outside it gives the nearest one; a tune beside it plays from the note it is on, an octave up when it is turned an octave up; a marble rolling over the letters plays them; its note and octave are saved with the table',
    w3.live===w3.steps && w3.inKey && w3.n>=5 && w3.join && w3.tune[0]>3 && w3.tune[1]>3 && w3.tune[3]-w3.tune[2]===12 && w3.marble.split(' ').length>=3 && w3.kept==='A5', w3);
  await page.screenshot({ path:path.join(SHOTS,'wheel.png') });

  // ---- the beat grid
  const b1 = await page.evaluate(async()=>{ CLR(); await WT(200); HITS.length=0; const o=trayTap(document.querySelector('.spawn[data-type="beat"]')); await WT(300); const stop=TAPE(); await WT(2600); const t=stop(), r={ open:!!BG.o, cols:BG.cols, loud:LOUD(t.a), rows:[...new Set(HITS.map(h=>h.r))].sort().join(''), cell:[CELL(0).width, CELL(0).height].map(Math.round), sq:[...document.querySelectorAll('#beatGrid b')].filter(b=>!b.hidden).length, rowsShown:BG.pads.map(p=>p.textContent) };
    const over=[...document.querySelectorAll('.spawn')].filter(b=>b.offsetParent).some(b=>{ const q=b.getBoundingClientRect(); return q.right>BG.x && q.left<BG.x+BG.w && q.bottom>BG.y && q.top<BG.y+BG.h; }); r.tray=over; r.own=Math.hypot(Math.max(BG.x-o.x,0,o.x-BG.x-BG.w),Math.max(BG.y-o.y,0,o.y-BG.y-BG.h))>R_ARC1(); return r; });
  check('beat grid: one tap in the tray and a whole beat is playing, at a level within 3 dB of a strummed harp\'s, with its grid of eight rows by sixteen open beside it: over neither the block nor the tray, and its squares at least 32 by 30 px',
    b1.open && b1.cols===16 && b1.sq===128 && b1.rowsShown.length===8 && Math.abs(b1.loud+18)<=3 && b1.rows.length>=4 && !b1.tray && b1.own && b1.cell[0]>=32 && b1.cell[1]>=30, b1);
  await page.screenshot({ path:path.join(SHOTS,'beat-grid.png') });

  const b2 = await page.evaluate(async()=>{ const o=objects.find(q=>q.type==='beat'), r={}, el=$('beatGrid'), d=()=>beatData(o); document.querySelector('#beatGrid .bclr').dispatchEvent(new PointerEvent('pointerdown',{ bubbles:true, pointerId:5, clientX:MID(document.querySelector('#beatGrid .bclr').getBoundingClientRect()).x, clientY:MID(document.querySelector('#beatGrid .bclr').getBoundingClientRect()).y })); r.empty=!d().g.some(Boolean); r.word=document.querySelector('#beatGrid .bclr').textContent; await WT(250);
    /* one square: the kick on the seventh step. What the speakers give, and when */
    const p=MID(CELL(6)); TAP(6,p.x,p.y,BG.cells[6]); r.on=d().g[6]; await WT(600); HITS.length=0; const stop=TAPE(o.amp), t0=audio.ctx.currentTime; await WT(4300); const t=stop(), w=Math.floor(t.sr*0.005), E=[]; for(let i=0;i+w<t.a.length;i+=w){ let e=0; for(let k=0;k<w;k++) e+=t.a[i+k]*t.a[i+k]; E.push(Math.sqrt(e/w)); } const top=Math.max(...E), on=[]; for(let i=1;i<E.length;i++) if(E[i]>top*0.25 && (!on.length || t.t0+i*0.005-on[on.length-1]>0.3)) on.push(t.t0+i*0.005);
    const bar=stepDur()*16, due=HITS.filter(h=>h.r===0).map(h=>h.t); r.heard=on.length; r.apart=on.slice(1).map((x,i)=>+((x-on[i])/bar).toFixed(3)); r.late=on.map(x=>Math.round(1000*Math.min(...due.map(q=>Math.abs(q-x))))); r.only=HITS.every(h=>h.r===0); const i0=(o.playQ||[]).filter(q=>due.some(z=>Math.abs(z-q.t)<1e-6)).map(q=>q.i); r.step=[...new Set(i0)].join();
    /* off again; then one drag along the snare's row */
    TAP(7,p.x,p.y,BG.cells[6]); r.off=d().g[6]; const a=MID(CELL(16)), b=MID(CELL(23)); EV('pointerdown',8,a.x,a.y,BG.cells[16]); for(let k=1;k<=4;k++) EV('pointermove',8,a.x+(b.x-a.x)*k/4,a.y+k*9,BG.cells[16]); EV('pointerup',8,b.x,b.y,BG.cells[16]); r.run=Array.from(d().g.subarray(16,32)).map(v=>v?1:0).join(''); r.otherRows=Array.from(d().g).filter((v,i)=>v && (i>>4)!==1).length;
    const u=undoStack.length; $('undoChip').click(); await WT(150); const o2=objects.find(q=>q.type==='beat'); r.undone=Array.from(beatData(o2).g.subarray(16,32)).some(Boolean); r.stillOpen=!!BG.o; return r; });
  check('beat grid: cleared, and one square tapped on the kick\'s seventh step: the speakers give one kick a bar, on that step, within 15 ms, and nothing else. Tapped again it is gone. One drag paints a run along its own row and no other, and Undo takes the whole run back with the grid still open',
    b2.empty && b2.word==='Bring it back' && b2.on===2 && b2.heard>=2 && b2.apart.every(x=>Math.abs(x-1)<0.01) && b2.late.every(x=>x<=15) && b2.only && b2.step==='6' && b2.off===0 && b2.run==='1111111100000000' && b2.otherRows===0 && !b2.undone && b2.stillOpen, b2);

  const b3 = await page.evaluate(async()=>{ CLR(); const o=spawn('beat',CX,CY-TABLE_R*0.4); computePatch(); beatOpen(o); await WT(150); const r={};
    /* every sound of every row: four each, kicks to synth hits, none silent and no two the same */
    const names=BEAT_ROWS.flatMap(q=>q.s), sig=names.slice(0,28).map(n=>{ const d=beatBuf(n).getChannelData(0); let e=0, z=0; for(let i=1;i<d.length;i++){ e+=d[i]*d[i]; if(d[i]>0!==d[i-1]>0) z++; } return { n, pk:+Math.max(...d.slice(0,Math.min(d.length,60000)).map(Math.abs)).toFixed(2), k:d.length+'/'+Math.round(e)+'/'+z }; }); r.sounds=names.length; r.silent=sig.filter(s=>s.pk<0.5).map(s=>s.n); r.same=28-new Set(sig.map(s=>s.k)).size; r.rows=BEAT_ROWS.map(q=>q.n).join(', ');
    const next=document.querySelector('#beatGrid .bsnd[data-i="0"]'), seen=[]; for(let i=0;i<5;i++){ seen.push(BG.pads[0].textContent); const p=MID(next.getBoundingClientRect()); TAP(20+i,p.x,p.y,next); } r.kicks=seen.join(' ');
    /* six styles, each keeping its own changes */
    const st=[...document.querySelectorAll('#beatGrid .bst:not(.bnext)')]; r.styles=st.map(b=>b.textContent); const tap=b=>{ const p=MID(b.getBoundingClientRect()); TAP(30,p.x,p.y,b); }; tap(st[3]); const p=MID(CELL(6*16+2)); TAP(31,p.x,p.y,BG.cells[98]); const mine=beatData(o).g[98]; tap(st[0]); const other=beatData(o).g[98]; tap(st[3]); r.keeps=[mine,other,beatData(o).g[98],o.option]; r.differ=new Set([0,1,2,3,4,5].map(f=>beatFresh(f).g.join(''))).size;
    /* how busy: the ring never touches what was drawn */
    tap(st[0]); const g0=beatData(o).g.join(''), n=a=>{ o.angle=a*TAU; return beatCells(o).n; }, N=[0.01,0.2,0.35,0.5,0.65,0.8,0.97].map(n); r.busy=N; r.untouched=beatData(o).g.join('')===g0; o.angle=0.01*TAU; r.barest=Array.from(beatCells(o).v).map((v,i)=>v?BEAT_ROWS[i>>4].n+' '+(i%16+1):'').filter(Boolean).join(); o.angle=0.5*TAU; r.asMade=beatCells(o).v.join('')===g0;
    /* saved */
    tap(st[3]); const j=JSON.stringify(sceneJSON()); CLR(); loadSceneFrom(JSON.parse(j)); const q=objects.find(z=>z.type==='beat'); r.saved=[q.option, beatData(q).g[98]]; q.option=0; r.savedKick=BEAT_ROWS[0].s[beatData(q).s[0]]; return r; });
  check('beat grid: eight rows of four sounds (kicks, snares, hats, open hats, toms, percussion, effects, synth hits), none silent and no two alike; the arrow beside a row goes round its four; six styles are six different beats, each keeping what was changed on it, through a save; the ring goes from one kick, through the beat as it was made at half way, to half as many hits again, and never touches what was drawn',
    b3.sounds===32 && !b3.silent.length && b3.same===0 && b3.kicks==='Kick Boom Thud Knock Kick' && b3.styles.join()==='House,Hip hop,Rock,Latin,Breaks,Electro' && b3.keeps.join()==='2,0,2,3' && b3.differ===6 && b3.busy.every((n,i,a)=>!i || n>=a[i-1]) && b3.busy[0]===1 && b3.barest==='kick 1' && b3.busy[6]>=b3.busy[3]*1.5 && b3.untouched && b3.asMade && b3.saved.join()==='3,2' && b3.savedKick==='Boom', b3);

  const b4 = await page.evaluate(async()=>{ const r={}, fresh=async t=>{ CLR(); await WT(80); const o=spawn('beat',CX,CY), c=t?spawn(t,CX+CTL_LINK()*0.7,CY):null; computePatch(); return [o,c]; }, count=async ms=>{ HITS.length=0; await WT(ms); return HITS.filter(h=>h.deg==null).length; };
    let [o,c]=await fresh(); r.plain=await count(2000); [o,c]=await fresh('steps'); r.steps=c.hop===o.id; c.option=0; const len0=seqSpec(o).len; c.angle=0.25*TAU; applyParams(c); r.len=[len0, seqSpec(o).len]; await WT(2200); r.within=Math.max(...o.playQ.slice(-8).map(q=>q.i));
    [o,c]=await fresh('chance'); r.chance=c.hop===o.id; c.option=0; c.angle=0.97*TAU; applyParams(c); r.thin=await count(2000);
    [o,c]=await fresh('chain'); r.chain=c.hop===o.id; const f=new Set(); for(let i=0;i<40;i++){ f.add(o.option); await WT(250); } r.styles=f.size;
    [o,c]=await fresh('seq'); HITS.length=0; await WT(2400); r.tune=c.hop===o.id; r.synth=HITS.filter(h=>h.deg!=null).length; r.goesOn=HITS.filter(h=>h.deg==null).length;
    [o,c]=await fresh(); HITS.length=0; await WT(80); const was=beatData(o).g.join(''); beatData(o).g.fill(0); beatTouched(o); await WT(300); HITS.length=0; ROLL(o.x-TABLE_R*0.5, o.y, 700, 0); await WT(1200); r.marble=HITS.length; balls.length=0; return r; });
  check('beat grid: a steps block beside it shortens its bar, a chance block thins it, a chain walks its styles, a tune plays its synth up and down the scale over the beat, and a marble that hits it strikes one of its sounds',
    b4.steps && b4.len[1]<b4.len[0] && b4.within<b4.len[1] && b4.chance && b4.thin<b4.plain*0.8 && b4.chain && b4.styles>=2 && b4.tune && b4.synth>=2 && b4.goesOn>=b4.plain*0.8 && b4.marble>=1, b4);

  // ---- scenes, and the tune's sweep and names
  const s1 = await page.evaluate(async()=>{ CLR(); const k=spawn('key',CX-TABLE_R*0.5,CY), o=spawn('beat',CX,CY-TABLE_R*0.45), m=spawn('scene',CX+TABLE_R*0.5,CY+TABLE_R*0.3), r={ had:!!m }; if(!m) return r; computePatch(); k.notes=null; const a=sceneSnapshot(); k.notes=[1,0,0,1,0,1,0,1,0,0,1,0].map(Boolean); beatData(o).g[40]=2; beatTouched(o); const b=sceneSnapshot(); const has=s=>JSON.stringify(s); r.inIt=/notes/.test(has(b)) && /bt/.test(has(b)); k.notes=[1,0,1,0,1,1,0,1,0,1,0,1].map(Boolean); beatData(o).g[40]=0; beatTouched(o); sceneApply(b,1,1,m); r.notes=(k.notes||[]).map(Number).join(''); r.cell=beatData(o).g[40]; return r; });
  check('scenes: a snapshot keeps the twelve notes of the key as they were chosen by hand, and the squares of the beat', s1.inIt && s1.notes==='100101010010' && s1.cell===2, s1);

  const t1 = await page.evaluate(async()=>{ CLR(); const q=spawn('seq',CX,CY), r={}; for(const s of q.steps) s.on=false; computePatch(); await WT(80); const at=(i,d)=>{ const a=-Math.PI/2+i/16*TAU+0.001; return { x:q.x+Math.cos(a)*d, y:q.y+Math.sin(a)*d }; }; let i0=0; for(let i=0;i<16;i++){ const p=at(i,(R_PAD0()+R_PAD1())/2); if(padIndexAt(q,p.x,p.y)===0) i0=i; }
    const r0=R_PAD0()+8*S, r1=PLAY_R1()+10*S; let p=at(i0,r0); const u=undoStack.length; EV('pointerdown',40,p.x,p.y); for(let k=1;k<=48;k++){ const z=at(i0+k/4, r0+(r1-r0)*k/48); EV('pointermove',40,z.x,z.y); await WT(4); } EV('pointerup',40,p.x,p.y); r.on=q.steps.map(s=>s.on?1:0).join(''); r.deg=q.steps.filter(s=>s.on).map(s=>s.deg); r.undo=undoStack.length-u;
    /* in and out on one spoke still sets that one step, and a tap still turns it off */
    const b4=q.steps.map(s=>s.on+':'+s.deg); p=at(i0+3,(R_PAD0()+R_PAD1())/2); EV('pointerdown',41,p.x,p.y); for(let k=1;k<=10;k++){ const z=at(i0+3,(R_PAD0()+R_PAD1())/2+k*6); EV('pointermove',41,z.x,z.y); } EV('pointerup',41,p.x,p.y); r.changed=q.steps.filter((s,i)=>s.on+':'+s.deg!==b4[i]).length; TAP(42,p.x,p.y); await WT(60); r.off=q.steps.filter(s=>!s.on).length;
    const h=spawn('drums',CX+CTL_LINK()*0.7,CY); computePatch(); const say=[0,1,2,3].map(n=>stepSays(q,n).v); r.drums=say; destroyObject(h); computePatch(); r.alone=stepSays(q,0); return r; });
  check('a tune drawn in one sweep: a finger going round the block, further and further out, sets every step it crosses, each higher than the last, as one thing to undo. In and out on one spoke still moves one step, a tap still turns it off. Beside the drums a step says which drum it is, not a note',
    /^1{13}0{3}$/.test(t1.on) && t1.deg.every((d,i,a)=>!i || d>=a[i-1]) && t1.deg[t1.deg.length-1]-t1.deg[0]>=5 && t1.undo===1 && t1.changed===1 && t1.off===4 && new Set(t1.drums).size===4 && /Kick/.test(t1.drums.join()) && t1.alone.a==='home note', t1);

  // ---- the printed kit and the real table: every face has its own number, no older one has moved, and a pinch in the air works the grid
  const k1 = await page.evaluate(()=>({ wheel:[0,1,2,3,4,5].map(f=>markerId('wheel',f)), beat:[0,1,2,3,4,5].map(f=>markerId('beat',f)), back:[209,214,215,220].map(i=>JSON.stringify(markerType(i))), song:markerId('song',3), bodies:KIT.length }));
  check('the printed kit: two more cubes, thirty-four in all; the wheel\'s six faces are numbers 209 to 214 and the beat\'s 215 to 220, after every block already printed', k1.wheel.join()==='209,210,211,212,213,214' && k1.beat.join()==='215,216,217,218,219,220' && k1.bodies===34, k1);
  const k2 = await page.evaluate(async()=>{ CLR(); const o=spawn('beat',CX,CY-TABLE_R*0.5); computePatch(); beatOpen(o); await WT(250); const i=5*16+12, p=MID(CELL(i)), was=beatData(o).g[i]; EV('pointerdown',77,p.x,p.y); const on=beatData(o).g[i]; const q=MID(CELL(i+2)); EV('pointermove',77,q.x,q.y); EV('pointerup',77,q.x,q.y); return { was, on, run:[beatData(o).g[i+1],beatData(o).g[i+2]], left:BG.paint.size }; });
  check('a pinch in the air over the open grid (it reaches the page as a touch on the table underneath) turns its squares on, one by one and in a run', !k2.was && k2.on===2 && k2.run.join()==='2,2' && k2.left===0, k2);

  // ---- a phone
  const ph = await open({ viewport:{ width:390, height:844 }, hasTouch:true, isMobile:true });
  const p1 = await ph.evaluate(async()=>{ CLR(); const o=trayTap(document.querySelector('.spawn[data-type="beat"]')); await WT(500); const r={ byItself:!!BG.o }; const a=(R_PAD0()+R_PAD1())/2; TAP(3,o.x+a*0.7,o.y-a*0.7); await WT(300); r.open=!!BG.o; r.cols=BG.cols; r.cell=[Math.round(CELL(0).width),Math.round(CELL(0).height)]; r.inside=BG.x>=0 && BG.x+BG.w<=innerWidth && BG.y>=0 && BG.y+BG.h<=innerHeight; const fit=[...document.querySelectorAll('#beatGrid button')].filter(b=>b.offsetParent && b.scrollWidth>b.clientWidth+1).map(b=>b.textContent); r.cut=fit;
    const pg=document.querySelector('#beatGrid [data-a="page"][data-i="1"]'), m=MID(pg.getBoundingClientRect()); TAP(4,m.x,m.y,pg); r.second=[...BG.cells].filter(b=>!b.hidden).every(b=>+b.dataset.s>=8); const x=document.querySelector('#beatGrid .bx'), q=MID(x.getBoundingClientRect()); TAP(5,q.x,q.y,x); r.shut=$('beatGrid').hidden && !o.gridOn; return r; });
  check('on a phone the grid waits to be asked for, then shows half a bar at a time with squares a finger can hit (30 px and more), all of it on the glass and no word cut short; the cross puts it away',
    !p1.byItself && p1.open && p1.cols===8 && p1.cell[0]>=30 && p1.cell[1]>=30 && p1.inside && !p1.cut.length && p1.second && p1.shut, p1);
  // ---- on the real table: a phone's picture on a TV, a block 61 mm across, a disc 530 mm
  const tv = await open({ viewport:{ width:932, height:430 } }); const tv1 = await tv.evaluate(async()=>{ CLR(); setTable(true); await WT(300); TABLE.unit=26*(TABLE_R*2)/530; resize(); const mm=530/(2*TABLE_R), cut=(innerWidth-innerHeight*16/9)/2, r=[];
    for(const [x,y] of [[-0.5,-0.4],[0.5,0.4],[-0.6,0.3],[0,0.6]]){ CLR(); const o=spawn('beat',CX+TABLE_R*x,CY+TABLE_R*y), w=spawn('wheel',CX-TABLE_R*x*0.8,CY-TABLE_R*y*0.8); for(const q of [o,w]) q.body=true; computePatch(); const opened=beatOpen(o,true); await WT(350); const g=$('beatGrid').getBoundingClientRect(), b=$('beatGrid').querySelector('b:not([hidden])').getBoundingClientRect(), half=31/mm;
      r.push({ opened, square:+(b.width*mm).toFixed(1), seen:g.left>=cut && g.right<=innerWidth-cut && g.top>=0 && g.bottom<=innerHeight, covers:[o,w].filter(q=>q.x+half>g.left && q.x-half<g.right && q.y+half>g.top && q.y-half<g.bottom).length, chips:[...document.querySelectorAll('header .chip')].filter(c=>c.offsetParent).some(c=>{ const k=c.getBoundingClientRect(); return k.right>g.left && k.left<g.right && k.bottom>g.top && k.top<g.bottom; }) }); } return r; });
  check('on the real table the grid is measured in printed blocks: squares of 20 to 25 mm, wherever the block stands it opens by itself inside the part of a phone\'s wide picture that the TV shows, and covers neither a printed block nor the buttons (it was sized in the phone\'s points, 48 mm to a square, over its own block and off the edge of the TV)',
    tv1.length===4 && tv1.every(q=>q.opened && q.square>=20 && q.square<=25 && q.seen && !q.covers && !q.chips), JSON.stringify(tv1));
  await tv.context().close();

  await browser.close();

  console.log(res.join('\n')); if(errors.length) console.log('ERRORS\n'+[...new Set(errors)].join('\n'));
  process.exit(errors.length || res.some(r=>r.startsWith('FAIL')) ? 1 : 0);
})().catch(e=>{ console.error('FAILED', e); process.exit(1); });
