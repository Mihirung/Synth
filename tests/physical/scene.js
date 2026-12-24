// a twelve-body patch spread over the disc, and the scoring of what the detector made of it
const PRE = ()=>{
  window.KITSCENE=(scr, k)=>{ const c=s2w(scr,CX,CY), R=TABLE_R*scr.k-36, T=TUIO_TYPES;
    const spec=[['cube',0,0],['cube',0.35,0.5],['cube',0.35,3.6],['cube',0.7,1.2],['cube',0.7,2.9],['cube',0.7,4.6],['cube',1,0.2],['cube',1,2.1],['cube',1,3.9],['oct',0.6,5.5],['oct',1,5.0],['puck',1,1.6]];
    return spec.map((s,i)=>{ const ids=[0,1,2,3,4,5,0,1].map(v=>{ try{ const m=markerId(T[i%T.length], v); return (m==null||isNaN(m))?null:m; }catch(e){ return null; } });
      const b = s[0]==='cube' ? P3.cube(61,[ids[0],null,ids[2],ids[3],ids[4],ids[5]]) : s[0]==='oct' ? P3.truncOct(88,[ids[0],ids[1],ids[2],ids[3],ids[4],ids[5],ids[2],null]) : P3.puck(72,17,ids[0]);
      b.pos=[c[0]+Math.cos(s[2])*R*s[1], c[1]+Math.sin(s[2])*R*s[1], b.half]; b.spin=(i*1.37+k*0.71)%6.2832; b.top=ids[0]; b.rr=s[1]; return b; }); };
  window.SCORE=(found, bodies, cm)=>{ const o={ n:bodies.length, read:0, stray:0, miss:[], err:{}, angErr:[] }, tops=new Set(bodies.map(b=>b.top));
    for(const m of found) if(!tops.has(m.id)) o.stray++;
    for(const b of bodies){ const m=found.find(q=>q.id===b.top); if(!m){ o.miss.push(b.name[0]+'@'+b.rr); continue; } o.read++;
      const e=Math.hypot(m.X-b.pos[0],m.Y-b.pos[1]), Hc=cm.pos[2], f=(Hc-b.h)/Hc, cx=cm.pos[0]+(m.X-cm.pos[0])*f, cy=cm.pos[1]+(m.Y-cm.pos[1])*f, e2=Math.hypot(cx-b.pos[0],cy-b.pos[1]);
      const key=b.name[0]+(b.rr>=1?'rim':b.rr>=0.6?'mid':'in'); (o.err[key]=o.err[key]||[]).push([e,e2]);
      let da=m.ang-b.spin; da=Math.atan2(Math.sin(da),Math.cos(da)); o.angErr.push(da*180/Math.PI); }
    return o; };
  window.AGG=list=>{ const n=list.reduce((s,o)=>s+o.n,0), read=list.reduce((s,o)=>s+o.read,0), stray=list.reduce((s,o)=>s+o.stray,0), ang=list.flatMap(o=>o.angErr), err={};
    for(const o of list) for(const k in o.err) (err[k]=err[k]||[]).push(...o.err[k]);
    const sd=a=>{ if(!a.length) return null; const m=a.reduce((s,v)=>s+v,0)/a.length; return +Math.sqrt(a.reduce((s,v)=>s+(v-m)*(v-m),0)/a.length).toFixed(2); };
    const e={}; for(const k in err) e[k]=[+(err[k].reduce((s,v)=>s+v[0],0)/err[k].length).toFixed(1), +(err[k].reduce((s,v)=>s+v[1],0)/err[k].length).toFixed(1)];
    const miss={}; for(const o of list) for(const m of o.miss) miss[m]=(miss[m]||0)+1;
    return { read:read+'/'+n, stray, angSd:sd(ang), angMax:ang.length?+Math.max(...ang.map(Math.abs)).toFixed(1):null, offMm_raw_corrected:e, miss }; };
};
module.exports={ PRE };
