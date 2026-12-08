/* ===== MODULE AUTOFILL ===== */
// retain small metadata records in memory, never a second localStorage catalogue
const MODULE_META_CACHE=new Map(),MODULE_META_PENDING=new Map(),MODULE_META_LIMIT=100;
const moduleLookupCode=value=>String(value || '').trim().toUpperCase();
const moduleLookupYear=(matricYear,sem)=>Number(matricYear)+Number(/^Y(\d+)/.exec(sem)?.[1] || 1)-1;
function rememberModuleMeta(key,value){
  MODULE_META_CACHE.delete(key);MODULE_META_CACHE.set(key,{value,expires:Date.now()+300000});
  while(MODULE_META_CACHE.size>MODULE_META_LIMIT)MODULE_META_CACHE.delete(MODULE_META_CACHE.keys().next().value);
  return value;
}
async function lookupModuleMeta(value,requestedYear){
  const code=moduleLookupCode(value);
  if(!/^[A-Z]{2,8}\d{4,5}[A-Z0-9]{0,4}$/.test(code)||!Number.isInteger(requestedYear)||requestedYear<2000||requestedYear>2200)return {status:'manual'};
  const key=requestedYear+':'+code,cached=MODULE_META_CACHE.get(key);
  if(cached&&cached.expires>Date.now()){MODULE_META_CACHE.delete(key);MODULE_META_CACHE.set(key,cached);return cached.value;}
  if(cached)MODULE_META_CACHE.delete(key);
  if(MODULE_META_PENDING.has(key))return MODULE_META_PENDING.get(key);
  const task=(async()=>{
    const latest=Math.min(requestedYear,new Date().getFullYear()),years=[...new Set([requestedYear,...Array.from({length:6},(_,i)=>latest-i)])];
    for(const year of years){
      const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6000);
      try{
        const response=await fetch(`https://api.nusmods.com/v2/${year}-${year+1}/modules/${code}.json`,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
        if(response.status===404)continue;
        if(!response.ok)throw Error('Module lookup unavailable');
        const data=await response.json(),units=Number(data.moduleCredit);
        if(data.moduleCode!==code||(data.acadYear!==undefined && ![`${year}/${year+1}`,`${year}-${year+1}`].includes(data.acadYear))||typeof data.title!=='string'||!data.title.trim()||data.title.length>1000||!['string','number'].includes(typeof data.moduleCredit)||data.moduleCredit===null||String(data.moduleCredit).trim()===''||!Number.isFinite(units)||units<0||units>10000)throw Error('Invalid module metadata');
        return rememberModuleMeta(key,{status:'ok',info:{t:data.title.trim(),u:units,year,requestedYear}});
      }catch{return {status:'unavailable'};}
      finally{clearTimeout(timer);}
    }
    return rememberModuleMeta(key,{status:'missing'});
  })();
  MODULE_META_PENDING.set(key,task);
  try{return await task;}finally{MODULE_META_PENDING.delete(key);}
}
function bindModuleAutofill({codeInput,titleInput,unitsInput,status,getYear,getLocal=()=>null,state={},existing=false,start=true,onUpdate=()=>{},onStatus=()=>{},isActive=()=>true}){
  state.titleManual ??= existing;state.unitsManual ??= existing;
  state.lastTitle ??= titleInput.value;state.lastUnits ??= unitsInput.value;state.initialUnits ??= unitsInput.value;
  let sequence=0,timer;
  const active=()=>codeInput.isConnected&&titleInput.isConnected&&unitsInput.isConnected&&isActive();
  const say=message=>{if(active()){status.textContent=message;onStatus(message);}};
  const reconcile=()=>{if(titleInput.value!==state.lastTitle)state.titleManual=true;if(unitsInput.value!==state.lastUnits)state.unitsManual=true;state.lastTitle=titleInput.value;state.lastUnits=unitsInput.value;};
  const prepare=()=>{
    reconcile();const key=getYear()+':'+moduleLookupCode(codeInput.value);
    if(state.key&&state.key!==key){
      if(!state.titleManual&&state.autoTitle!==undefined){titleInput.value='';state.lastTitle='';}
      if(!state.unitsManual&&state.autoUnits!==undefined){unitsInput.value=state.initialUnits;state.lastUnits=unitsInput.value;}
      delete state.autoTitle;delete state.autoUnits;
    }
    state.key=key;onUpdate();return key;
  };
  const apply=info=>{
    reconcile();
    if(!state.titleManual){titleInput.value=info.t;state.lastTitle=info.t;state.autoTitle=info.t;}
    if(!state.unitsManual){unitsInput.value=String(info.u);state.lastUnits=unitsInput.value;state.autoUnits=unitsInput.value;}
    onUpdate();
  };
  const suffix=()=>state.titleManual||state.unitsManual?' Your entered values are kept.':'';
  const lookup=async()=>{
    clearTimeout(timer);const token=++sequence;if(!active())return;
    const key=prepare(),code=moduleLookupCode(codeInput.value),year=getYear();
    if(!code){say('');return;}
    const local=getLocal(code);
    if(local&&typeof local.t==='string'&&local.t.trim()&&Number.isFinite(Number(local.u))&&local.u!==null&&local.u!==''&&Number(local.u)>=0){apply({t:local.t,u:Number(local.u)});say('Bundled module details (offline). Review units and category.'+suffix());return;}
    if(!/^[A-Z]{2,8}\d{4,5}[A-Z0-9]{0,4}$/.test(code)){say('Enter a complete module code, or enter the title and units manually.');return;}
    if(state.titleManual&&state.unitsManual){say('Your entered title and units are kept.');return;}
    say('Looking up module details on NUSMods… You can still enter them manually.');
    const result=await lookupModuleMeta(code,year);
    // ignore replies for removed forms, changed codes or a different academic year
    if(!active()||token!==sequence||key!==getYear()+':'+moduleLookupCode(codeInput.value))return;
    if(result.status==='ok'){
      apply(result.info);const source=`AY${result.info.year}/${String(result.info.year+1).slice(2)}`,wanted=`AY${year}/${String(year+1).slice(2)}`;
      say(`NUSMods ${source}${result.info.year!==year?' used for '+wanted+'; verify the target year':''}. Review units and category.`+suffix());
    }else say(result.status==='missing'?'No NUSMods record found in the checked years. Enter the title and units manually.':'NUSMods lookup unavailable. Enter details manually; setup and saving still work.');
  };
  codeInput.addEventListener('input',()=>{clearTimeout(timer);sequence++;if(!active())return;prepare();say('');timer=setTimeout(lookup,350);});
  codeInput.addEventListener('change',()=>{codeInput.value=moduleLookupCode(codeInput.value);lookup();});
  titleInput.addEventListener('input',()=>{state.titleManual=true;state.lastTitle=titleInput.value;onUpdate();});
  unitsInput.addEventListener('input',()=>{state.unitsManual=true;state.lastUnits=unitsInput.value;onUpdate();});
  if(start)lookup();
  return {lookup};
}
/* ===== END MODULE AUTOFILL ===== */
