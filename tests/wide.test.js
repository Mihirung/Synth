// Lumatable: widescreen layout. On a wide window the tray stands on the left (its switch on top, one shelf under it), the buttons on the right, and the disc takes the whole height; a squarer window keeps the header on top; an upright one lays the tray along the bottom.   node tests/wide.test.js
let pw; try{ pw = require('playwright'); }catch(e){ pw = require('/opt/node22/lib/node_modules/playwright'); }
const { chromium } = pw;
const fs=require('fs'), path=require('path'); const ROOT=path.resolve(__dirname,'..');
const SHOTS=path.join(__dirname,'shots'); fs.mkdirSync(SHOTS,{recursive:true});
const CHROME = process.env.PLAYWRIGHT_CHROMIUM || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
(async()=>{
  const browser = await chromium.launch({ executablePath:CHROME, args:['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const res=[]; const errors=[]; const check=(n,ok,i)=>res.push((ok?'PASS ':'FAIL ')+n+(i?' · '+i:''));
  const open = async(w,h)=>{ const p = await browser.newPage({ viewport:{ width:w, height:h } });
    p.on('pageerror', e=>errors.push('pageerror: '+e.message));
    await p.route('http://localhost/**', route=>{ const u=new URL(route.request().url()); const f=path.join(ROOT,u.pathname); route.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(f)}); });
    await p.goto('http://localhost/prototype/index.html'); await p.click('#begin'); await p.waitForTimeout(300); return p; };
  const layout = p => p.evaluate(()=>{ const r=id=>{ const b=document.getElementById(id); if(!b || b.hidden) return null; const q=b.getBoundingClientRect(); return { l:Math.round(q.left), t:Math.round(q.top), r:Math.round(q.right), b:Math.round(q.bottom), w:Math.round(q.width), h:Math.round(q.height) }; };
    const hb=document.querySelector('header').getBoundingClientRect();
    return { W:innerWidth, H:innerHeight, wide: WIDE.matches, side:TRAY.side, tray:r('tray'), sw:r('shelfSw'), dock:r('dock'), dock2:r('dock2'), dock3:r('dock3'), header:{ l:Math.round(hb.left), t:Math.round(hb.top), w:Math.round(hb.width), h:Math.round(hb.height) },
             CX:Math.round(CX), CY:Math.round(CY), R:Math.round(TABLE_R), n: objects.length,
             kids:[...document.querySelectorAll('header .chip')].filter(b=>b.offsetParent).map(b=>{ const q=b.getBoundingClientRect(); return { id:b.id, l:Math.round(q.left), t:Math.round(q.top), r:Math.round(q.right), w:Math.round(q.width), h:Math.round(q.height) }; }) }; });
  const SIX='helpChip,undoChip,againChip,hushChip,recChip,moreChip';

  // 1. a 16:9 window: everything to the sides, the disc full height and centred between the columns
  const p = await open(1600, 800);
  const a = await layout(p);
  const discFits = a.tray.r + 6 < a.CX - a.R && a.CX + a.R < a.header.l - 6;
  const cols = new Set(a.kids.map(k=>k.l)).size, rows = new Set(a.kids.map(k=>k.t)).size;
  check('wide: the tray is a column on the left; the six header buttons (help, undo, start again, hush, record, more) stand two by two in a column on the right, each at least 48 px; the disc fills the height between', a.wide && a.side && a.tray.l < 40 && a.tray.h > a.tray.w && a.tray.h > 300 && a.sw.t < a.dock3.t && a.header.l > a.W - 200 && a.header.h >= a.H - 2 && a.kids.map(k=>k.id).join()===SIX && cols===2 && rows===3 && a.kids.every(k=>k.w>=48 && k.h>=48 && k.l>=a.header.l && k.r<=a.W) && a.R >= a.H/2 - 16 && Math.abs(a.CY - a.H/2) <= 1 && discFits && Math.abs((a.CX - a.tray.r) - (a.header.l - a.CX)) < 40, JSON.stringify(a));

  // 2. the three shelves stand in one place under the switch, and changing shelf moves nothing
  await p.click('#advBtn'); await p.waitForTimeout(250);
  const b = await layout(p);
  check('wide: More at the switch puts the more shelf where the play shelf stood, under the switch, which has not moved; the disc is where it was and the size it was', !b.dock3 && b.dock2 && b.dock2.l === a.dock3.l && b.dock2.t === a.dock3.t && b.dock2.h > b.dock2.w && b.sw.t === a.sw.t && b.sw.l === a.sw.l && b.CX === a.CX && b.CY === a.CY && b.R === a.R && b.CX - b.R > b.dock2.r, JSON.stringify({ sw:b.sw, dock2:b.dock2, CX:b.CX, R:b.R }));
  await p.click('[data-type="scene"]'); await p.waitForTimeout(150);
  await p.click('#blocksBtn'); await p.waitForTimeout(250);
  const c = await layout(p);
  check('wide: Blocks puts the blocks shelf in the same place; a click on a block in the tray places it on the disc', !c.dock2 && !c.dock3 && c.dock && c.dock.l === a.dock3.l && c.dock.t === a.dock3.t && c.CX === a.CX && c.R === a.R && c.n === a.n + 1, JSON.stringify({ dock:c.dock, n:c.n }));
  const placed = await p.evaluate(()=>{ const o=objects.find(x=>x.type==='scene'); return o ? Math.hypot(o.x-CX,o.y-CY) < TABLE_R : false; });
  check('wide: the placed block sits inside the disc', placed);
  await p.click('#playBtn'); await p.waitForTimeout(250);
  await p.screenshot({ path:path.join(SHOTS,'wide.png') });

  // 3. the tempo is behind the door now: More opens a sheet docked at the side, and its buttons work
  const bpm0 = await p.evaluate(()=>state.bpm); await p.click('#moreChip'); await p.waitForTimeout(150); await p.click('#bpmUp'); const bpm1 = await p.evaluate(()=>state.bpm);
  const sh = await p.evaluate(()=>{ const r=document.getElementById('sheet').getBoundingClientRect(); return { right:Math.round(innerWidth-r.right), h:Math.round(r.height), H:innerHeight, w:Math.round(r.width) }; });
  await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  check('wide: More opens a sheet docked at the right, the height of the window; the tempo buttons in it work; Escape closes it', bpm1 === bpm0 + 4 && sh.right===0 && sh.h===sh.H && sh.w<=460 && await p.evaluate(()=>document.getElementById('sheet').hidden), bpm0+' → '+bpm1+' '+JSON.stringify(sh));

  // 4. a squarer window keeps the header across the top; its tray stands down the left too, because that leaves the table bigger than a tray along the bottom would
  const q = await open(1100, 800);
  const d = await layout(q);
  check('squarer: a 1100×800 window keeps the header on top (the same six buttons, in one row); the tray stands down the left under it and the disc beside it, clear of both', !d.wide && d.side && d.header.t === 0 && d.header.w >= d.W - 2 && d.tray.l < 40 && d.tray.t >= d.header.h && d.tray.h > d.tray.w && d.CX - d.R >= d.tray.r + 6 && d.CY - d.R >= d.header.h && d.kids.map(k=>k.id).join()===SIX && new Set(d.kids.map(k=>k.t)).size===1 && d.kids.every(k=>k.w>=48 && k.h>=48 && k.r<=d.W), JSON.stringify(d));
  await q.setViewportSize({ width:800, height:1100 }); await q.waitForTimeout(250);
  const u = await layout(q);
  check('upright: an 800×1100 window lays the tray along the bottom, its switch at the left end beside the shelf, the disc between tray and header', !u.side && u.tray.b >= u.H - 2 && u.tray.w > u.tray.h && u.sw.l < 20 && u.sw.b >= u.H - 20 && u.sw.r <= u.dock3.l && Math.abs(u.sw.b-u.dock3.b) <= 2 && Math.abs(u.sw.t-u.dock3.t) <= 2 && u.CY + u.R <= u.tray.t && u.CY - u.R >= u.header.h, JSON.stringify({ tray:u.tray, sw:u.sw, dock3:u.dock3, CY:u.CY, R:u.R }));

  // 5. resizing the same page from wide to upright and back re-lays the table and keeps the blocks on the disc
  await p.setViewportSize({ width:800, height:1000 }); await p.waitForTimeout(250);
  const e = await layout(p);
  await p.setViewportSize({ width:1600, height:800 }); await p.waitForTimeout(250);
  const f = await layout(p);
  const inside = await p.evaluate(()=>objects.every(o=>Math.hypot(o.x-CX,o.y-CY) < TABLE_R));
  check('resize: upright puts the tray along the bottom, wide again puts it back at the side, the blocks stay on the disc', !e.wide && !e.side && e.tray.w > e.tray.h && f.wide && f.side && f.tray.h > f.tray.w && inside, JSON.stringify({ e:{wide:e.wide,tray:e.tray}, f:{wide:f.wide,tray:f.tray}, inside }));

  console.log(res.join('\n')); console.log('errors', errors);
  await browser.close(); process.exit(res.some(r=>r.startsWith('FAIL'))||errors.length?1:0);
})().catch(e=>{ console.error('CRASH',e); process.exit(2); });
