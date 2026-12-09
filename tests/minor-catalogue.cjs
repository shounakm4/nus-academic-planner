const fs=require('node:fs'),assert=require('node:assert/strict'),{JSDOM,VirtualConsole}=require('jsdom');
const config=JSON.parse(fs.readFileSync('config/additional-programmes.json','utf8'));
const official=url=>{const u=new URL(url);return u.protocol==='https:'&&(u.hostname==='nus.edu.sg'||u.hostname.endsWith('.nus.edu.sg')||u.hostname==='nus.atlassian.net');};
let groups=0,baskets=0;
for(const minor of config.minors){
  assert.ok(minor.versions?.length,minor.id+' needs researched rules');
  for(const version of minor.versions){
    assert.ok(Number.isInteger(version.fromYear),minor.id+' cohort');
    assert.ok((version.required?.length || version.baskets?.length),minor.id+' needs course groups or baskets');
    assert.ok(version.sources?.some(([label,url])=>official(url)),minor.id+' direct official source');
    for(const r of version.required || []){groups++;assert.ok(r.name&&r.codes.length,minor.id+' empty group');assert.ok(Number.isInteger(r.choose)&&r.choose>=1&&r.choose<=r.codes.length,minor.id+' choose');assert.equal(new Set(r.codes).size,r.codes.length);assert.ok(r.codes.every(c=>/^[A-Z][A-Z0-9-]{1,23}$/.test(c)),minor.id+' code');assert.ok(r.units===null||Number.isFinite(r.units)&&r.units>=0);if(r.source)assert.ok(official(r.source));}
    for(const b of version.baskets || []){baskets++;assert.ok(b.name&&(b.detail||b.notes),minor.id+' basket description');if(b.source)assert.ok(official(b.source));assert.ok(!b.codes||b.codes.every(c=>/^[A-Z][A-Z0-9-]{1,23}$/.test(c)),minor.id+' basket code');}
  }
}
const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
const dom=new JSDOM(fs.readFileSync(process.env.MINOR_CATALOGUE_HTML||'index.html','utf8'),{url:'https://minor-catalogue.test',runScripts:'dangerously',virtualConsole:vc,beforeParse(w){w.scrollTo=()=>{};w.fetch=async()=>{throw Error('offline')};}}),w=dom.window,e=s=>w.eval(s),$=s=>w.document.querySelector(s);
e(`ST=typeof publicDefaultState==='function'?publicDefaultState():defaultState();ST.setupComplete=true;ST.degree='soc-cs';ST.matricYear=2025;ST.combination=emptyCombination();activateConfig();`);
for(const year of [2023,2024,2025,2026])for(const minor of config.minors){
  const available=e(`additionalAvailable(additionalEntry('minor',${JSON.stringify(minor.id)}),${year})`);if(!available)continue;
  e(`ST.matricYear=${year};ST.combination=emptyCombination();ST.combination.minors=[${JSON.stringify(minor.id)}];TAB='minor';render()`);
  const before=e('JSON.stringify(ST)'),part=e('additionalParts()[0]');assert.equal(e('JSON.stringify(validateState(ST))'),before,minor.id+' saved selection remains valid');
  // older cohorts without a dated curriculum must be explicitly marked, never silently verified
  if(!part.required.length&&!part.baskets.length){assert.ok(!part.verified,minor.id+' falsely verified');continue;}
  assert.ok($('#minor-cards').textContent.includes('Required modules & choice baskets'),minor.id+' missing card');
  assert.equal(e('JSON.stringify(ST)'),before,minor.id+' render mutation');
  if(year===2025){$('[data-add-suggested]').click();assert.ok($('#modal').classList.contains('open'),minor.id+' preview');assert.equal(e('JSON.stringify(ST)'),before,minor.id+' preview mutation');const option=$('[data-basket-option]');if(option){option.checked=true;$('#minor-use-basket').click();const selected=option.dataset.basketOption,already=[...w.document.querySelectorAll('[data-pick-code]')].some(el=>el.value===selected)||e('ST.mods').some(m=>m.code===selected);assert.ok(already||$('#minor-extra-courses').value.includes(selected),minor.id+' basket selection');}e('closeModal()');}
}
assert.deepEqual(errors,[]);dom.window.close();console.log(`PASS all ${config.minors.length} minors: ${groups} course groups, ${baskets} baskets, official sources, cohort selection, offline rendering and previews without data mutation.`);
