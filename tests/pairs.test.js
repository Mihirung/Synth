// Lumatable: nothing is put beside something else and ignored. Every kind of block beside every other kind, what the join does to the sound, a wobble that moves the handle of what it works, and a marble that jostles what it bumps.
let pw; try{ pw = require('playwright'); }catch(e){ pw = require('/opt/node22/lib/node_modules/playwright'); }
const { chromium } = pw;
const fs=require('fs'), path=require('path'); const ROOT=path.resolve(__dirname,'..');
const CHROME = process.env.PLAYWRIGHT_CHROMIUM || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
(async()=>{
  const browser = await chromium.launch({ executablePath:CHROME, args:['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const errors=[], res=[]; const check=(n,ok,i)=>res.push((ok?'PASS ':'FAIL ')+n+(i?' · '+i:''));
  const open = async()=>{ const ctx = await browser.newContext({ viewport:{ width:900, height:640 } }), page = await ctx.newPage();
    page.on('pageerror', e=>errors.push('pageerror: '+e.message));
    await page.route('http://localhost/**', route=>{ const u=new URL(route.request().url()); route.fulfill({ status:200, contentType:'text/html', body:fs.readFileSync(path.join(ROOT,u.pathname)) }); });
    await page.goto('http://localhost/prototype/index.html'); await page.click('#begin'); await page.waitForTimeout(400);
    await page.evaluate(()=>{ for(const q of [...objects]) destroyObject(q);
      window.WT = ms=>new Promise(r=>setTimeout(r, ms));
      window.CLEAR = async()=>{ for(const q of [...objects]) destroyObject(q); balls.length = 0; await WT(60); };
      window.PUT = (type, r, a)=>{ const o = spawn(type, CX+TABLE_R*r*Math.cos(a||0), CY+TABLE_R*r*Math.sin(a||0)); computePatch(); return o; };
      window.HEAR = async(node, ms)=>{ const a = audio.ctx.createAnalyser(), b = new Float32Array(2048), L = []; a.fftSize = 2048; node.connect(a); const t0 = performance.now();
        while(performance.now()-t0 < ms+90){ await WT(16); a.getFloatTimeDomainData(b); let e = 0; for(const v of b) e += v*v; if(performance.now()-t0 > 90) L.push(Math.sqrt(e/2048)); } try{ node.disconnect(a); }catch(e){} return { lo:Math.min(...L), hi:Math.max(...L) }; }; });
    return page; };
  const lane = async parts => { for(const f of parts){ const p = await open(); await f(p); await p.context().close(); } };

  const matrix = async page => {   // 1. who is joined to whom
    const r = await page.evaluate(async()=>{ const T = Object.keys(FAMILY).filter(t=>t!=='spheres'), lone = [], says = []; let n = 0;
      const everywhere = t => GLOBAL_ADV.has(t) || ['tempo','conduct'].includes(t);
      for(const a of T) for(const b of T){ for(const q of [...objects]) destroyObject(q); n++;
        const A = PUT(a, 0.55), B = PUT(b, 0.2); if(n%40===0) await WT(0);
        if(A.hop===B.id || B.hop===A.id || A.fmTo===B.id || B.fmTo===A.id || everywhere(a) || everywhere(b)) continue;
        const plays = o => FAMILY[o.type]==='gen' || o.type==='song' || seqAlone(o), waits = o => !plays(o) && !!wants(o) && o.hop==='C';
        if(plays(A) && plays(B)) continue;                                                                  // two things that both play (a tune plays itself)
        if((waits(A) || plays(A)) && (waits(B) || plays(B)) && (waits(A) && waits(B) || [a,b].includes('send'))){ says.push(a+' '+b); continue; }   // no sound here for it to work on, and it says so (a send is for green blocks)
        lone.push(a+' '+b); }
      return { n, lone, says:[...new Set(says.map(s=>s.split(' ').sort().join(' ')))] }; });
    check('every kind of block beside every other kind: each pair is joined, or is two sounds that both play, or is purple blocks with no sound near that say what they are waiting for', r.lone.length===0, r.n+' pairs, '+r.says.length+' waiting'+(r.lone.length ? ', ignored: '+r.lone.slice(0,12).join(', ') : ''));
  };

  const edge = async page => {   // 1b. beside what is played round a block is beside the block
    const r = await page.evaluate(async()=>{ const out = [];
      for(const t of ['drums','harp','water','theremin']) for(const a of ['lfo','euclid','filter']){ for(const q of [...objects]) destroyObject(q); const q = spawn(t, CX, CY), c = spawn(a, CX, CY); q.x = CX-TABLE_R*0.45; c.x = q.x+zoneR(t)+outerR(a)+3; c.y = CY; computePatch(); await WT(0); const near = a==='filter' ? q.hop===c.id : c.hop===q.id;
        destroyObject(c); const far = spawn(a, CX, CY); far.x = q.x+zoneR(t)+outerR(a)+TABLE_R*0.45; computePatch(); out.push([t, a, near, far.hop!==q.id && q.hop!==far.id]); }
      return out; });
    check('a block set down at the edge of the drum pads, the harp strings, the rods or the glow is joined to it, and one well clear of them is not', r.every(x=>x[2] && x[3]), r.filter(x=>!x[2] || !x[3]).join(' | '));
  };

  const alone = async page => {   // 2. a tune that plays itself goes through the green block beside it; the same for a rhythm block and the song
    const r = await page.evaluate(async()=>{ const out = {};
      for(const [who, fx] of [['seq','filter'],['seq','delay'],['euclid','reverb'],['chance','filter']]){ await CLEAR(); const q = PUT(who, 0.55), f = PUT(fx, 0.2); await WT(250); const w = await HEAR(f.an, 700); let direct = 0;
        if(fx==='filter'){ setOption(f, 0); f.angle = 0.02*TAU; applyParams(f); await WT(700); direct = (await HEAR(audio.master, 700)).hi; }
        out[who+'>'+fx] = { joined:q.hop===f.id, heard:+w.hi.toFixed(3), fed:fxFed(f), waits:wants(f), shut:fx==='filter' ? +(direct/Math.max(0.001, w.hi)).toFixed(2) : 0 }; }
      await CLEAR(); const s = PUT('song', 0.55), e = PUT('delay', 0.2); await WT(100); const o = audio.ctx.createOscillator(); o.connect(songBus()); o.start(); const w = await HEAR(e.an, 300); destroyObject(e); await WT(60); const back = await HEAR(songBus(), 100); o.stop();
      out.song = { joined:s.hop===e.id || w.hi > 0.05, heard:+w.hi.toFixed(3) };
      /* and it survives a table being kept and opened again, and a change of sound */
      await CLEAR(); PUT('euclid', 0.7); PUT('filter', 0.35); const d = PUT('drums', 0.5, Math.PI), v = PUT('env', 0.85, Math.PI); await WT(200); sceneSwap(JSON.parse(JSON.stringify(sceneJSON()))); await WT(400); const f = ()=>objects.find(q=>q.type==='filter');
      out.opened = { heard:+(await HEAR(f().an, 700)).hi.toFixed(3), shaped:!!objects.find(q=>q.type==='drums').voice }; await setSoundMode(SOUND_MODES[1]); await WT(500); out.engine = { heard:+(await HEAR(f().an, 700)).hi.toFixed(3), shaped:!!objects.find(q=>q.type==='drums').voice }; await setSoundMode(SOUND_MODES[0]);
      return out; });
    const t = ['seq>filter','seq>delay','euclid>reverb','chance>filter'].map(k=>r[k]);
    check('a tune or a rhythm block with nothing to play plays itself through the green block beside it: a shut filter shuts it, and the green block stops asking for a sound', t.every(x=>x.joined && x.heard > 0.02 && x.fed && !x.waits && x.shut < 0.5), JSON.stringify(r));
    check('the song goes through the green block beside it', r.song.joined && r.song.heard > 0.05, JSON.stringify(r.song));
    check('these joins are there again when the table is opened again and when the sound is changed', r.opened.heard > 0.02 && r.opened.shaped && r.engine.heard > 0.01 && r.engine.shaped, JSON.stringify([r.opened, r.engine]));
  };

  const plays = async page => {   // 3. a tune plays any instrument; a rhythm block brings a tune of its own, or works on the one that is there
    const r = await page.evaluate(async()=>{ const out = {};
      for(const [who, t] of [['seq','drums'],['seq','harp'],['seq','water'],['seq','theremin'],['euclid','drums'],['chain','harp'],['chance','sampler'],['steps','osc']]){ await CLEAR(); const q = PUT(t, 0.2), p = PUT(who, 0.55); await WT(300); const w = await HEAR(q.an, 800);
        out[who+'>'+t] = { joined:p.hop===q.id, heard:+w.hi.toFixed(3), used:!!q.used }; }
      await CLEAR(); const m = PUT('marbles', 0.2), q = PUT('seq', 0.55); await WT(1000); out.marbles = balls.length;
      await CLEAR(); const d = PUT('drums', 0.2), s = PUT('seq', 0.55), had = s.steps.filter(x=>x.on).length, e = PUT('euclid', 0.75); d.x = CX; s.x = CX+CTL_LINK()*0.9; e.x = d.x; e.y = d.y+CTL_LINK()*0.6; computePatch(); out.shared = { onTune:e.hop===s.id, hits:s.steps.filter(x=>x.on).length, want:euclidHits(e), had };
      destroyObject(e); await WT(30); out.restored = s.steps.filter(x=>x.on).length===had; return out; });
    const k = Object.keys(r).filter(x=>x.includes('>'));
    check('a tune plays drums, harp, waterphone and theremin, and euclid, chain, chance and steps bring a tune of their own to a sound that has none; none of it counts as a hand having played', k.every(x=>r[x].joined && r[x].heard > 0.02 && !r[x].used), JSON.stringify(r));
    check('a tune beside marbles flicks one for each note', r.marbles >= 3, String(r.marbles));
    check('a rhythm block beside a sound that a tune is playing changes that tune, and gives it back when it goes', r.shared.onTune && r.shared.hits===r.shared.want && r.restored, JSON.stringify(r.shared));
  };

  const works = async page => {   // 4. wobble, envelope, express and warp on what they have no special answer for
    const r = await page.evaluate(async()=>{ const out = {}, tone = (q, hz)=>{ const o = audio.ctx.createOscillator(), g = audio.ctx.createGain(); o.frequency.value = hz||440; g.gain.value = 0.2; o.connect(g); g.connect(FAMILY[q.type]==='fx' ? q.inG : q.out); if(q.amp) q.amp.disconnect(); o.start(); return o; };
      for(const t of ['drums','theremin','crush','delay']){ await CLEAR(); const q = PUT(t, 0.2), rest = t==='delay' ? 1300 : 0; await WT(100); tone(q); await WT(150+rest);   /* (an echo takes a second to build up, and again once it is let go) */
        const a = await HEAR(q.an, 120), c = PUT('lfo', 0.55); c.arc = 0.8; c.angle = 0.6*TAU; applyParams(c); await WT(350); const b = await HEAR(q.an, 500);
        let miss = 0, n = 0; if(t==='drums') for(let i=0;i<30;i++){ await WT(15); const w = ringSwing(q); if(w){ n++; if(w.v > 0.001 || w.v < -0.83 || Math.abs(w.vd-0.8) > 0.02) miss++; } }
        destroyObject(c); await WT(250+rest); const z = await HEAR(q.an, 120); out['lfo '+t] = { dry:+a.lo.toFixed(3), lo:+b.lo.toFixed(3), hi:+b.hi.toFixed(3), after:+z.lo.toFixed(3), miss, n }; }
      for(const t of ['harp','reverb']){ await CLEAR(); const q = PUT(t, 0.2); await WT(100); tone(q); const c = PUT('env', 0.55); await WT(400); const iv = setInterval(()=>kickFilterEnvs(audio.ctx.currentTime, 0.8, 0.12, q), 350), b = await HEAR(q.an, 700); clearInterval(iv); out['env '+t] = { lo:+b.lo.toFixed(3), hi:+b.hi.toFixed(3) }; }
      for(const t of ['osc','delay']){ await CLEAR(); const q = PUT(t, 0.2); await WT(100); tone(q, 400); const c = PUT('warp', 0.55); setOption(c, 2); await WT(400); const a = audio.ctx.createAnalyser(), b = new Float32Array(2048); q.an.connect(a); await WT(200); a.getFloatTimeDomainData(b); let z = 0; for(let i=1;i<2048;i++) if(b[i-1] < 0 && b[i] >= 0) z++; out['warp '+t] = Math.round(z*audio.ctx.sampleRate/2048); }
      await CLEAR(); { const q = PUT('drums', 0.2); await WT(100); tone(q); const c = PUT('xpress', 0.55); setOption(c, 2); c.angle = 0.95*TAU; c.arc = 0.5; applyParams(c); await WT(400); const b = await HEAR(q.an, 500); out['xpress drums'] = { lo:+b.lo.toFixed(3), hi:+b.hi.toFixed(3) }; }
      /* an envelope on a filter with only a loop going through it: on the beat */
      await CLEAR(); { const q = PUT('sampler', 0.85), f = PUT('filter', 0.5), e = PUT('env', 0.2); setOption(f, 0); f.angle = 0.3*TAU; applyParams(f); let n = 0; const s0 = envStrike; await WT(300); const p0 = f.biq && f.biq.frequency; if(p0) for(let i=0;i<70;i++){ await WT(18); n = Math.max(n, p0.value/filtCut(f)); } out.beat = { joined:e.hop===f.id, opens:+n.toFixed(2) }; }
      /* purple beside purple, with the sound out of its own reach */
      await CLEAR(); { const q = PUT('osc', 0.1, Math.PI), a = PUT('env', 0.1), b = PUT('lfo', 0.5); a.x = q.x+CTL_LINK()*0.9; b.x = a.x+CTL_LINK()*0.5; computePatch(); out.through = { far:dist(b, q) > CTL_LINK(), same:a.hop===q.id && b.hop===q.id }; }
      return out; });
    const L = ['drums','theremin','crush','delay'].map(t=>r['lfo '+t]);
    check('a wobble beside any other sound or green block swings its level, down from where it is set and never above it, and lets it go as it was', L.every(x=>x.lo < x.dry*0.7 && x.hi < x.dry*1.06 && Math.abs(x.after-x.dry) < x.dry*0.05), JSON.stringify(r));
    check('and the handle of the level swings with it', r['lfo drums'].n > 20 && r['lfo drums'].miss===0, JSON.stringify(r['lfo drums']));
    check('an envelope shapes each note of any sound, and what comes through any green block', ['harp','reverb'].every(t=>r['env '+t].lo < r['env '+t].hi*0.45));
    check('warp and express work on any sound as it comes out', ['osc','delay'].every(t=>Math.abs(r['warp '+t]-800) < 80 || t==='osc' && r['warp osc'] > 500) && r['xpress drums'].lo < r['xpress drums'].hi*0.85);
    check('an envelope on a filter with only a loop going through it opens it on the beat', r.beat.joined && r.beat.opens > 1.5, JSON.stringify(r.beat));
    check('a purple block beside a purple block, with no sound in its own reach, joins in on what that one is working on', r.through.far && r.through.same, JSON.stringify(r.through));
  };

  const swing = async page => {   // 5. the handle goes where the setting goes, and is still set where it was set
    const r = await page.evaluate(async()=>{ await CLEAR(); const o = PUT('osc', 0.6), f = PUT('filter', 0.25), l = spawn('lfo', f.x, f.y-CTL_LINK()*0.6); setOption(o, 1); f.angle = TAU*0.5; l.angle = TAU*0.6; l.arc = 0.6; for(const q of [o,f,l]) applyParams(q); computePatch(); await WT(700);
      const say = readout(f).join('|'), set = f.angle, blocks = [], seen = [], g = audio.ctx.createGain(); l.depthG.connect(g); const tap = pcmTap(g, (t0, d)=>blocks.push({ t0, d:new Float32Array(d) }));
      for(let i=0;i<90;i++){ const T = visNow(), w = ringSwing(f); if(w && visNow()===T) seen.push([T, w.x, w.a]); await WT(12); } await WT(400); tap.stop(); const sr = audio.ctx.sampleRate, dep = l.depthG.gain.value, off = [];
      for(const [T, x] of seen){ let best = 9; for(let k=-4;k<=4;k++) for(const b of blocks){ const i = Math.round((T+k*0.001-b.t0)*sr); if(i >= 0 && i < b.d.length){ best = Math.min(best, Math.abs(b.d[i]-x)/dep); break; } } if(best < 9) off.push(best); } off.sort((a,b)=>a-b);
      const as = seen.map(v=>v[2]), out = { hop:l.hop===f.id, n:off.length, mid:off[off.length>>1], most:off[Math.floor(off.length*0.95)], from:Math.min(...as), to:Math.max(...as), same:f.angle===set && readout(f).join('|')===say };
      destroyObject(l); await WT(300); out.gone = !ringSwing(f); return out; });
    check('a wobble beside a filter swings the handle of the filter\'s ring exactly as it swings the cutoff; where it is set and what it says do not move, and it is still when the wobble goes', r.hop && r.n > 40 && r.mid < 0.01 && r.most < 0.05 && r.from < -0.3 && r.to > 0.2 && r.same && r.gone, JSON.stringify(r));
  };

  const knock = async page => {   // 6. a marble jostles what it bumps
    const r = await page.evaluate(async()=>{ const out = {};
      for(const t of ['filter','delay','reverb','sampler','drums','lfo']) for(let go=0;go<8 && !(out[t] && out[t].hit && (t==='lfo' || out[t].most > 0.02));go++){ await CLEAR();   /* (a busy machine can look away while it rocks: up to eight marbles) */  const m = PUT('marbles', 0.6, Math.PI), q = PUT(t, 0.2); await WT(t==='sampler' ? 900 : 300); const was = JSON.stringify([q.angle, q.arc, q.option, readout(q)]), undo = undoStack.length;
        balls.push({ x:q.x-R_BODY()*3, y:q.y+R_BODY()*0.4, vx:TABLE_R*1.1, vy:0, r:Math.max(4, 5*S), life:6, owner:m.id, born:performance.now()-1000, cool:{}, trail:[] });
        let most = 0, last = 0, t0 = 0; const s0 = performance.now(); while(performance.now()-s0 < 1500){ const w = q.type==='lfo' ? null : ringSwing(q), v = w ? Math.max(Math.abs(w.a), Math.abs(w.v), Math.abs(w.x)*20*(t==='delay')) : 0; if(q.jolt && !t0) t0 = performance.now(); if(v > 0.01) last = performance.now(); most = Math.max(most, v); await WT(10); }
        out[t] = { hit:!!t0, most:+most.toFixed(3), ms:t0 ? Math.round(last-t0) : 0, same:JSON.stringify([q.angle, q.arc, q.option, readout(q)])===was && undoStack.length===undo, rest:!ringSwing(q) }; }
      return out; });
    const S = ['filter','delay','reverb','sampler','drums'].map(t=>r[t]);
    check('a marble that bumps a block rocks one of its settings for about half a second and leaves it exactly as it was set, with nothing to undo', S.every(x=>x.hit && x.most > 0.02 && x.ms < 900 && x.same && x.rest) && r.lfo.hit && r.lfo.same, JSON.stringify(r));
  };


  const asPut = async page => {   // 7. with the settings it comes out of the tray with, a purple block can be heard at once
    const r = await page.evaluate(async()=>{ const out = {}, tone = q=>{ const o = audio.ctx.createOscillator(), g = audio.ctx.createGain(); o.frequency.value = 440; g.gain.value = 0.2; o.connect(g); g.connect(FAMILY[q.type]==='fx' ? q.inG : q.out); if(q.amp) q.amp.disconnect(); o.start(); };
      const hz = async q=>{ const a = audio.ctx.createAnalyser(), b = new Float32Array(2048); q.an.connect(a); await WT(120); a.getFloatTimeDomainData(b); let z = 0; for(let i=1;i<2048;i++) if(b[i-1] < 0 && b[i] >= 0) z++; return Math.round(z*audio.ctx.sampleRate/2048); };
      for(const t of ['osc','filter','drums','delay']){ await CLEAR(); const q = PUT(t, 0.2); await WT(80); tone(q); const c = PUT('xpress', 0.55); await WT(350); const b = await HEAR(q.an, 900); out['express '+t] = +(b.lo/b.hi).toFixed(2); destroyObject(c); await WT(120); const w = PUT('warp', 0.55); await WT(350); out['warp '+t] = await hz(q); }
      await CLEAR(); const s = PUT('seq', 0.2); PUT('steps', 0.55); out.steps = seqSpec(s).len; await CLEAR(); const l = PUT('sampler', 0.2); PUT('steps', 0.55); out.loop = loopShift(l); return out; });
    check('straight from the tray, express makes a tone, a filter, drums and an echo throb, warp lifts them an octave, and steps shortens a tune and moves a loop', ['osc','filter','drums','delay'].every(t=>r['express '+t] < 0.75 && Math.abs(r['warp '+t]-880) < 90) && r.steps===12 && r.loop===12, JSON.stringify(r));
  };

  const rows = async page => {   // 8. green blocks in a row
    const r = await page.evaluate(async()=>{ const bad = [], out = {}; let n = 0;
      const lay = list => { for(const q of [...objects]) destroyObject(q); const os = list.map(([t,x,y])=>{ const o = spawn(t, CX, CY); o.x = CX+x*LINK(); o.y = CY+y*LINK(); return o; }); computePatch(); return os; };
      const say = os => { computePatch(); const a = os.map(o=>o.hop).join(); for(let i=0;i<4;i++) computePatch(); return a===os.map(o=>o.hop).join(); };
      for(const list of [[['osc',-0.9,0.2],['filter',-0.1,0.2],['delay',0.7,0.2]], [['filter',-0.7,0.3],['osc',0,0.3],['delay',0.7,0.3]], [['osc',0.1,0.3],['filter',0.7,0.3],['delay',1.3,0.3]], [['drums',-0.9,0.2],['crush',0,0.2],['reverb',0.7,0.2],['delay',1.3,0.2]], [['seq',-0.9,0.1],['filter',0.03,0.1],['dist',0.8,0.1]]]){ n++;
        const os = lay(list), still = say(os), idle = os.filter(o=>wants(o)).map(o=>o.type); const ends = os.every(o=>{ let id = o.hop, k = 0; while(id!=='C' && k++ < 20) id = byId(id).hop; return k < 20; }); if(!still || idle.length || !ends) bad.push(list.map(x=>x[0]).join('-')+' '+idle+(still ? '' : ' flickers')+(ends ? '' : ' goes round')); }
      const [o, f, d] = lay([['osc',-0.9,0.2],['filter',-0.1,0.2],['delay',0.7,0.2]]); d.hard = f.id; out.hard = { still:say([o,f,d]), held:d.hop===f.id, fed:fxFed(d) && fxFed(f) };
      for(const q of [...objects]) destroyObject(q); const lone = spawn('delay', CX+TABLE_R*0.7, CY), far = spawn('osc', CX-TABLE_R*0.7, CY); computePatch(); out.lone = wants(lone); return { n, bad, ...out }; });
    check('no green block in a row is left out: whichever way the row runs the sound goes through all of them, the lines stay put, and none goes round in a ring; one with no sound in reach still asks for one', !r.bad.length && r.hard.still && r.hard.held && r.hard.fed && r.lone==='Put me next to a sound', JSON.stringify(r));
  };

  const letGo = async page => {   // 9. taking things away again
    const r = await page.evaluate(async()=>{ const out = {}, pat = s=>s.steps.map(x=>x.on ? x.deg : '.').join(' ');
      await CLEAR(); let s = PUT('seq', 0.3); const was = pat(s), e = PUT('euclid', 0.6), eu = pat(s); destroyObject(e); out.lifted = eu!==was && pat(s)===was;
      PUT('euclid', 0.6); sceneSwap(JSON.parse(JSON.stringify(sceneJSON()))); await WT(200); s = objects.find(q=>q.type==='seq'); out.kept = pat(s)===eu; destroyObject(objects.find(q=>q.type==='euclid')); out.keptBack = pat(s)===was;
      { const n = PUT('euclid', 0.6), B = s.bank[1].map(x=>x.on ? x.deg : '.').join(' '); setOption(s, 1); const over = pat(s)!==B; destroyObject(n); out.faces = over && pat(s)===B; setOption(s, 0); out.faces = out.faces && pat(s)===was; }
      await CLEAR(); const o = PUT('osc', 0.3); setOption(o, 5); await WT(60); const q = PUT('seq', 0.6); await WT(60); let threw = ''; try{ destroyObject(q); computePatch(); }catch(x){ threw = x.message; } await WT(120); out.noise = threw || (o.gate.gain.value > 0.8 ? 'sounds' : 'silent');
      await CLEAR(); const g = PUT('song', 0.6), d = PUT('delay', 0.25); g.muted = true; updateOutGain(g); await WT(120); const cut = g.out.gain.value; destroyObject(d); await WT(150); out.song = { joined:cut < 0.05, back:+g.out.gain.value.toFixed(2) };
      await CLEAR(); const h = PUT('drums', 0.2), t = PUT('seq', 0.5), u = PUT('euclid', 0.55, 1); u.hard = h.id; computePatch(); out.hard = { onTune:u.hop===t.id, red:!!isHard(u), one:objects.filter(x=>x.hop===h.id && isPlayer(x)).length };
      await CLEAR(); PUT('filter', 0.3); const z = PUT('seq', 0.6), st = PUT('stems', 0.8, 2); armStems(st); out.stems = st.stems.tracks.some(k=>k.obj===z); return out; });
    check('a tune gets its own steps back when a euclid is lifted off, and after the table has been kept and opened again, and each pattern keeps its own when the tune is turned to another', r.lifted && r.kept && r.keptBack && r.faces, JSON.stringify(r));
    check('taking a tune away from a tone on its noise face gives the noise back; the song is heard again when it leaves the green block where its line was cut', r.noise==='sounds' && r.song.joined && r.song.back > 0.9, JSON.stringify([r.noise, r.song]));
    check('a rhythm block bumped against a sound that has a tune works on that tune and does not play a second one; a tune playing itself has a track in stems', r.hard.onTune && r.hard.red && r.hard.one===1 && r.stems, JSON.stringify([r.hard, r.stems]));
  };

  const held = async page => {   // 10. notes that are held, notes that are frozen, and the handle under an envelope
    const r = await page.evaluate(async()=>{ const out = {}, lev = async q=>+(await HEAR(q.an, 120)).hi.toFixed(3);
      await CLEAR(); let q = PUT('theremin', 0.2), e = PUT('env', 0.6); setOption(e, 2); await WT(200); thereminSet(q, 0.4, 0.9); await WT(700); const L = []; for(let i=0;i<5;i++){ L.push(await lev(q)); await WT(300); } thereminSet(q, null); await WT(900); out.pad = { held:L, gone:await lev(q) };
      setOption(e, 0); applyParams(e); await WT(200); thereminSet(q, 0.3, 0.9); await WT(1000); const quiet = await lev(q); await WT(1400); const still = await lev(q); thereminSet(q, 0.3+1.2/(12*thereminOct(q)), 0.9); await WT(60); out.pluck = { quiet, still, next:await lev(q) }; thereminSet(q, null);
      await CLEAR(); q = PUT('drums', 0.2); const w = PUT('warp', 0.6); setOption(w, 5); await WT(400); drumHit(q, 1, 0.9); await WT(900); const f1 = await lev(q); await WT(700); out.freeze = { first:f1, later:await lev(q) };
      await CLEAR(); const f = PUT('filter', 0.2), v = PUT('env', 0.55); setOption(v, 2); applyParams(v); f.angle = 0.3*TAU; applyParams(f); await WT(200); kickFilterEnvs(audio.ctx.currentTime+0.02, 0.9, 0.8); let top = 0, off = 0, n = 0; for(let i=0;i<40;i++){ const sw = ringSwing(f); if(sw) top = Math.max(top, sw.a); await WT(12); } await WT(1500); out.handle = { top:+top.toFixed(2), rest:!ringSwing(f) };
      await CLEAR(); const s = PUT('sampler', 0.2), t = PUT('seq', 0.5), x = PUT('env', 0.3, 1.9); await WT(600); out.slice = { joined:x.hop===s.id, told:(x.noteT||0) > 0 }; return out; });
    check('a held theremin stays open under an envelope for as long as it is held and closes when it is let go; a plucked shape sounds again for each new note', Math.min(...r.pad.held) > 0.5*Math.max(...r.pad.held) && Math.min(...r.pad.held) > 0.02 && r.pad.gone < 0.01 && r.pluck.quiet < 0.02 && r.pluck.still < 0.02 && r.pluck.next > 0.04, JSON.stringify(r));
    check('freeze beside the drums holds the last hit', r.freeze.first > 0.01 && r.freeze.later > 0.5*r.freeze.first, JSON.stringify(r.freeze));
    check('the filter\'s handle goes up with its envelope and comes home; an envelope beside a loop that a tune is slicing is told of each slice', r.handle.top > 0.3 && r.handle.rest && r.slice.joined && r.slice.told, JSON.stringify([r.handle, r.slice]));
  };

  /* 4b. one wobble, every block: the handle of what it works goes to and fro where it can be seen, at the depth a wobble comes with; and it is heard, and comes back */
  const LFO_ON = ['osc','filter','sampler','rec','mic','vox','theremin','drums','beat','harp','wheel','marbles','hum','water','song','delay','mod','dist','reverb','chorus','crush','seq','steps','euclid','chance','chain','key','tune','tempo','scene','space','send','master'];
  const handles = half => async page => {
    const r = await page.evaluate(async([L])=>{ const out = {};
      for(const t of L){ for(let go=0;go<3 && !(out[t] && out[t].px>=8);go++){ await CLEAR(); const o = PUT(t, 0.35), l = spawn('lfo', o.x, o.y+CTL_LINK()*0.5); l.angle = TAU*0.6; computePatch(); applyParams(l); await WT(380); const a0 = o.angle, r0 = o.arc; let a = [9,-9], v = [9,-9], n = 0; const t0 = performance.now();
          while(performance.now()-t0 < 560){ const w = ringSwing(o); if(w){ n++; const now = w.r ? w.r.v : o.arc*(1+w.v); a = [Math.min(a[0],w.a), Math.max(a[1],w.a)]; v = [Math.min(v[0],now), Math.max(v[1],now)]; } await WT(14); }
          out[t] = { on:l.hop===o.id, px:n ? Math.round(Math.max((a[1]-a[0])*(R_RING0()+R_RING1())/2, (v[1]-v[0])*ARC_SPAN*R_ARC1())) : 0, set:o.angle===a0 && o.arc===r0 }; } }
      return out; }, [LFO_ON.filter((t,i)=>i%2===half)]);
    const bad = Object.entries(r).filter(([t,x])=>!x.on || x.px<8 || !x.set);
    check('a wobble beside '+Object.keys(r).join(', ')+': the handle of a setting goes to and fro by eight pixels or more at the depth it comes with, and what is set stays as it was', bad.length===0, JSON.stringify(bad.length ? bad : Object.fromEntries(Object.entries(r).map(([t,x])=>[t,x.px]))));
  };
  const heard = async page => {
    const r = await page.evaluate(async()=>{ const out = {}, wob = (o, deg)=>{ const l = spawn('lfo', o.x+CTL_LINK()*0.5*Math.cos(deg||1.57), o.y+CTL_LINK()*0.5*Math.sin(deg||1.57)); l.arc = 0.6; l.angle = TAU*0.55; computePatch(); applyParams(l); return l; };
      const span = async(f, ms, seen)=>{ let a = Infinity, b = -Infinity; const t0 = performance.now(); while(performance.now()-t0 < ms || (seen && !seen(a, b) && performance.now()-t0 < 9000)){   /* seen: until both ends of the swing have been looked at (a busy machine draws eight frames a second) */ const v = f(); a = Math.min(a, v); b = Math.max(b, v); await WT(15); } return [+a.toFixed(3), +b.toFixed(3)]; };
      const go = async(t, f, ms, other, far)=>{ await CLEAR(); if(other) PUT(other, 0.6); const o = PUT(t, 0.5, 3.6); await WT(300); const was = +f(o).toFixed(3), lab = readout0(o).join(); const l = wob(o); await WT(120); const on = l.hop===o.id, s = await span(()=>f(o), ms, far && ((a, b)=>a <= was+far[0] && b >= was+far[1])), same = readout0(o).join()===lab, kept = sceneJSON().objects.find(q=>q.type===t); const k = Math.abs(kept.arc-o.arc) < 1e-6 && Math.abs(kept.angle-o.angle) < 1e-6; destroyObject(l); await WT(450); return { on, was, s, back:+f(o).toFixed(3), same, k, rest:!o.wob }; };
      out.key = await go('key', ()=>oscMidi(objects.find(q=>q.type==='osc')), 1500, 'osc', [-12, 12]); out.tempo = await go('tempo', ()=>state.bpm, 2200, 'sampler', [-3, 3]); out.master = await go('master', ()=>audio.master.gain.value, 1400, 'osc'); out.tune = await go('tune', ()=>objects.find(q=>q.type==='osc').src.frequency.value, 1400, 'osc');
      out.euclid = await go('euclid', o=>tuneOf(o).steps.filter(x=>x.on).length, 1500, null, [-1, 1]); out.chance = await go('chance', chanceProb, 1200, null, [-0.1, 0.1]);
      await CLEAR(); { const d = PUT('delay', 0.2, -1.5), q = PUT('sampler', 0.35, 0.5), s = PUT('send', 0.4, 2.4); computePatch(); await WT(300); const g = ()=>q.sendG && q.sendG[s.id] ? q.sendG[s.id].gain.value : -1; s.angle = TURN_MAX; applyParams(s); await WT(250); const was = +g().toFixed(3), l = wob(s, 2.4); await WT(100); const on = l.hop===s.id, sp = await span(g, 1300); destroyObject(l); await WT(450); out.send = { on, was, s:sp, back:+g().toFixed(3), same:true, k:true, rest:!s.wob }; }
      await CLEAR(); { const q = PUT('osc', 0.6), s = PUT('scene', 0.5, 3.6); q.arc = 0.9; applyParams(q); sceneCapture(s); q.arc = 0.2; applyParams(q); s.arc = 0; s.angle = 0.5*TAU; applyParams(s); await WT(250); const was = +q.arc.toFixed(3), l = wob(s); await WT(120); const on = l.hop===s.id, sp = await span(()=>q.arc, 1400); destroyObject(l); await WT(450); out.scene = { on, was, s:sp, back:+q.arc.toFixed(3), same:true, k:true, rest:!s.wob }; }
      /* taken away in mid swing, a speed block leaves the speed it was set to */
      await CLEAR(); { const b0 = state.bpm, o = PUT('tempo', 0.5); await WT(100); wob(o); for(let i=0;i<120 && state.bpm===b0;i++) await WT(20); const moved = state.bpm!==b0; destroyObject(o); out.gone = [moved, state.bpm===b0]; }
      /* the echo's time bends as it comes and goes: a steady tone through it alone moves in pitch */
      await CLEAR(); { const d = PUT('delay', 0.2), o = audio.ctx.createOscillator(), an = audio.ctx.createAnalyser(), b = new Float32Array(2048); o.frequency.value = 900; o.connect(d.dl); o.start(); an.fftSize = 2048; d.dl.connect(an); const hz = ()=>{ an.getFloatTimeDomainData(b); let i0 = -1, i1 = -1, n = 0; for(let i=1;i<2048;i++) if(b[i-1] < 0 && b[i] >= 0){ const x = i-b[i]/(b[i]-b[i-1]); if(i0<0) i0 = x; else n++; i1 = x; } return n ? n*audio.ctx.sampleRate/(i1-i0) : 900; }; d.fb.gain.cancelScheduledValues(0); d.fb.gain.value = 0; await WT(700); const dry = await span(hz, 300), l = wob(d); await WT(500); const wet = await span(hz, 1200); o.stop(); out.bend = { dry, wet }; }
      /* a tune playing itself keeps to its note length: a plucked note damped short, and left to ring */
      const ring = async arc=>{ await CLEAR(); const q = PUT('seq', 0.5); q.steps.forEach((s,i)=>{ s.on = i===0; s.deg = 0; }); q.arc = arc; applyParams(q); for(let i=0;i<300 && !(q.flashAt > audio.ctx.currentTime-0.02);i++) await WT(10); const at = q.flashAt+0.43; while(audio.ctx.currentTime < at) await WT(5);   /* (a note is cued ahead of its time, and further ahead on a busy machine: counted from when it sounds) */ return (await HEAR(q.an, 60)).hi; };
      out.len = [await ring(0.1), await ring(0.95)].map(v=>+v.toFixed(4)); return out; });
    const ok = (x, lo, hi)=>x.on && x.s[0] <= lo && x.s[1] >= hi && Math.abs(x.back-x.was) < 0.012*Math.max(1, Math.abs(x.was)) && x.same && x.k && x.rest;
    check('a wobble beside a key block moves the tones an octave and back, beside the speed block it pushes and pulls the speed, beside the master the whole table swells, beside the tuning every tone bends, beside a send and a scene it swings how much; each comes back to where it was set, the label says what is set and what is kept is what was set', ok(r.key, r.key.was-12, r.key.was+12) && ok(r.tempo, r.tempo.was-3, r.tempo.was+3) && ok(r.master, r.master.was*0.75, r.master.was*0.97) && ok(r.tune, r.tune.was*0.985, r.tune.was*1.015) && r.send.was > 0.05 && ok(r.send, r.send.was*0.75, r.send.was*0.94) && ok(r.scene, r.scene.was-0.04, r.scene.was+0.04) && r.gone.every(Boolean), JSON.stringify(r));
    check('beside a rhythm block it swings the rhythm: more hits and fewer, more luck and less', ok(r.euclid, r.euclid.was-1, r.euclid.was+1) && ok(r.chance, r.chance.was-0.1, r.chance.was+0.1), JSON.stringify([r.euclid, r.chance]));
    check('an echo bends like tape while a wobble works it, and runs true without', r.bend.dry[1]-r.bend.dry[0] < 6 && r.bend.wet[1]-r.bend.wet[0] > 20 && r.bend.wet[1] < 900*1.16 && r.bend.wet[0] > 900/1.16, JSON.stringify(r.bend));
    check('a tune playing itself keeps to its note length: cut short at one end of the curve, left to ring at the other', r.len[1] > 0.004 && r.len[0] < r.len[1]*0.3, JSON.stringify(r.len));
  };

  /* 4c. a wobble on the speed: the music keeps its place, a song goes on, the loops stay in tune */
  const WOB = ()=>{ window.WOB = (o, arc, ang, opt)=>{ const l = spawn('lfo', o.x, o.y+CTL_LINK()*0.5); l.arc = arc; l.angle = ang*TAU; if(opt!=null) setOption(l, opt); computePatch(); applyParams(l); return l; };
    window.STEPS = []; const g = scheduleStep; window.scheduleStep = function(k, at){ STEPS.push(k); return g(k, at); }; window.LEAPS = ()=>{ let j = 0; for(let i=1;i<STEPS.length;i++) if(STEPS[i]!==STEPS[i-1]+1) j++; return [STEPS.length, j]; }; };
  const speed = async page => { await page.evaluate(WOB);
    const r = await page.evaluate(async()=>{ const out = {}; await CLEAR(); const p = PUT('song', 0.5, 0.7), a = PUT('sampler', 0.55, -0.9), o = PUT('tempo', 0.55, 3.7); setOption(a, LOOPS.indexOf('BASS')); applyParams(o);
      const sr = audio.ctx.sampleRate, n = Math.round(6*barDur()*sr), b = audio.ctx.createBuffer(1, n, sr), d = b.getChannelData(0); for(let i=0;i<n;i++) d[i] = 0.5*Math.sin(i/sr*220*TAU); songAddBlob(p, b, 6); Object.assign(song.blobs[song.blobs.length-1], { placed:true, bar:0, lane:0 }); songPlay();
      while(!(songPosAt(audio.ctx.currentTime) > 0.8)) await WT(50);   // (the table has been going for some seconds: the leap grew with that)
      const an = audio.ctx.createAnalyser(), f = new Float32Array(1024); an.fftSize = 1024; songBus().connect(an); let all = 0, on = 0, back = 0, was = -9; const built = buildLoopBuffers; let n6 = 0; window.buildLoopBuffers = function(){ n6++; return built(); };
      const l = WOB(o, 0.45, 0.5), v = new Set(), off = []; await WT(150); STEPS.length = 0; n6 = 0; const t0 = performance.now();
      while(performance.now()-t0 < 5200){ an.getFloatTimeDomainData(f); let m = 0; for(const x of f) m = Math.max(m, Math.abs(x)); all++; if(m > 0.05) on++; const at = songPosAt(audio.ctx.currentTime); if(at < was-0.002) back++; was = at; v.add(state.bpm);
        if(a.playing && a.playAt < audio.ctx.currentTime) off.push(Math.abs(1200*Math.log2(a.playing.playbackRate.value))); await WT(25); }
      window.buildLoopBuffers = built; out.joined = l.hop===o.id; out.leaps = LEAPS(); out.sounding = Math.round(100*on/all); out.back = back; out.speeds = [...v].sort((x,y)=>x-y); out.cents = Math.round(Math.max(...off)); out.n = off.length; out.rewrites = n6;
      /* the song stands where the table's bars are, all the while */
      const q = songPosAt(transport.nextTime) - transport.step/16; out.grid = +Math.abs(q-Math.round(q*16)/16).toFixed(4); destroyObject(l); await WT(700); out.home = [state.bpm, Math.round(100*(audio.loopBpm/state.bpm))]; songStop(); return out; });
    check('a wobble swings the speed and the music keeps its place: no step is missed or leapt over, and the song plays on through it, on the grid, never stepping back', r.joined && r.leaps[0] > 20 && r.leaps[1]===0 && r.sounding >= 97 && r.back===0 && r.grid < 0.003 && r.speeds.length >= 3 && r.home[0]===112, JSON.stringify(r));
    check('a loop with notes in it stays in tune with the tones while the speed swings, and the six loops are not all written again for it', r.n > 4 && r.cents <= 6 && r.rewrites===0 && r.home[1]===100, JSON.stringify([r.cents, r.rewrites, r.home]));
    const s = await page.evaluate(async()=>{ const out = {}; await CLEAR(); const o = PUT('tempo', 0.5, 3.6), f = PUT('filter', 0.5, 0.4), l = WOB(o, 0.45, 2.5/7, 4), k = spawn('lfo', f.x, f.y+CTL_LINK()*0.5); setOption(k, 4); k.angle = TAU*2.5/7; computePatch(); applyParams(k); await WT(2300); const A = [], B = [], t0 = audio.ctx.currentTime;
        while(audio.ctx.currentTime-t0 < 4.6){ A.push(lfoNow(l)); B.push(lfoNow(k)); await WT(40); } const z = L => [+Math.min(...L).toFixed(2), +Math.max(...L).toFixed(2), Math.round(100*L.filter(x=>x===0).length/L.length)]; out.own = z(A); out.other = z(B); out.hops = [l.hop===o.id, k.hop===f.id];
        /* turned to another face in mid swing, and back */
        setOption(l, 0); l.angle = TAU*0.55; applyParams(l); out.faces = []; for(const [from, to] of [[0,1],[0,2],[1,0]]){ setOption(o, from); const sw = swingAmt(); let moved = false; for(let i=0;i<150 && !moved;i++){ await WT(20); moved = from ? Math.abs(swingAmt()-sw) > 0.02 : state.bpm!==112; } const set = asSet(tempoSwing, o); setOption(o, to); out.faces.push([moved, state.bpm, from ? Math.abs(swingAmt()-set) < 1e-9 : true]); }
        destroyObject(l); await WT(300); destroyObject(o); out.left = state.bpm;
        out.undo = []; for(let i=0;i<3;i++){ await CLEAR(); const q = PUT('tempo', 0.5, 3.6); q.angle = TAU*52/120; applyParams(q); WOB(q, 0.6, 0.6); pushUndo(); PUT('osc', 0.5, 0.5); for(let k=0;k<200 && state.bpm<118;k++) await WT(15); STEPS.splice(0, STEPS.length-1); const hi = state.bpm; doUndo(); await WT(450); out.undo.push([hi, LEAPS()[1], transport.step]); } return out; });
    check('a wobble that keeps time goes the whole way round on the speed block, both ways, and so does one on a filter beside it', s.hops.every(Boolean) && [s.own, s.other].every(z=>z[0] < -0.9 && z[1] > 0.9 && z[2] < 8), JSON.stringify(s));
    check('Undo while the speed is swung high: the bar goes on from where it is', s.undo.every(x=>x[0] >= 118 && x[1]===0 && x[2] > 60), JSON.stringify(s.undo));
    check('the speed block turned to another face in mid swing leaves the speed and the bounce that were set', s.faces.every(x=>x[0] && x[1]===112 && x[2]) && s.left===112, JSON.stringify(s.faces));
  };
  /* 4d. what a wobble swings is not a change: nothing to keep, nothing to undo, and it all comes back */
  const still = async page => { await page.evaluate(WOB);
    const r = await page.evaluate(async()=>{ const out = { json:{} };
      for(const t of Object.keys(WOBS)){ await CLEAR(); const q = PUT('osc', 0.55, 0.5), o = PUT(t, 0.55, 3.9); if(t==='euclid'){ const n = spawn('seq', CX-TABLE_R*0.1, CY-TABLE_R*0.5); setHop(o, n.id); } if(t==='steps') o.angle = TAU*8.4/15; if(t==='scene'){ sceneCapture(o); q.arc = 0.1; applyParams(q); } computePatch(); applyParams(o); const was = JSON.stringify(sceneJSON().objects.slice(0,2)), b = state.bpm; WOB(o, 0.45, 0.6); await WT(250); const S = new Set(); let moved = false; for(let i=0;i<9;i++){ S.add(JSON.stringify(sceneJSON())); moved = moved || !!o.wob; await WT(70); } out.json[t] = [S.size, moved, JSON.stringify(sceneJSON().objects.slice(0,2))===was && sceneJSON().bpm===b]; }
      { await CLEAR(); const o = PUT('tempo', 0.5, 3.6); setOption(o, 1); o.angle = TAU*0.3; applyParams(o); const sw = state.swingV; WOB(o, 0.45, 0.6); await WT(300); const S = new Set(), L = new Set(), V = new Set(); for(let i=0;i<9;i++){ S.add(sceneJSON().swingV); L.add(asSet(readoutSet, o).join ? asSet(readoutSet, o).join() : JSON.stringify(readout0(o))); V.add(state.swingV); await WT(70); } out.bounce = [S.size, S.has(sw), L.size, V.size]; }
      { await CLEAR(); const o = PUT('steps', 0.5, 3.6); o.angle = TAU*8.4/15; ringHeld(o, 9, 15); const at = stepsLen(o); o.angle = TAU*8.45/15; const n = stepsLen(o), l = WOB(o, 0.45, 0.6), seen = new Set(), lab = new Set(); for(let i=0;i<12;i++){ await WT(70); seen.add(stepsLen(o)); lab.add(readout0(o).join()); } destroyObject(l); await WT(450); out.steps = [n, stepsLen(o), seen.size, lab.size]; }
      /* a scene at rest, its picture far from the table, and a wobble on it: the table is still kept, and Undo brings back what was set */
      { await CLEAR(); const q = PUT('osc', 0.55, 0.5), a = PUT('sampler', 0.6, -0.8), c = PUT('scene', 0.5, 3.7); q.arc = 0.9; applyParams(q); sceneCapture(c); q.arc = 0.2; applyParams(q); WOB(c, 0.45, 0.6); await WT(400); const lo = q.arc; a.x += 9; const nx = (a.x-CX)/TABLE_R; saveSoon(); let hi = lo; for(let i=0;i<26;i++){ await WT(50); hi = Math.max(hi, q.arc); }
        const k = (JSON.parse(localStorage.getItem('lumatable-scene'))||{}).objects||[], kq = t => k.find(x=>x.type===t)||{}; out.kept = [hi > 0.23, Math.abs(kq('sampler').nx-nx) < 1e-5, kq('osc').arc]; pushUndo(); doUndo(); await WT(500); destroyObject(objects.find(x=>x.type==='lfo')); await WT(400); out.undone = objects.find(x=>x.type==='osc').arc; }
      /* a picture with another speed in it */
      { await CLEAR(); const a = PUT('sampler', 0.55, 0.4), o = PUT('tempo', 0.6, -1.4), c = PUT('scene', 0.5, 2.9); o.angle = 0.15*TAU; applyParams(o); sceneCapture(c); o.angle = 0.7*TAU; applyParams(o); c.angle = 0.5*TAU; applyParams(c); await WT(1600); const b0 = state.bpm, l = WOB(c, 0.45, 0.4); await WT(200); let n = 0; const f = loopNow; window.loopNow = function(x){ n++; return f(x); }; STEPS.length = 0; const V = new Set(), K = new Set(), c0 = audio.ctx.currentTime; for(let i=0;i<40;i++){ await WT(80); V.add(state.bpm); K.add(sceneJSON().bpm); } window.loopNow = f; out.pic = { on:l.hop===c.id, leaps:LEAPS(), joins:n, beats:Math.ceil((audio.ctx.currentTime-c0)*3)+2, speeds:V.size, kept:[...K] }; destroyObject(c); await WT(60); out.pic.left = [state.bpm, 144]; }
      const first = (...T) => T.slice(0,-1).length && madeFor('lfo', T.map(t=>({ type:t, hop:'C', steps:t==='seq' ? [] : undefined }))).map(q=>q.type).join(); out.seat = [first('harp','key'), first('drums','scene'), first('sampler','master'), first('osc','harp','key'), first('key','tempo')];
      { await CLEAR(); const o = PUT('tempo', 0.5, 3.6), l = WOB(o, 0.45, 0.5); await WT(700); const u = undoStack.length, b0 = asSet(tempoBpm, o); for(let i=0;i<3;i++) $('bpmUp').click(); const S = []; for(let i=0;i<30;i++){ await WT(60); S.push(state.bpm); } destroyObject(l); await WT(500); out.nudge = [state.bpm-b0, undoStack.length-u]; }
      { await CLEAR(); const m = PUT('master', 0.5, 3.9); WOB(m, 0.45, 0.6); await WT(400); spawn('spheres', CX+TABLE_R*0.5, CY+TABLE_R*0.5); await WT(900); const S = []; for(let i=0;i<14;i++){ S.push(audio.master.gain.value); await WT(70); } out.planets = [+(Math.max(...S)-Math.min(...S)).toFixed(4), !!m.wob]; await CLEAR(); }
      return out; });
    const j = Object.entries(r.json).filter(([t,x])=>x[0]!==1 || !x[1] || !x[2]);
    check('while a wobble swings any block that has no wire of its own, the table as it would be kept does not change: no step for Undo, nothing to save, and it is what was set', j.length===0 && r.bounce[0]===1 && r.bounce[1] && r.bounce[2]===1 && r.bounce[3] > 2, JSON.stringify(j.length ? j : r.bounce));
    check('a steps block comes back to the place its ring was keeping to, and its label holds still', r.steps[0]===r.steps[1] && r.steps[2] > 2 && r.steps[3]===1, JSON.stringify(r.steps));
    check('a scene swung over the table: the table goes on being kept, as it was set, and Undo brings that back', r.kept[0] && r.kept[1] && Math.abs(r.kept[2]-0.2) < 1e-9 && Math.abs(r.undone-0.2) < 1e-9, JSON.stringify([r.kept, r.undone]));
    check('a scene whose picture holds another speed changes it on the beat: no step leapt over, the loops joined again once a beat at most, and the speed is the one that was set when the scene is taken away', r.pic.on && r.pic.leaps[1]===0 && r.pic.joins <= r.pic.beats && r.pic.speeds > 2 && r.pic.kept.length===1 && r.pic.left[0]===r.pic.left[1], JSON.stringify(r.pic));
    check('a wobble from the tray goes to a tone first, then to any sound, and to a block for the whole table only where there is nothing else', r.seat.join(' ')==='harp drums sampler osc key,tempo', JSON.stringify(r.seat));
    check('the speed buttons turn the speed block while a wobble swings it, and the planets are not swelled by one left on the master', r.nudge[0]===12 && r.nudge[1]===1 && r.planets[0] < 0.004 && !r.planets[1], JSON.stringify([r.nudge, r.planets]));
  };

  /* 4e. a hand on the table while something is swinging it */
  const hands = async page => { await page.evaluate(WOB);
    const r = await page.evaluate(async()=>{ const out = {}, ob = t => sceneJSON().objects.find(x=>x.type===t);
      { await CLEAR(); const q = PUT('osc', 0.55, 0.5), n = PUT('seq', 0.75, 0.9), c = PUT('scene', 0.5, 3.7); setOption(c, 0); sceneCapture(c); WOB(c, 0.45, 0.6); await WT(500); const on = !!c.morphOrigin, U = [], did = f => { const s = JSON.stringify(sceneJSON()); f(); U.push(undoKeep(s)); };
        did(()=>{ turnBy(q, -1.2); applyParams(q); }); const a = q.angle; await WT(300); did(()=>setOption(q, 2)); await WT(300); const k = n.steps.findIndex(s=>!s.on); did(()=>{ n.steps[k].on = true; n.steps[k].deg = 3; }); await WT(300); did(()=>setOption(n, 3)); await WT(300); const idle = JSON.stringify(sceneJSON()); await WT(200);
        out.hand = { on, undo:U, angle:+(ob('osc').angle-a).toFixed(5), face:[q.option, ob('osc').option], tune:[n.option, ob('seq').option], step:ob('seq').bank[0][k].on, still:JSON.stringify(sceneJSON())===idle }; destroyObject(objects.find(x=>x.type==='lfo')); await WT(400); out.hand.after = [+(q.angle-a).toFixed(5), q.option, n.option, n.bank[0][k].on]; }
      { await CLEAR(); const q = PUT('osc', 0.55, 0.5), c = PUT('scene', 0.5, 3.7); setOption(c, 0); q.arc = 0.9; sceneCapture(c); q.arc = 0.2; applyParams(q); WOB(c, 0.45, 0.6); for(let i=0;i<100 && q.arc<0.24;i++) await WT(15); const live = q.arc; setOption(c, 4); if(!c.slots[4]) sceneCapture(c); out.pic = [live > 0.22, c.slots[4][q.id].arc]; }
      /* a picture with the tune on another pattern, a Euclid on the tune, a loop at another pitch and a steps block between two places */
      { await CLEAR(); const n = PUT('seq', 0.6, 0.6), e = spawn('euclid', n.x-4, n.y+CTL_LINK()*0.5), a = PUT('sampler', 0.6, -0.8), st = PUT('steps', 0.75, 2.2), c = PUT('scene', 0.5, 3.7); computePatch(); n.bank[3].forEach((s,i)=>{ s.on = i%5===0; s.deg = 4; }); n.bank[0].forEach((s,i)=>{ if(!n.euBackup){ s.on = i%3===0; s.deg = 2; } }); await WT(200); setOption(c, 0);
        a.angle = 0.9*TAU; applyParams(a); st.angle = 0.9*TAU; seqSelect(n, 3); sceneCapture(c); seqSelect(n, 0); a.angle = 0.5*TAU; applyParams(a); st.angle = TAU*8.4/15; c.angle = 0.4*TAU; applyParams(c); await WT(2600); const pick = ()=>JSON.stringify(sceneJSON().objects.filter(x=>x.type==='seq').map(x=>[x.option, x.steps, x.bank, x.eb])), was = pick(); WOB(c, 0.9, 0.6); const S = new Set(), F = new Set(), J = new Set(); await WT(300); for(let i=0;i<22;i++){ S.add(pick()); F.add(n.option); J.add(JSON.stringify(sceneJSON())); await WT(70); } out.under = { bound:e.hop===n.id, faces:[...F].sort().join(), same:S.size===1 && S.has(was), json:J.size }; }
      /* the key changed while the speed is off its place; the speed block turned while it is swung */
      { await CLEAR(); const a = PUT('sampler', 0.55, 0.4), o = PUT('tempo', 0.5, 3.6); setOption(a, LOOPS.indexOf('BASS')); o.angle = TAU*52/120; applyParams(o); await WT(900); WOB(o, 0.45, 0.6); for(let i=0;i<200 && Math.abs(state.bpm-112)<4;i++) await WT(15); const at = state.bpm; buildTonalBuffers(); let worst = 0; for(const v of [104, 108, 112, 116, 120, 112]){ setBpm(v); const e = entryFor(a); worst = Math.max(worst, Math.abs(1200*Math.log2(loopRate(e, e.buffer.duration)))); } out.key = [at, Math.round(worst), state.bpm===112];
        let n = 0; const g = loopGen; window.loopGen = function(...x){ n++; return g(...x); }; const c0 = audio.ctx.currentTime; for(let i=0;i<34;i++){ turnBy(o, 0.05); applyParams(o); await WT(40); } window.loopGen = g; out.turn = [n, Math.ceil((audio.ctx.currentTime-c0)*3)+2]; }
      { await CLEAR(); const o = PUT('tempo', 0.6, 0.5), c = PUT('scene', 0.5, 3.7); setOption(c, 0); o.angle = TAU*52/120; applyParams(o); sceneCapture(c); WOB(c, 0.45, 0.6); await WT(500); for(let i=0;i<3;i++) $('bpmUp').click(); await WT(900); destroyObject(objects.find(x=>x.type==='lfo')); await WT(500); out.nudge = state.bpm; }
      return out; });
    const h = r.hand;
    check('a scene at rest with a wobble beside it does not hold the table fast: a ring turned, a face tapped, a step put in and a tune turned over stay as they were set, each is a step for Undo, and they are there when the wobble goes', h.on && h.undo.every(Boolean) && h.angle===0 && h.face.join()==='2,2' && h.tune.join()==='3,3' && h.step && h.still && h.after.join()==='0,2,3,true', JSON.stringify(h));
    check('a picture taken in mid swing is of the table as it is set', r.pic[0] && Math.abs(r.pic[1]-0.2) < 1e-9, JSON.stringify(r.pic));
    check('a swung scene that turns a tune to another pattern under a Euclid: both patterns are kept as they were drawn, and nothing else in the table as it would be kept changes', r.under.bound && r.under.faces==='0,3' && r.under.same && r.under.json===1, JSON.stringify(r.under));
    check('the key changed while the speed is being swung: the loops stay in tune at every speed it comes to, the one that is set among them', Math.abs(r.key[0]-112) >= 4 && r.key[1]===0 && r.key[2], JSON.stringify(r.key));
    check('the speed block turned while it is swung is heard on the beat, and no more loops are written than there are beats', r.turn[0] <= r.turn[1], JSON.stringify(r.turn));
    check('the speed buttons hold when it is a scene that swings the speed', r.nudge===124, r.nudge);
  };

  await Promise.all([lane([matrix, edge, swing, plays, rows, letGo, handles(0), speed, hands]), lane([alone, works, knock, asPut, held, handles(1), heard, still])]);   // two pages and no more: with three, a machine of four cores was looking away when things happened
  console.log(res.join('\n')); console.log('errors', errors);
  await browser.close(); process.exit(res.some(r=>r.startsWith('FAIL'))||errors.length?1:0);
})().catch(e=>{ console.error('CRASH',e); process.exit(2); });
