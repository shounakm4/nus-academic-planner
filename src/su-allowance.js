/* ===== S/U ALLOWANCE ===== */
function suUsage(st) {
  const degree=st.customDegree || resolveDegree(st.degree,st.matricYear);
  const windowYears=degree?.suDefaults?.windowYears || (st.matricYear>=2025?2:1);
  // use the result year, including special terms and year-long courses
  const year=sem=>Number(/^Y(\d+)/.exec(sem)?.[1] || 1);
  const inWindow=year(st.currentSem)<=windowYears;
  const total=st.suTotal,carry=Math.min(total,st.suCarryCap),expiring=total-carry;
  let early=0,late=0,plannedEarly=0,plannedLate=0;
  for(const m of st.mods){
    if(m.grading!=='G' || !(m.su || (m.final && ['S','U'].includes(m.grade))))continue;
    const units=Number(m.units),isEarly=year(resultSemester(m))<=windowYears;
    if(m.final && semIdx(resultSemester(m))<=semIdx(st.currentSem)){if(isEarly)early+=units;else late+=units;}
    else {if(isEarly)plannedEarly+=units;else plannedLate+=units;}
  }
  // spend expiring units first; the flexible pool is shared across every year
  const pools=(e,l)=>({expiring:inWindow?Math.max(0,expiring-e):0,flexible:carry-Math.max(0,e-expiring)-l});
  const actual=pools(early,late),projected=pools(early+plannedEarly,late+plannedLate);
  const left=projected.expiring+projected.flexible,available=actual.expiring+actual.flexible;
  const overdrawn=projected.flexible<0 || (!inWindow && early+plannedEarly>total);
  return {y1:early,early,late,post:inWindow?early+late:late,avail:inWindow?total:Math.min(carry,Math.max(0,total-early)),
    left,available,windowYears,inWindow,expiringCap:expiring,carryCap:carry,
    expiringLeft:actual.expiring,flexibleLeft:actual.flexible,projectedExpiring:projected.expiring,
    projectedFlexible:projected.flexible,planned:plannedEarly+plannedLate,used:early+late,overdrawn};
}
function suBudgetHTML(st) {
  const s=suUsage(st),after=s.windowYears+1,warning=s.overdrawn?'<p class="bad" role="alert">S/U selections exceed your configured allowance. Review the modules and your entitlement in Settings.</p>':'';
  return `<div data-su-budget><h3>S/U allowance</h3><div class="grid2">
    <div class="card"><div class="lbl">${s.inWindow?'Expiring allowance left':'Expired early-study allowance'}</div><div class="num">${s.expiringLeft} <span class="small">units</span></div><p class="small muted">${s.expiringCap} units available only for courses completed by the end of Year ${s.windowYears}.${s.inWindow?' Use these first.':' Unused units have expired.'}</p></div>
    <div class="card"><div class="lbl">Flexible allowance left</div><div class="num">${s.flexibleLeft} <span class="small">units</span></div><p class="small muted">Up to ${s.carryCap} units across all years. Usable now; only the unused balance carries into Year ${after} onward.</p></div>
    </div><p class="small"><b>${s.available} units available now</b> · ${s.used} units exercised (${s.early} in Years 1–${s.windowYears}, ${s.late} later).</p>
    <p class="small muted">${s.planned?`${s.planned} units selected for unfinalised modules. After those selections: ${s.projectedExpiring} expiring + ${s.projectedFlexible} flexible units remain. These selections are predictions, not exercised S/U.`:'No unfinalised S/U selections.'} The flexible allowance is not an additional allocation at Year ${after}.</p>${warning}
    <p class="small muted">Check APC and prior-study adjustments in Settings. <a href="https://www.nus.edu.sg/registrar/academic-information-policies/undergraduate-students/continuation-and-graduation-requirements" target="_blank" rel="noopener">Official NUS S/U policy</a>.</p></div>`;
}
/* ===== END S/U ALLOWANCE ===== */
