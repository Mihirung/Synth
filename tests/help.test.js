// Lumatable: the help. A sheet with five tabs that opens on six picture cards, docked at the side on a desktop and rising from the bottom on a phone;
// it closes on its cross, on a tap outside and on Escape. (Since step 5b it slides in and out: shut, it is hidden at once to everything but the eye, and gone from the
// picture a sixth of a second later.)   node tests/help.test.js
const { chromium, devices } = (()=>{ try{ return require('playwright'); }catch(e){ return require('/opt/node22/lib/node_modules/playwright'); } })();
const fs=require('fs'), path=require('path'); const ROOT=path.resolve(__dirname,'..');
(async()=>{
  const browser = await chromium.launch({ executablePath:process.env.PLAYWRIGHT_CHROMIUM || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined), args:['--use-gl=angle','--use-angle=swiftshader'] });
  const serve = async p => p.route('http://localhost/**', route=>{ const u=new URL(route.request().url()); const f=path.join(ROOT,u.pathname); if(!fs.existsSync(f)) return route.fulfill({status:404,body:''}); route.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(f)}); });
  const page = await browser.newPage({ viewport:{ width:1280, height:800 } }); await serve(page);
  const errors=[]; page.on('pageerror', e=>errors.push(e.message));
  const pages = ()=>page.evaluate(()=>[...document.querySelectorAll('#hint .page')].map(p=>p.dataset.page+':'+(p.hidden?'off':'on')).join(' '));
  const shown = p=>p.evaluate(()=>!$('hint').hidden && getComputedStyle($('hint')).display!=='none'), gone = async p=>{ await p.waitForTimeout(300); return p.evaluate(()=>getComputedStyle($('hint')).display==='none'); };
  await page.goto('http://localhost/prototype/index.html'); await page.click('#begin'); await page.click('#helpChip'); await page.waitForTimeout(500);
  const a = { shown: await shown(page), pages: await pages(), cards: await page.evaluate(()=>document.querySelectorAll('#hint .page[data-page="start"] .hcard svg.pic').length),
              side: await page.evaluate(()=>{ const r=$('hint').getBoundingClientRect(); return r.right===innerWidth && r.height===innerHeight && r.left>innerWidth/2; }) };
  await page.screenshot({ path:path.join(ROOT,'tests/shots/help-start.png') });
  await page.click('#hint .tab[data-page="play"]'); await page.waitForTimeout(200);
  const b = await pages();
  await page.screenshot({ path:path.join(ROOT,'tests/shots/help-play.png') });
  await page.click('#hint .tab[data-page="grown"]'); await page.waitForTimeout(200);
  await page.click('#hintClose'); await page.waitForTimeout(100); const shutAtOnce = await page.evaluate(()=>$('hint').hidden); await page.waitForTimeout(250);
  const c = await page.evaluate(()=>getComputedStyle($('hint')).display);
  await page.click('#helpChip'); await page.waitForTimeout(100); await page.mouse.click(300, 400); await page.waitForTimeout(100); const outside = !(await shown(page)) && await gone(page);   // a click on the table beside it
  await page.click('#helpChip'); await page.waitForTimeout(100); await page.keyboard.press('Escape'); await page.waitForTimeout(100); const esc = !(await shown(page)) && await gone(page);
  const ctx = await browser.newContext({ ...devices['iPhone 13'] }); const m = await ctx.newPage(); await serve(m);
  await m.goto('http://localhost/prototype/index.html'); await m.tap('#begin'); await m.tap('#helpChip'); await m.waitForTimeout(500);
  const ph = await m.evaluate(()=>{ const r=$('hint').getBoundingClientRect(); return { bottom:r.bottom===innerHeight, full:r.left===0 && r.width===innerWidth, top:Math.round(r.top) }; });
  await m.screenshot({ path:path.join(ROOT,'tests/shots/help-phone.png') });
  console.log(JSON.stringify({a,b,closed:c,shutAtOnce,outside,esc,phone:ph,errors}));
  await browser.close();
  process.exit(a.shown && a.side && a.cards===7 && /^start:on tricks:off song:off play:off grown:off$/.test(a.pages) && /^start:off tricks:off song:off play:on grown:off$/.test(b) && c==='none' && shutAtOnce && outside && esc
    && ph.bottom && ph.full && ph.top>40 && !errors.length ? 0 : 1);
})();
