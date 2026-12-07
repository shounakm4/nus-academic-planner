// keep readable JSON sources and the offline copy in index.html identical
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const catalogue=read('config/catalogue.json');
const facultyPresets=Object.fromEntries(fs.readdirSync(path.join(root,'config/faculties')).filter(n=>n.endsWith('.json')).sort().map(n=>{const p=read('config/faculties/'+n);return [p.family,p.versions];}));
const courseBundles=fs.readdirSync(path.join(root,'config/course-research')).filter(n=>n.endsWith('.json')).sort().flatMap(n=>read('config/course-research/'+n));
const courseCatalogue=fs.existsSync(path.join(root,'config/course-catalogue.json'))?read('config/course-catalogue.json'):{};
const config={courseBundles,courseCatalogue,presets:{'bais-ay2526':read('config/legacy/bais-ay2526.json'),template:read('config/template.json')},...catalogue,facultyPresets};
const file=path.join(root,'index.html'),html=fs.readFileSync(file,'utf8');
const start=html.indexOf('const CONFIG = '),end=html.indexOf('/* ===== END DEGREE CONFIGURATION ===== */');
if(start<0||end<start)throw new Error('Missing CONFIG markers');
fs.writeFileSync(file,html.slice(0,start)+'const CONFIG = '+JSON.stringify(config,null,2).replace(/</g,'\\u003c')+';\n'+html.slice(end));
console.log(`Embedded ${catalogue.faculties.length} provider groups and ${catalogue.faculties.reduce((n,f)=>n+f.degrees.length,0)} degree/major options.`);
