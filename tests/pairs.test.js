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
      await CLEAR(); const d = PUT('drums', 0.2), s = PUT('seq', 0.55), e = PUT('euclid', 0.75), had = s.steps.filter(x=>x.on).length; d.x = CX; s.x = CX+CTL_LINK()*0.9; e.x = d.x; e.y = d.y+CTL_LINK()*0.6; computePatch(); out.shared = { onTune:e.hop===s.id, hits:s.steps.filter(x=>x.on).length, want:euclidHits(e), had };
      destroyObject(e); await WT(30); out.restored = s.steps.filter(x=>x.on).length===had; return out; });
    const k = Object.keys(r).filter(x=>x.includes('>'));
    check('a tune plays drums, harp, waterphone and theremin, and euclid, chain, chance and steps bring a tune of their own to a sound that has none; none of it counts as a hand having played', k.every(x=>r[x].joined && r[x].heard > 0.02 && !r[x].used), JSON.stringify(r));
    check('a tune beside marbles flicks one for each note', r.marbles >= 3, String(r.marbles));
    check('a rhythm block beside a sound that a tune is playing changes that tune, and gives it back when it goes', r.shared.onTune && r.shared.hits===r.shared.want && r.restored, JSON.stringify(r.shared));
  };

  const works = async page => {   // 4. wobble, envelope, express and warp on what they have no special answer for
    const r = await page.evaluate(async()=>{ const out = {}, tone = (q, hz)=>{ const o = audio.ctx.createOscillator(), g = audio.ctx.createGain(); o.frequency.value = hz||440; g.gain.value = 0.2; o.connect(g); g.connect(FAMILY[q.type]==='fx' ? q.inG : q.out); if(q.amp) q.amp.disconnect(); o.start(); return o; };
      for(const t of ['drums','theremin','crush','seq']){ await CLEAR(); const q = PUT(t, 0.2); await WT(100); tone(q); await WT(150); const a = await HEAR(q.an, 120), c = PUT('lfo', 0.55); c.arc = 0.8; c.angle = 0.6*TAU; applyParams(c); await WT(350); const b = await HEAR(q.an, 500);
        let miss = 0, n = 0; if(t==='drums') for(let i=0;i<30;i++){ await WT(15); const w = ringSwing(q); if(w){ n++; if(w.v > 0.001 || w.v < -0.83 || Math.abs(w.vd-0.8) > 0.02) miss++; } }
        destroyObject(c); await WT(250); const z = await HEAR(q.an, 120); out['lfo '+t] = { dry:+a.lo.toFixed(3), lo:+b.lo.toFixed(3), hi:+b.hi.toFixed(3), after:+z.lo.toFixed(3), miss, n }; }
      for(const t of ['harp','reverb']){ await CLEAR(); const q = PUT(t, 0.2); await WT(100); tone(q); const c = PUT('env', 0.55); await WT(400); const iv = setInterval(()=>kickFilterEnvs(audio.ctx.currentTime, 0.8, 0.12, q), 350), b = await HEAR(q.an, 700); clearInterval(iv); out['env '+t] = { lo:+b.lo.toFixed(3), hi:+b.hi.toFixed(3) }; }
      for(const t of ['osc','delay']){ await CLEAR(); const q = PUT(t, 0.2); await WT(100); tone(q, 400); const c = PUT('warp', 0.55); setOption(c, 2); await WT(400); const a = audio.ctx.createAnalyser(), b = new Float32Array(2048); q.an.connect(a); await WT(200); a.getFloatTimeDomainData(b); let z = 0; for(let i=1;i<2048;i++) if(b[i-1] < 0 && b[i] >= 0) z++; out['warp '+t] = Math.round(z*audio.ctx.sampleRate/2048); }
      await CLEAR(); { const q = PUT('drums', 0.2); await WT(100); tone(q); const c = PUT('xpress', 0.55); setOption(c, 2); c.angle = 0.95*TAU; c.arc = 0.5; applyParams(c); await WT(400); const b = await HEAR(q.an, 500); out['xpress drums'] = { lo:+b.lo.toFixed(3), hi:+b.hi.toFixed(3) }; }
      /* an envelope on a filter with only a loop going through it: on the beat */
      await CLEAR(); { const q = PUT('sampler', 0.85), f = PUT('filter', 0.5), e = PUT('env', 0.2); setOption(f, 0); f.angle = 0.3*TAU; applyParams(f); let n = 0; const s0 = envStrike; await WT(300); const p0 = f.biq && f.biq.frequency; if(p0) for(let i=0;i<70;i++){ await WT(18); n = Math.max(n, p0.value/filtCut(f)); } out.beat = { joined:e.hop===f.id, opens:+n.toFixed(2) }; }
      /* purple beside purple, with the sound out of its own reach */
      await CLEAR(); { const q = PUT('osc', 0.1, Math.PI), a = PUT('env', 0.1), b = PUT('lfo', 0.5); a.x = q.x+CTL_LINK()*0.9; b.x = a.x+CTL_LINK()*0.5; computePatch(); out.through = { far:dist(b, q) > CTL_LINK(), same:a.hop===q.id && b.hop===q.id }; }
      return out; });
    const L = ['drums','theremin','crush','seq'].map(t=>r['lfo '+t]);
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
      for(const t of ['filter','delay','reverb','sampler','drums','lfo']){ await CLEAR(); const m = PUT('marbles', 0.6, Math.PI), q = PUT(t, 0.2); await WT(t==='sampler' ? 900 : 300); const was = JSON.stringify([q.angle, q.arc, q.option, readout(q)]), undo = undoStack.length;
        balls.push({ x:q.x-R_BODY()*3, y:q.y+R_BODY()*0.4, vx:TABLE_R*1.1, vy:0, r:Math.max(4, 5*S), life:6, owner:m.id, born:performance.now()-1000, cool:{}, trail:[] });
        let most = 0, last = 0, t0 = 0; const s0 = performance.now(); while(performance.now()-s0 < 1500){ const w = q.type==='lfo' ? null : ringSwing(q), v = w ? Math.max(Math.abs(w.a), Math.abs(w.v), Math.abs(w.x)*20*(t==='delay')) : 0; if(q.jolt && !t0) t0 = performance.now(); if(v > 0.01) last = performance.now(); most = Math.max(most, v); await WT(10); }
        out[t] = { hit:!!t0, most:+most.toFixed(3), ms:t0 ? Math.round(last-t0) : 0, same:JSON.stringify([q.angle, q.arc, q.option, readout(q)])===was && undoStack.length===undo, rest:!ringSwing(q) }; }
      return out; });
    const S = ['filter','delay','reverb','sampler','drums'].map(t=>r[t]);
    check('a marble that bumps a block rocks one of its settings for about half a second and leaves it exactly as it was set, with nothing to undo', S.every(x=>x.hit && x.most > 0.02 && x.ms < 900 && x.same && x.rest) && r.lfo.hit && r.lfo.same, JSON.stringify(r));
  };

  await Promise.all([lane([matrix, edge, swing, plays]), lane([alone, works, knock])]);
  console.log(res.join('\n')); console.log('errors', errors);
  await browser.close(); process.exit(res.some(r=>r.startsWith('FAIL'))||errors.length?1:0);
})().catch(e=>{ console.error('CRASH',e); process.exit(2); });
