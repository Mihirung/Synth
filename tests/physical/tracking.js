// the instrument's own tracking loop, fed ray traced camera frames on a controlled clock
const { open } = require('./rig.js'); const T=require('./scene.js');
(async()=>{ const { browser, page, errors, shot } = await open('wide'); await page.evaluate(T.PRE); await page.evaluate(()=>CLR()); await page.waitForTimeout(150); await shot();
  await page.evaluate(()=>{ const real=performance.now.bind(performance); window.CLK=real(); performance.now=()=>window.CLK;
    window.RIG=(d,res)=>{ const tv=TVOF(d), scr=SCROF(tv), cm=CAMOF(scr, tv.W*1.04, res), Hm=P3.calibrate(cm,scr); cam.w=res[0]; cam.h=res[1]; cam.cv=document.createElement('canvas'); cam.cv.width=res[0]; cam.cv.height=res[1]; cam.ctx=cam.cv.getContext('2d',{willReadFrequently:true}); cam.H=Hm; cam.calib=null; cam.refine=null; cam.lastRefine=CLK+1e9; cam.calibDone=CLK+1e9; cam.on=false; cam.markers.clear(); cam.lost.clear(); CLR(); return { tv, scr, cm, sc:{ tex:TEX, scr, tv, solids:[] } }; };
    window.FEED=(rig, solids, dt, o={})=>{ rig.sc.solids=solids; const fr=P3.develop(o.frames||[P3.render(rig.sc,rig.cm,{ lux:o.lux||200 })],{ blur:0.8, noise:o.noise??0.02, seed:(Math.random()*1e9)|0 }); cam.video=P3.toCanvas(fr); CLK+=dt; camFrame(null); };
    window.MK=(rig,type,face,x,y,spin)=>{ const c=s2w(rig.scr,CX,CY), id=markerId(type,face), b=P3.cube(61,[id,null,null,null,null,null]); b.pos=[c[0]+x,c[1]+y,30.5]; b.spin=spin; b.top=id; return b; };
  });
  // S1: put a block down and leave it alone. Does its value hold still?
  for(const [d,res] of [[55,[1280,720]],[65,[1920,1080]]]){ const r = await page.evaluate(([d,res])=>{ const rig=RIG(d,res), R=TABLE_R*rig.scr.k, a=MK(rig,'osc',0,R*0.5,0,2.0), b=MK(rig,'filter',0,-R*0.6,R*0.3,4.0), out={ tv:d, res:res[1]+'p' };
      FEED(rig,[a,b],33); const o=objects.find(q=>q.type==='osc'), f=objects.find(q=>q.type==='filter'); if(!o||!f) return { fail:'not spawned', n:objects.length };
      out.oscAngleAtPlacement=+o.angle.toFixed(3); out.filterCutoffAtPlacement=readout(f); const A=[], F=[], X=[]; let changes=0, last=o.angle;
      for(let i=0;i<45;i++){ FEED(rig,[a,b],33); A.push(o.angle); F.push(f.angle); X.push(o.x*rig.scr.k); if(o.angle!==last){ changes++; last=o.angle; } }
      const sd=v=>{ const m=v.reduce((s,x)=>s+x,0)/v.length; return Math.sqrt(v.reduce((s,x)=>s+(x-m)*(x-m),0)/v.length); };
      out.oscAngleAfter=+o.angle.toFixed(3); out.markerSays=+(((-2.0)%TAU+TAU)%TAU).toFixed(3); out.valueUpdatesIn45Frames=changes; out.angleJitterDeg=+(sd(A.slice(10))*180/Math.PI).toFixed(2); out.positionJitterMm=+sd(X.slice(10)).toFixed(2); out.filterCutoffAfter=readout(f); return out; }, [d,res]);
    console.log('S1', JSON.stringify(r)); }
  // S2: cover a programmed block (a hand, an arm, a leaning head) for a while, then uncover it
  const s2 = await page.evaluate(()=>{ const out=[]; for(const secs of [1.0, 3.0, 6.5]){ const rig=RIG(55,[1280,720]), R=TABLE_R*rig.scr.k, q=MK(rig,'seq',0,R*0.3,0,1.0), far=MK(rig,'filter',0,-R*0.6,0,0.3);
      FEED(rig,[q,far],33); FEED(rig,[q,far],33); const o=objects.find(x=>x.type==='seq'); if(!o){ out.push({ fail:1 }); continue; }
      o.arc=0.91; const st=o.bank?o.bank[0]:null; if(st){ st.forEach((s,i)=>{ s.on = i%3===0; s.deg = i%5; }); } const before=JSON.stringify(objectState(o)); let goneAt=null;
      for(let t=0;t<secs*1000;t+=100){ FEED(rig,[far],100); if(goneAt==null && !objects.includes(o)) goneAt=t+100; }
      FEED(rig,[q,far],33); FEED(rig,[q,far],33); const o2=objects.find(x=>x.type==='seq');
      out.push({ coveredFor:secs+' s', removedFromTheTableAfterMs:goneAt, cameBack:!!o2, sameObject:o2===o, patternAndLevelKept: !!o2 && JSON.stringify(Object.assign(objectState(o2),{ angle:0 }))===JSON.stringify(Object.assign(JSON.parse(before),{ angle:0 })) }); } return out; });
  for(const r of s2) console.log('S2', JSON.stringify(r));
  // S3: slide a block across the table at hand speed, in dim and in bright light (exposure 1/30 s and 1/120 s)
  const s3 = await page.evaluate(()=>{ const out=[]; for(const [speed,exp] of [[150,1/30],[400,1/30],[400,1/120],[800,1/120]]){ const rig=RIG(55,[1280,720]), R=TABLE_R*rig.scr.k, b=MK(rig,'filter',0,-150,0,0.3); let seenN=0, n=0, lag=0; FEED(rig,[b],33); FEED(rig,[b],33); const o=objects.find(x=>x.type==='filter'); if(!o){ out.push({fail:1}); continue; }
      for(let i=0;i<14;i++){ const x0=-150+speed*i/30, fr=[]; for(let s=0;s<5;s++){ b.pos=[s2w(rig.scr,CX,CY)[0]+x0+speed*exp*(s+0.5)/5, b.pos[1], 30.5]; rig.sc.solids=[b]; fr.push(P3.render(rig.sc,rig.cm,{ lux:200 })); }
        const before=cam.markers.get(b.top)?cam.markers.get(b.top).last:0; FEED(rig,[b],33,{ frames:fr }); n++; const e=cam.markers.get(b.top); if(e && e.last===CLK) seenN++; lag=Math.max(lag, Math.abs((o.x-CX)*rig.scr.k-(x0+speed/30))); }
      out.push({ slideMmPerS:speed, exposure:'1/'+Math.round(1/exp)+' s', framesTracked:seenN+'/'+n, worstLagMm:Math.round(lag), ghosted:!!o.ghost }); } return out; });
  for(const r of s3) console.log('S3', JSON.stringify(r));
  if(errors.length) console.log('errors', errors.slice(0,4)); await browser.close(); })();
