// A 3D model of the physical table, for play-testing with a body rather than a mouse.
// Units mm. The screen is the plane z=0 centred on the origin; x runs along its long side (a player at the bottom edge has +x on their right),
// +y runs away from that player, z is up. Screen CSS px (sx,sy) map to X=(sx-wcss/2)*k, Y=-(sy-hcss/2)*k.
window.P3 = (()=>{
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
      dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
      len=a=>Math.hypot(a[0],a[1],a[2]), norm=a=>mul(a,1/(len(a)||1)), lerp=(a,b,t)=>add(mul(a,1-t),mul(b,t));
const MK={ D:52, centre:0.11, headR:0.38, headDot:0.06, bitR:0.24, bitDot:0.045 };
const ALB={ field:0.78, ink:0.05, resin:0.70, skin:0.42, sleeve:0.20, hair:0.10 };

/* ---------- camera ---------- */
function camera(pos, target, upHint, hfovDeg, w, h){ const f=norm(sub(target,pos)), r=norm(cross(f,upHint)), u=cross(r,f); return { pos, f, r, u, w, h, fpx:(w/2)/Math.tan(hfovDeg*Math.PI/360) }; }
function project(c, P){ const d=sub(P,c.pos), z=dot(d,c.f); return { x:dot(d,c.r)/z*c.fpx+c.w/2, y:-dot(d,c.u)/z*c.fpx+c.h/2, z }; }

/* ---------- bodies: convex polyhedra with a marker on chosen faces ---------- */
function mkBody(planes, o){ return Object.assign({ kind:'poly', planes, pos:[0,0,0], spin:0, rad:Math.max(...planes.map(p=>p.d))*1.75 }, o); }
function frameFor(n){ let u = Math.abs(n[2])>0.9 ? [1,0,0] : norm(cross([0,0,1],n)); const v=cross(n,u); return { u, v }; }
function cube(a=61, ids){ const h=a/2, N=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]];
  return mkBody(N.map((n,i)=>Object.assign({ n, d:h, id: ids ? ids[i] : null }, frameFor(n))), { h:a, half:h, foot:h, name:'cube' }); }
function puck(dia=72, t=17, id){ const P=[{ n:[0,0,1], d:t/2, id, u:[1,0,0], v:[0,1,0] },{ n:[0,0,-1], d:t/2, id:null, u:[1,0,0], v:[0,-1,0] }];
  for(let i=0;i<28;i++){ const a=i/28*2*Math.PI; P.push({ n:[Math.cos(a),Math.sin(a),0], d:dia/2*Math.cos(Math.PI/28), id:null }); }
  return mkBody(P, { h:t, half:t/2, foot:dia/2, name:'puck', rad:dia*0.6 }); }
function truncOct(across=88, ids){ const sc=across/(2*Math.sqrt(3)), P=[];           // rests on a hexagon, the opposite hexagon up
  const up=norm([1,1,1]), ax=norm(cross(up,[0,0,1])), ang=Math.acos(up[2]);
  const rot=v=>{ const c=Math.cos(ang), s=Math.sin(ang); return add(add(mul(v,c),mul(cross(ax,v),s)),mul(ax,dot(ax,v)*(1-c))); };
  let k=0; for(const sx of [1,-1]) for(const sy of [1,-1]) for(const sz of [1,-1]){ const n=rot(norm([sx,sy,sz])); P.push(Object.assign({ n, d:across/2, id: ids ? ids[k] : null }, frameFor(n))); k++; }
  for(const n0 of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]) P.push({ n:rot(n0), d:2*sc, id:null });
  return mkBody(P, { h:across, half:across/2, foot:across*0.36, name:'truncated octahedron', rad:across*0.66 }); }
function markerAlbedo(p, q, id){          // seen from outside, u to the right and v up: the head dot on +u, bits clockwise as on the printed sheet
  const D=MK.D, r=Math.hypot(p,q); if(r>D/2) return ALB.ink; if(r<MK.centre*D) return ALB.ink;
  if(Math.hypot(p-MK.headR*D,q)<MK.headDot*D) return ALB.ink;
  for(let s=0;s<8;s++) if((id>>s)&1){ const a=-s*Math.PI/4; if(Math.hypot(p-Math.cos(a)*MK.bitR*D, q-Math.sin(a)*MK.bitR*D)<MK.bitDot*D) return ALB.ink; }
  return ALB.field; }

