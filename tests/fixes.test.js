// Lumatable: the play-test fixes. Loops that stay in tune at any tempo and join mid-bar, takes that land on the grid at the level they were
// played, a limiter on the way out, faces at one loudness, rings that stop at their ends, undo for every gesture, and touch that works with
// two fingers.   node tests/fixes.test.js
let pw; try{ pw = require('playwright'); }catch(e){ pw = require('/opt/node22/lib/node_modules/playwright'); }
const { chromium } = pw; const fs=require('fs'), path=require('path'); const ROOT=path.resolve(__dirname,'..');
const CHROME = process.env.PLAYWRIGHT_CHROMIUM || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
(async()=>{
  const browser = await chromium.launch({ executablePath:CHROME, args:['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport:{ width:1100, height:760 } });
  const errors=[]; page.on('pageerror', e=>errors.push('pageerror: '+e.message));
  await page.route('**/*', r=>{ const u=new URL(r.request().url()); if(u.hostname!=='localhost') return r.abort(); const p=path.join(ROOT,u.pathname); if(!fs.existsSync(p)) return r.fulfill({status:404,body:''}); r.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(p)}); });
  await page.addInitScript(()=>{ window.requestAnimationFrame = cb=>setTimeout(()=>cb(performance.now()),100); });   // spare the software renderer: this suite listens
  await page.goto('http://localhost/prototype/index.html'); await page.click('#begin'); await page.waitForTimeout(400);
  await page.evaluate(()=>{ window.CLR=()=>{ for(const o of [...objects]) destroyObject(o); }; window.WT=ms=>new Promise(r=>setTimeout(r,ms));
    window.RMS=async(node,ms=260)=>{ const a=audio.ctx.createAnalyser(); a.fftSize=2048; node.connect(a); const w=new Float32Array(2048); let s=0,n=0,pk=0; const t0=performance.now(); while(performance.now()-t0<ms){ await WT(35); a.getFloatTimeDomainData(w); for(const v of w){ s+=v*v; n++; pk=Math.max(pk,Math.abs(v)); } } node.disconnect(a); return { rms:Math.sqrt(s/n), peak:pk }; };
    window.PTR=(type,x,y,o={})=>canvas.dispatchEvent(new PointerEvent(type,Object.assign({ clientX:x, clientY:y, pointerId:1, pointerType:'mouse', bubbles:true, isPrimary:true },o))); });
  const res=[]; const check=(n,ok,i)=>res.push((ok?'PASS ':'FAIL ')+n+(i!=null&&i!==''?' · '+(typeof i==='string'?i:JSON.stringify(i)):''));

  // 1. the built-in loops are written at the tempo they are played at
  const lp = await page.evaluate(async()=>{ CLR(); const out={}; for(const bpm of [100,140]){ setBpm(bpm); await WT(500); const b=audio.buffers.CHORD.buffer, d=b.getChannelData(0), sr=b.sampleRate;
      const mag=f=>{ let re=0, im=0; const n=Math.min(d.length, sr); for(let i=0;i<n;i++){ const w=0.5-0.5*Math.cos(6.2832*i/n); re+=d[i]*w*Math.cos(6.2832*f*i/sr); im+=d[i]*w*Math.sin(6.2832*f*i/sr); } return Math.hypot(re,im); };
      out[bpm]={ bar:+(b.duration/(240/bpm)).toFixed(3), rate:+(b.duration/(audio.buffers.CHORD.beats*60/state.bpm)).toFixed(3), inTune:+(mag(329.63)/Math.max(1e-9,mag(329.63*bpm/120))).toFixed(1) }; } setBpm(120); await WT(450); return out; });
  check('BASS, CHORD and ARP keep their pitch when the tempo changes (they were 119 cents flat at 112 BPM)', [100,140].every(b=>Math.abs(lp[b].bar-1)<0.01 && Math.abs(lp[b].rate-1)<0.01 && lp[b].inTune>8), lp);

  // 2. a loop put down mid-bar is heard at once, in step
  const now = await page.evaluate(async()=>{ CLR(); const bar=16*stepDur(); while((((audio.ctx.currentTime-transport.anchor)%bar)+bar)%bar/bar > 0.25 || (((audio.ctx.currentTime-transport.anchor)%bar)+bar)%bar/bar < 0.15) await WT(10);
    const t0=audio.ctx.currentTime, s=spawn('sampler',CX-TABLE_R*0.4,CY); setOption(s,0); let dt=-1; const a=audio.ctx.createAnalyser(); a.fftSize=512; s.an.connect(a); const w=new Float32Array(512);
    for(let i=0;i<60 && dt<0;i++){ await WT(10); a.getFloatTimeDomainData(w); let p=0; for(const v of w) p=Math.max(p,Math.abs(v)); if(p>0.02) dt=audio.ctx.currentTime-t0; } return { silentFor:+dt.toFixed(3), bar:+bar.toFixed(2) }; });
  check('a loop put on the table mid-bar sounds at once (it used to wait for the bar line, up to 1.85 s)', now.silentFor>=0 && now.silentFor<0.45, now);

  // 3. a take lands on the grid, at the level it was played
  const tk = await page.evaluate(async()=>{ CLR(); const sr=audio.ctx.sampleRate, imp=audio.ctx.createBuffer(1,64,sr); imp.getChannelData(0).fill(1,0,8); for(let i=0;i<40 && !audio.tapReady;i++) await WT(50);
    const r=spawn('rec',CX,CY+TABLE_R*0.3); setOption(r,0); armRec(r); const s=audio.ctx.createBufferSource(); s.buffer=imp; const g=audio.ctx.createGain(); g.gain.value=0.05; s.connect(g); g.connect(audio.master); s.start(r.recFrom+0.5);
    const t0=performance.now(); while(!r.ownLoop && performance.now()-t0<9000) await WT(40); if(!r.ownLoop) return null; const d=r.ownLoop.buffer.getChannelData(0); let pk=0; for(const v of d) pk=Math.max(pk,Math.abs(v)); let i=0; while(i<d.length && Math.abs(d[i])<pk*0.4) i++;
    return { exactTap:!!audio.tapReady, lateMs:+((i/sr-0.5)*1000).toFixed(1), peak:+pk.toFixed(3) }; });
  check('a take lands on the grid: a click half a second into the bar is half a second into the take (it was 0.2 s late)', tk && tk.exactTap && Math.abs(tk.lateMs)<15, tk);
  check('a take keeps the level it was played at: a quiet click comes back quiet (it used to be scaled up to full level)', tk && tk.peak>0.001 && tk.peak<0.3, tk && tk.peak);

  // 4. four full-level takes at once cannot clip the output, and a take made at 120 keeps time at 100
  const sg = await page.evaluate(async()=>{ CLR(); setBpm(120); await WT(400); const sr=audio.ctx.sampleRate, n=Math.round(2*barDur()*sr), mk=f=>{ const b=audio.ctx.createBuffer(1,n,sr), d=b.getChannelData(0); for(let i=0;i<n;i++) d[i]=0.9*Math.sin(6.2832*f*i/sr); return b; };
    const srcs=[110,220,330,440].map(f=>{ const s=audio.ctx.createBufferSource(); s.buffer=mk(f); s.loop=true; s.connect(songBus()); s.start(); return s; }); await WT(250); const m=await RMS(audio.masterAn,500); srcs.forEach(s=>s.stop());
    const p=spawn('song',CX+TABLE_R*0.4,CY-TABLE_R*0.4), r=spawn('rec',CX-TABLE_R*0.4,CY); await WT(60); r.recState='idle'; audio.captures.clear(); songAddBlob(r, mk(220), 2); const b=song.blobs[song.blobs.length-1]; b.placed=true; b.bar=0; b.lane=0;
    setBpm(100); await WT(100); song.pos=0; songPlay(); await WT(150); const src=song.sources.find(q=>q.blob===b); const out={ peak:+m.peak.toFixed(3), rate: src ? +src.src.playbackRate.value.toFixed(3) : null, fills: src ? +((src.until-src.t)/(2*barDur())).toFixed(3) : null }; songStop(); setBpm(120); return out; });
  check('four full-level takes together stay under full scale (they reached +8 dBFS and clipped)', sg.peak>0.5 && sg.peak<=1.0, 'peak '+sg.peak);
  check('a take made at 120 BPM fills its two bars at 100 BPM (it left a 0.8 s gap)', Math.abs(sg.rate-100/120)<0.01 && Math.abs(sg.fills-1)<0.02, sg);

  // 5. the faces of one body sit at one loudness
  const ld = await page.evaluate(async()=>{ const out={ waves:[], dirt:[] }; const dB=v=>20*Math.log10(v);
    for(let f=0;f<6;f++){ CLR(); const o=spawn('osc',CX-TABLE_R*0.4,CY); setOption(o,f); o.angle=((60-33)/48)*TAU; applyParams(o); await WT(450); out.waves.push(+dB((await RMS(o.an,300)).rms).toFixed(1)); }
    CLR(); const o=spawn('osc',CX-TABLE_R*0.55,CY); setOption(o,1); o.angle=((48-33)/48)*TAU; applyParams(o); await WT(400); out.dry=+dB((await RMS(o.an,300)).rms).toFixed(1);
    for(let f=0;f<4;f++){ CLR(); const o=spawn('osc',CX-TABLE_R*0.55,CY); setOption(o,1); o.angle=((48-33)/48)*TAU; applyParams(o); const e=spawn('dist',CX-TABLE_R*0.28,CY); setOption(e,f); computePatch(); await WT(450); out.dirt.push(+dB((await RMS(e.an,300)).rms).toFixed(1)); } return out; });
  const span=a=>Math.max(...a)-Math.min(...a);
  check('the six waves of the oscillator are within 6 dB of each other (the noise face sat 15 dB under)', span(ld.waves)<6, ld.waves.join(' ')+' dB');
  check('the dirt faces add grit and not level: each within 4 dB of the clean sound (drive sat 7.6 dB over)', ld.dirt.every(v=>Math.abs(v-ld.dry)<4), 'clean '+ld.dry+' | '+ld.dirt.join(' ')+' dB');

  // 6. rings stop at their ends; undo covers every gesture; shift-tap is the face before
  const ui = await page.evaluate(async()=>{ CLR(); const f=spawn('filter',CX-120,CY), q=spawn('seq',CX+140,CY+60), k=spawn('key',CX,CY-170); f.angle=TURN_MAX-0.3; applyParams(f); q.angle=TURN_MAX-0.3; await WT(30); undoStack.length=0;
    const ring=o=>{ const k=OFF; OFF=offOf(o); const r=(R_RING0()+R_RING1())/2; OFF=k; return r; };
    const turn=(o,by)=>{ const r=ring(o), a0=o.angle; PTR('pointerdown',o.x+Math.cos(a0)*r,o.y+Math.sin(a0)*r); for(let i=1;i<=12;i++){ const a=a0+by*i/12; PTR('pointermove',o.x+Math.cos(a)*r,o.y+Math.sin(a)*r); } PTR('pointerup',o.x+Math.cos(a0+by)*r,o.y+Math.sin(a0+by)*r); };
    turn(f,0.9); const fEnd=f.angle; turn(q,0.9); const qEnd=q.angle; await WT(30);
    const sc0=state.scaleIdx; PTR('pointerdown',k.x,k.y); PTR('pointerup',k.x,k.y); await WT(30); const sc1=state.scaleIdx; PTR('pointerdown',k.x,k.y,{ shiftKey:true }); PTR('pointerup',k.x,k.y,{ shiftKey:true }); await WT(30); const sc2=state.scaleIdx;
    PTR('pointerdown',k.x,k.y); PTR('pointerup',k.x,k.y); await WT(30); const steps=undoStack.length; doUndo(); await WT(80); const afterUndo=state.scaleIdx, fStill=objects.find(o=>o.type==='filter').angle;
    return { max:TURN_MAX, fEnd, qEnd, sc0, sc1, sc2, steps, afterUndo, fStill }; });
  check('turning a filter past fully open pins it there; a sequencer\'s shift still goes round', Math.abs(ui.fEnd-ui.max)<0.01 && ui.qEnd<1, `filter ${ui.fEnd.toFixed(2)} of ${ui.max.toFixed(2)}, sequencer ${ui.qEnd.toFixed(2)}`);
  check('a tap flips to the next face and a shift-tap to the one before', ui.sc1!==ui.sc0 && ui.sc2===ui.sc0, [ui.sc0,ui.sc1,ui.sc2].join(' -> '));
  check('undo takes back one gesture at a time: the last tap, and nothing else', ui.steps===5 && ui.afterUndo===ui.sc0 && Math.abs(ui.fStill-ui.fEnd)<0.01, `${ui.steps} steps kept, scale back to ${ui.afterUndo}, filter still ${ui.fStill.toFixed(2)}`);

  // 7. the LFO on pitch, the sequencer's pads, the stereo field, the demo, the F key
  const ms = await page.evaluate(async()=>{ CLR(); const o=spawn('osc',CX-150,CY-120), l=spawn('lfo',o.x+CTL_LINK()*0.5,o.y), q=spawn('seq',o.x,o.y+CTL_LINK()*0.5); computePatch(); await WT(120);
    l.arc=0.45; applyParams(l); rewireCtl(l); const cents=l.depthG.gain.value;
    let heard=0; const realNoteOn=noteOn; noteOn=function(...a){ heard++; return realNoteOn.apply(this,a); };
    const kk=OFF; OFF=offOf(q); const rp=(R_PAD0()+R_PAD1())/2; OFF=kk; const a=-Math.PI/2 + 3/16*TAU + 0.02, px=q.x+Math.cos(a)*rp, py=q.y+Math.sin(a)*rp, idx=padIndexAt(q,px,py), st=q.steps[idx]; st.on=true; st.deg=1;
    PTR('pointerdown',px,py); for(let i=1;i<=10;i++) PTR('pointermove',px+Math.cos(a)*3.6*i,py+Math.sin(a)*3.6*i); PTR('pointerup',px+Math.cos(a)*36,py+Math.sin(a)*36); noteOn=realNoteOn;
    const step=Math.max(7,9*S), pad={ bound:q.hop===o.id, from:1, to:st.deg, expect:1+Math.round(36/step), heard };
    CLR(); const L=spawn('osc',CX-TABLE_R*0.6,CY), Rr=spawn('osc',CX+TABLE_R*0.6,CY); computePatch(); updateSpace(); await WT(250); const pan=[+L.pan.pan.value.toFixed(2), +Rr.pan.pan.value.toFixed(2)];
    demoScene(); const demo=objects.map(o=>readout(o)[0]); return { cents, pad, pan, demo }; });
  check('an LFO on pitch is a vibrato at its default depth: about 54 cents each way at 45 % (it was four semitones)', Math.abs(ms.cents-54)<4, ms.cents.toFixed(0)+' cents');
  check('a pad\'s pitch is dragged a note for every 9 px and each note is heard', ms.pad.bound && ms.pad.to===ms.pad.expect && ms.pad.heard>=3, ms.pad);
  check('the table is a stereo field without a space puck: left of the centre sounds to the left', ms.pan[0]<-0.15 && ms.pan[1]>0.15, ms.pan.join(' / '));
  check('the first patch has a beat and a bass (it had two beats)', ms.demo.includes('Loops · beat') && ms.demo.includes('Loops · bass') && ms.demo.some(d=>d.startsWith('Echo · 1/8')), ms.demo.filter(d=>/Loops|Echo/.test(d)).join(', '));   // the delay is called echo in simple words, the default
  await page.evaluate(()=>{ CLR(); window.__fs=0; document.documentElement.requestFullscreen=()=>{ window.__fs++; return Promise.resolve(); }; });
  await page.keyboard.press('f'); await page.waitForTimeout(80); const f1=await page.evaluate(()=>window.__fs); await page.keyboard.press('Shift+F'); await page.waitForTimeout(80); const f2=await page.evaluate(()=>window.__fs);
  check('F plays the fourth note and no longer goes full screen; Shift+F does', f1===0 && f2===1, `${f1} then ${f2}`);

  // 8. two fingers: a second finger beside an object held by the first makes a grip. Twist turns, spreading raises the level, and letting go does not flip the face
  const tw = await page.evaluate(async()=>{ CLR(); const o=spawn('filter',CX,CY); o.angle=2.0; o.arc=0.3; applyParams(o); const opt=o.option; await WT(30);
    const T=(type,id,x,y)=>canvas.dispatchEvent(new PointerEvent(type,{ clientX:x, clientY:y, pointerId:id, pointerType:'touch', bubbles:true, isPrimary:id===11 }));
    T('pointerdown',11,o.x-4,o.y); const r0=70; T('pointerdown',12,o.x+r0,o.y);
    for(let i=1;i<=10;i++){ const a=0.6*i/10; T('pointermove',12,o.x-4+Math.cos(a)*(r0+4),o.y+Math.sin(a)*(r0+4)); } const turned=o.angle;
    for(let i=1;i<=10;i++){ const r=r0+4+90*i/10; T('pointermove',12,o.x-4+Math.cos(0.6)*r,o.y+Math.sin(0.6)*r); } const level=o.arc;
    T('pointerup',12,o.x,o.y); T('pointerup',11,o.x-4,o.y); await WT(450); return { turned:+(turned-2.0).toFixed(2), level:+level.toFixed(2), sameFace:o.option===opt, moved:+Math.hypot(o.x-CX,o.y-CY).toFixed(1), drags:drags.size }; });
  check('two fingers on an object: a twist of 0.6 rad turns it 0.6 rad, spreading 90 px raises its level by half, and letting go leaves its face alone', Math.abs(tw.turned-0.6)<0.05 && Math.abs(tw.level-0.8)<0.05 && tw.sameFace && tw.drags===0, tw);

  console.log(res.join('\n')); if(errors.length) console.log('page errors:', errors.slice(0,5));
  await browser.close(); process.exit(res.some(r=>r.startsWith('FAIL')) || errors.length ? 1 : 0);
})();
