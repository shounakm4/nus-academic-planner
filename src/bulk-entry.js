/* ===== BULK ENTRY ===== */
const BULK_LIMIT=500;
// suggestions are derived at load time; existing records and saved semesters are never rewritten
function guidanceDegree(st){return st.customDegree?.personalPreserved?resolveDegree(st.degree,st.matricYear):bulkDegree(st);}
function requiredRole(st,code,requirement){
  const cfg=guidanceDegree(st),r=(cfg?.requiredCourses || []).find(x=>x.codes.includes(code)) || requirement;
  const known=!st.customDegree || st.customDegree.personalPreserved;
  const overlap=known&&r?(CONFIG.studyGuidance?.overlaps || []).find(x=>x.families.includes(cfg?.family)&&x.codes.includes(code)):null;
  let cat=overlap?.category || r?.category || '';
  if(known&&cfg?.family==='soc'&&code==='IS1108')cat='ETH';
  const actual=bulkDegree(st);if(!actual?.categories?.[cat])cat=actual?.categories?.[r?.category]?r.category:'';
  return {cat,pillar:overlap?.pillar || '',source:overlap?.source || r?.source || '',label:r?(r.category==='CORE'?'Compulsory programme core':'Required curriculum course'):'Additional programme requirement'};
}
function requiredTiming(st,code){
  if(st.customDegree&&!st.customDegree.personalPreserved)return {sem:'',label:'Custom curriculum: choose semester',source:''};
  const cfg=guidanceDegree(st),id=canonicalDegree(st.degree),data=CONFIG.studyGuidance;
  const entry=data?.schedules.find(x=>x.programmes.includes(id)&&x.cohorts.includes(st.matricYear)&&x.semesters[code]);
  if(entry)return {sem:entry.semesters[code],label:(entry.kind==='sample'?'Official sample':entry.kind==='reference'?'Different-cohort official sample; verify timing':'Official year guidance; semester is a suggestion')+' · '+entry.note,source:entry.source};
  if(cfg?.family==='chs'&&id.startsWith('fass-')&&data?.chsFirstYear.codes.includes(code))return {sem:['HSA1000','HSS1000'].includes(code)?'Y1S1':'Y1S2',label:data.chsFirstYear.note,source:data.chsFirstYear.source};
  return {sem:'',label:'No verified semester default for this course/cohort. Choose a semester; no official order is assumed.',source:''};
}
function requiredDraftRows(st,codes,groups){
  const cfg=bulkDegree(st),sems=semesters(st.matricYear,planDuration(st,cfg));
  return codes.map(code=>{
    const r=groups.find(g=>g.codes.includes(code)),role=requiredRole(st,code,r),timing=requiredTiming(st,code);
    // a past recommendation must not invent completed results during setup
    const past=timing.sem&&semIdx(timing.sem)<semIdx(st.currentSem),outside=timing.sem&&!sems.some(s=>s.id===timing.sem);
    return {code,title:'',units:r.codes.length===1&&r.units!=null?String(r.units):'',sem:past||outside?'':timing.sem,cat:role.cat,grade:'',pred:'',final:false,su:false,exch:false,note:'',titleManual:false,unitsManual:false,
      guidance:timing.label+(past?' Suggested '+timing.sem+' is before your current semester: enter actual history or choose a remaining semester.':outside?' Suggested semester is outside your study horizon; choose manually.':''),guidanceSource:timing.source,recommendedSem:timing.sem,role:role.label+(role.pillar?' · also GE '+role.pillar+' (units counted once)':''),roleSource:role.source};
  }).sort((a,b)=>(a.recommendedSem?semIdx(a.recommendedSem):999)-(b.recommendedSem?semIdx(b.recommendedSem):999)||a.code.localeCompare(b.code));
}
function overlapCoverageHTML(st){
  const entries=st.mods.map(m=>({m,role:requiredRole(st,m.code)})).filter(x=>x.role.pillar);
  if(!entries.length)return '';
  return `<div class="card"><h3>Required courses that also cover GE</h3><p class="small muted">One course can satisfy a compulsory-course check and an approved GE pillar. Its units are counted once overall, in its chosen category. This checklist does not add a second unit allocation. Existing category choices are kept; review any allocation warning below. Residential programmes, waivers and double-degree sharing need approval.</p><table class="tbl"><thead><tr><th>Course</th><th>GE pillar</th><th>Status</th><th>Unit allocation</th></tr></thead><tbody>${entries.map(({m,role})=>`<tr><td>${esc(m.code)}<br><span class="small">${esc(role.label)}</span></td><td>${esc(role.pillar)} <a class="small" href="${esc(role.source)}" target="_blank" rel="noopener">Source</a></td><td>${m.final&&['F','U','CU'].includes(m.grade)?'Not fulfilled (failed)':taken(st,m)?'Completed':'Planned'}</td><td>${m.units} units · ${esc(m.cat)}${role.cat&&m.cat!==role.cat?`<p class="small bad">Suggested allocation: ${esc(role.cat)}. Edit the course if appropriate; the saved category has not been changed.</p>`:''}</td></tr>`).join('')}</tbody></table></div>`;
}