/* ---------- people: capsules and spheres ---------- */
const PEOPLE={ child:{ name:'child, 8 years, 128 cm', stature:1280, upper:200, fore:165, hand:140, rUpper:30, rFore:24, shoulderHalf:140, headR:82, trunk:370, torsoR:105 },
               adult:{ name:'adult, 175 cm', stature:1750, upper:300, fore:250, hand:185, rUpper:42, rFore:33, shoulderHalf:190, headR:96, trunk:500, torsoR:150 } };
const cap=(a,b,r,alb=ALB.skin)=>({ kind:'cap', a, b, r, alb }), ball=(c,r,alb=ALB.skin)=>({ kind:'ball', c, r, alb });
function finger(K, T, r, bulge, amt){ const P1=add(lerp(K,T,0.4),mul(bulge,amt)), P2=add(lerp(K,T,0.75),mul(bulge,amt*0.8)); return [cap(K,P1,r),cap(P1,P2,r*0.95),cap(P2,T,r*0.9)]; }
/* a right hand on a body. dir: unit horizontal vector from the body to the player. Returns capsules and the wrist. */
function hand(p, body, grip, dir){ const L=p.hand, rf=0.045*L, c=body.pos, h=body.h, hw=body.foot, up=[0,0,1], side=norm(cross(dir,up)), th=mul(side,-1);   // side: the player's right as they face the table; the thumb of a right hand lies to the left
  const out=[]; let wrist, pc;
  const palm=(W,mcps,r)=>{ for(const m of mcps) out.push(cap(W,m,r)); out.push(cap(W,lerp(W,mcps[1],0.6),r*1.5)); };
  const lat=i=>(i-1.5)*0.2*L*0.45/0.3*0.3;                                       // knuckle spacing across the palm (about 0.2 of the palm width each)
  if(grip==='over'){                                                           // jar lid: the palm lies on the top face, fingers down the far side, thumb down the near side
    pc=add(c,[0,0,h/2+0.10*L]); wrist=add(pc,add(mul(dir,0.40*L),[0,0,0.06*L]));
    const mc=[0,1,2,3].map(i=>add(pc,add(mul(dir,-0.15*L),mul(side,lat(i))))); palm(wrist,mc,0.075*L);
    mc.forEach((m,i)=>out.push(...finger(m, add(c,add(mul(dir,-(hw+rf)),add(mul(side,lat(i)*0.8),[0,0,h/2-0.28*L]))), rf, add(mul(dir,-1),up), 0.06*L)));
    out.push(...finger(add(wrist,mul(th,0.2*L)), add(c,add(mul(th,hw+rf),add(mul(dir,0.1*hw),[0,0,h/2-0.2*L]))), rf*1.2, add(th,up), 0.05*L));
  } else if(grip==='claw'){                                                    // fingertips on the side faces near the top, the palm arched above
    pc=add(c,add(mul(dir,0.10*L),[0,0,h/2+0.34*L])); wrist=add(pc,add(mul(dir,0.36*L),[0,0,0.10*L]));
    const mc=[0,1,2,3].map(i=>add(pc,add(mul(dir,-0.16*L),mul(side,lat(i))))); palm(wrist,mc,0.075*L);
    mc.forEach((m,i)=>out.push(...finger(m, add(c,add(mul(dir,-(hw+rf*0.6)),add(mul(side,lat(i)*0.7),[0,0,h/2-10]))), rf, add(mul(dir,-1),mul(up,0.3)), 0.10*L)));
    out.push(...finger(add(wrist,mul(th,0.18*L)), add(c,add(mul(dir,hw+rf*0.6),add(mul(th,0.25*hw),[0,0,h/2-10]))), rf*1.2, th, 0.08*L));
  } else if(grip==='side'){                                                    // as a mug is held: the palm stands against the near face, fingers round one side, thumb round the other
    const z0=Math.max(0.24*L, h*0.5)-h/2; pc=add(c,add(mul(dir,hw+0.13*L),[0,0,z0])); wrist=add(pc,add(mul(dir,0.42*L),[0,0,0.05*L]));
    const mc=[0,1,2,3].map(i=>add(pc,add(mul(dir,-0.05*L),add(mul(side,hw*0.55),[0,0,(1.5-i)*0.09*L])))); palm(wrist,mc,0.07*L);
    mc.forEach((m,i)=>out.push(...finger(m, add(c,add(mul(side,hw+rf),add(mul(dir,-0.35*hw),[0,0,z0+(1.5-i)*0.09*L]))), rf, side, 0.05*L)));
    out.push(...finger(add(pc,add(mul(th,hw*0.35),[0,0,0.12*L])), add(c,add(mul(th,hw+rf),add(mul(dir,-0.1*hw),[0,0,z0+0.10*L]))), rf*1.2, th, 0.04*L));
  } else {                                                                     // 'corner': one fingertip pushes a corner round, the hand low and outside the footprint
    const cdir=norm(add(dir,side)), tip=add(c,add(mul(cdir,hw*1.42+rf),[0,0,-h/2+Math.min(h*0.5,30)]));
    pc=add(tip,add(mul(dir,0.52*L),[0,0,0.10*L])); wrist=add(pc,add(mul(dir,0.40*L),[0,0,0.04*L]));
    const mc=[0,1,2,3].map(i=>add(pc,add(mul(dir,-0.16*L),mul(side,lat(i))))); palm(wrist,mc,0.075*L);
    out.push(...finger(mc[0], tip, rf, up, 0.04*L));
    for(let i=1;i<4;i++) out.push(...finger(mc[i], add(pc,add(mul(side,lat(i)),[0,0,-0.10*L])), rf, mul(dir,-1), 0.12*L));
    out.push(...finger(add(wrist,mul(th,0.18*L)), add(pc,add(mul(th,0.25*L),mul(dir,-0.1*L))), rf*1.2, th, 0.03*L));
  }
  return { caps:out, wrist, palm:pc }; }
