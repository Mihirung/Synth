#!/usr/bin/env node
/* Runs the suites side by side, from a copy of the checkout, so nothing edited meanwhile can change what is being tested.
     node tests/run.js                    every suite and the two hardware checks
     node tests/run.js ux                 the ux suite alone, in its parts
     node tests/run.js ux:wave play       one part of the ux suite and the play suite
     node tests/run.js --list             the names
     -j 2                                 how many at once (each opens up to five pages, drawn without a graphics card: with three, four cores ran two and a half times over
                                          and three checks of time failed that pass alone)
   tests/ux.test.js is one long file of blocks, each with its own scope. A part is what comes before the first check (the browser, the helpers), one
   block, and the end of the file. Suites that listen closely to time are run by themselves. What fails in company is run again alone: a check that
   then passes is named as one that needs a quiet machine, and one that fails again is a failure. */
const fs = require('fs'), os = require('os'), path = require('path'), { spawn } = require('child_process');
const HERE = path.resolve(__dirname, '..'), args = process.argv.slice(2), ji = args.indexOf('-j'), J = ji < 0 ? 2 : Math.max(1, +args.splice(ji, 2)[1] || 2);
const SHY = ['kit', 'fixes', 'advanced-camera', 'original', 'micwarp', 'table', 'pairs'];   // one at a time, after the rest
const list = args.includes('--list'), want = args.filter(a => !a.startsWith('-'));

const tmp = list ? HERE : fs.mkdtempSync(path.join(os.tmpdir(), 'lumatable-run-'));
if(!list) for(const d of ['prototype', 'tests', 'hardware', 'docs', 'README.md']) fs.cpSync(path.join(HERE, d), path.join(tmp, d), { recursive:true });

/* the ux suite's blocks, by the heading over each: [name, a piece of the heading] */
const BLOCKS = [['first', '  // ---- 1. a tray tap always lands on a free seat'], ['touch', '  // Step 1b: '], ['header', '  // Step 2: '], ['shelves', '  // Step 3a: '], ['pictures', '  // ================= step 3b:'],
  ['rings', '  // ================= step 4:'], ['motion', '  // ================= step 5a:'], ['teach', '  // ================= step 5b:'], ['song', '  // ================= step 6a:'], ['voice', '  // ================= step 6b:'],
  ['repair', '  // ================= the repair step:'], ['wave', '  // ================= the wave step:'], ['says', '  // ================= the readouts step:'],
  ['trays', '  // ================= the trays step:']];
const INNER = [['finish', '  // ================= the finishing step'], ['seal', '  // ================= the sealing step']];
function uxParts(){
  const s = fs.readFileSync(path.join(tmp, 'tests/ux.test.js'), 'utf8'), must = (t, from) => { const i = s.indexOf(t, from||0); if(i < 0) throw new Error('tests/ux.test.js has no "'+t.trim()+'": put the new heading in tests/run.js'); return i; };
  const end = must("\n  console.log(res.join('\\n')); if(errors.length)"), at = BLOCKS.map(b => must(b[1])), head = s.slice(0, at[0]), tail = s.slice(end);
  const heads = (s.match(/^  \/\/ ={17} \w.*$/gm)||[]), lost = heads.find(h => !BLOCKS.some(b => h.startsWith(b[1])) && !INNER.some(b => h.startsWith(b[1])));
  if(lost) throw new Error('a block of tests/ux.test.js is in no part, add it to BLOCKS in tests/run.js: '+lost.trim());
  /* the repair step's block holds three steps that share what is set up at its top and nothing else: they are three parts */
  const parts = BLOCKS.map((b, k) => [b[0], s.slice(at[k], k+1 < at.length ? at[k+1] : end)]), ri = parts.findIndex(p => p[0] === 'repair'), R = parts[ri][1];
  const f = R.indexOf(INNER[0][1]), z = R.indexOf(INNER[1][1]), top = R.slice(0, R.indexOf('  // ---- R1 ')), ftop = R.slice(f, R.indexOf('  // ---- F1 '));
  parts.splice(ri, 1, ['repair', R.slice(0, f)+'  }\n'], ['finish', top+R.slice(f, z)+'  }\n'], ['seal', top+ftop+R.slice(z)]);
  return parts.map(([name, body]) => { const own = /\bpage\b\s*[.,)\]]/.test(body.replace(/\/\/.*$/gm, ''));
    /* the first page is opened by the shared head; a part that never looks at it does not keep it drawing in the background */
    return { name:'ux:'+name, src:head + (own ? '' : '  await page.context().close();\n') + body + tail }; });
}
const jobs = uxParts().map(p => ({ name:p.name, file:p }));
for(const f of fs.readdirSync(path.join(tmp, 'tests')).filter(f => /\.test\.js$/.test(f) && f !== 'ux.test.js').sort()) jobs.push({ name:f.replace('.test.js', ''), cmd:['node', path.join('tests', f)] });
jobs.push({ name:'check_kit', cmd:['python3', 'hardware/check_kit.py'] }, { name:'export_glyphs', cmd:['node', 'hardware/export_glyphs.js', '--check'] });
if(list){ console.log(jobs.map(j => j.name).join('\n')); process.exit(0); }
for(const j of jobs) if(j.file){ const f = path.join(tmp, 'tests', j.name.replace(':', '-')+'.part.js'); fs.writeFileSync(f, j.file.src); j.cmd = ['node', f]; }
const bad = want.filter(w => w !== 'ux' && !jobs.some(j => j.name === w)); if(bad.length){ console.error('no such suite: '+bad.join(', ')+' (node tests/run.js --list)'); process.exit(2); }
const chosen = jobs.filter(j => !want.length || want.includes(j.name) || (want.includes('ux') && j.name.startsWith('ux:')));

