// keep readable JSON sources and the offline copy in index.html identical
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const catalogue=read('config/catalogue.json');
const facultyPresets=Object.fromEntries(fs.readdirSync(path.join(root,'config/faculties')).filter(n=>n.endsWith('.json')).sort().map(n=>{const p=read('config/faculties/'+n);return [p.family,p.versions];}));
const courseBundles=fs.readdirSync(path.join(root,'config/course-research')).filter(n=>n.endsWith('.json')).sort().flatMap(n=>read('config/course-research/'+n));
const courseCatalogue=fs.existsSync(path.join(root,'config/course-catalogue.json'))?read('config/course-catalogue.json'):{};
const additionalProgrammes=read('config/additional-programmes.json');
const config={studyGuidance:read('config/study-guidance.json'),additionalProgrammes,courseBundles,courseCatalogue,presets:{'bais-ay2526':read('config/legacy/bais-ay2526.json'),template:read('config/template.json')},...catalogue,facultyPresets};
const file=path.join(root,'index.html'),html=fs.readFileSync(file,'utf8');
const start=html.indexOf('const CONFIG = '),end=html.indexOf('/* ===== END DEGREE CONFIGURATION ===== */');
if(start<0||end<start)throw new Error('Missing CONFIG markers');
let updated=html.slice(0,start)+'const CONFIG = '+JSON.stringify(config,null,2).replace(/</g,'\\u003c')+';\n'+html.slice(end);
const uiStart=updated.indexOf('/* ===== DEGREE COMBINATIONS ===== */'),uiEnd=updated.indexOf('/* ===== END DEGREE COMBINATIONS ===== */');
if(uiStart<0 || uiEnd<uiStart)throw Error('Missing combination UI markers');
updated=updated.slice(0,uiStart)+fs.readFileSync(path.join(root,'src/combinations.js'),'utf8').trimEnd()+updated.slice(uiEnd+'/* ===== END DEGREE COMBINATIONS ===== */'.length);
const viewStart=updated.indexOf('/* ===== PLANNING VIEWS ===== */'),viewEnd=updated.indexOf('/* ===== END PLANNING VIEWS ===== */');
if(viewStart<0 || viewEnd<viewStart)throw Error('Missing planning-view markers');
updated=updated.slice(0,viewStart)+fs.readFileSync(path.join(root,'src/planning-views.js'),'utf8').trimEnd()+updated.slice(viewEnd+'/* ===== END PLANNING VIEWS ===== */'.length);
for(const [label,source] of [['APPEARANCE','src/theme.js'],['EXPERIENCE VIEWS','src/experience-views.js'],['EXPERIENCE STYLES','src/experience-views.css'],['SHARED CARD STYLES','src/cards.css'],['SETUP FLOW','src/setup.js'],['SETUP STYLES','src/setup.css'],['SEMESTER LIFECYCLE','src/semester-lifecycle.js'],['S/U ALLOWANCE','src/su-allowance.js'],['MODULE AUTOFILL','src/module-autofill.js'],['BULK ENTRY','src/bulk-entry.js'],['BULK ENTRY STYLES','src/bulk-entry.css']]){
 const startMarker='/* ===== '+label+' ===== */',endMarker='/* ===== END '+label+' ===== */',a=updated.indexOf(startMarker),b=updated.indexOf(endMarker);
 if(a<0||b<a)throw Error('Missing '+label+' markers');
 const content=fs.readFileSync(path.join(root,source),'utf8').trimEnd();
 updated=updated.slice(0,a)+(['APPEARANCE','EXPERIENCE VIEWS','SETUP FLOW','SEMESTER LIFECYCLE','S/U ALLOWANCE','MODULE AUTOFILL','BULK ENTRY'].includes(label)?content:startMarker+'\n'+content+'\n'+endMarker)+updated.slice(b+endMarker.length);
}
fs.writeFileSync(file,updated);
console.log(`Embedded ${catalogue.faculties.length} provider groups and ${catalogue.faculties.reduce((n,f)=>n+f.degrees.length,0)} degree/major options.`);