/* a player. stance: {edge:'S'|'N'|'E'|'W', along, shoulderZ, eyeZ, gap}; reaches target wrist W with the right arm, leaning if needed. */
function player(p, st, tv, W){ const e=st.edge, hx=tv.W/2+tv.bezel+st.gap, hy=tv.H/2+tv.bezel+st.gap;
  const face = e==='S'?[0,1,0] : e==='N'?[0,-1,0] : e==='W'?[1,0,0] : [-1,0,0], right=norm(cross(face,[0,0,1]));
  const hip = e==='S'?[st.along,-hy-p.torsoR,st.shoulderZ-p.trunk] : e==='N'?[st.along,hy+p.torsoR,st.shoulderZ-p.trunk] : e==='W'?[-hx-p.torsoR,st.along,st.shoulderZ-p.trunk] : [hx+p.torsoR,st.along,st.shoulderZ-p.trunk];
  const reach=p.upper+p.fore; let lean=0, neck, sh;
  for(lean=0; lean<=60; lean+=2){ const a=lean*Math.PI/180; neck=add(hip,add(mul(face,Math.sin(a)*p.trunk),[0,0,Math.cos(a)*p.trunk])); sh=add(neck,mul(right,p.shoulderHalf)); if(!W || len(sub(W,sh))<=reach*0.97) break; }
  const out=[cap(hip,neck,p.torsoR,ALB.sleeve)], a=lean*Math.PI/180;
  const head=add(neck,add(mul(face,Math.sin(a)*(p.headR+50)+40),[0,0,Math.cos(a)*(p.headR+50)])); out.push(ball(head,p.headR,ALB.hair));
  const eye=add(head,add(mul(face,p.headR*0.85),[0,0,p.headR*0.2]));
  let elbow=null, ok=true;
  if(W){ const d=Math.min(len(sub(W,sh)),reach*0.999), w=norm(sub(W,sh)), x=(p.upper*p.upper-p.fore*p.fore+d*d)/(2*d), rho=Math.sqrt(Math.max(0,p.upper*p.upper-x*x));
    let n=add([0,0,-0.8],mul(right,0.6)); n=norm(sub(n,mul(w,dot(n,w)))); elbow=add(sh,add(mul(w,x),mul(n,rho))); if(elbow[2]<p.rFore+2) elbow[2]=p.rFore+2;
    ok = len(sub(W,sh))<=reach*0.99; out.push(cap(sh,elbow,p.rUpper,ALB.sleeve), cap(elbow,W,p.rFore,ALB.skin)); }
  return { caps:out, lean, ok, eye, head, shoulder:sh, face }; }