const run = j => new Promise(done => { const t0 = Date.now(), p = spawn(j.cmd[0], j.cmd.slice(1), { cwd:tmp }); let out = '';
  p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d);
  p.on('close', code => { const l = out.split('\n'); const r = { name:j.name, job:j, code, out, secs:Math.round((Date.now()-t0)/1000), pass:l.filter(x => /^PASS/.test(x)).length, fail:l.filter(x => /^FAIL/.test(x)) };
    fs.writeFileSync(path.join(tmp, j.name.replace(':', '-')+'.out'), out); done(r); }); });
const say = (r, how) => console.log(`${r.code ? 'FAIL' : 'ok  '} ${r.name.padEnd(16)} ${String(r.pass).padStart(3)} pass ${String(r.fail.length).padStart(2)} fail  ${r.secs} s${how||''}`);
const pool = async (js, n) => { const q = js.slice(), all = []; await Promise.all(Array.from({ length:n }, async () => { while(q.length){ const r = await run(q.shift()); say(r); all.push(r); } })); return all; };
(async () => {
  const t0 = Date.now(), slowFirst = ['ux:repair', 'ux:seal', 'ux:finish', 'ux:motion', 'ux:voice', 'ux:header', 'ux:teach', 'ux:rings', 'ux:pictures', 'ux:shelves', 'ux:wave', 'ux:song', 'ux:first', 'ux:says', 'ux:touch'], rank = j => { const i = slowFirst.indexOf(j.name); return i < 0 ? 99 : i; };
  console.log(`${chosen.length} suites, ${J} at once, from ${tmp}`);
  const all = [...await pool(chosen.filter(j => !SHY.includes(j.name)).sort((a, b) => rank(a)-rank(b)), J), ...await pool(chosen.filter(j => SHY.includes(j.name)), 1)];
  const again = []; for(const r of all.filter(r => r.code)){ console.log(`\nalone: ${r.name}`); r.fail.forEach(f => console.log('  '+f.slice(0, 600))); if(!r.fail.length) console.log('  '+r.out.trim().split('\n').slice(-3).join('\n  ').slice(0, 900));
    const b = await run(r.job); say(b, ' (alone)'); again.push([r, b]); b.fail.forEach(f => console.log('  '+f.slice(0, 600))); }
  /* a check that failed both times is a failure, and so is a suite that stopped without saying which check it was; one that failed once and passed once is named, for somebody to look at */
  const nm = f => f.split(' · ')[0], both = again.flatMap(([r, b]) => { const f = r.fail.map(nm), g = b.fail.map(nm); return b.code && (!g.length || !f.length) ? [r.name+' stopped or had page errors'] : g.filter(x => f.includes(x)).map(x => r.name+': '+x.slice(5, 160)); });
  const once = again.flatMap(([r, b]) => { const f = r.fail.map(nm), g = b.fail.map(nm); return [...f.filter(x => !g.includes(x)).map(x => r.name+', in company: '+x.slice(5, 130)), ...g.filter(x => !f.includes(x)).map(x => r.name+', alone: '+x.slice(5, 130))]; });
  console.log(`\n${all.reduce((n, r) => n+r.pass, 0)} checks passed first time; ${once.length} failed once and passed once; ${both.length} failed twice; ${Math.round((Date.now()-t0)/60000)} min; outputs in ${tmp}`);
  if(once.length) console.log('failed once:\n  '+once.join('\n  ')); if(both.length) console.log('FAILED TWICE:\n  '+both.join('\n  '));
  process.exit(both.length ? 1 : 0);
})();
