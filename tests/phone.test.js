// Lumatable: the phone layout. The tray lies along the bottom, its three shelves in one place over a switch that
// never moves; a tap places an object; changing shelf does not move the table. On a desktop the tray stands at the side.   node tests/phone.test.js
let pw; try{ pw = require('playwright'); }catch(e){ pw = require('/opt/node22/lib/node_modules/playwright'); }
const { chromium, devices } = pw;
const fs=require('fs'), path=require('path'); const ROOT=path.resolve(__dirname,'..');
const SHOTS=path.join(__dirname,'shots'); fs.mkdirSync(SHOTS,{recursive:true});
const CHROME = process.env.PLAYWRIGHT_CHROMIUM || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
(async()=>{
  const browser = await chromium.launch({ executablePath:CHROME, args:['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader'] });
  const ctx = await browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor:2 });
  const page = await ctx.newPage();
  const errors=[]; page.on('pageerror', e=>errors.push(e.message)); page.on('console', m=>{ if(m.type()==='error' && !/ERR_|net::/.test(m.text())) errors.push(m.text()); });
  await page.route('http://localhost/**', route=>{ const u=new URL(route.request().url()); const p=path.join(ROOT,u.pathname);
    if(!fs.existsSync(p)) return route.fulfill({status:404,body:'nope'}); route.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(p)}); });
  await page.goto('http://localhost/prototype/index.html');
  await page.tap('#begin'); await page.waitForTimeout(500);
  const info = async()=>page.evaluate(()=>{ const r=id=>{ const el=document.getElementById(id); const b=el.getBoundingClientRect(); return { shown:!el.hidden && getComputedStyle(el).visibility==='visible' && getComputedStyle(el).display!=='none', top:Math.round(b.top), bottom:Math.round(b.bottom), left:Math.round(b.left), right:Math.round(b.right) }; };
    return { vh:innerHeight, vw:innerWidth, side:TRAY.side, sw:r('shelfSw'), dock:r('dock'), dock2:r('dock2'), dock3:r('dock3'), tableR:Math.round(TABLE_R), CY:Math.round(CY), n:objects.length, types:objects.map(o=>o.type).join(',') }; });
  const res=[]; const check=(n,ok,i)=>res.push((ok?'PASS ':'FAIL ')+n+' · '+i);
  const b0 = await info();
  check('phone: the tray opens on the play shelf, from edge to edge at the bottom, with the switch (play, blocks, more) under it', !b0.side && b0.dock3.shown && !b0.dock.shown && !b0.dock2.shown && b0.dock3.left===0 && b0.dock3.right===b0.vw && b0.sw.top>=b0.dock3.bottom-1 && b0.sw.bottom>=b0.vh-2, JSON.stringify(b0));
  await page.screenshot({ path:path.join(SHOTS,'phone-play.png') });
  await page.tap('#blocksBtn'); await page.waitForTimeout(400);
  const b1 = await info();
  check('phone: Blocks at the switch shows the blocks shelf in the play shelf\'s place; the switch has not moved and the table keeps its size and its place', b1.dock.shown && !b1.dock3.shown && b1.dock.bottom===b0.dock3.bottom && b1.sw.top===b0.sw.top && b1.tableR===b0.tableR && b1.CY===b0.CY, JSON.stringify(b1));
  // a plain tap on a tray button places the object on the disc
  await page.tap('#playBtn'); await page.waitForTimeout(300);
  await page.tap('#dock3 [data-type="theremin"]'); await page.waitForTimeout(300);
  const b2 = await info();
  check('phone: a tap on a tray button places the object on the disc', b2.n===b1.n+1 && /theremin/.test(b2.types), JSON.stringify({n:b2.n, types:b2.types}));
  const onDisc = await page.evaluate(()=>{ const o=objects.find(q=>q.type==='theremin'); return o && Math.hypot(o.x-CX,o.y-CY) < TABLE_R-8; });
  check('placed object sits inside the disc', !!onDisc, String(onDisc));
  await page.tap('#advBtn'); await page.waitForTimeout(300);
  const more = await page.evaluate(()=>{ const rows=[...document.querySelectorAll('#dock2 .srow')]; return { names:[...document.querySelectorAll('#dock2 .lbl')].map(l=>l.textContent).join('|'), slides:rows.map(r=>r.scrollWidth>r.clientWidth+4), oneLine:rows.map(r=>new Set([...r.children].filter(c=>c.tagName==='BUTTON').map(c=>Math.round(c.getBoundingClientRect().top))).size) }; });
  await page.tap('#dock2 [data-type="euclid"]'); await page.waitForTimeout(300);
  const b4 = await info();
  check('phone: More shows two named rows, Sound and Pattern, each one line that slides sideways; the table has still not moved, and a tap places a block', b4.dock2.shown && !b4.dock.shown && more.names==='Sound|Pattern' && more.slides.every(Boolean) && more.oneLine.join()==='1,1' && b4.tableR===b0.tableR && b4.CY===b0.CY && b4.sw.top===b0.sw.top && /euclid/.test(b4.types), JSON.stringify({dock2:b4.dock2, more, types:b4.types}));
  await page.screenshot({ path:path.join(SHOTS,'phone-advanced.png') });
  await page.tap('#blocksBtn'); await page.waitForTimeout(200);
  // desktop (a squarer window, not widescreen): the tray stands down the left, the three shelves in one place under the switch
  const d = await browser.newPage({ viewport:{ width:1100, height:800 } });
  await d.route('http://localhost/**', route=>{ const u=new URL(route.request().url()); const p=path.join(ROOT,u.pathname); route.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(p)}); });
  await d.goto('http://localhost/prototype/index.html'); await d.click('#begin'); await d.waitForTimeout(300);
  const geo = ()=>d.evaluate(()=>({ CX:Math.round(CX), CY:Math.round(CY), R:Math.round(TABLE_R), side:TRAY.side, swTop:Math.round($('shelfSw').getBoundingClientRect().top), swBottom:Math.round($('shelfSw').getBoundingClientRect().bottom), shelfTop:Math.round(document.querySelector('.shelf:not([hidden])').getBoundingClientRect().top), shelf:document.querySelector('.shelf:not([hidden])').id }));
  const g0 = await geo(); await d.click('#advBtn'); await d.waitForTimeout(300); const g1 = await geo();
  check('desktop: the tray stands at the side with its switch on top; More puts the more shelf under the switch where the play shelf was, and the table does not move', g0.side && g0.shelf==='dock3' && g1.shelf==='dock2' && g1.shelfTop===g0.shelfTop && g1.shelfTop>=g1.swBottom && g1.swTop===g0.swTop && g1.CX===g0.CX && g1.CY===g0.CY && g1.R===g0.R, JSON.stringify({ g0, g1 }));
  await d.click('[data-type="scene"]'); await d.waitForTimeout(200);
  const dn = await d.evaluate(()=>objects.filter(o=>o.type==='scene').length);
  check('desktop: a click on a tray button places the object too', dn===1, 'scenes='+dn);
  console.log(res.join('\n')); console.log('errors', errors);
  await browser.close(); process.exit(res.some(r=>r.startsWith('FAIL'))||errors.length?1:0);
})();