/* ---------- rays ---------- */
function hitCap(o,d,c){ const ba=sub(c.b,c.a), oa=sub(o,c.a), baba=dot(ba,ba), bard=dot(ba,d), baoa=dot(ba,oa), rdoa=dot(d,oa), oaoa=dot(oa,oa), dd=dot(d,d);
  const A=baba*dd-bard*bard, B=baba*rdoa-baoa*bard, C=baba*oaoa-baoa*baoa-c.r*c.r*baba; let h=B*B-A*C;
  if(h>=0 && A>1e-9){ const t=(-B-Math.sqrt(h))/A, y=baoa+t*bard; if(y>0&&y<baba) return t;
    const oc = y<=0 ? oa : sub(o,c.b), b2=dot(d,oc), c2=dot(oc,oc)-c.r*c.r; h=b2*b2-dd*c2; if(h>0) return (-b2-Math.sqrt(h))/dd; }
  return Infinity; }
function hitBall(o,d,s){ const oc=sub(o,s.c), b=dot(d,oc), c=dot(oc,oc)-s.r*s.r, dd=dot(d,d), h=b*b-dd*c; return h>0 ? (-b-Math.sqrt(h))/dd : Infinity; }
function hitPoly(o,d,b,res){ const cs=Math.cos(-b.spin), sn=Math.sin(-b.spin), ox=o[0]-b.pos[0], oy=o[1]-b.pos[1], oz=o[2]-b.pos[2];
  const lo=[ox*cs-oy*sn, ox*sn+oy*cs, oz], ld=[d[0]*cs-d[1]*sn, d[0]*sn+d[1]*cs, d[2]]; let t0=-Infinity, t1=Infinity, face=-1;
  for(let i=0;i<b.planes.length;i++){ const p=b.planes[i], den=dot(p.n,ld), dist=p.d-dot(p.n,lo);
    if(Math.abs(den)<1e-12){ if(dist<0) return Infinity; continue; } const t=dist/den; if(den<0){ if(t>t0){ t0=t; face=i; } } else if(t<t1) t1=t; if(t0>t1) return Infinity; }
  if(t0<=0) return Infinity; if(res){ res.face=face; res.lp=add(lo,mul(ld,t0)); } return t0; }
/* is the straight line from A to B clear of every person part and body (other than skip)? */
function inPoly(A,b){ const cs=Math.cos(-b.spin), sn=Math.sin(-b.spin), ox=A[0]-b.pos[0], oy=A[1]-b.pos[1], lo=[ox*cs-oy*sn, ox*sn+oy*cs, A[2]-b.pos[2]]; for(const p of b.planes) if(dot(p.n,lo)>p.d) return false; return true; }
function clear(A, B, solids, skip){ const d=sub(B,A); for(const s of solids){ if(s===skip) continue; if(s.kind==='poly' && inPoly(A,s)) return false; const t = s.kind==='cap'?hitCap(A,d,s) : s.kind==='ball'?hitBall(A,d,s) : hitPoly(A,d,s); if(t>1e-4 && t<0.999) return false; } return true; }
/* the share of a body's top marker that a viewpoint can see */
function seen(body, eye, solids){ const z=body.pos[2]+body.half, R=MK.D/2; let n=0, k=0;
  for(let i=0;i<25;i++){ const r=i?R*Math.sqrt(((i-1)%3+1)/3):0, a=i*2.39996; k++; if(clear([body.pos[0]+r*Math.cos(a),body.pos[1]+r*Math.sin(a),z+0.5], eye, solids, body)) n++; } return n/k; }

