// the first thing a player does: the four-dot calibration, with the table empty and with blocks left on it
const { open } = require('./rig.js');
(async()=>{ for(const withBlocks of [false,true]){ const { browser, page, errors, shot } = await open('wide');
    await page.evaluate(()=>{ CLR(); const tv=TVOF(55), scr=SCROF(tv), cm=CAMOF(scr, tv.W*1.04, [1280,720]); cam.w=1280; cam.h=720; cam.cv=document.createElement('canvas'); cam.cv.width=1280; cam.cv.height=720; cam.ctx=cam.cv.getContext('2d',{willReadFrequently:true}); cam.H=null;
      window.RC={ tv, scr, cm, truth:P3.calibrate(cm,scr), sc:{ tex:null, scr, tv, solids:[] } }; camCalibrate(); });
    let st=null, frames=0;
    for(let i=0;i<70;i++){ await page.waitForTimeout(90); await shot(); frames++;
      st = await page.evaluate(wb=>{ const { tv, scr, cm, sc }=RC, c=s2w(scr,CX,CY), R=TABLE_R*scr.k; sc.tex=TEX;
        sc.solids = wb ? [[0.3,0.4],[-0.5,-0.2],[0.1,-0.6]].map((p,i)=>{ const b=P3.cube(61,[markerId(['osc','filter','seq'][i],0),null,null,null,null,null]); b.pos=[c[0]+p[0]*R,c[1]+p[1]*R,30.5]; b.spin=i; return b; }) : [];
        const fr=P3.develop([P3.render(sc,cm,{ lux:200 })],{ blur:0.8, noise:0.02, seed:(Math.random()*1e9)|0 }); cam.video=P3.toCanvas(fr); camFrame(null);
        return { calibrating:!!cam.calib, step:cam.calib?cam.calib.step:null, haveH:!!cam.H }; }, withBlocks);
      if(!st.calibrating) break; }
    const res = await page.evaluate(()=>{ if(!cam.H) return { H:null }; const { scr, truth }=RC; let worst=0; for(const [u,v] of [[200,150],[1080,150],[640,360],[200,570],[1080,570]]){ const a=applyH(cam.H,u,v), b=applyH(truth,u,v); worst=Math.max(worst,Math.hypot(a.x-b.x,a.y-b.y)*scr.k); } return { worstErrorMm:+worst.toFixed(1) }; });
    console.log(JSON.stringify({ table: withBlocks?'three blocks left on it':'empty', framesFed:frames, finished:!st.calibrating, stuckAtDot:st.step, result:res, errors:errors.slice(0,2) })); await browser.close(); } })();
