// maintainer tool: build offline course metadata from locally downloaded NUSMods snapshots
// usage: node scripts/build-course-catalogue.cjs /path/to/course-metadata
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),input=process.argv[2];
if(!input)throw Error('Provide the directory containing AY.json snapshots and details/AY--CODE.json. See docs/research/course-data.md.');
const bundles=fs.readdirSync(root+'/config/course-research').filter(n=>n.endsWith('.json')).flatMap(n=>JSON.parse(fs.readFileSync(root+'/config/course-research/'+n)));
const additional=JSON.parse(fs.readFileSync(root+'/config/additional-programmes.json'));
const programmes=[...bundles,...additional.secondMajors,...additional.minors];
const seeds=new Set(programmes.flatMap(b=>b.versions.flatMap(v=>(v.required || []).flatMap(r=>r.codes))));
const years=[2024,2025,2026],indices=Object.fromEntries(years.map(y=>[y,Object.fromEntries(JSON.parse(fs.readFileSync(path.join(input,`${y}-${y+1}.json`))).map(m=>[m.moduleCode,m]))]));
// include prerequisite dependencies so a prerequisite can itself be checked offline
for(const y of years){const todo=[...seeds],done=new Set();while(todo.length){const code=todo.shift();if(done.has(code))continue;done.add(code);for(const c of (indices[y][code]?.prerequisite || '').match(/\b[A-Z]{2,5}\d{4}[A-Z]{0,3}\b/g) || [])if(!done.has(c))todo.push(c);}for(const c of done)seeds.add(c);}
const out={};let count=0,trees=0;
for(const y of years){out[y]={};for(const code of [...seeds].sort()){
  const m=indices[y][code];if(!m)continue;
  const detailFile=path.join(input,'details',`${y}-${y+1}--${code}.json`),detail=fs.existsSync(detailFile)?JSON.parse(fs.readFileSync(detailFile)):{};
  // only a plain undergraduate course rule is treated as fully tree-checkable
  const residue=(detail.prerequisiteRule || '').replace(/PROGRAM_TYPES IF_IN Undergraduate Degree THEN/g,'').replace(/COURSES\s*\(\d+\)/g,'').replace(/\b[A-Z]{2,5}\d{4}[A-Z]{0,3}(?::[A-Z][+-]?)?\b/g,'').replace(/\b(?:AND|OR)\b/g,'').replace(/[\s(),]+/g,'');
  out[y][code]={t:m.title,u:Number(m.moduleCredit),s:[...new Set((m.semesterData || []).map(s=>s.semester>2?3:s.semester))],rawPrerequisite:m.prerequisite || '',rawPreclusion:m.preclusion || '',rawCorequisite:m.corequisite || '',prereqTree:detail.prereqTree || null,manualPrerequisite:!!residue,source:`https://api.nusmods.com/v2/${y}-${y+1}/modules/${code}.json`};
  count++;if(detail.prereqTree)trees++;
}}
fs.writeFileSync(root+'/config/course-catalogue.json',JSON.stringify(out,null,2)+'\n');
console.log(`Saved ${count} dated records, ${trees} prerequisite trees, ${seeds.size} seed/dependency codes.`);