/* ---------- renderer: the screen glows, everything else is lit by the room ---------- */
const lin=new Float32Array(256); for(let i=0;i<256;i++){ const c=i/255; lin[i]=c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4); }
function render(sc, cm, o={}){ const ss=o.ss||2, w=cm.w*ss, h=cm.h*ss, n=w*h, col=new Float32Array(n*3), dep=new Float32Array(n).fill(1e9);
  const E=(o.lux??150)/Math.PI, nits=o.nits??250, tex=sc.tex, s=sc.scr, light=norm(o.light||[0.25,0.3,0.92]), fp=cm.fpx*ss, cx=w/2, cy=h/2, P=cm.pos;
  const ray=(x,y)=>{ const a=(x+0.5-cx)/fp, b=(y+0.5-cy)/fp; return [cm.f[0]+a*cm.r[0]-b*cm.u[0], cm.f[1]+a*cm.r[1]-b*cm.u[1], cm.f[2]+a*cm.r[2]-b*cm.u[2]]; };
  const pw=s.wcss*s.k/2, ph=s.hcss*s.k/2, tvw=sc.tv.W/2, tvh=sc.tv.H/2, bz=sc.tv.bezel, refl=o.gloss??0.04;
  const key=[w,h,cm.pos,cm.f,cm.fpx,E,nits,s.k,tex&&tex.stamp].join();
  if(sc.bg && sc.bg.key===key){ col.set(sc.bg.col); dep.set(sc.bg.dep); } else { 
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const d=ray(x,y), i=(y*w+x)*3; if(d[2]>=-1e-6){ col[i]=col[i+1]=col[i+2]=E*0.3; continue; }
    const t=-P[2]/d[2], X=P[0]+t*d[0], Y=P[1]+t*d[1]; dep[y*w+x]=t;
    if(Math.abs(X)<Math.min(pw,tvw) && Math.abs(Y)<Math.min(ph,tvh) && tex){ /* the picture, cropped by the panel if the TV is set to zoom */ const tx=Math.min(tex.w-1,((X+pw)/(2*pw)*tex.w)|0), ty=Math.min(tex.h-1,((ph-Y)/(2*ph)*tex.h)|0), j=(ty*tex.w+tx)*4;
      col[i]=lin[tex.d[j]]*nits+refl*E; col[i+1]=lin[tex.d[j+1]]*nits+refl*E; col[i+2]=lin[tex.d[j+2]]*nits+refl*E; }
    else if(Math.abs(X)<tvw && Math.abs(Y)<tvh){ col[i]=col[i+1]=col[i+2]=0.3+refl*E; }
    else if(Math.abs(X)<tvw+bz && Math.abs(Y)<tvh+bz){ col[i]=col[i+1]=col[i+2]=E*0.04; }
    else { col[i]=E*0.30; col[i+1]=E*0.24; col[i+2]=E*0.18; } }
  sc.bg={ key, col:col.slice(), dep:dep.slice() }; }
  const res={};
  for(const q of sc.solids){ const c = q.kind==='cap'?lerp(q.a,q.b,0.5) : q.kind==='ball'?q.c : q.pos, R = q.kind==='cap'?len(sub(q.a,q.b))/2+q.r : q.kind==='ball'?q.r : q.rad;
    const pj=project(cm,c); if(pj.z<=R*0.5){ continue; } const pr=fp*R/Math.max(1,pj.z-R)*1.15, px=pj.x*ss, py=pj.y*ss;
    const x0=Math.max(0,Math.floor(px-pr)), x1=Math.min(w-1,Math.ceil(px+pr)), y0=Math.max(0,Math.floor(py-pr)), y1=Math.min(h-1,Math.ceil(py+pr));
    for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++){ const d=ray(x,y); let t, alb, nrm;
      if(q.kind==='poly'){ t=hitPoly(P,d,q,res); if(!(t<dep[y*w+x])) continue; const f=q.planes[res.face]; const cs=Math.cos(q.spin), sn=Math.sin(q.spin); nrm=[f.n[0]*cs-f.n[1]*sn, f.n[0]*sn+f.n[1]*cs, f.n[2]];
        if(f.id!=null){ const lp=res.lp, c0=mul(f.n,f.d), rel=sub(lp,c0); alb=markerAlbedo(dot(rel,f.u),dot(rel,f.v),f.id); } else alb=ALB.resin; }
      else { t = q.kind==='cap'?hitCap(P,d,q):hitBall(P,d,q); if(!(t<dep[y*w+x])) continue; const hp=add(P,mul(d,t)); alb=q.alb;
        if(q.kind==='ball') nrm=norm(sub(hp,q.c)); else { const ba=sub(q.b,q.a), tt=Math.max(0,Math.min(1,dot(sub(hp,q.a),ba)/dot(ba,ba))); nrm=norm(sub(hp,add(q.a,mul(ba,tt)))); } }
      dep[y*w+x]=t; const sh=0.5+0.5*Math.max(0,dot(nrm,light)), v=alb*E*sh, i=(y*w+x)*3; col[i]=v*(q.kind==='poly'?1:1.15); col[i+1]=v; col[i+2]=v*(q.kind==='poly'?1:0.82); } }
  return { col, w, h, ss, cw:cm.w, ch:cm.h }; }
