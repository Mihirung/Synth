// the player's eyes: with a printed body standing on the screen, how much of that object's drawn controls can be seen?
const { open } = require('./rig.js'); const T=require('./scene.js'); const layout=process.argv[2]||'wide';
(async()=>{ const { browser, page, errors, shot, save } = await open(layout); await page.evaluate(T.PRE); await page.evaluate(()=>CLR()); await page.waitForTimeout(150); await shot();
  const rows = await page.evaluate(()=>{ const out=[];
    for(const d of [32,43,50,55,65,75,85]){ const tv=TVOF(d), scr=SCROF(tv), k=scr.k, cm=CAMOF(scr, tv.W*1.04, [1920,1080]), bodies=KITSCENE(scr,0).filter(b=>b.name==='cube'), eyeS=[0,-(tv.H/2+52+105)+60,400], eyeN=[0,(tv.H/2+52+105)-60,400];
      const acc={ ringS:0, arcS:0, labelS:0, ringN:0, arcN:0, labelN:0, ringTop:0, arcTop:0 }; let n=0;
      for(const b of bodies){ const Hc=cm.pos[2], f=Hc/(Hc-b.h), px=cm.pos[0]+(b.pos[0]-cm.pos[0])*f, py=cm.pos[1]+(b.pos[1]-cm.pos[1])*f;      // where the instrument draws it: pushed outward by the body's height
        const pts=(r0,a0,span,m)=>{ const P=[]; for(let i=0;i<m;i++){ const a=a0+span*i/(m-1||1); P.push([px+Math.cos(a)*r0*k, py-Math.sin(a)*r0*k, 0.2]); } return P; };
        const ring=pts((R_RING0()+R_RING1())/2,0,TAU*23/24,24), arc=pts((R_ARC0()+R_ARC1())/2,ARC_START,ARC_SPAN,24), label=[[px-30*S*k,py-66*S*k,0.2],[px+30*S*k,py-66*S*k,0.2],[px,py-80*S*k,0.2],[px-30*S*k,py-80*S*k,0.2],[px+30*S*k,py-80*S*k,0.2]];
        const vis=(P,eye)=>P.filter(p=>P3.clear(p,eye,bodies)).length/P.length, top=[b.pos[0],b.pos[1],3000];
        acc.ringS+=vis(ring,eyeS); acc.arcS+=vis(arc,eyeS); acc.labelS+=vis(label,eyeS); acc.ringN+=vis(ring,eyeN); acc.arcN+=vis(arc,eyeN); acc.labelN+=vis(label,eyeN);
        acc.ringTop+=ring.filter(p=>P3.clear(p,[p[0],p[1],3000],bodies)).length/ring.length; acc.arcTop+=arc.filter(p=>P3.clear(p,[p[0],p[1],3000],bodies)).length/arc.length; n++; }
      const pc=v=>Math.round(100*v/n); out.push({ tv:d, ringMm:[Math.round(R_RING0()*k),Math.round(R_RING1()*k)], arcMm:[Math.round(R_ARC0()*k),Math.round(R_ARC1()*k)], notUnderTheBody:{ ring:pc(acc.ringTop), arc:pc(acc.arcTop) }, nearPlayerSees:{ ring:pc(acc.ringS), arc:pc(acc.arcS), label:pc(acc.labelS) }, farPlayerSees:{ ring:pc(acc.ringN), arc:pc(acc.arcN), label:pc(acc.labelN) } }); }
    return out; });
  console.log('EYE layout '+layout); for(const r of rows) console.log(JSON.stringify(r));
  // a pinch on the level arc beside a cube: fingers cannot go inside the cube, hand tracking is a few mm out, and a hovering hand reads further from the centre than it is
  const pin = await page.evaluate(()=>{ const out=[]; let seed=7; const rnd=()=>{ seed=(seed*1664525+1013904223)>>>0; return seed/4294967296; }, gauss=()=>Math.sqrt(-2*Math.log(rnd()+1e-12))*Math.cos(6.2831853*rnd());
    for(const d of [43,55,65,75,85]){ const tv=TVOF(d), scr=SCROF(tv), k=scr.k, Hc=(tv.W*1.04/2)/Math.tan(33*Math.PI/180), R=TABLE_R*k, arcMid=(R_ARC0()+R_ARC1())/2*k, aim=Math.max(arcMid, 43+9), row={ tv:d, arcMm:[Math.round(R_ARC0()*k),Math.round(R_ARC1()*k)], fingersCanReachTheArc: aim<=R_ARC1()*k+6*k };
      for(const [nm,dist] of [['middle',0.25],['rim',0.85]]){ let hit=0, n=4000; for(let i=0;i<n;i++){ const a=rnd()*TAU, ox=R*dist, bias=50*(ox)/(Hc-50), px=Math.cos(a)*aim+gauss()*7+bias*(1+Math.cos(a)*aim/ox), py=Math.sin(a)*aim+gauss()*7, r=Math.hypot(px,py)/k; if(r>R_RING1() && r<=R_ARC1()+6) hit++; } row[nm]=Math.round(100*hit/n)+'%'; }
      out.push(row); } return out; });
  console.log('PINCH on the level arc, layout '+layout); for(const r of pin) console.log(JSON.stringify(r));
  // a picture: seven bodies on a 55 in table, drawn where the camera says they are, seen from a standing child's eyes and from the phone
  await page.evaluate(()=>{ CLR(); const tv=TVOF(55), scr=SCROF(tv), cm=CAMOF(scr, tv.W*1.04, [1920,1080]), Hm=P3.calibrate(cm,scr), c=s2w(scr,CX,CY), R=TABLE_R*scr.k-40;
    const spec=[['osc',0,0],['filter',0.5,0.4],['sampler',0.55,2.5],['seq',0.8,3.9],['delay',0.85,5.4],['lfo',0.45,4.8],['reverb',0.9,1.5]]; window.FIG={ tv, scr, cm, bodies:spec.map((s,i)=>{ const id=markerId(s[0],0), b=P3.cube(61,[id,null,markerId(s[0],2),markerId(s[0],3),markerId(s[0],1),markerId(s[0],2)]); b.pos=[c[0]+Math.cos(s[2])*R*s[1],c[1]+Math.sin(s[2])*R*s[1],30.5]; b.spin=i*0.9; b.top=id; b.type=s[0]; return b; }) };
    const fr=P3.develop([P3.render({ tex:TEX, scr, tv, solids:FIG.bodies },cm,{ lux:200 })],{ blur:0.8, noise:0.02 }), f=P3.detect(fr,Hm,scr);
    for(const m of f){ const mt=markerType(m.id); if(!mt) continue; const o=spawn(mt.type,m.sx,m.sy); o.angle=((-m.ang)%TAU+TAU)%TAU; o.arc=0.7; applyParams(o); } computePatch(); });
  await page.waitForTimeout(900); await shot();
  const pics = await page.evaluate(()=>{ const { tv, scr, cm, bodies }=FIG, P=P3.PEOPLE.child, st={ edge:'S', along:120, shoulderZ:280, gap:40 }, pl=P3.player(P,st,tv,null);
    const eye=P3.camera([pl.eye[0]-120,pl.eye[1]-40,pl.eye[2]+40],[0,-40,0],[0,0,1],62,1280,720), sc={ tex:TEX, scr, tv, solids:bodies };
    const a=PNG(P3.develop([P3.render(sc,eye,{ lux:200, nits:300 })],{ blur:0.5, noise:0.004, aeTarget:0.07 }));
    const far=bodies[4], r=(()=>{ const base=P3.player(P3.PEOPLE.adult,{ edge:'S', along:0, shoulderZ:280, gap:40 },tv,null), dir=P3.norm([base.shoulder[0]-far.pos[0],base.shoulder[1]-far.pos[1],0]), hd=P3.hand(P3.PEOPLE.adult,far,'over',dir), p2=P3.player(P3.PEOPLE.adult,{ edge:'S', along:0, shoulderZ:280, gap:40 },tv,hd.wrist); return [...hd.caps,...p2.caps]; })();
    const b=PNG(P3.develop([P3.render({ tex:TEX, scr, tv, solids:[...bodies,...r] },CAMOF(scr, tv.W*1.04, [1280,720]),{ lux:200 })],{ blur:0.8, noise:0.02 }));
    const ov=P3.camera([tv.W*0.95,-tv.H*1.5,900],[0,0,120],[0,0,1],50,1280,720), c=PNG(P3.develop([P3.render({ tex:TEX, scr, tv, solids:[...bodies,...r] },ov,{ lux:200, nits:300 })],{ blur:0.5, noise:0.004, aeTarget:0.09 }));
    return { a, b, c }; });
  save('fig_eye_'+layout+'.png', pics.a); save('fig_cam_'+layout+'.png', pics.b); save('fig_over_'+layout+'.png', pics.c);
  if(errors.length) console.log('errors', errors.slice(0,4)); await browser.close(); })();
