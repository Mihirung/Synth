// the camera's side of the table: can the phone read every body on each TV, how far off does height throw it, and what do light and motion do
const { open } = require('./rig.js'); const part=process.argv[2]||'A720';
const { PRE } = require('./scene.js');
(async()=>{ const { browser, page, errors, shot } = await open('wide'); await page.evaluate(PRE); await page.evaluate(()=>CLR()); await page.waitForTimeout(150); await shot();
  if(part==='A720' || part==='A1080'){ const res = part==='A720' ? [1280,720] : [1920,1080];
    for(const d of [32,43,50,55,65,75,85]){ const r = await page.evaluate(([d,res])=>{ const tv=TVOF(d), scr=SCROF(tv), cm=CAMOF(scr, tv.W*1.04, res), Hm=P3.calibrate(cm,scr), sc={ tex:TEX, scr, tv, solids:[] }, clean=[], rough=[];
        for(let k=0;k<3;k++){ sc.solids=KITSCENE(scr,k); const rr=[P3.render(sc,cm,{ lux:150 })]; clean.push(SCORE(P3.detect(P3.develop(rr,{ blur:0.7, noise:0.02, seed:k+1 }),Hm,scr),sc.solids,cm)); rough.push(SCORE(P3.detect(P3.develop(rr,{ blur:1.3, noise:0.05, seed:k+7 }),Hm,scr),sc.solids,cm)); }
        return { tv:d, res:res[1]+'p', pxPerMm:+(cm.fpx/cm.pos[2]).toFixed(2), camH:Math.round(cm.pos[2]), clean:AGG(clean), rough:AGG(rough) }; }, [d,res]);
      console.log(JSON.stringify(r)); } }
  if(part==='M'){   // motion: a body sliding or turning during one exposure, 55 in at 720p and 65 in at 720p and 1080p
    for(const [d,res] of [[55,[1280,720]],[65,[1280,720]],[65,[1920,1080]]]){ const r = await page.evaluate(([d,res])=>{ const tv=TVOF(d), scr=SCROF(tv), cm=CAMOF(scr, tv.W*1.04, res), Hm=P3.calibrate(cm,scr), sc={ tex:TEX, scr, tv, solids:[] }, out={ tv:d, res:res[1]+'p', slideMm:{}, turnDeg:{} };
        const run=(dx,da)=>{ const base=KITSCENE(scr,1), fr=[]; for(let s=0;s<6;s++){ const f=(s+0.5)/6-0.5; sc.solids=base.map((b,i)=>{ const c=Object.assign({},b); c.pos=[b.pos[0]+dx*f*Math.cos(i),b.pos[1]+dx*f*Math.sin(i),b.pos[2]]; c.spin=b.spin+da*f*Math.PI/180; return c; }); fr.push(P3.render(sc,cm,{ lux:150 })); }
          const S=SCORE(P3.detect(P3.develop(fr,{ blur:0.7, noise:0.02 }),Hm,scr),base,cm); return S.read+'/'+S.n; };
        for(const mm of [0,3,6,9,12,16,24]) out.slideMm[mm]=run(mm,0); for(const dg of [4,8,12,16,24,36]) out.turnDeg[dg]=run(0,dg); return out; }, [d,res]);
      console.log(JSON.stringify(r)); } }
  if(part==='L'){   // light: the markers are lit by the room, the screen by itself. A busy patch on screen, 55 in at 720p
    await page.evaluate(()=>{ CLR(); const T=['osc','filter','sampler','seq','delay','reverb','lfo','osc','sampler']; T.forEach((t,i)=>{ const a=i/T.length*TAU; spawn(t, CX+Math.cos(a)*TABLE_R*(0.3+0.4*(i%2)), CY+Math.sin(a)*TABLE_R*(0.3+0.4*(i%2))); }); computePatch(); }); await page.waitForTimeout(700); await shot();
    const r = await page.evaluate(()=>{ const tv=TVOF(55), scr=SCROF(tv), cm=CAMOF(scr, tv.W*1.04), Hm=P3.calibrate(cm,scr), sc={ tex:TEX, scr, tv, solids:[] }, out=[];
      for(const nits of [120,300]) for(const [lux,nz] of [[3,0.10],[10,0.07],[30,0.045],[80,0.03],[200,0.02],[600,0.012]]){ const L=[]; let lum=0;
        for(let k=0;k<2;k++){ sc.solids=KITSCENE(scr,k); const fr=P3.develop([P3.render(sc,cm,{ lux, nits })],{ blur:0.8, noise:nz, seed:k+3 }); L.push(SCORE(P3.detect(fr,Hm,scr),sc.solids,cm)); lum=Math.round(255*Math.pow(Math.min(1,0.78*lux/Math.PI/fr.white),1/2.2)); }
        const a=AGG(L); out.push({ tvNits:nits, roomLux:lux, markerWhite8bit:lum, read:a.read, stray:a.stray }); } return out; });
    for(const x of r) console.log(JSON.stringify(x)); }
  if(part==='T'){   // touching: two bodies pushed together, which is the hardlink gesture. Do both still read, and does the instrument call it a bump?
    const r = await page.evaluate(()=>{ const out=[]; for(const d of [43,55,65,75]){ const tv=TVOF(d), scr=SCROF(tv), cm=CAMOF(scr, tv.W*1.04, d>=65?[1920,1080]:[1280,720]), Hm=P3.calibrate(cm,scr), c=s2w(scr,CX,CY), R=TABLE_R*scr.k;
        const mk=(kind,x,y,spin,t)=>{ const id=markerId(t,0); const b = kind==='cube'?P3.cube(61,[id,null,null,null,null,null]) : P3.truncOct(88,[id,null,null,null,null,null,null,null]); b.pos=[c[0]+x,c[1]+y,b.half]; b.spin=spin; b.top=id; b.rr=0; return b; };
        const pairs=[ ['cube+cube flush, centre', mk('cube',-30.5,0,0,'osc'), mk('cube',30.5,0,0,'filter')], ['cube+cube flush, half way out', mk('cube',R*0.5-30.5,0,0,'osc'), mk('cube',R*0.5+30.5,0,0,'filter')], ['cube+cube corner to face', mk('cube',-30.5,0,0,'osc'), mk('cube',43.2+0.5,0,Math.PI/4,'filter')], ['cube+octahedron', mk('cube',-30.5,0,0,'osc'), mk('oct',50.8,0,0.3,'key')] ];
        for(const [name,a,b] of pairs){ const sc={ tex:TEX, scr, tv, solids:[a,b] }, f=P3.detect(P3.develop([P3.render(sc,cm,{ lux:150 })],{ blur:0.8, noise:0.02 }),Hm,scr), ma=f.find(m=>m.id===a.top), mb=f.find(m=>m.id===b.top);
          out.push({ tv:d, pair:name, bothRead:!!(ma&&mb), centresMm:+Math.hypot(a.pos[0]-b.pos[0],a.pos[1]-b.pos[1]).toFixed(0), onScreenPx: ma&&mb ? +Math.hypot(ma.sx-mb.sx,ma.sy-mb.sy).toFixed(0) : null, bumpThresholdPx:+(R_BODY()*1.75).toFixed(0), linkPx:Math.round(LINK()), ctlPx:Math.round(CTL_LINK()) }); } } return out; });
    for(const x of r) console.log(JSON.stringify(x)); }
  if(errors.length) console.log('errors', errors.slice(0,3)); await browser.close(); })();