/* the sensor: average the supersamples, expose, blur, add noise, quantise */
function develop(frames, o={}){ const f0=frames[0], ss=f0.ss, W=f0.cw, H=f0.ch, a=new Float32Array(W*H*3);
  for(const f of frames) for(let y=0;y<H;y++) for(let x=0;x<W;x++){ let r=0,g=0,b=0; for(let j=0;j<ss;j++) for(let i=0;i<ss;i++){ const k=((y*ss+j)*f.w+x*ss+i)*3; r+=f.col[k]; g+=f.col[k+1]; b+=f.col[k+2]; }
    const k=(y*W+x)*3, m=1/(ss*ss*frames.length); a[k]+=r*m; a[k+1]+=g*m; a[k+2]+=b*m; }
  let mean=0; for(let i=1;i<a.length;i+=3) mean+=a[i]; mean/=(W*H);
  const white = o.white || Math.max(1e-6, mean/(o.aeTarget||0.16));              // auto exposure: the frame's mean lands on mid grey
  const sig=o.blur??0.7; let b=a;
  if(sig>0){ const R=Math.ceil(sig*2.5), kern=[]; let ks=0; for(let i=-R;i<=R;i++){ const v=Math.exp(-i*i/(2*sig*sig)); kern.push(v); ks+=v; }
    const t=new Float32Array(a.length); b=new Float32Array(a.length);
    for(let y=0;y<H;y++) for(let x=0;x<W;x++) for(let c=0;c<3;c++){ let v=0; for(let i=-R;i<=R;i++){ const xx=Math.max(0,Math.min(W-1,x+i)); v+=a[(y*W+xx)*3+c]*kern[i+R]; } t[(y*W+x)*3+c]=v/ks; }
    for(let y=0;y<H;y++) for(let x=0;x<W;x++) for(let c=0;c<3;c++){ let v=0; for(let i=-R;i<=R;i++){ const yy=Math.max(0,Math.min(H-1,y+i)); v+=t[(yy*W+x)*3+c]*kern[i+R]; } b[(y*W+x)*3+c]=v/ks; } }
  const out=new Uint8ClampedArray(W*H*4), nz=o.noise||0; let seed=o.seed||12345; const rnd=()=>{ seed=(seed*1664525+1013904223)>>>0; return seed/4294967296; };
  for(let i=0;i<W*H;i++){ let g1=0; if(nz){ g1=Math.sqrt(-2*Math.log(rnd()+1e-12))*Math.cos(6.2831853*rnd()); }
    for(let c=0;c<3;c++){ let v=b[i*3+c]/white; if(nz) v+=g1*nz*Math.sqrt(Math.max(0.02,Math.min(1,v))+0.02); v=Math.max(0,Math.min(1,v)); out[i*4+c]=255*Math.pow(v,1/2.2); } out[i*4+3]=255; }
  return { data:out, w:W, h:H, white }; }

/* ---------- into the instrument's own detector ---------- */
function calibrate(cm, scr){ const toW=p=>[(p.x-scr.wcss/2)*scr.k, -(p.y-scr.hcss/2)*scr.k, 0]; const dst=calibTargets(), src=dst.map(p=>{ const q=project(cm,toW(p)); return { x:q.x, y:q.y }; }); return solveH(src,dst); }
function detect(fr, Hm, scr){ cam.w=fr.w; cam.h=fr.h; cam.H=Hm; return detectMarkers(fr.data, fr.w, fr.h).map(m=>{ const p=applyH(Hm,m.x,m.y), q=applyH(Hm,m.x+Math.cos(m.angle)*m.r*0.3,m.y+Math.sin(m.angle)*m.r*0.3);
  return { id:m.id, X:(p.x-scr.wcss/2)*scr.k, Y:-(p.y-scr.hcss/2)*scr.k, sx:p.x, sy:p.y, ang:-Math.atan2(q.y-p.y,q.x-p.x), r:m.r, asp:m.asp }; }); }
function toCanvas(fr){ const c=document.createElement('canvas'); c.width=fr.w; c.height=fr.h; c.getContext('2d').putImageData(new ImageData(fr.data,fr.w,fr.h),0,0); return c; }
return { add, sub, mul, dot, cross, len, norm, lerp, MK, ALB, camera, project, cube, puck, truncOct, PEOPLE, hand, player, clear, seen, render, develop, calibrate, detect, toCanvas, cap, ball };
})();