function bulkDegree(st){return st.customDegree || resolveDegree(st.degree,st.matricYear);}
function bulkInfo(st,code,sem=st.currentSem){
  const year=moduleLookupYear(st.matricYear,sem),years=Object.keys(CONFIG.courseCatalogue || {}).map(Number).filter(y=>y<=year).sort((a,b)=>b-a);
  for(const y of years)if(CONFIG.courseCatalogue[y][code])return CONFIG.courseCatalogue[y][code];
  return bulkDegree(st)?.prereq?.[code] || null;
}
function bulkSemester(value,ay,st){
  const text=String(value || '').trim().toUpperCase(),relative=/^(?:YEAR|Y)\s*([1-8])\s*(?:(?:SEMESTER|SEM|S)\s*([12])|(ST|SUMMER|SPECIAL\s*TERM))$/.exec(text);
  if(relative)return `Y${relative[1]}${relative[2]?'S'+relative[2]:'ST'}`;
  const yearText=String(ay || text).toUpperCase(),year=/(?:AY\s*)?(20\d{2})(?:\s*[\/-]\s*(?:20)?\d{2})?/.exec(yearText);
  const term=/(?:^|\s)(?:SEMESTER|SEM|S)?\s*([12])$/.exec(text),summer=/^(?:3|4|ST|SUMMER|SPECIAL\s*TERM(?:\s*[12])?)$/.test(text)||/SPECIAL\s*TERM|SUMMER/.test(text);
  if(year&&(term||summer)){const y=+year[1]-st.matricYear+1;return y>=1&&y<=8?`Y${y}${summer?'ST':'S'+term[1]}`:'';}
  return '';
}
// CSV/TSV is parsed locally; quoted commas, line breaks and doubled quotes are preserved
function parseBulkTable(input){
  fail(typeof input==='string'&&input.length<=1024*1024,'Use up to 1 MB of UTF-8 CSV or pasted spreadsheet text.');
  const text=input.replace(/^\uFEFF/,'');fail(!text.includes('\u0000'),'This is not UTF-8 CSV/TSV. Export CSV UTF-8 or copy the spreadsheet cells.');
  let quote=false,counts={',':0,'\t':0,';':0};
  for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quote&&text[i+1]==='"')i++;else quote=!quote;}else if(!quote){if(c==='\n'||c==='\r')break;if(c in counts)counts[c]++;}}
  const delimiter=Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0];let rows=[],row=[],cell='',quoted=false,closed=false;
  const endCell=()=>{row.push(cell);cell='';closed=false;};
  const endRow=()=>{endCell();if(row.some(x=>x.trim()))rows.push(row);row=[];fail(rows.length<=BULK_LIMIT+1,'Import at most '+BULK_LIMIT+' courses at a time.');};
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(quoted){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++;}else{quoted=false;closed=true;}}else cell+=c;continue;}
    if(c==='"'){fail(!cell.trim()&&!closed,'Unexpected quote in the spreadsheet. Quote the whole cell and double any internal quotes.');cell='';quoted=true;}
    else if(c===delimiter)endCell();else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;endRow();}
    else{fail(!closed||/\s/.test(c),'Unexpected text after a quoted cell.');if(!closed)cell+=c;}
  }
  fail(!quoted,'A quoted cell is not closed.');if(cell||row.length)endRow();fail(rows.length>0,'Paste a table or choose a CSV/TSV file first.');return rows;
}
function bulkRowsFromTable(table,st){
  const aliases={code:['code','modulecode','coursecode','module'],title:['title','moduletitle','coursetitle','name','modulename','coursename'],units:['units','nusunits','nusunitscredited','mcs','mc','modulecredit','credits'],sem:['semester','sem','term'],ay:['ay','academicyear'],grade:['grade','actualgrade','finalgrade','result'],pred:['pred','predicted','predictedgrade'],cat:['category','cat','countstowards'],status:['status','completedplanned'],su:['su','suexercised'],exch:['exchange','exch','takenonexchange'],grading:['grading','gradingtype'],hostCourse:['hostcourse','hostmapping'],hostCredits:['hostcredits'],hostCreditSystem:['hostcreditsystem'],note:['note','notes']};
  const normalize=x=>String(x).toLowerCase().replace(/[^a-z0-9]/g,''),headers=table[0].map(normalize),mapping={},known=new Set(Object.values(aliases).flat());
  const hasHeader=headers.some(x=>known.has(x));let data=table,warnings=[];
  if(hasHeader){headers.forEach((h,i)=>{const key=Object.keys(aliases).find(k=>aliases[k].includes(h));if(key){fail(mapping[key]===undefined,'Duplicate column: '+table[0][i]);mapping[key]=i;}else if(h)warnings.push('Ignored column: '+table[0][i]);});fail(mapping.code!==undefined,'Include a Code / Module code column.');data=table.slice(1);}
  else ['code','sem','grade','units','cat','title'].forEach((key,i)=>mapping[key]=i);
  fail(data.length>0&&data.length<=BULK_LIMIT,'Import between 1 and '+BULK_LIMIT+' courses.');
  const cfg=bulkDegree(st),boolean=(v,label)=>{if(!String(v).trim())return false;fail(/^(true|false|yes|no|1|0)$/i.test(v),label+': use yes/no or true/false.');return /^(true|yes|1)$/i.test(v);};
  return {warnings,rows:data.map((cells,index)=>{
    const v=key=>String(cells[mapping[key]] ?? '').trim(),code=moduleLookupCode(v('code')),grade=v('grade').toUpperCase().replace(/[−–]/g,'-'),status=v('status').toLowerCase(),exch=boolean(v('exch'),'Row '+(index+1)+' Exchange')||v('grading').toUpperCase()==='EXCH';
    const required=cfg?.requiredCourses?.find(r=>r.codes.includes(code)),rawCat=v('cat'),cat=Object.keys(cfg?.categories || {}).find(k=>k.toLowerCase()===rawCat.toLowerCase()||(cfg.categories[k] || '').toLowerCase()===rawCat.toLowerCase()) || rawCat || requiredRole(st,code,required).cat;
    const final=status?/^(completed|complete|done|final|taken)$/.test(status):!!grade;
    fail(!status||/^(completed|complete|done|final|taken|planned|plan|pending|current|future)$/.test(status),'Row '+(index+1)+': Status must be Completed or Planned.');
    return {code,title:v('title'),units:v('units'),sem:bulkSemester(v('sem'),v('ay'),st),rawSem:v('sem')+(v('ay')?' · '+v('ay'):''),cat,grade,pred:v('pred').toUpperCase().replace(/[−–]/g,'-'),final,su:boolean(v('su'),'Row '+(index+1)+' S/U')||['S','U'].includes(grade),exch,grading:v('grading').toUpperCase(),hostCourse:v('hostCourse'),hostCredits:v('hostCredits'),hostCreditSystem:v('hostCreditSystem'),note:v('note'),titleManual:!!v('title'),unitsManual:!!v('units')};
  })};
}
function bulkModule(row){
  fail(row.units!==''&&Number.isFinite(Number(row.units))&&+row.units>=0,'Enter zero or positive NUS units (an explicit 0 is allowed).');
  const grade=String(row.grade || '').toUpperCase(),grading=row.exch?'EXCH':row.grading || (['CS','CU'].includes(grade)?'CSU':'G');
  const module=M({code:moduleLookupCode(row.code),title:row.title.trim() || moduleLookupCode(row.code),units:+row.units,sem:row.sem,cat:row.cat,grade,pred:row.pred || '',final:!!row.final,su:!!row.su,suable:!!row.su,grading,exch:!!row.exch,hostCourse:row.hostCourse || '',note:row.note || ''});
  if(row.hostCredits!==''&&row.hostCredits!==undefined){module.hostCredits=Number(row.hostCredits);module.hostCreditSystem=row.hostCreditSystem || '';}
  else fail(!row.hostCreditSystem,'Enter host credits or clear the host credit system.');
  return module;
}
function bulkContextCheck(st){fail(!!bulkDegree(st),'Choose a degree preset or custom degree first.');fail(!!st.currentSem,'Choose your current year and semester first.');}
function bulkActionsHTML(){return `<div class="row gap wrap"><button class="btn primary" data-bulk-required>Load required modules</button><button class="btn" data-bulk-import>Paste spreadsheet / import CSV</button></div>`;}
function bindBulkActions(root,options){
  root.querySelector('[data-bulk-required]').onclick=()=>{try{const st=options.context();bulkContextCheck(st);openRequiredBatch({...options,st});}catch(error){errorMessage(error);}};
  root.querySelector('[data-bulk-import]').onclick=()=>{try{const st=options.context();bulkContextCheck(st);openSpreadsheetBatch({...options,st});}catch(error){errorMessage(error);}};
}
function openSpreadsheetBatch(options,text=''){
  modal('Paste spreadsheet / import CSV',`<p>Copy cells from Excel/Google Sheets, or choose a UTF-8 CSV/TSV file. Your file stays in this browser. Existing courses will be kept.</p><p class="small muted">Use headers such as Code, Semester, Grade, Units, Category, Title. Without headers, that column order is assumed. Grade means an actual result; use Predicted grade for forecasts. Relative semesters such as Y2S1 work; an AY column plus Sem 1 / Sem 2 also works. Export .xlsx files to CSV, or copy their cells.</p><label class="btn">Choose CSV / TSV<input id="bulk-file" type="file" accept=".csv,.tsv,text/csv,text/tab-separated-values" hidden></label><label class="form">Paste table<textarea id="bulk-text" rows="9" spellcheck="false" placeholder="Code,Semester,Grade,Units,Category,Title">${esc(text)}</textarea></label><p id="bulk-parse-error" class="bad" role="alert"></p>`,[{t:'Cancel'},{t:'Review rows',cls:'primary',fn:()=>{
    try{const input=$('#bulk-text').value,parsed=bulkRowsFromTable(parseBulkTable(input),options.st);openBulkReview({...options,back:()=>openSpreadsheetBatch(options,input)},parsed.rows,parsed.warnings);return false;}catch(error){$('#bulk-parse-error').textContent=error.message;return false;}
  }}]);$('#modal').classList.add('bulk-open');
  const field=$('#bulk-file'),area=$('#bulk-text');field.onchange=async()=>{try{const file=field.files[0];if(!file)return;fail(/\.(csv|tsv)$/i.test(file.name),'Export .xlsx as CSV UTF-8, or copy its cells into the box.');fail(file.size<=1024*1024,'Choose a file up to 1 MB.');const value=await file.text();if($('#bulk-text')===area){area.value=value;$('#bulk-parse-error').textContent='File read locally. Click Review rows.';}}catch(error){if($('#bulk-text')===area)$('#bulk-parse-error').textContent=error.message;}};
}
function openRequiredBatch(options,selected){
  const cfg=bulkDegree(options.st),existing=new Set(options.existing().map(m=>moduleLookupCode(m.code))),groups=[...(cfg.requiredCourses || []).map(r=>({...r,programme:cfg.name})),...additionalParts(options.st).flatMap(p=>p.required.map(r=>({...r,programme:p.kind+' · '+p.name})))];
  selected ??= new Set(groups.filter(r=>r.codes.length===(r.choose || 1)).flatMap(r=>r.codes));
  const draw=()=>{
    modal('Load required modules',`<p><b>${esc(cfg.name)}</b></p><p>Fixed compulsory courses are preselected. Choose alternatives yourself; missing choices and elective baskets stay outstanding in Requirements. Official sample semesters or year-based suggestions are filled where researched. Unverified timings stay blank. Every semester and category remains editable; no grades are invented. Existing courses are reused, never replaced.</p>${cfg.cohortStatus==='baseline'||cfg.courseCohortVerified===false?'<p class="bad">This preset has partial or baseline coverage. Check its official sources and your cohort requirements.</p>':''}<div class="bulk-groups">${groups.map((r,i)=>`<fieldset><legend>${esc(r.name)} · choose ${r.choose || 1}</legend><p class="small muted">${esc(r.programme)}${r.notes?' · '+esc(r.notes):''}</p>${r.codes.map(code=>`<label class="chk"><input type="checkbox" data-required-pick="${esc(code)}" ${(existing.has(code)||selected.has(code))?'checked':''} ${existing.has(code)?'disabled':''}>${esc(code)}${requiredRole(options.st,code,r).pillar?' · GE '+esc(requiredRole(options.st,code,r).pillar):''}${existing.has(code)?' · already in plan/draft':''}</label>`).join('')}${r.source?`<a class="small" href="${esc(r.source)}" target="_blank" rel="noopener">Official source</a>`:''}</fieldset>`).join('') || '<p>No coded compulsory list is bundled for this selection. Use your official curriculum and manual/CSV entry; subject-only requirements and open baskets cannot be invented.</p>'}</div><p class="small muted">Selected second programmes use reference requirements; approved waivers and sharing still need checking. The next step lets you assign semesters and review units/categories.</p>`,[{t:'Cancel'},{t:'Review selected modules',cls:'primary',fn:()=>{
      const codes=[...selected].filter(c=>!existing.has(c));if(!codes.length){flash('No new courses selected',true);return false;}
      const rows=requiredDraftRows(options.st,codes,groups);
      const unresolved=groups.filter(r=>r.codes.filter(c=>selected.has(c)||existing.has(c)).length<(r.choose || 1)).length;
      openBulkReview({...options,back:()=>openRequiredBatch(options,selected)},rows,[...(unresolved?[unresolved+' course-choice group(s) remain unresolved; they will stay outstanding.']:[]),'Only coded requirements are included; open baskets, exemptions and manual conditions still need review.']);return false;
    }}]);$('#modal').classList.add('bulk-open');
    $('#modal-body').querySelectorAll('[data-required-pick]').forEach(input=>input.onchange=()=>{input.checked?selected.add(input.dataset.requiredPick):selected.delete(input.dataset.requiredPick);$('#modal-body').querySelectorAll('[data-required-pick]').forEach(other=>{if(other.dataset.requiredPick===input.dataset.requiredPick)other.checked=input.checked;});});
  };draw();
}
function openBulkReview(options,input,warnings=[]){
  const st=options.st,cfg=bulkDegree(st),sems=semesters(st.matricYear,planDuration(st,cfg)),initialExisting=new Set(options.existing().map(m=>moduleLookupCode(m.code)));
  fail(input.length<=BULK_LIMIT,'Review at most '+BULK_LIMIT+' courses.');
  const rows=input.map((r,i)=>{const info=bulkInfo(st,moduleLookupCode(r.code),r.sem || st.currentSem);return {title:'',units:'',grade:'',pred:'',sem:'',cat:'',final:false,su:false,exch:false,hostCredits:'',hostCreditSystem:'',note:'',...r,code:moduleLookupCode(r.code),title:r.title || info?.t || '',units:r.units!==''&&r.units!==undefined?r.units:info?.u===undefined?'':String(info.u),selected:!initialExisting.has(moduleLookupCode(r.code)),key:i,metaState:{titleManual:!!r.titleManual,unitsManual:!!r.unitsManual}};});
  const semesterOptions=value=>`<option value="">Choose semester…</option>${value&&!sems.some(s=>s.id===value)?`<option value="${esc(value)}" selected>${esc(value)} · outside horizon</option>`:''}${sems.map(s=>`<option value="${s.id}" ${s.id===value?'selected':''}>${esc(s.label)} · ${s.ay.split(' ')[0]}</option>`).join('')}`;
  const select=(key,value,values)=>`<select data-bulk-field="${key}"><option value="">—</option>${value&&!values.includes(value)?`<option selected>${esc(value)}</option>`:''}${values.map(x=>`<option ${x===value?'selected':''}>${esc(x)}</option>`).join('')}</select>`;
  modal('Review modules before adding',`<div id="bulk-review"><p>Check rows before adding. Tick rows for bulk semester edits and addition; use Select all before adding if you want the whole batch. Nothing is saved until you confirm${options.draft?' and then Create my plan':''}. Existing courses stay unchanged.</p>${warnings.map(t=>`<p class="small muted">${esc(t)}</p>`).join('')}<div class="row gap wrap bulk-tools"><button class="btn sm" id="bulk-all">Select all new</button><button class="btn sm" id="bulk-none">Select none</button><label>Assign selected to semester <select id="bulk-sem">${semesterOptions('')}</select></label><button class="btn sm" id="bulk-assign">Apply semester</button><button class="btn sm" id="bulk-lookup">Fill missing details · NUSMods</button></div><p id="bulk-summary" role="status" class="small muted"></p><div class="bulk-table"><table class="tbl"><thead><tr><th>Add</th><th>Code / checks</th><th>Title</th><th>NUS units</th><th>Semester</th><th>Category</th><th>Status</th><th>Actual</th><th>Predicted</th><th>S/U</th><th>Exchange</th></tr></thead><tbody>${rows.map(r=>`<tr data-bulk-row="${r.key}"><td><input type="checkbox" data-bulk-field="selected" aria-label="Include ${esc(r.code)}" ${r.selected?'checked':''}></td><td><input data-bulk-field="code" value="${esc(r.code)}" aria-label="Module code"><p data-bulk-message class="small muted">${initialExisting.has(r.code)?'Already in plan/draft; kept unchanged.':esc(r.rawSem || '')}</p><p data-bulk-lookup class="small muted" role="status"></p></td><td><input data-bulk-field="title" value="${esc(r.title)}" aria-label="Title"><details><summary class="small">Notes / host credits</summary><label>Notes<textarea data-bulk-field="note" rows="2">${esc(r.note)}</textarea></label><label>Host course<input data-bulk-field="hostCourse" value="${esc(r.hostCourse || '')}"></label><label>Host credits<input type="number" step="any" min="0" data-bulk-field="hostCredits" value="${esc(r.hostCredits)}"></label><label>Credit system<input data-bulk-field="hostCreditSystem" value="${esc(r.hostCreditSystem)}"></label></details></td><td><input type="number" min="0" step="any" data-bulk-field="units" value="${esc(r.units)}" aria-label="NUS units"></td><td><select data-bulk-field="sem" aria-label="Semester">${semesterOptions(r.sem)}</select>${r.guidance?`<p data-timing-guidance class="small muted">${esc(r.recommendedSem || '')} · ${esc(r.guidance)} ${r.guidanceSource?`<a href="${esc(r.guidanceSource)}" target="_blank" rel="noopener">Timing source</a>`:''}</p>`:''}</td><td>${r.role?`<p data-role-guidance class="small">${esc(r.role)} ${r.roleSource?`<a href="${esc(r.roleSource)}" target="_blank" rel="noopener">Requirement source</a>`:''}</p>`:''}<select data-bulk-field="cat" aria-label="Category"><option value="">Choose category…</option>${r.cat&&!cfg.categories[r.cat]?`<option selected>${esc(r.cat)}</option>`:''}${Object.entries(cfg.categories).map(([id,name])=>`<option value="${esc(id)}" ${id===r.cat?'selected':''}>${esc(name)} (${esc(id)})</option>`).join('')}</select></td><td><select data-bulk-field="final" aria-label="Status"><option value="false" ${!r.final?'selected':''}>Planned</option><option value="true" ${r.final?'selected':''}>Completed</option></select></td><td>${select('grade',r.grade,[...LETTERS,'S','U','CS','CU'])}</td><td>${select('pred',r.pred,LETTERS)}</td><td><input type="checkbox" data-bulk-field="su" aria-label="S/U" ${r.su?'checked':''}></td><td><input type="checkbox" data-bulk-field="exch" aria-label="Exchange" ${r.exch?'checked':''}></td></tr>`).join('')}</tbody></table></div><p id="bulk-error" class="bad" role="alert"></p></div>`,[{t:'Back',fn:()=>{options.back();return false;}},{t:'Add selected modules',cls:'primary',fn:()=>{
    try{
      capture();const selected=rows.filter(r=>r.selected);fail(selected.length>0,'Select at least one new course.');const seen=new Set(options.existing().map(m=>moduleLookupCode(m.code)));
      const modules=selected.map(row=>{fail(!seen.has(moduleLookupCode(row.code)),'Duplicate / existing course: '+row.code+'. Existing courses are kept; untick this row.');seen.add(moduleLookupCode(row.code));const error=rowError(row);fail(!error,row.code+': '+error);return bulkModule(row);});
      options.commit(modules);return true;
    }catch(error){$('#bulk-error').textContent=error.message;return false;}
  }}]);$('#modal').classList.add('bulk-open');
  const root=$('#bulk-review'),byKey=new Map(rows.map(r=>[String(r.key),r])),bindings=new Map(),active=()=>$('#bulk-review')===root&&root.isConnected&&$('#modal').classList.contains('open');
  function capture(){root.querySelectorAll('[data-bulk-row]').forEach(element=>{const r=byKey.get(element.dataset.bulkRow);element.querySelectorAll('[data-bulk-field]').forEach(field=>{const key=field.dataset.bulkField;r[key]=field.type==='checkbox'?field.checked:key==='final'?field.value==='true':field.value;});});}
  function rowError(r){try{
    fail(sems.some(s=>s.id===r.sem),'Choose a semester in your configured study horizon.');
    const before=sems.findIndex(s=>s.id===r.sem),current=sems.findIndex(s=>s.id===st.currentSem);
    fail(!r.final||before<=current,'A final result cannot be after the current semester. Check semester/status.');
    fail(r.final||!r.grade,'An actual grade needs Completed status. Use Predicted for a forecast, or clear Actual.');
    fail(!options.draft||before>=current||r.final,'Earlier setup semesters need a final grade. Add pending past courses after setup.');
    const module=bulkModule(r),candidate={...st,setupComplete:true,mods:[module]};validateState(candidate);return '';
  }catch(error){return error.message;}}
  function summary(){if(!active())return;capture();const existing=new Set(options.existing().map(m=>moduleLookupCode(m.code))),selected=rows.filter(r=>r.selected),counts=new Map();selected.forEach(r=>counts.set(moduleLookupCode(r.code),(counts.get(moduleLookupCode(r.code)) || 0)+1));let errors=0;
    root.querySelectorAll('[data-bulk-row]').forEach(element=>{const r=byKey.get(element.dataset.bulkRow),code=moduleLookupCode(r.code),error=r.selected?(existing.has(code)?'Already in plan/draft; untick to keep it unchanged.':counts.get(code)>1?'Duplicate code in this batch.':rowError(r)):'';if(error)errors++;const message=element.querySelector('[data-bulk-message]');message.textContent=error || (existing.has(code)?'Already in plan/draft; kept unchanged.':r.rawSem?'Input semester: '+r.rawSem:'');message.className='small '+(error?'bad':'muted');});
    $('#bulk-summary').textContent=`${selected.length} selected · ${errors} row(s) need attention · ${rows.length-selected.length} skipped. Assign semesters before requesting missing metadata.`;
  }
  root.querySelectorAll('[data-bulk-row]').forEach(element=>{const r=byKey.get(element.dataset.bulkRow),field=name=>element.querySelector('[data-bulk-field="'+name+'"]');element.querySelectorAll('[data-bulk-field]').forEach(input=>{input.addEventListener('input',summary);input.addEventListener('change',summary);});
    const originalCode=r.code,guidanceNodes=[...element.querySelectorAll('[data-timing-guidance],[data-role-guidance]')].map(node=>({node,html:node.innerHTML}));
    field('code').addEventListener('input',()=>{for(const {node,html} of guidanceNodes){if(moduleLookupCode(field('code').value)===originalCode)node.innerHTML=html;else node.textContent='Course code changed. Review semester and category; the original course guidance no longer applies.';}});
    const binding=bindModuleAutofill({codeInput:field('code'),titleInput:field('title'),unitsInput:field('units'),status:element.querySelector('[data-bulk-lookup]'),state:r.metaState,start:false,
      getYear:()=>moduleLookupYear(st.matricYear,r.sem),getLocal:code=>bulkInfo(st,code,r.sem),isActive:()=>active()&&!!r.sem,
      onUpdate:summary});bindings.set(r.key,binding);field('sem').addEventListener('change',()=>{if(r.sem)binding.lookup();});
  });
  $('#bulk-all').onclick=()=>{const existing=new Set(options.existing().map(m=>moduleLookupCode(m.code)));root.querySelectorAll('[data-bulk-row]').forEach(element=>element.querySelector('[data-bulk-field="selected"]').checked=!existing.has(moduleLookupCode(byKey.get(element.dataset.bulkRow).code)));summary();};
  $('#bulk-none').onclick=()=>{root.querySelectorAll('[data-bulk-field="selected"]').forEach(el=>el.checked=false);summary();};
  $('#bulk-assign').onclick=()=>{const sem=$('#bulk-sem').value;if(!sem){$('#bulk-error').textContent='Choose a semester for the selected rows.';return;}root.querySelectorAll('[data-bulk-row]').forEach(element=>{if(element.querySelector('[data-bulk-field="selected"]').checked)element.querySelector('[data-bulk-field="sem"]').value=sem;});$('#bulk-error').textContent='';summary();};
  $('#bulk-lookup').onclick=async()=>{capture();const button=$('#bulk-lookup'),queue=rows.filter(r=>r.selected&&r.sem&&(!r.title||r.units===''));button.disabled=true;button.textContent='Looking up missing details…';let i=0;
    try{await Promise.all(Array.from({length:Math.min(3,queue.length)},async()=>{while(active()&&i<queue.length){const row=queue[i++];await bindings.get(row.key).lookup();}}));}
    finally{if(active()){button.disabled=false;button.textContent='Fill missing details · NUSMods';summary();}}
  };summary();
}
function openSavedBulk(root){
  bindBulkActions(root,{context:()=>clone(ST),existing:()=>ST.mods,commit:modules=>{const candidate=clone(ST);candidate.mods.push(...modules);ST=validateState(candidate);save();render();flash(modules.length+' modules added');}});
}
/* ===== END BULK ENTRY ===== */
