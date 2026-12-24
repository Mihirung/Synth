// what each TV gives you: how big the disc is, how the drawn controls compare with a printed body, and what the camera has to do
const { open } = require('./rig.js'); const layout=process.argv[2]||'phone';
(async()=>{ const { browser, page } = await open(layout);
  const rows = await page.evaluate(()=>[32,43,50,55,65,75,85].map(d=>{ const tv=TVOF(d), scr=SCROF(tv), k=scr.k, R=TABLE_R*k, f=v=>+v.toFixed(0);
    const fit=pitch=>{ let n=0; const lim=R-36; for(let j=-20;j<=20;j++) for(let i=-20;i<=20;i++){ const x=(i+(j&1)/2)*pitch, y=j*pitch*0.866; if(Math.hypot(x,y)<=lim) n++; } return n; };
    const camH=(tv.W*1.04/2)/Math.tan(33*Math.PI/180), camD=(2*R*1.15*16/9/2)/Math.tan(33*Math.PI/180);
    return { tv:d, screen:f(tv.W)+'x'+f(tv.H), mmPerPx:+k.toFixed(2), S:+S.toFixed(2), disc:f(2*R), discOfTvHeight:+(2*R/tv.H).toFixed(2),
      body:f(R_BODY()*k), ring:[f(R_RING0()*k),f(R_RING1()*k)], arc:[f(R_ARC0()*k),f(R_ARC1()*k)], pads:[f(R_PAD0()*k),f(R_PAD1()*k)], label:+(9.5*S*k).toFixed(1),
      link:f(LINK()*k), ctl:f(CTL_LINK()*k), bump:f(R_BODY()*1.75*k), cubesAcross:+(2*R/61).toFixed(1), fitNow:fit(Math.max(88,2*R_ARC1()*k)), fitPhys:fit(134),
      camH_tv:f(camH), pxmm720_tv:+(1280/(tv.W*1.04)).toFixed(2), pxmm1080_tv:+(1920/(tv.W*1.04)).toFixed(2), parCube_tv:f(R*61/(camH-61)), parOct_tv:f(R*88/(camH-88)),
      camH_disc:f(camD), pxmm720_disc:+(720/(2*R*1.15)).toFixed(2), parCube_disc:f(R*61/(camD-61)), parOct_disc:f(R*88/(camD-88)) }; }));
  console.log('LAYOUT '+layout+' viewport '+(await page.evaluate(()=>innerWidth+'x'+innerHeight+' wide='+WIDE.matches)));
  for(const r of rows) console.log(JSON.stringify(r)); await browser.close(); })();
