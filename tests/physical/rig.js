// opens the instrument in the layout a given display would show, loads the 3D model beside it
let pw; try{ pw = require('playwright'); }catch(e){ pw = require('/opt/node22/lib/node_modules/playwright'); }
const { chromium } = pw; const fs=require('fs'), path=require('path');
const ROOT=path.resolve(__dirname,'..','..'), HERE=__dirname+path.sep, DIR=path.join(__dirname,'out')+path.sep; fs.mkdirSync(DIR,{ recursive:true });
const CHROME = process.env.PLAYWRIGHT_CHROMIUM || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
async function open(layout='wide'){
  const browser = await chromium.launch({ executablePath:CHROME, args:['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const ctx = await browser.newContext(layout==='phone' ? { viewport:{width:915,height:412}, hasTouch:true, isMobile:true, deviceScaleFactor:2, userAgent:'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/126 Mobile Safari/537.36' } : { viewport:{width:1920,height:1080} });
  const page = await ctx.newPage(); const errors=[]; page.on('pageerror', e=>errors.push('pageerror: '+e.message)); page.on('console', m=>{ if(m.type()==='error' && !/ERR_|Failed to load/.test(m.text())) errors.push(m.text()); });
  await page.route('**/*', r=>{ const u=new URL(r.request().url()); if(u.hostname!=='localhost') return r.abort(); const p=path.join(ROOT,u.pathname); if(!fs.existsSync(p)) return r.fulfill({status:404,body:''}); r.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(p)}); });
  await page.goto('http://localhost/prototype/index.html'); await page.click('#begin'); await page.waitForTimeout(300);
  await page.addScriptTag({ path:HERE+'model.js' });
  await page.evaluate(()=>{
    window.CLR=()=>{ for(const o of [...objects]) destroyObject(o); };
    window.TVOF=d=>({ diag:d, W:d*25.4*16/Math.hypot(16,9), H:d*25.4*9/Math.hypot(16,9), bezel:12 });
    window.SCROF=(tv,zoom)=>{ const k = zoom ? tv.H/innerHeight : Math.min(tv.W/innerWidth, tv.H/innerHeight); return { wcss:innerWidth, hcss:innerHeight, k }; };   // zoom: the TV set to fill its height with a wider picture          // the picture, letterboxed if the source is not 16:9
    window.s2w=(scr,sx,sy,z=0)=>[(sx-scr.wcss/2)*scr.k, -(sy-scr.hcss/2)*scr.k, z];
    /* the phone's main camera above the centre of the disc, just high enough to frame `span` mm across its width */
    window.CAMOF=(scr,spanW,res=[1280,720],hfov=66,over=[0,0])=>{ const c=s2w(scr,CX,CY), Hh=(spanW/2)/Math.tan(hfov*Math.PI/360); return P3.camera([c[0]+over[0],c[1]+over[1],Hh],[c[0]+over[0],c[1]+over[1],0],[0,1,0],hfov,res[0],res[1]); };
    window.setTex=async b64=>{ const im=new Image(); im.src='data:image/png;base64,'+b64; await im.decode(); const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const g=c.getContext('2d'); g.drawImage(im,0,0); window.TEX={ w:im.width, h:im.height, d:g.getImageData(0,0,im.width,im.height).data, stamp:Math.random() }; };
    window.PNG=fr=>P3.toCanvas(fr).toDataURL('image/png').split(',')[1];
  });
  const shot=async()=>{ const b=await page.screenshot(); await page.evaluate(b64=>setTex(b64), b.toString('base64')); };
  const save=(name,b64)=>fs.writeFileSync(DIR+name, Buffer.from(b64,'base64'));
  return { browser, page, errors, shot, save, DIR };
}
module.exports={ open, DIR };
