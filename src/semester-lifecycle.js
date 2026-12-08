/* ===== SEMESTER LIFECYCLE ===== */
// a year-long course only needs its final result in its last recorded semester
function activeInSemester(module,sem) { return module.sem===sem || Object.hasOwn(module.split || {},sem); }
function resultSemester(module) {
  return [module.sem,...Object.keys(module.split || {})].filter(s=>semIdx(s)>=0).sort((a,b)=>semIdx(b)-semIdx(a))[0] || module.sem;
}
function pendingSemesterResults(st=ST) {
  return st.mods.filter(m=>activeInSemester(m,st.currentSem)&&semIdx(resultSemester(m))<=semIdx(st.currentSem)&&!m.final);
}
function nextPlanSemester(st=ST) {
  let i=semIdx(st.currentSem)+1;
  while(SEMS[i]?.type===3&&!st.mods.some(m=>activeInSemester(m,SEMS[i].id)))i++;
  return SEMS[i] || null;
}
function preferredTimetableSemester(st=ST) {
  const available=ttSems();
  return (available.find(s=>s.id===st.currentSem)||available.find(s=>semIdx(s.id)>semIdx(st.currentSem))||available[available.length-1])?.id || null;
}
function alignSemesterViews() {
  // invalidate old asynchronous timetable draws while retaining every saved class choice
  TT_SEQ++;TT_SEM=preferredTimetableSemester();TT_PICK=null;TTC.ay={};
}
function closeSem() {
  const pending=pendingSemesterResults();
  if(pending.length)return modal('Results still pending',`<p>Finalise the result for ${pending.map(m=>esc(m.code)).join(', ')} before closing ${esc(semLabel(ST.currentSem))}. Credit-only and exchange courses need a final CS/CU result too.</p>`,[{t:'OK'}]);
  if(!ST.gradesOut)return modal('Review results first','<p>Switch on “Grades are out” and review your final results before closing this semester.</p>',[{t:'OK'}]);
  const next=nextPlanSemester(),from=ST.currentSem;
  if(!next)return modal('End of your configured plan','<p>This is the last semester in your configured study horizon. Your results remain saved; there is no later semester to move to.</p>',[{t:'OK'}]);
  const continuing=ST.mods.filter(m=>activeInSemester(m,from)&&!m.final&&semIdx(resultSemester(m))>semIdx(from));
  modal('Move to '+next.label+'?',`<p>${ST.mods.some(m=>activeInSemester(m,from))?'All results due this semester are finalised.':'No modules are recorded for this semester.'} ${esc(next.label)} becomes current, its planned modules appear for predictions, and “Grades are out” switches off. Existing modules, grades and timetable choices are retained.</p>${continuing.length?`<p>Continuing courses remain unfinished until their last semester: ${continuing.map(m=>esc(m.code)).join(', ')}.</p>`:''}`,[{t:'Cancel'},{t:'Move on',cls:'primary',fn:()=>{
    if(ST.currentSem!==from||pendingSemesterResults().length){errorMessage(new Error('The plan changed. Review the current semester before closing it.'));return false;}
    const candidate=clone(ST);candidate.currentSem=next.id;candidate.gradesOut=false;ST=validateState(candidate);alignSemesterViews();save();render();
  }}]);
}
/* ===== END SEMESTER LIFECYCLE ===== */
