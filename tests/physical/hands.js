// hands, arms and heads over the table: what the camera loses when a person plays
const { open } = require('./rig.js'); const T=require('./scene.js');
(async()=>{ const { browser, page, errors, shot, save } = await open('wide'); await page.evaluate(z=>{ window.SZ=z; }, +(process.argv[2]||280)); await page.evaluate(T.PRE); await page.evaluate(()=>CLR()); await page.waitForTimeout(150); await shot();
  await page.evaluate(()=>{
    window.STANCE={ child:{ edge:'S', along:0, shoulderZ:+(window.SZ||280), gap:40 }, adult:{ edge:'S', along:0, shoulderZ:+(window.SZ||280), gap:40 } };   // a child standing at a 600 mm table; an adult on a sofa at a 450 mm table
    window.REACH=(p, st, tv, body, grip)=>{ const base=P3.player(p,st,tv,null), dir=P3.norm([base.shoulder[0]-body.pos[0], base.shoulder[1]-body.pos[1], 0]), hd=P3.hand(p,body,grip,dir), pl=P3.player(p,st,tv,hd.wrist); return { solids:[...hd.caps,...pl.caps], pl, hd }; };
    window.ONE=(tv,scr,x,y,kind='cube')=>{ const c=s2w(scr,CX,CY), id=markerId('osc',0), b = kind==='cube'?P3.cube(61,[id,null,null,null,null,null]):P3.truncOct(88,[id,null,null,null,null,null,null,null]); b.pos=[c[0]+x,c[1]+y,b.half]; b.spin=0.5; b.top=id; b.rr=0; return b; };
  });
  // H1: every grip, at three places, for a child and an adult: how much of the top marker can the camera see? (55 in, camera framing the TV)
  const h1 = await page.evaluate(()=>{ const tv=TVOF(55), scr=SCROF(tv), cm=CAMOF(scr, tv.W*1.04, [1920,1080]), R=TABLE_R*scr.k, out=[];
    for(const who of ['child','adult']) for(const grip of ['over','claw','side','corner']){ const row={ who, grip };
      for(const [nm,y] of [['near',-0.7],['centre',0],['far',0.7]]){ const b=ONE(tv,scr,0,y*R), r=REACH(P3.PEOPLE[who],STANCE[who],tv,b,grip); row[nm]=Math.round(P3.seen(b,cm.pos,r.solids)*100)+'%'+(r.pl.ok?'':' (out of reach)')+(r.pl.lean>20?' lean '+r.pl.lean+'°':''); } out.push(row); } return out; });
  console.log('H1 share of the marker the camera sees while the hand is on the body'); for(const r of h1) console.log(JSON.stringify(r));
  // H2: the same hands ray traced and put through the detector
  const h2 = await page.evaluate(()=>{ const tv=TVOF(55), scr=SCROF(tv), cm=CAMOF(scr, tv.W*1.04, [1920,1080]), Hm=P3.calibrate(cm,scr), R=TABLE_R*scr.k, out=[], pics={};
    for(const grip of ['over','claw','side','corner']) for(const [nm,y] of [['near',-0.6],['far',0.6]]){ const bodies=KITSCENE(scr,0).filter((b,i)=>i>0), b=ONE(tv,scr,60,y*R); bodies.push(b); const r=REACH(P3.PEOPLE.adult,STANCE.adult,tv,b,grip);
      const fr=P3.develop([P3.render({ tex:TEX, scr, tv, solids:[...bodies,...r.solids] },cm,{ lux:200 })],{ blur:0.8, noise:0.02 }), f=P3.detect(fr,Hm,scr);
      const others=bodies.filter(q=>q!==b), lost=others.filter(q=>!f.find(m=>m.id===q.top)).length;
      out.push({ grip, where:nm, analyticSeen:Math.round(P3.seen(b,cm.pos,r.solids)*100), heldBodyDecoded:!!f.find(m=>m.id===b.top && Math.hypot(m.X-b.pos[0],m.Y-b.pos[1])<40), othersLost:lost+'/'+others.length, lean:r.pl.lean });
      if((grip==='over'||grip==='side') && nm==='far') pics[grip]=PNG(fr); } return { out, pics }; });
  console.log('H2 ray traced, through the detector (adult, 55 in)'); for(const r of h2.out) console.log(JSON.stringify(r)); for(const k in h2.pics) save('cam_'+k+'.png', h2.pics[k]);
  // H3: a twelve-body patch. Reach for each body in turn with the kindest grip: how many of the others go blind, and how far must the player lean?
  const h3 = await page.evaluate(()=>{ const out=[];
    for(const d of [43,55,65,75]) for(const who of ['child','adult']) for(const edge of ['S']) for(const mode of ['main lens']){ const tv=TVOF(d), scr=SCROF(tv), c0=CAMOF(scr, tv.W*1.04, [1920,1080]);
      const cm = mode==='main lens' ? c0 : P3.camera([c0.pos[0],c0.pos[1],c0.pos[2]*2.07],[c0.pos[0],c0.pos[1],0],[0,1,0],35.5,1920,1080);
      const bodies=KITSCENE(scr,0), st=Object.assign({},STANCE[who],{ edge }); let hid=0, worst=0, self=0, far=0, unreach=0, headHits=0;
      for(const b of bodies){ const r=REACH(P3.PEOPLE[who],st,tv,b,'side'); if(!r.pl.ok){ unreach++; continue; } if(r.pl.lean>25) far++;
        if(P3.seen(b,cm.pos,r.solids)<0.8) self++; let n=0; for(const q of bodies) if(q!==b && P3.seen(q,cm.pos,r.solids)<0.8) n++; hid+=n; worst=Math.max(worst,n);
        const headOnly=r.pl.caps.filter(s=>s.kind==='ball'||s.alb===P3.ALB.sleeve&&s.r>90); for(const q of bodies) if(q!==b && P3.seen(q,cm.pos,headOnly)<0.8){ headHits++; break; } }
      const ok=bodies.length-unreach; out.push({ tv:d, who, seat:edge==='S'?'long side':'short side', camera:mode, camH:Math.round(cm.pos[2]), outOfReach:unreach+'/12', needLeanOver25:far, heldBodyHidden:self, othersHiddenPerReach: ok? +(hid/ok).toFixed(1) : null, worst, reachesWhereHeadOrBodyBlocks:headHits }); }
    return out; });
  console.log('H3 reaching into a twelve-body patch (side grip)'); for(const r of h3) console.log(JSON.stringify(r));
  // H4: how much of the disc a seated or standing player can reach from the middle of a long side, and from two opposite seats
  const h4 = await page.evaluate(()=>{ const out=[];
    for(const d of [32,43,50,55,65,75,85]){ const tv=TVOF(d), scr=SCROF(tv), c=s2w(scr,CX,CY), R=TABLE_R*scr.k-36, row={ tv:d, discMm:Math.round(2*R+72) };
      for(const who of ['child','adult']){ let n=0, easy=0, any=0, both=0; const p=P3.PEOPLE[who];
        for(let j=-12;j<=12;j++) for(let i=-12;i<=12;i++){ const x=i/12*R, y=j/12*R; if(Math.hypot(x,y)>R) continue; n++; const b={ pos:[c[0]+x,c[1]+y,30.5], h:61, foot:30.5 };
          const rs=REACH(p,STANCE[who],tv,b,'side'), rn=REACH(p,Object.assign({},STANCE[who],{ edge:'N' }),tv,b,'side');
          if(rs.pl.ok && rs.pl.lean<=14) easy++; if(rs.pl.ok && rs.pl.lean<=40) any++; if((rs.pl.ok&&rs.pl.lean<=40)||(rn.pl.ok&&rn.pl.lean<=40)) both++; }
        row[who]={ uprightPct:Math.round(100*easy/n), leaningPct:Math.round(100*any/n), twoOppositePct:Math.round(100*both/n) }; } out.push(row); } return out; });
  console.log('H4 share of the disc within reach from the middle of a long side'); for(const r of h4) console.log(JSON.stringify(r));
  if(errors.length) console.log('errors', errors.slice(0,3)); await browser.close(); })();
