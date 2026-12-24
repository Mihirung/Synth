const { open, DIR } = require('./rig.js'); const fs=require('fs');
(async()=>{ const { browser, page, save } = await open('wide');
  const b64=n=>fs.readFileSync(DIR+n).toString('base64');
  const png = await page.evaluate(async([A,B,C])=>{ const load=async s=>{ const im=new Image(); im.src='data:image/png;base64,'+s; await im.decode(); return im; }, ia=await load(A), ib=await load(B), ic=await load(C);
    const st={ edge:'S', along:0, shoulderZ:280, gap:40 }, P=P3.PEOPLE.child;
    const reach=(tv,b)=>{ const base=P3.player(P,st,tv,null), dir=P3.norm([base.shoulder[0]-b.pos[0],base.shoulder[1]-b.pos[1],0]), hd=P3.hand(P,b,'side',dir), pl=P3.player(P,st,tv,hd.wrist); return pl.ok && pl.lean<=40; };
    const PW=1280, PH=720, CAP=84, cv=document.createElement('canvas'); cv.width=PW*2; cv.height=(PH+CAP)*2; const g=cv.getContext('2d'); g.fillStyle='#0b0f16'; g.fillRect(0,0,cv.width,cv.height);
    const cap=(i,t1,t2)=>{ const x=(i%2)*PW, y=Math.floor(i/2)*(PH+CAP)+PH; g.fillStyle='#e9eef5'; g.font='600 25px system-ui, sans-serif'; g.fillText(t1,x+24,y+34); g.fillStyle='#93a0b3'; g.font='21px system-ui, sans-serif'; g.fillText(t2,x+24,y+64); };
    g.drawImage(ia,0,0,PW,PH); cap(0,'1. A 55 in TV with the disc filling it. An adult turns a block the natural way, hand over the top.','Arm, hand and head are part of the 3D model, sized from body measurements.');
    g.drawImage(ib,PW,0,PW,PH); cap(1,'2. What the phone sees at that moment.','The held block shows no marker, so its turn cannot be read. After 1.5 s unseen it leaves the music.');
    g.drawImage(ic,0,PH+CAP,PW,PH); cap(2,'3. What a standing 8-year-old sees.','The value ring and level arc sit under each block. Only the labels are readable.');
    // panel 4: four TVs to scale
    const x0=PW, y0=PH+CAP; g.fillStyle='#0b0f16'; g.fillRect(x0,y0,PW,PH); const data=[[43,7,96,'1.94'],[55,19,69,'1.52'],[65,31,53,'1.28'],[75,37,41,'1.11']], sc=0.205; let x=x0+26;
    for(const [d,fit,rc,pm] of data){ const tv=TVOF(d), w=tv.W*sc, h=tv.H*sc, cx=x+w/2, cy=y0+300, R=tv.H*0.485*sc;
      g.fillStyle='#141b27'; g.strokeStyle='#39465a'; g.lineWidth=2; g.fillRect(x,cy-h/2,w,h); g.strokeRect(x,cy-h/2,w,h);
      g.save(); g.beginPath(); g.arc(cx,cy,R,0,7); g.clip(); g.fillStyle='#16283f'; g.fillRect(x,cy-h/2,w,h);
      g.fillStyle='rgba(90,200,150,0.30)'; const n=46; for(let j=0;j<n;j++) for(let i=0;i<n;i++){ const X=(i/(n-1)*2-1)*tv.H*0.485, Y=(j/(n-1)*2-1)*tv.H*0.485; if(Math.hypot(X,Y)>tv.H*0.485-30) continue; if(reach(tv,{ pos:[X,Y,30.5], h:61, foot:30.5 })) g.fillRect(cx+X*sc-2.4, cy-Y*sc-2.4, 4.9, 4.9); }
      g.restore(); g.strokeStyle='#5aa9e6'; g.lineWidth=2; g.beginPath(); g.arc(cx,cy,R,0,7); g.stroke();
      g.strokeStyle='rgba(255,255,255,0.55)'; g.setLineDash([4,4]); g.beginPath(); g.arc(cx,cy,67*sc,0,7); g.stroke(); g.setLineDash([]); g.fillStyle='#f2f4f7'; g.fillRect(cx-30.5*sc,cy-30.5*sc,61*sc,61*sc);
      g.fillStyle='#e9eef5'; g.font='600 26px system-ui, sans-serif'; g.textAlign='center'; g.fillText(d+' in',cx,y0+70); g.fillStyle='#93a0b3'; g.font='18px system-ui, sans-serif'; g.fillText(Math.round(tv.W/10)+' x '+Math.round(tv.H/10)+' cm',cx,y0+96);
      const ty=y0+530; g.font='19px system-ui, sans-serif'; g.fillStyle='#e9eef5'; g.fillText(fit+' blocks fit',cx,ty); g.fillStyle='#93a0b3'; g.fillText('with controls showing',cx,ty+24); g.fillStyle='#7ddcb0'; g.fillText('child reaches '+rc+'%',cx,ty+58); g.fillStyle = +pm>=1.25 ? '#e9eef5' : '#f0a35e'; g.fillText(pm+' px/mm at 1080p',cx,ty+92); g.textAlign='left'; x+=w+34; }
    cap(3,'4. The same 61 mm block on four second-hand TV sizes, to scale.','Green: where an 8-year-old can reach from one long side. Dashed: the room a block needs for visible controls.');
    return cv.toDataURL('image/png').split(',')[1]; }, [b64('fig_over_wide.png'), b64('fig_cam_wide.png'), b64('fig_eye_wide.png')]);
  save('physical-playtest.png', png); await browser.close(); console.log('sheet written'); })();
