/* Shared browser sign-in state for Academia pages. Passwords are never stored. */
(()=> {
  if(window.AcademiaAuth)return;
  const api='https://ywqhwjvwhcptqvjlmyoz.supabase.co',key='sb_publishable_egVOrJz1z3T4-W3IrXBl9w_Z2o1s_Hq',storageKey='academia-session-v2',legacyKey='academia-session-v1',lockName='academia-session-refresh-v2';
  function decode(raw){try{const s=JSON.parse(raw||'null');return s?.access_token&&s?.refresh_token?s:null}catch{return null}}
  function clearTab(){try{sessionStorage.removeItem(storageKey);sessionStorage.removeItem(legacyKey)}catch{}}
  function clear(){try{localStorage.removeItem(storageKey)}catch{}clearTab()}
  function save(s){
    if(!s?.access_token||!s?.refresh_token)return;
    const value=JSON.stringify({access_token:s.access_token,refresh_token:s.refresh_token,expires_at:s.expires_at||Math.floor(Date.now()/1000)+(s.expires_in||3600),user:s.user});
    try{localStorage.setItem(storageKey,value);clearTab()}catch{try{sessionStorage.setItem(storageKey,value);sessionStorage.removeItem(legacyKey)}catch{}}
    try{sessionStorage.setItem('academia-welcome','1')}catch{}
  }
  function read(){
    try{const s=decode(localStorage.getItem(storageKey));if(s){clearTab();return s}}catch{}
    try{const s=decode(sessionStorage.getItem(storageKey))||decode(sessionStorage.getItem(legacyKey));if(s)save(s);return s}catch{return null}
  }
  function sameUser(a,b){return Boolean(a&&b&&((a.user?.id&&a.user.id===b.user?.id)||a.refresh_token===b.refresh_token))}
  function latestFor(s){const latest=read();return sameUser(latest,s)?latest:s}
  function needsRefresh(s){return (s.expires_at||0)<=Math.floor(Date.now()/1000)+60}
  function locked(fn){return navigator.locks?.request?navigator.locks.request(lockName,fn):fn()}
  async function request(path,method='GET',body,s=null){const headers={apikey:key,'Content-Type':'application/json'};if(s?.access_token)headers.Authorization='Bearer '+s.access_token;const response=await fetch(api+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body)});const raw=await response.text();let data;try{data=JSON.parse(raw)}catch{data=raw}if(!response.ok){const e=new Error(data?.msg||data?.message||data?.error_description||'Ошибка запроса: '+response.status);e.status=response.status;throw e}return data}
  let pending=null;
  async function refresh(s){
    if(!pending)pending=locked(async()=>{
      const active=latestFor(s);
      if(!needsRefresh(active))return active;
      const before=read(),wasStored=sameUser(before,active);
      try{
        const next=await request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:active.refresh_token});
        const after=read();
        // Another tab may have signed out or switched users while the request was in flight.
        if(wasStored&&(!after||!sameUser(after,active))){const e=new Error('Сеанс завершён. Войди снова.');e.status=401;throw e}
        if(wasStored&&after.refresh_token!==active.refresh_token&&!needsRefresh(after))return after;
        save(next);return next;
      }catch(e){
        const latest=read();
        if(sameUser(latest,active)&&latest.refresh_token!==active.refresh_token&&!needsRefresh(latest))return latest;
        if((e.status===400||e.status===401||e.status===403)&&sameUser(latest,active))clear();
        throw e;
      }
    }).finally(()=>{pending=null});
    return pending;
  }
  async function ensure(s){if(!s)return null;const latest=latestFor(s);return needsRefresh(latest)?refresh(latest):latest}
  async function restore(){
    let s=read();if(!s)return null;
    try{
      s=await ensure(s);
      const user=await request('/auth/v1/user','GET',undefined,s);
      const latest=read();
      if(!sameUser(latest,s))return null;
      return {...latest,user};
    }catch(e){
      if(e.status===401||e.status===403){if(sameUser(read(),s))clear();return null}
      if(e.status===400&&!read())return null;
      throw e;
    }
  }
  async function signout(s){
    return locked(async()=>{
      try{
        s=latestFor(s);
        if(s&&needsRefresh(s))s=await request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:s.refresh_token});
        if(s)await request('/auth/v1/logout?scope=local','POST',undefined,s)
      }finally{clear()}
    })
  }
  window.addEventListener('storage',e=>{
    if(e.key!==storageKey)return;
    const previous=decode(e.oldValue),next=decode(e.newValue);
    if(previous&&(!next||!sameUser(previous,next))){clearTab();location.reload()}
  });

  // Return destinations are restricted to actual pages within this site.
  const siteRoot=new URL('./',location.href);
  const knownPages=new Set(['','index.html','english-lesson-1.html','english-lesson-1-aot.html','english-lesson-2.html','egypt-geography-history.html','pharaohs.html','russian-parts-of-speech.html','russian-noun.html','balkans-overview.html']);
  const pendingKey='academia-registration-return-v1';
  function safeReturn(value){
    if(!value)return null;
    try{
      const u=new URL(value,siteRoot);
      if(u.origin!==siteRoot.origin||!u.pathname.startsWith(siteRoot.pathname)||!knownPages.has(u.pathname.slice(siteRoot.pathname.length)))return null;
      for(const k of ['account','return','return_to','section','code','error','error_description','access_token','refresh_token','token_hash','type','confirmed'])u.searchParams.delete(k);
      if(/(?:access_token|refresh_token|error_description|token_hash)=/i.test(u.hash))u.hash='';
      return u;
    }catch{return null}
  }
  function returnTarget(page=location.href){
    const u=new URL(page,siteRoot),p=u.searchParams;
    if(p.has('return_to'))return safeReturn(p.get('return_to'));
    const legacy=p.get('return');
    if(legacy&&knownPages.has(legacy+'.html'))return safeReturn(legacy+'.html'+(p.get('section')==='test'?'#test':''));
    return null;
  }
  function accountUrl(mode,page=location.href,section=''){
    const dest=returnTarget(page)||safeReturn(page)||siteRoot;
    if(section){dest.hash=section}
    const u=new URL(siteRoot);u.searchParams.set('account',mode);
    u.searchParams.set('return_to',dest.pathname+dest.search+dest.hash);
    return u.href;
  }
  function rememberReturn(target){
    const u=safeReturn(target);
    if(u)try{localStorage.setItem(pendingKey,JSON.stringify({target:u.href,expires:Date.now()+86400000}))}catch{}
  }
  function recalledReturn(){
    try{const item=JSON.parse(localStorage.getItem(pendingKey)||'null');if(item?.expires>Date.now())return safeReturn(item.target)}catch{}
    return null;
  }
  function forgetReturn(){try{localStorage.removeItem(pendingKey)}catch{}}
  window.AcademiaAuth={save,read,clear,request,ensure,restore,signout,safeReturn,returnTarget,accountUrl,rememberReturn,recalledReturn,forgetReturn};
})();