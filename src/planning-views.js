/* ===== PLANNING VIEWS ===== */
// keep unit totals separate from overlapping programme checklists
function graduationProgress(st=ST) {
  const target=planTargetUnits(st),completed=completedUnits(st);
  const covered=Math.max(completed,st.mods.filter(m=>!(m.final&&['F','U','CU'].includes(m.grade))).reduce((n,m)=>n+m.units,0));
  return {target,completed,covered,planned:Math.max(0,covered-completed),remaining:target===null||target===undefined?null:Math.max(0,target-covered)};
}
function progressBar(done,planned,target,big=false) {
  if(!target)return '';
  const a=Math.max(0,Math.min(100,done/target*100)),b=Math.max(0,Math.min(100-a,(planned-done)/target*100));
  return `<div class="bar ${big?'big':''}" aria-label="${done} completed, ${planned} covered, ${target} target"><span class="bt" style="width:${a}%"></span><span class="bp" style="width:${b}%"></span></div>`;
}
function renderReq(v) {
  const rows=requirements(ST),groups=[...new Set(rows.map(r=>r.g))],summary=graduationProgress(),courses=compulsoryProgress(ST);
  const personal=typeof isPersonalPlan==='function'&&isPersonalPlan();
  const perCourseRows=courses.length&&courses.every(r=>r.codes.length===1&&rows.some(row=>row.n===r.codes[0]||row.n.startsWith(r.codes[0]+' ')));
  v.innerHTML=`<h2>Graduation requirements</h2><p class="muted small">${esc(DEGREE?.name || 'Choose a degree in Settings')}${additionalParts().length?' · primary degree requirements below':''}</p><div class="card overall-progress" data-overall-progress><div class="row between wrap gap"><b>Overall unit coverage</b><span>${summary.completed} completed · ${summary.planned} future units planned · ${summary.remaining===null?'overall target not set':summary.remaining+' unplanned'}</span></div>${progressBar(summary.completed,summary.covered,summary.target,true)}<p class="small muted">${summary.covered} / ${summary.target ?? 'unknown'} units covered by your plan. Completed credit needs a final passing result; planned credit assumes a pass. The header’s Units taken is workload through the current semester, including unfinished/failed attempts. Shared courses count once overall.</p></div>`;
  if(!perCourseRows && courses.length)v.insertAdjacentHTML('beforeend',`<div class="card"><h3>Required modules</h3><p class="small muted">${DEGREE.courseCohortVerified?'Cohort course list researched.':'Dated or partial course list: check the conditions below.'} Alternative groups need the stated number of distinct courses.</p><table class="tbl req"><thead><tr><th>Module / choice</th><th>Status</th><th>Your plan / expected</th><th>Plan missing course</th></tr></thead><tbody>${courses.map((r,i)=>{
    const ms=ST.mods.filter(m=>r.codes.includes(m.code)),status=r.status==='Missing'?'Not planned / check':r.status;
    return `<tr><td><b>${esc(r.codes.join(' / '))}</b>${r.name===r.codes.join(' / ')?'':`<div class="small muted">${esc(r.name)}</div>`}<div class="small">Choose ${r.choose || 1}${r.units===null?'':` · ${r.units} units`}</div>${r.notes||r.source?`<details class="small"><summary>Conditions / source</summary>${esc(r.notes || '')}${r.source?` <a href="${esc(r.source)}" target="_blank" rel="noopener">Official curriculum</a>`:''}</details>`:''}</td><td><span class="st ${r.status==='Completed'?'done':r.status==='Planned'?'track':'gap'}">${status}</span></td><td class="small">${ms.map(m=>esc(m.code)+' · '+esc(semLabel(m.sem))+(m.final?' · '+esc(m.grade):'')).join('<br>') || '—'}</td><td><select aria-label="Course choice" data-choice="${i}">${r.codes.map(code=>`<option>${esc(code)}</option>`).join('')}</select><button class="btn sm" data-required="${i}">Add to plan</button></td></tr>`;
  }).join('')}</tbody></table></div>`);
  if(!courses.length && DEGREE?.manualChecks?.length)v.insertAdjacentHTML('beforeend',`<div class="card"><h3>Required subjects and programme checks</h3>${DEGREE.manualChecks.map(m=>`<p><b>${esc(m.name)}</b> <span class="st idle">Manual check</span><br>${esc(m.detail)}</p>`).join('')}</div>`);
  v.insertAdjacentHTML('beforeend',groups.map(group=>`<div class="card"><h3>${esc(group)}</h3><table class="tbl req"><thead><tr><th>Requirement</th><th>Unit coverage</th><th>Status</th><th>Expected</th><th>Courses</th></tr></thead><tbody>${rows.filter(r=>r.g===group).map(r=>`<tr><td>${esc(r.n)}</td><td>${progressBar(r.tk,r.pl,r.need)}<span class="small">${r.tk} ${personal?'taken':'completed'} / ${r.pl} covered / ${r.need} ${r.count?'courses':'units'}</span></td><td><span class="st ${r.st.s}">${esc(r.st.t)}</span></td><td class="small">${r.eta?esc(semLabel(r.eta)):'—'}</td><td class="small">${esc(r.d)}</td></tr>`).join('')}</tbody></table></div>`).join(''));
  v.insertAdjacentHTML('beforeend',overlapCoverageHTML(ST));
  renderAdditionalRequirements(v);
  v.insertAdjacentHTML('beforeend',`<details class="card"><summary>Curriculum conditions, notes and official sources</summary>${(DEGREE?.manualChecks || []).map(m=>`<p><b>${esc(m.name)}</b><br>${esc(m.detail)} ${m.source?`<a href="${esc(m.source)}" target="_blank" rel="noopener">Official source</a>`:''}</p>`).join('')}<ul>${(DEGREE?.notes || []).map(n=>`<li>${esc(n)}</li>`).join('')}</ul>${(DEGREE?.sources || []).map(([label,url])=>`<p><a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a></p>`).join('')}<p>Category assignments, elective baskets, waivers, residency and sharing approvals need separate checks. Unit coverage alone does not certify graduation.</p></details>`);
  v.querySelectorAll('[data-required]').forEach(button=>button.onclick=()=>{const i=+button.dataset.required,r=courses[i],code=v.querySelector(`[data-choice="${i}"]`).value,old=ST.mods.find(m=>m.code===code);const timing=requiredTiming(ST,code);editModule(old?.id,timing.sem&&semIdx(timing.sem)>=semIdx(ST.currentSem)&&SEMS.some(s=>s.id===timing.sem)?timing.sem:ST.currentSem);if(old)return;$('#f-code').value=code;$('#f-code').dispatchEvent(new Event('input'));$('#f-title').value=courseInfo(code)?.t || r.name;$('#f-units').value=courseInfo(code)?.u ?? r.units ?? 0;const role=requiredRole(ST,code,r);if(CATS[role.cat])$('#f-cat').value=role.cat;});
}
function catalogueForLegacyMinor(id) {
  const name=MINORS[id]?.name.replace(/^Minor in\s+/i,'').toLowerCase();
  return (CONFIG.additionalProgrammes?.minors || []).find(m=>m.name.toLowerCase()===name)?.id;
}
function minorCardSpecs() {
  const specs=[],represented=new Set();
  for(const [id,def] of Object.entries(MINORS)) {
    const catalogueId=catalogueForLegacyMinor(id);if(catalogueId)represented.add(catalogueId);
    const progress=minorProgress(ST)[id],part=additionalParts().find(p=>p.type==='minor'&&p.id===catalogueId);
    specs.push({key:'legacy-'+id,legacyId:id,catalogueId,name:def.name,host:def.host,units:def.totalUnits ?? additionalEntry('minor',catalogueId)?.minimumUnits ?? null,notes:def.notes || [],sources:part?.sources || [],part,slots:def.slots.map((s,i)=>({...s,options:s.opts.filter(c=>/^[A-Z][A-Z0-9-]{1,23}$/.test(c)),module:ST.mods.find(m=>m.code===(progress.slots[i].code || '').split(' ')[0]),units:s.units || 4,required:true}))});
  }
  for(const p of additionalParts().filter(p=>p.type==='minor'&&!represented.has(p.id))) {
    const used=new Set(),slots=[];
    const add=(r,suggested=false)=>{
      const matches=ST.mods.filter(m=>r.codes.includes(m.code)&&!(m.final&&['F','U','CU'].includes(m.grade))&&!used.has(m.id));
      for(let i=0;i<(r.choose || 1);i++){const module=matches[i];if(module)used.add(module.id);slots.push({name:r.name,options:r.codes,module,units:r.units===null?null:r.units/(r.choose || 1),required:!suggested,notes:r.notes || ''});}
    };
    p.required.forEach(r=>add(r));
    if(!p.adjusted)(CONFIG.additionalProgrammes?.suggestedRoutes?.[p.id] || []).forEach(r=>add(r,true));
    specs.push({key:p.key,catalogueId:p.id,name:p.name,host:additionalEntry('minor',p.id)?.faculty || '',units:p.units,notes:p.notes,sources:p.sources,excluded:p.excluded,slots,part:p});
  }
  return specs;
}
function minorCardModules(spec) {
  const map=new Map(spec.slots.filter(s=>s.module).map(s=>[s.module.id,s.module]));
  const part=spec.part || additionalParts().find(p=>p.type==='minor'&&p.id===spec.catalogueId);
  if(part)componentModules(ST,part).forEach(m=>map.set(m.id,m));
  return [...map.values()].filter(m=>!(m.final&&['F','U','CU'].includes(m.grade)));
}
// choice baskets keep alternatives visible without presenting every listed course as compulsory
function minorBasketChecks(spec, codes) {
  const rules=spec.part?.basketRules;if(!rules)return [];
  const unique=[...new Set(codes)],issues=[];
  for(const group of rules.equivalentSubjects || [])if(unique.filter(c=>group.includes(c)).length>1)issues.push('Equivalent courses count as one subject: '+group.join(' / '));
  for(const [area,options] of Object.entries(rules.areas || {}))if(unique.filter(c=>options.includes(c)).length>rules.maxPerArea)issues.push('Maximum '+rules.maxPerArea+' upper-level courses in '+area+'.');
  return issues;
}
function minorBasketHTML(spec) {
  if(!spec.part)return '';
  const p=spec.part,issues=minorBasketChecks(spec,minorCardModules(spec).map(m=>m.code));
  return `<section class="minor-baskets"><h4>Required modules & choice baskets</h4><p class="small muted">${p.adjusted?'Student-adjusted rules':p.verified?'Published rules for this cohort':'Reference rules: confirm applicability to your cohort'} · ${p.researchYear?'curriculum baseline '+p.researchYear:''}. Basket conditions and unit coverage are separate checks.</p>${!p.required.length&&!p.baskets?.length?'<p class="small">Detailed course rules are not available in this bundle. See the source and conditions below.</p>':''}${p.required.map(r=>`<details open><summary><b>${esc(r.name)}</b> · choose ${r.choose || 1}${r.units==null?'':` · ${r.units} units`}</summary><p class="small">${esc(r.codes.join(' / '))}</p>${r.notes?`<p class="small muted">${esc(r.notes)}</p>`:''}</details>`).join('')}${(p.baskets || []).map(b=>`<details open><summary><b>${esc(b.name)}</b>${b.choose?' · choose '+b.choose:''}${b.units?' · '+b.units+' units':''}</summary><p class="small">${esc(b.detail || b.notes || '')}</p>${b.codes?.length?`<p class="small">${esc(b.codes.join(' / '))}</p><p class="small muted">Matching courses in your plan: ${ST.mods.filter(m=>b.codes.includes(m.code)).map(m=>esc(m.code)+' · '+(m.final&&['F','U','CU'].includes(m.grade)?'Failed':taken(ST,m)?'Completed':'Planned')).join(', ') || 'None yet'}. Review basket conditions before counting.</p>`:''}${b.source?`<a class="small" href="${esc(b.source)}" target="_blank" rel="noopener">Official basket source</a>`:''}</details>`).join('')}${p.basketRules?.areas?`<details><summary>Upper-level courses by area · maximum ${p.basketRules.maxPerArea} per area</summary>${Object.entries(p.basketRules.areas).map(([area,codes])=>`<p class="small"><b>${esc(area)}</b>: ${esc(codes.join(', '))}</p>`).join('')}</details>`:''}<details open><summary>Basket conditions & eligibility</summary><ul class="small">${p.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul></details>${issues.map(t=>`<p class="bad small">${esc(t)}</p>`).join('')}</section>`;
}
let minorSearchQuery='';
function renderMinor(v) {
  const specs=minorCardSpecs();
  v.innerHTML=`<h2>Minor planner</h2><p class="muted">Search for a minor to show its card and compare options. These are planning selections, not an official declaration. Add suggested courses only after reviewing choices and semesters.</p><div class="card form"><label>Search minors<input type="search" id="minor-search" placeholder="Name or faculty, e.g. Statistics" value="${esc(minorSearchQuery)}" autocomplete="off"></label><div id="minor-results" aria-live="polite"></div></div><div id="minor-cards" class="minor-cards">${specs.map(spec=>{
    const modules=minorCardModules(spec),done=modules.filter(m=>taken(ST,m)).reduce((n,m)=>n+m.units,0),covered=modules.reduce((n,m)=>n+m.units,0),open=spec.slots.filter(s=>!s.module),newUnits=open.reduce((n,s)=>n+(s.units || 0),0),left=spec.units===null?null:Math.max(0,spec.units-covered),ueTarget=DEGREE?.requirements?.find(r=>r.categories.includes('UE'))?.units,ueUsed=ST.mods.filter(m=>m.cat==='UE'&&!(m.final&&['F','U','CU'].includes(m.grade))&&!(spec.slots.some(s=>!s.module&&s.suggExch)&&m.exch&&m.code==='MINOR-EX')).reduce((n,m)=>n+m.units,0),latest=modules.slice().sort((a,b)=>semIdx(b.sem)-semIdx(a.sem))[0]?.sem;
    return `<article class="card minor" data-minor-card="${esc(spec.key)}"><div class="row between wrap gap"><h3>${esc(spec.name)}</h3><span class="st ${modules.length?'track':'idle'}">${modules.length?'In your plan':'Not added'}</span></div><p class="muted small">${esc(spec.host)}</p>${spec.excluded?'<p class="bad">The published restrictions exclude this combination; check the host rules before relying on it.</p>':''}${progressBar(done,covered,spec.units)}<p><b>${done}</b> completed · <b>${covered}</b> covered / ${spec.units ?? 'unknown'} target units</p>${minorBasketHTML(spec)}${spec.slots.length?`<table class="tbl compact"><thead><tr><th>Slot / course choices</th><th>Status</th><th>Semester</th></tr></thead><tbody>${spec.slots.map(slot=>`<tr><td>${esc(slot.name)}${!slot.required?' <span class="small muted">(suggested route)</span>':''}<div class="small muted">${esc(slot.options.join(' / '))}</div></td><td><span class="st ${slot.module?(taken(ST,slot.module)?'done':'track'):'idle'}">${slot.module?esc(slot.module.code)+' · '+(taken(ST,slot.module)?'Completed':'Planned'):'Open'}</span></td><td class="small">${slot.module?esc(semLabel(slot.module.sem)):slot.sugg?esc(semLabel(slot.sugg)):'Review suggestion'}</td></tr>`).join('')}</tbody></table>`:'<p>No fixed course suggestions apply here. Choose from the published baskets above; open subject/level baskets need your course selection.</p>'}<div class="kv"><span>New units in the displayed suggestions (known values)</span><b>${newUnits}</b></div><div class="kv"><span>Units still needed against this target</span><b>${left ?? 'Check programme total'}</b></div><div class="kv"><span>Free UE after displayed suggestions (estimate)</span><b>${ueTarget===undefined?'Check degree rules':open.some(s=>s.units===null)?'Enter missing course units':ueTarget-ueUsed-newUnits}</b></div><div class="kv"><span>Latest course already in your plan</span><b>${latest?esc(semLabel(latest)):'Not planned'}</b></div><p class="small muted">${spec.part?'Open baskets, approved variants and sharing limits may require other courses; the displayed suggestions are not a complete graduation audit.':'Original minor slots and notes are retained.'}</p><div class="row gap wrap"><button class="btn primary" data-add-suggested="${esc(spec.key)}">Add suggested courses</button>${spec.part?`<button class="btn" data-adjust-programme="${esc(spec.key)}">Adjust rules</button><button class="btn sm" data-remove-minor="${esc(spec.catalogueId)}">Remove card</button>`:''}</div><details><summary>Conditions and official sources</summary><ul>${spec.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>${spec.sources.map(([label,url])=>`<p><a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a></p>`).join('')}</details></article>`;
  }).join('') || '<div class="card">Search above to add your first minor card.</div>'}</div>`;
  const search=()=>{
    minorSearchQuery=$('#minor-search').value;const q=minorSearchQuery.trim().toLowerCase(),shown=new Set(specs.map(s=>s.catalogueId));
    const matches=(CONFIG.additionalProgrammes?.minors || []).filter(m=>additionalAvailable(m,ST.matricYear)&&(!q||(m.name+' '+m.faculty).toLowerCase().includes(q)));
    $('#minor-results').innerHTML=!q?'<p class="small muted">Type a minor name or faculty to search the catalogue.</p>':`<p class="small">${matches.length} matching minor(s)</p>${matches.slice(0,20).map(m=>`<div class="row between gap"><span><b>${esc(m.name)}</b> <span class="small muted">${esc(m.faculty)}</span></span><button class="btn sm" data-show-minor="${esc(m.id)}">${shown.has(m.id)?'View card':'Show card'}</button></div>`).join('')}${matches.length>20?'<p class="small muted">Narrow the search to see more results.</p>':''}`;
    v.querySelectorAll('[data-show-minor]').forEach(button=>button.onclick=()=>{const id=button.dataset.showMinor,existing=specs.find(s=>s.catalogueId===id);if(existing){v.querySelector(`[data-minor-card="${existing.key}"]`).scrollIntoView?.({block:'start',behavior:'smooth'});return;}try{const next=clone(ST);next.combination=clone(getCombination());next.combination.minors.push(id);ST=validateState(next);minorSearchQuery='';save();render();}catch(e){errorMessage(e);}});
  };
  $('#minor-search').oninput=search;search();
  v.querySelectorAll('[data-add-suggested]').forEach(button=>button.onclick=()=>reviewMinorSuggestions(button.dataset.addSuggested));
  v.querySelectorAll('[data-adjust-programme]').forEach(button=>button.onclick=()=>adjustProgramme(button.dataset.adjustProgramme));
  v.querySelectorAll('[data-remove-minor]').forEach(button=>button.onclick=()=>{const id=button.dataset.removeMinor,next=clone(ST);next.combination=clone(getCombination());next.combination.minors=next.combination.minors.filter(x=>x!==id);delete next.combination.assignments['minor-'+id];delete next.combination.adjustments['minor-'+id];ST=validateState(next);save();render();});
}
function suggestionSemester(code,hint,exchange=false) {
  if(hint&&SEMS.some(s=>s.id===hint))return hint;
  const candidates=SEMS.filter(s=>s.type!==3&&semIdx(s.id)>=semIdx(ST.currentSem)&&(exchange||!ST.exchangeSems.includes(s.id)));
  return (candidates.find(s=>checkPrereq(ST,code,s.id).ok!==false)||candidates[0]||SEMS[SEMS.length-1]).id;
}
function reviewMinorSuggestions(key,programmeSpec) {
  const spec=programmeSpec || minorCardSpecs().find(s=>s.key===key);if(!spec)return;
  const used=new Set(spec.slots.filter(s=>s.module).map(s=>s.module.code));
  const rows=spec.slots.filter(s=>!s.module).map(slot=>{
    const hint=slot.sugg,kind=SEMS.find(s=>s.id===hint)?.type;
    const choices=slot.options.filter(code=>!used.has(code)&&!ST.mods.some(m=>m.code===code));
    choices.sort((a,b)=>{const score=code=>{const d=courseInfo(code,ST,hint || ST.currentSem)||PREREQ[code];return !d?.s?.length?10:kind&&!d.s.includes(kind)?20:0;};return score(a)-score(b);});
    const code=choices.find(c=>!minorBasketChecks(spec,[...used,c]).length) || choices[0] || slot.options.find(c=>!used.has(c)) || '';if(code)used.add(code);
    return {slot,code,options:[...new Set([code,...slot.options])].filter(Boolean),units:slot.options.length===1&&slot.units!==null?slot.units:courseInfo(code)?.u ?? PREREQ[code]?.u ?? slot.units ?? '',sem:suggestionSemester(code,hint,slot.suggExch),exchange:!!slot.suggExch};
  });
  const placeholders=ST.mods.filter(m=>isExchangeModule(m)&&/^(MINOR-EX|EXCHANGE|EX-)/.test(m.code));
  modal('Suggested courses · '+spec.name,`<div class="form"><p>Review each course, unit value and semester. Only the listed courses will be added; existing modules and grades stay intact. Suggestions can leave open baskets unresolved.</p>${rows.length?`<table class="tbl compact"><thead><tr><th>Course / slot</th><th>Units</th><th>Semester</th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td><label>${esc(r.slot.name)}<select data-pick-code="${i}">${r.options.map(c=>`<option>${esc(c)}</option>`).join('')}</select></label>${r.exchange?`<label class="chk"><input type="checkbox" data-pick-exchange="${i}" checked>Exchange mapping</label><label>Use existing placeholder<select data-pick-reuse="${i}"><option value="">Add new course</option>${placeholders.map((m,j)=>`<option value="${esc(m.id)}" ${j===0?'selected':''}>${esc(m.code)} → selected mapping</option>`).join('')}</select></label>`:''}</td><td><input aria-label="Suggested units" data-pick-units="${i}" type="number" min="0" value="${r.units}" style="width:65px"></td><td><select aria-label="Suggested semester" data-pick-sem="${i}">${SEMS.map(s=>`<option value="${s.id}" ${s.id===r.sem?'selected':''}>${esc(s.label)}</option>`).join('')}</select><div class="small muted" data-pick-warning="${i}"></div></td></tr>`).join('')}</tbody></table>`:'<p>The displayed coded slots are already covered, or no course list is bundled. Add approved electives below if needed.</p>'}${spec.part?.baskets?.length?`<details open><summary>Choose elective basket courses</summary><p class="small muted">Select course options below, then add them to the editable list. Check the stated basket rules; options are not all compulsory.</p>${spec.part.baskets.map((b,i)=>`<details><summary>${esc(b.name)}</summary><p class="small">${esc(b.detail || b.notes || '')}</p>${(b.codes || []).map(code=>`<label class="chk"><input type="checkbox" data-basket-option="${esc(code)}">${esc(code)}${courseInfo(code)?.t?' · '+esc(courseInfo(code).t):''}</label>`).join('') || '<p class="small">This is an open subject/level basket. Enter your eligible course in the list below.</p>'}</details>`).join('')}<button class="btn sm" id="minor-use-basket" type="button">Add selected basket courses to list</button></details>`:''}<label>Other approved courses (optional; CODE, units, semester — one per line)<textarea id="minor-extra-courses" rows="3" placeholder="DEMO3000, 4, Y3S1"></textarea></label><p class="small muted">Reusing an exchange placeholder replaces its code/title with the selected mapping while keeping its other information. An exchange mapping still needs faculty approval.</p><p id="minor-suggestion-error" class="bad" role="alert"></p></div>`,[{t:'Cancel'},{t:'Add to plan',cls:'primary',fn:()=>{try{
    const next=clone(ST),created=[],assigned=spec.slots.filter(s=>s.module).map(s=>s.module.id),picked=new Set(),reused=new Set();
    rows.forEach((r,i)=>fail($(`[data-pick-units="${i}"]`).value.trim()!=='','Enter units for every suggested course.'));
    const picks=rows.map((r,i)=>({code:$(`[data-pick-code="${i}"]`).value,units:+$(`[data-pick-units="${i}"]`).value,sem:$(`[data-pick-sem="${i}"]`).value,exchange:!!$(`[data-pick-exchange="${i}"]`)?.checked,reuse:$(`[data-pick-reuse="${i}"]`)?.value || '',slot:r.slot.name}));
    $('#minor-extra-courses').value.split('\n').filter(s=>s.trim()).forEach((line,i)=>{const a=line.split(',').map(s=>s.trim());fail(a.length===3&&a.every(Boolean),'Extra course line '+(i+1)+': use CODE, units, semester.');picks.push({code:a[0].toUpperCase(),units:+a[1],sem:a[2].toUpperCase(),exchange:false,reuse:'',slot:''});});
    const basketIssues=minorBasketChecks(spec,[...spec.slots.filter(s=>s.module).map(s=>s.module.code),...picks.map(p=>p.code)]);fail(!basketIssues.length,basketIssues.join(' '));
    for(const p of picks){codeValue(p.code,'Suggested course');num(p.units,'Suggested units');fail(SEMS.some(s=>s.id===p.sem),'Choose a valid semester.');fail(!picked.has(p.code),'Choose distinct courses; '+p.code+' was selected twice.');picked.add(p.code);
      const existing=next.mods.find(m=>m.code===p.code);if(existing){fail(!(existing.final&&['F','U','CU'].includes(existing.grade)),p.code+' already has a failed result. Edit its record or choose an approved alternative.');assigned.push(existing.id);continue;}
      const title=courseInfo(p.code,next,p.sem)?.t || PREREQ[p.code]?.t || p.code;
      let module;
      if(p.reuse){fail(p.exchange,'A placeholder can only be mapped as an exchange course.');fail(!reused.has(p.reuse),'Use each exchange placeholder only once.');reused.add(p.reuse);module=next.mods.find(m=>m.id===p.reuse);fail(module?.exch,'Choose an existing exchange placeholder.');fail(module.sem===p.sem&&module.units===p.units,'The placeholder keeps its existing semester and units. Match those values or add a new course.');module.code=p.code;module.title=title+' (exchange mapping)';}
      else{module=M({code:p.code,title,units:p.units,sem:p.sem,cat:'UE',exch:p.exchange,grading:p.exchange?'EXCH':'G'});next.mods.push(module);created.push(module.id);}
      if(spec.legacyId){module.minor=spec.legacyId;module.minorSlot=p.slot;}assigned.push(module.id);
    }
    if(spec.part?.type==='major'){next.combination=clone(getCombination(next));next.combination.assignments[spec.part.key]=[...new Set([...(next.combination.assignments[spec.part.key] || []),...assigned])];}
    if(spec.catalogueId){next.combination=clone(getCombination(next));if(!next.combination.minors.includes(spec.catalogueId))next.combination.minors.push(spec.catalogueId);const partKey='minor-'+spec.catalogueId;next.combination.assignments[partKey]=[...new Set([...(next.combination.assignments[partKey] || []),...assigned])];}
    ST=validateState(next);save();render();flash(created.length+' course(s) added; existing courses retained');
  }catch(e){$('#minor-suggestion-error').textContent=e.message;return false;}}}]);
  if($('#minor-use-basket'))$('#minor-use-basket').onclick=()=>{
    const area=$('#minor-extra-courses'),already=new Set([...ST.mods.map(m=>m.code),...rows.map((r,i)=>$(`[data-pick-code="${i}"]`).value),...area.value.split('\n').map(line=>line.split(',')[0].trim().toUpperCase())]);
    const codes=[...new Set([...document.querySelectorAll('[data-basket-option]:checked')].map(el=>el.dataset.basketOption))].filter(c=>!already.has(c));
    const text=codes.map(code=>`${code}, ${courseInfo(code)?.u ?? 4}, ${suggestionSemester(code)}`).join('\n');
    if(text)area.value+=(area.value.trim()?'\n':'')+text;
  };
  rows.forEach((r,i)=>{const update=()=>{const code=$(`[data-pick-code="${i}"]`).value,sem=$(`[data-pick-sem="${i}"]`).value,result=checkPrereq(ST,code,sem);$(`[data-pick-warning="${i}"]`).textContent=result.ok===true?'Prerequisite course conditions matched':result.issues.join(' · ') || 'Check prerequisites and offering';};$(`[data-pick-code="${i}"]`).onchange=()=>{const info=courseInfo($(`[data-pick-code="${i}"]`).value,ST,$(`[data-pick-sem="${i}"]`).value);if(info)$(`[data-pick-units="${i}"]`).value=info.u;update();};$(`[data-pick-sem="${i}"]`).onchange=update;update();});
}
function reviewSecondMajor(key) {
  const part=additionalParts().find(p=>p.key===key&&p.type==='major');if(!part)return;
  const used=new Set(),slots=[];
  for(const r of part.required){
    const matches=ST.mods.filter(m=>r.codes.includes(m.code)&&!(m.final&&['F','U','CU'].includes(m.grade))&&!used.has(m.id));
    for(let i=0;i<(r.choose || 1);i++){const module=matches[i];if(module)used.add(module.id);slots.push({name:r.name,options:r.codes,module,units:r.units===null?null:r.units/(r.choose || 1),required:true,notes:r.notes || ''});}
  }
  reviewMinorSuggestions(key,{key,name:part.name,units:part.units,slots,part});
}
/* ===== END PLANNING VIEWS ===== */
