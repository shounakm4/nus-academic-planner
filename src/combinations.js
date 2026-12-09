/* ===== DEGREE COMBINATIONS ===== */
// selections describe a student's plan; admission and approved overlaps remain separate checks
function emptyCombination() { return {secondDegree:null,secondMajors:[],minors:[],totalUnits:null,assignments:{},adjustments:{}}; }
function getCombination(st=ST) { return st.combination || emptyCombination(); }
function additionalEntry(kind,id) { return (CONFIG.additionalProgrammes?.[kind==='major'?'secondMajors':'minors'] || []).find(x=>x.id===id); }
function additionalAvailable(entry,year) { return year>=(entry.startYear || 2000)&&(entry.endYear===undefined||year<=entry.endYear); }
function canonicalDegree(id) { const p=programmeById(id);return p?.courseProgrammeId || id; }
function additionalParts(st=ST) {
  const combo=getCombination(st),parts=[];
  if(combo.secondDegree) {
    const cfg=resolveDegree(combo.secondDegree,st.matricYear);
    if(cfg)parts.push({key:'degree-'+combo.secondDegree,id:combo.secondDegree,type:'degree',kind:'Second degree',name:cfg.programmeName || cfg.name,units:cfg.totalUnits,required:cfg.requiredCourses || [],notes:['Single-degree reference curriculum: confirm waivers and substitutions under your approved double-degree programme.',...(cfg.notes || []),...(cfg.manualChecks || []).map(x=>x.name+': '+x.detail)],sources:cfg.sources || [],verified:cfg.courseCohortVerified,gradingSystem:cfg.gradingSystem,durationYears:cfg.durationYears});
  }
  for(const [kind,ids] of [['major',combo.secondMajors],['minor',combo.minors]])for(const id of ids) {
    const entry=additionalEntry(kind,id);if(!entry)continue;
    const version=[...(entry.versions || [])].filter(v=>v.fromYear<=st.matricYear).sort((a,b)=>b.fromYear-a.fromYear)[0];
    parts.push({key:kind+'-'+id,id,type:kind,kind:kind==='major'?'Second major':'Minor',name:entry.name,units:version?.units ?? entry.minimumUnits ?? null,required:version?.required || [],basketRules:version?.basketRules || null,baskets:version?.baskets || [],coverage:version?.coverage || 'unresearched',researchYear:version?.fromYear ?? null,notes:[...(CONFIG.additionalProgrammes?.notes || []),...(entry.type?[entry.type+' programme: check declaration/application rules.']:[]),...(entry.notes || []),...(entry.curriculumEndYear!==undefined?['This curriculum is discontinued for admission cohorts after '+entry.curriculumEndYear+'. Retained for historical planning; do not treat it as an available new programme.']:[]),...(entry.curriculumStartYear!==undefined?['Published curriculum begins with admission cohort '+entry.curriculumStartYear+'. Check eligibility for earlier cohorts.']:[]),...(version?.notes || []),...(entry.availableFromYear?['Offering starts in AY'+entry.availableFromYear+'/'+String(entry.availableFromYear+1).slice(2)+'; check declaration timing and access for your cohort.']:[]),...(!version?['Detailed cohort course rules are not bundled. Add your approved compulsory choices with Adjust rules, and assign electives in module editors.']:[])],sources:[['Official programme',entry.source],...(entry.eligibilitySource?[['Eligibility restrictions',entry.eligibilitySource]]:[]),...(version?.sources || [])],minimumOnly:version?.units==null,unavailable:!additionalAvailable(entry,st.matricYear),verified:!!version?.verifiedCohorts?.includes(st.matricYear),excluded:(entry.excludedPrimaryIds || []).some(id=>[canonicalDegree(st.degree),canonicalDegree(combo.secondDegree)].includes(canonicalDegree(id)))});
  }
  return parts.map(p=>{
    const a=combo.adjustments[p.key];
    return a?{...p,units:a.units,required:a.required,basketRules:null,baskets:[],coverage:'student-adjusted',notes:[...p.notes,...(a.notes?[a.notes]:[])],adjusted:true}:p;
  });
}
function allRequiredCourses(st=ST) { return [...(DEGREE?.requiredCourses || []),...additionalParts(st).flatMap(p=>p.required)]; }
function planTargetUnits(st=ST) { const c=getCombination(st);return c.totalUnits ?? (c.secondDegree?null:DEGREE?.totalUnits); }
function componentModules(st,p) {
  const assigned=new Set(getCombination(st).assignments[p.key] || []),codes=new Set([...p.required.flatMap(r=>r.codes),...(p.baskets || []).flatMap(b=>b.codes || [])]);
  return st.mods.filter(m=>assigned.has(m.id)||codes.has(m.code));
}
function componentProgress(st,p) {
  const eligible=componentModules(st,p).filter(m=>!(m.final&&['F','U','CU'].includes(m.grade)));
  return {planned:eligible.reduce((n,m)=>n+m.units,0),done:eligible.filter(m=>taken(st,m)).reduce((n,m)=>n+m.units,0),courses:p.required.map(r=>{
    const codes=[...new Set(eligible.filter(m=>r.codes.includes(m.code)).map(m=>m.code))],done=[...new Set(eligible.filter(m=>taken(st,m)&&r.codes.includes(m.code)).map(m=>m.code))];
    return {...r,status:done.length>=(r.choose || 1)?'Completed':codes.length>=(r.choose || 1)?'Planned':'Missing'};
  })};
}
function validateCombination(st) {
  if(st.combination===undefined)return;
  const c=st.combination;fail(record(c),'Degree combination must be an object.');
  fail(c.secondDegree===null || typeof c.secondDegree==='string','Second degree must be a preset id or null.');
  if(c.secondDegree){fail(!!programmeById(c.secondDegree),'Choose a catalogue second degree.');fail(!!resolveDegree(c.secondDegree,st.matricYear),'Second degree is unavailable for this admission cohort.');fail(canonicalDegree(c.secondDegree)!==canonicalDegree(st.degree),'Choose a different second degree from your primary degree.');}
  for(const [kind,ids] of [['major',c.secondMajors],['minor',c.minors]]) {
    list(ids,kind+' selections');fail(ids.length<=10,'Select up to 10 '+kind+' programmes.');fail(new Set(ids).size===ids.length,'Duplicate '+kind+' selection.');
    ids.forEach(id=>{const entry=additionalEntry(kind,id);fail(!!entry,'Unknown '+kind+' selection: '+id);fail(additionalAvailable(entry,st.matricYear),entry.name+' is unavailable for this admission cohort.');if(kind==='major')fail(!(entry.primaryProgrammeIds || []).some(p=>canonicalDegree(p)===canonicalDegree(st.degree)||canonicalDegree(p)===canonicalDegree(c.secondDegree)),'This subject is already a selected degree; choose a different second major.');});
  }
  if(c.totalUnits!==null)num(c.totalUnits,'Combined graduation target',1,2000);
  fail(record(c.assignments)&&record(c.adjustments),'Combination assignments and adjustments must be objects.');
  const parts=additionalParts(st),keys=new Set(parts.map(p=>p.key));
  for(const [key,ids] of Object.entries(c.assignments)){fail(keys.has(key),'Assignment refers to an unselected programme.');list(ids,'Assigned modules');ids.forEach(id=>ident(id,'Assigned module id'));fail(new Set(ids).size===ids.length,'Duplicate module assignment.');}
  for(const [key,a] of Object.entries(c.adjustments)) {
    fail(keys.has(key)&&record(a),'Adjustment refers to an unselected programme.');if(a.units!==null)num(a.units,'Programme target',1,2000);textValue(a.notes,'Programme notes');list(a.required,'Compulsory groups');
    a.required.forEach(r=>{fail(record(r),'Compulsory group must be an object.');textValue(r.name,'Compulsory group name');list(r.codes,'Compulsory course choices');fail(r.codes.length>0 && new Set(r.codes).size===r.codes.length,'Course choices must be nonempty and distinct.');r.codes.forEach(code=>codeValue(code,'Compulsory course'));num(r.choose,'Number of course choices',1,r.codes.length);fail(Number.isInteger(r.choose),'Number of choices must be a whole number.');if(r.units!==null)num(r.units,'Course units');if(r.source)fail(/^https:\/\//.test(r.source),'Course source must use https.');});
  }
}
// prune only selections invalidated by a primary-degree/cohort change, before its confirmation
function reconcileCombination(st) {
  if(!st.combination)return [];
  const c=st.combination,removed=[];
  if(c.secondDegree&&(!programmeById(c.secondDegree)||!resolveDegree(c.secondDegree,st.matricYear)||canonicalDegree(c.secondDegree)===canonicalDegree(st.degree))){removed.push('second degree');c.secondDegree=null;}
  c.secondMajors=c.secondMajors.filter(id=>{const entry=additionalEntry('major',id),ok=entry&&additionalAvailable(entry,st.matricYear)&&!(entry.primaryProgrammeIds || []).some(p=>canonicalDegree(p)===canonicalDegree(st.degree)||canonicalDegree(p)===canonicalDegree(c.secondDegree));if(!ok)removed.push(entry?.name || id);return ok;});
  c.minors=c.minors.filter(id=>{const entry=additionalEntry('minor',id),ok=entry&&additionalAvailable(entry,st.matricYear);if(!ok)removed.push(entry?.name || id);return ok;});
  const keys=new Set(additionalParts(st).map(p=>p.key));for(const field of ['assignments','adjustments'])for(const key of Object.keys(c[field]))if(!keys.has(key))delete c[field][key];
  return removed;
}
function groupedAdditionalOptions(kind,year=ST.matricYear) {
  const entries=(CONFIG.additionalProgrammes?.[kind==='major'?'secondMajors':'minors'] || []).filter(p=>additionalAvailable(p,year)),groups=[...new Set(entries.map(p=>p.faculty || 'NUS'))].sort();
  return '<option value="">Choose a '+(kind==='major'?'second major':'minor')+'…</option>'+groups.map(group=>`<optgroup label="${esc(group)}">${entries.filter(p=>(p.faculty || 'NUS')===group).map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</optgroup>`).join('');
}
function combinationEditorHTML(prefix) {
  return `<section class="card form combination-editor" id="${prefix}-combination"><h3>Degree combination</h3><p>Add your approved second degree, second majors and minors. Selections organise a plan; they do not apply for a programme or confirm eligibility. Shared-course approvals and programme-specific waivers still need review.</p><div class="two"><label>Second degree faculty<select id="${prefix}-dd-faculty"><option value="">Choose a faculty…</option>${CONFIG.faculties.map(f=>`<option value="${esc(f.id)}">${esc(f.name)}</option>`).join('')}</select></label><label>Second degree<select id="${prefix}-dd-degree" disabled><option value="">Choose a degree…</option></select></label></div><button type="button" class="btn" id="${prefix}-add-degree">Add second degree</button><div class="two"><label>Second major<select id="${prefix}-major">${groupedAdditionalOptions('major')}</select></label><button type="button" class="btn" id="${prefix}-add-major">Add second major</button></div><div class="two"><label>Minor<select id="${prefix}-minor">${groupedAdditionalOptions('minor')}</select></label><button type="button" class="btn" id="${prefix}-add-minor">Add minor</button></div><div id="${prefix}-chosen"></div><label>Approved combined graduation target (units; optional)<input id="${prefix}-combined-units" type="number" min="1" max="2000" placeholder="Confirm from your approved curriculum"></label><p class="small muted">Programme targets are tracked separately. They are never added together automatically. Leave the combined target blank for an unknown double-degree total.</p><p id="${prefix}-combo-error" class="bad" role="alert"></p>${prefix==='s'?`<button type="button" class="btn primary" id="${prefix}-save-combination">Save combination</button>`:''}</section>`;
}
function bindCombinationEditor(prefix,getContext,initial) {
  let draft=clone(initial || emptyCombination());
  const el=id=>$('#'+prefix+'-'+id),error=message=>{el('combo-error').textContent=message;};
  el('combined-units').value=draft.totalUnits ?? '';
  const candidate=()=>({...getContext(),combination:{...clone(draft),totalUnits:el('combined-units').value===''?null:+el('combined-units').value}});
  const draw=()=>{const parts=additionalParts(candidate());el('chosen').innerHTML=parts.length?`<ul>${parts.map(p=>`<li><b>${esc(p.kind)}:</b> ${esc(p.name)} <button type="button" class="btn sm" data-remove-programme="${esc(p.key)}">Remove</button>${p.excluded?'<p class="bad">The published restrictions exclude this primary-degree combination. Confirm an approved exception or remove this selection.</p>':''}</li>`).join('')}</ul><p class="small">After saving, Requirements shows each programme. Use Adjust rules for approved substitutions and module editors to assign electives.</p>`:'<p class="muted">No additional programmes selected.</p>';
    el('chosen').querySelectorAll('[data-remove-programme]').forEach(button=>button.onclick=()=>{const key=button.dataset.removeProgramme;if(key.startsWith('degree-'))draft.secondDegree=null;else if(key.startsWith('major-'))draft.secondMajors=draft.secondMajors.filter(id=>'major-'+id!==key);else draft.minors=draft.minors.filter(id=>'minor-'+id!==key);delete draft.assignments[key];delete draft.adjustments[key];draw();error('');});
  };
  el('dd-faculty').onchange=()=>{el('dd-degree').innerHTML=degreeOptions(el('dd-faculty').value,getContext().matricYear,'');el('dd-degree').disabled=!el('dd-faculty').value;};
  el('add-degree').onclick=()=>{try{const id=el('dd-degree').value;fail(!!id,'Choose a faculty and second degree first.');fail(!draft.secondDegree,'Remove the current second degree before selecting another.');const next=clone(draft);next.secondDegree=id;validateCombination({...getContext(),combination:next});draft=next;error('');draw();}catch(e){error(e.message);}};
  for(const kind of ['major','minor'])el('add-'+kind).onclick=()=>{try{const id=el(kind).value;fail(!!id,'Choose a '+(kind==='major'?'second major':'minor')+' first.');const key=kind==='major'?'secondMajors':'minors',next=clone(draft);next[key].push(id);validateCombination({...getContext(),combination:next});draft=next;error('');draw();}catch(e){error(e.message);}};
  if(prefix==='s')el('save-combination').onclick=()=>{try{const next=validateState(candidate());ST=next;save();render();}catch(e){error(e.message);}};
  const refreshOptions=()=>{for(const kind of ['major','minor']){const old=el(kind).value;el(kind).innerHTML=groupedAdditionalOptions(kind,getContext().matricYear);el(kind).value=old;}};
  refreshOptions();draw();return {read:()=>{const next=candidate();validateCombination(next);return next.combination;},refresh:()=>{refreshOptions();el('dd-degree').innerHTML=degreeOptions(el('dd-faculty').value,getContext().matricYear,'');draw();}};
}
function adjustProgramme(key) {
  const p=additionalParts().find(p=>p.key===key);if(!p)return;
  modal('Adjust '+p.name,`<div class="form"><p>Record your approved programme rules here. You can restore the researched defaults later. This does not grant approval.</p><label>Programme target (units; blank if unknown)<input id="cp-units" type="number" min="1" max="2000" value="${p.units ?? ''}"></label><label>Compulsory courses / choices<textarea id="cp-courses" rows="8">${esc(p.required.map(r=>(r.choose>1?r.choose+': ':'')+r.codes.join(' / ')).join('\n'))}</textarea></label><p class="small">One group per line. <code>DEMO1000</code> requires one course; <code>DEMO2000 / DEMO2001</code> requires either; <code>2: DEMO3000 / DEMO3001 / DEMO3002</code> requires two. Empty means no coded checklist, not no programme requirements.</p><label>Approved conditions / source notes<textarea id="cp-notes" rows="3">${esc(getCombination().adjustments[key]?.notes || '')}</textarea></label><p id="cp-error" class="bad" role="alert"></p></div>`,[{t:'Restore defaults',fn:()=>{const next=clone(ST);next.combination=clone(getCombination());delete next.combination.adjustments[key];ST=validateState(next);save();render();}},{t:'Cancel'},{t:'Save rules',cls:'primary',fn:()=>{try{
    const required=$('#cp-courses').value.split('\n').map(s=>s.trim()).filter(Boolean).map((line,i)=>{const match=line.match(/^(?:(\d+)\s*:\s*)?(.+)$/);fail(!!match,'Check compulsory group '+(i+1));const codes=match[2].split('/').map(s=>s.trim().toUpperCase());const old=p.required.find(r=>JSON.stringify(r.codes)===JSON.stringify(codes)&&(r.choose || 1)===+(match[1] || 1));return old || {id:'custom-'+i,name:codes.join(' / '),codes,choose:+(match[1] || 1),units:null,category:'UE'};});
    const next=clone(ST);next.combination=clone(getCombination());next.combination.adjustments[key]={units:$('#cp-units').value===''?null:+$('#cp-units').value,required,notes:$('#cp-notes').value.trim()};ST=validateState(next);save();render();
  }catch(e){$('#cp-error').textContent=e.message;return false;}}}]);
}
function renderAdditionalRequirements(v,onlyType) {
  const parts=additionalParts().filter(p=>!onlyType||p.type===onlyType);if(!parts.length)return;
  v.insertAdjacentHTML('beforeend',`<section><h2>${onlyType==='minor'?'Selected minors':'Additional programmes'}</h2><p>Exact compulsory codes match automatically. Assign other approved courses in their module editors. Shared matches may appear in several programme checklists, while overall units and GPA count each module once. Unit targets and course matches do not certify completion.</p>${parts.map(p=>{const result=componentProgress(ST,p);return `<div class="card"><h3>${esc(p.kind)} · ${esc(p.name)}</h3>${p.type==='degree'?'<p class="muted">Single-degree reference curriculum. Use Adjust rules to record approved double-degree waivers and substitutions.</p>':''}<p>${result.done} completed / ${result.planned} planned / ${p.units ?? 'unknown'} target units ${p.minimumOnly&&!p.adjusted?'(catalogue minimum; confirm programme total)':''} · ${p.adjusted?'Student-adjusted rules':p.verified?'Cohort course list researched':'Course rules need cohort confirmation'}</p>${p.excluded?'<p class="bad">Published restrictions exclude this combination. Obtain faculty confirmation before relying on it.</p>':''}${p.type==='major'?`<button class="btn primary" data-review-second-major="${esc(p.key)}">Review required / basket courses</button>${minorBasketHTML({part:p,slots:[],catalogueId:p.id})}`:''}<button class="btn" data-adjust-programme="${esc(p.key)}">Adjust rules</button><table class="tbl"><thead><tr><th>Compulsory course / choice</th><th>Status</th><th>Plan</th></tr></thead><tbody>${result.courses.map((r,i)=>`<tr><td>${r.name===r.codes.join(' / ')?'':esc(r.name)+'<br>'}${esc(r.codes.join(' / '))} · choose ${r.choose || 1}</td><td>${r.status}</td><td><select aria-label="${esc(p.name)} course choice" data-extra-choice="${esc(p.key)}-${i}">${r.codes.map(c=>`<option>${esc(c)}</option>`).join('')}</select><button class="btn sm" data-extra-plan="${esc(p.key)}" data-extra-row="${i}">Add to plan</button></td></tr>`).join('')}</tbody></table>${!p.required.length&&!p.baskets?.length?'<p>No detailed compulsory checklist loaded. See the official source and conditions before entering approved rules.</p>':''}<p>Assigned or matched courses: ${esc(componentModules(ST,p).map(m=>m.code).join(', ') || 'none yet')}</p><details><summary>Conditions and sources</summary><ul>${p.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>${p.sources.map(([label,url])=>`<p><a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a></p>`).join('')}</details></div>`;}).join('')}</section>`);
  v.querySelectorAll('[data-adjust-programme]').forEach(button=>button.onclick=()=>adjustProgramme(button.dataset.adjustProgramme));
  v.querySelectorAll('[data-review-second-major]').forEach(button=>button.onclick=()=>reviewSecondMajor(button.dataset.reviewSecondMajor));
  v.querySelectorAll('[data-extra-plan]').forEach(button=>button.onclick=()=>{const p=parts.find(p=>p.key===button.dataset.extraPlan),i=+button.dataset.extraRow,code=v.querySelector(`[data-extra-choice="${p.key}-${i}"]`).value,existing=ST.mods.find(m=>m.code===code);editModule(existing?.id,ST.currentSem);if(!existing){$('#f-code').value=code;$('#f-code').dispatchEvent(new Event('input'));$('#f-title').value=courseInfo(code)?.t || p.required[i].name;$('#f-units').value=courseInfo(code)?.u ?? 4;}const checkbox=document.querySelector(`[data-module-programme="${p.key}"]`);if(checkbox)checkbox.checked=true;});
}
function combinationSummary() {
  const parts=additionalParts();if(!parts.length)return '';
  const combo=getCombination();return `<div class="card note"><b>Your degree combination</b><p>${parts.map(p=>esc(p.kind)+': '+esc(p.name)).join(' · ')}</p><p>${combo.totalUnits?'Combined graduation target: '+combo.totalUnits+' units.':combo.secondDegree?'Combined graduation target is unknown. Set the approved total in Settings.':'Overall target uses your home degree; confirm any extra units in Settings.'} Module units count once overall. This is a planning selection, not programme admission or an overlap approval. ${combo.secondDegree?'GPA is one aggregate estimate, not a separate GPA for each award.':''}</p></div>`;
}
/* ===== END DEGREE COMBINATIONS ===== */
